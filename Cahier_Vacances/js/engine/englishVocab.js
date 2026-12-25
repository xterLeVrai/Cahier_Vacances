/** Imagier anglais : mot anglais, traduction, image. */
const theme = (name, icon, list) => ({ name, icon, words: list.split('|').map((w) => w.split(';')) });

export const VOCAB = [
  theme('Animals', '🐾', 'dog;chien;🐶|cat;chat;🐱|horse;cheval;🐴|cow;vache;🐮|pig;cochon;🐷|sheep;mouton;🐑|hen;poule;🐔|duck;canard;🦆|rabbit;lapin;🐰|fish;poisson;🐟|bird;oiseau;🐦|mouse;souris;🐭'),
  theme('Food', '🍎', 'apple;pomme;🍎|banana;banane;🍌|strawberry;fraise;🍓|bread;pain;🍞|cheese;fromage;🧀|egg;œuf;🥚|carrot;carotte;🥕|milk;lait;🥛|water;eau;💧|cake;gâteau;🍰|rice;riz;🍚|ice cream;glace;🍦'),
  theme('School', '🎒', 'book;livre;📕|pen;stylo;🖊️|pencil;crayon;✏️|ruler;règle;📏|bag;sac;🎒|chair;chaise;🪑|scissors;ciseaux;✂️|computer;ordinateur;💻'),
  theme('Colours', '🎨', 'red;rouge;🟥|blue;bleu;🟦|green;vert;🟩|yellow;jaune;🟨|orange;orange;🟧|purple;violet;🟪|black;noir;⬛|white;blanc;⬜|brown;marron;🟫'),
  theme('Weather', '⛅', 'sun;soleil;☀️|rain;pluie;🌧️|snow;neige;❄️|wind;vent;💨|cloud;nuage;☁️|rainbow;arc-en-ciel;🌈|storm;orage;⛈️'),
  theme('Body', '🧍', 'head;tête;🙂|eye;œil;👁️|ear;oreille;👂|nose;nez;👃|mouth;bouche;👄|hand;main;✋|foot;pied;🦶|tooth;dent;🦷'),
  theme('Transport', '🚲', 'bike;vélo;🚲|car;voiture;🚗|bus;bus;🚌|train;train;🚆|plane;avion;✈️|boat;bateau;⛵'),
  theme('Numbers', '🔢', 'one;un;1️⃣|two;deux;2️⃣|three;trois;3️⃣|four;quatre;4️⃣|five;cinq;5️⃣|six;six;6️⃣|seven;sept;7️⃣|eight;huit;8️⃣|nine;neuf;9️⃣|ten;dix;🔟')
];
