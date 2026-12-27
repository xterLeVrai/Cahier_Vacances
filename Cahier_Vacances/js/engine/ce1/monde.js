/** CE1 : questionner le monde, anglais, enseignement moral et civique, arts, santé, logique. */
import { toolbox, qcm, write, ordering, rows, facts, links, sorts, draw } from './tools.js';

const cap = (s) => s[0].toUpperCase() + s.slice(1);
const tag = (subject, list) => list.map((e) => ({ ...e, subject }));
const level = (difficulty, list) => list.map((e) => ({ ...e, difficulty }));

/* ---------- Animaux et plantes ---------- */
// nom:petit:abri:cri:corps:groupe:déplacement:régime (« - » quand la notion ne s’applique pas)
const ANIMALS = rows('le chien:le chiot:la niche:il aboie:des poils:les mammifères:il marche et court:-|le chat:le chaton:-:il miaule:des poils:les mammifères:il marche et bondit:-|la vache:le veau:l’étable:elle meugle:des poils:les mammifères:elle marche:herbivore|le cheval:le poulain:l’écurie:il hennit:des poils:les mammifères:il marche et galope:herbivore|le mouton:l’agneau:la bergerie:il bêle:de la laine:les mammifères:il marche:herbivore|la chèvre:le chevreau:-:elle chevrote:des poils:les mammifères:elle marche et grimpe:herbivore|le cochon:le porcelet:la porcherie:il grogne:-:les mammifères:il marche:-|le lapin:le lapereau:le terrier:il glapit:des poils:les mammifères:il saute:herbivore|la poule:le poussin:le poulailler:elle caquette:des plumes:les oiseaux:elle marche:-|le canard:le caneton:-:il cancane:des plumes:les oiseaux:il nage, marche et vole:-|l’âne:l’ânon:-:il brait:des poils:les mammifères:il marche:herbivore|le lion:le lionceau:-:il rugit:des poils:les mammifères:il marche et court:carnivore|le loup:le louveteau:la tanière:il hurle:des poils:les mammifères:il marche et court:carnivore|l’éléphant:l’éléphanteau:-:il barrit:-:les mammifères:il marche:herbivore|le cerf:le faon:-:il brame:des poils:les mammifères:il court:herbivore|la grenouille:le têtard:-:elle coasse:une peau nue et humide:les amphibiens:elle saute et nage:carnivore|l’aigle:l’aiglon:le nid:il trompette:des plumes:les oiseaux:il vole:carnivore|la truite:l’alevin:-:-:des écailles:les poissons:elle nage:carnivore|le serpent:le serpenteau:-:il siffle:des écailles:les reptiles:il rampe:carnivore|le lézard:-:-:-:des écailles:les reptiles:il court sur ses quatre pattes:-|la baleine:le baleineau:-:elle chante:-:les mammifères:elle nage:-|le dauphin:le delphineau:-:-:-:les mammifères:il nage:carnivore|l’abeille:la larve:la ruche:elle bourdonne:-:les insectes:elle vole:-|la fourmi:-:la fourmilière:-:-:les insectes:elle marche:-|la girafe:le girafon:-:-:des poils:les mammifères:elle marche:herbivore|l’ours:l’ourson:-:il gronde:des poils:les mammifères:il marche:-|le renard:le renardeau:-:il glapit:des poils:les mammifères:il marche et court:-|le sanglier:le marcassin:la bauge:-:des poils:les mammifères:il marche et court:-|l’araignée:-:la toile:-:-:les arachnides:elle marche:carnivore|le pingouin:-:-:-:des plumes:les oiseaux:il nage:carnivore|le requin:-:-:-:-:les poissons:il nage:carnivore|le moineau:l’oisillon:-:il pépie:des plumes:les oiseaux:il vole:-|le hibou:-:-:il hulule:des plumes:les oiseaux:il vole:carnivore|le zèbre:-:-:-:des poils:les mammifères:il marche et galope:herbivore');
const MOVES = (v) => (/rampe/.test(v) ? 'en rampant' : /nage, marche|saute et nage/.test(v) ? '-' : /saute/.test(v) ? 'en faisant des bonds' : /vole/.test(v) ? 'en volant' : /nage/.test(v) ? 'en nageant' : 'en marchant sur ses pattes');
const column = (i) => ANIMALS.filter((a) => i !== 6 || !/lézard|pingouin/.test(a[0])).map((a) => [a[0], a[i] === '-' ? '-' : i === 6 ? MOVES(a[i]) : i === 3 ? a[i].replace(/^(il|elle) /, '') : a[i]]).filter((r) => r[1] !== '-');
const TREES = rows('le pommier:la pomme|le poirier:la poire|le cerisier:la cerise|le prunier:la prune|le chêne:le gland|le noyer:la noix|le noisetier:la noisette|l’oranger:l’orange|le citronnier:le citron|l’olivier:l’olive|le figuier:la figue|la vigne:le raisin|le fraisier:la fraise|le framboisier:la framboise|le bananier:la banane|le châtaignier:la châtaigne|le pêcher:la pêche|l’abricotier:l’abricot');
const PARTS = rows('la carotte:la racine|le radis:la racine|la salade:les feuilles|les épinards:les feuilles|la tomate:le fruit|la courgette:le fruit|le petit pois:la graine|la lentille:la graine|le chou-fleur:la fleur|le brocoli:la fleur|le navet:la racine|le concombre:le fruit|l’artichaut:la fleur|le poireau:les feuilles');

function nature(t) {
  const [young, home, cry] = [column(1), column(2), column(3)];
  return [
    ...facts(t, young, { ask: (k) => `Voici un animal : ${k}. Comment s’appelle son petit ?`, back: (v) => `Quel animal a pour petit ${v} ?` }),
    ...facts(t, home, { ask: (k) => `Quel est l’abri de cet animal : ${k} ?`, back: (v) => `Qui s’abrite dans ${v} ?`.replace('dans la toile', 'sur la toile'), askLevel: 'facile', backLevel: 'moyen' }),
    ...facts(t, cry, { ask: (k) => `Quel verbe désigne le cri de cet animal : ${k} ?`, back: (v) => `Quel animal a ce cri : il ${v} ?`, askLevel: 'moyen', backLevel: 'difficile' }),
    ...facts(t, TREES, { ask: (k) => `Quel est le fruit de cet arbre ou de cette plante : ${k} ?`, back: (v) => `Sur quelle plante pousse ${v} ?` }),
    ...facts(t, PARTS, { ask: (k) => `Dans ${k}, quelle partie de la plante mange-t-on ?`, askLevel: 'difficile' }),
    ...links(t, young, 'Associe chaque animal à son petit.', 8, 'facile'),
    ...links(t, home, 'Associe chaque animal à son abri.', 6, 'moyen'),
    ...links(t, TREES, 'Associe chaque plante à son fruit.', 8, 'difficile'),
    ...sorts(t, 'Animal de la ferme ou animal sauvage ?', [['Ferme', ['la vache', 'le cochon', 'la poule', 'le mouton', 'la chèvre', 'l’âne']], ['Sauvage', ['le lion', 'le loup', 'la girafe', 'l’éléphant', 'la baleine', 'l’aigle']]], 5, 'facile'),
    ...sorts(t, 'Fruit ou légume ?', [['Fruit', ['la pomme', 'la cerise', 'la banane', 'la poire', 'la prune', 'la framboise']], ['Légume', ['la carotte', 'le poireau', 'le navet', 'le chou', 'le radis', 'l’épinard']]], 5, 'facile')
  ];
}

/* ---------- Matière, objets, corps ---------- */
const STATES = { solide: ['une pierre', 'un glaçon', 'une cuillère', 'un morceau de bois', 'une bille', 'du sucre en morceau', 'une clé', 'un livre', 'un clou', 'une brique'], liquide: ['l’eau du robinet', 'le lait', 'l’huile', 'le jus d’orange', 'le vinaigre', 'le sirop', 'la pluie', 'le miel', 'la soupe moulinée', 'le shampooing'], gaz: ['l’air', 'la vapeur d’eau', 'le gaz d’un ballon qui vole', 'les bulles d’un soda'] };
const MATERIALS = rows('une bouteille transparente qui se casse:le verre|un clou:le métal|une feuille de cahier:le papier|un pull chaud:la laine|une botte de pluie:le caoutchouc|un vieux tonneau:le bois|un seau de plage léger:le plastique|une brique de maison ancienne:la terre cuite|un tee-shirt:le coton|une statue blanche polie:la pierre');
const ELECTRIC = { oui: ['la lampe', 'le réfrigérateur', 'la télévision', 'l’ordinateur', 'l’aspirateur', 'le grille-pain', 'la machine à laver', 'la sonnette'], non: ['le balai', 'la fourchette', 'la trottinette sans moteur', 'les ciseaux', 'le crayon', 'la brouette', 'le marteau', 'le peigne'] };
const DANGER = rows('une prise électrique:je n’y mets jamais les doigts|une casserole sur le feu:je ne touche pas la queue de la casserole|des produits ménagers:je ne les bois pas et je ne les touche pas|un passage piéton:je regarde des deux côtés avant de traverser|une fenêtre ouverte à l’étage:je ne me penche pas|un orage:je ne reste pas sous un arbre|un champignon inconnu:je ne le goûte pas|un chien que je ne connais pas:je demande avant de le caresser|un appareil électrique près de l’eau:je préviens un adulte|un sac en plastique:je ne le mets pas sur la tête');
const ORGANS = rows('le cœur:faire circuler le sang|les poumons:respirer|l’estomac:digérer les aliments|le cerveau:réfléchir et commander le corps|les muscles:faire bouger le corps|le squelette:soutenir le corps|les dents:couper et écraser les aliments|la peau:protéger le corps|la langue:sentir le goût|les oreilles:entendre');
const WATER = rows('l’eau mise au congélateur:ça gèle|un glaçon laissé au soleil:ça fond|une flaque au soleil:ça sèche peu à peu|l’eau très chauffée dans une casserole:ça bout|du sucre remué dans l’eau:ça se dissout|du sable versé dans l’eau:ça tombe au fond|de l’huile versée dans l’eau:ça reste au-dessus|de l’air chaud qui touche une vitre froide:de la buée apparaît|de la neige dans la main:ça fond|du sel remué dans l’eau tiède:ça se dissout');

function sciences(t) {
  const [body, group, move, diet] = [column(4), column(5), column(6), column(7)];
  const states = Object.entries(STATES).flatMap(([s, list]) => list.map((k) => [k, s === 'gaz' ? 'un gaz' : `un ${s}`]));
  return [
    ...facts(t, body, { ask: (k) => `De quoi est couvert le corps de cet animal : ${k} ?` }),
    ...facts(t, group, { ask: (k) => `À quel groupe appartient ${k} ?`, askLevel: 'moyen' }),
    ...facts(t, move, { ask: (k) => `Quel est le principal moyen de déplacement : ${k} ?` }),
    ...facts(t, diet, { ask: (k) => `${cap(k)} est…`, askLevel: 'difficile', explain: (k, v) => `${cap(k)} est ${v} : ${v === 'herbivore' ? 'il mange des plantes' : 'il mange d’autres animaux'}.`, hint: 'Herbivore : des plantes. Carnivore : de la viande.' }),
    ...facts(t, states, { ask: (k) => `Solide, liquide ou gaz : ${k} ?`, explain: (k, v) => `${cap(k)} : c’est ${v}.` }),
    ...facts(t, MATERIALS, { ask: (k) => `En quelle matière est souvent fait cet objet : ${k} ?`, askLevel: 'moyen' }),
    ...facts(t, DANGER, { ask: (k) => `Attention : ${k}. Que dois-tu faire ?`, explain: (k, v) => `${cap(v)}.` }),
    ...facts(t, ORGANS, { ask: (k) => `${k.startsWith('les ') ? 'À quoi servent' : 'À quoi sert'} ${k} ?`, back: (v) => `Quelle partie du corps sert à ${v} ?`, askLevel: 'moyen', backLevel: 'difficile' }),
    ...facts(t, WATER, { ask: (k) => `Que se passe-t-il avec ${k} ?`, askLevel: 'difficile' }),
    ...sorts(t, 'Solide ou liquide ?', [['Solide', STATES.solide], ['Liquide', STATES.liquide]], 10, 'facile'),
    ...sorts(t, 'Fonctionne avec ou sans électricité ?', [['Avec', ELECTRIC.oui], ['Sans', ELECTRIC.non]], 10, 'facile'),
    ...sorts(t, 'Mammifère, oiseau ou poisson ?', [['Mammifère', ['le chien', 'la vache', 'la baleine', 'le dauphin', 'le lion']], ['Oiseau', ['la poule', 'l’aigle', 'le hibou', 'le moineau', 'le canard']], ['Poisson', ['la truite', 'le requin', 'la sardine', 'le saumon', 'la carpe']]], 10, 'difficile', 2),
    ...links(t, ORGANS, 'Associe chaque partie du corps à son rôle.', 8, 'difficile'),
    ...links(t, move, 'Associe chaque animal à son déplacement.', 6, 'moyen')
  ];
}

/* ---------- Temps et espace ---------- */
const DAYS = ['lundi', 'mardi', 'mercredi', 'jeudi', 'vendredi', 'samedi', 'dimanche'];
const MONTHS = ['janvier', 'février', 'mars', 'avril', 'mai', 'juin', 'juillet', 'août', 'septembre', 'octobre', 'novembre', 'décembre'];
const PLACES = rows('la mairie:faire une carte d’identité|la boulangerie:acheter du pain|la bibliothèque:emprunter des livres|la pharmacie:acheter des médicaments|la gare:prendre le train|l’hôpital:se faire soigner quand c’est grave|la poste:envoyer un colis|la piscine:nager|le musée:voir des œuvres|le marché:acheter des légumes aux producteurs|la caserne:trouver les camions de pompiers|le stade:regarder un match|la déchèterie:déposer les gros déchets|le port:voir les bateaux accoster|l’aéroport:prendre l’avion');
const OLD_NEW = rows('la plume d’oie:le stylo|la bougie:l’ampoule électrique|la charrette à cheval:le camion|le lavoir:la machine à laver|la lettre portée à cheval:le message par internet|le gramophone:l’enceinte sans fil|le fer chauffé sur le poêle:le fer électrique|la locomotive à vapeur:le TGV|le boulier:la calculatrice|la glacière:le réfrigérateur|l’ardoise et la craie:la tablette|le puits:le robinet');
const LANDSCAPES = rows('une grande étendue d’eau salée:la mer|une très haute élévation de terre:la montagne|un grand cours d’eau qui va jusqu’à la mer:le fleuve|une étendue d’eau douce entourée de terre:le lac|un grand terrain couvert d’arbres:la forêt|une terre entourée d’eau de tous les côtés:l’île|une grande étendue très sèche:le désert|un terrain plat et peu élevé:la plaine|un terrain couvert de sable au bord de l’eau:la plage|un creux entre deux montagnes:la vallée');
const JOBS = rows('le boulanger:il fait le pain|le facteur:il distribue le courrier|le médecin:il soigne les malades|le pompier:il éteint les incendies|le fermier:il élève des animaux et cultive la terre|le maçon:il construit des murs|le pêcheur:il attrape des poissons|le cuisinier:il prépare les repas|le vétérinaire:il soigne les animaux|le libraire:il vend des livres|le menuisier:il travaille le bois|le coiffeur:il coupe les cheveux');

function histoire(t) {
  const days = DAYS.flatMap((d, i) => [
    { ...qcm(t, `Quel jour vient juste après ${d} ?`, DAYS[(i + 1) % 7], DAYS, `Après ${d} vient ${DAYS[(i + 1) % 7]}.`), difficulty: 'facile' },
    { ...qcm(t, `Quel jour vient juste avant ${d} ?`, DAYS[(i + 6) % 7], DAYS, `Avant ${d} vient ${DAYS[(i + 6) % 7]}.`), difficulty: 'moyen' },
    { ...write(`Aujourd’hui, c’est ${d}. Quel jour serons-nous après-demain ?`, 'Ce sera', DAYS[(i + 2) % 7], `${cap(d)}, ${DAYS[(i + 1) % 7]}, ${DAYS[(i + 2) % 7]}.`), difficulty: 'difficile' }
  ]);
  const months = MONTHS.flatMap((m, i) => [
    { ...qcm(t, `Quel mois vient juste après ${m} ?`, MONTHS[(i + 1) % 12], MONTHS, `Après ${m} vient ${MONTHS[(i + 1) % 12]}.`), difficulty: 'facile' },
    { ...qcm(t, `Quel mois vient juste avant ${m} ?`, MONTHS[(i + 11) % 12], MONTHS, `Avant ${m} vient ${MONTHS[(i + 11) % 12]}.`), difficulty: 'moyen' },
    { ...qcm(t, `Quel est le mois numéro ${i + 1} de l’année ?`, m, MONTHS, `${cap(m)} est le mois numéro ${i + 1}.`, 'Compte à partir de janvier.'), difficulty: 'difficile' }
  ]);
  const order = (items, list, count, q, difficulty) => Array.from({ length: count }, () => {
    const idx = t.shuffle(list.map((_, i) => i)).slice(0, 4).sort((a, b) => a - b).map((i) => list[i]);
    return { ...ordering(`${q} : ${t.shuffle(idx).join(', ')}.`, idx), difficulty };
  });
  return [
    ...days, ...months,
    ...order(null, DAYS, 5, 'Range ces jours dans l’ordre de la semaine, à partir de lundi', 'facile'),
    ...order(null, MONTHS, 8, 'Range ces mois dans l’ordre de l’année', 'moyen'),
    ...facts(t, PLACES, { ask: (k) => `Que peut-on faire à cet endroit : ${k} ?`, back: (v) => `Où va-t-on pour ${v} ?` }),
    ...facts(t, OLD_NEW, { ask: (k) => `Autrefois : ${k}. Qu’utilise-t-on surtout aujourd’hui ?`, back: (v) => `Qu’utilisait-on autrefois à la place de cet objet : ${v} ?`, askLevel: 'moyen', backLevel: 'difficile' }),
    ...facts(t, LANDSCAPES, { ask: (k) => `Comment appelle-t-on ${k} ?`, askLevel: 'moyen' }),
    ...facts(t, JOBS, { ask: (k) => `Que fait ${k} ?`, back: (v) => `Quel métier fait cela : « ${v} » ?` }),
    ...links(t, PLACES, 'Associe chaque lieu à son usage.', 8, 'facile'),
    ...links(t, OLD_NEW, 'Associe autrefois et aujourd’hui.', 6, 'difficile'),
    ...sorts(t, 'Autrefois ou aujourd’hui ?', [['Autrefois', OLD_NEW.map((r) => r[0])], ['Aujourd’hui', OLD_NEW.map((r) => r[1])]], 8, 'moyen')
  ];
}

/* ---------- Anglais ---------- */
const VOCAB = {
  'colours': 'red:rouge|blue:bleu|green:vert|yellow:jaune|black:noir|white:blanc|pink:rose|orange:orange|brown:marron|purple:violet|grey:gris',
  'animals': 'dog:un chien|cat:un chat|bird:un oiseau|fish:un poisson|horse:un cheval|cow:une vache|pig:un cochon|sheep:un mouton|duck:un canard|rabbit:un lapin|lion:un lion|mouse:une souris|frog:une grenouille|bear:un ours|monkey:un singe|elephant:un éléphant',
  'numbers': 'one:1|two:2|three:3|four:4|five:5|six:6|seven:7|eight:8|nine:9|ten:10|eleven:11|twelve:12',
  'food': 'apple:une pomme|banana:une banane|bread:du pain|milk:du lait|egg:un œuf|cheese:du fromage|water:de l’eau|cake:un gâteau|rice:du riz|carrot:une carotte|strawberry:une fraise|tomato:une tomate|chicken:du poulet|chocolate:du chocolat|juice:du jus|ice cream:une glace',
  'school': 'book:un livre|pen:un stylo|pencil:un crayon|ruler:une règle|bag:un sac|chair:une chaise|table:une table|rubber:une gomme|glue:de la colle|scissors:des ciseaux|teacher:le maître ou la maîtresse|school:une école|window:une fenêtre|door:une porte',
  'body': 'head:la tête|hand:la main|foot:le pied|nose:le nez|mouth:la bouche|eye:un œil|ear:une oreille|arm:le bras|leg:la jambe|hair:les cheveux|teeth:les dents|finger:un doigt',
  'family': 'mother:la mère|father:le père|sister:la sœur|brother:le frère|grandmother:la grand-mère|grandfather:le grand-père|baby:un bébé|friend:un ami|uncle:l’oncle|aunt:la tante',
  'clothes': 'hat:un chapeau|shoes:des chaussures|coat:un manteau|dress:une robe|shirt:une chemise|trousers:un pantalon|socks:des chaussettes|skirt:une jupe|scarf:une écharpe|gloves:des gants',
  'house and weather': 'house:une maison|bed:un lit|garden:un jardin|kitchen:la cuisine|sun:le soleil|rain:la pluie|snow:la neige|wind:le vent|cloud:un nuage|tree:un arbre|flower:une fleur|car:une voiture|ball:un ballon|bike:un vélo',
  'actions and feelings': 'run:courir|jump:sauter|sing:chanter|dance:danser|swim:nager|read:lire|write:écrire|eat:manger|drink:boire|sleep:dormir|happy:content|sad:triste|big:grand|small:petit|hot:chaud|cold:froid'
};
const PHRASES = rows('Hello!:Bonjour !|Goodbye!:Au revoir !|Good night!:Bonne nuit !|Thank you!:Merci !|Please.:S’il te plaît.|I am seven.:J’ai sept ans.|My name is Tom.:Je m’appelle Tom.|How are you?:Comment vas-tu ?|What’s your name?:Comment t’appelles-tu ?|How old are you?:Quel âge as-tu ?|I like apples.:J’aime les pommes.|I don’t like milk.:Je n’aime pas le lait.|I have a cat.:J’ai un chat.|I have a dog.:J’ai un chien.|It is red.:C’est rouge.|See you soon!:À bientôt !|Good morning!:Bonjour (le matin) !|Yes, please.:Oui, s’il te plaît.|No, thank you.:Non, merci.|I am happy.:Je suis content.|I am hungry.:J’ai faim.|Open your book.:Ouvre ton livre.|Stand up.:Lève-toi.|Sit down.:Assieds-toi.|Listen!:Écoute !|Look!:Regarde !|Happy birthday!:Joyeux anniversaire !');
const DAYS_EN = rows('Monday:lundi|Tuesday:mardi|Wednesday:mercredi|Thursday:jeudi|Friday:vendredi|Saturday:samedi|Sunday:dimanche');

function anglais(t) {
  const lists = Object.values(VOCAB).map(rows);
  const out = [];
  lists.forEach((list, i) => {
    out.push(...facts(t, list, { ask: (k) => `Que veut dire « ${k} » ?`, back: (v) => `Comment dit-on « ${v} » en anglais ?`, explain: (k, v) => `« ${k} » veut dire « ${v} ».`, hint: 'Répète le mot à voix haute.' }));
    out.push(...list.filter(([en], j) => en.length <= 6 && j % 2 === 0).map(([en, fr]) => ({ ...write(`Écris en anglais : ${fr}`, '→', en, `« ${fr} » s’écrit « ${en} ».`, `Le mot commence par « ${en[0]} ».`), difficulty: 'difficile' })));
    out.push(...links(t, list, 'Associe l’anglais et le français.', 3, ['facile', 'moyen', 'difficile'][i % 3]));
  });
  out.push(...facts(t, PHRASES, { ask: (k) => `Que veut dire « ${k} » ?`, back: (v) => `Comment dit-on « ${v} » en anglais ?`, askLevel: 'moyen', backLevel: 'difficile' }));
  out.push(...facts(t, DAYS_EN, { ask: (k) => `« ${k} », c’est quel jour ?`, back: (v) => `Comment dit-on « ${v} » en anglais ?`, askLevel: 'difficile', backLevel: 'difficile' }));
  const words = Object.fromEntries(Object.entries(VOCAB).map(([k, v]) => [k, rows(v).map((r) => r[0])]));
  out.push(...sorts(t, 'Food or animal?', [['Food', words.food], ['Animal', words.animals]], 6, 'moyen'));
  out.push(...sorts(t, 'Body or clothes?', [['Body', words.body], ['Clothes', words.clothes]], 6, 'difficile'));
  return out;
}

/* ---------- Enseignement moral et civique ---------- */
// situation|bonne réaction|autre|autre
const SITUATIONS = `Un camarade a oublié son goûter.|je peux partager le mien|je me moque de lui|je mange devant lui exprès
Un nouvel élève arrive dans la classe.|je l’accueille et je lui montre la cour|je fais comme s’il n’existait pas|je ris de son accent
Tu casses par accident la règle d’un copain.|je le dis et je m’excuse|je la cache|j’accuse quelqu’un d’autre
Deux élèves se disputent violemment.|je préviens un adulte|je les encourage à se battre|je filme la scène
Tu n’es pas d’accord avec un camarade.|j’explique calmement mon idée|je crie plus fort que lui|je le pousse
C’est au tour d’un autre de parler.|je l’écoute sans l’interrompre|je parle en même temps|je me bouche les oreilles
Tu trouves un porte-monnaie dans la cour.|je le donne à un adulte|je le garde|je le jette
Un élève en fauteuil roulant veut jouer.|on adapte le jeu pour qu’il participe|on lui dit de partir|on joue loin de lui
Tu as fini de manger à la cantine.|je débarrasse mon plateau|je laisse tout sur la table|je jette le pain par terre
On te confie une plante de la classe.|je l’arrose quand il faut|je l’oublie exprès|je lui arrache les feuilles
Un camarade a mal au ventre.|je préviens un adulte|je lui dis d’arrêter de se plaindre|je lui donne un médicament
Quelqu’un te demande de garder un secret qui te fait peur.|j’en parle à un adulte de confiance|je le garde pour toujours|je le raconte à toute la cour
Tu veux le ballon qu’un autre utilise.|je demande si je peux jouer|je l’arrache|je le crève
Tu rencontres ton voisin le matin.|je lui dis bonjour|je lui tire la langue|je lui marche sur le pied
Le robinet coule dans les toilettes.|je le ferme|je le laisse couler|je l’ouvre encore plus
Un copain veut écrire sur le mur de l’école.|je lui dis que cela abîme un bien commun|je lui prête un feutre|je surveille pour qu’on ne le voie pas
Ton équipe perd le match.|je félicite l’autre équipe|je casse le matériel|j’insulte l’arbitre
Une personne âgée attend dans le bus plein.|je lui laisse ma place|je fais semblant de dormir|je pose mon sac à côté de moi
On fait un choix pour toute la classe.|on vote et chaque voix compte|seul le plus grand décide|celui qui crie gagne
Un élève se moque de la religion d’un autre.|je dis que chacun a droit au respect|je ris avec lui|je répète la moquerie
Tu as emprunté un livre à la bibliothèque.|j’en prends soin et je le rends|je dessine dedans|je le garde pour toujours
En promenade, tu as un papier de bonbon.|je le garde jusqu’à une poubelle|je le jette dans l’herbe|je le jette dans la rivière
Tu vois qu’une camarade pleure seule.|je vais lui parler et je préviens un adulte si besoin|je la montre du doigt|je pars jouer
Un adulte que tu ne connais pas te propose de monter dans sa voiture.|je refuse et je vais prévenir un adulte que je connais|je monte vite|je le suis pour voir
Tu as envie de parler pendant le travail silencieux.|j’attends le bon moment|je crie à travers la classe|je tape sur la table`.split('\n').map((l) => l.split('|'));
const SERVICES = rows('les pompiers:le 18|la police ou la gendarmerie:le 17|le SAMU:le 15|les secours partout en Europe:le 112|l’aide aux enfants en danger:le 119');
const CIVIC = rows('le drapeau français:bleu, blanc et rouge|l’hymne national:la Marseillaise|la fête nationale:le 14 juillet|la devise:Liberté, Égalité, Fraternité|la figure de la République:Marianne|la personne élue à la tête de la commune:le maire|le bâtiment où travaille le maire:la mairie|la personne élue à la tête de la France:le président de la République');
const RIGHTS = { 'C’est un droit de l’enfant': ['aller à l’école', 'être soigné', 'jouer et se reposer', 'être protégé', 'avoir un nom', 'manger à sa faim', 'donner son avis', 'vivre avec sa famille'], 'C’est interdit': ['frapper un enfant', 'faire travailler un jeune enfant à l’usine', 'l’humilier', 'le priver de nourriture', 'l’empêcher d’aller à l’école', 'prendre ses affaires de force'] };

function civisme(t) {
  return [
    ...SITUATIONS.map(([s, good, ...wrong], i) => ({ ...qcm(t, `${s} Que fais-tu ?`, good, wrong, `La bonne attitude : ${good}.`, 'Demande-toi ce qui est juste pour chacun.'), difficulty: ['facile', 'moyen', 'difficile'][i % 3] })),
    ...SITUATIONS.filter((_, i) => i % 2 === 0).map(([s, good, ...wrong], i) => ({ ...qcm(t, `Quelle réaction n’est pas une bonne idée ? Situation : ${s}`, wrong[i % 2], [good], `« ${cap(wrong[i % 2])} » peut blesser ou mettre en danger.`), difficulty: ['moyen', 'difficile', 'facile'][i % 3] })),
    ...facts(t, SERVICES, { ask: (k) => `Quel numéro appelle-t-on pour joindre ${k} ?`, back: (v) => `Qui répond quand on compose ${v} ?`, askLevel: 'moyen', backLevel: 'difficile' }),
    ...facts(t, CIVIC, { ask: (k) => `Complète : « ${cap(k)}, c’est… »`, back: (v) => `Que désigne « ${v} » ?`, askLevel: 'facile', backLevel: 'moyen' }),
    ...sorts(t, 'Droit de l’enfant ou interdit ?', Object.entries(RIGHTS), 14, 'moyen'),
    ...links(t, CIVIC, 'Associe chaque symbole ou fonction.', 8, 'difficile'),
    ...links(t, SERVICES, 'Associe chaque service à son numéro.', 4, 'difficile')
  ];
}

/* ---------- Musique ---------- */
// instrument:famille:geste:musicien
const INSTRUMENTS = rows('le violon:les cordes:on le tient sous le menton et on frotte les cordes avec un archet:le violoniste|la guitare:les cordes:on pince ou on gratte six cordes:le guitariste|le violoncelle:les cordes:on frotte les cordes avec un archet, assis, l’instrument entre les jambes:le violoncelliste|la harpe:les cordes:on pince de très nombreuses cordes à deux mains:le harpiste|la contrebasse:les cordes:on joue debout sur un instrument à cordes plus grand que soi:le contrebassiste|la flûte:les vents:on souffle dans un tube percé de trous, sans anche:le flûtiste|la trompette:les vents:on souffle et on appuie sur trois pistons:le trompettiste|la clarinette:les vents:on souffle dans un bec à anche, au bout d’un tube droit souvent noir:le clarinettiste|le saxophone:les vents:on souffle dans un bec à anche, avec un corps en métal recourbé:le saxophoniste|le trombone:les vents:on souffle et on fait glisser une coulisse:le tromboniste|l’accordéon:-:on ouvre et on ferme un soufflet:l’accordéoniste|le piano:-:on appuie sur des touches et des marteaux frappent des cordes:le pianiste|l’orgue:-:on joue sur des claviers et l’air passe dans des tuyaux:l’organiste|le tambour:les percussions:on frappe une peau tendue avec des baguettes:-|la batterie:les percussions:on frappe plusieurs caisses et cymbales:le batteur|le xylophone:les percussions:on frappe des lames de bois:le xylophoniste');
const MUSIC_WORDS = rows('le refrain:la partie qui revient plusieurs fois|le couplet:la partie dont les paroles changent|le tempo:la vitesse de la musique|une chorale:un groupe de chanteurs|un orchestre:un grand groupe de musiciens|le chef d’orchestre:la personne qui dirige les musiciens|un soliste:la personne qui chante ou joue seule|un duo:deux musiciens ensemble|un trio:trois musiciens ensemble|la pulsation:le battement régulier qu’on frappe avec les mains|un silence:un moment sans son|une mélodie:une suite de notes qu’on peut chanter|une berceuse:une chanson douce pour endormir|une comptine:une petite chanson pour enfants|un concert:un spectacle de musique devant un public|une partition:la feuille où la musique est écrite|la portée:les cinq lignes où l’on écrit les notes|un instrumental:un morceau sans chant');
const SOUNDS = { aigu: ['le chant d’une mésange', 'un sifflet', 'le cri d’une souris', 'une clochette', 'une petite flûte'], grave: ['le grondement du tonnerre', 'le rugissement du lion', 'une grosse contrebasse', 'la corne d’un bateau', 'un gros tambour'] };
const LOUD = { fort: ['une sirène de pompiers', 'un marteau-piqueur', 'un avion qui décolle', 'un orchestre qui joue à fond', 'un coup de tonnerre proche'], doux: ['un chuchotement', 'la pluie fine', 'un chat qui ronronne', 'une page qu’on tourne', 'le bruit de la neige'] };
const WORKS = rows('Les Quatre Saisons:Vivaldi|Pierre et le Loup:Prokofiev|Le Carnaval des animaux:Saint-Saëns|La Flûte enchantée:Mozart|La Lettre à Élise:Beethoven|Le Boléro:Ravel|Casse-Noisette:Tchaïkovski|Peer Gynt:Grieg');
const NOTES = ['do', 'ré', 'mi', 'fa', 'sol', 'la', 'si'];

function musique(t) {
  const col = (i) => INSTRUMENTS.map((r) => [r[0], r[i]]).filter((r) => r[1] !== '-');
  return [
    ...facts(t, col(1), { ask: (k) => `Dans quelle famille range-t-on cet instrument : ${k} ?` }),
    ...facts(t, col(2), { ask: (k) => `Comment joue-t-on de cet instrument : ${k} ?`, back: (v) => `De quel instrument s’agit-il : ${v} ?`, askLevel: 'moyen', backLevel: 'difficile' }),
    ...facts(t, col(3), { ask: (k) => `Comment appelle-t-on la personne qui joue de cet instrument : ${k} ?`, askLevel: 'moyen' }),
    ...facts(t, MUSIC_WORDS, { ask: (k) => `En musique, qu’est-ce que ${k} ?`, back: (v) => `Quel mot désigne ${v} ?`, askLevel: 'moyen', backLevel: 'difficile' }),
    ...facts(t, Object.entries(SOUNDS).flatMap(([v, l]) => l.map((k) => [k, v])), { ask: (k) => `Ce son est-il aigu ou grave : ${k} ?` }),
    ...facts(t, Object.entries(LOUD).flatMap(([v, l]) => l.map((k) => [k, v])), { ask: (k) => `Ce son est-il fort ou doux : ${k} ?` }),
    ...facts(t, WORKS, { ask: (k) => `Qui a composé « ${k} » ?`, askLevel: 'difficile' }),
    ...NOTES.flatMap((n, i) => [
      { ...qcm(t, `Quelle note vient juste après « ${n} » dans la gamme ?`, NOTES[(i + 1) % 7], NOTES, `Après ${n} vient ${NOTES[(i + 1) % 7]}.`, 'Chante la gamme.'), difficulty: 'facile' },
      { ...qcm(t, `Quelle note vient juste avant « ${n} » dans la gamme ?`, NOTES[(i + 6) % 7], NOTES, `Avant ${n} vient ${NOTES[(i + 6) % 7]}.`, 'Chante la gamme.'), difficulty: 'moyen' }
    ]),
    ...sorts(t, 'Cordes, vents ou percussions ?', [['Cordes', ['le violon', 'la guitare', 'la harpe', 'le violoncelle']], ['Vents', ['la flûte', 'la trompette', 'la clarinette', 'le trombone']], ['Percussions', ['le tambour', 'la batterie', 'le xylophone', 'les cymbales']]], 10, 'difficile', 2),
    ...sorts(t, 'Son aigu ou son grave ?', [['Aigu', SOUNDS.aigu], ['Grave', SOUNDS.grave]], 8, 'facile'),
    ...sorts(t, 'Son fort ou son doux ?', [['Fort', LOUD.fort], ['Doux', LOUD.doux]], 8, 'facile'),
    ...links(t, col(3), 'Associe l’instrument au musicien.', 8, 'facile'),
    ...links(t, MUSIC_WORDS, 'Associe chaque mot à son sens.', 8, 'difficile')
  ];
}

/* ---------- Arts plastiques et culture ---------- */
const MIXES = rows('du bleu et du jaune:du vert|du rouge et du jaune:de l’orange|du rouge et du bleu:du violet|du rouge et du blanc:du rose|du noir et du blanc:du gris|du bleu et du blanc:du bleu clair|du vert et du blanc:du vert clair|du rouge et du noir:du rouge foncé');
const ART_WORDS = rows('un portrait:une image d’une personne|un paysage:une image d’un lieu|une nature morte:une image d’objets ou de fruits posés|un autoportrait:l’image de l’artiste par lui-même|une sculpture:une œuvre en volume|une mosaïque:une image faite de petits morceaux assemblés|un collage:une image faite de morceaux collés|une fresque:une grande peinture sur un mur|une aquarelle:une peinture très diluée à l’eau|un vitrail:une image en verres colorés|une photographie:une image prise avec un appareil|une affiche:une grande image pour annoncer|un masque:un objet qui couvre le visage|une esquisse:un premier dessin rapide|une estampe:une image imprimée avec une planche gravée|une tapisserie:une image tissée');
const ART_PEOPLE = rows('le peintre:peint des tableaux|le sculpteur:taille ou modèle des statues|le photographe:prend des images avec un appareil|l’architecte:dessine les plans des bâtiments|le potier:façonne des vases en terre|le comédien:joue un rôle au théâtre|le danseur:s’exprime avec son corps en musique|l’illustrateur:dessine les images des livres|le cinéaste:réalise des films|le mime:raconte sans parler');
const MASTERPIECES = rows('La Joconde:Léonard de Vinci|Les Nymphéas:Claude Monet|Les Tournesols:Vincent Van Gogh|Guernica:Pablo Picasso|Le Penseur:Auguste Rodin|La Danse:Henri Matisse|La Grande Vague:Hokusai|La Persistance de la mémoire:Salvador Dalí|La Laitière:Johannes Vermeer|Les Glaneuses:Jean-François Millet');
const ART_TOOLS = rows('le pinceau:étaler la peinture|le crayon à papier:faire un croquis qu’on peut effacer|les ciseaux:découper|la colle:fixer des morceaux de papier|la palette:mélanger les couleurs|le chevalet:tenir la toile|la gomme:effacer|la pâte à modeler:former des volumes|la craie:dessiner sur un tableau ou un trottoir|le fusain:dessiner en noir avec du charbon de bois|l’éponge:tamponner de la peinture|le burin:tailler la pierre');
const WARM = { chaude: ['le rouge', 'l’orange', 'le jaune', 'le rouge-orangé', 'le jaune d’or'], froide: ['le bleu', 'le vert', 'le violet', 'le turquoise', 'le bleu nuit'] };

function arts(t) {
  return [
    ...facts(t, MIXES, { ask: (k) => `Que donne le mélange : ${k} ?`, back: (v) => `Que faut-il mélanger pour obtenir ${v} ?` }),
    ...facts(t, ART_WORDS, { ask: (k) => `Qu’est-ce que ${k} ?`, back: (v) => `Comment appelle-t-on ${v} ?`, askLevel: 'moyen', backLevel: 'difficile' }),
    ...facts(t, ART_PEOPLE, { ask: (k) => `Que fait ${k} ?`, back: (v) => `Quel artiste ${v} ?` }),
    ...facts(t, ART_TOOLS, { ask: (k) => `${k.startsWith('les ') ? 'À quoi servent' : 'À quoi sert'} ${k} ?`, back: (v) => `Qu’utilise-t-on pour ${v} ?` }),
    ...facts(t, MASTERPIECES, { ask: (k) => `Qui a créé « ${k} » ?`, back: (v) => `Quelle œuvre est ${/^(Auguste|Henri)/.test(v) ? 'd’' : 'de '}${v} ?`, askLevel: 'difficile', backLevel: 'difficile' }),
    ...facts(t, Object.entries(WARM).flatMap(([v, l]) => l.map((k) => [k, v])), { ask: (k) => `Couleur chaude ou froide : ${k} ?` }),
    ...sorts(t, 'Couleur chaude ou froide ?', [['Chaude', WARM.chaude], ['Froide', WARM.froide]], 14, 'facile'),
    ...sorts(t, 'Couleur primaire ou couleur obtenue par mélange ?', [['Primaire', ['le rouge', 'le jaune', 'le bleu']], ['Mélange', ['le vert', 'l’orange', 'le violet', 'le rose', 'le marron', 'le gris']]], 8, 'moyen', 2),
    ...links(t, MIXES, 'Associe chaque mélange à son résultat.', 10, 'moyen'),
    ...links(t, ART_PEOPLE, 'Associe chaque artiste à son activité.', 8, 'facile'),
    ...links(t, ART_TOOLS, 'Associe chaque outil à son usage.', 8, 'difficile')
  ];
}

/* ---------- Santé et sport ---------- */
const FOODS = { 'les fruits et légumes': ['la pomme', 'la carotte', 'la banane', 'la tomate', 'la courgette', 'la poire', 'le brocoli', 'la fraise', 'le haricot vert', 'le kiwi', 'le concombre', 'la clémentine', 'le radis', 'la prune'], 'les féculents': ['le pain', 'le riz', 'les pâtes', 'la semoule', 'la pomme de terre', 'le boulgour', 'les biscottes'], 'les produits laitiers': ['le yaourt', 'le fromage', 'le lait', 'le fromage blanc'], 'la viande, le poisson et les œufs': ['le poulet', 'le saumon', 'l’œuf', 'le jambon', 'la sardine', 'le steak haché', 'le thon', 'la dinde'], 'les produits sucrés': ['les bonbons', 'le soda', 'la sucette', 'la pâte à tartiner', 'la guimauve', 'le caramel'], 'les matières grasses': ['le beurre', 'l’huile d’olive', 'la crème'] };
const SPORTS = rows('la natation:un maillot de bain|le tennis:une raquette et une petite balle|le football:un ballon rond et des buts|le judo:un kimono et un tapis|le cyclisme:un vélo et un casque|le ski:des planches sur la neige|l’équitation:un cheval et une bombe|le basket:un panier en hauteur|l’escrime:un fleuret et un masque|la gymnastique:des poutres et des tapis|le handball:un ballon qu’on lance à la main dans un but|la voile:un bateau et du vent|l’escalade:un mur et un baudrier|le golf:des clubs et de petits trous');
const HEALTH = rows('avant de passer à table:je me lave les mains|après le repas du soir:je me brosse les dents|quand j’éternue:je me couvre dans mon coude|quand il fait très chaud:je bois de l’eau et je reste à l’ombre|avant de faire du vélo:je mets un casque|quand il fait très froid:je me couvre bien|quand je lis le soir:j’allume une lampe|quand je suis fatigué le soir:je vais me coucher sans écran|quand je mouche mon nez:je jette le mouchoir à la poubelle|avant de faire un effort sportif:je m’échauffe|quand un camarade saigne beaucoup:j’appelle tout de suite un adulte|en voiture:j’attache ma ceinture');

function sante(t) {
  const foods = Object.entries(FOODS).flatMap(([v, l]) => l.map((k) => [k, v]));
  return [
    ...facts(t, foods, { ask: (k) => `Dans quelle famille d’aliments range-t-on ${k} ?`, explain: (k, v) => `${cap(k)} : ${v}.` }),
    ...facts(t, SPORTS, { ask: (k) => `De quoi a-t-on besoin pour ${k} ?`, back: (v) => `Quel sport se pratique avec ${v} ?` }),
    ...facts(t, HEALTH, { ask: (k) => `Pour ta santé : ${k}, que fais-tu ?`, back: (v) => `Dans quelle situation fait-on ceci : « ${v} » ?`, askLevel: 'moyen', backLevel: 'difficile' }),
    ...sorts(t, 'Tous les jours ou de temps en temps ?', [['Tous les jours', ['de l’eau', 'des légumes', 'un fruit', 'du pain', 'un yaourt', 'jouer dehors', 'se brosser les dents']], ['De temps en temps', ['des bonbons', 'un soda', 'des chips', 'une glace', 'un gâteau à la crème', 'des frites']]], 24, 'facile'),
    ...sorts(t, 'Range les aliments par famille.', [['Fruits et légumes', FOODS['les fruits et légumes']], ['Féculents', FOODS['les féculents']], ['Produits laitiers', FOODS['les produits laitiers']]], 14, 'difficile', 2),
    ...links(t, SPORTS, 'Associe le sport à son matériel.', 12, 'moyen'),
    ...links(t, HEALTH, 'Associe la situation au bon geste.', 8, 'difficile')
  ];
}

/* ---------- Logique et code ---------- */
const GROUPS = [['des fruits', ['pomme', 'poire', 'banane', 'kiwi', 'prune', 'cerise']], ['des animaux', ['chat', 'lion', 'vache', 'loup', 'lapin', 'zèbre']], ['des véhicules', ['bus', 'train', 'camion', 'avion', 'vélo', 'moto']], ['des vêtements', ['pull', 'robe', 'jupe', 'manteau', 'bonnet', 'short']], ['des meubles', ['lit', 'chaise', 'table', 'armoire', 'bureau', 'canapé']], ['des outils', ['marteau', 'scie', 'pince', 'tournevis', 'pelle', 'râteau']], ['des couleurs', ['rouge', 'bleu', 'vert', 'jaune', 'violet', 'gris']], ['des instruments', ['piano', 'flûte', 'violon', 'harpe', 'tambour', 'guitare']]];
const SHAPES = ['rond', 'carré', 'triangle', 'étoile', 'cœur', 'losange'];
const HUES = ['rouge', 'bleu', 'vert', 'jaune', 'noir', 'rose'];
const NAMES = ['Lina', 'Noé', 'Jade', 'Adam', 'Zoé', 'Louis', 'Mila', 'Hugo', 'Emma', 'Tom'];

const pattern = (bank, size) => (t) => {
  const items = t.shuffle(bank).slice(0, size === 2 ? 2 : 3);
  const motif = size === 2 ? items : size === 3 ? items : [items[0], items[0], items[1]];
  const shown = Array.from({ length: motif.length * 2 + t.int(0, motif.length - 1) }, (_, i) => motif[i % motif.length]);
  const good = motif[shown.length % motif.length];
  return qcm(t, `Qu’est-ce qui vient ensuite ? ${shown.join(', ')}, …`, good, [...items, ...bank], `Le motif qui se répète : ${motif.join(', ')}.`, 'Cherche ce qui se répète.');
};
const steps = (values, explanation) => (t) => {
  const { list, next } = values(t);
  return t.int(0, 1)
    ? qcm(t, `Continue la suite : ${list.join(', ')}, …`, next, [next - 1, next + 1, next + 2, next - 2, next + 10].filter((x) => x >= 0), explanation, 'Cherche ce qu’on fait à chaque pas.')
    : write(`Continue la suite : ${list.join(', ')}, …`, 'Ensuite :', next, explanation, 'Cherche ce qu’on fait à chaque pas.');
};
const intruder = (t) => {
  const [a, b] = t.shuffle(GROUPS).slice(0, 2);
  const family = t.shuffle(a[1]).slice(0, 3);
  const odd = t.pick(b[1]);
  return qcm(t, `Quel est l’intrus : ${t.shuffle([...family, odd]).join(', ')} ?`, odd, family, `Les autres sont ${a[0]}.`, 'Trouve le point commun de trois mots.');
};
const compare = (t) => {
  const [a, b, c] = t.shuffle(NAMES).slice(0, 3);
  const [more, most, least] = t.pick([['a plus de billes que', 'a le plus de billes', 'a le moins de billes'], ['court plus vite que', 'court le plus vite', 'court le moins vite'], ['saute plus haut que', 'saute le plus haut', 'saute le moins haut'], ['a lu plus de livres que', 'a lu le plus de livres', 'a lu le moins de livres']]);
  const asksMost = t.int(0, 1);
  return qcm(t, `${a} ${more} ${b}. ${b} ${more} ${c}. Qui ${asksMost ? most : least} ?`, asksMost ? a : c, [a, b, c], `Dans l’ordre : ${a}, puis ${b}, puis ${c}.`, 'Range les trois prénoms en ligne.');
};
const moves = (t) => {
  const start = t.int(1, 4); const a = t.int(2, 6); const back = t.int(1, Math.min(3, start + a - 1)); const b = t.int(1, 4);
  return write(`Un robot est sur la case ${start}. Il avance de ${a}, recule de ${back}, puis avance de ${b}. Sur quelle case est-il ?`, 'Case', start + a - back + b, `${start} + ${a} − ${back} + ${b} = ${start + a - back + b}.`, 'Suis le robot pas à pas.');
};
const code = (t) => {
  const word = t.pick(['ami', 'bol', 'feu', 'sac', 'riz', 'nid', 'lac', 'mur', 'roi', 'jeu', 'sol', 'pie', 'bus', 'cou', 'dos', 'fil', 'gag', 'kiwi', 'lune', 'chat', 'loup', 'ours', 'pain']);
  const numbers = [...word].map((c) => c.charCodeAt(0) - 96);
  return qcm(t, `Code secret : a = 1, b = 2, c = 3… Quel mot se cache derrière ${numbers.join(' - ')} ?`, word, ['ami', 'bol', 'feu', 'sac', 'riz', 'nid', 'lac', 'mur', 'roi', 'jeu', 'sol', 'pie', 'bus', 'cou', 'dos', 'fil', 'lune', 'chat', 'loup', 'ours', 'pain'], `${[...word].map((c, i) => `${numbers[i]} = ${c}`).join(', ')}.`, 'Récite l’alphabet en comptant.');
};
const ANALOGIES = rows('oiseau:nid|abeille:ruche|lapin:terrier|cheval:écurie|vache:étable|chien:niche|poule:poulailler|araignée:toile|mouton:bergerie');
const PAIRS = rows('la main:le gant|le pied:la chaussure|le cou:l’écharpe|la serrure:la clé|la casserole:le couvercle|le stylo:le capuchon|le pinceau:la peinture|la lampe:l’ampoule|l’arc:la flèche|la raquette:la balle');

function logique(t) {
  const out = [
    ...draw(toolbox(8101), [pattern(SHAPES, 2), pattern(HUES, 2), intruder, steps((x) => { const k = x.pick([1, 2, 5, 10]); const s = x.int(0, 20); return { list: [0, 1, 2, 3].map((i) => s + i * k), next: s + 4 * k }; }, 'On ajoute toujours le même nombre.')], 68, 'facile'),
    ...draw(toolbox(8102), [pattern(SHAPES, 3), pattern(HUES, 4), intruder, compare, steps((x) => { const k = x.pick([2, 3, 4, 5]); const s = x.int(20, 60); return { list: [0, 1, 2, 3].map((i) => s - i * k), next: s - 4 * k }; }, 'On enlève toujours le même nombre.'), moves], 68, 'moyen'),
    ...draw(toolbox(8103), [compare, moves, code, steps((x) => { const s = x.int(1, 12); const k = x.int(1, 3); const list = [s]; for (let i = 0; i < 3; i++) list.push(list[i] + k + i); return { list, next: list[3] + k + 3 }; }, 'On ajoute à chaque fois un de plus que la fois d’avant.'), steps((x) => { const s = x.int(1, 6); return { list: [s, s * 2, s * 4], next: s * 8 }; }, 'On double à chaque fois.')], 68, 'difficile'),
    ...facts(t, ANALOGIES, { ask: (k) => `Le chien est à la niche comme ${k} est à…`, askLevel: 'moyen' }).filter((e) => !e.question.includes('comme chien')).map((e) => ({ ...e, question: e.question.replace(/comme (abeille|oiseau|araignée) /, 'comme l’$1 ').replace(/comme (lapin|cheval|mouton) /, 'comme le $1 ').replace(/comme (vache|poule) /, 'comme la $1 ').replace('l’oiseau', 'l’oiseau') })),
    ...facts(t, PAIRS, { ask: (k) => `Avec quoi va ${k} ?`, back: (v) => `Avec quoi va ${v} ?`, askLevel: 'facile', backLevel: 'facile' }),
    ...sorts(t, 'Trie les mots en deux familles.', [['Des animaux', GROUPS[1][1]], ['Des véhicules', GROUPS[2][1]]], 5, 'facile'),
    ...sorts(t, 'Trie les nombres : pairs ou impairs.', [['Pairs', ['4', '8', '12', '16', '20', '24', '32', '46']], ['Impairs', ['3', '7', '11', '15', '19', '23', '31', '45']]], 6, 'moyen')
  ];
  return out;
}

export function worldExercises() {
  const make = (subject, fn, seed) => tag(subject, fn(toolbox(seed)));
  return [
    ...make('nature', nature, 1103), ...make('sciences_hg', sciences, 2207), ...make('histoire_geo', histoire, 3301),
    ...make('anglais', anglais, 4409), ...make('emc', civisme, 5503), ...make('musique', musique, 6607),
    ...make('arts', arts, 7703), ...make('sante', sante, 8807), ...make('logique', logique, 9901)
  ];
}
export { level };
