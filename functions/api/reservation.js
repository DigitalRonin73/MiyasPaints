import { findClosedDate } from "./closed-dates.js";
import { RESERVATION_SESSIONS, findReservationSession, remainingSeats } from "./reservation-data.js";

const RESEND_ENDPOINT = "https://api.resend.com/emails";
const TURNSTILE_ENDPOINT = "https://challenges.cloudflare.com/turnstile/v0/siteverify";
const RATE_LIMIT_WINDOW_SECONDS = 300;
const RATE_LIMIT_MAX_REQUESTS = 3;
const EMAIL_RATE_LIMIT_WINDOW_SECONDS = 1800;
const EMAIL_RATE_LIMIT_MAX_REQUESTS = 2;
const memoryRateLimit = new Map();
const PHOTO_PERMISSION_LABELS = new Map([
  ["face-ok", "顔出しOK / Face included is OK"],
  ["no-face", "顔が写らなければOK（手元・後ろ姿・作品など） / No face shown (Hands, back view & artwork)"],
  ["artwork-only", "作品のみOK / Artwork only"],
  ["no-use", "SNS・Web掲載NG / No social media or website use"]
]);
const PHOTO_PERMISSION_HEADING = "写真・動画のSNS掲載について / Photo & Video Permission";
const PHOTO_PERMISSION_CONFIRMATION = "参加者の希望・未成年者の保護者同意を確認済み / Participant choices and guardian consent for any minors confirmed";

export async function onRequestOptions() {
  return jsonResponse({ success: true });
}

export async function onRequestPost({ request, env }) {
  try {
    assertConfigured(env);

    const formData = await request.formData();
    if (cleanText(formData.get("website"))) {
      return jsonResponse({ success: true, message: "Thanks! Your message was sent." });
    }

    const payload = normalizeReservation(formData);
    const validationError = validateReservation(payload);
    if (validationError) {
      return jsonResponse({ success: false, message: validationError }, 400);
    }

    const ip = getClientIp(request);
    if (!payload.turnstileToken) {
      return jsonResponse(
        {
          success: false,
          message: "Verification is required. Please complete the check and try again."
        },
        403
      );
    }

    const turnstile = await verifyTurnstile({
      secret: env.TURNSTILE_SECRET_KEY,
      token: payload.turnstileToken,
      ip
    });

    if (!turnstile.success) {
      return jsonResponse(
        {
          success: false,
          message: "Verification failed. Please refresh the page and try again."
        },
        403
      );
    }

    const rateLimit = await checkRateLimit({
      env,
      key: `reservation:ip:${ip || "unknown"}`,
      maxRequests: RATE_LIMIT_MAX_REQUESTS,
      windowSeconds: RATE_LIMIT_WINDOW_SECONDS
    });
    if (!rateLimit.allowed) {
      return jsonResponse(
        {
          success: false,
          message: "Too many messages. Please wait a few minutes and try again."
        },
        429
      );
    }

    const contactRateLimit = await checkRateLimit({
      env,
      key: `reservation:contact:${await sha256(payload.email || payload.contact)}`,
      maxRequests: EMAIL_RATE_LIMIT_MAX_REQUESTS,
      windowSeconds: EMAIL_RATE_LIMIT_WINDOW_SECONDS
    });
    if (!contactRateLimit.allowed) {
      return jsonResponse(
        {
          success: false,
          message: "Too many messages from this contact method. Please wait a while and try again."
        },
        429
      );
    }

    const reservationId = crypto.randomUUID();
    await env.RESERVATION_PHOTO_PERMISSION_KV.put(reservationId, JSON.stringify({
      reservationId,
      recordedAt: new Date().toISOString(),
      classDate: payload.classDate,
      preferredTime: payload.preferredTime,
      selectedClass: payload.selectedClass,
      sessionId: payload.sessionId,
      photoPermission: payload.photoPermission
    }));
    await sendReservationEmails(env, payload, reservationId);

    return jsonResponse({
      success: true,
      message: "Thanks! Your message was sent. Miya will follow up soon.",
      reservationId
    });
  } catch (error) {
    console.error("Reservation request failed", error);
    return jsonResponse(
      {
        success: false,
        message: "Sorry, something went wrong. Please try again or message Miya on Instagram."
      },
      500
    );
  }
}

export async function onRequestGet() {
  return jsonResponse(
    {
      success: false,
      message: "GET is not supported."
    },
    405
  );
}

function assertConfigured(env) {
  const required = [
    "RESEND_API_KEY",
    "RESEND_FROM_EMAIL",
    "RESERVATION_TO_EMAIL",
    "TURNSTILE_SECRET_KEY",
    "RESERVATION_PHOTO_PERMISSION_KV"
  ];
  const missing = required.filter((key) => !env[key]);

  if (missing.length > 0) {
    throw new Error(`Missing Cloudflare environment variables: ${missing.join(", ")}`);
  }
}

function normalizeReservation(formData) {
  const adultParticipants = countValue(formData.get("adult-participants"));
  const kidParticipants = countValue(formData.get("kid-participants"));
  const name = cleanText(formData.get("name"));
  const rawEmail = cleanText(formData.get("email")).toLowerCase();
  const rawContact = cleanText(formData.get("contact"));
  const contactIsEmail = isEmailAddress(rawContact);
  const email = rawEmail || (contactIsEmail ? rawContact.toLowerCase() : "");

  return {
    name,
    email,
    contact: contactIsEmail && !rawEmail ? "" : rawContact,
    selectedClass: cleanText(formData.get("selected-class")),
    sessionId: cleanText(formData.get("session-id")),
    classDate: cleanText(formData.get("class-date")),
    preferredTime: cleanText(formData.get("preferred-time")),
    adultParticipants,
    kidParticipants,
    participants: adultParticipants + kidParticipants,
    photoPermission: normalizePhotoPermission(formData, adultParticipants, kidParticipants, name),
    message: cleanText(formData.get("message")),
    turnstileToken: cleanText(formData.get("cf-turnstile-response"))
  };
}

function normalizePhotoPermission(formData, adults, kids, bookerName) {
  if (![adults, kids].every((count) => Number.isInteger(count) && count >= 0 && count <= 6)) {
    return null;
  }

  const confirmation = formData.getAll("photo-permission-confirmed");
  const confirmed = confirmation.length === 1 && confirmation[0] === "yes";
  if (confirmation.length > 0 && !confirmed) {
    return null;
  }

  const ageGroups = formData.getAll("photo-permission-solo-age");
  const [soloAgeGroup] = ageGroups;
  if (ageGroups.length > 0 && (
    adults !== 1 || kids !== 0 || ageGroups.length !== 1 || !["adult", "minor"].includes(soloAgeGroup)
  )) {
    return null;
  }

  // An older form may omit the age group, but it always requires the confirmation.
  if (soloAgeGroup !== "adult" && !confirmed) {
    return null;
  }

  const participants = [];
  for (const [type, count] of [["adult", adults], ["kid", kids]]) {
    for (let number = 1; number <= count; number += 1) {
      const fieldName = `photo-permission-${type}-${number}`;
      const choices = formData.getAll(fieldName);
      if (choices.length !== 1 || !PHOTO_PERMISSION_LABELS.has(choices[0])) {
        return null;
      }

      let name = bookerName;
      if (type === "kid" || adults + kids > 1) {
        const names = formData.getAll(`${fieldName}-name`);
        name = typeof names[0] === "string" ? cleanText(names[0]) : "";
        if (names.length !== 1 || !between(name, 1, 80)) {
          return null;
        }
      }

      participants.push({ type, number, name, choice: choices[0] });
    }
  }

  return { confirmed, ...(soloAgeGroup ? { soloAgeGroup } : {}), participants };
}

function validateReservation(payload) {
  if (!between(payload.name, 2, 80)) {
    return "Please enter your name.";
  }

  if (!payload.email && !payload.contact) {
    return "Please enter an email, Instagram ID, or phone number.";
  }

  if (payload.email && (!isEmailAddress(payload.email) || payload.email.length > 120)) {
    return "Please enter a valid email address.";
  }

  if (payload.contact.length > 120) {
    return "Please shorten the phone or Instagram field.";
  }

  if (!between(payload.selectedClass, 1, 140)) {
    return "Please choose a painting.";
  }

  if (!isValidDateValue(payload.classDate)) {
    return "Please choose a valid class date.";
  }

  if (payload.classDate < todayDateValue()) {
    return "Please choose today or a future date.";
  }

  const closedDate = findClosedDate(payload.classDate);
  if (closedDate) {
    return `Pinto Beetle is closed on ${closedDate.label.en}. Please choose another date. / ${closedDate.label.ja}は休業日のため、別の日をお選びください。`;
  }

  if (!between(payload.preferredTime, 1, 80)) {
    return "Please choose a preferred time.";
  }

  const sessionAtRequestedTime = RESERVATION_SESSIONS.find((session) => {
    const time = session.endTime ? `${session.startTime}-${session.endTime}` : session.startTime;
    return session.date === payload.classDate && time === payload.preferredTime && session.status !== "cancelled";
  });

  const dateBlocksOtherRequests = RESERVATION_SESSIONS.some((session) => (
    session.date === payload.classDate &&
    session.status !== "cancelled" &&
    session.acceptsOtherTimes === false
  ));

  if (dateBlocksOtherRequests && !payload.sessionId) {
    return "This date is fully booked. Please choose another date. / この日は満席のため、別の日をお選びください。";
  }

  if (sessionAtRequestedTime && payload.sessionId !== sessionAtRequestedTime.id) {
    return "Please select the listed class for this date and time.";
  }

  if (payload.sessionId) {
    const session = findReservationSession(payload.sessionId);
    if (!session || session.status === "cancelled") {
      return "This class is no longer available. Please choose another time.";
    }
    if (session.private) {
      return "This time is reserved for a private class. Please choose another time.";
    }
    if (session.status === "full" || remainingSeats(session) < 1) {
      return "This class is full. Please choose another time.";
    }
    if (payload.classDate !== session.date) {
      return "The selected class date does not match the class schedule.";
    }
    const expectedTime = session.endTime
      ? `${session.startTime}-${session.endTime}`
      : session.startTime;
    if (payload.preferredTime !== expectedTime) {
      return "The selected class time does not match the class schedule.";
    }
    const validArtworkNames = Object.values(session.artwork?.name || {}).map(cleanText);
    if (!validArtworkNames.includes(payload.selectedClass)) {
      return "The painting for this class cannot be changed.";
    }
    if (payload.participants > remainingSeats(session)) {
      return `Only ${remainingSeats(session)} seat(s) remain for this class.`;
    }
  }

  if (!Number.isInteger(payload.adultParticipants) || payload.adultParticipants < 0 || payload.adultParticipants > 6) {
    return "Please choose between 0 and 6 adults.";
  }

  if (!Number.isInteger(payload.kidParticipants) || payload.kidParticipants < 0 || payload.kidParticipants > 6) {
    return "Please choose between 0 and 6 kids.";
  }

  if (!Number.isInteger(payload.participants) || payload.participants < 1 || payload.participants > 6) {
    return "Please choose between 1 and 6 total participants.";
  }

  if (!payload.photoPermission) {
    return "Please complete the photo and video permission for every participant and check the consent confirmation. / 参加者全員の写真・動画の掲載許可を入力し、同意確認にチェックを入れてください。";
  }

  if (payload.message.length > 1000) {
    return "Please shorten the message.";
  }

  if (hasSpamContent(payload)) {
    return "Please remove links or promotional content from your message.";
  }

  return "";
}

function between(value, min, max) {
  return value.length >= min && value.length <= max;
}

function isEmailAddress(value) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanText(value));
}

function cleanText(value) {
  return String(value || "")
    .replace(/\s+/g, " ")
    .trim();
}

function countValue(value) {
  const cleaned = cleanText(value);
  if (cleaned === "") {
    return 0;
  }

  return Number(cleaned);
}

function todayDateValue() {
  const parts = new Intl.DateTimeFormat("en-CA", {
    timeZone: "Asia/Tokyo",
    year: "numeric",
    month: "2-digit",
    day: "2-digit"
  }).formatToParts(new Date());
  const { year, month, day } = Object.fromEntries(parts.map(({ type, value }) => [type, value]));
  return `${year}-${month}-${day}`;
}

function isValidDateValue(value) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) {
    return false;
  }

  const date = new Date(`${value}T00:00:00Z`);
  return !Number.isNaN(date.getTime()) && date.toISOString().slice(0, 10) === value;
}

function hasSpamContent(payload) {
  const content = [
    payload.name,
    payload.selectedClass,
    payload.message
  ].join(" ").toLowerCase();
  const urlPattern = /\b(?:https?:\/\/|www\.|[a-z0-9-]+\.(?:com|net|org|info|biz|ru|cn|xyz|top|site|online|shop|click|link)\b)/i;
  const promotionalPattern = /\b(?:seo|backlink|casino|crypto|bitcoin|forex|loan|viagra|pharmacy|telegram|whatsapp|investment opportunity|guest post)\b/i;

  if (urlPattern.test(content) || promotionalPattern.test(content)) {
    return true;
  }

  const compactMessage = payload.message.replace(/[^a-z0-9]/gi, "");
  const hasLongRandomToken = /[a-z0-9]{36,}/i.test(compactMessage);
  return hasLongRandomToken && payload.message.length < 220;
}

async function verifyTurnstile({ secret, token, ip }) {
  const response = await fetch(TURNSTILE_ENDPOINT, {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify({
      secret,
      response: token,
      remoteip: ip,
      idempotency_key: crypto.randomUUID()
    })
  });

  if (!response.ok) {
    return { success: false };
  }

  return response.json();
}

async function checkRateLimit({ env, key, maxRequests, windowSeconds }) {
  if (env.RESERVATION_RATE_LIMIT_KV) {
    const current = Number((await env.RESERVATION_RATE_LIMIT_KV.get(key)) || "0");
    if (current >= maxRequests) {
      return { allowed: false };
    }

    await env.RESERVATION_RATE_LIMIT_KV.put(key, String(current + 1), {
      expirationTtl: windowSeconds
    });
    return { allowed: true };
  }

  const now = Date.now();
  const existing = memoryRateLimit.get(key);
  if (!existing || existing.expiresAt <= now) {
    memoryRateLimit.set(key, {
      count: 1,
      expiresAt: now + windowSeconds * 1000
    });
    return { allowed: true };
  }

  if (existing.count >= maxRequests) {
    return { allowed: false };
  }

  existing.count += 1;
  return { allowed: true };
}

async function sha256(value) {
  const input = new TextEncoder().encode(value);
  const hash = await crypto.subtle.digest("SHA-256", input);
  return [...new Uint8Array(hash)].map((byte) => byte.toString(16).padStart(2, "0")).join("");
}

async function sendReservationEmails(env, payload, reservationId) {
  const ownerSubject = `New Pinto Beetle reservation: ${payload.name} - ${payload.classDate}`;
  const customerSubject = "We received your Pinto Beetle message";

  const ownerEmail = {
    from: env.RESEND_FROM_EMAIL,
    to: [env.RESERVATION_TO_EMAIL],
    ...(payload.email ? { reply_to: payload.email } : {}),
    subject: ownerSubject,
    html: ownerEmailHtml(payload, reservationId),
    text: ownerEmailText(payload, reservationId)
  };

  await sendEmail(env.RESEND_API_KEY, ownerEmail);

  if (payload.email) {
    const customerEmail = {
      from: env.RESEND_FROM_EMAIL,
      to: [payload.email],
      reply_to: env.RESERVATION_TO_EMAIL,
      subject: customerSubject,
      html: customerEmailHtml(payload, reservationId),
      text: customerEmailText(payload, reservationId)
    };

    try {
      await sendEmail(env.RESEND_API_KEY, customerEmail);
    } catch (error) {
      console.error("Customer confirmation email failed", error);
    }
  }
}

async function sendEmail(apiKey, email) {
  const response = await fetch(RESEND_ENDPOINT, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${apiKey}`,
      "Content-Type": "application/json"
    },
    body: JSON.stringify(email)
  });

  if (!response.ok) {
    const errorText = await response.text();
    throw new Error(`Resend email failed: ${response.status} ${errorText}`);
  }

  return response.json();
}

function ownerEmailHtml(payload, reservationId) {
  return emailShell(`
    <h1>New painting date inquiry</h1>
    ${detailsTable(payload, reservationId)}
    <h2>${escapeHtml(PHOTO_PERMISSION_HEADING)}</h2>
    <ul>${photoPermissionLines(payload).map((line) => `<li>${escapeHtml(line)}</li>`).join("")}</ul>
    ${payload.photoPermission.confirmed ? `<p>${escapeHtml(PHOTO_PERMISSION_CONFIRMATION)}</p>` : ""}
    ${payload.message ? `<h2>Message</h2><p>${escapeHtml(payload.message)}</p>` : ""}
  `);
}

function photoPermissionLines(payload) {
  return payload.photoPermission.participants.map(({ type, number, name, choice }) => {
    const participant = type === "adult" ? `大人 ${number} / Adult ${number}` : `子ども ${number} / Child ${number}`;
    return `${participant} (${name}): ${PHOTO_PERMISSION_LABELS.get(choice)}`;
  });
}

function customerEmailHtml(payload, reservationId) {
  return emailShell(`
    <h1>Message received</h1>
    <p>Hi ${escapeHtml(payload.name)},</p>
    <p>Thank you for reaching out to Pinto Beetle. Miya will check availability and reply soon.</p>
    ${detailsTable(payload, reservationId)}
    <p>If you need to change anything, reply to this email or message Miya on Instagram at @miyas.paints.</p>
  `);
}

function detailsTable(payload, reservationId) {
  const rows = [
    ["Reservation ID", reservationId],
    ["Name", payload.name],
    ["Email", payload.email || "Not provided"],
    ["Phone / Instagram", payload.contact || "Not provided"],
    ["Selected class", payload.selectedClass || "Not specified"],
    ["Scheduled session", payload.sessionId || "New class request"],
    ["Class date", payload.classDate],
    ["Preferred time", payload.preferredTime],
    ["Participants", String(payload.participants)],
    ["Adults", String(payload.adultParticipants)],
    ["Kids", String(payload.kidParticipants)]
  ];

  return `
    <table cellpadding="0" cellspacing="0" role="presentation" style="width:100%;border-collapse:collapse">
      <tbody>
        ${rows
          .map(
            ([label, value]) => `
              <tr>
                <th style="text-align:left;padding:10px;border-bottom:1px solid #ead9e9;color:#5c3a62;width:38%">${escapeHtml(label)}</th>
                <td style="padding:10px;border-bottom:1px solid #ead9e9;color:#2f2830">${escapeHtml(value)}</td>
              </tr>
            `
          )
          .join("")}
      </tbody>
    </table>
  `;
}

function emailShell(content) {
  return `
    <!doctype html>
    <html>
      <body style="margin:0;background:#fff8f5;font-family:Arial,sans-serif;color:#2f2830">
        <div style="max-width:640px;margin:0 auto;padding:28px">
          <div style="background:#ffffff;border:1px solid #ead9e9;border-radius:12px;padding:24px">
            ${content}
          </div>
        </div>
      </body>
    </html>
  `;
}

function ownerEmailText(payload, reservationId) {
  return [
    "New Pinto Beetle painting date inquiry",
    "",
    `Reservation ID: ${reservationId}`,
    `Name: ${payload.name}`,
    `Email: ${payload.email || "Not provided"}`,
    `Phone / Instagram: ${payload.contact || "Not provided"}`,
    `Selected class: ${payload.selectedClass || "Not specified"}`,
    `Scheduled session: ${payload.sessionId || "New class request"}`,
    `Class date: ${payload.classDate}`,
    `Preferred time: ${payload.preferredTime}`,
    `Participants: ${payload.participants}`,
    `Adults: ${payload.adultParticipants}`,
    `Kids: ${payload.kidParticipants}`,
    "",
    PHOTO_PERMISSION_HEADING,
    ...photoPermissionLines(payload),
    ...(payload.photoPermission.confirmed ? [PHOTO_PERMISSION_CONFIRMATION] : []),
    "",
    `Message: ${payload.message || "No message"}`
  ].join("\n");
}

function customerEmailText(payload, reservationId) {
  return [
    `Hi ${payload.name},`,
    "",
    "Thank you for reaching out to Pinto Beetle. Miya will check availability and reply soon.",
    "",
    `Reservation ID: ${reservationId}`,
    `Selected class: ${payload.selectedClass || "Not specified"}`,
    `Scheduled session: ${payload.sessionId || "New class request"}`,
    `Class date: ${payload.classDate}`,
    `Preferred time: ${payload.preferredTime}`,
    `Participants: ${payload.participants}`,
    `Adults: ${payload.adultParticipants}`,
    `Kids: ${payload.kidParticipants}`,
    "",
    "If you need to change anything, reply to this email or message Miya on Instagram at @miyas.paints."
  ].join("\n");
}

function escapeHtml(value) {
  return String(value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function getClientIp(request) {
  return (
    request.headers.get("CF-Connecting-IP") ||
    request.headers.get("X-Forwarded-For") ||
    "unknown"
  ).split(",")[0].trim();
}

function jsonResponse(body, status = 200) {
  return new Response(JSON.stringify(body), {
    status,
    headers: {
      "Content-Type": "application/json",
      "Cache-Control": "no-store"
    }
  });
}
