/*
  ─────────────────────────────────────────────────────────────
  EDIT THIS FILE to change anything on the invitation.
  Everything on the page is filled in from these values.
  Dates are "YYYY-MM-DDTHH:MM" in India time (24-hour clock).
  ─────────────────────────────────────────────────────────────
*/
window.WEDDING = {
  groom: "Jose",
  groomFull: "Jose Varghese",
  bride: "Vibina",
  brideFull: "Vibina Vincent",

  verse: "The Lord has done great things for us and we are filled with joy",
  verseRef: "Psalm 126:3",

  // Hosts (groom's parents) and the invitation wording
  hosts: "Mr. P T Varghese & Mrs. Moly Varghese",
  hostsHome: "Potteparambil House, South Thanissery",
  invite: "With family, we cordially invite you to the Marriage of our Son",
  brideParents: "D/o Mr. Vincent V A & Mrs. Bindu Vincent",
  brideHome: "Veliyath House, West Angadi, Koratty",

  // Shown side by side in the ceremony section
  families: [
    { side: "Groom's parents", names: ["Mr. P T Varghese", "Mrs. Moly Varghese"], home: "Potteparambil House, South Thanissery" },
    { side: "Bride's parents", names: ["Mr. Vincent V A", "Mrs. Bindu Vincent"], home: "Veliyath House, West Angadi, Koratty" }
  ],

  timezone: "Asia/Kolkata",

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

  // RSVP: replies are sent to this WhatsApp number (country code + number, digits only,
  // e.g. "919876543210"). Leave empty to hide the "Confirm attendance" section.
  whatsapp: "",
  whatsappName: "the Varghese family",
  maxGuests: 8,

  // Optional phone number shown at the bottom, e.g. "+91 98765 43210"
  phone: "",

  // Optional background music: put an mp3 in assets/ and write its path, e.g. "assets/music.mp3".
  // A small music button appears; it only plays when a guest taps it.
  music: ""
};
