/**
 * Normalise une réponse texte pour éviter les erreurs frustrantes
 * (espaces en trop, majuscules, point/virgule décimale).
 */
function normalizeText(value, caseSensitive = false) {
  let str = String(value ?? '').trim().replace(/\s+/g, ' ');
  if (!caseSensitive) {
    str = str.toLowerCase();
  }
  return str;
}

export function validateExerciseAnswer(exercise, userAnswer) {
  switch (exercise.type) {
    case 'qcm': {
      return Number(userAnswer) === Number(exercise.answerIndex);
    }

    case 'fill_blank': {
      const normalizedUser = normalizeText(userAnswer, exercise.caseSensitive);
      if (!normalizedUser) return false;
      return exercise.acceptedAnswers.some(
        (ans) => normalizeText(ans, exercise.caseSensitive) === normalizedUser
      );
    }

    case 'matching': {
      if (!userAnswer || typeof userAnswer !== 'object') return false;
      const pairs = exercise.pairs || [];
      if (Object.keys(userAnswer).length !== pairs.length) return false;
      return pairs.every((pair) => userAnswer[pair.id] === pair.id);
    }

    default:
      return false;
  }
}
