import { loadSave, saveState } from '../storage/saveManager.js';

export const DIFFICULTIES = [
  { id: 'facile', label: 'Facile', badge: '🌱', desc: 'Pour bien démarrer en douceur' },
  { id: 'moyen', label: 'Moyen', badge: '🚀', desc: 'Pour consolider tes connaissances' },
  { id: 'difficile', label: 'Difficile', badge: '🏆', desc: 'Le défi des champions !' }
];

export const UNLOCK_THRESHOLD = 70;

export function getLevelStats(saveState, grade, subjectId, difficultyId) {
  return (
    saveState.progress?.[grade]?.[subjectId]?.[difficultyId] || {
      bestScore: 0,
      bestStars: 0,
      attempts: 0
    }
  );
}

export function isDifficultyUnlocked(saveState, grade, subjectId, difficultyId) {
  if (saveState.parentUnlockedAll) return true;
  if (difficultyId === 'facile') return true;
  if (difficultyId === 'moyen') {
    const easy = getLevelStats(saveState, grade, subjectId, 'facile');
    return easy.bestScore >= UNLOCK_THRESHOLD;
  }
  if (difficultyId === 'difficile') {
    const medium = getLevelStats(saveState, grade, subjectId, 'moyen');
    return medium.bestScore >= UNLOCK_THRESHOLD;
  }
  return false;
}

export function computeStarsFromScore(percentage) {
  if (percentage === 100) return 3;
  if (percentage >= UNLOCK_THRESHOLD) return 2;
  if (percentage >= 40) return 1;
  return 0;
}

/**
 * Enregistre le résultat d'une série et retourne le bilan détaillé.
 */
export function recordSeriesResult(grade, subjectId, difficultyId, correctCount, totalCount) {
  const state = loadSave();
  const percentage = totalCount > 0 ? Math.round((correctCount / totalCount) * 100) : 0;
  const earnedStars = computeStarsFromScore(percentage);

  if (!state.progress[grade]) state.progress[grade] = {};
  if (!state.progress[grade][subjectId]) state.progress[grade][subjectId] = {};

  const prev = getLevelStats(state, grade, subjectId, difficultyId);
  const wasMediumUnlocked = isDifficultyUnlocked(state, grade, subjectId, 'moyen');
  const wasHardUnlocked = isDifficultyUnlocked(state, grade, subjectId, 'difficile');

  const starDelta = Math.max(0, earnedStars - prev.bestStars);
  state.stars = (state.stars || 0) + starDelta;

  state.progress[grade][subjectId][difficultyId] = {
    bestScore: Math.max(prev.bestScore, percentage),
    bestStars: Math.max(prev.bestStars, earnedStars),
    attempts: prev.attempts + 1
  };

  saveState(state);

  let unlockedNext = null;
  if (difficultyId === 'facile' && !wasMediumUnlocked && isDifficultyUnlocked(state, grade, subjectId, 'moyen')) {
    unlockedNext = 'Moyen';
  } else if (difficultyId === 'moyen' && !wasHardUnlocked && isDifficultyUnlocked(state, grade, subjectId, 'difficile')) {
    unlockedNext = 'Difficile';
  }

  return {
    correctCount,
    totalCount,
    percentage,
    earnedStars,
    starDelta,
    unlockedNext
  };
}
