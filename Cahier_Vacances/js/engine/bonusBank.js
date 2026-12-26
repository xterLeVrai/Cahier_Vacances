/**
 * Banque complémentaire : éducation civique (nouvelle matière) et exercices
 * de tri / remise en ordre dans toutes les matières.
 * Paliers 0 à 4 : CE2 utilise 0-2, CM1 1-3, CM2 2-4.
 */

/* QCM : question | bonne réponse | 3 erreurs | explication */
const CIVIC_QCM = [
  [
    'Que fais-tu quand un camarade est seul à la récréation ?|Je lui propose de jouer|Je me moque de lui|Je fais comme s’il n’était pas là|Je lui prends son goûter|Inviter un camarade, c’est lutter contre l’exclusion.',
    'Quelles sont les couleurs du drapeau français ?|Bleu, blanc, rouge|Vert, blanc, rouge|Bleu, jaune, rouge|Noir, jaune, rouge|Le drapeau tricolore est bleu, blanc et rouge.',
    'Que dit-on quand quelqu’un nous rend service ?|Merci|Tant pis|Rien du tout|Encore|Remercier est une marque de respect.',
    'À quoi sert une règle dans la classe ?|À bien vivre ensemble|À punir tout le monde|À ne rien faire|À faire plaisir à un seul élève|Les règles protègent chacun et permettent d’apprendre.',
    'À vélo, que dois-tu porter sur la tête ?|Un casque|Une couronne|Des écouteurs|Une capuche serrée|Le casque est obligatoire à vélo pour les moins de 12 ans.',
    'De quelle couleur est le feu qui demande de s’arrêter ?|Rouge|Vert|Bleu|Blanc|Au feu rouge, on s’arrête.',
    'Où marche un piéton en ville ?|Sur le trottoir|Au milieu de la route|Sur la piste cyclable|Entre les voitures|Le trottoir est réservé aux piétons.',
    'Quel numéro appelle les pompiers ?|18|36|10|99|Le 18 joint les pompiers ; le 112 fonctionne dans toute l’Europe.'
  ],
  [
    'Quelle est la devise de la République française ?|Liberté, Égalité, Fraternité|Force, Courage, Honneur|Paix, Travail, Joie|Un pour tous, tous pour un|La devise figure sur de nombreuses mairies et écoles.',
    'Quel jour est la fête nationale française ?|Le 14 juillet|Le 1er janvier|Le 25 décembre|Le 1er avril|La fête nationale a lieu le 14 juillet.',
    'Qui dirige la commune ?|Le maire|Le directeur d’école|Le facteur|Le capitaine des pompiers|Le maire est élu par le conseil municipal.',
    'Comment s’appelle l’hymne national français ?|La Marseillaise|La Parisienne|Le Chant du coq|La Républicaine|La Marseillaise est l’hymne national.',
    'Qu’est-ce que le harcèlement ?|Des moqueries ou violences répétées contre quelqu’un|Une dispute d’une minute|Un jeu avec des règles|Une bonne note|Si cela arrive, on en parle à un adulte. Le 3018 peut aider.',
    'Tu vois un camarade se faire harceler. Que fais-tu ?|J’en parle à un adulte de confiance|Je ris avec les autres|Je filme la scène|Je ne dis rien à personne|Alerter un adulte, ce n’est pas « cafter » : c’est protéger.',
    'Avant de tourner à gauche à vélo, que fais-tu ?|Je regarde derrière et je tends le bras gauche|Je ferme les yeux|Je lâche le guidon des deux mains|J’accélère sans regarder|On regarde, on signale avec le bras, puis on tourne.',
    'Que signifie un panneau rond à bord rouge ?|Une interdiction|Une indication de parking|Un lieu à visiter|Une obligation d’accélérer|Les panneaux ronds bordés de rouge interdisent.'
  ],
  [
    'Qui représente la République française sous les traits d’une femme ?|Marianne|Jeanne|Cléopâtre|Blanche|Le buste de Marianne est présent dans les mairies.',
    'Dans quel bâtiment travaille le maire ?|La mairie|La préfecture|La gare|Le tribunal|La mairie est la maison commune.',
    'Que signifie la laïcité à l’école publique ?|Chacun est libre de croire ou non, et l’école est neutre|Une seule religion est autorisée|On doit avoir une religion|On n’a pas le droit de penser|La laïcité protège la liberté de conscience de tous.',
    'Quel texte protège les droits des enfants dans le monde ?|La Convention internationale des droits de l’enfant|Le Code de la route|Le règlement de la cantine|Le dictionnaire|La Convention a été adoptée par l’ONU en 1989.',
    'Lequel de ces exemples est un droit de l’enfant ?|Aller à l’école|Conduire une voiture|Voter|Travailler à l’usine|Le droit à l’éducation fait partie des droits de l’enfant.',
    'Sur Internet, un inconnu te demande ton adresse. Que fais-tu ?|Je ne la donne pas et j’en parle à un adulte|Je la donne avec ma photo|Je donne aussi mon mot de passe|Je lui donne rendez-vous|Les informations personnelles ne se partagent pas avec des inconnus.',
    'Quel panneau rond et bleu montre un vélo blanc ?|Une piste cyclable obligatoire|Une interdiction aux vélos|Un magasin de vélos|Une course cycliste|Rond et bleu : c’est une obligation.',
    'À partir de quel âge n’a-t-on plus le droit de rouler à vélo sur le trottoir ?|8 ans|3 ans|15 ans|18 ans|Seuls les enfants de moins de 8 ans peuvent rouler sur le trottoir, au pas.'
  ],
  [
    'À partir de quel âge peut-on voter en France ?|18 ans|10 ans|16 ans|21 ans|La majorité est fixée à 18 ans.',
    'Qui élit les conseillers municipaux ?|Les électeurs de la commune|Le président seul|Les élèves de l’école|Les pompiers|Ils sont élus au suffrage universel direct.',
    'Pour combien de temps le Président de la République est-il élu ?|5 ans|1 an|7 jours|20 ans|On appelle ce mandat le quinquennat.',
    'Qui vote les lois en France ?|Le Parlement|La police|Le conseil d’école|Les journalistes|Le Parlement réunit l’Assemblée nationale et le Sénat.',
    'Que signifie « voter à bulletin secret » ?|Personne ne sait pour qui l’on a voté|On vote la nuit|On vote sans le savoir|On écrit son nom sur le bulletin|Le secret du vote garantit la liberté de choisir.',
    'Qu’est-ce qu’un préjugé ?|Une idée toute faite sur quelqu’un sans le connaître|Un jugement du tribunal|Une note à l’école|Un cadeau avant l’heure|Les préjugés peuvent conduire à la discrimination.',
    'Que finance-t-on avec les impôts ?|Les écoles, les routes et les hôpitaux|Seulement les jouets|Les vacances du maire|Rien|Les impôts paient les services publics.',
    'Peut-on publier la photo d’un camarade sans son accord ?|Non, il a un droit à l’image|Oui, toujours|Oui, si elle est drôle|Oui, le mercredi|Chacun a droit au respect de son image, et les parents doivent être d’accord.'
  ],
  [
    'Comment s’appelle la loi fondamentale de la France actuelle ?|La Constitution de 1958|Le Code civil de 1804|La Charte de la cantine|L’édit de Nantes|La Constitution de la Ve République date de 1958.',
    'En quelle année a été rédigée la Déclaration des droits de l’homme et du citoyen ?|1789|1515|1914|2002|Elle date de la Révolution française.',
    'Quelles sont les deux assemblées du Parlement ?|L’Assemblée nationale et le Sénat|La mairie et la préfecture|Le tribunal et la police|L’école et le collège|Les députés siègent à l’Assemblée, les sénateurs au Sénat.',
    'En quelle année les Françaises ont-elles obtenu le droit de vote ?|1944|1789|1905|1981|L’ordonnance du 21 avril 1944 leur a donné le droit de vote.',
    'Quelle loi de 1905 organise la séparation des Églises et de l’État ?|La loi de séparation|La loi sur l’école gratuite|La loi du code de la route|La loi des vacances|C’est un texte fondateur de la laïcité.',
    'Combien d’étoiles compte le drapeau européen ?|12|27|6|50|Le nombre d’étoiles ne dépend pas du nombre de pays membres.',
    'Qui rend la justice ?|Les juges|Le maire|Les députés|Les professeurs|La justice est indépendante des autres pouvoirs.',
    'Comment vérifier une information trouvée en ligne ?|Je compare avec des sources fiables et la date|Je la partage tout de suite|Je la crois si l’image est jolie|Je compte les points d’exclamation|Vérifier la source et la date évite de propager de fausses nouvelles.'
  ]
];

/* Tri : question | Catégorie=a;b;c | Catégorie=d;e;f   (paliers 0 à 4) */
const SORTS = {
  emc: [
    ['Ce comportement est-il respectueux ?|Respectueux=Dire bonjour;Écouter les autres;Prêter ses feutres|Pas respectueux=Couper la parole;Se moquer;Bousculer', 'Autorisé ou interdit à vélo ?|Autorisé=Porter un casque;Utiliser la sonnette;Tendre le bras pour tourner|Interdit=Rouler à deux sur une selle;Mettre des écouteurs;Griller un feu rouge'],
    ['Droit ou devoir de l’élève ?|Un droit=Apprendre;Être protégé;Donner son avis|Un devoir=Respecter les règles;Faire son travail;Respecter les autres', 'Symbole de la République ou monument ?|Symbole=Marianne;La Marseillaise;La devise|Monument=La tour Eiffel;L’Arc de triomphe;Le pont du Gard'],
    ['Quel déchet va où ?|Bac de tri=Bouteille en plastique;Boîte en carton;Canette|Compost=Épluchures;Marc de café;Feuilles mortes|Déchèterie=Vieux frigo;Piles;Pot de peinture', 'Que protège-t-on ?|Sécurité à vélo=Casque;Gilet fluo;Éclairage|Sécurité sur Internet=Mot de passe secret;Pseudo;Demander à un adulte'],
    ['Qui fait quoi ?|Le maire=Célébrer un mariage;Diriger le conseil municipal;Tenir l’état civil|Le Parlement=Voter les lois;Voter le budget de l’État;Réunir députés et sénateurs', 'Fait ou opinion ?|Un fait=L’eau gèle à 0 °C;Paris est la capitale de la France;La semaine compte 7 jours|Une opinion=Le bleu est la plus belle couleur;Le foot est ennuyeux;Les chats sont les meilleurs'],
    ['Classe par pouvoir.|Législatif=Voter les lois;Assemblée nationale;Sénat|Exécutif=Gouvernement;Président;Faire appliquer les lois|Judiciaire=Juges;Tribunaux;Sanctionner les délits', 'Quelle valeur ?|Liberté=Dire son opinion;Choisir sa religion;Aller et venir|Égalité=Mêmes droits filles et garçons;La loi est la même pour tous;Une voix par électeur|Fraternité=Aider un voisin;Donner à une banque alimentaire;Accueillir un nouvel élève']
  ],
  maths: [
    ['Pair ou impair ?|Pair=12;48;70|Impair=15;33;91', 'Plus grand ou plus petit que 50 ?|Plus petit=27;49;5|Plus grand=51;78;96'],
    ['Quelle unité ?|Longueur=mètre;kilomètre;centimètre|Masse=gramme;kilogramme;tonne|Contenance=litre;centilitre;décilitre', 'Quel solide ou quelle figure ?|Figure plane=carré;cercle;triangle|Solide=cube;boule;pyramide'],
    ['Quel angle ?|Aigu=plus fermé qu’un angle droit;la moitié d’un angle droit;une pointe d’un triangle à trois côtés égaux|Droit=un coin de feuille;un coin de carré;les aiguilles à 3 h|Obtus=plus ouvert qu’un angle droit;les aiguilles à 4 h;les aiguilles à 5 h', 'Multiple de 2 ou de 5 ?|De 2 seulement=14;26;38|De 5 seulement=15;35;45|Des deux=20;30;50'],
    ['Compare à 1.|Moins que 1=2/3;0,9;1/4|Égal à 1=5/5;1,00|Plus que 1=7/4;1,2;9/8', 'Proportionnel ou non ?|Proportionnel=Prix de baguettes identiques;Périmètre d’un carré selon son côté|Non proportionnel=Ta taille selon ton âge;La météo selon le jour'],
    ['Quelle fraction ?|Un quart=2/8;0,25;25/100|La moitié=4/8;0,5;50/100|Trois quarts=6/8;0,75;75/100', 'Multiple de 3 ou de 4 ?|De 3 seulement=9;15;21|De 4 seulement=8;16;20|Des deux=12;24;36']
  ],
  francais: [
    ['Nom ou verbe ?|Nom=maison;chien;école|Verbe=courir;chanter;dormir', 'Masculin ou féminin ?|Masculin=soleil;livre;arbre|Féminin=lune;table;fleur'],
    ['Passé, présent ou futur ?|Passé=Hier je jouais;J’ai mangé|Présent=Je lis;Nous chantons|Futur=Demain je partirai;Tu viendras', 'Synonyme de « content » ou de « triste » ?|Content=joyeux;ravi;heureux|Triste=malheureux;chagriné;morose'],
    ['Range chaque mot selon sa classe.|Adjectif=rapide;énorme;timide|Adverbe=vite;souvent;doucement|Pronom=elle;nous;lui', 'Quel groupe ?|1er groupe=aimer;jouer;marcher|2e groupe=finir;grandir;choisir|3e groupe=prendre;venir;voir'],
    ['Quel temps ?|Imparfait=nous chantions;tu finissais|Futur=je prendrai;ils viendront|Passé composé=j’ai vu;elle est partie', 'Préfixe : que veut-il dire ?|Contraire=impossible;défaire;malheureux|Encore une fois=relire;refaire;revenir'],
    ['Quelle figure de style ?|Comparaison=fort comme un lion;blanc comme neige|Métaphore=cet homme est un roc;une pluie d’or|Personnification=le vent gémit;la forêt murmure', 'Quelle fonction ont les mots en majuscules ?|Sujet=LE CHAT dort;TU chantes|COD=Je mange UNE POMME;Il lit CE ROMAN|Complément de temps=Il part CE SOIR;DEPUIS LUNDI il pleut']
  ],
  sciences_hg: [
    ['Vivant ou non vivant ?|Vivant=arbre;escargot;champignon|Non vivant=caillou;eau;vélo', 'Que mange cet animal ?|Herbivore=vache;lapin;cheval|Carnivore=lion;aigle;requin|Omnivore=ours;cochon;être humain'],
    ['Quel état de l’eau ?|Solide=glaçon;neige;givre|Liquide=pluie;rivière;rosée|Gaz=vapeur d’eau', 'Vertébré ou invertébré ?|Vertébré=grenouille;pigeon;truite|Invertébré=araignée;ver de terre;pieuvre'],
    ['Quelle époque ?|Préhistoire=Grotte de Lascaux;Premiers outils en pierre|Antiquité=Vercingétorix;Arènes romaines|Moyen Âge=Châteaux forts;Cathédrales', 'Quelle énergie ?|Renouvelable=éolienne;panneau solaire;barrage|Non renouvelable=pétrole;charbon;gaz naturel'],
    ['Quel appareil ?|Digestion=estomac;intestin;œsophage|Respiration=poumons;trachée;bronches|Circulation=cœur;artères;veines', 'Sur quel continent ?|Europe=Italie;Portugal|Afrique=Sénégal;Égypte|Asie=Japon;Inde'],
    ['Quel siècle ?|XVIe siècle=Marignan;François Ier|XVIIIe siècle=Prise de la Bastille;Les Lumières|XXe siècle=Première Guerre mondiale;Premier pas sur la Lune', 'Quelle planète ?|Rocheuse=Mercure;Vénus;Mars|Gazeuse=Jupiter;Saturne']
  ],
  anglais: [
    ['Animal or colour ?|Animal=dog;bird;fish|Colour=red;blue;green', 'Food or clothes ?|Food=bread;milk;apple|Clothes=hat;shoes;dress'],
    ['Where is it ?|In the kitchen=fridge;oven;fork|In the bedroom=bed;pillow;wardrobe|At school=blackboard;ruler;desk', 'Day or month ?|Day=Monday;Friday;Sunday|Month=July;March;October'],
    ['Weather, feelings or sports ?|Weather=rainy;sunny;windy|Feelings=happy;angry;tired|Sports=swimming;football;tennis', 'Question or answer ?|Question=How old are you?;Where do you live?|Answer=I am ten.;I live in Lyon.'],
    ['Present or past ?|Present=I play;She goes;We are|Past=I played;She went;We were', 'Countable or not ?|Countable=egg;banana;chair|Uncountable=water;rice;sugar'],
    ['Which tense ?|Present simple=He works every day.;I like tea.|Present continuous=She is reading now.;Look, it is raining.|Past simple=We visited London.;I saw a fox yesterday.', 'Comparative or superlative ?|Comparative=bigger;faster;more expensive|Superlative=the biggest;the fastest;the most expensive']
  ]
};

/* Ordre : question | éléments déjà dans le bon ordre   (paliers 0 à 4) */
const ORDERS = {
  emc: [
    ['Pour traverser la rue, dans quel ordre ?|Je m’arrête au bord;J’attends le bonhomme vert;Je regarde à gauche et à droite;Je traverse en marchant', 'Pour voter en classe|On présente les propositions;Chacun vote en secret;On compte les voix;On annonce le résultat'],
    ['Du plus petit au plus grand territoire|Commune;Département;Région;Pays', 'En cas d’accident|Je protège la zone;J’alerte un adulte ou le 112;Je réponds aux questions;J’attends sans raccrocher trop tôt'],
    ['Le déroulement d’un vote|Je prends une enveloppe et des bulletins;Je m’isole dans l’isoloir;Je montre qui je suis au bureau;Je glisse l’enveloppe dans l’urne;Je signe la liste d’émargement', 'Du plus petit au plus grand|Conseil municipal;Conseil départemental;Conseil régional;Parlement'],
    ['De la proposition à la loi appliquée|Proposition de loi;Débat au Parlement;Vote;Signature du Président;Publication au Journal officiel', 'Du plus ancien au plus récent|Déclaration des droits de l’homme;Loi de séparation de 1905;Droit de vote des femmes;Constitution de 1958'],
    ['Du plus ancien au plus récent|Prise de la Bastille;École gratuite de Jules Ferry;Abolition de la peine de mort;Traité de Maastricht', 'Du plus ancien au plus récent|Abolition de l’esclavage (1848);Droit de vote des femmes;Majorité à 18 ans;Passage à l’euro']
  ],
  maths: [
    ['Du plus petit au plus grand|199;209;290;902', 'Du plus court au plus long|1 seconde;1 minute;1 heure;1 jour'],
    ['Du plus petit au plus grand|3 045;3 405;3 450;4 035', 'Du plus léger au plus lourd|500 g;1 kg;1 500 g;1 t'],
    ['Du plus petit au plus grand|1/8;1/4;1/2;3/4', 'Du plus court au plus long|8 mm;3 cm;2 dm;1 m'],
    ['Du plus petit au plus grand|2,09;2,1;2,19;2,9', 'Les étapes du calcul 4 × (6 − 4)|Je calcule d’abord 6 − 4;Je trouve 2;Je calcule 4 × 2;J’obtiens 8'],
    ['Du plus petit au plus grand|0,305;0,35;2/5;0,45', 'Du plus petit au plus grand volume|250 mL;0,5 L;75 cL;1 dm³']
  ],
  francais: [
    ['Remets la phrase dans l’ordre|Le;petit;chat;boit;du lait.', 'Range dans l’ordre alphabétique|abricot;banane;cerise;datte'],
    ['Remets la phrase dans l’ordre|Demain,;nous;irons;à la piscine.', 'Range dans l’ordre alphabétique|maison;manger;marin;matin'],
    ['Du moins fort au plus fort|tiède;chaud;brûlant', 'Les étapes d’un récit|Situation initiale;Élément déclencheur;Péripéties;Dénouement;Situation finale'],
    ['Range dans l’ordre alphabétique|plage;plaine;plante;plateau', 'Du moins fort au plus fort|inquiet;effrayé;terrifié'],
    ['Range dans l’ordre alphabétique|orage;orange;orchestre;ordre', 'Du niveau familier au soutenu|bosser;travailler;œuvrer']
  ],
  sciences_hg: [
    ['La vie d’une plante|La graine germe;La tige pousse;La fleur s’ouvre;Le fruit se forme', 'La vie d’un papillon|Œuf;Chenille;Chrysalide;Papillon'],
    ['Du plus ancien au plus récent|Préhistoire;Antiquité;Moyen Âge;Temps modernes', 'Le trajet des aliments|Bouche;Œsophage;Estomac;Intestin grêle;Gros intestin'],
    ['Le cycle de l’eau|L’eau de la mer s’évapore;Des nuages se forment;La pluie tombe;Les rivières rejoignent la mer', 'En partant du Soleil|Mercure;Vénus;Terre;Mars'],
    ['Du plus ancien au plus récent|Baptême de Clovis;Couronnement de Charlemagne;Jeanne d’Arc;Découverte de l’Amérique', 'Du plus petit au plus grand|Terre;Soleil;Système solaire;Voie lactée'],
    ['Du plus ancien au plus récent|Louis XIV;Révolution française;Napoléon Ier;Première Guerre mondiale', 'En s’éloignant du Soleil|Jupiter;Saturne;Uranus;Neptune']
  ],
  anglais: [
    ['Put the numbers in order|one;three;five;ten', 'Make a sentence|My;name;is;Tom.'],
    ['The days of the week|Monday;Tuesday;Wednesday;Thursday;Friday', 'Make a question|How;old;are;you?'],
    ['The months|January;April;July;October', 'Make a sentence|I;don’t;like;green;beans.'],
    ['A school day|I wake up;I have breakfast;I go to school;I go to bed', 'Make a question|What;time;is;it?'],
    ['From smallest to biggest|tiny;small;big;huge', 'Make a sentence|She;went;to;London;last;summer.']
  ]
};

const ICONS = ['🔵', '🟠', '🟢'];
const GRADE_CODE = { ce2: 0, cm1: 1, cm2: 2 };
const DIFF = ['facile', 'moyen', 'difficile'];

export const CIVIC_SUBJECT = { id: 'emc', name: 'Éducation civique', icon: '🤝' };

export function buildBonusExercises(grade) {
  const out = [];
  DIFF.forEach((difficulty, d) => {
    const tier = GRADE_CODE[grade] + d;
    const base = { difficulty };
    CIVIC_QCM[tier].forEach((line, i) => {
      const [question, good, w1, w2, w3, explanation] = line.split('|');
      const choices = [w1, w2, w3];
      const answerIndex = (i + tier) % 4;
      choices.splice(answerIndex, 0, good);
      out.push({ ...base, id: `${grade}-emc-${difficulty}-q${i}`, type: 'qcm', subject: 'emc', question, choices, answerIndex, hint: 'Pense à ce qui respecte et protège chacun.', explanation });
    });
    for (const [subject, tiers] of Object.entries(SORTS)) {
      tiers[tier].forEach((line, i) => {
        const [question, ...groups] = line.split('|');
        const categories = [];
        const items = [];
        groups.forEach((g, k) => {
          const [label, list] = g.split('=');
          categories.push({ id: `c${k}`, label, icon: ICONS[k] });
          list.split(';').forEach((t, j) => items.push({ id: `i${k}-${j}`, label: t, category: `c${k}` }));
        });
        // Mélange stable : les étiquettes d'une même catégorie ne se suivent pas
        items.sort((a, b) => a.id.split('-')[1] - b.id.split('-')[1]);
        out.push({ ...base, id: `${grade}-${subject}-${difficulty}-s${i}`, type: 'sorting', subject, question, categories, items, instructions: 'Fais glisser (ou touche) chaque étiquette vers sa catégorie.', hint: 'Commence par les étiquettes dont tu es sûr.', explanation: groups.map((g) => g.replace('=', ' : ').replaceAll(';', ', ')).join(' — ') });
      });
    }
    for (const [subject, tiers] of Object.entries(ORDERS)) {
      tiers[tier].forEach((line, i) => {
        const [question, list] = line.split('|');
        const items = list.split(';');
        out.push({ ...base, id: `${grade}-${subject}-${difficulty}-o${i}`, type: 'ordering', subject, question, items, instructions: 'Fais glisser (ou touche) les étiquettes dans le bon ordre.', hint: 'Repère d’abord la première et la dernière.', explanation: `Le bon ordre : ${items.join(' → ')}` });
      });
    }
  });
  return out;
}
