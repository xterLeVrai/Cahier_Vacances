/** Lit les consignes, les corrections et les leçons : chaque langue avec sa voix. */
import { englishPart, isEnglish, splitEnglish } from './english.js';
import { canSpeak, frenchVoice, hasItalian, speakParts, splitItalian, stopSpeech } from './voices.js';

export { canSpeak, frenchVoice, stopSpeech };

// Noms propres anglais croisés en musique et en arts : sans voix anglaise, ils sont lus en français
const ENGLISH_NAMES = /(The Beatles|Beatles|Louis Armstrong|Bob Marley|Michael Jackson|Big Ben|street art|land art|fake news|Happy birthday|Jingle Bells)/i;

/** Texte → morceaux { lang, text }, selon la matière. */
export function toParts(text, { subject, nuance, quotedFrench } = {}) {
  const source = String(text ?? '').replace(/[\p{Extended_Pictographic}\uFE0F]/gu, ' ');
  if (subject === 'anglais') return splitEnglish(source, { quotedFrench });
  return source.split(ENGLISH_NAMES).flatMap((piece, i) => (i % 2 ? [{ ...englishPart(piece), soft: true }] : splitItalian(piece, nuance)));
}

/** Lit un texte court, par exemple la correction. */
export function speakText(text, options) {
  speakParts(toParts(text, options));
}

/** Les morceaux d'une question, puis ceux des consignes et des réponses proposées. */
export function exerciseParts(exo, zone) {
  const { subject } = exo;
  const question = String(exo.question || '');
  const nuance = subject === 'musique' && hasItalian([question, ...(exo.choices || []), ...(exo.pairs || []).flatMap((p) => [p.left, p.right]), exo.explanation].join(' '));
  const options = { subject, nuance, quotedFrench: /^(?:Comment dit-on|Traduis|Quel est le mot anglais)|en anglais/i.test(question) && !/^Que (?:veut|signifie)/.test(question) };
  let parts;
  if (subject === 'anglais' && /^(Que veut|Que r|Écris en chiffres)/.test(question)) {
    parts = question.split(/(«[^»]*»)/).filter((p) => p.trim()).map((p) => (p.startsWith('«') ? englishPart(p.slice(1, -1).trim()) : { lang: 'fr', text: p }));
  } else parts = toParts(question, options);

  if (exo.type === 'fill_blank') {
    const [before, after] = [exo.promptBefore || '', exo.promptAfter || ''];
    parts.push({ pause: 250 });
    // La phrase à trou : un silence à la place du mot manquant
    if (subject === 'anglais' && isEnglish(`${before} ${after}`)) parts.push(englishPart(before), { pause: 700 }, englishPart(after));
    else parts.push(...toParts(before, options), { pause: 700 }, ...toParts(after, options));
  }
  if (!zone) return parts;
  const clean = (t) => t.replace(/\s+/g, ' ').trim();
  zone.querySelectorAll('.exercise-instructions, .puzzle-row legend, .choice-text, button:not(.choice-btn):not([data-validate]):not(.puzzle-letters button)').forEach((el) => {
    const text = clean(el.textContent.replace(/🔊/gu, ''));
    if (!text) return;
    if (el.classList.contains('choice-text')) parts.push({ lang: 'fr', text: `Réponse ${el.previousElementSibling?.textContent || ''} : ` });
    parts.push(...(subject === 'anglais' && isEnglish(text) ? [englishPart(text)] : toParts(text, options)));
  });
  return parts;
}

export function speakExercise(exo, zone) {
  if (canSpeak()) speakParts(exerciseParts(exo, zone));
}
