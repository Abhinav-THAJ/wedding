# Vibina & Jose: wedding invitation website

Online invitation for the marriage of Vibina Vincent with Jose Varghese: Sunday 17 January 2027, 3:00 pm, St. Xavier's Church, South Thanissery, Mala. The engagement is on 13 January 2027 at St. Mary's Forane Church, Koratty.

Built with Next.js and exported as a static site. The page opens straight onto the card (ivory, cream roses, the couple illustration) and the names write themselves in, then:

- Save the date: live countdown and a January 2027 calendar with both days marked
- The marriage: both families, the date, venue, Directions, Add to calendar (Google, plus an .ics file for iPhone and Outlook) and a map
- The engagement, with directions
- Confirm attendance: replies sent on WhatsApp (shown once a number is set)

## Changing details

Edit **`lib/wedding.ts`** only: names, wording, dates, venues, map links, the WhatsApp number for RSVPs, an optional phone number and optional background music.

The artwork in `public/assets/` was cut from the printed card.

## Preview locally

```
npm install
npm run dev
```

Then open http://localhost:3000.

## Put it online (free, GitHub Pages)

In the repo on GitHub: **Settings → Pages → Build and deployment → Source: GitHub Actions**. Every push to `main` then builds and publishes the site to `https://abhinav-thaj.github.io/wedding/` (see `.github/workflows/deploy.yml`).
