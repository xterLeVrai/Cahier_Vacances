import { loadSave, saveState } from '../storage/saveManager.js';
import { computePointsBreakdown, getLevelInfo } from './levelEngine.js';
import { mistakeKey, packExercise } from './mistakes.js';

export const DIFFICULTIES = [
  { id: 'facile', label: 'Facile', badge: '🌱', desc: 'Pour bien démarrer en douceur', color: '#22a06b' },
  { id: 'moyen', label: 'Moyen', badge: '🚀', desc: 'Pour consolider tes connaissances', color: '#3b82f6' },
  { id: 'difficile', label: 'Difficile', badge: '🏆', desc: 'Le défi des champions !', color: '#ff8a3d' }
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

export const REVIEW_DELAYS = [1, 3, 7];
export const REVIEW_POINTS = 5;
export const dayFromNow = (days = 0) => {
  const d = new Date();
  d.setDate(d.getDate() + days);
  return d.toLocaleDateString('fr-CA');
};

/** Note chaque réponse pour le bilan destiné aux parents. */
export function recordAnswer(grade, subjectId, exo, isCorrect, seconds = 0) {
  const state = loadSave();
  if (!state.stats) state.stats = {};
  const bySubject = { ...(state.stats.bySubject || {}) };
  const entry = bySubject[subjectId] || { ok: 0, total: 0 };
  bySubject[subjectId] = { ok: entry.ok + (isCorrect ? 1 : 0), total: entry.total + 1 };
  state.stats.bySubject = bySubject;

  // Activité jour par jour, pour le bilan des parents (60 jours gardés)
  const today = dayFromNow();
  const days = { ...(state.stats.days || {}) };
  const day = days[today] || { n: 0, ok: 0, s: 0 };
  days[today] = { n: day.n + 1, ok: day.ok + (isCorrect ? 1 : 0), s: day.s + Math.round(Math.min(120, Math.max(0, seconds))) };
  state.stats.days = Object.fromEntries(Object.entries(days).sort(([a], [b]) => a.localeCompare(b)).slice(-60));

  // Les nombres sont ignorés pour regrouper les erreurs de même nature
  const text = String(exo.question);
  const key = mistakeKey(subjectId, exo);
  let mistakes = [...(state.stats.mistakes || [])];
  const found = mistakes.find((m) => m.key === key && m.grade === grade)
    // Anciennes erreurs notées sans la bonne réponse
    || mistakes.find((m) => !m.data && m.grade === grade && m.subjectId === subjectId && m.question === text && String(m.key).endsWith('|'));
  if (isCorrect && found && found.due > today) {
    // Réussie avant la date prévue : on garde le rendez-vous
    saveState(state);
    return { reviewed: false };
  }
  // Une erreur retrouvée le jour prévu rapporte des points
  const reviewed = Boolean(isCorrect && found);
  if (reviewed) {
    state.points = (state.points || 0) + REVIEW_POINTS;
    state.stats.reviewed = (state.stats.reviewed || 0) + 1;
  }
  mistakes = mistakes.filter((m) => m !== found && !(m.key === key && m.grade === grade));
  if (!isCorrect) {
    mistakes.unshift({ key, subjectId, grade, question: text, explanation: exo.explanation || '', data: packExercise(exo), count: (found?.count || 0) + 1, step: 0, due: dayFromNow(REVIEW_DELAYS[0]) });
  } else if (found && (found.step || 0) + 1 < REVIEW_DELAYS.length) {
    const step = (found.step || 0) + 1;
    mistakes.push({ ...found, step, due: dayFromNow(REVIEW_DELAYS[step]) });
  }
  state.stats.mistakes = mistakes.slice(0, 60);
  saveState(state);
  return { reviewed };
}

/**
 * Enregistre le résultat d'une série et retourne le bilan détaillé
 * (étoiles, points, niveau, déblocage du niveau suivant).
 */
export function recordSeriesResult(grade, subjectId, difficultyId, correctCount, totalCount) {
  const state = loadSave();
  const percentage = totalCount > 0 ? Math.round((correctCount / totalCount) * 100) : 0;
  const earnedStars = computeStarsFromScore(percentage);
  const pointsBreakdown = computePointsBreakdown({ correctCount, totalCount, difficulty: difficultyId });

  const prevLevel = getLevelInfo(state.points || 0);
  const beforeMedium = isDifficultyUnlocked(state, grade, subjectId, 'moyen');
  const beforeHard = isDifficultyUnlocked(state, grade, subjectId, 'difficile');

  if (!state.progress[grade]) state.progress[grade] = {};
  if (!state.progress[grade][subjectId]) state.progress[grade][subjectId] = {};

  const prev = getLevelStats(state, grade, subjectId, difficultyId);
  const starDelta = Math.max(0, earnedStars - prev.bestStars);
  state.stars = (state.stars || 0) + starDelta;
  state.points = (state.points || 0) + pointsBreakdown.total;

  if (!state.stats) state.stats = {};
  state.stats.seriesCompleted = (state.stats.seriesCompleted || 0) + 1;
  state.stats.perfectRuns = (state.stats.perfectRuns || 0) + (percentage === 100 ? 1 : 0);
  state.stats.correctAnswers = (state.stats.correctAnswers || 0) + correctCount;
  state.stats.answeredQuestions = (state.stats.answeredQuestions || 0) + totalCount;

  state.progress[grade][subjectId][difficultyId] = {
    bestScore: Math.max(prev.bestScore, percentage),
    bestStars: Math.max(prev.bestStars, earnedStars),
    attempts: prev.attempts + 1
  };

  saveState(state);

  const newLevel = getLevelInfo(state.points);
  const levelUp = newLevel.level > prevLevel.level;

  let unlockedNext = null;
  if (difficultyId === 'facile' && !beforeMedium && isDifficultyUnlocked(state, grade, subjectId, 'moyen')) {
    unlockedNext = 'Moyen';
  } else if (difficultyId === 'moyen' && !beforeHard && isDifficultyUnlocked(state, grade, subjectId, 'difficile')) {
    unlockedNext = 'Difficile';
  }

  return {
    correctCount,
    totalCount,
    percentage,
    earnedStars,
    starDelta,
    unlockedNext,
    pointsEarned: pointsBreakdown.total,
    pointsBreakdown,
    previousLevel: prevLevel,
    levelInfo: newLevel,
    levelUp
  };
}
