/**
 * Catalogue unique de la boutique et des récompenses.
 * Chaque article a UNE seule façon de s'obtenir : un prix (boutique) ou un palier (cadeau).
 * Échelle des prix : une série réussie rapporte environ 100 à 200 points.
 */
const parse = (slot, rows) => rows.trim().split('\n').map((row) => {
  const [id, icon, name, rule, desc = ''] = row.trim().split('|');
  const item = { id, slot, icon, name, desc };
  const value = Number(rule.slice(1));
  if (rule[0] === '$') Object.assign(item, { shopOnly: true, price: value });
  else if (rule[0] === 'N') item.reqLevel = value;
  else if (rule[0] === 'E') item.reqStars = value;
  else if (rule[0] === 'P') item.reqPoints = value;
  return item;
});

export const WARDROBE = [
  ...parse('hat', `
    none|🚫|Aucun chapeau|E0
    cap|🧢|Casquette d’été|E2
    explorer|🤠|Chapeau d’explorateur|E5
    bike_helmet|🚲|Casque de vélo|E7
    flower|🌸|Couronne de fleurs|N4
    wizard|🧙|Chapeau de magicien|N6
    grad|🎓|Chapeau de diplômé|N8
    crown|👑|Couronne des champions|E15
    laurel|🏛️|Couronne de laurier|N12
    astro|🛰️|Antennes de l’espace|N16
    beanie|❄️|Bonnet à pompon|$120|Bien au chaud, même en été.
    ribbon|🎀|Gros ruban|$100|Un joli nœud sur la tête.
    party_hat|🎉|Chapeau de fête|$140|Pour célébrer chaque victoire.
    straw|👒|Chapeau de paille|$150|Parfait pour le jardin.
    artist_beret|🖌️|Béret d’artiste|$160|Le béret des grands créatifs.
    chef|👨‍🍳|Toque de cuisinier|$220|À table.
    headphones|🎧|Casque audio|$260|Pour écouter la musique.
    pirate|🏴‍☠️|Tricorne de pirate|$320|À l’abordage.
    viking|🛡️|Casque de viking|$380|Pour les grandes expéditions.
    top_hat|🎩|Haut-de-forme|$450|Très chic.
  `),
  ...parse('glasses', `
    glasses_sun|🕶️|Lunettes de soleil|E3
    glasses_smart|👓|Lunettes de savant|E6
    glasses_star|⭐|Lunettes étoilées|N5
    glasses_heart|💖|Lunettes cœur|N7
    glasses_gold|🏆|Lunettes dorées|N14
    glasses_red|🔴|Lunettes rouges|$100|Simples et jolies.
    swim_goggles|🏊|Lunettes de natation|$140|Prêt à plonger.
    glasses_rainbow|🌈|Lunettes arc-en-ciel|$150|Des couleurs plein les yeux.
    glasses_3d|🎬|Lunettes 3D|$200|Comme au cinéma.
    monocle|🧐|Monocle|$240|Pour les grands détectives.
    hero_mask|🦸|Masque de super-héros|$340|Identité secrète.
    ski_goggles|🎿|Masque de ski|$300|Tout schuss.
  `),
  ...parse('neck', `
    bowtie|🎗️|Nœud papillon|N3
    scarf|🧣|Foulard d’aventurier|E4
    medal|🏅|Médaille d’or|E8
    necklace|📿|Collier de perles|P900
    trophy_chain|🥇|Collier du champion|N18
    scarf_stars|✨|Écharpe étoilée|$130|Parsemée d’étoiles.
    tie|👔|Cravate|$110|Pour les grandes occasions.
    bandana|🟥|Bandana|$120|Style cow-boy.
    bell|🔔|Grelot|$160|Ding ding.
    lei|🌺|Collier de fleurs|$220|Ambiance des îles.
    whistle|📣|Sifflet d’arbitre|$240|C’est toi qui arbitres.
    cape|🦸|Cape de héros|$420|Elle flotte dans le dos.
  `),
  ...parse('bg', `
    meadow|🌿|Prairie ensoleillée|E0
    beach|🏖️|Plage des vacances|E4
    space|🌌|Ciel étoilé|E9
    forest|🌲|Forêt enchantée|N5
    mountain|🏔️|Sommet enneigé|N7
    rainbow|🌈|Arc-en-ciel|P600
    party|🎊|Fête confettis|N10
    podium|🥇|Podium des champions|N20
    garden|🥕|Potager|$180|Carottes et tomates.
    camping|⛺|Camping|$200|Une nuit sous la tente.
    underwater|🐠|Fonds marins|$200|Avec les poissons.
    candy|🍭|Pays des bonbons|$190|Sucettes et bonbons.
    castle|🏰|Château magique|$220|Un décor de conte.
    henhouse|🐔|Poulailler|$240|Chez les poules.
    desert|🌵|Désert|$260|Dunes et cactus.
    snow|⛄|Banquise|$280|Glaçons et flocons.
    city|🏙️|La ville la nuit|$320|Toutes les fenêtres allumées.
    stadium|⚽|Stade|$340|Allez, allez.
    volcano|🌋|Volcan|$380|Attention, ça fume.
    moon|🌕|Sur la Lune|$450|Un petit pas pour toi.
  `)
];

/** Compagnons : ceux sans règle sont offerts dès le début. */
export const SPECIES = parse('species', `
  fox|🦊|Milo le Renard|E0
  owl|🦉|Plume la Chouette|E0
  chameleon|🦎|Léo le Caméléon|E0
  wolf|🐺|Neige le Loup Blanc|E0
  rabbit|🐰|Noisette le Petit Lapin|E0
  bear|🐻|Moka l’Ours|E0
  squirrel|🐿️|Pistache l’Écureuil|E0
  cat|🐱|Plume-Douce le Chat|N2
  hen|🐔|Cocotte la Poule|N3
  hedgehog|🦔|Piquou le Hérisson|E12
  dog|🐶|Biscotte le Chien|$400|Toujours partant.
  frog|🐸|Rainette la Grenouille|$450|Elle saute partout.
  penguin|🐧|Pépin le Pingouin|$500|Il adore la glace.
  koala|🐨|Lulu le Koala|$550|Câlin et dormeur.
  panda|🐼|Bambou le Panda|$600|Noir et blanc.
  tiger|🐯|Zébulon le Tigre|$700|Rayé et courageux.
  lion|🦁|Léonce le Lion|$750|Quelle crinière.
  unicorn|🦄|Étincelle la Licorne|$900|Un peu magique.
  dragon|🐲|Braise le Dragon|$1200|Le plus rare de tous.
`).map((s) => (s.price ? s : { ...s }));

/** Thèmes payants de tout le cahier. */
export const PAID_THEMES = [
  { id: 'sakura', name: 'Cerisier rose', desc: 'Pétales et douceur printanière', bg: '#fff1f5', accent: '#f472b6', price: 260, icon: '🌸' },
  { id: 'nuit', name: 'Nuit à la belle étoile', desc: 'Ciel nocturne et étoiles dorées', bg: '#232a4d', accent: '#fbbf24', price: 280, icon: '🌙' },
  { id: 'ferme', name: 'La ferme', desc: 'Poules, tracteur et foin', bg: '#fdf6e3', accent: '#c2641a', price: 350, icon: '🐓' },
  { id: 'pirates', name: 'Île aux pirates', desc: 'Trésor, perroquet et voiles', bg: '#e8f6fb', accent: '#0f766e', price: 450, icon: '🏴‍☠️' },
  { id: 'aurore', name: 'Aurore boréale', desc: 'Lumières vertes du grand Nord', bg: '#0f2a3f', accent: '#34d399', price: 600, icon: '🌌' }
];

/** Identifiant d'achat d'un article (les compagnons ont un préfixe). */
export const itemKey = (item) => (item.slot === 'species' ? `pet_${item.id}` : item.id);
