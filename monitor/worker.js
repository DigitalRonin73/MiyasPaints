// Pinto Beetle booking monitor (Cloudflare Worker, runs every hour).
//
// 1. Checks https://miyaspaints.com/api/health (settings, storage, email service).
// 2. Looks for booking requests whose email to Miya failed (saved as failed:<id>).
// If anything is wrong, it emails Scott through Cloudflare Email Routing, which does
// not depend on the booking email service (Resend), so alerts still arrive if Resend is down.
//
// Deployed separately from the website as the Worker "miyaspaints-monitor".
// Bindings: BOOKINGS_KV (same namespace as the website), ALERT_EMAIL (send_email), TEST_KEY (text).

import { EmailMessage } from "cloudflare:email";

const ALERT_TO = "asbennett84@gmail.com";
const ALERT_FROM = "alerts@miyaspaints.com";
const HEALTH_ALERT_COOLDOWN_SECONDS = 6 * 60 * 60; // repeat a health alert at most every 6 hours

export default {
  async scheduled(event, env, ctx) {
    ctx.waitUntil(runChecks(env));
  },

  // Manual check: /check?key=<TEST_KEY> runs the checks; add &test=1 to send a test alert.
  async fetch(request, env) {
    const url = new URL(request.url);
    if (url.pathname !== "/check" || !env.TEST_KEY || url.searchParams.get("key") !== env.TEST_KEY) {
      return new Response("Pinto Beetle monitor", { status: 200 });
    }
    if (url.searchParams.get("test") === "1") {
      await sendAlert(env, "Test alert: booking monitor is working",
        "This is a test from the Pinto Beetle booking monitor.\n\nIf you received this, alerts will reach you if bookings ever stop working.");
    }
    const result = await runChecks(env);
    return Response.json(result);
  }
};

async function runChecks(env) {
  const problems = [];

  // 1. Health check
  let health = null;
  try {
    const response = await fetch("https://miyaspaints.com/api/health", { headers: { "Cache-Control": "no-store" } });
    health = await response.json().catch(() => null);
    if (!response.ok || !health?.ok) {
      const failed = health?.checks ? Object.entries(health.checks).filter(([, ok]) => !ok).map(([name]) => name) : ["no response"];
      problems.push(`Health check failed: ${failed.join(", ")} (HTTP ${response.status}).`);
    }
  } catch (error) {
    problems.push(`Health check could not reach the website: ${error.message}`);
  }

  if (problems.length) {
    const recent = await env.BOOKINGS_KV.get("monitor:health-alerted");
    if (!recent) {
      await sendAlert(env, "Booking system problem on miyaspaints.com",
        `${problems.join("\n")}\n\nCustomers may not be able to book until this is fixed.\nCheck: https://miyaspaints.com/api/health`);
      await env.BOOKINGS_KV.put("monitor:health-alerted", new Date().toISOString(), { expirationTtl: HEALTH_ALERT_COOLDOWN_SECONDS });
    }
  } else {
    await env.BOOKINGS_KV.delete("monitor:health-alerted");
  }

  // 2. Booking requests whose email to Miya failed
  const failedList = await env.BOOKINGS_KV.list({ prefix: "failed:" });
  const newFailures = [];
  for (const key of failedList.keys) {
    const id = key.name.slice("failed:".length);
    if (await env.BOOKINGS_KV.get(`monitor:alerted:${id}`)) continue;
    const raw = await env.BOOKINGS_KV.get(key.name);
    if (raw) newFailures.push(JSON.parse(raw));
  }
  if (newFailures.length) {
    const lines = newFailures.map((f) => `- ${f.failedAt}: ${f.name}, class date ${f.classDate} (ID ${f.id})\n  Error: ${f.error}`);
    await sendAlert(env, `${newFailures.length} booking email(s) to Miya failed`,
      `These booking requests were saved, but the email to Miya did not send:\n\n${lines.join("\n")}\n\nThe customers saw an error and may try again. Details are saved in Cloudflare KV (miyaspaints-bookings).`);
    await Promise.all(newFailures.map((f) => env.BOOKINGS_KV.put(`monitor:alerted:${f.id}`, "1", { expirationTtl: 60 * 60 * 24 * 8 })));
  }

  return { checkedAt: new Date().toISOString(), healthOk: problems.length === 0, problems, newFailedEmails: newFailures.length };
}

async function sendAlert(env, subject, body) {
  const raw = [
    `From: Pinto Beetle Monitor <${ALERT_FROM}>`,
    `To: ${ALERT_TO}`,
    `Subject: ${subject}`,
    `Message-ID: <${crypto.randomUUID()}@miyaspaints.com>`,
    `Date: ${new Date().toUTCString()}`,
    "MIME-Version: 1.0",
    "Content-Type: text/plain; charset=utf-8",
    "",
    body
  ].join("\r\n");
  await env.ALERT_EMAIL.send(new EmailMessage(ALERT_FROM, ALERT_TO, raw));
}
