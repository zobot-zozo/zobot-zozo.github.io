/* ════════════════════════════════════════════════════════════
   Bhargavi & Nitheesh — starry invitation engine
   stars · stardust cursor · morpho butterflies · transitions
   ════════════════════════════════════════════════════════════ */

(() => {
'use strict';

const REDUCED = matchMedia('(prefers-reduced-motion: reduce)').matches;
const TOUCH   = matchMedia('(hover: none)').matches;
const DPR     = Math.min(devicePixelRatio || 1, 2);

let W = innerWidth, H = innerHeight;

document.body.classList.add('locked');          // no scrolling until unlocked

/* ──────────────────────────────────────────────────────────
   The morpho butterfly — one detailed SVG wing, mirrored.
   ────────────────────────────────────────────────────────── */

const WING_SVG = `
<svg viewBox="-6 -8 118 178" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <linearGradient id="bfWingGrad" x1="0" y1="0.1" x2="1" y2="0.45">
      <stop offset="0"    stop-color="#0a1f63"/>
      <stop offset="0.42" stop-color="#1b55e0"/>
      <stop offset="0.74" stop-color="#3f9bff"/>
      <stop offset="1"    stop-color="#9fe8ff"/>
    </linearGradient>
    <linearGradient id="bfHindGrad" x1="0" y1="0" x2="0.9" y2="1">
      <stop offset="0"    stop-color="#0a1f63"/>
      <stop offset="0.5"  stop-color="#1e63e8"/>
      <stop offset="0.85" stop-color="#4cc9f0"/>
      <stop offset="1"    stop-color="#bff0ff"/>
    </linearGradient>
    <radialGradient id="bfBaseGlow" cx="0.04" cy="0.42" r="0.85">
      <stop offset="0"   stop-color="#d8f1ff" stop-opacity="0.85"/>
      <stop offset="0.3" stop-color="#3f8cff" stop-opacity="0.25"/>
      <stop offset="1"   stop-color="#000a2e" stop-opacity="0"/>
    </radialGradient>
  </defs>

  <!-- forewing -->
  <g>
    <path d="M4,66 C9,34 31,8 60,3 C84,-1 104,12 103,32 C102,52 82,70 54,78 C34,84 11,80 4,66 Z"
          fill="url(#bfWingGrad)" stroke="#040d2c" stroke-width="5.5" stroke-linejoin="round"/>
    <!-- veins -->
    <g fill="none" stroke="#061536" stroke-width="1.3" opacity="0.5" stroke-linecap="round">
      <path d="M8,62 C28,44 56,26 90,18"/>
      <path d="M8,64 C32,52 62,42 97,33"/>
      <path d="M8,66 C32,62 60,57 91,49"/>
      <path d="M10,68 C34,68 56,66 78,62"/>
      <path d="M30,38 C36,46 42,54 46,62"/>
    </g>
    <!-- white edge spots -->
    <g fill="#eef9ff">
      <circle cx="93" cy="14" r="2.3"/>
      <circle cx="100" cy="25" r="1.9"/>
      <circle cx="100" cy="38" r="2.2"/>
      <circle cx="92"  cy="50" r="1.7"/>
      <circle cx="79"  cy="61" r="1.9"/>
      <circle cx="64"  cy="70" r="1.5"/>
    </g>
  </g>

  <!-- hindwing -->
  <g>
    <path d="M6,74 C22,69 42,75 54,89 C66,103 65,129 49,145 C34,160 12,153 6,131 C1,114 2,90 6,74 Z"
          fill="url(#bfHindGrad)" stroke="#040d2c" stroke-width="5.5" stroke-linejoin="round"/>
    <g fill="none" stroke="#061536" stroke-width="1.3" opacity="0.5" stroke-linecap="round">
      <path d="M10,82 C26,90 40,102 50,118"/>
      <path d="M8,94 C22,104 34,118 40,134"/>
      <path d="M8,106 C18,116 26,128 30,142"/>
      <path d="M12,78 C30,82 46,90 58,100"/>
    </g>
    <!-- eyespot -->
    <circle cx="36" cy="118" r="7.5" fill="none" stroke="#aee0ff" stroke-width="1.6" opacity="0.4"/>
    <circle cx="36" cy="118" r="2.6" fill="#dff4ff" opacity="0.55"/>
    <g fill="#eef9ff">
      <circle cx="58" cy="98"  r="1.6"/>
      <circle cx="60" cy="116" r="1.9"/>
      <circle cx="52" cy="136" r="1.7"/>
      <circle cx="38" cy="150" r="1.4"/>
    </g>
  </g>

  <!-- pearly glow rising from the body -->
  <path d="M4,66 C9,34 31,8 60,3 C84,-1 104,12 103,32 C102,52 82,70 54,78 C34,84 11,80 4,66 Z M6,74 C22,69 42,75 54,89 C66,103 65,129 49,145 C34,160 12,153 6,131 C1,114 2,90 6,74 Z"
        fill="url(#bfBaseGlow)" opacity="0.9"/>
</svg>`;

const BODY_SVG = `
<svg viewBox="0 0 20 92" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <linearGradient id="bfBodyGrad" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0"   stop-color="#0b1a44"/>
      <stop offset="0.5" stop-color="#26447e"/>
      <stop offset="1"   stop-color="#0b1a44"/>
    </linearGradient>
  </defs>
  <!-- antennae -->
  <path d="M8,9 C5,4 3.4,2.2 1.4,3.4" fill="none" stroke="#1c2f5c" stroke-width="1.4" stroke-linecap="round"/>
  <path d="M12,9 C15,4 16.6,2.2 18.6,3.4" fill="none" stroke="#1c2f5c" stroke-width="1.4" stroke-linecap="round"/>
  <circle cx="1.4"  cy="3.2" r="1.5" fill="#7fb8ff"/>
  <circle cx="18.6" cy="3.2" r="1.5" fill="#7fb8ff"/>
  <!-- head -->
  <circle cx="10" cy="13" r="5" fill="url(#bfBodyGrad)"/>
  <circle cx="8.2" cy="11.4" r="1.3" fill="#9fd4ff" opacity="0.8"/>
  <!-- thorax -->
  <ellipse cx="10" cy="29" rx="6" ry="12.5" fill="url(#bfBodyGrad)"/>
  <!-- abdomen -->
  <ellipse cx="10" cy="62" rx="4.6" ry="24" fill="url(#bfBodyGrad)"/>
  <g stroke="#0a1638" stroke-width="1" opacity="0.7">
    <line x1="6" y1="48" x2="14" y2="48"/>
    <line x1="5.6" y1="56" x2="14.4" y2="56"/>
    <line x1="5.8" y1="64" x2="14.2" y2="64"/>
    <line x1="6.4" y1="72" x2="13.6" y2="72"/>
    <line x1="7.4" y1="79" x2="12.6" y2="79"/>
  </g>
  <ellipse cx="8.6" cy="26" rx="1.6" ry="6" fill="#7fb8ff" opacity="0.45"/>
</svg>`;

function butterflyMarkup(){
  return `<div class="bf-inner">
    <div class="wing wing-l">${WING_SVG}</div>
    <div class="wing wing-r">${WING_SVG}</div>
    <div class="bf-body">${BODY_SVG}</div>
  </div>`;
}

function makeButterfly(sizePx){
  const el = document.createElement('div');
  el.className = 'butterfly';
  el.style.setProperty('--s', sizePx + 'px');
  el.innerHTML = butterflyMarkup();
  return el;
}

/* ──────────────────────────────────────────────────────────
   Starfield — twinkle, depth parallax, shooting stars
   ────────────────────────────────────────────────────────── */

const starCanvas = document.getElementById('star-canvas');
const sctx = starCanvas.getContext('2d');
let stars = [], shooters = [];
const parallax = { x: 0, y: 0, tx: 0, ty: 0 };

function buildStars(){
  const n = Math.round((W * H) / 4200);
  stars = Array.from({ length: n }, () => ({
    x: Math.random() * W,
    y: Math.random() * H,
    z: 0.25 + Math.random() * 0.75,             // depth → parallax + size
    r: 0.4 + Math.random() * 1.5,
    tw: Math.random() * Math.PI * 2,            // twinkle phase
    ts: 0.4 + Math.random() * 1.8,              // twinkle speed
    hue: Math.random() < 0.12 ? 'rgba(255,238,200,' : 'rgba(214,236,255,'
  }));
}

function spawnShooter(){
  const fromLeft = Math.random() < 0.5;
  shooters.push({
    x: fromLeft ? -60 : W * (0.3 + Math.random() * 0.7),
    y: Math.random() * H * 0.4,
    vx: (fromLeft ? 1 : 0.7) * (9 + Math.random() * 6),
    vy: 3.5 + Math.random() * 2.5,
    life: 1
  });
}

let nextShooter = 2500 + Math.random() * 4000;

function drawStars(dt, t){
  sctx.clearRect(0, 0, W, H);

  parallax.x += (parallax.tx - parallax.x) * 0.04;
  parallax.y += (parallax.ty - parallax.y) * 0.04;

  for (const s of stars){
    const tw = 0.55 + 0.45 * Math.sin(s.tw + t * 0.001 * s.ts);
    const px = s.x + parallax.x * 22 * s.z;
    const py = s.y + parallax.y * 22 * s.z;
    const r  = s.r * s.z * (0.8 + 0.4 * tw);
    sctx.beginPath();
    sctx.fillStyle = s.hue + (0.35 + 0.65 * tw * s.z) + ')';
    sctx.arc(px, py, r, 0, Math.PI * 2);
    sctx.fill();
    if (s.r > 1.5 && tw > 0.9){                  // 4-point glint on big stars
      sctx.strokeStyle = s.hue + (0.5 * tw) + ')';
      sctx.lineWidth = 0.6;
      sctx.beginPath();
      sctx.moveTo(px - r * 4, py); sctx.lineTo(px + r * 4, py);
      sctx.moveTo(px, py - r * 4); sctx.lineTo(px, py + r * 4);
      sctx.stroke();
    }
  }

  if (!REDUCED){
    nextShooter -= dt;
    if (nextShooter <= 0){
      spawnShooter();
      nextShooter = 3500 + Math.random() * 6000;
    }
  }
  shooters = shooters.filter(sh => sh.life > 0);
  for (const sh of shooters){
    sh.x += sh.vx; sh.y += sh.vy; sh.life -= 0.016;
    const grad = sctx.createLinearGradient(sh.x, sh.y, sh.x - sh.vx * 9, sh.y - sh.vy * 9);
    grad.addColorStop(0, `rgba(232,244,255,${0.95 * sh.life})`);
    grad.addColorStop(1, 'rgba(232,244,255,0)');
    sctx.strokeStyle = grad;
    sctx.lineWidth = 1.8;
    sctx.beginPath();
    sctx.moveTo(sh.x, sh.y);
    sctx.lineTo(sh.x - sh.vx * 9, sh.y - sh.vy * 9);
    sctx.stroke();
  }
}

/* ──────────────────────────────────────────────────────────
   Cursor — glowing star + stardust trail
   ────────────────────────────────────────────────────────── */

const trailCanvas = document.getElementById('trail-canvas');
const tctx = trailCanvas.getContext('2d');
const cursorEl = document.getElementById('cursor');
const mouse = { x: W / 2, y: H / 2, px: W / 2, py: H / 2, active: false };
let dust = [];

function addDust(x, y, count, burst){
  if (REDUCED) return;
  for (let i = 0; i < count; i++){
    const a = Math.random() * Math.PI * 2;
    const sp = burst ? 1.5 + Math.random() * 3.5 : 0.2 + Math.random() * 0.8;
    dust.push({
      x, y,
      vx: Math.cos(a) * sp,
      vy: Math.sin(a) * sp - (burst ? 0.5 : 0.35),
      r: burst ? 1.2 + Math.random() * 2.4 : 0.8 + Math.random() * 1.8,
      life: 1,
      decay: burst ? 0.012 + Math.random() * 0.015 : 0.02 + Math.random() * 0.025,
      gold: Math.random() < (burst ? 0.35 : 0.15)
    });
  }
  if (dust.length > 420) dust.splice(0, dust.length - 420);
}

function sparkle(ctx, x, y, r, alpha, gold){
  ctx.fillStyle = gold
    ? `rgba(243,223,174,${alpha})`
    : `rgba(191,227,255,${alpha})`;
  ctx.beginPath();                               // 4-point star
  ctx.moveTo(x, y - r * 2);
  ctx.quadraticCurveTo(x, y, x + r * 2, y);
  ctx.quadraticCurveTo(x, y, x, y + r * 2);
  ctx.quadraticCurveTo(x, y, x - r * 2, y);
  ctx.quadraticCurveTo(x, y, x, y - r * 2);
  ctx.fill();
}

function drawDust(){
  tctx.clearRect(0, 0, W, H);
  dust = dust.filter(p => p.life > 0);
  for (const p of dust){
    p.x += p.vx; p.y += p.vy;
    p.vy -= 0.004;                               // float upward
    p.life -= p.decay;
    sparkle(tctx, p.x, p.y, p.r * p.life, Math.max(p.life, 0) * 0.9, p.gold);
  }
}

addEventListener('pointermove', e => {
  mouse.px = mouse.x; mouse.py = mouse.y;
  mouse.x = e.clientX; mouse.y = e.clientY;
  mouse.active = true;
  parallax.tx = (e.clientX / W - 0.5) * 2;
  parallax.ty = (e.clientY / H - 0.5) * 2;
  if (!TOUCH) cursorEl.classList.add('live');
  cursorEl.style.transform = `translate(${e.clientX}px, ${e.clientY}px)`;
  const speed = Math.hypot(mouse.x - mouse.px, mouse.y - mouse.py);
  addDust(e.clientX, e.clientY, speed > 14 ? 3 : 1, false);
}, { passive: true });

addEventListener('pointerdown', e => {
  addDust(e.clientX, e.clientY, 18, true);
});

document.addEventListener('mouseover', e => {
  if (e.target.closest('a, button, .dot')) cursorEl.classList.add('hot');
  else cursorEl.classList.remove('hot');
});

/* ──────────────────────────────────────────────────────────
   Ambient butterflies — wandering flight, cursor-shy
   ────────────────────────────────────────────────────────── */

const field = document.getElementById('butterfly-field');
const flock = [];

class Flyer {
  constructor(){
    this.size = 46 + Math.random() * 64;
    this.el = makeButterfly(this.size);
    this.depth = 0.55 + Math.random() * 0.45;    // smaller = farther
    this.el.style.opacity = (0.55 + this.depth * 0.45).toFixed(2);
    field.appendChild(this.el);
    this.x = Math.random() * W;
    this.y = H + 80 + Math.random() * 200;       // enter from below
    this.vx = 0; this.vy = 0;
    this.speed = (0.6 + Math.random() * 0.7) * this.depth;
    this.pickTarget();
  }
  pickTarget(){
    this.tx = 60 + Math.random() * (W - 120);
    this.ty = 60 + Math.random() * (H - 160);
  }
  update(dt){
    let ax = this.tx - this.x, ay = this.ty - this.y;
    const d = Math.hypot(ax, ay) || 1;
    if (d < 60) this.pickTarget();
    ax /= d; ay /= d;

    // shy of the cursor — scatter with a sparkle of urgency
    if (mouse.active){
      const mx = this.x - mouse.x, my = this.y - mouse.y;
      const md = Math.hypot(mx, my);
      if (md < 150 && md > 0.01){
        const push = (150 - md) / 150 * 3.2;
        ax += (mx / md) * push;
        ay += (my / md) * push;
      }
    }

    const k = dt / 16.7;
    this.vx += ax * 0.045 * k;
    this.vy += ay * 0.045 * k;

    // gentle wing-borne waver
    this.vx += Math.sin(performance.now() * 0.001 + this.size) * 0.012 * k;
    this.vy += Math.cos(performance.now() * 0.0013 + this.size) * 0.012 * k;

    const v = Math.hypot(this.vx, this.vy) || 1;
    const max = this.speed * 2.4;
    if (v > max){ this.vx = this.vx / v * max; this.vy = this.vy / v * max; }

    this.x += this.vx * k * 2.2;
    this.y += this.vy * k * 2.2;

    // soft walls
    if (this.x < 20)      this.vx += 0.06 * k;
    if (this.x > W - 20)  this.vx -= 0.06 * k;
    if (this.y < 20)      this.vy += 0.06 * k;
    if (this.y > H - 20)  this.vy -= 0.06 * k;

    // face the direction of travel; flap faster when hurrying
    const ang = Math.atan2(this.vy, this.vx) * 180 / Math.PI + 90;
    const flap = Math.max(0.32, 0.95 - v * 0.18);
    this.el.style.setProperty('--flap', flap.toFixed(2) + 's');
    this.el.style.transform =
      `translate(${(this.x - this.size / 2).toFixed(1)}px, ${(this.y - this.size * 0.39).toFixed(1)}px)` +
      ` rotate(${ang.toFixed(1)}deg) scale(${this.depth.toFixed(2)})`;
  }
}

function releaseFlock(){
  const n = REDUCED ? 3 : (W < 700 ? 6 : 9);
  for (let i = 0; i < n; i++){
    setTimeout(() => flock.push(new Flyer()), i * 450);
  }
}

/* ──────────────────────────────────────────────────────────
   One scrolling page — sections, dots & the guide butterfly
   ────────────────────────────────────────────────────────── */

const book  = document.getElementById('book');
const pages = [...document.querySelectorAll('.page')];
const dots  = [...document.querySelectorAll('.dot')];

let current = 0;

// reveal sections as they scroll into view (and replay on re-entry)
const io = new IntersectionObserver(entries => {
  for (const en of entries){
    en.target.classList.toggle('in', en.isIntersecting);
    if (en.isIntersecting){
      current = parseInt(en.target.dataset.index, 10);
      dots.forEach((d, j) => d.classList.toggle('active', j === current));
    }
  }
}, { threshold: 0.35 });
pages.forEach(p => io.observe(p));

function goTo(i){
  pages[i]?.scrollIntoView({ behavior: REDUCED ? 'auto' : 'smooth' });
}

document.addEventListener('click', e => {
  const btn = e.target.closest('[data-goto]');
  if (btn) goTo(parseInt(btn.dataset.goto, 10));
});

addEventListener('keydown', e => {
  if (!unlocked){
    if (e.key === 'Enter' || e.key === ' ') unlock();
    return;
  }
  if (e.key === 'ArrowRight' || e.key === 'PageDown') goTo(Math.min(current + 1, pages.length - 1));
  if (e.key === 'ArrowLeft'  || e.key === 'PageUp')   goTo(Math.max(current - 1, 0));
});

/* the guide butterfly — flutters along a winding path as you scroll */
const guide = document.getElementById('guide-butterfly');
guide.appendChild(makeButterfly(0));
const guideBf = guide.querySelector('.butterfly');
guideBf.style.removeProperty('--s');
const g = { p: 0, x: -200, y: -200, ang: 0 };

function updateGuide(){
  const max = Math.max(document.documentElement.scrollHeight - innerHeight, 1);
  const target = Math.min(scrollY / max, 1);
  g.p += (target - g.p) * 0.055;                 // glide, don't teleport

  const px = W * (0.5 + 0.4 * Math.sin(g.p * Math.PI * 2.6 + 0.4));
  const py = H * (0.1 + 0.74 * g.p) + Math.sin(performance.now() * 0.0012) * 14;

  const dx = px - g.x, dy = py - g.y;
  const speed = Math.hypot(dx, dy);
  if (speed > 0.4){
    const want = Math.atan2(dy, dx) * 180 / Math.PI + 90;
    let diff = ((want - g.ang + 540) % 360) - 180;
    g.ang += diff * 0.08;
  } else {
    g.ang += (0 - g.ang) * 0.02;                 // settle upright at rest
  }
  g.x += dx * 0.5; g.y += dy * 0.5;

  const flap = Math.max(0.3, 0.95 - speed * 0.04);
  guideBf.style.setProperty('--flap', flap.toFixed(2) + 's');
  guide.style.transform =
    `translate(${(g.x - guide.offsetWidth / 2).toFixed(1)}px, ${(g.y - guide.offsetWidth * 0.39).toFixed(1)}px) rotate(${g.ang.toFixed(1)}deg)`;
}

/* ──────────────────────────────────────────────────────────
   Lock screen
   ────────────────────────────────────────────────────────── */

const lock = document.getElementById('lock');
const sealHost = document.getElementById('seal-butterfly');
sealHost.appendChild(makeButterfly(0));
const sealBf = sealHost.querySelector('.butterfly');
sealBf.style.position = 'relative';
sealBf.style.width = '100%';
sealBf.style.height = 'auto';
sealBf.style.aspectRatio = '1 / .78';
sealBf.style.setProperty('--flap', '1.5s');

let unlocked = false;

function unlock(){
  if (unlocked) return;
  unlocked = true;
  sealBf.style.setProperty('--flap', '.3s');     // wings race before flight
  lock.classList.add('unlocking');
  const r = sealHost.getBoundingClientRect();
  addDust(r.left + r.width / 2, r.top + r.height / 2, 40, true);

  book.hidden = false;
  document.getElementById('dots').hidden = false;
  setTimeout(() => {
    lock.classList.add('fading');
    document.body.classList.remove('locked');
    guide.classList.add('live');
    releaseFlock();
  }, 650);
  setTimeout(() => lock.remove(), 1900);
}

lock.addEventListener('pointerdown', unlock);

/* ──────────────────────────────────────────────────────────
   Countdown — to the first reception, 4 July 2026, Dhone
   ────────────────────────────────────────────────────────── */

const TARGET = new Date('2026-07-04T18:30:00+05:30').getTime();
const cdEls = ['cd-d', 'cd-h', 'cd-m', 'cd-s'].map(id => document.getElementById(id));

function tickCountdown(){
  let ms = TARGET - Date.now();
  if (ms < 0) ms = 0;
  const d = Math.floor(ms / 86400000);
  const h = Math.floor(ms / 3600000) % 24;
  const m = Math.floor(ms / 60000) % 60;
  const s = Math.floor(ms / 1000) % 60;
  [d, h, m, s].forEach((v, i) => {
    cdEls[i].textContent = String(v).padStart(2, '0');
  });
}
setInterval(tickCountdown, 1000);
tickCountdown();

/* ──────────────────────────────────────────────────────────
   Resize + main loop
   ────────────────────────────────────────────────────────── */

function fitCanvas(c, ctx){
  c.width = W * DPR; c.height = H * DPR;
  c.style.width = W + 'px'; c.style.height = H + 'px';
  ctx.setTransform(DPR, 0, 0, DPR, 0, 0);
}

function resize(){
  W = innerWidth; H = innerHeight;
  fitCanvas(starCanvas, sctx);
  fitCanvas(trailCanvas, tctx);
  buildStars();
}
addEventListener('resize', resize);
resize();

let last = performance.now();
function loop(t){
  const dt = Math.min(t - last, 50);
  last = t;
  drawStars(dt, t);
  drawDust();
  for (const f of flock) f.update(dt);
  if (unlocked && !REDUCED) updateGuide();
  requestAnimationFrame(loop);
}
requestAnimationFrame(loop);

})();
