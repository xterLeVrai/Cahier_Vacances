import { buildBonusExercises, CIVIC_SUBJECT } from './bonusBank.js';
import { generateGames } from './generators.js';
import { NEW_SUBJECTS } from './newSubjects.js';
import { generateQuestions } from './dynamicQuestions.js';
import { bankExercises } from './bank/index.js';
import { dataExercises } from './bank/donnees.js';
import { plusExercises } from './bank/plus/index.js';
import { applyProgramme } from './programme.js';
import { splitHistoryGeo, HG_SUBJECT } from './histoireGeo.js';
import { splitGeometry, geometryExercises, GEO_SUBJECT } from './geometry.js';

import { tooEasy } from './geometryAdvanced.js';

import { buildCe1 } from './ce1/index.js';
import { buildSixieme } from './sixieme/index.js';
import { dejaVue } from './doublons.js';

const LEVELS = ['facile', 'moyen', 'difficile'];

/** Une même question ne figure qu'une fois par classe, au niveau le plus simple où elle apparaît. */
function withoutRepeats(exercises) {
  const text = (v) => String(v ?? '').trim().toLowerCase().replace(/\s+/g, ' ').replace(/’/g, "'").replace(/[.!]+$/, '');
  const first = new Map();
  const rank = (e) => LEVELS.indexOf(e.difficulty);
  for (const exo of exercises) {
    if (exo.audio) continue;
    const answer = exo.choices ? exo.choices[exo.answerIndex]
      : exo.pairs ? exo.pairs.map((p) => p.left + '=' + p.right).sort().join('/')
        : exo.items ? exo.items.map((i) => i.label ?? i.t ?? i).sort().join('/')
          : exo.steps ? exo.steps.map((s) => s.prompt).join('/') : exo.acceptedAnswers?.[0];
    const key = [exo.subject, exo.question, exo.promptBefore, exo.promptAfter, answer].map(text).join('|');
    const kept = first.get(key);
    if (!kept || rank(exo) < rank(kept)) first.set(key, exo);
  }
  const keep = new Set(first.values());
  return exercises.filter((exo) => exo.audio || keep.has(exo));
}

const gradeCache = new Map();

export const GRADES = ['ce1', 'ce2', 'cm1', 'cm2', '6e'];
export { SUBJECT_COUNTS } from './grades.js';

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
  if (grade === 'ce1') {
    const ce1 = buildCe1();
    ce1.exercises = withoutRepeats(ce1.exercises);
    gradeCache.set(grade, ce1);
    return ce1;
  }
  if (grade === '6e') {
    const sixieme = buildSixieme();
    sixieme.exercises = withoutRepeats(applyProgramme(sixieme.exercises, grade)).filter((exo) => !dejaVue(exo, grade));
    gradeCache.set(grade, sixieme);
    return sixieme;
  }
  const response = await fetch(`./data/${grade}.json`, { cache: 'no-cache' });
  if (!response.ok) {
    throw new Error(`Impossible de charger le fichier ${grade}.json (${response.status})`);
  }
  const data = await response.json();
  data.exercises.forEach(explainPairs);
  if (!data.subjects.some((s) => s.id === CIVIC_SUBJECT.id)) data.subjects.push(CIVIC_SUBJECT);
  data.exercises.push(...buildBonusExercises(grade));
  for (const subject of NEW_SUBJECTS) {
    data.subjects.push(subject);
    for (const difficulty of ['facile', 'moyen', 'difficile']) {
      data.exercises.push(...generateQuestions(grade, subject.id, difficulty, 40));
    }
  }
  data.exercises.push(...bankExercises(grade), ...dataExercises(grade));
  data.exercises = [...splitGeometry(splitHistoryGeo(applyProgramme(data.exercises, grade))), ...geometryExercises(grade)].filter((exo) => !tooEasy(exo, grade));
  // Banque complémentaire : la matière y est déjà indiquée, aucun tri n’est nécessaire
  data.exercises.push(...plusExercises(grade));
  // Dernier passage sur l'ensemble : la matière définitive est connue, les banques ajoutées aussi sont vérifiées
  data.exercises = withoutRepeats(applyProgramme(data.exercises, grade)).filter((exo) => !dejaVue(exo, grade));
  data.subjects.splice(data.subjects.findIndex((s) => s.id === 'maths') + 1, 0, GEO_SUBJECT);
  const sciences = data.subjects.findIndex((s) => s.id === 'sciences_hg');
  data.subjects[sciences] = { ...data.subjects[sciences], name: 'Sciences', icon: '🔬' };
  data.subjects.splice(sciences, 0, HG_SUBJECT);
  gradeCache.set(grade, data);
  return data;
}

// Certaines associations avaient une correction passe-partout : on affiche les bonnes paires
function explainPairs(exo) {
  if (exo.type !== 'matching' || !/^Révision /.test(exo.explanation || '')) return;
  exo.explanation = `Les bonnes paires : ${exo.pairs.map((p) => `${p.left} → ${p.right}`).join(' ; ')}.`;
  exo.question = exo.question.replace(/, série \d+\)/, ')');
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
  if (exo?.key !== undefined) return `${type}|${exo.question || ''}|${exo.key}`;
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

/** Tournure d'une question, sans les nombres ni les mots cités : « 3 + 4 » et « 8 + 2 » se ressemblent. */
const NAMES = /(?<!\p{L})(?:Lina|Noé|Jade|Adam|Zoé|Louis|Mila|Hugo|Emma|Tom|Inès|Sami|Léo|Nina|Léa)(?!\p{L})/gu;
const THINGS = /(?<!\p{L})(?:billes?|cartes|crayons|bonbons|cubes|images|perles|coquillages|autocollants|timbres|cahiers|stylos|croissants|roses|places de cinéma|balles de tennis|livres|farine|sucre|lait|beurre|riz|chocolat|rouges?|bleues?|vertes?|jaunes?)(?!\p{L})/giu;
export function getStem(exo) {
  // Questions tirées d'un même tableau (à l'endroit, à l'envers, en association)
  if (exo.family) return exo.family;
  return String(exo.question || '')
    .replace(NAMES, '@')
    .toLowerCase()
    .replace(THINGS, '@')
    .replace(/«[^»]*»|"[^"]*"/g, '#')
    .replace(/\d+([\s.,]\d+)*/g, '#');
}

/** Mots au cœur de la question : réponse et termes cités. Deux questions sur le même mot se répètent. */
export function getTopics(exo) {
  const answer = exo.choices ? exo.choices[exo.answerIndex] : exo.acceptedAnswers?.[0];
  return [answer, ...[...String(exo.question || '').matchAll(/«\s*([^»]+?)\s*»/g)].map((m) => m[1])]
    .map((t) => String(t ?? '').toLowerCase().replace(/^(?:l['’]|(?:le|la|les|un|une|des) )/, '').replace(/[.!]+$/, '').trim())
    .filter((t) => t.length > 3 && /\p{L}{3}/u.test(t));
}

/** Présente certains QCM et associations courts sous forme de jeux. */
function varyFormat(exo) {
  if (exo.type === 'qcm') {
    // Les questions d'écoute gardent leur forme (bouton Écouter)
    const good = exo.choices[exo.answerIndex];
    if (!exo.audio && exo.choices.every((c) => String(c).length <= 18) && Math.random() < 0.5) {
      const skins = ['bubble', 'balloon', 'fish'];
      return {
        ...exo,
        type: 'bubbles',
        skin: skins[Math.floor(Math.random() * skins.length)],
        items: exo.choices.map((c, i) => ({ t: String(c), ok: i === exo.answerIndex }))
      };
    }
    const choices = shuffleArray(exo.choices);
    return { ...exo, choices, answerIndex: choices.indexOf(good) };
  }
  if (
    exo.type === 'matching' &&
    exo.pairs.every((p) => String(p.left).length <= 18 && String(p.right).length <= 18) &&
    Math.random() < 0.5
  ) {
    return { ...exo, type: 'memory' };
  }
  return exo;
}

/**
 * Compose une série variée : deux jeux générés et trois exercices de la banque,
 * sans deux tournures identiques, en privilégiant ce qui n'a pas été vu récemment.
 */
export function pickSeriesWithHistory(exercises, count = 5, seenIds = [], games = []) {
  const uniqueByContent = new Map();
  for (const exo of [...exercises, ...games]) {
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
  const byId = new Map(unique.map((exo) => [exo.id, exo]));
  const recentStems = new Set(
    history.slice(-20).map((id) => byId.get(id)).filter(Boolean).map(getStem)
  );
  const recentTypes = history.slice(-5).map((id) => byId.get(id)?.type);

  const series = [];
  const takenStems = new Set();
  const takenTopics = new Set();
  const typeCount = new Map();

  // Plus la note est basse, meilleure est la candidature.
  // Une question jamais vue passe avant une forme d'exercice plus rare mais déjà vue.
  const score = (exo) => {
    const seenAt = lastSeenIndex.get(exo.id);
    return (
      (seenAt === undefined ? 0 : 2500 + seenAt) +
      (typeCount.get(exo.type) || 0) * 1000 +
      (recentStems.has(getStem(exo)) ? 40 : 0) +
      (recentTypes.includes(exo.type) ? 0.5 : 0) +
      Math.random()
    );
  };

  const take = (pool) => {
    let candidates = pool.filter((e) => !series.includes(e) && !takenStems.has(getStem(e)) && !getTopics(e).some((t) => takenTopics.has(t)));
    if (!candidates.length) candidates = pool.filter((e) => !series.includes(e) && !takenStems.has(getStem(e)));
    if (!candidates.length) candidates = pool.filter((e) => !series.includes(e));
    if (!candidates.length) return false;
    // Tirage d'abord par type, pour que les QCM, très nombreux, ne dominent pas
    const best = new Map();
    for (const e of candidates) {
      const s = score(e);
      if (!best.has(e.type) || s < best.get(e.type).s) best.set(e.type, { e, s });
    }
    const ranked = [...best.values()]
      .map(({ e, s }) => ({ e, s: Math.floor(s / 100) + Math.random() + (recentTypes.includes(e.type) ? 0.3 : 0) }))
      .sort((a, b) => a.s - b.s);
    const chosen = ranked[0].e;
    series.push(chosen);
    takenStems.add(getStem(chosen));
    getTopics(chosen).forEach((t) => takenTopics.add(t));
    typeCount.set(chosen.type, (typeCount.get(chosen.type) || 0) + 1);
    return true;
  };

  const gameIds = new Set(games.map((g) => g.id));
  const gamePool = unique.filter((e) => gameIds.has(e.id));
  const bankPool = unique.filter((e) => !gameIds.has(e.id));
  for (let i = 0; i < 2 && series.length < count; i++) take(gamePool);
  while (series.length < count && take(bankPool));
  while (series.length < count && take(gamePool));

  const selectedIds = new Set(series.map((exo) => exo.id));
  const nextHistory = history.filter((id) => !selectedIds.has(id));
  for (const exo of series) nextHistory.push(exo.id);

  const limit = Math.max(300, unique.length * 2);
  return { series: shuffleArray(series).map(varyFormat), history: nextHistory.slice(-limit) };
}

export { generateGames };
export function getSubjectExerciseCount(gradeData, subjectId) {
  return (gradeData.exercises || []).filter((ex) => ex.subject === subjectId).length;
}
