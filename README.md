# Wedding invitation website

A one-page wedding invitation: guests tap a wax seal, the envelope opens, and the card becomes the page. It covers the date, schedule, venue (Maps + Google Calendar), your story, notes for guests and an RSVP form.

## Make it yours

Edit **`config.js`** only. Names, date, venue, schedule, story, notes and RSVP settings all live there.

For RSVPs, set `rsvp.whatsapp` (country code + number, digits only, e.g. `919876543210`) and/or `rsvp.email`. Guests then get a "Send on WhatsApp" / "Send by email" button with their reply already written.

## Preview locally

```
python -m http.server 5173
```

Then open http://localhost:5173.

## Put it online (free, GitHub Pages)

1. Push to GitHub.
2. In the repo: **Settings → Pages → Build and deployment → Source: Deploy from a branch**, pick `main` and `/ (root)`, save.
3. Your site will be at `https://<your-username>.github.io/wedding/` in a minute or two.
