import { atelierLessons } from '../engine/lessons.js';
import { lessonItem, bindLessonAudio } from './lessonView.js';
// Coin poésie : lire, écouter, apprendre par cœur, jouer avec les vers et les rimes.
import { POEM_TEXTS } from '../engine/poemTexts.js';
import { shell, quiz, ordering, shuffle, rand, reward, say } from './discoverKit.js';
import { sfx } from './soundManager.js';
import { canSpeak } from './speech.js';
import { escapeHtml } from './notebookDecor.js';

// Pour chaque poème : un emoji, des paires de vers qui riment (rang du vers), des questions de compréhension.
const EXTRA = {
  cigale: { icon: '🐜', rhymes: [[2, 3], [4, 5], [6, 7], [8, 9], [12, 13]], quiz: [
    ['Qu’a fait la cigale pendant l’été ?', 'Elle a chanté', ['Elle a rempli son grenier', 'Elle a dormi'], '« La cigale, ayant chanté tout l’été ».'],
    ['Que demande-t-elle à la fourmi ?', 'Quelques grains à lui prêter', ['Une chanson', 'Un toit pour dormir'], 'Elle promet de les rendre avec intérêt.'],
    ['La fourmi accepte-t-elle ?', 'Non', ['Oui, avec joie', 'Oui, contre une chanson'], '« La fourmi n’est pas prêteuse ».']] },
  corbeau: { icon: '🧀', rhymes: [[0, 2], [1, 3], [4, 5], [6, 7], [10, 11], [16, 17]], quiz: [
    ['Que tient le corbeau dans son bec ?', 'Un fromage', ['Une noix', 'Un ver'], 'C’est ce qui attire le renard.'],
    ['Pourquoi le renard fait-il des compliments ?', 'Pour obtenir le fromage', ['Parce qu’il aime le chant', 'Pour devenir son ami'], 'C’est de la flatterie : des compliments intéressés.'],
    ['Que se passe-t-il quand le corbeau ouvre le bec ?', 'Le fromage tombe', ['Le renard s’enfuit', 'Il chante très bien'], 'Le renard s’en saisit.']] },
  lievre: { icon: '🐢', rhymes: [[1, 3], [4, 5], [8, 9], [28, 30], [31, 34]], quiz: [
    ['Qui arrive en premier ?', 'La tortue', ['Le lièvre', 'Ils arrivent ensemble'], 'Elle est partie à l’heure et ne s’est pas arrêtée.'],
    ['Pourquoi le lièvre perd-il ?', 'Il est parti trop tard', ['Il s’est blessé', 'Il s’est trompé de chemin'], 'Il a brouté, dormi et écouté le vent.'],
    ['Quelle est la leçon de la fable ?', 'Il faut partir à temps', ['Il faut courir très vite', 'Il ne faut jamais parier'], '« Rien ne sert de courir ; il faut partir à point ».']] },
  demain: { icon: '🌅', rhymes: [[0, 2], [1, 3], [4, 6], [5, 7], [9, 11]], quiz: [
    ['Quand le poète partira-t-il ?', 'Demain, au lever du jour', ['Ce soir', 'Dans un an'], 'L’aube est le moment où le jour se lève.'],
    ['Que pose-t-il à la fin du voyage ?', 'Un bouquet sur une tombe', ['Une lettre sur une table', 'Son sac sur un banc'], 'Le poète va se recueillir sur la tombe d’une personne aimée : Victor Hugo pensait à sa fille Léopoldine.'],
    ['Comment marche-t-il ?', 'Perdu dans ses pensées', ['En chantant', 'En courant'], '« Les yeux fixés sur mes pensées ».']] },
  ciel: { icon: '🌳', rhymes: [[1, 3], [5, 7], [9, 11], [13, 15]], quiz: [
    ['De quelle couleur est le ciel ?', 'Bleu', ['Gris', 'Rouge'], '« Si bleu, si calme ».'],
    ['Qu’entend-on dans le ciel ?', 'Une cloche', ['Un avion', 'Le tonnerre'], '« La cloche… doucement tinte ».'],
    ['D’où vient la « paisible rumeur » ?', 'De la ville', ['De la mer', 'De la forêt'], 'Le poète écrit ce poème alors qu’il est enfermé, loin de cette ville.']] },
  automne: { icon: '🍂', rhymes: [[0, 1], [3, 4], [2, 5], [9, 10], [12, 13], [14, 17]], quiz: [
    ['Quelle saison est évoquée ?', 'L’automne', ['Le printemps', 'L’été'], 'Le titre le dit.'],
    ['Comment se sent le poète ?', 'Triste', ['Joyeux', 'En colère'], 'Il se souvient et il pleure.'],
    ['À quoi se compare-t-il à la fin ?', 'À une feuille morte', ['À un violon', 'À un oiseau'], 'Le vent l’emporte « deçà, delà ».']] },
  allee: { icon: '🌷', rhymes: [[0, 2], [1, 3], [4, 6], [5, 7], [9, 11]], quiz: [
    ['Qui passe dans l’allée ?', 'Une jeune fille', ['Un vieux monsieur', 'Un chien'], 'C’est le premier vers.'],
    ['À quoi est-elle comparée ?', 'À un oiseau', ['À un arbre', 'À un nuage'], '« Vive et preste comme un oiseau ».'],
    ['Que tient-elle à la main ?', 'Une fleur', ['Un livre', 'Un ballon'], '« À la main une fleur qui brille ».']] },
  printemps: { icon: '🌼', rhymes: [[0, 2], [1, 3], [5, 7], [8, 10], [12, 14], [13, 15], [21, 23], [25, 27], [29, 31]], quiz: [
    ['Quel mois prépare le printemps ?', 'Mars', ['Juin', 'Décembre'], '« Mars qui rit, malgré les averses ».'],
    ['Comment est représenté le mois de mars ?', 'Comme une personne qui travaille en secret', ['Comme un animal endormi', 'Comme une machine'], 'Donner des gestes humains à une chose s’appelle une personnification.'],
    ['Quelle fleur a des « grelots d’argent » ?', 'Le muguet', ['La rose', 'La violette'], 'Ses petites clochettes blanches ressemblent à des grelots.']] }
};

const lines = (poem) => poem.stanzas.flat();
const lastWord = (line) => (line.match(/[\p{L}’'-]+(?=[^\p{L}]*$)/u) || [''])[0];
const ALL_ENDS = POEM_TEXTS.flatMap((p) => EXTRA[p.id].rhymes.map(([, b]) => lastWord(lines(p)[b]).toLowerCase()));

function readTab(body, poem) {
  let speaking = false;
  body.innerHTML = `
    <p class="poem-author">${escapeHtml(poem.author)}</p>
    <div class="map-chips">${canSpeak() ? '<button type="button" class="poem-listen">🔊 Écouter</button>' : ''}</div>
    <div class="poem">${poem.stanzas.map((s) => `<p>${s.map((l) => `<span>${escapeHtml(l)}</span>`).join('')}</p>`).join('')}</div>
    <p class="poem-source">Texte du domaine public, repris de <a href="${poem.source}" target="_blank" rel="noopener">Wikisource</a>.</p>`;
  const button = body.querySelector('.poem-listen');
  const spans = [...body.querySelectorAll('.poem span')];
  const stop = () => {
    speaking = false;
    speechSynthesis.cancel();
    spans.forEach((s) => s.classList.remove('is-read'));
    button.textContent = '🔊 Écouter';
  };
  button?.addEventListener('click', () => {
    if (speaking) return stop();
    speechSynthesis.cancel();
    speaking = true;
    button.textContent = '⏹️ Arrêter';
    const voice = speechSynthesis.getVoices().find((v) => v.lang.startsWith('fr') && v.localService);
    const next = (i) => {
      spans.forEach((s, k) => s.classList.toggle('is-read', k === i));
      if (!body.isConnected || i >= spans.length) return stop();
      const u = new SpeechSynthesisUtterance(spans[i].textContent);
      u.lang = 'fr-FR';
      u.rate = 0.85;
      if (voice) u.voice = voice;
      u.onend = () => { if (speaking && spans[i].isConnected) next(i + 1); };
      spans[i].scrollIntoView({ block: 'nearest', behavior: 'smooth' });
      speechSynthesis.speak(u);
    };
    next(0);
  });
}

function heartTab(body, poem) {
  const LEVELS = [0.2, 0.45, 0.7, 1];
  let level = 0;
  let start = 0;
  const stanzas = poem.stanzas.flatMap((s) => (s.length > 8 ? Array.from({ length: Math.ceil(s.length / 6) }, (_, i) => s.slice(i * 6, i * 6 + 6)) : [s]));
  const draw = () => {
    const stanza = stanzas[start];
    body.innerHTML = `
      <p class="disc-question">Apprends ce passage (${start + 1} sur ${stanzas.length}). Récite-le à voix haute, puis touche un mot caché si tu es bloqué.</p>
      <div class="poem poem-heart"><p>${stanza.map((l) => `<span>${l.split(' ').map((w) => (/\p{L}{2,}/u.test(w) && Math.random() < LEVELS[level] ? `<button type="button" class="poem-hidden" aria-label="Mot caché">${escapeHtml(w)}</button>` : escapeHtml(w))).join(' ')}</span>`).join('')}</p></div>
      <div class="map-chips">
        <button type="button" data-act="harder" ${level === LEVELS.length - 1 ? 'disabled' : ''}>🙈 Cacher plus de mots</button>
        <button type="button" data-act="all">👀 Tout revoir</button>
        <button type="button" data-act="next">Passage suivant →</button>
      </div>`;
    body.querySelectorAll('.poem-hidden').forEach((b) => b.addEventListener('click', () => { b.classList.add('is-shown'); sfx('flip'); }));
    body.querySelector('[data-act="harder"]').addEventListener('click', () => { level++; draw(); });
    body.querySelector('[data-act="all"]').addEventListener('click', () => body.querySelectorAll('.poem-hidden').forEach((b) => b.classList.add('is-shown')));
    body.querySelector('[data-act="next"]').addEventListener('click', () => { if (level === LEVELS.length - 1) reward(body, 4); start = (start + 1) % stanzas.length; level = 0; draw(); });
  };
  draw();
}

function orderTab(body, poem) {
  const all = lines(poem);
  const from = rand(0, Math.max(0, Math.floor((all.length - 4) / 4))) * 4;
  ordering(body, { prompt: 'Remets les vers dans l’ordre du poème.', items: all.slice(from, from + 4), done: 'Bravo, les vers sont revenus à leur place.' });
}

function rhymeTab(body, poem) {
  const all = lines(poem);
  quiz(body, EXTRA[poem.id].rhymes.map(([a, b]) => {
    const good = lastWord(all[b]);
    const wrong = shuffle(ALL_ENDS.filter((w) => w.slice(-2) !== good.toLowerCase().slice(-2))).slice(0, 2);
    const at = all[b].lastIndexOf(good);
    return [`« ${all[a]} »\n« ${all[b].slice(0, at)}……${all[b].slice(at + good.length)} »`, good, wrong, `« ${lastWord(all[a])} » et « ${good} » riment.`];
  }), 5);
}

/* ---------- Fabrique ton poème : quatre vers, rimes deux par deux ---------- */
const WORKSHOP = [
  [['Dans mon jardin pousse un grand chêne,', 'Sur le chemin chante une fontaine,'], ['Un écureuil y cache ses graines,', 'Une grenouille y prend sa semaine,']],
  [['Le vent léger fait danser les fleurs,', 'Le soir tranquille peint ses couleurs,'], ['Et moi je ris de tout mon cœur.', 'Et les abeilles chantent en chœur.']],
  [['La lune monte au-dessus des toits,', 'La neige tombe au fond des bois,'], ['Mon chat s’endort tout près de moi.', 'Un hibou dit : « Devine quoi ? »']]
];

function workshopTab(body) {
  const chosen = [];
  const rows = WORKSHOP.flatMap((pair) => pair);
  const draw = () => {
    body.innerHTML = `
      <p class="disc-question">${chosen.length < rows.length ? `Choisis le vers ${chosen.length + 1}.` : 'Voici ton poème. Lis-le à voix haute.'}</p>
      <div class="poem"><p>${chosen.map((l) => `<span>${escapeHtml(l)}</span>`).join('')}</p></div>
      <div class="disc-choices disc-column">${chosen.length < rows.length ? rows[chosen.length].map((l) => `<button type="button" class="disc-choice">${escapeHtml(l)}</button>`).join('') : ''}</div>
      <div class="map-chips">${chosen.length ? '<button type="button" data-act="undo">↩️ Enlever le dernier</button><button type="button" data-act="reset">Recommencer</button>' : ''}</div>`;
    body.querySelectorAll('.disc-choice').forEach((b) => b.addEventListener('click', () => { chosen.push(b.textContent); sfx('pop'); if (chosen.length === rows.length) reward(body, 4); draw(); }));
    body.querySelector('[data-act="undo"]')?.addEventListener('click', () => { chosen.pop(); draw(); });
    body.querySelector('[data-act="reset"]')?.addEventListener('click', () => { chosen.length = 0; draw(); });
  };
  draw();
}

const WORDS_QUIZ = [
  ['Une ligne d’un poème s’appelle…', 'un vers', ['une strophe', 'une rime'], 'Attention : on écrit « vers », même au singulier.'],
  ['Un groupe de vers séparé des autres s’appelle…', 'une strophe', ['un paragraphe', 'un refrain'], 'Un poème a souvent plusieurs strophes.'],
  ['Deux vers qui finissent par le même son…', 'riment', ['se répètent', 'se suivent'], 'Par exemple : « toit » et « voit ».'],
  ['Quel mot rime avec « bateau » ?', 'château', ['bateleur', 'tasse'], 'On entend le son « o » à la fin.'],
  ['Quel mot rime avec « lumière » ?', 'rivière', ['lundi', 'lueur'], 'Les deux finissent par le son « ière ».'],
  ['Une strophe de quatre vers s’appelle…', 'un quatrain', ['un tercet', 'un sonnet'], 'Trois vers forment un tercet.'],
  ['Comparer « comme un oiseau » est…', 'une comparaison', ['une rime', 'un titre'], 'Le mot « comme » l’annonce.'],
  ['Une fable se termine souvent par…', 'une morale', ['une recette', 'une devinette'], 'La morale est la leçon de l’histoire.']
];

export function renderPoetryScreen(container, params, navigate) {
  const poem = POEM_TEXTS.find((p) => p.id === params.poem);
  if (poem) {
    shell(container, {
      icon: EXTRA[poem.id].icon,
      title: poem.title,
      backLabel: '← Tous les poèmes',
      onBack: () => navigate('poetry', { grade: params.grade }),
      tabs: [
        { label: '📖 Lire', render: (b) => readTab(b, poem) },
        { label: '💛 Par cœur', render: (b) => heartTab(b, poem) },
        { label: '🧩 Vers mélangés', render: (b) => orderTab(b, poem) },
        { label: '🔔 La rime', render: (b) => rhymeTab(b, poem) },
        { label: '💬 Comprendre', render: (b) => quiz(b, EXTRA[poem.id].quiz, 3) }
      ]
    });
    return;
  }
  shell(container, {
    icon: '🪶',
    title: 'Le coin poésie',
    onBack: () => navigate('hub', { grade: params.grade }),
    tabs: [
      {
        label: '📚 Les poèmes',
        render: (body) => {
          body.innerHTML = `<div class="disc-tiles">${POEM_TEXTS.map((p) => `<button type="button" class="disc-tile" data-poem="${p.id}"><span aria-hidden="true">${EXTRA[p.id].icon}</span><strong>${escapeHtml(p.title)}</strong><small>${escapeHtml(p.author)}</small></button>`).join('')}</div>`;
          body.querySelectorAll('[data-poem]').forEach((b) => b.addEventListener('click', () => navigate('poetry', { grade: params.grade, poem: b.dataset.poem })));
        }
      },
      { label: '✍️ Fabrique ton poème', render: workshopTab },
      { label: '📖 Leçons', render: (b) => { b.innerHTML = `<div class="lessons">${atelierLessons('poesie').map((l) => lessonItem(l)).join('')}</div>`; bindLessonAudio(b); } },
      { label: '🔤 Les mots de la poésie', render: (b) => quiz(b, WORDS_QUIZ) }
    ]
  });
}
