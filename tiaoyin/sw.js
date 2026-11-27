/* 离线缓存：学生第一次打开时，把页面、模型和声音都存进手机，以后没网也能打开。
   改了任何文件以后，把下面的 VERSION 改一个新名字（比如加个日期），学生下次联网打开就会换成新版。 */
const VERSION = 'tiaoyin-2026-11-27c';
const FILES = [
  './', './index.html', './tiaoyin.js', './three.min.js', './GLTFLoader.js', './voice.m4a',
  './models/ecorche.glb', './models/diaphragm.glb', './models/skin.glb', './models/teeth.glb',
  './manifest.webmanifest', './icon-192.png', './icon-512.png',
];

self.addEventListener('install', function (e) {
  e.waitUntil(caches.open(VERSION).then(function (c) { return c.addAll(FILES); }).then(function () { return self.skipWaiting(); }));
});

self.addEventListener('activate', function (e) {
  e.waitUntil(caches.keys().then(function (keys) {
    return Promise.all(keys.filter(function (k) { return k !== VERSION; }).map(function (k) { return caches.delete(k); }));
  }).then(function () { return self.clients.claim(); }));
});

/* 手机浏览器放声音时只要文件的一段（Range 请求）。缓存里存的是整份，这里切出要的那一段。 */
function partial(req, res) {
  return res.arrayBuffer().then(function (buf) {
    const m = /bytes=(\d*)-(\d*)/.exec(req.headers.get('range') || '');
    const start = m && m[1] ? parseInt(m[1], 10) : 0;
    const end = m && m[2] ? Math.min(parseInt(m[2], 10), buf.byteLength - 1) : buf.byteLength - 1;
    return new Response(buf.slice(start, end + 1), {
      status: 206,
      headers: {
        'Content-Type': res.headers.get('Content-Type') || 'audio/mp4',
        'Content-Range': 'bytes ' + start + '-' + end + '/' + buf.byteLength,
        'Content-Length': String(end - start + 1),
        'Accept-Ranges': 'bytes',
      },
    });
  });
}

/* 先用手机里存的，同时在后台联网取一份新的放回去；没网时就只用存的。 */
self.addEventListener('fetch', function (e) {
  const req = e.request;
  if (req.method !== 'GET' || new URL(req.url).origin !== self.location.origin) return;
  e.respondWith(caches.open(VERSION).then(function (cache) {
    return cache.match(req, { ignoreSearch: true }).then(function (hit) {
      if (!hit && req.mode === 'navigate') return cache.match('./index.html');
      return hit;
    }).then(function (hit) {
      const net = fetch(req).then(function (res) {
        if (res && res.status === 200 && !req.headers.has('range')) cache.put(req, res.clone());
        return res;
      });
      if (hit) {
        net.catch(function () {});
        return req.headers.has('range') ? partial(req, hit) : hit;
      }
      return net;
    });
  }));
});
