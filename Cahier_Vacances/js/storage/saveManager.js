const STORAGE_KEY = 'cap_rentree_save_v1';

const DEFAULT_PROGRESS = () => ({
  ce2: {},
  cm1: {},
  cm2: {}
});

export function createDefaultSave() {
  return {
    version: 1,
    playerName: 'Juliette',
    activeGrade: null,
    stars: 0,
    parentUnlockedAll: false,
    progress: DEFAULT_PROGRESS(),
    badges: [],
    mascot: {
      byGrade: {
        ce2: 'owl',
        cm1: 'chameleon',
        cm2: 'fox'
      },
      equipped: {
        hat: 'none',
        glasses: 'none',
        neck: 'none',
        bg: 'meadow'
      },
      unlocked: ['none', 'meadow']
    }
  };
}

let memoryState = null;

export function loadSave() {
  if (memoryState) return memoryState;
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      memoryState = createDefaultSave();
      return memoryState;
    }
    const parsed = JSON.parse(raw);
    const def = createDefaultSave();
    memoryState = {
      ...def,
      ...parsed,
      progress: { ...def.progress, ...(parsed.progress || {}) },
      mascot: {
        byGrade: { ...def.mascot.byGrade, ...(parsed.mascot?.byGrade || {}) },
        equipped: { ...def.mascot.equipped, ...(parsed.mascot?.equipped || {}) },
        unlocked: Array.from(new Set([...def.mascot.unlocked, ...(parsed.mascot?.unlocked || [])]))
      }
    };
    return memoryState;
  } catch {
    memoryState = createDefaultSave();
    return memoryState;
  }
}

export function saveState(nextState = memoryState) {
  memoryState = nextState;
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(memoryState));
  } catch (err) {
    console.warn('Impossible de sauvegarder dans localStorage :', err);
  }
  return memoryState;
}

export function exportSaveAsJson() {
  const state = loadSave();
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
}

export async function importSaveFromFile(file) {
  const text = await file.text();
  const parsed = JSON.parse(text);
  if (!parsed || typeof parsed !== 'object' || !parsed.progress) {
    throw new Error('Fichier de sauvegarde invalide.');
  }
  const def = createDefaultSave();
  const merged = {
    ...def,
    ...parsed,
    progress: { ...def.progress, ...parsed.progress },
    mascot: {
      equipped: { ...def.mascot.equipped, ...(parsed.mascot?.equipped || {}) },
      unlocked: Array.from(new Set([...def.mascot.unlocked, ...(parsed.mascot?.unlocked || [])]))
    }
  };
  return saveState(merged);
}

export function resetGradeProgress(grade) {
  const state = loadSave();
  state.progress[grade] = {};
  return saveState(state);
}

export function resetAllProgress() {
  const fresh = createDefaultSave();
  return saveState(fresh);
}

export function setParentUnlockAll(enabled) {
  const state = loadSave();
  state.parentUnlockedAll = Boolean(enabled);
  return saveState(state);
}
