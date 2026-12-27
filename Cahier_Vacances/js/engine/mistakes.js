/** Identité d'une erreur : la même règle pour l'enregistrer et pour la retrouver. */
const DIGITS = /\d+/g;
const MAX_DATA = 2000;

// Un QCM présenté en bulles garde ses choix : la clé doit rester la même
export function mistakeKey(subjectId, exo) {
  const text = String(exo.question);
  const answer = exo.choices && !/\d/.test(text) ? exo.choices[exo.answerIndex] : '';
  return `${subjectId}|${text.replace(DIGITS, '#')}|${answer}`;
}

/** Copie de l'exercice raté, pour le reposer tel quel. */
export function packExercise(exo) {
  if (exo.puzzle) return undefined;
  const data = JSON.stringify(exo);
  return data.length <= MAX_DATA ? data : undefined;
}

export function unpackExercise(mistake) {
  if (!mistake.data) return null;
  try {
    const exo = JSON.parse(String(mistake.data).replace(/<(?=[a-z/!?])/gi, '‹'));
    return exo && typeof exo.question === 'string' && typeof exo.type === 'string'
      ? { ...exo, subject: exo.subject || mistake.subjectId }
      : null;
  } catch {
    return null;
  }
}
