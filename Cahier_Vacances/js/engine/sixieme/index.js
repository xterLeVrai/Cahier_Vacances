/** 6e : ses propres cahiers, sans reprendre les exercices du CM2. */
import { fitsGrade } from '../programme.js';
import { MATHS, GEOMETRY } from './maths.js';
import { BANK } from './bank.js';
import { plusExercises } from '../bank/plus/index.js';
import { NEW_BANK } from '../newSubjects.js';

const SUBJECTS = [
  { id: 'francais', name: 'Français', icon: '📚' },
  { id: 'maths', name: 'Mathématiques', icon: '🧮' },
  { id: 'geometrie', name: 'Géométrie', icon: '📐' },
  { id: 'histoire_geo', name: 'Histoire-Géographie', icon: '🗺️' },
  { id: 'sciences_hg', name: 'Sciences et technologie', icon: '🔬' },
  { id: 'anglais', name: 'Anglais', icon: '🇬🇧' },
  { id: 'emc', name: 'Éducation civique', icon: '⚖️' },
  { id: 'logique', name: 'Logique et codage', icon: '🧩' },
  { id: 'musique', name: 'Musique', icon: '🎵' },
  { id: 'arts', name: 'Arts', icon: '🎨' },
  { id: 'sante', name: 'Santé et sport', icon: '🍎' },
  { id: 'nature', name: 'Nature et jardin', icon: '🌻' }
];

// Écoutes musicales : instrument, hauteur, nombre de coups, air connu
function listening(difficulty, level, count = 16) {
  const seen = new Set();
  const out = [];
  for (let i = 0; out.length < count && i < count * 20; i++) {
    const exo = NEW_BANK.musique[i % 4](level);
    const { key, ...rest } = exo;
    const id = JSON.stringify([rest.question, key, rest.choices[rest.answerIndex], rest.audio?.notes]);
    if (!seen.has(id)) { seen.add(id); out.push(rest); }
  }
  return out;
}

const rand = (n) => Math.floor(Math.random() * n);
const shuffle = (list) => {
  const a = [...list];
  for (let i = a.length - 1; i > 0; i--) {
    const j = rand(i + 1);
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
};

const HINTS = [
  [/passé|imparfait|prétérit|yesterday|last /i, 'Repère d’abord à quel moment se passe l’action.'],
  [/complete|complète|choisis/i, 'Lis toute la phrase et cherche le mot qui commande l’accord (le sujet, par exemple).'],
  [/synonyme/i, 'Remplace le mot par chaque proposition : le sens doit rester le même.'],
  [/antonyme|contraire/i, 'Cherche le mot qui dit l’inverse.'],
  [/préfixe|racine|famille/i, 'Cherche un autre mot que tu connais construit de la même façon.'],
  [/sujet/i, 'Pose la question « Qui est-ce qui… ? » devant le verbe.'],
  [/classe du mot|est…$/i, 'Demande-toi si le mot peut changer, et ce qu’il précise.'],
  [/temps|conjug/i, 'Regarde la terminaison du verbe.'],
  [/comment dit-on|veut dire|signifie|demande…/i, 'Repère un mot que tu connais déjà dans les propositions.'],
  [/siècle|année|avant|quand|depuis/i, 'Situe d’abord la période sur la frise du temps.'],
  [/où |capitale|continent|océan|fleuve|pays|ville/i, 'Imagine la carte et cherche où se trouve le lieu.'],
  [/quel organe|corps|plante|animal|animaux/i, 'Pense à la fonction : à quoi cela sert-il ?'],
  [/énergie|circuit|électri|objet/i, 'Demande-toi ce qui fournit l’énergie et ce qui la transforme.'],
  [/eau|mélange|masse|température|matière/i, 'Imagine l’expérience : qu’observerais-tu ?'],
  [/que faire|il faut|demande son/i, 'Choisis ce qui protège les personnes et respecte leurs droits.'],
  [/qui |quel texte|république|loi|vote/i, 'Demande-toi qui décide, et pour qui.']
];
const hintFor = (question) => HINTS.find(([pattern]) => pattern.test(question))?.[1] || 'Élimine d’abord les réponses impossibles.';

const MATH_HINTS = [
  [/périmètre/i, 'Le périmètre, c’est la longueur du tour : additionne les côtés.'],
  [/aire/i, 'L’aire mesure la surface : pense à longueur × largeur.'],
  [/volume|litre|pavé|cube/i, 'Volume : longueur × largeur × hauteur, dans la même unité.'],
  [/angle|triangle/i, 'Les trois angles d’un triangle font 180° à eux trois.'],
  [/cercle|disque|rayon|diamètre/i, 'Le diamètre vaut deux fois le rayon.'],
  [/fraction|tiers|quart|\d\/\d/i, 'Mets les fractions au même dénominateur, ou dessine des parts.'],
  [/%|pour cent/i, '10 %, c’est diviser par 10 ; 50 %, c’est la moitié.'],
  [/virgule|décimal|\d,\d/i, 'Aligne les virgules, ou transforme en dixièmes et centièmes.'],
  [/symétr|axe|parall|perpendicul|droite|segment/i, 'Fais un petit dessin avec les points de l’énoncé.']
];
const mathHint = (question) => MATH_HINTS.find(([pattern]) => pattern.test(question))?.[1] || 'Fais un schéma ou pose le calcul.';

function fromLine(line, icon) {
  const parts = line.split('|');
  if (parts[0] === 'T') {
    const groups = parts.slice(2).map((g) => g.split(':'));
    const items = shuffle(groups.flatMap(([, words], k) => words.split(',').map((label) => ({ label, category: `c${k}` }))));
    return {
      type: 'sorting', question: parts[1], illustration: icon,
      instructions: 'Fais glisser (ou touche) chaque étiquette vers sa catégorie.',
      categories: groups.map(([label], k) => ({ id: `c${k}`, label, icon })),
      items: items.map((it, i) => ({ id: `i${i}`, ...it })),
      hint: 'Commence par les étiquettes dont tu es sûr.',
      explanation: groups.map(([label, words]) => `${label} : ${words.split(',').join(', ')}`).join('. ')
    };
  }
  if (parts[0] === 'O') {
    const items = parts[2].split(',');
    return {
      type: 'ordering', question: parts[1], items, illustration: icon,
      instructions: 'Fais glisser (ou touche) les étiquettes dans le bon ordre.',
      hint: 'Repère d’abord la première et la dernière.', explanation: `Le bon ordre : ${items.join(' → ')}`
    };
  }
  const [question, good, w1, w2, w3, explanation] = parts;
  const choices = shuffle([good, w1, w2, w3]);
  return { type: 'qcm', question, choices, answerIndex: choices.indexOf(good), explanation, hint: hintFor(question), illustration: icon };
}

function generated(makers, icon, count) {
  const seen = new Set();
  const out = [];
  for (let i = 0; out.length < count && i < count * 30; i++) {
    const [question, good, wrong, explanation] = makers[i % makers.length]();
    if (seen.has(question) || !fitsGrade({ subject: 'geometrie', question, choices: [good, ...wrong], explanation }, '6e')) continue;
    seen.add(question);
    const choices = shuffle([good, ...shuffle(wrong).slice(0, 3)]);
    out.push({ type: 'qcm', question, choices, answerIndex: choices.indexOf(good), explanation, hint: mathHint(question), illustration: icon });
  }
  return out;
}

export function buildSixieme() {
  const exercises = SUBJECTS.flatMap((subject) => ['facile', 'moyen', 'difficile'].flatMap((difficulty) => {
    const list = subject.id === 'maths' ? generated(MATHS[difficulty], '🧮', 90)
      : subject.id === 'geometrie' ? generated(GEOMETRY[difficulty], '📐', 60)
        : subject.id === 'musique' ? listening(difficulty, ['facile', 'moyen', 'difficile'].indexOf(difficulty) + 2)
          : (BANK[subject.id]?.[difficulty].trim().split('\n') || []).map((line) => fromLine(line, subject.icon));
    return list.map((exo, i) => ({ id: `6e-${subject.id}-${difficulty}-${i + 1}`, subject: subject.id, difficulty, ...exo }));
  }));
  return { grade: '6e', label: '6e', description: 'Pour entrer au collège', subjects: SUBJECTS.map((s) => ({ ...s })), exercises: [...exercises, ...plusExercises('6e')] };
}
