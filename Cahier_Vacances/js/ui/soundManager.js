/**
 * Petits effets sonores de réussite et d'échec, synthétisés en Web Audio
 * (aucun fichier audio à charger, fonctionne hors-ligne).
 */

const STORAGE_KEY = 'cap_rentree_sound_enabled';
let audioCtx = null;

function readEnabled() {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored === '0' || stored === 'false') return false;
  } catch {
    // localStorage indisponible : sons activés par défaut
  }
  return true;
}

let soundEnabled = readEnabled();

export function isSoundEnabled() {
  return soundEnabled;
}

export function setSoundEnabled(enabled) {
  soundEnabled = Boolean(enabled);
  try {
    localStorage.setItem(STORAGE_KEY, soundEnabled ? '1' : '0');
  } catch {
    // Stockage indisponible : le réglage reste actif pour la session
  }
  return soundEnabled;
}

export function toggleSound() {
  return setSoundEnabled(!soundEnabled);
}

function getContext() {
  if (!soundEnabled) return null;
  const AudioContextClass = window.AudioContext || window.webkitAudioContext;
  if (!AudioContextClass) return null;
  try {
    if (!audioCtx) audioCtx = new AudioContextClass();
    if (audioCtx.state === 'suspended') {
      audioCtx.resume().catch(() => {});
    }
    return audioCtx;
  } catch {
    return null;
  }
}

function playTone(ctx, { freq, start, duration, type = 'sine', volume = 0.1 }) {
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  const attackEnd = start + 0.01;
  const releaseStart = start + Math.max(0.02, duration - 0.05);
  osc.type = type;
  osc.frequency.setValueAtTime(freq, start);
  // Attaque rapide puis maintien du volume pour un son bien audible
  gain.gain.setValueAtTime(0.0001, start);
  gain.gain.exponentialRampToValueAtTime(volume, attackEnd);
  gain.gain.setValueAtTime(volume, releaseStart);
  gain.gain.exponentialRampToValueAtTime(0.0001, start + duration);
  osc.connect(gain);
  gain.connect(ctx.destination);
  osc.start(start);
  osc.stop(start + duration + 0.03);
}

/** Joyeux petit arpège montant (do – mi – sol) pour une bonne réponse. */
export function playCorrectSound() {
  const ctx = getContext();
  if (!ctx) return;
  const now = ctx.currentTime + 0.01;
  const notes = [
    { freq: 523.25, offset: 0, duration: 0.14 },
    { freq: 659.25, offset: 0.14, duration: 0.14 },
    { freq: 783.99, offset: 0.28, duration: 0.26 }
  ];
  for (const note of notes) {
    playTone(ctx, {
      freq: note.freq,
      start: now + note.offset,
      duration: note.duration,
      type: 'triangle',
      volume: 0.9
    });
  }
}

/** Petit son doux et descendant pour une réponse incorrecte (sans être brusque). */
export function playWrongSound() {
  const ctx = getContext();
  if (!ctx) return;
  const now = ctx.currentTime + 0.01;
  playTone(ctx, {
    freq: 329.63,
    start: now,
    duration: 0.16,
    type: 'triangle',
    volume: 0.85
  });
  playTone(ctx, {
    freq: 261.63,
    start: now + 0.17,
    duration: 0.28,
    type: 'triangle',
    volume: 0.85
  });
}
