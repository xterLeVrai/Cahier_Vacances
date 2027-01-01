/** Lecture à voix haute : une voix par langue, et une file où chaque morceau attend la fin du précédent. */
import { duckMusic } from './soundManager.js';

export const canSpeak = () => 'speechSynthesis' in window;
if (canSpeak()) speechSynthesis.getVoices();

const FAVOURITE = { fr: ['fr-fr'], en: ['en-gb', 'en-us'], it: ['it-it'] };
const TAG = { fr: 'fr-FR', en: 'en-GB', it: 'it-IT' };
const RATE = { fr: 0.9, en: 0.82, it: 0.82 };

const score = (v, lang) => {
  const tag = v.lang.replace('_', '-').toLowerCase();
  const rank = FAVOURITE[lang].indexOf(tag);
  return (/natural|neural/i.test(v.name) ? 6 : /enhanced|premium|améliorée|siri/i.test(v.name) ? 4 : /google|audrey|amélie|thomas|denise|julie|hazel|sonia|daniel|kate|serena|elsa|alice|federica|isabella/i.test(v.name) ? 2 : 0)
    + (rank < 0 ? 0 : 3 - rank)
    // Voix installée sur l'appareil de préférence : rien n'est envoyé en ligne
    + (v.localService ? 20 : 0)
    // Voix fantaisistes de certains appareils
    - (/eloquence|eddy|flo|grandma|grandpa|reed|rocko|sandy|shelley|albert|bubbles|zarvox|whisper|espeak/i.test(v.name) ? 5 : 0);
};

/** La meilleure voix de l'appareil pour une langue (fr, en, it). Le français et l'italien restent toujours hors ligne. */
export function voiceFor(lang) {
  if (!canSpeak()) return undefined;
  return speechSynthesis.getVoices()
    .filter((v) => v.lang.toLowerCase().startsWith(lang) && (v.localService || lang === 'en'))
    .sort((a, b) => score(b, lang) - score(a, lang))[0];
}
export const frenchVoice = () => voiceFor('fr');
/** Vrai seulement quand la liste des voix est chargée et ne contient pas cette langue. */
export const missingVoice = (lang) => canSpeak() && speechSynthesis.getVoices().length > 0 && !voiceFor(lang);

/* ---------- Termes de musique italiens ---------- */

// Terme → écriture à la française, si l'appareil n'a ni l'enregistrement ni une voix italienne
const ITALIAN = {
  'mezzo forte': 'medzo forté', 'mezzo piano': 'medzo piano', pianissimo: 'pianissimo', fortissimo: 'fortissimo',
  decrescendo: 'décrèchèndo', crescendo: 'crèchèndo', diminuendo: 'diminouèndo', allegretto: 'allégrétto', allegro: 'allégro',
  adagio: 'adadjo', andante: 'andanté', andantino: 'andantino', largo: 'largo', lento: 'lènto', presto: 'prèsto', vivace: 'vivatché', moderato: 'modérato',
  legato: 'légato', staccato: 'staccato', pizzicato: 'pitsicato', 'a cappella': 'a cappèla', tutti: 'toutti', ostinato: 'ostinato',
  'da capo': 'da capo', dolce: 'doltché', accelerando: 'atchélérando', ritardando: 'ritardando', rallentando: 'rallèntando', sforzando: 'sfortsando', cantabile: 'cantabilé'
};
const RECORDED = new Set('allegro adagio andante largo presto vivace moderato piano forte pianissimo fortissimo mezzo-forte mezzo-piano crescendo decrescendo diminuendo legato staccato pizzicato a-cappella tutti ostinato'.split(' '));
const TERMS = new RegExp(`(?<![\\p{L}-])(${Object.keys(ITALIAN).join('|')})(?![\\p{L}-])`, 'iu');
const INSTRUMENT = /instrument|touche|clavier|pianiste|marteau|cordes|jouer du piano/i;

/** Le texte parle-t-il de nuances ou de tempos ? « piano » et « forte » sont alors italiens. */
export const hasItalian = (text) => TERMS.test(text) || (/nuance/i.test(text) && !INSTRUMENT.test(text));

const italian = (text) => ({ lang: 'it', text: text.trim() });

/** Découpe un texte français autour des termes italiens. */
export function splitItalian(text, nuance = hasItalian(text)) {
  // « piano » et « forte » sont aussi des mots français : il faut qu'ils soient seuls, ou entre guillemets
  if (nuance && /^\s*(piano|forte)\s*[.!]?\s*$/i.test(text)) return [italian(text.replace(/[.!]/g, ''))];
  const quoted = nuance && !INSTRUMENT.test(text) ? '|(?<=«\\s?)(?:piano|forte)(?=\\s?»)' : '';
  const finder = new RegExp(`${TERMS.source}${quoted}`, 'giu');
  const parts = [];
  let from = 0;
  for (const found of text.matchAll(finder)) {
    parts.push({ lang: 'fr', text: text.slice(from, found.index) }, italian(found[0]));
    from = found.index + found[0].length;
  }
  parts.push({ lang: 'fr', text: text.slice(from) });
  return parts;
}

/* ---------- Lecture ---------- */

let turn = 0;
let clip = null;
let speaking = null; // gardé en mémoire : sans cela, certains navigateurs oublient de signaler la fin

/** Arrête tout : voix de l'appareil et mot enregistré. */
export function stopSpeech() {
  turn += 1;
  clip?.pause();
  clip = null;
  if (canSpeak()) speechSynthesis.cancel();
}

const clean = (text) => String(text)
  .replace(/[\p{Extended_Pictographic}\uFE0F\u200D]/gu, ' ')
  .replace(/[«»"“”_]/g, ' ')
  .replace(/…|\.\.\.|→/g, ' , ')
  .replace(/\s+/g, ' ')
  .trim();

function playClip(url, me) {
  return new Promise((done) => {
    const player = new Audio(url);
    clip = player;
    const end = (ok) => () => { clearTimeout(guard); done(ok); };
    const guard = setTimeout(end(true), 6000);
    player.addEventListener('ended', end(true));
    player.addEventListener('pause', () => { if (me !== turn) end(true)(); });
    player.addEventListener('error', end(false));
    duckMusic(2);
    Promise.resolve(player.play()).catch(end(false));
  });
}

function utter(text, lang, rate, me) {
  return new Promise((done) => {
    const u = new SpeechSynthesisUtterance(text);
    speaking = u;
    u.lang = TAG[lang];
    u.rate = rate ?? RATE[lang];
    const voice = voiceFor(lang);
    if (voice) u.voice = voice;
    const end = () => { clearInterval(watch); done(); };
    u.onend = end;
    u.onerror = end;
    duckMusic(Math.min(12, 1.5 + text.length / 13));
    speechSynthesis.speak(u);
    // Certains téléphones ne signalent pas la fin : on regarde si la voix s'est tue
    let quiet = 0;
    const watch = setInterval(() => {
      quiet = speechSynthesis.speaking || speechSynthesis.pending ? 0 : quiet + 1;
      if (quiet > 3 || me !== turn || speaking !== u) end();
    }, 400);
  });
}

async function playPart(part, me) {
  if (part.pause) return new Promise((done) => setTimeout(done, part.pause));
  const text = clean(part.text);
  if (!/[\p{L}\d]/u.test(text)) return undefined;
  if (part.lang === 'it') {
    const name = text.toLowerCase().replace(/\s+/g, '-');
    if (RECORDED.has(name) && await playClip(`./assets/sounds/it/${name}.mp3`, me)) return undefined;
    if (me !== turn || !canSpeak()) return undefined;
    return voiceFor('it') ? utter(text, 'it', part.rate, me) : utter(ITALIAN[text.toLowerCase()] || (text.toLowerCase() === 'forte' ? 'forté' : text), 'fr', part.rate, me);
  }
  if (part.clip && await playClip(part.clip, me)) return undefined;
  if (me !== turn || !canSpeak()) return undefined;
  if (part.lang === 'en' && missingVoice('en')) return part.soft ? utter(text, 'fr', part.rate, me) : part.onMissing?.();
  return utter(text, part.lang, part.rate, me);
}

// Deux morceaux voisins dans la même langue se lisent d'un seul souffle
const joined = (parts) => parts.reduce((list, part) => {
  const last = list.at(-1);
  if (last && !part.pause && last.lang === part.lang && part.lang !== 'it' && !last.clip && !part.clip && last.rate === part.rate && `${last.text}${part.text}`.length < 180) {
    list[list.length - 1] = { ...last, text: `${last.text} ${part.text}` };
  } else list.push(part);
  return list;
}, []);

/** Lit des morceaux { lang, text } l'un après l'autre. Toute nouvelle lecture remplace la précédente. */
export async function speakParts(parts) {
  stopSpeech();
  const me = turn;
  for (const part of joined(parts)) {
    if (me !== turn) return;
    await playPart(part, me);
  }
}
