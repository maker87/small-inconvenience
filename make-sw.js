// Run "node make-sw.js" after changing any file: it writes sw.js with a fingerprint of every file, so installed games update themselves.
const fs = require('fs'), h = f => require('crypto').createHash('sha1').update(fs.readFileSync(f)).digest('hex').slice(0, 10);
const core = ['index.html', 'app.js', 'manifest.webmanifest', 'icon.svg', ...fs.readdirSync('app').filter(f => /^icon/.test(f)).map(f => 'app/' + f), ...fs.readdirSync('fonts').map(f => 'fonts/' + f), ...[...fs.readFileSync('index.html', 'utf8').matchAll(/<script src="([^"]+)"/g)].map(m => m[1]).filter(f => f !== 'app.js')];
const lang = { en: ['voices.js'], ja: ['ja-fonts.js', 'voices-ja.js'] }, F = Object.fromEntries([...core, ...lang.en, ...lang.ja].map(f => [f, h(f)]));
fs.writeFileSync('sw.js', `// written by make-sw.js
const F = ${JSON.stringify(F)}, CORE = ${JSON.stringify(core)}, LANG = ${JSON.stringify(lang)}, NAME = 'small-inconvenience', BASE = new URL('./', self.location).href, key = f => BASE + f + '?' + F[f];
const get = async f => { const c = await caches.open(NAME), k = key(f), had = await c.match(k); if (had) return had; const r = await fetch(k, { cache: 'reload' }); if (r.ok && !r.redirected) await c.put(k, r.clone()); return r; };
const need = async f => { const r = await get(f); if (!r.ok) throw Error(f); };
self.addEventListener('install', e => { self.skipWaiting(); e.waitUntil(Promise.all(CORE.map(need))); });
self.addEventListener('activate', e => e.waitUntil((async () => { const c = await caches.open(NAME), ok = new Set(Object.keys(F).map(key)); for (const k of await c.keys()) if (!ok.has(k.url)) await c.delete(k); await self.clients.claim(); })()));
self.addEventListener('message', e => { const k = e.data?.keep, l = k === 'all' ? Object.values(LANG).flat() : LANG[k]; if (l) e.waitUntil((async () => { for (const f of l) await get(f).catch(() => { }); })()); });
self.addEventListener('fetch', e => { const u = new URL(e.request.url); if (e.request.method !== 'GET' || !u.href.startsWith(BASE)) return; const f = u.href.slice(BASE.length).split(/[?#]/)[0] || 'index.html'; if (F[f]) e.respondWith(get(f).catch(() => caches.match(key(f))).then(r => r || Response.error())); });
`); console.log('sw.js', Object.keys(F).length, 'files');
