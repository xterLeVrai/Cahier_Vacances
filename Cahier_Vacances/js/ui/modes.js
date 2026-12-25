// Trois modes de jeu appuyés sur des principes d'apprentissage établis :
// revoir ses erreurs (rappel espacé), mélanger les matières (alternance) et
// entraîner les automatismes (calcul mental, contre son propre record).
import { loadSave } from '../storage/saveManager.js';

export const MODES = [
  { id: 'revoir', icon: '🔁', name: 'Je revois mes erreurs', desc: 'Les notions ratées reviennent jusqu’à ce qu’elles soient sues.' },
  { id: 'melange', icon: '🎲', name: 'Le défi mélangé', desc: '8 questions de matières différentes, pour bien choisir sa méthode.' },
  { id: 'sprint', icon: '⚡', name: 'Calcul mental', desc: '10 calculs de tête. Essaie de battre ton propre record.' }
];

const DIGITS = /\d+/g;
const rand = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
const shuffle = (list) => {
  const a = [...list];
  for (let i = a.length - 1; i > 0; i--) {
    const j = rand(0, i);
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
};

const mix = (exo) => {
  if (exo.type !== 'qcm') return exo;
  const good = exo.choices[exo.answerIndex];
  const choices = shuffle(exo.choices);
  return { ...exo, choices, answerIndex: choices.indexOf(good) };
};

// Même clé que celle du bilan parents (voir recordAnswer)
function mistakeKey(exo) {
  const text = String(exo.question);
  const answer = exo.type === 'qcm' && !/\d/.test(text) ? exo.choices?.[exo.answerIndex] : '';
  return `${exo.subject}|${text.replace(DIGITS, '#')}|${answer}`;
}

function toReview(gradeData, grade) {
  const mistakes = (loadSave().stats?.mistakes || []).filter((m) => m.grade === grade);
  const found = [];
  for (const m of mistakes) {
    let same = gradeData.exercises.filter((e) => mistakeKey(e) === m.key);
    // Les calculs mentaux sont fabriqués à la demande : on en retrouve un de la même forme
    for (let i = 0; !same.length && i < 30 && m.question.startsWith('Calcule de tête'); i++) {
      same = sprint(grade).filter((e) => mistakeKey(e) === m.key);
    }
    if (same.length) found.push(same[rand(0, same.length - 1)]);
    if (found.length === 8) break;
  }
  return shuffle(found);
}

function mixed(gradeData, grade) {
  const progress = loadSave().progress?.[grade] || {};
  return shuffle(gradeData.subjects).slice(0, 8).map((subject) => {
    // Le niveau le plus avancé déjà validé par l'élève dans cette matière
    const p = progress[subject.id] || {};
    const level = p.moyen?.bestScore >= 70 ? 'difficile' : p.facile?.bestScore >= 70 ? 'moyen' : 'facile';
    const pool = gradeData.exercises.filter((e) => e.subject === subject.id && e.difficulty === level);
    return pool[rand(0, pool.length - 1)];
  }).filter(Boolean);
}

function calculation(grade) {
  const table = () => { const a = rand(2, 9); const b = rand(2, 9); return [`${a} × ${b}`, a * b]; };
  const kinds = {
    ce2: [
      table,
      () => { const a = rand(12, 69); const b = rand(3, 30); return [`${a} + ${b}`, a + b]; },
      () => { const a = rand(30, 99); const b = rand(3, 29); return [`${a} − ${b}`, a - b]; },
      () => { const a = rand(1, 9) * 10 + rand(1, 9); return [`100 − ${a}`, 100 - a]; },
      () => { const a = rand(6, 50); return [`le double de ${a}`, a * 2]; }
    ],
    cm1: [
      table,
      () => { const a = rand(12, 99); const k = [10, 100][rand(0, 1)]; return [`${a} × ${k}`, a * k]; },
      () => { const a = rand(101, 899); return [`1 000 − ${a}`, 1000 - a]; },
      () => { const a = rand(6, 90); return [`la moitié de ${a * 2}`, a]; },
      () => { const a = rand(25, 90); const b = [19, 29, 9, 11][rand(0, 3)]; return [`${a} + ${b}`, a + b]; }
    ],
    cm2: [
      table,
      () => { const a = rand(11, 99) / 10; const k = [10, 100][rand(0, 1)]; return [`${String(a).replace('.', ',')} × ${k}`, Math.round(a * k)]; },
      () => { const a = rand(1, 9) / 10; return [`1 − ${String(a).replace('.', ',')}`, Math.round((1 - a) * 10) / 10]; },
      () => { const a = rand(3, 25); return [`le quart de ${a * 4}`, a]; },
      () => { const a = rand(12, 45); const b = rand(3, 9); return [`${a} × ${b}`, a * b]; }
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

export function buildMode(mode, gradeData, grade) {
  if (mode === 'sprint') return sprint(grade);
  return (mode === 'revoir' ? toReview(gradeData, grade) : mixed(gradeData, grade)).map(mix);
}
