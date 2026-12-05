# Jose & Vibina: wedding invitation website

Online invitation for the wedding of Jose Varghese with Vibina Vincent. The engagement, which the site highlights, is on Wednesday 13 January 2027 at St. Mary's Forane Church, Koratty; the wedding is on Sunday 17 January 2027 at St. Xavier's Church, South Thanissery, Mala.

Built with Next.js and exported as a static site. The page opens straight onto the card (ivory, cream roses, the couple illustration) and the names write themselves in, then:

- Save the date: live countdown to the engagement and a January 2027 calendar with both days marked
- The engagement: both families, the date, venue, Directions, Add to calendar (Google, plus an .ics file for iPhone and Outlook) and a map
- The wedding, with directions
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
