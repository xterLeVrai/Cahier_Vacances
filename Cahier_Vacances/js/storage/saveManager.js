import { parseBackup } from './sanitize.js';
import { clearResume } from '../engine/resume.js';

const STORAGE_KEY = 'cap_rentree_save_v1';
const RESCUE_KEY = 'cap_rentree_save_v1_secours';
const warn = (message) => globalThis.window?.dispatchEvent(new CustomEvent('cap:storage-problem', { detail: message }));

const DEFAULT_PROGRESS = () => ({
  ce1: {},
  ce2: {},
  cm1: {},
  cm2: {},
  '6e': {}
});

const DEFAULT_STATS = () => ({
  seriesCompleted: 0,
  perfectRuns: 0,
  correctAnswers: 0,
  answeredQuestions: 0
});

const DEFAULT_MASCOT = () => ({
  byGrade: {
    ce1: 'fox',
    ce2: 'owl',
    cm1: 'chameleon',
    cm2: 'fox',
    '6e': 'wolf'
  },
  equipped: {
    hat: 'none',
    glasses: 'none',
    neck: 'none',
    bg: 'meadow'
  },
  unlocked: ['none', 'meadow']
});

export function createDefaultDailyQuests() {
  return {
    date: '',
    progress: {
      series: 0,
      perfect: 0,
      correct: 0,
      points: 0
    },
    claimed: []
  };
}

function normalizeDailyQuests(raw) {
  const def = createDefaultDailyQuests();
  return {
    date: typeof raw?.date === 'string' ? raw.date : def.date,
    progress: { ...def.progress, ...(raw?.progress || {}) },
    claimed: Array.isArray(raw?.claimed) ? Array.from(new Set(raw.claimed)) : []
  };
}

export const STUDENT_AVATARS = ['🦊', '🦉', '🐨', '🐼', '🐯', '🐸', '🦄', '🐙', '🦋', '🐝', '🐱', '🐶', '🐰', '🐻', '🦁', '🐧', '🐔', '🦔', '🐲', '🦖', '🐢', '🐬', '🦒', '🐘', '🦜', '🚀', '⚽', '🎸', '🌻', '🤖'];
export const STUDENT_COLORS = ['#ff8a3d', '#20a497', '#3b82f6', '#8b5cf6', '#ec4899', '#22a06b', '#f59e0b', '#6366f1'];

function generateStudentId() {
  return `stu-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 7)}`;
}

function normalizeMascot(raw) {
  const def = DEFAULT_MASCOT();
  return {
    byGrade: { ...def.byGrade, ...(raw?.byGrade || {}) },
    equipped: { ...def.equipped, ...(raw?.equipped || {}) },
    unlocked: Array.from(new Set([...def.unlocked, ...(raw?.unlocked || [])]))
  };
}

function normalizeStudent(raw = {}, fallback = {}) {
  const def = createStudentData();
  return {
    id: raw.id || fallback.id || generateStudentId(),
    name: String(raw.name ?? raw.playerName ?? fallback.name ?? 'Explorateur').trim() || 'Explorateur',
    avatar: raw.avatar || fallback.avatar || def.avatar,
    color: raw.color || fallback.color || def.color,
    grade: raw.grade || raw.activeGrade || fallback.grade || 'cm2',
    points: Number(raw.points ?? fallback.points) || 0,
    stars: Number(raw.stars ?? fallback.stars) || 0,
    progress: { ...DEFAULT_PROGRESS(), ...(raw.progress || {}) },
    questionHistory: { ...(raw.questionHistory || {}) },
    badges: Array.isArray(raw.badges) ? [...raw.badges] : [],
    mascot: normalizeMascot(raw.mascot),
    stats: { ...DEFAULT_STATS(), ...(raw.stats || {}) },
    spentPoints: Math.max(0, Number(raw.spentPoints ?? fallback.spentPoints) || 0),
    purchases: Array.isArray(raw.purchases)
      ? Array.from(new Set(raw.purchases))
      : Array.isArray(fallback.purchases)
        ? [...fallback.purchases]
        : [],
    dailyQuests: normalizeDailyQuests(raw.dailyQuests || fallback.dailyQuests)
  };
}

function createStudentData(overrides = {}) {
  const color = overrides.color || STUDENT_COLORS[0];
  const avatar = overrides.avatar || STUDENT_AVATARS[0];
  return {
    id: overrides.id || generateStudentId(),
    name: String(overrides.name || 'Explorateur').trim() || 'Explorateur',
    avatar,
    color,
    grade: overrides.grade || 'cm2',
    points: 0,
    stars: 0,
    progress: DEFAULT_PROGRESS(),
    questionHistory: {},
    badges: [],
    mascot: DEFAULT_MASCOT(),
    stats: DEFAULT_STATS(),
    spentPoints: 0,
    purchases: [],
    dailyQuests: createDefaultDailyQuests()
  };
}

function applyStudentToTopLevel(state, student) {
  state.activeStudentId = student.id;
  state.playerName = student.name;
  state.activeGrade = student.grade;
  state.stars = student.stars;
  state.points = student.points;
  state.progress = student.progress;
  state.questionHistory = student.questionHistory;
  state.badges = student.badges;
  state.mascot = student.mascot;
  state.stats = { ...DEFAULT_STATS(), ...(student.stats || {}) };
  state.spentPoints = Number(student.spentPoints) || 0;
  state.purchases = Array.isArray(student.purchases) ? student.purchases : [];
  state.dailyQuests = student.dailyQuests || createDefaultDailyQuests();
}

function syncActiveStudent(state) {
  if (!Array.isArray(state.students) || !state.activeStudentId) return;
  const idx = state.students.findIndex((s) => s.id === state.activeStudentId);
  if (idx < 0) return;
  const student = state.students[idx];
  student.name = state.playerName || student.name;
  student.grade = state.activeGrade || student.grade;
  student.stars = Number(state.stars) || 0;
  student.points = Number(state.points) || 0;
  student.progress = state.progress;
  student.questionHistory = state.questionHistory;
  student.badges = state.badges;
  student.mascot = state.mascot;
  student.stats = { ...DEFAULT_STATS(), ...(state.stats || {}) };
  student.spentPoints = Number(state.spentPoints) || 0;
  student.purchases = Array.isArray(state.purchases) ? state.purchases : [];
  student.dailyQuests = state.dailyQuests || createDefaultDailyQuests();
  state.students[idx] = student;
}

export function getActiveStudent(state = loadSave()) {
  if (!Array.isArray(state.students)) return null;
  return state.students.find((s) => s.id === state.activeStudentId) || state.students[0] || null;
}

export function createDefaultSave() {
  const first = normalizeStudent({
    id: 'stu-default',
    name: 'Explorateur',
    avatar: '🦊',
    color: '#ff8a3d',
    grade: 'cm2'
  });
  const state = {
    version: 2,
    students: [first],
    activeStudentId: first.id,
    playerName: first.name,
    activeGrade: first.grade,
    stars: 0,
    points: 0,
    parentUnlockedAll: false,
    progress: DEFAULT_PROGRESS(),
    questionHistory: {},
    badges: [],
    stats: DEFAULT_STATS(),
    mascot: normalizeMascot(),
    spentPoints: 0,
    purchases: [],
    dailyQuests: createDefaultDailyQuests()
  };
  applyStudentToTopLevel(state, first);
  return state;
}

function normalizeSave(parsed) {
  const def = createDefaultSave();
  if (!parsed || typeof parsed !== 'object') return def;

  const parentUnlockedAll = Boolean(parsed.parentUnlockedAll);
  let students;
  if (Array.isArray(parsed.students) && parsed.students.length) {
    students = parsed.students.map((s) => normalizeStudent(s));
  } else {
    // Migration des anciennes sauvegardes mono-élève
    const legacy = normalizeStudent({
      id: 'stu-default',
      name: parsed.playerName || 'Explorateur',
      avatar: parsed.mascot?.equipped?.hat === 'crown' ? '👑' : '🦊',
      grade: parsed.activeGrade || 'cm2',
      points: Number(parsed.points) || 0,
      stars: Number(parsed.stars) || 0,
      progress: parsed.progress || {},
      questionHistory: parsed.questionHistory || {},
      badges: parsed.badges || [],
      mascot: parsed.mascot,
      stats: parsed.stats
    });
    students = [legacy];
  }

  let active = students.find((s) => s.id === parsed.activeStudentId);
  if (!active) {
    active = students[0];
  }

  const state = {
    ...def,
    ...parsed,
    version: 2,
    students,
    activeStudentId: active.id,
    parentUnlockedAll,
    stats: { ...DEFAULT_STATS(), ...(parsed.stats || {}) }
  };
  applyStudentToTopLevel(state, active);
  state.parentUnlockedAll = parentUnlockedAll;
  return state;
}

let memoryState = null;

export function loadSave() {
  if (memoryState) return memoryState;
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    // Une ancienne session de test a pu enregistrer cette chaîne au lieu d’un profil.
    if (!raw || raw === 'undefined') {
      memoryState = createDefaultSave();
      // Aucune sauvegarde : premier lancement
      memoryState.needsProfile = true;
      return memoryState;
    }
    memoryState = normalizeSave(JSON.parse(raw));
    return memoryState;
  } catch {
    // Sauvegarde illisible : on la met de côté avant qu'elle soit remplacée
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) localStorage.setItem(RESCUE_KEY, raw);
    } catch { /* stockage indisponible */ }
    memoryState = createDefaultSave();
    setTimeout(() => warn('La sauvegarde de cet appareil est illisible. Une copie de secours a été gardée : si vous avez une copie, utilisez « Reprendre une copie » en bas de page.'), 500);
    return memoryState;
  }
}

// Un autre onglet a enregistré : on relit, sans changer d'élève dans celui-ci
globalThis.window?.addEventListener('storage', (event) => {
  if (event.key !== STORAGE_KEY || !memoryState) return;
  const current = memoryState.activeStudentId;
  memoryState = null;
  const fresh = loadSave();
  const student = fresh.students.find((st) => st.id === current);
  if (student) applyStudentToTopLevel(fresh, student);
});

export function saveState(nextState = memoryState) {
  if (nextState) {
    if (!Array.isArray(nextState.students) || !nextState.students.length) {
      nextState = normalizeSave(nextState);
    }
    if (!nextState.stats) nextState.stats = DEFAULT_STATS();
    syncActiveStudent(nextState);
  }
  memoryState = nextState;
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(memoryState));
  } catch (err) {
    console.warn('Impossible de sauvegarder dans localStorage :', err);
    warn('La progression ne peut pas être enregistrée sur cet appareil (stockage plein ou navigation privée). Utilisez « Enregistrer une copie » en bas de page.');
  }
  window.dispatchEvent(new CustomEvent('cap:saved'));
  return memoryState;
}

export function exportSaveAsJson() {
  const state = loadSave();
  saveState(state);
  const blob = new Blob([JSON.stringify(state, null, 2)], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  const dateStr = new Date().toISOString().slice(0, 10);
  a.href = url;
  a.download = `cap-sur-la-rentree-sauvegarde-${dateStr}.json`;
  document.body.appendChild(a);
  a.click();
  a.remove();
  URL.revokeObjectURL(url);
  return a.download;
}

/** Lit un fichier pour l'afficher, sans rien modifier sur l'appareil. */
export const readBackup = async (file) => normalizeSave(parseBackup(await file.text()));

export async function importSaveFromFile(file) {
  const parsed = parseBackup(await file.text());
  // Un fichier importé ne peut pas activer le mode test des parents
  parsed.parentUnlockedAll = loadSave().parentUnlockedAll;
  return saveState(normalizeSave(parsed));
}

/* ---------- Gestion des élèves ---------- */

export function createStudent({ name, grade = 'cm2', avatar, color }) {
  const state = loadSave();
  syncActiveStudent(state);
  const student = createStudentData({
    name: String(name || '').trim() || 'Nouvel élève',
    grade,
    avatar: avatar || STUDENT_AVATARS[state.students.length % STUDENT_AVATARS.length],
    color: color || STUDENT_COLORS[state.students.length % STUDENT_COLORS.length]
  });
  state.students.push(student);
  applyStudentToTopLevel(state, student);
  saveState(state);
  return student;
}

export function switchStudent(studentId) {
  const state = loadSave();
  syncActiveStudent(state);
  const target = state.students.find((s) => s.id === studentId);
  if (!target) return null;
  applyStudentToTopLevel(state, target);
  saveState(state);
  return target;
}

export function updateStudent(studentId, patch = {}) {
  const state = loadSave();
  syncActiveStudent(state);
  const idx = state.students.findIndex((s) => s.id === studentId);
  if (idx < 0) return null;
  const student = state.students[idx];
  if (patch.name !== undefined) {
    const clean = String(patch.name).trim().slice(0, 24);
    if (clean) student.name = clean;
  }
  if (patch.grade !== undefined) student.grade = patch.grade;
  if (patch.avatar !== undefined) student.avatar = patch.avatar;
  if (patch.color !== undefined) student.color = patch.color;
  state.students[idx] = student;
  if (state.activeStudentId === studentId) {
    applyStudentToTopLevel(state, student);
  }
  saveState(state);
  return student;
}

export function deleteStudent(studentId) {
  const state = loadSave();
  syncActiveStudent(state);
  if (state.students.length <= 1) return false;
  const idx = state.students.findIndex((s) => s.id === studentId);
  if (idx < 0) return false;
  const wasActive = state.activeStudentId === studentId;
  state.students.splice(idx, 1);
  clearResume(studentId);
  if (wasActive) {
    applyStudentToTopLevel(state, state.students[0]);
  }
  saveState(state);
  return true;
}

export function setActiveGrade(grade) {
  const state = loadSave();
  state.activeGrade = grade;
  const active = getActiveStudent(state);
  if (active) active.grade = grade;
  saveState(state);
  return state;
}

/* ---------- Actions parents ---------- */

export function resetGradeProgress(grade) {
  const state = loadSave();
  state.progress[grade] = {};
  clearResume(state.activeStudentId);
  return saveState(state);
}

export function resetAllProgress() {
  const fresh = createDefaultSave();
  fresh.needsProfile = true;
  clearResume();
  return saveState(fresh);
}

export function setParentUnlockAll(enabled) {
  const state = loadSave();
  state.parentUnlockedAll = Boolean(enabled);
  return saveState(state);
}
