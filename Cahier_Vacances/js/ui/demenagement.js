// Déménagement vers cahier-vacances.fr.
// L'ancienne adresse reste en service : elle propose d'emporter la progression vers la nouvelle.
import { loadSave, importSaveFromFile } from '../storage/saveManager.js';
import { inPlayApp } from './accessState.js';

const OLD_HOST = 'xterlevrai.github.io';
const DONE_KEY = 'cap_rentree_demenage';
const SAVE_KEY = 'cap_rentree_save_v1';
const HASH = '#transfert=';
const MAX_CHARS = 2500000;
// Réglages qui suivent la progression (valeurs courtes uniquement)
const SETTINGS = ['cap_rentree_theme', 'cap_rentree_access', 'cap_rentree_sound_enabled', 'cap_rentree_music_enabled', 'cap_rentree_break', 'cap_rentree_parent_code'];

const local = ['127.0.0.1', 'localhost'].includes(location.hostname);
// Essai sur le PC uniquement : ?demenagement=<adresse de la nouvelle copie>
const testTarget = local ? new URLSearchParams(location.search).get('demenagement') : null;
const NEW_SITE = testTarget || 'https://cahier-vacances.fr/';
const onOldSite = location.hostname === OLD_HOST || Boolean(testTarget);

const hasProgress = (state) => {
  let stored = null;
  try { stored = localStorage.getItem(SAVE_KEY); } catch { /* stockage indisponible */ }
  if (!stored || !state || state.needsProfile) return false;
  return true;
};

const toBase64Url = (bytes) => {
  let bin = '';
  for (let i = 0; i < bytes.length; i += 0x8000) bin += String.fromCharCode(...bytes.subarray(i, i + 0x8000));
  return btoa(bin).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
};
const fromBase64Url = (text) => {
  const bin = atob(text.replace(/-/g, '+').replace(/_/g, '/'));
  return Uint8Array.from(bin, (c) => c.charCodeAt(0));
};
const pipe = async (bytes, stream) => new Uint8Array(await new Response(new Blob([bytes]).stream().pipeThrough(stream)).arrayBuffer());

async function pack(data) {
  const bytes = new TextEncoder().encode(JSON.stringify(data));
  if (typeof CompressionStream === 'function') {
    try { return 'g.' + toBase64Url(await pipe(bytes, new CompressionStream('gzip'))); } catch { /* envoi sans compression */ }
  }
  return 'j.' + toBase64Url(bytes);
}

async function unpack(text) {
  if (text.length > MAX_CHARS) throw new Error('trop volumineux');
  let bytes = fromBase64Url(text.slice(2));
  if (text.startsWith('g.')) bytes = await pipe(bytes, new DecompressionStream('gzip'));
  else if (!text.startsWith('j.')) throw new Error('format inconnu');
  if (bytes.length > MAX_CHARS * 2) throw new Error('trop volumineux');
  return JSON.parse(new TextDecoder().decode(bytes));
}

/** Ancienne adresse : propose d'emporter la progression, ou envoie directement les nouveaux visiteurs. */
export async function movingBanner(container) {
  if (!onOldSite || inPlayApp) return;
  // Rien n'est proposé tant que la nouvelle adresse ne répond pas (ou hors connexion).
  try {
    const response = await fetch(NEW_SITE + 'js/version.js', { cache: 'no-store', signal: AbortSignal.timeout(5000) });
    if (!response.ok || !/APP_VERSION/.test(await response.text())) return;
  } catch { return; }
  if (!container.isConnected) return;

  const state = loadSave();
  if (!hasProgress(state)) {
    location.replace(NEW_SITE + (testTarget ? '' : location.search + location.hash));
    return;
  }

  let done = false;
  try { done = localStorage.getItem(DONE_KEY) === '1'; } catch { /* stockage indisponible */ }
  container.querySelectorAll(':scope > .moving-banner').forEach((el) => el.remove());
  const box = document.createElement('div');
  box.className = 'app-banner moving-banner';
  box.setAttribute('role', 'status');
  const label = NEW_SITE.replace(/^https?:\/\//, '').replace(/\/$/, '');
  box.innerHTML = done
    ? `<p><strong>🚚 Le cahier a déménagé !</strong><span>Ta progression a déjà été emportée. Continue plutôt à la nouvelle adresse : <b></b></span></p>
       <a class="btn-primary btn-sm" href="${NEW_SITE}">Ouvrir la nouvelle adresse</a>
       <button type="button" class="btn-ghost btn-sm" data-move>Emporter à nouveau</button>`
    : `<p><strong>🚚 Le cahier déménage !</strong><span>Nouvelle adresse : <b></b>. Tes points, tes étoiles et tes récompenses te suivent.</span></p>
       <button type="button" class="btn-primary btn-sm" data-move>Emporter ma progression</button>`;
  box.querySelector('b').textContent = label;
  box.querySelector('[data-move]').addEventListener('click', async (event) => {
    event.currentTarget.disabled = true;
    const settings = {};
    for (const key of SETTINGS) {
      try {
        const value = localStorage.getItem(key);
        if (value !== null && value.length <= 400) settings[key] = value;
      } catch { /* stockage indisponible */ }
    }
    const payload = await pack({ v: 1, save: loadSave(), settings });
    try { localStorage.setItem(DONE_KEY, '1'); } catch { /* stockage indisponible */ }
    location.href = NEW_SITE + HASH + payload;
  });
  container.prepend(box);
}

export const hasTransfer = () => location.hash.startsWith(HASH);

/** Nouvelle adresse : reçoit la progression emportée. Renvoie true si la page se recharge. */
export async function receiveTransfer(showToast) {
  const raw = location.hash.slice(HASH.length);
  history.replaceState(null, '', location.pathname + location.search);
  try {
    const data = await unpack(raw);
    if (!data || typeof data !== 'object' || !data.save) throw new Error('vide');
    if (hasProgress(loadSave()) && !window.confirm('Une progression existe déjà sur cet appareil à cette adresse.\n\nLa remplacer par la progression que vous venez d’emporter ?')) {
      return false;
    }
    await importSaveFromFile({ text: async () => JSON.stringify(data.save) });
    for (const key of SETTINGS) {
      const value = data.settings?.[key];
      if (typeof value !== 'string' || value.length > 400) continue;
      try {
        // Un code parent déjà choisi ici n'est jamais remplacé
        if (key === 'cap_rentree_parent_code' && (localStorage.getItem(key) || !/^[0-9a-z]{1,12}$/.test(value))) continue;
        localStorage.setItem(key, value);
      } catch { /* stockage indisponible */ }
    }
    try { sessionStorage.setItem(DONE_KEY, '1'); } catch { /* stockage indisponible */ }
    location.reload();
    return true;
  } catch {
    showToast('La progression n’a pas pu être emportée. Utilisez « Enregistrer une copie » sur l’ancienne adresse, puis « Reprendre une copie » ici.');
    return false;
  }
}

/** Après le rechargement : confirme que la progression est arrivée. */
export function transferWelcome(showToast) {
  try {
    if (sessionStorage.getItem(DONE_KEY) !== '1') return;
    sessionStorage.removeItem(DONE_KEY);
  } catch { return; }
  showToast('Progression retrouvée ! Bienvenue à la nouvelle adresse.');
}
