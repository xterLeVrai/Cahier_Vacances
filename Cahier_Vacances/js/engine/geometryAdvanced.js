/** Géométrie plus exigeante pour le CM : A = propriétés, B = deux étapes, C = raisonnement. */
const rand = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
const pick = (list) => list[rand(0, list.length - 1)];

// D'abord les erreurs probables (périmètre confondu avec aire…), complétées par des voisins
const ask = (question, good, unit, traps, explanation) => {
  const wrong = new Set(traps.filter((v) => v > 0 && v !== good));
  while (wrong.size > 3) wrong.delete([...wrong][rand(0, wrong.size - 1)]);
  for (let step = 1; wrong.size < 3; step++) {
    if (good - step > 0) wrong.add(good - step);
    if (wrong.size < 3) wrong.add(good + step);
  }
  return [question, `${good}${unit}`, [...wrong].map((v) => `${v}${unit}`), explanation];
};
const fact = (list) => () => [...pick(list)];

const QUADS = ['un carré', 'un losange qui n’est pas un carré', 'un rectangle qui n’est pas un carré', 'un trapèze quelconque'];
const quad = (q, i, why) => [q, QUADS[i], QUADS.filter((_, k) => k !== i), why];
const PROPS = [
  quad('Ses diagonales se coupent en leur milieu, ont la même longueur et sont perpendiculaires. C’est…', 0, 'Les trois propriétés réunies caractérisent le carré.'),
  quad('Ses diagonales se coupent en leur milieu et sont perpendiculaires, mais n’ont pas la même longueur. C’est…', 1, 'Diagonales perpendiculaires et de longueurs différentes : un losange.'),
  quad('Ses diagonales se coupent en leur milieu et ont la même longueur, mais ne sont pas perpendiculaires. C’est…', 2, 'Diagonales égales, non perpendiculaires : un rectangle.'),
  ['Combien d’axes de symétrie a un triangle équilatéral ?', '3', ['1', '2', '6'], 'Chaque axe passe par un sommet et le milieu du côté opposé.'],
  ['Combien d’axes de symétrie a un losange qui n’est pas un carré ?', '2', ['0', '1', '4'], 'Ses deux diagonales.'],
  ['Combien d’axes de symétrie a un triangle isocèle non équilatéral ?', '1', ['0', '2', '3'], 'L’axe passe par le sommet principal.'],
  ['Deux droites sont perpendiculaires à une même troisième droite. Elles sont…', 'parallèles', ['perpendiculaires', 'sécantes', 'confondues avec la troisième'], 'Deux perpendiculaires à une même droite sont parallèles entre elles.'],
  ['Les droites d et e sont parallèles. La droite f est perpendiculaire à d. Par rapport à e, la droite f est…', 'perpendiculaire', ['parallèle', 'confondue', 'sans aucun lien'], 'Ce qui est perpendiculaire à l’une l’est aussi à sa parallèle.'],
  ['Un quadrilatère a 4 côtés de même longueur et un angle droit. C’est…', 'un carré', ['un rectangle non carré', 'un triangle', 'un trapèze quelconque'], 'Un losange avec un angle droit est un carré.'],
  ['Un triangle isocèle dont les côtés égaux ont la même longueur que la base est aussi…', 'équilatéral', ['rectangle', 'quelconque', 'aplati'], 'Ses trois côtés sont alors égaux.'],
  ['Dans un cercle, quelle est la plus longue corde possible ?', 'un diamètre', ['un rayon', 'une corde proche du bord', 'il n’y en a pas'], 'Le diamètre passe par le centre.'],
  ['M est à 5 cm du centre d’un cercle de rayon 4 cm. M est…', 'à l’extérieur du cercle', ['à l’intérieur du cercle', 'sur le cercle', 'au centre du cercle'], '5 cm est plus grand que le rayon.'],
  ['Avec quelles longueurs peut-on construire un triangle ?', '4 cm, 5 cm et 7 cm', ['2 cm, 3 cm et 8 cm', '1 cm, 4 cm et 9 cm', '3 cm, 3 cm et 10 cm'], 'Le plus grand côté doit être plus court que la somme des deux autres.']
];

const ONE_STEP = [
  () => { const c = rand(4, 15); const [name, n] = pick([['pentagone', 5], ['hexagone', 6], ['octogone', 8]]); return ask(`Un ${name} régulier a un périmètre de ${n * c} cm. Combien mesure un côté ?`, c, ' cm', [c + n, c - 1, c + 2], `Il a ${n} côtés égaux : ${n * c} : ${n} = ${c} cm.`); },
  () => { const c = rand(4, 20); return ask(`Un triangle équilatéral a un périmètre de ${3 * c} cm. Combien mesure un côté ?`, c, ' cm', [c + 3, c - 1, 3 * c - 3], `${3 * c} : 3 = ${c} cm.`); },
  () => { const w = rand(3, 12); const l = rand(w + 1, 25); return ask(`Un rectangle a une aire de ${l * w} cm² et une largeur de ${w} cm. Quelle est sa longueur ?`, l, ' cm', [l * w - w, l + w, l - 1], `${l * w} : ${w} = ${l} cm.`); },
  () => { const a = 2 * rand(2, 10); const b = rand(3, 12); return ask(`Un triangle rectangle a des côtés d’angle droit de ${a} cm et ${b} cm. Quelle est son aire ?`, a * b / 2, ' cm²', [a * b, a + b, 2 * (a + b)], `C’est la moitié d’un rectangle : ${a} × ${b} : 2 = ${a * b / 2} cm².`); },
  () => { const r = rand(3, 25); return ask(`Le diamètre d’un cercle mesure ${2 * r} cm. Quel est son rayon ?`, r, ' cm', [4 * r, 2 * r - 2, r + 2], 'Le rayon est la moitié du diamètre.'); }
];

const TWO_STEPS = [
  () => { const c = rand(5, 14); return ask(`Un carré a un périmètre de ${4 * c} cm. Quelle est son aire ?`, c * c, ' cm²', [4 * c, 16 * c, c * c + c], `Côté : ${4 * c} : 4 = ${c} cm, puis aire : ${c} × ${c} = ${c * c} cm².`); },
  () => { const c = rand(5, 14); return ask(`Un carré a une aire de ${c * c} cm². Quel est son périmètre ?`, 4 * c, ' cm', [c, c * c, 2 * c], `Côté : ${c} cm (car ${c} × ${c} = ${c * c}), puis 4 × ${c} = ${4 * c} cm.`); },
  () => { const l = rand(8, 24); const w = rand(3, l - 2); return ask(`Un rectangle a un périmètre de ${2 * (l + w)} cm et une longueur de ${l} cm. Quelle est son aire ?`, l * w, ' cm²', [l * (2 * (l + w) - l), 2 * (l + w), l * w + l], `Largeur : ${l + w} − ${l} = ${w} cm, puis ${l} × ${w} = ${l * w} cm².`); },
  () => { const w = rand(3, 12); const l = rand(w + 1, 20); return ask(`Un rectangle a une aire de ${l * w} cm² et une longueur de ${l} cm. Quel est son périmètre ?`, 2 * (l + w), ' cm', [l + w, l * w, 2 * l + w], `Largeur : ${l * w} : ${l} = ${w} cm, puis 2 × (${l} + ${w}) = ${2 * (l + w)} cm.`); },
  () => { const base = 2 * rand(2, 8); const side = rand(base / 2 + 2, base + 8); return ask(`Un triangle isocèle a un périmètre de ${base + 2 * side} cm et une base de ${base} cm. Combien mesure chacun des deux autres côtés ?`, side, ' cm', [2 * side, side + base / 2, side - 1], `${base + 2 * side} − ${base} = ${2 * side}, puis ${2 * side} : 2 = ${side} cm.`); },
  () => { const r = rand(3, 12); const n = rand(3, 5); return ask(`${n} cercles de rayon ${r} cm sont alignés et se touchent. Quelle est la longueur totale de la rangée ?`, 2 * n * r, ' cm', [n * r, (n + 1) * r, 2 * r + n], `Chaque cercle occupe ${2 * r} cm : ${n} × ${2 * r} = ${2 * n * r} cm.`); },
  () => { const c = rand(3, 15); return ask(`Un cube a des arêtes de ${c} cm. Quelle est la longueur totale de toutes ses arêtes ?`, 12 * c, ' cm', [6 * c, 8 * c, 4 * c], `Un cube a 12 arêtes : 12 × ${c} = ${12 * c} cm.`); }
];

const corner = () => { const a = rand(8, 15); const b = rand(6, 12); return [a, b, rand(2, a - 3), rand(2, b - 3)]; };
const REASONING = [
  () => { const [a, b, c, d] = corner(); return ask(`Dans un coin d’un rectangle de ${a} cm sur ${b} cm, on découpe un rectangle de ${c} cm sur ${d} cm. Quelle est l’aire de la figure restante ?`, a * b - c * d, ' cm²', [a * b, a * b + c * d, (a - c) * (b - d)], `${a} × ${b} − ${c} × ${d} = ${a * b - c * d} cm².`); },
  () => { const [a, b, c, d] = corner(); return ask(`Dans un coin d’un rectangle de ${a} cm sur ${b} cm, on découpe un rectangle de ${c} cm sur ${d} cm. Quel est le périmètre de la figure restante ?`, 2 * (a + b), ' cm', [2 * (a + b) - 2 * (c + d), 2 * (a + b) - c - d, 2 * (a + b) + c + d], `Le contour garde la même longueur que celui du grand rectangle : 2 × (${a} + ${b}) = ${2 * (a + b)} cm.`); },
  () => { const c = rand(3, 12); return ask(`Un carré a des côtés de ${c} cm. On double la longueur de ses côtés. Quelle est la nouvelle aire ?`, 4 * c * c, ' cm²', [2 * c * c, 8 * c, c * c], `Nouveau côté : ${2 * c} cm. Aire : ${2 * c} × ${2 * c} = ${4 * c * c} cm², soit 4 fois plus.`); },
  () => { const l = rand(3, 8); const w = rand(2, 6); const h = rand(2, 5); return ask(`Combien de cubes de 1 cm d’arête faut-il pour remplir une boîte de ${l} cm sur ${w} cm sur ${h} cm ?`, l * w * h, ' cubes', [l * w, l + w + h, 2 * (l * w + l * h + w * h)], `${l * w} cubes par couche, ${h} couches : ${l * w * h} cubes.`); },
  () => { const c = rand(2, 12); return ask(`Quelle surface de carton faut-il pour les 6 faces d’un cube de ${c} cm d’arête, sans languettes ?`, 6 * c * c, ' cm²', [c * c, 4 * c * c, 12 * c], `6 faces de ${c * c} cm² : ${6 * c * c} cm².`); },
  () => { const l = rand(12, 30); const w = rand(8, l - 2); const door = rand(2, 4); const price = rand(2, 9); return ask(`On clôture un terrain de ${l} m sur ${w} m en laissant une entrée de ${door} m. Le grillage coûte ${price} € le mètre. Quel est le prix ?`, (2 * (l + w) - door) * price, ' €', [2 * (l + w) * price, (l + w - door) * price, l * w * price], `Grillage : ${2 * (l + w)} − ${door} = ${2 * (l + w) - door} m, puis × ${price} €.`); },
  () => { const s = rand(4, 12); const n = rand(3, 6); return ask(`On assemble en ligne ${n} carrés de ${s} cm de côté pour former un grand rectangle. Quel est son périmètre ?`, 2 * (n + 1) * s, ' cm', [4 * n * s, n * s + s, 2 * n * s], `Longueur ${n * s} cm, largeur ${s} cm : périmètre ${2 * (n + 1) * s} cm.`); },
  () => { const l = rand(2, 9); const w = rand(15, 95); return ask(`Un rectangle mesure ${l} m de long et ${w} cm de large. Quel est son périmètre en centimètres ?`, 2 * (100 * l + w), ' cm', [2 * (l + w), 100 * l + w, 2 * (10 * l + w)], `${l} m = ${100 * l} cm, puis 2 × (${100 * l} + ${w}) = ${2 * (100 * l + w)} cm.`); }
];

const props = fact(PROPS);
const A = [...ONE_STEP, props, props, props];

// Par classe (ce2, cm1, cm2) et par niveau ; null = la banque de base
export const PLAN = [
  [null, null, null],
  [null, A, [...A, ...TWO_STEPS]],
  [A, [...TWO_STEPS, props, props], [...REASONING, ...TWO_STEPS]]
];

const COUNTING = /nombre de côtés|combien de (côtés|sommets)|figure géométrique|unité de mesure à ce qu/i;
const ONE_FORMULA = /^(quel est le périmètre d.un (rectangle|carré)|calcule l.aire d.un (rectangle|carré)|quelle est l.aire d.un (rectangle|carré))/i;

/** Écarte des autres banques les questions trop faciles pour la classe. */
export function tooEasy(exo, grade) {
  if (exo.subject !== 'geometrie' || grade === 'ce2') return false;
  const q = String(exo.question || '');
  if (grade === 'cm1') return exo.difficulty === 'difficile' && (COUNTING.test(q) || ONE_FORMULA.test(q));
  return COUNTING.test(q) || (exo.difficulty !== 'facile' && ONE_FORMULA.test(q));
}
