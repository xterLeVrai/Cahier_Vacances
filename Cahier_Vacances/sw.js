const CACHE_NAME = 'cap-rentree-v46';

const ASSETS_TO_CACHE = [
  './',
  './index.html',
  './demarche.html',
  './mentions.html',
  './js/ui/homeStudio.js',
  './css/pages.css',
  './css/fonts.css',
  './css/access.css',
  './js/ui/access.js',
  './js/ui/accessState.js',
  ...['fredoka-500', 'fredoka-600', 'fredoka-700', 'nunito-500', 'nunito-600', 'nunito-700', 'nunito-800', 'opendyslexic-400', 'opendyslexic-700'].map((f) => `./assets/fonts/${f}.woff2`),
  './manifest.json',
  './assets/icons/favicon.svg',
  './assets/icons/icon-192.png',
  './assets/icons/icon-512.png',
  './assets/icons/apple-touch-icon.png',
  './js/storage/driveBackup.js',
  './js/ui/modalBackup.js',
  './js/engine/programme.js',
  './js/engine/bank/donnees.js',
  './js/engine/bank/experts.js',
  './js/storage/sanitize.js',
  './js/engine/lessonMatch.js',
  './js/engine/lessons/experts.js',
  './js/engine/poemTimes.js',
  './js/ui/modes.js',
  './js/engine/bank/plus/index.js',
  './js/engine/bank/plus/ce1.js',
  './js/engine/ce1/index.js',
  './js/engine/ce1/tools.js',
  './js/engine/ce1/francais.js',
  './js/engine/ce1/maths.js',
  './js/engine/ce1/monde.js',
  './js/engine/ce1/quiz.js',
  './js/engine/lessons/ce1.js',
  './js/engine/bank/plus/ce2.js',
  './js/engine/bank/plus/cm1.js',
  './js/engine/bank/plus/cm2.js',
  './js/engine/bank/plus/sixieme.js',
  './js/engine/bank/plus/outils.js',
  './js/engine/doublons.js',
  './js/engine/doublonsListe.js',
  './js/engine/bank/plus/ce2b.js',
  './js/engine/bank/plus/cm1b.js',
  './js/engine/bank/plus/cm2b.js',
  './js/engine/bank/plus/sixiemeb.js',
  './js/engine/puzzleModes.js',
  './js/ui/puzzleGames.js',
  './js/engine/lessons.js',
  './js/engine/lessons/sixieme.js',
  './js/engine/sixieme/index.js',
  './js/engine/sixieme/maths.js',
  './js/engine/sixieme/bank.js',
  './js/engine/geometryAdvanced.js',
  './js/engine/lessons/ce2.js',
  './js/engine/lessons/cm1.js',
  './js/engine/lessons/cm2.js',
  './js/engine/lessons/ateliers.js',
  './js/ui/lessonView.js',
  './js/ui/lessonFigures.js',
  './js/engine/histoireGeo.js',
  './css/explore.css',
  './js/engine/manips.js',
  './js/ui/manipGames.js',
  './js/engine/mapData.js',
  './js/engine/countries.js',
  './js/ui/flags.js',
  ...'ad ae af ag al am ao ar at au az ba bb bd be bf bg bh bi bj bn bo br bs bt bw by bz ca cd cf cg ch ci cl cm cn co cr cu cv cy cz de dj dk dm do dz ec ee eg er es et fi fj fm fr ga gb gd ge gh gm gn gq gr gt gw gy hn hr ht hu id ie il in iq ir is it jm jo jp ke kg kh ki km kn kp kr kw kz la lb lc li lk lr ls lt lu lv ly ma mc md me mg mh mk ml mm mn mr mt mu mv mw mx my mz na ne ng ni nl no np nr nz om pa pe pg ph pk pl ps pt pw py qa ro rs ru rw sa sb sc sd se sg si sk sl sm sn so sr ss st sv sy sz td tg th tj tl tm tn to tr tt tv tz ua ug us uy uz va vc ve vn vu ws ye za zm zw'.split(' ').map((c) => './assets/flags/' + c + '.png'),
  './js/engine/poemTexts.js',
  './js/ui/discoverKit.js',
  './js/ui/screenMaps.js',
  './js/ui/screenPoetry.js',
  './js/ui/screenLab.js',
  './js/ui/geoLab.js',
  './js/engine/geoShapes.js',
  './js/engine/geometry.js',
  './css/variables.css',
  './css/layout.css',
  './css/components.css',
  './css/quests.css',
  './css/game.css',
  './css/notebook.css',
  './css/opening.css',
  './css/finale.css',
  './js/ui/sessionFinale.js',
  './css/magic.css',
  './css/scene.css',
  './data/ce2.json',
  './data/cm1.json',
  './data/cm2.json',
  './js/app.js',
  './js/engine/newSubjects.js',
  './js/engine/englishVocab.js',
  './js/ui/newGames.js',
  './js/ui/music.js',
  './js/ui/english.js',
  './js/storage/saveManager.js',
  './js/engine/bank/index.js',

  './js/engine/bank/calcul.js',

  './js/engine/bank/francais.js',

  './js/engine/bank/sciences.js',

  './js/engine/bank/anglais.js',

  './js/engine/bank/emc.js',

  './js/engine/bank/musique.js',

  './js/engine/bank/arts.js',

  './js/engine/bank/sante.js',

  './js/engine/bank/nature.js',

  './js/engine/dataLoader.js',
  './js/engine/validators.js',
  './js/engine/quizEngine.js',
  './js/engine/levelEngine.js',
  './js/engine/rewardsEngine.js',
  './js/engine/questEngine.js',
  './js/engine/catalog.js',
  './js/ui/mascotArt.js',
  './js/engine/shopEngine.js',
  './js/ui/mascotRenderer.js',
  './js/ui/screenHome.js',
  './js/ui/screenHub.js',
  './js/ui/screenLevels.js',
  './js/ui/screenGame.js',
  './js/ui/screenSummary.js',
  './js/ui/screenTrophies.js',
  './js/ui/screenQuests.js',
  './js/ui/modalParent.js',
  './js/ui/notebookDecor.js',
  './js/ui/notebookTransition.js',
  './js/ui/exerciseNewTypes.js',
  './js/ui/studentModal.js',
  './js/ui/themeManager.js',
  './js/ui/soundManager.js',
  './js/ui/fx.js',
  './js/ui/worlds.js',
  './js/ui/miniGames.js',
  './js/engine/generators.js',
  './js/engine/bonusBank.js',
  './js/engine/dynamicQuestions.js',
  './js/ui/companion.js',
  './js/engine/corpus.js',
  './js/ui/speech.js',
  './js/engine/extraFacts.js',
  './js/engine/garden.js',
  './js/ui/screenGarden.js',
  './js/ui/parentReport.js',
  ...['bell', 'flute', 'guitar', 'piano', 'violin'].flatMap((i) => ['C4', 'D4', 'E4', 'F4', 'G4', 'A4', 'B4', 'C5', 'D5'].map((n) => `./assets/sounds/${i}/${n}.mp3`)),
  './assets/sounds/drum/C3.mp3',
  ...'albatros allee automne boheme ciel cigale corbeau demain grenouille lievre lionrat mirabeau printemps raisins saadi saltimbanques semailles sensation'.split(' ').map((p) => `./assets/sounds/poemes/${p}.mp3`),
  ...'animals dog cat horse cow pig sheep hen duck rabbit fish bird mouse food apple banana strawberry bread cheese egg carrot milk water cake rice ice-cream school book pen pencil ruler bag chair scissors computer colours red blue green yellow orange purple black white brown weather sun rain snow wind cloud rainbow storm body head eye ear nose mouth hand foot tooth transport bike car bus train plane boat numbers one two three four five six seven eight nine ten'
    .split(' ').map((w) => `./assets/sounds/en/${w}.mp3`)
];

const isSound = (url) => url.includes('/sounds/');

self.addEventListener('install', (event) => {
  event.waitUntil((async () => {
    const cache = await caches.open(CACHE_NAME);
    // Indispensable : sans ces fichiers, l'application ne démarre pas hors ligne
    await cache.addAll(ASSETS_TO_CACHE.filter((url) => !isSound(url)));
    // Les sons : repris de l'ancienne version si possible, un échec ne bloque rien
    await Promise.allSettled(ASSETS_TO_CACHE.filter(isSound).map(async (url) => {
      const old = await caches.match(url);
      return old ? cache.put(url, old) : cache.add(url);
    }));
  })());
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k)))
    )
  );
  self.clients.claim();
});

// Réseau d'abord ; après 3 secondes sans réponse, la copie en cache prend le relais
self.addEventListener('fetch', (event) => {
  if (event.request.method !== 'GET') return;
  const network = fetch(event.request).then(async (response) => {
    if (response && response.status === 200 && response.type === 'basic') {
      const cache = await caches.open(CACHE_NAME);
      await cache.put(event.request, response.clone());
    }
    return response;
  });
  event.waitUntil(network.catch(() => {}));
  event.respondWith((async () => {
    // Une page ouverte avec des paramètres (?…) doit aussi s'ouvrir hors ligne
    const cached = await caches.match(event.request, { ignoreSearch: event.request.mode === 'navigate' });
    if (!cached) return network;
    const slow = new Promise((resolve) => setTimeout(() => resolve(cached), 3000));
    return Promise.race([network.catch(() => cached), slow]);
  })());
});
