/** Affichage des leçons, commun aux cahiers et aux ateliers. */
import { escapeHtml } from './notebookDecor.js';
import { FIGURES } from './lessonFigures.js';
import { frenchVoice } from './speech.js';

export function lessonItem(l, { extra = '', listen = true } = {}) {
  return `<details class="lesson">
      <summary>${escapeHtml(l.title)}</summary>
      <ul>${l.points.map((p) => `<li>${escapeHtml(p)}</li>`).join('')}</ul>
      ${FIGURES[l.title] || ''}
      ${extra}
      <p class="lesson-example"><strong>Exemple :</strong> ${escapeHtml(l.example)}</p>
      <p class="lesson-tip"><strong>💡 Astuce :</strong> ${escapeHtml(l.tip)}</p>
      <details class="lesson-check"><summary>🤔 ${escapeHtml(l.question)}</summary><p>✅ ${escapeHtml(l.answer)}</p></details>
      ${listen && window.speechSynthesis ? '<button type="button" class="btn-ghost btn-sm lesson-read">🔊 Écouter</button>' : ''}
    </details>`;
}

export function bindLessonAudio(container) {
  container.querySelectorAll('.lesson-read').forEach((btn) => btn.addEventListener('click', () => {
    // La question de vérification n'est pas lue : la réponse reste à trouver
    const parts = btn.closest('.lesson').querySelectorAll(':scope > summary, :scope > ul li, :scope > p');
    window.speechSynthesis.cancel();
    const speech = new SpeechSynthesisUtterance([...parts].map((el) => el.textContent.replace('💡 ', '')).join('. '));
    speech.lang = 'fr-FR';
    speech.rate = 0.95;
    const voice = frenchVoice();
    if (voice) speech.voice = voice;
    window.speechSynthesis.speak(speech);
  }));
}