// Only for the pages.dev test address, never for the live site.
// pages.dev answers a request for part of a recording with the whole file. Safari insists on the part
// it asked for, so this worker cuts it out. languagerush.com already answers correctly by itself.
addEventListener('install', () => skipWaiting());
addEventListener('activate', e => e.waitUntil(clients.claim()));
addEventListener('fetch', e => {
  const {url, headers} = e.request, range = /^bytes=(\d+)-(\d*)$/.exec(headers.get('range') || '');
  if (!range || !new URL(url).pathname.endsWith('.mp3')) return;
  e.respondWith((async () => {
    const whole = await fetch(url);
    if (whole.status !== 200) return whole;
    const data = await whole.arrayBuffer(), size = data.byteLength, from = +range[1];
    if (from >= size) return new Response(null, {status: 416, headers: {'Content-Range': 'bytes */' + size}});
    const to = Math.min(range[2] ? +range[2] : size - 1, size - 1), part = data.slice(from, to + 1);
    return new Response(part, {status: 206, headers: {'Content-Type': 'audio/mpeg', 'Accept-Ranges': 'bytes',
      'Content-Length': String(part.byteLength), 'Content-Range': `bytes ${from}-${to}/${size}`}});
  })());
});
