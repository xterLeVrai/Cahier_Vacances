/** 6e en version bêta : ses propres cahiers, sans reprendre les exercices du CM2. */
import { MATHS, GEOMETRY } from './maths.js';
import { BANK } from './bank.js';

const SUBJECTS = [
  { id: 'francais', name: 'Français', icon: '📚' },
  { id: 'maths', name: 'Mathématiques', icon: '🧮' },
  { id: 'geometrie', name: 'Géométrie', icon: '📐' },
  { id: 'histoire_geo', name: 'Histoire-Géographie', icon: '🗺️' },
  { id: 'sciences_hg', name: 'Sciences et technologie', icon: '🔬' },
  { id: 'anglais', name: 'Anglais', icon: '🇬🇧' },
  { id: 'emc', name: 'Éducation civique', icon: '⚖️' }
];

const rand = (n) => Math.floor(Math.random() * n);
const shuffle = (list) => {
  const a = [...list];
  for (let i = a.length - 1; i > 0; i--) {
    const j = rand(i + 1);
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
};

function fromLine(line, icon) {
  const parts = line.split('|');
  if (parts[0] === 'T') {
    const groups = parts.slice(2).map((g) => g.split(':'));
    const items = shuffle(groups.flatMap(([, words], k) => words.split(',').map((label) => ({ label, category: `c${k}` }))));
    return {
      type: 'sorting', question: parts[1], illustration: icon,
      instructions: 'Fais glisser (ou touche) chaque étiquette vers sa catégorie.',
      categories: groups.map(([label], k) => ({ id: `c${k}`, label, icon })),
      items: items.map((it, i) => ({ id: `i${i}`, ...it })),
      hint: 'Commence par les étiquettes dont tu es sûr.',
      explanation: groups.map(([label, words]) => `${label} : ${words.split(',').join(', ')}`).join('. ')
    };
  }
  if (parts[0] === 'O') {
    const items = parts[2].split(',');
    return {
      type: 'ordering', question: parts[1], items, illustration: icon,
      instructions: 'Fais glisser (ou touche) les étiquettes dans le bon ordre.',
      hint: 'Repère d’abord la première et la dernière.', explanation: `Le bon ordre : ${items.join(' → ')}`
    };
  }
  const [question, good, w1, w2, w3, explanation] = parts;
  const choices = shuffle([good, w1, w2, w3]);
  return { type: 'qcm', question, choices, answerIndex: choices.indexOf(good), explanation, hint: 'Élimine d’abord les réponses impossibles.', illustration: icon };
}

function generated(makers, icon, count = 40) {
  const seen = new Set();
  const out = [];
  for (let i = 0; out.length < count && i < count * 30; i++) {
    const [question, good, wrong, explanation] = makers[i % makers.length]();
    if (seen.has(question)) continue;
    seen.add(question);
    const choices = shuffle([good, ...shuffle(wrong).slice(0, 3)]);
    out.push({ type: 'qcm', question, choices, answerIndex: choices.indexOf(good), explanation, hint: 'Fais un schéma ou pose le calcul.', illustration: icon });
  }
  return out;
}

export function buildSixieme() {
  const exercises = SUBJECTS.flatMap((subject) => ['facile', 'moyen', 'difficile'].flatMap((difficulty) => {
    const list = subject.id === 'maths' ? generated(MATHS[difficulty], '🧮')
      : subject.id === 'geometrie' ? generated(GEOMETRY[difficulty], '📐')
        : BANK[subject.id][difficulty].trim().split('\n').map((line) => fromLine(line, subject.icon));
    return list.map((exo, i) => ({ id: `6e-${subject.id}-${difficulty}-${i + 1}`, subject: subject.id, difficulty, ...exo }));
  }));
  return { grade: '6e', label: '6e (bêta)', description: 'Version d’essai', subjects: SUBJECTS.map((s) => ({ ...s })), exercises };
}
