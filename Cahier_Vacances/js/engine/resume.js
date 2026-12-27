/** Série en cours, gardée sur l'appareil pour la reprendre après une coupure. */
const KEY = 'cap_rentree_resume';
const KEEP = 7 * 24 * 60 * 60 * 1000;

function readAll() {
  try {
    return JSON.parse(localStorage.getItem(KEY)) || {};
  } catch {
    return {};
  }
}

function writeAll(all) {
  try {
    localStorage.setItem(KEY, JSON.stringify(all));
  } catch { /* stockage plein : la reprise est un confort, on s'en passe */ }
}

export function saveResume(studentId, data) {
  writeAll({ ...readAll(), [studentId]: { ...data, savedAt: Date.now() } });
}

export function clearResume(studentId) {
  const all = readAll();
  if (!studentId) return writeAll({});
  if (!(studentId in all)) return;
  delete all[studentId];
  writeAll(all);
}

export function getResume(studentId) {
  const run = readAll()[studentId];
  if (!run || !Array.isArray(run.exercises) || !run.exercises.length || !Array.isArray(run.results)) return null;
  const old = Date.now() - run.savedAt > KEEP;
  // La séance du jour ne se reprend que le jour même
  const stale = run.mode === 'seance' && new Date(run.savedAt).toLocaleDateString('fr-CA') !== new Date().toLocaleDateString('fr-CA');
  if (old || stale) {
    clearResume(studentId);
    return null;
  }
  return run;
}
