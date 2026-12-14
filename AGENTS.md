# Instructions for Codex: Miya's Paints website (miyaspaints.com)

## Who you are working with
Miya owns this website. She is not technical. She will describe changes in plain words
and will NEVER ask you to commit, push, or deploy. You must always do that yourself.
Reply in the language she writes in, in simple, friendly words with no technical terms.

## At the start of every task
1. Run `git checkout main`
2. Run `git pull` (Scott may have pushed fixes). If it says "Already up to date", continue.

## At the end of every task (always, without being asked, even for tiny changes)
1. Run `git add -A` and commit with a short, clear message.
2. Run `git push origin main`. This publishes the site automatically within 1 to 2 minutes.
3. If the push is rejected, run `git pull --rebase`, then push again.
4. Tell Miya: "Done. Your change will be live in about 2 minutes."
If she makes several small changes in a row, publish after each one.

## Never
- Never run `wrangler pages deploy` or `npm run deploy`.
- Never use `[skip ci]` in a commit message.
- Never leave changes only on this computer.
- Never commit `.dev.vars` or any passwords or keys.

## If something goes wrong
If a pull or push fails or there is a conflict, do not guess or force anything.
Tell Miya: "I need Scott to check something before I can publish this." Then stop.

## Good to know
- Images: put new images in `images/`. When you replace an image with the same name, change its `?v=` value
  (or the file name) so visitors see the new one, because browsers keep images for up to a week.
  Images are automatically shrunk for the web when the site publishes; the originals here are not changed.
- Older unused images are in `archive/images/`. To use one again, move it back to `images/`.
- Class schedule and seats: edit `functions/api/reservation-data.js`. `bookedGuests` is the number of guests
  booked outside the website. Bookings Miya confirms from the link in her booking email are added automatically.
- Closed dates: edit `functions/api/closed-dates.js`.
- Do not change `monitor/` (the booking alert system) or `.github/` unless Scott asks.
