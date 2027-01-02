// Hra uložená v zařízení (jen GitHub Pages). Co se jednou stáhlo, se příště vezme odsud, takže další spuštění skoro nic
// nestahuje a už navštívené mapy jdou i bez internetu. Data mají v adrese otisk obsahu (?v=), takže nikdy nejsou stará;
// stránka se bere uložená jen tehdy, když se nezměnil version.txt. Jiné hry na stejné adrese (oaza/) nechává být.
const DATA = 'rally2-data', HRA = 'rally2-hra', KOREN = new URL('./', self.location).pathname;
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', (e) => e.waitUntil(self.clients.claim()));

async function data(req, u, e) {
  const c = await caches.open(DATA).catch(() => null); if (!c) return fetch(req);
  const m = await c.match(u.href).catch(() => null); if (m) return m;
  const r = await fetch(u.href);
  if (r.ok) { const k = r.clone(); e.waitUntil((async () => {
    await c.put(u.href, k);
    for (const q of await c.keys()) { const w = new URL(q.url); if (w.pathname === u.pathname && w.search !== u.search) await c.delete(q); }   // stará podoba téhož souboru
  })().catch(() => {})); }
  return r;
}
// číslo nejnovější verze; bez internetu nebo při pomalé odpovědi null
function verze() {
  return Promise.race([fetch(KOREN + 'version.txt?t=' + Date.now(), { cache: 'no-store' }).then((r) => (r.ok ? r.text() : '')).then((t) => t.trim() || null).catch(() => null), new Promise((ok) => setTimeout(ok, 2500, null))]);
}
async function stranka(req, u, e) {
  const c = await caches.open(HRA).catch(() => null); if (!c) return fetch(req);
  const klic = KOREN + ((u.pathname.match(/(ostrov|brutal)\.html$/) || ['index.html'])[0]), m = await c.match(klic).catch(() => null);
  const v = await verze();
  if (m && (!v || m.headers.get('x-verze') === v)) return m;
  try {
    const r = await fetch(klic + (v ? '?b=' + v : ''), { cache: 'no-cache' }); if (!r.ok) return m || r;
    const k = r.clone();
    e.waitUntil((async () => { const t = await k.text(), s = (t.match(/__BUILD = '([^']+)'/) || [])[1]; if (s) await c.put(klic, new Response(t, { headers: { 'Content-Type': 'text/html; charset=utf-8', 'x-verze': s } })); })().catch(() => {}));
    return r;
  } catch (x) { if (m) return m; throw x; }
}
self.addEventListener('fetch', (e) => {
  const u = new URL(e.request.url); if (e.request.method !== 'GET' || u.origin !== self.location.origin || !u.pathname.startsWith(KOREN)) return;
  const p = u.pathname.slice(KOREN.length);
  if (/^data\/[^/]+\.js$/.test(p) && u.searchParams.has('v')) { u.searchParams.delete('p'); e.respondWith(data(e.request, u, e)); }
  else if (e.request.mode === 'navigate' && (p === '' || p === 'index.html' || p === 'ostrov.html' || p === 'brutal.html')) e.respondWith(stranka(e.request, u, e));
  else if (/^(icon-[\w-]+\.png|(manifest|ostrov|brutal)\.webmanifest)$/.test(p)) e.respondWith(fetch(e.request).then((r) => { if (r.ok) { const k = r.clone(); e.waitUntil(caches.open(HRA).then((c) => c.put(u.pathname, k)).catch(() => {})); } return r; }).catch(async (x) => { const m = await caches.match(u.pathname); if (m) return m; throw x; }));
});
// co se stáhlo dřív, než tenhle soubor začal běžet (první spuštění): vezme se z mezipaměti prohlížeče
self.addEventListener('message', (e) => { const l = e.data && e.data.uloz; if (!Array.isArray(l)) return; e.waitUntil((async () => {
  const c = await caches.open(DATA);
  for (const a of l) { const u = new URL(a, self.location); if (u.origin !== self.location.origin || !u.pathname.startsWith(KOREN + 'data/') || !u.searchParams.has('v')) continue; u.searchParams.delete('p'); if (!(await c.match(u.href))) await c.add(u.href).catch(() => {}); }
})().catch(() => {})); });
