/** Formulaire de contact sans serveur : le message part de la messagerie ou du compte GitHub de l'expéditeur. */
// Adresse assemblée ici pour limiter la collecte automatique par les robots
const ADDRESS = ['mickael.gerard', 'gmail.com'].join('@');
const ISSUES = 'https://github.com/xterLeVrai/Cahier_Vacances/issues/new';

const form = document.getElementById('contact-form');
const status = document.getElementById('contact-status');
const field = (id) => document.getElementById(id).value.trim();

function draft() {
  const name = field('contact-name');
  return {
    subject: `Cap sur la Rentrée — ${field('contact-subject')}`,
    body: `${field('contact-message')}\n\n${name ? `${name}\n` : ''}Version ${self.APP_VERSION}`
  };
}

form.addEventListener('submit', (event) => {
  event.preventDefault();
  if (!field('contact-message')) { status.textContent = 'Écrivez d’abord votre message.'; return; }
  const { subject, body } = draft();
  window.location.href = `mailto:${ADDRESS}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  status.textContent = 'Votre messagerie doit s’ouvrir : il reste à envoyer le courriel.';
});

document.getElementById('contact-github').addEventListener('click', () => {
  if (!form.reportValidity()) return;
  const { subject, body } = draft();
  window.open(`${ISSUES}?title=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`, '_blank', 'noopener');
});

document.getElementById('contact-copy').addEventListener('click', async () => {
  const { subject, body } = draft();
  try {
    await navigator.clipboard.writeText(`À : ${ADDRESS}\nObjet : ${subject}\n\n${body}`);
    status.textContent = 'Copié. Collez-le dans un nouveau courriel.';
  } catch {
    status.textContent = `Copie impossible. Écrivez à ${ADDRESS}.`;
  }
});
