import { loadSave, saveState, createDefaultDailyQuests } from '../storage/saveManager.js';

/**
 * Missions journalières : renouvelées chaque jour (date locale de l'appareil).
 * Les récompenses sont des points ajoutés au solde disponible de l'élève.
 */
export const DAILY_QUESTS = [
  {
    id: 'daily_series_2',
    icon: '📚',
    title: 'Deux séries terminées',
    desc: 'Termine 2 séries d’exercices aujourd’hui.',
    metric: 'series',
    target: 2,
    reward: 30
  },
  {
    id: 'daily_perfect_1',
    icon: '🌟',
    title: 'Sans-faute du jour',
    desc: 'Réussis une série avec 100 % de bonnes réponses.',
    metric: 'perfect',
    target: 1,
    reward: 40
  },
  {
    id: 'daily_correct_12',
    icon: '✅',
    title: 'Douze bonnes réponses',
    desc: 'Donne 12 bonnes réponses aujourd’hui, tous exercices confondus.',
    metric: 'correct',
    target: 12,
    reward: 25
  },
  {
    id: 'daily_points_80',
    icon: '🪙',
    title: 'Chasse aux points',
    desc: 'Gagne 80 points dans tes séries du jour.',
    metric: 'points',
    target: 80,
    reward: 20
  },
  { id: 'daily_series_1', icon: '✏️', title: 'Premier effort', desc: 'Termine 1 série aujourd’hui.', metric: 'series', target: 1, reward: 15 },
  { id: 'daily_series_3', icon: '🚴', title: 'Tour complet', desc: 'Termine 3 séries aujourd’hui.', metric: 'series', target: 3, reward: 50 },
  { id: 'daily_perfect_2', icon: '💎', title: 'Double sans-faute', desc: 'Réussis 2 séries sans aucune faute.', metric: 'perfect', target: 2, reward: 70 },
  { id: 'daily_correct_6', icon: '👍', title: 'Six bonnes réponses', desc: 'Donne 6 bonnes réponses aujourd’hui.', metric: 'correct', target: 6, reward: 15 },
  { id: 'daily_correct_25', icon: '🧠', title: 'Vingt-cinq bonnes réponses', desc: 'Donne 25 bonnes réponses aujourd’hui.', metric: 'correct', target: 25, reward: 45 },
  { id: 'daily_points_200', icon: '💰', title: 'Grande chasse', desc: 'Gagne 200 points dans tes séries du jour.', metric: 'points', target: 200, reward: 40 }
];

/** Quatre missions par jour, une de chaque sorte, qui changent d’un jour à l’autre. */
export function questsOfDay(key = getTodayKey()) {
  const day = Math.floor(Date.parse(key) / 86400000);
  return ['series', 'perfect', 'correct', 'points'].map((metric, i) => {
    const options = DAILY_QUESTS.filter((q) => q.metric === metric);
    return options[(day + i) % options.length];
  });
}

export function getTodayKey(date = new Date()) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

/** Réinitialise les missions si on a changé de jour. */
export function ensureDailyQuests(state) {
  const today = getTodayKey();
  const def = createDefaultDailyQuests();
  if (!state.dailyQuests || state.dailyQuests.date !== today) {
    state.dailyQuests = { ...def, date: today };
    return state.dailyQuests;
  }
  state.dailyQuests.progress = {
    ...def.progress,
    ...(state.dailyQuests.progress || {})
  };
  state.dailyQuests.claimed = Array.isArray(state.dailyQuests.claimed)
    ? Array.from(new Set(state.dailyQuests.claimed))
    : [];
  return state.dailyQuests;
}

export function getDailyQuests(state = loadSave()) {
  const daily = ensureDailyQuests(state);
  return questsOfDay(daily.date).map((quest) => {
    const current = Math.max(0, Number(daily.progress[quest.metric]) || 0);
    const capped = Math.min(quest.target, current);
    const completed = current >= quest.target;
    const claimed = daily.claimed.includes(quest.id);
    return {
      ...quest,
      current: capped,
      rawCurrent: current,
      completed,
      claimed,
      claimable: completed && !claimed,
      progressPct: Math.min(100, Math.round((capped / quest.target) * 100))
    };
  });
}

export function getDailyQuestsSummary(state = loadSave()) {
  const quests = getDailyQuests(state);
  return {
    quests,
    completedCount: quests.filter((q) => q.completed).length,
    claimableCount: quests.filter((q) => q.claimable).length,
    claimedCount: quests.filter((q) => q.claimed).length,
    totalCount: quests.length
  };
}

/**
 * Met à jour les compteurs journaliers après une série terminée.
 * Retourne les missions nouvellement accomplies (à récupérer dans l'écran Quêtes).
 */
export function recordDailyQuestProgress(run) {
  const state = loadSave();
  const before = new Set(
    getDailyQuests(state)
      .filter((q) => q.completed)
      .map((q) => q.id)
  );
  const daily = ensureDailyQuests(state);
  if (!run?.partial) daily.progress.series += 1;
  if (!run?.partial && Number(run?.percentage) === 100) daily.progress.perfect += 1;
  daily.progress.correct += Math.max(0, Number(run?.correctCount) || 0);
  daily.progress.points += Math.max(0, Number(run?.pointsEarned) || 0);
  saveState(state);

  const quests = getDailyQuests(state);
  const newlyCompleted = quests.filter(
    (q) => q.completed && !q.claimed && !before.has(q.id)
  );
  return { quests, newlyCompleted };
}

export function claimDailyQuestReward(questId) {
  const state = loadSave();
  const daily = ensureDailyQuests(state);
  const quest = questsOfDay(daily.date).find((q) => q.id === questId);
  if (!quest) return { ok: false, error: 'Mission inconnue.' };
  if (daily.claimed.includes(quest.id)) {
    return { ok: false, error: 'Récompense déjà récupérée.' };
  }
  const current = Number(daily.progress[quest.metric]) || 0;
  if (current < quest.target) {
    return { ok: false, error: 'Cette mission n’est pas encore terminée.' };
  }
  daily.claimed.push(quest.id);
  state.points = (Number(state.points) || 0) + quest.reward;
  saveState(state);
  return {
    ok: true,
    quest,
    rewardPoints: quest.reward,
    state
  };
}
