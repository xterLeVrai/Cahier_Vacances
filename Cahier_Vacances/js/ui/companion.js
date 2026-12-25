/** Chemin d'aventure : la mascotte avance d'une étape par question et réagit aux réponses. */
import { loadSave } from '../storage/saveManager.js';
import { getMascotForGrade, renderMascotSvg } from './mascotRenderer.js';

const mascot = (grade, size) => {
  const state = loadSave();
  return renderMascotSvg(state.mascot.equipped, size, getMascotForGrade(state, grade));
};

export function renderTrack(grade, total, results) {
  const stops = Array.from({ length: total }, (_, i) => {
    const cls = i < results.length ? (results[i] ? 'ok' : 'ko') : '';
    const icon = i < results.length ? (results[i] ? '⭐' : '🌱') : i === total - 1 ? '🏆' : i + 1;
    return `<i class="${cls}" style="left:${((i + 1) / total) * 100}%">${icon}</i>`;
  }).join('');
  const done = (results.length / total) * 100;
  return `<div class="quest-track" role="img" aria-label="Question ${Math.min(results.length + 1, total)} sur ${total}">
    <div class="quest-road"><div class="quest-fill" style="width:${done}%"></div>${stops}
      <div class="quest-hero" style="left:${done}%">${mascot(grade, 54)}</div></div></div>`;
}

export function moveHero(root, total, results) {
  const n = results.length;
  const ok = results[n - 1];
  const stop = root.querySelectorAll('.quest-road i')[n - 1];
  if (stop) { stop.className = ok ? 'ok' : 'ko'; stop.textContent = ok ? '⭐' : '🌱'; }
  const fill = root.querySelector('.quest-fill');
  const hero = root.querySelector('.quest-hero');
  if (!fill || !hero) return;
  fill.style.width = `${(n / total) * 100}%`;
  hero.style.left = `${(n / total) * 100}%`;
  hero.classList.add(ok ? 'is-happy' : 'is-sorry');
}

export function reactionHtml(grade, ok, streak) {
  const happy = streak >= 3 ? `${streak} d’affilée, quel feu d’artifice !` : ['Youpi !', 'Tu assures !', 'Bien joué !', 'Trop fort !'][Math.floor(Math.random() * 4)];
  const sorry = ['Pas grave, on apprend !', 'Tu y es presque !', 'Allez, la prochaine est pour toi !'][Math.floor(Math.random() * 3)];
  return `<span class="buddy ${ok ? 'is-happy' : 'is-sorry'}">${mascot(grade, 76)}<em>${ok ? happy : sorry}</em></span>`;
}