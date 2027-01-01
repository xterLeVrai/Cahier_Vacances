/**
 * Dilatation, changements d’état et fusée. Même écriture que le reste de la banque (voir index.js).
 * Températures arrondies, à la pression habituelle au niveau de la mer. Dilatation de l’acier :
 * 12 mm par kilomètre et par degré ; du béton : environ 10.
 */
const ce1 = `
@sciences_hg facile
# Pense à ce qui se passe quand il fait chaud.
Que devient le beurre dans une poêle chaude ?|il fond|il gèle|il rouille|il grandit|Avec la chaleur, le beurre solide devient liquide.
Que devient une bougie allumée près de la flamme ?|la cire fond|la cire gèle|la cire rouille|la cire pousse|La cire solide devient liquide, puis elle durcit en refroidissant.
T|Solide ou liquide ?|Solide : un caillou / un clou en fer / un glaçon|Liquide : le lait / l’huile / le jus d’orange
On pose du fromage à raclette au-dessus de bougies allumées. Que fait-il ?|il fond et il coule|il gèle|il devient dur comme un caillou|il disparaît|La chaleur des bougies ramollit le fromage, puis il coule.
@sciences_hg moyen
# Le froid peut rendre solide, la chaleur peut faire fondre.
On laisse du chocolat fondu au frais. Que devient-il ?|il durcit|il bout|il devient du lait|il disparaît|En refroidissant, le chocolat liquide redevient solide.
O|Un glaçon au soleil : remets l’histoire dans l’ordre.|Le glaçon est dur / Le glaçon commence à fondre / Il reste une flaque d’eau
On souffle la bougie. Que devient la cire liquide ?|elle durcit|elle bout|elle devient de l’eau|elle s’envole|En refroidissant, la cire liquide redevient solide.
O|La raclette à la bougie : remets l’histoire dans l’ordre.|Un adulte allume les bougies / Le fromage ramollit / Le fromage coule sur la pomme de terre / Le reste du fromage durcit en refroidissant
@sciences_hg difficile
# Tout peut changer avec assez de chaleur.
Peut-on faire fondre du fer ?|oui, avec une très forte chaleur|non, jamais|oui, dans l’eau froide|oui, au soleil sur la plage|Dans une usine, des fours très chauds rendent le fer liquide.
Une fusée décolle. De quel côté sortent les gaz brûlants ?|vers le bas|vers le haut|par la fenêtre|nulle part|Les gaz partent vers le bas et la fusée est poussée vers le haut.
`;

const ce2 = `
@sciences_hg facile
# Fondre, c’est passer de l’état solide à l’état liquide.
La lave qui coule d’un volcan, c’est…|de la roche fondue|de l’eau rouge|du feu liquide|de la peinture chaude|La roche est si chaude qu’elle est devenue liquide.
Que fait la lave quand elle refroidit ?|elle devient une roche solide|elle devient de l’eau|elle reste liquide pour toujours|elle devient du bois|En refroidissant, elle se solidifie.
T|À la température de la maison : solide, liquide ou gaz ?|Solide : le fer / la roche / l’or|Liquide : l’eau / l’huile / le vinaigre|Gaz : l’air / la vapeur d’eau
La raclette fondue refroidit dans l’assiette. Que fait-elle ?|elle redevient ferme|elle reste liquide|elle se transforme en lait|elle s’évapore|Le fromage durcit en refroidissant, comme la cire de la bougie.
@sciences_hg moyen
# La plupart des matériaux gonflent un peu quand on les chauffe.
Quand il fait très chaud, un pont en acier devient…|un tout petit peu plus long|deux fois plus long|beaucoup plus court|liquide|On dit qu’il se dilate. La différence est de quelques centimètres.
Comment dit-on qu’un objet grandit un peu en chauffant ?|il se dilate|il se dissout|il se mélange|il s’use|C’est la dilatation.
Que fait le liquide d’un thermomètre quand il fait plus chaud ?|il monte|il descend|il gèle|il change de verre|Le liquide se dilate : il prend plus de place et monte dans le tube.
=Complète avec un seul mot.|Le passage de l’état solide à l’état liquide s’appelle la ___.|fusion|La glace, le fer et la roche peuvent fondre : c’est la fusion.
A|Que devient chaque matière ?|un glaçon chauffé → de l’eau liquide / de la roche très chauffée → de la lave / de l’eau mise au congélateur → de la glace / de l’eau qui bout → de la vapeur
T|Raclette à la bougie : ça fond ou ça durcit ?|Ça fond : la cire près de la flamme / le fromage au-dessus des bougies|Ça durcit : la cire d’une bougie éteinte / le fromage oublié dans l’assiette
@sciences_hg difficile
# Compare les températures : plus le nombre est grand, plus il faut chauffer.
Le fer fond vers 1 538 °C et l’or vers 1 064 °C. Lequel fond le premier quand on chauffe ?|l’or|le fer|les deux ensemble|aucun des deux|1 064 est plus petit que 1 538 : l’or fond avant.
Pourquoi laisse-t-on un petit espace au bout d’un pont ?|pour qu’il puisse s’allonger quand il fait chaud|pour économiser de la peinture|pour voir la rivière|pour que l’eau y gèle|Cet espace s’appelle un joint de dilatation.
Qu’est-ce qui pousse une fusée vers le haut ?|les gaz éjectés vers le bas|le vent|un aimant posé dans le ciel|les ailes d’un oiseau|La fusée pousse les gaz vers le bas, les gaz poussent la fusée vers le haut.
O|Range du plus facile à fondre au plus difficile à fondre.|la glace / l’aluminium / le fer / le tungstène|La glace fond à 0 °C, l’aluminium vers 660 °C, le fer vers 1 538 °C, le tungstène vers 3 422 °C.
`;

const cm1 = `
@sciences_hg facile
# Chaud : la matière se dilate. Froid : elle se contracte.
Que fait une barre de fer quand on la chauffe ?|elle s’allonge un peu|elle raccourcit|elle devient plus légère|elle devient du bois|C’est la dilatation.
Quel est le contraire de « se dilater » ?|se contracter|se dissoudre|s’évaporer|se mélanger|Quand la matière refroidit, elle se contracte : elle prend moins de place.
T|Solide ou liquide à 100 °C ?|Solide : le fer / l’or / la roche|Liquide : l’huile / le mercure / la cire de bougie
@sciences_hg moyen
# Cherche ce que la chaleur change : la taille, ou l’état.
À quoi sert le joint de dilatation d’un pont ?|à laisser de la place au pont qui s’allonge|à arroser la route|à faire ralentir les voitures|à décorer le pont|Sans cet espace, le pont pousserait contre ses appuis et pourrait s’abîmer.
Pourquoi les fils électriques pendent-ils davantage en été ?|la chaleur les allonge|le vent les étire|les oiseaux sont plus lourds|l’électricité pèse plus|Le métal se dilate : le fil est un peu plus long.
Un couvercle en métal est coincé sur un bocal en verre. Un adulte le passe sous l’eau tiède. Pourquoi s’ouvre-t-il mieux ?|le métal se dilate plus que le verre|le verre fond|le métal devient mou|l’eau colle le couvercle|Le couvercle s’élargit un peu plus que le bocal.
On chauffe l’eau d’une piscine, sans en ajouter. Que fait son volume ?|il augmente un tout petit peu|il double|il diminue de moitié|il devient nul|L’eau tiède se dilate. L’évaporation, elle, fait baisser le niveau : les deux effets existent.
Pourquoi le tungstène a-t-il servi à faire le filament des ampoules ?|il ne fond qu’à une température très élevée|il fond dans la main|il est transparent|il flotte sur l’eau|Il fond vers 3 422 °C : il peut briller sans fondre.
F|Vers quelle température fond {} ?|Qu’est-ce qui fond vers {} ?|la glace : 0 °C / l’aluminium : 660 °C / l’or : 1 064 °C / le fer : 1 538 °C / le tungstène : 3 422 °C|Associe chaque matière à sa température de fusion.
Pendant une raclette à la bougie, qu’est-ce qui fait fondre le fromage ?|la chaleur de la flamme|la couleur de la flamme|l’odeur de la fumée|le poids du poêlon|La flamme chauffe le poêlon, et le poêlon chauffe le fromage.
@sciences_hg difficile
# Compare la température donnée à la température de fusion.
Un four est à 1 200 °C. Le fer fond vers 1 538 °C. Dans ce four, le fer est…|solide|liquide|gazeux|transformé en eau|1 200 est plus petit que 1 538 : le fer ne fond pas encore.
Un four est à 800 °C. L’aluminium fond vers 660 °C et bout vers 2 500 °C. Il est…|liquide|solide|gazeux|en glace|800 est entre 660 et 2 500 : il a fondu mais ne bout pas.
Quand on ne chauffe plus le fer liquide, il…|se solidifie|se vaporise|reste liquide pour toujours|devient de l’or|Sous 1 538 °C environ, il redevient solide.
Après la raclette, une bougie est plus petite. Pourquoi ?|une partie de la cire a brûlé|toute la cire a gelé|la cire s’est tassée|la cire est devenue du fromage|La cire qui brûle ne revient pas. Celle qui a seulement fondu redevient solide.
Le poids d’une fusée est plus fort que la poussée de ses moteurs. Que se passe-t-il ?|elle ne décolle pas|elle décolle très vite|elle flotte|elle part sur le côté|Pour décoller, la poussée doit être plus forte que le poids.
P|Un pont en acier s’allonge de 1 mm chaque fois que la température augmente de 1 °C.|De combien de degrés la température augmente-t-elle entre 10 °C et 35 °C ? ; 25 ; °C ; 35 − 10 = 25.|De combien s’allonge le pont ? ; 25 ; mm ; 25 × 1 mm = 25 mm.
`;

const cm2 = `
@sciences_hg facile
# Solide → liquide : fusion. Liquide → gaz : vaporisation.
Du fer solide devient liquide dans un four. C’est une…|fusion|solidification|vaporisation|liquéfaction|La fusion est le passage de l’état solide à l’état liquide, pour l’eau comme pour le fer.
De la lave devient une roche dure. C’est une…|solidification|fusion|vaporisation|dissolution|Elle passe de l’état liquide à l’état solide en refroidissant.
Quel métal fond à la température la plus élevée ?|le tungstène|le fer|l’or|l’aluminium|Vers 3 422 °C, contre 1 538 °C environ pour le fer.
T|Changement de taille ou changement d’état ?|Changement de taille : un rail s’allonge en été / un pont raccourcit en hiver / le liquide du thermomètre monte|Changement d’état : le fer coule dans un moule / un glaçon fond / l’eau bout
A|Raclette à la bougie : associe ce qu’on voit au bon mot.|la cire devient liquide → fusion / la cire liquide redevient dure → solidification / la cire brûle dans la flamme → combustion
@sciences_hg moyen
# Dilatation : la matière garde son état, mais prend un peu plus de place.
Pourquoi peut-on mettre des barres d’acier dans le béton ?|l’acier et le béton se dilatent presque autant|l’acier fond dans le béton|l’acier ne se dilate jamais|le béton est un liquide|S’ils se dilataient très différemment, le béton armé se fissurerait.
Quand l’eau d’un tuyau gèle, pourquoi le tuyau peut-il éclater ?|la glace prend plus de place que l’eau|la glace est plus chaude|la glace est du métal|le tuyau fond|L’eau est une exception : elle prend environ un dixième de place en plus en gelant.
Pourquoi une montgolfière s’élève-t-elle ?|l’air chaud se dilate et devient plus léger à volume égal|l’air chaud est plus lourd|la toile attire les nuages|la flamme la tire|À volume égal, l’air chaud est plus léger que l’air froid qui l’entoure.
Un pont est-il plus lourd quand il se dilate ?|non, sa masse ne change pas|oui, il pèse deux fois plus|oui, car la chaleur est lourde|non, il ne pèse plus rien|La matière prend plus de place, mais il n’y en a pas davantage.
L’or fond vers 1 064 °C et bout vers 2 856 °C. À 1 500 °C, il est…|liquide|solide|gazeux|en poudre|1 500 est entre les deux températures.
O|Range de la température de fusion la plus basse à la plus élevée.|le mercure / la glace / l’aluminium / le fer / le tungstène|Environ −39 °C, 0 °C, 660 °C, 1 538 °C et 3 422 °C.
A|Associe chaque changement d’état à son exemple.|fusion → la glace devient de l’eau / solidification → la lave devient de la roche / vaporisation → l’eau devient de la vapeur / liquéfaction → la vapeur devient de la buée
T|À 2 000 °C : solide ou liquide ?|Solide : le tungstène|Liquide : le fer / l’or / la roche basaltique
Le fromage à raclette fond peu à peu, sans température unique. Pourquoi ?|c’est un mélange|c’est un métal|il est trop froid|c’est un gaz|Il contient de l’eau, du gras et des protéines. Le gras fond en premier, vers 30 °C.
@sciences_hg difficile
# Lis bien les unités et avance pas à pas.
P|1 km d’acier s’allonge de 12 mm quand la température augmente de 1 °C.|De combien s’allonge-t-il pour 10 °C de plus ? ; 120 ; mm ; 12 × 10 = 120 mm.|Combien cela fait-il en centimètres ? ; 12 ; cm ; 120 mm = 12 cm.
P|Un pont en acier de 500 m s’allonge de 6 mm par degré. Il fait 5 °C l’hiver et 35 °C l’été.|Quel est l’écart de température ? ; 30 ; °C ; 35 − 5 = 30.|De combien s’allonge le pont ? ; 180 ; mm ; 6 × 30 = 180.|Et en centimètres ? ; 18 ; cm ; 180 mm = 18 cm.
Pourquoi la roche n’a-t-elle pas une seule température de fusion ?|c’est un mélange de plusieurs minéraux|elle est trop vieille|elle est toujours liquide|elle ne fond jamais|Un basalte fond peu à peu, entre 1 000 et 1 200 °C environ.
À −200 °C, l’azote de l’air (il bout à −196 °C et gèle à −210 °C) est…|liquide|gazeux|solide|de la vapeur d’eau|−200 est entre −210 et −196 : il est liquide.
Une fusée fonctionne dans l’espace, sans air. Sur quoi s’appuie-t-elle ?|sur les gaz qu’elle éjecte|sur les nuages|sur la lumière des étoiles|sur les autres fusées|Elle pousse les gaz dans un sens, les gaz la poussent dans l’autre.
Pourquoi les fusées emportent-elles de l’oxygène, ou un produit qui en fournit ?|sans air, le carburant ne peut pas brûler|pour être plus légères|pour faire de la mousse|pour refroidir la Lune|Dans l’espace, il n’y a pas d’air pour la combustion.
`;

const sixieme = `
@sciences_hg facile
# Le nom du changement dépend de l’état de départ et de l’état d’arrivée.
Une fonderie verse du métal liquide dans un moule. Que fait le métal en refroidissant ?|il se solidifie|il se vaporise|il se dissout|il se liquéfie|Il passe de l’état liquide à l’état solide et garde la forme du moule.
Lors d’une dilatation, qu’est-ce qui augmente ?|le volume|la masse|le nombre d’objets|la couleur|La masse ne change pas, la matière occupe un peu plus de place.
F|Dans quel état est {}, à 20 °C ?||le tungstène : solide / le mercure : liquide / l’azote : gazeux / le fer : solide / l’huile : liquide / l’oxygène : gazeux|
@sciences_hg moyen
# Sous la fusion : solide. Entre fusion et ébullition : liquide. Au-dessus : gazeux.
Le fer fond vers 1 538 °C et bout vers 2 861 °C. À 3 000 °C, il est…|gazeux|liquide|solide|dissous|3 000 est au-dessus de sa température d’ébullition.
À 3 000 °C, dans quel état est le tungstène (fusion vers 3 422 °C) ?|solide|liquide|gazeux|en solution|3 000 est inférieur à 3 422 : il n’a pas encore fondu.
Pendant que la glace pure fond, la température du mélange eau et glace…|reste à 0 °C|monte à 100 °C|descend à −20 °C|change au hasard|C’est un palier : la chaleur sert à faire fondre la glace.
Une piscine passe de 15 à 30 °C. Son eau…|se dilate un peu|se contracte de moitié|devient gazeuse|perd sa masse|Pour 75 m³, cela représente environ 260 litres en plus, soit un niveau plus haut de 5 mm environ.
Entre l’acier et l’aluminium, lequel se dilate le plus pour une même longueur et un même écart ?|l’aluminium|l’acier|aucun des deux|ils sont toujours égaux|Environ 23 mm par kilomètre et par degré, contre 12 pour l’acier.
On construit un pont au printemps. Comment prévoir son joint de dilatation pour l’été ?|avec assez d’espace pour l’allongement du tablier|sans aucun espace|rempli de béton dur|sous l’eau|Le tablier du pont doit pouvoir bouger.
A|Associe chaque matière à sa température de fusion.|le tungstène → 3 422 °C / le fer → 1 538 °C / le plomb → 327 °C / le mercure → −39 °C
F|Vers quelle température bout {} ?|Qu’est-ce qui bout vers {} ?|l’azote : −196 °C / l’eau : 100 °C / le mercure : 357 °C / l’or : 2 856 °C / le fer : 2 861 °C|
On fait fondre 20 g de cire, sans la brûler, puis on la laisse durcir. Quelle est sa masse ?|20 g|10 g|40 g|0 g|Un changement d’état ne change pas la masse.
Dans une bougie allumée, quels phénomènes se produisent ?|une fusion et une combustion|une fusion seulement|une combustion seulement|une dissolution|Près de la flamme, la cire fond. Une partie brûle ensuite.
@sciences_hg difficile
# 1 m d’acier s’allonge de 0,012 mm par degré.
P|Une barre d’acier de 1 m s’allonge de 0,012 mm par degré. On étudie un pont de 200 m, entre −10 °C et 40 °C.|Quel est l’écart de température ? ; 50 ; °C ; 40 − (−10) = 50.|De combien s’allongent 200 m pour 1 °C ? ; 2,4 ; mm ; 200 × 0,012 = 2,4.|Et pour tout l’écart ? ; 120 ; mm ; 2,4 × 50 = 120.|Combien cela fait-il en centimètres ? ; 12 ; cm ; 120 mm = 12 cm.
P|Une fusée a une masse de 30 tonnes. Sur Terre, 1 tonne pèse environ 10 kilonewtons (kN).|Quel est son poids ? ; 300 ; kN ; 30 × 10 = 300.|Son moteur pousse avec 450 kN. De combien la poussée dépasse-t-elle le poids ? ; 150 ; kN ; 450 − 300 = 150 : la fusée décolle.
T|À 1 800 °C, dans quel état ?|Solide : le tungstène|Liquide : le fer / l’or|Gazeux : l’eau / le mercure / l’azote
Une fusée a atteint 100 km d’altitude. Est-elle forcément en orbite ?|non, il faut aussi une très grande vitesse sur le côté|oui, toujours|oui, car il n’y a plus de gravité|non, car elle est trop légère|Près de la Terre, rester en orbite demande environ 28 000 km/h. La gravité agit encore à cette altitude.
Pourquoi une fusée accélère-t-elle de plus en plus, à poussée égale ?|elle s’allège en brûlant son carburant|elle devient plus lourde|la Terre la pousse|le vent se lève|La même poussée agit sur une masse de plus en plus petite.
`;

export default { ce1, ce2, cm1, cm2, '6e': sixieme };
