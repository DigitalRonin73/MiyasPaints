import { CLOSED_DATES } from "./closed-dates.js";
import { HELD_CLASSES, RESERVATION_SESSIONS } from "./reservation-data.js";

export async function onRequestGet({ env }) {
  return jsonResponse({
    turnstileSiteKey: env.TURNSTILE_SITE_KEY || "",
    closedDates: CLOSED_DATES,
    heldClasses: HELD_CLASSES,
    reservationSessions: RESERVATION_SESSIONS
  });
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
