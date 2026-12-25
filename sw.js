// 画面のプログラムを端末に控えて、すぐ起動できるようにする（ノートやDropboxとの通信は扱わない）
const V = 'kanran-941893c39980';
addEventListener('install', e => { skipWaiting(); e.waitUntil(caches.open(V).then(c => c.addAll(['./', 'app.js', 'style.css', 'manifest.webmanifest', 'icon-192.png', 'icon-512.png'].map(u => new Request(u, { cache: 'reload' }))))); });
addEventListener('activate', e => e.waitUntil(caches.keys().then(k => Promise.all(k.filter(x => x.startsWith('kanran-') && x !== V).map(x => caches.delete(x)))).then(() => clients.claim())));
addEventListener('fetch', e => { const u = new URL(e.request.url); if (e.request.method !== 'GET' || u.origin !== location.origin) return; e.respondWith(caches.open(V).then(c => c.match(e.request, { ignoreSearch: true })).then(r => r || fetch(e.request))); });
