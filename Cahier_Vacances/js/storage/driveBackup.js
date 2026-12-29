// Sauvegarde facultative dans un dossier choisi par le parent (par exemple un dossier Google Drive).
// L'application n'envoie rien sur Internet : elle écrit un fichier, et c'est Google Drive
// (s'il est installé) qui le synchronise.
import { loadSave, importSaveFromFile } from './saveManager.js';

const DB = 'cap_rentree_backup';
const LAST_KEY = 'cap_rentree_backup_last';
const PREFIX = 'cap-sur-la-rentree-auto-';
const REMIND_KEY = 'cap_rentree_backup_remind';
const ERROR_KEY = 'cap_rentree_backup_error';
const WEEK = 7 * 24 * 3600 * 1000;

let folder = null;
let timer = null;
let started = Promise.resolve();

function store(mode, action) {
  return new Promise((resolve, reject) => {
    const open = indexedDB.open(DB, 1);
    open.onupgradeneeded = () => open.result.createObjectStore('kv');
    open.onerror = () => reject(open.error);
    open.onsuccess = () => {
      const tx = open.result.transaction('kv', mode);
      const req = action(tx.objectStore('kv'));
      tx.oncomplete = () => { open.result.close(); resolve(req.result); };
      tx.onerror = () => reject(tx.error);
    };
  });
}

export const canPickFolder = () => typeof window.showDirectoryPicker === 'function';
export const folderName = () => folder?.name || '';
export const lastBackup = () => localStorage.getItem(LAST_KEY) || '';

export async function hasPermission(ask = false) {
  if (!folder) return false;
  if (!folder.queryPermission) return true;
  const opts = { mode: 'readwrite' };
  if (await folder.queryPermission(opts) === 'granted') return true;
  return ask && await folder.requestPermission(opts) === 'granted';
}

// Un profil tout neuf ne doit jamais recouvrir une vraie sauvegarde
export function hasProgress() {
  const state = loadSave();
  return [state, ...(state.students || [])].some((s) => s.points > 0 || s.stars > 0 || Object.keys(s.stats?.bySubject || {}).length > 0)
    || (state.students || []).length > 1;
}

export async function backupNow() {
  if (!await hasPermission()) return false;
  const now = new Date();
  const day = now.toLocaleDateString('fr-CA');
  const file = await folder.getFileHandle(`${PREFIX}${day}.json`, { create: true });
  const out = await file.createWritable();
  await out.write(JSON.stringify(loadSave(), null, 2));
  await out.close();
  localStorage.setItem(LAST_KEY, now.toISOString());
  localStorage.removeItem(ERROR_KEY);
  return true;
}

/** Attendre que le dossier choisi soit relu au démarrage. */
export const ready = () => started;

/** État à signaler aux parents : « paused » (accès retiré), « failed » (écriture impossible) ou rien. */
export async function backupProblem() {
  await started;
  if (!folder) return '';
  if (!await hasPermission()) return 'paused';
  return localStorage.getItem(ERROR_KEY) ? 'failed' : '';
}

export function postponeReminder() {
  localStorage.setItem(REMIND_KEY, String(Date.now() + WEEK));
}

/** Sans dossier automatique : un rappel une semaine après les premiers progrès, puis chaque semaine. */
export function reminderDue() {
  if (folder || !hasProgress()) return false;
  const at = Number(localStorage.getItem(REMIND_KEY));
  if (!at) {
    postponeReminder();
    return false;
  }
  return Date.now() > at;
}

/** Demande au navigateur de ne pas effacer les données quand la place manque. */
export function keepData() {
  navigator.storage?.persist?.().catch(() => {});
}

export async function latestBackup() {
  if (!await hasPermission()) return null;
  let best = null;
  for await (const entry of folder.values()) {
    if (entry.kind === 'file' && entry.name.startsWith(PREFIX) && entry.name.endsWith('.json')
      && (!best || entry.name > best.name)) best = entry;
  }
  return best ? best.getFile() : null;
}

export async function restoreLatest() {
  const file = await latestBackup();
  if (!file) return false;
  await importSaveFromFile(file);
  return true;
}

export async function connectFolder(handle) {
  folder = handle;
  await store('readwrite', (s) => s.put(handle, 'folder'));
}

export async function disconnectFolder() {
  folder = null;
  localStorage.removeItem(LAST_KEY);
  localStorage.removeItem(ERROR_KEY);
  await store('readwrite', (s) => s.delete('folder'));
}

// Sur téléphone et tablette : partage du fichier vers l'application Google Drive.
// Le format .txt est nécessaire, le partage de fichiers .json étant refusé par Chrome.
export function shareableFile() {
  const day = new Date().toLocaleDateString('fr-CA');
  return new File([JSON.stringify(loadSave(), null, 2)], `cap-sur-la-rentree-sauvegarde-${day}.txt`, { type: 'text/plain' });
}

export const canShare = () => !!navigator.canShare?.({ files: [shareableFile()] });

export async function initDriveBackup() {
  started = store('readonly', (s) => s.get('folder')).then((f) => { folder = f || null; }, () => { folder = null; });
  await started;
  window.addEventListener('cap:saved', () => {
    if (!folder) return;
    clearTimeout(timer);
    timer = setTimeout(() => {
      if (hasProgress()) backupNow().catch((err) => {
        localStorage.setItem(ERROR_KEY, '1');
        console.warn('Sauvegarde automatique impossible :', err);
      });
    }, 1500);
  });
}
