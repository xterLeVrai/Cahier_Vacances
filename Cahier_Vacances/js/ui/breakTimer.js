/** Minuteur de pause choisi par les parents : on finit sa question, puis on se repose. */
import { requireParent, hasParentCode } from './modalParent.js';

const KEY = 'cap_rentree_break';
const TICK = 5000;
const IDLE = 60000;
const GRACE = 3 * 60000;

const day = () => new Date().toLocaleDateString('fr-CA');

function read() {
  try {
    return { limit: 0, rest: 10, active: 0, last: 0, until: 0, day: day(), ...(JSON.parse(localStorage.getItem(KEY)) || {}) };
  } catch {
    return { limit: 0, rest: 10, active: 0, last: 0, until: 0, day: day() };
  }
}

function write(state) {
  try {
    localStorage.setItem(KEY, JSON.stringify(state));
  } catch { /* stockage indisponible */ }
}

export const breakSettings = () => {
  const { limit, rest } = read();
  return { limit, rest };
};

export function setBreakSettings(limit, rest) {
  write({ ...read(), limit, rest, active: 0, until: 0 });
  hide();
}

let overlay = null;
let countdown = 0;
let lastInput = Date.now();

function hide() {
  clearInterval(countdown);
  overlay?.remove();
  overlay = null;
  const app = document.getElementById('app');
  if (app) app.inert = false;
}

function unlock() {
  write({ ...read(), active: 0, until: 0 });
  hide();
}

function show() {
  if (overlay) return;
  const state = read();
  if (!state.until) write({ ...state, until: Date.now() + state.rest * 60000 });
  overlay = document.createElement('div');
  overlay.className = 'break-overlay';
  overlay.setAttribute('role', 'alertdialog');
  overlay.setAttribute('aria-labelledby', 'break-title');
  overlay.innerHTML = `
    <div class="break-card">
      <p class="break-icon" aria-hidden="true">🌳</p>
      <h2 id="break-title">C’est l’heure de la pause</h2>
      <p>Lève-toi, bois un verre d’eau, regarde au loin. Ta série t’attend.</p>
      <p class="break-clock" data-left></p>
      ${hasParentCode() ? '<button type="button" class="btn-ghost btn-sm" data-parent>🔒 Code parent</button>' : ''}
    </div>`;
  document.body.appendChild(overlay);
  document.getElementById('app').inert = true;
  overlay.querySelector('[data-parent]')?.addEventListener('click', () => requireParent(unlock, (m) => dispatchEvent(new CustomEvent('app-toast', { detail: m }))));
  const tick = () => {
    const left = Math.ceil((read().until - Date.now()) / 1000);
    if (left <= 0) return unlock();
    overlay.querySelector('[data-left]').textContent = `${Math.floor(left / 60)} min ${String(left % 60).padStart(2, '0')} s`;
  };
  tick();
  if (overlay) countdown = setInterval(tick, 1000);
}

const due = () => {
  const state = read();
  return state.limit > 0 && state.active >= state.limit * 60000;
};

/** À appeler entre deux questions ou entre deux écrans. */
export function checkBreak() {
  if (due()) show();
}

function count() {
  const state = read();
  if (!state.limit || state.until) return;
  const now = Date.now();
  // Une vraie coupure ou un nouveau jour remet le compteur à zéro
  if (state.day !== day() || (state.last && now - state.last >= state.rest * 60000)) state.active = 0;
  state.day = day();
  if (document.visibilityState === 'visible' && now - lastInput < IDLE) {
    state.active += TICK;
    state.last = now;
  }
  write(state);
  if (state.active >= state.limit * 60000 + GRACE) show();
}

export function initBreakTimer() {
  ['pointerdown', 'keydown', 'wheel', 'touchstart'].forEach((name) => addEventListener(name, () => { lastInput = Date.now(); }, { capture: true, passive: true }));
  const state = read();
  if (!state.until && state.last && Date.now() - state.last >= state.rest * 60000) {
    state.active = 0;
    write(state);
  }
  if (state.until > Date.now()) show();
  else if (state.until) unlock();
  setInterval(count, TICK);
  addEventListener('cap:pause-point', checkBreak);
}
