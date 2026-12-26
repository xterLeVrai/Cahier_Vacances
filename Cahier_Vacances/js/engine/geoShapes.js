// Figures de l'atelier de géométrie. Les bonnes réponses sont calculées à partir des tracés.
const regular = (n, r, turn = -Math.PI / 2) => Array.from({ length: n }, (_, i) => [r * Math.cos(turn + (2 * Math.PI * i) / n), r * Math.sin(turn + (2 * Math.PI * i) / n)]);

export const SHAPES = {
  carre: { name: 'un carré', points: [[-26, -26], [26, -26], [26, 26], [-26, 26]] },
  rectangle: { name: 'un rectangle', points: [[-38, -20], [38, -20], [38, 20], [-38, 20]] },
  losange: { name: 'un losange', points: [[0, -41], [25, 0], [0, 41], [-25, 0]] },
  parallelogramme: { name: 'un parallélogramme', points: [[-25, -22], [43, -22], [25, 22], [-43, 22]] },
  trapeze: { name: 'un trapèze', points: [[-20, -22], [20, -22], [40, 22], [-40, 22]] },
  trapezeRectangle: { name: 'un trapèze rectangle', points: [[-32, -24], [8, -24], [36, 24], [-32, 24]] },
  cerfVolant: { name: 'un cerf-volant', points: [[0, -38], [28, -16], [0, 44], [-28, -16]] },
  quadrilatere: { name: 'un quadrilatère quelconque', points: [[-42, -6], [4, -38], [36, 28], [-12, 18]] },
  triangleEquilateral: { name: 'un triangle équilatéral', points: [[0, -34], [35, 26.6], [-35, 26.6]] },
  triangleIsocele: { name: 'un triangle isocèle', points: [[0, -42], [24, 30], [-24, 30]] },
  triangleRectangle: { name: 'un triangle rectangle', points: [[-32, -30], [40, 26], [-32, 26]] },
  triangleRectangleIsocele: { name: 'un triangle rectangle isocèle', points: [[-30, -30], [30, 30], [-30, 30]] },
  triangleQuelconque: { name: 'un triangle quelconque', points: [[-44, 20], [40, 26], [-16, -26]] },
  triangleObtus: { name: 'un triangle avec un angle obtus', points: [[-44, 16], [44, 16], [-18, -8]] },
  pentagone: { name: 'un pentagone régulier', points: regular(5, 38) },
  maison: { name: 'un pentagone', points: [[-28, -6], [0, -42], [28, -6], [28, 30], [-28, 30]] },
  hexagone: { name: 'un hexagone régulier', points: regular(6, 38, 0) },
  equerre: { name: 'un hexagone en forme de L', points: [[-32, -32], [0, -32], [0, 0], [32, 0], [32, 32], [-32, 32]] },
  octogone: { name: 'un octogone régulier', points: regular(8, 38, Math.PI / 8) },
  cercle: { name: 'un cercle', curve: [30, 30] },
  ovale: { name: 'un ovale', curve: [40, 27] }
};

const minus = (a, b) => [a[0] - b[0], a[1] - b[1]];
const size = (v) => Math.hypot(v[0], v[1]);
const cosine = (a, b) => (a[0] * b[0] + a[1] * b[1]) / (size(a) * size(b));

export function properties(id) {
  const p = SHAPES[id].points;
  if (!p) return { curve: true, sides: 0, right: 0, equal: false, pair: false, parallel: 0, diagonals: false, regular: false };
  const n = p.length;
  const edges = p.map((a, i) => minus(p[(i + 1) % n], a));
  const lengths = edges.map(size);
  const cos = edges.map((e, i) => cosine(e, edges[(i + n - 1) % n]));
  const equal = Math.max(...lengths) - Math.min(...lengths) < 1;
  return {
    curve: false,
    sides: n,
    right: cos.filter((c) => Math.abs(c) < 0.01).length,
    equal,
    pair: lengths.some((a, i) => lengths.some((b, j) => i < j && Math.abs(a - b) < 1)),
    parallel: n === 4 ? [0, 1].filter((i) => Math.abs(Math.abs(cosine(edges[i], edges[i + 2])) - 1) < 0.001).length : 0,
    diagonals: n === 4 && Math.abs(cosine(minus(p[2], p[0]), minus(p[3], p[1]))) < 0.01,
    regular: equal && Math.max(...cos) - Math.min(...cos) < 0.01
  };
}

const EASY = ['carre', 'rectangle', 'losange', 'triangleEquilateral', 'triangleQuelconque', 'triangleRectangle', 'pentagone', 'hexagone', 'octogone', 'cercle', 'ovale', 'trapeze'];
const ALL = Object.keys(SHAPES);

export const LEVELS = [
  { label: 'Facile', pool: EASY, goals: [
    ['les cercles', (s) => s.id === 'cercle', 'Un cercle est rond de la même façon partout : un ovale est allongé.'],
    ['les carrés', (s) => s.sides === 4 && s.equal && s.right === 4, '4 côtés égaux et 4 angles droits.'],
    ['les rectangles (un carré en est un aussi)', (s) => s.sides === 4 && s.right === 4, '4 angles droits.'],
    ['les triangles', (s) => s.sides === 3, '3 côtés.'],
    ['les polygones à 4 côtés', (s) => s.sides === 4, '4 côtés, quelle que soit la forme.']
  ] },
  { label: 'Moyen', pool: ALL, goals: [
    ['les losanges (un carré en est un aussi)', (s) => s.sides === 4 && s.equal, '4 côtés de même longueur.'],
    ['les figures qui ont au moins un angle droit', (s) => s.right > 0, 'Vérifie les coins comme avec une équerre.'],
    ['les triangles rectangles', (s) => s.sides === 3 && s.right === 1, 'Un triangle avec un angle droit.'],
    ['les triangles isocèles (au moins deux côtés égaux)', (s) => s.sides === 3 && s.pair, 'Un triangle équilatéral est aussi isocèle.'],
    ['les parallélogrammes', (s) => s.parallel === 2, 'Les côtés opposés sont parallèles deux à deux : carrés, rectangles et losanges en font partie.'],
    ['les polygones de plus de 4 côtés', (s) => s.sides > 4, 'Compte les côtés un par un.']
  ] },
  { label: 'Expert', pool: ALL, goals: [
    ['les polygones réguliers', (s) => s.regular, 'Tous les côtés égaux et tous les angles égaux : un losange ne suffit pas.'],
    ['les quadrilatères dont les diagonales sont perpendiculaires', (s) => s.diagonals, 'Imagine les deux diagonales : carré, losange, cerf-volant.'],
    ['les parallélogrammes qui ne sont pas des rectangles', (s) => s.parallel === 2 && s.right === 0, 'Côtés opposés parallèles, sans angle droit.'],
    ['les quadrilatères avec une seule paire de côtés parallèles', (s) => s.sides === 4 && s.parallel === 1, 'Ce sont des trapèzes.'],
    ['les polygones qui ont exactement 2 angles droits', (s) => s.right === 2, 'Compte les angles droits, pas les côtés.']
  ] }
];

const pick = (list) => list[Math.floor(Math.random() * list.length)];
const mix = (list) => list.map((v) => [Math.random(), v]).sort((a, b) => a[0] - b[0]).map((x) => x[1]);
const matches = (id, test) => test({ id, ...properties(id) });

/** Douze figures, dont 3 à 5 bonnes réponses. */
export function shapeRound(level) {
  const { pool, goals } = LEVELS[level];
  const [label, test, why] = pick(goals);
  const good = mix(pool.filter((id) => matches(id, test)));
  const bad = mix(pool.filter((id) => !matches(id, test)));
  // Pour les cercles, l'ovale est toujours là : c'est le piège à repérer
  if (bad.includes('ovale') && good.includes('cercle')) bad.sort((a, b) => (b === 'ovale') - (a === 'ovale'));
  const count = 3 + Math.floor(Math.random() * 3);
  const list = mix([
    ...Array.from({ length: count }, (_, i) => good[i % good.length]),
    ...Array.from({ length: 12 - count }, (_, i) => bad[i % bad.length])
  ]);
  return { label, why, list, wanted: list.map((id) => matches(id, test)) };
}
