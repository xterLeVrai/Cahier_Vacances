/**
 * Normalise une réponse texte pour éviter les erreurs frustrantes
 * (espaces en trop, majuscules, point/virgule décimale).
 */
function normalizeText(value, caseSensitive = false) {
  let str = String(value ?? '').trim().replace(/\s+/g, ' ');
  if (!caseSensitive) {
    str = str.toLowerCase();
  }
  str = str.normalize('NFC').replace(/[’‘]/g, "'");
  // « 1 000 » = « 1000 » et « 3.5 » = « 3,5 »
  if (/^-?(\d{1,3}( \d{3})+|\d+)([.,]\d+)?$/.test(str)) str = str.replace(/ /g, '').replace('.', ',');
  return str;
}

function normalizeList(list, caseSensitive = false) {
  return (list || []).map((item) => normalizeText(item, caseSensitive)).join('|');
}

function normalizeExpectedAnswers(step) {
  const answers = step.acceptedAnswers || step.answers || [];
  return Array.isArray(answers) ? answers : [answers];
}

export function validateProblemStep(step, value) {
  if (!step) return false;
  if (step.type === 'choice') {
    return Number(value) === Number(step.answerIndex);
  }
  // Par défaut : réponse saisie libre
  const normalizedUser = normalizeText(value, step.caseSensitive);
  if (!normalizedUser) return false;
  return normalizeExpectedAnswers(step).some(
    (ans) => normalizeText(ans, step.caseSensitive) === normalizedUser
  );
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

    case 'problem': {
      const steps = exercise.steps || [];
      if (!Array.isArray(userAnswer) || userAnswer.length !== steps.length) return false;
      return steps.every((step, index) => validateProblemStep(step, userAnswer[index]));
    }

    case 'ordering': {
      const items = exercise.items || [];
      if (!Array.isArray(userAnswer) || userAnswer.length !== items.length) return false;
      const userAsText = userAnswer.map((entry) => {
        if (typeof entry === 'number' && Number.isInteger(entry)) {
          return items[entry] ?? '';
        }
        return entry;
      });
      const acceptedOrders = Array.isArray(exercise.acceptedOrders) && exercise.acceptedOrders.length
        ? exercise.acceptedOrders
        : [items];
      return acceptedOrders.some(
        (order) => normalizeList(order, exercise.caseSensitive) === normalizeList(userAsText, exercise.caseSensitive)
      );
    }

    case 'sorting': {
      if (!userAnswer || typeof userAnswer !== 'object') return false;
      const items = exercise.items || [];
      if (Object.keys(userAnswer).length !== items.length) return false;
      return items.every((item) => userAnswer[item.id] === item.category);
    }

    default:
      return false;
  }
}
