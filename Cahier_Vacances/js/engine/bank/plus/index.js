/**
 * Banque complémentaire, écrite en texte simple. Une ligne = une question.
 *   @matière niveau            début d'une rubrique
 *   # indice                   indice des questions suivantes
 *   question|bonne|f1|f2|f3|explication
 *   =consigne|avant ___ après|réponse / variante|explication
 *   A|consigne|gauche → droite / gauche → droite|explication (facultative)
 *   T|consigne|Catégorie : mot / mot|Catégorie : mot / mot
 *   O|consigne|premier / deuxième / troisième|explication (facultative)
 *   P|énoncé|question ; réponse ; unité ; explication|question ; réponse ; unité ; explication
 */
import ce1 from './ce1.js';
import ce2 from './ce2.js';
import cm1 from './cm1.js';
import cm2 from './cm2.js';
import sixieme from './sixieme.js';

const SOURCES = { ce1, ce2, cm1, cm2, '6e': sixieme };
const ICONS = { francais: '📖', maths: '🔢', geometrie: '📐', histoire_geo: '🗺️', sciences_hg: '🔬', anglais: '🇬🇧', emc: '⚖️', logique: '🧩', musique: '🎵', arts: '🎨', sante: '🤸', nature: '🌱' };
const DEFAULT_HINTS = {
  matching: 'Commence par la paire dont tu es sûr, puis procède par élimination.',
  sorting: 'Commence par les étiquettes dont tu es sûr.',
  ordering: 'Repère d’abord la première et la dernière étiquette.',
  problem: 'Avance étape par étape : chaque réponse sert à la suivante.',
  fill_blank: 'Relis la phrase entière avec ta réponse pour vérifier.',
  qcm: 'Élimine d’abord les réponses impossibles.'
};

const list = (text) => text.split(' / ').map((t) => t.trim());
const bare = (t) => t.replace(/\.$/, ''); // évite « …rentre à pied.. » dans les corrections assemblées
const stop = (t) => (/[.!?…]$/.test(t) ? t : `${t}.`);
const shuffle = (items) => {
  const a = [...items];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
};

function parseLine(line, icon) {
  if (line[0] === '=') {
    const [question, sentence, answers, explanation] = line.slice(1).split('|');
    const [before, after = ''] = sentence.split('___');
    return { type: 'fill_blank', question, promptBefore: before.trim(), promptAfter: after.trim(), acceptedAnswers: list(answers), caseSensitive: false, explanation };
  }
  const parts = line.split('|');
  if (parts[0] === 'A') {
    const pairs = list(parts[2]).map((p, i) => { const [left, right] = p.split(' → '); return { id: `p${i + 1}`, left, right }; });
    return { type: 'matching', question: parts[1], pairs, explanation: parts[3] || stop(`Les bonnes paires : ${pairs.map((p) => `${bare(p.left)} → ${bare(p.right)}`).join(' ; ')}`) };
  }
  if (parts[0] === 'T') {
    const groups = parts.slice(2).map((g) => { const cut = g.indexOf(' : '); return [g.slice(0, cut), list(g.slice(cut + 3))]; });
    return {
      type: 'sorting', question: parts[1],
      instructions: 'Fais glisser (ou touche) chaque étiquette vers sa catégorie.',
      categories: groups.map(([label], k) => ({ id: `c${k}`, label, icon })),
      items: shuffle(groups.flatMap(([, words], k) => words.map((label) => ({ label, category: `c${k}` })))).map((it, i) => ({ id: `i${i}`, ...it })),
      explanation: groups.map(([label, words]) => stop(`${label} : ${words.map(bare).join(', ')}`)).join(' ')
    };
  }
  if (parts[0] === 'O') {
    const items = list(parts[2]);
    return { type: 'ordering', question: parts[1], items, instructions: 'Fais glisser (ou touche) les étiquettes dans le bon ordre.', explanation: parts[3] || stop(`Le bon ordre : ${items.map(bare).join(' → ')}`) };
  }
  if (parts[0] === 'P') {
    const steps = parts.slice(2).map((s) => {
      const [prompt, answer, unit, explanation] = s.split(' ; ');
      return { type: 'input', prompt, acceptedAnswers: unit ? [answer, `${answer} ${unit}`] : [answer], unit: unit || '', explanation };
    });
    return { type: 'problem', question: parts[1], steps, explanation: steps.map((s) => s.explanation).join(' ') };
  }
  const [question, good, w1, w2, w3, explanation] = parts;
  const choices = shuffle([good, w1, w2, w3]);
  return { type: 'qcm', question, choices, answerIndex: choices.indexOf(good), explanation };
}

export function plusExercises(grade) {
  const out = [];
  let subject = '';
  let difficulty = '';
  let hint = '';
  const count = {}; // une même rubrique peut revenir plus bas dans le fichier
  for (const raw of (SOURCES[grade] || '').split('\n')) {
    const line = raw.trim();
    if (!line) continue;
    if (line[0] === '@') { [subject, difficulty] = line.slice(1).split(' '); hint = ''; continue; }
    if (line[0] === '#') { hint = line.slice(1).trim(); continue; }
    const key = `${subject}-${difficulty}`;
    count[key] = (count[key] || 0) + 1;
    const exo = parseLine(line, ICONS[subject]);
    const ownHint = exo.type === 'qcm' || exo.type === 'fill_blank' ? hint : '';
    out.push({ id: `plus-${grade}-${key}-${count[key]}`, subject, difficulty, hint: ownHint || DEFAULT_HINTS[exo.type], illustration: ICONS[subject], ...exo });
  }
  return out;
}
