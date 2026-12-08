// ─────────────────────────────────────────────────────────────────────
// Kaahtru, The Cafe: everything the website says lives in this file.
// Change a line here and the site changes. No other file needs editing.
//
// null means "not sent yet": that part of the page is simply left out,
// so a missing fact never looks like a real one.
// Only put facts here that the owners have confirmed or published
// (Google Maps listing, Instagram @kaahtru_cafe, the cafe's posters).
//
// Photos are named, not linked: 'inside' means public/img/inside-*.webp.
// To add one, put the original in assets/, add a line to
// scripts/images.mjs and run: npm run images
// ─────────────────────────────────────────────────────────────────────

export const content = {
  // false = ask Google and other search engines not to list the site yet.
  // Switch to true at launch.
  searchVisible: false,

  name: 'Kaahtru',
  subtitle: 'The Cafe',
  tagline: 'Escape the noise, feel the mountains.',
  place: "Gray's Hill, Coonoor",

  hero: {
    // One line per entry: the big words at the top.
    lines: ['Escape the noise.', 'Feel the mountains.'],
    text: 'A hillside cafe in Coonoor. Good coffee, good food and a big view of the Nilgiris.',
    photo: { file: 'hero', wide: 'hero-wide', alt: 'Kaahtru’s deck: wooden tables, a vase of dry grass and blue hills beyond the railing' },
  },

  about: {
    eyebrow: 'About us',
    title: ['Come for the view.', 'Stay for the food.'],
    text: 'Kaahtru is a small cafe on Gray’s Hill. Pick a table by the big windows, order a filter coffee and slow down.',
    note: 'dogs welcome too!',
    // Four photos: they start as a stack and fan out to the corners.
    photos: [
      { file: 'inside', alt: 'Long wooden tables under a wavy rope ceiling' },
      { file: 'mural', alt: 'A painted mural of a woman among green leaves' },
      { file: 'lamps', alt: 'Cane lamps glowing over a small table' },
      { file: 'corner', alt: 'A quiet corner with dry grass and a window to the hills' },
    ],
  },

  food: {
    eyebrow: 'Our menu',
    title: ['From our kitchen'],
    text: 'Coffee, burgers, bakes and more. Made fresh on the hill.',
  },

  // Favourites with photos. Add price: 150 (numbers only) when known.
  // prices: [['Beef', 110], ['Chicken', 90]] shows two prices on one card.
  // tag: a small handwritten sticker on the photo. focus: which part of the photo to keep.
  favourites: [
    { name: 'Burgers', note: 'Triple smashed beef, Nashville, beet and more.', photo: 'burgers', alt: 'Three burgers on a wooden table' },
    { name: 'Cutlets', note: 'Crispy and golden.', prices: [['Chicken', 90], ['Beef', 110]], tag: 'most asked-for!', photo: 'cutlets', focus: '16% 60%', alt: 'Golden beef and chicken cutlets on a board' },
    { name: 'Salads', note: 'Eat clean, feel good.', photo: 'salad', alt: 'A fresh salad bowl with grilled chicken and peppers' },
    { name: 'Continental', note: 'Global flavours, made for you.', photo: 'skillet', alt: 'Two hot skillets with tomatoes and cheese' },
    { name: 'Pasta & pizza', note: 'Plus sandwiches and more.', photo: 'pasta', alt: 'A bowl of pesto pasta' },
    { name: 'Desserts', note: 'Lemon tart and cheesecake.', tag: 'best sellers!', photo: 'cheesecake', alt: 'A slice of strawberry cheesecake with a candle' },
    { name: 'Fresh bakes', note: 'Coffee-filled choco cookies and eggless butter croissants.', photo: 'bakes', alt: 'Baskets of cookies and croissants on the counter' },
    { name: 'Drinks', note: 'Filter coffee, cappuccino, shakes and coolers.', photo: 'sip', alt: 'A cool drink with a lemon slice, hills behind' },
  ],

  // The full menu with prices. Leave null until the owners send it.
  // [{ section: 'Coffee', items: [{ name: 'Filter coffee', price: 60 }] }]
  menu: null,

  stay: {
    eyebrow: 'Inside Kaahtru',
    title: ['Stay a little', 'longer.'],
    text: 'Work from here. Bring your dog. Watch the lights come on.',
    // These fly past the words as you scroll.
    photos: [
      { file: 'deck', alt: 'The deck at dusk with string lights' },
      { file: 'tart', alt: 'Lemon tart in front of the mural' },
      { file: 'dog', alt: 'A golden dog resting on the cafe floor' },
      { file: 'sourdough', alt: 'Salad with toasted sourdough' },
      { file: 'flowers', alt: 'Lilies and a bowl of marigolds on the counter' },
      { file: 'evening', alt: 'The cafe lit up in the evening' },
    ],
  },

  // The sliding strip of things to do. A card with no photo is a handwritten note.
  more: [
    { title: 'RC car track', text: 'Drive remote-control cars and diggers on our own track.', photo: 'rc', alt: 'Remote-control cars on the dirt track' },
    { title: 'Dogs welcome', text: 'Bring them along, inside and out.', photo: 'dog-2', alt: 'A black dog lying on the cafe floor' },
    { title: 'Live music', text: 'We host live music. Follow us on Instagram for the next one.' },
    { title: 'Celebrate here', text: 'Birthdays, anniversaries, workshops and private parties.', photo: 'cake', alt: 'A birthday cake topped with strawberries' },
    { title: 'Lights at night', text: 'The deck glows after sunset.', photo: 'lights', alt: 'String lights over the deck at night' },
    { title: 'Dig in the sand pit', text: 'Toy diggers and trucks to play with.', photo: 'rc-2', alt: 'A toy digger and dump truck in the sand pit' },
  ],

  reels: {
    eyebrow: 'On Instagram',
    title: ['Fresh from our reels'],
    text: 'Tap a reel to watch it.',
    // code = the part after /reel/ in the link.
    // playsHere: false = Instagram won't play that reel outside Instagram,
    // so its card opens Instagram instead of the player on this site.
    list: [
      { code: 'DgiCknFIOPt', title: 'Triple smashed beef burger', poster: 'reel-burger', playsHere: true },
      { code: 'DgcrBdLKUZC', title: 'Beat the blues', poster: 'reel-cooler', playsHere: true },
      { code: 'Dcd8KYjB12A', title: 'We are open', poster: 'reel-open', playsHere: false },
      { code: 'DdtxzwyB_G7', title: 'A taste of Coonoor', poster: 'view', playsHere: false },
      { code: 'DgNgfWcKpjo', title: 'Christmas cake mixing', poster: 'reel-xmas', playsHere: false },
    ],
  },

  // Opening hours. 24-hour clock, Indian time. The site shows "Open now" from these.
  hours: { days: 'Tuesday to Sunday', open: '11:00', close: '21:00', closed: 'Monday' },

  visit: {
    eyebrow: 'Come visit us',
    title: ['Come up for a coffee.', 'Stay for the sunset.'],
    // Tall photo, wide photo, small photo. focus = which part of the photo to keep.
    photos: [
      { file: 'view', alt: 'The deck looking out over the blue hills' },
      { file: 'welcome', alt: 'Rose petals spelling Welcome on the floor', focus: '50% 86%' },
      { file: 'hero', alt: 'Wooden tables on the deck, hills beyond the railing', focus: '50% 70%' },
    ],
  },

  location: {
    address: ['Near Pushpa Hospital', "Gray's Hill, Coonoor", 'Nilgiris, Tamil Nadu 643101'],
    mapsUrl: 'https://maps.google.com/?cid=14534452329432890599',
    directionsUrl: 'https://www.google.com/maps/dir/?api=1&destination=Kaahtru+Cafe%2C+Coonoor',
    embedUrl: 'https://maps.google.com/maps?cid=14534452329432890599&z=16&output=embed',
  },

  // Small facts from the Google listing.
  goodToKnow: ['Dine-in and takeaway', 'Free parking', 'Restroom', 'Cards and Google Pay', 'Dogs welcome', 'Live music', '₹200–400 for one'],

  contact: {
    phone: '+91 94891 42799',
    whatsapp: null, // Same format as phone. Adds a "WhatsApp us" button.
    instagram: 'https://www.instagram.com/kaahtru_cafe/',
    instagramHandle: '@kaahtru_cafe',
    email: null,
  },

  // From Google Maps. Update the numbers now and then.
  reviews: {
    eyebrow: 'Google reviews',
    title: ['What our guests say'],
    rating: 4.9,
    count: 114,
    url: 'https://maps.google.com/?cid=14534452329432890599',
    quotes: [
      { text: 'Good food, good coffee and good people. A beautiful place to sit at peace and work.', name: 'Avinash B.' },
      { text: 'Lovely place with a great vibe! Good food, nice ambience and friendly service.', name: 'Vijey' },
      { text: 'Must try spot in Coonoor. This place also has a RC playzone, which will be engaging too!', name: 'Deepan D.' },
      { text: 'The best pet friendly cafe… Ambience is top notch.', name: 'Roshan S.' },
      { text: 'The food was delicious and totally worth the price… the RC construction activity was super fun to try out.', name: 'Shell M.' },
      { text: 'A truly delightful experience!', name: 'Shanthi M.' },
    ],
  },

  bye: {
    eyebrow: 'Save your seat',
    title: ['See you on the hill.'],
    text: 'Call us to book a table, a birthday or a private party.',
    photo: 'night',
    alt: 'Night falls over the valley, town lights below the hills',
  },
};
