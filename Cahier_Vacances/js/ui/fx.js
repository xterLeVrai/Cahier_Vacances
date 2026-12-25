/** Effets visuels : confettis, étincelles, textes flottants, secousses. */
import { sfx } from './soundManager.js';

const reduce = () => window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
const COLORS = ['#ff8a3d', '#20c4b2', '#3b82f6', '#8b5cf6', '#ffc61a', '#ec4899', '#22c55e'];
let canvas;
let g;
let parts = [];
let running = false;

function ensureCanvas() {
  if (canvas) return;
  canvas = document.createElement('canvas');
  canvas.className = 'fx-canvas';
  canvas.setAttribute('aria-hidden', 'true');
  document.body.appendChild(canvas);
  g = canvas.getContext('2d');
  const size = () => {
    canvas.width = innerWidth * devicePixelRatio;
    canvas.height = innerHeight * devicePixelRatio;
    g.setTransform(devicePixelRatio, 0, 0, devicePixelRatio, 0, 0);
  };
  size();
  addEventListener('resize', size);
}

function loop() {
  g.clearRect(0, 0, innerWidth, innerHeight);
  parts = parts.filter((p) => p.life > 0);
  for (const p of parts) {
    p.life -= 1;
    p.vy += p.gravity;
    p.vx *= 0.985;
    p.vy *= 0.985;
    p.x += p.vx;
    p.y += p.vy;
    p.rot += p.spin;
    g.save();
    g.globalAlpha = Math.min(1, p.life / 25);
    g.translate(p.x, p.y);
    g.rotate(p.rot);
    g.fillStyle = p.color;
    if (p.shape === 'star') {
      g.beginPath();
      for (let i = 0; i < 10; i++) {
        const r = i % 2 ? p.size * 0.45 : p.size;
        g.lineTo(Math.cos((i * Math.PI) / 5) * r, Math.sin((i * Math.PI) / 5) * r);
      }
      g.fill();
    } else if (p.shape === 'dot') {
      g.beginPath();
      g.arc(0, 0, p.size / 2, 0, Math.PI * 2);
      g.fill();
    } else {
      g.fillRect(-p.size / 2, -p.size / 4, p.size, (p.size / 2) * Math.abs(Math.cos(p.rot * 2)) + 1);
    }
    g.restore();
  }
  if (parts.length) requestAnimationFrame(loop);
  else {
    running = false;
    g.clearRect(0, 0, innerWidth, innerHeight);
  }
}

function emit(list) {
  if (reduce()) return;
  ensureCanvas();
  parts.push(...list);
  if (parts.length > 700) parts.splice(0, parts.length - 700);
  if (!running) {
    running = true;
    requestAnimationFrame(loop);
  }
}

const rnd = (a, b) => a + Math.random() * (b - a);

export function burst(x, y, { count = 26, shape = 'star', power = 7, size = 9, colors = COLORS } = {}) {
  emit(Array.from({ length: count }, (_, i) => {
    const a = rnd(0, Math.PI * 2);
    const v = rnd(power * 0.35, power);
    return { x, y, vx: Math.cos(a) * v, vy: Math.sin(a) * v - 2, gravity: 0.2, rot: rnd(0, 6), spin: rnd(-0.2, 0.2), size: rnd(size * 0.5, size), color: colors[i % colors.length], shape, life: rnd(40, 70) };
  }));
}

export function confetti(count = 160) {
  emit(Array.from({ length: count }, (_, i) => {
    const left = i % 2 === 0;
    return { x: left ? -10 : innerWidth + 10, y: innerHeight * rnd(0.45, 0.8), vx: (left ? 1 : -1) * rnd(4, 15), vy: rnd(-17, -6), gravity: 0.32, rot: rnd(0, 6), spin: rnd(-0.25, 0.25), size: rnd(9, 17), color: COLORS[i % COLORS.length], shape: 'ribbon', life: rnd(100, 190) };
  }));
}

export function floatText(x, y, message, tone = '') {
  const el = document.createElement('div');
  el.className = `fx-float ${tone}`;
  el.textContent = message;
  el.style.left = `${Math.max(90, Math.min(innerWidth - 90, x))}px`;
  el.style.top = `${y}px`;
  document.body.appendChild(el);
  setTimeout(() => el.remove(), 1300);
}

export function shake(el) {
  if (!el || reduce()) return;
  el.classList.remove('fx-shake');
  void el.offsetWidth;
  el.classList.add('fx-shake');
}

export function celebrate(el, combo = 1) {
  const r = el?.getBoundingClientRect();
  const x = r ? r.left + r.width / 2 : innerWidth / 2;
  const y = r ? Math.min(innerHeight - 120, Math.max(120, r.top)) : innerHeight / 2;
  burst(x, y, { count: 30 + combo * 10, power: 9 + combo });
  const words = ['Bravo !', 'Super !', 'Génial !', 'Excellent !', 'Waouh !'];
  floatText(x, y, combo >= 2 ? `Combo x${combo} 🔥` : words[Math.floor(Math.random() * words.length)]);
  if (combo >= 3) confetti(60 + combo * 15);
}

export function fireworks(level = 3) {
  if (reduce()) return;
  for (let i = 0; i < Math.min(8, level + 2); i++) {
    setTimeout(() => {
      burst(rnd(innerWidth * 0.12, innerWidth * 0.88), rnd(innerHeight * 0.1, innerHeight * 0.45), { count: 46, power: 9, size: 8, shape: i % 2 ? 'dot' : 'star', colors: [COLORS[i % COLORS.length], '#fff2b0'] });
      sfx('click');
    }, i * 230);
  }
}

/** Étincelles et petits sons sur tous les boutons et cartes. */
export function initFx() {
  ensureCanvas();
  addEventListener('pointerdown', (e) => {
    const hit = e.target.closest?.('button, [role="button"], .card-interactive, .file-label');
    if (!hit || hit.disabled || hit.closest('.no-fx')) return;
    sfx('click');
    burst(e.clientX, e.clientY, { count: 8, power: 4, size: 6 });
  });
  let lastHover = null;
  let lastTrail = 0;
  addEventListener('pointermove', (e) => {
    if (e.pointerType !== 'mouse') return;
    const hit = e.target.closest?.('button, .card-interactive');
    if (hit !== lastHover) {
      lastHover = hit;
      if (hit && !hit.disabled) sfx('hover');
    }
    // Traînée de poussière d'étoiles derrière la souris
    if (e.timeStamp - lastTrail > 55) {
      lastTrail = e.timeStamp;
      emit([{ x: e.clientX + rnd(-4, 4), y: e.clientY + rnd(8, 14), vx: rnd(-0.5, 0.5), vy: rnd(0, 0.8), gravity: 0.03, rot: 0, spin: 0.08, size: rnd(3, 6), color: COLORS[Math.floor(rnd(0, COLORS.length))], shape: 'star', life: 30 }]);
    }
    // Les cartes s'inclinent vers la souris
    const card = e.target.closest?.('.grade-card, .subject-book-card');
    if (card && !reduce()) {
      const r = card.getBoundingClientRect();
      card.style.setProperty('--rx', `${((e.clientY - r.top) / r.height - 0.5) * -7}deg`);
      card.style.setProperty('--ry', `${((e.clientX - r.left) / r.width - 0.5) * 7}deg`);
    }
  }, { passive: true });
}
