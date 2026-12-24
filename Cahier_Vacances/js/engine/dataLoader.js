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
  return shuffleArray(exercises).slice(0, Math.min(count, exercises.length));
}

function shuffleArray(exercises) {
  const pool = [...exercises];
  for (let i = pool.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [pool[i], pool[j]] = [pool[j], pool[i]];
  }
  return pool;
}

/** Construit une signature de contenu pour ne jamais poser deux fois la même question. */
export function getExerciseContentKey(exo) {
  const type = exo?.type || '';
  if (type === 'fill_blank') {
    return `${type}|${exo.question || ''}|${exo.promptBefore || ''}|${exo.promptAfter || ''}|${(exo.acceptedAnswers || []).join('||')}`;
  }
  if (type === 'matching') {
    const pairs = (exo.pairs || [])
      .map((p) => `${p.left || ''}=>${p.right || ''}`)
      .sort()
      .join('||');
    return `${type}|${exo.question || ''}|${pairs}`;
  }
  if (type === 'qcm') {
    const choices = [...(exo.choices || [])].sort().join('||');
    return `${type}|${exo.question || ''}|${choices}`;
  }
  if (type === 'problem') {
    const steps = (exo.steps || [])
      .map((s) => `${s.prompt || ''}=>${s.type || ''}=>${s.answerIndex ?? (s.acceptedAnswers || []).join('/')}`)
      .join('||');
    return `${type}|${exo.question || ''}|${steps}`;
  }
  if (type === 'ordering') {
    const items = (exo.items || []).join('||');
    return `${type}|${exo.question || ''}|${items}`;
  }
  if (type === 'sorting') {
    const categories = (exo.categories || []).map((c) => `${c.id}:${c.label}`).join('||');
    const items = (exo.items || []).map((i) => `${i.id}:${i.label}=>${i.category}`).join('||');
    return `${type}|${exo.question || ''}|${categories}|${items}`;
  }
  return `${type}|${exo.question || ''}`;
}

/**
 * Tire une série sans doublon de contenu et privilégie les questions jamais vues,
 * puis celles vues il y a le plus longtemps.
 */
export function pickSeriesWithHistory(exercises, count = 5, seenIds = []) {
  const uniqueByContent = new Map();
  for (const exo of exercises) {
    if (!exo?.id) continue;
    const key = getExerciseContentKey(exo);
    if (!uniqueByContent.has(key)) uniqueByContent.set(key, exo);
  }
  const unique = [...uniqueByContent.values()];
  const history = Array.isArray(seenIds) ? seenIds.filter((id) => typeof id === 'string') : [];

  if (!unique.length) {
    return { series: [], history };
  }

  const lastSeenIndex = new Map();
  history.forEach((id, idx) => lastSeenIndex.set(id, idx));

  const unseen = shuffleArray(unique.filter((exo) => !lastSeenIndex.has(exo.id)));
  const seen = unique
    .filter((exo) => lastSeenIndex.has(exo.id))
    .map((exo) => ({ exo, idx: lastSeenIndex.get(exo.id) }))
    .sort((a, b) => a.idx - b.idx)
    .map((entry) => entry.exo);

  const ordered = [...unseen, ...seen];
  const series = ordered.slice(0, Math.min(count, ordered.length));
  const selectedIds = new Set(series.map((exo) => exo.id));
  const nextHistory = history.filter((id) => !selectedIds.has(id));
  for (const exo of series) nextHistory.push(exo.id);

  const limit = Math.max(300, unique.length * 2);
  return { series, history: nextHistory.slice(-limit) };
}

export function getSubjectExerciseCount(gradeData, subjectId) {
  return (gradeData.exercises || []).filter((ex) => ex.subject === subjectId).length;
}
