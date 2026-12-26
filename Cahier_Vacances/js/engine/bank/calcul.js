/** Maths et Logique : 20 problèmes par bloc, aux nombres fixes (mêmes questions à chaque visite). */
const rng = (seed) => () => {
  seed = (seed * 48271) % 2147483647;
  return seed / 2147483647;
};
const NAMES = ['Lina', 'Noé', 'Jade', 'Adam', 'Zoé', 'Louis', 'Mila', 'Hugo', 'Emma', 'Tom'];

/** L : 0 (CE2 facile) à 8 (CM2 difficile). */
function maths(L, n, int) {
  const g = Math.floor(L / 3);
  const d = L % 3;
  const who = NAMES[(n + L) % NAMES.length];
  const base = [30, 80, 200, 500, 1000, 5000, 10000, 50000, 100000][L];
  const a = int(Math.ceil(base / 4), base);
  const b = int(Math.ceil(base / 8), Math.ceil(base / 2));
  const t = int(2, [3, 5, 5, 6, 9, 12, 12, 25, 45][L]);
  const u = int(2, [5, 5, 9, 9, 9, 12, 12, 15, 25][L]);
  const kinds = [
    () => [`${who} a ${a} billes et en gagne ${b}. Combien de billes cela fait-il ?`, a + b, `${a} + ${b} = ${a + b}.`],
    () => [`Une bibliothèque avait ${a + b} livres. On en prête ${b}. Combien en reste-t-il ?`, a, `${a + b} − ${b} = ${a}.`],
    () => [`${who} prépare ${t} sachets de ${u} biscuits. Combien de biscuits faut-il ?`, t * u, `${t} × ${u} = ${t * u}.`],
    () => [`On range ${t * u} œufs dans ${u} boîtes identiques. Combien d’œufs par boîte ?`, t, `${t * u} ÷ ${u} = ${t}.`],
    () => (g === 0
      ? [`Quel nombre est égal à ${t} dizaines et ${u % 10} unités ?`, t * 10 + (u % 10), `${t} × 10 + ${u % 10} = ${t * 10 + (u % 10)}.`]
      : [`Quel est le périmètre d’un rectangle de ${a % 90 + 5} cm sur ${u} cm (réponse en cm) ?`, 2 * (a % 90 + 5 + u), `2 × (${a % 90 + 5} + ${u}) = ${2 * (a % 90 + 5 + u)}.`]),
    () => (g === 2 && d > 0
      ? [`Un sachet contient ${u * 4} bonbons. ${who} en mange ${d === 1 ? 'un quart' : 'les trois quarts'}. Combien en reste-t-il ?`, d === 1 ? u * 3 : u, `Un quart de ${u * 4}, c’est ${u}.`]
      : [`${who} paie un jouet de ${u + t} € avec un billet de ${Math.ceil((u + t + 1) / 10) * 10} €. Combien d’euros lui rend-on ?`, Math.ceil((u + t + 1) / 10) * 10 - (u + t), `On calcule la différence : ${Math.ceil((u + t + 1) / 10) * 10} − ${u + t} = ${Math.ceil((u + t + 1) / 10) * 10 - (u + t)}.`]),
    () => (g === 0
      ? [`Quel est le double de ${a} ?`, a * 2, `${a} + ${a} = ${a * 2}.`]
      : [`Combien de minutes y a-t-il dans ${1 + t % 4} h ${u * 2} min ?`, (1 + t % 4) * 60 + u * 2, `1 h = 60 min, donc ${(1 + t % 4) * 60} + ${u * 2} = ${(1 + t % 4) * 60 + u * 2}.`]),
    () => (d === 0
      ? [`Combien de centimètres y a-t-il dans ${t} mètres et ${u} centimètres ?`, t * 100 + u, `1 m = 100 cm, donc ${t * 100} + ${u} = ${t * 100 + u}.`]
      : [`${who} achète ${t} cahiers à ${u} € et un stylo à ${d + 1} €. Combien paie-t-on en euros ?`, t * u + d + 1, `${t} × ${u} + ${d + 1} = ${t * u + d + 1}.`])
  ];
  return kinds[n % kinds.length]();
}

// « que Emma » s'écrit « qu’Emma »
const que = (name) => (/^[AEÉIHO]/.test(name) ? `qu’${name}` : `que ${name}`);

function logique(L, n, int) {
  const step = int(2, [3, 4, 6, 7, 9, 12, 15, 25, 40][L]);
  const start = int(1, [10, 20, 30, 50, 80, 100, 200, 300, 500][L]);
  const first = int(0, 9);
  const [p, q, r] = [0, 3, 6].map((i) => NAMES[(first + i) % NAMES.length]);
  const age = int(6, 12);
  const x = int(2, 5 + L);
  const kinds = [
    () => {
      const s = [0, 1, 2, 3].map((i) => start + i * step);
      return [`Complète la suite : ${s.join(', ')}, …`, start + 4 * step, `On ajoute ${step} à chaque fois.`];
    },
    () => {
      const s = [0, 1, 2, 3].map((i) => start + (6 - i) * step);
      return [`Complète la suite qui descend : ${s.join(', ')}, …`, start + 2 * step, `On enlève ${step} à chaque fois.`];
    },
    () => {
      const [verb, who] = [['court plus vite', 'court le moins vite'], ['saute plus haut', 'saute le moins haut'], ['a plus de billes', 'a le moins de billes'], ['lit plus de livres', 'lit le moins de livres']][int(0, 3)];
      return [`${p} ${verb} ${que(q)}. ${q} ${verb} ${que(r)}. Qui ${who} ?`, r, `${p} passe avant ${q}, qui passe avant ${r}.`, [p, q]];
    },
    () => [`${p} a ${age} ans. ${q} a ${x} ans de plus. ${r} a 1 an de moins ${que(q)}. Quel âge a ${r} ?`, age + x - 1, `${q} a ${age + x} ans.`],
    () => [`Je pense à un nombre, je le multiplie par 2 puis j’ajoute ${x}. J’obtiens ${2 * start + x}. Quel est ce nombre ?`, start, `On enlève ${x}, puis on partage en deux.`],
    () => {
      const s = L < 3 ? [start, start + 1, start + 3, start + 6] : [x, x * 2, x * 4, x * 8];
      return L < 3
        ? [`Les écarts grandissent : ${s.join(', ')}, …`, start + 10, 'On ajoute 1, puis 2, puis 3, puis 4.']
        : [`Chaque nombre est le double du précédent : ${s.join(', ')}, …`, x * 16, `${x * 8} × 2 = ${x * 16}.`];
    },
    () => {
      const shapes = ['🔴', '🔵', '🟢', '🟡'];
      const size = L < 3 ? 2 : L < 6 ? 3 : 4;
      const shift = int(0, 3);
      const unit = shapes.slice(0, size).map((_, i) => shapes[(i + shift) % 4]);
      const length = size * 2 + int(1, size);
      const seq = Array.from({ length }, (_, i) => unit[i % size]);
      return [`Quelle couleur continue la frise ${seq.join(' ')} … ?`, unit[length % size], 'Le même motif se répète.', shapes.filter((c) => c !== unit[length % size])];
    },
    () => {
      const dirs = ['nord', 'est', 'sud', 'ouest'];
      const from = int(0, 3);
      const turns = int(1, 3 + Math.floor(L / 2));
      const to = (from + turns) % 4;
      return [`Un robot regarde vers ${['le nord', 'l’est', 'le sud', 'l’ouest'][from]}. Il fait ${turns} quart${turns > 1 ? 's' : ''} de tour à droite. Vers où regarde-t-il ?`, dirs[to], 'À droite : nord, est, sud, ouest.', dirs.filter((c) => c !== dirs[to])];
    }
  ];
  return kinds[n % kinds.length]();
}

/** Renvoie 9 blocs de 20 lignes « question|bonne|fausse|fausse|fausse ». */
export function buildCalcul(subject) {
  const make = subject === 'maths' ? maths : logique;
  const seen = new Set();
  return Array.from({ length: 9 }, (_, L) => {
    const next = rng((subject === 'maths' ? 7919 : 104729) * (L + 1));
    const int = (a, b) => a + Math.floor(next() * (b - a + 1));
    const lines = [];
    for (let i = 0; lines.length < 20 && i < 2000; i++) {
      // i avance même en cas de doublon, pour changer de nombres
      const [question, good, explanation, pool] = make(L, lines.length, int);
      if (seen.has(question)) continue;
      seen.add(question);
      const wrong = pool
        ? pool.slice(0, 3)
        : [1, 10, -1, 2, -10, -2, 5].map((o) => [next(), good + o]).sort((x, y) => x[0] - y[0]).map((x) => x[1]).filter((v) => v >= 0).slice(0, 3);
      lines.push({ question, good: String(good), wrong: wrong.map(String), explanation });
    }
    return lines;
  });
}
