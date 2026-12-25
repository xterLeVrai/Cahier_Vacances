/**
 * Réserve complémentaire : associations, remises en ordre, classements,
 * phrases à compléter et problèmes à étapes, tirés au hasard.
 */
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
const rows = (s) => s.split('|').map((r) => r.split(':'));
const some = (arr, n) => shuffle(arr).slice(0, n);

function qcm(question, good, wrong, explanation, hint, illustration) {
  const choices = shuffle([String(good), ...some([...new Set(wrong)].filter((w) => w !== good), 3)]);
  return { type: 'qcm', question, choices, answerIndex: choices.indexOf(String(good)), explanation, hint, illustration };
}

/** Quatre paires dont les réponses sont toutes différentes. */
function matching(question, list, illustration, hint) {
  const used = new Set();
  const pairs = [];
  for (const [left, right] of shuffle(list)) {
    if (used.has(right) || used.has(left)) continue;
    used.add(left);
    used.add(right);
    pairs.push({ id: `p${pairs.length + 1}`, left, right });
    if (pairs.length === 4) break;
  }
  return { type: 'matching', question, pairs, hint, explanation: pairs.map((p) => `${p.left} → ${p.right}`).join(' ; ') + '.', illustration };
}

/** items est donné dans le bon ordre. */
function ordering(question, items, illustration, hint) {
  return { type: 'ordering', question, items, instructions: 'Place les étiquettes dans le bon ordre, puis valide.', hint, explanation: `Le bon ordre : ${items.join(' → ')}.`, illustration };
}

function sorting(question, groups, illustration, hint) {
  const categories = groups.map(([label, icon], i) => ({ id: `c${i}`, label, icon }));
  const items = shuffle(groups.flatMap(([, , list], i) => some(list, 3).map((label) => ({ label, category: `c${i}` }))))
    .map((item, i) => ({ id: `i${i}`, ...item }));
  const explanation = categories.map((c) => `${c.label} : ${items.filter((i) => i.category === c.id).map((i) => i.label).join(', ')}`).join(' ; ') + '.';
  return { type: 'sorting', question, categories, items, instructions: 'Glisse chaque étiquette dans la bonne boîte.', hint, explanation, illustration };
}

function problem(question, illustration, steps, hint) {
  return {
    type: 'problem', question, illustration, hint,
    explanation: steps.map((s) => s.explanation).join(' '),
    steps: steps.map((s) => ({ type: 'input', prompt: s.prompt, acceptedAnswers: [String(s.answer)], unit: s.unit, inputMode: 'numeric', explanation: s.explanation }))
  };
}

const NAMES = ['Léa', 'Tom', 'Inès', 'Noé', 'Lina', 'Hugo', 'Zoé', 'Adam', 'Jade', 'Malo'];
const THINGS = ['billes', 'images', 'coquillages', 'perles', 'autocollants', 'cartes', 'noisettes'];

/* ---------- Mathématiques ---------- */
export const MORE_MATHS = [
  (L) => {
    const name = pick(NAMES);
    const thing = pick(THINGS);
    const packs = int(2, 4 + L * 2);
    const each = int(3, 6 + L * 3);
    const given = int(2, packs * each - 1);
    return problem(`${name} a ${packs} sachets de ${each} ${thing}. ${name} en donne ${given}. Combien en reste-t-il ?`, '🎒', [
      { prompt: `Combien y a-t-il de ${thing} en tout au départ ?`, answer: packs * each, unit: thing, explanation: `${packs} × ${each} = ${packs * each}.` },
      { prompt: `Combien en reste-t-il après en avoir donné ${given} ?`, answer: packs * each - given, unit: thing, explanation: `${packs * each} − ${given} = ${packs * each - given}.` }
    ], 'Calcule d’abord le total.');
  },
  (L) => {
    const adults = int(2, 3 + L);
    const kids = int(2, 4 + L * 2);
    const a = int(6, 9 + L * 2);
    const k = int(3, a - 1);
    return problem(`Au parc, une entrée coûte ${a} € par adulte et ${k} € par enfant. La famille compte ${adults} adultes et ${kids} enfants. Combien paie-t-elle ?`, '🎡', [
      { prompt: 'Combien coûtent les entrées des adultes ?', answer: adults * a, unit: '€', explanation: `${adults} × ${a} = ${adults * a} €.` },
      { prompt: 'Combien coûtent les entrées des enfants ?', answer: kids * k, unit: '€', explanation: `${kids} × ${k} = ${kids * k} €.` },
      { prompt: 'Combien paie la famille en tout ?', answer: adults * a + kids * k, unit: '€', explanation: `${adults * a} + ${kids * k} = ${adults * a + kids * k} €.` }
    ], 'Sépare les adultes et les enfants.');
  },
  (L) => {
    const set = new Set();
    const max = [100, 1000, 10000, 100000, 1000000][L];
    while (set.size < 5) set.add(int(1, max));
    return ordering('Range ces nombres du plus petit au plus grand.', [...set].sort((a, b) => a - b).map(String), '🔢', 'Compare d’abord le nombre de chiffres.');
  },
  (L) => {
    const map = new Map();
    while (map.size < 4) {
      const a = int(2, 5 + L * 2);
      const b = int(2, 10);
      map.set(a * b, [`${a} × ${b}`, String(a * b)]);
    }
    return matching('Associe chaque multiplication à son résultat.', [...map.values()], '✖️', 'Récite les tables dans ta tête.');
  },
  (L) => {
    const k = pick(L < 2 ? [2, 5] : [3, 4, 6, 9]);
    const yes = new Set();
    const no = new Set();
    while (yes.size < 3) yes.add(String(k * int(2, 12 + L * 4)));
    while (no.size < 3) no.add(String(k * int(2, 12 + L * 4) + int(1, k - 1)));
    return sorting(`Classe les nombres : multiple de ${k} ou non ?`, [[`Multiple de ${k}`, '✅', [...yes]], ['Pas multiple', '🚫', [...no]]], '🧮', `Un multiple de ${k} est dans la table de ${k}.`);
  }
];

/* ---------- Français ---------- */
const HOMOPHONES = [
  [['a', 'à'], 'Mon frère … un vélo neuf.:a|Nous allons … la piscine.:à|Elle … très faim.:a|Il habite … Lyon.:à|Le chat … bu son lait.:a|Je pense … mes vacances.:à', 'Essaie de remplacer par « avait ».'],
  [['et', 'est'], 'La mer … calme ce matin.:est|J’ai un chien … un chat.:et|Mon cartable … lourd.:est|Il prend du pain … du beurre.:et|La porte … ouverte.:est|Léa chante … danse.:et', 'Essaie de remplacer par « était ».'],
  [['son', 'sont'], 'Les enfants … au jardin.:sont|Il range … lit.:son|Mes amis … partis.:sont|Elle promène … chien.:son|Les volets … fermés.:sont|Tom a perdu … stylo.:son', 'Essaie de remplacer par « étaient ».'],
  [['on', 'ont'], 'Ils … un grand jardin.:ont|… joue dans la cour.:on|Les oiseaux … des plumes.:ont|Demain, … ira à la plage.:on|Mes cousins … gagné.:ont|Ici, … parle doucement.:on', 'Essaie de remplacer par « avaient ».'],
  [['ou', 'où'], 'Tu veux une pomme … une poire ?:ou|… vas-tu cet été ?:où|Pile … face ?:ou|Voici la ville … je suis né.:où|Je viendrai lundi … mardi.:ou|Je sais … est la clé.:où', 'Essaie de remplacer par « ou bien ».']
];
const WORD_CLASSES = [
  ['Noms', '🏠', ['jardin', 'cartable', 'girafe', 'bougie', 'château', 'nuage', 'voisin', 'fusée']],
  ['Verbes', '🏃', ['courir', 'dormir', 'peindre', 'sauter', 'construire', 'écrire', 'nager', 'rire']],
  ['Adjectifs', '🎨', ['joyeux', 'immense', 'fragile', 'rouge', 'curieux', 'lisse', 'bruyant', 'léger']]
];
const FAMILIES = rows('dent:dentiste|terre:terrain|lait:laitage|fleur:fleuriste|jardin:jardinier|boulanger:boulangerie|neige:enneigé|peur:peureux|chant:chanteur|glace:glaçon|feuille:feuillage|porte:portail|lune:lunaire|mer:marin|livre:libraire|plume:plumage');
const DICTIONARY = 'abeille arbre avion ballon banane bateau bougie cahier cerise chemin citron dauphin drapeau école éléphant farine fenêtre forêt gâteau girafe hibou image jardin kiwi lampe lune maison montagne nuage orange papillon pluie renard rivière soleil tortue usine valise wagon yaourt zèbre'.split(' ');
export const MORE_FRENCH = [
  () => {
    const [options, list, hint] = pick(HOMOPHONES);
    const [sentence, answer] = pick(rows(list));
    return qcm(`Complète : « ${sentence} »`, answer, options, `On écrit : « ${sentence.replace('…', answer)} »`, hint, '🧩');
  },
  () => sorting('Classe les mots : nom, verbe ou adjectif ?', WORD_CLASSES, '🗂️', '« Un … » pour le nom, « il faut … » pour le verbe.'),
  () => matching('Associe les mots de la même famille.', FAMILIES, '👨‍👩‍👧', 'Cherche le petit mot caché dans le grand.'),
  () => ordering('Range ces mots dans l’ordre alphabétique.', some(DICTIONARY, 5).sort((a, b) => a.localeCompare(b, 'fr')), '📖', 'Regarde la première lettre, puis la deuxième.')
];

/* ---------- Anglais ---------- */
const THEMES = [
  rows('un tee-shirt:a T-shirt|un pantalon:trousers|une robe:a dress|des chaussures:shoes|un manteau:a coat|un chapeau:a hat|des chaussettes:socks|une jupe:a skirt'),
  rows('ensoleillé:sunny|pluvieux:rainy|nuageux:cloudy|venteux:windy|neigeux:snowy|chaud:hot|froid:cold|orageux:stormy'),
  rows('la cuisine:the kitchen|la chambre:the bedroom|la salle de bains:the bathroom|le salon:the living room|le jardin:the garden|la porte:the door|la fenêtre:the window|le toit:the roof'),
  rows('courir:to run|nager:to swim|lire:to read|écrire:to write|dormir:to sleep|manger:to eat|boire:to drink|chanter:to sing'),
  rows('content:happy|triste:sad|fatigué:tired|en colère:angry|affamé:hungry|assoiffé:thirsty|effrayé:scared|surpris:surprised')
];
const DIALOGUES = rows('What’s your name?:My name is Sam.|How old are you?:I am nine.|How are you?:I’m fine, thank you.|Where do you live?:I live in France.|What’s the weather like?:It’s sunny.|Do you like apples?:Yes, I do.|What colour is the sky?:It’s blue.|Have you got a pet?:Yes, I have got a cat.|What day is it today?:It’s Monday.');
export const MORE_ENGLISH = [
  () => matching('Associe le français et l’anglais.', pick(THEMES), '🔗', 'Commence par les mots que tu connais.'),
  () => {
    const list = pick(THEMES);
    const [f, e] = pick(list);
    return qcm(`Comment dit-on « ${f} » en anglais ?`, e, list.map((r) => r[1]), `« ${f} » se dit « ${e} ».`, 'Dis les mots à voix haute.', '🇬🇧');
  },
  () => {
    const [q, a] = pick(DIALOGUES);
    return qcm(`Que réponds-tu à : « ${q} »`, a, DIALOGUES.map((r) => r[1]), `À « ${q} » on répond : « ${a} »`, 'Repère le premier mot de la question.', '💬');
  },
  () => {
    const words = 'one two three four five six seven eight nine ten eleven twelve'.split(' ');
    const picked = some(words.map((_, i) => i), 5).sort((a, b) => a - b);
    return ordering('Range ces nombres anglais du plus petit au plus grand.', picked.map((i) => words[i]), '🔢', 'Compte de one à twelve dans ta tête.');
  }
];

/* ---------- Sciences, histoire et géographie ---------- */
const CYCLES = [
  ['Remets dans l’ordre la vie d’une grenouille.', ['œuf', 'têtard', 'têtard à pattes', 'jeune grenouille', 'grenouille adulte']],
  ['Remets dans l’ordre la vie d’un papillon.', ['œuf', 'chenille', 'chrysalide', 'papillon']],
  ['Remets dans l’ordre la vie d’une plante à fleurs.', ['graine', 'germination', 'jeune pousse', 'fleur', 'fruit']],
  ['Suis le trajet des aliments dans le corps.', ['bouche', 'œsophage', 'estomac', 'intestin grêle', 'gros intestin']],
  ['Range ces périodes de l’histoire.', ['Préhistoire', 'Antiquité', 'Moyen Âge', 'Temps modernes', 'Époque contemporaine']]
];
const PLANETS = ['Mercure', 'Vénus', 'la Terre', 'Mars', 'Jupiter', 'Saturne', 'Uranus', 'Neptune'];
const ORGANS = rows('le cœur:fait circuler le sang|les poumons:servent à respirer|l’estomac:commence à digérer les aliments|le cerveau:commande le corps|les muscles:permettent de bouger|le squelette:soutient le corps|les reins:filtrent le sang|la peau:protège le corps');
const RIVERS = rows('La Seine:la Manche|La Loire:l’océan Atlantique|Le Rhône:la mer Méditerranée|La Garonne:l’océan Atlantique|Le Rhin:la mer du Nord');
const SORTS = [
  ['Animal ou végétal ?', [['Animal', '🐾', ['escargot', 'corail', 'araignée', 'méduse', 'grenouille', 'ver de terre']], ['Végétal', '🌿', ['fougère', 'sapin', 'mousse', 'tulipe', 'cactus', 'blé']]]],
  ['Conducteur ou isolant électrique ?', [['Conducteur', '⚡', ['clou en fer', 'fil de cuivre', 'papier d’aluminium', 'cuillère en métal']], ['Isolant', '🧤', ['bois sec', 'plastique', 'verre', 'caoutchouc']]]],
  ['Énergie renouvelable ou non ?', [['Renouvelable', '♻️', ['le vent', 'le soleil', 'l’eau des barrages', 'la chaleur de la Terre']], ['Non renouvelable', '🛢️', ['le pétrole', 'le charbon', 'le gaz naturel', 'l’uranium']]]],
  ['Continent ou océan ?', [['Continent', '🗺️', ['Afrique', 'Asie', 'Europe', 'Amérique', 'Antarctique', 'Océanie']], ['Océan', '🌊', ['Atlantique', 'Pacifique', 'Indien', 'Arctique', 'Austral']]]]
];
export const MORE_SCIENCES = [
  () => {
    const [q, items] = pick(CYCLES);
    return ordering(q, items, '🔄', 'Pense à ce qui vient en tout premier.');
  },
  () => ordering('Range ces planètes de la plus proche à la plus éloignée du Soleil.', some(PLANETS.map((_, i) => i), 4).sort((a, b) => a - b).map((i) => PLANETS[i]), '🪐', 'Mercure est la plus proche, Neptune la plus lointaine.'),
  () => matching('Associe chaque partie du corps à son rôle.', ORGANS, '🫀', 'Pense à ce que tu ressens quand tu cours.'),
  () => {
    const [river, sea] = pick(RIVERS);
    return qcm(`${river} se jette dans…`, sea, ['la Manche', 'l’océan Atlantique', 'la mer Méditerranée', 'la mer du Nord'], `${river} se jette dans ${sea}.`, 'Imagine la carte de la France.', '🏞️');
  },
  () => {
    const [q, groups] = pick(SORTS);
    return sorting(q, groups, '🔬', 'Lis bien le nom des deux boîtes.');
  }
];

/* ---------- Éducation civique ---------- */
const ROLES = rows('le maire:dirige la commune|le président de la République:est le chef de l’État|les députés:votent les lois|le juge:fait appliquer la loi au tribunal|les pompiers:secourent les personnes|les délégués:représentent leur classe|la police:assure la sécurité|les électeurs:choisissent leurs représentants');
const SIGNS = rows('un panneau triangulaire à bord rouge:il annonce un danger|un panneau rond à bord rouge:il indique une interdiction|un panneau rond tout bleu:il indique une obligation|un panneau carré bleu:il donne une indication|un feu rouge:je dois m’arrêter|un feu orange:je m’arrête si je peux le faire sans danger');
const CIVIC_SORTS = [
  ['Droit ou devoir de l’enfant ?', [['C’est un droit', '🌟', ['aller à l’école', 'être soigné', 'jouer', 'être protégé', 'donner son avis']], ['C’est un devoir', '🤝', ['respecter les autres', 'suivre les règles', 'prendre soin du matériel', 'écouter celui qui parle']]]],
  ['Bon ou mauvais réflexe à vélo ?', [['Bon réflexe', '✅', ['mettre un casque', 'tendre le bras pour tourner', 'vérifier ses freins', 'rouler à droite', 's’arrêter au feu rouge']], ['Danger', '⛔', ['écouter de la musique au casque', 'rouler à deux sur une selle', 'lâcher le guidon', 'rouler la nuit sans lumière', 'griller un stop']]]],
  ['Bon ou mauvais geste pour la planète ?', [['Bon geste', '🌍', ['trier ses déchets', 'éteindre la lumière', 'réparer un jouet', 'aller à l’école à pied', 'utiliser une gourde']], ['À éviter', '🚯', ['jeter un papier par terre', 'laisser couler l’eau', 'gaspiller le pain', 'laisser la télévision allumée']]]]
];
export const MORE_CIVICS = [
  () => matching('Associe chacun à son rôle.', ROLES, '🏛️', 'Pense à la mairie, à l’école et au tribunal.'),
  () => {
    const [q, groups] = pick(CIVIC_SORTS);
    return sorting(q, groups, '🗳️', 'Demande-toi ce qui protège et ce qui met en danger.');
  },
  () => {
    const [sign, meaning] = pick(SIGNS);
    return qcm(`Sur la route, que veut dire ${sign} ?`, meaning, SIGNS.map((r) => r[1]), `${sign[0].toUpperCase()}${sign.slice(1)} : ${meaning}.`, 'La forme et la couleur donnent l’indice.', '🚸');
  }
];
