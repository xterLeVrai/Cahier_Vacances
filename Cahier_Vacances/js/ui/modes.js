// Modes de jeu appuyés sur des principes d'apprentissage établis :
// revoir ses erreurs (rappel espacé), mélanger les matières (alternance) et
// entraîner les automatismes (calcul mental, contre son propre record).
import { loadSave, saveState } from '../storage/saveManager.js';
import { generateGames } from '../engine/generators.js';
import { applyProgramme } from '../engine/programme.js';
import { expertExercises } from '../engine/bank/experts.js';
import { getStem, getTopics } from '../engine/dataLoader.js';
import { puzzleSeries } from '../engine/puzzleModes.js';
import { mistakeKey as keyOf, unpackExercise } from '../engine/mistakes.js';
import { exercisesForLesson } from '../engine/lessonMatch.js';

export const MODES = [
  { id: 'seance', icon: '🌞', name: 'Ma séance du jour', desc: '8 questions choisies pour toi, puis c’est fini pour aujourd’hui.' },
  { id: 'mots', icon: '🌳', name: 'Les mots en famille', desc: 'Intrus, radical, préfixes, lettres muettes et sons : 8 questions sur les mots.' },
  { id: 'grammaire', icon: '✏️', name: 'La grammaire en jeu', desc: 'Nature des mots, sujet, accords, homophones et temps : 8 questions.' },
  { id: 'atelier', icon: '🖐️', name: 'L’atelier à manipuler', desc: 'Horloge, balance, abaque, verre doseur, pizza, monnaie, géoplan…' },
  { id: 'piste', icon: 'Aa', name: 'Mots cachés', desc: 'Devine la réponse et retrouve-la dans une grille de lettres.' },
  { id: 'pont', icon: '+', name: 'Le pont des nombres', desc: 'Résous le calcul et assemble les planches qui donnent le bon total.' },
  { id: 'intrus', icon: '?', name: 'Les deux intrus', desc: 'Deux étiquettes ont changé de place. Retrouve-les pour réparer le classement.' },
  { id: 'revoir', icon: '🔁', name: 'Je revois mes erreurs', desc: 'Les notions ratées reviennent après 1, 3 puis 7 jours, jusqu’à ce qu’elles soient sues.' },
  { id: 'melange', icon: '🎲', name: 'Le défi mélangé', desc: '8 questions de matières différentes, pour bien choisir sa méthode.' },
  { id: 'sprint', icon: '⚡', name: 'Calcul mental', desc: '10 calculs de tête. Essaie de battre ton propre record.' },
  { id: 'expert', icon: '🚀', name: 'Défi expert', desc: '8 questions un peu plus dures, pour aller plus loin. Les étoiles ne changent pas.' },
  // Lancé depuis une leçon, pas depuis la liste des modes
  { id: 'lecon', icon: '📖', name: 'Je m’entraîne sur la leçon', desc: '', hidden: true }
];

const rand = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
const shuffle = (list) => {
  const a = [...list];
  for (let i = a.length - 1; i > 0; i--) {
    const j = rand(0, i);
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
};

// Mémoire commune aux modes : ce qui vient d'être posé passe en dernier
const MEMORY = 400;
const memoryKey = (grade) => 'modes:' + grade;
export const modeHistory = (grade) => loadSave().questionHistory?.[memoryKey(grade)] || [];

function seenRanks(grade) {
  const all = loadSave().questionHistory || {};
  const ids = Object.keys(all).filter((k) => k.startsWith(grade + ':')).flatMap((k) => all[k].slice(-100));
  return new Map([...ids, ...modeHistory(grade)].map((id, i) => [id, i + 1]));
}

function remember(grade, series) {
  const ids = series.map((e) => e.id).filter((id) => id && !/^(sprint|gen)-/.test(id));
  if (!ids.length) return;
  const state = loadSave();
  state.questionHistory = { ...state.questionHistory, [memoryKey(grade)]: [...modeHistory(grade).filter((id) => !ids.includes(id)), ...ids].slice(-MEMORY) };
  saveState(state);
}

/** Jamais vues d'abord, puis les plus anciennes ; au hasard entre elles. */
const freshFirst = (list, grade) => {
  const ranks = seenRanks(grade);
  return shuffle(list).sort((a, b) => (ranks.get(a.id) || 0) - (ranks.get(b.id) || 0));
};

/** Les premières de la liste, en écartant les tournures et les mots déjà pris. */
function varied(list, count) {
  const out = [];
  const stems = new Set();
  const topics = new Set();
  for (const strict of [2, 1, 0]) {
    for (const exo of list) {
      if (out.length === count) return out;
      if (out.includes(exo) || (strict && stems.has(getStem(exo))) || (strict === 2 && getTopics(exo).some((t) => topics.has(t)))) continue;
      out.push(exo);
      stems.add(getStem(exo));
      getTopics(exo).forEach((t) => topics.add(t));
    }
  }
  return out;
}

const mix = (exo) => {
  if (exo.type !== 'qcm') return exo;
  const good = exo.choices[exo.answerIndex];
  const choices = shuffle(exo.choices);
  return { ...exo, choices, answerIndex: choices.indexOf(good) };
};

// Même clé que celle du bilan parents (voir recordAnswer)
const mistakeKey = (exo) => keyOf(exo.subject, exo);

// dueOnly : seulement les notions dont la date de révision est arrivée
function toReview(gradeData, grade, dueOnly = false) {
  const now = today();
  const mistakes = (loadSave().stats?.mistakes || [])
    .filter((m) => m.grade === grade && (!dueOnly || !m.due || m.due <= now))
    .sort((a, b) => String(a.due || '').localeCompare(String(b.due || '')));
  const found = [];
  for (const m of mistakes) {
    // L'exercice raté a été gardé : on le repose tel quel
    const kept = unpackExercise(m);
    if (kept) {
      found.push(kept);
      if (found.length === 8) break;
      continue;
    }
    const bank = [...gradeData.exercises, ...expertExercises(grade)];
    let same = bank.filter((e) => mistakeKey(e) === m.key);
    // Les calculs mentaux sont fabriqués à la demande : on en retrouve un de la même forme
    for (let i = 0; !same.length && i < 30 && m.question.startsWith('Calcule de tête'); i++) {
      same = sprint(grade).filter((e) => mistakeKey(e) === m.key);
    }
    // Les manipulations aussi sont fabriquées à la demande
    for (let i = 0; !same.length && i < 30 && m.subjectId === 'maths'; i++) {
      same = manipulations(grade).filter((e) => mistakeKey(e) === m.key);
    }
    if (!same.length) same = bank.filter((e) => e.subject === m.subjectId && e.question === m.question);
    if (same.length) found.push(same[rand(0, same.length - 1)]);
    if (found.length === 8) break;
  }
  return shuffle(found);
}

// Le niveau le plus avancé déjà validé par l'élève dans cette matière
function levelFor(grade, subjectId) {
  const p = loadSave().progress?.[grade]?.[subjectId] || {};
  return p.moyen?.bestScore >= 70 ? 'difficile' : p.facile?.bestScore >= 70 ? 'moyen' : 'facile';
}

const HANDS_ON = ['clock', 'pizza', 'numberline', 'balance', 'abacus', 'jug', 'geoboard', 'money', 'mirror'];

function manipulations(grade, kind) {
  const all = applyProgramme(generateGames(grade, 'maths', levelFor(grade, 'maths')), grade);
  return shuffle(all.filter((e) => (kind ? e.type === kind : HANDS_ON.includes(e.type))));
}

function workshop(grade, kind) {
  if (kind) return manipulations(grade, kind);
  // Huit sortes différentes à chaque partie
  return shuffle(HANDS_ON).map((type) => manipulations(grade, type)[0]).filter(Boolean).slice(0, 8);
}

// Séance courte : d'abord des erreurs à revoir, deux manipulations, puis des matières variées
function session(gradeData, grade) {
  const review = toReview(gradeData, grade, true).slice(0, 3);
  const taken = new Set(review.map((e) => e.question));
  const hands = manipulations(grade).filter((e) => !taken.has(e.question)).slice(0, 2);
  hands.forEach((e) => taken.add(e.question));
  const others = mixed(gradeData, grade).filter((e) => !taken.has(e.question));
  return shuffle([...review, ...hands, ...others.slice(0, 8 - review.length - hands.length)]);
}

export const today = () => new Date().toLocaleDateString('fr-CA');
export const sessionDone = (grade) => loadSave().stats?.seance?.[grade] === today();

function mixed(gradeData, grade) {
  const types = {};
  return shuffle(gradeData.subjects).slice(0, 8).map((subject) => {
    const level = levelFor(grade, subject.id);
    const pool = freshFirst(gradeData.exercises.filter((e) => e.subject === subject.id && e.difficulty === level), grade);
    // Trois questions de la même forme au plus, tant qu'il reste du choix parmi les plus fraîches
    const exo = pool.slice(0, 30).find((e) => (types[e.type] || 0) < 3) || pool[0];
    if (exo) types[exo.type] = (types[exo.type] || 0) + 1;
    return exo;
  }).filter(Boolean);
}

function calculation(grade) {
  const table = () => { const a = rand(2, 9); const b = rand(2, 9); return [`${a} × ${b}`, a * b]; };
  const kinds = {
    ce1: [
      () => { const a = rand(2, 9); const b = rand(2, 9); return [`${a} + ${b}`, a + b]; },
      () => { const a = rand(11, 59); const b = rand(2, 9); return [`${a} + ${b}`, a + b]; },
      () => { const a = rand(11, 30); const b = rand(2, 9); return [`${a} − ${b}`, a - b]; },
      () => { const a = rand(2, 15); return [`le double de ${a}`, a * 2]; },
      () => { const a = rand(2, 15); return [`la moitié de ${a * 2}`, a]; },
      () => { const a = [2, 5, 10][rand(0, 2)]; const b = rand(2, 9); return [`${a} × ${b}`, a * b]; },
      () => { const a = rand(1, 9); return [`ce qu’il faut ajouter à ${a} pour faire 10`, 10 - a]; },
      () => { const a = rand(1, 8); const b = rand(1, 9 - a); return [`${a * 10} + ${b * 10}`, (a + b) * 10]; }
    ],
    ce2: [
      table,
      () => { const a = rand(12, 69); const b = rand(3, 30); return [`${a} + ${b}`, a + b]; },
      () => { const a = rand(30, 99); const b = rand(3, 29); return [`${a} − ${b}`, a - b]; },
      () => { const a = rand(1, 9) * 10 + rand(1, 9); return [`100 − ${a}`, 100 - a]; },
      () => { const a = rand(6, 50); return [`le double de ${a}`, a * 2]; },
      () => { const a = rand(12, 88); return [`ce qu’il faut ajouter à ${a} pour faire 100`, 100 - a]; },
      () => { const a = rand(2, 9); const b = rand(2, 9); return [`le nombre caché : ${a} × ? = ${a * b}`, b]; },
      () => { const a = rand(2, 9) * 2; return [`la moitié de ${a * 5}`, (a * 5) / 2]; },
      () => { const a = rand(13, 79); return [`${a} + 9`, a + 9]; },
      () => { const a = rand(2, 9); return [`${a} × 20`, a * 20]; }
    ],
    cm1: [
      table,
      () => { const a = rand(12, 99); const k = [10, 100][rand(0, 1)]; return [`${a} × ${k}`, a * k]; },
      () => { const a = rand(101, 899); return [`1 000 − ${a}`, 1000 - a]; },
      () => { const a = rand(6, 90); return [`la moitié de ${a * 2}`, a]; },
      () => { const a = rand(25, 90); const b = [19, 29, 9, 11][rand(0, 3)]; return [`${a} + ${b}`, a + b]; },
      () => { const a = rand(3, 12); const b = rand(3, 9); return [`${a * b} ÷ ${b}`, a]; },
      () => { const a = rand(12, 36); return [`${a} × 5`, a * 5]; },
      () => { const a = rand(11, 48); return [`${a} × 11`, a * 11]; },
      () => { const a = rand(2, 9) * 100; const b = rand(11, 89); return [`${a} − ${b}`, a - b]; },
      () => { const a = rand(3, 40); return [`le triple de ${a}`, a * 3]; }
    ],
    '6e': [
      table,
      () => { const a = rand(11, 99) / 10; const b = rand(2, 9); return [`${String(a).replace('.', ',')} × ${b}`, Math.round(a * b * 10) / 10]; },
      () => { const p = [10, 20, 25, 50][rand(0, 3)]; const n = rand(2, 12) * 20; return [`${p} % de ${n}`, (n * p) / 100]; },
      () => { const a = rand(2, 9); const b = rand(2, 9); const c = rand(20, 90); return [`${c + a * b} − ${a} × ${b}`, c]; },
      () => { const d = rand(3, 9); const q = rand(3, 12); return [`les deux tiers de ${3 * q * d}`, 2 * q * d]; },
      () => { const a = rand(100, 999); return [`${a} ÷ 100`, a / 100]; },
      () => { const a = rand(20, 89); const b = rand(20, 80); return [`180 − ${a} − ${b}`, 180 - a - b]; }
    ],
    cm2: [
      table,
      () => { const a = rand(11, 99) / 10; const k = [10, 100][rand(0, 1)]; return [`${String(a).replace('.', ',')} × ${k}`, Math.round(a * k)]; },
      () => { const a = rand(1, 9) / 10; return [`1 − ${String(a).replace('.', ',')}`, Math.round((1 - a) * 10) / 10]; },
      () => { const a = rand(3, 25); return [`le quart de ${a * 4}`, a]; },
      () => { const a = rand(12, 45); const b = rand(3, 9); return [`${a} × ${b}`, a * b]; },
      () => { const a = rand(2, 30) * 4; return [`${a} × 25`, a * 25]; },
      () => { const a = rand(2, 9); const b = rand(2, 9); const c = rand(2, 20); return [`${c} + ${a} × ${b}`, c + a * b]; },
      () => { const a = rand(11, 99); return [`${a} ÷ 10`, a / 10]; },
      () => { const a = [20, 40, 60, 80, 120, 200][rand(0, 5)]; return [`les trois quarts de ${a}`, (a * 3) / 4]; },
      () => { const a = rand(11, 49) / 10; const b = rand(11, 49) / 10; const f = (v) => String(v).replace('.', ','); return [`${f(a)} + ${f(b)}`, Math.round((a + b) * 10) / 10]; }
    ]
  };
  return kinds[grade][rand(0, kinds[grade].length - 1)]();
}

function sprint(grade) {
  const seen = new Set();
  const out = [];
  while (out.length < 10) {
    const [label, value] = calculation(grade);
    if (seen.has(label)) continue;
    seen.add(label);
    const good = String(value).replace('.', ',');
    out.push({
      id: `sprint-${out.length}`, subject: 'maths', type: 'fill_blank',
      question: `Calcule de tête : ${label}`, promptBefore: '=', acceptedAnswers: [good, String(value)],
      explanation: `${label} = ${good}.`, hint: 'Décompose le calcul en étapes plus simples.'
    });
  }
  return out;
}

// Les questions jamais vues d'abord, avec deux ou trois au plus de la même sorte pour varier la partie
function words(gradeData, grade, grammar) {
  const ranks = seenRanks(grade);
  const list = freshFirst(gradeData.exercises.filter((x) => x.notion && x.notion.startsWith('g-') === grammar), grade);
  const out = [];
  const used = {};
  for (const fresh of [true, false]) {
    for (const limit of [2, 3, 8]) {
      for (const e of list) {
        if (out.length === 8) return shuffle(out);
        if (!ranks.has(e.id) !== fresh || out.includes(e) || (used[e.notion] || 0) >= limit) continue;
        out.push(e);
        used[e.notion] = (used[e.notion] || 0) + 1;
      }
    }
  }
  return shuffle(out);
}

export function buildMode(mode, gradeData, grade, kind) {
  const series = composeMode(mode, gradeData, grade, kind);
  remember(grade, series);
  return series;
}

function composeMode(mode, gradeData, grade, kind) {
  if (mode === 'mots' || mode === 'grammaire') return words(gradeData, grade, mode === 'grammaire').map(mix);
  if (['piste', 'pont', 'intrus'].includes(mode)) return puzzleSeries(mode, gradeData, grade, levelFor, (list) => freshFirst(list, grade), seenRanks(grade));
  if (mode === 'sprint') return sprint(grade);
  if (mode === 'lecon') return varied(freshFirst(exercisesForLesson(gradeData, grade, kind), grade), 8).map(mix);
  if (mode === 'atelier') return workshop(grade, kind);
  if (mode === 'expert') return varied(freshFirst(expertExercises(grade), grade), 8).map(mix);
  const build = { revoir: toReview, seance: session }[mode] || mixed;
  return build(gradeData, grade).map(mix);
}
