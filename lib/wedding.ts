/*
  ─────────────────────────────────────────────────────────────
  EDIT THIS FILE to change anything on the invitation.
  "first" is the name shown first (here the bride, whose family is hosting).
  Dates are the venue's local time, "YYYY-MM-DDTHH:MM" (24-hour clock),
  and utcOffset is that place's offset from UTC (India is "+05:30").
  ─────────────────────────────────────────────────────────────
*/
export const wedding = {
  first: "Vibina",
  firstFull: "Vibina Vincent",
  second: "Jose",
  secondFull: "Jose Varghese",

  verse: "The Lord has done great things for us and we are filled with joy",
  verseRef: "Psalm 126:3",

  // Hosts (bride's parents) and the invitation wording
  hosts: "Mr. Vincent V A & Mrs. Bindu Vincent",
  hostsHome: "Veliyath House, West Angadi, Koratty",
  invite: "With family, we cordially invite you to the Marriage of our Daughter",
  secondParents: "S/o Mr. P T Varghese & Mrs. Moly Varghese",
  secondHome: "Potteparambil House, South Thanissery",

  // Shown side by side in the marriage section, in this order
  families: [
    { side: "Bride's parents", names: ["Mr. Vincent V A", "Mrs. Bindu Vincent"], home: "Veliyath House, West Angadi, Koratty" },
    { side: "Groom's parents", names: ["Mr. P T Varghese", "Mrs. Moly Varghese"], home: "Potteparambil House, South Thanissery" }
  ],

  timezone: "Asia/Kolkata",
  utcOffset: "+05:30",

  marriage: {
    name: "Marriage",
    date: "2027-01-17T15:00",
    durationHours: 3,
    venue: "St. Xavier's Church",
    place: "South Thanissery, Mala",
    maps: "https://www.google.com/maps/search/?api=1&query=St.+Xavier%27s+Church+South+Thanissery+Mala",
    mapEmbedQuery: "St. Xavier's Church, South Thanissery, Mala, Kerala"
  },

  engagement: {
    name: "Engagement",
    date: "2027-01-13T12:00",
    venue: "St. Mary's Forane Church",
    place: "Koratty",
    maps: "https://www.google.com/maps/search/?api=1&query=St.+Mary%27s+Forane+Church+Koratty"
  },

  bestWishes: "Family & Friends",

  // RSVP: WhatsApp number with country code, digits only (e.g. "919876543210").
  // Leave empty to hide the "Confirm Attendance" section.
  whatsapp: "",
  whatsappName: "the Vincent family",
  maxGuests: 8,

  // Optional phone number shown at the bottom, e.g. "+91 98765 43210"
  phone: "",

  // Optional background music: put an mp3 in public/assets/ and write e.g. "/assets/music.mp3".
  // A music button appears; it only plays when a guest taps it.
  music: ""
};

export type Wedding = typeof wedding;
