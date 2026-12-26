// Retrouve la leçon qui parle de la même chose qu'une question ratée.
// Sans certitude, on propose toutes les leçons de la matière plutôt qu'une mauvaise.
import { lessonsFor, expertLessonOf } from './lessons.js';

const COMMON = new Set(('avec dans pour plus quel quelle quels quelles est-ce sont cette comme entre apres avant mais tous tout ' +
  'leur elle nous vous faire fait faut peut doit appelle combien comment pourquoi quand choisis complete classe associe ' +
  'chaque bonne reponse phrase mot mots nombre nombres deux trois quatre cinq meme autre autres aussi exemple calcule range ' +
  'correspond repere traduction anglais conjugue verbe personne').split(' '));

const stems = (text) => new Set(String(text ?? '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '')
  .split(/[^a-z]+/).filter((w) => w.length > 3 && !COMMON.has(w)).map((w) => w.replace(/(s|x)$/, '').slice(0, 6)));

export function lessonsForMistake(grade, exo) {
  const own = expertLessonOf(exo);
  if (own) return { lessons: [own], matched: true };
  const lessons = lessonsFor(grade, exo.subject);
  if (!lessons.length) return { lessons: [], matched: false };
  const asked = stems(`${exo.question} ${exo.explanation}`);
  const indexed = lessons.map((l) => ({ l, title: stems(l.title), body: stems(`${l.points.join(' ')} ${l.example}`) }));
  // Un mot présent dans beaucoup de leçons ne dit pas grand-chose
  const weight = (w) => 1 / indexed.filter((x) => x.title.has(w) || x.body.has(w)).length;
  const ranked = indexed.map((x) => {
    let score = 0;
    let titleHits = 0;
    let shared = 0;
    for (const w of asked) {
      if (x.title.has(w)) { score += 3 * weight(w); titleHits++; shared++; } else if (x.body.has(w)) { score += weight(w); shared++; }
    }
    // SÃ»r : tout le titre est dans la question, ou un mot du titre et au moins un autre indice
    const sure = titleHits > 0 && (titleHits === x.title.size || shared > 1);
    return { l: x.l, score, sure };
  }).sort((a, b) => b.score - a.score);
  const [best, next] = ranked;
  const matched = best.sure && best.score >= 2 && (!next || best.score >= next.score * 1.25);
  return matched ? { lessons: [best.l], matched } : { lessons, matched };
}
