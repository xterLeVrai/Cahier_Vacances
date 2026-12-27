/** CE1, programme de 2024 : phrase, classes de mots, accords, présent / imparfait / futur / passé composé, vocabulaire, compréhension. */
import { toolbox, qcm, write, ordering, rows, facts, links, sorts, draw } from './tools.js';

const VERBS = ['chanter', 'jouer', 'danser', 'sauter', 'parler', 'marcher', 'dessiner', 'regarder', 'porter', 'colorier', 'laver', 'aimer', 'fermer', 'donner', 'chercher', 'tomber', 'écouter', 'arroser', 'grimper', 'rouler', 'compter', 'trouver', 'cuisiner', 'raconter', 'découper', 'ramasser', 'travailler', 'apporter'];
const PERSONS = [['je', 0], ['tu', 1], ['il', 2], ['elle', 2], ['nous', 3], ['vous', 4], ['ils', 5], ['elles', 5]];
const ENDINGS = { présent: ['e', 'es', 'e', 'ons', 'ez', 'ent'], imparfait: ['ais', 'ais', 'ait', 'ions', 'iez', 'aient'], futur: ['erai', 'eras', 'era', 'erons', 'erez', 'eront'] };
const ETRE = { présent: ['suis', 'es', 'est', 'sommes', 'êtes', 'sont'], imparfait: ['étais', 'étais', 'était', 'étions', 'étiez', 'étaient'], futur: ['serai', 'seras', 'sera', 'serons', 'serez', 'seront'] };
const AVOIR = { présent: ['ai', 'as', 'a', 'avons', 'avez', 'ont'], imparfait: ['avais', 'avais', 'avait', 'avions', 'aviez', 'avaient'], futur: ['aurai', 'auras', 'aura', 'aurons', 'aurez', 'auront'] };
const WHEN = { présent: 'Aujourd’hui', imparfait: 'Autrefois', futur: 'Demain', 'passé composé': 'Hier' };

const say = (who, form) => (who === 'je' && /^[aeiouéê]/.test(form) ? `j’${form}` : `${who} ${form}`);
const cap = (s) => s[0].toUpperCase() + s.slice(1);
function form(verb, tense, p) {
  if (verb === 'être') return tense === 'passé composé' ? `${AVOIR.présent[p]} été` : ETRE[tense][p];
  if (verb === 'avoir') return tense === 'passé composé' ? `${AVOIR.présent[p]} eu` : AVOIR[tense][p];
  const stem = verb.slice(0, -2);
  return tense === 'passé composé' ? `${AVOIR.présent[p]} ${stem}é` : stem + ENDINGS[tense][p];
}
// « tomber » se conjugue avec « être » au passé composé : on le laisse de côté à ce temps
const verbFor = (t, tense, verbs) => t.pick(tense === 'passé composé' ? verbs.filter((v) => !['tomber'].includes(v)) : verbs);

const conjQcm = (tense, verbs) => (t) => {
  const verb = verbFor(t, tense, verbs);
  const [who, p] = t.pick(PERSONS);
  const good = say(who, form(verb, tense, p));
  const wrong = [0, 1, 2, 3, 4, 5].filter((i) => i !== p).map((i) => say(who, form(verb, tense, i))).concat(say(who, form(verb, tense === 'futur' ? 'présent' : 'futur', p)));
  return qcm(t, `${WHEN[tense]}… Quelle phrase conjugue « ${verb} » ${tense === 'imparfait' ? 'à l’imparfait' : `au ${tense}`} avec « ${who} » ?`, good, wrong, `Au ${tense} : ${good}.`, 'Cherche la terminaison qui va avec le sujet.');
};
const conjWrite = (tense, verbs) => (t) => {
  const verb = verbFor(t, tense, verbs);
  const [who, p] = t.pick(PERSONS);
  const f = form(verb, tense, p);
  const elided = who === 'je' && /^[aeiouéê]/.test(f);
  return write(`Conjugue « ${verb} » ${tense === 'imparfait' ? 'à l’imparfait' : `au ${tense}`}.`, elided ? 'J’' : cap(who), f, `${cap(say(who, f))}.`, `${WHEN[tense]}, ${who}…`);
};
const tenseOf = (t) => {
  const tense = t.pick(['présent', 'imparfait', 'futur', 'passé composé']);
  const verb = verbFor(t, tense, VERBS);
  const [who, p] = t.pick(PERSONS);
  return qcm(t, `À quel temps est la phrase « ${cap(say(who, form(verb, tense, p)))} » ?`, tense, ['présent', 'imparfait', 'futur', 'passé composé'], `C’est le ${tense}.`, 'Passé, maintenant ou plus tard ?');
};
const infinitive = (t) => {
  const tense = t.pick(['présent', 'imparfait', 'futur']);
  const verb = t.pick(VERBS);
  const [who, p] = t.pick(PERSONS);
  return write(`Quel est l’infinitif du verbe dans « ${cap(say(who, form(verb, tense, p)))} » ?`, 'Infinitif :', verb, `C’est le verbe « ${verb} ».`, 'Dis « il faut… ».');
};

/* ---------- Classes de mots et accords ---------- */
const NOUNS = 'un:chat|une:pomme|un:ballon|une:fleur|un:arbre|une:table|un:vélo|une:maison|un:chien|une:balle|un:crayon|une:chaise|un:sapin|une:lampe|un:camion|une:poule|un:jardin|une:porte|un:lapin|une:robe|un:bateau|une:école|un:nuage|une:clé|un:train|une:étoile|un:livre|une:voiture|un:soleil|une:image|un:cahier|une:trousse|un:gâteau|une:montagne|un:renard|une:rivière|un:tambour|une:fenêtre|un:escargot|une:grenouille|un:bonnet|une:écharpe'.split('|').map((p) => p.split(':'));
const COMMON = NOUNS.map((n) => n[1]);
const PROPER = ['Paris', 'Lina', 'Lyon', 'Hugo', 'Marseille', 'Emma', 'Nantes', 'Adam', 'Lille', 'Zoé', 'Bordeaux', 'Médor', 'Strasbourg', 'Jade'];
const ADJ = rows('petit:petite|grand:grande|joli:jolie|vert:verte|bleu:bleue|content:contente|gris:grise|rond:ronde|lourd:lourde|chaud:chaude|froid:froide|noir:noire|amusant:amusante|fort:forte|court:courte|blanc:blanche|doux:douce|gentil:gentille|bon:bonne|long:longue|neuf:neuve|heureux:heureuse|joyeux:joyeuse|beau:belle');
const PLURALS = rows('sac:sacs|chat:chats|fille:filles|livre:livres|roue:roues|jardin:jardins|bille:billes|porte:portes|ami:amis|robe:robes|crayon:crayons|poule:poules|fleur:fleurs|camion:camions|table:tables|lapin:lapins|bateau:bateaux|gâteau:gâteaux|cadeau:cadeaux|jeu:jeux|feu:feux|cheveu:cheveux|cheval:chevaux|journal:journaux|animal:animaux|château:châteaux|oiseau:oiseaux|manteau:manteaux|bocal:bocaux|neveu:neveux');

/* ---------- Vocabulaire ---------- */
const OPPOSITES = rows('grand:petit|chaud:froid|jour:nuit|haut:bas|ouvert:fermé|plein:vide|lourd:léger|rapide:lent|propre:sale|jeune:vieux|fort:faible|long:court|content:triste|riche:pauvre|dur:mou|sec:mouillé|premier:dernier|monter:descendre|entrer:sortir|allumer:éteindre|rire:pleurer|acheter:vendre|devant:derrière|avant:après|beaucoup:peu|gentil:méchant|clair:sombre|large:étroit|toujours:jamais|dedans:dehors');
const SYNONYMS = rows('content:joyeux|beau:joli|commencer:débuter|finir:terminer|regarder:observer|crier:hurler|rapide:vif|manger:dévorer|maison:habitation|peur:frayeur|calme:tranquille|drôle:amusant|colère:fureur|difficile:compliqué|ami:copain|voiture:automobile|se promener:se balader|bâtir:construire|cadeau:présent|gigantesque:immense|parler:discuter|laver:nettoyer|malin:rusé|briller:scintiller');
const FAMILIES = rows('lait:laitier|dent:dentiste|fleur:fleuriste|jardin:jardinier|boulanger:boulangerie|terre:terrain|glace:glaçon|chat:chaton|ferme:fermier|pêche:pêcheur|chant:chanteur|danse:danseuse|peinture:peintre|sucre:sucrier|sel:salière|vent:ventilateur|neige:enneigé|bord:bordure|porte:portail|pomme:pommier|vigne:vigneron|cheval:chevalier');
const PREFIXES = rows('faire:défaire|coller:décoller|content:mécontent|possible:impossible|faire de nouveau:refaire|lire de nouveau:relire|poli:impoli|boucher:déboucher|heureux:malheureux|monter:démonter|voir de nouveau:revoir|connu:inconnu');
const CATEGORIES = rows('la pomme:un fruit|la carotte:un légume|la rose:une fleur|le chêne:un arbre|le marteau:un outil|la jupe:un vêtement|le violon:un instrument de musique|le bus:un véhicule|la chaise:un meuble|le moineau:un oiseau|la truite:un poisson|la coccinelle:un insecte|la fraise:un fruit|le poireau:un légume|la tulipe:une fleur|le sapin:un arbre|la scie:un outil|le manteau:un vêtement|la flûte:un instrument de musique|l’avion:un véhicule|l’armoire:un meuble|l’aigle:un oiseau|le saumon:un poisson|la fourmi:un insecte|le tennis:un sport|le judo:un sport');
const SPELL = [['ballon', 'balon', 'ballont'], ['maison', 'maizon', 'mèson'], ['toujours', 'toujour', 'toujoure'], ['beaucoup', 'beaucou', 'bocoup'], ['jamais', 'jamai', 'jamé'], ['école', 'écol', 'aicole'], ['femme', 'fame', 'famme'], ['monsieur', 'meussieu', 'monsieure'], ['aujourd’hui', 'aujourdui', 'aujourd’ui'], ['chez', 'ché', 'chèz'], ['dans', 'dan', 'dants'], ['avec', 'avèc', 'avecq'], ['temps', 'tems', 'temp'], ['enfant', 'anfant', 'enfent'], ['famille', 'famile', 'fammille'], ['garçon', 'garson', 'garcon'], ['oiseau', 'oizeau', 'oisau'], ['pomme', 'pome', 'pomne'], ['girafe', 'jirafe', 'giraffe'], ['campagne', 'canpagne', 'campagnne'], ['champignon', 'chanpignon', 'champinion'], ['fenêtre', 'fenètre', 'fenaître'], ['cerise', 'serise', 'cerize'], ['guitare', 'gitare', 'guittare'], ['bonjour', 'bonjoure', 'bonjours'], ['huit', 'uit', 'huite'], ['août', 'oût', 'aoute'], ['sept', 'set', 'septe']];

/* ---------- Petits textes à comprendre : texte|question|bonne|autre|autre|autre ---------- */
const TEXTS = `Léa ouvre son parapluie avant de sortir.|Quel temps fait-il ?|il pleut|il fait très chaud|il fait nuit|il y a du sable
Tom met son pyjama, se brosse les dents et va dans son lit.|À quel moment de la journée est-on ?|le soir|le matin|à midi|au goûter
Mila souffle sept bougies sur un gâteau.|Que fête Mila ?|son anniversaire|la rentrée|les vacances|son mariage
Le bonhomme devient tout petit sous le soleil.|De quoi est fait le bonhomme ?|de neige|de bois|de fer|de pierre
Sami prend son maillot, sa bouée et son seau.|Où va Sami ?|à la plage|à la bibliothèque|chez le dentiste|au ski
Nina enfile son bonnet, ses gants et son écharpe.|Quel temps fait-il ?|il fait froid|il fait chaud|il fait lourd|c’est la canicule
Le chien remue la queue quand Hugo rentre.|Comment est le chien ?|content|fâché|malade|endormi
Zoé bâille et ses yeux se ferment.|Que ressent Zoé ?|elle a sommeil|elle a faim|elle a peur|elle a soif
Papa met des œufs dans la poêle.|Où se trouve papa ?|dans la cuisine|dans le garage|dans la salle de bain|au jardin
La maîtresse dit : « Rangez vos cahiers, la cloche a sonné. »|Où se passe la scène ?|à l’école|à la piscine|au marché|dans un train
Le matin, Lucas trouve des traces de pattes dans la neige.|Qui est passé par là ?|un animal|une voiture|un avion|un bateau
Emma serre fort son doudou pendant l’orage.|Pourquoi serre-t-elle son doudou ?|elle a peur|elle est en colère|elle a chaud|elle s’ennuie
Le boulanger sort les baguettes toutes chaudes.|D’où sortent les baguettes ?|du four|du frigo|de la machine à laver|du congélateur
Adam arrose ses graines. Une semaine plus tard, des petites feuilles sortent de terre.|Qu’est-ce qui a poussé ?|une plante|un caillou|un jouet|un champignon en plastique
Le train ralentit et les voyageurs prennent leurs valises.|Que va-t-il se passer ?|le train va s’arrêter|le train va décoller|le train va couler|le train va accélérer
Jade a les genoux écorchés et son vélo est par terre.|Qu’est-il arrivé ?|elle est tombée|elle a nagé|elle a dormi|elle a cuisiné
Le chat regarde le poisson rouge et se lèche les babines.|À quoi pense le chat ?|à le manger|à lui lire une histoire|à dormir|à nager avec lui
Louis met ses bottes et saute dans les flaques.|Qu’y a-t-il par terre ?|de l’eau|du sable sec|des feuilles de papier|de la farine
Les lumières s’éteignent et le film commence.|Où peut-on être ?|au cinéma|à la piscine|dans un champ|chez le boulanger
Inès cherche un livre, puis chuchote pour ne pas déranger.|Où est Inès ?|à la bibliothèque|au stade|à la fête foraine|dans la cour
Le maçon pose une brique, puis une autre.|Que fabrique-t-il ?|un mur|un gâteau|une robe|un bouquet
La pendule sonne midi et une bonne odeur vient de la cuisine.|Que va-t-on faire ?|manger|se coucher|se lever|partir à l’école
Noé met un casque avant de monter sur sa trottinette.|Pourquoi met-il un casque ?|pour protéger sa tête|pour avoir chaud|pour écouter la mer|pour se déguiser
La fermière revient du poulailler avec un panier.|Que peut-il y avoir dans le panier ?|des œufs|des poissons|des coquillages|des glaces
Le ciel devient noir et on entend gronder au loin.|Qu’est-ce qui arrive ?|un orage|un arc-en-ciel de nuit|une éclipse de la mer|les vacances
Maman souffle sur la soupe avant de la donner à bébé.|Comment est la soupe ?|trop chaude|gelée|trop dure|salée comme la mer
Les hirondelles partent et les feuilles jaunissent.|Quelle saison commence ?|l’automne|le printemps|l’été|l’hiver est fini
Paul regarde la carte, met ses chaussures de marche et prend sa gourde.|Que va faire Paul ?|une randonnée|une sieste|un gâteau|une lessive
Sophie n’a pas mangé depuis ce matin et son ventre gargouille.|Que ressent Sophie ?|la faim|le froid|la joie|la peur
Le pompier déroule son grand tuyau.|Que va-t-il faire ?|éteindre un incendie|repeindre un mur|cueillir des fruits|pêcher`.split('\n').map((l) => l.split('|'));

const NAMES = ['Lina', 'Noé', 'Jade', 'Adam', 'Zoé', 'Louis', 'Mila', 'Hugo', 'Emma', 'Tom'];
const SUBJECTS_F = ['La petite fille', 'Mon grand frère', 'Le vieux chien', 'La maîtresse', 'Le boulanger', 'Ma voisine', 'Le jardinier', 'Un joli papillon'];
const PREDICATES = [['regarde', 'la mer'], ['cherche', 'ses clés'], ['dessine', 'un soleil'], ['porte', 'un panier'], ['aime', 'les fleurs'], ['ferme', 'la porte'], ['ramasse', 'des feuilles'], ['prépare', 'le repas']];
const PRONOUNS = [['Le chat', 'il'], ['La maîtresse', 'elle'], ['Les garçons', 'ils'], ['Les filles', 'elles'], ['Mon père', 'il'], ['Ma sœur', 'elle'], ['Les chiens', 'ils'], ['Les poules', 'elles'], ['Lina et moi', 'nous'], ['Paul et toi', 'vous'], ['Zoé et Emma', 'elles'], ['Hugo et Léo', 'ils'], ['Le soleil', 'il'], ['La lune', 'elle'], ['Les voitures', 'elles'], ['Les arbres', 'ils'], ['Tom et moi', 'nous'], ['Toi et Jade', 'vous']];

const sentence = (t) => { const [v, c] = t.pick(PREDICATES); return { s: t.pick(SUBJECTS_F), v, c }; };

const WORDPLAY = {
  facile: [
    (t) => { const [det, noun] = t.pick(NOUNS); return qcm(t, `Masculin ou féminin : « ${/^[aeiouéè]/.test(noun) ? `${det} ${noun}` : `${det === 'un' ? 'le' : 'la'} ${noun}`} » ?`, det === 'un' ? 'masculin' : 'féminin', ['masculin', 'féminin'], `On dit « ${det} ${noun} ».`, 'Essaie avec « un » et « une ».'); },
    (t) => { const { s, v, c } = sentence(t); return qcm(t, `Dans « ${s} ${v} ${c}. », quel est le verbe ?`, v, [...s.split(' '), ...c.split(' ')], `« ${v} » dit ce que l’on fait.`, 'Cherche le mot qui change avec « hier ».'); },
    (t) => { const p = t.pick(PROPER); return qcm(t, 'Quel est le nom propre ?', p, t.shuffle(COMMON).slice(0, 3), `« ${p} » prend une majuscule : c’est un nom propre.`, 'Un nom propre commence par une majuscule.'); },
    (t) => { const [m, f] = t.pick(ADJ); const noun = t.pick(NOUNS); return qcm(t, 'Quel mot est un adjectif ?', m, t.shuffle(COMMON).slice(0, 3), `« ${m} » dit comment est quelque chose.`, 'L’adjectif dit « comment c’est ».'); },
    (t) => { const [who, pro] = t.pick(PRONOUNS); return qcm(t, `Par quel pronom remplacer « ${who} » ?`, pro, ['il', 'elle', 'ils', 'elles', 'nous', 'vous'].filter((x) => x !== pro), `${who} → ${pro}.`, 'Un ou plusieurs ? Masculin ou féminin ?'); },
    (t) => { const kinds = [[`${t.pick(NAMES)} viendra-t-${'il'} demain ?`, 'interrogative'], [`Ferme la ${t.pick(['porte', 'fenêtre', 'boîte', 'trousse'])}.`, 'impérative'], [`Le ${t.pick(['chat', 'chien', 'lapin', 'bébé', 'poussin'])} dort près du feu.`, 'déclarative'], [`Où as-tu rangé ${t.pick(['ton sac', 'ta balle', 'ton livre', 'tes bottes'])} ?`, 'interrogative'], [`Range ${t.pick(['tes jouets', 'ton manteau', 'tes crayons', 'ta chambre'])}.`, 'impérative'], [`${t.pick(NAMES)} aime ${t.pick(['les fraises', 'la musique', 'le vélo', 'les histoires'])}.`, 'déclarative']]; let [s, type] = t.pick(kinds); if (/^(Lina|Jade|Zoé|Mila|Emma) viendra-t-il/.test(s)) s = s.replace('-t-il', '-t-elle'); return qcm(t, `De quel type est la phrase « ${s} » ?`, type, ['interrogative', 'impérative', 'déclarative'], `C’est une phrase ${type}.`, 'Elle pose une question, donne un ordre ou raconte ?'); }
  ],
  moyen: [
    (t) => { const { s, v, c } = sentence(t); return qcm(t, `Dans « ${s} ${v} ${c}. », quel est le groupe sujet ?`, s, [c, v, `${v} ${c}`], `Qui est-ce qui ${v} ? ${s}.`, `Demande : qui est-ce qui ${v} ?`); },
    (t) => { const { s, v, c } = sentence(t); return qcm(t, `Quelle est la forme négative de « ${s} ${v} ${c}. » ?`, `${s} ne ${v} pas ${c.replace(/^(des|une|un) /, 'de ').replace(/^de (?=[aàâeéèêiîoôuh])/, 'd’')}.`.replace(/ne ([aeiou])/, 'n’$1'), [`${s} ${v} ${c} ?`, `${s} pas ${v} ${c}.`, `Est-ce que ${s.toLowerCase()} ${v} ${c} ?`, `${s} ${v} toujours ${c}.`], 'La négation entoure le verbe : ne … pas.', 'Cherche « ne » et « pas ».'); },
    (t) => { const [m, f] = t.pick(ADJ); return write(`Écris au féminin : ${m}`, 'Au féminin :', f, `${m} → ${f}.`, 'Pense à « une… ».'); },
    (t) => { const [one, many] = t.pick(PLURALS); return write(`Écris au pluriel : ${one}`, 'des', many, `des ${many}.`, 'Certains mots prennent un x.'); },
    (t) => { const [m, f] = t.pick(ADJ.filter((a) => ['petit', 'grand', 'joli', 'vert', 'bleu', 'gris', 'rond', 'noir'].includes(a[0]))); const [det, noun] = t.pick(NOUNS); const fem = det === 'une'; const good = fem ? f : m; return qcm(t, `Complète : « des ${noun.endsWith('s') ? noun : noun + (/eau$/.test(noun) ? 'x' : 's')} ${'…'} » avec « ${m} ».`, `${good}${good.endsWith('s') || good.endsWith('x') ? '' : 's'}`, [m, f, `${m}s`, `${f}s`, `${f}nt`], `Nom ${fem ? 'féminin' : 'masculin'} pluriel : ${good}${good.endsWith('s') || good.endsWith('x') ? '' : 's'}.`, 'L’adjectif s’accorde avec le nom.'); },
    (t) => { const w = t.pick(SPELL); return qcm(t, 'Quel mot est bien écrit ?', w[0], [w[1], w[2]], `On écrit « ${w[0]} ».`, 'Revois le mot dans ta tête.'); }
  ],
  difficile: [
    (t) => { const verb = t.pick(VERBS); const many = t.int(0, 1); const subject = many ? t.pick(['Les enfants', 'Les filles', 'Mes amis', 'Les voisins', 'Ses cousines']) : t.pick(['L’enfant', 'La fille', 'Mon ami', 'Le voisin', 'Sa cousine']); const tense = t.pick(['présent', 'imparfait', 'futur']); const good = form(verb, tense, many ? 5 : 2); return write(`Complète avec « ${verb} » ${tense === 'imparfait' ? 'à l’imparfait' : `au ${tense}`}.`, subject, good, `${subject} ${good}.`, many ? 'Plusieurs : la fin du verbe change.' : 'Une seule personne.'); },
    (t) => { const [w1, w2, w3, w4] = t.shuffle(SPELL.map((w) => w[0])).slice(0, 4); const sorted = [w1, w2, w3, w4].sort((a, b) => a.localeCompare(b, 'fr')); return ordering(`Range dans l’ordre alphabétique : ${[w1, w2, w3, w4].join(', ')}.`, sorted, 'Regarde la première lettre, puis la suivante.'); },
    (t) => { const [pair, good, bad] = t.pick([['a / à', 'a', 'à'], ['et / est', 'est', 'et'], ['son / sont', 'sont', 'son'], ['on / ont', 'ont', 'on']]); const sentences = { a: ['Papa … un vélo.', 'Lina … sept ans.', 'Le chat … soif.', 'Tom … une idée.', 'Elle … froid.'], est: ['Le ciel … gris.', 'Mon sac … lourd.', 'La soupe … chaude.', 'Il … parti.', 'Zoé … contente.'], sont: ['Les clés … là.', 'Ils … gentils.', 'Les pommes … mûres.', 'Elles … prêtes.', 'Les volets … fermés.'], ont: ['Ils … un chien.', 'Elles … faim.', 'Les enfants … des billes.', 'Mes voisins … un jardin.', 'Les oiseaux … des plumes.'] }; const s = t.pick(sentences[good]); return qcm(t, `Complète avec ${pair} : « ${s} »`, good, [bad], good === 'a' || good === 'ont' ? `C’est le verbe avoir : on peut dire « ${good === 'a' ? 'avait' : 'avaient'} ».` : `C’est le verbe être : on peut dire « ${good === 'est' ? 'était' : 'étaient'} ».`, 'Essaie de dire la phrase au passé.'); },
    (t) => { const { s, v, c } = sentence(t); const words = [...s.split(' '), v, ...c.split(' ')]; return ordering(`Remets les mots dans l’ordre pour faire une phrase (elle commence par « ${words[0]} »).`, [...words.slice(0, -1), `${words.at(-1)}.`], 'Qui ? Fait quoi ?'); }
  ]
};

export function francaisExercises() {
  const out = [];
  const t = toolbox(7001);
  out.push(...draw(toolbox(7101), [conjQcm('présent', ['être', 'avoir', ...VERBS]), conjWrite('présent', VERBS)], 34, 'facile'));
  out.push(...draw(toolbox(7102), [conjQcm('imparfait', VERBS), conjQcm('futur', VERBS), conjQcm('présent', ['être', 'avoir']), conjWrite('imparfait', ['être', 'avoir', ...VERBS]), conjWrite('futur', VERBS), tenseOf], 48, 'moyen'));
  out.push(...draw(toolbox(7103), [conjQcm('passé composé', VERBS), conjWrite('passé composé', VERBS), conjWrite('futur', ['être', 'avoir']), conjQcm('imparfait', ['être', 'avoir']), infinitive, tenseOf], 48, 'difficile'));
  Object.entries(WORDPLAY).forEach(([level, makers], i) => out.push(...draw(toolbox(7201 + i * 7), makers, level === 'moyen' ? 75 : 55, level)));
  out.push(
    ...facts(t, OPPOSITES, { ask: (k) => `Quel est le contraire de « ${k} » ?`, explain: (k, v) => `Le contraire de « ${k} » est « ${v} ».` }),
    ...facts(t, SYNONYMS, { ask: (k) => `Quel mot veut dire presque la même chose que « ${k} » ?`, askLevel: 'moyen', explain: (k, v) => `« ${k} » et « ${v} » sont des synonymes.` }),
    ...facts(t, FAMILIES, { ask: (k) => `Quel mot est de la même famille que « ${k} » ?`, askLevel: 'moyen', explain: (k, v) => `« ${v} » vient de « ${k} ».` }),
    ...facts(t, PREFIXES, { ask: (k) => `Quel mot veut dire le contraire ou la répétition : « ${k} » ?`, askLevel: 'difficile' }).map((e, i) => ({ ...e, question: /de nouveau/.test(PREFIXES[i][0]) ? `Quel mot veut dire « ${PREFIXES[i][0]} » ?` : `Avec un préfixe, quel est le contraire de « ${PREFIXES[i][0]} » ?` })),
    ...facts(t, CATEGORIES, { ask: (k) => `Qu’est-ce que ${k} ?`, explain: (k, v) => `${cap(k)} est ${v}.` }),
    ...links(t, OPPOSITES, 'Associe chaque mot à son contraire.', 12, 'facile'),
    ...links(t, SYNONYMS, 'Associe les mots de même sens.', 8, 'difficile'),
    ...links(t, FAMILIES, 'Associe les mots de la même famille.', 8, 'moyen'),
    ...sorts(t, 'Nom commun ou nom propre ?', [['Nom commun', COMMON], ['Nom propre', PROPER]], 8, 'facile'),
    ...sorts(t, 'Nom, verbe ou adjectif ?', [['Nom', COMMON], ['Verbe', VERBS], ['Adjectif', ADJ.map((a) => a[0]).filter((a) => a !== 'neuf')]], 14, 'moyen'),
    ...sorts(t, 'Singulier ou pluriel ?', [['Singulier', ['un sac', 'une fille', 'le livre', 'un cheval', 'une roue', 'mon ami', 'un gâteau', 'la porte', 'un oiseau', 'ta robe']], ['Pluriel', ['des sacs', 'les filles', 'mes livres', 'des chevaux', 'les roues', 'tes amis', 'des gâteaux', 'les portes', 'des oiseaux', 'ses robes']]], 6, 'facile'),
    ...TEXTS.map(([text, question, good, ...wrong], i) => ({ ...qcm(t, `${text} ${question}`, good, wrong, `D’après le texte : ${good}.`, 'Cherche les indices dans le texte.'), difficulty: ['facile', 'moyen', 'difficile'][i % 3], illustration: '📖' }))
  );
  return out.map((e) => ({ ...e, subject: 'francais' }));
}
