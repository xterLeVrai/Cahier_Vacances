/** Prononciation anglaise : reconnaître les mots anglais, les lire, et l'imagier parlant. */
import { VOCAB } from '../engine/englishVocab.js';
import { escapeHtml as esc } from './notebookDecor.js';
import { canSpeak as supported, missingVoice, speakParts } from './voices.js';

export const NO_VOICE = 'Aucune voix anglaise sur cet appareil. Sous Windows : Paramètres → Heure et langue → Voix → Ajouter des voix → Anglais (Royaume-Uni), puis redémarre le navigateur.';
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
const recording = (text) => {
  const word = String(text).trim().replace(/[.!?]+$/, '');
  return /^[a-z ]+$/i.test(word) && RECORDED.has(slug(word)) ? `./assets/sounds/en/${slug(word)}.mp3` : undefined;
};

/** Un morceau à lire en anglais. Une voix française prononcerait mal : sans voix anglaise, on prévient. */
export const englishPart = (text) => ({ lang: 'en', text, clip: recording(text), onMissing: warn });

export const say = (text) => speakParts([englishPart(text)]);

// Mots-outils : ils suffisent à reconnaître la langue d'une phrase
const EN = new Set("i you he she it we they am is are was were be been isn't aren't wasn't don't doesn't didn't can't cannot i'm it's he's she's we're they're you're that's what's there's i've let's do does did have has had can could must should will would the an my your his her our their this these those that what where when why who how which whose not and but with from of to in at for some any because there here".split(' '));
const FR = new Set('je tu il elle nous vous ils elles un une le la les de des du et est es ou où au aux mon ma mes ton ta tes sa ses ce cet cette ces que qui quel quelle quels quelles quoi dans sur sous avec pour par pas ne se dit veut signifie mot mots verbe sujet phrase nom comme donc mais si son sont être avoir fait faut en plus tout après avant devant entre aussi puis réponse anglais français'.split(' '));
'lundi mardi mercredi jeudi vendredi samedi dimanche janvier mars avril mai juin juillet septembre octobre novembre rouge bleu bleue vert verte jaune noir noire blanc blanche gris marron deux trois quatre cinq sept huit neuf dix onze douze treize quatorze quinze seize vingt trente quarante cinquante cent mille oui non merci bonjour chien cheval oiseau lapin souris vache mouton pomme poire pain lait fromage eau livre crayon cahier maison jardin hier demain hiver printemps automne grand petit grande petite manger boire dormir jouer courir lire chanter nager parler aller venir voir'.split(' ').forEach((t) => FR.add(t));
// Ces mots existent dans les deux langues : seuls, ils ne prouvent rien
const BOTH = new Set('a an as on me or do son pain car main chat six table orange long court plus tout'.split(' '));
const FRENCH_WORDS = new Set('je tu il elle nous vous ils un une le la les de des est et du au ou mon ton son ma ta sa ça'.split(' '));
const english = new Set();
const french = new Set();
const tokens = (s) => String(s).toLowerCase().replace(/’/g, "'").split(/[^a-zàâçéèêëîïôùûœ']+/).filter((t) => t && t !== "'");
const learn = (s) => {
  if (/[àâçéèêëîïôùûœ]/i.test(s)) return;
  tokens(s).forEach((t) => { if (!FRENCH_WORDS.has(t) && !(FR.has(t) && !BOTH.has(t))) english.add(t); });
};
VOCAB.forEach((t) => t.words.forEach(([en]) => learn(en)));

export function learnEnglish(exercises) {
  for (const e of exercises) {
    if (e.subject !== 'anglais') continue;
    // L'anglais est à gauche, sauf quand la colonne de gauche est manifestement en français
    const frenchSide = (side) => (e.pairs || []).filter((p) => /[àâçéèêëîïôùûœ]|^(?:les?|la|une?|des|du)\s|^l['’]/i.test(String(p[side])) || tokens(p[side]).some((t) => FR.has(t) && !BOTH.has(t))).length;
    const [en, fr] = frenchSide('left') > frenchSide('right') ? ['right', 'left'] : ['left', 'right'];
    const translated = frenchSide(fr) > 0;
    e.pairs?.forEach((p) => {
      learn(p[en]);
      if (translated) french.add(String(p[fr]).toLowerCase());
    });
    const asked = String(e.question || '').match(/^Que (?:veut dire|signifie)\s+«\s*([^»]+?)\s*»/);
    if (asked) learn(asked[1]);
    e.acceptedAnswers?.forEach(learn);
    if (e.type === 'ordering') e.items.forEach(learn);
    if (e.type === 'sorting') e.items.forEach((i) => learn(i.label));
    if (e.type === 'letters') learn(e.word);
    if (/en anglais\s*\?|^Complète|pluriel|prétérit|contraire/.test(e.question || '')) e.choices?.forEach(learn);
  }
}

const isFrenchWord = (t) => /[àâçéèêëîïôùûœ]/.test(t) || /^(?:l|d|qu|c|n|j|s|m|t|jusqu|lorsqu)'/.test(t) || (FR.has(t) && !BOTH.has(t));

/** Le mot ou la phrase est-il en anglais ? */
export function isEnglish(s) {
  const text = String(s).trim();
  if (!text || french.has(text.toLowerCase())) return false;
  const list = tokens(text);
  if (!list.length || list.some((t) => /[àâçéèêëîïôùûœ]/.test(t))) return false;
  const strong = list.filter((t) => EN.has(t)).length;
  const foreign = list.filter(isFrenchWord).length;
  if (strong && strong > foreign) return true;
  return !/\d/.test(text) && !foreign && list.every((t) => english.has(t) || EN.has(t) || (list.length > 1 && BOTH.has(t)));
}

/** Passages anglais au milieu d'une phrase française : « on dit I am, pas I is ». */
function splitRuns(text) {
  const parts = [];
  const chunks = [...text.matchAll(/[\p{L}'’]+|[^\p{L}'’]+/gu)].map((m) => m[0]);
  let fr = '';
  let run = [];
  const close = () => {
    const words = run.filter((c) => /\p{L}/u.test(c)).map((c) => c.toLowerCase().replace(/’/g, "'"));
    const strong = words.filter((w) => EN.has(w)).length;
    // Un mot isolé doit être un mot-outil anglais ; « on a » reste français
    if (strong) { parts.push({ lang: 'fr', text: fr }, englishPart(run.join('').trim())); fr = ' '; } else fr += run.join('');
    run = [];
  };
  for (const c of chunks) {
    const w = c.toLowerCase().replace(/’/g, "'");
    const word = /\p{L}/u.test(c);
    const fits = word ? EN.has(w) || BOTH.has(w) || (english.has(w) && !FR.has(w)) : /^[ -]+$/.test(c);
    if (fits && (word || run.length)) run.push(c); else { close(); fr += c; }
  }
  close();
  parts.push({ lang: 'fr', text: fr });
  return parts;
}

/** Découpe une consigne, une correction ou une leçon d'anglais : chaque passage est lu avec le bon accent. */
export function splitEnglish(text, { quotedFrench = false } = {}) {
  const parts = [];
  for (const piece of String(text).split(/(«[^»]*»)/)) {
    if (!piece.trim()) continue;
    if (piece.startsWith('«')) {
      const inside = piece.slice(1, -1).trim();
      parts.push(!quotedFrench && isEnglish(inside) ? englishPart(inside) : { lang: 'fr', text: inside });
      continue;
    }
    for (const sentence of piece.split(/(?<=[.!?:;→])\s+/)) {
      if (isEnglish(sentence)) parts.push(englishPart(sentence)); else parts.push(...splitRuns(sentence));
    }
  }
  return parts;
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
      el.lang = 'en';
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
