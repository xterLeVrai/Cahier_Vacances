const gradeCache = new Map();

export const GRADES = ['ce2', 'cm1', 'cm2'];

/**
 * Charge les données d'une classe depuis /data/<grade>.json avec mise en cache.
 */
export async function loadGradeData(grade) {
  if (!GRADES.includes(grade)) {
    throw new Error(`Classe inconnue : ${grade}`);
  }
  if (gradeCache.has(grade)) {
    return gradeCache.get(grade);
  }
  const response = await fetch(`./data/${grade}.json`, { cache: 'no-cache' });
  if (!response.ok) {
    throw new Error(`Impossible de charger le fichier ${grade}.json (${response.status})`);
  }
  const data = await response.json();
  gradeCache.set(grade, data);
  return data;
}

export function getExercisesFor(gradeData, subjectId, difficulty) {
  return (gradeData.exercises || []).filter(
    (ex) => ex.subject === subjectId && ex.difficulty === difficulty
  );
}

export function pickRandomSeries(exercises, count = 5) {
  const pool = [...exercises];
  for (let i = pool.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [pool[i], pool[j]] = [pool[j], pool[i]];
  }
  return pool.slice(0, Math.min(count, pool.length));
}

export function getSubjectExerciseCount(gradeData, subjectId) {
  return (gradeData.exercises || []).filter((ex) => ex.subject === subjectId).length;
}
