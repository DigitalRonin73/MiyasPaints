// Health check for the booking system, used by the hourly monitor.
// Returns only ok/failed per check, never secrets or booking details.

export async function onRequestGet({ env }) {
  const checks = {};

  checks.settings = ["RESEND_API_KEY", "RESEND_FROM_EMAIL", "RESERVATION_TO_EMAIL", "TURNSTILE_SECRET_KEY", "TURNSTILE_SITE_KEY"]
    .every((key) => Boolean(env[key]));

  checks.storage = Boolean(env.RESERVATION_RATE_LIMIT_KV && env.RESERVATION_PHOTO_PERMISSION_KV && env.BOOKINGS_KV);
  if (checks.storage) {
    try {
      await env.BOOKINGS_KV.get("health-check");
    } catch {
      checks.storage = false;
    }
  }

  // Confirms the email service accepts the key, without sending anything.
  try {
    const response = await fetch("https://api.resend.com/domains", {
      headers: { Authorization: `Bearer ${env.RESEND_API_KEY}` }
    });
    // 200 = key works. 401/403 with a "restricted" key still means the key is valid for sending.
    const body = response.ok ? "" : await response.text();
    checks.email = response.ok || /restricted/i.test(body);
  } catch {
    checks.email = false;
  }

  const ok = Object.values(checks).every(Boolean);
  return new Response(JSON.stringify({ ok, checks, checkedAt: new Date().toISOString() }), {
    status: ok ? 200 : 503,
    headers: { "Content-Type": "application/json", "Cache-Control": "no-store", "X-Robots-Tag": "noindex" }
  });
}
