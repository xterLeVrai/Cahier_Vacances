/**
 * Compteur d'usage (GoatCounter) : sans cookie, sans script tiers, sans prénom ni réponse.
 * Il reste éteint tant que CODE est vide. CODE = le début de l'adresse du compte
 * (pour https://moncahier.goatcounter.com, écrire 'moncahier').
 */
import { inPlayApp } from './ui/accessState.js';

const CODE = 'xterlevrai';
const OPT_OUT = 'cap_rentree_nostats';

export const statsEnabled = () => CODE !== '';
export const isOptedOut = () => {
  try { return localStorage.getItem(OPT_OUT) === '1'; } catch { return false; }
};
export const setOptOut = (value) => {
  try { if (value) localStorage.setItem(OPT_OUT, '1'); else localStorage.removeItem(OPT_OUT); } catch { /* stockage indisponible */ }
};

export function count(path, title, isEvent = false) {
  // Rien en local, hors ligne ou si la personne a refusé
  if (!CODE || inPlayApp || isOptedOut() || !navigator.onLine || /^(localhost|127\.|192\.168\.)/.test(location.hostname)) return;
  const query = new URLSearchParams({ p: path, t: title || path, rnd: Math.random().toString(36).slice(2, 8) });
  if (isEvent) query.set('e', 'true');
  else if (document.referrer && !document.referrer.startsWith(location.origin)) query.set('r', document.referrer);
  const pixel = new Image();
  pixel.referrerPolicy = 'no-referrer';
  pixel.src = `https://${CODE}.goatcounter.com/count?${query}`;
}
