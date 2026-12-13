const CACHE_NAME = 'study-platform-v1';
const CORE_ASSETS = [
  './',
  './index.html',
  './chinese.html',
  './chi_dictation.html',
  './english.html',
  './eng_dictation.html',
  './math.html',
  './gs.html',
  './manifest.json',
  './shared/ui.css',
  './shared/workbook-common.css',
  './shared/workbook-utils.js',
  './shared/registry.js',
  './shared/loader.js',
  './shared/scope-switcher.js',
  './shared/storage.js',
  './shared/ui.js',
  './shared/tts.js',
  './data/registry.js'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(CORE_ASSETS).catch(() => {}))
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

self.addEventListener('fetch', (event) => {
  if (event.request.method !== 'GET') return;
  const url = new URL(event.request.url);
  if (url.origin !== self.location.origin) return;
  if (url.pathname.endsWith('/qa_check.html') || url.pathname === '/qa_check.html') return;

  event.respondWith(
    fetch(event.request)
      .then((response) => {
        if (response && response.status === 200) {
          const clone = response.clone();
          caches.open(CACHE_NAME).then((cache) => cache.put(event.request, clone));
        }
        return response;
      })
      .catch(() => caches.match(event.request))
  );
});
