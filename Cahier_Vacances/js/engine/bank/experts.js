// « Défi expert » : un peu au-dessus de la classe, mais à la portée d'un bon élève.
// Format : matière|question|bonne réponse|autre|autre|autre|explication
// Ce mode ne change rien aux étoiles ni au déblocage des niveaux.
const ce1 = `
maths|Je pense à un nombre. J’ajoute 5 et j’obtiens 20. Quel est ce nombre ?|15|25|20|10|On revient en arrière : 20 − 5 = 15.
maths|Je double un nombre et j’obtiens 14. Quel est ce nombre ?|7|12|16|28|La moitié de 14 est 7.
maths|Tom a 3 sachets de 5 billes. Il en perd 4. Combien lui en reste-t-il ?|11|15|19|8|3 × 5 = 15, puis 15 − 4 = 11.
maths|Léa a un billet de 10 € et une pièce de 2 €. Elle achète un jeu à 9 €. Combien lui reste-t-il ?|3 €|1 €|12 €|21 €|12 − 9 = 3.
maths|Quel est le plus grand nombre que l’on peut écrire avec 4, 9 et 1, chacun une fois ?|941|914|491|149|Le plus grand chiffre va dans les centaines.
maths|Il est 4 heures. Quelle heure sera-t-il dans 3 heures ?|7 heures|1 heure|3 heures|12 heures|4 + 3 = 7.
maths|13 enfants s’assoient sur des bancs de 4 places. Combien de bancs faut-il ?|4|3|5|2|3 bancs ne font que 12 places : il en faut un quatrième.
geometrie|Combien d’arêtes a un cube ?|12|6|8|4|4 en haut, 4 en bas et 4 debout.
geometrie|Combien de faces a un cube ?|6|4|8|12|Comme un dé, de 1 à 6.
geometrie|Combien de côtés ont ensemble un triangle et un carré ?|7|6|8|5|3 + 4 = 7.
francais|Quel est le sujet dans « Le petit chien de Sami aboie. » ?|Le petit chien de Sami|Sami|aboie|petit|C’est tout le groupe qui fait l’action.
francais|Quelle phrase est bien accordée ?|Les roses sont jolies.|Les roses sont jolie.|Les roses est jolies.|Les roses sont jolis.|Féminin pluriel : jolies.
francais|Complète : « Lila … une sœur et elle … gentille. »|a, est|à, et|a, et|à, est|« a » vient d’avoir, « est » vient d’être.
francais|Quel mot est de la même famille que « dent » ?|dentiste|danse|dedans|don|Le dentiste soigne les dents.
logique|Continue : 2, 5, 8, 11, …|14|12|13|15|On ajoute 3.
logique|Noa est plus âgé que Lou. Lou est plus âgée qu’Eli. Qui est le plus jeune ?|Eli|Lou|Noa|On ne peut pas savoir|Noa, puis Lou, puis Eli.
sciences_hg|Lequel de ces animaux allaite ses petits ?|le dauphin|la poule|la grenouille|le saumon|Le dauphin est un mammifère.
sciences_hg|Où va l’eau d’une flaque qui sèche ?|dans l’air, sous forme de vapeur|elle n’existe plus|dans la Lune|dans un glaçon|C’est l’évaporation.
histoire_geo|Combien de mois y a-t-il dans deux années ?|24|12|14|20|12 + 12 = 24.
histoire_geo|Ton dos est au nord. Vers où regardes-tu ?|vers le sud|vers le nord|vers l’est|vers l’ouest|Le sud est à l’opposé du nord.
anglais|Que veut dire « I have two cats » ?|J’ai deux chats|Je vois deux chiens|J’aime les chats|J’ai dix chats|two = 2, cats = des chats.
anglais|Que répondre à « What’s your name? » ?|My name is Lina.|I am seven.|I am fine.|I like milk.|On demande ton prénom.`;

const ce2 = `
maths|Je pense à un nombre. Je le double, puis j’ajoute 10 : j’obtiens 50. Quel est ce nombre ?|20|30|25|40|On remonte : 50 − 10 = 40, puis la moitié de 40 est 20.
maths|Une salle a 6 rangées de 8 chaises. 13 chaises sont vides. Combien de chaises sont occupées ?|35|61|48|27|6 × 8 = 48 chaises, puis 48 − 13 = 35.
maths|Léa a 3 billets de 20 € et 2 pièces de 2 €. Elle achète un jeu à 37 €. Combien lui reste-t-il ?|27 €|23 €|33 €|37 €|Elle a 64 €, et 64 − 37 = 27 €.
maths|Un film commence à 14 h 45 et dure 1 h 30. À quelle heure finit-il ?|16 h 15|15 h 15|16 h 45|15 h 45|14 h 45 + 1 h = 15 h 45, puis + 30 min = 16 h 15.
maths|Quel est le plus grand nombre que l’on peut écrire avec les chiffres 3, 0, 8 et 5, chacun une fois ?|8 530|8 503|8 350|5 830|On place les chiffres du plus grand au plus petit.
maths|25 élèves partent en voiture. Chaque voiture emmène 4 élèves. Combien de voitures faut-il ?|7|6|5|8|6 voitures n’emmènent que 24 élèves : il en faut une septième.
geometrie|Le périmètre d’un carré est de 28 cm. Combien mesure un côté ?|7 cm|14 cm|4 cm|24 cm|Les 4 côtés sont égaux : 28 : 4 = 7.
geometrie|Combien d’arêtes a un cube ?|12|6|8|10|Un cube a 6 faces, 8 sommets et 12 arêtes.
geometrie|Combien d’axes de symétrie a un rectangle qui n’est pas un carré ?|2|4|1|0|On peut le plier en deux dans la longueur ou dans la largeur, mais pas suivant la diagonale.
geometrie|Un rectangle mesure 9 cm sur 5 cm. Un carré a le même périmètre. Combien mesure son côté ?|7 cm|9 cm|14 cm|6 cm|Périmètre du rectangle : 28 cm. Côté du carré : 28 : 4 = 7 cm.
francais|Quel est le sujet dans « Les petits chats de ma voisine dorment. » ?|Les petits chats de ma voisine|ma voisine|dorment|petits|C’est tout le groupe qui répond à « Qui est-ce qui dort ? ».
francais|Quelle phrase est bien accordée ?|Les filles sont contentes.|Les filles sont contente.|Les filles sont contents.|Les filles est contentes.|L’adjectif s’accorde avec « les filles » : féminin pluriel.
francais|Complète : « Demain, nous … nos amis. »|verrons|voyons|voirons|verrez|Au futur, « voir » devient « verr- » : nous verrons.
francais|Quel mot est de la même famille que « terre » ?|atterrir|terrible|tirer|taire|Atterrir, c’est revenir à terre. « Terrible » vient de « terreur ».
francais|Mets au pluriel : « un cheval blanc ».|des chevaux blancs|des chevals blancs|des chevaux blanc|des cheveux blancs|« Cheval » devient « chevaux » et l’adjectif prend un s.
francais|Complète : « Paul … pris … livre. »|a, son|à, son|a, sont|à, sont|« a » peut se remplacer par « avait » ; « son » livre, c’est le sien.
logique|Continue la suite : 3, 6, 12, 24, …|48|36|30|27|Chaque nombre est le double du précédent.
logique|Tom est plus grand que Léa. Léa est plus grande que Noé. Qui est le plus petit ?|Noé|Tom|Léa|On ne peut pas savoir|Du plus grand au plus petit : Tom, Léa, Noé.
sciences_hg|Une flaque disparaît au soleil. Que devient l’eau ?|Elle s’évapore et devient un gaz invisible|Elle n’existe plus|Elle gèle|Elle devient du sable|C’est l’évaporation : l’eau passe à l’état de gaz.
sciences_hg|Lequel de ces animaux est un mammifère ?|la baleine|le requin|le manchot|la tortue|La baleine allaite son petit.
histoire_geo|Lequel est le plus ancien ?|les peintures de la grotte de Lascaux|les châteaux forts|la prise de la Bastille|le couronnement de Charlemagne|Les peintures de Lascaux datent de la Préhistoire.
histoire_geo|Combien de siècles y a-t-il dans un millénaire ?|10|100|1 000|5|Un siècle dure 100 ans, un millénaire 1 000 ans.
anglais|Que veut dire « There are twelve months in a year » ?|Il y a douze mois dans une année|Il y a douze jours dans une semaine|J’ai douze ans|Il y a douze semaines en été|« month » veut dire mois et « year » année.
anglais|Que répondre à « How old are you? » ?|I am eight.|I am fine.|I am Léo.|I like apples.|La question demande l’âge.`;

const cm1 = `
maths|Un lot de 6 yaourts coûte 2,40 €. Quel est le prix d’un yaourt ?|0,40 €|0,60 €|4 €|0,24 €|240 centimes partagés en 6 font 40 centimes.
maths|Quel nombre est compris entre 3,4 et 3,5 ?|3,45|3,54|3,05|4,35|3,4 = 3,40 et 3,5 = 3,50.
maths|Un train part à 9 h 48 et arrive à 12 h 05. Combien de temps dure le voyage ?|2 h 17|3 h 57|2 h 57|2 h 43|12 min jusqu’à 10 h, puis 2 h, puis 5 min : 2 h 17.
maths|Dans une classe de 28 élèves, les trois quarts mangent à la cantine. Combien n’y mangent pas ?|7|21|4|12|Un quart de 28 fait 7.
maths|La somme de trois nombres entiers qui se suivent est 72. Quel est le plus petit ?|23|24|22|25|23 + 24 + 25 = 72.
maths|236 élèves partent en car. Un car a 55 places. Combien de cars faut-il ?|5|4|6|3|4 cars n’ont que 220 places.
geometrie|Un rectangle a une aire de 48 cm² et une largeur de 6 cm. Quel est son périmètre ?|28 cm|14 cm|48 cm|54 cm|Longueur : 48 : 6 = 8 cm. Périmètre : 2 × (8 + 6) = 28 cm.
geometrie|Dans un plan, deux droites perpendiculaires à une même droite sont…|parallèles entre elles|perpendiculaires entre elles|toujours confondues|forcément sécantes|C’est une propriété utile pour tracer des parallèles avec l’équerre.
geometrie|Si l’on double le côté d’un carré, son aire est multipliée par…|4|2|8|6|Avec un côté de 3 : aire 9. Avec un côté de 6 : aire 36, soit 4 fois plus.
francais|Dans « La nuit, les loups semblent inquiets. », quelle est la fonction de « inquiets » ?|attribut du sujet|complément d’objet direct|complément circonstanciel|sujet|Après le verbe d’état « sembler », c’est un attribut du sujet.
francais|Quelle phrase est écrite sans faute ?|Les fleurs que tu vois sont fanées.|Les fleurs que tu vois sont fanés.|Les fleurs que tu voit sont fanées.|Les fleurs que tu vois son fanées.|« tu vois » prend un s ; « fanées » s’accorde avec « les fleurs ».
francais|Complète au futur : « Quand tu …, nous jouerons. » (verbe venir)|viendras|venras|viendra|venais|« venir » a pour radical « viendr- » au futur.
francais|Que veut dire « avoir un poil dans la main » ?|être très paresseux|être très poilu|être maladroit|s’être blessé|C’est une expression au sens figuré.
francais|Quel mot veut dire « qu’on ne peut pas lire » ?|illisible|inlisible|délisible|irlisible|Devant un l, le préfixe « in » devient « il ».
logique|Continue la suite : 2, 3, 5, 8, 12, …|17|16|15|20|On ajoute 1, puis 2, 3, 4 et 5.
logique|Un escargot grimpe un mur de 5 m. Le jour il monte de 3 m, la nuit il glisse de 2 m. Quel jour atteint-il le sommet ?|le 3e jour|le 5e jour|le 2e jour|le 4e jour|Le troisième matin il est à 2 m, et 2 + 3 = 5 : il est arrivé.
sciences_hg|Pourquoi un glaçon flotte-t-il sur l’eau ?|à volume égal, la glace est plus légère que l’eau liquide|la glace est plus chaude que l’eau|la glace contient de l’huile|l’eau sous le glaçon est solide|En gelant, l’eau prend plus de place pour la même masse.
sciences_hg|Dans herbe → sauterelle → oiseau, si les oiseaux disparaissent, que risque-t-il d’arriver d’abord ?|les sauterelles deviennent plus nombreuses|les sauterelles disparaissent|l’herbe devient plus abondante|rien ne change|Les sauterelles ont moins d’ennemis et mangent alors plus d’herbe.
histoire_geo|Combien d’années environ séparent Alésia (52 av. J.-C.) du couronnement de Charlemagne (800) ?|environ 850 ans|environ 750 ans|environ 1 000 ans|environ 500 ans|On additionne : 52 + 800, soit environ 850 ans.
histoire_geo|Dans quel siècle se trouve l’année 987 ?|le Xe siècle|le IXe siècle|le XIe siècle|le XIIe siècle|Le Xe siècle va de 901 à 1000.
anglais|Comment dit-on « Elle a les yeux bleus. » ?|She has got blue eyes.|She is blue eyes.|She have got blue eyes.|She has got eyes blues.|Avec « she », on dit « has got » ; l’adjectif se place avant le nom.
emc|Que signifie « le vote est secret » ?|chacun fait son choix sans que les autres le voient|on ne dit jamais qui a gagné|seuls quelques habitants peuvent voter|la date du vote est cachée|Le secret protège la liberté de choisir.`;

const cm2 = `
maths|Un pull à 40 € est soldé à −25 %. Quel est son nouveau prix ?|30 €|15 €|25 €|35 €|25 % de 40 € font 10 €.
maths|La moyenne de quatre notes est 12. Trois des notes sont 10, 14 et 11. Quelle est la quatrième ?|13|12|11|14|La somme doit être 4 × 12 = 48, et 48 − 35 = 13.
maths|Une voiture roule à 90 km/h pendant 2 h 30. Quelle distance parcourt-elle ?|225 km|207 km|180 km|230 km|En 2 h : 180 km. En une demi-heure : 45 km.
maths|Combien font 3/4 − 1/8 ?|5/8|2/4|2/8|3/8|3/4 = 6/8, et 6/8 − 1/8 = 5/8.
maths|Une recette pour 4 personnes demande 300 g de farine. Combien en faut-il pour 10 personnes ?|750 g|600 g|900 g|306 g|Pour 2 personnes : 150 g. Pour 10 : 5 × 150 = 750 g.
maths|Quel nombre est divisible à la fois par 3 et par 5 ?|135|125|153|350|135 finit par 5 et 1 + 3 + 5 = 9.
geometrie|On clôture un terrain rectangulaire de 50 m sur 30 m en laissant une entrée de 4 m. Quelle longueur de clôture faut-il ?|156 m|160 m|76 m|1 496 m|Périmètre : 160 m, moins l’entrée de 4 m.
geometrie|Un aquarium mesure 50 cm sur 20 cm sur 30 cm. Combien de litres peut-il contenir au maximum ?|30 L|3 L|300 L|100 L|5 dm × 2 dm × 3 dm = 30 dm³, soit 30 L.
geometrie|Un triangle a des angles de 35° et 55°. Comment est-il ?|rectangle|équilatéral|isocèle|avec un angle obtus|La somme des angles fait 180° : le troisième mesure 90°.
francais|Dans « Les photos que j’ai prises sont floues. », avec quoi « prises » s’accorde-t-il ?|avec « que », qui remplace « les photos »|avec « j’ »|avec « ai »|avec « floues »|Avec « avoir », le participe s’accorde avec le complément d’objet direct placé avant.
francais|Quelle phrase contient une proposition subordonnée ?|Je lirai quand j’aurai fini.|Je lirai, puis je dormirai.|Je lis et je dors.|Je lis un long roman.|« quand j’aurai fini » dépend de « je lirai ».
francais|Complète au passé simple : « Ils … le train. » (verbe prendre)|prirent|prenèrent|prisent|prendirent|Au passé simple : il prit, ils prirent.
francais|Quel est un synonyme de « éphémère » ?|passager|éternel|solide|ancien|Ce qui est éphémère ne dure pas.
francais|Dans « Le silence est d’or », « d’or » est employé au sens…|figuré|propre|contraire|familier|Le silence n’est pas fait de métal : c’est une image.
logique|Dans une famille, chaque fille a autant de frères que de sœurs. Chaque garçon a deux fois plus de sœurs que de frères. Combien y a-t-il d’enfants ?|7|5|6|9|4 filles et 3 garçons : une fille a 3 sœurs et 3 frères, un garçon 4 sœurs et 2 frères.
logique|Continue la suite : 1, 1, 2, 3, 5, 8, …|13|11|12|16|Chaque nombre est la somme des deux précédents.
sciences_hg|Combien de temps la lumière du Soleil met-elle environ pour atteindre la Terre ?|8 minutes|8 secondes|8 heures|8 jours|La lumière est très rapide, mais le Soleil est à environ 150 millions de kilomètres.
sciences_hg|Pourquoi la Lune semble-t-elle briller ?|elle renvoie la lumière du Soleil|elle fabrique sa propre lumière|elle reflète les villes|elle est très chaude|La Lune n’est pas une étoile.
histoire_geo|Combien d’années séparent 1789 de l’abolition de l’esclavage de 1848 ?|59|49|69|159|1848 − 1789 = 59.
histoire_geo|Quelle est la capitale de l’Australie ?|Canberra|Sydney|Melbourne|Auckland|Sydney est la plus connue, mais la capitale est Canberra.
anglais|Quelle phrase est au passé ?|We went to the zoo.|We go to the zoo.|We are going to the zoo.|We will go to the zoo.|« went » est le prétérit de « go ».
anglais|Que veut dire « She is taller than her brother. » ?|Elle est plus grande que son frère.|Elle est aussi grande que son frère.|Elle est la plus grande de la famille.|Son frère est plus grand qu’elle.|« taller than » veut dire « plus grand que ».
emc|Quel principe protège la liberté de croire ou de ne pas croire, à l’école publique comme ailleurs ?|la laïcité|la majorité|la solidarité|la parité|La laïcité protège la liberté de conscience.`;

const sixieme = `
maths|Calcule : 5 + 3 × (12 − 4 × 2).|17|32|64|29|Dans la parenthèse : 12 − 8 = 4. Puis 5 + 3 × 4 = 17.
maths|Un prix de 100 € augmente de 10 %, puis baisse de 10 %. Quel est le prix final ?|99 €|100 €|101 €|90 €|100 € → 110 €, puis on retire 10 % de 110 €, soit 11 €.
maths|Quel est le plus petit entier non nul divisible à la fois par 4 et par 6 ?|12|24|10|2|Multiples de 6 : 6, 12… et 12 est aussi un multiple de 4.
maths|Avec un dé à 6 faces équilibré, quelle est la probabilité d’obtenir un multiple de 3 ?|1/3|1/2|1/6|2/3|Deux faces conviennent, 3 et 6 : 2/6 = 1/3.
maths|Un robinet verse 12 L en 3 minutes. En combien de temps verse-t-il 100 L, au même débit ?|25 minutes|33 minutes|36 minutes|300 minutes|Il verse 4 L par minute, et 100 : 4 = 25.
geometrie|Un triangle isocèle a un angle de 100°. Combien mesure chacun des deux autres ?|40°|80°|50°|60°|Il reste 180° − 100° = 80°, partagés en deux.
geometrie|Quelle est la longueur d’un demi-cercle de diamètre 10 cm, sans compter le diamètre (π ≈ 3,14) ?|15,7 cm|31,4 cm|78,5 cm|25,7 cm|La moitié de 3,14 × 10.
geometrie|Si l’on double l’arête d’un cube, son volume est multiplié par…|8|2|4|6|2 × 2 × 2 = 8.
geometrie|M est sur la médiatrice de [AB], avec AB = 6 cm et MA = 5 cm. Quel est le périmètre du triangle ABM ?|16 cm|11 cm|17 cm|15 cm|Sur la médiatrice, MB = MA = 5 cm.
francais|Complète : « Si tu avais le temps, tu … avec nous. »|viendrais|viendras|viendrait|venais|Après « si » + imparfait, on emploie le conditionnel.
francais|« La ville dormait. » : quelle figure de style ?|une personnification|une comparaison|une hyperbole|une énumération|La ville agit comme une personne.
francais|Complète : « Les lettres que Marie a … sont sur la table. »|écrites|écrit|écrite|écrits|Le complément d’objet direct « que » (les lettres) est placé avant.
francais|Que signifie la racine grecque « chrono » ?|le temps|la couleur|la terre|l’eau|Un chronomètre mesure le temps.
histoire_geo|Environ combien de siècles séparent les débuts de l’écriture (vers 3300 av. J.-C.) de l’an 476 ?|38|28|18|48|3 300 + 476 ≈ 3 800 ans.
histoire_geo|Pourquoi dit-on que la démocratie d’Athènes était limitée ?|les femmes, les esclaves et les étrangers ne votaient pas|personne ne votait|seul un roi décidait|on ne votait qu’une fois par siècle|Seuls les hommes citoyens participaient à l’Assemblée.
sciences_hg|On dissout 10 g de sel dans 100 g d’eau. Quelle est la masse du mélange ?|110 g|100 g|90 g|105 g|La masse se conserve : le sel est toujours là.
sciences_hg|Que fait un panneau solaire photovoltaïque ?|il transforme la lumière en électricité|il transforme l’électricité en lumière|il stocke la pluie|il fabrique du gaz|Un panneau solaire thermique, lui, chauffe de l’eau.
anglais|Complète : « Look! It … . »|is raining|rains|rain|rained|« Look! » montre que cela se passe maintenant.
anglais|Complète : « Did you … your homework? »|do|did|does|done|Après « did », le verbe reste à la base.`;

const BANKS = { ce1, ce2, cm1, cm2, '6e': sixieme };

export function expertExercises(grade) {
  return (BANKS[grade] || '').trim().split('\n').filter(Boolean).map((line, i) => {
    const [subject, question, good, w1, w2, w3, explanation] = line.split('|');
    return {
      id: `${grade}-expert-${i + 1}`, subject, difficulty: 'difficile', type: 'qcm', question,
      choices: [good, w1, w2, w3], answerIndex: 0, explanation,
      hint: 'Prends ton temps et élimine les réponses impossibles.', illustration: '🚀'
    };
  });
}
