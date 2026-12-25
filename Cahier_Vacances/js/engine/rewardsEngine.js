import { saveState } from '../storage/saveManager.js';
import { getLevelInfo } from './levelEngine.js';

export const BADGES = [
  { id: 'first_step', name: 'Premier pas', icon: '🦊', desc: 'Terminer ta toute première série.' },
  { id: 'pass_70', name: 'Cap franchi !', icon: '⛵', desc: 'Obtenir au moins 70 % sur une série.' },
  { id: 'perfect_100', name: 'Sans faute !', icon: '🌟', desc: 'Réussir 100 % des exercices d’une série.' },
  { id: 'streak_3', name: 'Triple étincelle', icon: '🔥', desc: 'Enchaîner 3 bonnes réponses d’affilée.' },
  { id: 'streak_5', name: 'Série éclair', icon: '⚡', desc: 'Enchaîner 5 bonnes réponses d’affilée.' },
  { id: 'perfect_3', name: 'Cristal parfait', icon: '💎', desc: 'Réussir 3 séries sans aucune faute.' },
  { id: 'star_collector', name: 'Chasseur d’étoiles', icon: '✨', desc: 'Cumuler au moins 6 étoiles.' },
  { id: 'series_5', name: 'Lecteur assidu', icon: '📚', desc: 'Terminer 5 séries d’exercices.' },
  { id: 'series_15', name: 'Marathonien du cahier', icon: '🎓', desc: 'Terminer 15 séries d’exercices.' },
  { id: 'hard_master', name: 'Champion Difficile', icon: '🏆', desc: 'Réussir un niveau Difficile avec 70 % ou plus.' },
  { id: 'hard_perfect', name: 'Cible parfaite', icon: '🎯', desc: 'Réussir 100 % sur une série Difficile.' },
  { id: 'maths_explorer', name: 'As du calcul', icon: '📐', desc: 'Réussir une série de Maths à 70 % ou plus.' },
  { id: 'french_explorer', name: 'Plume habile', icon: '📖', desc: 'Réussir une série de Français à 70 % ou plus.' },
  { id: 'science_explorer', name: 'Esprit curieux', icon: '🌍', desc: 'Réussir une série de Sciences & Histoire-Géo à 70 % ou plus.' },
  { id: 'english_explorer', name: 'Hello champion !', icon: '🇬🇧', desc: 'Réussir une série d’Anglais à 70 % ou plus.' },
  { id: 'civic_explorer', name: 'Citoyen en herbe', icon: '🤝', desc: 'Réussir une série en Éducation civique.' },
  { id: 'logic_explorer', name: 'Petit codeur', icon: '🤖', desc: 'Réussir une série de Logique et codage à 70 % ou plus.' },
  { id: 'music_explorer', name: 'Oreille musicale', icon: '🎵', desc: 'Réussir une série de Musique à 70 % ou plus.' },
  { id: 'arts_explorer', name: 'Petit artiste', icon: '🎨', desc: 'Réussir une série d’Arts à 70 % ou plus.' },
  { id: 'health_explorer', name: 'En pleine forme', icon: '🍎', desc: 'Réussir une série de Santé et sport à 70 % ou plus.' },
  { id: 'nature_explorer', name: 'Main verte', icon: '🌱', desc: 'Réussir une série de Nature et jardin à 70 % ou plus.' },
  { id: 'all_subjects', name: 'Arc-en-ciel', icon: '🌈', desc: 'Réussir au moins une série dans chacune des dix matières.' },
  { id: 'points_250', name: 'Bourse d’étoiles', icon: '🪙', desc: 'Cumuler 250 points.' },
  { id: 'points_500', name: 'Trésor brillant', icon: '💰', desc: 'Cumuler 500 points.' },
  { id: 'points_1000', name: 'Coffre-fort', icon: '👑', desc: 'Cumuler 1 000 points.' },
  { id: 'level_5', name: 'Niveau 5 atteint', icon: '🧭', desc: 'Atteindre le niveau 5.' },
  { id: 'level_8', name: 'Niveau 8 atteint', icon: '🚀', desc: 'Atteindre le niveau 8.' },
  { id: 'level_10', name: 'Légende du cahier', icon: '🏆', desc: 'Atteindre le niveau 10.' }
];

export const MASCOT_ITEMS = [
  // Chapeaux
  { id: 'none', slot: 'hat', name: 'Aucun chapeau', icon: '🦊', reqStars: 0 },
  { id: 'cap', slot: 'hat', name: 'Casquette d’été', icon: '🧢', reqStars: 2 },
  { id: 'explorer', slot: 'hat', name: 'Chapeau d’explorateur', icon: '🤠', reqStars: 5 },
  { id: 'flower', slot: 'hat', name: 'Couronne de fleurs', icon: '🌸', reqLevel: 4 },
  { id: 'crown', slot: 'hat', name: 'Couronne des champions', icon: '👑', reqStars: 10 },
  { id: 'wizard', slot: 'hat', name: 'Chapeau de magicien', icon: '🧙', reqLevel: 6 },
  { id: 'grad', slot: 'hat', name: 'Chapeau de diplômé', icon: '🎓', reqLevel: 8 },
  { id: 'party_hat', slot: 'hat', name: 'Chapeau de fête', icon: '🎉', shopOnly: true, price: 140 },
  { id: 'artist_beret', slot: 'hat', name: 'Béret d’artiste', icon: '🎨', shopOnly: true, price: 160 },
  // Lunettes
  { id: 'glasses_sun', slot: 'glasses', name: 'Lunettes de soleil', icon: '🕶️', reqStars: 3 },
  { id: 'glasses_smart', slot: 'glasses', name: 'Lunettes de savant', icon: '👓', reqStars: 6 },
  { id: 'glasses_star', slot: 'glasses', name: 'Lunettes étoilées', icon: '⭐', reqLevel: 5 },
  { id: 'glasses_heart', slot: 'glasses', name: 'Lunettes cœur', icon: '💖', reqLevel: 7 },
  { id: 'glasses_rainbow', slot: 'glasses', name: 'Lunettes arc-en-ciel', icon: '🌈', shopOnly: true, price: 150 },
  // Accessoires cou
  { id: 'scarf', slot: 'neck', name: 'Foulard d’aventurier', icon: '🧣', reqStars: 4 },
  { id: 'medal', slot: 'neck', name: 'Médaille d’or', icon: '🏅', reqStars: 8 },
  { id: 'bowtie', slot: 'neck', name: 'Nœud papillon', icon: '🎀', reqLevel: 3 },
  { id: 'necklace', slot: 'neck', name: 'Collier de perles', icon: '📿', reqPoints: 900 },
  { id: 'scarf_stars', slot: 'neck', name: 'Écharpe étoilée', icon: '✨', shopOnly: true, price: 130 },
  // Décors
  { id: 'meadow', slot: 'bg', name: 'Prairie ensoleillée', icon: '🌿', reqStars: 0 },
  { id: 'beach', slot: 'bg', name: 'Plage des vacances', icon: '🏖️', reqStars: 4 },
  { id: 'space', slot: 'bg', name: 'Nuit étoilée', icon: '🌌', reqStars: 9 },
  { id: 'forest', slot: 'bg', name: 'Forêt enchantée', icon: '🌲', reqLevel: 5 },
  { id: 'mountain', slot: 'bg', name: 'Sommet enneigé', icon: '🏔️', reqLevel: 7 },
  { id: 'rainbow', slot: 'bg', name: 'Arc-en-ciel', icon: '🌈', reqPoints: 600 },
  { id: 'party', slot: 'bg', name: 'Fête confettis', icon: '🎉', reqLevel: 10 },
  { id: 'castle', slot: 'bg', name: 'Château magique', icon: '🏰', shopOnly: true, price: 220 },
  { id: 'underwater', slot: 'bg', name: 'Fonds marins', icon: '🐠', shopOnly: true, price: 200 },
  { id: 'candy', slot: 'bg', name: 'Pays des bonbons', icon: '🍭', shopOnly: true, price: 190 }
];

export function isItemUnlocked(state, item) {
  if (state.parentUnlockedAll) return true;
  if (state.purchases?.includes(item.id)) return true;
  if (state.mascot?.unlocked?.includes(item.id)) return true;
  if (item.shopOnly) return false;
  const stars = state.stars || 0;
  const points = state.points || 0;
  const level = getLevelInfo(points).level;
  if (item.reqStars != null && stars >= item.reqStars) return true;
  if (item.reqLevel != null && level >= item.reqLevel) return true;
  if (item.reqPoints != null && points >= item.reqPoints) return true;
  return false;
}

export function getUnlockLabel(item) {
  if (item.shopOnly) return `Boutique • ${item.price} 🪙`;
  if (item.reqLevel != null) return `Niveau ${item.reqLevel}`;
  if (item.reqPoints != null) return `${item.reqPoints} points`;
  if (item.reqStars != null) return `${item.reqStars} ⭐`;
  return 'Débloqué';
}

export function evaluateRewards(state, lastRun) {
  const newBadges = [];
  const newItems = [];

  const grantBadge = (id) => {
    if (!state.badges.includes(id)) {
      state.badges.push(id);
      const badge = BADGES.find((b) => b.id === id);
      if (badge) newBadges.push(badge);
    }
  };

  const stats = { seriesCompleted: 0, perfectRuns: 0, ...(state.stats || {}) };
  const progress = state.progress || {};
  const points = Number(state.points) || 0;
  const level = getLevelInfo(points).level;

  if (lastRun) {
    grantBadge('first_step');
    if (lastRun.percentage >= 70) grantBadge('pass_70');
    if (lastRun.percentage === 100) grantBadge('perfect_100');
    if ((lastRun.bestStreak || 0) >= 3) grantBadge('streak_3');
    if ((lastRun.bestStreak || 0) >= 5) grantBadge('streak_5');
    if (lastRun.difficulty === 'difficile' && lastRun.percentage >= 70) grantBadge('hard_master');
    if (lastRun.difficulty === 'difficile' && lastRun.percentage === 100) grantBadge('hard_perfect');
    if (lastRun.percentage >= 70) {
      if (lastRun.subjectId === 'maths') grantBadge('maths_explorer');
      if (lastRun.subjectId === 'francais') grantBadge('french_explorer');
      if (lastRun.subjectId === 'sciences_hg') grantBadge('science_explorer');
      if (lastRun.subjectId === 'anglais') grantBadge('english_explorer');
      if (lastRun.subjectId === 'emc') grantBadge('civic_explorer');
    }
  }

  if (stats.perfectRuns >= 3) grantBadge('perfect_3');
  if (stats.seriesCompleted >= 5) grantBadge('series_5');
  if (stats.seriesCompleted >= 15) grantBadge('series_15');
  if ((state.stars || 0) >= 6) grantBadge('star_collector');
  if (points >= 250) grantBadge('points_250');
  if (points >= 500) grantBadge('points_500');
  if (points >= 1000) grantBadge('points_1000');
  if (level >= 5) grantBadge('level_5');
  if (level >= 8) grantBadge('level_8');
  if (level >= 10) grantBadge('level_10');

  const passedSubjects = new Set();
  for (const gradeProgress of Object.values(progress)) {
    for (const [subjectId, levels] of Object.entries(gradeProgress || {})) {
      for (const lvl of Object.values(levels || {})) {
        if ((lvl?.bestScore || 0) >= 70) passedSubjects.add(subjectId);
      }
    }
  }
  const explorers = { logique: 'logic_explorer', musique: 'music_explorer', arts: 'arts_explorer', sante: 'health_explorer', nature: 'nature_explorer' };
  Object.entries(explorers).forEach(([subject, badge]) => { if (passedSubjects.has(subject)) grantBadge(badge); });
  if (['francais', 'maths', 'sciences_hg', 'anglais', 'emc', ...Object.keys(explorers)].every((s) => passedSubjects.has(s))) {
    grantBadge('all_subjects');
  }

  if (!state.parentUnlockedAll) {
    for (const item of MASCOT_ITEMS) {
      if (isItemUnlocked(state, item) && !state.mascot.unlocked.includes(item.id)) {
        state.mascot.unlocked.push(item.id);
        newItems.push(item);
      }
    }
  }

  saveState(state);
  return { newBadges, newItems };
}
