/** Lit la consigne à voix haute avec la voix du navigateur. */
import { isEnglish, say as sayEnglish } from './english.js';

export const canSpeak = () => 'speechSynthesis' in window;

export function speakExercise(exo, zone) {
  if (!canSpeak()) return;
  speechSynthesis.cancel();
  const say = (text, lang) => {
    if (lang === 'en-GB') return sayEnglish(text, { queue: true });
    const u = new SpeechSynthesisUtterance(text);
    u.lang = lang;
    u.rate = 0.9;
    // Voix installée sur l'appareil de préférence : rien n'est envoyé en ligne
    const local = speechSynthesis.getVoices().find((v) => v.lang.startsWith('fr') && v.localService);
    if (local) u.voice = local;
    speechSynthesis.speak(u);
  };
  const english = exo.subject === 'anglais' && /^(Que veut|Que r|\u00C9cris en chiffres)/.test(exo.question);
  // Les passages anglais entre guillemets sont lus avec l'accent anglais
  String(exo.question)
    .split(/(«[^»]*»)/)
    .filter((part) => part.trim())
    .forEach((part) => say(part.replace(/[\u00AB\u00BB_\u2026]/g, ' '), part.startsWith('\u00AB') && (english || (exo.subject === 'anglais' && isEnglish(part.slice(1, -1)))) ? 'en-GB' : 'fr-FR'));
  if (!zone) return;
  // Puis les consignes et les réponses proposées
  const clean = (t) => t.replace(/[\p{Extended_Pictographic}\uFE0F]/gu, ' ').replace(/\s+/g, ' ').trim();
  zone.querySelectorAll('.exercise-instructions, .choice-text, button:not(.choice-btn):not([data-validate])').forEach((el) => {
    const text = clean(el.textContent);
    if (!text) return;
    const answer = el.classList.contains('choice-text') ? `Réponse ${el.previousElementSibling?.textContent || ''} : ` : '';
    if (answer && exo.subject === 'anglais' && isEnglish(text)) {
      say(answer, 'fr-FR');
      say(text, 'en-GB');
    } else say(answer + text, 'fr-FR');
  });
}
