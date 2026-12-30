import { isItemUnlocked } from '../engine/rewardsEngine.js';
import { loadSave, saveState, switchStudent } from '../storage/saveManager.js';
import { getLevelInfo } from '../engine/levelEngine.js';
import { getDailyQuestsSummary } from '../engine/questEngine.js';
import { getSpendablePoints } from '../engine/shopEngine.js';
import {
  renderMascotSvg,
  MASCOT_SPECIES,
  getMascotForGrade,
  getMascotInfo
} from './mascotRenderer.js';
import { escapeHtml } from './notebookDecor.js';
import { renderHomeStudio, bindHomeStudio } from './homeStudio.js';
import { openStudentModal } from './studentModal.js';
import { SUBJECT_COUNTS } from '../engine/grades.js';
import { mountBanners } from './banners.js';

// Une ligne par paragraphe. [AAAA-MM-JJ] indique le dernier jour d'affichage.
async function welcomeNote(hero) {
  const response = await fetch('./bandeau-accueil.txt', { cache: 'no-store' });
  if (!response.ok) return;
  const raw = await response.text();
  if (!hero.isConnected) return;
  const now = new Date();
  const today = [now.getFullYear(), String(now.getMonth()+1).padStart(2,'0'), String(now.getDate()).padStart(2,'0')].join('-');
  const lines = raw.split(/\r?\n/).map(s => s.trim()).map(s => {
    const dated = s.match(/^\[(\d{4}-\d{2}-\d{2})\]\s*(.*)$/);
    return dated ? (today <= dated[1] ? dated[2] : '') : s;
  }).filter(Boolean);
  if (!lines.length) return;
  const key = 'cap_message_ferme';
  const message = lines.join('\n');
  try { if (sessionStorage.getItem(key) === message) return; } catch {}
  const note = document.createElement('aside');
  note.className = 'family-note';
  note.setAttribute('aria-label', 'Le mot des créateurs');
  note.innerHTML = `<button type="button" class="note-close" aria-label="Fermer le message pour cette visite">×</button>
    <div class="note-body"></div>
    <div class="note-actions"><button type="button" class="note-share">Partager le cahier</button>
    <a href="./contact.html">Donner mon avis</a>
    <a class="web-only note-donate" href="https://fr.tipeee.com/cahier-de-vacances" target="_blank" rel="noopener noreferrer" aria-label="Faire un don sur Tipeee (pour les adultes, nouvel onglet)">Faire un don</a></div>`;
  lines.forEach((s, i) => {
    const el = document.createElement(i === 0 && s.length < 80 ? 'strong' : 'p');
    el.textContent = s;
    note.querySelector('.note-body').append(el);
  });
  note.querySelector('.note-close').onclick = () => {
    try { sessionStorage.setItem(key, message); } catch {}
    note.remove();
  };
  const share = note.querySelector('.note-share');
  share.onclick = async () => {
    const url = 'https://xterlevrai.github.io/Cahier_Vacances/Cahier_Vacances/';
    if (navigator.share) {
      try { await navigator.share({ title:'Cap sur la Rentrée !', url }); return; }
      catch (err) { if (err.name === 'AbortError') return; }
    }
    try { await navigator.clipboard.writeText(url); share.textContent = 'Lien copié !'; }
    catch {
      const field = document.createElement('input');
      field.value = url;
      field.readOnly = true;
      field.setAttribute('aria-label','Lien à copier');
      share.replaceWith(field);
      field.select();
    }
  };
  hero.before(note);
}

const GRADE_CARDS = [
  { id: 'ce1', label: 'CE1', age: '7-8 ans', desc: 'Lire, compter jusqu’à 1 000 et découvrir le monde.', ready: true },
  { id: 'ce2', label: 'CE2', age: '8-9 ans', desc: 'Les bases du cycle 2 : lecture, calcul et découverte.', ready: true },
  { id: 'cm1', label: 'CM1', age: '9-10 ans', desc: 'Cap sur les fractions, la conjugaison et l’histoire.', ready: true },
  { id: 'cm2', label: 'CM2', age: '10-11 ans', desc: 'Prépare l’entrée au collège en t’amusant !', ready: true },
  { id: '6e', label: '6e', age: '11-12 ans', desc: 'Pour aller plus loin, comme au collège.', ready: true }
];

function countGradeStars(state, gradeId) {
  const subjects = state.progress?.[gradeId] || {};
  let total = 0;
  for (const subj of Object.values(subjects)) {
    for (const lvl of Object.values(subj)) {
      total += lvl.bestStars || 0;
    }
  }
  return total;
}

// La liste dépliée le reste quand on change d'élève
let showAllStudents = false;

export function renderHomeScreen(container, navigate) {
  const render = () => {
    const state = loadSave();
    const previewGrade = state.activeGrade || 'cm2';
    const previewSpecies = getMascotForGrade(state, previewGrade);
    const previewInfo = getMascotInfo(previewSpecies);
    const levelInfo = getLevelInfo(state.points || 0);
    const gradeLabel = (GRADE_CARDS.find((g) => g.id === previewGrade) || GRADE_CARDS.find((g) => g.id === 'cm2')).label;
    const questSummary = getDailyQuestsSummary(state);
    const availablePoints = getSpendablePoints(state);

    container.innerHTML = `
      <section class="home-hero home-hero-v2">
        <div class="hero-art">
          <span class="hero-spark hero-spark-1" aria-hidden="true">✨</span>
          <span class="hero-spark hero-spark-2" aria-hidden="true">⭐</span>
          <span class="hero-spark hero-spark-3" aria-hidden="true">📚</span>
          <div class="hero-mascot-frame">
            ${renderMascotSvg(state.mascot.equipped, 168, previewSpecies)}
          </div>
          <span class="hero-name-tag">${escapeHtml(previewInfo.icon)} ${escapeHtml(previewInfo.name)}</span>
        </div>

        <div class="home-hero-text">
          <h1 class="home-title">Cap sur la Rentrée !</h1>
          <p class="home-lead">
            Bonjour <strong>${escapeHtml(state.playerName)}</strong> ! Prêt à ouvrir ton cahier de vacances ?
          </p>

          <div class="hero-stats">
            <div class="hero-stat hero-stat-level">
              <div class="hero-stat-head">
                <span class="hero-stat-icon">${levelInfo.icon}</span>
                <div>
                  <small>Niveau ${levelInfo.level}</small>
                  <strong>${escapeHtml(levelInfo.title)}</strong>
                </div>
              </div>
              <div class="progress-track">
                <div class="progress-fill" style="width:${levelInfo.progressPct}%; background:linear-gradient(90deg, ${levelInfo.color}, #ff8a3d)"></div>
              </div>
              <small class="hero-stat-note">
                ${
                  levelInfo.nextLevel
                    ? `Encore ${levelInfo.pointsToNext} pts pour le niveau ${levelInfo.nextLevel} • ${escapeHtml(levelInfo.nextTitle)}`
                    : 'Niveau maximum atteint, quelle légende ! 👑'
                }
              </small>
            </div>
            <div class="hero-stat hero-stat-number">
              <span>🪙 Points disponibles</span>
              <strong>${availablePoints}</strong>
            </div>
            <div class="hero-stat hero-stat-number">
              <span>⭐ Étoiles</span>
              <strong>${state.stars || 0}</strong>
            </div>
          </div>
          <div class="home-quick-actions">
            <button type="button" class="btn-primary btn-sm" id="btn-continue-grade">Ouvrir ma classe de ${gradeLabel} →</button>
            <button type="button" class="btn-secondary btn-sm" data-open-quests>
              Quêtes et boutique
              <span class="pill pill-gold">${questSummary.completedCount}/${questSummary.totalCount}</span>
            </button>
          </div>
        </div>
      </section>

      <section class="home-quests-strip">
        <div class="home-quests-head">
          <div>
            <h2>🎯 Missions du jour</h2>
            <p>
              ${questSummary.claimableCount
                ? `${questSummary.claimableCount} récompense${questSummary.claimableCount > 1 ? 's' : ''} à récupérer !`
                : 'Termine des séries pour accomplir les missions et gagner des points.'}
            </p>
          </div>
          <button type="button" class="btn-primary btn-sm" data-open-quests>Voir les quêtes & la boutique →</button>
        </div>
        <div class="home-quests-list">
          ${questSummary.quests
            .map(
              (quest) => `
                <div class="home-quest-chip ${quest.claimable ? 'is-claimable' : ''} ${quest.claimed ? 'is-claimed' : ''}">
                  <span class="home-quest-chip-icon">${quest.icon}</span>
                  <span class="home-quest-chip-body">
                    <strong>${escapeHtml(quest.title)}</strong>
                    <span class="home-quest-chip-progress">
                      ${
                        quest.claimed
                          ? '✓ Récompense récupérée'
                          : quest.claimable
                            ? `🎁 +${quest.reward} pts à récupérer`
                            : `${quest.current}/${quest.target} • +${quest.reward} pts`
                      }
                    </span>
                  </span>
                </div>
              `
            )
            .join('')}
        </div>
      </section>

      <section class="students-section ${state.students.length <= 3 ? 'has-few' : 'has-many'}">
        <div class="section-heading">
          <div>
            <h2>🧑‍🎓 Les élèves</h2>
            <p>Choisis un élève ou crée un nouveau profil : chacun garde ses points, son niveau et ses récompenses.</p>
          </div>
          <button type="button" class="btn-teal btn-sm" id="btn-new-student">＋ Nouvel élève</button>
        </div>
        <div id="students-list" class="students-grid count-${Math.min(state.students.length, 4)} ${showAllStudents ? '' : 'is-collapsed'}">
          ${[...state.students]
            // L'élève actif en premier : il reste visible quand la liste est repliée
            .sort((a, b) => (b.id === state.activeStudentId) - (a.id === state.activeStudentId))
            .map((student, index) => {
              const lvl = getLevelInfo(student.points || 0);
              const active = student.id === state.activeStudentId;
              const studentGrade = (GRADE_CARDS.find((g) => g.id === student.grade) || GRADE_CARDS.find((g) => g.id === 'cm2')).label;
              return `
                <div
                  class="student-card ${active ? 'is-active' : ''} ${index >= 4 ? 'is-extra' : ''} ${index >= 2 ? 'is-extra-mobile' : ''}"
                  style="--student-color:${escapeHtml(student.color || '#ff8a3d')};"
                  data-student-card="${escapeHtml(student.id)}"
                  role="button"
                  tabindex="0"
                >
                  <div class="student-card-top">
                    <span class="student-avatar">${escapeHtml(student.avatar || '🦊')}</span>
                    <div class="student-meta">
                      <strong>${escapeHtml(student.name)}</strong>
                      <span class="student-grade-pill">${studentGrade}</span>
                    </div>
                    <button
                      type="button"
                      class="student-edit-btn"
                      data-edit-student="${escapeHtml(student.id)}"
                      title="Modifier le profil"
                      aria-label="Modifier ${escapeHtml(student.name)}"
                    >✏️</button>
                  </div>
                  <div class="student-level-row">
                    <span>${lvl.icon} Niv. ${lvl.level} • ${escapeHtml(lvl.title)}</span>
                    <strong>${student.points || 0} pts</strong>
                  </div>
                  <div class="progress-track">
                    <div class="progress-fill" style="width:${lvl.progressPct}%; background:linear-gradient(90deg, var(--student-color), ${lvl.color})"></div>
                  </div>
                  <div class="student-card-foot">
                    <span>⭐ ${student.stars || 0} étoile${(student.stars || 0) !== 1 ? 's' : ''}</span>
                    ${active ? '<span class="pill pill-teal">✓ Élève actif</span>' : '<span class="student-choose">Choisir →</span>'}
                  </div>
                </div>
              `;
            })
            .join('')}
          ${state.students.length <= 3 ? `
          <button type="button" class="student-card student-card-add" id="btn-new-student-card">
            <span class="student-add-icon">＋</span>
            <strong>Nouvel élève</strong>
            <small>Créer un profil avec son prénom et sa classe</small>
          </button>` : ''}
        </div>
        ${state.students.length > 2 ? `
        <button type="button" class="btn-ghost btn-sm students-toggle ${state.students.length <= 4 ? 'mobile-only' : ''}" aria-controls="students-list" aria-expanded="${showAllStudents}">
          ${showAllStudents ? 'Réduire la liste' : `Voir les ${state.students.length} élèves`}
        </button>` : ''}
      </section>

      <section>
        <div class="section-heading">
          <div>
            <h2>📚 Choisis ta classe et ta mascotte</h2>
            <p>Choisis une classe pour découvrir ses matières et ses jeux.</p>
          </div>
        </div>
        <div class="grid-cards grade-grid">
          ${GRADE_CARDS.map((g) => {
            const stars = countGradeStars(state, g.id);
            const maxStars = SUBJECT_COUNTS[g.id] * 3 * 3;
            const pct = Math.min(100, Math.round((stars / maxStars) * 100));
            const species = getMascotForGrade(state, g.id);
            const info = getMascotInfo(species);
            return `
              <div class="card card-interactive grade-card grade-card-${g.id}" role="button" tabindex="0" data-grade="${g.id}">
                <span class="grade-ribbon">${g.label}</span>
                <div class="grade-card-head">
                  <span class="grade-badge">${g.label}</span>
                  <span class="pill">${g.age}</span>
                </div>
                <p class="grade-desc">${g.desc}</p>

                <div class="grade-progress-row">
                  <div class="progress-track">
                    <div class="progress-fill" style="width:${pct}%"></div>
                  </div>
                  <span>${stars}/${maxStars} ⭐</span>
                </div>

                <div class="grade-mascot-picker" data-mascot-picker>
                  <small>Mascotte : <strong>${info.icon} ${info.name}</strong></small>
                  <div class="mascot-picker-row">
                    ${MASCOT_SPECIES.filter((m) => isItemUnlocked(state, m)).map(
                      (m) => `
                        <button
                          type="button"
                          class="mascot-chip ${species === m.id ? 'is-active' : ''}"
                          data-pick-grade="${g.id}"
                          data-pick-species="${m.id}"
                          title="Choisir ${m.name} pour le ${g.label}"
                          aria-label="Choisir ${m.name} pour le ${g.label}"
                        >
                          ${m.icon}
                        </button>
                      `
                    ).join('')}
                  </div>
                </div>

                <div class="grade-card-foot">
                  ${g.ready ? `<span class="pill pill-teal">Complet • ${SUBJECT_COUNTS[g.id]} matières</span>` : '<span class="pill">Bientôt</span>'}
                  <span class="grade-open">Ouvrir →</span>
                </div>
              </div>
            `;
          }).join('')}
          ${renderHomeStudio()}
        </div>
      </section>

      <section class="home-tips">
        <div class="home-tip"><span>1</span><strong>Choisis ta classe</strong><small>CE1, CE2, CM1, CM2 ou 6e</small></div>
        <div class="home-tip"><span>2</span><strong>Ouvre un cahier</strong><small>Choisis la matière à explorer</small></div>
        <div class="home-tip"><span>3</span><strong>Gagne des points</strong><small>Monte de niveau et débloque des trésors</small></div>
      </section>
    `;

    bindHomeStudio(container);
    mountBanners(container, navigate);
    welcomeNote(container.querySelector('.home-hero')).catch(() => {});
    // Premier lancement : on demande le prénom et la classe
    const save = loadSave();
    if (save.needsProfile && document.getElementById('modal-root').classList.contains('hidden')) {
      openStudentModal({
        student: save.students.find((s) => s.id === save.activeStudentId),
        welcome: true,
        onDone: render,
        showToast: (msg) => window.dispatchEvent(new CustomEvent('app-toast', { detail: msg }))
      });
    }

    const openCreate = () => {
      openStudentModal({
        onDone: render,
        showToast: (msg) => window.dispatchEvent(new CustomEvent('app-toast', { detail: msg }))
      });
    };
    container.querySelector('#btn-new-student').addEventListener('click', openCreate);
    container.querySelector('#btn-new-student-card')?.addEventListener('click', openCreate);
    container.querySelector('.students-toggle')?.addEventListener('click', (e) => {
      showAllStudents = !showAllStudents;
      container.querySelector('#students-list').classList.toggle('is-collapsed', !showAllStudents);
      e.currentTarget.setAttribute('aria-expanded', String(showAllStudents));
      e.currentTarget.textContent = showAllStudents ? 'Réduire la liste' : `Voir les ${state.students.length} élèves`;
    });
    container.querySelector('#btn-continue-grade').addEventListener('click', () => {
      navigate('hub', { grade: previewGrade });
    });
    container.querySelectorAll('[data-open-quests]').forEach((btn) => {
      btn.addEventListener('click', () => navigate('quests', { grade: previewGrade, from: 'home' }));
    });

    container.querySelectorAll('[data-student-card]').forEach((card) => {
      const activate = () => {
        const id = card.dataset.studentCard;
        if (id === loadSave().activeStudentId) return;
        switchStudent(id);
        render();
        [...container.querySelectorAll('[data-student-card]')].find((el) => el.dataset.studentCard === id)?.focus({ preventScroll: true });
      };
      card.addEventListener('click', (e) => {
        if (e.target.closest('[data-edit-student]')) return;
        activate();
      });
      card.addEventListener('keydown', (e) => {
        if (e.target.closest('[data-edit-student]')) return;
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          activate();
        }
      });
    });

    container.querySelectorAll('[data-edit-student]').forEach((btn) => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        const student = loadSave().students.find((s) => s.id === btn.dataset.editStudent);
        if (!student) return;
        openStudentModal({
          student,
          onDone: render,
          showToast: (msg) => window.dispatchEvent(new CustomEvent('app-toast', { detail: msg }))
        });
      });
    });

    container.querySelectorAll('[data-pick-species]').forEach((btn) => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        const current = loadSave();
        if (!current.mascot.byGrade) current.mascot.byGrade = {};
        current.mascot.byGrade[btn.dataset.pickGrade] = btn.dataset.pickSpecies;
        current.activeGrade = btn.dataset.pickGrade;
        const active = current.students.find((s) => s.id === current.activeStudentId);
        if (active) active.grade = btn.dataset.pickGrade;
        saveState(current);
        render();
        container.querySelector(`[data-pick-grade="${btn.dataset.pickGrade}"].is-active`)?.focus({ preventScroll: true });
      });
    });

    container.querySelectorAll('[data-grade]').forEach((card) => {
      const openGrade = () => {
        const grade = card.dataset.grade;
        const current = loadSave();
        current.activeGrade = grade;
        const active = current.students.find((s) => s.id === current.activeStudentId);
        if (active) active.grade = grade;
        saveState(current);
        navigate('hub', { grade });
      };
      card.addEventListener('click', openGrade);
      card.addEventListener('keydown', (e) => {
        if (e.target.closest('[data-mascot-picker]')) return;
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          openGrade();
        }
      });
    });
  };

  render();
}
