/*
  ─────────────────────────────────────────────────────────────
  EDIT THIS FILE to change anything on the invitation.
  "first" is shown first (Vibina, with her family's line above her name),
  "second" after (Jose, with his family's line below his name).
  Dates are the venue's local time, "YYYY-MM-DDTHH:MM" (24-hour clock),
  and utcOffset is that place's offset from UTC (India is "+05:30").
  ─────────────────────────────────────────────────────────────
*/
export const wedding = {
  first: {
    name: "Vibina",
    full: "Vibina Vincent",
    relation: "D/o.",
    side: "Bride's parents",
    parents: ["Mr. Vincent V A", "Mrs. Bindu Vincent"],
    home: "Veliyath House, West Angadi, Koratty"
  },
  second: {
    name: "Jose",
    full: "Jose Varghese",
    relation: "S/o.",
    side: "Groom's parents",
    parents: ["Mr. P T Varghese", "Mrs. Molly Varghese"],
    home: "Potteparambil House, South Thanissery"
  },

  verse: "The Lord has done great things for us and we are filled with joy",
  verseRef: "Psalm 126:3",
  invite: "With family, we cordially invite you to the Wedding of",

  timezone: "Asia/Kolkata",
  utcOffset: "+05:30",

  // The main event (this card is from the side hosting the engagement): countdown, calendar, map and
  // "Add to calendar" are all for this one. The wedding below is only mentioned briefly.
  engagement: {
    name: "Engagement",
    date: "2027-01-13T12:00",
    durationHours: 2,
    venue: "St. Mary's Forane Church",
    place: "Koratty",
    maps: "https://maps.app.goo.gl/XKrrrqdnWEvUsp1dA", // the location the family shared
    mapEmbedQuery: "St. Mary's Forane Church, Koratty, Kerala"
  },

  wedding: {
    name: "Wedding",
    date: "2027-01-17T15:00",
    durationHours: 3,
    venue: "St. Xavier's Church",
    place: "South Thanissery, Mala",
    maps: "https://www.google.com/maps/search/?api=1&query=St.+Xavier%27s+Church+South+Thanissery+Mala",
    mapEmbedQuery: "St. Xavier's Church, South Thanissery, Mala, Kerala"
  },

  bestWishes: "Family & Friends",

  // Where the site lives. Link previews (WhatsApp, Facebook, etc.) need full addresses for the card picture.
  siteUrl: "https://vibinaandjoseweddinginvitation.pixiewebs.com/",

  // RSVP: WhatsApp number with country code, digits only (e.g. "919876543210").
  // Leave empty to hide the "Confirm Attendance" section.
  whatsapp: "",
  whatsappName: "the family",
  maxGuests: 8,

  // WhatsApp chat button (bottom-left corner): number with country code, digits only. Leave empty to hide it.
  chat: "917510298035",
  chatMessage: "Hello! I'm writing about Vibina & Jose's engagement.",

  // Optional phone number shown at the bottom, e.g. "+91 98765 43210"
  phone: "",

  // Optional background music: put an mp3 in public/assets/ and write e.g. "/assets/music.mp3".
  // A music button appears; it only plays when a guest taps it.
  music: "/assets/music.mp3"
};

export type Wedding = typeof wedding;
export type Person = Wedding["first"];
export type WeddingEvent = Wedding["engagement"];

/** "S/o. Mr. P T Varghese & Mrs. Molly Varghese" */
export const parentsLine = (p: Person) => `${p.relation} ${p.parents.join(" & ")}`;
