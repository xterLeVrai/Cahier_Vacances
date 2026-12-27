/** CE1 : questions rédigées une à une. Une ligne = question|bonne réponse|mauvaise|mauvaise|mauvaise. */
import { toolbox, qcm } from './tools.js';

const SANTE = `Pourquoi faut-il boire de l’eau quand on fait du sport ?|pour remplacer l’eau perdue en transpirant|pour courir sans respirer|pour grandir en une heure|pour ne plus jamais dormir
Quelle boisson est la meilleure pour la soif ?|l’eau|le soda|le sirop très sucré|la limonade
Combien de fois par jour doit-on au moins se brosser les dents ?|deux fois|une fois par semaine|une fois par mois|jamais
Qu’est-ce qui peut donner des caries ?|manger souvent des sucreries|boire de l’eau|manger des carottes|se brosser les dents
Qui est le spécialiste qui soigne les dents ?|le dentiste|l’opticien|le facteur|le boulanger
Quel est le repas du matin ?|le petit déjeuner|le dîner|le goûter|le déjeuner
Quel est le repas de l’après-midi des enfants ?|le goûter|le petit déjeuner|le dîner|le réveillon
Pourquoi est-il important de bien dormir ?|pour que le corps se repose et grandisse|pour user son oreiller|pour avoir plus faim la nuit|pour rester fatigué
Que vaut-il mieux faire avant de dormir ?|lire une histoire au calme|regarder une tablette très tard|courir dans la maison|boire un soda
Comment protéger sa peau au soleil ?|avec un chapeau, un tee-shirt et de la crème solaire|en restant en plein soleil à midi|en mettant de l’huile de cuisine|en fermant les yeux
Avec quoi protège-t-on ses yeux d’un soleil fort ?|des lunettes de soleil|une écharpe|des gants|des bottes
Que ne faut-il jamais regarder en face ?|le soleil|un arbre|la lune|un livre
Pourquoi faut-il aérer sa chambre ?|pour renouveler l’air|pour faire entrer la nuit|pour chauffer le lit|pour ranger les jouets
Qu’est-ce qui permet de se laver les mains correctement ?|de l’eau et du savon, en frottant bien|un peu d’eau sur un seul doigt|une serviette sèche seulement|souffler dessus
Quand doit-on se laver les mains ?|après avoir joué dehors|seulement le jour de son anniversaire|jamais avant de manger|une fois par an
Que fait le cœur quand on court ?|il bat plus vite|il s’arrête|il bat plus lentement|il change de place
Que fait la respiration pendant une course ?|elle s’accélère|elle s’arrête|elle devient très lente|elle ne change jamais
À quoi sert l’échauffement ?|à préparer le corps à l’effort|à se reposer après la course|à avoir très froid|à manger plus vite
Que fait-on à la fin d’une séance de sport ?|on revient au calme et on boit|on saute sur les bancs|on garde ses habits mouillés toute la journée|on repart en sprint sans boire
Tu te fais mal pendant un jeu. Que fais-tu ?|je m’arrête et je préviens un adulte|je continue en serrant les dents toute la journée|je le cache|je saute sur la jambe qui fait mal
Qui peut t’examiner quand tu es malade ?|le médecin|le maçon|le libraire|le pêcheur
Qu’est-ce qu’un vaccin ?|une protection contre certaines maladies|un bonbon|un jeu de société|un sport d’hiver
Peut-on prendre un médicament tout seul ?|non, seulement avec un adulte|oui, s’il a une jolie couleur|oui, quand on s’ennuie|oui, si un copain en prend
Quel vêtement porte-t-on pour faire du sport ?|une tenue souple et des baskets|un costume et des sabots|un manteau très lourd|des chaussons
Que met-on en vélo pour protéger sa tête ?|un casque|un bonnet de bain|une casquette en papier|une écharpe
Pourquoi porte-t-on un gilet de couleur vive à vélo le soir ?|pour être bien vu|pour aller plus vite|pour avoir moins faim|pour freiner
Où traverse-t-on la rue ?|sur le passage piéton, après avoir regardé|entre deux voitures garées|en courant sans regarder|au milieu d’un virage
Que signifie le petit bonhomme rouge au feu ?|j’attends avant de traverser|je traverse vite|je fais demi-tour chez moi|je m’assois sur la route
Où joue-t-on au ballon sans danger ?|dans un parc ou une cour|sur la route|sur un parking plein de voitures|près des rails
Avant de nager, que faut-il avoir ?|un adulte qui surveille|un gros repas dans le ventre|ses chaussures|un cartable
Quel aliment est riche en calcium pour les os ?|le fromage|le bonbon|le soda|le miel
Quel aliment donne de l’énergie pour longtemps ?|les pâtes|la sucette|le bonbon|le chewing-gum
Combien de fruits et légumes conseille-t-on par jour ?|au moins cinq portions|une seule par semaine|aucune|cinquante
Que peut-on manger au goûter pour rester en forme ?|un fruit et un morceau de pain|un paquet entier de bonbons|trois sodas|une assiette de frites
Bouger chaque jour, est-ce important ?|oui, pour le cœur et les muscles|non, jamais|seulement pour les adultes|seulement le dimanche
Que fait-on d’un aliment qui sent mauvais ou qui est abîmé ?|on le montre à un adulte et on ne le mange pas|on le goûte quand même|on le cache dans son cartable|on le donne à un copain
Que fait-on avant de manger une pomme cueillie ?|on la lave|on la frotte par terre|on la met au soleil une semaine|on la peint
Quel aliment faut-il garder au réfrigérateur ?|le yaourt|les pâtes sèches|le riz sec|le sel
Quand as-tu faim et besoin de manger ?|quand mon ventre me le signale, aux heures des repas|toutes les cinq minutes|seulement en pleine nuit|jamais de la journée
Manger devant un écran, est-ce une bonne habitude ?|non, on fait moins attention à ce que l’on mange|oui, toujours|oui, surtout dans le noir|oui, pour mieux dormir
Que porte-t-on sur le dos sans se faire mal ?|un cartable avec seulement ce qui est utile|un sac rempli de pierres|trois cartables à la fois|une chaise
Comment s’asseoir pour écrire ?|le dos droit et les pieds au sol|couché sur la table|debout sur la chaise|la tête à l’envers
Que faut-il faire quand on a très longtemps regardé un écran ?|faire une pause et bouger|se rapprocher de l’écran|éteindre la lumière et continuer|frotter fort ses yeux
Qu’est-ce qui peut abîmer les oreilles ?|un son très fort|un chuchotement|le chant d’un oiseau au loin|le silence
En cas de fièvre, que fais-tu ?|je préviens un adulte|je cours dans la cour|je prends un médicament seul|je ne dis rien
Tu te coupes légèrement. Quelle est la première chose à faire ?|prévenir un adulte et nettoyer à l’eau|frotter avec de la terre|souffler dessus et l’oublier|la cacher sous ta manche sale
Tu te brûles un doigt. Que fait-on ?|on le passe sous l’eau tempérée et on prévient un adulte|on met du beurre|on le met près du feu|on souffle et on ne dit rien
Que fait-on si quelqu’un ne bouge plus et ne répond pas ?|on appelle vite un adulte ou les secours|on le secoue très fort|on s’en va|on lui donne à boire
Pourquoi se couvrir la bouche quand on tousse ?|pour ne pas transmettre les microbes|pour chanter mieux|pour avoir plus chaud|pour ne pas entendre
Que sont les microbes ?|de très petits êtres, dont certains rendent malade|des insectes géants|des cailloux|des vitamines en boîte
Que fait-on d’un mouchoir utilisé ?|on le jette à la poubelle|on le prête|on le garde sur la table|on le laisse par terre
Pourquoi changer de vêtements après le sport ?|pour ne pas garder des habits mouillés de sueur|pour courir plus longtemps|pour avoir plus soif|pour grandir
Dans un jeu d’équipe, que fait-on ?|on respecte les règles et les autres|on pousse pour gagner|on garde toujours le ballon|on abandonne ses coéquipiers
Que doit-on porter en bateau ?|un gilet de sauvetage|un manteau en laine très lourd|des bottes remplies d’eau|des gants de ski
Où se baigne-t-on à la plage ?|dans la zone surveillée|n’importe où, seul|près des bateaux à moteur|la nuit sans adulte
Que signifie un drapeau rouge sur la plage ?|baignade interdite|baignade conseillée|vente de glaces|concours de châteaux`;

const SCIENCES = `De quoi une plante a-t-elle besoin pour pousser ?|d’eau et de lumière|de bonbons et de bruit|de sable sec et d’obscurité|de sel et de froid
Qu’est-ce qui sort en premier d’une graine qui germe ?|une petite racine|une grosse fleur|un fruit mûr|une branche avec des nids
Quelle partie de la plante puise l’eau dans la terre ?|la racine|la fleur|le fruit|le pétale
Quelle partie de la fleur peut devenir un fruit avec ses graines ?|le cœur de la fleur, avec le pistil|la racine|l’écorce|la feuille
Qu’est-ce qui est vivant ?|un escargot|un caillou|une chaise|une cuillère
Qu’est-ce qui n’est pas vivant ?|un robot|un chêne|une fourmi|un champignon
Que fait un être vivant au cours de sa vie ?|il naît, grandit et meurt|il reste toujours pareil|il rouille|il fond au soleil
Quel animal pond des œufs ?|la tortue|le chat|la vache|le cheval
Quel animal allaite son petit ?|la jument|la poule|la grenouille|la truite
Que devient la chenille ?|un papillon|un escargot|un ver de terre|une araignée
Que devient le têtard ?|une grenouille|un poisson rouge|un lézard|un canard
Combien de pattes a un insecte ?|six|quatre|huit|deux
Combien de pattes a une araignée ?|huit|six|quatre|dix
Comment respire un poisson ?|avec des branchies|avec des poumons seulement|avec ses écailles|avec sa queue
Quel sens utilise-t-on pour écouter un oiseau ?|l’ouïe|la vue|le goût|le toucher
Quel organe permet de sentir une odeur ?|le nez|l’oreille|l’œil|le coude
Quel sens permet de savoir si un objet est rugueux ?|le toucher|l’ouïe|la vue seulement|l’odorat
Comment appelle-t-on l’endroit où le bras se plie ?|le coude|le genou|la cheville|la hanche
Comment appelle-t-on l’endroit où la jambe se plie ?|le genou|le coude|le poignet|l’épaule
Quelle articulation relie la main au bras ?|le poignet|la cheville|la hanche|le genou
Vers quel âge les dents de lait commencent-elles à tomber ?|vers 6 ans|à la naissance|à 30 ans|jamais
À quoi sert une boussole ?|à trouver le nord|à mesurer la température|à peser un objet|à écouter la radio
Avec quel instrument mesure-t-on la température ?|un thermomètre|une règle|une balance|un sablier
À quelle température l’eau pure gèle-t-elle ?|0 degré|100 degrés|37 degrés|50 degrés
Qu’est-ce qui fait tourner une éolienne ?|le vent|la pluie|la nuit|le sable
Qu’est-ce qui peut faire tourner la roue d’un moulin à eau ?|l’eau qui coule|la neige immobile|le silence|la lumière d’une bougie
Que faut-il pour qu’une ampoule de lampe de poche s’allume ?|une pile dans un circuit fermé|un verre d’eau|une graine|un aimant seul
Que fait un interrupteur ouvert ?|la lampe reste éteinte|la lampe brille plus fort|la pile grossit|le fil chauffe l’eau
Quel objet un aimant attire-t-il ?|un trombone en fer|une gomme|une feuille de papier|un verre
Quel objet un aimant n’attire-t-il pas ?|une règle en plastique|un clou en fer|une punaise en acier|une vis en fer
Quel objet flotte sur l’eau ?|un bouchon de liège|un caillou|une clé|un clou
Quel objet coule dans l’eau ?|une pièce de monnaie|un ballon gonflé|un bouchon de liège|une plume
Quelle matière laisse voir à travers elle ?|le verre transparent|le bois|le métal|le carton
Quelle matière est obtenue à partir du bois ?|le papier|le verre|le plastique|l’acier
D’où vient la laine ?|du mouton|d’un arbre|d’une roche|d’un poisson
D’où vient le lait que l’on boit le plus souvent ?|de la vache|de la poule|de l’abeille|du mouton à laine seulement
Qui fabrique le miel ?|l’abeille|la mouche|la fourmi|le papillon
Que jette-t-on dans le bac de recyclage ?|une bouteille en plastique vide|un reste de purée|un mouchoir sale|un pansement
Que peut-on mettre au compost ?|des épluchures de légumes|une pile|une canette|un jouet cassé
Où rapporte-t-on les piles usées ?|dans un bac de collecte des piles|dans le compost|dans la rivière|dans le bac à papier
Comment économiser l’eau ?|en fermant le robinet pendant le brossage des dents|en laissant couler l’eau|en prenant deux bains par jour|en arrosant le trottoir
Que voit-on dans le ciel pendant la nuit ?|des étoiles|un arc-en-ciel à midi|le Soleil au plus haut|son ombre à midi
Quelle est l’étoile la plus proche de la Terre ?|le Soleil|l’étoile Polaire|la Lune|Mars
Autour de quoi la Terre tourne-t-elle ?|autour du Soleil|autour de la Lune|autour de Mars|autour d’un nuage
Quelle planète habitons-nous ?|la Terre|Mars|Vénus|Jupiter
En combien de temps la Terre fait-elle un tour sur elle-même ?|un jour|une semaine|un mois|une heure
Où le Soleil semble-t-il se lever ?|à l’est|à l’ouest|au nord|sous la maison
Quelle saison vient après l’hiver ?|le printemps|l’automne|l’été|encore l’hiver
En quelle saison beaucoup d’arbres perdent-ils leurs feuilles ?|en automne|au printemps|en été|jamais
Qu’est-ce qui forme les nuages ?|de toutes petites gouttes d’eau|du coton|de la fumée de gâteau|du sel
Que faut-il pour voir un arc-en-ciel ?|du soleil et de la pluie|la nuit noire|du brouillard dans une cave|de la neige sans lumière
Qu’est-ce qui produit une ombre ?|un objet qui arrête la lumière|le silence|une odeur|un courant d’air
Que fait un levier ?|il aide à soulever un objet lourd|il donne de la lumière|il mesure la chaleur|il filtre l’eau
Quel objet possède des engrenages ?|une bicyclette|une assiette|un coussin|une éponge`;

const ARTS = `Quelles sont les trois couleurs primaires en peinture ?|le rouge, le jaune et le bleu|le vert, l’orange et le violet|le noir, le blanc et le gris|le rose, le marron et le beige
Que fait-on pour éclaircir une couleur ?|on ajoute du blanc|on ajoute du noir|on ajoute du sable|on attend la nuit
Que fait-on pour foncer une couleur ?|on ajoute du noir|on ajoute du blanc|on ajoute beaucoup d’eau|on souffle dessus
Que se passe-t-il quand on ajoute beaucoup d’eau à la gouache ?|la couleur devient plus claire et transparente|la couleur devient noire|la peinture durcit comme la pierre|la couleur disparaît du pot
Comment appelle-t-on le lieu où l’on expose des œuvres ?|un musée|une gare|une piscine|une boulangerie
Au musée, que fait-on avec les œuvres ?|on les regarde sans les toucher|on les gratte|on dessine dessus|on les emporte
Comment s’appelle l’endroit où un artiste travaille ?|un atelier|un stade|une étable|un garage à vélos
Comment appelle-t-on le bord qui entoure un tableau ?|le cadre|le chevalet|la palette|le socle
Sur quoi pose-t-on souvent une statue ?|un socle|un chevalet|une palette|un cadre
Dans quoi un artiste peintre tend-il souvent sa peinture ?|sur une toile|sur un nuage|dans un moule à gâteau|sur une vitre de train
Quel matériau le potier utilise-t-il ?|l’argile|le coton|le verre pilé|la laine
Que fait-on à l’argile pour la durcir ?|on la cuit dans un four|on la met dans l’eau|on la met au soleil une minute|on la plie
Qu’est-ce qu’un pochoir ?|une forme découpée pour reproduire un motif|un gros pinceau|une sorte de colle|un tableau très ancien
Qu’est-ce qu’une empreinte ?|la trace laissée par un objet qu’on appuie|un dessin fait avec une règle|une photo de vacances|un cadre doré
Quel trait fait un cercle ?|une ligne courbe fermée|une ligne droite|une ligne brisée ouverte|des points alignés
Comment est une ligne brisée ?|faite de segments droits qui changent de direction|toute ronde|en forme de vague douce|invisible
Comment appelle-t-on des motifs répétés en bande pour décorer ?|une frise|un portrait|une statue|un masque
Qu’est-ce qu’un motif ?|un dessin que l’on peut répéter|la signature du musée|un pot de peinture|une gomme
Où un peintre signe-t-il souvent son tableau ?|dans un coin|sur le mur du musée|sur son chapeau|sur le sol
Qu’est-ce que le premier plan d’une image ?|ce qui paraît le plus près de nous|ce qui est au fond|le cadre|le titre
Dans un dessin, comment montrer qu’un arbre est loin ?|en le dessinant plus petit|en le dessinant plus grand|en l’écrivant|en le coloriant en dernier
Qu’est-ce qu’une couleur chaude évoque souvent ?|le feu et le soleil|la glace et la neige|la nuit froide|l’eau profonde
Qui invente et raconte une histoire avec des vignettes et des bulles ?|l’auteur de bandes dessinées|le potier|le sculpteur|l’architecte
Dans une bande dessinée, où écrit-on les paroles ?|dans les bulles|sous le cadre du musée|au dos de la couverture|sur le socle
Comment appelle-t-on une case d’une bande dessinée ?|une vignette|une fresque|une palette|une toile
Qu’est-ce qu’un spectacle de marionnettes ?|des personnages que l’on fait bouger|une exposition de cailloux|un concours de course|un tableau immobile
Qui dirige les acteurs d’un film ou d’une pièce ?|le metteur en scène|le spectateur|le gardien|l’ouvreur
Comment s’appelle l’endroit où les comédiens jouent ?|la scène|les coulisses du fond seulement|le guichet|le parking
Que fait le public à la fin d’un spectacle apprécié ?|il applaudit|il siffle le plus fort possible|il s’endort|il jette son manteau
Quelle tour métallique célèbre se trouve à Paris ?|la tour Eiffel|la tour de Pise|Big Ben|le phare d’Alexandrie
Dans quel musée de Paris peut-on voir La Joconde ?|le Louvre|le musée Grévin|la Cité des sciences|le musée de l’Air
Comment appelle-t-on une très ancienne peinture faite sur la paroi d’une grotte ?|une peinture rupestre|une photographie|une affiche|un vitrail
Dans quelle grotte célèbre de France voit-on des animaux peints il y a très longtemps ?|la grotte de Lascaux|la tour Eiffel|le château de Versailles|le pont d’Avignon
Où voit-on souvent des vitraux ?|dans une église ou une cathédrale|dans une piscine|dans un tunnel|sous un pont
Quel art consiste à plier du papier pour créer des formes ?|l’origami|la sculpture sur pierre|la poterie|la gravure sur bois
Comment appelle-t-on une œuvre faite pour bouger avec l’air ?|un mobile|un socle|une fresque|une estampe
Qu’utilise-t-on pour faire un tracé droit dans un dessin géométrique ?|une règle|une éponge|un doigt mouillé|une ficelle en boule
Comment appelle-t-on les couleurs comme le bleu et le vert ?|des couleurs froides|des couleurs chaudes|des couleurs transparentes|des couleurs primaires seulement
Que peut-on faire avec des objets récupérés en arts plastiques ?|créer une nouvelle œuvre|rien du tout|seulement les casser|les cacher au musée
Comment observer un tableau ?|en regardant les couleurs, les formes et les personnages|en fermant les yeux|en le touchant avec les doigts|en lisant seulement le prix`;

const EMC = `Qu’est-ce qu’une règle de la classe ?|une règle qui aide à vivre ensemble|une punition au hasard|un jeu réservé au plus fort|un secret
À quoi sert le règlement de l’école ?|à protéger chacun et à organiser la vie commune|à empêcher d’apprendre|à décorer le couloir|à choisir les vêtements du maître
Que veut dire « la liberté » ?|pouvoir choisir en respectant les autres|faire tout ce qu’on veut sans règle|prendre les affaires des autres|ne jamais écouter
Que veut dire « l’égalité » ?|avoir les mêmes droits|avoir la même taille|porter les mêmes habits|aimer les mêmes jeux
Que veut dire « la fraternité » ?|s’entraider comme dans une grande famille|n’avoir que des frères|rester chacun dans son coin|se disputer
Une fille veut jouer au football. A-t-elle le droit ?|oui, les filles et les garçons ont les mêmes droits|non, c’est réservé aux garçons|seulement le lundi|seulement si elle ne marque pas
Qu’est-ce que la politesse ?|des mots et des gestes de respect|une façon de crier|un sport|une punition
Quel mot dit-on pour demander quelque chose ?|s’il te plaît|tant pis|dépêche-toi|donne
Que dit-on quand on reçoit un cadeau ?|merci|encore|c’est tout|bof
Se moquer souvent d’un camarade pour lui faire du mal, c’est…|du harcèlement, il faut en parler à un adulte|un jeu normal|une preuve d’amitié|un droit
Tu vois qu’un élève est souvent embêté. Que fais-tu ?|j’en parle à un adulte|je regarde en riant|je fais comme les autres|je garde le silence pour toujours
Comment choisit-on un délégué de classe ?|par un vote|par une course|au plus grand|à celui qui crie
Qu’est-ce que voter ?|donner son choix|courir très vite|effacer le tableau|dessiner un drapeau
Qui dirige la commune ?|le maire avec le conseil municipal|le boulanger|le facteur|le directeur du cirque
De quel pays la Marseillaise est-elle l’hymne ?|la France|l’Espagne|l’Italie|la Belgique
Quelle figure de femme représente la République ?|Marianne|la Joconde|Cendrillon|Blanche-Neige
Qu’est-ce qu’un bien commun ?|une chose qui sert à tous et dont on prend soin|un objet caché dans sa poche|un cadeau personnel|un jouet cassé
Quel est un devoir de l’élève ?|respecter les autres et le matériel|choisir seul les règles de tous|dormir en classe|interrompre tout le monde
Que faire si tu n’as pas compris la consigne ?|lever la main et demander|copier en cachette|déchirer sa feuille|crier
Que faire après une dispute ?|se parler calmement pour trouver une solution|se venger|ne plus jamais parler à personne|cacher les affaires de l’autre
Comment appelle-t-on ce que l’on ressent, comme la joie ou la peur ?|une émotion|un outil|une saison|un nombre
Ton ami pleure. Comment se sent-il probablement ?|triste|ravi|fier|amusé
La différence entre les personnes, c’est…|une richesse à respecter|une raison de se moquer|un danger à fuir|une faute
Dans un débat en classe, que fait-on avant de parler ?|on demande la parole et on écoute|on coupe la parole|on tape des pieds|on se lève et on crie
Qui a le droit d’être respecté à l’école ?|tout le monde, enfants et adultes|seulement les plus grands|seulement les meilleurs élèves|personne
Que signifie « être responsable » ?|assumer ce que l’on fait et tenir ses engagements|toujours accuser les autres|ne jamais rien faire|commander tout le monde`;

const MUSIQUE = `Que fait-on avant de chanter en chorale ?|on échauffe sa voix|on crie très fort|on boude|on se bouche le nez
Quand le chef lève les mains, que font les chanteurs ?|ils se préparent à commencer|ils sortent de la salle|ils s’endorment|ils parlent entre eux
Que veut dire chanter en canon ?|commencer la même chanson les uns après les autres|chanter très fort dans un tube|chanter sans paroles|chanter seul la nuit
Quelle chanson chante-t-on souvent en canon ?|Frère Jacques|la sonnerie du réveil|le bruit de la pluie|la table de multiplication
Qu’est-ce qu’un rythme ?|une suite de sons longs et courts|la couleur d’un instrument|le prix d’un billet|le nom du chanteur
Avec quoi peut-on faire des percussions corporelles ?|en frappant des mains et des pieds|en fermant les yeux|en retenant son souffle|en dormant
Quel instrument fait partie de ton corps ?|la voix|le piano|la harpe|le tambour
Si la musique accélère, le tempo devient…|plus rapide|plus lent|plus grave|silencieux
Si le son devient de plus en plus fort, la musique…|augmente de volume|s’arrête|devient plus lente|change de chanteur
Combien y a-t-il de noms de notes dans la gamme ?|sept|trois|douze mille|deux
Combien de lignes a une portée ?|cinq|deux|dix|sept
Qu’est-ce qu’un métronome ?|un appareil qui bat la mesure|un instrument à vent|une chanson ancienne|un micro
À quoi sert un micro ?|à capter la voix pour l’amplifier|à couper le son|à écrire les notes|à accorder les chaises
Comment appelle-t-on les mots d’une chanson ?|les paroles|les notes|les touches|les cordes
Quel instrument a des touches noires et blanches ?|le piano|la flûte à bec|le tambour|le triangle
Dans un orchestre, qui tient souvent une baguette pour diriger ?|le chef d’orchestre|le public|l’ouvreur|le pianiste
Le triangle est un instrument de quelle famille ?|les percussions|les cordes|les vents|les claviers
Les maracas, comment en joue-t-on ?|en les secouant|en soufflant dedans|en frottant un archet|en appuyant sur des touches
Pendant qu’on écoute un concert, on…|reste attentif et silencieux|parle très fort|joue au ballon|couvre la musique en chantant autre chose
Une chanson qui célèbre un pays s’appelle…|un hymne|une berceuse|une comptine|une devinette
Que peut-on faire pour mémoriser une chanson ?|la répéter par petits morceaux|ne jamais l’écouter|la chanter à l’envers|se boucher les oreilles
Comment tient-on une flûte à bec ?|à deux mains, les doigts sur les trous|sous le menton avec un archet|entre les genoux|avec deux baguettes`;

const make = (subject, text, seed) => {
  const t = toolbox(seed);
  return text.split('\n').map((line, i) => {
    const [question, good, ...wrong] = line.split('|');
    return { ...qcm(t, question, good, wrong, `La bonne réponse : ${good}.`), subject, difficulty: ['facile', 'moyen', 'difficile'][i % 3] };
  });
};

export function quizExercises() {
  return [
    ...make('sante', SANTE, 1201), ...make('sciences_hg', SCIENCES, 1301), ...make('arts', ARTS, 1401),
    ...make('emc', EMC, 1501), ...make('musique', MUSIQUE, 1601)
  ];
}
