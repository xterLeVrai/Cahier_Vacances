// Leçons à lire avant de s'entraîner.
// Rédigées avec une IA, pas encore relues par un enseignant.
import ce2 from './lessons/ce2.js';
import cm1 from './lessons/cm1.js';
import cm2 from './lessons/cm2.js';
import sixieme from './lessons/sixieme.js';
import ateliers from './lessons/ateliers.js';

const parse = (block) => block.trim().split('\n').map((line, i) => {
  const [subject, title, points, example, tip, question, answer, clocks] = line.trim().split('|');
  return { id: `${subject}-${i}`, subject, title, points: points.split(' ; '), example, tip, question, answer, clocks: clocks ? clocks.split(',') : [] };
});

const LESSONS = { ce2: parse(ce2), cm1: parse(cm1), cm2: parse(cm2), '6e': parse(sixieme) };
const ATELIERS = parse(ateliers);

export const lessonsFor = (grade, subject) => (LESSONS[grade] || []).filter((l) => l.subject === subject);
export const atelierLessons = (atelier) => ATELIERS.filter((l) => l.subject === atelier);