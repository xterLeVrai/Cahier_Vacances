// La géométrie a son propre cahier : on la sépare des nombres et calculs, et on la complète.
import { fitsGrade } from './programme.js';
import { PLAN } from './geometryAdvanced.js';

export const GEO_SUBJECT = { id: 'geometrie', name: 'Géométrie', icon: '📐' };

const GEO = /triangle|carré(?!ment)|rectangle|cercle|losange|polygone|quadrilatère|pentagone|hexagone|(?<!\p{L})angles?(?!\p{L})|parallèle|perpendiculaire|symétri|(?<!\p{L})solide|(?<!\p{L})cube|pavé|pyramide|cylindre|(?<!\p{L})cône|sphère|arête|périmètre|(?<!\p{L})aire(?!\p{L})|diamètre|(?<!\p{L})segment|géométri|équerre|compas|quelle figure/iu;
const NOT_GEO = /dé à|pile|libraire|au carré/i;

const textOf = (exo) => [exo.question, ...(exo.pairs || []).map((p) => `${p.left} ${p.right}`), ...(exo.categories || []).map((c) => c.label)].filter(Boolean).join(' ');

export function splitGeometry(exercises) {
  return exercises.map((exo) => (exo.subject === 'maths' && GEO.test(textOf(exo)) && !NOT_GEO.test(textOf(exo)) ? { ...exo, subject: GEO_SUBJECT.id } : exo));
}

const rand = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
const pick = (list) => list[rand(0, list.length - 1)];
const shuffle = (list) => {
  const a = [...list];
  for (let i = a.length - 1; i > 0; i--) {
    const j = rand(0, i);
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
};
const near = (v, unit) => {
  const wrong = new Set();
  while (wrong.size < 3) {
    const w = v + pick([-4, -3, -2, -1, 1, 2, 3, 4, 6, 8]);
    if (w > 0 && w !== v) wrong.add(w);
  }
  return [`${v}${unit}`, [...wrong].map((w) => `${w}${unit}`)];
};

const POLYGONS = [['un triangle', 3], ['un carré', 4], ['un rectangle', 4], ['un losange', 4], ['un pentagone', 5], ['un hexagone', 6], ['un octogone', 8]];
const SOLIDS = [['un cube', 6, 8, 12], ['un pavé droit', 6, 8, 12], ['une pyramide à base carrée', 5, 5, 8], ['un prisme à base triangulaire', 5, 6, 9]];
const OBJECTS = [['Un dé à jouer', 'un cube'], ['Une boîte à chaussures', 'un pavé droit'], ['Un ballon de football', 'une boule'], ['Une boîte de conserve', 'un cylindre'], ['Un cornet de glace', 'un cône'], ['Le grand tombeau de Khéops, en Égypte,', 'une pyramide']];
const FACTS = [
  // [niveau minimal, question, bonne réponse, mauvaises réponses, explication]
  [0, 'Combien d’angles droits possède un rectangle ?', '4', ['2', '1', '3'], 'Les quatre angles d’un rectangle sont droits.'],
  [0, 'Quel instrument sert à vérifier un angle droit ?', 'l’équerre', ['le compas', 'la gomme', 'le thermomètre'], 'On place l’équerre dans le coin.'],
  [0, 'Quel instrument sert à tracer un cercle ?', 'le compas', ['l’équerre', 'le rapporteur', 'la règle'], 'La pointe marque le centre.'],
  [0, 'Qu’est-ce qu’un carré a de particulier ?', '4 côtés égaux et 4 angles droits', ['3 côtés égaux', 'aucun angle droit', '5 côtés'], 'C’est aussi un rectangle particulier.'],
  [0, 'Le milieu d’un segment est un point placé…', 'à la même distance des deux bouts', ['plus près d’un bout', 'en dehors du segment', 'à un des bouts'], 'Il partage le segment en deux parties égales.'],
  [0, 'Une figure a un axe de symétrie si…', 'en la pliant, les deux moitiés se superposent', ['elle a quatre côtés', 'elle est coloriée', 'elle est très grande'], 'Le pli est l’axe de symétrie.'],
  [0, 'Combien d’axes de symétrie possède un carré ?', '4', ['1', '2', '8'], 'Deux passent par les milieux, deux par les diagonales.'],
  [1, 'Combien d’axes de symétrie possède un rectangle qui n’est pas un carré ?', '2', ['4', '1', '0'], 'Les diagonales ne sont pas des axes de symétrie.'],
  [1, 'Deux droites qui se coupent en formant un angle droit sont…', 'perpendiculaires', ['parallèles', 'confondues', 'symétriques'], 'On le vérifie à l’équerre.'],
  [1, 'Deux droites qui ne se croisent jamais, avec un écart toujours égal, sont…', 'parallèles', ['perpendiculaires', 'sécantes', 'obliques'], 'Comme les rails d’une voie droite.'],
  [1, 'Un angle plus petit qu’un angle droit est un angle…', 'aigu', ['obtus', 'plat', 'droit'], 'Il est plus pointu que le coin d’une feuille.'],
  [1, 'Un angle plus grand qu’un angle droit (mais plus petit qu’un angle plat) est un angle…', 'obtus', ['aigu', 'droit', 'nul'], 'Il est plus ouvert que le coin d’une feuille.'],
  [1, 'Un losange a…', '4 côtés de même longueur', ['4 angles forcément droits', '3 côtés', '2 côtés seulement égaux'], 'Ses angles ne sont pas forcément droits.'],
  [2, 'Un triangle qui a trois côtés égaux est…', 'équilatéral', ['isocèle rectangle', 'rectangle', 'quelconque'], '« Équi » veut dire égal.'],
  [2, 'Un triangle qui a un angle droit est un triangle…', 'rectangle', ['équilatéral', 'obtus', 'rond'], 'On le repère à l’équerre.'],
  [2, 'Un triangle qui a deux côtés de même longueur est…', 'isocèle', ['quelconque', 'parallèle', 'droit'], 'Ces deux côtés sont égaux.'],
  [2, 'La distance entre le centre d’un cercle et un point du cercle s’appelle…', 'le rayon', ['le diamètre', 'le périmètre', 'l’arête'], 'Le diamètre vaut deux rayons.']
];

function makers(L) {
  const size = () => rand(2, 6 + L * 4);
  return [
    () => { const [name, n] = pick(POLYGONS); return [`Combien de côtés a ${name} ?`, `${n}`, ['3', '4', '5', '6', '8'].filter((x) => x !== `${n}`), `${name[0].toUpperCase()}${name.slice(1)} a ${n} côtés.`]; },
    () => { const [name, n] = pick(POLYGONS); return [`Combien de sommets a ${name} ?`, `${n}`, ['3', '4', '5', '6', '8'].filter((x) => x !== `${n}`), 'Un polygone a autant de sommets que de côtés.']; },
    () => { const c = size(); const [good, wrong] = near(4 * c, ' cm'); return [`Un carré a des côtés de ${c} cm. Quel est son périmètre ?`, good, wrong, `4 × ${c} = ${4 * c} cm.`]; },
    () => { const l = size() + 1; const w = rand(1, l - 1); const [good, wrong] = near(2 * (l + w), ' cm'); return [`Un rectangle mesure ${l} cm de long et ${w} cm de large. Quel est son périmètre ?`, good, wrong, `2 × (${l} + ${w}) = ${2 * (l + w)} cm.`]; },
    () => { const [a, b, c] = [size() + 2, size() + 2, size() + 2].sort((x, y) => x - y); if (a + b <= c) return null; const [good, wrong] = near(a + b + c, ' cm'); return [`Un triangle a des côtés de ${a} cm, ${b} cm et ${c} cm. Quel est son périmètre ?`, good, wrong, `${a} + ${b} + ${c} = ${a + b + c} cm.`]; },
    () => { const [object, solid] = pick(OBJECTS); return [`${object} a la forme…`, solid.replace(/^une? /, m => (m === 'une ' ? 'd’une ' : 'd’un ')), ['un cube', 'un pavé droit', 'une boule', 'un cylindre', 'un cône', 'une pyramide'].filter((s) => s !== solid).map((s) => (s.startsWith('une ') ? `d’${s}` : `d’${s}`)), `C’est ${solid}.`]; },
    () => { const [name, f, s, a] = pick(SOLIDS.slice(0, L > 1 ? 4 : 3)); const [what, v] = pick([['faces', f], ['sommets', s], ['arêtes', a]]); const [good, wrong] = near(v, ''); return [`Combien ${what.startsWith('a') ? 'd’' : 'de '}${what} possède ${name} ?`, good, wrong, `${name[0].toUpperCase()}${name.slice(1)} a ${f} faces, ${s} sommets et ${a} arêtes.`]; },
    () => { const [, q, good, wrong, why] = pick(FACTS.filter((f) => f[0] <= Math.ceil(L / 2))); return [q, good, wrong, why]; },
    // À partir du CM1 : côtés manquants et surfaces
    L >= 2 && (() => { const c = size(); const [good, wrong] = near(c, ' cm'); return [`Le périmètre d’un carré est de ${4 * c} cm. Combien mesure un côté ?`, good, wrong, `${4 * c} : 4 = ${c} cm.`]; }),
    L >= 1 && (() => { const l = rand(3, 9); const w = rand(2, 6); const [good, wrong] = near(l * w, ''); return [`Un rectangle est pavé de ${w} rangées de ${l} carreaux. Combien de carreaux contient-il ?`, good, wrong, `${w} × ${l} = ${l * w} carreaux.`]; }),
    L >= 2 && (() => { const l = size() + 2; const w = size(); const [good, wrong] = near(l * w, ' cm²'); return [`Quelle est l’aire d’un rectangle de ${l} cm sur ${w} cm ?`, good, wrong, `${l} × ${w} = ${l * w} cm².`]; }),
    L >= 3 && (() => { const r = size(); const [good, wrong] = near(2 * r, ' cm'); return [`Un cercle a un rayon de ${r} cm. Quel est son diamètre ?`, good, wrong, 'Le diamètre est le double du rayon.']; }),
    L >= 3 && (() => { const l = size() + 4; const w = rand(2, l - 1); const [good, wrong] = near(w, ' cm'); return [`Un rectangle a un périmètre de ${2 * (l + w)} cm et une longueur de ${l} cm. Quelle est sa largeur ?`, good, wrong, `La moitié du périmètre est ${l + w} cm ; ${l + w} − ${l} = ${w} cm.`]; })
  ].filter(Boolean);
}

export function geometryExercises(grade, count = 40) {
  const g = ['ce2', 'cm1', 'cm2'].indexOf(grade);
  return ['facile', 'moyen', 'difficile'].flatMap((difficulty, d) => {
    const L = g + d;
    const list = PLAN[g][d] || makers(L);
    const seen = new Set();
    const out = [];
    for (let i = 0; out.length < count && i < count * 30; i++) {
      // Au CE2, pas d'aire en cm² (classes supérieures)
      const item = list[i % list.length]();
      if (!item) continue;
      const [question, good, wrong, explanation] = item;
      if (seen.has(question) || (g === 0 && question.includes('aire d’'))) continue;
      if (!fitsGrade({ subject: GEO_SUBJECT.id, question, choices: [good, ...wrong], explanation }, grade)) continue;
      seen.add(question);
      const choices = shuffle([good, ...shuffle(wrong).slice(0, 3)]);
      out.push({ id: `geo-${grade}-${difficulty}-${out.length + 1}`, subject: GEO_SUBJECT.id, difficulty, type: 'qcm', question, choices, answerIndex: choices.indexOf(good), explanation, hint: 'Dessine la figure sur une feuille pour t’aider.', illustration: '📐' });
    }
    return out;
  });
}
