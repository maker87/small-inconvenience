// Everything that makes the website behave like an installed app. The game itself does not need this file.
(() => {
  const apk = /SmallInconvenienceApp/.test(navigator.userAgent), inApp = apk || matchMedia('(display-mode: standalone),(display-mode: fullscreen)').matches || navigator.standalone === true, ios = /iPad|iPhone|iPod/.test(navigator.userAgent) || navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1;
  if (apk) document.documentElement.classList.add('apk'); if (inApp) document.documentElement.classList.add('app');
  let reg = null; const sw = navigator.serviceWorker, keep = all => sw?.ready.then(r => r.active?.postMessage({ keep: all ? 'all' : document.documentElement.lang })).catch(() => { });
  if (sw && isSecureContext && !apk) addEventListener('load', () => { sw.register('sw.js', { updateViaCache: 'none' }).then(r => { reg = r; r.update().catch(() => { }); setTimeout(() => keep(inApp), 2500); }).catch(() => { }); });
  for (const b of document.querySelectorAll('.lang button')) b.addEventListener('click', () => setTimeout(keep, 1500, inApp));
  let offer = null; const btn = document.querySelector('#inst'), show = () => { btn.hidden = inApp || !(offer || ios); };
  addEventListener('beforeinstallprompt', e => { e.preventDefault(); offer = e; show(); }); addEventListener('appinstalled', () => { offer = null; btn.hidden = true; keep(true); }); show();
  btn.onclick = async () => {
    if (offer) { const o = offer; offer = null; o.prompt(); const r = await o.userChoice.catch(() => null); if (r?.outcome === 'accepted') keep(true); show(); return; }
    jiko.ask({ whole: 1, who: 'Install the app', lines: ['1. Tap the Share button in your browser. If you cannot see it, look in the menu.', '2. Choose "Add to Home Screen".', '3. Open the game from its new icon.'], opts: ['Close'] });
  };
  // quiet when you switch away, and awake while you play
  let lock = null; const awake = async () => { if (inApp && !lock && !document.hidden) try { lock = await navigator.wakeLock?.request('screen') || null; lock?.addEventListener('release', () => lock = null); } catch { } };
  document.addEventListener('visibilitychange', () => { const A = jiko.AC; if (A) (document.hidden ? A.suspend() : A.resume()).catch(() => { }); if (!document.hidden) reg?.update().catch(() => { }); awake(); }); addEventListener('pointerdown', () => { awake(); const A = jiko.AC; if (A && A.state !== 'running') A.resume().catch(() => { }); });
})();
