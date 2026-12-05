/*
  ─────────────────────────────────────────────────────────────
  EDIT THIS FILE to make the invitation yours.
  Everything on the page is filled in from these values.
  ─────────────────────────────────────────────────────────────
*/
window.WEDDING = {
  // The couple
  partnerOne: "Isla",
  partnerTwo: "Rohan",
  hostsLine: "Together with their families",

  // Date & time of the ceremony, in the venue's local time: "YYYY-MM-DDTHH:MM"
  date: "2027-02-13T16:00",
  durationHours: 8,                 // used for the calendar invite
  timezone: "",                     // optional, e.g. "Asia/Kolkata" or "Europe/London"

  // Venue
  venueName: "Larkspur House",
  venueAddress: "12 Old Mill Road, Riverton",
  mapsLink: "https://maps.google.com/?q=12+Old+Mill+Road+Riverton",

  // Schedule for the day, in order
  schedule: [
    { time: "4:00 PM", title: "Ceremony", detail: "On the garden terrace. Please be seated by 3:45." },
    { time: "5:00 PM", title: "Drinks & photographs", detail: "Lemonade, something stronger, and the rose garden." },
    { time: "7:00 PM", title: "Dinner", detail: "A long-table supper in the orangery." },
    { time: "9:00 PM", title: "Dancing", detail: "Until the band gives up, or we do." }
  ],

  // A few sentences about you two
  story:
    "We met in a crowded bookshop on a rainy Tuesday, both reaching for the last copy of the same novel. " +
    "Rohan let Isla have it. She lent it back a week later, with a note tucked inside. " +
    "Eight years, two cities and one very patient cat later, we'd love you there when we say yes.",

  // Practical notes for guests (add or remove lines freely)
  notes: [
    { title: "Dress code", text: "Garden formal. The ceremony is on grass, so leave the stilettos at home." },
    { title: "Staying over", text: "Rooms are held at The Riverton Inn under our names until 10 January." },
    { title: "Gifts", text: "Your company is the gift. If you'd like to give something more, a card is perfect." }
  ],

  // RSVP — replies are sent to you by WhatsApp and/or email.
  // whatsapp: full number with country code, digits only, e.g. "919876543210"
  rsvp: {
    replyBy: "2027-01-10",
    maxGuests: 4,
    whatsapp: "",
    email: ""
  },

  hashtag: "#IslaAndRohan"
};
