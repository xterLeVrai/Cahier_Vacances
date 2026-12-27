/**
 * 6e, compléments : les cinq matières qui manquaient (logique, musique, arts, santé, nature)
 * et un renfort en français, histoire-géographie, sciences, anglais, EMC et mathématiques.
 */
import { ligne, serie, rubrique, conjugaison, fr } from './outils.js';

/* ---------- Mathématiques ---------- */
const pourcent = (seed, count) => serie(seed, count, (t) => {
  const p = t.pick([5, 10, 20, 25, 30, 50, 75]);
  const n = t.int(2, 30) * 20;
  const good = (n * p) / 100;
  return ligne(`Dans un collège, ${p} % des ${n} élèves viennent à vélo. Combien d’élèves cela représente-t-il ?`, String(good), [String(p), String(n - good), fr(good * 10), String(good + p), fr(good / 2)], `${p} % de ${n} = ${n} × ${p} : 100 = ${good}.`);
});
const part = (seed, count) => serie(seed, count, (t) => {
  const total = t.pick([20, 25, 50]);
  const n = t.int(2, total - 2);
  const good = (n * 100) / total;
  return ligne(`Dans un groupe de ${total} élèves, ${n} font de la musique. Quel pourcentage cela représente-t-il ?`, `${good} %`, [`${n} %`, `${total - n} %`, `${100 - good} %`, `${good + 5} %`, `${good / 2} %`], `${n}/${total} = ${good}/100.`);
});
const proba = (seed, count) => serie(seed, count, (t) => {
  const a = t.int(1, 9);
  const b = t.int(1, 9);
  const s = a + b;
  return ligne(`Une urne contient ${a} boule${a > 1 ? 's' : ''} blanche${a > 1 ? 's' : ''} et ${b} boule${b > 1 ? 's' : ''} noire${b > 1 ? 's' : ''}. Quelle est la probabilité de tirer une boule noire ?`, `${b}/${s}`, [a > 1 && a !== b ? `${b}/${a}` : `${b}/${s + 2}`, `${a}/${s}`, `1/${s}`, `${b}/${s + 1}`, a > 1 ? `${b + 1}/${s}` : `${b - 1}/${s}`, b > 1 && a !== b ? `${a}/${b}` : `${a}/${s + 1}`], `Cas favorables : ${b}, sur ${s} boules en tout.`);
});
const produit = (seed, count) => serie(seed, count, (t) => {
  const a = t.int(12, 95) / 10;
  const b = t.int(2, 9) / 10;
  const good = fr(a * b);
  return ligne(`Calcule : ${fr(a)} × ${fr(b)}`, good, [fr(a * b * 10), fr(a * b / 10), fr(a + b), fr(a * b + 0.1), fr(a * b + 1)], `On calcule sans les virgules, puis on place deux chiffres après la virgule : ${good}.`);
});
const algebre = (seed, count) => serie(seed, count, (t) => {
  const k = t.int(2, 9);
  const c = t.int(1, 15);
  const x = t.int(2, 12);
  return ligne(`Que vaut ${k} × n + ${c} quand n = ${x} ?`, String(k * x + c), [String(k + x + c), String(k * (x + c)), String(k * 10 + x + c), String(k * x - c), String(k * x + c + k)], `${k} × ${x} + ${c} = ${k * x} + ${c} = ${k * x + c}.`);
});

/* ---------- Logique et programmation ---------- */
const suite = (seed, count) => serie(seed, count, (t) => {
  const a = t.int(2, 30);
  const d = t.int(3, 12);
  const x = [a, a + d, a + 2 * d, a + 3 * d];
  const n = t.int(8, 20);
  return ligne(`Suite ${x.join(', ')}… Quel est le ${n}e nombre ?`, String(a + (n - 1) * d), [String(a + n * d), String(n * d), String(a + (n - 2) * d), String(a * n)], `Le 1er vaut ${a}, puis on ajoute ${d} à chaque fois : ${a} + ${n - 1} × ${d} = ${a + (n - 1) * d}.`);
});
const robot = (seed, count) => serie(seed, count, (t) => {
  const n = t.int(3, 12);
  const step = t.int(2, 9);
  const start = t.int(0, 30);
  return ligne(`Programme : mettre score à ${start} ; répéter ${n} fois : ajouter ${step} à score. Quelle est la valeur finale de score ?`, String(start + n * step), [String(start + step), String(n * step), String((start + step) * n), String(start + (n - 1) * step)], `${start} + ${n} × ${step} = ${start + n * step}.`);
});
const condition = (seed, count) => serie(seed, count, (t) => {
  const x = t.int(2, 40);
  const lim = t.int(10, 30);
  const k = t.int(2, 9);
  const good = x > lim ? x - k : x + k;
  return ligne(`Si n > ${lim}, on retire ${k} à n ; sinon, on ajoute ${k}. Avec n = ${x}, qu’obtient-on ?`, String(good), [String(x > lim ? x + k : x - k), String(x), String(lim + k), String(good + 1)], `${x} ${x > lim ? '>' : '≤'} ${lim}, donc on ${x > lim ? 'retire' : 'ajoute'} ${k}.`);
});
const trajet = (seed, count) => serie(seed, count, (t) => {
  const c = t.int(3, 60);
  const n = t.pick([[3, 'triangle équilatéral', 120], [4, 'carré', 90], [5, 'pentagone régulier', 72], [6, 'hexagone régulier', 60]]);
  return ligne(`Un robot trace un ${n[1]} : il répète « avancer de ${c}, puis tourner ». Quelle distance totale parcourt-il ?`, String(n[0] * c), [String((n[0] + 1) * c), String(n[0] + c), String(n[2]), String((n[0] - 1) * c)], `${n[0]} côtés de ${c} : ${n[0] * c}.`);
});

/* ---------- Conjugaison ---------- */
const PS = {
  marcher: 'marchai,marchas,marcha,marchâmes,marchâtes,marchèrent',
  grandir: 'grandis,grandis,grandit,grandîmes,grandîtes,grandirent',
  voir: 'vis,vis,vit,vîmes,vîtes,virent',
  dire: 'dis,dis,dit,dîmes,dîtes,dirent',
  pouvoir: 'pus,pus,put,pûmes,pûtes,purent',
  vouloir: 'voulus,voulus,voulut,voulûmes,voulûtes,voulurent'
};
const PQP = {
  dire: 'avais dit,avais dit,avait dit,avions dit,aviez dit,avaient dit',
  venir: 'étais venu,étais venu,était venu,étions venus,étiez venus,étaient venus',
  faire: 'avais fait,avais fait,avait fait,avions fait,aviez fait,avaient fait',
  mettre: 'avais mis,avais mis,avait mis,avions mis,aviez mis,avaient mis'
};

export default [
  rubrique('maths', 'facile', '# 10 %, c’est diviser par 10 ; 50 %, c’est la moitié.', pourcent(301, 24), algebre(302, 16)),
  rubrique('maths', 'moyen', '# Probabilité = cas qui conviennent sur tous les cas.', proba(303, 30), part(304, 20)),
  rubrique('maths', 'difficile', '# Compte les chiffres après la virgule.', produit(305, 30),
    'La probabilité d’un évènement est toujours un nombre…|compris entre 0 et 1|plus grand que 1|entier|négatif|0 : impossible ; 1 : certain.',
    'Quelle est la probabilité d’un évènement certain ?|1|0|100|1/2|Certain : il se produit à coup sûr.',
    'Une probabilité de 0,25 correspond à…|1 chance sur 4|1 chance sur 25|2 chances sur 5|3 chances sur 4|0,25 = 1/4.'),
  rubrique('francais', 'facile', '# Le radical et les terminaisons t’aident.', conjugaison(311, 30, 'au passé simple', PS),
    'F|Que signifie le préfixe « {} » ?|Quel préfixe signifie « {} » ?|anti- : contre / pré- : avant / post- : après / inter- : entre / super- : au-dessus / sous- : en dessous / re- : de nouveau / trans- : à travers|Associe chaque préfixe à son sens.'),
  rubrique('francais', 'moyen', '# Plus-que-parfait : auxiliaire à l’imparfait et participe passé.', conjugaison(312, 24, 'au plus-que-parfait', PQP),
    'F|Quelle figure de style trouve-t-on dans « {} » ?||Il est fort comme un lion : une comparaison / Cet homme est un ours : une métaphore / Le vent hurle dans la nuit : une personnification / Je meurs de faim : une hyperbole|',
    'F|Qui est, dans la mythologie grecque, {} ?|Qui est {}, chez les Grecs ?|le roi des dieux : Zeus / le dieu de la mer : Poséidon / le maître des Enfers : Hadès / la déesse de la sagesse : Athéna / le messager des dieux : Hermès / la déesse de l’amour : Aphrodite / le forgeron des dieux : Héphaïstos / la déesse de la chasse : Artémis|Associe chaque dieu à son rôle.'),
  rubrique('francais', 'difficile',
    'F|Que signifie l’expression « {} » ?|Quelle expression veut dire « {} » ?|un travail de Titan : un travail immense / le talon d’Achille : un point faible / ouvrir la boîte de Pandore : déclencher une suite de malheurs / suivre le fil d’Ariane : se guider dans une situation compliquée / un supplice de Tantale : désirer ce qu’on ne peut atteindre / tomber de Charybde en Scylla : aller de mal en pis|Associe chaque expression à son sens.',
    'F|Quelle racine latine ou grecque reconnaît-on dans « {} » ?||aquatique : aqua, l’eau / bibliothèque : biblion, le livre / chronomètre : chronos, le temps / géographie : gê, la terre / manuscrit : scribere, écrire / équitation : equus, le cheval|'),
  rubrique('histoire_geo', 'facile',
    'F|Qu’est-ce qu’{} ?|Comment appelle-t-on {} ?|une métropole : une grande ville qui exerce une forte influence / un littoral : le bord de mer / un espace de faible densité : un lieu où vivent peu d’habitants / une cité grecque : une ville et son territoire qui se gouvernent / un empire : un vaste territoire réunissant plusieurs peuples sous un même pouvoir / un mythe : un récit fondateur sur les dieux et les héros|Associe chaque mot à sa définition.'),
  rubrique('histoire_geo', 'moyen',
    'F|À quoi associe-t-on {} ?||Homère : les récits de l’Iliade et de l’Odyssée / la Bible : les récits fondateurs des Hébreux / Romulus et Rémus : la fondation légendaire de Rome / l’Acropole : la colline sacrée d’Athènes / le forum : la place publique romaine|Associe chaque élément à ce qu’il évoque.',
    'F|À quelle époque ou date rattache-t-on {} ?||la fondation légendaire de Rome : 753 av. J.-C. / la conquête de la Gaule par Jules César : 52 av. J.-C. / l’édit de Milan : 313 / la fin de l’Empire romain d’Occident : 476 / l’apparition de l’écriture : vers 3300 av. J.-C.|'),
  rubrique('histoire_geo', 'difficile',
    'F|Que désigne {} ?|Quel mot désigne {} ?|le monothéisme : la croyance en un seul dieu / le polythéisme : la croyance en plusieurs dieux / la sédentarisation : l’installation durable dans un lieu / la citoyenneté : le fait d’appartenir à une cité avec des droits et des devoirs / l’archéologie : l’étude des traces matérielles du passé|',
    'O|Range du plus ancien au plus récent.|l’apparition de l’écriture / la fondation légendaire de Rome / la conquête de la Gaule / la fin de l’Empire romain d’Occident'),
  rubrique('sciences_hg', 'facile',
    'F|Quel changement d’état fait passer {} ?|À quel passage correspond {} ?|du solide au liquide : la fusion / du liquide au solide : la solidification / du liquide au gaz : la vaporisation / du gaz au liquide : la liquéfaction|Associe chaque passage à son nom.',
    'F|Avec quel instrument mesure-t-on {} ?|Que mesure-t-on avec {} ?|une masse : une balance / une température : un thermomètre / un volume de liquide : une éprouvette graduée / une durée : un chronomètre / une longueur : une règle / la vitesse du vent : un anémomètre / la quantité de pluie : un pluviomètre|Associe chaque grandeur à son instrument.',
    'F|Quelle est la source d’énergie {} ?||d’une éolienne : le vent / d’un panneau solaire : le Soleil / d’un barrage : l’eau en mouvement / d’une chaudière à gaz : le gaz / d’une pile : des transformations chimiques|'),
  rubrique('sciences_hg', 'moyen',
    'F|Quel est le rôle {} ?||des racines : puiser l’eau et les sels minéraux / des feuilles vertes : fabriquer de la matière grâce à la lumière / des étamines : produire le pollen / du pistil : contenir les ovules / des globules rouges : transporter le dioxygène / des intestins : absorber les nutriments|Associe chaque partie à son rôle.',
    'F|Quelle planète est {} ?||la plus proche du Soleil : Mercure / la plus grosse : Jupiter / connue pour ses grands anneaux : Saturne / surnommée la planète rouge : Mars / la plus éloignée du Soleil : Neptune|',
    'F|Comment appelle-t-on {} ?|Qu’est-ce qu’{} ?|un mélange où l’on voit les différents constituants : un mélange hétérogène / un mélange d’aspect uniforme : un mélange homogène / un corps qui peut se dissoudre dans l’eau : un soluté / un liquide qui dissout : un solvant|'),
  rubrique('sciences_hg', 'difficile',
    'F|Quelle technique permet de séparer {} ?||le sable et l’eau : la filtration ou la décantation / le sel dissous dans l’eau, en gardant le sel : l’évaporation / le fer mélangé à du sable : le tri avec un aimant / de gros cailloux et du sable : le tamisage|',
    'F|Combien de temps faut-il environ à {} ?||la Terre pour faire un tour sur elle-même : 24 heures / la Terre pour faire le tour du Soleil : un an / la Lune pour faire le tour de la Terre : un peu moins d’un mois|',
    'F|Quel type de signal utilise {} ?||un sifflet : un signal sonore / un feu tricolore : un signal lumineux / une télécommande de télévision : un signal infrarouge / le Wi-Fi : des ondes radio|',
    'T|Vivant ou non vivant ?|Vivant : la levure / la mousse / le champignon / la bactérie|Non vivant : le caillou / le sel / le verre / le nuage'),
  rubrique('anglais', 'facile', '# Lis le mot à voix haute : il ressemble parfois au français.',
    'F|Comment dit-on « {} » en anglais ?|Que veut dire « {} » ?|la cuisine : kitchen / la chambre : bedroom / la salle de bains : bathroom / l’escalier : stairs / la fenêtre : window / la porte : door / le toit : roof / le jardin : garden / la chaise : chair / le lit : bed / le miroir : mirror / l’étagère : shelf / la bibliothèque : library / la cantine : canteen / la cour de récréation : playground / le gymnase : gym / la règle : ruler / la gomme : rubber / le taille-crayon : sharpener / le cartable : schoolbag|Associe chaque mot à sa traduction.',
    'F|Comment dit-on « {} » en anglais ?|Que veut dire « {} » ?|le petit déjeuner : breakfast / le déjeuner : lunch / le dîner : dinner / le pain : bread / le fromage : cheese / la viande : meat / le poisson : fish / les légumes : vegetables / la pêche (le fruit) : peach / la fraise : strawberry / le beurre : butter / les œufs : eggs|'),
  rubrique('anglais', 'moyen', '# Pense à une phrase où tu pourrais utiliser ce mot.',
    'F|Comment dit-on « {} » en anglais ?|Que veut dire « {} » ?|se lever : to get up / prendre une douche : to have a shower / s’habiller : to get dressed / aller à l’école : to go to school / faire ses devoirs : to do homework / se coucher : to go to bed / nager : to swim / lire : to read / écrire : to write / dessiner : to draw / acheter : to buy / vendre : to sell|Associe chaque action à sa traduction.',
    'F|Comment dit-on « {} » en anglais ?|Que veut dire « {} » ?|toujours : always / souvent : often / parfois : sometimes / jamais : never / aujourd’hui : today / demain : tomorrow / hier : yesterday / maintenant : now / bientôt : soon / ensuite : then|',
    'F|Quel est le contraire de « {} » ?||big : small / hot : cold / fast : slow / old : young / happy : sad / full : empty / easy : difficult / early : late / cheap : expensive / clean : dirty|Associe chaque mot à son contraire.'),
  rubrique('anglais', 'difficile', '# Les verbes irréguliers s’apprennent par cœur.',
    'F|Quel est le prétérit de « {} » ?|De quel verbe vient la forme « {} » ?|go : went / see : saw / eat : ate / drink : drank / buy : bought / take : took / make : made / come : came / give : gave / write : wrote / swim : swam / run : ran|Associe chaque verbe à son prétérit.',
    'F|Comment dit-on « {} » en anglais ?|Que veut dire « {} » ?|je voudrais : I would like / il y a (plusieurs) : there are / je ne sais pas : I don’t know / peux-tu m’aider ? : can you help me? / quelle heure est-il ? : what time is it? / où habites-tu ? : where do you live? / combien ça coûte ? : how much is it? / à tout à l’heure : see you later|'),
  rubrique('emc', 'facile', 'F|Quel est le rôle {} ?||d’un délégué de classe : représenter les élèves / du principal : diriger le collège / du CPE : organiser la vie scolaire / du professeur documentaliste : accueillir et guider au CDI / de l’infirmière scolaire : écouter et soigner les élèves|Associe chaque personne à son rôle.'),
  rubrique('emc', 'moyen', 'F|Que désigne {} ?|Quel mot désigne {} ?|le harcèlement : des violences répétées contre une personne / l’engagement : le fait d’agir pour les autres / la liberté d’expression : le droit de donner son avis dans le respect de la loi / l’égalité : les mêmes droits pour tous / la fraternité : l’entraide entre les personnes|'),
  rubrique('emc', 'difficile', 'Que faut-il faire si l’on est témoin de harcèlement ?|en parler à un adulte de confiance|filmer et partager la scène|rire avec les autres|attendre que cela passe|Parler protège la personne visée.\nQue faut-il faire avant de relayer une information en ligne ?|vérifier sa source|la partager le plus vite possible|compter les mentions « J’aime »|changer son titre|Une information peut être fausse.\nQue faut-il faire avant de publier la photo d’un camarade ?|obtenir son accord et celui de ses parents|rien du tout|ajouter un filtre|la montrer à d’autres élèves|C’est le droit à l’image.'),
  rubrique('logique', 'facile', '# Déroule le programme une instruction après l’autre.', robot(321, 30), suite(322, 16),
    'F|En programmation, qu’est-ce qu’{} ?|En programmation, comment appelle-t-on {} ?|un algorithme : une suite d’instructions pour résoudre un problème / une boucle : des instructions répétées / une variable : une case mémoire qui porte un nom / une condition : un test qui décide quoi faire / un bogue : une erreur dans un programme|Associe chaque mot à son sens.'),
  rubrique('logique', 'moyen', '# Teste d’abord la condition.', condition(323, 36), trajet(324, 24)),
  rubrique('logique', 'difficile', '# Cherche une règle qui marche pour tous les termes.', suite(325, 20),
    serie(326, 30, (t) => {
      const n = t.int(5, 127);
      const b = n.toString(2);
      return ligne(`Quel nombre s’écrit ${b} en binaire ?`, String(n), [String(n + 1), String(n - 1), String(n + 2), String(b.length)], `Les rangs valent 1, 2, 4, 8, 16, 32, 64 (de droite à gauche) : ${n}.`);
    }),
    serie(327, 20, (t) => {
      const n = t.int(4, 15);
      return ligne(`${n} amis se saluent : chacun serre une fois la main de chacun des autres. Combien de poignées de main ?`, String((n * (n - 1)) / 2), [String(n * (n - 1)), String(n * n), String(n * 2), String(n - 1)], `${n} × ${n - 1} : 2 = ${(n * (n - 1)) / 2}.`);
    })),
  rubrique('musique', 'facile', '# Pense au son et à la façon de jouer.',
    'F|Dans quelle famille d’instruments classe-t-on {} ?||le violoncelle : les cordes / le clavecin : les cordes / la mandoline : les cordes / la clarinette : les vents / le cor : les vents / le saxophone : les vents / le xylophone : les percussions / les timbales : les percussions / la caisse claire : les percussions|Associe chaque instrument à sa famille.',
    'F|Que veut dire « {} » en musique ?|Quel mot musical veut dire « {} » ?|pianissimo : très doucement / fortissimo : très fort / mezzo forte : moyennement fort / presto : très rapide / andante : à l’allure de la marche / largo : très lent / a cappella : sans instruments / tutti : tous ensemble|Associe chaque mot à son sens.'),
  rubrique('musique', 'moyen',
    'F|Quel nom donne-t-on à la voix {} ?|Quelle est la voix {} ?|la plus aiguë des femmes : soprano / la plus grave des femmes : contralto / la plus aiguë des hommes : ténor / intermédiaire des hommes : baryton / la plus grave des hommes : basse|',
    'F|Qu’est-ce qu’{} ?|Comment appelle-t-on {} ?|un tempo : la vitesse d’un morceau / un rythme : l’organisation des durées / une mélodie : une suite de notes qu’on peut chanter / un timbre : la couleur propre d’un son / une nuance : l’intensité sonore / un ostinato : un motif répété sans cesse / un canon : une même mélodie chantée en décalé|Associe chaque mot à sa définition.',
    'F|De quelle époque est {} ?||Antonio Vivaldi : l’époque baroque / Joseph Haydn : l’époque classique / Franz Liszt : l’époque romantique / Maurice Ravel : le début du XXe siècle / une chanson de troubadour : le Moyen Âge|'),
  rubrique('musique', 'difficile',
    'F|Qui a composé « {} » ?|Quelle œuvre {} a-t-il composée ?|Water Music : Haendel / La Flûte enchantée : Mozart / La Lettre à Élise : Beethoven / Les Danses hongroises : Johannes Brahms / La Chevauchée des Walkyries : Richard Wagner / Dans l’antre du roi de la montagne : Edvard Grieg / Les Gymnopédies : Erik Satie / L’Oiseau de feu : Igor Stravinsky|Associe chaque œuvre à son compositeur.',
    'Dans une mesure où la noire vaut un temps, combien de temps dure une ronde ?|4|1|2|8|Une ronde vaut quatre noires.\nCombien de croches faut-il pour faire une blanche ?|4|2|3|8|Une blanche vaut deux noires, soit quatre croches.\nCombien de doubles croches faut-il pour faire une noire ?|4|2|3|8|Une noire vaut deux croches, soit quatre doubles croches.\nCombien de lignes compte une portée ?|5|4|6|7|La portée est faite de cinq lignes.\nCombien de notes différentes compte la gamme de do majeur ?|7|5|6|12|Do, ré, mi, fa, sol, la, si.\nCombien de cordes a un violon ?|4|5|6|7|Ses quatre cordes sont sol, ré, la et mi.\nCombien de cordes a une guitare classique ?|6|4|5|12|La guitare classique a six cordes.\nCombien de touches compte un piano moderne ?|88|61|76|100|La plupart des pianos modernes ont 88 touches.',
    'O|Range du plus lent au plus rapide.|largo / andante / allegro / presto',
    'O|Range de la plus douce à la plus forte.|pianissimo / piano / forte / fortissimo',
    'T|Instrument à cordes : comment joue-t-on ?|Cordes frottées : le violon / l’alto / la contrebasse|Cordes pincées : la harpe / la guitare / le clavecin'),
  rubrique('arts', 'facile',
    'F|Comment appelle-t-on {} ?|Qu’est-ce qu’{} ?|une peinture à l’eau transparente : une aquarelle / un dessin préparatoire rapide : une esquisse / une peinture à base d’huile : une huile sur toile / une sculpture qui se détache d’un fond : un bas-relief / une œuvre qu’on traverse dans un espace : une installation / un dessin au bâton de charbon : un fusain|Associe chaque description à son nom.',
    'F|Qui a peint « {} » ?|Quel tableau a peint {} ?|La Joconde : Léonard de Vinci / La Chambre à Arles : Vincent van Gogh / Guernica : Pablo Picasso / La Liberté guidant le peuple : Eugène Delacroix / La Naissance de Vénus : Botticelli / La Ronde de nuit : Rembrandt / Les Ménines : Vélasquez / La Laitière : Vermeer|Associe chaque tableau à son peintre.'),
  rubrique('arts', 'moyen',
    'F|À quelle civilisation ou époque appartient {} ?||le Parthénon : la Grèce antique / le Colisée : la Rome antique / la pyramide de Khéops : l’Égypte antique / Notre-Dame de Paris : le Moyen Âge / le plafond de la chapelle Sixtine : la Renaissance / la galerie des Glaces : le XVIIe siècle / le centre Pompidou : le XXe siècle|Associe chaque œuvre à son époque.',
    'F|Comment appelle-t-on {} ?|Qu’est-ce qu’{} ?|une colonne grecque au sommet en volutes : une colonne ionique / une grande fenêtre ronde de cathédrale : une rosace / un décor de morceaux de verre colorés : un vitrail / un vase grec à deux anses : une amphore / un récit sculpté au-dessus d’un portail : un tympan|',
    'F|Au théâtre, qu’appelle-t-on {} ?|Au théâtre, comment nomme-t-on {} ?|la scène : le lieu où jouent les acteurs / les coulisses : les côtés cachés au public / une réplique : ce que dit un personnage à son tour / une didascalie : une indication de jeu écrite par l’auteur / un monologue : un long discours d’un seul personnage|Associe chaque mot à son sens.'),
  rubrique('arts', 'difficile',
    'F|Quel mouvement artistique est connu pour {} ?||ses touches de lumière peintes en plein air : l’impressionnisme / ses formes décomposées en volumes : le cubisme / ses images tirées des rêves : le surréalisme / ses images de la publicité et de la consommation : le pop art / ses couleurs pures et très vives : le fauvisme / ses passions et ses grands élans : le romantisme|Associe chaque description à son mouvement.',
    'F|Qui a sculpté {} ?||le David de Florence : Michel-Ange / Le Baiser en marbre : Auguste Rodin / L’Homme qui marche (1960) : Alberto Giacometti / la statue de la Liberté : Auguste Bartholdi / la Petite Danseuse de quatorze ans : Edgar Degas|',
    'F|Dans quelle ville se trouve {} ?|Quel monument ou musée célèbre trouve-t-on à {} ?|le musée du Prado : Madrid / la galerie des Offices : Florence / le British Museum : Londres / le Colisée : Rome / le Parthénon : Athènes / la Sagrada Família : Barcelone / le musée Van Gogh : Amsterdam|',
    'O|Range ces œuvres de la plus ancienne à la plus récente.|la pyramide de Khéops / le Parthénon / le Colisée / la tour Eiffel',
    'T|Art de l’espace ou art du temps ?|Art de l’espace : la peinture / la sculpture / l’architecture|Art du temps : la musique / le récit lu à voix haute / la chanson'),
  rubrique('sante', 'facile', '# Pense à ce dont le corps a besoin.',
    'F|Quel organe est le plus concerné par {} ?|De quoi s’occupe surtout {} ?|la respiration : le poumon / la circulation du sang : le cœur / le début de la digestion des protéines : l’estomac / la filtration du sang : le rein / la réflexion et la mémoire : le cerveau / l’audition : l’oreille / la vision : l’œil / le toucher : la peau|Associe chaque fonction à son organe.',
    'F|Quel groupe d’aliments contient surtout {} ?||le calcium : les produits laitiers / l’amidon : les féculents / les fibres et la vitamine C : les fruits et légumes / les protéines animales : les viandes, poissons et œufs / les graisses : les huiles et le beurre|'),
  rubrique('sante', 'moyen',
    'F|Quel numéro appelle-t-on {} ?|En composant le {}, on appelle…|pour le SAMU : 15 / pour les pompiers : 18 / pour la police ou la gendarmerie : 17 / pour les urgences dans toute l’Europe : 112 / pour les personnes sourdes ou malentendantes : 114 / pour l’enfance en danger : 119|Associe chaque service à son numéro.',
    'F|Quel est le nom de l’os {} ?|« {} » est le nom de l’os…|de la cuisse : le fémur / du bras, au-dessus du coude : l’humérus / à l’avant du genou : la rotule / à l’avant de la jambe : le tibia / en haut de la poitrine, devant l’épaule : la clavicule / à l’arrière de l’épaule : l’omoplate|Associe chaque os à sa place.',
    'F|Que faut-il faire {} ?||devant une personne inconsciente qui respire : la mettre sur le côté et alerter / en cas de brûlure : refroidir sous l’eau tempérée et prévenir un adulte / en cas de saignement abondant : appuyer sur la plaie et alerter / face à une personne qui s’étouffe et ne peut plus parler : donner des claques dans le dos et faire alerter / avant de porter secours : se protéger et sécuriser les lieux|'),
  rubrique('sante', 'difficile',
    'F|Pendant un effort soutenu, qu’arrive-t-il {} ?||au rythme du cœur : il accélère / à la sueur : elle refroidit la peau en s’évaporant / au besoin des muscles en dioxygène : il augmente',
    'F|Qu’est-ce qu’{} ?|Comment appelle-t-on {} ?|une entorse : une blessure des ligaments d’une articulation / une fracture : un os cassé / une crampe : une contraction douloureuse et involontaire d’un muscle / une ampoule : une poche de liquide sous la peau due au frottement / une insolation : un malaise dû à une longue exposition au soleil|Associe chaque mot à sa définition.',
    'Environ combien d’heures de sommeil par nuit faut-il à un enfant de 11 ans ?|9 à 11 heures|5 à 6 heures|3 à 4 heures|14 à 16 heures|Un sommeil suffisant aide à apprendre et à grandir.\nCombien de temps d’activité physique par jour conseille-t-on au minimum à un enfant ?|1 heure|5 minutes|10 minutes|8 heures|Jeux, marche et sport comptent tous.\nCombien de temps doit durer un brossage de dents ?|2 minutes|10 secondes|20 minutes|1 heure|Et au moins deux fois par jour.',
    'T|Sport individuel ou collectif ?|Individuel : la natation / l’athlétisme (saut) / l’escalade / le tir à l’arc|Collectif : le handball / le basket / le rugby / le volley',
    'O|Range les étapes d’une bonne séance de sport.|s’échauffer / faire les exercices / revenir au calme / s’étirer doucement et boire'),
  rubrique('nature', 'facile', '# Observe le mode de vie de chaque être vivant.',
    'F|Comment appelle-t-on le petit {} ?|De quel animal {} est-il le petit ?|du cerf : le faon / du sanglier : le marcassin / du renard : le renardeau / du lièvre : le levraut / de la grenouille : le têtard / du cygne : le cygneau / de l’aigle : l’aiglon / du loup : le louveteau|Associe chaque animal à son petit.',
    'F|À quel groupe appartient {} ?||la chauve-souris : les mammifères / le dauphin : les mammifères / le manchot : les oiseaux / le requin : les poissons / la salamandre : les amphibiens / la couleuvre : les reptiles / l’araignée : les arachnides / l’escargot : les mollusques / le crabe : les crustacés / la coccinelle : les insectes|'),
  rubrique('nature', 'moyen',
    'F|Comment appelle-t-on {} ?|Qu’est-ce qu’{} ?|un arbre qui perd ses feuilles en hiver : un arbre à feuilles caduques / un arbre qui garde ses feuilles toute l’année : un arbre à feuillage persistant / un animal qui dort tout l’hiver au ralenti : un animal hibernant / un oiseau qui voyage selon les saisons : un oiseau migrateur / une plante qui vit une seule année : une plante annuelle / une plante qui repousse chaque année : une plante vivace|Associe chaque description à son nom.',
    'F|Quelle partie de la plante mange-t-on avec {} ?||la betterave : la racine / le céleri-branche : les tiges et les côtes / la mâche : les feuilles / l’artichaut : la fleur / l’aubergine : le fruit / le haricot sec : la graine / la pomme de terre : un tubercule / l’oignon : un bulbe|',
    'F|Quel est le rôle {} au jardin ?||du paillage : garder l’humidité et limiter les herbes / du compost : nourrir la terre / du ver de terre : aérer le sol / du nichoir : abriter des oiseaux / de la haie : offrir abri et nourriture à la faune|'),
  rubrique('nature', 'difficile',
    'F|Qu’est-ce que {} ?|Comment appelle-t-on {} ?|la biodiversité : la variété des êtres vivants et des milieux / un écosystème : des êtres vivants et le milieu où ils vivent / un prédateur : un animal qui en chasse d’autres / une proie : un animal chassé / un décomposeur : un être vivant qui transforme les restes en matière minérale / un producteur : un être vivant qui fabrique sa matière avec la lumière|',
    'F|Que signifie pour une espèce être {} ?||protégée : la loi interdit de la détruire / menacée : elle risque de disparaître / disparue : il n’en existe plus aucun individu vivant / invasive : introduite, elle se répand au détriment des autres / locale : elle vit naturellement dans la région|',
    'O|Range cette chaîne alimentaire, du producteur au dernier consommateur.|l’herbe / le criquet / la grenouille / la couleuvre',
    'O|Range les étapes de la vie d’une grenouille.|l’œuf / le têtard / le têtard à pattes / la jeune grenouille',
    'T|Que faire pour la nature ?|Geste favorable : laisser un coin sauvage / installer un point d’eau / composter|Geste nuisible : jeter des piles dans la nature / détruire un nid / laisser des déchets'),
  rubrique('nature', 'facile',
    'F|Quel est le cri {} ?|De quel animal dit-on qu’« {} » ?|du hibou : il hulule / du cerf : il brame / du loup : il hurle / du corbeau : il croasse / de la grenouille : elle coasse / du pigeon : il roucoule / de l’éléphant : il barrit|Associe chaque animal à son cri.',
    'F|Où vit surtout {} ?||la truite : dans les rivières fraîches / le chamois : en montagne / le crabe : sur le littoral / la taupe : sous la terre / le pic épeiche : en forêt / la libellule : près de l’eau|'),
  rubrique('nature', 'moyen',
    'F|De quel arbre ou arbuste vient {} ?|Que donne {} ?|l’olive : l’olivier / la figue : le figuier / la noix : le noyer / le coing : le cognassier / la prunelle : le prunellier / la baie de sureau : le sureau|Associe chaque fruit à son arbre.',
    'F|Comment respire {} ?||un poisson : avec des branchies / un chien : avec des poumons / un criquet : avec des trachées / un têtard très jeune : avec des branchies / une baleine : avec des poumons|'),
  rubrique('nature', 'difficile',
    'F|Que mange principalement {} ?||la coccinelle : des pucerons / le héron : des poissons et des grenouilles / le chamois : des végétaux / la chouette : des petits rongeurs / le pivert : des fourmis / le ver de terre : des débris du sol|',
    'Dans une chaîne alimentaire, si les insectes disparaissent, les oiseaux insectivores…|risquent de manquer de nourriture|deviennent plus nombreux|ne sont pas concernés|se mettent à produire leur nourriture|Chaque maillon dépend du précédent.',
    'Une graine a besoin pour germer…|d’eau et d’une température convenable|de sel et de froid intense|d’aucune eau|uniquement de vent|La graine contient ses réserves : la lumière n’est pas toujours nécessaire.'),
  rubrique('sante', 'facile',
    'F|Quel sport pratique-t-on {} ?|Comment pratique-t-on {} ?|avec une raquette et un volant : le badminton / avec un arc et des flèches : le tir à l’arc / sur un tatami en kimono : le judo / avec une crosse sur la glace : le hockey sur glace / avec un ballon ovale : le rugby / avec un fleuret : l’escrime|Associe chaque équipement à son sport.'),
  rubrique('sante', 'moyen',
    'F|De quoi le corps a-t-il surtout besoin {} ?||quand on a soif : d’eau / quand on est très fatigué : de sommeil / pour construire et réparer les muscles : de protéines / pour solidifier les os : de calcium / pour l’énergie d’un long effort : de féculents|'),
  rubrique('sante', 'difficile',
    'F|Comment appelle-t-on {} ?|Qu’est-ce qu’{} ?|un os de la jambe situé à côté du tibia : un péroné (ou fibula) / un lien entre un muscle et un os : un tendon / un lien entre deux os : un ligament / un endroit où deux os se rejoignent : une articulation / un conduit qui ramène le sang au cœur : une veine / un conduit qui part du cœur : une artère|Associe chaque description à son nom.'),
  rubrique('arts', 'facile',
    'F|Quelle couleur obtient-on en mélangeant {} ?||du bleu et du jaune : du vert / du rouge et du jaune : de l’orange / du bleu et du rouge : du violet / du rouge et du blanc : du rose / du noir et du blanc : du gris|',
    'F|Quel outil utilise surtout {} ?|Qui utilise {} ?|le peintre : un pinceau / le sculpteur sur pierre : un ciseau et un maillet / le potier : un tour / le photographe : un appareil photo / l’architecte : un plan|Associe chaque métier à son outil.'),
  rubrique('arts', 'moyen',
    'F|Comment appelle-t-on la personne qui {} ?|Que fait {} ?|écrit la musique : le compositeur / dirige un orchestre : le chef d’orchestre / règle les pas des danseurs : le chorégraphe / dirige le tournage d’un film : le réalisateur / organise une exposition : le commissaire d’exposition / écrit des pièces de théâtre : le dramaturge|Associe chaque rôle à son nom.'),
  rubrique('arts', 'difficile',
    'F|Qui a réalisé {} ?||les Nymphéas : Claude Monet / La Grande Vague de Kanagawa : Hokusai / Le Cri : Edvard Munch / La Persistance de la mémoire : Salvador Dalí / Les Tournesols : Vincent van Gogh / La Danse : Henri Matisse / Le Radeau de la Méduse : Théodore Géricault|Associe chaque œuvre à son artiste.'),
  rubrique('musique', 'facile',
    'F|De quel pays ou région vient {} ?||le flamenco : l’Espagne / le reggae : la Jamaïque / la samba : le Brésil / la cornemuse des Highlands : l’Écosse / le didgeridoo : l’Australie / le tango : l’Argentine|'),
  rubrique('musique', 'moyen',
    'F|Quel signe {} ?|À quoi sert {} ?|monte une note d’un demi-ton : le dièse / baisse une note d’un demi-ton : le bémol / annule un dièse ou un bémol : le bécarre / indique un temps sans son : le silence / se place au début de la portée pour nommer les notes : la clé|Associe chaque signe à son rôle.'),
  rubrique('francais', 'difficile',
    conjugaison(313, 24, 'au passé simple', { prendre: 'pris,pris,prit,prîmes,prîtes,prirent', venir: 'vins,vins,vint,vînmes,vîntes,vinrent', faire: 'fis,fis,fit,fîmes,fîtes,firent', être: 'fus,fus,fut,fûmes,fûtes,furent', avoir: 'eus,eus,eut,eûmes,eûtes,eurent' }),
    'F|Comment appelle-t-on {} ?|Qu’est-ce qu’{} ?|un récit qui explique l’origine du monde ou d’un phénomène : un mythe / un long poème qui raconte les exploits d’un héros : une épopée / un court récit qui se termine par une morale : une fable / un texte écrit pour être joué : une pièce de théâtre / un récit merveilleux qui commence souvent par « Il était une fois » : un conte|Associe chaque genre à sa définition.'),
  rubrique('anglais', 'facile',
    'F|Comment dit-on « {} » en anglais ?|Que veut dire « {} » ?|le chien : dog / le chat : cat / le cheval : horse / la vache : cow / le mouton : sheep / le lapin : rabbit / l’oiseau : bird / le poisson rouge : goldfish / l’ours : bear / le loup : wolf / le renard : fox / le hibou : owl|Associe chaque animal à son nom anglais.'),
  rubrique('anglais', 'moyen',
    'F|Comment dit-on « {} » en anglais ?|Que veut dire « {} » ?|la tête : head / les cheveux : hair / les yeux : eyes / la bouche : mouth / la main : hand / le pied : foot / le genou : knee / l’épaule : shoulder / la pluie : rain / la neige : snow / le vent : wind / le nuage : cloud|Associe chaque mot à sa traduction.'),
  rubrique('anglais', 'difficile',
    'F|Quel est le prétérit de « {} » ?|De quel verbe vient la forme « {} » ?|have : had / say : said / find : found / think : thought / leave : left / meet : met / sleep : slept / tell : told / sing : sang|Associe chaque verbe à son prétérit.'),
  rubrique('sciences_hg', 'moyen',
    'F|De quelle matière se compose surtout {} ?||un clou : de métal / une vitre : de verre / une feuille de papier : de fibres végétales / un pneu : de caoutchouc / une bouteille de soda souple : de plastique|',
    'F|Quelle énergie est produite principalement par {} ?||une lampe allumée : de la lumière / un radiateur : de la chaleur / un ventilateur : du mouvement / un haut-parleur : du son|'),
  rubrique('nature', 'facile',
    'F|Comment appelle-t-on la femelle {} ?|De quel animal « {} » est-elle la femelle ?|du cerf : la biche / du sanglier : la laie / du lièvre : la hase / du bouc : la chèvre / du bélier : la brebis / du jars : l’oie / du taureau : la vache|Associe chaque mâle à sa femelle.',
    'F|De quoi le corps {} est-il couvert ?||d’un merle : de plumes / d’une carpe : d’écailles / d’un renard : de poils / d’une grenouille : d’une peau nue et humide / d’un escargot : d’une coquille en partie / d’un hanneton : d’une carapace articulée|'),
  rubrique('nature', 'moyen',
    'F|En quelle saison voit-on {} ?||les hirondelles revenir chez nous : au printemps / la plupart des feuilles tomber : en automne / des cerises mûres à cueillir : au début de l’été / les arbres à feuilles caduques rester nus : en hiver|',
    'F|Comment {} dissémine-t-il surtout ses graines ?||le pissenlit : par le vent / la bardane : en s’accrochant au pelage des animaux / le cocotier : par l’eau / le cerisier : grâce aux animaux qui mangent ses fruits|',
    'F|À quoi sert {} d’une plante ?|Quelle partie de la plante sert à {} ?|la racine : fixer la plante et puiser l’eau / la tige : porter les feuilles et transporter la sève / la fleur : assurer la reproduction / le fruit : protéger les graines / la graine : donner une nouvelle plante|Associe chaque partie à son rôle.'),
  rubrique('nature', 'difficile',
    'F|Quel est le statut de {} dans une chaîne alimentaire ?||l’ortie : producteur / la chenille : consommateur de végétaux / la mésange qui mange la chenille : consommateur d’animaux / la moisissure sur une feuille morte : décomposeur|',
    'F|Que fait surtout {} pour passer l’hiver ?||la marmotte : hiberner / la cigogne : migrer souvent vers le sud / l’écureuil : puiser dans ses réserves de nourriture / le lièvre variable : changer de pelage pour devenir blanc|'),
  rubrique('sante', 'facile',
    'F|Avec quel sens perçoit-on {} ?||une couleur : la vue / une mélodie : l’ouïe / un parfum : l’odorat / le goût sucré : le goût / la chaleur d’une tasse : le toucher|',
    'F|Dans quel lieu pratique-t-on {} ?||la natation : à la piscine / l’escalade en salle : sur un mur artificiel / le judo : au dojo / la course sur piste : au stade / la voile : sur un plan d’eau / le patinage : à la patinoire|Associe chaque sport à son lieu.'),
  rubrique('sante', 'moyen',
    'F|Quel geste d’hygiène convient {} ?||avant de manger : se laver les mains / après le sport : se doucher / avant de se coucher : se brosser les dents / quand on éternue : se couvrir avec le coude / sur une petite écorchure : nettoyer à l’eau et au savon|',
    'F|Quel effet a {} ?||le manque de sommeil : des difficultés à se concentrer / trop d’écrans le soir : un endormissement retardé / une activité physique régulière : un cœur plus endurant / trop de sucre : un risque accru de caries|'),
  rubrique('sante', 'difficile',
    'F|Comment appelle-t-on {} ?|Qu’est-ce qu’{} ?|un tube qui conduit les aliments de la bouche à l’estomac : un œsophage / un tuyau qui conduit l’air vers les poumons : une trachée / un organe qui fabrique la bile : un foie / un muscle sous les poumons qui aide à respirer : un diaphragme / un petit sac qui stocke l’urine : une vessie|Associe chaque description à son nom.',
    'F|Dans quel ordre agir : que fait-on {} ?||en premier devant un accident : protéger / juste après avoir protégé : alerter / après avoir alerté : secourir avec les gestes appris|',
    'T|Plutôt à limiter ou à privilégier ?|À privilégier : l’eau / les fruits / les légumes secs|À limiter : les sodas / les chips / les bonbons'),
  rubrique('arts', 'facile',
    'F|Comment appelle-t-on une image {} ?||de soi-même : un autoportrait / d’un paysage de mer : une marine / d’objets et de fruits : une nature morte / drôle qui exagère les traits : une caricature|',
    'F|Que fait-on avec {} ?||de l’argile : un modelage / des papiers découpés et collés : un collage / un appareil photo : une photographie / une aiguille et des fils de couleur : une broderie / des morceaux de pierre colorée : une mosaïque|Associe chaque matériau ou outil à sa réalisation.'),
  rubrique('arts', 'moyen',
    'F|Dans quel pays se trouve {} ?||le Colisée : l’Italie / le Parthénon : la Grèce / le Taj Mahal : l’Inde / l’Alhambra : l’Espagne / la Grande Muraille : la Chine / le Machu Picchu : le Pérou / Angkor Vat : le Cambodge / Pétra : la Jordanie|Associe chaque monument à son pays.',
    'F|Qui a écrit « {} » ?|Quelle œuvre {} a-t-il écrite ?|Le Malade imaginaire : Molière / Les Misérables : Victor Hugo / Vingt Mille Lieues sous les mers : Jules Verne / Le Petit Prince : Antoine de Saint-Exupéry / Poil de carotte : Jules Renard|Associe chaque œuvre à son auteur.'),
  rubrique('arts', 'difficile',
    'F|En architecture, qu’est-ce qu’{} ?|En architecture, comment appelle-t-on {} ?|un arc-boutant : un appui extérieur qui soutient les murs d’une cathédrale / un aqueduc : un ouvrage qui transporte l’eau / un amphithéâtre : un édifice ovale avec des gradins / un donjon : la tour principale d’un château fort / un chapiteau : le sommet d’une colonne|Associe chaque mot à sa définition.',
    'F|Que désigne {} en photographie ou en dessin ?||le cadrage : le choix de ce qu’on montre dans l’image / le premier plan : ce qui paraît le plus proche / l’arrière-plan : ce qui paraît le plus loin / la composition : la façon d’organiser les éléments / le contraste : la différence entre clair et foncé|'),
  rubrique('musique', 'facile',
    'F|Avec quoi produit-on le son {} ?||d’une flûte : de l’air / d’un tambour : une peau que l’on frappe / d’une guitare : des cordes que l’on pince / d’un xylophone : des lames que l’on frappe / de la voix : les cordes vocales|'),
  rubrique('musique', 'difficile',
    'F|Qu’appelle-t-on {} ?|Comment appelle-t-on {} ?|une partition : le document où la musique est écrite / une gamme : une suite de notes rangées par hauteur / une octave : l’intervalle entre un do et le do suivant / un accord : plusieurs notes jouées en même temps / un interprète : la personne qui joue ou chante une œuvre / une improvisation : une musique inventée en la jouant|Associe chaque mot à sa définition.',
    'F|Quel genre musical désigne {} ?||une pièce de théâtre entièrement chantée : l’opéra / une œuvre pour orchestre en plusieurs mouvements : la symphonie / une œuvre où un soliste dialogue avec l’orchestre : le concerto / une pièce pour quatre instruments à cordes : le quatuor à cordes|'),
  rubrique('sciences_hg', 'facile',
    'F|Dans quel état est {} à température ambiante ?||le bois : solide / l’huile : liquide / le dioxygène : gazeux / le fer : solide / le vinaigre : liquide / la vapeur d’eau : gazeux|',
    'F|Quel objet technique sert à {} ?|À quoi sert {} ?|se repérer avec le nord : la boussole / voir des objets très petits : le microscope / observer les astres : la lunette astronomique / conserver les aliments au froid : le réfrigérateur / transformer le vent en électricité : l’éolienne|Associe chaque objet à sa fonction.'),
  rubrique('sciences_hg', 'difficile',
    'F|Que se passe-t-il quand {} ?||on chauffe de la glace : elle fond / on refroidit fortement de l’eau liquide : elle se solidifie / on mélange du sucre et de l’eau : le sucre se dissout / on laisse de l’eau au soleil : elle s’évapore / de la vapeur touche une vitre froide : elle se liquéfie|',
    'F|Quelle grandeur s’exprime en {} ?|En quelle unité exprime-t-on {} ?|kilogrammes : la masse / litres : le volume / degrés Celsius : la température / secondes : la durée / mètres par seconde : la vitesse|Associe chaque unité à sa grandeur.'),
  rubrique('francais', 'facile',
    'F|Quel est le synonyme de « {} » ?||rapide : véloce / content : joyeux / peur : frayeur / commencer : débuter / finir : achever / maison : demeure / combat : lutte / étonné : surpris / calme : paisible / courageux : brave|Associe chaque mot à son synonyme.',
    'F|Quel est le contraire de « {} » ?||victoire : défaite / avare : généreux / apparaître : disparaître / modeste : orgueilleux / ancien : moderne / accepter : refuser / maigre : gras / sommet : base|'),
  rubrique('francais', 'moyen',
    'F|Quel est le nom formé sur le verbe « {} » ?|De quel verbe vient le nom « {} » ?|partir : le départ / arriver : l’arrivée / construire : la construction / détruire : la destruction / choisir : le choix / vendre : la vente / apprendre : l’apprentissage / nager : la natation|Associe chaque verbe au nom de la même famille.',
    'F|Quel adjectif correspond au nom « {} » ?|À quel nom correspond l’adjectif « {} » ?|courage : courageux / mer : marin / ville : urbain / forêt : forestier / lune : lunaire / hiver : hivernal / père : paternel / école : scolaire|Associe chaque nom à son adjectif.'),
  rubrique('histoire_geo', 'facile',
    'F|Sur quel continent se trouve {} ?||l’Égypte : l’Afrique / le Japon : l’Asie / le Brésil : l’Amérique / la Grèce : l’Europe / l’Australie : l’Océanie / le Canada : l’Amérique / l’Inde : l’Asie / le Sénégal : l’Afrique|',
    'F|Quelle ville est la capitale de ce pays : {} ?|{} est la capitale de quel pays ?|l’Italie : Rome / la Grèce : Athènes / l’Égypte : Le Caire / le Japon : Tokyo / l’Allemagne : Berlin / l’Espagne : Madrid / le Portugal : Lisbonne / le Canada : Ottawa|Associe chaque pays à sa capitale.'),
  rubrique('histoire_geo', 'difficile',
    'F|Quel peuple ou quelle civilisation a {} ?||construit les pyramides de Gizeh : les Égyptiens / inventé l’écriture cunéiforme : les Sumériens / diffusé un alphabet en Méditerranée : les Phéniciens / organisé les premiers Jeux olympiques antiques : les Grecs / bâti un vaste réseau de voies pavées autour de la Méditerranée : les Romains|'),
  rubrique('anglais', 'facile',
    'F|Comment dit-on « {} » en anglais ?|Que veut dire « {} » ?|lundi : Monday / mardi : Tuesday / mercredi : Wednesday / jeudi : Thursday / vendredi : Friday / samedi : Saturday / dimanche : Sunday / le printemps : spring / l’été : summer / l’automne : autumn / l’hiver : winter|Associe chaque mot à sa traduction.'),
  rubrique('anglais', 'moyen',
    'F|Comment dit-on « {} » en anglais ?|Que veut dire « {} » ?|le médecin : doctor / l’infirmier : nurse / le pompier : firefighter / le boulanger : baker / l’agriculteur : farmer / le cuisinier : cook / la gare : train station / la mairie : town hall / la boulangerie : bakery / la pharmacie : chemist’s|Associe chaque mot à sa traduction.')
].join('\n');
