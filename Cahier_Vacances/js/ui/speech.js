/** Lit la consigne à voix haute avec la voix du navigateur. */
import { isEnglish, say as sayEnglish } from './english.js';

export const canSpeak = () => 'speechSynthesis' in window;

export function speakExercise(exo) {
  if (!canSpeak()) return;
  speechSynthesis.cancel();
  const say = (text, lang) => {
    if (lang === 'en-GB') return sayEnglish(text, { queue: true });
    const u = new SpeechSynthesisUtterance(text);
    u.lang = lang;
    u.rate = 0.9;
    speechSynthesis.speak(u);
  };
  const english = exo.subject === 'anglais' && /^(Que veut|Que r|\u00C9cris en chiffres)/.test(exo.question);
  // Les passages anglais entre guillemets sont lus avec l'accent anglais
  String(exo.question)
    .split(/(«[^»]*»)/)
    .filter((part) => part.trim())
    .forEach((part) => say(part.replace(/[\u00AB\u00BB_\u2026]/g, ' '), part.startsWith('\u00AB') && (english || (exo.subject === 'anglais' && isEnglish(part.slice(1, -1)))) ? 'en-GB' : 'fr-FR'));
}
