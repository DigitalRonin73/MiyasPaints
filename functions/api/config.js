import { CLOSED_DATES } from "./closed-dates.js";
import { HELD_CLASSES } from "./reservation-data.js";
import { sessionsWithLiveSeats, todayInOkinawa } from "../lib/bookings.js";

export async function onRequestGet({ env }) {
  const today = todayInOkinawa();
  // Seat counts include bookings Miya has confirmed from her emails.
  const sessions = await sessionsWithLiveSeats(env, { cacheTtl: 60 });

  return jsonResponse({
    turnstileSiteKey: env.TURNSTILE_SITE_KEY || "",
    // Only today and later are needed for booking.
    closedDates: CLOSED_DATES.filter((closedDate) => closedDate.date >= today),
    heldClasses: HELD_CLASSES,
    reservationSessions: sessions.filter((session) => session.date >= today)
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
