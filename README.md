# Miya's Paints (Pinto Beetle)

Website and booking system for Pinto Beetle, Miya's sip and paint classes in Yomitan, Okinawa.
Live at https://miyaspaints.com (Japanese version: https://miyaspaints.com/ja/).

## How changes go live

1. Commit and push to `main` on GitHub.
2. GitHub Actions (`.github/workflows/deploy-cloudflare-pages.yml`) copies the public files into `dist/`,
   shrinks the images, and publishes to the Cloudflare Pages project `miyaspaints`. This takes about 1 minute.

Never publish with `wrangler pages deploy` from a computer; GitHub must stay the source of truth.
Codex follows the rules in `AGENTS.md`.

## What is where

| Path | What it is |
| --- | --- |
| `index.html`, `styles.css`, `script.js` | The website |
| `images/` | Images used on the site |
| `archive/images/` | Older images not used on the site (not published) |
| `404.html`, `robots.txt`, `sitemap.xml`, `_headers` | Not-found page, search engine files, security and cache headers |
| `functions/api/reservation.js` | Receives booking requests, checks them, saves them, and emails Miya and the customer |
| `functions/api/reservation-data.js` | Scheduled classes and seats |
| `functions/api/closed-dates.js` | Closed dates |
| `functions/api/config.js` | Booking settings the page loads (closed dates, classes, live seat counts) |
| `functions/api/booking.js` | Miya's "confirm booking" page, linked from each booking email |
| `functions/api/health.js` | Health check used by the monitor |
| `functions/ja/` | Serves the Japanese version at `/ja/` |
| `functions/lib/bookings.js` | Saved bookings and confirmed seats (Cloudflare KV `miyaspaints-bookings`) |
| `monitor/worker.js` | Hourly monitor (separate Cloudflare Worker `miyaspaints-monitor`) that emails Scott if bookings break |
| `scripts/optimize-images.py` | Image shrinking used during publishing |

## Settings in Cloudflare

Secrets (Pages project settings): `RESEND_API_KEY`, `TURNSTILE_SECRET_KEY`.
Other settings and storage bindings are in `wrangler.jsonc`.

## Local preview

```bash
npm install
cp .dev.vars.example .dev.vars   # fill in test values; never commit .dev.vars
npm run dev
```
