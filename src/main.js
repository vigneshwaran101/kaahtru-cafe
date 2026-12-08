// Motion and small helpers. The page works without this file: every word, photo and
// link is already in the HTML. This adds smooth scrolling, the scroll scenes, the reel
// player and the live "Open now" label.

import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';

gsap.registerPlugin(ScrollTrigger);

const root = document.documentElement;
const motion = root.classList.contains('motion');
const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];
let lenis = null;

/* ── "Open now", always in Indian time ─────────────────────────── */
const DAYS = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
const toMins = (s) => {
  const [h, m] = s.split(':').map(Number);
  return h * 60 + m;
};
const label = (s) => {
  const [h, m] = s.split(':').map(Number);
  return `${((h + 11) % 12) + 1}${m ? `:${String(m).padStart(2, '0')}` : ''} ${h < 12 ? 'AM' : 'PM'}`;
};
function nowInIndia() {
  const parts = new Intl.DateTimeFormat('en-GB', {
    timeZone: 'Asia/Kolkata',
    weekday: 'long',
    hour: '2-digit',
    minute: '2-digit',
    hourCycle: 'h23',
  }).formatToParts(new Date());
  const get = (t) => parts.find((p) => p.type === t).value;
  return { day: get('weekday'), mins: Number(get('hour')) * 60 + Number(get('minute')) };
}
function updateStatus() {
  const now = nowInIndia();
  for (const el of $$('[data-status]')) {
    const { open, close, closed } = el.dataset;
    if (!open || !close) continue;
    const closedToday = now.day === closed;
    let state = 'closed';
    let text;
    if (!closedToday && now.mins >= toMins(open) && now.mins < toMins(close)) {
      state = 'open';
      text = `Open now · till ${label(close)}`;
    } else if (!closedToday && now.mins < toMins(open)) {
      text = `Closed now · opens ${label(open)}`;
    } else {
      const i = DAYS.indexOf(now.day);
      let next = DAYS[(i + 1) % 7];
      if (next === closed) next = DAYS[(i + 2) % 7];
      const when = next === DAYS[(i + 1) % 7] ? 'tomorrow' : next;
      text = closedToday ? `Closed today · back ${when}` : `Closed now · opens ${when} ${label(open)}`;
    }
    el.dataset.state = state;
    const t = $('[data-status-text]', el);
    if (t) t.textContent = text;
  }
}
updateStatus();
setInterval(updateStatus, 60_000);

/* ── Header turns solid once the hero is behind us ─────────────── */
const top = $('[data-top]');
const hero = $('.hero');
let heroH = hero ? hero.offsetHeight : 600;
let solid = null;
function onScroll() {
  const on = window.scrollY > heroH - 80;
  if (on !== solid) top.classList.toggle('is-solid', (solid = on));
}
window.addEventListener('scroll', onScroll, { passive: true });
window.addEventListener('resize', () => {
  heroH = hero ? hero.offsetHeight : 600;
  onScroll();
});
onScroll();

/* ── Menu overlay ──────────────────────────────────────────────── */
const burger = $('[data-burger]');
const nav = $('[data-nav]');
const isOpen = () => burger.getAttribute('aria-expanded') === 'true';
function setMenu(open) {
  root.classList.toggle('menu-open', open);
  nav.inert = !open;
  burger.setAttribute('aria-expanded', String(open));
  burger.setAttribute('aria-label', open ? 'Close the menu' : 'Open the menu');
  if (open) lenis?.stop();
  else lenis?.start();
}
burger.addEventListener('click', () => setMenu(!isOpen()));
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && isOpen()) {
    setMenu(false);
    burger.focus();
  }
});

/* ── In-page links glide to their section ──────────────────────── */
document.addEventListener('click', (e) => {
  const a = e.target.closest('a[href^="#"]');
  if (!a) return;
  const id = a.getAttribute('href').slice(1);
  const target = id === 'top' ? document.body : document.getElementById(id);
  if (!target) return;
  e.preventDefault();
  const wasOpen = isOpen();
  if (wasOpen) setMenu(false);
  const go = () => {
    // The pinned scenes are tall: land where their words are in view.
    let y = id === 'top' ? 0 : target.getBoundingClientRect().top + window.scrollY;
    if (id === 'about' && motion) y += (target.offsetHeight - window.innerHeight) * 0.74;
    if (lenis) lenis.scrollTo(y, { duration: 1.6 });
    else window.scrollTo({ top: y, behavior: motion ? 'smooth' : 'auto' });
  };
  if (wasOpen) setTimeout(go, 350);
  else go();
  if (id !== 'top' && id !== 'main') {
    const h = target.querySelector('h2') || target;
    h.setAttribute('tabindex', '-1');
    h.focus({ preventScroll: true });
  }
  history.replaceState(null, '', id === 'top' ? location.pathname : `#${id}`);
});

/* ── Reels: Instagram's player loads only when a reel is tapped ── */
const viewer = $('[data-viewer]');
const reelLinks = $$('[data-reel]');
let current = 0;
function showReel(i) {
  current = (i + reelLinks.length) % reelLinks.length;
  const a = reelLinks[current];
  const frame = $('[data-viewer-frame]');
  frame.innerHTML = '<p class="loading">Loading the reel…</p>';
  const iframe = document.createElement('iframe');
  iframe.src = `https://www.instagram.com/reel/${a.dataset.reel}/embed/`;
  iframe.title = `${a.dataset.title}: Instagram reel`;
  iframe.allow = 'autoplay; encrypted-media; picture-in-picture; fullscreen';
  iframe.allowFullscreen = true;
  frame.append(iframe);
  $('[data-viewer-link]').href = a.href;
  viewer.setAttribute('aria-label', a.dataset.title);
}
if (viewer && typeof viewer.showModal === 'function') {
  reelLinks.forEach((a, i) =>
    a.addEventListener('click', (e) => {
      if (e.metaKey || e.ctrlKey || e.shiftKey) return;
      e.preventDefault();
      showReel(i);
      viewer.showModal();
      lenis?.stop();
    }),
  );
  viewer.addEventListener('close', () => {
    $('[data-viewer-frame]').innerHTML = '';
    lenis?.start();
    reelLinks[current]?.focus({ preventScroll: true });
  });
  viewer.addEventListener('click', (e) => {
    if (e.target === viewer) viewer.close();
  });
  $('[data-viewer-close]').addEventListener('click', () => viewer.close());
  $('[data-viewer-prev]').addEventListener('click', () => showReel(current - 1));
  $('[data-viewer-next]').addEventListener('click', () => showReel(current + 1));
  viewer.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowLeft') showReel(current - 1);
    if (e.key === 'ArrowRight') showReel(current + 1);
  });
}

/* ── Reviews roll by on their own ──────────────────────────────── */
const quotes = $('[data-quotes]');
if (motion && quotes) {
  const track = $('.quotes-track', quotes);
  for (const q of [...track.children]) {
    const copy = q.cloneNode(true);
    copy.setAttribute('aria-hidden', 'true');
    $('a', copy)?.setAttribute('tabindex', '-1');
    track.append(copy);
  }
  quotes.classList.add('is-marquee');
}

/* ── Hand-drawn underlines draw in when they come into view ────── */
const drawObs = new IntersectionObserver(
  (entries) => {
    for (const e of entries) {
      if (e.isIntersecting) {
        e.target.classList.add('is-in');
        drawObs.unobserve(e.target);
      }
    }
  },
  { rootMargin: '0px 0px -12% 0px' },
);
$$('.eyebrow').forEach((el) => drawObs.observe(el));

/* ── The footer's outlined name loads its font only near the end ─ */
const giant = $('[data-giant]');
if (giant) {
  const near = new IntersectionObserver(
    (entries) => {
      if (entries.some((e) => e.isIntersecting)) {
        giant.classList.add('is-near');
        near.disconnect();
      }
    },
    { rootMargin: '1200px 0px' },
  );
  near.observe(giant);
}

/* ── Scroll scenes ─────────────────────────────────────────────── */
if (motion) {
  lenis = new Lenis({ lerp: 0.12, wheelMultiplier: 1 });
  lenis.on('scroll', ScrollTrigger.update);
  gsap.ticker.add((t) => lenis.raf(t * 1000));
  gsap.ticker.lagSmoothing(0);
  ScrollTrigger.config({ ignoreMobileResize: true });

  const below = (el) => el.getBoundingClientRect().top > window.innerHeight * 0.9;
  const mm = gsap.matchMedia();

  // Hero: the photo sinks slower than the page, the words lift and fade.
  gsap.to('[data-hero-media]', {
    yPercent: 22,
    scale: 1.06,
    ease: 'none',
    scrollTrigger: { trigger: hero, start: 'top top', end: 'bottom top', scrub: true },
  });
  gsap.to('[data-hero-in]', {
    yPercent: -45,
    opacity: 0,
    ease: 'none',
    scrollTrigger: { trigger: hero, start: 'top top', end: '70% top', scrub: true },
  });

  // Big headings: each letter rolls up into place.
  for (const h of $$('[data-split]')) {
    if (!below(h)) continue;
    const chars = $$('.ch', h);
    gsap.set(chars, { yPercent: 120, rotation: 10 });
    ScrollTrigger.create({
      trigger: h,
      start: 'top 88%',
      once: true,
      onEnter: () => gsap.to(chars, { yPercent: 0, rotation: 0, duration: 1.1, ease: 'expo.out', stagger: 0.024 }),
    });
  }

  // Small lines of text rise in.
  const reveal = $$('[data-reveal]').filter(below);
  gsap.set(reveal, { y: 34, opacity: 0 });
  ScrollTrigger.batch(reveal, {
    start: 'top 90%',
    once: true,
    onEnter: (els) => gsap.to(els, { y: 0, opacity: 1, duration: 1, ease: 'expo.out', stagger: 0.08 }),
  });

  // About: a stack of four photos splits into a grid, then flies to the corners
  // while the story appears in the middle.
  const about = $('[data-about]');
  if (about) {
    const stage = $('.about-stage', about);
    const copy = $('[data-about-copy]', about);
    const photos = $$('[data-ap]', about);
    const sx = [-1, 1, -1, 1];
    const sy = [-1, -1, 1, 1];
    const r0 = [-7, 5, -3, 8];
    const r1 = [-2, 2.5, 1.5, -1.5];
    const r2 = [-8, 7, 6, -7];
    let W = 0;
    let H = 0;
    let X = 0;
    let Y = 0;
    const measure = () => {
      const vw = stage.clientWidth;
      const vh = stage.clientHeight;
      const r = photos[0].getBoundingClientRect();
      W = r.width;
      H = r.height;
      if (vw < 700) {
        // Phones: two photos above the words, two below.
        const copyH = copy.offsetHeight;
        X = vw / 2 - W / 2 - 12;
        Y = Math.max(copyH / 2 + H / 2 + 14, vh / 2 - H / 2 - 70);
      } else {
        X = vw / 2 - W / 2 - Math.max(28, vw * 0.045);
        Y = vh / 2 - H / 2 - Math.max(74, vh * 0.09);
      }
    };
    measure();
    gsap.set(photos, { rotation: (i) => r0[i] });
    const tl = gsap.timeline({
      defaults: { ease: 'power3.inOut' },
      scrollTrigger: {
        trigger: about,
        start: 'top top',
        end: 'bottom bottom',
        scrub: 0.35,
        invalidateOnRefresh: true,
        onRefreshInit: measure,
      },
    });
    tl.to(photos, { x: (i) => sx[i] * W * 0.53, y: (i) => sy[i] * H * 0.53, rotation: (i) => r1[i], duration: 0.28 })
      .to(photos, { x: (i) => sx[i] * X, y: (i) => sy[i] * Y, rotation: (i) => r2[i], duration: 0.42 })
      .fromTo(copy, { opacity: 0, scale: 0.86, y: 40 }, { opacity: 1, scale: 1, y: 0, duration: 0.26, ease: 'power2.out' }, 0.42)
      .to(photos, { x: (i) => sx[i] * X * 1.06, y: (i) => sy[i] * Y * 1.08, rotation: (i) => r2[i] * 1.3, duration: 0.3, ease: 'none' });
  }

  // Food: each photo is uncovered from the bottom while it settles.
  const dishes = $$('[data-dish]').filter(below);
  for (const d of dishes) {
    gsap.set($('.dish-ph', d), { clipPath: 'inset(100% 0% 0% 0%)' });
    gsap.set($('.dish-ph img', d), { scale: 1.35 });
    gsap.set($('.dish-txt', d), { y: 24, opacity: 0 });
  }
  ScrollTrigger.batch(dishes, {
    start: 'top 88%',
    once: true,
    onEnter: (els) =>
      els.forEach((d, i) => {
        const t = gsap.timeline({ delay: i * 0.09 });
        t.to($('.dish-ph', d), { clipPath: 'inset(0% 0% 0% 0%)', duration: 1.2, ease: 'expo.inOut' })
          .to($('.dish-ph img', d), { scale: 1, duration: 1.6, ease: 'expo.out', clearProps: 'transform' }, 0.15)
          .to($('.dish-txt', d), { y: 0, opacity: 1, duration: 0.9, ease: 'expo.out' }, 0.5);
      }),
  });

  // Stay: the words hold still; photos fly up past them. Each photo carries an
  // outline copy of the words, moved the opposite way so it stays lined up.
  const stay = $('[data-stay]');
  if (stay) {
    const stage = $('[data-stay-stage]', stay);
    const flies = $$('[data-fly]', stay);
    const ghosts = flies.map((f) => $('.fly-ghost', f));
    // x and width as a share of the screen width; a = height / width.
    const desk = [
      { x: 0.05, w: 0.25, a: 1.22 },
      { x: 0.67, w: 0.27, a: 0.82 },
      { x: 0.1, w: 0.23, a: 1.28 },
      { x: 0.6, w: 0.28, a: 1.08 },
      { x: 0.03, w: 0.29, a: 0.78 },
      { x: 0.7, w: 0.25, a: 1.24 },
    ];
    const phone = [
      { x: 0.03, w: 0.6, a: 1.2 },
      { x: 0.38, w: 0.58, a: 0.86 },
      { x: 0.06, w: 0.54, a: 1.25 },
      { x: 0.4, w: 0.56, a: 1.08 },
      { x: 0.03, w: 0.62, a: 0.8 },
      { x: 0.38, w: 0.58, a: 1.2 },
    ];
    let geo = [];
    const measure = () => {
      const vw = stage.clientWidth;
      const vh = stage.clientHeight;
      stage.style.setProperty('--sw', `${vw}px`);
      stage.style.setProperty('--sh', `${vh}px`);
      const L = vw < 700 ? phone : desk;
      geo = flies.map((f, i) => {
        const l = L[i % L.length];
        const w = Math.round(l.w * vw);
        const h = Math.round(Math.min(w * l.a, vh * 0.62));
        f.style.width = `${w}px`;
        f.style.height = `${h}px`;
        return { x: Math.round(l.x * vw), w, h, vh };
      });
    };
    const step = 0.125;
    const span = 0.34;
    const render = (p) => {
      flies.forEach((f, i) => {
        const g = geo[i];
        const t = Math.min(1, Math.max(0, (p - i * step) / span));
        const y = Math.round(g.vh + 40 - t * (g.vh + g.h + 80));
        f.style.transform = `translate3d(${g.x}px, ${y}px, 0)`;
        ghosts[i].style.transform = `translate3d(${-g.x}px, ${-y}px, 0)`;
      });
    };
    measure();
    render(0);
    ScrollTrigger.create({
      trigger: stay,
      start: 'top 40%',
      end: 'bottom bottom',
      onRefresh: (st) => {
        measure();
        render(st.progress);
      },
      onUpdate: (st) => render(st.progress),
    });
    // The words grow a touch as you arrive (the outline copies too).
    gsap.fromTo(
      $$('.stay-copy', stay),
      { scale: 0.82, opacity: 0.2 },
      { scale: 1, opacity: 1, ease: 'none', scrollTrigger: { trigger: stay, start: 'top 85%', end: 'top top', scrub: true } },
    );
  }

  // Strip: the row slides sideways as you scroll down.
  const strip = $('[data-strip]');
  if (strip) {
    const track = $('[data-strip-track]', strip);
    gsap.fromTo(
      track,
      { x: () => window.innerWidth * 0.18 },
      {
        x: () => -(track.scrollWidth - window.innerWidth * 0.9),
        ease: 'none',
        scrollTrigger: { trigger: strip, start: 'top bottom', end: 'bottom top', scrub: true, invalidateOnRefresh: true },
      },
    );
  }

  // Reels: dealt like a hand of cards, then laid out in a row.
  mm.add('(min-width: 900px)', () => {
    const cards = $$('.reel-row > li');
    const mid = (cards.length - 1) / 2;
    gsap.fromTo(
      cards,
      { xPercent: (i) => (mid - i) * 82, y: (i) => Math.abs(i - mid) * 40 + 60, rotation: (i) => (i - mid) * 7 },
      {
        xPercent: 0,
        y: 0,
        rotation: 0,
        ease: 'power2.out',
        scrollTrigger: { trigger: '.reel-row', start: 'top 98%', end: 'top 40%', scrub: 0.3 },
      },
    );
  });

  // Visit: tiles rise and unfold one after another.
  const tiles = $$('[data-tile]').filter(below);
  gsap.set(tiles, { y: 70, opacity: 0, rotation: 1.5 });
  ScrollTrigger.batch(tiles, {
    start: 'top 92%',
    once: true,
    onEnter: (els) => gsap.to(els, { y: 0, opacity: 1, rotation: 0, duration: 1.2, ease: 'expo.out', stagger: 0.1 }),
  });
  const chips = $$('[data-chip]').filter(below);
  gsap.set(chips, { y: 20, opacity: 0, scale: 0.8 });
  ScrollTrigger.batch(chips, {
    start: 'top 95%',
    once: true,
    onEnter: (els) => gsap.to(els, { y: 0, opacity: 1, scale: 1, duration: 0.8, ease: 'back.out(2)', stagger: 0.05 }),
  });

  // See you: the night photo drifts against the scroll.
  gsap.fromTo(
    '[data-bye-media]',
    { yPercent: -10 },
    { yPercent: 10, ease: 'none', scrollTrigger: { trigger: '.bye', start: 'top bottom', end: 'bottom top', scrub: true } },
  );

  // Footer: the giant name rolls on its own and speeds up while you scroll.
  const gTrack = $('.foot-giant-track');
  if (gTrack) {
    const loop = gsap.to(gTrack, { xPercent: -50, ease: 'none', duration: 22, repeat: -1, paused: true });
    let calm;
    ScrollTrigger.create({
      trigger: '.foot',
      start: 'top bottom',
      end: 'bottom top',
      onToggle: (s) => (s.isActive ? loop.play() : loop.pause()),
      onUpdate: (s) => {
        loop.timeScale(1 + Math.min(5, Math.abs(s.getVelocity()) / 250));
        clearTimeout(calm);
        calm = setTimeout(() => gsap.to(loop, { timeScale: 1, duration: 0.9 }), 90);
      },
    });
  }

  // Mouse only: reels tilt toward the pointer, and a label follows it.
  if (matchMedia('(hover: hover) and (pointer: fine)').matches) {
    for (const el of $$('.reel')) {
      const rx = gsap.quickTo(el, 'rotationX', { duration: 0.6, ease: 'power3' });
      const ry = gsap.quickTo(el, 'rotationY', { duration: 0.6, ease: 'power3' });
      gsap.set(el, { transformPerspective: 900 });
      el.addEventListener('pointermove', (e) => {
        const r = el.getBoundingClientRect();
        ry(((e.clientX - r.left) / r.width - 0.5) * 14);
        rx(-((e.clientY - r.top) / r.height - 0.5) * 14);
      });
      el.addEventListener('pointerleave', () => {
        rx(0);
        ry(0);
      });
    }
    const cur = document.createElement('div');
    cur.className = 'cursor';
    cur.setAttribute('aria-hidden', 'true');
    document.body.append(cur);
    const cx = gsap.quickTo(cur, 'x', { duration: 0.5, ease: 'power3' });
    const cy = gsap.quickTo(cur, 'y', { duration: 0.5, ease: 'power3' });
    window.addEventListener('pointermove', (e) => {
      cx(e.clientX);
      cy(e.clientY);
    });
    document.addEventListener('pointerover', (e) => {
      const t = e.target.closest('[data-cursor]');
      if (t) {
        cur.textContent = t.dataset.cursor;
        cur.classList.add('is-on');
      }
    });
    document.addEventListener('pointerout', (e) => {
      const t = e.target.closest('[data-cursor]');
      if (t && !t.contains(e.relatedTarget)) cur.classList.remove('is-on');
    });
  }

  document.fonts?.ready.then(() => ScrollTrigger.refresh());
  window.addEventListener('load', () => ScrollTrigger.refresh());
}
