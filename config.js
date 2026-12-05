/*
  ─────────────────────────────────────────────────────────────
  EDIT THIS FILE to change anything on the invitation.
  Everything on the page is filled in from these values.
  Dates are "YYYY-MM-DDTHH:MM" in India time (24-hour clock).
  ─────────────────────────────────────────────────────────────
*/
window.WEDDING = {
  // The couple
  partnerOne: "Vibina",
  partnerOneFull: "Vibina Vincent",
  partnerTwo: "Jose",
  partnerTwoFull: "Jose Varghese",

  // Opening verse
  verse: "The Lord has done great things for us, and we are filled with joy.",
  verseRef: "Psalm 126:3",

  // Hosts (bride's parents) and the invitation wording
  hosts: "Mr. Vincent V A & Mrs. Bindu Vincent",
  hostsHome: "Veliyath House, West Angadi, Koratty",
  invite: "We cordially invite your esteemed presence & blessings, with family, on the auspicious occasion of the engagement of our daughter",
  partnerTwoParents: "Son of Mr. P T Varghese & Mrs. Moly Varghese, Potteparambil House, South Thanissery",

  timezone: "Asia/Kolkata",

  // The celebrations, in order. The countdown points at the next one.
  events: [
    {
      name: "Engagement",
      date: "2027-01-13T12:00",
      durationHours: 3,
      venue: "St. Mary's Forane Church",
      place: "Koratty",
      maps: "https://www.google.com/maps/search/?api=1&query=St.+Mary%27s+Forane+Church+Koratty",
      // optional second stop for the same event
      after: {
        name: "Reception",
        venue: "Queen Mary Parish Hall",
        place: "Koratty",
        maps: "https://www.google.com/maps/search/?api=1&query=Queen+Mary+Parish+Hall+Koratty"
      }
    },
    {
      name: "Marriage",
      date: "2027-01-17T15:00",
      durationHours: 3,
      note: "Will, Deo volente, be solemnised at",
      venue: "St. Xavier's Church",
      place: "South Thanissery, Mala",
      maps: "https://www.google.com/maps/search/?api=1&query=St.+Xavier%27s+Church+South+Thanissery+Mala"
    }
  ],

  quote: "When you love and laugh abundantly, you live a beautiful life.",

  bestWishes: "Iveena Vincent & Naveena Vincent",
  sharingHappiness: "Friends & Family",

  // Contact shown on the card; RSVPs go to this WhatsApp number
  contactName: "Vincent V A",
  phone: "+91 93875 23639",
  whatsapp: "919387523639",

  rsvp: {
    enabled: true,
    maxGuests: 8
  }
};
