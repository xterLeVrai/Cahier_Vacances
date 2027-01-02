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

/* Application Android. L'APK du site garde le lien de soutien ; la version Play Store le masque. */
const flag = (name, on) => {
  try {
    if (on) sessionStorage.setItem(name, '1');
    return sessionStorage.getItem(name) === '1';
  } catch { return on; }
};
const source = new URLSearchParams(location.search).get('source');
const siteApk = flag('cap_apk', source === 'apk');
/** Ouvert dans une application Android : pas de compteur de visites. */
export const inPlayApp = flag('cap_play', source === 'play' || source === 'apk' || document.referrer.startsWith('android-app://'));
document.documentElement.classList.toggle('play-app', inPlayApp && !siteApk);
document.documentElement.classList.toggle('apk-app', siteApk);

export const isCalm = () => settings.calm;
export const isDys = () => settings.dys;
export const setCalm = (value) => { settings.calm = !!value; save(); };
export const setDys = (value) => { settings.dys = !!value; save(); };

/** Animations à éviter : mode calme ou réglage de l'appareil. */
export const reduceMotion = () => settings.calm || !!window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
