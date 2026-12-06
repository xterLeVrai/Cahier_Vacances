import { saveState } from '../storage/saveManager.js';

export const BADGES = [
  { id: 'first_step', name: 'Premier pas', icon: '🦊', desc: 'Terminer ta toute première série.' },
  { id: 'pass_70', name: 'Cap franchi !', icon: '⛵', desc: 'Obtenir au moins 70 % sur une série.' },
  { id: 'perfect_100', name: 'Sans faute !', icon: '🌟', desc: 'Réussir 100 % des exercices d’une série.' },
  { id: 'star_collector', name: 'Chasseur d’étoiles', icon: '✨', desc: 'Cumuler au moins 6 étoiles.' },
  { id: 'hard_master', name: 'Champion Difficile', icon: '🏆', desc: 'Réussir un niveau Difficile avec 70 % ou plus.' }
];

export const MASCOT_ITEMS = [
  // Chapeaux
  { id: 'none', slot: 'hat', name: 'Aucun chapeau', icon: '🦊', reqStars: 0 },
  { id: 'cap', slot: 'hat', name: 'Casquette d’été', icon: '🧢', reqStars: 2 },
  { id: 'explorer', slot: 'hat', name: 'Chapeau d’explorateur', icon: '🤠', reqStars: 5 },
  { id: 'crown', slot: 'hat', name: 'Couronne des champions', icon: '👑', reqStars: 10 },
  // Lunettes
  { id: 'glasses_sun', slot: 'glasses', name: 'Lunettes de soleil', icon: '🕶️', reqStars: 3 },
  { id: 'glasses_smart', slot: 'glasses', name: 'Lunettes de savant', icon: '👓', reqStars: 6 },
  // Accessoires cou
  { id: 'scarf', slot: 'neck', name: 'Foulard d’aventurier', icon: '🧣', reqStars: 4 },
  { id: 'medal', slot: 'neck', name: 'Médaille d’or', icon: '🏅', reqStars: 8 },
  // Décors
  { id: 'meadow', slot: 'bg', name: 'Prairie ensoleillée', icon: '🌿', reqStars: 0 },
  { id: 'beach', slot: 'bg', name: 'Plage des vacances', icon: '🏖️', reqStars: 4 },
  { id: 'space', slot: 'bg', name: 'Nuit étoilée', icon: '🌌', reqStars: 9 }
];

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

  if (lastRun) {
    grantBadge('first_step');
    if (lastRun.percentage >= 70) grantBadge('pass_70');
    if (lastRun.percentage === 100) grantBadge('perfect_100');
    if (lastRun.difficulty === 'difficile' && lastRun.percentage >= 70) grantBadge('hard_master');
  }
  if ((state.stars || 0) >= 6) {
    grantBadge('star_collector');
  }

  for (const item of MASCOT_ITEMS) {
    const unlockedByStars = (state.stars || 0) >= item.reqStars || state.parentUnlockedAll;
    if (unlockedByStars && !state.mascot.unlocked.includes(item.id)) {
      state.mascot.unlocked.push(item.id);
      newItems.push(item);
    }
  }

  saveState(state);
  return { newBadges, newItems };
}

export function isItemUnlocked(state, item) {
  if (state.parentUnlockedAll) return true;
  return state.mascot.unlocked.includes(item.id) || (state.stars || 0) >= item.reqStars;
}
