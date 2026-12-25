import { loadSave, saveState } from '../storage/saveManager.js';

/**
 * Boutique : accessoires et décors exclusifs pour la mascotte,
 * ainsi que deux thèmes de fond spéciaux.
 * Les achats utilisent le solde de points disponibles (points gagnés - points dépensés)
 * sans faire redescendre le niveau de l'élève.
 */
export const SHOP_CATEGORIES = [
  { id: 'accessory', label: 'Accessoires', icon: '🎩' },
  { id: 'decor', label: 'Décors', icon: '🌿' },
  { id: 'theme', label: 'Thèmes spéciaux', icon: '🎨' }
];

export const SHOP_ITEMS = [
  {
    id: 'party_hat',
    category: 'accessory',
    slot: 'hat',
    name: 'Chapeau de fête',
    icon: '🎉',
    desc: 'Un chapeau pointu et coloré pour célébrer chaque victoire.',
    price: 140
  },
  {
    id: 'artist_beret',
    category: 'accessory',
    slot: 'hat',
    name: 'Béret d’artiste',
    icon: '🎨',
    desc: 'Le béret des grands créatifs.',
    price: 160
  },
  {
    id: 'glasses_rainbow',
    category: 'accessory',
    slot: 'glasses',
    name: 'Lunettes arc-en-ciel',
    icon: '🌈',
    desc: 'Des lunettes pleines de couleurs pour voir la vie en rose.',
    price: 150
  },
  {
    id: 'scarf_stars',
    category: 'accessory',
    slot: 'neck',
    name: 'Écharpe étoilée',
    icon: '✨',
    desc: 'Une écharpe douce parsemée d’étoiles brillantes.',
    price: 130
  },
  {
    id: 'castle',
    category: 'decor',
    slot: 'bg',
    name: 'Château magique',
    icon: '🏰',
    desc: 'Un décor de conte de fées pour ta mascotte.',
    price: 220
  },
  {
    id: 'underwater',
    category: 'decor',
    slot: 'bg',
    name: 'Fonds marins',
    icon: '🐠',
    desc: 'Plonge dans un décor bleu peuplé de poissons.',
    price: 200
  },
  {
    id: 'candy',
    category: 'decor',
    slot: 'bg',
    name: 'Pays des bonbons',
    icon: '🍭',
    desc: 'Un décor gourmand avec sucettes et bonbons.',
    price: 190
  },
  {
    id: 'theme_nuit',
    category: 'theme',
    themeId: 'nuit',
    name: 'Nuit étoilée',
    icon: '🌙',
    desc: 'Un fond bleu nuit scintillant d’étoiles dorées.',
    price: 280,
    bg: '#232a4d',
    accent: '#fbbf24'
  },
  {
    id: 'theme_sakura',
    category: 'theme',
    themeId: 'sakura',
    name: 'Cerisier rose',
    icon: '🌸',
    desc: 'Un fond tendre aux pétales de cerisier.',
    price: 260,
    bg: '#fff1f5',
    accent: '#f472b6'
  }
];

export function getSpendablePoints(state = loadSave()) {
  const total = Math.max(0, Number(state.points) || 0);
  const spent = Math.max(0, Number(state.spentPoints) || 0);
  return Math.max(0, total - spent);
}

export function isShopItemOwned(state, itemId) {
  return Array.isArray(state?.purchases) && state.purchases.includes(itemId);
}

export function getShopItem(itemId) {
  return SHOP_ITEMS.find((item) => item.id === itemId) || null;
}

export function purchaseShopItem(itemId) {
  const state = loadSave();
  const item = getShopItem(itemId);
  if (!item) return { ok: false, error: 'Article introuvable.' };
  if (isShopItemOwned(state, item.id)) {
    return { ok: false, error: 'Cet article est déjà débloqué.' };
  }
  const balance = getSpendablePoints(state);
  if (balance < item.price) {
    const missing = item.price - balance;
    return {
      ok: false,
      error: `Il te manque ${missing} point${missing > 1 ? 's' : ''} pour cet article.`
    };
  }
  if (!Array.isArray(state.purchases)) state.purchases = [];
  state.purchases.push(item.id);
  state.spentPoints = (Number(state.spentPoints) || 0) + item.price;
  if (item.category !== 'theme') {
    if (!state.mascot) state.mascot = { unlocked: [] };
    if (!Array.isArray(state.mascot.unlocked)) state.mascot.unlocked = [];
    if (!state.mascot.unlocked.includes(item.id)) state.mascot.unlocked.push(item.id);
  }
  saveState(state);
  return {
    ok: true,
    item,
    balance: getSpendablePoints(state),
    state
  };
}
