/** Une même question n’est posée que dans la classe la plus basse où elle apparaît. */
import LISTES from './doublonsListe.js';

const sorted = (list) => list.map(String).sort().join('/');

/** Signature courte du contenu : énoncé et réponse, sans tenir compte de l’ordre d’affichage. */
export function empreinte(exo) {
  const answer = exo.choices ? exo.choices[exo.answerIndex]
    : exo.pairs ? sorted(exo.pairs.map((p) => `${p.left}=${p.right}`))
      : exo.items ? sorted(exo.items.map((i) => (typeof i === 'object' ? i.label : i)))
        : exo.steps ? sorted(exo.steps.map((s) => s.prompt))
          : exo.acceptedAnswers?.[0];
  const text = JSON.stringify([exo.question, exo.promptBefore || '', exo.promptAfter || '', answer]).toLowerCase();
  let h = 5381;
  for (let i = 0; i < text.length; i++) h = ((h * 33) ^ text.charCodeAt(i)) >>> 0;
  return h.toString(36);
}

const sets = Object.fromEntries(Object.entries(LISTES).map(([grade, list]) => [grade, new Set(list.split(' '))]));

/** Les écoutes (audio) sont des entraînements : elles peuvent revenir d’une classe à l’autre. */
export const dejaVue = (exo, grade) => !exo.audio && Boolean(sets[grade]?.has(empreinte(exo)));
