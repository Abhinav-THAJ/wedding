# Vibina & Jose: invitation website

Online invitation for the engagement (13 January 2027, St. Mary's Forane Church, Koratty) and marriage (17 January 2027, St. Xavier's Church, South Thanissery, Mala) of Vibina Vincent and Jose Varghese.

Guests tap the gold seal, the envelope opens, and the card becomes the page: the blessing, both families, each celebration with directions and an "Add to calendar" link, and an RSVP form that sends the reply on WhatsApp.

## Changing details

Edit **`config.js`** only. Names, wording, events, venues, map links, the contact number and the WhatsApp number for RSVPs all live there. Set `rsvp.enabled` to `false` to hide the RSVP form.

## Preview locally

```
python -m http.server 5173
```

Then open http://localhost:5173.

## Put it online (free, GitHub Pages)

1. Push to GitHub.
2. In the repo: **Settings → Pages → Build and deployment → Source: Deploy from a branch**, pick `main` and `/ (root)`, save.
3. Your site will be at `https://<your-username>.github.io/wedding/` in a minute or two.
