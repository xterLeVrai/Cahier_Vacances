/**
 * Questions tirées au hasard à chaque série (QCM et réponses à écrire).
 * Le niveau L va de 0 (CE2 facile) à 4 (CM2 difficile).
 */
import { MORE_MATHS, MORE_FRENCH, MORE_ENGLISH, MORE_SCIENCES, MORE_CIVICS } from './corpus.js';
import { NEW_BANK, ENGLISH_LISTENING, extraMakers } from './newSubjects.js';
import { dejaVue } from './doublons.js';

const int = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
const pick = (arr) => arr[int(0, arr.length - 1)];
const shuffle = (arr) => {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = int(0, i);
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
};
const fr = (v) => (Math.round(v * 1000) / 1000).toLocaleString('fr-FR');
const rows = (s) => s.split('|').map((r) => r.split(':'));

function qcm(question, good, wrong, explanation, hint, illustration) {
  const others = shuffle([...new Set(wrong.map(String))].filter((w) => w !== String(good))).slice(0, 3);
  const choices = shuffle([String(good), ...others]);
  return { type: 'qcm', question, choices, answerIndex: choices.indexOf(String(good)), explanation, hint, illustration };
}

function input(question, answers, explanation, hint, illustration) {
  const list = answers.map(String);
  // Accepte les grands nombres écrits avec ou sans espace
  const spaced = list.filter((a) => /^\d{4,}$/.test(a)).map((a) => a.replace(/\B(?=(\d{3})+$)/g, ' '));
  return { type: 'fill_blank', question, promptBefore: 'Réponse :', promptAfter: '', acceptedAnswers: [...list, ...spaced], caseSensitive: false, explanation, hint, illustration };
}

/* ---------- Mathématiques ---------- */
function number(question, value, explanation, hint, illustration = '🔢') {
  if (Math.random() < 0.5) return input(question, [fr(value).replace(/\s/g, ''), String(value)], explanation, hint, illustration);
  const gap = Number.isInteger(value) ? pick([1, 2, 10]) : 0.1;
  const wrong = [value + gap, value - gap, value + 2 * gap, value + 3 * gap].filter((v) => v >= 0).map(fr);
  return qcm(question, fr(value), wrong, explanation, hint, illustration);
}

const MATHS = [
  (L) => {
    const max = [80, 500, 2000, 10000, 50000][L];
    const a = int(Math.ceil(max / 10), max);
    const b = int(Math.ceil(max / 10), max);
    return number(`Calcule : ${fr(a)} + ${fr(b)}`, a + b, `${fr(a)} + ${fr(b)} = ${fr(a + b)}.`, 'Additionne les unités, puis les dizaines, puis les centaines.', '➕');
  },
  (L) => {
    const max = [80, 500, 2000, 10000, 50000][L];
    const a = int(Math.ceil(max / 2), max);
    const b = int(Math.ceil(max / 10), a - 1);
    return number(`Calcule : ${fr(a)} − ${fr(b)}`, a - b, `${fr(a)} − ${fr(b)} = ${fr(a - b)}.`, 'Tu peux vérifier avec une addition.', '➖');
  },
  (L) => {
    const a = int(2, [5, 9, 9, 12, 25][L]);
    const b = int(3, [10, 10, 12, 12, 16][L]);
    return number(`Combien font ${a} × ${b} ?`, a * b, `${a} × ${b} = ${a * b}.`, `C’est ${a} paquets de ${b}.`, '✖️');
  },
  (L) => {
    const d = int(2, [5, 9, 9, 12, 15][L]);
    const q = int(3, [10, 10, 25, 50, 120][L]);
    return number(`Partage ${d * q} en ${d} parts égales. Combien dans chaque part ?`, q, `${d * q} ÷ ${d} = ${q}.`, `Cherche : ${d} × ? = ${d * q}.`, '➗');
  },
  (L) => {
    const [big, small, factor] = pick([['mètres', 'centimètres', 100], ['kilomètres', 'mètres', 1000], ['kilogrammes', 'grammes', 1000], ['litres', 'centilitres', 100], ['heures', 'minutes', 60]]);
    const n = L >= 3 && factor !== 60 ? int(11, 99) / 10 : int(2, 12);
    return number(`Convertis : ${fr(n)} ${big} = combien de ${small} ?`, Math.round(n * factor), `1 ${big.slice(0, -1)} = ${factor} ${small}.`, `Multiplie par ${factor}.`, '📏');
  },
  (L) => {
    const w = int(3, 9 + L * 6);
    const h = int(2, 8 + L * 4);
    if (L >= 2 && Math.random() < 0.5) return number(`Un rectangle mesure ${w} cm sur ${h} cm. Quelle est son aire en cm² ?`, w * h, `Aire = ${w} × ${h} = ${w * h} cm².`, 'Aire du rectangle : longueur × largeur.', '🟦');
    return number(`Un rectangle mesure ${w} cm sur ${h} cm. Quel est son périmètre en cm ?`, 2 * (w + h), `Périmètre = 2 × (${w} + ${h}) = ${2 * (w + h)} cm.`, 'Fais le tour : on compte chaque côté.', '📐');
  },
  (L) => {
    const paid = pick(L < 2 ? [10, 20] : [20, 50, 100]);
    const price = int(2, paid - 1);
    const thing = pick(['un livre', 'un jeu', 'un ballon', 'un cerf-volant', 'une trousse', 'un puzzle']);
    return number(`Tu achètes ${thing} à ${price} € et tu paies avec ${paid} €. Combien te rend-on (en euros) ?`, paid - price, `${paid} − ${price} = ${paid - price} €.`, 'Compte à partir du prix jusqu’à la somme donnée.', '💶');
  },
  (L) => {
    const den = pick(L < 2 ? [2, 4] : [3, 4, 5, 8, 10]);
    const num = L >= 3 ? int(2, den - 1 || 1) : 1;
    const part = int(2, 6 + L * 4);
    const total = den * part;
    const thing = pick(['billes', 'cartes', 'coquillages', 'timbres', 'fraises']);
    return number(`Combien font ${num}/${den} de ${total} ${thing} ?`, num * part, `${total} ÷ ${den} = ${part}, puis ${part} × ${num} = ${num * part}.`, 'Partage d’abord, puis prends le bon nombre de parts.', '🍓');
  },
  (L) => {
    const h = int(7, 18);
    const m = pick([0, 5, 10, 15, 20, 30, 40, 45, 50]);
    const d = pick(L < 2 ? [15, 30, 60] : [25, 35, 45, 75, 95, 110]);
    const end = h * 60 + m + d;
    const f = (t) => `${Math.floor(t / 60)} h ${String(t % 60).padStart(2, '0')}`;
    return qcm(`Il est ${f(h * 60 + m)}. La balade dure ${d} minutes. À quelle heure se termine-t-elle ?`, f(end), [f(end + 10), f(end - 10), f(end + 60), f(end - 5)], `${f(h * 60 + m)} + ${d} min = ${f(end)}.`, 'Une heure vaut 60 minutes.', '⏱️');
  }
];

/* ---------- Français ---------- */
const VERBS = ['chanter', 'jouer', 'parler', 'regarder', 'sauter', 'danser', 'marcher', 'dessiner', 'porter', 'grimper', 'raconter', 'ramasser'];
const PRONOUNS = ['je', 'tu', 'il', 'nous', 'vous', 'elles'];
const TENSES = {
  présent: ['e', 'es', 'e', 'ons', 'ez', 'ent'],
  futur: ['erai', 'eras', 'era', 'erons', 'erez', 'eront'],
  imparfait: ['ais', 'ais', 'ait', 'ions', 'iez', 'aient']
};
function conjugation(L) {
  const verb = pick(VERBS);
  const tense = pick(L === 0 ? ['présent'] : L === 1 ? ['présent', 'futur'] : ['présent', 'futur', 'imparfait']);
  const p = int(0, 5);
  const stem = verb.slice(0, -2);
  const form = stem + TENSES[tense][p];
  const explanation = `Au ${tense}, « ${PRONOUNS[p]} » donne : ${PRONOUNS[p]} ${form}.`;
  const hint = 'Regarde bien le sujet pour choisir la terminaison.';
  const question = `Conjugue « ${verb} » au ${tense} avec « ${PRONOUNS[p]} » (écris seulement le verbe).`;
  if (Math.random() < 0.5) return input(question, [form, `${PRONOUNS[p]} ${form}`], explanation, hint, '✍️');
  return qcm(`« ${verb} » au ${tense} : ${PRONOUNS[p]} …`, form, TENSES[tense].concat(TENSES.présent).map((e) => stem + e), explanation, hint, '✍️');
}
const PLURALS = rows('chat:chats|école:écoles|cheval:chevaux|journal:journaux|bocal:bocaux|bal:bals|carnaval:carnavals|bijou:bijoux|caillou:cailloux|genou:genoux|hibou:hiboux|clou:clous|trou:trous|jeu:jeux|feu:feux|pneu:pneus|gâteau:gâteaux|bateau:bateaux|oiseau:oiseaux|nez:nez|souris:souris|voix:voix|travail:travaux|détail:détails');
const SYNONYMS = rows('content:joyeux|rapide:vif|calme:paisible|beau:joli|grand:immense|petit:minuscule|commencer:débuter|finir:terminer|peur:crainte|maison:demeure|bateau:navire|courageux:brave|difficile:ardu|drôle:comique|fatigué:épuisé|regarder:observer');
const ANTONYMS = rows('grand:petit|chaud:froid|rapide:lent|lourd:léger|monter:descendre|ouvrir:fermer|joyeux:triste|plein:vide|clair:sombre|ancien:récent|accepter:refuser|courageux:peureux|propre:sale|début:fin|gagner:perdre|dur:mou');
const wordPair = (list, question, note, illustration) => {
  const [a, b] = pick(list);
  return qcm(question(a), b, list.map((r) => r[1]), note(a, b), 'Essaie chaque mot dans une phrase.', illustration);
};
const FRENCH = [
  conjugation,
  conjugation,
  () => {
    const [s, p] = pick(PLURALS);
    const art = s === 'voix' || s === 'souris' ? 'une' : 'un';
    return input(`Écris au pluriel : ${s === 'école' ? 'une' : art} ${s} → des …`, [p, `des ${p}`], `Au pluriel : des ${p}.`, 'Attention aux mots en -al, -ou, -eu et -eau.', '👯');
  },
  () => wordPair(SYNONYMS, (a) => `Quel mot veut dire presque la même chose que « ${a} » ?`, (a, b) => `« ${a} » et « ${b} » sont synonymes.`, '🔁'),
  () => wordPair(ANTONYMS, (a) => `Quel est le contraire de « ${a} » ?`, (a, b) => `Le contraire de « ${a} » est « ${b} ».`, '↔️')
];

/* ---------- Anglais ---------- */
const VOCAB = [
  rows('rouge:red|bleu:blue|vert:green|jaune:yellow|noir:black|blanc:white|rose:pink|violet:purple|marron:brown|gris:grey'),
  rows('un chien:a dog|un chat:a cat|un cheval:a horse|un lapin:a rabbit|un oiseau:a bird|un poisson:a fish|une vache:a cow|un mouton:a sheep|un canard:a duck|une souris:a mouse'),
  rows('le pain:bread|le lait:milk|une pomme:an apple|le fromage:cheese|un œuf:an egg|le riz:rice|le poulet:chicken|une carotte:a carrot|l’eau:water|un gâteau:a cake'),
  rows('une trousse:a pencil case|un livre:a book|une règle:a ruler|une gomme:a rubber|un stylo:a pen|un cartable:a schoolbag|une chaise:a chair|une table:a table|des ciseaux:scissors|un cahier:an exercise book'),
  rows('la mère:mother|le père:father|la sœur:sister|le frère:brother|la grand-mère:grandmother|le grand-père:grandfather|la tante:aunt|l’oncle:uncle'),
  rows('lundi:Monday|mardi:Tuesday|mercredi:Wednesday|jeudi:Thursday|vendredi:Friday|samedi:Saturday|dimanche:Sunday'),
  rows('la tête:head|la main:hand|le pied:foot|le nez:nose|la bouche:mouth|l’œil:eye|l’oreille:ear|la jambe:leg|le bras:arm')
];
const UNITS = 'zero one two three four five six seven eight nine ten eleven twelve thirteen fourteen fifteen sixteen seventeen eighteen nineteen'.split(' ');
const TENS = ['', '', 'twenty', 'thirty', 'forty', 'fifty', 'sixty', 'seventy', 'eighty', 'ninety'];
const words = (n) => (n < 20 ? UNITS[n] : TENS[Math.floor(n / 10)] + (n % 10 ? `-${UNITS[n % 10]}` : ''));
function vocabulary(L) {
  const list = pick(VOCAB);
  const [f, e] = pick(list);
  const mode = int(0, L >= 2 ? 2 : 1);
  if (mode === 0) return qcm(`Comment dit-on « ${f} » en anglais ?`, e, list.map((r) => r[1]), `« ${f} » se dit « ${e} ».`, 'Dis les mots à voix haute.', '🇬🇧');
  if (mode === 1) return qcm(`Que veut dire « ${e} » ?`, f, list.map((r) => r[0]), `« ${e} » veut dire « ${f} ».`, 'Pense à une image pour chaque mot.', '🔎');
  return input(`Écris en anglais : « ${f} ».`, [e, e.replace(/^(a|an) /, '')], `« ${f} » s’écrit « ${e} ».`, `La réponse commence par « ${e[0]} ».`, '⌨️');
}
const ENGLISH = [
  vocabulary,
  vocabulary,
  vocabulary,
  (L) => {
    const n = int(1, [12, 20, 50, 99, 99][L]);
    if (Math.random() < 0.5) return input(`Écris en chiffres : « ${words(n)} ».`, [n], `« ${words(n)} » = ${n}.`, 'Compte dans ta tête en anglais.', '🔢');
    const other = [n + 1, n + 10, n - 1, n + 2, Number(String(n).split('').reverse().join('')), n - 2, n - 10, n - 11].filter((v) => v >= 0 && v < 100);
    return qcm(`Comment dit-on ${n} en anglais ?`, words(n), other.map(words), `${n} se dit « ${words(n)} ».`, 'Attention à « -teen » et « -ty ».', '🔢');
  }
];

/* ---------- Sciences, histoire et géographie ---------- */
const CAPITALS = rows('de la France:Paris|de l’Italie:Rome|de l’Espagne:Madrid|de l’Allemagne:Berlin|du Portugal:Lisbonne|de la Belgique:Bruxelles|du Royaume-Uni:Londres|de la Grèce:Athènes|de l’Autriche:Vienne|de l’Irlande:Dublin|de la Pologne:Varsovie|de la Suède:Stockholm|de la Norvège:Oslo|du Danemark:Copenhague');
const ANIMALS = rows('la baleine:un mammifère|la chauve-souris:un mammifère|le dauphin:un mammifère|le hérisson:un mammifère|le manchot:un oiseau|l’aigle:un oiseau|l’autruche:un oiseau|le requin:un poisson|la truite:un poisson|l’hippocampe:un poisson|le crocodile:un reptile|la tortue:un reptile|le lézard:un reptile|la grenouille:un amphibien|la salamandre:un amphibien|l’abeille:un insecte|la coccinelle:un insecte|la fourmi:un insecte');
const DATES = rows('la bataille d’Alésia:52 av. J.-C.|le couronnement de Charlemagne:800|le début du règne d’Hugues Capet:987|le premier voyage de Christophe Colomb vers l’Amérique:1492|la bataille de Marignan:1515|la prise de la Bastille:1789|le sacre de Napoléon Iᵉʳ:1804|le début de la Première Guerre mondiale:1914|l’armistice de la Première Guerre mondiale:1918|le début de la Seconde Guerre mondiale:1939|la fin de la Seconde Guerre mondiale:1945|le premier pas sur la Lune:1969');
const SCIENCES = [
  () => {
    const [c, v] = pick(CAPITALS);
    return qcm(`Quelle est la capitale ${c} ?`, v, CAPITALS.map((r) => r[1]), `La capitale ${c} est ${v}.`, 'Imagine la carte de l’Europe.', '🗺️');
  },
  () => {
    const [a, k] = pick(ANIMALS);
    return qcm(`À quel groupe appartient ${a} ?`, k, ANIMALS.map((r) => r[1]), `${a[0].toUpperCase()}${a.slice(1)} est ${k}.`, 'Poils, plumes, écailles ou peau nue ?', '🐾');
  },
  (L) => {
    const [e, d] = pick(L < 2 ? DATES.slice(5) : DATES);
    return qcm(`En quelle année situes-tu ${e} ?`, d, DATES.map((r) => r[1]), `${e[0].toUpperCase()}${e.slice(1)} : ${d}.`, 'Place les événements sur une frise.', '📜');
  },
  () => {
    const [a, b] = shuffle(DATES).slice(0, 2);
    const year = (d) => (d.includes('av.') ? -parseInt(d, 10) : parseInt(d, 10));
    const [first, last] = year(a[1]) < year(b[1]) ? [a, b] : [b, a];
    return qcm(`Qu’est-ce qui s’est passé en premier : ${a[0]} ou ${b[0]} ?`, first[0], [last[0]], `${first[0]} (${first[1]}) précède ${last[0]} (${last[1]}).`, 'Compare les deux dates.', '⏳');
  },
  () => {
    const t = pick([int(-30, -5), int(10, 80), int(110, 150)]);
    const state = t < 0 ? 'solide' : t < 100 ? 'liquide' : 'gazeux';
    return qcm(`Dans les conditions habituelles, à ${t} °C, dans quel état est l’eau pure ?`, state, ['solide', 'liquide', 'gazeux'], `L’eau gèle à 0 °C et bout à 100 °C : à ${t} °C elle est à l’état ${state}.`, 'Pense aux glaçons et à la casserole qui bout.', '💧');
  }
];

/* ---------- Éducation civique ---------- */
const NUMBERS = rows('les pompiers:18|la police:17|le SAMU (urgence médicale):15|les urgences partout en Europe:112|les urgences pour les personnes sourdes ou malentendantes:114|l’enfance en danger:119');
const GOOD_ACTS = rows('Un camarade est seul dans la cour.:Je lui propose de jouer|Tu trouves un portefeuille.:Je le remets à un adulte|Tu vois un début d’incendie.:Je préviens un adulte et j’appelle le 18|Quelqu’un se moque d’un élève.:Je le défends et j’en parle à un adulte|Tu n’es pas d’accord avec un ami.:J’explique mon avis calmement|Tu arrives à un passage piéton.:Je m’arrête et je regarde des deux côtés|Tu pars à vélo.:Je mets mon casque et je vérifie mes freins|Il fait nuit et tu es à vélo.:J’allume mes lumières et je porte un gilet visible|Tu as fini ta bouteille en plastique.:Je la mets dans le bac de tri|Tu te brosses les dents.:Je ferme le robinet pendant le brossage|Un inconnu en ligne demande ton adresse.:Je ne réponds pas et je préviens un adulte|Toute la classe veut choisir un jeu.:Nous votons|Tu as cassé quelque chose sans le vouloir.:Je le dis et je m’excuse|Une personne âgée cherche une place dans le bus.:Je lui laisse la mienne');
const BAD_ACTS = ['Je fais comme si je n’avais rien vu', 'Je me moque', 'Je garde ça pour moi sans rien dire', 'Je crie plus fort que les autres', 'Je fonce sans regarder', 'Je le jette par terre', 'Je donne tout ce qu’on me demande', 'Je m’en vais en courant'];
const STATEMENTS = rows('À vélo, le casque est obligatoire pour les enfants de moins de 12 ans.:Vrai|Un enfant de moins de 8 ans peut rouler à vélo sur le trottoir, au pas.:Vrai|On peut porter des écouteurs en roulant à vélo.:Faux|La nuit, des lumières sont obligatoires sur un vélo.:Vrai|Un piéton traverse quand le petit bonhomme est rouge.:Faux|À pied, on utilise le passage piéton quand il y en a un tout près.:Vrai|En voiture, la ceinture n’est utile que sur l’autoroute.:Faux|La devise de la République est « Liberté, Égalité, Fraternité ».:Vrai|La fête nationale française est le 14 juillet.:Vrai|Le drapeau français est bleu, blanc et vert.:Faux|Le maire est élu pour diriger la commune avec le conseil municipal.:Vrai|Les enfants peuvent voter à l’élection du président.:Faux|En France, on peut voter à partir de 18 ans.:Vrai|À l’école publique, tous les élèves sont accueillis, quelle que soit leur religion.:Vrai|Les filles et les garçons ont les mêmes droits.:Vrai|Seuls les adultes ont des droits.:Faux|La Convention des droits de l’enfant protège les enfants.:Vrai|On peut publier la photo d’un camarade sur Internet sans son accord.:Faux|Un mot de passe peut être partagé avec toute la classe.:Faux|Trier ses déchets aide à recycler.:Vrai|Les appels aux numéros d’urgence sont payants.:Faux|Se moquer de quelqu’un à plusieurs et souvent, c’est du harcèlement.:Vrai');
const CIVICS = [
  () => {
    const [s, v] = pick(STATEMENTS);
    return qcm(`Vrai ou faux ? ${s}`, v, ['Vrai', 'Faux'], `La bonne réponse est « ${v} ».`, 'Lis la phrase jusqu’au bout.', '🧐');
  },
  () => {
    const [who, n] = pick(NUMBERS);
    return qcm(`Quel numéro correspond à : ${who} ?`, n, NUMBERS.map((r) => r[1]), `Pour ${who}, on compose le ${n}.`, 'Ces numéros sont gratuits.', '🚨');
  },
  () => {
    const [situation, act] = pick(GOOD_ACTS);
    return qcm(`${situation} Que fais-tu ?`, act, BAD_ACTS, `Le bon réflexe : ${act.toLowerCase()}.`, 'Pense à ta sécurité et au respect des autres.', '🤝');
  },
  () => {
    const [situation, act] = pick(GOOD_ACTS);
    return qcm(`${situation} Que fais-tu ?`, act, BAD_ACTS, `Le bon réflexe : ${act.toLowerCase()}.`, 'Que dirais-tu à un plus petit que toi ?', '🚲');
  }
];

const BANK = {
  maths: [...MATHS, ...MORE_MATHS],
  francais: [...FRENCH, ...MORE_FRENCH],
  anglais: [...ENGLISH, ...MORE_ENGLISH, ...ENGLISH_LISTENING],
  ...NEW_BANK,
  sciences_hg: [...SCIENCES, ...MORE_SCIENCES],
  emc: [...CIVICS, ...MORE_CIVICS, ...extraMakers('emc', '🤝')]
};

// Identifiant court : l'historique de l'élève reste léger dans le navigateur
const hash = (s) => {
  let h = 5381;
  for (let i = 0; i < s.length; i++) h = ((h * 33) ^ s.charCodeAt(i)) >>> 0;
  return h.toString(36);
};

export function generateQuestions(grade, subject, difficulty, count = 60) {
  if (grade === '6e' || grade === 'ce1') return [];
  const L = ['ce2', 'cm1', 'cm2'].indexOf(grade) + ['facile', 'moyen', 'difficile'].indexOf(difficulty);
  const makers = BANK[subject] || [];
  const out = new Map();
  for (let i = 0; i < count * 8 && out.size < count && makers.length; i++) {
    const exo = makers[i % makers.length](L);
    if (!exo || dejaVue(exo, grade)) continue;
    // Même contenu dans un ordre différent = même question
    const content = JSON.stringify([exo.type, exo.question, exo.acceptedAnswers?.[0], exo.choices?.[exo.answerIndex], exo.pairs?.map((p) => p.left).sort(), exo.type === 'ordering' ? exo.items : exo.items?.map((i) => i.label).sort()]);
    const id = `dyn-${grade}-${subject}-${difficulty}-${hash(content + (exo.key || ''))}`;
    out.set(id, { ...exo, id, subject, difficulty });
  }
  return [...out.values()];
}
