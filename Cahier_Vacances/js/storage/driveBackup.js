// Sauvegarde facultative dans un dossier choisi par le parent (par exemple un dossier Google Drive).
// L'application n'envoie rien sur Internet : elle écrit un fichier, et c'est Google Drive
// (s'il est installé) qui le synchronise.
import { loadSave, importSaveFromFile } from './saveManager.js';

const DB = 'cap_rentree_backup';
const LAST_KEY = 'cap_rentree_backup_last';
const PREFIX = 'cap-sur-la-rentree-auto-';

let folder = null;
let timer = null;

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
function hasProgress() {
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
  return true;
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
  try {
    folder = await store('readonly', (s) => s.get('folder')) || null;
  } catch {
    folder = null;
  }
  window.addEventListener('cap:saved', () => {
    if (!folder) return;
    clearTimeout(timer);
    timer = setTimeout(() => {
      if (hasProgress()) backupNow().catch((err) => console.warn('Sauvegarde automatique impossible :', err));
    }, 1500);
  });
}
