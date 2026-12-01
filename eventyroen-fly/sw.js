// Eventyrøen service worker (v0.15): the game is installed on the home screen from its own web address and then works
// without a network. Only used when the page is opened directly (never inside the Claude artifact frame).
// 27401f4a0c93 is stamped by build.mjs from the built files, so a new build replaces the cache.
const VERSION = '27401f4a0c93';
const CACHE = 'eventyrfly-' + VERSION;
const FILES = ['./', 'index.html', 'game.js', 'voice.json', 'voice.mp3', 'voice-quests.json', 'voice-quests.mp3', 'manifest.webmanifest', 'icon-192.png', 'icon-512.png'];

self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(FILES)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', (e) => {
  e.waitUntil(caches.keys().then((keys) => Promise.all(keys.filter((k) => k.startsWith('eventyrfly-') && k !== CACHE).map((k) => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', (e) => {
  const req = e.request;
  if (req.method !== 'GET' || new URL(req.url).origin !== self.location.origin) return;
  e.respondWith(caches.match(req, { ignoreSearch: true }).then((hit) => hit || fetch(req)));
});
