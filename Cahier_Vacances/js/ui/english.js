/** Prononciation anglaise : reconnaître les mots anglais, les lire, et l'imagier parlant. */
import { VOCAB } from '../engine/englishVocab.js';
import { escapeHtml as esc } from './notebookDecor.js';
import { duckMusic } from './soundManager.js';

const supported = () => 'speechSynthesis' in window;
const voice = () => {
  const list = supported() ? speechSynthesis.getVoices() : [];
  const en = [...list].sort((x, y) => Number(y.localService) - Number(x.localService));
  return en.find((v) => v.lang.replace('_', '-') === 'en-GB') || en.find((v) => v.lang.startsWith('en'));
};
if (supported()) speechSynthesis.getVoices();

export const NO_VOICE = 'Aucune voix anglaise sur cet appareil. Sous Windows : Paramètres → Heure et langue → Voix → Ajouter des voix → Anglais (Royaume-Uni), puis redémarre le navigateur.';
/** Vrai seulement quand la liste des voix est chargée et ne contient aucun anglais. */
const noEnglishVoice = () => supported() && speechSynthesis.getVoices().length > 0 && !voice();

function warn() {
  if (document.querySelector('.voice-warning')) return;
  const box = document.createElement('div');
  box.className = 'voice-warning';
  box.setAttribute('role', 'alert');
  box.textContent = `🔇 ${NO_VOICE}`;
  document.body.appendChild(box);
  setTimeout(() => box.remove(), 9000);
}

const slug = (w) => w.toLowerCase().replace(/[^a-z]+/g, '-');
/** Mots de l'imagier enregistrés : ils marchent même sans voix anglaise installée. */
const RECORDED = new Set(VOCAB.flatMap((t) => [t.name, ...t.words.map(([en]) => en)]).map(slug));
let clip = null;

function playRecorded(text) {
  const word = String(text).trim().replace(/[.!?]+$/, '');
  if (!/^[a-z ]+$/i.test(word) || !RECORDED.has(slug(word))) return false;
  if (supported()) speechSynthesis.cancel();
  clip?.pause();
  clip = new Audio(`./assets/sounds/en/${slug(word)}.mp3`);
  duckMusic(2);
  clip.play().catch(() => {});
  return true;
}

export function say(text, { queue = false } = {}) {
  if (playRecorded(text) || !supported()) return;
  // Une voix française prononcerait mal l'anglais : mieux vaut prévenir
  if (noEnglishVoice()) return warn();
  if (!queue) speechSynthesis.cancel();
  const u = new SpeechSynthesisUtterance(String(text).replace(/_|…|\.\.\./g, ' '));
  u.lang = 'en-GB';
  const v = voice();
  if (v) u.voice = v;
  u.rate = 0.8;
  duckMusic(2);
  speechSynthesis.speak(u);
}

const FRENCH_WORDS = new Set('je tu il elle nous vous ils un une le la les de des est et du au ou mon ton son ma ta sa ça'.split(' '));
const english = new Set();
const french = new Set();
const tokens = (s) => String(s).toLowerCase().replace(/’/g, "'").split(/[^a-z']+/).filter((t) => t && t !== "'");
const learn = (s) => {
  if (/[àâçéèêëîïôùûœ]/i.test(s)) return;
  tokens(s).forEach((t) => { if (!FRENCH_WORDS.has(t)) english.add(t); });
};
VOCAB.forEach((t) => t.words.forEach(([en]) => learn(en)));

export function learnEnglish(exercises) {
  for (const e of exercises) {
    if (e.subject !== 'anglais') continue;
    e.pairs?.forEach((p) => {
      learn(p.left);
      french.add(String(p.right).toLowerCase());
    });
    e.acceptedAnswers?.forEach(learn);
    if (e.type === 'ordering') e.items.forEach(learn);
    if (e.type === 'sorting') e.items.forEach((i) => learn(i.label));
    if (e.type === 'letters') learn(e.word);
    if (/en anglais \?|^Complète|pluriel/.test(e.question || '')) e.choices?.forEach(learn);
  }
}

export function isEnglish(s) {
  const text = String(s).trim();
  if (!text || /[àâçéèêëîïôùûœ\d]/i.test(text) || french.has(text.toLowerCase())) return false;
  const list = tokens(text);
  return list.length > 0 && list.every((t) => english.has(t));
}

const TARGETS = '.choice-text, .match-item, .ordering-label, .ordering-chip, .sorting-chip, .floater span, .memory-card span';

/** Ajoute un 🔊 à côté des mots anglais et les prononce quand on clique dessus. */
export function makeSpeakable(zone) {
  if (!supported()) return;
  const decorate = () => {
    zone.querySelectorAll(TARGETS).forEach((el) => {
      if (el.closest('.floater, .memory-card') || el.querySelector('.say') || el.dataset.said) return;
      const word = el.textContent.trim();
      if (!isEnglish(word)) return;
      el.dataset.said = '1';
      el.insertAdjacentHTML('beforeend', `<span class="say" data-say="${esc(word)}" title="Écouter">🔊</span>`);
    });
  };
  new MutationObserver(decorate).observe(zone, { childList: true, subtree: true });
  decorate();
  zone.addEventListener('click', (e) => {
    const speaker = e.target.closest('.say');
    if (speaker) {
      // Écouter sans choisir la réponse
      e.preventDefault();
      e.stopPropagation();
      say(speaker.dataset.say);
      return;
    }
    const item = e.target.closest('.match-item, .ordering-chip, .sorting-chip, .floater, .choice-btn');
    const word = item?.textContent.replace(/🔊/g, '').replace(/^\s*[A-D]\s+/, '').trim();
    if (word && isEnglish(word)) say(word);
  }, true);
}

/** Les mots anglais à réécouter après avoir répondu. */
export function listenList(exo) {
  if (!supported()) return '';
  const words = [
    exo.audio?.speech,
    ...[...String(exo.question).matchAll(/«\s*([^»]+?)\s*»/g)].map((m) => m[1]),
    exo.choices?.[exo.answerIndex],
    exo.acceptedAnswers?.[0],
    exo.word,
    ...(exo.pairs?.map((p) => p.left) || []),
    ...(exo.type === 'ordering' ? [exo.items.join(' ')] : []),
    ...(exo.items?.filter((i) => i.ok !== false).map((i) => i.t || i.label) || [])
  ].filter((w) => typeof w === 'string' && (w === exo.audio?.speech || isEnglish(w)));
  const unique = [...new Map(words.map((w) => [w.toLowerCase(), w])).values()].slice(0, 9);
  if (!unique.length) return '';
  return `<div class="listen-list">Écoute en anglais : ${unique.map((w) => `<button type="button" data-say="${esc(w)}">🔊 ${esc(w)}</button>`).join('')}</div>`;
}
export function bindListenList(root) {
  root.querySelectorAll('.listen-list [data-say]').forEach((b) => b.addEventListener('click', () => say(b.dataset.say)));
}

export function openImagier() {
  const overlay = document.createElement('div');
  overlay.className = 'imagier';
  overlay.innerHTML = `
    <div class="imagier-box" role="dialog" aria-modal="true" aria-label="Imagier anglais parlant">
      <div class="imagier-head"><h2>🔊 Imagier anglais</h2><button type="button" class="btn-ghost btn-sm" data-close>✕ Fermer</button></div>
      <p>Touche une image pour entendre le mot, puis répète-le.</p>
      <div class="imagier-tabs">${VOCAB.map((t, i) => `<button type="button" data-tab="${i}">${t.icon} ${t.name}</button>`).join('')}</div>
      <div class="imagier-grid"></div>
    </div>`;
  document.body.appendChild(overlay);
  const grid = overlay.querySelector('.imagier-grid');
  const show = (n) => {
    overlay.querySelectorAll('[data-tab]').forEach((b) => b.classList.toggle('is-active', Number(b.dataset.tab) === n));
    grid.innerHTML = VOCAB[n].words.map(([en, fr, icon]) => `<button type="button" data-word="${esc(en)}"><i>${icon}</i><strong>${esc(en)}</strong><small>${esc(fr)}</small></button>`).join('');
    grid.querySelectorAll('[data-word]').forEach((b) => b.addEventListener('click', () => {
      say(b.dataset.word);
      b.classList.remove('is-said');
      void b.offsetWidth;
      b.classList.add('is-said');
    }));
  };
  const close = () => {
    overlay.remove();
    window.removeEventListener('hashchange', close);
  };
  overlay.addEventListener('click', (e) => { if (e.target === overlay || e.target.closest('[data-close]')) close(); });
  window.addEventListener('hashchange', close);
  overlay.querySelectorAll('[data-tab]').forEach((b) => b.addEventListener('click', () => {
    say(VOCAB[b.dataset.tab].name);
    show(Number(b.dataset.tab));
  }));
  show(0);
}
