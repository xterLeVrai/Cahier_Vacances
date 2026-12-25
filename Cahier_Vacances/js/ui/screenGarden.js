/** Mon jardin et poulailler : ils grandissent avec les bonnes réponses. */
import { loadSave } from '../storage/saveManager.js';
import { gardenState } from '../engine/garden.js';
import { escapeHtml as esc } from './notebookDecor.js';
import { sfx } from './soundManager.js';

export function renderGardenScreen(container, params, navigate) {
  const state = loadSave();
  const grade = params.grade || state.activeGrade || 'cm2';
  const g = gardenState(state.stats?.correctAnswers || 0);
  const progress = g.next ? Math.max(10, 100 - (g.next.at - g.total) * 15) : 100;

  container.innerHTML = `
    <div class="garden-page">
      <div class="trophies-topbar">
        <button type="button" class="btn-ghost" id="btn-back-hub">← Retour aux matières</button>
        <div class="trophies-title"><h1>Le jardin de ${esc(state.playerName)}</h1></div>
      </div>
      <p class="garden-count"><strong>${g.total}</strong> bonne${g.total > 1 ? 's' : ''} réponse${g.total > 1 ? 's' : ''} : ton jardin pousse avec chacune d’elles.</p>
      <div class="garden-scene">
        <span class="garden-sun" aria-hidden="true">☀️</span>
        <span class="garden-cloud" aria-hidden="true">☁️</span>
        <span class="garden-cloud is-slow" aria-hidden="true">☁️</span>
        <div class="garden-decor">${g.decor.map((d) => `<span title="${esc(d.name)}">${d.icon}</span>`).join('')}</div>
        <div class="garden-coop">
          <div class="garden-house" aria-hidden="true">🛖</div>
          <div class="garden-yard">
            ${g.animals.length
    ? g.animals.map((a, i) => `<button type="button" class="garden-animal" style="--d:${(i % 7) * 0.45}s" data-cry="${esc(a.cry)}" aria-label="${esc(a.name)}">${a.icon}</button>`).join('')
    : '<span class="garden-empty">Le poulailler attend sa première poule…</span>'}
          </div>
        </div>
        <div class="garden-beds">
          ${g.plots.map((p, i) => `<button type="button" class="garden-plot stage-${p.stage}" style="--d:${(i % 5) * 0.3}s" aria-label="${esc(p.label)}" data-label="${esc(p.label)}"><span>${p.icon}</span></button>`).join('')}
        </div>
      </div>
      <p class="garden-say" role="status">Touche une plante ou un animal.</p>
      <div class="card garden-next">
        ${g.next
    ? `<strong>Encore ${g.next.at - g.total} bonne${g.next.at - g.total > 1 ? 's' : ''} réponse${g.next.at - g.total > 1 ? 's' : ''} et ${esc(g.next.label)}</strong>`
    : '<strong>Bravo, ton jardin est complet !</strong>'}
        <div class="progress-track"><div class="progress-fill" style="width:${progress}%"></div></div>
        <button type="button" class="btn-primary" id="btn-garden-play">Faire un exercice →</button>
      </div>
    </div>`;

  const say = container.querySelector('.garden-say');
  const poke = (el, text) => {
    say.textContent = text;
    el.classList.remove('is-poked');
    void el.offsetWidth;
    el.classList.add('is-poked');
    sfx('flip');
  };
  container.querySelectorAll('.garden-animal').forEach((el) => el.addEventListener('click', () => poke(el, el.dataset.cry)));
  container.querySelectorAll('.garden-plot').forEach((el) => el.addEventListener('click', () => poke(el, el.dataset.label)));
  container.querySelector('#btn-back-hub').addEventListener('click', () => navigate('hub', { grade }));
  container.querySelector('#btn-garden-play').addEventListener('click', () => navigate('hub', { grade }));
}
