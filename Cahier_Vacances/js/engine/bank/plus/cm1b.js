/**
 * CM1, compléments : probabilités (vocabulaire), proportionnalité (double, triple…), fractions et décimaux
 * jusqu’aux centièmes, histoire et géographie du programme 2026, et questions propres au CM1.
 */
import { ligne, serie, rubrique, conjugaison, proportion, recette, fr } from './outils.js';

const COLORS = ['rouges', 'bleues', 'vertes', 'jaunes'];
const urne = (seed, count) => serie(seed, count, (t) => {
  const i = t.int(0, 3);
  const [a, b, c] = [COLORS[i], COLORS[(i + 1) % 4], COLORS[(i + 2) % 4]];
  const na = t.int(5, 9);
  const nb = t.int(1, 4);
  const sac = `Un sac contient ${na} billes ${a} et ${nb} ${nb > 1 ? `billes ${b}` : `bille ${b.replace(/s$/, '')}`}. On en tire une sans regarder.`;
  return t.int(0, 1)
    ? ligne(`${sac} Quelle couleur a le plus de chances de sortir ?`, a, [b, c, 'les deux ont autant de chances'], `Il y a plus de billes ${a} (${na}) que de billes ${b} (${nb}).`)
    : ligne(`${sac} Tirer une bille ${c.replace(/s$/, '')}, c’est…`, 'impossible', ['certain', 'très probable', 'possible'], `Il n’y a aucune bille ${c.replace(/s$/, '')} dans le sac.`);
});

const dec = (seed, count) => serie(seed, count, (t) => {
  const e = t.int(1, 30);
  const c = t.int(1, 99);
  const good = fr(e + c / 100);
  return ligne(`Quel nombre est égal à ${e} + ${c}/100 ?`, good, [fr(e + c / 10), fr(e + c / 1000), fr(c + e / 100), fr(e * 10 + c / 100), fr(e + 1 + c / 100)], `${c}/100 donne le chiffre des centièmes : ${good}.`);
});

const ordre = (seed, count) => serie(seed, count, (t) => {
  const e = t.int(1, 40);
  const a = t.int(2, 8);
  const list = [e + a / 10, e + (a * 10 - t.int(1, 9)) / 100, e + (a * 10 + t.int(1, 9)) / 100, e + (a - 1) / 100];
  const max = t.int(0, 1) === 0;
  const good = max ? Math.max(...list) : Math.min(...list);
  return ligne(`Quel est le plus ${max ? 'grand' : 'petit'} nombre : ${list.map(fr).join(' ; ')} ?`, fr(good), list.map(fr), 'On compare la partie entière, puis les dixièmes, puis les centièmes.');
});

const fraction = (seed, count) => serie(seed, count, (t) => {
  const d = t.pick([2, 3, 4, 5, 6, 8]);
  const q = t.int(4, 25);
  const n = t.int(1, d - 1);
  return ligne(`${d === 2 ? `Combien fait la moitié de ${d * q} ?` : `Combien font les ${n}/${d} de ${d * q} ?`}`, String(n * q), [String(q === n * q ? q * 2 : q), String(n * q + q), String(d * q - n), String(n * q + d)], `${d * q} : ${d} = ${q}, puis ${q} × ${n} = ${n * q}.`);
});

const mixte = (seed, count) => serie(seed, count, (t) => {
  const d = t.pick([2, 3, 4, 5, 10]);
  const w = t.int(1, 6);
  const n = t.int(1, d - 1);
  const good = `${w * d + n}/${d}`;
  return ligne(`Quelle fraction est égale à ${w} + ${n}/${d} ?`, good, [`${w + n}/${d}`, `${w * n}/${d}`, `${w * d}/${d}`, `${w * d + n + 1}/${d}`, `${w * 10 + n}/${d}`], `${w} = ${w * d}/${d}, et ${w * d} + ${n} = ${w * d + n}.`);
});

const PC = {
  finir: 'ai fini,as fini,a fini,avons fini,avez fini,ont fini',
  choisir: 'ai choisi,as choisi,a choisi,avons choisi,avez choisi,ont choisi',
  mettre: 'ai mis,as mis,a mis,avons mis,avez mis,ont mis',
  lire: 'ai lu,as lu,a lu,avons lu,avez lu,ont lu',
  écrire: 'ai écrit,as écrit,a écrit,avons écrit,avez écrit,ont écrit',
  ouvrir: 'ai ouvert,as ouvert,a ouvert,avons ouvert,avez ouvert,ont ouvert'
};

export default [
  rubrique('maths', 'facile', '# Possible, impossible, certain : regarde ce qu’il y a vraiment dans le sac.', urne(101, 30), proportion(102, 20, 'multiple'),
    'F|Quelle fraction décimale est égale à {} ?|Quel nombre à virgule est égal à {} ?|0,1 : 1/10 / 0,3 : 3/10 / 0,7 : 7/10 / 0,01 : 1/100 / 0,25 : 25/100 / 0,5 : 5/10 / 0,75 : 75/100 / 1,4 : 14/10|Associe chaque nombre à sa fraction décimale.'),
  rubrique('maths', 'moyen', '# Deux fois plus d’objets coûtent deux fois plus cher.', recette(103, 24), dec(104, 24), fraction(105, 20),
    'Avec un dé ordinaire à six faces, obtenir un nombre plus petit que 7, c’est…|certain|impossible|peu probable|une chance sur deux|Toutes les faces vont de 1 à 6.',
    'Avec un dé ordinaire à six faces, obtenir 8, c’est…|impossible|certain|probable|une chance sur deux|Aucune face ne porte le 8.',
    'On lance une pièce de monnaie. Obtenir « pile », c’est…|une chance sur deux|certain|impossible|une chance sur six|Il y a deux faces qui ont autant de chances.',
    'Avec un dé à six faces, qu’est-ce qui est le plus probable ?|obtenir un nombre plus grand que 2|obtenir 6|obtenir 1|obtenir un nombre plus petit que 2|Quatre faces conviennent : 3, 4, 5 et 6.'),
  rubrique('maths', 'difficile', '# Compare chiffre après chiffre, en commençant par la gauche.', ordre(106, 25), mixte(107, 25), proportion(108, 16, 'multiple')),
  rubrique('francais', 'moyen', '# Au passé composé, on emploie un auxiliaire et un participe passé.', conjugaison(111, 30, 'au passé composé', PC)),
  rubrique('francais', 'facile',
    'F|Ville : {}. Comment s’appellent ses habitants ?||Paris : les Parisiens / Lyon : les Lyonnais / Marseille : les Marseillais / Lille : les Lillois / Toulouse : les Toulousains / Nancy : les Nancéiens / Besançon : les Bisontins / Épinal : les Spinaliens|Associe chaque ville au nom de ses habitants.',
    'F|Que signifie l’expression « {} » ?|Quelle expression veut dire « {} » ?|avoir un chat dans la gorge : être enroué / tomber dans les pommes : s’évanouir / donner sa langue au chat : renoncer à deviner / avoir le cœur sur la main : être très généreux / poser un lapin : ne pas venir à un rendez-vous / avoir la tête dans les nuages : être distrait / mettre les pieds dans le plat : parler d’un sujet gênant / casser les pieds : ennuyer quelqu’un|Associe chaque expression à son sens.'),
  rubrique('francais', 'difficile',
    'F|De quelle famille de mots fait partie « {} » ?||terrestre : terre / atterrir : terre / dentiste : dent / édenté : dent / laiterie : lait / allaiter : lait / chantonner : chant / enchanteur : chant / jardinage : jardin / fleuriste : fleur / boulangerie : boulanger / accourir : courir|'),
  rubrique('histoire_geo', 'facile', '# Repère d’abord l’époque : Moyen Âge, temps des rois ou Révolution.',
    'F|Au Moyen Âge, qu’est-ce qu’{} ?|Au Moyen Âge, comment appelle-t-on {} ?|un seigneur : un maître qui domine un territoire et ses habitants / un paysan : une personne qui cultive la terre / un artisan : une personne qui fabrique des objets de son métier / un moine : un religieux qui vit dans un monastère / un marchand : une personne qui achète et revend / un chevalier : un guerrier qui combat à cheval|Associe chaque personne du Moyen Âge à son rôle.',
    'F|À quoi sert {}, au Moyen Âge ?|Au Moyen Âge, qu’est-ce qui sert à {} ?|un château fort : se défendre et montrer son pouvoir / une église : prier et se rassembler / un moulin : moudre le grain / un four à pain : cuire le pain / un marché : acheter et vendre / un champ : faire pousser les céréales|Associe chaque lieu à son usage.'),
  rubrique('histoire_geo', 'moyen',
    'F|Qu’a fait le roi {} ?|Quel roi {} ?|François Ier : a invité Léonard de Vinci en France / Henri IV : a signé l’édit de Nantes / Louis XIV : a installé sa cour à Versailles|',
    'Quel roi est surnommé le « Roi-Soleil » ?|Louis XIV|François Ier|Henri IV|Louis XVI|Louis XIV a choisi le Soleil pour emblème.',
    'En quelle année commence la Révolution française ?|1789|1492|1610|1515|La prise de la Bastille a lieu en 1789.',
    'Que s’est-il passé le 14 juillet 1789 ?|la prise de la Bastille|le sacre du roi|la découverte de l’Amérique|la construction de Versailles|La Bastille était une prison royale à Paris.',
    'Dans la société d’Ancien Régime, quels sont les trois ordres ?|le clergé, la noblesse et le tiers état|les maires, les préfets et les ministres|les Romains, les Gaulois et les Francs|les rois, les reines et les princes|La grande majorité de la population appartient au tiers état.',
    'Quel texte, adopté en août 1789, affirme que les hommes naissent libres et égaux en droits ?|la Déclaration des droits de l’homme et du citoyen|l’édit de Nantes|le Code de la route|le traité de Rome|C’est un texte fondateur de la Révolution.',
    'O|Range ces événements du plus ancien au plus récent.|le temps des châteaux forts / le voyage de Christophe Colomb / le règne de Louis XIV / la prise de la Bastille'),
  rubrique('histoire_geo', 'difficile',
    'F|Pour quoi connaît-on {} ?|Qui est connu pour {} ?|Christophe Colomb : la traversée de l’Atlantique en 1492 / Vasco de Gama : la route des Indes en contournant l’Afrique / Magellan : le départ du premier tour du monde / Jacques Cartier : l’exploration du Canada|',
    'F|Qu’est-ce que {} ?|Comment appelle-t-on {} ?|une caravelle : un navire à voiles des grandes explorations / une boussole : un instrument qui indique le nord / une colonie : un territoire dominé par un pays étranger / la traite : le commerce d’êtres humains réduits en esclavage / une plantation : une grande ferme coloniale de canne à sucre ou de coton|',
    'T|Qui est privilégié avant 1789 ?|Privilégiés : le noble / l’évêque / le duc|Non privilégiés : le paysan / le boulanger / le forgeron',
    'F|Que mange-t-on souvent comme aliment de base {} ?||en Asie de l’Est : le riz / en Amérique centrale : le maïs / en Europe : le blé / en Afrique de l’Ouest rurale : le mil|',
    'Comment appelle-t-on le fait de ne pas avoir assez à manger pendant longtemps ?|la sous-alimentation|la gastronomie|l’urbanisation|la mondialisation|Elle touche des centaines de millions de personnes dans le monde.',
    'Par quoi circulent la plupart des données d’Internet entre les continents ?|des câbles sous-marins|des camions|des lettres|des pigeons|Des câbles de fibre optique reposent au fond des océans.',
    'T|Comment se déplace-t-on ?|Sur terre : le train / le car / le vélo|Sur l’eau : le ferry / le cargo / la péniche|Dans les airs : l’avion / l’hélicoptère / la montgolfière'),
  rubrique('geometrie', 'facile', 'F|Combien de côtés a {} ?||un triangle : 3 / un quadrilatère : 4 / un pentagone : 5 / un hexagone : 6 / un octogone : 8 / un décagone : 10|'),
  rubrique('geometrie', 'moyen', serie(121, 24, (t) => {
    const l = t.int(8, 30);
    const w = t.int(3, l - 1);
    const p = 2 * (l + w);
    return ligne(`Un rectangle a un périmètre de ${p} m et une longueur de ${l} m. Quelle est sa largeur ?`, `${w} m`, [`${p - l} m`, `${p / 2} m`, `${w * 2} m`, `${w + 2} m`, `${w + 1} m`], `Le demi-périmètre vaut ${p / 2} m : ${p / 2} − ${l} = ${w} m.`);
  })),
  rubrique('geometrie', 'difficile', serie(122, 24, (t) => {
    const s = t.int(5, 40);
    const n = t.pick([[3, 'triangle équilatéral'], [4, 'carré'], [5, 'pentagone régulier'], [6, 'hexagone régulier'], [8, 'octogone régulier']]);
    return ligne(`Un ${n[1]} a un périmètre de ${n[0] * s} cm. Combien mesure un côté ?`, `${s} cm`, [`${s + n[0]} cm`, `${n[0] * s - n[0]} cm`, `${s * 2} cm`, `${s + 1} cm`, `${s - 1} cm`], `Tous les côtés sont égaux : ${n[0] * s} : ${n[0]} = ${s} cm.`);
  })),
  rubrique('logique', 'facile', serie(131, 24, (t) => {
    const a = t.int(3, 40);
    const k = t.int(3, 12);
    const x = [0, 1, 2, 3].map((i) => a + i * k);
    return ligne(`Quelle est la règle de la suite ${x.join(', ')} ?`, `ajouter ${k}`, [`ajouter ${k + 1}`, `ajouter ${k - 1}`, `multiplier par 2`, `retirer ${k}`], `${x[1]} − ${x[0]} = ${k}, et l’écart reste le même.`);
  })),
  rubrique('logique', 'moyen', serie(132, 30, (t) => {
    const x = t.int(3, 25);
    const k = t.int(2, 9);
    const add = t.int(2, 20);
    return ligne(`Programme : « choisir un nombre, le multiplier par ${k}, ajouter ${add} ». Qu’obtient-on avec ${x} ?`, String(x * k + add), [String((x + add) * k), String(x + k + add), String(x * k - add), String(x * k + add + k)], `${x} × ${k} = ${x * k}, puis ${x * k} + ${add} = ${x * k + add}.`);
  })),
  rubrique('logique', 'difficile', serie(133, 24, (t) => {
    const x = t.int(3, 25);
    const k = t.int(2, 9);
    const add = t.int(2, 20);
    return ligne(`Je pense à un nombre. Je le multiplie par ${k} puis j’ajoute ${add} : je trouve ${x * k + add}. Quel est ce nombre ?`, String(x), [String(x + 1), String(x - 1), String(x + k), String(x * k)], `On remonte : ${x * k + add} − ${add} = ${x * k}, puis ${x * k} : ${k} = ${x}.`);
  })),
  rubrique('musique', 'facile', '# Range d’abord les instruments : cordes, vents ou percussions.',
    'F|Dans quelle famille d’instruments classe-t-on {} ?||la harpe : les cordes / la contrebasse : les cordes / le banjo : les cordes / le hautbois : les vents / le tuba : les vents / le basson : les vents / les cymbales : les percussions / le triangle : les percussions / les maracas : les percussions|Associe chaque instrument à sa famille.',
    'F|Comment joue-t-on {} ?|De quel instrument joue-t-on {} ?|du violon : avec un archet / des timbales : avec des mailloches / du piano : sur un clavier / de la trompette : en soufflant dans une embouchure / de la harpe : en pinçant les cordes avec les doigts / de l’accordéon : avec un soufflet et des boutons|'),
  rubrique('musique', 'moyen',
    'F|Que veut dire « {} » en musique ?|Quel mot musical veut dire « {} » ?|piano : doucement / forte : fort / crescendo : de plus en plus fort / decrescendo : de moins en moins fort / allegro : rapide / adagio : lent / legato : en liant les notes / staccato : en détachant les notes|Associe chaque mot à son sens.',
    'F|Combien de musiciens jouent dans {} ?|Comment appelle-t-on un groupe de {} musiciens ?|un duo : 2 / un trio : 3 / un quatuor : 4 / un quintette : 5 / un sextuor : 6|'),
  rubrique('musique', 'difficile',
    'F|Qui a composé « {} » ?|Quelle œuvre {} a-t-il composée ?|Le Carnaval des animaux : Camille Saint-Saëns / Pierre et le Loup : Sergueï Prokofiev / Le Boléro : Maurice Ravel / Casse-Noisette : Piotr Tchaïkovski / La Petite Musique de nuit : Mozart|Associe chaque œuvre à son compositeur.',
    'F|Comment appelle-t-on {} ?|Qu’est-ce qu’{} ?|la partie d’une chanson qui revient plusieurs fois : un refrain / un spectacle de théâtre chanté avec un orchestre : un opéra / un ensemble de chanteurs : un chœur / un morceau pour un instrument seul : un solo|'),
  rubrique('arts', 'facile', 'F|Quel artiste est connu pour {} ?||ses tableaux de danseuses : Edgar Degas / ses papiers découpés : Henri Matisse / ses carrés et lignes de couleurs primaires : Piet Mondrian / ses portraits composés de fruits et de légumes : Arcimboldo / ses grandes sculptures filiformes : Alberto Giacometti / ses mobiles suspendus : Alexander Calder / ses silhouettes dessinées dans la rue : Keith Haring|Associe chaque œuvre typique à son artiste.'),
  rubrique('arts', 'moyen', 'F|Comment appelle-t-on {} ?|Qu’est-ce qu’{} ?|un tableau qui montre une personne : un portrait / un tableau qui montre la nature : un paysage / un tableau d’objets immobiles : une nature morte / une image faite de petits morceaux assemblés : une mosaïque / une image faite de papiers collés : un collage / une image peinte sur un mur frais : une fresque / un portrait de soi par soi : un autoportrait|Associe chaque description à son nom.',
    'F|Quel outil ou support utilise {} ?||un sculpteur sur pierre : un ciseau et un maillet / un aquarelliste : des couleurs diluées à l’eau / un photographe : un appareil photo / un potier : un tour / un graveur : une plaque à creuser|'),
  rubrique('arts', 'difficile', 'F|Dans quel lieu peut-on voir {} ?||la Joconde : au musée du Louvre / les peintures de Lascaux (une réplique) : en Dordogne / Le Penseur : au musée Rodin / les grands Nymphéas : au musée de l’Orangerie / la tapisserie de Bayeux : à Bayeux|',
    'F|À quelle époque appartient {} ?||la grotte de Lascaux : la Préhistoire / le pont du Gard : l’Antiquité / une cathédrale gothique : le Moyen Âge / le château de Chambord : la Renaissance / le château de Versailles : le XVIIe siècle / la tour Eiffel : le XIXe siècle|Associe chaque monument à son époque.',
    'O|Range ces œuvres de la plus ancienne à la plus récente.|les peintures de Lascaux / le pont du Gard / la Joconde / la tour Eiffel'),
  rubrique('sante', 'facile', 'F|Quel sport pratique-t-on {} ?||avec une raquette et un volant : le badminton / avec un arc : le tir à l’arc / sur un tatami en kimono : le judo / avec une crosse sur glace : le hockey / avec un ballon ovale : le rugby / dans un bassin avec deux équipes : le water-polo / avec des palmes et un tuba : la nage avec palmes|Associe chaque équipement à son sport.'),
  rubrique('sante', 'moyen', 'F|Quel est le rôle principal {} ?||des féculents : donner de l’énergie durable / des fruits et légumes : apporter des vitamines et des fibres / des produits laitiers : apporter du calcium / de l’eau : hydrater le corps / des protéines : construire les muscles|',
    'F|Que faut-il faire {} ?||avant une séance de sport : s’échauffer / après une séance de sport : revenir au calme et boire / en cas de saignement de nez : pencher la tête en avant et pincer le nez / en cas de petite brûlure : laisser couler de l’eau fraîche / par forte chaleur : boire souvent et rester à l’ombre|'),
  rubrique('sante', 'difficile', 'F|Comment appelle-t-on {} ?||l’os de la cuisse : le fémur / l’os du bras, au-dessus du coude : l’humérus / les os du dos : les vertèbres / les os qui protègent les poumons : les côtes / l’os qui protège le cerveau : le crâne / l’os du genou : la rotule|Associe chaque os à sa place.'),
  rubrique('nature', 'facile', 'F|Comment appelle-t-on la maison {} ?||du blaireau : un terrier / des abeilles élevées par l’apiculteur : une ruche / des fourmis : une fourmilière / de l’écureuil : un nid haut dans un arbre / du castor : une hutte|',
    'F|Quel arbre produit {} ?||le gland : le chêne / la faîne : le hêtre / la châtaigne : le châtaignier / la pomme de pin : le pin / la noisette : le noisetier / la mirabelle : le mirabellier|Associe chaque fruit à son arbre.'),
  rubrique('nature', 'moyen', 'F|Que mange principalement {} ?||le lapin : de l’herbe / le hérisson : des insectes et des limaces / l’écureuil : des graines et des noisettes / le héron : des poissons et des grenouilles / la chenille : des feuilles / la chouette effraie : des petits rongeurs|',
    'F|Au potager, à quelle saison {} ?||sème-t-on les radis pour les manger en mai : au début du printemps / récolte-t-on les tomates : en été / récolte-t-on les courges : en automne / taille-t-on la plupart des arbres fruitiers : en hiver|'),
  rubrique('nature', 'difficile', 'T|Animal utile au jardinier : pourquoi ?|Mange des ravageurs : la coccinelle / le hérisson / la mésange|Transporte le pollen : l’abeille / le bourdon / le papillon|Travaille la terre : le ver de terre / la taupe',
    'Qu’est-ce que le compost ?|des déchets végétaux décomposés qui nourrissent la terre|un engrais fabriqué avec du plastique|une plante qui pousse dans l’eau|un outil pour désherber|Des êtres vivants du sol transforment les déchets en terreau.',
    'Comment appelle-t-on la transformation de la chenille en papillon ?|la métamorphose|la germination|l’hibernation|la migration|La chenille passe par le stade de chrysalide.',
    'Pourquoi certains oiseaux migrent-ils en automne ?|pour trouver de la nourriture et un climat plus doux|pour changer de plumes|parce qu’ils ne savent pas voler|pour pondre dans la neige|Les insectes se font rares chez nous en hiver.'),
  rubrique('emc', 'facile', 'F|Qui {} ?||dirige la commune : le maire / fait la classe : le professeur / rend la justice : le juge / vote les lois : le Parlement / éteint les incendies : les pompiers|Associe chaque mission à la bonne personne.'),
  rubrique('emc', 'moyen', 'F|Que signifie le mot « {} » ?|Quel mot veut dire « {} » ?|la solidarité : s’entraider / la tolérance : accepter les différences / la laïcité : la liberté de croire ou non, et la neutralité de l’État / la discrimination : traiter moins bien une personne à cause de ce qu’elle est / le respect : tenir compte des autres et de leur dignité|Associe chaque mot à son sens.'),
  rubrique('geometrie', 'facile', 'F|Regarde une horloge : à {}, les deux aiguilles forment un angle…||1 heure : aigu / 2 heures : aigu / 3 heures : droit / 4 heures : obtus / 5 heures : obtus / 9 heures : droit / 10 heures : aigu / 8 heures : obtus|', 'F|Comment appelle-t-on un angle {} ?|Qu’est-ce qu’un angle {} ? C’est un angle…|plus petit que l’angle droit : aigu / égal au coin de l’équerre : droit / plus grand que l’angle droit, sans être plat : obtus / dont les côtés sont dans le prolongement l’un de l’autre : plat|', serie(142, 24, (t) => {
    const c = t.int(3, 30);
    return ligne(`Quel est le périmètre d’un carré de ${c} cm de côté ?`, `${4 * c} cm`, [`${c * c} cm`, `${2 * c} cm`, `${3 * c} cm`, `${4 * c + 4} cm`, `${c + 4} cm`], `Les quatre côtés sont égaux : 4 × ${c} = ${4 * c} cm.`);
  }))
].join('\n');
