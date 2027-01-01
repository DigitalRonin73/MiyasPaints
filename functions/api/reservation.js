import { findClosedDate } from "./closed-dates.js";
import { remainingSeats } from "./reservation-data.js";
import { saveBooking, markEmailFailed, sessionsWithLiveSeats, bookingToken, todayInOkinawa } from "../lib/bookings.js";

const RESEND_ENDPOINT = "https://api.resend.com/emails";
const TURNSTILE_ENDPOINT = "https://challenges.cloudflare.com/turnstile/v0/siteverify";
const RATE_LIMIT_WINDOW_SECONDS = 300;
const RATE_LIMIT_MAX_REQUESTS = 3;
const EMAIL_RATE_LIMIT_WINDOW_SECONDS = 1800;
const EMAIL_RATE_LIMIT_MAX_REQUESTS = 2;
const PHOTO_PERMISSION_RETENTION_SECONDS = 60 * 60 * 24 * 365;
const memoryRateLimit = new Map();
const PHOTO_PERMISSION_LABELS = new Map([
  ["face-ok", "顔出しOK / Face included is OK"],
  ["no-face", "顔が写らなければOK（手元・後ろ姿・作品など） / No face shown (Hands, back view & artwork)"],
  ["artwork-only", "作品のみOK / Artwork only"],
  ["no-use", "SNS・Web掲載NG / No social media or website use"]
]);
// Customer-facing messages, in English and Japanese.
const MESSAGES = {
  success: "Thanks! Your message was sent. Miya will follow up soon. / ありがとうございます。送信しました。Miyaよりご連絡いたします。",
  serverError: "Sorry, something went wrong. Please try again or message Miya on Instagram. / 申し訳ありません。送信できませんでした。もう一度お試しいただくか、InstagramでMiyaへご連絡ください。",
  verificationRequired: "Please complete the verification check, then press Send again. / 確認チェックを完了してから、もう一度送信してください。",
  verificationFailed: "The verification check expired. Please check the box again, then press Send. Your answers are still filled in. / 確認チェックの有効期限が切れました。もう一度チェックしてから送信してください。入力内容はそのまま残っています。",
  tooManyIp: "Too many messages. Please wait a few minutes and try again. / 送信回数が多すぎます。数分待ってからもう一度お試しください。",
  tooManyContact: "Too many messages from this contact. Please wait a while and try again. / この連絡先からの送信が多すぎます。しばらく待ってからもう一度お試しください。",
  name: "Please enter your name. / お名前を入力してください。",
  contact: "Please enter an email, Instagram ID, or phone number. / メール、Instagramアカウント、または電話番号を入力してください。",
  email: "Please check your email address. It should look like name@example.com. / メールアドレスをご確認ください（例：name@example.com）。",
  contactLength: "Please shorten the phone or Instagram field. / 電話番号またはInstagramの欄を短くしてください。",
  painting: "Please choose a painting. / 作品を選んでください。",
  date: "Please choose a valid class date. / 正しい日付を選んでください。",
  pastDate: "Please choose today or a future date. / 今日以降の日付を選んでください。",
  time: "Please choose a preferred time. / 希望の時間帯を選んでください。",
  useListedClass: "Please select the listed class for this date and time. / この日時は、表示されているクラスを選んでください。",
  classUnavailable: "This class is no longer available. Please choose another time. / このクラスは受付を終了しました。別の時間をお選びください。",
  privateClass: "This time is reserved for a private class. Please choose another time. / この時間は貸切クラスのため、別の時間をお選びください。",
  classFull: "This class is full. Please choose another time. / このクラスは満席です。別の時間をお選びください。",
  dateMismatch: "The selected class date does not match the class schedule. / 選択した日付がクラスの予定と一致しません。",
  timeMismatch: "The selected class time does not match the class schedule. / 選択した時間がクラスの予定と一致しません。",
  paintingLocked: "The painting for this class cannot be changed. / このクラスの作品は変更できません。",
  seatsLeft: (count) => `Only ${count} seat(s) remain for this class. / このクラスの残席は${count}席です。`,
  adults: "Please choose between 0 and 6 adults. / 大人は0〜6名で入力してください。",
  kids: "Please choose between 0 and 6 kids. / 子どもは0〜6名で入力してください。",
  participants: "Please choose between 1 and 6 total participants. / 参加人数は合計1〜6名で入力してください。",
  messageLength: "Please shorten the message. / メッセージを短くしてください。",
  badRequest: "Sorry, that request could not be read. Please refresh the page and try again. / 送信内容を読み取れませんでした。ページを再読み込みして、もう一度お試しください。",
  spam: "Please remove website links from your message. / メッセージからWebサイトのリンクを削除してください。"
};
const PHOTO_PERMISSION_HEADING = "写真・動画のSNS掲載について / Photo & Video Permission";
const PHOTO_PERMISSION_CONFIRMATION = "参加者の希望・未成年者の保護者同意を確認済み / Participant choices and guardian consent for any minors confirmed";

export async function onRequestOptions() {
  return jsonResponse({ success: true });
}

export async function onRequestPost({ request, env }) {
  try {
    assertConfigured(env);

    let formData;
    try {
      formData = await request.formData();
    } catch {
      return jsonResponse({ success: false, message: MESSAGES.badRequest }, 400);
    }

    if (cleanText(formData.get("website"))) {
      return jsonResponse({ success: true, message: MESSAGES.success });
    }

    const payload = normalizeReservation(formData);
    // Scheduled classes, including seats Miya has confirmed from booking emails.
    const sessions = await sessionsWithLiveSeats(env);
    const validationError = validateReservation(payload, sessions);
    if (validationError) {
      return jsonResponse({ success: false, message: validationError }, 400);
    }

    const ip = getClientIp(request);
    if (!payload.turnstileToken) {
      return jsonResponse(
        {
          success: false,
          message: MESSAGES.verificationRequired
        },
        403
      );
    }

    const turnstile = await verifyTurnstile({
      secret: env.TURNSTILE_SECRET_KEY,
      token: payload.turnstileToken,
      ip
    });

    if (!turnstile.success || !isAllowedTurnstileHost(turnstile.hostname, env)) {
      return jsonResponse(
        {
          success: false,
          message: MESSAGES.verificationFailed
        },
        403
      );
    }

    // Check limits first, but only count a request once it has actually been sent,
    // so a temporary email error does not use up a customer's attempts.
    const ipLimitKey = `reservation:ip:${ip || "unknown"}`;
    const contactLimitKey = `reservation:contact:${await sha256(payload.email || payload.contact)}`;

    if (!(await isUnderRateLimit(env, ipLimitKey, RATE_LIMIT_MAX_REQUESTS))) {
      return jsonResponse({ success: false, message: MESSAGES.tooManyIp }, 429);
    }

    if (!(await isUnderRateLimit(env, contactLimitKey, EMAIL_RATE_LIMIT_MAX_REQUESTS))) {
      return jsonResponse({ success: false, message: MESSAGES.tooManyContact }, 429);
    }

    const reservationId = crypto.randomUUID();

    // Save the request first, so it is never lost even if email has a problem.
    const booking = {
      id: reservationId,
      receivedAt: new Date().toISOString(),
      name: payload.name,
      email: payload.email,
      contact: payload.contact,
      selectedClass: payload.selectedClass,
      sessionId: payload.sessionId,
      classDate: payload.classDate,
      preferredTime: payload.preferredTime,
      adultParticipants: payload.adultParticipants,
      kidParticipants: payload.kidParticipants,
      largeCanvases: payload.largeCanvases,
      participants: payload.participants,
      message: payload.message,
      status: "requested"
    };
    await saveBooking(env, booking);

    // Email Miya. If this fails, the request stays saved and an alert is queued.
    try {
      await sendReservationEmails(env, payload, reservationId);
    } catch (error) {
      await markEmailFailed(env, booking, error);
      throw error;
    }

    // The request was delivered, so count it toward the limits now.
    await recordRateLimit(env, ipLimitKey, RATE_LIMIT_WINDOW_SECONDS);
    await recordRateLimit(env, contactLimitKey, EMAIL_RATE_LIMIT_WINDOW_SECONDS);

    // Save the photo permission record. If storage has a problem, the booking still
    // succeeds because Miya already has the same details in her email.
    try {
      await env.RESERVATION_PHOTO_PERMISSION_KV.put(reservationId, JSON.stringify({
        reservationId,
        recordedAt: new Date().toISOString(),
        classDate: payload.classDate,
        preferredTime: payload.preferredTime,
        selectedClass: payload.selectedClass,
        sessionId: payload.sessionId,
        photoPermission: payload.photoPermission
      }), {
        // Keep each record for 1 year, then Cloudflare deletes it automatically.
        expirationTtl: PHOTO_PERMISSION_RETENTION_SECONDS
      });
    } catch (error) {
      console.error("Photo permission record could not be saved", reservationId, error);
    }

    return jsonResponse({
      success: true,
      message: MESSAGES.success,
      reservationId
    });
  } catch (error) {
    console.error("Reservation request failed", error);
    return jsonResponse(
      {
        success: false,
        message: MESSAGES.serverError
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
    largeCanvases: countValue(formData.get("large-canvases")),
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

function validateReservation(payload, sessions) {
  if (!between(payload.name, 1, 80)) {
    return MESSAGES.name;
  }

  if (!payload.email && !payload.contact) {
    return MESSAGES.contact;
  }

  // "jane@gmail" looks like an email with a missing ending. Instagram handles start with "@".
  if (!payload.email && /^[^\s@]+@[^\s@]*$/.test(payload.contact)) {
    return MESSAGES.email;
  }

  if (payload.email && (!isEmailAddress(payload.email) || payload.email.length > 120)) {
    return MESSAGES.email;
  }

  if (payload.contact.length > 120) {
    return MESSAGES.contactLength;
  }

  if (!between(payload.selectedClass, 1, 140)) {
    return MESSAGES.painting;
  }

  if (!isValidDateValue(payload.classDate)) {
    return MESSAGES.date;
  }

  if (payload.classDate < todayInOkinawa()) {
    return MESSAGES.pastDate;
  }

  const closedDate = findClosedDate(payload.classDate);
  if (closedDate) {
    if (closedDate.status === "full") {
      return "This date is fully booked. Please choose another date. / この日は満席のため、別の日をお選びください。";
    }
    return `Pinto Beetle is closed on ${closedDate.label.en}. Please choose another date. / ${closedDate.label.ja}は休業日のため、別の日をお選びください。`;
  }

  if (!between(payload.preferredTime, 1, 80)) {
    return MESSAGES.time;
  }

  const sessionAtRequestedTime = sessions.find((session) => {
    const time = session.endTime ? `${session.startTime}-${session.endTime}` : session.startTime;
    return session.date === payload.classDate && time === payload.preferredTime && session.status !== "cancelled";
  });

  const dateBlocksOtherRequests = sessions.some((session) => (
    session.date === payload.classDate &&
    session.status !== "cancelled" &&
    session.acceptsOtherTimes === false
  ));

  if (dateBlocksOtherRequests && !payload.sessionId) {
    return "This date is fully booked. Please choose another date. / この日は満席のため、別の日をお選びください。";
  }

  if (sessionAtRequestedTime && payload.sessionId !== sessionAtRequestedTime.id) {
    return MESSAGES.useListedClass;
  }

  if (payload.sessionId) {
    const session = sessions.find((item) => item.id === payload.sessionId) || null;
    if (!session || session.status === "cancelled") {
      return MESSAGES.classUnavailable;
    }
    if (session.private) {
      return MESSAGES.privateClass;
    }
    if (session.status === "full" || remainingSeats(session) < 1) {
      return MESSAGES.classFull;
    }
    if (payload.classDate !== session.date) {
      return MESSAGES.dateMismatch;
    }
    const expectedTime = session.endTime
      ? `${session.startTime}-${session.endTime}`
      : session.startTime;
    if (payload.preferredTime !== expectedTime) {
      return MESSAGES.timeMismatch;
    }
    const validArtworkNames = Object.values(session.artwork?.name || {}).map(cleanText);
    if (!validArtworkNames.includes(payload.selectedClass)) {
      return MESSAGES.paintingLocked;
    }
    if (payload.participants > remainingSeats(session)) {
      return MESSAGES.seatsLeft(remainingSeats(session));
    }
  }

  if (!Number.isInteger(payload.adultParticipants) || payload.adultParticipants < 0 || payload.adultParticipants > 6) {
    return MESSAGES.adults;
  }

  if (!Number.isInteger(payload.kidParticipants) || payload.kidParticipants < 0 || payload.kidParticipants > 6) {
    return MESSAGES.kids;
  }

  if (!Number.isInteger(payload.participants) || payload.participants < 1 || payload.participants > 6) {
    return MESSAGES.participants;
  }

  if (!Number.isInteger(payload.largeCanvases) || payload.largeCanvases < 0 || payload.largeCanvases > payload.participants) {
    return "The number of F6 canvases must be between zero and the number of guests. / F6の希望枚数は参加人数以下で入力してください。";
  }

  if (!payload.photoPermission) {
    return "Please complete the photo and video permission for every participant and check the consent confirmation. / 参加者全員の写真・動画の掲載許可を入力し、同意確認にチェックを入れてください。";
  }

  if (payload.message.length > 1000) {
    return MESSAGES.messageLength;
  }

  if (hasSpamContent(payload)) {
    return MESSAGES.spam;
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

// Light spam check. Turnstile and the hidden honeypot field already block bots,
// so this only catches obvious link spam. The name field is not checked, so names
// like "Seo" are never blocked, and email addresses in a message are allowed.
function hasSpamContent(payload) {
  const content = `${payload.selectedClass} ${payload.message}`;

  // Real web links only (http://, https://, www.).
  const linkPattern = /\b(?:https?:\/\/|www\.)/i;

  // Clear spam phrases only. Everyday words like whatsapp, loan, and seo are allowed.
  const promoPattern = /\b(?:backlinks?|casino|viagra|guest post|investment opportunity)\b/i;

  // One unbroken 40+ character string. Spaces are NOT removed first, so normal
  // sentences never match.
  const randomTokenPattern = /\b[a-z0-9]{40,}\b/i;

  return linkPattern.test(content) || promoPattern.test(content) || randomTokenPattern.test(content);
}

// Only accept verification results issued for this website.
function isAllowedTurnstileHost(hostname, env) {
  if (!hostname) return true; // older responses may omit it; Cloudflare still checked the token
  if (String(env.TURNSTILE_SECRET_KEY || "").startsWith("1x0000")) return true; // Cloudflare test keys (local testing)
  return hostname === "miyaspaints.com" ||
    hostname === "www.miyaspaints.com" ||
    hostname === "miyaspaints.pages.dev" ||
    hostname.endsWith(".miyaspaints.pages.dev") ||
    hostname === "localhost";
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

// Returns true when this key has room for another request.
async function isUnderRateLimit(env, key, maxRequests) {
  if (env.RESERVATION_RATE_LIMIT_KV) {
    const current = Number((await env.RESERVATION_RATE_LIMIT_KV.get(key)) || "0");
    return current < maxRequests;
  }

  const existing = memoryRateLimit.get(key);
  return !existing || existing.expiresAt <= Date.now() || existing.count < maxRequests;
}

// Counts one delivered request. A failure here never blocks a booking.
async function recordRateLimit(env, key, windowSeconds) {
  try {
    if (env.RESERVATION_RATE_LIMIT_KV) {
      const current = Number((await env.RESERVATION_RATE_LIMIT_KV.get(key)) || "0");
      await env.RESERVATION_RATE_LIMIT_KV.put(key, String(current + 1), { expirationTtl: windowSeconds });
      return;
    }

    const now = Date.now();
    const existing = memoryRateLimit.get(key);
    if (!existing || existing.expiresAt <= now) {
      memoryRateLimit.set(key, { count: 1, expiresAt: now + windowSeconds * 1000 });
    } else {
      existing.count += 1;
    }
  } catch (error) {
    console.error("Rate limit could not be recorded", error);
  }
}

async function sha256(value) {
  const input = new TextEncoder().encode(value);
  const hash = await crypto.subtle.digest("SHA-256", input);
  return [...new Uint8Array(hash)].map((byte) => byte.toString(16).padStart(2, "0")).join("");
}

async function sendReservationEmails(env, payload, reservationId) {
  const ownerSubject = `New Pinto Beetle reservation: ${payload.name} - ${payload.classDate}`;
  const customerSubject = "We received your Pinto Beetle message";
  // Link for Miya to confirm the booking (adds the guests to the class's seat count).
  const manageUrl = `https://miyaspaints.com/api/booking?id=${reservationId}&t=${await bookingToken(env, reservationId)}`;

  const ownerEmail = {
    from: env.RESEND_FROM_EMAIL,
    to: [env.RESERVATION_TO_EMAIL],
    ...(payload.email ? { reply_to: payload.email } : {}),
    subject: ownerSubject,
    html: ownerEmailHtml(payload, reservationId, manageUrl),
    text: ownerEmailText(payload, reservationId, manageUrl)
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

function ownerEmailHtml(payload, reservationId, manageUrl) {
  const manageBlock = payload.sessionId
    ? `<p style="margin:18px 0"><a href="${escapeHtml(manageUrl)}" style="background:#5c3a62;color:#fff;padding:12px 18px;border-radius:8px;text-decoration:none;display:inline-block">Confirm this booking / 予約を確定する</a></p>
       <p style="font-size:13px;color:#6b5b6e">Confirming adds ${escapeHtml(String(payload.participants))} guest(s) to this class's seat count on the website. / 確定すると、このクラスの残席数に反映されます。</p>`
    : "";
  return emailShell(`
    <h1>New painting date inquiry</h1>
    ${manageBlock}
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
    ["Kids", String(payload.kidParticipants)],
    ...(payload.largeCanvases > 0 ? [["F6 canvases / F6希望枚数", largeCanvasSummary(payload)]] : [])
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

function largeCanvasSummary(payload) {
  return `${payload.largeCanvases} (+¥${(payload.largeCanvases * 500).toLocaleString("ja-JP")})`;
}

function ownerEmailText(payload, reservationId, manageUrl) {
  return [
    "New Pinto Beetle painting date inquiry",
    "",
    ...(payload.sessionId ? [`Confirm this booking (updates the seat count): ${manageUrl}`, ""] : []),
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
    ...(payload.largeCanvases > 0 ? [`F6 canvases / F6希望枚数: ${largeCanvasSummary(payload)}`] : []),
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
    ...(payload.largeCanvases > 0 ? [`F6 canvases / F6希望枚数: ${largeCanvasSummary(payload)}`] : []),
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
