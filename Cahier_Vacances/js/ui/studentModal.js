import { requireParent } from './modalParent.js';
import {
  loadSave,
  createStudent,
  updateStudent,
  deleteStudent,
  saveState,
  STUDENT_AVATARS,
  STUDENT_COLORS
} from '../storage/saveManager.js';
import { escapeHtml } from './notebookDecor.js';

const GRADES = [
  { id: 'ce1', label: 'CE1' },
  { id: 'ce2', label: 'CE2' },
  { id: 'cm1', label: 'CM1' },
  { id: 'cm2', label: 'CM2' },
  { id: '6e', label: '6e' }
];

export function openStudentModal({ student = null, onDone, showToast, welcome = false }) {
  const modalRoot = document.getElementById('modal-root');
  const isEdit = Boolean(student);
  const state = loadSave();
  const initial = student || {
    name: '',
    grade: state.activeGrade || 'cm2',
    avatar: STUDENT_AVATARS[state.students.length % STUDENT_AVATARS.length],
    color: STUDENT_COLORS[state.students.length % STUDENT_COLORS.length]
  };
  let selectedAvatar = initial.avatar;
  let selectedColor = initial.color;
  let selectedGrade = initial.grade;
  let currentName = welcome ? '' : initial.name || '';

  const close = () => {
    if (welcome) {
      const save = loadSave();
      save.needsProfile = false;
      saveState(save);
    }
    modalRoot.classList.add('hidden');
    modalRoot.innerHTML = '';
  };

  const render = () => {
    modalRoot.innerHTML = `
      <div class="modal-card student-modal">
        <div class="student-modal-head">
          <div>
            <small>${welcome ? 'Avant de commencer' : isEdit ? 'Modifier le profil' : 'Nouveau profil'}</small>
            <h3>${welcome ? '👋 Qui fait le cahier ?' : isEdit ? '✏️ Modifier l’élève' : '🧑‍🎓 Créer un élève'}</h3>
          </div>
          <button type="button" class="btn-ghost btn-sm" id="student-modal-close" aria-label="Fermer">✕</button>
        </div>

        <label class="form-field">
          <span>Prénom de l’élève</span>
          <input id="student-name-input" class="input-field" type="text" maxlength="24" placeholder="Ex. : Léo" value="${escapeHtml(currentName)}" />
        </label>

        <div class="form-field">
          <span>Classe</span>
          <div class="grade-choice-row">
            ${GRADES.map(
              (g) => `
                <button type="button" class="choice-pill ${selectedGrade === g.id ? 'is-active' : ''}" data-modal-grade="${g.id}">
                  ${g.label}
                </button>
              `
            ).join('')}
          </div>
        </div>

        <div class="form-field">
          <span>Avatar</span>
          <div class="avatar-choice-row">
            ${STUDENT_AVATARS.map(
              (av) => `
                <button type="button" class="avatar-choice ${selectedAvatar === av ? 'is-active' : ''}" data-modal-avatar="${av}" aria-label="Avatar ${av}">
                  ${av}
                </button>
              `
            ).join('')}
          </div>
        </div>

        <div class="form-field">
          <span>Couleur préférée</span>
          <div class="color-choice-row">
            ${STUDENT_COLORS.map(
              (c) => `
                <button type="button" class="color-choice ${selectedColor === c ? 'is-active' : ''}" style="--swatch:${c}" data-modal-color="${c}" aria-label="Couleur ${c}"></button>
              `
            ).join('')}
          </div>
        </div>

        <div class="student-modal-foot">
          ${
            isEdit && !welcome && state.students.length > 1
              ? '<button type="button" class="btn-ghost btn-danger-text" id="student-delete-btn">🗑 Supprimer</button>'
              : '<span></span>'
          }
          <div class="student-modal-actions">
            <button type="button" class="btn-secondary" id="student-cancel-btn">${welcome ? 'Plus tard' : 'Annuler'}</button>
            <button type="button" class="btn-primary" id="student-save-btn">
              ${welcome ? 'C’est parti' : isEdit ? 'Enregistrer' : 'Créer l’élève'}
            </button>
          </div>
        </div>
      </div>
    `;

    modalRoot.querySelector('#student-modal-close').addEventListener('click', close);
    modalRoot.querySelector('#student-cancel-btn').addEventListener('click', close);

    modalRoot.querySelectorAll('[data-modal-grade]').forEach((btn) => {
      btn.addEventListener('click', () => {
        selectedGrade = btn.dataset.modalGrade;
        render();
      });
    });
    modalRoot.querySelectorAll('[data-modal-avatar]').forEach((btn) => {
      btn.addEventListener('click', () => {
        selectedAvatar = btn.dataset.modalAvatar;
        render();
      });
    });
    modalRoot.querySelectorAll('[data-modal-color]').forEach((btn) => {
      btn.addEventListener('click', () => {
        selectedColor = btn.dataset.modalColor;
        render();
      });
    });

    const save = () => {
      const nameInput = modalRoot.querySelector('#student-name-input');
      const name = nameInput.value.trim();
      currentName = nameInput.value;
      if (!name) {
        nameInput.classList.add('has-error');
        nameInput.focus();
        return;
      }
      if (isEdit) {
        updateStudent(student.id, {
          name,
          grade: selectedGrade,
          avatar: selectedAvatar,
          color: selectedColor
        });
        showToast?.(welcome ? `Bienvenue ${name} ! 🎉` : `Profil de ${name} mis à jour !`);
      } else {
        createStudent({
          name,
          grade: selectedGrade,
          avatar: selectedAvatar,
          color: selectedColor
        });
        showToast?.(`Bienvenue ${name} ! 🎉`);
      }
      close();
      onDone?.();
    };

    modalRoot.querySelector('#student-save-btn').addEventListener('click', save);
    const nameInput = modalRoot.querySelector('#student-name-input');
    nameInput.addEventListener('input', () => {
      currentName = nameInput.value;
      nameInput.classList.remove('has-error');
    });
    nameInput.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') {
        e.preventDefault();
        save();
      }
    });

    const deleteBtn = modalRoot.querySelector('#student-delete-btn');
    if (deleteBtn) {
      deleteBtn.addEventListener('click', () => requireParent(() => {
        if (confirm(`Supprimer le profil de ${student.name} et toute sa progression ?`)) {
          deleteStudent(student.id);
          showToast?.(`Profil de ${student.name} supprimé.`);
          close();
          onDone?.();
        }
      }, showToast));
    }

    nameInput.focus();
  };

  render();
  modalRoot.classList.remove('hidden');
}
