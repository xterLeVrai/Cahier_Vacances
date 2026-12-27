// Nettoie un fichier de sauvegarde avant de l'importer : il vient de l'extérieur.
const MAX_BYTES = 3 * 1024 * 1024;
const NUMBERS = new Set(['points', 'stars', 'spentPoints', 'bestScore', 'bestStars', 'attempts', 'seriesCompleted',
  'perfectRuns', 'correctAnswers', 'answeredQuestions', 'count', 'step', 'ok', 'total', 'score', 'seconds',
  'series', 'perfect', 'correct', 'reviewed']);

function clean(value, key = '', depth = 0) {
  if (depth > 12) return null;
  if (NUMBERS.has(key) && typeof value !== 'object') {
    const n = Number(value);
    return Number.isFinite(n) && n > 0 ? Math.min(n, 1e9) : 0;
  }
  // Aucune balise HTML ; le signe « < » des comparaisons (5 < 8) reste intact
  if (typeof value === 'string') return value.slice(0, 2000).replace(/<(?=[a-z/!?])/gi, '‹');
  if (Array.isArray(value)) return value.slice(0, 5000).map((v) => clean(v, key, depth + 1));
  if (value && typeof value === 'object') {
    return Object.fromEntries(Object.entries(value)
      .filter(([k]) => !['__proto__', 'constructor', 'prototype'].includes(k) && !/[<>"'`]/.test(k.split('|')[0]))
      .map(([k, v]) => [k, clean(v, k, depth + 1)]));
  }
  return value;
}

const SIMPLE = /^[\w-]{1,60}$/;

export function parseBackup(text) {
  if (text.length > MAX_BYTES) throw new Error('Fichier trop volumineux pour une sauvegarde.');
  let data;
  try {
    data = clean(JSON.parse(text));
  } catch {
    throw new Error('Fichier de sauvegarde illisible.');
  }
  if (!data || typeof data !== 'object' || (!data.progress && !Array.isArray(data.students))) {
    throw new Error('Fichier de sauvegarde invalide.');
  }
  for (const s of [data, ...(Array.isArray(data.students) ? data.students : [])]) {
    if (!s || typeof s !== 'object') throw new Error('Fichier de sauvegarde invalide.');
    if (s.color !== undefined && !/^#[0-9a-f]{3,8}$/i.test(s.color)) delete s.color;
    if (s.id !== undefined && !SIMPLE.test(s.id)) delete s.id;
    if (s.avatar !== undefined && String(s.avatar).length > 8) delete s.avatar;
    // La copie d'un exercice ne vient jamais d'un fichier : on la retrouvera dans les cahiers
    if (Array.isArray(s.stats?.mistakes)) s.stats.mistakes.forEach((m) => { if (m) delete m.data; });
    if (s.name !== undefined) s.name = String(s.name).replace(/[<>"]/g, '').slice(0, 40);
    for (const list of ['badges', 'purchases']) {
      if (s[list] !== undefined) s[list] = Array.isArray(s[list]) ? s[list].filter((v) => SIMPLE.test(v)) : [];
    }
  }
  return data;
}
