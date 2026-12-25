/**
 * Système de points et de niveaux des élèves.
 * Les points sont gagnés à chaque série terminée et servent de « XP ».
 */

export const LEVELS = [
  { level: 1, minPoints: 0, title: 'Petit curieux', icon: '🐣', color: '#22a06b' },
  { level: 2, minPoints: 100, title: 'Apprenti explorateur', icon: '🧭', color: '#20a497' },
  { level: 3, minPoints: 250, title: 'Aventurier du cahier', icon: '🎒', color: '#3b82f6' },
  { level: 4, minPoints: 450, title: 'As des énigmes', icon: '🧩', color: '#8b5cf6' },
  { level: 5, minPoints: 700, title: 'Champion des défis', icon: '🏅', color: '#f59e0b' },
  { level: 6, minPoints: 1000, title: 'Maître des mots', icon: '✍️', color: '#ec4899' },
  { level: 7, minPoints: 1400, title: 'Étoile montante', icon: '🌟', color: '#f97316' },
  { level: 8, minPoints: 1900, title: 'Grand explorateur', icon: '🚀', color: '#6366f1' },
  { level: 9, minPoints: 2500, title: 'Héros de la rentrée', icon: '🏆', color: '#eab308' },
  { level: 10, minPoints: 3200, title: 'Légende du cahier', icon: '👑', color: '#d97706' },
  { level: 11, minPoints: 4000, title: 'Gardien du savoir', icon: '🦉', color: '#0d9488' },
  { level: 12, minPoints: 4900, title: 'Chevalier des cahiers', icon: '🛡️', color: '#2563eb' },
  { level: 13, minPoints: 5900, title: 'Capitaine des défis', icon: '⛵', color: '#0891b2' },
  { level: 14, minPoints: 7000, title: 'Magicien des nombres', icon: '🪄', color: '#7c3aed' },
  { level: 15, minPoints: 8200, title: 'Explorateur des étoiles', icon: '🛸', color: '#4f46e5' },
  { level: 16, minPoints: 9500, title: 'Grand sage', icon: '📜', color: '#b45309' },
  { level: 17, minPoints: 11000, title: 'Dompteur de dragons', icon: '🐲', color: '#16a34a' },
  { level: 18, minPoints: 12600, title: 'Prince des énigmes', icon: '💎', color: '#0284c7' },
  { level: 19, minPoints: 14300, title: 'Maître des mondes', icon: '🌍', color: '#be185d' },
  { level: 20, minPoints: 16200, title: 'Génie de la rentrée', icon: '🌟', color: '#ca8a04' }
];

export function getLevelInfo(points = 0) {
  const safePoints = Math.max(0, Number(points) || 0);
  let current = LEVELS[0];
  for (const level of LEVELS) {
    if (safePoints >= level.minPoints) current = level;
  }
  const next = LEVELS.find((l) => l.level === current.level + 1) || null;
  const span = next ? next.minPoints - current.minPoints : 1;
  const progressPct = next
    ? Math.min(100, Math.round(((safePoints - current.minPoints) / span) * 100))
    : 100;
  return {
    ...current,
    points: safePoints,
    nextLevel: next?.level ?? null,
    nextTitle: next?.title ?? null,
    nextMinPoints: next?.minPoints ?? null,
    progressPct,
    pointsToNext: next ? Math.max(0, next.minPoints - safePoints) : 0,
    isMax: !next
  };
}

const BASE_POINTS = {
  facile: 10,
  moyen: 15,
  difficile: 20
};

/**
 * Calcule les points gagnés pour une série (1 point de base par bonne réponse,
 * bonus d'objectif et bonus sans-faute).
 */
export function computePointsBreakdown({ correctCount = 0, totalCount = 0, difficulty = 'facile' }) {
  const percentage = totalCount > 0 ? Math.round((correctCount / totalCount) * 100) : 0;
  const base = BASE_POINTS[difficulty] || BASE_POINTS.facile;
  const correctPoints = Math.max(0, correctCount) * base;
  const passBonus = percentage >= 70 ? base * 2 : 0;
  const perfectBonus = percentage === 100 ? base * 3 : 0;
  return {
    basePerCorrect: base,
    correctPoints,
    passBonus,
    perfectBonus,
    total: correctPoints + passBonus + perfectBonus
  };
}

export function getLevelBonusLabel(difficulty) {
  const base = BASE_POINTS[difficulty] || BASE_POINTS.facile;
  return `+${base} pts / bonne réponse`;
}
