// Miya's confirm page, opened from the link in each booking email.
// GET shows the booking and a button. Only pressing the button (POST) changes anything,
// so email link scanners that open links automatically cannot confirm bookings.

import { loadBooking, saveBooking, setSeatConfirmation, verifyBookingToken } from "../lib/bookings.js";
import { RESERVATION_SESSIONS } from "./reservation-data.js";

export async function onRequestGet({ request, env }) {
  const url = new URL(request.url);
  const booking = await authorizedBooking(env, url.searchParams.get("id"), url.searchParams.get("t"));
  if (!booking) return page("Link not valid / リンクが無効です", "<p>This link is not valid or the booking has expired.</p>", 404);
  return page("Booking / 予約", bookingView(booking, url));
}

export async function onRequestPost({ request, env }) {
  const url = new URL(request.url);
  const form = await request.formData().catch(() => null);
  const booking = await authorizedBooking(env, form?.get("id"), form?.get("t"));
  if (!booking) return page("Link not valid / リンクが無効です", "<p>This link is not valid or the booking has expired.</p>", 404);

  const action = form.get("action");
  if (booking.sessionId && (action === "confirm" || action === "undo")) {
    const confirm = action === "confirm";
    await setSeatConfirmation(env, booking, confirm);
    booking.status = confirm ? "confirmed" : "requested";
    booking.updatedAt = new Date().toISOString();
    await saveBooking(env, booking);
  }
  return page("Booking / 予約", bookingView(booking, url, action));
}

async function authorizedBooking(env, id, token) {
  if (!(await verifyBookingToken(env, id, token))) return null;
  return loadBooking(env, id);
}

function bookingView(booking, url, action) {
  const session = RESERVATION_SESSIONS.find((item) => item.id === booking.sessionId);
  const confirmed = booking.status === "confirmed";
  const notice = action === "confirm"
    ? `<p class="ok">Confirmed. ${booking.participants} guest(s) were added to the seat count. / 確定しました。残席数に反映されました。</p>`
    : action === "undo"
      ? `<p class="ok">Confirmation removed. The seats are available again. / 確定を取り消しました。</p>`
      : "";
  const rows = [
    ["Name / お名前", booking.name],
    ["Class / クラス", booking.selectedClass],
    ["Date / 日付", `${booking.classDate} ${booking.preferredTime}`],
    ["Guests / 人数", `${booking.participants} (adults ${booking.adultParticipants}, kids ${booking.kidParticipants})`],
    ...(booking.largeCanvases > 0 ? [["F6 canvases / F6希望枚数", `${booking.largeCanvases} (+¥${(booking.largeCanvases * 500).toLocaleString("ja-JP")})`]] : []),
    ["Contact / 連絡先", [booking.email, booking.contact].filter(Boolean).join(" · ")],
    ["Status / 状態", confirmed ? "Confirmed / 確定済み" : "Not confirmed yet / 未確定"]
  ];
  const buttons = session
    ? `<form method="post" action="${escapeHtml(url.pathname)}">
         <input type="hidden" name="id" value="${escapeHtml(booking.id)}">
         <input type="hidden" name="t" value="${escapeHtml(url.searchParams.get("t") || "")}">
         ${confirmed
           ? `<button name="action" value="undo" class="secondary">Undo confirmation / 確定を取り消す</button>`
           : `<button name="action" value="confirm">Confirm booking / 予約を確定する</button>`}
       </form>`
    : `<p>This is a request for a new date, so there is no seat count to update. / 新しい日程のご相談のため、残席の更新はありません。</p>`;
  return `${notice}<table>${rows.map(([k, v]) => `<tr><th>${escapeHtml(k)}</th><td>${escapeHtml(v)}</td></tr>`).join("")}</table>${buttons}`;
}

function page(title, body, status = 200) {
  return new Response(`<!doctype html><html><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<meta name="robots" content="noindex"><title>${escapeHtml(title)}</title>
<style>body{font-family:Arial,sans-serif;background:#fff8f5;color:#2f2830;margin:0;padding:24px}main{max-width:560px;margin:auto;background:#fff;border:1px solid #ead9e9;border-radius:12px;padding:24px}
table{width:100%;border-collapse:collapse;margin:16px 0}th,td{text-align:left;padding:8px;border-bottom:1px solid #ead9e9}th{color:#5c3a62;width:40%}
button{background:#5c3a62;color:#fff;border:0;border-radius:8px;padding:14px 20px;font-size:16px;cursor:pointer}button.secondary{background:#fff;color:#5c3a62;border:1px solid #5c3a62}.ok{background:#eaf7ee;padding:10px;border-radius:8px}</style>
</head><body><main><h1>${escapeHtml(title)}</h1>${body}</main></body></html>`, {
    status,
    headers: { "Content-Type": "text/html; charset=utf-8", "Cache-Control": "no-store", "X-Robots-Tag": "noindex" }
  });
}

function escapeHtml(value) {
  return String(value ?? "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#39;");
}
