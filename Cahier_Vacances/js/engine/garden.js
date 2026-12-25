/** Calcul du jardin à partir du nombre de bonnes réponses (déjà enregistré par élève). */
const PLANTS = [
  ['🌻', 'Tournesol'], ['🥕', 'Carotte'], ['🍅', 'Tomate'], ['🍓', 'Fraise'],
  ['🌷', 'Tulipe'], ['🥬', 'Salade'], ['🎃', 'Citrouille'], ['🌽', 'Maïs'],
  ['🌹', 'Rose'], ['🫐', 'Myrtille'], ['🥒', 'Courgette'], ['🍎', 'Pommier']
];
const ANIMALS = [
  [5, '🐔', 'la poule Rousse', 'Cot cot ! Rousse a pondu un œuf 🥚'],
  [20, '🐔', 'la poule Plume', 'Plume gratte la terre : cot !'],
  [35, '🐓', 'le coq Clairon', 'Cocorico !'],
  [55, '🐣', 'un premier poussin', 'Piou piou !'],
  [80, '🐔', 'la poule Noisette', 'Noisette fait sa toilette dans la poussière.'],
  [110, '🐥', 'un deuxième poussin', 'Piou ! Il suit sa maman.'],
  [150, '🦆', 'une cane', 'Coin coin !'],
  [200, '🐇', 'un lapin', 'Le lapin remue le nez.'],
  [260, '🐐', 'une chèvre', 'Bêêê !'],
  [330, '🦢', 'une oie', 'L’oie monte la garde !']
];
const DECOR = [
  [15, '🐝', 'des abeilles'], [45, '🦋', 'un papillon'], [95, '🐞', 'une coccinelle'],
  [130, '🦔', 'un hérisson'], [230, '🌳', 'un grand arbre'], [400, '🌈', 'un arc-en-ciel']
];
const SOW_EVERY = 8; // une nouvelle graine toutes les 8 bonnes réponses
const GROW = 4; // puis un stade de plus toutes les 4

export function gardenState(total) {
  const plots = PLANTS.map(([icon, name], i) => {
    const sownAt = i * SOW_EVERY;
    const stage = total < sownAt ? 0 : Math.min(3, 1 + Math.floor((total - sownAt) / GROW));
    const icons = ['', '🌱', '🌿', icon];
    const labels = ['Parcelle vide : continue à jouer !', `${name} : la graine a germé.`, `${name} : la plante grandit.`, `${name} : prête à récolter !`];
    return { stage, icon: icons[stage], label: labels[stage] };
  });
  const animals = ANIMALS.filter(([at]) => total >= at).map(([, icon, name, cry]) => ({ icon, name, cry }));
  const decor = DECOR.filter(([at]) => total >= at).map(([, icon, name]) => ({ icon, name }));
  const steps = [
    ...ANIMALS.map(([at, , name]) => ({ at, label: `${name} arrive au poulailler` })),
    ...DECOR.map(([at, , name]) => ({ at, label: `du nouveau au jardin (${name})` })),
    ...PLANTS.flatMap(([, name], i) => [
      { at: i * SOW_EVERY, label: `une graine est semée (${name.toLowerCase()})` },
      { at: i * SOW_EVERY + GROW * 2, label: `la récolte est prête (${name.toLowerCase()})` }
    ])
  ].sort((a, b) => a.at - b.at);
  const next = steps.find((s) => s.at > total) || null;

  return { total, plots, animals, decor, next };
}

/** Nouveautés apparues entre deux totaux (pour l'écran de bilan). */
export function gardenNews(before, after) {
  const a = gardenState(before);
  const b = gardenState(after);
  const grown = b.plots.filter((p, i) => p.stage > a.plots[i].stage).length;
  const arrivals = [...b.animals.slice(a.animals.length), ...b.decor.slice(a.decor.length)].map((x) => x.name);
  return { grown, arrivals };
}
