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
  // « 1 000 » = « 1000 », « 3.5 » = « 3,50 », « 400cm2 » = « 400 cm² »
  const number = str.replace(/^−/, '-').match(/^(-?(?:\d{1,3}(?: \d{3})+|\d+)(?:[.,]\d+)?) ?([\p{L}€%°].*)?$/iu);
  if (number) {
    const value = number[1].replace(/ /g, '').replace('.', ',').replace(/,0+$|(,\d*?[1-9])0+$/, '$1');
    const unit = (number[2] || '').replace(/^(mm|cm|dm|m|km)\^?([23])(?![0-9])/i, (_, u, p) => u + (p === '2' ? '²' : '³'));
    return unit ? `${value} ${unit}` : value;
  }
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
      // L'unité déjà écrite après le trou (« ___ cm² ») peut aussi être saisie
      const unit = /^(?:(?:mm|cm|dm|m|km)[²³]?|kg|g|cL|L|min|°|€|%)(?![\p{L}])/u.exec(exercise.promptAfter || '')?.[0];
      return exercise.acceptedAnswers
        .flatMap((ans) => (unit ? [ans, `${ans} ${unit}`] : [ans]))
        .some((ans) => normalizeText(ans, exercise.caseSensitive) === normalizedUser);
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
