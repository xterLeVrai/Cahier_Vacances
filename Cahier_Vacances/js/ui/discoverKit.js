// Briques communes aux ateliers « Découvrir » : en-tête, onglets, quiz, rangements, classements.
import { loadSave, saveState } from '../storage/saveManager.js';
import { sfx } from './soundManager.js';
import { stopSpeech } from './voices.js';
import { burst } from './fx.js';
import { escapeHtml } from './notebookDecor.js';

export const shuffle = (list) => {
  const a = [...list];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
};
export const rand = (a, b) => a + Math.floor(Math.random() * (b - a + 1));

export function reward(el, points = 2) {
  const state = loadSave();
  state.points = (state.points || 0) + points;
  saveState(state);
  sfx('star');
  const box = el?.getBoundingClientRect();
  if (box) burst(box.left + box.width / 2, box.top + box.height / 2, { count: 16 });
}

export const say = (el, message, ok) => {
  el.textContent = message;
  el.className = `disc-feedback ${ok === undefined ? '' : ok ? 'is-ok' : 'is-ko'}`;
};

/** Titre, bouton retour et onglets ; chaque onglet redessine sa zone. */
export function shell(container, { icon, title, intro, onBack, backLabel = '← Retour', tabs, start = 0 }) {
  container.innerHTML = `
    <section class="disc">
      <button type="button" class="btn-ghost disc-back">${backLabel}</button>
      <h1 class="page-title disc-title"><span aria-hidden="true">${icon}</span> ${escapeHtml(title)}</h1>
      ${intro ? `<p class="disc-intro">${escapeHtml(intro)}</p>` : ''}
      <div class="disc-tabs" role="tablist">${tabs.map((t, i) => `<button type="button" role="tab" data-tab="${i}">${t.label}</button>`).join('')}</div>
      <div class="card disc-body"></div>
    </section>`;
  const host = container.querySelector('.disc-body');
  const open = (i) => {
    stopSpeech();
    container.querySelectorAll('[data-tab]').forEach((b) => b.setAttribute('aria-selected', String(Number(b.dataset.tab) === i)));
    // Une zone neuve par onglet : les animations de l'onglet quitté s'arrêtent d'elles-mêmes
    const body = document.createElement('div');
    host.replaceChildren(body);
    tabs[i].render(body);
  };
  container.querySelector('.disc-back').addEventListener('click', () => { stopSpeech(); onBack(); });
  container.querySelectorAll('[data-tab]').forEach((b) => b.addEventListener('click', () => { sfx('tick'); open(Number(b.dataset.tab)); }));
  open(start);
}

/** Questions : [question, bonne réponse, [mauvaises réponses], explication]. */
export function quiz(body, bank, count = 6) {
  const list = shuffle(bank).slice(0, count);
  let n = 0;
  let score = 0;
  const show = () => {
    if (n >= list.length) {
      body.innerHTML = `<p class="disc-score">⭐ ${score} / ${list.length}</p><button type="button" class="btn-primary disc-again">Rejouer</button>`;
      body.querySelector('.disc-again').addEventListener('click', () => quiz(body, bank, count));
      return;
    }
    const [q, good, wrong, why] = list[n];
    body.innerHTML = `
      <p class="disc-step">Question ${n + 1} sur ${list.length}</p>
      <p class="disc-question">${escapeHtml(q)}</p>
      <div class="disc-choices">${shuffle([good, ...wrong]).map((c) => `<button type="button" class="disc-choice">${escapeHtml(c)}</button>`).join('')}</div>
      <p class="disc-feedback" aria-live="polite"></p>
      <button type="button" class="btn-primary disc-next" hidden>Continuer</button>`;
    const buttons = body.querySelectorAll('.disc-choice');
    buttons.forEach((b) => b.addEventListener('click', () => {
      const ok = b.textContent === good;
      buttons.forEach((x) => { x.disabled = true; if (x.textContent === good) x.classList.add('is-good'); });
      if (ok) { score++; reward(b); } else { b.classList.add('is-bad'); sfx('drop'); }
      say(body.querySelector('.disc-feedback'), `${ok ? 'Bravo.' : `La réponse était : ${good}.`} ${why || ''}`, ok);
      const next = body.querySelector('.disc-next');
      next.hidden = false;
      next.focus({ preventScroll: true });
    }));
    body.querySelector('.disc-next').addEventListener('click', () => { n++; show(); });
  };
  show();
}

/** Toucher les étiquettes dans le bon ordre. `items` est donné dans l'ordre attendu. */
export function ordering(body, { prompt, items, done, again }) {
  let next = 0;
  body.innerHTML = `
    <p class="disc-question">${escapeHtml(prompt)}</p>
    <ol class="disc-ordered"></ol>
    <div class="disc-choices">${shuffle(items.map((label, i) => ({ label, i }))).map((x) => `<button type="button" class="disc-choice" data-i="${x.i}">${escapeHtml(x.label)}</button>`).join('')}</div>
    <p class="disc-feedback" aria-live="polite"></p>
    <button type="button" class="btn-secondary disc-again">${again || 'Recommencer'}</button>`;
  const feedback = body.querySelector('.disc-feedback');
  body.querySelectorAll('[data-i]').forEach((b) => b.addEventListener('click', () => {
    if (items[b.dataset.i] !== items[next]) { sfx('drop'); b.classList.add('is-bad'); setTimeout(() => b.classList.remove('is-bad'), 600); say(feedback, 'Pas encore. Cherche celui qui vient avant.', false); return; }
    next++;
    sfx('pop');
    b.hidden = true;
    body.querySelector('.disc-ordered').insertAdjacentHTML('beforeend', `<li>${escapeHtml(items[next - 1])}</li>`);
    say(feedback, '');
    if (next === items.length) { reward(feedback, 4); say(feedback, done || 'Bravo, tout est dans l’ordre.', true); }
  }));
  body.querySelector('.disc-again').addEventListener('click', () => ordering(body, { prompt, items, done, again }));
}

/** Ranger des étiquettes dans des boîtes : items = [libellé, numéro de boîte, explication]. */
export function sorting(body, { prompt, bins, items, count = 8 }) {
  const list = shuffle(items).slice(0, count);
  let n = 0;
  let score = 0;
  body.innerHTML = `
    <p class="disc-question">${escapeHtml(prompt)}</p>
    <p class="disc-card"></p>
    <div class="disc-choices">${bins.map((b, i) => `<button type="button" class="disc-choice disc-bin" data-bin="${i}">${escapeHtml(b)}</button>`).join('')}</div>
    <p class="disc-feedback" aria-live="polite"></p>
    <button type="button" class="btn-secondary disc-again" hidden>Rejouer</button>`;
  const card = body.querySelector('.disc-card');
  const feedback = body.querySelector('.disc-feedback');
  const show = () => { card.textContent = list[n][0]; };
  show();
  body.querySelectorAll('[data-bin]').forEach((b) => b.addEventListener('click', () => {
    if (n >= list.length) return;
    const [label, bin, why] = list[n];
    const ok = Number(b.dataset.bin) === bin;
    if (ok) { score++; reward(b); } else sfx('drop');
    say(feedback, `${label} : ${ok ? 'oui' : 'non, c’est'} « ${bins[bin]} ». ${why || ''}`, ok);
    n++;
    if (n < list.length) show();
    else {
      card.textContent = `⭐ ${score} / ${list.length}`;
      body.querySelector('.disc-again').hidden = false;
    }
  }));
  body.querySelector('.disc-again').addEventListener('click', () => sorting(body, { prompt, bins, items, count }));
}
