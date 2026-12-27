/** CE1 : questions écrites (banque plus/ce1.js) complétées par des séries construites à partir de listes et de calculs. */
import { plusExercises } from '../bank/plus/index.js';
import { keyOf } from './tools.js';
import { francaisExercises } from './francais.js';
import { mathsExercises } from './maths.js';
import { worldExercises } from './monde.js';
import { quizExercises } from './quiz.js';

export const CE1_SUBJECTS = [
  { id: 'francais', name: 'Français', icon: '📚' },
  { id: 'maths', name: 'Mathématiques', icon: '🧮' },
  { id: 'geometrie', name: 'Géométrie', icon: '📐' },
  { id: 'histoire_geo', name: 'Temps et espace', icon: '🗺️' },
  { id: 'sciences_hg', name: 'Sciences', icon: '🔬' },
  { id: 'anglais', name: 'Anglais', icon: '🇬🇧' },
  { id: 'emc', name: 'Éducation civique', icon: '🤝' },
  { id: 'logique', name: 'Logique et code', icon: '🧩' },
  { id: 'musique', name: 'Musique', icon: '🎵' },
  { id: 'arts', name: 'Arts', icon: '🎨' },
  { id: 'sante', name: 'Santé et sport', icon: '🤸' },
  { id: 'nature', name: 'Nature et jardin', icon: '🌱' }
];

/** « que Inès » → « qu’Inès », « de Auguste » → « d’Auguste », dans les phrases construites. */
const elideText = (s) => s.replace(/\b([Qq])ue (?=(Adam|Emma|Inès|une? )\b)/g, '$1u’').replace(/\bde (?=(Adam|Emma|Inès|Auguste)\b)/g, 'd’');
const elide = (e) => ({ ...e, question: elideText(e.question), explanation: elideText(e.explanation) });

export function buildCe1() {
  const written = plusExercises('ce1');
  const seen = new Set(written.map(keyOf));
  const counts = {};
  const generated = [...francaisExercises(), ...mathsExercises(), ...worldExercises(), ...quizExercises()].map(elide).filter((exo) => {
    const key = keyOf(exo);
    return !seen.has(key) && seen.add(key);
  }).map((exo) => {
    const group = `${exo.subject}-${exo.difficulty}`;
    counts[group] = (counts[group] || 0) + 1;
    return { ...exo, id: `ce1-gen-${group}-${counts[group]}` };
  });
  return {
    grade: 'ce1',
    label: 'CE1',
    description: 'Lire, compter et découvrir le monde',
    subjects: CE1_SUBJECTS.map((s) => ({ ...s })),
    exercises: [...generated, ...written]
  };
}
