// Run "node make-sw.js" after changing any file: it writes sw.js with a fingerprint of every file, so installed games update themselves.
const fs = require('fs'), h = f => require('crypto').createHash('sha1').update(fs.readFileSync(f)).digest('hex').slice(0, 10);
const core = ['index.html', 'app.js', 'manifest.webmanifest', 'icon.svg', ...fs.readdirSync('app').filter(f => /^icon/.test(f)).map(f => 'app/' + f), ...fs.readdirSync('fonts').map(f => 'fonts/' + f), ...[...fs.readFileSync('index.html', 'utf8').matchAll(/<script src="([^"]+)"/g)].map(m => m[1]).filter(f => f !== 'app.js')];
const lang = { en: ['voices.js'], ja: ['ja-fonts.js', 'voices-ja.js'] }, F = Object.fromEntries([...core, ...lang.en, ...lang.ja].map(f => [f, h(f)]));
fs.writeFileSync('sw.js', `// written by make-sw.js
const F = ${JSON.stringify(F)}, CORE = ${JSON.stringify(core)}, LANG = ${JSON.stringify(lang)}, NAME = 'small-inconvenience', BASE = new URL('./', self.location).href, key = f => BASE + f + '?' + F[f];
// a file is only kept when it is exactly the one this version was made with
const same = async (r, f) => r.ok && !r.redirected && [...new Uint8Array(await crypto.subtle.digest('SHA-1', await r.clone().arrayBuffer()))].map(x => x.toString(16).padStart(2, '0')).join('').startsWith(F[f]);
const old = async (c, f) => (await c.keys()).filter(k => k.url.startsWith(BASE + f + '?') && k.url !== key(f));
const get = async (f, must) => {
  const c = await caches.open(NAME), k = key(f), had = await c.match(k); if (had) return had; let r = null;
  for (const [u, cache] of [[BASE + f, 'no-cache'], [k, 'reload']]) { r = await fetch(u, { cache }).catch(() => null); if (r && await same(r, f)) { const copy = r.clone(); await c.put(k, copy).then(async () => { for (const o of await old(c, f)) await c.delete(o); }).catch(e => { if (must) throw e; }); return r; } }
  if (must) throw Error(f); const o = (await old(c, f))[0]; return o && await c.match(o) || r || Response.error();
};
self.addEventListener('install', e => { self.skipWaiting(); e.waitUntil(Promise.all(CORE.map(f => get(f, true)))); });
// old voices stay until the new ones have arrived, so an update never leaves you without sound
self.addEventListener('activate', e => e.waitUntil((async () => { const c = await caches.open(NAME), ok = new Set(Object.keys(F).map(key)), late = Object.values(LANG).flat(); for (const k of await c.keys()) if (!ok.has(k.url) && !late.some(f => k.url.startsWith(BASE + f + '?'))) await c.delete(k); await self.clients.claim(); })()));
self.addEventListener('message', e => { const { keep, all } = e.data || {}; if (!LANG[keep]) return; e.waitUntil((async () => { let state = 'ready'; try { for (const f of [...CORE, ...LANG[keep], ...(all ? Object.values(LANG).flat() : [])]) await get(f, true); } catch { state = 'later'; } e.source?.postMessage({ offline: state }); })()); });
self.addEventListener('fetch', e => { const u = new URL(e.request.url); if (e.request.method !== 'GET' || !u.href.startsWith(BASE)) return; const f = u.href.slice(BASE.length).split(/[?#]/)[0] || 'index.html'; if (F[f]) e.respondWith(get(f)); });
`); console.log('sw.js', Object.keys(F).length, 'files');
