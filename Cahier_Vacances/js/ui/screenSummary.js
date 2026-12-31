import { loadSave } from '../storage/saveManager.js';
import { renderMascotSvg, getMascotForGrade } from './mascotRenderer.js';
import { UNLOCK_THRESHOLD } from '../engine/quizEngine.js';
import { getLevelInfo } from '../engine/levelEngine.js';
import { getSpendablePoints } from '../engine/shopEngine.js';
import { notebookRings, notebookThemeStyle, escapeHtml } from './notebookDecor.js';
import { sfx } from './soundManager.js';
import { gardenNews } from '../engine/garden.js';
import { playSessionFinale } from './sessionFinale.js';

const CONFETTI_COLORS = ['#ff8a3d', '#20a497', '#3b82f6', '#8b5cf6', '#f5b700', '#ec4899', '#22a06b'];

export function renderSummaryScreen(container, params, navigate) {
  const { grade, subjectId, difficulty, summary, rewards, questUpdate, mistakes = [] } = params;
  const state = loadSave();
  const species = getMascotForGrade(state, grade);
  const levelInfo = summary.levelInfo || getLevelInfo(state.points || 0);
  const bestStreak = summary.bestStreak || 0;
  const breakdown = summary.pointsBreakdown || {
    correctPoints: summary.pointsEarned || 0,
    passBonus: 0,
    perfectBonus: 0
  };

  const success = summary.percentage >= UNLOCK_THRESHOLD;
  const title =
    summary.percentage === 100
      ? 'Incroyable ! Sans faute !'
      : success
        ? 'Bravo, objectif réussi !'
        : 'Bien essayé ! Continue comme ça !';

  const total = state.stats?.correctAnswers || 0;
  const news = gardenNews(Math.max(0, total - summary.correctCount), total);
  const gardenText = news.arrivals.length
    ? `Du nouveau : ${news.arrivals.join(', ')} !`
    : news.grown
      ? `${news.grown} plante${news.grown > 1 ? 's ont' : ' a'} poussé.`
      : 'Il attend tes prochaines bonnes réponses.';

  const confetti = success
    ? `<div class="confetti-layer" aria-hidden="true">${Array.from({ length: 26 }, (_, i) => {
        const color = CONFETTI_COLORS[i % CONFETTI_COLORS.length];
        return `<span class="confetti-piece" style="--x:${(i * 37) % 100}%; --delay:${(i % 7) * 0.14}s; --rot:${(i * 53) % 360}deg; --color:${color}; --drift:${(i % 2 ? 1 : -1) * (12 + (i % 5) * 9)}px;"></span>`;
      }).join('')}</div>`
    : '';

  container.innerHTML = `
    <div class="notebook-game" style="${notebookThemeStyle(subjectId)}">
      <section class="notebook-sheet summary-sheet">
        ${notebookRings(9)}
        <span class="notebook-tape" aria-hidden="true"></span>
        ${confetti}

        <div class="summary-mascot ${success ? 'is-celebrating' : ''}">
          ${renderMascotSvg(state.mascot.equipped, 140, species)}
        </div>
        <span class="pill ${success ? 'pill-teal' : ''}">${success ? '🎯 Objectif atteint' : '💪 Continue tes efforts'}</span>
        <h1>${title}</h1>

        <div class="summary-stars" aria-label="${summary.earnedStars} étoiles sur 3">
          ${[0, 1, 2]
            .map(
              (i) => `
                <span class="summary-star ${i < summary.earnedStars ? 'is-earned' : 'is-empty'}" style="--star-delay:${i * 0.16}s">
                  ${i < summary.earnedStars ? '⭐' : '☆'}
                </span>
              `
            )
            .join('')}
        </div>

        <p class="summary-score-line">
          Score : <strong>${summary.correctCount} / ${summary.totalCount}</strong> (${summary.percentage} %)
        </p>

        <div class="summary-grid">
          <div class="summary-stat-box summary-stat-points">
            <span>Points gagnés</span>
            <strong>+${summary.pointsEarned || 0} 🪙</strong>
            <small>
              ${breakdown.correctPoints} pts de réponses
              ${breakdown.passBonus ? ` • +${breakdown.passBonus} objectif` : ''}
              ${breakdown.perfectBonus ? ` • +${breakdown.perfectBonus} sans-faute` : ''}
            </small>
          </div>
          <div class="summary-stat-box">
            <span>Meilleure série</span>
            <strong>🔥 ${bestStreak}</strong>
            <small>bonne${bestStreak > 1 ? 's' : ''} réponse${bestStreak > 1 ? 's' : ''} d’affilée</small>
          </div>
          <div class="summary-stat-box">
            <span>Progression</span>
            <strong>${summary.unlockedNext ? `🔓 ${summary.unlockedNext}` : success ? '✅ Objectif OK' : `🎯 ${UNLOCK_THRESHOLD} % requis`}</strong>
            <small>${summary.earnedStars} étoile${summary.earnedStars !== 1 ? 's' : ''} sur cette série</small>
          </div>
        </div>

        <div class="summary-level-card">
          <div class="summary-level-head">
            <span class="summary-level-icon">${levelInfo.icon}</span>
            <div>
              <small>Niveau ${levelInfo.level}</small>
              <strong>${escapeHtml(levelInfo.title)}</strong>
            </div>
            <span class="pill pill-points" title="Points disponibles pour la boutique">🪙 ${getSpendablePoints(state)} pts dispo</span>
          </div>
          <div class="progress-track progress-track-lg">
            <div class="progress-fill" style="width:${levelInfo.progressPct}%; background:linear-gradient(90deg, ${levelInfo.color}, #ff8a3d)"></div>
          </div>
          <small class="summary-level-note">
            ${
              levelInfo.nextLevel
                ? `Encore ${levelInfo.pointsToNext} points pour atteindre le niveau ${levelInfo.nextLevel} : ${escapeHtml(levelInfo.nextTitle)}`
                : 'Tu as atteint le niveau maximum : légende du cahier ! 👑'
            }
          </small>
          ${
            summary.levelUp
              ? `<div class="summary-levelup">
                   🎉 Niveau supérieur débloqué : <strong>Niveau ${levelInfo.level} — ${escapeHtml(levelInfo.title)}</strong> !
                 </div>`
              : ''
          }
        </div>

        ${
          summary.unlockedNext
            ? `<div class="pill pill-teal summary-unlock-pill">🔓 Niveau ${summary.unlockedNext} débloqué !</div>`
            : !success
              ? `<p class="summary-hint">Atteins ${UNLOCK_THRESHOLD} % pour débloquer le niveau suivant.</p>`
              : ''
        }

        ${
          rewards?.newBadges?.length || rewards?.newItems?.length
            ? `
              <div class="summary-rewards">
                <strong>🎁 Nouvelles récompenses débloquées !</strong>
                <div class="summary-rewards-list">
                  ${(rewards.newBadges || [])
                    .map((b) => `<span class="pill pill-gold">${b.icon} Badge : ${escapeHtml(b.name)}</span>`)
                    .join('')}
                  ${(rewards.newItems || [])
                    .map((i) => `<span class="pill pill-teal">${i.icon} ${escapeHtml(i.name)}</span>`)
                    .join('')}
                </div>
              </div>
            `
            : ''
        }

        ${
          questUpdate?.newlyCompleted?.length
            ? `
              <div class="summary-rewards summary-quests">
                <strong>🎯 Mission${questUpdate.newlyCompleted.length > 1 ? 's' : ''} du jour accomplie${questUpdate.newlyCompleted.length > 1 ? 's' : ''} !</strong>
                <div class="summary-rewards-list">
                  ${questUpdate.newlyCompleted
                    .map((q) => `<span class="pill pill-gold">${q.icon} ${escapeHtml(q.title)} • +${q.reward} 🪙 à récupérer</span>`)
                    .join('')}
                </div>
              </div>
            `
            : ''
        }

        ${
          mistakes.length
            ? `<details class="summary-mistakes">
                 <summary>🔍 Revoir mes erreurs (${mistakes.length})</summary>
                 <ul>${mistakes.map((m) => `<li><strong>${escapeHtml(m.question)}</strong><span>${escapeHtml(m.explanation || '')}</span></li>`).join('')}</ul>
               </details>`
            : ''
        }

        <div class="summary-garden">
          <span>🌻 <strong>Ton jardin</strong> : ${escapeHtml(gardenText)}</span>
          <button type="button" class="btn-teal btn-sm" id="btn-summary-garden">Aller voir →</button>
        </div>

        <div class="summary-actions">
          <button type="button" class="btn-secondary" id="btn-replay">↻ Rejouer</button>
          <button type="button" class="btn-primary" id="btn-levels">Choisir un niveau</button>
          <button type="button" class="btn-secondary" id="btn-summary-quests">🎯 Quêtes & Boutique</button>
          <button type="button" class="btn-teal" id="btn-trophies">🏆 Voir mes trophées</button>
          <button type="button" class="btn-secondary" id="btn-other-book">📚 Choisir un autre cahier</button>
          <button type="button" class="btn-secondary" id="btn-end-home">🏠 Accueil</button>
        </div>
      </section>
    </div>
  `;

  // Une seule fois par séance, même si le bilan est réaffiché
  if (!params.celebrated) {
    params.celebrated = true;
    const played = playSessionFinale({
      summary,
      success,
      mascot: { equipped: state.mascot.equipped, species },
      playerName: state.playerName,
      rewardCount: (rewards?.newBadges?.length || 0) + (rewards?.newItems?.length || 0)
    });
    if (!played && success) sfx('fanfare');
  }

  container.querySelector('#btn-summary-garden').addEventListener('click', () => navigate('garden', { grade }));
  container.querySelector('#btn-other-book').addEventListener('click', () => navigate('hub', { grade, toBooks: true }));
  container.querySelector('#btn-end-home').addEventListener('click', () => navigate('home'));
  container.querySelector('#btn-replay').addEventListener('click', () =>
    navigate('game', { grade, subjectId, difficulty })
  );
  container.querySelector('#btn-levels').addEventListener('click', () =>
    navigate('levels', { grade, subjectId })
  );
  container.querySelector('#btn-trophies').addEventListener('click', () =>
    navigate('trophies', { grade })
  );
  container.querySelector('#btn-summary-quests').addEventListener('click', () =>
    navigate('quests', { grade, from: 'hub' })
  );
}
