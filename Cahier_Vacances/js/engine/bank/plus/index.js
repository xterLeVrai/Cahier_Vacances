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
 *   F|question {}|question inverse {}|élément : réponse / élément : réponse|consigne d’association (facultative)
 *     une ligne F donne une question par élément, puis les inverses (quand la réponse est unique)
 *     et une association par groupe de quatre.
 */
import ce1 from './ce1.js';
import ce2 from './ce2.js';
import cm1 from './cm1.js';
import cm2 from './cm2.js';
import sixieme from './sixieme.js';
import ce2b from './ce2b.js';
import cm1b from './cm1b.js';
import cm1c from './cm1c.js';
import cm2b from './cm2b.js';
import sixiemeb from './sixiemeb.js';
import mots from './mots.js';
import grammaire from './grammaire.js';
import matiere from './matiere.js';
import suiteCe from './suite-ce.js';
import suiteCm1 from './suite-cm1.js';
import suiteCm2 from './suite-cm2.js';
import suite6e from './suite-6e.js';

const SOURCES = { ce1, ce2: ce2 + '\n' + ce2b, cm1: cm1 + '\n' + cm1b + '\n' + cm1c, cm2: cm2 + '\n' + cm2b, '6e': sixieme + '\n' + sixiemeb };
// Toujours ajoutées en dernier : les numéros des questions existantes ne changent pas.
const SUITE = { ...suiteCe, cm1: suiteCm1, cm2: suiteCm2, '6e': suite6e };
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

// Étiquette d’association : « du cerf » → « le cerf », « de la cuisse » → « la cuisse », « pour le SAMU » → « le SAMU ».
function etiquette(text, tousAvecDe) {
  if (/^(du|de la|de l’) .* (au|à|aux) /.test(text)) return text; // « du solide au liquide » reste entier
  if (tousAvecDe && text.startsWith('des ')) return `les ${text.slice(4)}`;
  return text.replace(/^du /, 'le ').replace(/^de (la |l’)/, '$1').replace(/^d’(un|une) /, '$1 ').replace(/^pour (?=(le |la |les |l’))/, '');
}

function parseTable(line) {
  const [, ask, back, table, assoc] = line.split('|');
  const rows = list(table).map((r) => r.split(' : '));
  const values = [...new Set(rows.map((r) => r[1]))];
  const fill = (t, x) => t.replace('{}', x).replace(/\b([Qq])ue (un|une) /g, '$1u’$2 ');
  const make = (question, good, others, explanation) => {
    const choices = shuffle([good, ...shuffle(others).slice(0, 3)]);
    return { type: 'qcm', question, choices, answerIndex: choices.indexOf(good), explanation };
  };
  const why = ([k, v]) => stop(`${k[0].toUpperCase()}${k.slice(1)} → ${bare(v)}`);
  const out = [];
  for (const row of rows) out.push(make(fill(ask, row[0]), row[1], values.filter((v) => v !== row[1]), why(row)));
  if (back) {
    for (const row of rows) {
      if (rows.filter((r) => r[1] === row[1]).length > 1) continue;
      out.push(make(fill(back, row[1]), row[0], rows.filter((r) => r[1] !== row[1]).map((r) => r[0]), why(row)));
    }
  }
  if (assoc) {
    const seen = new Set();
    const unique = rows.filter((r) => !seen.has(r[1]) && seen.add(r[1]));
    const tousAvecDe = rows.every((r) => /^(du |de la |de l’|des |d’un |d’une )/.test(r[0]));
    for (let i = 0; i + 4 <= unique.length; i += 4) {
      const pairs = unique.slice(i, i + 4).map(([left, right], n) => ({ id: `p${n + 1}`, left: etiquette(left, tousAvecDe), right }));
      out.push({ type: 'matching', question: assoc, pairs, explanation: stop(`Les bonnes paires : ${pairs.map((p) => `${p.left} → ${bare(p.right)}`).join(' ; ')}`) });
    }
  }
  return out;
}

export function plusExercises(grade) {
  const out = [];
  let subject = '';
  let difficulty = '';
  let hint = '';
  let notion = ''; // « !rubrique » : questions du jeux « Les mots en famille » et « La grammaire en jeu » (g-…)
  let tables = 0;
  const count = {}; // une même rubrique peut revenir plus bas dans le fichier
  for (const raw of `${SOURCES[grade] || ''}\n${mots[grade] || ''}\n${grammaire[grade] || ''}\n${matiere[grade] || ''}\n${SUITE[grade] || ''}`.split('\n')) {
    const line = raw.trim();
    if (!line) continue;
    if (line[0] === '@') { [subject, difficulty] = line.slice(1).split(' '); hint = ''; notion = ''; continue; }
    if (line[0] === '!') { notion = line.slice(1).trim(); continue; }
    if (line[0] === '#') { hint = line.slice(1).trim(); continue; }
    const key = `${subject}-${difficulty}`;
    const table = line.startsWith('F|');
    if (table) tables++;
    for (const exo of table ? parseTable(line) : [parseLine(line, ICONS[subject])]) {
      if (table) exo.family = 'table-' + tables;
      count[key] = (count[key] || 0) + 1;
      const ownHint = exo.type === 'qcm' || exo.type === 'fill_blank' ? hint : '';
      out.push({ id: `plus-${grade}-${key}-${count[key]}`, subject, difficulty, hint: ownHint || DEFAULT_HINTS[exo.type], illustration: ICONS[subject], ...(notion && { notion }), ...exo });
    }
  }
  return out;
}
