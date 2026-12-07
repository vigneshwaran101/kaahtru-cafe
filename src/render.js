// Turns src/content.js into the page's HTML. It runs when the site is built (and in the
// dev server), so visitors get finished HTML: nothing waits on JavaScript, and Google
// reads every word. Edit content.js, not this file, to change what the site says.

const esc = (value) =>
  String(value).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);

const has = (value) => value !== null && value !== undefined && value !== '' && !(Array.isArray(value) && value.length === 0);

// A dashed box standing in for a fact the owners haven't sent yet.
const todo = (what) => `<p class="todo"><span>To be added</span> ${esc(what)}</p>`;

const rupees = (n) => `₹${Number(n).toLocaleString('en-IN')}`;

const external = (href, label, cls = 'btn') =>
  `<a class="${cls}" href="${esc(href)}" target="_blank" rel="noopener">${esc(label)}</a>`;

function hero(c) {
  const f = c.heroPhoto.file;
  return `
  <header class="hero">
    <div class="hero-photo">
      <img src="/img/${esc(f)}-768.webp"
        srcset="/img/${esc(f)}-480.webp 480w, /img/${esc(f)}-768.webp 768w, /img/${esc(f)}-1200.webp 1200w"
        sizes="(min-width: 900px) 45vw, 100vw" width="1200" height="1600"
        alt="${esc(c.heroPhoto.alt)}" fetchpriority="high">
    </div>
    <div class="hero-text">
      <h1><span class="name">${esc(c.name)}</span> <span class="subtitle">${esc(c.subtitle)}</span></h1>
      <p class="tagline">${esc(c.tagline)}</p>
      <div class="btns">
        ${has(c.location.mapsUrl) ? external(c.location.mapsUrl, 'Get directions', 'btn btn--solid') : ''}
        <a class="btn" href="#menu">See the menu</a>
      </div>
    </div>
  </header>`;
}

function story(c) {
  const s = c.story;
  const body = has(s.paragraphs) ? s.paragraphs.map((p) => `<p>${esc(p)}</p>`).join('') : todo('Our story');
  return `
  <section class="block" id="story" aria-labelledby="story-h">
    <h2 id="story-h">Our story ${s.draft ? '<span class="draft">Draft</span>' : ''}</h2>
    ${body}
  </section>`;
}

function menu(c) {
  if (!has(c.menu)) {
    return `
  <section class="block" id="menu" aria-labelledby="menu-h">
    <h2 id="menu-h">Menu</h2>
    ${todo('Menu with prices')}
  </section>`;
  }
  const sections = c.menu
    .map(
      (sec) => `
    <div class="menu-section">
      <h3>${esc(sec.section)}</h3>
      <ul class="menu-list">
        ${sec.items
          .map(
            (it) => `<li>
          <span class="item">${esc(it.name)}${has(it.note) ? `<small>${esc(it.note)}</small>` : ''}</span>
          <span class="price">${has(it.price) ? rupees(it.price) : ''}</span>
        </li>`,
          )
          .join('')}
      </ul>
    </div>`,
    )
    .join('');
  return `
  <section class="block" id="menu" aria-labelledby="menu-h">
    <h2 id="menu-h">Menu</h2>
    ${sections}
  </section>`;
}

function visit(c) {
  const hours = has(c.hours)
    ? `<dl class="hours">${c.hours.map((h) => `<dt>${esc(h.days)}</dt><dd>${esc(h.time)}</dd>`).join('')}</dl>`
    : todo('Opening hours for each day');
  const closed = has(c.closedOn) ? `<p class="closed">Closed on ${esc(c.closedOn)}</p>` : '';
  const address = has(c.location.address) ? `<address>${esc(c.location.address)}</address>` : todo('Full address');
  const map = has(c.location.mapsUrl) ? `<div class="btns">${external(c.location.mapsUrl, 'Open in Google Maps')}</div>` : '';
  return `
  <section class="block" id="visit" aria-labelledby="visit-h">
    <h2 id="visit-h">Visit us</h2>
    <div class="cols">
      <div><h3>Hours</h3>${hours}${closed}</div>
      <div><h3>Where</h3>${address}${map}</div>
    </div>
  </section>`;
}

function contact(c) {
  const k = c.contact;
  const items = [];
  items.push(has(k.phone) ? `<a class="btn" href="tel:${esc(k.phone.replace(/[^\d+]/g, ''))}">Call ${esc(k.phone)}</a>` : todo('Phone number'));
  items.push(
    has(k.whatsapp) ? external(`https://wa.me/${k.whatsapp.replace(/\D/g, '')}`, 'Message on WhatsApp') : todo('WhatsApp number'),
  );
  items.push(has(k.instagram) ? external(k.instagram, 'Instagram') : todo('Instagram link'));
  return `
  <section class="block" id="contact" aria-labelledby="contact-h">
    <h2 id="contact-h">Say hello</h2>
    <div class="btns btns--stack">${items.join('')}</div>
  </section>`;
}

export function renderHead(c) {
  const title = `${c.name}, ${c.subtitle} | ${c.tagline}`;
  return `<title>${esc(title)}</title>
  <meta name="description" content="${esc(`${c.name}, ${c.subtitle}. ${c.tagline}`)}">${
    c.searchVisible ? '' : '\n  <meta name="robots" content="noindex, nofollow">'
  }`;
}

export function renderPage(c) {
  return `${hero(c)}
  <main>${story(c)}${menu(c)}${visit(c)}${contact(c)}
  </main>
  <footer class="foot"><p>© ${new Date().getFullYear()} ${esc(c.name)}, ${esc(c.subtitle)}</p></footer>`;
}
