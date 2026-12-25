/** État des réglages, sans dépendance pour être lu partout. */
const KEY = 'cap_rentree_access';

let settings = { calm: false, dys: false };
try {
  settings = { ...settings, ...JSON.parse(localStorage.getItem(KEY) || '{}') };
} catch { /* réglages illisibles : valeurs par défaut */ }

function apply() {
  document.documentElement.classList.toggle('calm', settings.calm);
  document.documentElement.classList.toggle('dys', settings.dys);
}
function save() {
  apply();
  try { localStorage.setItem(KEY, JSON.stringify(settings)); } catch { /* stockage indisponible */ }
}
apply();

export const isCalm = () => settings.calm;
export const isDys = () => settings.dys;
export const setCalm = (value) => { settings.calm = !!value; save(); };
export const setDys = (value) => { settings.dys = !!value; save(); };

/** Animations à éviter : mode calme ou réglage de l'appareil. */
export const reduceMotion = () => settings.calm || !!window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
