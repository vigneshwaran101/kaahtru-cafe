// ─────────────────────────────────────────────────────────────────────
// Kaahtru, The Cafe: everything the website says lives in this file.
// Change a line here and the site changes. No other file needs editing.
//
// null means "not sent yet". The page shows a dashed "To be added" box
// in its place, so a missing fact never looks like a real one.
// Only put facts here that the owners have confirmed.
// ─────────────────────────────────────────────────────────────────────

export const content = {
  // false = ask Google and other search engines not to list the site yet.
  // Switch to true at launch, once the "To be added" boxes are filled.
  searchVisible: false,

  name: 'Kaahtru',
  subtitle: 'The Cafe',
  tagline: 'Escape the noise, feel the mountains.',

  // Photo at the top. Three sizes live in public/img/ so phones load the small one:
  // cafe-inside-480.webp, cafe-inside-768.webp, cafe-inside-1200.webp
  heroPhoto: {
    file: 'cafe-inside',
    alt: 'Inside Kaahtru: green walls, cane lamps and wooden tables by windows that look out on trees',
  },

  // The story. While draft is true the page marks it "Draft" until the owners approve the words.
  story: {
    draft: true,
    paragraphs: [
      'A quiet corner in the hills where good coffee, warm conversations and mountain air come together.',
    ],
  },

  // Menu: one block per section. Prices in rupees, numbers only. Example:
  // [
  //   { section: 'Coffee', items: [
  //     { name: 'Filter coffee', price: 60 },
  //     { name: 'Cold brew', price: 150, note: 'Short optional line' },
  //   ] },
  // ]
  menu: null,

  // Opening hours. Example: [{ days: 'Monday to Friday', time: '8:00 AM to 9:00 PM' }]
  hours: null,
  closedOn: null, // Example: 'Tuesdays'

  location: {
    address: null, // Example: 'Street, Town, District 600000'
    mapsUrl: 'https://share.google/oRVwq0GqPZcRxyDot',
  },

  contact: {
    phone: null, // Example: '+91 98765 43210'
    whatsapp: null, // Same format as phone. Shows a "Message on WhatsApp" button.
    instagram: null, // Full profile link. Example: 'https://www.instagram.com/handle/'
  },
};
