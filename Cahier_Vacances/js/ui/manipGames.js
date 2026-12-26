/** Jeux à manipuler : balance, abaque, verre doseur, géoplan. */
import { sfx } from './soundManager.js';

const fr = (v) => v.toLocaleString('fr-FR');
const instructions = (t) => `<p class="exercise-instructions">${t}</p>`;

function validate(actionZone, label, onClick) {
  actionZone.innerHTML = `<button type="button" class="btn-primary" data-validate>${label}</button>`;
  const btn = actionZone.querySelector('[data-validate]');
  btn.addEventListener('click', () => { btn.disabled = true; onClick(); });
}

function balance({ exo, zone, actionZone, showFeedback, isAnswered }) {
  const pan = [];
  const weight = (w) => (w >= 1000 ? `${fr(w / 1000)} kg` : `${w} g`);
  zone.innerHTML = `${instructions('Touche les masses pour les poser sur le plateau de droite. Touche une masse posée pour la retirer.')}
    <div class="scale">
      <div class="scale-beam"><div class="scale-pan"><span class="scale-load">📦<b>${weight(exo.target)}</b></span></div><div class="scale-pan scale-right"></div></div>
      <div class="scale-foot">▲</div>
    </div>
    <div class="weights">${exo.weights.map((w) => `<button type="button" class="weight" data-w="${w}">${weight(w)}</button>`).join('')}</div>`;
  const beam = zone.querySelector('.scale-beam');
  const right = zone.querySelector('.scale-right');
  const total = () => pan.reduce((a, b) => a + b, 0);
  const draw = () => {
    right.innerHTML = pan.map((w, i) => `<button type="button" class="weight weight-small" data-out="${i}" aria-label="Retirer ${weight(w)}">${weight(w)}</button>`).join('');
    const tilt = Math.max(-9, Math.min(9, ((total() - exo.target) / exo.target) * 18));
    beam.style.transform = `rotate(${tilt}deg)`;
  };
  zone.querySelectorAll('[data-w]').forEach((b) => b.addEventListener('click', () => {
    if (isAnswered() || pan.length >= 24) return;
    pan.push(Number(b.dataset.w));
    sfx('coin');
    draw();
  }));
  right.addEventListener('click', (e) => {
    const b = e.target.closest('[data-out]');
    if (!b || isAnswered()) return;
    pan.splice(Number(b.dataset.out), 1);
    sfx('drop');
    draw();
  });
  draw();
  validate(actionZone, 'Vérifier l’équilibre', () => {
    const ok = total() === exo.target;
    showFeedback(ok, ok ? '' : `Tu avais posé ${fr(total())} g, il en fallait ${fr(exo.target)}.`);
  });
}

function abacus({ exo, zone, actionZone, showFeedback, isAnswered }) {
  const digits = exo.columns.map(() => 0);
  const hasDecimals = exo.columns.some((c) => c.v < 100);
  zone.innerHTML = `${instructions('Ajoute ou enlève des perles avec les boutons +&nbsp;et&nbsp;−.')}
    <div class="abacus">${exo.columns.map((c, i) => `
      <div class="rod ${hasDecimals && c.v === 10 ? 'rod-comma' : ''}">
        <button type="button" data-rod="${i}" data-d="1" aria-label="Ajouter une perle : ${c.name}">+</button>
        <div class="beads" aria-hidden="true"></div>
        <button type="button" data-rod="${i}" data-d="-1" aria-label="Enlever une perle : ${c.name}">−</button>
        <strong>0</strong><small>${c.name}</small>
      </div>`).join('')}</div>`;
  const rods = [...zone.querySelectorAll('.rod')];
  const draw = () => rods.forEach((rod, i) => {
    rod.querySelector('.beads').innerHTML = '<i></i>'.repeat(digits[i]);
    rod.querySelector('strong').textContent = digits[i];
  });
  zone.querySelectorAll('[data-rod]').forEach((b) => b.addEventListener('click', () => {
    if (isAnswered()) return;
    const i = Number(b.dataset.rod);
    const next = digits[i] + Number(b.dataset.d);
    if (next < 0 || next > 9) return;
    digits[i] = next;
    sfx(b.dataset.d === '1' ? 'tick' : 'drop');
    draw();
  }));
  draw();
  validate(actionZone, 'Valider le nombre', () => {
    const value = exo.columns.reduce((sum, c, i) => sum + c.v * digits[i], 0);
    const ok = value === exo.target;
    showFeedback(ok, ok ? '' : `Tu avais affiché ${fr(value / 100)}.`);
  });
}

function jug({ exo, zone, actionZone, showFeedback, isAnswered }) {
  const count = exo.max / exo.step;
  let level = 0;
  const marks = Array.from({ length: count }, (_, i) => {
    const v = (i + 1) * exo.step;
    const major = v % exo.major === 0;
    return `<i class="${major ? 'is-major' : ''}" style="bottom:${(v / exo.max) * 100}%">${major ? `<em>${v % 1000 === 0 ? `${fr(v / 1000)} L` : `${fr(v)} mL`}</em>` : ''}</i>`;
  }).join('');
  zone.innerHTML = `${instructions('Fais glisser le doigt ou la souris dans le verre, ou utilise les boutons − et +.')}
    <div class="jug-row no-fx">
      <button type="button" class="btn-secondary" data-step="-1" aria-label="Verser moins">−</button>
      <div class="jug" tabindex="0" role="slider" aria-label="Niveau de liquide" aria-valuemin="0" aria-valuemax="${exo.max}"><div class="jug-water"></div>${marks}</div>
      <button type="button" class="btn-secondary" data-step="1" aria-label="Verser plus">+</button>
    </div>`;
  const glass = zone.querySelector('.jug');
  const set = (n) => {
    const next = Math.max(0, Math.min(count, n));
    if (next !== level) sfx('tick');
    level = next;
    zone.querySelector('.jug-water').style.height = `${(level / count) * 100}%`;
    glass.setAttribute('aria-valuenow', level * exo.step);
  };
  const move = (e) => {
    if (isAnswered()) return;
    const r = glass.getBoundingClientRect();
    set(Math.round(((r.bottom - e.clientY) / r.height) * count));
  };
  glass.addEventListener('pointerdown', (e) => { glass.setPointerCapture(e.pointerId); move(e); });
  glass.addEventListener('pointermove', (e) => { if (glass.hasPointerCapture(e.pointerId)) move(e); });
  glass.addEventListener('keydown', (e) => {
    const d = { ArrowUp: 1, ArrowRight: 1, ArrowDown: -1, ArrowLeft: -1 }[e.key];
    if (!d || isAnswered()) return;
    e.preventDefault();
    set(level + d);
  });
  zone.querySelectorAll('[data-step]').forEach((b) => b.addEventListener('click', () => { if (!isAnswered()) set(level + Number(b.dataset.step)); }));
  set(0);
  validate(actionZone, 'Valider le niveau', () => {
    const ok = level * exo.step === exo.target;
    if (!ok) glass.insertAdjacentHTML('beforeend', `<b class="jug-answer" style="bottom:${(exo.target / exo.max) * 100}%"></b>`);
    showFeedback(ok, ok ? '' : `Tu avais versé ${fr(level * exo.step)} mL. Le trait vert montre le bon niveau.`);
  });
}

function geoboard({ exo, zone, actionZone, showFeedback, isAnswered }) {
  const n = exo.size;
  const on = new Set();
  zone.innerHTML = `${instructions('Touche les carreaux pour les colorier ou les effacer.')}
    <div class="geoboard no-fx" style="--n:${n}">${Array.from({ length: n * n }, (_, i) => `<button type="button" class="geo-cell" data-i="${i}" aria-label="Ligne ${Math.floor(i / n) + 1}, colonne ${(i % n) + 1}" aria-pressed="false"></button>`).join('')}</div>
    <p class="geo-count" aria-live="polite">0 carreau</p>`;
  zone.querySelector('.geoboard').addEventListener('click', (e) => {
    const cell = e.target.closest('.geo-cell');
    if (!cell || isAnswered()) return;
    const i = Number(cell.dataset.i);
    on.has(i) ? on.delete(i) : on.add(i);
    cell.classList.toggle('is-on', on.has(i));
    cell.setAttribute('aria-pressed', on.has(i));
    sfx(on.has(i) ? 'pick' : 'drop');
    zone.querySelector('.geo-count').textContent = `${on.size} carreau${on.size > 1 ? 'x' : ''}`;
  });
  validate(actionZone, 'Vérifier ma figure', () => {
    const cells = [...on].map((i) => [Math.floor(i / n), i % n]);
    const has = (r, c) => c >= 0 && c < n && r >= 0 && r < n && on.has(r * n + c);
    const sides = [[1, 0], [-1, 0], [0, 1], [0, -1]];
    const perimeter = cells.reduce((s, [r, c]) => s + sides.filter(([a, b]) => !has(r + a, c + b)).length, 0);
    const seen = new Set();
    const stack = cells.slice(0, 1);
    while (stack.length) {
      const [r, c] = stack.pop();
      if (seen.has(`${r},${c}`)) continue;
      seen.add(`${r},${c}`);
      sides.forEach(([a, b]) => { if (has(r + a, c + b)) stack.push([r + a, c + b]); });
    }
    let ok = on.size === exo.area && seen.size === on.size;
    if (ok && exo.rectangle) {
      const rows = cells.map((x) => x[0]);
      const cols = cells.map((x) => x[1]);
      ok = (Math.max(...rows) - Math.min(...rows) + 1) * (Math.max(...cols) - Math.min(...cols) + 1) === on.size;
    }
    if (ok && exo.perimeter) ok = perimeter === exo.perimeter;
    showFeedback(ok, ok ? '' : `Ta figure avait ${on.size} carreau${on.size > 1 ? 'x' : ''} et un périmètre de ${perimeter} côtés.`);
  });
}

export const MANIP_GAMES = { balance, abacus, jug, geoboard };
export const MANIP_LABELS = { balance: '⚖️ Balance', abacus: '🧮 Abaque', jug: '🥛 Verre doseur', geoboard: '📐 Géoplan' };
