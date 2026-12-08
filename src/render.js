// Turns src/content.js into the page's HTML. It runs when the site is built (and in the
// dev server), so visitors get finished HTML: the words and photos show even before
// any JavaScript loads, and Google reads every word. src/main.js only adds motion.
// Edit content.js, not this file, to change what the site says.

import images from './images.json' with { type: 'json' };

const esc = (value) =>
  String(value).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);

const has = (value) => value !== null && value !== undefined && value !== '' && !(Array.isArray(value) && value.length === 0);

const rupees = (n) => `₹${Number(n).toLocaleString('en-IN')}`;
const tel = (phone) => `tel:${phone.replace(/[^\d+]/g, '')}`;
const ext = (href, inner, cls = '', attrs = '') =>
  `<a class="${cls}" href="${esc(href)}" target="_blank" rel="noopener"${attrs}>${inner}</a>`;

const icon = {
  arrow: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 17 17 7M8.5 7H17v8.5"/></svg>',
  down: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 4v15M6 13l6 6 6-6"/></svg>',
  play: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5.5v13l11-6.5z" class="solid"/></svg>',
  insta: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="1" class="solid"/></svg>',
  phone: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 4h3l2 5-2.5 1.5a11 11 0 0 0 6 6L15 14l5 2v3a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2z"/></svg>',
  star: '<svg viewBox="0 0 24 24" aria-hidden="true"><path class="solid" d="M12 2.8l2.85 5.9 6.45.9-4.7 4.5 1.15 6.4L12 17.45 6.25 20.5l1.15-6.4-4.7-4.5 6.45-.9z"/></svg>',
  close: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg>',
  prev: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 5l-7 7 7 7"/></svg>',
  next: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 5l7 7-7 7"/></svg>',
  // Google's "G", so guests can see where the reviews come from.
  google:
    '<svg class="g" viewBox="0 0 48 48" aria-hidden="true"><path fill="#FFC107" d="M43.6 20.5H42V20H24v8h11.3C33.7 32.7 29.2 36 24 36c-6.6 0-12-5.4-12-12s5.4-12 12-12c3.1 0 5.8 1.2 7.9 3.1l5.7-5.7C34 6.1 29.3 4 24 4 12.9 4 4 12.9 4 24s8.9 20 20 20 20-8.9 20-20c0-1.3-.1-2.4-.4-3.5z"/><path fill="#FF3D00" d="M6.3 14.7l6.6 4.8C14.7 15.1 19 12 24 12c3.1 0 5.8 1.2 7.9 3.1l5.7-5.7C34 6.1 29.3 4 24 4 16.3 4 9.7 8.3 6.3 14.7z"/><path fill="#4CAF50" d="M24 44c5.2 0 9.9-2 13.4-5.2l-6.2-5.2C29.2 35.1 26.7 36 24 36c-5.2 0-9.6-3.3-11.3-7.9l-6.5 5C9.5 39.6 16.2 44 24 44z"/><path fill="#1976D2" d="M43.6 20.5H42V20H24v8h11.3c-.8 2.2-2.2 4.2-4.1 5.6l6.2 5.2C37 39.2 44 34 44 24c0-1.3-.1-2.4-.4-3.5z"/></svg>',
  // A hand-drawn cup of coffee for the hours card. The steam wisps drift.
  cup: `<svg class="doodle" viewBox="0 0 140 110" aria-hidden="true">
    <path class="steam" d="M58 34c-6-7 6-11 0-19"/><path class="steam s2" d="M72 36c-6-8 6-12 0-21"/><path class="steam s3" d="M86 34c-6-7 6-11 0-19"/>
    <path d="M40 48h60c0 22-11 38-30 38S40 70 40 48z"/><path d="M100 54c12-2 16 12 2 16"/>
    <path d="M26 92c14 8 74 8 90 0"/><path d="M34 88c10 4 62 4 74 0"/>
    <path d="M8 100c10-14 22-14 32-2M120 98c6-10 12-12 18-6"/></svg>`,
  notes: `<svg class="notes" viewBox="0 0 120 80" aria-hidden="true"><path d="M30 60V18l34-8v42"/><circle cx="22" cy="60" r="8" class="solid"/><circle cx="56" cy="52" r="8" class="solid"/><path d="M84 40V12l18 6"/><circle cx="78" cy="42" r="6" class="solid"/></svg>`,
  squiggle: '<svg class="squig" viewBox="0 0 120 10" preserveAspectRatio="none" aria-hidden="true"><path d="M2 6c10-6 18 6 28 0s18-6 28 0 18 6 28 0 18-6 30 0"/></svg>',
};

// A photo with a tiny blurred preview behind it, so slow connections see colour
// straight away instead of an empty box.
function photo(name, alt, sizes, { eager = false, cls = '', focus = '' } = {}) {
  const m = images[name];
  if (!m) throw new Error(`No photo called "${name}". Add it to scripts/images.mjs and run npm run images.`);
  const srcset = m.widths.map((w) => `/img/${name}-${w}.webp ${w}w`).join(', ');
  const src = `/img/${name}-${m.widths[Math.min(1, m.widths.length - 1)]}.webp`;
  return `<img${cls ? ` class="${cls}"` : ''} src="${src}" srcset="${srcset}" sizes="${sizes}" width="${m.w}" height="${m.h}" alt="${esc(alt)}" ${
    eager ? 'fetchpriority="high"' : 'loading="lazy" fetchpriority="low"'
  } decoding="async" style="background-image:url(${m.lqip})${focus ? `;object-position:${focus}` : ''}">`;
}
// Phones get a lighter hero file: about two pixels per screen dot is plenty for a photo under words.
const HERO_SIZES = '(max-width: 700px) 66vw, 100vw';
const srcsetOf = (name) => images[name].widths.map((w) => `/img/${name}-${w}.webp ${w}w`).join(', ');

// ── Hours: "11:00" → "11 AM"
const clock = (hhmm) => {
  const [h, m] = hhmm.split(':').map(Number);
  const hr = ((h + 11) % 12) + 1;
  return `${hr}${m ? `:${String(m).padStart(2, '0')}` : ''} ${h < 12 ? 'AM' : 'PM'}`;
};
const hoursLine = (h) => `${clock(h.open)} – ${clock(h.close)}`;
const shortDays = (days) => days.replace('Tuesday', 'Tue').replace('Sunday', 'Sun').replace(' to ', '–');

// Big headings. Screen readers read the plain words once (.sr); the eye gets each
// letter in its own box so it can roll into place. --n is the longest line's length:
// the stylesheet sizes the heading from it, so short lines go big and long ones fit.
const longest = (lines) => Math.max(...lines.map((l) => l.length));
function letters(line, start = 0) {
  let i = start;
  return line
    .split(' ')
    .map((word) => `<span class="wd">${[...word].map((ch) => `<span class="ch" style="--d:${(i++ * 0.028).toFixed(3)}">${esc(ch)}</span>`).join('')}</span>`)
    .join(' ');
}
function heading(lines, { tag = 'h2', id = '', cls = 'h2', split = true } = {}) {
  let n = 0;
  const visual = lines
    .map((l) => {
      const html = split ? letters(l, n) : esc(l);
      n += l.length;
      return `<span class="ln">${html}</span>`;
    })
    .join('');
  return `<${tag}${id ? ` id="${id}"` : ''} class="${cls}" style="--n:${longest(lines)}"${split ? ' data-split' : ''}><span class="sr">${esc(
    lines.join(' '),
  )}</span><span aria-hidden="true">${visual}</span></${tag}>`;
}
const eyebrow = (text, cls = '') => `<p class="eyebrow${cls ? ` ${cls}` : ''}"><span>${esc(text)}</span>${icon.squiggle}</p>`;

// The reference-style button: a label box and a filled arrow square.
const button = (href, label, { cls = '', external = false, attrs = '' } = {}) => {
  const inner = `<span class="btn-t">${esc(label)}</span><span class="btn-i">${icon.arrow}</span>`;
  const klass = `btn ${cls}`.trim();
  return external ? ext(href, inner, klass, attrs) : `<a class="${klass}" href="${esc(href)}"${attrs}>${inner}</a>`;
};

function intro(c) {
  return `
  <div class="intro" aria-hidden="true">
    <p class="intro-word">${[...c.name.toUpperCase()].map((ch, i) => `<span style="--i:${i}">${esc(ch)}</span>`).join('')}</p>
    <svg class="intro-waves" viewBox="0 0 200 40"><path d="M6 30c30-18 60-18 92 0s62 14 96-8"/><path d="M40 18c22-10 46-10 70 0"/></svg>
  </div>`;
}

function header(c) {
  const h = c.hours;
  const a = c.location.address;
  return `
  <a class="skip" href="#main">Skip to content</a>
  <header class="top" data-top>
    <a class="logo" href="#top" aria-label="${esc(c.name)}, ${esc(c.subtitle)}: back to top">
      <img src="/img/logo-mark.png" width="280" height="112" alt="">
      <span>${esc(c.name)}</span>
    </a>
    <div class="top-info">
      <p><b>${esc(shortDays(h.days))}</b> ${esc(hoursLine(h))}<br><b>${esc(h.closed.slice(0, 3))}</b> Closed</p>
      <p>${esc(a[1])}<br>${esc(a[2])}</p>
    </div>
    <button class="burger" type="button" aria-expanded="false" aria-controls="nav" aria-label="Open the menu" data-burger>
      <i></i><i></i><i></i>
    </button>
  </header>
  <div class="nav" id="nav" data-nav data-lenis-prevent inert>
    <figure class="nav-ph nav-ph1">${photo('mural', '', '20vw')}</figure>
    <figure class="nav-ph nav-ph2">${photo('sip', '', '20vw')}</figure>
    <nav aria-label="Main">
      <ul>
        ${[
          ['#top', 'Home'],
          ['#food', 'Food'],
          ['#about', 'About'],
          ['#reels', 'Reels'],
          ['#visit', 'Visit'],
        ]
          .map(([href, label], i) => `<li style="--i:${i}"><a href="${href}">${label}</a></li>`)
          .join('')}
      </ul>
    </nav>
    <div class="nav-foot">
      <div><p class="k">Find us</p><p>${esc(a[1])}<br>${esc(a[2])}</p></div>
      ${has(c.contact.phone) ? button(tel(c.contact.phone), 'Book a table') : '<span></span>'}
      <div><p class="k">Open</p><p>${esc(shortDays(h.days))} · ${esc(hoursLine(h))}</p>
        <p class="status" data-status data-open="${esc(h.open)}" data-close="${esc(h.close)}" data-closed="${esc(h.closed)}"><span class="dot"></span><span data-status-text>${esc(h.closed)} closed</span></p></div>
    </div>
  </div>`;
}

function hero(c) {
  const p = c.hero.photo;
  let n = 0;
  const lines = c.hero.lines
    .map((l) => {
      const html = letters(l, n);
      n += l.length;
      return `<span class="ln">${html}</span>`;
    })
    .join('');
  return `
  <section class="hero" id="top" aria-label="Welcome">
    <div class="hero-media" data-hero-media>
      <picture>
        <source media="(min-aspect-ratio: 1/1)" srcset="${srcsetOf(p.wide)}" sizes="100vw">
        ${photo(p.file, p.alt, HERO_SIZES, { eager: true })}
      </picture>
    </div>
    <div class="hero-shade"></div>
    <div class="hero-in" data-hero-in>
      <h1 class="hero-title" style="--n:${longest(c.hero.lines)};--w:${Math.max(...c.hero.lines.flatMap((l) => l.split(' ').map((w) => w.length)))}">
        <span class="sr">${esc(c.name)}, ${esc(c.subtitle)}. ${esc(c.hero.lines.join(' '))}</span>
        <span aria-hidden="true">${lines}</span>
      </h1>
    </div>
    <a class="hero-badge" href="#about" aria-label="Scroll down">
      <svg viewBox="0 0 120 120" aria-hidden="true"><defs><path id="ring" d="M60 60m-47 0a47 47 0 1 1 94 0a47 47 0 1 1-94 0"/></defs>
        <text><textPath href="#ring" textLength="292" lengthAdjust="spacing">${esc(`Scroll down • ${c.tagline.replace(',', ' •').replace('.', '')} • `.toUpperCase())}</textPath></text></svg>
      <span class="hero-badge-in">${icon.down}</span>
    </a>
    <p class="hero-text">${esc(c.hero.text)}</p>
    ${has(c.contact.phone) ? button(tel(c.contact.phone), 'Book a table', { cls: 'btn--light hero-btn' }) : ''}
  </section>`;
}

function about(c) {
  const a = c.about;
  return `
  <section class="about" id="about" aria-labelledby="about-h" data-about>
    <div class="about-stage">
      <div class="about-copy" data-about-copy>
        ${eyebrow(a.eyebrow)}
        ${heading(a.title, { id: 'about-h', cls: 'h2 about-title', split: false })}
        <p class="lede">${esc(a.text)}</p>
        ${button('#visit', 'Plan your visit')}
        ${has(a.note) ? `<p class="note">${esc(a.note)}</p>` : ''}
      </div>
      <div class="about-photos">
        ${a.photos.map((p, i) => `<figure class="ap ap${i + 1}" data-ap>${photo(p.file, p.alt, '(min-width: 900px) 22vw, 40vw')}</figure>`).join('')}
      </div>
    </div>
  </section>`;
}

function dishPrice(f) {
  if (has(f.prices)) {
    const vals = f.prices.map(([, v]) => v);
    return `${rupees(Math.min(...vals))}–${Math.max(...vals)}`;
  }
  return has(f.price) ? rupees(f.price) : '';
}

function food(c) {
  const f = c.food;
  return `
  <section class="food section" id="food" aria-labelledby="food-h">
    <div class="sec-head">
      <div>${eyebrow(f.eyebrow)}${heading(f.title, { id: 'food-h' })}</div>
      <p class="sec-side" data-reveal>${esc(f.text)}</p>
    </div>
    <ul class="dishes">
      ${c.favourites
        .map((d) => {
          const price = dishPrice(d);
          return `
        <li class="dish" data-dish>
          <figure class="dish-ph">${photo(d.photo, d.alt, '(min-width: 900px) 24vw, 120px', { focus: d.focus })}${has(d.tag) ? `<span class="dish-tag">${esc(d.tag)}</span>` : ''}</figure>
          <div class="dish-txt">
            <div class="dish-row"><h3>${esc(d.name)}</h3>${price ? `<p class="dish-price">${esc(price)}</p>` : ''}</div>
            <p class="dish-note">${esc(d.note)}</p>
            ${has(d.prices) ? `<p class="dish-prices">${d.prices.map(([k, v]) => `${esc(k)} ${rupees(v)}`).join(' · ')}</p>` : ''}
          </div>
        </li>`;
        })
        .join('')}
    </ul>
    ${menu(c)}
    ${has(c.contact.instagram) ? `<div class="sec-foot">${button(c.contact.instagram, 'More on Instagram', { external: true })}</div>` : ''}
  </section>`;
}

// The full menu, once the owners send it.
function menu(c) {
  if (!has(c.menu)) return '';
  return `
    <div class="full-menu">
      ${c.menu
        .map(
          (s) => `
        <div class="fm-sec" data-reveal>
          <h3>${esc(s.section)}</h3>
          <ul>${s.items.map((it) => `<li><span>${esc(it.name)}</span><i></i><span>${has(it.price) ? rupees(it.price) : ''}</span></li>`).join('')}</ul>
        </div>`,
        )
        .join('')}
    </div>`;
}

function stay(c) {
  const s = c.stay;
  // Each flying photo carries its own outline copy of the words, lined up with the
  // real ones. Where a photo covers the words you see the outline on top of it, so
  // both stay readable. Photo and copy only ever move (no repainting), so it's smooth.
  const inner = (ghost) => `
        ${eyebrow(s.eyebrow)}
        ${
          ghost
            ? `<p class="h2 stay-title" style="--n:${longest(s.title)}">${s.title.map((l) => `<span class="ln">${esc(l)}</span>`).join('')}</p>`
            : heading(s.title, { id: 'stay-h', cls: 'h2 stay-title', split: false })
        }
        <p class="stay-text">${esc(s.text)}</p>`;
  return `
  <section class="stay" id="inside" aria-labelledby="stay-h" data-stay>
    <div class="stay-stage" data-stay-stage>
      <div class="stay-copy" data-stay-copy>${inner(false)}</div>
      <div class="stay-photos">
        ${s.photos
          .map(
            (p, i) => `<figure class="fly fly${i + 1}" data-fly>${photo(p.file, p.alt, '(min-width: 900px) 30vw, 60vw')}<div class="fly-ghost" aria-hidden="true"><div class="stay-copy stay-ghost">${inner(true)}</div></div></figure>`,
          )
          .join('')}
      </div>
    </div>
  </section>`;
}

function more(c) {
  if (!has(c.more)) return '';
  return `
  <section class="strip" aria-label="More to do at ${esc(c.name)}" data-strip>
    <div class="strip-track" data-strip-track>
      ${c.more
        .map((m) =>
          has(m.photo)
            ? `
      <figure class="st">
        <div class="st-ph">${photo(m.photo, m.alt, '(min-width: 900px) 26vw, 72vw')}</div>
        <figcaption><span class="st-t">${esc(m.title)}</span><span class="st-x">${esc(m.text)}</span></figcaption>
      </figure>`
            : `
      <div class="st st--note">
        ${icon.notes}
        <p class="st-t">${esc(m.title)}!</p>
        <p class="st-x">${esc(m.text)}</p>
        ${has(c.contact.instagram) ? ext(c.contact.instagram, `${icon.insta}<span>${esc(c.contact.instagramHandle)}</span>`, 'st-link') : ''}
      </div>`,
        )
        .join('')}
    </div>
  </section>`;
}

function reels(c) {
  const r = c.reels;
  if (!has(r.list)) return '';
  return `
  <section class="reels section" id="reels" aria-labelledby="reels-h">
    <div class="sec-head">
      <div>${eyebrow(r.eyebrow)}${heading(r.title, { id: 'reels-h' })}</div>
      <p class="sec-side" data-reveal>${esc(r.text)}</p>
    </div>
    <div class="reel-rail" data-lenis-prevent-touch>
      <ul class="reel-row" data-reels>
        ${r.list
          .map(
            (x) => `
        <li>
          <a class="reel${x.playsHere ? '' : ' reel--out'}" href="https://www.instagram.com/reel/${esc(x.code)}/" target="_blank" rel="noopener"${
            x.playsHere ? ` data-reel="${esc(x.code)}" data-title="${esc(x.title)}" data-cursor="Play"` : ' data-cursor="Open"'
          }>
            ${photo(x.poster, '', '(min-width: 900px) 18vw, 62vw')}
            <span class="reel-play">${x.playsHere ? icon.play : icon.insta}</span>
            ${x.playsHere ? '' : '<span class="reel-tag">Opens Instagram</span>'}
            <span class="reel-title">${esc(x.title)}</span>
            <span class="sr">${x.playsHere ? 'Play reel' : 'Watch on Instagram'}: ${esc(x.title)}</span>
          </a>
        </li>`,
          )
          .join('')}
      </ul>
    </div>
    <dialog class="viewer" data-viewer data-lenis-prevent aria-label="Instagram reel">
      <div class="viewer-box">
        <div class="viewer-frame" data-viewer-frame></div>
        <div class="viewer-bar">
          <button type="button" class="vbtn" data-viewer-prev aria-label="Previous reel">${icon.prev}</button>
          <a class="viewer-link" data-viewer-link href="${esc(c.contact.instagram || '#')}" target="_blank" rel="noopener">Open in Instagram</a>
          <button type="button" class="vbtn" data-viewer-next aria-label="Next reel">${icon.next}</button>
        </div>
      </div>
      <button type="button" class="vbtn viewer-close" data-viewer-close aria-label="Close">${icon.close}</button>
    </dialog>
  </section>`;
}

function visit(c) {
  const v = c.visit;
  const h = c.hours;
  const l = c.location;
  const [p1, p2, p3] = v.photos;
  return `
  <section class="visit section" id="visit" aria-labelledby="visit-h">
    <div class="sec-head sec-head--center">
      ${eyebrow(v.eyebrow)}
      ${heading(v.title, { id: 'visit-h' })}
    </div>
    <div class="bento">
      <figure class="b b-a" data-tile>${photo(p1.file, p1.alt, '(min-width: 900px) 22vw, 50vw', { focus: p1.focus })}</figure>
      <figure class="b b-b" data-tile>${photo(p2.file, p2.alt, '(min-width: 900px) 46vw, 50vw', { focus: p2.focus })}</figure>
      <div class="b b-hours" data-tile>
        ${eyebrow('Opening hours')}
        <dl>
          <div><dt>${esc(shortDays(h.days))}</dt><dd>${esc(hoursLine(h))}</dd></div>
          <div><dt>${esc(h.closed)}</dt><dd>Closed</dd></div>
        </dl>
        <p class="status" data-status data-open="${esc(h.open)}" data-close="${esc(h.close)}" data-closed="${esc(h.closed)}"><span class="dot"></span><span data-status-text>${esc(h.days)}</span></p>
        ${icon.cup}
      </div>
      <div class="b b-where" data-tile>
        <div class="where-copy">
          ${eyebrow('Find us here', 'eyebrow--light')}
          <p class="where-addr">${l.address.map(esc).join('<br>')}</p>
          <div class="where-btns">
            ${button(l.directionsUrl, 'Get directions', { cls: 'btn--light', external: true })}
            ${has(c.contact.phone) ? `<a class="where-call" href="${tel(c.contact.phone)}">${icon.phone}<span>${esc(c.contact.phone)}</span></a>` : ''}
            ${has(c.contact.whatsapp) ? ext(`https://wa.me/${c.contact.whatsapp.replace(/\D/g, '')}`, `<span>WhatsApp us</span>`, 'where-call') : ''}
          </div>
        </div>
        <div class="where-map">
          <iframe src="${esc(l.embedUrl)}" title="Map: ${esc(c.name)} on Gray's Hill, Coonoor" loading="lazy" referrerpolicy="no-referrer-when-downgrade" allowfullscreen></iframe>
          ${ext(l.mapsUrl, 'Open in Google Maps', 'map-open')}
        </div>
      </div>
      <figure class="b b-f" data-tile>${photo(p3.file, p3.alt, '(min-width: 900px) 22vw, 100vw', { focus: p3.focus })}</figure>
    </div>
    ${has(c.goodToKnow) ? `<ul class="chips">${c.goodToKnow.map((g) => `<li data-chip>${esc(g)}</li>`).join('')}</ul>` : ''}
  </section>`;
}

// Longer quotes get a smaller size so every card reads well.
const quoteSize = (t) => (t.length < 45 ? 'q--s' : t.length < 90 ? 'q--m' : 'q--l');

function reviews(c) {
  const r = c.reviews;
  if (!has(r.quotes)) return '';
  const stars = `<span class="stars" aria-hidden="true">${icon.star.repeat(5)}</span>`;
  return `
  <section class="reviews section" id="reviews" aria-labelledby="reviews-h">
    <div class="sec-head">
      <div>${eyebrow(r.eyebrow)}${heading(r.title, { id: 'reviews-h' })}</div>
      ${ext(
        r.url,
        `<span class="score-n">${esc(r.rating)}</span><span class="score-r">${stars}<span class="score-src">${icon.google}<span>${esc(r.count)} reviews on Google</span></span></span>`,
        'score',
        ` aria-label="Rated ${esc(r.rating)} out of 5 from ${esc(r.count)} reviews on Google"`,
      )}
    </div>
    <div class="quotes" data-quotes>
      <ul class="quotes-track">
        ${r.quotes
          .map(
            (q) => `
        <li class="q ${quoteSize(q.text)}">
          ${ext(
            r.url,
            `<span class="q-top">${stars}${icon.google}</span>
            <span class="q-text">“${esc(q.text)}”</span>
            <span class="q-by"><span class="q-name">${esc(q.name)}</span><span class="q-src">Google review</span></span>`,
            'q-in',
            ' data-cursor="Read"',
          )}
        </li>`,
          )
          .join('')}
      </ul>
    </div>
  </section>`;
}

function bye(c) {
  const b = c.bye;
  return `
  <section class="bye" aria-labelledby="bye-h">
    <div class="bye-media" data-bye-media>${photo(b.photo, b.alt, '100vw')}</div>
    <div class="bye-shade"></div>
    <div class="bye-copy">
      ${eyebrow(b.eyebrow, 'eyebrow--light')}
      ${heading(b.title, { id: 'bye-h', cls: 'h2 bye-title' })}
      <p>${esc(b.text)}</p>
      ${has(c.contact.phone) ? button(tel(c.contact.phone), 'Call to book', { cls: 'btn--light' }) : ''}
    </div>
  </section>`;
}

function footer(c) {
  const h = c.hours;
  const a = c.location.address;
  const name = esc(c.name.toUpperCase());
  return `
  <footer class="foot">
    <nav class="foot-nav" aria-label="Footer">
      <a href="#top">Home</a><a href="#food">Food</a><a href="#about">About</a><a href="#visit">Visit</a>
      ${has(c.contact.instagram) ? ext(c.contact.instagram, 'Instagram') : ''}
    </nav>
    <div class="foot-giant" aria-hidden="true" data-giant>
      <div class="foot-giant-track">${`<span>${name}</span>`.repeat(4)}</div>
    </div>
    <div class="foot-cols">
      <div>
        <p class="k">Opening hours</p>
        <p>${esc(h.days)}:<br>${esc(hoursLine(h))}</p>
        <p>${esc(h.closed)}: Closed</p>
      </div>
      <p class="foot-mid">${esc(c.tagline)}</p>
      <div class="foot-r">
        <p class="k">Contact</p>
        ${has(c.contact.phone) ? `<p><a href="${tel(c.contact.phone)}">${esc(c.contact.phone)}</a></p>` : ''}
        ${has(c.contact.email) ? `<p><a href="mailto:${esc(c.contact.email)}">${esc(c.contact.email)}</a></p>` : ''}
        <p>${a.map(esc).join('<br>')}</p>
      </div>
    </div>
    <div class="foot-legal">
      ${has(c.contact.instagram) ? ext(c.contact.instagram, `${icon.insta}<span class="sr">Instagram</span>`, 'foot-ig') : '<span></span>'}
      <p>© ${new Date().getFullYear()} ${esc(c.name)}, ${esc(c.subtitle)}</p>
    </div>
  </footer>`;
}

export function renderHead(c) {
  const title = `${c.name}, ${c.subtitle} | ${c.place}`;
  const p = c.hero.photo;
  return `<title>${esc(title)}</title>
  <meta name="description" content="${esc(`${c.name}, ${c.subtitle}: ${c.hero.text}`)}">${
    c.searchVisible ? '' : '\n  <meta name="robots" content="noindex, nofollow">'
  }
  <link rel="preload" as="image" imagesrcset="${srcsetOf(p.wide)}" imagesizes="100vw" media="(min-aspect-ratio: 1/1)" fetchpriority="high">
  <link rel="preload" as="image" imagesrcset="${srcsetOf(p.file)}" imagesizes="${HERO_SIZES}" media="(max-aspect-ratio: 1/1)" fetchpriority="high">`;
}

export function renderPage(c) {
  return `${intro(c)}${header(c)}
  <main id="main">${hero(c)}${about(c)}${food(c)}${stay(c)}${more(c)}${reels(c)}${visit(c)}${reviews(c)}${bye(c)}
  </main>${footer(c)}`;
}
