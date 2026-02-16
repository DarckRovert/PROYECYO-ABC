const CACHE_NAME = 'clase-abc-v1';
const ASSETS_TO_CACHE = [
    '/',
    '/index.html',
    '/aula.html',
    '/styles.css',
    '/recursos/logo de la academia abc.png',
    '/recursos/willy_opt.png'
];

// Install Event
self.addEventListener('install', (event) => {
    event.waitUntil(
        caches.open(CACHE_NAME)
            .then((cache) => {
                return cache.addAll(ASSETS_TO_CACHE);
            })
    );
});

// Fetch Event
self.addEventListener('fetch', (event) => {
    event.respondWith(
        caches.match(event.request)
            .then((response) => {
                return response || fetch(event.request);
            })
    );
});
