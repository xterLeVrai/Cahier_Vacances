import { WARDROBE, SPECIES, PAID_THEMES, itemKey } from './catalog.js';
import { loadSave, saveState } from '../storage/saveManager.js';

/**
 * Boutique : compagnons, accessoires, décors et thèmes (voir catalog.js).
 * Les achats utilisent le solde disponible sans faire redescendre le niveau.
 */
export const SHOP_CATEGORIES = [
  { id: 'species', label: 'Compagnons', icon: '🐾' },
  { id: 'hat', label: 'Chapeaux', icon: '🎩' },
  { id: 'glasses', label: 'Lunettes', icon: '👓' },
  { id: 'neck', label: 'Au cou et au dos', icon: '🧣' },
  { id: 'bg', label: 'Décors', icon: '🌿' },
  { id: 'theme', label: 'Thèmes du cahier', icon: '🎨' }
];

export const SHOP_ITEMS = [
  ...[...SPECIES, ...WARDROBE].filter((i) => i.shopOnly).map((i) => ({
    id: itemKey(i), itemId: i.id, category: i.slot, slot: i.slot, name: i.name, icon: i.icon, desc: i.desc, price: i.price
  })),
  ...PAID_THEMES.map((t) => ({
    id: `theme_${t.id}`, itemId: t.id, category: 'theme', themeId: t.id, name: t.name, icon: t.icon, desc: t.desc, price: t.price, bg: t.bg, accent: t.accent
  }))
].sort((a, b) => a.price - b.price);

export function getSpendablePoints(state = loadSave()) {
  const total = Math.max(0, Number(state.points) || 0);
  const spent = Math.max(0, Number(state.spentPoints) || 0);
  return Math.max(0, total - spent);
}

export function isShopItemOwned(state, itemId) {
  if (state?.parentUnlockedAll) return true;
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
