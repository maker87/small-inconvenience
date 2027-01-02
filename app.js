// Everything that makes the website behave like an installed app. The game itself does not need this file.
(() => {
  const apk = /SmallInconvenienceApp/.test(navigator.userAgent), inApp = apk || matchMedia('(display-mode: standalone),(display-mode: fullscreen)').matches || navigator.standalone === true, ios = /iPad|iPhone|iPod/.test(navigator.userAgent) || navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1;
  if (apk) document.documentElement.classList.add('apk'); if (inApp) document.documentElement.classList.add('app');
  let reg = null; const sw = !apk && isSecureContext ? navigator.serviceWorker : null, note = document.querySelector('#off');
  // the whole game is saved on your device, both languages, the first time you visit. On a data saver, only the language you play in
  const tell = t => { note.textContent = t; note.hidden = !t; }, keep = () => sw?.ready.then(r => r.active?.postMessage({ keep: document.documentElement.lang === 'ja' ? 'ja' : 'en', all: !navigator.connection?.saveData })).catch(() => { });
  sw?.addEventListener('message', e => { const s = e.data?.offline; if (s === 'ready') { tell('Ready to play offline'); navigator.storage?.persist?.().catch(() => { }); } else if (s) tell(''); });
  sw?.addEventListener('controllerchange', () => setTimeout(keep, 500)); addEventListener('online', () => keep());
  if (sw) addEventListener('load', () => { if (navigator.onLine) tell('Saving the game for offline play'); sw.register('sw.js', { updateViaCache: 'none' }).then(r => { reg = r; r.update().catch(() => { }); setTimeout(keep, 2500); }).catch(() => tell('')); });
  for (const b of document.querySelectorAll('.lang button')) b.addEventListener('click', () => setTimeout(keep, 1500));
  // the Download button: the right version for whatever you are holding
  let offer = null; const btn = document.querySelector('#inst'), droid = /Android/.test(navigator.userAgent), STEPS = ['1. Open this page in Safari and tap the Share button. If you cannot see it, look in the menu.', '2. Choose "Add to Home Screen".', '3. Open the game from its new icon.'];
  btn.hidden = inApp; addEventListener('beforeinstallprompt', e => { e.preventDefault(); offer = e; }); addEventListener('appinstalled', () => { offer = null; keep(); });
  const say = (who, lines, opts = ['Close']) => jiko.ask({ whole: 1, who, lines, opts }), get = f => { const a = document.createElement('a'); a.href = 'download/' + f; a.download = f; document.body.append(a); a.click(); a.remove(); };
  const DO = {
    'Android app': () => { get('small-inconvenience.apk'); return say('Your download has started', droid ? ['1. Open the file when it is finished.', '2. If your phone asks, allow your browser to install apps.', '3. Tap Install.'] : ['Send the file to an Android phone and open it there.']); },
    'iPhone or iPad': () => say('iPhone or iPad', STEPS),
    'Computer': () => { get('small-inconvenience-offline.html'); return say('Your download has started', ['Open the file when it is finished. It plays in your browser.']); },
    'Add to Home Screen': async () => { const o = offer; offer = null; o.prompt(); const r = await o.userChoice.catch(() => null); if (r?.outcome === 'accepted') keep(); }
  };
  btn.onclick = async () => { if (!navigator.onLine) return say('You are offline', ['You can play here now. Connect to the internet to download another copy.']); if (ios) return DO['iPhone or iPad'](); const l = droid ? ['Android app', ...(offer ? ['Add to Home Screen'] : [])] : ['Computer', 'Android app', 'iPhone or iPad'], i = await say('Download the game', ['It plays with no internet.'], [...l, 'Not now']); DO[l[i]]?.(); };
  // anonymous counts for the website only: visits, games started, time on screen and how many are playing now. No cookie, no id
  if (/^(main\.)?d2nwnnxks01px5\.amplifyapp\.com$/.test(location.hostname) && !navigator.webdriver && navigator.sendBeacon) {
    const send = (event, seconds) => { try { navigator.sendBeacon('https://fcah42f7qomcmd5i6zn2r6nivm0gazsf.lambda-url.us-east-1.on.aws/', JSON.stringify({ site: 'small-inconvenience', event, seconds })); } catch { } };
    let playing = false, touched = 0, minute = 0, since = document.hidden ? 0 : Date.now();
    const ping = () => { const t = Date.now(), m = Math.floor(t / 60000); if (playing && !document.hidden && m !== minute && t - touched < 300000) { minute = m; send('playing'); } };
    const pause = () => { const s = since ? Math.round((Date.now() - since) / 1000) : 0; since = 0; if (s > 0) send('time', s); }, back = () => { since ||= Date.now(); ping(); };
    send('visit'); setInterval(ping, 5000);
    for (const e of ['pointerdown', 'pointermove', 'keydown']) addEventListener(e, () => { touched = Date.now(); }, { capture: true, passive: true });
    for (const b of document.querySelectorAll('#go,#cont')) b.addEventListener('click', () => { touched = Date.now(); if (!playing) { playing = true; send('start'); } ping(); });
    document.addEventListener('visibilitychange', () => document.hidden ? pause() : back()); addEventListener('pagehide', pause); addEventListener('pageshow', e => { if (e.persisted) back(); });
  }
  // quiet when you switch away, and awake while you play
  let lock = null; const awake = async () => { if (inApp && !lock && !document.hidden) try { lock = await navigator.wakeLock?.request('screen') || null; lock?.addEventListener('release', () => lock = null); } catch { } };
  document.addEventListener('visibilitychange', () => { const A = jiko.AC; if (A) (document.hidden ? A.suspend() : A.resume()).catch(() => { }); if (!document.hidden) reg?.update().catch(() => { }); awake(); }); addEventListener('pointerdown', () => { awake(); const A = jiko.AC; if (A && A.state !== 'running') A.resume().catch(() => { }); });
})();
