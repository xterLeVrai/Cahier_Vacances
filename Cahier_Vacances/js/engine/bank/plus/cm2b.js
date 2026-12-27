/**
 * CM2, compléments : probabilités « a chances sur b », proportionnalité avec passage à l’unité (sans pourcentage),
 * fractions, décimaux jusqu’aux millièmes, et questions propres au CM2.
 */
import { ligne, serie, rubrique, conjugaison, proportion, recette, fr } from './outils.js';

const COLORS = ['rouges', 'bleues', 'vertes', 'jaunes'];
const urne = (seed, count) => serie(seed, count, (t) => {
  const i = t.int(0, 3);
  const [a, b] = [COLORS[i], COLORS[(i + 1) % 4]];
  const na = t.int(2, 8);
  const nb = t.int(1, 9);
  const all = na + nb;
  return ligne(`Un sac contient ${na} billes ${a} et ${nb} ${nb > 1 ? `billes ${b}` : `bille ${b.replace(/s$/, '')}`}. On en tire une au hasard. Quelle est la probabilité de tirer une bille ${a.replace(/s$/, '')} ?`, `${na} chances sur ${all}`, [`${na} chances sur ${nb}`, `${nb} chance${nb > 1 ? 's' : ''} sur ${all}`, `1 chance sur ${all}`, `${na} chances sur ${all + 1}`, `${all} chances sur ${na}`], `Il y a ${all} billes en tout, dont ${na} ${a}.`);
});

const milliemes = (seed, count) => serie(seed, count, (t) => {
  const e = t.int(1, 20);
  const m = t.int(1, 999);
  const good = fr(e + m / 1000);
  return ligne(`Écris en nombre à virgule : ${e} + ${m}/1 000.`, good, [fr(e + m / 100), fr(e + m / 10000 * 1), fr(e + 1 + m / 1000), fr(e * 10 + m / 1000), fr(m + e / 1000)], `Les millièmes occupent le troisième rang après la virgule : ${good}.`);
});

const somme = (seed, count) => serie(seed, count, (t) => {
  const k = t.pick([2, 3, 4]);
  const d = t.pick([2, 3, 4, 5]);
  const a = t.int(1, d - 1);
  const b = t.int(1, k * d - 1);
  const r = a * k + b;
  return ligne(`Calcule : ${a}/${d} + ${b}/${d * k}`, `${r}/${d * k}`, [`${a + b}/${d + d * k}`, `${a + b}/${d * k}`, `${r}/${d}`, `${r + 1}/${d * k}`, `${r + k}/${d * k}`], `${a}/${d} = ${a * k}/${d * k}, donc on obtient ${r}/${d * k}.`);
});

const vitesse = (seed, count) => serie(seed, count, (t) => {
  const who = t.pick(['Un train', 'Une voiture', 'Un car', 'Un bateau', 'Un cycliste']);
  const v = who === 'Un cycliste' ? t.int(12, 25) : who === 'Un bateau' ? t.int(15, 35) : t.int(60, 110);
  const h = t.int(2, 5);
  return ligne(`${who} parcourt ${v} km en une heure, toujours à la même allure. Quelle distance en ${h} heures ?`, `${v * h} km`, [`${v + h} km`, `${v * (h + 1)} km`, `${v * h + 10} km`, `${v * (h - 1)} km`], `La distance est proportionnelle à la durée : ${v} × ${h} = ${v * h} km.`);
});

const echelle = (seed, count) => serie(seed, count, (t) => {
  const k = t.pick([2, 5, 10, 25, 50]);
  const d = t.int(3, 12);
  return ligne(`Sur une carte, 1 cm représente ${k} km. Deux villes sont séparées de ${d} cm sur la carte. Quelle est la distance réelle ?`, `${k * d} km`, [`${k + d} km`, `${k * d * 10} km`, `${k * (d + 1)} km`, `${k * (d - 1)} km`], `${d} × ${k} = ${k * d} km.`);
});

const PS = {
  chanter: 'chantai,chantas,chanta,chantâmes,chantâtes,chantèrent',
  jouer: 'jouai,jouas,joua,jouâmes,jouâtes,jouèrent',
  finir: 'finis,finis,finit,finîmes,finîtes,finirent',
  être: 'fus,fus,fut,fûmes,fûtes,furent',
  avoir: 'eus,eus,eut,eûmes,eûtes,eurent',
  faire: 'fis,fis,fit,fîmes,fîtes,firent',
  venir: 'vins,vins,vint,vînmes,vîntes,vinrent',
  prendre: 'pris,pris,prit,prîmes,prîtes,prirent'
};
const PQP = {
  chanter: 'avais chanté,avais chanté,avait chanté,avions chanté,aviez chanté,avaient chanté',
  finir: 'avais fini,avais fini,avait fini,avions fini,aviez fini,avaient fini',
  voir: 'avais vu,avais vu,avait vu,avions vu,aviez vu,avaient vu',
  partir: 'étais parti,étais parti,était parti,étions partis,étiez partis,étaient partis',
  prendre: 'avais pris,avais pris,avait pris,avions pris,aviez pris,avaient pris'
};

export default [
  rubrique('maths', 'facile', '# Compte toutes les billes, puis celles qui conviennent.', urne(201, 30), vitesse(202, 20)),
  rubrique('maths', 'moyen', '# Cherche d’abord la valeur pour un seul.', proportion(203, 24, 'unite'), recette(204, 20), milliemes(205, 24),
    'On lance un dé à six faces. Quelle est la probabilité d’obtenir un nombre pair ?|3 chances sur 6|2 chances sur 6|1 chance sur 6|4 chances sur 6|Les nombres pairs sont 2, 4 et 6.',
    'On lance un dé à six faces. Quelle est la probabilité d’obtenir un nombre plus grand que 4 ?|2 chances sur 6|4 chances sur 6|3 chances sur 6|1 chance sur 6|Seuls 5 et 6 conviennent.',
    'On lance deux fois une pièce. Combien y a-t-il d’issues possibles ?|4|2|3|6|Pile-pile, pile-face, face-pile, face-face.',
    'On lance deux fois une pièce. Quelle est la probabilité d’obtenir deux fois « pile » ?|1 chance sur 4|1 chance sur 2|2 chances sur 4|1 chance sur 3|Une seule des quatre issues convient.',
    'On a obtenu « pile » trois fois de suite avec une pièce équilibrée. Au lancer suivant, « pile » a…|toujours 1 chance sur 2|moins d’une chance sur 2|aucune chance|3 chances sur 4|La pièce ne se souvient pas des lancers précédents.'),
  rubrique('maths', 'difficile', '# Mets les deux fractions au même dénominateur.', somme(206, 36), echelle(207, 20)),
  rubrique('francais', 'moyen', '# Le passé simple est le temps du récit écrit.', conjugaison(211, 36, 'au passé simple', PS)),
  rubrique('francais', 'difficile', '# Plus-que-parfait : auxiliaire à l’imparfait et participe passé.', conjugaison(212, 24, 'au plus-que-parfait', PQP)),
  rubrique('francais', 'facile',
    'F|Que signifie la racine « {} » ?|Quelle racine signifie « {} » ?|aqua : eau / bio : vie / géo : terre / télé : loin / micro : petit / poly : plusieurs / chrono : temps / thermo : chaleur|Associe chaque racine à son sens.',
    'F|Quel est le sens figuré de « {} » ?||dévorer un livre : le lire avec passion / avoir une faim de loup : avoir très faim / être sur un petit nuage : être très heureux / jeter l’éponge : abandonner / mettre la main à la pâte : participer au travail / avoir du pain sur la planche : avoir beaucoup à faire|Associe chaque expression à son sens.'),
  rubrique('histoire_geo', 'facile', 'F|Qu’est-ce qu’on associe le plus à ceci : {} ?||la République française : la figure de Marianne / la fête nationale : la date du 14 juillet / l’Assemblée nationale : le palais Bourbon / le président de la République : le palais de l’Élysée / le Sénat : le palais du Luxembourg|'),
  rubrique('histoire_geo', 'moyen', 'F|Quelle invention ou découverte associe-t-on à ce nom : {} ?|À qui doit-on {} ?|Louis Pasteur : le vaccin contre la rage / Gustave Eiffel : la tour de fer de l’Exposition de 1889 / les frères Lumière : le cinématographe / Marie et Pierre Curie : la découverte du radium / Louis Braille : une écriture en relief pour les aveugles / Clément Ader : un des premiers engins volants à moteur|Associe chaque nom à son invention ou découverte.',
    'F|En quelle année {} ?||l’esclavage est-il définitivement aboli dans les colonies françaises : 1848 / Jules Ferry rend-il l’école primaire gratuite : 1881 / les Françaises obtiennent-elles le droit de vote : 1944 / commence la Première Guerre mondiale : 1914 / finit la Seconde Guerre mondiale : 1945|'),
  rubrique('histoire_geo', 'difficile',
    'T|Ville ou campagne ?|Plutôt en ville : le métro / les gratte-ciel / le tramway|Plutôt à la campagne : les champs / la ferme / les forêts',
    'F|Dans quelle ville siège {} ?||le Parlement européen (sessions plénières) : Strasbourg / la Commission européenne : Bruxelles / la Banque centrale européenne : Francfort / la Cour de justice de l’Union européenne : Luxembourg|'),
  rubrique('geometrie', 'moyen', serie(221, 30, (t) => {
    const a = t.int(25, 100);
    const b = t.int(20, 150 - a);
    return ligne(`Dans un triangle, deux angles mesurent ${a}° et ${b}°. Combien mesure le troisième ?`, `${180 - a - b}°`, [`${360 - a - b}°`, `${a + b}°`, `${180 - a}°`, `${180 - a - b + 10}°`], `La somme des angles d’un triangle vaut 180° : 180 − ${a} − ${b} = ${180 - a - b}°.`);
  })),
  rubrique('geometrie', 'difficile', serie(222, 24, (t) => {
    const l = t.int(4, 14);
    const w = t.int(3, 10);
    const h = t.int(2, 8);
    return ligne(`Combien de cubes de 1 cm de côté faut-il pour remplir un pavé de ${l} cm sur ${w} cm sur ${h} cm ?`, String(l * w * h), [String(l + w + h), String(l * w + h), String(2 * (l * w + l * h + w * h)), String(l * w * (h + 1))], `${l} × ${w} = ${l * w} cubes par couche, et ${h} couches.`);
  })),
  rubrique('logique', 'facile', serie(231, 24, (t) => {
    const a = t.int(2, 12);
    const k = t.pick([2, 3, 10]);
    const x = [a, a * k, a * k * k];
    return ligne(`Quel nombre continue la suite ${x.join(', ')} ?`, String(x[2] * k), [String(x[2] + x[1]), String(x[2] + k), String(x[2] * (k + 1)), String(x[2] * k + k)], `On multiplie par ${k} à chaque fois.`);
  })),
  rubrique('logique', 'moyen', serie(232, 30, (t) => {
    const n = t.int(4, 25);
    const k = t.int(3, 6);
    return ligne(`Avec des allumettes, on construit une file de motifs : ${k} allumettes pour le premier, puis ${k - 1} de plus pour chaque nouveau motif. Combien pour ${n} motifs ?`, String(k + (n - 1) * (k - 1)), [String(n * k), String(n * (k - 1)), String(k + n * (k - 1)), String(n * k - 1)], `${k} + ${n - 1} × ${k - 1} = ${k + (n - 1) * (k - 1)}.`);
  })),
  rubrique('logique', 'difficile', serie(233, 24, (t) => {
    const s = t.int(12, 40);
    const d = t.int(1, 5) * 2;
    const a = s + d / 2;
    const b = s - d / 2;
    return ligne(`Deux nombres ont pour somme ${a + b} et pour différence ${d}. Quel est le plus grand ?`, String(a), [String(b), String(a + d), String((a + b) - d), String(a + 1)], `On partage ${a + b} en deux (${s}), puis on ajoute la moitié de ${d} : ${a}.`);
  })),
  rubrique('musique', 'facile', 'F|De quel pays ou région vient {} ?||le flamenco : l’Espagne / le reggae : la Jamaïque / la samba : le Brésil / la cornemuse des highlands : l’Écosse / le didgeridoo : l’Australie / le tango : l’Argentine / le jazz : les États-Unis|Associe chaque musique ou instrument à son origine.'),
  rubrique('musique', 'moyen', 'F|À quelle époque rattache-t-on {} ?||Jean-Sébastien Bach : l’époque baroque / Mozart : l’époque classique / Chopin : l’époque romantique / les Beatles : le XXe siècle|',
    'F|Quel signe {} ?|À quoi sert {} ?|monte une note d’un demi-ton : le dièse / baisse une note d’un demi-ton : le bémol / annule un dièse ou un bémol : le bécarre / indique une pause : le silence / se place au début de la portée pour nommer les notes : la clé|Associe chaque signe à son rôle.',
    'F|Dans une mesure à la noire, quelle est la durée de ceci : {} ?||une blanche pointée : 3 temps / une noire pointée : 1 temps et demi / deux croches : 1 temps / huit doubles croches : 2 temps / une ronde liée à une blanche : 6 temps|'),
  rubrique('musique', 'difficile', 'F|Qui a composé « {} » ?|Quelle œuvre {} a-t-il composée ?|La Neuvième Symphonie : Beethoven / Clair de lune (Suite bergamasque) : Claude Debussy / Carmen : Georges Bizet / Le Lac des cygnes : Piotr Tchaïkovski / La Moldau : Bedřich Smetana / Les Planètes : Gustav Holst / Rhapsody in Blue : George Gershwin|Associe chaque œuvre à son compositeur.'),
  rubrique('arts', 'facile', 'F|Dans quel mouvement classe-t-on {} ?||Claude Monet : l’impressionnisme / Salvador Dalí : le surréalisme / Georges Braque : le cubisme / Eugène Delacroix : le romantisme / Andy Warhol : le pop art|Associe chaque artiste à son mouvement.'),
  rubrique('arts', 'moyen', 'F|Qui a peint « {} » ?|Quel tableau a peint {} ?|La Jeune Fille à la perle : Vermeer / Le Cri : Edvard Munch / La Persistance de la mémoire : Salvador Dalí / Les Glaneuses : Jean-François Millet / Le Radeau de la Méduse : Théodore Géricault / La Danse : Henri Matisse / Impression, soleil levant : Claude Monet|Associe chaque tableau à son peintre.',
    'F|Au cinéma, qu’est-ce qu’{} ?|Au cinéma, comment appelle-t-on {} ?|un gros plan : une image très rapprochée d’un visage ou d’un objet / un plan d’ensemble : une image qui montre tout le décor / une contre-plongée : une vue prise d’en bas / une plongée : une vue prise d’en haut / un montage : l’assemblage des images tournées|'),
  rubrique('arts', 'difficile', 'F|Quelle technique consiste à {} ?||peindre avec des petits points de couleur : le pointillisme / sculpter en ajoutant de la terre : le modelage / créer une image en creusant une plaque puis en l’imprimant : la gravure / faire des images animées en photographiant des objets déplacés : l’animation image par image / représenter la profondeur avec des lignes qui se rejoignent : la perspective|',
    'F|Qui a créé {} ?||la statue de la Liberté : Auguste Bartholdi / la pyramide du Louvre : Ieoh Ming Pei / la Sagrada Família : Antoni Gaudí / la Cité radieuse de Marseille : Le Corbusier|'),
  rubrique('sante', 'facile', 'F|Quel organe {} ?||filtre le sang et fabrique l’urine : le rein / permet les échanges entre l’air et le sang : le poumon / pompe le sang : le cœur / mélange les aliments avec des sucs digestifs : l’estomac / commande les mouvements : le cerveau / absorbe la plupart des nutriments : l’intestin grêle|Associe chaque organe à son rôle.'),
  rubrique('sante', 'moyen', 'F|Que se passe-t-il {} ?||pendant l’effort, avec le cœur : il bat plus vite / pendant l’effort, avec la respiration : elle s’accélère / quand on a très chaud : on transpire pour se refroidir / quand on a très froid : on frissonne pour produire de la chaleur|',
    'F|Dans quelle discipline olympique {} ?||franchit-on une barre avec une longue tige : le saut à la perche / lance-t-on un disque : l’athlétisme (lancer) / enchaîne-t-on natation, vélo et course : le triathlon / combine-t-on ski de fond et tir : le biathlon / glisse-t-on une pierre sur la glace : le curling|'),
  rubrique('sante', 'difficile', 'F|Que désigne {} ?||un vaccin : un produit qui prépare le corps à se défendre contre une maladie / un microbe : un être vivant invisible à l’œil nu / la puberté : la période où le corps devient adulte / l’hygiène : les gestes qui protègent la santé / une allergie : une réaction excessive du corps à une substance|'),
  rubrique('nature', 'facile', 'F|Comment appelle-t-on un animal qui {} ?||mange des végétaux : un herbivore / mange d’autres animaux : un carnivore / mange de tout : un omnivore / mange surtout des insectes : un insectivore / mange surtout des graines : un granivore|Associe chaque régime à son nom.'),
  rubrique('nature', 'moyen', 'F|Dans une chaîne alimentaire, quel est le rôle {} ?||d’une plante verte : producteur / d’un lapin qui mange de l’herbe : consommateur de premier rang / d’un renard qui mange le lapin : consommateur de second rang / des champignons et bactéries du sol : décomposeur|',
    'T|Énergie renouvelable ou non ?|Renouvelable : le vent / le soleil / l’eau des rivières|Non renouvelable : le pétrole / le charbon / le gaz naturel'),
  rubrique('nature', 'difficile', 'F|Comment appelle-t-on {} ?|Qu’est-ce que {} ?|le transport du pollen vers le pistil : la pollinisation / la transformation d’une graine en jeune plante : la germination / l’ensemble des êtres vivants et de leur milieu : un écosystème / la variété des êtres vivants : la biodiversité / une espèce venue d’ailleurs qui envahit un milieu : une espèce invasive|',
    'O|Range les étapes de la vie d’une plante à fleurs.|la graine / la germination / la jeune pousse / la fleur / le fruit'),
  rubrique('emc', 'facile', 'F|Qui {} ?||vote les lois : le Parlement / dirige la politique du gouvernement : le Premier ministre / est élu au suffrage universel pour cinq ans à la tête de l’État : le président de la République / juge les conflits et les infractions : la justice / administre la commune : le conseil municipal|'),
  rubrique('emc', 'moyen', 'F|Que veut dire « {} » ?||le suffrage universel : tous les citoyens majeurs peuvent voter / la majorité : l’âge de 18 ans en France / une association : un groupe qui agit ensemble sans chercher à partager des bénéfices / la présomption d’innocence : on est innocent tant qu’on n’a pas été jugé coupable / un préjugé : une opinion toute faite sans vérification|'),
  rubrique('geometrie', 'facile', serie(241, 24, (t) => {
    const l = t.int(6, 40);
    const w = t.int(2, l - 1);
    return ligne(`Quel est le périmètre d’un rectangle de ${l} m sur ${w} m ?`, `${2 * (l + w)} m`, [`${l + w} m`, `${l * w} m`, `${2 * l + w} m`, `${2 * (l + w) + 2} m`], `2 × (${l} + ${w}) = ${2 * (l + w)} m.`);
  }), serie(242, 20, (t) => {
    const a = t.int(10, 175);
    if (a === 90) return '';
    return ligne(`Un angle mesure ${a}°. Comment l’appelle-t-on ?`, a < 90 ? 'un angle aigu' : 'un angle obtus', ['un angle droit', 'un angle plat', a < 90 ? 'un angle obtus' : 'un angle aigu'], 'Aigu : moins de 90° ; obtus : entre 90° et 180°.');
  })),
  rubrique('geometrie', 'moyen',
    'F|Combien de faces a {} ?||un cube : 6 / un pavé droit : 6 / une pyramide à base carrée : 5 / un prisme à base triangulaire : 5 / un tétraèdre : 4|',
    'F|Combien de sommets a {} ?||un cube : 8 / une pyramide à base carrée : 5 / un prisme à base triangulaire : 6 / un tétraèdre : 4|',
    'F|Combien d’arêtes a {} ?||un cube : 12 / une pyramide à base carrée : 8 / un prisme à base triangulaire : 9 / un tétraèdre : 6|')
].join('\n');
