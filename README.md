# Jose & Vibina: wedding invitation website

Online invitation for the marriage of Jose Varghese with Vibina Vincent: Sunday 17 January 2027, 3:00 pm, St. Xavier's Church, South Thanissery, Mala. The engagement is on 13 January 2027 at St. Mary's Forane Church, Koratty.

The page opens straight onto the card (ivory, cream roses, the couple illustration), then:

- Save the date: live countdown and a January 2027 calendar with both days marked
- The marriage: both families, the date, venue, Directions, Add to calendar (Google, plus an .ics file for iPhone and Outlook) and a map
- The engagement, with directions
- Confirm attendance: replies sent on WhatsApp (shown once a number is set)

## Changing details

Edit **`config.js`** only: names, wording, dates, venues, map links, the WhatsApp number for RSVPs and an optional phone number.

The artwork in `assets/` was cut from the printed card.

## Preview locally

```
python -m http.server 5173
```

Then open http://localhost:5173.

## Put it online (free, GitHub Pages)

In the repo on GitHub: **Settings → Pages → Build and deployment → Source: Deploy from a branch**, pick `main` and `/ (root)`, save. The site appears at `https://abhinav-thaj.github.io/wedding/` within a minute or two.
