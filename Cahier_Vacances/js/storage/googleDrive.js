// Changer d'appareil avec Google Drive, uniquement à la demande d'un parent.
// La progression va directement du navigateur au Drive du parent, dans un espace réservé
// à l'application : elle ne peut lire aucun autre fichier. L'accès n'est jamais conservé.
import { loadSave, importSaveFromFile } from './saveManager.js';

// Identifiant public fourni par Google (ce n'est pas un mot de passe). Vide : fonction masquée.
export const CLIENT_ID = '577617501-0dbvd8jqnao4j4u0idd7vqonj96bu14p.apps.googleusercontent.com';

const SCOPE = 'https://www.googleapis.com/auth/drive.appdata';
const LIBRARY = 'https://accounts.google.com/gsi/client';
const API = 'https://www.googleapis.com/drive/v3/files';
const UPLOAD = 'https://www.googleapis.com/upload/drive/v3/files';
const FILE_NAME = 'cap-sur-la-rentree-progression.json';
const MAX_BYTES = 5000000;

let library = null;

export const isAvailable = () => Boolean(CLIENT_ID);

/** À charger avant l'appui sur un bouton, sinon le navigateur peut bloquer la fenêtre de Google. */
export function loadLibrary() {
  if (window.google?.accounts?.oauth2) return Promise.resolve();
  library ||= new Promise((resolve, reject) => {
    const script = document.createElement('script');
    script.src = LIBRARY;
    script.async = true;
    script.onload = resolve;
    script.onerror = () => {
      library = null;
      script.remove();
      reject(new Error('Google ne répond pas. Vérifiez la connexion Internet.'));
    };
    document.head.append(script);
  });
  return library;
}

/** Ouvre la fenêtre de Google. À appeler directement depuis un appui sur un bouton. */
export function signIn() {
  return new Promise((resolve, reject) => {
    const oauth = window.google?.accounts?.oauth2;
    if (!oauth) return reject(new Error('Google ne répond pas. Vérifiez la connexion Internet.'));
    oauth.initTokenClient({
      client_id: CLIENT_ID,
      scope: SCOPE,
      include_granted_scopes: false,
      prompt: 'select_account',
      callback: (response) => {
        if (response.error || !oauth.hasGrantedAllScopes(response, SCOPE)) reject(new Error('L’accès à Google Drive n’a pas été accordé.'));
        else resolve(response.access_token);
      },
      error_callback: (error) => reject(new Error(error?.type === 'popup_failed_to_open'
        ? 'Le navigateur a bloqué la fenêtre de Google. Autorisez-la, puis réessayez.'
        : 'Connexion à Google annulée.'))
    }).requestAccessToken();
  });
}

async function call(token, url, options = {}) {
  let response;
  try {
    response = await fetch(url, { ...options, cache: 'no-store', headers: { ...options.headers, Authorization: `Bearer ${token}` } });
  } catch {
    throw new Error('Google Drive ne répond pas. Vérifiez la connexion Internet.');
  }
  if (!response.ok) throw new Error(`Google Drive a refusé la demande (erreur ${response.status}).`);
  return response;
}

/** Copie présente dans le Drive : { id, date } ou null. */
export async function findCopy(token) {
  const query = new URLSearchParams({
    spaces: 'appDataFolder',
    q: `name = '${FILE_NAME}' and trashed = false`,
    orderBy: 'modifiedTime desc',
    pageSize: '1',
    fields: 'files(id,modifiedTime)'
  });
  const file = (await (await call(token, `${API}?${query}`)).json()).files?.[0];
  return file ? { id: file.id, date: new Date(file.modifiedTime) } : null;
}

export async function sendCopy(token, existing) {
  const content = JSON.stringify(loadSave());
  if (existing) {
    await call(token, `${UPLOAD}/${encodeURIComponent(existing.id)}?uploadType=media`, {
      method: 'PATCH', headers: { 'Content-Type': 'application/json' }, body: content
    });
    return;
  }
  const limit = `cap-${crypto.randomUUID()}`;
  const metadata = JSON.stringify({ name: FILE_NAME, parents: ['appDataFolder'], mimeType: 'application/json' });
  await call(token, `${UPLOAD}?uploadType=multipart`, {
    method: 'POST',
    headers: { 'Content-Type': `multipart/related; boundary=${limit}` },
    body: `--${limit}\r\nContent-Type: application/json; charset=UTF-8\r\n\r\n${metadata}\r\n--${limit}\r\nContent-Type: application/json\r\n\r\n${content}\r\n--${limit}--`
  });
}

export async function readCopy(token, copy) {
  const text = await (await call(token, `${API}/${encodeURIComponent(copy.id)}?alt=media`)).text();
  if (text.length > MAX_BYTES) throw new Error('Cette sauvegarde est trop volumineuse.');
  return text;
}

export const applyCopy = (text) => importSaveFromFile({ text: async () => text });

export const deleteCopy = (token, copy) => call(token, `${API}/${encodeURIComponent(copy.id)}`, { method: 'DELETE' });
