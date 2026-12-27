// Leçons à lire avant de s'entraîner.
// Rédigées avec une IA, pas encore relues par un enseignant.
import ce1 from './lessons/ce1.js';
import ce2 from './lessons/ce2.js';
import cm1 from './lessons/cm1.js';
import cm2 from './lessons/cm2.js';
import sixieme from './lessons/sixieme.js';
import ateliers from './lessons/ateliers.js';
import * as experts from './lessons/experts.js';

const parse = (block) => block.trim().split('\n').map((line, i) => {
  const [subject, title, points, example, tip, question, answer, clocks] = line.trim().split('|');
  return { id: `${subject}-${i}`, subject, title, points: points.split(' ; '), example, tip, question, answer, clocks: clocks ? clocks.split(',') : [] };
});

const LESSONS = { ce1: parse(ce1), ce2: parse(ce2), cm1: parse(cm1), cm2: parse(cm2), '6e': parse(sixieme) };
const ATELIERS = parse(ateliers);

// Le dernier champ donne les numéros des questions expertes couvertes par la leçon
const EXPERTS = Object.fromEntries([['ce1', experts.ce1], ['ce2', experts.ce2], ['cm1', experts.cm1], ['cm2', experts.cm2], ['6e', experts.sixieme]]
  .map(([grade, block]) => [grade, parse(block).map((l) => ({ ...l, id: `expert-${l.id}`, covers: l.clocks.map(Number), clocks: [] }))]));

export const expertLessonsFor = (grade, subject) => (EXPERTS[grade] || []).filter((l) => !subject || l.subject === subject);
/** La leçon écrite pour cette question experte, sinon undefined. */
export function expertLessonOf(exo) {
  const [, grade, n] = /^(ce1|ce2|cm1|cm2|6e)-expert-(\d+)$/.exec(exo.id || '') || [];
  return grade && EXPERTS[grade].find((l) => l.covers.includes(Number(n)));
}

export const lessonsFor = (grade, subject) => (LESSONS[grade] || []).filter((l) => l.subject === subject);
export const atelierLessons = (atelier) => ATELIERS.filter((l) => l.subject === atelier);