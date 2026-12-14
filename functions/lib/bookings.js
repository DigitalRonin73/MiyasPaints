// Shared helpers for saved booking requests and confirmed seats.
// Storage: the BOOKINGS_KV namespace (Cloudflare KV).
//
//   booking:<id>   full booking request, kept 1 year
//   seats:<session> confirmed guests per scheduled class, {"<bookingId>": guests}
//   failed:<id>    booking whose email to Miya failed, kept 7 days (used for alerts)

import { RESERVATION_SESSIONS } from "../api/reservation-data.js";

export const BOOKING_RETENTION_SECONDS = 60 * 60 * 24 * 365;
const FAILED_RETENTION_SECONDS = 60 * 60 * 24 * 7;

export function todayInOkinawa() {
  const parts = new Intl.DateTimeFormat("en-CA", {
    timeZone: "Asia/Tokyo",
    year: "numeric",
    month: "2-digit",
    day: "2-digit"
  }).formatToParts(new Date());
  const { year, month, day } = Object.fromEntries(parts.map(({ type, value }) => [type, value]));
  return `${year}-${month}-${day}`;
}

// Saves a booking request. Never throws: a storage problem must not block a booking.
export async function saveBooking(env, booking) {
  if (!env.BOOKINGS_KV) return false;
  try {
    await env.BOOKINGS_KV.put(`booking:${booking.id}`, JSON.stringify(booking), {
      expirationTtl: BOOKING_RETENTION_SECONDS
    });
    return true;
  } catch (error) {
    console.error("Booking could not be saved", booking.id, error);
    return false;
  }
}

export async function loadBooking(env, id) {
  if (!env.BOOKINGS_KV || !/^[0-9a-f-]{36}$/.test(id || "")) return null;
  const raw = await env.BOOKINGS_KV.get(`booking:${id}`);
  return raw ? JSON.parse(raw) : null;
}

export async function markEmailFailed(env, booking, error) {
  if (!env.BOOKINGS_KV) return;
  try {
    await env.BOOKINGS_KV.put(`failed:${booking.id}`, JSON.stringify({
      id: booking.id,
      failedAt: new Date().toISOString(),
      name: booking.name,
      classDate: booking.classDate,
      error: String(error?.message || error).slice(0, 300)
    }), { expirationTtl: FAILED_RETENTION_SECONDS });
  } catch (storeError) {
    console.error("Failed-email marker could not be saved", storeError);
  }
}

// Confirmed guests per scheduled class.
// cacheTtl lets Cloudflare keep a nearby copy for faster page loads (used by the booking page settings).
// Booking checks call this without cacheTtl so they always use the latest seat count.
export async function confirmedSeatsBySession(env, { cacheTtl } = {}) {
  const result = {};
  if (!env.BOOKINGS_KV) return result;
  await Promise.all(RESERVATION_SESSIONS.map(async (session) => {
    try {
      const raw = await env.BOOKINGS_KV.get(`seats:${session.id}`, cacheTtl ? { cacheTtl } : undefined);
      const map = raw ? JSON.parse(raw) : {};
      result[session.id] = Object.values(map).reduce((sum, guests) => sum + Number(guests || 0), 0);
    } catch {
      result[session.id] = 0;
    }
  }));
  return result;
}

// Scheduled classes with confirmed online bookings added to the hand-entered count.
export async function sessionsWithLiveSeats(env, options) {
  const confirmed = await confirmedSeatsBySession(env, options);
  return RESERVATION_SESSIONS.map((session) => ({
    ...session,
    bookedGuests: Number(session.bookedGuests || 0) + (confirmed[session.id] || 0)
  }));
}

export async function setSeatConfirmation(env, booking, confirmed) {
  const key = `seats:${booking.sessionId}`;
  const raw = await env.BOOKINGS_KV.get(key);
  const map = raw ? JSON.parse(raw) : {};
  if (confirmed) {
    map[booking.id] = booking.participants;
  } else {
    delete map[booking.id];
  }
  await env.BOOKINGS_KV.put(key, JSON.stringify(map));
}

// Signed links for Miya's "confirm booking" page. The signing key is derived from an
// existing secret, so no new secret has to be configured.
async function hmacKey(env) {
  const base = env.BOOKING_LINK_SECRET || env.RESEND_API_KEY || "";
  return crypto.subtle.importKey(
    "raw",
    new TextEncoder().encode(`miyaspaints-booking-links:${base}`),
    { name: "HMAC", hash: "SHA-256" },
    false,
    ["sign"]
  );
}

export async function bookingToken(env, id) {
  const signature = await crypto.subtle.sign("HMAC", await hmacKey(env), new TextEncoder().encode(id));
  return [...new Uint8Array(signature)].slice(0, 16).map((b) => b.toString(16).padStart(2, "0")).join("");
}

export async function verifyBookingToken(env, id, token) {
  if (!id || !token) return false;
  const expected = await bookingToken(env, id);
  if (expected.length !== token.length) return false;
  let diff = 0;
  for (let i = 0; i < expected.length; i += 1) diff |= expected.charCodeAt(i) ^ token.charCodeAt(i);
  return diff === 0;
}
