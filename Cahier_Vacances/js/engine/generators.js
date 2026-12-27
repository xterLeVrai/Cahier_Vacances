import { programGame, lightsGame, pianoGame, mixGame, pixelGame } from './newSubjects.js';
import { balance, abacus, jug, geoboard } from './manips.js';
/**
 * Fabrique des exercices de jeu à la volée. Le niveau L va de 0 (CE2 facile)
 * à 4 (CM2 difficile).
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
const fr = (v) => (Math.round(v * 1000) / 1000).toLocaleString('fr-FR');

function clock(L) {
  const h = int(1, 12);
  const m = L === 0 ? pick([0, 30]) : L === 1 ? pick([0, 15, 30, 45]) : int(0, 11) * 5;
  let label = `${h} h${m ? ` ${String(m).padStart(2, '0')}` : ''}`;
  if (L >= 3 && m > 30) {
    const next = (h % 12) + 1;
    label = `${next} heure${next > 1 ? 's' : ''} moins ${m === 45 ? 'le quart' : 60 - m}`;
  }
  return { type: 'clock', h, m, key: `${h}:${m}`, illustration: '⏰', question: `Règle l’horloge sur ${label}.`, hint: 'La grande aiguille sur le 6 veut dire « et demie », sur le 3 « et quart ».', explanation: `Il fallait placer la petite aiguille près du ${h} et la grande sur le ${m / 5 || 12}.` };
}

function money(L) {
  const target = L === 0 ? int(3, 19) * 100 : L <= 2 ? int(12, 120) * 25 : int(105, 3995) - (int(105, 3995) % 5);
  const t = target < 5 ? 500 : target;
  const coins = L === 0 ? [100, 200, 500, 1000] : [5, 10, 20, 50, 100, 200, 500, 1000, 2000];
  return { type: 'money', target: t, coins, key: String(t), illustration: '💶', question: `Mets exactement ${(t / 100).toLocaleString('fr-FR', { minimumFractionDigits: t % 100 ? 2 : 0 })} € dans la tirelire.`, hint: 'Commence par les plus grosses pièces ou billets, puis complète.', explanation: `La somme à obtenir était ${(t / 100).toLocaleString('fr-FR', { minimumFractionDigits: t % 100 ? 2 : 0 })} €. Il y a souvent plusieurs façons d’y arriver.` };
}

function pizza(L) {
  const den = pick(L === 0 ? [2, 4] : L === 1 ? [3, 4, 6, 8] : [2, 3, 4, 5, 6]);
  const num = int(1, den - 1);
  const factor = L >= 3 ? (den <= 4 ? pick([2, 3]) : 2) : 1;
  const slices = den * factor;
  return { type: 'pizza', slices, num, den, key: `${num}/${den}/${slices}`, illustration: '🍕', question: factor > 1 ? `Garnis ${num}/${den} de la pizza.` : `Coupe la pizza en parts égales, puis garnis ${num}/${den}.`, hint: factor > 1 ? `La pizza a ${slices} parts : combien de parts font 1/${den} ?` : `Le nombre du bas (${den}) dit en combien de parts on coupe, celui du haut (${num}) combien on en prend.`, explanation: `${num}/${den} de la pizza = ${num * factor} part(s) sur ${slices}.` };
}

function numberline(L) {
  const cfg = [
    { min: 0, max: 50, step: 1, labelEvery: 10 },
    { min: 0, max: 1000, step: 20, labelEvery: 10 },
    { min: 0, max: 5, step: 0.1, labelEvery: 10 },
    { min: 0, max: 3, step: 0.1, labelEvery: 10 },
    { min: 2, max: 3, step: 0.02, labelEvery: 10 }
  ][L];
  const count = Math.round((cfg.max - cfg.min) / cfg.step);
  let i = int(1, count - 1);
  if (i % cfg.labelEvery === 0) i += 1;
  const target = Math.round((cfg.min + i * cfg.step) * 1000) / 1000;
  return { type: 'numberline', ...cfg, target, key: String(target), illustration: '📏', question: `Place le nombre ${fr(target)} sur la droite graduée.`, hint: `Entre deux nombres écrits, chaque petit trait vaut ${fr(cfg.step)}.`, explanation: `${fr(target)} se trouve ${i % cfg.labelEvery} petit(s) trait(s) après ${fr(cfg.min + Math.floor(i / cfg.labelEvery) * cfg.labelEvery * cfg.step)}.` };
}

function mirror(L) {
  const size = L < 2 ? 6 : 8;
  const all = [];
  for (let r = 0; r < size; r++) for (let c = 0; c < size / 2; c++) all.push([r, c]);
  const cells = shuffle(all).slice(0, 4 + L * 2);
  return { type: 'mirror', size, cells, key: cells.map((x) => x.join('')).sort().join('-'), illustration: '🪞', question: 'Complète la figure par symétrie.', hint: 'Une case collée à l’axe reste collée à l’axe de l’autre côté.', explanation: 'Dans une symétrie, chaque case est à la même distance de l’axe, de l’autre côté.' };
}

function robot(L) {
  const size = L < 2 ? 4 : L < 4 ? 5 : 6;
  for (;;) {
    const start = [size - 1, int(0, size - 1)];
    const goal = [0, int(0, size - 1)];
    const walls = [];
    const used = new Set([start.join(), goal.join()]);
    while (walls.length < 2 + L * 2) {
      const cell = [int(0, size - 1), int(0, size - 1)];
      if (!used.has(cell.join())) { used.add(cell.join()); walls.push(cell); }
    }
    // Vérifie qu'un chemin existe
    const blocked = new Set(walls.map((w) => w.join()));
    const seen = new Set([start.join()]);
    const queue = [start];
    while (queue.length) {
      const [r, c] = queue.shift();
      for (const [dr, dc] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) {
        const n = [r + dr, c + dc];
        if (n[0] < 0 || n[1] < 0 || n[0] >= size || n[1] >= size || blocked.has(n.join()) || seen.has(n.join())) continue;
        seen.add(n.join());
        queue.push(n);
      }
    }
    if (seen.has(goal.join())) {
      return { type: 'robot', size, start, goal, walls, key: JSON.stringify([start, goal, walls]), illustration: '🤖', question: 'Programme le chemin de Milo jusqu’au trésor.', hint: 'Suis le chemin avec ton doigt et ajoute une flèche par case.', explanation: 'Un programme est une suite d’instructions exécutées une par une, dans l’ordre.' };
    }
  }
}

function calcBubbles(L) {
  const skin = pick(['bubble', 'balloon', 'fish']);
  let question;
  let good = [];
  let bad = [];
  const uniq = (fn, n, avoid = []) => {
    const s = new Set();
    for (let i = 0; i < 200 && s.size < n; i++) {
      const v = fn();
      if (!avoid.includes(v)) s.add(v);
    }
    return [...s];
  };
  if (L >= 1 && Math.random() < 0.5) {
    const k = pick(L < 3 ? [2, 3, 4, 5, 10] : [3, 4, 6, 7, 8, 9]);
    question = `Trouve les multiples de ${k}.`;
    good = uniq(() => String(k * int(2, 12)), 3);
    bad = uniq(() => { const v = k * int(2, 12) + int(1, k - 1); return String(v); }, 5);
  } else {
    const a = int(2, L < 2 ? 5 : 9);
    const b = int(3, 9);
    const result = L === 0 ? a * 5 + b : a * b * (L >= 4 ? 10 : 1);
    question = `Quels calculs donnent ${result} ?`;
    const forms = L === 0
      ? [`${result - 7} + 7`, `${result + 9} − 9`, `${result - 12} + 12`, `${result + 4} − 4`]
      : L >= 4
        ? [`${a} × ${b * 10}`, `${a * 10} × ${b}`, `${result - 25} + 25`, `${result * 2} ÷ 2`]
        : [`${a} × ${b}`, `${b} × ${a}`, `${result - 6} + 6`, `${result * 2} ÷ 2`];
    good = shuffle([...new Set(forms)]).slice(0, 3);
    bad = uniq(() => {
      const d = pick([-3, -2, -1, 1, 2, 3]);
      const x = int(2, result - 1);
      return pick([`${x} + ${result - x + d}`, `${result + x + d} − ${x}`]);
    }, 5);
  }
  return { type: 'bubbles', skin, multi: true, items: [...good.map((t) => ({ t, ok: true })), ...bad.map((t) => ({ t, ok: false }))], key: `${question}|${good.join()}`, illustration: '🎯', question, hint: 'Calcule chaque proposition dans ta tête avant de cliquer.', explanation: `Les bonnes réponses étaient : ${good.join(', ')}.` };
}

/* ---------- Chasses aux mots et mots mystères ---------- */
const GROUPS = {
  francais: [
    ['Attrape les verbes à l’infinitif.', 'courir manger finir prendre dormir écrire lire sauter chanter voir', 'maison joli table vite chien rouge souvent bleu arbre'],
    ['Attrape les noms communs.', 'école cheval fenêtre nuage gâteau forêt bateau lampe', 'Paris chanter grand Léa vite Nantes dormir'],
    ['Attrape les adjectifs qualificatifs.', 'immense joyeux fragile minuscule brillant courageux calme rapide', 'soleil courir demain table nager toujours dans'],
    ['Attrape les mots invariables.', 'toujours souvent dans avec sans demain très mais chez', 'chat rouges mangeons grande fleurs partira'],
    ['Attrape les mots au pluriel.', 'chevaux bijoux journaux feux genoux amies travaux', 'cheval bijou journal feu genou amie travail']
  ],
  sciences_hg: [
    ['Attrape les mammifères.', 'baleine chauve-souris dauphin vache lion hérisson orque', 'requin grenouille aigle serpent abeille pingouin truite'],
    ['Attrape les planètes.', 'Mars Vénus Jupiter Saturne Neptune Mercure Uranus', 'Soleil Lune Sirius Pluton comète astéroïde'],
    ['Attrape les états ou les changements de l’eau.', 'glace vapeur liquide fusion évaporation', 'bois sable fer pierre verre'],
    ['Attrape les sources d’énergie renouvelables.', 'vent soleil eau biomasse géothermie marées', 'pétrole charbon gaz-naturel uranium'],
    ['Attrape les êtres vivants.', 'chêne champignon fourmi rosier truite', 'caillou nuage vélo sable verre']
  ],
  histoire_geo: [
    ['Attrape les continents.', 'Europe Afrique Asie Océanie Antarctique', 'France Paris Atlantique Sahara Alpes'],
    ['Attrape les océans.', 'Atlantique Pacifique Indien Arctique', 'Méditerranée Manche Seine Europe Sahara'],
    ['Attrape les fleuves français.', 'Loire Seine Garonne Rhône Rhin', 'Alpes Vosges Jura Pyrénées Corse Manche'],
    ['Attrape les chaînes de montagnes.', 'Alpes Pyrénées Jura Vosges Himalaya Andes', 'Seine Sahara Atlantique Beauce Amazone Méditerranée'],
    ['Attrape les personnages de l’Histoire.', 'Clovis Charlemagne Louis-XIV Napoléon Jeanne-d’Arc', 'Astérix Cendrillon Pinocchio Tintin Obélix']
  ],
  anglais: [
    ['Catch the colours ! (les couleurs)', 'red blue green yellow pink orange purple', 'dog bread chair seven happy rain'],
    ['Catch the animals ! (les animaux)', 'cat horse rabbit sheep duck mouse cow', 'table yellow pencil milk house shoe'],
    ['Catch the food ! (la nourriture)', 'bread cheese apple rice egg chicken carrot', 'window shirt bus teacher garden hat'],
    ['Catch the verbs ! (les verbes)', 'run swim read write jump sing sleep', 'blue monday table happy kitchen green'],
    ['Catch the adjectives ! (les adjectifs)', 'tall small happy cold old fast heavy', 'run chair quickly today bread swim']
  ],
  emc: [
    ['Attrape les symboles de la République française.', 'drapeau-tricolore Marianne La-Marseillaise coq 14-juillet devise', 'tour-Eiffel croissant baguette Astérix béret Mont-Blanc'],
    ['Attrape les gestes qui protègent la planète.', 'trier recycler composter réparer marcher économiser-l’eau', 'gaspiller jeter-par-terre laisser-couler brûler surconsommer'],
    ['Attrape les numéros d’urgence.', '15 17 18 112 114 119', '12 16 10 100 2000 33'],
    ['Attrape les comportements respectueux.', 'écouter aider partager saluer remercier s’excuser', 'se-moquer exclure bousculer insulter mentir'],
    ['Attrape les équipements utiles à vélo.', 'casque freins sonnette gilet-fluo éclairage catadioptres', 'écouteurs téléphone-en-main parapluie-ouvert bandeau-sur-les-yeux']
  ]
};

function wordBubbles(L, subject) {
  const groups = GROUPS[subject];
  if (!groups) return null;
  const n = pick([L, Math.max(0, L - 1), Math.min(4, L + 1)]);
  const [question, good, bad] = subject === 'geometrie' && L >= 2 ? pick(GEO_HARD) : groups[n];
  const clean = (s) => s.replace(/\(.*?\)/, '').replace(/-/g, ' ').replace('chauve souris', 'chauve-souris');
  const goods = shuffle(good.split(' ')).slice(0, 3).map(clean);
  const bads = shuffle(bad.split(' ')).slice(0, 4).map(clean);
  return { type: 'bubbles', skin: pick(['bubble', 'balloon', 'fish']), multi: true, items: [...goods.map((t) => ({ t, ok: true })), ...bads.map((t) => ({ t, ok: false }))], key: `${question}|${[...goods].sort().join()}`, illustration: '🎯', question, hint: 'Lis bien chaque mot avant de cliquer : une seule erreur et c’est raté.', explanation: `Il fallait attraper : ${goods.join(', ')}.` };
}

const WORDS = {
  francais: [
    'LIVRE:On le lit|ÉCOLE:On y apprend|NUAGE:Il flotte dans le ciel|FLEUR:Elle pousse au printemps',
    'JARDIN:On y cultive des légumes|FENÊTRE:On l’ouvre pour aérer|BATEAU:Il navigue|FORÊT:Beaucoup d’arbres',
    'CAHIER:On écrit dedans|SYNONYME:Mot de sens proche|HORIZON:Ligne entre ciel et terre|VOYAGE:On part loin',
    'ADJECTIF:Il qualifie un nom|BOUSSOLE:Elle indique le nord|PARAPLUIE:Il protège de l’averse|MYSTÈRE:Une énigme',
    'CONJUGAISON:Les formes d’un verbe|RYTHME:Il donne le tempo|ARCHIPEL:Un groupe d’îles|SCULPTEUR:Il taille la pierre'
  ],
  sciences_hg: [
    'LUNE:Elle tourne autour de la Terre|GRAINE:Elle donne une plante|SOLEIL:Notre étoile|EAU:Elle gèle à 0 degré',
    'VOLCAN:Il crache de la lave|SQUELETTE:L’ensemble des os|RACINE:Elle puise l’eau dans le sol|GLACE:L’eau sous forme solide',
    'PLANÈTE:La Terre en est une|VAPEUR:L’eau sous forme de gaz|FOSSILE:Trace très ancienne dans la roche|MUSCLE:Il permet de bouger',
    'POUMON:Il sert à respirer|DIGESTION:Elle transforme les aliments|AIMANT:Il attire le fer|INSECTE:La fourmi en est un',
    'PHOTOSYNTHÈSE:Les plantes fabriquent leur matière grâce à la lumière|ÉNERGIE:Le vent peut en fournir|ÉCLIPSE:Le Soleil ou la Lune est caché|CIRCUIT:Le courant y circule'
  ],
  histoire_geo: [
    'ROI:Il dirige un royaume|CARTE:Elle représente un lieu|VILLE:Paris en est une|CHÂTEAU:Le seigneur y vit',
    'FLEUVE:Il se jette dans la mer|ROMAIN:Il a conquis la Gaule|CAPITALE:Paris pour la France|MONTAGNE:Très haut relief',
    'EUROPE:Notre continent|FRISE:On y place les dates|LITTORAL:Le bord de mer|EMPEREUR:Napoléon le fut',
    'MONARCHIE:Gouvernement d’un roi|ÉQUATEUR:Ligne qui partage la Terre|CAMPAGNE:On y voit des champs|CHEVALIER:Il combat à cheval',
    'RÉVOLUTION:1789 en France|MÉTROPOLE:Très grande ville|RENAISSANCE:Époque de François Ier|INDUSTRIE:Elle fabrique en usine'
  ],
  anglais: [
    'DOG:un chien|SUN:le soleil|CAT:un chat|RED:rouge|BOOK:un livre',
    'HOUSE:une maison|APPLE:une pomme|GREEN:vert|HORSE:un cheval|WATER:de l’eau',
    'SCHOOL:l’école|FRIEND:un ami|SUMMER:l’été|MONDAY:lundi|WINTER:l’hiver',
    'KITCHEN:la cuisine|BROTHER:un frère|WEATHER:le temps qu’il fait|HOLIDAY:les vacances|LIBRARY:la bibliothèque',
    'BREAKFAST:le petit-déjeuner|YESTERDAY:hier|BEAUTIFUL:beau, magnifique|MOUNTAIN:la montagne|NEIGHBOUR:un voisin'
  ],
  emc: [
    'AMI:On peut compter sur lui|LOI:Une règle pour tous|VOTE:On le met dans l’urne|AIDE:Un coup de main',
    'RÈGLE:On la respecte en classe|MAIRE:Il dirige la commune|MAIRIE:La maison commune|CASQUE:Il protège la tête à vélo',
    'RESPECT:Traiter les autres avec égards|LIBERTÉ:Premier mot de la devise|ÉGALITÉ:Deuxième mot de la devise|DROIT:Ce qui est permis',
    'LAÏCITÉ:Liberté de croire ou non, et neutralité de l’État|SOLIDARITÉ:S’entraider|MARIANNE:Figure de la République|CITOYEN:Il a des droits et des devoirs',
    'DÉMOCRATIE:Le pouvoir au peuple|PARLEMENT:Il vote les lois|FRATERNITÉ:Troisième mot de la devise|CONSTITUTION:La loi fondamentale'
  ]
};

function letters(L, subject) {
  if (!WORDS[subject]) return null;
  const [word, clue] = pick((subject === 'geometrie' && L >= 2 ? GEO_WORDS[L - 2] : WORDS[subject][L]).split('|')).split(':');
  const question = subject === 'anglais' ? `Écris en anglais : « ${clue} ».` : `Trouve le mot mystère : ${clue.toLowerCase()}.`;
  return { type: 'letters', word, key: word, illustration: '🕵️', question, hint: `Le mot commence par la lettre ${word[0]} et compte ${word.length} lettres.`, explanation: `Le mot était ${word}.` };
}

Object.assign(GROUPS, {
  geometrie: [
    ['Attrape les figures planes.', 'carré rectangle triangle cercle losange', 'cube boule cylindre cône pyramide'],
    ['Attrape les solides.', 'cube boule cylindre cône pyramide pavé', 'carré rectangle triangle cercle losange'],
    ['Attrape les figures à 4 côtés.', 'carré rectangle losange trapèze', 'triangle cercle pentagone hexagone'],
    ['Attrape les instruments de géométrie.', 'règle équerre compas', 'fourchette marteau pinceau balance thermomètre'],
    ['Attrape les polygones.', 'triangle carré rectangle losange pentagone hexagone', 'cercle boule cylindre cône']
  ],
  logique: [
    ['Attrape les nombres pairs.', '2 8 14 20 36 48', '3 7 11 25 39 41'],
    ['Attrape les multiples de 3.', '6 9 12 21 27 33', '10 14 16 22 25 29'],
    ['Attrape les multiples de 4.', '8 12 20 28 36 44', '10 18 22 30 34 42'],
    ['Attrape les appareils qui obéissent à un programme.', 'ordinateur robot calculatrice tablette console', 'marteau ballon fourchette chaise crayon'],
    ['Attrape les nombres premiers.', '2 3 5 7 11 13 17 19', '9 15 21 25 27 33']
  ],
  musique: [
    ['Attrape les notes de musique.', 'do ré mi fa sol la si', 'to pa lu ka bo'],
    ['Attrape les instruments à cordes.', 'violon guitare harpe contrebasse', 'flûte trompette tambour clarinette'],
    ['Attrape les instruments à vent.', 'flûte trompette clarinette saxophone', 'violon harpe tambour piano'],
    ['Attrape les percussions.', 'tambour cymbales xylophone maracas', 'violon flûte harpe trompette'],
    ['Attrape les compositeurs.', 'Mozart Beethoven Vivaldi Bach Debussy', 'Monet Picasso Rodin Pasteur']
  ],
  arts: [
    ['Attrape les couleurs chaudes.', 'rouge orange jaune doré', 'bleu vert violet turquoise'],
    ['Attrape les outils du peintre.', 'pinceau palette chevalet toile', 'marteau râteau fourchette boussole'],
    ['Attrape les couleurs primaires.', 'rouge jaune bleu', 'vert orange violet rose gris marron'],
    ['Attrape les peintres.', 'Monet Picasso Vermeer Delacroix', 'Mozart Vivaldi Pasteur Newton'],
    ['Attrape les genres de tableaux.', 'portrait paysage nature-morte autoportrait', 'sonate opéra roman poème']
  ],
  sante: [
    ['Attrape les fruits.', 'pomme poire fraise cerise kiwi prune', 'carotte pain poireau yaourt riz'],
    ['Attrape les légumes.', 'carotte poireau courgette épinard navet', 'pomme pain fromage riz banane'],
    ['Attrape les sports qui se jouent avec un ballon.', 'football basket handball volley rugby', 'natation judo escrime ski équitation'],
    ['Attrape les bons réflexes d’hygiène.', 'se-laver-les-mains se-doucher aérer se-brosser-les-dents', 'partager-sa-brosse tousser-sur-les-autres garder-ses-chaussettes-sales'],
    ['Attrape les organes.', 'cœur poumon foie estomac cerveau rein', 'fémur biceps tibia ongle']
  ],
  nature: [
    ['Attrape les animaux de la ferme.', 'poule vache cochon mouton chèvre canard', 'lion requin girafe pingouin zèbre'],
    ['Attrape les arbres.', 'chêne sapin hêtre bouleau tilleul', 'tulipe ortie mousse fraisier trèfle'],
    ['Attrape les insectes.', 'abeille fourmi coccinelle papillon mouche', 'araignée escargot ver-de-terre limace'],
    ['Attrape les oiseaux.', 'mésange merle chouette pie cigogne', 'chauve-souris abeille papillon écureuil'],
    ['Attrape les outils du jardinier.', 'râteau bêche arrosoir sécateur brouette', 'stéthoscope pinceau louche compas']
  ]
});
Object.assign(WORDS, Object.fromEntries(Object.entries({
  geometrie: ['CUBE:Un dé en a la forme', 'CERCLE:On le trace au compas', 'ANGLE:Il peut être droit, aigu ou obtus', 'SOMMET:Le point où deux côtés se rejoignent', 'PERIMETRE:La longueur du tour d’une figure'],
  logique: ['ROBOT:Une machine qu’on programme', 'CODE:Des instructions ou un secret', 'BOUCLE:Elle répète des instructions', 'CLAVIER:On y tape les lettres', 'ALGORITHME:Une suite d’instructions pour résoudre un problème'],
  musique: ['NOTE:Do en est une', 'PIANO:Il a des touches noires et blanches', 'VIOLON:On frotte ses cordes avec un archet', 'CHORALE:Un groupe qui chante', 'ORCHESTRE:Beaucoup de musiciens ensemble'],
  arts: ['BLEU:La couleur du ciel', 'PINCEAU:Il sert à peindre', 'PALETTE:On y mélange les couleurs', 'SCULPTURE:Une œuvre en volume', 'AQUARELLE:Peinture à l’eau transparente'],
  sante: ['SPORT:Il fait bouger', 'DENTS:On les brosse', 'SOMMEIL:La nuit il répare le corps', 'MUSCLE:Il permet de bouger', 'VITAMINE:Les fruits en apportent'],
  nature: ['POULE:Elle pond des œufs', 'GRAINE:On la sème', 'ARROSOIR:Il donne à boire aux plantes', 'COMPOST:Les épluchures le deviennent', 'BIODIVERSITE:La variété du vivant']
}).map(([k, list]) => [k, list])));

// Géométrie du CM : vocabulaire plus précis
const GEO_HARD = [
  ['Attrape les figures dont les diagonales sont toujours perpendiculaires.', 'carré losange', 'rectangle parallélogramme trapèze'],
  ['Attrape les figures dont les diagonales ont toujours la même longueur.', 'carré rectangle', 'losange parallélogramme'],
  ['Attrape les solides qui ont une face courbe.', 'cylindre cône boule', 'cube pavé pyramide prisme'],
  ['Attrape les mots du cercle.', 'centre rayon diamètre corde arc', 'arête sommet diagonale face']
];
const GEO_WORDS = [
  'DIAGONALE:Elle relie deux sommets non voisins|DIAMETRE:Il vaut deux rayons',
  'PERPENDICULAIRE:Qui se coupe à angle droit|EQUILATERAL:Triangle à trois côtés égaux',
  'PARALLELOGRAMME:Ses côtés opposés sont parallèles|ISOCELE:Triangle avec deux côtés égaux'
];

const MAKERS = {
  logique: [programGame, lightsGame, programGame, wordBubbles, letters],
  musique: [pianoGame, wordBubbles, letters],
  arts: [mixGame, pixelGame, wordBubbles, letters],
  sante: [wordBubbles, letters],
  nature: [wordBubbles, letters],
  maths: [clock, money, pizza, numberline, balance, abacus, jug, robot, calcBubbles],
  geometrie: [geoboard, mirror, wordBubbles, letters],
  francais: [wordBubbles, letters],
  sciences_hg: [wordBubbles, letters],
  histoire_geo: [wordBubbles, letters],
  anglais: [wordBubbles, letters],
  emc: [wordBubbles, letters]
};

export function generateGames(grade, subject, difficulty) {
  // En 6e : seuls les jeux de maths et de géométrie, au niveau le plus élevé
  const sixieme = grade === '6e';
  // CE1 : mêmes jeux que le CE2, aux réglages les plus simples
  const L = sixieme ? 4 : grade === 'ce1' ? (difficulty === 'difficile' ? 1 : 0) : ['ce2', 'cm1', 'cm2'].indexOf(grade) + ['facile', 'moyen', 'difficile'].indexOf(difficulty);
  const makers = sixieme && subject !== 'maths' && subject !== 'geometrie' ? [] : MAKERS[subject] || [];
  const out = [];
  const seen = new Set();
  const each = subject === 'maths' ? 2 : 5;
  for (const make of new Set(makers)) {
    for (let i = 0; i < each; i++) {
      const exo = make(L, subject);
      if (!exo) continue;
      const id = `gen-${grade}-${subject}-${difficulty}-${exo.type}-${exo.key}`;
      if (seen.has(id)) continue;
      seen.add(id);
      out.push({ ...exo, id, subject, difficulty });
    }
  }
  return out;
}
