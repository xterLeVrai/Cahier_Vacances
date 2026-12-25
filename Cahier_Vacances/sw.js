const CACHE_NAME = 'cap-rentree-v18';

const ASSETS_TO_CACHE = [
  './',
  './index.html',
  './manifest.json',
  './assets/icons/favicon.svg',
  './css/variables.css',
  './css/layout.css',
  './css/components.css',
  './css/quests.css',
  './css/game.css',
  './css/notebook.css',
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
  './js/engine/dataLoader.js',
  './js/engine/validators.js',
  './js/engine/quizEngine.js',
  './js/engine/levelEngine.js',
  './js/engine/rewardsEngine.js',
  './js/engine/questEngine.js',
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
  './js/ui/speech.js'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(ASSETS_TO_CACHE))
  );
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

// Stratégie Network-First : toujours à jour en ligne, et fonctionne hors-ligne via le cache
self.addEventListener('fetch', (event) => {
  if (event.request.method !== 'GET') return;
  event.respondWith(
    fetch(event.request)
      .then((response) => {
        if (response && response.status === 200 && response.type === 'basic') {
          const clone = response.clone();
          caches.open(CACHE_NAME).then((cache) => cache.put(event.request, clone));
        }
        return response;
      })
      .catch(() => caches.match(event.request))
  );
});
