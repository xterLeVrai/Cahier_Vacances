import { isCalm } from './accessState.js';
/**
 * Bruitages et musique d'ambiance synthétisés en Web Audio
 * (aucun fichier à charger, fonctionne hors-ligne).
 */
const STORAGE_KEY = 'cap_rentree_sound_enabled';
const MUSIC_KEY = 'cap_rentree_music_enabled';

function readFlag(key, fallback) {
  try {
    const v = localStorage.getItem(key);
    if (v === null) return fallback;
    return !(v === '0' || v === 'false');
  } catch {
    return fallback;
  }
}
function writeFlag(key, value) {
  try { localStorage.setItem(key, value ? '1' : '0'); } catch { /* réglage gardé pour la session */ }
}

let soundEnabled = readFlag(STORAGE_KEY, true);
let musicEnabled = readFlag(MUSIC_KEY, true);
let ctx = null;
let sfxBus = null;
let musicBus = null;
let echo = null;
let noiseBuffer = null;

export function isSoundEnabled() { return soundEnabled; }
export function setSoundEnabled(enabled) {
  soundEnabled = Boolean(enabled);
  writeFlag(STORAGE_KEY, soundEnabled);
  return soundEnabled;
}
export function toggleSound() { return setSoundEnabled(!soundEnabled); }

export function isMusicEnabled() { return musicEnabled; }
export function setMusicEnabled(enabled) {
  musicEnabled = Boolean(enabled);
  writeFlag(MUSIC_KEY, musicEnabled);
  if (musicEnabled) startMusic();
  else stopMusic();
  return musicEnabled;
}

function audio() {
  const AC = window.AudioContext || window.webkitAudioContext;
  if (!AC) return null;
  try {
    if (!ctx) {
      ctx = new AC();
      const comp = ctx.createDynamicsCompressor();
      comp.connect(ctx.destination);
      sfxBus = ctx.createGain();
      sfxBus.gain.value = 0.9;
      sfxBus.connect(comp);
      musicBus = ctx.createGain();
      musicBus.gain.value = 0.0001;
      musicBus.connect(comp);
      // Petit écho pour donner de l'air aux notes
      echo = ctx.createDelay(1);
      echo.delayTime.value = 0.23;
      const fb = ctx.createGain();
      fb.gain.value = 0.28;
      const wet = ctx.createGain();
      wet.gain.value = 0.25;
      echo.connect(fb);
      fb.connect(echo);
      echo.connect(wet);
      wet.connect(comp);
    }
    if (ctx.state === 'suspended') ctx.resume().catch(() => {});
    return ctx;
  } catch {
    return null;
  }
}

function tone(freq, { at = 0, dur = 0.15, type = 'triangle', vol = 0.3, slide = 0, bus = null, reverb = false, attack = 0.008 } = {}) {
  const c = ctx;
  const start = c.currentTime + 0.01 + at;
  const osc = c.createOscillator();
  const gain = c.createGain();
  osc.type = type;
  osc.frequency.setValueAtTime(freq, start);
  if (slide) osc.frequency.exponentialRampToValueAtTime(Math.max(30, freq * slide), start + dur);
  gain.gain.setValueAtTime(0.0001, start);
  gain.gain.exponentialRampToValueAtTime(vol, start + attack);
  gain.gain.exponentialRampToValueAtTime(0.0001, start + dur);
  osc.connect(gain);
  gain.connect(bus || sfxBus);
  if (reverb) gain.connect(echo);
  osc.start(start);
  osc.stop(start + dur + 0.05);
}

function noise({ at = 0, dur = 0.25, vol = 0.2, from = 500, to = 3000 } = {}) {
  if (!noiseBuffer) {
    noiseBuffer = ctx.createBuffer(1, ctx.sampleRate, ctx.sampleRate);
    const d = noiseBuffer.getChannelData(0);
    for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
  }
  const start = ctx.currentTime + 0.01 + at;
  const src = ctx.createBufferSource();
  src.buffer = noiseBuffer;
  const filter = ctx.createBiquadFilter();
  filter.type = 'bandpass';
  filter.frequency.setValueAtTime(from, start);
  filter.frequency.exponentialRampToValueAtTime(to, start + dur);
  const gain = ctx.createGain();
  gain.gain.setValueAtTime(vol, start);
  gain.gain.exponentialRampToValueAtTime(0.0001, start + dur);
  src.connect(filter);
  filter.connect(gain);
  gain.connect(sfxBus);
  src.start(start);
  src.stop(start + dur);
}

const SCALE = [523.25, 587.33, 659.25, 783.99, 880, 1046.5, 1174.66, 1318.5, 1568, 1760];

const SFX = {
  click: () => tone(620, { dur: 0.07, vol: 0.18, slide: 1.5, type: 'sine' }),
  hover: () => tone(1200, { dur: 0.03, vol: 0.035, type: 'sine' }),
  pop: () => { tone(300, { dur: 0.11, vol: 0.45, slide: 3, type: 'sine' }); noise({ dur: 0.06, vol: 0.12, from: 2000, to: 5000 }); },
  pick: () => tone(420, { dur: 0.09, vol: 0.25, slide: 1.8, type: 'sine' }),
  drop: () => tone(520, { dur: 0.12, vol: 0.3, slide: 0.55, type: 'sine' }),
  tick: () => tone(1500, { dur: 0.03, vol: 0.1, type: 'square' }),
  flip: () => noise({ dur: 0.14, vol: 0.16, from: 900, to: 4000 }),
  whoosh: () => noise({ dur: 0.38, vol: 0.14, from: 250, to: 2600 }),
  coin: () => { tone(988, { dur: 0.08, vol: 0.22, type: 'square' }); tone(1319, { at: 0.07, dur: 0.28, vol: 0.2, type: 'square', reverb: true }); },
  star: (i = 0) => { tone(SCALE[5 + i], { dur: 0.4, vol: 0.3, reverb: true }); tone(SCALE[5 + i] * 2, { at: 0.04, dur: 0.3, vol: 0.1, type: 'sine', reverb: true }); },
  step: () => tone(260, { dur: 0.09, vol: 0.25, slide: 1.3, type: 'square' }),
  correct: (combo = 1) => {
    // La mélodie monte avec l'enchaînement de bonnes réponses
    const base = Math.min(Math.max(combo - 1, 0), 4);
    [0, 2, 3, 5].forEach((n, i) => tone(SCALE[base + n], { at: i * 0.085, dur: 0.28, vol: 0.45, reverb: true }));
    noise({ at: 0.25, dur: 0.3, vol: 0.05, from: 4000, to: 9000 });
  },
  wrong: () => {
    tone(330, { dur: 0.2, vol: 0.4, slide: 0.85 });
    tone(247, { at: 0.18, dur: 0.34, vol: 0.4, slide: 0.8 });
  },
  fanfare: () => {
    [[0, 0], [0.14, 2], [0.28, 3], [0.42, 5], [0.7, 3], [0.84, 5]].forEach(([at, n]) =>
      tone(SCALE[n], { at, dur: n === 5 ? 0.6 : 0.2, vol: 0.45, reverb: true }));
    [130.81, 196].forEach((f) => tone(f, { at: 0.42, dur: 1, vol: 0.2 }));
    for (let i = 0; i < 6; i++) noise({ at: 0.5 + i * 0.12, dur: 0.14, vol: 0.07, from: 3000, to: 8000 });
  }
};

export function sfx(name, arg) {
  if (!soundEnabled || isCalm() || !SFX[name] || !audio()) return;
  SFX[name](arg);
}
export function playCorrectSound(combo) { sfx('correct', combo); }
export function playWrongSound() { sfx('wrong'); }

/* ---------- Musique d'ambiance générative ---------- */
const MOODS = {
  soleil: { root: 261.63, steps: [0, 2, 4, 7, 9], tempo: 420, type: 'triangle' },
  mer: { root: 220, steps: [0, 2, 4, 7, 11], tempo: 620, type: 'sine' },
  nuit: { root: 196, steps: [0, 3, 5, 7, 10], tempo: 700, type: 'sine' },
  foret: { root: 246.94, steps: [0, 2, 5, 7, 9], tempo: 520, type: 'triangle' }
};
let mood = MOODS.soleil;
let timer = null;
let beat = 0;
let last = 2;

export function setMusicMood(name) { mood = MOODS[name] || MOODS.soleil; }

const semi = (root, s) => root * Math.pow(2, s / 12);

function musicStep() {
  if (!ctx || ctx.state !== 'running' || document.hidden) return;
  const { root, steps, type } = mood;
  if (beat % 8 === 0) {
    const chord = [0, -5, -3, -7][Math.floor(beat / 8) % 4];
    tone(semi(root, chord - 12), { dur: 3.2, vol: 0.35, type: 'sine', bus: musicBus, attack: 0.5 });
    tone(semi(root, chord - 5), { dur: 3.2, vol: 0.18, type: 'sine', bus: musicBus, attack: 0.8 });
  }
  if (Math.random() < 0.62) {
    last = Math.max(0, Math.min(steps.length * 2 - 1, last + Math.floor(Math.random() * 5) - 2));
    const s = steps[last % steps.length] + 12 * Math.floor(last / steps.length);
    tone(semi(root, s), { dur: 0.7, vol: 0.3, type, bus: musicBus, reverb: false });
  }
  beat++;
}

export function startMusic() {
  if (isCalm()) return;
  if (!musicEnabled || !audio()) return;
  musicBus.gain.cancelScheduledValues(ctx.currentTime);
  musicBus.gain.setTargetAtTime(0.16, ctx.currentTime, 0.8);
  if (timer) return;
  const loop = () => {
    musicStep();
    timer = setTimeout(loop, mood.tempo);
  };
  loop();
}

let duckTimer = null;
/** Baisse la musique d'ambiance pendant une écoute. */
export function duckMusic(seconds) {
  if (!ctx || !musicBus || !timer) return;
  musicBus.gain.setTargetAtTime(0.0001, ctx.currentTime, 0.05);
  clearTimeout(duckTimer);
  duckTimer = setTimeout(() => {
    if (timer) musicBus.gain.setTargetAtTime(0.16, ctx.currentTime, 0.6);
  }, seconds * 1000);
}

export function stopMusic() {
  clearTimeout(timer);
  timer = null;
  if (ctx && musicBus) musicBus.gain.setTargetAtTime(0.0001, ctx.currentTime, 0.1);
}

/** Les navigateurs n'autorisent le son qu'après un premier geste. */
export function initAudioUnlock() {
  const unlock = () => {
    if (audio() && musicEnabled) startMusic();
    window.removeEventListener('pointerdown', unlock);
    window.removeEventListener('keydown', unlock);
  };
  window.addEventListener('pointerdown', unlock);
  window.addEventListener('keydown', unlock);
}
