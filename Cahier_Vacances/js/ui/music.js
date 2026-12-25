/** Instruments des exercices de musique : sons échantillonnés (FluidR3_GM), imitation Web Audio en secours. */
import { duckMusic } from './soundManager.js';

let ctx = null;
let out = null;
let playing = [];

function audio() {
  const AC = window.AudioContext || window.webkitAudioContext;
  if (!AC) return null;
  if (!ctx) ctx = new AC();
  if (ctx.state === 'suspended') ctx.resume().catch(() => {});
  return ctx;
}

const SEMI = { C: -9, D: -7, E: -5, F: -4, G: -2, A: 0, B: 2 };
export const freq = (name) => 440 * 2 ** ((SEMI[name[0]] + (Number(name[1]) - 4) * 12) / 12);

function env(at, attack, hold, release, vol) {
  const g = ctx.createGain();
  g.gain.setValueAtTime(0.0001, at);
  g.gain.exponentialRampToValueAtTime(vol, at + attack);
  g.gain.setValueAtTime(vol, at + attack + hold);
  g.gain.exponentialRampToValueAtTime(0.0001, at + attack + hold + release);
  g.connect(out);
  return g;
}
function osc(type, f, at, end, dest, vibrato = 0) {
  const o = ctx.createOscillator();
  o.type = type;
  o.frequency.value = f;
  if (vibrato) {
    const lfo = ctx.createOscillator();
    const depth = ctx.createGain();
    lfo.frequency.value = 5.5;
    depth.gain.value = f * vibrato;
    lfo.connect(depth);
    depth.connect(o.frequency);
    lfo.start(at);
    lfo.stop(end);
    playing.push(lfo);
  }
  o.connect(dest);
  o.start(at);
  o.stop(end);
  playing.push(o);
}
function buffer(at, data) {
  const b = ctx.createBuffer(1, data.length, ctx.sampleRate);
  b.getChannelData(0).set(data);
  const s = ctx.createBufferSource();
  s.buffer = b;
  s.connect(out);
  s.start(at);
  playing.push(s);
}

const PLAYERS = {
  piano(f, at, dur) {
    [[1, 0.35], [2, 0.12], [3, 0.05]].forEach(([h, v]) => osc('sine', f * h, at, at + dur + 0.7, env(at, 0.005, 0, dur + 0.6, v)));
  },
  flute(f, at, dur) {
    osc('sine', f * 2, at, at + dur + 0.15, env(at, 0.09, dur * 0.7, 0.12, 0.3), 0.008);
    const n = ctx.sampleRate * dur;
    buffer(at, Float32Array.from({ length: n }, (_, i) => (Math.random() - 0.5) * 0.025 * Math.sin((Math.PI * i) / n)));
  },
  violin(f, at, dur) {
    const filter = ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.value = 2600;
    filter.connect(env(at, 0.14, dur * 0.7, 0.18, 0.22));
    osc('sawtooth', f, at, at + dur + 0.3, filter, 0.012);
  },
  guitar(f, at) {
    // Corde pincée (algorithme de Karplus-Strong)
    const period = Math.round(ctx.sampleRate / f);
    const data = new Float32Array(ctx.sampleRate * 1.2);
    for (let i = 0; i < data.length; i++) data[i] = i < period ? Math.random() - 0.5 : 0.498 * (data[i - period] + data[i - period + 1]);
    buffer(at, data);
  },
  bell(f, at) {
    [[1, 0.25], [2.76, 0.14], [5.4, 0.07]].forEach(([h, v]) => osc('sine', f * h, at, at + 1.8, env(at, 0.004, 0, 1.6, v)));
  },
  drum(_, at) {
    const n = ctx.sampleRate * 0.18;
    buffer(at, Float32Array.from({ length: n }, (__, i) => (Math.random() - 0.5) * 0.7 * (1 - i / n) ** 3));
    osc('sine', 110, at, at + 0.2, env(at, 0.004, 0, 0.18, 0.8));
  }
};

const samples = new Map();
let turn = 0;

/** Charge (une seule fois) une note enregistrée ; null si elle n'est pas disponible. */
function sample(instrument, name) {
  const url = `./assets/sounds/${instrument}/${name}.mp3`;
  if (!samples.has(url)) {
    samples.set(url, fetch(url)
      .then((r) => (r.ok ? r.arrayBuffer() : Promise.reject(new Error(r.status))))
      .then((data) => ctx.decodeAudioData(data))
      .catch(() => { samples.delete(url); return null; }));
  }
  return samples.get(url);
}
const VOLUME = { piano: 1.6, flute: 0.9, violin: 1, guitar: 1.6, bell: 1.2, drum: 2 };

function playSample(data, instrument, at, dur) {
  const hold = instrument === 'drum' ? 0.12 : instrument === 'bell' ? Math.max(dur, 0.9) : dur;
  const release = instrument === 'drum' ? 0.1 : 0.3;
  const g = ctx.createGain();
  const v = VOLUME[instrument] || 1;
  g.gain.setValueAtTime(v, at);
  g.gain.setValueAtTime(v, at + hold);
  g.gain.exponentialRampToValueAtTime(0.0001, at + hold + release);
  g.connect(out);
  const s = ctx.createBufferSource();
  s.buffer = data;
  s.connect(g);
  s.start(at);
  s.stop(at + hold + release);
  playing.push(s);
}

export function stopNotes() {
  turn += 1;
  playing.forEach((n) => { try { n.stop(); } catch { /* déjà arrêté */ } });
  playing = [];
}

/** notes : [[nom, départ en s, durée en s], …]. Renvoie la durée totale. */
export function playNotes(notes, instrument = 'piano') {
  if (!audio()) return 0;
  stopNotes();
  out = ctx.createGain();
  out.gain.value = 0.9;
  out.connect(ctx.destination);
  const voice = PLAYERS[instrument] ? instrument : 'piano';
  const mine = turn;
  Promise.all(notes.map(([name]) => sample(voice, name))).then((data) => {
    // Une autre écoute a commencé (ou la question a changé) pendant le chargement
    if (mine !== turn) return;
    const t0 = ctx.currentTime + 0.08;
    notes.forEach(([name, at, dur], i) => (data[i]
      ? playSample(data[i], voice, t0 + at, dur)
      : PLAYERS[voice](freq(name), t0 + at, dur)));
  });
  const total = Math.max(...notes.map(([, at, dur]) => at + dur)) + 0.6;
  duckMusic(total);
  return total;
}
