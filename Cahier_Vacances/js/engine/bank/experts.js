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
anglais|Que répondre à « What’s your name? » ?|My name is Lina.|I am seven.|I am fine.|I like milk.|On demande ton prénom.
maths|Un escargot avance de 4 cm, puis de 4 cm, puis de 4 cm. Quelle distance a-t-il parcourue ?|12 cm|8 cm|16 cm|44 cm|3 × 4 = 12 cm.
maths|Je suis un nombre entre 30 et 40. Mes deux chiffres sont pareils. Qui suis-je ?|33|30|44|39|33 s’écrit avec deux fois le chiffre 3.
maths|Quel nombre est juste avant 200 ?|199|201|190|100|200 − 1 = 199.
maths|Lina partage 12 cerises entre 3 amis, à parts égales. Combien en reçoit chacun ?|4|3|9|6|3 × 4 = 12.
maths|Un livre coûte 7 €. Combien coûtent deux livres ?|14 €|9 €|12 €|17 €|7 + 7 = 14 €.
maths|Il y a 18 enfants dans le bus. 6 descendent, 4 montent. Combien sont-ils ?|16|12|28|8|18 − 6 = 12, puis 12 + 4 = 16.
maths|Combien faut-il ajouter à 65 pour arriver à 100 ?|35|45|25|165|65 + 35 = 100.
geometrie|Combien de sommets ont ensemble deux triangles séparés ?|6|3|8|4|3 + 3 = 6.
geometrie|Une ficelle mesure 20 cm. On la coupe au milieu. Combien mesure chaque morceau ?|10 cm|20 cm|5 cm|40 cm|La moitié de 20 est 10.
francais|Quel mot vient en premier dans le dictionnaire ?|balai|ballon|banane|bateau|On compare lettre par lettre : « bala » vient avant « ball ».
francais|Combien de syllabes entends-tu dans « pantalon » ?|3|2|4|8|pan-ta-lon.
francais|Quel est le contraire de « monter » ?|descendre|grimper|sauter|marcher|On monte l’escalier, puis on le descend.
logique|Continue : lundi, mercredi, vendredi, …|dimanche|samedi|jeudi|mardi|On saute un jour à chaque fois.
logique|Continue : 20, 18, 16, 14, …|12|13|10|15|On enlève 2 à chaque fois.
logique|Dans une boîte, il y a 2 billes rouges et 5 billes bleues. J’en prends une sans regarder. Quelle couleur est la plus probable ?|bleue|rouge|verte|jaune|Il y a plus de billes bleues.
sciences_hg|Quel animal sort d’un œuf ?|le canard|le chien|la vache|le lapin|La cane pond des œufs.
histoire_geo|Après-demain, nous serons jeudi. Quel jour sommes-nous ?|mardi|mercredi|lundi|samedi|Mardi, puis mercredi, puis jeudi.
histoire_geo|Quelle saison vient deux saisons après le printemps ?|l’automne|l’été|l’hiver|le printemps|Printemps, été, automne.`;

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
anglais|Que répondre à « How old are you? » ?|I am eight.|I am fine.|I am Léo.|I like apples.|La question demande l’âge.
maths|Quel nombre multiplié par lui-même donne 49 ?|7|9|6|8|7 × 7 = 49.
maths|Un paquet contient 12 gâteaux. Combien y en a-t-il dans 5 paquets ?|60|17|50|72|5 × 12 = 60.
maths|Je dépense 3 € par jour pendant une semaine. Il me reste 9 €. Combien avais-je au départ ?|30 €|21 €|12 €|39 €|7 × 3 = 21 €, puis 21 + 9 = 30 €.
maths|Combien de minutes y a-t-il dans 2 heures et quart ?|135|120|145|225|2 × 60 = 120, puis 120 + 15 = 135.
maths|Quel est le plus petit nombre à trois chiffres tous différents ?|102|100|123|111|Le premier chiffre ne peut pas être 0 : 1, puis 0, puis 2.
maths|Un ruban de 1 m est coupé en morceaux de 20 cm. Combien de morceaux obtient-on ?|5|20|4|10|1 m = 100 cm et 5 × 20 = 100.
maths|Dans une ferme, 4 vaches et 3 poules. Combien de pattes en tout ?|22|14|28|20|4 × 4 = 16 et 3 × 2 = 6 : 16 + 6 = 22.
geometrie|Un triangle a trois côtés de 6 cm. Quel est son périmètre ?|18 cm|12 cm|36 cm|9 cm|3 × 6 = 18 cm.
geometrie|On assemble deux carrés identiques côte à côte. Quelle figure obtient-on ?|un rectangle|un triangle|un cercle|un carré|Sa longueur vaut deux fois sa largeur.
francais|Quel mot vient en dernier dans le dictionnaire ?|prune|poire|pomme|prairie|Les lettres « pru » viennent après « pra » et « po ».
francais|Dans « Hier, Zoé rangeait sa chambre. », à quel temps est le verbe ?|à l’imparfait|au présent|au futur|au passé composé|La terminaison -ait marque l’imparfait.
francais|Que signifie « donner sa langue au chat » ?|renoncer à deviner|se taire toute la journée|nourrir un animal|dire un mensonge|On le dit quand on ne trouve pas la réponse.
logique|Continue la suite : 50, 45, 41, 38, …|36|35|37|34|On enlève 5, puis 4, puis 3, puis 2.
logique|Quatre amis se serrent tous la main, une seule fois chacun avec chacun. Combien de poignées de main ?|6|4|8|12|3 + 2 + 1 = 6.
sciences_hg|Une plante est dans le noir depuis deux semaines. Comment deviennent ses feuilles ?|jaunes et pâles|plus vertes|bleues|plus épaisses|Sans lumière, la plante ne peut plus bien se nourrir.
histoire_geo|Un événement a eu lieu il y a deux siècles. Combien d’années cela fait-il ?|200|20|2 000|102|Un siècle dure 100 ans.
anglais|Que veut dire « My brother is ten and I’m eight » ?|mon frère a dix ans et moi huit|j’ai dix ans et mon frère huit|j’ai dix frères|mon frère a huit ans|En anglais, on dit l’âge avec « to be ».
emc|Pourquoi le maire ne peut-il pas dépenser l’argent de la commune pour lui ?|cet argent est à tous les habitants|il en a déjà trop|la banque est fermée|il l’a oublié|C’est de l’argent public, utilisé pour l’intérêt général.`;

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
histoire_geo|Sur un plan, 1 cm représente 50 m. Deux places sont séparées de 6 cm. Quelle est la distance réelle ?|300 m|56 m|30 m|3 000 m|6 × 50 = 300 m.
histoire_geo|Combien de siècles y a-t-il dans un millénaire et demi ?|15|10|12|150|Un millénaire compte 10 siècles, un demi-millénaire 5 siècles.
anglais|Comment dit-on « Elle a les yeux bleus. » ?|She has got blue eyes.|She is blue eyes.|She have got blue eyes.|She has got eyes blues.|Avec « she », on dit « has got » ; l’adjectif se place avant le nom.
emc|Que signifie « le vote est secret » ?|chacun fait son choix sans que les autres le voient|on ne dit jamais qui a gagné|seuls quelques habitants peuvent voter|la date du vote est cachée|Le secret protège la liberté de choisir.
maths|Quel nombre, multiplié par 25, donne 1 000 ?|40|25|400|4|4 × 25 = 100, donc 40 × 25 = 1 000.
maths|Un ticket coûte 4,50 €. Combien coûtent 6 tickets ?|27 €|24 €|24,50 €|30 €|6 × 4 = 24 et 6 × 0,50 = 3 : 27 €.
maths|Dans une ferme, 10 têtes et 28 pattes : des poules et des lapins. Combien de lapins ?|4|6|5|7|10 poules auraient 20 pattes. Il en manque 8 : 4 lapins.
maths|Quelle fraction est égale à 1/2 ?|5/10|2/5|1/4|3/5|5 est la moitié de 10.
maths|Un robinet perd 2 L d’eau par heure. Combien perd-il en une journée entière ?|48 L|24 L|12 L|20 L|24 × 2 = 48 L.
maths|Combien y a-t-il de dizaines entières dans 3 472 ?|347|7|34|3 470|3 472 = 347 × 10 + 2.
maths|La moitié d’un nombre est 35. Quel est le double de ce nombre ?|140|70|105|35|Le nombre est 70 et son double 140.
geometrie|Un carré a un périmètre de 36 cm. Quelle est son aire ?|81 cm²|36 cm²|72 cm²|144 cm²|Le côté mesure 36 ÷ 4 = 9 cm ; 9 × 9 = 81 cm².
geometrie|Combien d’axes de symétrie a un carré ?|4|2|1|8|Ses deux diagonales et les deux droites passant par les milieux des côtés.
geometrie|Un quadrilatère a quatre côtés égaux, mais pas d’angle droit. Quel est son nom ?|un losange|un rectangle|un carré|un trapèze rectangle|Un losange a quatre côtés de même longueur.
francais|Quel mot est un adverbe ?|lentement|lenteur|lent|ralentir|Il dit comment se fait l’action.
francais|Que signifie « prendre ses jambes à son cou » ?|s’enfuir en courant|faire de la gymnastique|tomber|se reposer|C’est une expression au sens figuré.
francais|Dans « Je les ai vus hier. », que remplace « les » ?|des personnes ou des choses déjà citées|le mot « hier »|le verbe|un lieu|« Les » est ici un pronom personnel.
logique|Continue la suite : 1, 4, 9, 16, …|25|20|24|32|1 × 1, 2 × 2, 3 × 3, 4 × 4, puis 5 × 5.
logique|Il y a 3 pulls et 4 pantalons. Combien de tenues différentes peut-on former ?|12|7|9|16|3 × 4 = 12.
sciences_hg|On laisse de l’eau salée au soleil jusqu’à ce qu’il n’y ait plus d’eau. Que reste-t-il ?|le sel|rien|du sable|du sucre|L’eau s’évapore, le sel reste.
anglais|Que veut dire « He can’t swim but he can ride a bike » ?|il ne sait pas nager mais il sait faire du vélo|il nage et fait du vélo|il ne sait rien faire|il n’aime pas nager|« Can’t » exprime ce que l’on ne sait pas faire.
emc|Pourquoi deux élèves peuvent-ils recevoir une aide différente ?|chacun n’a pas les mêmes besoins|l’un est le préféré|c’est toujours injuste|la règle est tirée au sort|Être juste, c’est aussi tenir compte des besoins.`;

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
emc|Quel principe protège la liberté de croire ou de ne pas croire, à l’école publique comme ailleurs ?|la laïcité|la majorité|la solidarité|la parité|La laïcité protège la liberté de conscience.
maths|Un article à 80 € est soldé à −10 %. Combien économise-t-on ?|8 €|10 €|72 €|18 €|10 % de 80 € = 8 €.
maths|Quel est le plus petit nombre entier qui a 5 comme chiffre des centaines et qui est divisible par 9 ?|504|500|509|594|5 + 0 + 4 = 9 : 504 est divisible par 9, et aucun entier de 500 à 503 ne l’est.
maths|6 stylos coûtent 9 €. Combien coûtent 10 stylos ?|15 €|13 €|90 €|12 €|Un stylo coûte 1,50 € ; 10 × 1,50 = 15 €.
maths|Calcule : 0,25 × 16.|4|40|0,4|8|Prendre 0,25 fois un nombre, c’est en prendre le quart.
maths|Il reste les 2/5 d’un trajet de 150 km. Quelle distance a déjà été parcourue ?|90 km|60 km|75 km|30 km|2/5 de 150 = 60 km, donc 150 − 60 = 90 km.
maths|Combien de nombres entiers y a-t-il de 15 à 40, en comptant 15 et 40 ?|26|25|24|27|40 − 15 + 1 = 26.
geometrie|On recouvre un sol de 4 m sur 3 m avec des carreaux de 50 cm de côté. Combien en faut-il ?|48|12|24|60|8 carreaux sur la longueur, 6 sur la largeur : 8 × 6 = 48.
geometrie|Un rectangle a une aire de 60 cm² et une longueur de 12 cm. Quel est son périmètre ?|34 cm|17 cm|24 cm|72 cm|Largeur : 60 ÷ 12 = 5 cm ; 2 × (12 + 5) = 34 cm.
geometrie|Combien d’arêtes a une pyramide à base carrée ?|8|5|6|12|4 arêtes à la base et 4 qui montent au sommet.
francais|Quelle phrase est à la voix passive ?|La souris est mangée par le chat.|Le chat mange la souris.|Le chat est parti.|La souris est petite.|Le sujet « la souris » subit l’action.
francais|Que signifie « être sur un petit nuage » ?|être très heureux|avoir la tête qui tourne|être en avion|être très fatigué|C’est une image du bonheur.
francais|Dans « Il pleut. », que désigne « Il » ?|rien de précis|un garçon|le ciel|un nuage|C’est un verbe impersonnel : « Il » ne remplace aucun nom.
logique|Une bouteille et son bouchon coûtent 11 €. La bouteille coûte 10 € de plus que le bouchon. Combien coûte le bouchon ?|0,50 €|1 €|10 €|1,50 €|0,50 € + 10,50 € = 11 €, et la différence est bien 10 €.
logique|Continue la suite : 2, 6, 18, 54, …|162|108|72|216|On multiplie par 3 à chaque fois.
sciences_hg|Pourquoi voit-on l’éclair avant d’entendre le tonnerre ?|la lumière va beaucoup plus vite que le son|le tonnerre part plus tard|l’œil est plus près|le vent retient le bruit|Le son parcourt environ 340 m par seconde dans l’air, la lumière environ 300 000 km.
anglais|Que veut dire « Turn left after the bridge » ?|tourne à gauche après le pont|tourne à droite avant le pont|traverse le pont tout droit|reste sur le pont|« Left » : gauche ; « bridge » : pont.
emc|Une photo choquante circule sans auteur ni date. Quel est le bon réflexe ?|chercher d’où elle vient avant d’y croire|la partager vite|l’imprimer|la modifier|Une image peut être ancienne, truquée ou sortie de son contexte.`;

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
anglais|Complète : « Did you … your homework? »|do|did|does|done|Après « did », le verbe reste à la base.
maths|Calcule : 2,5 × 4 × 1,7.|17|10,7|170|8,2|2,5 × 4 = 10, puis 10 × 1,7 = 17.
maths|Quel nombre faut-il mettre : 3/5 = …/20 ?|12|15|18|9|On multiplie par 4 : 3 × 4 = 12.
maths|Un sac contient 3 boules rouges et 5 vertes. Quelle est la probabilité de tirer une rouge ?|3/8|3/5|1/3|5/8|3 boules rouges sur 8 au total.
maths|Une carte est à l’échelle 1/100 000. Combien de kilomètres représentent 5 cm ?|5 km|50 km|0,5 km|500 km|5 × 100 000 = 500 000 cm = 5 km.
maths|La somme de deux nombres est 50 et leur différence est 12. Quel est le plus grand ?|31|38|19|25|31 + 19 = 50 et 31 − 19 = 12.
maths|Combien font les 3/4 de 2/3 d’un gâteau ?|la moitié du gâteau|5/7 du gâteau|le quart du gâteau|le gâteau entier|2/3, c’est 4 parts de 1/6. On en garde 3 : 3/6, soit la moitié.
geometrie|Un triangle a des angles de 48° et 67°. Combien mesure le troisième ?|65°|75°|115°|55°|180 − 48 − 67 = 65.
geometrie|Un disque a un diamètre de 8 cm. À quelle distance du centre se trouvent les points de son bord ?|4 cm|8 cm|16 cm|2 cm|C’est le rayon, la moitié du diamètre.
geometrie|Combien de cubes de 1 cm d’arête remplissent une boîte de 6 cm sur 4 cm sur 3 cm ?|72|13|24|144|6 × 4 × 3 = 72.
geometrie|Combien d’axes de symétrie a un triangle équilatéral ?|3|1|0|6|Chaque axe passe par un sommet et le milieu du côté opposé.
francais|« Il est fort comme un lion. » : quelle figure de style ?|une comparaison|une personnification|une énumération|une répétition|Le mot « comme » relie les deux éléments.
francais|Complète au passé simple : « Ulysse … le cyclope. » (verbe vaincre)|vainquit|vainca|vaincit|vainquait|Vaincre au passé simple : il vainquit.
francais|Que signifie « le talon d’Achille » ?|un point faible|une chaussure antique|une grande force|un pas rapide|Selon la légende, Achille n’était vulnérable qu’au talon.
histoire_geo|Combien d’années séparent l’an 100 avant J.-C. de l’an 50 avant J.-C. ?|50|150|100|49|Avant J.-C., les années se comptent à rebours : 100 − 50 = 50.
histoire_geo|Pourquoi l’agriculture change-t-elle la vie au Néolithique ?|on peut s’installer au même endroit|on n’a plus besoin d’eau|on arrête de fabriquer des outils|les villes disparaissent|Produire sa nourriture permet de former des villages.
sciences_hg|Une voiture roule à 60 km/h. Quelle distance parcourt-elle en 20 minutes ?|20 km|3 km|40 km|12 km|20 minutes, c’est un tiers d’heure : 60 ÷ 3 = 20 km.
sciences_hg|Un objet de 50 g est fondu sans perte. Quelle est sa masse une fois liquide ?|50 g|moins de 50 g|plus de 50 g|0 g|La masse se conserve pendant un changement d’état.
logique|Continue la suite : 1, 3, 7, 15, 31, …|63|47|62|45|On double, puis on ajoute 1.
logique|Un nénuphar double de surface chaque jour. Il couvre l’étang en 30 jours. Quand en couvrait-il la moitié ?|le 29e jour|le 15e jour|le 28e jour|le 20e jour|La veille, il était deux fois plus petit.
anglais|Complète : « She … to Paris last summer. »|went|goes|go|gone|« Last summer » demande le prétérit de « go ».`;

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
