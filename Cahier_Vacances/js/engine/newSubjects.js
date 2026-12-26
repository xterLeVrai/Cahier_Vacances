/** Logique & codage, Musique, Arts, Santé & sport, Nature & jardin, et écoute en anglais. */
import { VOCAB } from './englishVocab.js';
import { EXTRA_FACTS, EXTRA_SORTS, EXTRA_MATCHES } from './extraFacts.js';

export const NEW_SUBJECTS = [
  { id: 'logique', name: 'Logique et codage', icon: '🧩' },
  { id: 'musique', name: 'Musique', icon: '🎵' },
  { id: 'arts', name: 'Arts', icon: '🎨' },
  { id: 'sante', name: 'Santé et sport', icon: '🍎' },
  { id: 'nature', name: 'Nature et jardin', icon: '🌻' }
];

const int = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
const pick = (a) => a[int(0, a.length - 1)];
const shuffle = (arr) => {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = int(0, i);
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
};
const sample = (a, n) => shuffle(a).slice(0, n);
const rows = (s) => s.split('|').map((r) => r.split(';'));

function qcm(question, good, pool, explanation, hint, illustration, extra = {}) {
  const wrong = sample([...new Set(pool.map(String))].filter((x) => x !== String(good)), 3);
  const choices = shuffle([String(good), ...wrong]);
  return { type: 'qcm', question, choices, answerIndex: choices.indexOf(String(good)), explanation, hint, illustration, ...extra };
}
const matching = (question, list, explanation, illustration) => ({
  type: 'matching', question, illustration, explanation, hint: 'Commence par les paires dont tu es sûr.',
  pairs: list.map(([left, right], i) => ({ id: `p${i + 1}`, left, right }))
});
const sorting = (question, groups, n, explanation, illustration) => {
  const items = shuffle(groups.flatMap(([, , list], k) => sample(list.split(' '), n).map((t) => ({ label: t.replace(/_/g, ' '), category: `c${k}` }))));
  return {
    type: 'sorting', question, illustration, explanation,
    hint: 'Commence par les étiquettes dont tu es sûr.',
    instructions: 'Fais glisser (ou touche) chaque étiquette vers sa catégorie.',
    categories: groups.map(([label, icon], k) => ({ id: `c${k}`, label, icon })),
    items: items.map((it, i) => ({ id: `i${i}`, ...it }))
  };
};
const ordering = (question, items, illustration) => ({
  type: 'ordering', question, items, illustration,
  instructions: 'Fais glisser (ou touche) les étiquettes dans le bon ordre.',
  hint: 'Repère d’abord la première et la dernière.', explanation: `Le bon ordre : ${items.join(' → ')}`
});

/** Fabrique des questions à partir d'une liste « question;bonne réponse;explication » par palier. */
const facts = (tiers, illustration) => (L) => {
  const list = tiers.slice(0, L + 1).flatMap(rows);
  const [q, good, expl, ...wrong] = pick(tiers.length > L ? rows(tiers[L]).concat(list) : list);
  return qcm(q, good, wrong, expl, 'Réfléchis bien avant de cliquer.', illustration);
};

/* ---------- Logique et codage ---------- */
const PATTERNS = ['🔴', '🔵', '🟢', '🟡', '⭐', '🌙', '🍀', '🐞'];
const LOGIC = [
  (L) => {
    const step = int(L < 2 ? 2 : 3, [3, 5, 9, 12, 25][L]);
    const start = int(1, [10, 20, 50, 100, 200][L]);
    const down = L >= 2 && Math.random() < 0.4;
    const seq = [0, 1, 2, 3, 4].map((i) => (down ? start + step * (6 - i) : start + step * i));
    return { type: 'fill_blank', question: `Quel nombre vient ensuite ? ${seq.slice(0, 4).join(' – ')} – …`, promptBefore: 'Le suivant est', promptAfter: '', acceptedAnswers: [String(seq[4])], explanation: `On ${down ? 'enlève' : 'ajoute'} ${step} à chaque fois : ${seq[4]}.`, hint: 'Cherche l’écart entre deux nombres voisins.', illustration: '🔢' };
  },
  (L) => {
    const base = sample(PATTERNS, L < 2 ? 2 : 3);
    const unit = L >= 3 ? [base[0], base[0], base[1], base[2]] : L >= 1 ? [...base, base[0]] : base;
    const seq = Array.from({ length: unit.length * 2 + int(1, unit.length) }, (_, i) => unit[i % unit.length]);
    const good = unit[seq.length % unit.length];
    return qcm(`Complète la frise : ${seq.join(' ')} …`, good, [...base, ...sample(PATTERNS, 4)], `Le motif « ${unit.join('')} » se répète.`, 'Trouve le petit motif qui revient.', '🧵', { key: seq.join('') });
  },
  (L) => {
    if (L < 2) return null;
    const a = int(1, 4);
    const k = L >= 4 ? 3 : 2;
    const seq = [0, 1, 2, 3].map((i) => a * k ** i);
    return qcm(`Quel nombre continue la suite ${seq.join(', ')} ?`, seq[3] * k, [seq[3] + a, seq[3] * k + k, seq[3] + seq[2], seq[3] * k - a], `On multiplie par ${k} à chaque fois.`, 'Ce n’est pas une addition…', '🚀');
  },
  (L) => {
    const names = sample(['Léa', 'Tom', 'Inès', 'Hugo', 'Zoé', 'Adam', 'Lina', 'Noé'], L < 2 ? 3 : 4);
    const [adj, most, least] = pick([['grand(e)', 'la plus grande taille', 'la plus petite taille'], ['rapide', 'gagne la course', 'arrive en dernier'], ['âgé(e)', 'est la personne la plus âgée', 'est la personne la plus jeune']]);
    const clues = shuffle(names.slice(1).map((n, i) => `${names[i]} est plus ${adj.replace('(e)', ['Léa', 'Inès', 'Zoé', 'Lina'].includes(names[i]) ? 'e' : '')} ${/^[AEIOUÉ]/.test(n) ? 'qu’' : 'que '}${n}.`));
    const last = Math.random() < 0.5;
    const q = adj === 'grand(e)' ? `Qui a ${last ? least : most} ?` : `Qui ${last ? least : most} ?`;
    return qcm(`${clues.join(' ')} ${q}`, last ? names.at(-1) : names[0], names, `Dans l’ordre : ${names.join(' > ')}.`, 'Range les prénoms sur un brouillon.', '🕵️', { key: names.join() + last });
  },
  (L) => {
    const word = pick(['CHAT', 'LUNE', 'ROBOT', 'CODE', 'FUSEE', 'PIRATE', 'JARDIN', 'SOLEIL', 'DRAGON']);
    const k = L < 3 ? 1 : int(2, 3);
    const code = [...word].map((c) => String.fromCharCode(((c.charCodeAt(0) - 65 + k) % 26) + 65)).join('');
    return { type: 'fill_blank', question: `Message secret : chaque lettre a été avancée de ${k} dans l’alphabet (A devient ${String.fromCharCode(65 + k)}). Décode « ${code} ».`, promptBefore: 'Le mot est', promptAfter: '', acceptedAnswers: [word], explanation: `${code} → ${word}.`, hint: `Recule chaque lettre de ${k}.`, illustration: '🔐', key: code };
  },
  (L) => {
    const [theme, group, odd] = pick([
      ['des fruits', 'pomme poire cerise prune fraise kiwi', 'carotte poireau chou'],
      ['des nombres pairs', '2 4 8 12 16 20 34', '7 9 15 21'],
      ['des formes à 4 côtés', 'carré rectangle losange trapèze', 'triangle cercle hexagone'],
      ['des appareils électroniques', 'ordinateur tablette téléphone console', 'marteau râteau cuillère'],
      ['des multiples de 5', '10 15 25 40 55 70', '12 33 48']
    ]);
    const bad = pick(odd.split(' '));
    const shown = sample(group.split(' '), 3);
    const choices = shuffle([...shown, bad]);
    return { type: 'qcm', question: 'Trouve l’intrus !', choices, answerIndex: choices.indexOf(bad), explanation: `Les autres sont ${theme}.`, hint: 'Qu’ont en commun trois d’entre eux ?', illustration: '🔍', key: [...choices].sort().join() };
  },
  (L) => {
    const seq = pick([
      ['Recette de l’algorithme « se brosser les dents »', ['Prendre la brosse', 'Mettre le dentifrice', 'Brosser 2 minutes', 'Rincer', 'Ranger la brosse']],
      ['Algorithme « planter une graine »', ['Remplir le pot de terre', 'Faire un petit trou', 'Déposer la graine', 'Recouvrir de terre', 'Arroser']],
      ['Algorithme « traverser la rue »', ['S’arrêter au bord du trottoir', 'Regarder à gauche puis à droite', 'Vérifier que les voitures sont arrêtées', 'Traverser sans courir']],
      ['Algorithme « faire une tartine »', ['Couper une tranche de pain', 'Ouvrir le pot', 'Étaler la confiture', 'Refermer le pot', 'Déguster']]
    ]);
    return ordering(`${seq[0]} : remets les instructions dans l’ordre.`, seq[1], '🤖');
  },
  (L) => {
    if (L < 3) return null;
    const n = int(3, L >= 4 ? 31 : 15);
    return qcm(`En binaire, les cases valent 16, 8, 4, 2, 1. Quel nombre code ${n.toString(2).padStart(5, '0')} ?`, n, [n + 1, n - 1, n + 2, n + 4, n - 2], `On additionne les cases marquées 1 : ${n}.`, 'Additionne seulement les valeurs sous les 1.', '💾');
  }
];

/* ---------- Musique ---------- */
const INSTRUMENTS = { piano: '🎹 Piano', flute: '🪈 Flûte', violin: '🎻 Violon', guitar: '🎸 Guitare', bell: '🔔 Cloche', drum: '🥁 Tambour' };
const TUNES = {
  'Au clair de la lune': 'C4:1 C4:1 C4:1 D4:1 E4:2 D4:2 C4:1 E4:1 D4:1 D4:1 C4:3',
  'Frère Jacques': 'C4:1 D4:1 E4:1 C4:1 C4:1 D4:1 E4:1 C4:1 E4:1 F4:1 G4:2 E4:1 F4:1 G4:2',
  'Ah ! vous dirai-je, maman': 'C4:1 C4:1 G4:1 G4:1 A4:1 A4:1 G4:2 F4:1 F4:1 E4:1 E4:1 D4:1 D4:1 C4:2',
  'L’Hymne à la joie (Beethoven)': 'E4:1 E4:1 F4:1 G4:1 G4:1 F4:1 E4:1 D4:1 C4:1 C4:1 D4:1 E4:1 E4:1.5 D4:.5 D4:2',
  'Joyeux anniversaire': 'G4:.75 G4:.25 A4:1 G4:1 C5:1 B4:2 G4:.75 G4:.25 A4:1 G4:1 D5:1 C5:2'
};
const tune = (text, beat = 0.34) => {
  let t = 0;
  return text.split(' ').map((n) => {
    const [name, len] = n.split(':');
    const note = [name, +t.toFixed(3), +(Number(len) * beat).toFixed(3)];
    t += Number(len) * beat;
    return note;
  });
};
const SCALE = ['C4', 'D4', 'E4', 'F4', 'G4', 'A4', 'B4', 'C5'];
const LISTEN = 'Tu peux réécouter autant de fois que tu veux.';
const MUSIC = [
  (L) => {
    const keys = L < 2 ? ['flute', 'drum', 'bell', 'piano'] : Object.keys(INSTRUMENTS);
    const k = pick(keys);
    const notes = k === 'drum' ? [['C3', 0, 0.3], ['C3', 0.4, 0.3], ['C3', 0.8, 0.5]] : tune(pick(['C4:1 E4:1 G4:1 C5:2', 'G4:1 F4:1 E4:1 D4:1 C4:2', 'E4:1 G4:1 E4:1 C4:2']), 0.4);
    return qcm('Écoute : quel instrument joue ?', INSTRUMENTS[k], keys.map((x) => INSTRUMENTS[x]), `C’était : ${INSTRUMENTS[k]}.`, LISTEN, '👂', { audio: { instrument: k, notes }, key: k + notes.map((n) => n[0]).join('') });
  },
  (L) => {
    const gap = L < 2 ? int(4, 7) : L < 4 ? int(2, 4) : int(1, 2);
    const a = int(0, 7 - gap);
    const up = Math.random() < 0.5;
    const pair = up ? [SCALE[a], SCALE[a + gap]] : [SCALE[a + gap], SCALE[a]];
    const choices = ['⬆️ Plus aigu', '⬇️ Plus grave'];
    return { type: 'qcm', question: 'Écoute les deux sons : le second est-il plus aigu ou plus grave ?', choices, answerIndex: up ? 0 : 1, explanation: up ? 'Le son monte : il est plus aigu.' : 'Le son descend : il est plus grave.', hint: LISTEN, illustration: '🎼', audio: { instrument: pick(['piano', 'flute']), notes: [[pair[0], 0, 0.7], [pair[1], 0.9, 0.9]] }, key: pair.join() };
  },
  (L) => {
    const n = int(3, [5, 6, 8, 9, 11][L]);
    let t = 0;
    const notes = Array.from({ length: n }, () => {
      const at = t;
      t += L < 2 ? 0.55 : pick([0.25, 0.5]);
      return ['C3', +at.toFixed(2), 0.22];
    });
    return qcm('Écoute le tambour : combien de coups as-tu entendus ?', n, [n - 2, n - 1, n + 1, n + 2], `Il y avait ${n} coups.`, 'Compte sur tes doigts en réécoutant.', '🥁', { audio: { instrument: 'drum', notes }, key: notes.map((x) => x[1]).join() });
  },
  () => {
    const name = pick(Object.keys(TUNES));
    return qcm('Écoute la mélodie : quel air reconnais-tu ?', name, Object.keys(TUNES), `C’était « ${name} ».`, LISTEN, '🎶', { audio: { instrument: pick(['piano', 'flute', 'bell']), notes: tune(TUNES[name]) }, key: name + Math.random().toFixed(1) });
  },
  () => sorting('Range les instruments par famille.', [['Cordes', '🎻', 'violon guitare harpe contrebasse violoncelle'], ['Vents', '🎺', 'flûte trompette clarinette saxophone trombone'], ['Percussions', '🥁', 'tambour xylophone cymbales triangle maracas']], 2, 'Cordes qu’on frotte ou pince, vents où l’on souffle, percussions qu’on frappe ou secoue.', '🎼'),
  (L) => {
    const all = rows('Ronde;4 temps|Blanche;2 temps|Noire;1 temps|Croche;un demi-temps');
    return matching('Associe chaque figure de note à sa durée (mesure à la noire).', L < 2 ? all.slice(0, 3) : all, 'Ronde 4, blanche 2, noire 1, croche ½.', '🎵');
  },
  facts([
    'Combien y a-t-il de notes dans la gamme : do, ré, mi… ?;7;Do, ré, mi, fa, sol, la, si.;5;6;8|Quelle note vient après « do » ?;ré;Do puis ré.;mi;si;fa|Qui dirige un orchestre ?;le chef d’orchestre;Il donne le tempo et les nuances.;le metteur en scène;le soliste;l’accordeur',
    'Quelle note vient après « sol » ?;la;Fa, sol, la, si.;fa;si;mi|Que veut dire jouer « forte » ?;jouer fort;Forte : fort ; piano : doucement.;jouer doucement;jouer vite;s’arrêter',
    'Comment appelle-t-on la vitesse d’un morceau ?;le tempo;Il peut être lent ou rapide.;la nuance;le timbre;la portée|Sur combien de lignes écrit-on la musique (la portée) ?;5;La portée a 5 lignes.;4;6;7',
    'Qui a composé « Les Quatre Saisons » ?;Vivaldi;Antonio Vivaldi, compositeur italien.;Mozart;Beethoven;Debussy|Quel compositeur célèbre est devenu sourd ?;Beethoven;Il a continué à composer.;Mozart;Bach;Chopin',
    'Comment appelle-t-on la couleur sonore propre à un instrument ?;le timbre;Le timbre distingue un violon d’une flûte.;le tempo;la mesure;la clé|Qui a composé « La Flûte enchantée » ?;Mozart;Un opéra de Mozart.;Vivaldi;Ravel;Berlioz'
  ], '🎵')
];

/* ---------- Arts ---------- */
const WORKS = rows('La Joconde;Léonard de Vinci|La Nuit étoilée;Vincent van Gogh|Les Nymphéas;Claude Monet|Guernica;Pablo Picasso|La Liberté guidant le peuple;Eugène Delacroix|Le Penseur;Auguste Rodin|La Grande Vague de Kanagawa;Hokusai|La Jeune Fille à la perle;Johannes Vermeer|Le Cri;Edvard Munch|Les Glaneuses;Jean-François Millet');
const ARTS = [
  (L) => {
    const [work, who] = pick(WORKS.slice(0, [4, 6, 8, 10, 10][L]));
    return Math.random() < 0.5
      ? qcm(`Qui a créé « ${work} » ?`, who, WORKS.map((w) => w[1]), `« ${work} » est une œuvre de ${who}.`, 'Pense aux artistes que tu connais.', '🖼️', { key: work })
      : qcm(`Laquelle de ces œuvres est ${/^[AEIOUÉÈH]/.test(who) ? 'd’' : 'de '}${who} ?`, work, WORKS.filter((w) => w[1] !== who).map((w) => w[0]), `${who} a créé « ${work} ».`, 'Élimine les œuvres que tu attribues à un autre.', '🖌️', { key: who });
  },
  (L) => matching('Associe chaque œuvre à son artiste.', sample(WORKS.slice(0, [4, 6, 8, 10, 10][L]), L < 2 ? 3 : 4), 'Observe les noms : tu les retrouveras au musée.', '🖼️'),
  () => sorting('Couleurs chaudes ou couleurs froides ?', [['Chaudes', '🔥', 'rouge orange jaune vermillon doré'], ['Froides', '❄️', 'bleu vert violet turquoise indigo']], 3, 'Les couleurs chaudes évoquent le feu et le soleil, les froides l’eau et la glace.', '🌡️'),
  facts([
    'Quelles sont les trois couleurs primaires en peinture ?;rouge, jaune, bleu;On ne peut pas les obtenir par mélange.;vert, orange, violet;noir, blanc, gris;rouge, vert, rose|Comment appelle-t-on le plateau où le peintre mélange ses couleurs ?;une palette;La palette.;un chevalet;un cadre;une toile',
    'Quelle couleur obtient-on en mélangeant du jaune et du bleu ?;vert;Jaune + bleu = vert.;orange;violet;marron|Sur quoi le peintre pose-t-il sa toile ?;un chevalet;Le chevalet tient la toile.;une palette;un socle;un pupitre',
    'Comment appelle-t-on un tableau qui représente des objets et des fruits ?;une nature morte;Nature morte : objets immobiles.;un portrait;un paysage;une fresque|Comment appelle-t-on la peinture d’une personne ?;un portrait;Le portrait montre un visage ou une personne.;un paysage;une nature morte;une esquisse',
    'Quelle ville des Vosges est célèbre pour ses images populaires ?;Épinal;Les images d’Épinal.;Gérardmer;Vittel;Saint-Dié|Comment appelle-t-on une peinture réalisée directement sur un mur ?;une fresque;La fresque.;une aquarelle;une mosaïque;une gravure',
    'Quel mouvement de peinture est associé à Claude Monet ?;l’impressionnisme;Son tableau « Impression, soleil levant » a donné le nom.;le cubisme;le surréalisme;le pop art|Dans quel musée de Paris peut-on voir la Joconde ?;le Louvre;Elle est au Louvre.;le musée d’Orsay;le centre Pompidou;le musée Rodin'
  ], '🎨')
];

/* ---------- Santé et sport ---------- */
const HEALTH = [
  () => sorting('Range chaque aliment dans sa famille.', [['Fruits et légumes', '🥕', 'pomme carotte poireau kiwi courgette fraise'], ['Féculents', '🍞', 'pain riz pâtes semoule pomme_de_terre'], ['Produits laitiers', '🧀', 'lait yaourt munster fromage_blanc emmental']], 2, 'Une assiette variée mélange les familles.', '🍽️'),
  () => sorting('Bon pour la santé, ou à limiter ?', [['À faire souvent', '👍', 'boire_de_l’eau bouger bien_dormir manger_des_légumes se_laver_les_mains jouer_dehors'], ['À limiter', '✋', 'sodas bonbons chips écrans_tard_le_soir rester_assis_des_heures']], 3, 'Ce n’est pas interdit : c’est la quantité qui compte.', '⚖️'),
  () => {
    const [q, items] = pick([['Se laver les mains', ['Mouiller les mains', 'Mettre du savon', 'Frotter partout', 'Rincer', 'Sécher']], ['En cas d’accident', ['Protéger', 'Alerter les secours', 'Secourir selon ses moyens']], ['Avant et après le sport', ['Boire un peu d’eau', 'S’échauffer', 'Faire son activité', 'S’étirer doucement']]]);
    return ordering(`${q} : remets les gestes dans l’ordre.`, items, '🧼');
  },
  facts([
    'Combien de fois par jour faut-il se brosser les dents au minimum ?;2 fois;Matin et soir, pendant 2 minutes.;1 fois par semaine;1 fois;jamais le soir|Quelle boisson est indispensable ?;l’eau;L’eau est la seule boisson indispensable.;le soda;le sirop;le jus de fruits|Que faut-il mettre pour faire du vélo ?;un casque;Il protège la tête.;des tongs;des écouteurs;une écharpe longue',
    'Combien de portions de fruits et légumes conseille-t-on par jour ?;au moins 5;Au moins 5 par jour.;1;2;aucune|Au soleil, que faut-il faire ?;mettre casquette et crème, chercher l’ombre;Et boire régulièrement.;rester en plein soleil à midi;enlever son tee-shirt;ne pas boire|Tu te brûles légèrement. Quel est le premier geste ?;faire couler de l’eau tempérée dessus;Au moins 10 minutes, puis prévenir un adulte.;mettre du beurre;percer la cloque;mettre de la glace directement',
    'De combien d’heures de sommeil un enfant de ton âge a-t-il besoin ?;environ 9 à 11 heures;Le sommeil aide à grandir et à mémoriser.;4 heures;6 heures;15 heures|Combien de temps faut-il bouger chaque jour à ton âge ?;au moins 1 heure;Marche, jeux, vélo, sport.;5 minutes;10 minutes;6 heures|Tu saignes du nez. Que fais-tu ?;je m’assois, tête penchée en avant, et je pince le nez;Et je préviens un adulte.;je penche la tête en arrière;je cours;je m’allonge sur le dos',
    'Quel nutriment aide à construire les muscles ?;les protéines;Œufs, viande, poisson, légumineuses.;le sel;le sucre;l’eau gazeuse|Quel numéro appeler pour une urgence médicale ?;15;Le 15 est le SAMU, et le 112, numéro d’urgence européen, fonctionne aussi.;17;3615;10|Avant de dormir, que vaut-il mieux faire ?;lire un livre au calme;Les écrans retardent l’endormissement.;jouer à la console;regarder des vidéos;boire un soda',
    'Que fait le cœur pendant un effort ?;il bat plus vite;Il envoie plus de sang aux muscles.;il s’arrête;il bat plus lentement;il ne change pas|Qu’est-ce qui protège contre certaines maladies graves avant qu’on les attrape ?;la vaccination;Le vaccin prépare les défenses du corps.;les bonbons;les antibiotiques;le manque de sommeil'
  ], '🩺')
];

/* ---------- Nature et jardin ---------- */
const BABIES = rows('la vache;le veau|la jument;le poulain|la brebis;l’agneau|la chèvre;le chevreau|la truie;le porcelet|la poule;le poussin|la cane;le caneton|l’oie;l’oison|la lapine;le lapereau|la biche;le faon|la laie;le marcassin');
const NATURE = [
  (L) => {
    const [mother, baby] = pick(BABIES.slice(0, [6, 8, 9, 11, 11][L]));
    return qcm(`Comment s’appelle le petit de ${mother} ?`, baby, BABIES.map((b) => b[1]), `Le petit de ${mother} est ${baby}.`, 'Pense à la ferme.', '🐣', { key: baby });
  },
  (L) => matching('Associe chaque maman à son petit.', sample(BABIES.slice(0, [6, 8, 9, 11, 11][L]), L < 2 ? 3 : 4), 'Bravo aux fermiers.', '🐄'),
  () => sorting('Que mange chaque animal ?', [['Herbivore', '🌿', 'vache lapin mouton cheval chèvre'], ['Carnivore', '🍖', 'renard lynx aigle loup chouette'], ['Omnivore', '🍽️', 'poule cochon sanglier ours']], 2, 'Le renard mange aussi des fruits, mais il est classé parmi les carnivores.', '🐾'),
  () => sorting('Au potager : quelle saison de récolte ?', [['Été', '☀️', 'tomate courgette concombre haricot_vert aubergine'], ['Hiver', '❄️', 'poireau chou_de_Bruxelles mâche chou_frisé']], 3, 'Chaque légume a sa saison.', '🥬'),
  () => ordering(...pick([['De la graine à la pomme : remets dans l’ordre.', ['Le pépin germe', 'L’arbre grandit', 'Le pommier fleurit', 'Les abeilles pollinisent', 'La pomme mûrit'], '🍎'], ['La vie d’une poule : remets dans l’ordre.', ['La poule pond un œuf', 'Elle couve l’œuf', 'Le poussin casse la coquille', 'Le poussin grandit', 'La poulette pond à son tour'], '🐔'], ['Les saisons à partir du printemps.', ['Printemps', 'Été', 'Automne', 'Hiver'], '🍂']])),
  facts([
    'Comment s’appelle le mâle de la poule ?;le coq;Le coq chante.;le jars;le canard;le dindon|Qui fabrique le miel ?;l’abeille;Avec le nectar des fleurs.;la guêpe;la mouche;la coccinelle|En quelle saison les feuilles tombent-elles ?;l’automne;Les feuillus perdent leurs feuilles.;le printemps;l’été;aucune',
    'De quoi une plante a-t-elle besoin pour pousser ?;d’eau et de lumière;Et aussi d’air et d’éléments du sol.;de sucre et de sel;d’obscurité;de lait|Combien de temps environ une poule couve-t-elle ses œufs ?;21 jours;Environ trois semaines.;3 jours;3 mois;un an|Quel insecte mange les pucerons ?;la coccinelle;Une alliée du jardinier.;le papillon;la sauterelle;la fourmi',
    'Que devient la peau de légume dans un composteur ?;du compost qui nourrit le sol;Les petites bêtes et les champignons la transforment.;du plastique;du sable;rien du tout|Quel arbre garde ses aiguilles en hiver ?;le sapin;Il y en a beaucoup dans les Vosges.;le chêne;le hêtre;le tilleul|Une poule pond-elle sans coq ?;oui, mais ses œufs ne donneront pas de poussin;L’œuf n’est pas fécondé.;non, jamais;oui, et il donnera un poussin;seulement l’hiver',
    'Comment appelle-t-on le transport du pollen de fleur en fleur ?;la pollinisation;Abeilles et vent y participent.;la germination;la photosynthèse;la digestion|Pourquoi mettre de la paille au pied des plants ?;pour garder l’humidité;C’est le paillage.;pour les assoiffer;pour attirer le gel;pour faire de l’ombre au ciel',
    'Quel gaz les plantes absorbent-elles à la lumière ?;le dioxyde de carbone;C’est la photosynthèse.;l’hélium;le méthane;l’hydrogène|Qu’est-ce qu’une plante vivace ?;une plante qui vit plusieurs années;Elle repousse d’une année à l’autre.;une plante qui pique;une plante d’un seul été;une plante sans racines'
  ], '🌿')
];

/* ---------- Anglais à écouter ---------- */
const ALL = VOCAB.flatMap((t) => t.words);
export const ENGLISH_LISTENING = [
  (L) => {
    const theme = pick(VOCAB.slice(0, [4, 5, 6, 8, 8][L]));
    const [en, fr, icon] = pick(theme.words);
    return qcm('Écoute le mot anglais : à quoi correspond-il ?', `${icon} ${fr}`, theme.words.map((w) => `${w[2]} ${w[1]}`), `« ${en} » veut dire « ${fr} ».`, LISTEN, '👂', { audio: { speech: en }, key: en });
  },
  (L) => {
    const [en, fr] = pick(ALL);
    const theme = VOCAB.find((t) => t.words.some((w) => w[0] === en));
    if (L >= 2) return { type: 'fill_blank', question: 'Écoute et écris le mot anglais entendu.', promptBefore: 'J’entends :', promptAfter: '', acceptedAnswers: [en], explanation: `C’était « ${en} » (${fr}).`, hint: `Ce mot veut dire « ${fr} ».`, illustration: '✍️', audio: { speech: en }, key: en };
    return qcm('Écoute et clique sur le mot anglais entendu.', en, theme.words.map((w) => w[0]), `« ${en} » veut dire « ${fr} ».`, LISTEN, '🔊', { audio: { speech: en }, key: en });
  }
];

/** Questions supplémentaires : plusieurs entrées pour qu'elles reviennent souvent dans le tirage. */
export function extraMakers(subject, icon) {
  const list = EXTRA_FACTS[subject].map((r) => r.split(';'));
  const fact = () => {
    const [q, good, expl, ...wrong] = pick(list);
    return qcm(q, good, wrong, expl, 'Réfléchis bien avant de cliquer.', icon);
  };
  return [
    fact, fact, fact, fact,
    ...(EXTRA_SORTS[subject] || []).map(([q, groups, expl]) => () => sorting(q, groups, groups.length > 2 ? 2 : 3, expl, icon)),
    ...(EXTRA_MATCHES[subject] || []).map(([q, pairs]) => () => matching(q, rows(pairs), 'Bien associé.', icon))
  ];
}

export const NEW_BANK = {
  logique: LOGIC,
  musique: MUSIC,
  arts: [...ARTS, ...extraMakers('arts', '🎨')],
  sante: HEALTH,
  nature: [...NATURE, ...extraMakers('nature', '🌿')]
};

/* ---------- Jeux à la souris des nouvelles matières ---------- */
export function programGame(L) {
  const size = [4, 5, 5, 6, 6][L];
  const count = [2, 3, 3, 4, 4][L];
  const dirs = [[-1, 0], [1, 0], [0, -1], [0, 1]];
  for (let attempt = 0; attempt < 300; attempt++) {
    const start = [int(0, size - 1), int(0, size - 1)];
    const path = [start];
    const ends = [];
    let prev = null;
    let [r, c] = start;
    for (let s = 0; s < count; s++) {
      const d = pick(dirs.filter((x) => !prev || (x[0] === 0) !== (prev[0] === 0)));
      const len = int(1, L < 2 ? 2 : 3);
      let ok = true;
      for (let i = 0; i < len; i++) {
        r += d[0];
        c += d[1];
        if (r < 0 || c < 0 || r >= size || c >= size || path.some((p) => p[0] === r && p[1] === c)) { ok = false; break; }
        path.push([r, c]);
      }
      if (!ok) break;
      prev = d;
      ends.push([r, c]);
    }
    if (ends.length < count) continue;
    const free = [];
    for (let i = 0; i < size; i++) for (let j = 0; j < size; j++) if (!path.some((p) => p[0] === i && p[1] === j)) free.push([i, j]);
    const walls = sample(free, Math.min(free.length, size + L));
    const stars = L === 0 ? [] : sample(ends.slice(0, -1), L < 3 ? 1 : 2);
    const repeat = L >= 2;
    const maxBlocks = repeat ? count + 1 : 16;
    return {
      type: 'program', size, start, goal: ends.at(-1), walls, stars, repeat, maxBlocks,
      key: `${size}-${start}-${ends.join('/')}`,
      question: stars.length ? 'Programme le robot : ramasse les étoiles puis rentre à la base.' : 'Programme le robot pour qu’il rejoigne sa base.',
      illustration: '🤖',
      hint: repeat ? 'Utilise « Répéter » : une flèche ×3 ne prend qu’une seule case du programme.' : 'Suis le chemin avec ton doigt, une case à la fois.',
      explanation: 'Un programme est une suite d’instructions exécutées dans l’ordre.'
    };
  }
  return null;
}

export function lightsGame(L) {
  const presses = sample([0, 1, 2, 3, 4, 5, 6, 7, 8], [1, 2, 3, 3, 4][L]).sort();
  return { type: 'lights', presses, key: presses.join(''), question: 'Énigme des lumières : éteins toutes les lampes.', illustration: '💡', hint: 'Cliquer deux fois sur la même lampe annule le coup.', explanation: 'Chaque clic change la lampe et ses voisines : il faut anticiper.' };
}

export function pianoGame(L) {
  const keys = SCALE.slice(0, [3, 5, 5, 8, 8][L]);
  const seq = Array.from({ length: [3, 4, 4, 5, 6][L] }, () => pick(keys));
  return { type: 'piano', keys, seq, light: L < 3, key: seq.join(''), question: 'Écoute la petite mélodie, puis rejoue-la sur le clavier.', illustration: '🎹', hint: 'Chante la mélodie dans ta tête avant de cliquer.', explanation: 'Écouter, mémoriser, rejouer : c’est le travail du musicien.' };
}

const COLORS = [
  ['orange', '#f28c28', 'rouge jaune'], ['vert', '#3a9d4f', 'jaune bleu'], ['violet', '#7d4aa8', 'rouge bleu'],
  ['rose', '#f4a0ab', 'rouge blanc'], ['bleu ciel', '#8ec5f4', 'bleu blanc'], ['gris', '#9a9a9a', 'noir blanc'],
  ['bordeaux', '#7a1f2b', 'rouge noir'], ['jaune pâle', '#fbeea0', 'jaune blanc'], ['marron', '#7b4b2a', 'rouge jaune bleu'],
  ['lilas', '#c3a3dc', 'rouge bleu blanc'], ['vert clair', '#a5dc9c', 'jaune bleu blanc'], ['vert foncé', '#1f5a32', 'jaune bleu noir']
];
export function mixGame(L) {
  const [name, hex, mix] = pick(COLORS.slice(0, [3, 6, 8, 10, 12][L]));
  return { type: 'mix', hex, mix: mix.split(' '), key: name, question: `Atelier peinture : fabrique la couleur « ${name} ».`, illustration: '🎨', hint: `Il faut ${mix.split(' ').length} pots.`, explanation: `${name} = ${mix.split(' ').join(' + ')}.` };
}

export function pixelGame(L) {
  const n = [3, 4, 4, 5, 5][L];
  const palette = ['#ffffff', '#e5484d', '#3b82f6', '#f5c518', '#30a46c'].slice(0, [3, 3, 4, 4, 5][L]);
  const model = Array(n * n).fill(0);
  for (let r = 0; r < n; r++) for (let c = 0; c < Math.ceil(n / 2); c++) model[r * n + c] = model[r * n + n - 1 - c] = int(0, palette.length - 1);
  return { type: 'pixel', n, palette, model, key: model.join(''), question: 'Reproduis le modèle, case par case.', illustration: '🧑‍🎨', hint: 'Le dessin est symétrique : fais une moitié puis son reflet.', explanation: 'Observer avant de peindre évite les erreurs.' };
}
