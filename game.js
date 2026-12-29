{
const $ = s => document.querySelector(s), V3 = THREE.Vector3, pick = a => a[Math.random() * a.length | 0];
const cash = n => '$' + n.toLocaleString('en-US'), calm = matchMedia('(prefers-reduced-motion:reduce)').matches;
const shuffle = a => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = Math.random() * (i + 1) | 0; [a[i], a[j]] = [a[j], a[i]]; } return a; };
const BASE = CASES.filter(c => !c.job), START = 80, MOVES = 15, PER = 3, DAYS = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'], TIMES = ['morning', 'afternoon', 'evening'];

/* ---------- state ---------- */
let S = null, soft = false, cmp = null, tear = 0;
const glitch = v => { tear = Math.max(tear, soft ? v * .5 : v); };
// Haunted homes: always one unnatural death, one suicide and one home whose killer is still free, and one or two more. In every home one neighbour is not telling the truth.
const liarFor = (c, t) => { const used = LEADS[c.id].link[t].flat(); return pick([0, 1, 2].filter(i => !used.includes('p' + i))); };
const fresh = () => { const j = ['super', 'self'].map(k => pick(BASE.filter(c => c.kind === k)).id); j.push(pick(Object.keys(HUNT))); for (let i = Math.random() < .5 ? 1 : 2; i--;) { const o = BASE.filter(c => !j.includes(c.id)), h = o.filter(c => c.kind === 'homi'); j.push(pick(h.length && Math.random() < .65 ? h : o).id); } const truth = {}, liar = {};
  for (const c of CASES) { const t = truth[c.id] = j.includes(c.id) ? 'j' : 'c'; liar[c.id] = liarFor(c, t); }
  return { v: 2, truth, liar, order: shuffle(BASE.map(c => c.id)), lived: S?.lived || [], used: 0, cash: START, solved: {}, kit: {}, belief: {}, notes: {}, done: {}, out: {}, live: null }; };
const TIP = 3, survived = () => (S.lived || []).length; // homes where you lasted every night. Nobody takes a report from you before the third
const save = () => { try { S ? localStorage.setItem('jikoCA2', JSON.stringify(S)) : localStorage.removeItem('jikoCA2'); } catch { } };
const C = id => CASES.find(c => c.id === id), side = c => S.truth[c.id], other = t => t === 'j' ? 'c' : 'j';
const deposit = r => Math.round(r * .05 / 5) * 5;
const pickT = (a, t) => a[t === 'j' ? 3 : 4];
const isLie = (c, k) => k === 'p' + S.liar[c.id] || k === 's' + STORY[c.id].flip[side(c)];
const said = (c, k) => { const t = isLie(c, k) ? other(side(c)) : side(c), a = k[0] === 'p' ? c.people[k[1]] : c.props[k[1]]; return a[t]; };
const note = (c, src, text, k) => { const n = S.notes[c.id] ||= []; let x = n.find(x => x.text === text); if (!x) n.push(x = { src, text, k, m: 0 }); save(); return x; };
const has = (c, k) => (S.notes[c.id] || []).some(n => n.k === k);
const keyOf = (c, text) => (S.notes[c.id] || []).find(n => n.text === text)?.k;
// what a note is worth when you put it on the agent's desk. A lie or a false lead is worth nothing.
const worth = (c, n) => isLie(c, n.k) ? 0 : n.link || /^[fo]/.test(n.k) ? 3 : /^[uhqsy]/.test(n.k) ? 2 : /^[wp]/.test(n.k) ? 1 : 0;
const MK = ['Not sure', 'Worse', 'Small', 'Nothing'];
async function judge(n, o) { const i = await ask({ ...o, tri: 1, opts: [MK[3], MK[2], MK[1], MK[0]] }); n.m = [3, 2, 1, 0][i]; save(); }
const sideOf = (c, k) => isLie(c, k) ? other(side(c)) : side(c);
/* a close look at the thing itself. Returns a function that puts you back where you stood. */
let up = null;
function frameUp() { const w = innerWidth, h = innerHeight, tall = w < h, t = Math.tan(cam.fov * Math.PI / 360), d = Math.max(.76 / (tall ? .44 : .6) / 2 / t, (tall ? .98 : 1.1) / 2 / t / (w / h)); cam.position.set(calm ? .06 : .06 + Math.sin(performance.now() / 1700) * .02, .03 + (calm ? 0 : Math.sin(performance.now() / 1100) * .008), d); cam.rotation.set(-.03 / d, .06 / d, 0); cam.setViewOffset(w, h, 0, h * (tall ? .16 : .17), w, h); cam.updateMatrixWorld(); }
function closeUp(g, dark) {
  if (!g || up) return () => { }; const o = { scene, mode, x: R.toneMappingExposure, ti: torch.intensity, f: cam.fov, p: cam.position.clone(), q: cam.rotation.clone() }; scene = new THREE.Scene(); scene.background = new THREE.Color('#0b0a08'); scene.add(g, cam); mode = 'look'; up = g; torch.intensity = 0; R.toneMappingExposure = dark ? .8 : .95; cam.fov = 40; $('#pts').hidden = true; $('#cap').textContent = ''; $('#hud').classList.add('up'); frameUp(); glitch(.35);
  return () => { if (up !== g) return; up = null; g.traverse(m => { m.geometry?.dispose(); if (m.material) { if (!m.userData.shared) m.material.map?.dispose(); m.material.dispose(); } if (m.shadow?.map) { m.shadow.map.dispose(); m.shadow.map = null; } }); scene = o.scene; scene.add(cam); cam.clearViewOffset(); cam.fov = o.f; cam.position.copy(o.p); cam.rotation.copy(o.q); cam.updateProjectionMatrix(); mode = o.mode; torch.intensity = o.ti; R.toneMappingExposure = o.x; $('#pts').hidden = false; $('#hud').classList.remove('up'); };
}
const snap = (id, k, j) => shot(['up', id, k, j].join(), 240, 170, () => { const b = closeUp(Look.get(id, k, j)); const w = innerWidth / innerHeight; cam.clearViewOffset(); cam.position.set(.04, .02, 1.16); cam.rotation.set(0, .03, 0); cam.aspect = 240 / 170; cam.updateProjectionMatrix(); snap.b = b; });
const others = c => Object.keys(S.done[c.id] || {}).filter(k => /^(p\d|f\d|o|agent|watch)$/.test(k)).length;
const looked = c => Object.keys(S.done[c.id]?.seen || {}).length >= 3;
const ready = c => looked(c) && others(c) >= 2, count = (c, m) => (S.notes[c.id] || []).filter(n => n.m === m).length;

/* ---------- sound ---------- */
let AC, master, muted = false, nbuf;
const Snd = {
  init() { if (AC) { AC.resume(); return; } try { AC = new AudioContext(); } catch { return; }
    master = AC.createGain(); master.gain.value = muted ? 0 : .8; master.connect(AC.destination);
    nbuf = AC.createBuffer(1, AC.sampleRate * 2, AC.sampleRate); const d = nbuf.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
    this.hum = this.loop(110, .8, 0); this.dread = this.loop(1500, 1.5, 0); this.radio = this.loop(3400, .4, 0); this.wind = this.loop(340, .7, 0); this.dr = [41, 43.5, 61.7].map(f => { const o = AC.createOscillator(), g = AC.createGain(); o.frequency.value = f; g.gain.value = 0; o.connect(g).connect(master); o.start(); return g; });
    const rb = AC.createBuffer(2, AC.sampleRate * 2.6, AC.sampleRate); for (let c = 0; c < 2; c++) { const q = rb.getChannelData(c); for (let i = 0; i < q.length; i++) q[i] = (Math.random() * 2 - 1) * (1 - i / q.length) ** 3; } this.room = AC.createConvolver(); this.room.buffer = rb; const rg = AC.createGain(); rg.gain.value = .5; this.room.connect(rg).connect(master); },
  drone(v) { this.dr?.forEach(g => g.gain.setTargetAtTime(v, AC.currentTime, 1.5)); },
  under() { const p = Math.random() - .5; for (let i = 0; i < 4; i++) this.n(700 + Math.random() * 500, .16, .35, i * .19, 3, p); this.n(90, .3, .7, .2, 2, p); },
  loop(f, q, v) { const s = AC.createBufferSource(), b = AC.createBiquadFilter(), g = AC.createGain(); s.buffer = nbuf; s.loop = true; b.type = 'bandpass'; b.frequency.value = f; b.Q.value = q; g.gain.value = v; s.connect(b).connect(g).connect(master); s.start(); return { s, b, g, set(x, t = .3) { g.gain.setTargetAtTime(x, AC.currentTime, t); }, stop() { this.set(0, .05); setTimeout(() => s.stop(), 400); } }; },
  n(f, d, v, at = 0, q = 1, pan = 0) { if (!AC) return; const t = AC.currentTime + at, s = AC.createBufferSource(), b = AC.createBiquadFilter(), g = AC.createGain(), p = AC.createStereoPanner(); s.buffer = nbuf; b.type = 'bandpass'; b.frequency.value = f; b.Q.value = q; p.pan.value = pan; g.gain.setValueAtTime(v, t); g.gain.exponentialRampToValueAtTime(.0001, t + d); s.connect(b).connect(g).connect(p).connect(this.out || master); s.start(t, Math.random()); s.stop(t + d); },
  o(f, d, v, at = 0, type = 'sine', to) { if (!AC) return; const t = AC.currentTime + at, s = AC.createOscillator(), g = AC.createGain(); s.type = type; s.frequency.setValueAtTime(f, t); if (to) s.frequency.exponentialRampToValueAtTime(to, t + d); g.gain.setValueAtTime(.0001, t); g.gain.linearRampToValueAtTime(v, t + .02); g.gain.exponentialRampToValueAtTime(.0001, t + d); s.connect(g).connect(this.out || master); s.start(t); s.stop(t + d); },
  from(p, f) { if (!AC || !p) return f(); const dx = p.x - pos.x, dz = p.z - pos.z, d = Math.hypot(dx, dz), g = AC.createGain(), q = AC.createStereoPanner(), w = AC.createBiquadFilter(); g.gain.value = Math.min(1.5, 2.3 / (1 + d * .7)); q.pan.value = Math.max(-1, Math.min(1, (dx * Math.cos(yaw) - dz * Math.sin(yaw)) / Math.max(.6, d))); w.type = 'lowpass'; w.frequency.value = clear(pos.x, pos.z, p.x, p.z) ? 12000 : 1300; w.connect(g).connect(q).connect(master); this.out = w; try { f(); } finally { this.out = null; } setTimeout(() => q.disconnect(), 7000); },
  step() { this.n(170, .13, .35, 0, 1.2); }, creak() { this.o(190, .7, .05, 0, 'sawtooth', 120); this.o(233, .5, .03, .12, 'sawtooth', 150); },
  knock(n = 3, pan = 0) { for (let i = 0; i < n; i++) { this.n(150, .16, 1.8, i * .42, 3, pan); this.o(92, .12, .5, i * .42); } },
  walk() { const p = Math.random() * 2 - 1; for (let i = 0; i < 6; i++) this.n(105, .2, 1.1, i * .55, 2, p); },
  drip() { this.o(900, .09, .16, 0, 'sine', 1700); }, slide() { this.n(620, .55, .3, 0, .7); },
  train() { this.n(75, 4, 1.6, 0, .6); for (let i = 0; i < 9; i++) this.n(260, .09, .3, .6 + i * .3, 2); },
  ring() { for (let i = 0; i < 2; i++) { this.o(840, .42, .09, i * .55, 'square'); this.o(690, .42, .07, i * .55, 'square'); } },
  breath() { this.n(900, .9, .32, 0, .8); this.n(600, 1.2, .3, 1, .8); },
  sting() { const v = soft ? .25 : 1; [87, 92.5, 311, 330, 349].forEach(f => this.o(f, 1.5, .17 * v, 0, 'sawtooth', f * .93)); this.n(2200, .8, .55 * v, 0, .5); },
  sig: { maple() { Snd.o(1500, 2.3, .06, 0, 'sine', 2050); Snd.n(4200, 2.3, .06, 0, 6); }, quarry() { for (let i = 0; i < 4; i++) Snd.n(480 + i * 60, .42, .3, i * .5, 3, -.4); }, lakeshore() { for (let i = 0; i < 5; i++) Snd.n(1900, .05, .4, i * .17 + (i > 2 ? .4 : 0), 7, .3); },
    bakery() { Snd.n(190, .5, .6, 0, 2); for (let i = 0; i < 6; i++) Snd.n(1300, .04, .16, .6 + i * .11, 5); }, birch() { Snd.knock(3, -.8); }, cedar() { Snd.n(110, 1.6, .9, 0, 1.2); for (let i = 0; i < 5; i++) Snd.n(420, .12, .35, i * .3, 2); }, ferry() { Snd.n(2600, 1.3, .1, 0, .5); Voice.wall(); }, chapel() { for (const t of [0, 1.3]) for (const f of [392, 787, 1180, 1660]) Snd.o(f, 2.4, .07, t, 'sine', f * .997); }, beacon() { for (let i = 0; i < 3; i++) Snd.n(500, 1.1, .3, i * .85, .6, i - 1); }, aurora() { [659, 784, 740, 587, 659].forEach((f, i) => Snd.o(f, .42, .045, i * .4, 'sine', f * 1.01)); } },
  slam() { this.n(90, .5, 3, 0, .8); this.n(400, .16, 1.4, 0, 1); this.o(48, .5, .6); }, ding() { this.o(2100, .9, .12); this.o(3170, .6, .05); }, bell() { for (const f of [620, 1240, 1790]) this.o(f, 2.2, .12, 0, 'sine', f * .995); },
  whisper() { const p = Math.random() < .5 ? -.95 : .95; for (let i = 0; i < 9; i++) this.n(1500 + Math.random() * 2600, .09 + Math.random() * .12, .3, i * .13 + Math.random() * .05, 3, p); },
  run() { for (let i = 0; i < 9; i++) this.n(120, .13, 1.5, i * .15, 2, -1 + i * .22); }, scrape() { this.n(1100 + Math.random() * 900, .13, .22, 0, 2); }, thud() { this.n(140, .12, 1.3, 0, 2); this.o(80, .1, .3); },
  scream() { const v = soft ? .2 : 1; for (const f of [440, 466, 622, 933]) this.o(f * 1.5, 1.1, .12 * v, 0, 'sawtooth', f * .7); this.n(2800, 1, .7 * v, 0, .4); this.o(41, 1.6, .7 * v); },
  paper() { this.n(3200, .12, .14); }, ok() { this.o(523, .3, .09); this.o(784, .5, .07, .1); }
};

// one sound for each thing your hands do
const FX = { knock() { Snd.n(150, .16, 1.8, 0, 3); Snd.o(92, .12, .5); }, bell() { Snd.ding(); }, wave() { Snd.n(420, .2, .12); }, peel() { Snd.n(1500, .22, .5, 0, .8); Snd.n(500, .2, .3, .05, 1); }, pages() { Snd.n(3600, .14, .3, 0, .6); }, tin() { Snd.o(1330, .25, .08, 0, 'triangle'); Snd.o(2110, .16, .05, .02, 'triangle'); Snd.n(3000, .06, .2); }, door() { Snd.creak(); }, drawer() { Snd.n(380, .16, .8, 0, 1.4); Snd.o(1700, .06, .04, .06, 'triangle'); }, plank() { Snd.o(150, .28, .22, 0, 'sawtooth', 90); Snd.n(1900, .07, .9, .1, 1); }, cross() { Snd.n(2400, .1, .16); }, ash() { Snd.n(5200, .25, .16, 0, .5); }, chair() { Snd.creak(); Snd.n(200, .1, .7, .3, 2); }, cloth() { Snd.n(1500 + Math.random() * 900, .2, .2, 0, .9); }, lock() { Snd.n(2600, .04, .7, 0, 4); Snd.o(420, .05, .16, .05, 'square'); }, screw() { Snd.o(900 + Math.random() * 300, .2, .035, 0, 'sawtooth', 760); }, tap() { Snd.o(620, .25, .03, 0, 'sawtooth', 820); Snd.n(2600, .2, .16); }, dial() { for (let i = 0; i < 5; i++) Snd.n(2800, .025, .35, i * .05, 5); }, cup() { Snd.o(2350, .3, .05, 0, 'triangle'); }, candle() { Snd.n(4200, .35, .5, 0, .5); Snd.n(1800, .5, .2, .1, .5); }, salt() { Snd.n(7000, .3, .22, 0, .7); }, handbell() { Snd.bell(); }, wedge() { Snd.n(300, .15, 1, 0, 2); }, horn() { for (const f of [311, 370, 466]) Snd.o(f, 1.5, .2, 0, 'sawtooth', f * .99); }, binoc() { Snd.breath(); }, pen() { Snd.n(4600, .1, .2, 0, 2); }, phone() { Snd.n(1700, .05, .6, 0, 3); Snd.o(440, .7, .03, .1); Snd.o(350, .7, .03, .1); }, eye() { Snd.o(50, .16, .5); Snd.o(46, .2, .4, .24); }, breaker() { Snd.n(500, .07, 1.6, 0, 2); Snd.o(100, .3, .1, .03, 'square'); }, hammer() { Snd.n(1100, .08, 1.6, 0, 2); Snd.o(130, .1, .6); }, brush() { Snd.n(5200, .11, .2, 0, 1.5); }, pot() { Snd.o(980, .18, .035, 0, 'triangle'); Snd.n(500, .2, .2); }, box() { Snd.n(700, .18, .4, 0, .8); }, bulb() { Snd.o(1500, .08, .04, 0, 'triangle'); Snd.n(3400, .06, .14); }, torch() { Snd.n(3000, .03, .3, 0, 4); }, keys() { Snd.n(2400 + Math.random() * 900, .035, .7, 0, 3); }, reach() { Snd.n(800, .28, .16, 0, .8); }, push() { Snd.n(260, .22, .8, 0, 1.2); }, face() { Snd.o(50, .16, .5); Snd.o(46, .2, .4, .24); }, flowers() { Snd.n(3000, .2, .2, 0, .7); } };
/* ---------- voices: recorded lines, kept in voices.js ---------- */
const Voice = { clips: {}, now: null, run: 0, tag: '', key: q => { const k = vkey(q + Voice.tag); return JA.voices()?.[k] ? k : vkey(q); }, has: q => !!q && !!JA.voices()?.[Voice.key(q)],
  async clip(q) { const k = Voice.key(q), b = JA.voices()?.[k]; if (!b || !AC) return null; return this.clips[JA.on + k] ||= AC.decodeAudioData(Uint8Array.from(atob(b), c => c.charCodeAt(0)).buffer).catch(() => null); },
  stop() { this.run++; try { this.now?.stop(); } catch { } this.now = null; },
  async play(q, o = {}) { const run = this.run, buf = await this.clip(q); if (!buf || !AC || run !== this.run) return 0; const s = AC.createBufferSource(), g = AC.createGain(), p = AC.createStereoPanner(), f = AC.createBiquadFilter(); s.buffer = buf; s.playbackRate.value = o.rate || 1; g.gain.value = o.vol || 1; p.pan.value = o.pan || 0; f.type = 'lowpass'; f.frequency.value = o.low || 9000; s.connect(f).connect(g).connect(p).connect(master); if (o.room) { const w = AC.createGain(); w.gain.value = o.room; g.connect(w).connect(Snd.room); } s.start(); if (!o.bg) this.now = s; return buf.duration / s.playbackRate.value; },
  async say(lines) { this.stop(); const run = this.run; for (const l of lines) { const q = quotes(l); if (!this.has(q)) continue; const d = await this.play(q, { room: .12 }); if (run !== this.run) return; if (stage) stage.who.userData.talk = d; await wait(d * 1000 + 180); if (run !== this.run) return; } },
  ghost(id) { const q = pick(GHOST[id]), p = Math.random() * 1.8 - .9; this.play(q, { rate: .82 + Math.random() * .1, vol: .8, pan: p, low: 2600, room: 1.5, bg: 1 }); setTimeout(() => this.play(q, { rate: .72, vol: .25, pan: -p, low: 1400, room: 1.6, bg: 1 }), 160); return q; },
  wall() { this.play(pick(MURMUR), { vol: .7, low: 380, pan: pick([-.7, .7]), bg: 1 }); } };

/* ---------- 3D ---------- */
const R = new THREE.WebGLRenderer({ canvas: $('#gl'), antialias: false, preserveDrawingBuffer: false }), VHS = Tape(R);
const HS = { s: new THREE.Scene(), c: new THREE.PerspectiveCamera(46, 1, .02, 5), p: null, l: new THREE.PointLight('#ffe6bc', 1.4, 4, 1.2), h: new THREE.HemisphereLight('#fff0d8', '#4a3826', .8) }; HS.l.position.set(-.35, .5, .1); HS.s.add(HS.l, HS.h); R.localClippingEnabled = true;
let cast = []; // people in the current scene who need to blink
const draw = t => { VHS.u.still.value = calm ? 1 : 0; VHS.render(scene, cam, t ?? performance.now() / 1000, tear, HS.p && HS); };
const inHand = k => { const g = new THREE.Group(), q = Look.thing(k); q.scale.setScalar(.42); g.add(q); g.userData.set = p => { q.position.set(0, -.12 + p * .12, .02); q.rotation.y = .5 - p * .5; }; g.userData.set(0); return g; };
// put an object in your hands. Returns a function that moves it.
const flatten = o => { const g = new THREE.Group(); o.rotation.x = -Math.PI / 2; o.scale.setScalar(.55); g.add(o); return g; };
function hold(k) { const o = HS.p = k.startsWith('own:') ? inHand(k.slice(4)) : World.prop(k), a = cam.aspect, dim = N?.phase === 'dark' || mode === 'watch' ? .5 : 1; HS.c.aspect = a; HS.c.updateProjectionMatrix(); const z = a < .8 ? .8 + a * .35 : 1; o.userData.s = z; o.scale.setScalar(z); o.position.set(0, k === 'eye' ? 0 : -.055, -.78); HS.l.intensity = 1.4 * dim; HS.h.intensity = .8 * dim; HS.s.add(o); return { set: o.userData.set, end() { HS.s.remove(o); o.traverse(m => { m.geometry?.dispose(); m.material?.dispose(); }); if (HS.p === o) HS.p = null; } }; }
R.shadowMap.enabled = true; R.shadowMap.type = THREE.PCFSoftShadowMap; R.toneMapping = THREE.ACESFilmicToneMapping;
let scene = new THREE.Scene(), world = null, mode = 'title';
const cam = new THREE.PerspectiveCamera(68, 1, .05, 90); cam.rotation.order = 'YXZ';
const torch = new THREE.SpotLight('#fff1d8', 0, 12, .62, 1, 1.1); torch.position.set(.16, -.14, 0); torch.target.position.set(0, -.05, -3); torch.castShadow = true; torch.shadow.mapSize.set(1024, 1024); torch.shadow.camera.near = .2; torch.shadow.bias = -.002; cam.add(torch, torch.target);
const size = () => { const w = innerWidth, h = innerHeight; R.setPixelRatio(Math.min(devicePixelRatio, 1.5)); R.setSize(w, h, false); VHS.size(w, h); cam.aspect = w / h; cam.updateProjectionMatrix(); };
addEventListener('resize', size); size();
function setScene(g, bg, fog) {
  scene.traverse(o => { if (o.geometry) o.geometry.dispose(); if (o.material?.map?.userData?.once) o.material.map.dispose(); if (o.material) o.material.dispose(); if (o.shadow?.map) { o.shadow.map.dispose(); o.shadow.map = null; } });
  cast = []; scene = new THREE.Scene(); scene.background = new THREE.Color(bg); if (fog) scene.fog = new THREE.Fog(bg, fog[0], fog[1]); scene.add(g, cam);
}
let flakes = null;
function street(c, night) { const g = World.exterior(c, night); flakes = g.userData.snow; setScene(g, night ? '#101c33' : '#cfd9de', c.floors ? [34, 80] : [18, 48]); torch.intensity = 0; R.toneMappingExposure = night ? 1.25 : 1; world = null; }
const aim = (p, t, f = 68) => { cam.position.set(...p); cam.up.set(0, 1, 0); cam.lookAt(...t); cam.fov = f; cam.updateProjectionMatrix(); };
const extCam = c => c.floors ? [[-11, 2.2, 29], [.2, 15.5, 0], 66] : c.type === 'block' ? [[-6.5, 2.2, 16.5], [.3, 5, 0], 52] : c.type === 'walkup' ? [[-7, 2.2, 14.5], [.2, 4, 0], 50] : c.type === 'shop' ? [[-5.6, 2, 13.5], [.2, 3.3, 0], 50] : [[-6, 2, 13], [.2, 3.1, 0], 50];
const photos = {};
const shot = (k, w, h, f) => { if (photos[k]) return photos[k]; R.setPixelRatio(1); R.setSize(w, h, false); VHS.size(w, h); cam.aspect = w / h; const o = tear; tear = 0; f(); VHS.u.still.value = 1; VHS.render(scene, cam, Math.random() * 60, 0); tear = o; photos[k] = $('#gl').toDataURL('image/jpeg', .82); snap.b?.(); snap.b = null; size(); return photos[k]; };
const shoot = (c, i) => shot(c.id + i, 540, 360, () => { // agency photographs are taken inside the real 3D home
  if (i === 0) { street(c, false); aim(...extCam(c)); } else { const o = S; world = World.interior(c, { truth: 'j', sides: ['p', 'p', 'p', 'p'] }); setScene(world.g, '#dfe8ec'); World.light(world, 'day'); torch.intensity = 0; R.toneMappingExposure = 1.1; aim(...HOMES[c.id].cams[i - 1]); } });
/* the one photograph that gives something away: it has to show exactly what the note says */
const CLUE = { lakeshore: [1, 2], birch: [1, 2], aurora: [1, 'plan'], ferry: ['keyhook'], cedar: ['fresh'], chapel: [0], beacon: [2], orchard: [0], cannery: [2], rink: [1] };
const near = (c, k) => shot(c.id + k, 540, 360, () => { world = World.interior(c, { truth: 'j', sides: ['p', 'p', 'p', 'p'] }); setScene(world.g, '#dfe8ec'); World.light(world, 'day'); torch.intensity = 0; R.toneMappingExposure = 1.1; const [x, z, r] = HOMES[c.id].props[k], a = r * Math.PI / 2, at = (s, y, d) => [x + Math.cos(a) * s + Math.sin(a) * d, y, z - Math.sin(a) * s + Math.cos(a) * d]; k === 'keyhook' ? aim(at(.25, 1.55, 1.05), at(.08, 1.44, 0), 56) : aim(at(-.7, 1.55, 2.1), at(.35, .5, .1), 66); });
async function clue(c) {
  const V = CLUE[c.id] || [1], K = 'clue' + c.id; if (photos[K]) return photos[K]; const L = []; for (const v of V) { if (v === 'plan') { L.push(v); continue; } const im = new Image(); im.src = typeof v === 'string' ? near(c, v) : shoot(c, v); await im.decode().catch(() => { }); L.push(im); }
  const e = document.createElement('canvas'), W = e.width = V.length > 1 ? 900 : 720, H = e.height = V.length > 1 ? 330 : 480, g = e.getContext('2d'), w = W / V.length; g.fillStyle = '#ece6d2'; g.fillRect(0, 0, W, H);
  L.forEach((im, i) => { const X = i * w + 8, Y = 8, w1 = w - 16, h1 = H - 16; if (im !== 'plan') { const s = Math.max(w1 / im.width, h1 / im.height), sw = w1 / s, sh = h1 / s; g.drawImage(im, (im.width - sw) / 2, (im.height - sh) / 2, sw, sh, X, Y, w1, h1); return; }
    g.save(); g.translate(X, Y); g.fillStyle = '#f6f2e4'; g.fillRect(0, 0, w1, h1); g.strokeStyle = '#26303c'; g.lineWidth = 5; g.strokeRect(70, 34, 260, 228); g.fillStyle = 'rgba(200,32,24,.28)'; g.fillRect(292, 36, 36, 224); g.strokeStyle = '#c0201a'; g.setLineDash([9, 7]); g.beginPath(); g.moveTo(291, 36); g.lineTo(291, 260); g.stroke(); g.setLineDash([]); g.fillStyle = '#26303c'; g.textAlign = 'center'; g.font = 'bold 26px Arial'; g.fillText('BEDROOM', 178, 142); g.font = '18px Arial'; g.fillText('floor plan', 178, 170); g.fillStyle = '#c0201a'; g.font = 'bold 24px Arial'; g.fillText('16 in', 372, 152); g.fillText('?', 372, 180); g.restore(); });
  if (c.id === 'rink') { frost(g, W, H, 1); g.fillStyle = '#ff9a3c'; g.font = 'bold 26px "Courier New",monospace'; g.textAlign = 'right'; g.fillText('JUL 14', W - 34, H - 34); }
  return photos[K] = e.toDataURL('image/jpeg', .86);
}
function frost(g, W, H) { const q = g.createRadialGradient(W / 2, H / 2, H * .22, W / 2, H / 2, W * .56); q.addColorStop(0, 'rgba(235,246,252,0)'); q.addColorStop(1, 'rgba(235,246,252,.95)'); g.fillStyle = q; g.fillRect(0, 0, W, H); g.strokeStyle = 'rgba(255,255,255,.8)'; const arm = (x, y, a, l, d) => { if (d < 0 || l < 5) return; const X = x + Math.cos(a) * l, Y = y + Math.sin(a) * l; g.lineWidth = d * .7 + .5; g.beginPath(); g.moveTo(x, y); g.lineTo(X, Y); g.stroke(); arm(X, Y, a + (Math.random() - .5) * .4, l * .85, d - 1); for (const s of [-1, 1]) arm(X, Y, a + s * .95, l * .55, d - 2); }; for (let i = 0; i < 34; i++) { const s = i / 34 * 2 * (W + H), [x, y] = s < W ? [s, 0] : s < W + H ? [W, s - W] : s < 2 * W + H ? [s - W - H, H] : [0, s - 2 * W - H]; arm(x, y, Math.atan2(H / 2 - y, W / 2 - x) + (Math.random() - .5) * .5, 26 + Math.random() * 26, 5); } }
const peek = (c, tr, i) => shot('peek' + c.id + tr + i, 460, 380, () => { world = World.interior(c, { truth: tr }); setScene(world.g, '#dfe8ec'); World.light(world, 'day'); torch.intensity = 0; R.toneMappingExposure = 1.1; const k = c.props[i].p, w = HOMES[c.id].props[k], [x, z, r] = w === 'door' ? HOMES[c.id].door : w, q = world.spots.find(s => s.prop === i).pos, a = r * Math.PI / 2, d = { mail: -1.35, sensor: -1, chair: -1.35, sump: -1.35 }[k] && c.id !== 'orchard' ? -1.35 : c.id === 'rink' && k === 'crayon' ? .8 : c.id === 'orchard' && k === 'mail' ? .45 : k === 'boots' && c.id === 'cannery' ? 1 : 1.35; aim([q.x + Math.sin(a) * d + Math.cos(a) * .2, Math.max(1.5, q.y), q.z + Math.cos(a) * d - Math.sin(a) * .2], [q.x, q.y - .05, q.z], 66); });
const portrait = f => shot('p' + JSON.stringify(f), 160, 160, () => face(f, .82, 30));
function face(f, d, fov) { const g = new THREE.Group(), p = World.person(f), y = f.kid ? 1.13 : 1.61, s = f.kid ? .8 : 1; p.userData.tick(.01, 1); const l = new THREE.PointLight('#ffe2ac', 4, 6, 1.3), w = new THREE.Mesh(new THREE.PlaneGeometry(6, 4), new THREE.MeshLambertMaterial({ color: '#dcc698' })); w.position.set(0, 1.5, -1); l.position.set(.7, 2.3, 1.1); g.add(p, l, w, new THREE.HemisphereLight('#fff0d4', '#6a5236', .8)); setScene(g, '#d8c294'); torch.intensity = 0; R.toneMappingExposure = 1; aim([-.12 * s, y - .16 * s, d * s], [.01, y - .035, 0], fov); }
// the photograph the library has of whoever lived there. The same person as in the window, and the same as in the dark.
const snapshot = c => shot('who' + c.id, 540, 400, () => face(World.WHO[c.id], .95, 42));
const thing = k => shot('it' + k, 300, 190, () => { const g = new THREE.Group(), o = World.prop(KIT[k].m), w = new THREE.Mesh(new THREE.PlaneGeometry(4, 3), new THREE.MeshLambertMaterial({ color: '#8f7c58' })); o.userData.set(.35, 1, 0); w.position.z = -.7; const l = new THREE.PointLight('#ffe2ac', 1.6, 4, 1.2); l.position.set(-.4, .6, .5); g.add(o, w, l, new THREE.HemisphereLight('#fff0d4', '#4a3826', .8)); setScene(g, '#222'); torch.intensity = 0; R.toneMappingExposure = 1; aim([-.1, .1, .62], [0, 0, -.03], 42); });
const library = () => shot('lib', 960, 600, () => { const o = World.library(); setScene(o.g, '#050505'); torch.intensity = 0; R.toneMappingExposure = 1; aim(...o.cam); });
const desk = () => shot('desk', 960, 600, () => { const o = World.office(AGENT); o.who.userData.tick(.01, 1); setScene(o.g, '#050505'); torch.intensity = 0; R.toneMappingExposure = 1; aim(...o.cam); });
const nextFrame = () => new Promise(r => setTimeout(r, 20));

/* ---------- people ---------- */
const AGENT = { hair: '#17141a', cut: 'short', top: '#23262e', agent: 1, wear: 'suit' };
const ICON = { house: '<path d="M8 24L24 10l16 14v16H8z" fill="#d8c98a"/><path d="M20 28h8v12h-8z" fill="#1a201e"/>', paper: '<path d="M10 9h28v30H10z" fill="#fffdf3"/><path d="M14 14h20v5H14zM14 23h9v11h-9zM26 24h8M26 28h8M26 32h8" stroke="#17191a" fill="#17191a"/>', phone: '<path d="M13 9l7 2 1 8-4 3q3 7 9 10l3-4 8 1 2 7q-3 4-8 3Q13 34 10 16q0-5 3-7z" fill="#fff"/>', moon: '<path d="M30 8a17 17 0 1 0 10 25A15 15 0 0 1 30 8z" fill="#d8c98a"/>', eye: '<path d="M6 24q18-20 36 0-18 20-36 0z" fill="#fff"/><circle cx="24" cy="24" r="6.5" fill="#d5241a"/>' };
ICON.net = '<path d="M7 9h34v24H7z" fill="#9aa79c"/><path d="M11 13h26v16H11z" fill="#12221c"/><path d="M14 17h12M14 21h18M14 25h8" stroke="#8fd0a0" stroke-width="2"/><path d="M17 36h14v4H17z" fill="#9aa79c"/>';
const icon = k => `<svg viewBox="0 0 48 48" aria-hidden="true"><rect width="48" height="48" fill="#ffffff1c"/>${ICON[k]}</svg>`;

/* ---------- dialog ---------- */
function leaves(lines) { // long talk comes a little at a time
  if (self.jiko?.auto || self.JA?.shadow) return [lines]; const ja = self.JA?.on, max = ja ? 74 : 150, bits = [];
  for (let l of lines) { if (/</.test(l)) { bits.push(l); continue; } if (ja) l = self.JA.tr(l); if (l.length <= max) { bits.push(l); continue; }
    let cur = '', open = false; const put = () => { if (!cur.trim()) return; let t = cur.trim(); if (open) t = (ja ? '「' : '"') + t; const n = ja ? (t.match(/「/g) || []).length > (t.match(/」/g) || []).length : (t.match(/"/g) || []).length % 2 === 1; bits.push(n ? t + (ja ? '」' : '"') : t); open = n; cur = ''; };
    for (const q of l.match(ja ? /[^。？！]+[。？！]*[」』）]*|[。？！]+/g : /.+?(?:(?<!\b(?:Mrs?|Dr|St|a\.m|p\.m|a|p))[.?!]+["”)]*(?=\s|$)|$)/g) || [l]) { if (cur && (cur + q).length > max) put(); cur += q; } put(); }
  const out = [[]]; let n = 0; for (const l of bits) { const z = l.replace(/<[^>]+>/g, '').length; if (n && n + z > max) { out.push([]); n = 0; } out[out.length - 1].push(l); n += z; } return out;
}
async function ask(o) {
  const L = o.whole ? [o.lines] : leaves(o.lines); Voice.say(o.lines); if (L.length < 2) return ask1({ ...o, lines: L[0], all: o.lines });
  for (let i = 0; i < L.length - 1; i++) await ask1({ ...o, lines: L[i], all: o.lines, opts: [{ t: 'Go on', cls: 'next' }], small: 0, tri: 0, more: 1 }); return ask1({ ...o, img: null, lines: L[L.length - 1], all: o.lines });
}
function ask1({ who, img, lines, all, opts = ['Close'], night, small, tri, more }) {
  if (!N) $('#cap').textContent = '';
  return new Promise(res => {
    const d = $('#dlg'), back = document.activeElement; d.className = (night ? 'night ' : '') + (mode === 'ui' || mode === 'title' ? 'card' : 'sub');
    d.innerHTML = `<div>${img ? `<img src="${img}" alt="${who || ''}">` : ''}<div class="tx">${who ? `<h3>${who}</h3>` : ''}${lines.map(l => `<p>${l}</p>`).join('')}${tri ? '<p class="hb">How bad is it?</p>' : ''}<div class="opts ${small ? 'many' : tri ? 'tri' : ''}">${opts.map(o => `<button class="op ${o.cls || ''}">${o.t || o}</button>`).join('')}</div></div></div>`;
    d.hidden = false; d.scrollTop = 0; keys = {}; const b = [...d.querySelectorAll('button')]; b[0].focus({ preventScroll: true }); if (mode === 'stage' && stage && quotes(all.join(' ')) && who !== 'You') stage.who.userData.talk = Math.min(5, quotes(all.join(' ')).length * .05);
    b.forEach((x, i) => x.onclick = () => { d.hidden = true; if (!more) Voice.stop(); if (stage) stage.who.userData.talk = 0; Snd.paper(); back?.focus?.({ preventScroll: true }); res(i); });
  });
}

/* ---------- your hands: every physical action ---------- */
let hand = null;
const HOW = { tap: 'Tap when the rings meet', tap3: 'Tap when the rings meet', tapw: 'Tap when the rings meet', count: 'Tap when the rings meet', hold: 'Press and hold', rub: 'Drag back and forth', turn: 'Drag in circles', breath: 'Hold. Do not let go' };
// Ordinary things take one click: you watch your hands do it. Only what could cost you your life is played (limit or real).
function gesture({ type, prop, snd, secs }) {
  hand?.cancel(); return new Promise(res => {
    const O = prop && mode !== 'ui' ? hold(prop) : null, T = secs && secs < .6 ? .25 : type === 'tap3' ? .7 : .45, beats = secs && secs < .6 ? 1 : type === 'tap3' ? 3 : 2, t0 = performance.now(); let k = 0, pulse = 0, prev = t0, over = false; keys = {};
    const end = ok => { if (over) return; over = true; O?.end(); hand = null; res(ok); }; hand = { cancel: () => end(false), type };
    (function loop(now) { if (over) return; const p = Math.min(1, Math.max(0, (now - t0) / 1000 / T)); pulse = Math.max(0, pulse - (now - prev) / 160); prev = now; if (k < beats && p >= k / beats) { k++; pulse = 1; (snd || FX[prop] || (() => Snd.scrape()))(); } O?.set(p * p * (3 - 2 * p), (now - t0) / 1000, pulse); if (p >= 1) return end(true); requestAnimationFrame(loop); })(t0);
  });
}
function hands({ type, verb, line = '', n, secs, limit, real, stop = 'Leave it', snd, prop }) {
  if (self.jiko?.auto) return Promise.resolve(self.jiko.auto !== 'fail'); if (!limit && !real) return gesture({ type, prop, snd, secs });
  hand?.cancel(); return new Promise(res => {
    const h = $('#hand'), T = type === 'tap3' || type === 'tapw' || type === 'count' ? 'tap' : type === 'breath' ? 'hold' : type; n = T === 'tap' ? Math.min(5, Math.max(2, Math.round((n || 9) / (soft ? 5 : 4)))) : n; secs ||= type === 'breath' ? 4.2 : 1.8;
    h.innerHTML = `<div class="hw"><p>${line}</p><b>${verb}</b><div class="ring ${T}"><svg viewBox="0 0 120 120" aria-hidden="true"><circle cx="60" cy="60" r="52"/><circle class="v" cx="60" cy="60" r="52" pathLength="100"/></svg><i></i>${T === 'tap' ? '<u></u>' : ''}</div><span>${HOW[type]}</span>${stop ? `<button class="op">${stop}</button>` : ''}</div>`;
    h.hidden = false; keys = {}; const v = h.querySelector('.v'), ic = h.querySelector('.ring i'), c = h.querySelector('.ring'); const O = prop && mode !== 'ui' ? hold(prop) : null; let pulse = 0; let p = 0, down = false, last = null, tick = 0, t0 = performance.now(), prev = t0, over = false;
    const sound = () => (snd || FX[prop] || (T === 'tap' ? () => Snd.thud() : () => Snd.scrape()))();
    const end = ok => { if (over) return; over = true; O?.end(); h.hidden = true; hand = null; removeEventListener('keydown', kd, true); removeEventListener('keyup', ku, true); res(ok); };
    const go = d => { p += d; if (p - tick > .11 && T !== 'tap') { tick = p; sound(); } ic.style.transform = T === 'turn' ? `rotate(${p * 900}deg)` : `translateX(${T === 'rub' ? Math.sin(p * 40) * 18 : 0}px) scale(${down ? .86 : 1})`; };
    let beat = 0; const near = () => 1.9 - 1.35 * beat, um = h.querySelector('.ring u'); const hit = () => { const d = Math.abs(near() - 1); beat = 0; if (d > (soft ? .42 : .27)) { Snd.n(180, .08, .5); h.classList.remove('miss'); void h.offsetWidth; h.classList.add('miss'); return; } pulse = 1; sound(); go(1 / n + 1e-4); h.classList.remove('hit'); void h.offsetWidth; h.classList.add('hit'); };
    h.onpointerdown = e => { if (e.target.closest('button')) return; e.preventDefault(); down = true; last = [e.clientX, e.clientY]; h.setPointerCapture(e.pointerId); if (T === 'tap') hit(); };
    h.onpointermove = e => { if (!down || !last) return; const x = e.clientX, y = e.clientY; if (T === 'rub') go(Math.min(80, Math.hypot(x - last[0], y - last[1])) / 1500); if (T === 'turn') { const r = c.getBoundingClientRect(), X = r.left + r.width / 2, Y = r.top + r.height / 2; let a = Math.abs(Math.atan2(y - Y, x - X) - Math.atan2(last[1] - Y, last[0] - X)); if (a > Math.PI) a = 6.2832 - a; go(Math.min(.6, a) / 15); } last = [x, y]; };
    h.onpointerup = h.onpointercancel = () => { down = false; last = null; };
    const kd = e => { if (e.code === 'Escape' && stop) return end(false); if (e.code !== 'Space' && e.code !== 'KeyE') return; e.preventDefault(); e.stopPropagation(); if (e.repeat) return; if (T === 'tap') hit(); else if (T === 'hold') down = true; else down = 'key'; }, ku = e => { if (e.code === 'Space' || e.code === 'KeyE') { down = false; e.preventDefault(); } };
    addEventListener('keydown', kd, true); addEventListener('keyup', ku, true); if (stop) h.querySelector('button').onclick = () => end(false);
    hand = { cancel: () => end(false), type };
    (function loop(now) { if (over) return; const dt = Math.min(.25, (now - prev) / 1000 || 0); prev = now; pulse = Math.max(0, pulse - dt * 6); O?.set(Math.min(1, p), (now - t0) / 1000, pulse); if (T === 'tap') { beat += dt / (.95 - p * .25); if (beat > 1) beat = 0; um.style.transform = `scale(${near()})`; um.className = Math.abs(near() - 1) <= (soft ? .42 : .27) ? 'y' : ''; } if (down === 'key' && (T === 'rub' || T === 'turn')) go(dt / 1.6); if (T === 'hold') { if (down) go(dt / secs); else if (type === 'breath' && p > .04) return end(false); else p = Math.max(0, p - dt * .5); if (down && prop) pulse = Math.max(pulse, .15); } v.style.strokeDashoffset = 100 - Math.min(1, p) * 100; if (p >= .999) return end(true); if (limit && now - t0 > limit * 1000) return end(false); requestAnimationFrame(loop); })(t0);
  });
}
let blackOn = false;
async function black(text, ms = 1900) { blackOn = true; keys = {}; $('#black div').textContent = text || ''; $('#black').classList.add('on'); await wait(950 + ms); }
const wait = ms => new Promise(r => setTimeout(r, ms)), unblack = () => { blackOn = false; $('#black').classList.remove('on'); };
const show = id => { for (const s of ['title', 'page', 'hud', 'end']) $('#' + s).hidden = s !== id; $('#kit').hidden = true; document.body.dataset.on = id; };
const say = (t, s = 5) => { $('#cap').textContent = t; $('#cap').style.opacity = 1; capT = s; };

/* ---------- face to face ---------- */
let stage = null;
function setStage(o, bg, title, sub) {
  world = null; setScene(o.g, bg); flakes = o.g.userData.snow || null; torch.intensity = 0; R.toneMappingExposure = 1.15; stage = o; o.k = o.kt = 0; show('hud'); mode = 'stage'; aim(o.cam[0], innerWidth < innerHeight ? [o.cam[1][0] + (o.px || 0), o.cam[1][1] - .06, o.cam[1][2]] : o.cam[1], innerWidth < innerHeight ? o.cam[2] * 1.1 : o.cam[2]); spots = []; $('#pts').innerHTML = ''; tasks([]); $('#uv').hidden = $('#nerve').hidden = $('#leave').hidden = true; $('#w1').textContent = title; $('#w2').textContent = sub; $('#cap').textContent = ''; $('#fear').style.opacity = .1; Snd.hum?.set(.4); Snd.wind?.set(o.g.userData.snow ? .2 : .03); return o;
}
function staging(dt) { const o = stage; if (!o) return; o.t = (o.t || 0) + dt; o.k += Math.sign(o.kt - o.k) * Math.min(Math.abs(o.kt - o.k), dt * 1.1); o.open?.(o.k); o.who.userData.look = cam.position; o.who.userData.tick(dt, calm); if (o.dip > 0) o.dip -= dt; o.lamp.intensity = o.power * (o.dip > 0 ? .25 : 1); if (!calm) { cam.position.x = o.cam[0][0] + Math.sin(o.t * .6) * .012; cam.position.y = o.cam[0][1] + Math.sin(o.t * 1.1) * .008; } }
async function meet(c, i, about) { // go to somebody's door, counter or street corner, and make them talk
  const p = c.people[i], [set, how, label] = STORY[c.id].how[i], k = 'p' + i, t = side(c), who = p.who; const o = setStage(World.meet(set, p.f, label), '#050607', label, who);
  const act = { knock: ['tap3', 'Knock on the door'], bell: ['tap', 'Ring the counter bell'], call: ['hold', 'Call out and wave'] }[how], held = { knock: 'knock', bell: 'bell', call: 'wave' }[how]; Snd.creak();
  const back = () => { stage = null; Snd.hum?.set(0); Snd.wind?.set(0); house(c); };
  if (!await hands({ type: act[0], n: how === 'bell' ? 2 : 0, verb: act[1], line: about ? 'You came back with something to ask about.' : '', prop: held, stop: about ? 'Go away again' : '' })) return back();
  if (!self.jiko.auto) { await wait(700); if (how === 'knock') { if (Math.random() < .55) { say('Nothing. Somebody turned a TV down.'); await wait(1300); if (!await hands({ type: 'tap', n: 6, verb: 'Knock harder', prop: 'knock', stop: '' })) return back(); await wait(500); } Snd.walk(); say('Footsteps. The peephole goes dark.'); await wait(1900); o.dip = .5; if (Math.random() < .6) { const q = quotes(p.t); Voice.play(q, { low: 320, vol: .5, bg: 1 }); } } else if (how === 'bell') { say('Something moves in the back.'); await wait(1100); } }
  o.who.userData.stare = 1; o.kt = how === 'knock' ? .42 : 1; if (how === 'knock') { Snd.creak(); Snd.n(1400, .08, .5, 0, 5); } glitch(.5); if (!self.jiko.auto) await wait(how === 'knock' ? 900 : 1500); o.who.userData.stare = 0;
  if (about) { const q = LEADS[c.id].back[about - 1], lied = S.liar[c.id] === i && has(c, k); await ask({ who, lines: [`You ask about ${q[2]}.`, lied ? 'They look at the floor for a long time. "All right. What I told you before wasn\'t how it was."' : 'They look past you, down the way you came.'], opts: ['Wait'] }); o.kt = 1; await judge(note(c, who + ', about ' + q[2], pickT(q, t), 'q' + (about - 1)), { who, lines: [pickT(q, t)] }); }
  else { await ask({ who, lines: [p.t], opts: ['"What happened there?"'] }); o.kt = 1; o.who.userData.stare = Math.random() < .3 ? 1 : 0; await judge(note(c, who, p.t + ' ' + said(c, k), k), { who, lines: [said(c, k)] }); }
  if (how === 'knock' && !self.jiko.auto) { o.kt = 0; await wait(650); Snd.slam(); await wait(350); } back();
}
const office = () => setStage(World.office(AGENT), '#050505', 'Whitlock Realty', 'Mr. Whitlock');

/* ---------- looking people up ---------- */
const STOP = new Set(['the', 'and', 'court', 'house', 'hill', 'tower', 'former', 'place', 'heights', 'mrs', 'mr']);
function docs() { return CASES.filter(c => S.truth[c.id] && (S.job ? S.order.includes(c.id) : !c.job)).flatMap(c => { const t = side(c), W = STORY[c.id].web, a = c.name.toLowerCase().split(/\W+/), b = STORY[c.id].who.toLowerCase().split(/\W+/); return [{ c, k: 'f0', w: a, h: `${c.name}: ${c.files[0].src}`, u: 'examiner-archive', src: c.files[0].src, x: c.files[0][t] }, { c, k: 'f1', w: a, h: `${c.name}: ${c.files[1].src}`, u: 'city-records', src: c.files[1].src, x: c.files[1][t], tail: W.records }, { c, w: a, h: W.x[0], u: 'town-notices', x: W.x[1] }, { c, k: 'o', w: b, h: W.o[0], u: 'marrowtalk', src: 'Online: ' + STORY[c.id].who, x: W.o[t === 'j' ? 1 : 2] }, { c, w: b, h: W.y[0], u: 'elsewhere', x: W.y[1] }]; }); }
async function web(c) {
  setStage(World.library(), '#050505', 'Public library', 'Computer 2'); await hands({ type: 'tap', n: 8, verb: 'Type the address', prop: 'keys', stop: '' }); stage = null; Snd.hum?.set(0);
  const lib = library(); mode = 'ui'; show('page'); const pg = $('#page'); let left = 3, q = '', hits = null; pg.scrollTop = 0;
  const draw = () => { pg.style.backgroundImage = `linear-gradient(#0a0d0c80,#0a0d0ce0),url(${lib})`; pg.innerHTML = bar('<span class="big">Public library, computer 2</span>') + `<div class="in"><div class="win"><div class="tb">MarrowNet Navigator<span>${left} ${left === 1 ? 'page' : 'pages'} left before closing</span></div><form class="ad"><label for="q">Search</label><input id="q" autocomplete="off" spellcheck="false" placeholder="An address, or a name you have read" value="${q.replace(/["<&]/g, '')}"><button class="wb">Go</button></form>
    <div class="rs">${hits === null ? '' : hits.length ? hits.map((h, i) => `<button class="rt" data-i="${i}"><b>${h.h}</b><small>www.marrowbay.example/${h.u}${h.k && S.done[h.c.id]?.[h.k] ? ' (already read)' : ''}</small></button>`).join('') : '<p>No pages found. Your notes may have a better name.</p>'}</div></div><div class="row" style="margin-top:20px"><button class="btn line" id="log">Log off</button></div></div>`;
    const search = v => { q = v; const w = v.toLowerCase().split(/\W+/).filter(x => x.length > 2 && !STOP.has(x)); hits = docs().filter(d => w.some(x => d.w.includes(x)) || JA.hit(v, d.w[0] === d.c.name.toLowerCase().split(/\W+/)[0] ? d.c.name : STORY[d.c.id].who)); hits.sort((a, b) => a.h < b.h ? -1 : 1); Snd.paper(); draw(); };
    pg.querySelector('form').onsubmit = e => { e.preventDefault(); for (let i = 0; i < 4; i++) setTimeout(FX.keys, i * 70); search($('#q').value); }; $('#log').onclick = () => house(c);
    pg.querySelectorAll('.rt').forEach(b => b.onclick = async () => { const h = hits[b.dataset.i], old = h.k && S.done[h.c.id]?.[h.k]; if (!old) left--; const lines = [h.x, ...(h.tail ? [h.tail] : [])], img = h.k === 'o' ? snapshot(h.c) : h.k === 'f0' ? shoot(h.c, 0) : h.k === 'f1' ? shoot(h.c, 2) : undefined; if (h.k === 'o') lines.push(`There is a photograph: ${LOOKS[h.c.id]}.`); if (h.k) { (S.done[h.c.id] ||= {})[h.k] = 1; await judge(note(h.c, h.src, h.x, h.k), { who: h.h, img, lines }); if (h.k === 'f1') S.done[h.c.id].f1 = 1; save(); } else await ask({ who: h.h, img, lines, opts: ['Back to the results'] }); if (Math.random() < .2) { Snd.whisper(); } if (left <= 0) { await ask({ who: 'The library is closing', lines: ['The lights go out one row at a time. Yours goes last.'], opts: ['Leave'] }); return house(c); } draw(); }); };
  draw();
}

/* ---------- on foot in Marrow Bay ---------- */
// The agency, the store, the library and the street are real rooms. An errand remembers what you set out to do.
let skip = false, errand = null, visits = 0, opened = 0; const quick = () => skip || self.jiko.auto && self.jiko.auto !== 'walk', flyers = {};
function flyer(id) { // the paper on his wall, with the real picture on it
  const c = C(id), n = (S.notes[id] || []).length, k = [S.out[id] ? S.solved[id] ? 2 : 1 : 0, n ? 1 : 0].join(), o = flyers[id] ||= { id }; if (o.k === k) return o; o.k = k; const e = document.createElement('canvas'); e.width = 360; e.height = 504; const g = e.getContext('2d'); o.t ||= new THREE.CanvasTexture(e); o.t.image = e; o.t.colorSpace = THREE.SRGBColorSpace; o.t.anisotropy = 4;
  g.fillStyle = '#ded8c0'; g.fillRect(0, 0, 360, 504); if (o.im) g.drawImage(o.im, 16, 16, 328, 219); g.fillStyle = '#17191a'; g.textAlign = 'center'; let px = 32; do g.font = `bold ${px--}px Georgia, serif`; while (g.measureText(c.name).width > 330); g.fillText(c.name, 180, 280); g.font = '20px Arial'; g.fillText(c.size.split(',').pop().trim() + ', built ' + c.built, 180, 312); g.fillStyle = '#a3302a'; g.font = 'bold 66px Georgia, serif'; g.fillText(cash(c.rent), 180, 382); g.font = '20px Arial'; g.fillText('a month', 180, 410); g.fillStyle = '#7c1814'; g.font = 'bold 19px Arial'; g.fillText('Please note:', 180, 448); g.fillText('a small inconvenience.', 180, 473);
  if (n && !S.out[id]) { g.strokeStyle = '#1f3a5c'; g.lineWidth = 5; g.beginPath(); g.ellipse(180, 362, 122, 50, -.06, 0, 6.6); g.stroke(); } if (S.out[id]) { g.fillStyle = 'rgba(20,18,14,.45)'; g.fillRect(0, 0, 360, 504); g.save(); g.translate(180, 200); g.rotate(-.18); g.fillStyle = '#a3302a'; g.fillRect(-130, -36, 260, 72); g.fillStyle = '#fff'; g.font = 'bold 44px Georgia, serif'; g.fillText(S.solved[id] ? 'CLOSED' : 'GONE', 0, 15); g.restore(); } o.t.needsUpdate = true; return o;
}
async function develop() { for (const id of S.order) { const o = flyers[id] ||= { id }; if (o.im) continue; const im = new Image(); im.src = shoot(C(id), 0); await im.decode().catch(() => { }); o.im = im; o.k = null; await nextFrame(); } }
const cover = async (t = 380) => { blackOn = true; keys = {}; joy = [0, 0]; $('#black div').textContent = ''; $('#black').style.transition = 'opacity .3s'; $('#black').classList.add('on'); await wait(t); }, lift = () => { unblack(); setTimeout(() => $('#black').style.transition = '', 400); };
const isNight = () => S.used >= MOVES || S.used % PER === 2;
function stand(o, at, title, sub) { // put you on your feet in one of these places
  $('#dlg').hidden = true; world = { g: o.g, cols: o.cols, ref: { at: o.at }, people: o.people, free: [], L: {} }; stage = null; N = null; W = null; foc = null; hand?.cancel(); setScene(o.g, o.bg, o.fog); flakes = o.g.userData.snow || null; pos.set(at[0], 1.52, at[1]); yaw = at[2]; pitch = -.03; keys = {}; joy = [0, 0]; spots = []; $('#pts').innerHTML = ''; uv = false; torch.intensity = 0; R.toneMappingExposure = o.ex || 1; size(); cam.fov = 70; cam.updateProjectionMatrix(); show('hud'); mode = 'walk';
  $('#uv').hidden = $('#nerve').hidden = true; $('#leave').hidden = false; $('#w1').textContent = title; $('#w2').textContent = sub; $('#fear').style.opacity = .2; $('#cap').textContent = ''; tasks([]); Snd.hum?.set(o.fog ? 0 : .3); Snd.wind?.set(o.fog ? .3 : .04); return o;
}
const people = (o, dt) => { for (const p of o.people) { p.userData.look = cam.position; p.userData.tick(dt, calm); } };
const seenAt = p => { const x = p.x - pos.x, z = p.z - pos.z, d = Math.hypot(x, z), a = Math.abs(((Math.atan2(-x, -z) - yaw) % 6.2832 + 9.4248) % 6.2832 - Math.PI); return { d, on: a < .55 }; };
const enterBy = (p, l, k, r = 2.2) => spot(p, l, async () => { if (blackOn) return; foc = p; const ok = await hands({ type: 'hold', secs: .55, verb: 'Pull the door open', prop: 'door', stop: 'Not now' }); foc = null; if (ok) k(); }, { r });
const STORE = ['This store sells things that protect you at night.', 'What you buy goes home with you. After dark it is on the right side of the screen. Tap it to use it.'];
async function goTo(k, o = {}) { Snd.init(); S.at = null; save(); await cover(); mode = 'ui'; await develop(); ({ street: onStreet, office: inOffice, store: inStore, library: inLibrary })[k](o); lift(); }
function onStreet(o = {}) {
  const night = isNight() || o.night, w = stand(World.town(S.order.map(flyer), night, shuffle(FOLK).slice(0, 2).map((p, i) => { w0[i] = p; return [p.f, ...[[-4.6, 1.5, 1.2], [2.9, 1.9, -.9]][i]]; })), o.from === 'library' ? [-7, 1.5, Math.PI] : o.from === 'store' ? [7, 1.5, Math.PI] : o.from === 'office' ? [0, 1.5, Math.PI] : [-1.6, 9, 0], 'Queen Street', clock()), a = w.at; $('#leave').hidden = true;
  const e = errand; goal(e ? e.k === 'web' ? GOAL.papers : GOAL.tell : Object.keys(S.notes).length ? GOAL.back : GOAL.street); cap(o.from || e ? '' : HELP, 7);
  enterBy(a.realty, 'Go into Whitlock Realty', () => { errand = null; Snd.ding(); goTo('office'); }); enterBy(a.library, 'Go into the library', () => goTo('library')); enterBy(a.store, 'Corner Store', () => { Snd.ding(); goTo('store'); });
  spot(a.phone, 'Use the telephone', async () => { const L = S.order.map(C).filter(c => !S.out[c.id] && canReport(c)); if (e?.k === 'rep') { errand = null; return report(e.c); } if (!L.length) { foc = a.phone; Snd.o(425, 1.6, .05); await ask({ who: 'Pay phone', lines: [!S.job && survived() < TIP ? '"Marrow Bay tip line. We only take calls from people who know this town. Survive three homes first."' : 'The tone goes on and on. You have nothing to tell anybody yet.'], opts: ['Hang up'] }); foc = null; return; } const i = await ask({ who: 'Pay phone', lines: ['Which home do you want to report?'], opts: [...L.map(c => c.name), 'None of them'] }); if (i < L.length) report(L[i]); }, { r: 2.4 });
  w.people.forEach((p, i) => { const q = w0[i]; spot(new V3(p.position.x, 1.45, p.position.z), 'Talk to them', async () => { foc = new V3(p.position.x, 1.5, p.position.z); p.userData.talk = 4; await ask({ who: q.who, lines: [`"${q.t}"`], opts: ['Walk on'] }); p.userData.talk = 0; foc = null; }, { r: 2.3 }); });
  // sometimes somebody in a dark coat is standing across the road
  let m = null, seen = 0; if (visits++ && Math.random() < (night ? .55 : .28)) { m = World.caller(); m.position.set(pick([-7.5, 7, 9]), 0, 11.3); w.g.add(m); } tick = dt => { people(w, dt); drift(performance.now(), dt); if (!m) return; m.rotation.y = Math.atan2(pos.x - m.position.x, pos.z - m.position.z); m.userData.look = cam.position; m.userData.tick(dt, calm); const s = seenAt(m.position); if (s.on && s.d < 13) seen += dt; if (seen > 2.6 || seen && s.d < 5) { w.g.remove(m); m = null; Snd.o(58, 2.2, .4); glitch(1); cap('There was somebody across the road. There is only snow there now.', 5); } };
}
const w0 = [];
async function inOffice(o = {}) {
  const late = S.used >= MOVES, w = World.agency(AGENT, S.order.map(flyer), { night: isNight(), late, ajar: opened > 2 }), f = o.from && w.fly.find(q => q.id === o.from), at = f ? [f.p.x + f.n * .95, f.p.z, f.n > 0 ? Math.PI / 2 : -Math.PI / 2] : w.spawn; stand(w, at, 'Whitlock Realty', `${clock()}, ${MOVES - S.used} moves left`); const him = w.who;
  goal(S.job ? `${cash(S.cash)}, rent ${cash(jobRent())} on Friday` : late ? GOAL.late : GOAL.office); if (!f) { later2(900, () => { him.userData.talk = 3; Voice.play(late ? HELLO.late : opened ? HELLO.again : HELLO.first, { room: .3, bg: 1 }); }); }
  $('#leave').textContent = late ? S.job ? 'Finish the week' : 'Give up' : 'Go outside'; const out = async () => { if (!late) return goTo('street', { from: 'office' }); if (S.job) return endWeek(); if (await ask({ who: 'Walk out with nothing?', lines: ['It is Friday night. You have nowhere to sleep.'], opts: ['Walk out', 'Stay'] }) === 0) { tick = null; ending('time'); } }; $('#leave').onclick = () => !blackOn && !hand && $('#dlg').hidden && out(); enterBy(w.door, late ? S.job ? 'Finish the week' : 'Walk out with nothing' : 'Go outside', out);
  for (const q of w.fly) { const c = C(q.id); if (S.out[q.id]) { const again = !S.job && S.solved[q.id], s = spot(q.p, `${c.name}: ${S.job ? 'filed' : again ? 'closed' : 'gone'}`, () => again ? redo(c) : cap(S.job ? 'Filed.' : 'Gone.'), { r: 1.7, ...(again ? { vague: 'Redo ' + c.name } : {}) }); s.b.classList.add('done'); continue; }
    spot(q.p, c.name, async () => { foc = q.p; const ok = quick() || await hands({ type: 'rub', verb: 'Take the flyer down', prop: 'peel', stop: 'Leave it' }); foc = null; if (!ok) return; opened++; q.m.visible = false; Snd.paper(); await cover(260); tick = null; house(c); lift(); }, { r: 1.7 }); }
  spot(w.at.coat, 'Look at the coat', async () => { foc = w.at.coat; him.userData.talk = 2; await ask({ who: 'Coat stand', lines: ['One dark parka, with the snow still melting off it. The boots under it are wet.', `"${HELLO.coat}" says Mr. Whitlock, behind you.`], opts: ['Step away from it'] }); him.userData.talk = 0; foc = null; }, { r: 1.7 });
  spot(w.at.desk, 'Talk to Mr. Whitlock', async () => { foc = w.at.desk.clone().setY(1.55); const L = late ? [] : S.order.map(C).filter(c => !S.out[c.id] && !S.done[c.id]?.agent), T = [...(L.length ? ['Ask about a home'] : []), S.job ? 'Finish the week' : 'Give up and start over', 'Say nothing'], i = T[await ask({ who: 'Mr. Whitlock', lines: [late ? `"${HELLO.late}"` : 'He has been smiling since you came in.'], opts: T })]; if (i === 'Ask about a home') { const k = await ask({ who: 'Mr. Whitlock', lines: ['Which home?'], small: 1, opts: [...L.map(c => c.name), 'None of them'] }); foc = null; if (k < L.length) { spend(L[k], 'agent'); return quiz(L[k]); } return; } foc = null; if (i === 'Finish the week') return endWeek(); if (i === 'Give up and start over' && await ask({ who: 'Start over?', lines: ['Your notes will be lost.'], opts: ['Start over', 'Keep looking'] }) === 0) { S = fresh(); opened = 0; goTo('street'); } }, { r: 2 });
  // he does not make any noise when he walks
  let near = f && opened > 1 && Math.random() < .34 ? 1 : 0; if (near) { him.position.set(f.p.x + f.n * 2.05, 0, f.p.z + .1); him.userData.stare = 1; } let hold = 0; tick = dt => { people(w, dt); him.rotation.y = Math.atan2(pos.x - him.position.x, pos.z - him.position.z) * (near ? 1 : .55); if (!near) return; const s = seenAt(him.position); if (near === 1 && s.on) { near = 2; Snd.o(62, 2, .4); glitch(.8); him.userData.talk = 1.6; Voice.play(HELLO.behind, { room: .1, bg: 1 }); cap(`"${HELLO.behind}"`, 4); } if (near === 2 && ((hold += dt) > 5 && !s.on || hold > 14)) { near = 0; him.position.set(4, 0, 1.15); Snd.creak(); } };
}
const DUE = k => k === 'inspector' || BASE.every(x => (S.lived || []).includes(x.id)); // nothing left on his walls
const LAST = ['That was the last one. Nobody has ever come back this many times.', 'There is one more. I never put it on the wall.', 'You never asked if anybody died here.', 'I would have told you. It was only a small inconvenience.'];
async function lastDoor() {
  Snd.init(); S.job = null; S.live = null; for (const c of BASE) { S.out[c.id] = 1; S.solved[c.id] ||= 'filed'; } S.order = shuffle(BASE.map(c => c.id)); await cover(); mode = 'ui'; await develop();
  const pic = async u => { const i = new Image(); i.src = u; await i.decode().catch(() => { }); return i; }, sheet = (w, h, f) => { const e = document.createElement('canvas'); e.width = w; e.height = h; f(e.getContext('2d')); const t = new THREE.CanvasTexture(e); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; return t; }, room = await pic(desk()), mug = await pic(shot('him', 540, 400, () => face(AGENT, .95, 42)));
  const own = sheet(360, 504, g => { g.fillStyle = '#ded8c0'; g.fillRect(0, 0, 360, 504); g.drawImage(room, 16, 16, 328, 219); g.textAlign = 'center'; g.fillStyle = '#17191a'; for (const [t, f, y, c] of [['Whitlock Realty', 'bold 32px Georgia, serif', 280], ['One room, one owner', '20px Arial', 312], ['$0', 'bold 66px Georgia, serif', 382, '#a3302a'], ['a month', '20px Arial', 410], ['Please note:', 'bold 19px Arial', 448, '#7c1814'], ['a small inconvenience.', 'bold 19px Arial', 473]]) { if (c) g.fillStyle = c; g.font = f; g.fillText(t, 180, y); } });
  const news = sheet(780, 980, g => { g.fillStyle = '#c9bd98'; g.fillRect(0, 0, 780, 980); g.fillStyle = '#1c1812'; g.textAlign = 'center'; g.font = 'bold 50px Georgia, serif'; g.fillText('The Marrow Bay Ledger', 390, 74); g.fillRect(40, 96, 700, 4); g.font = '26px Georgia, serif'; g.fillText('Tuesday, March 3, 1987', 390, 134); g.font = 'bold 84px Georgia, serif'; g.fillText('REALTOR LOST', 390, 236); g.fillText('THROUGH ICE', 390, 322); g.filter = 'grayscale(1) contrast(1.15) sepia(.35)'; g.drawImage(mug, 40, 0, 460, 400, 40, 360, 440, 383); g.filter = 'none'; g.font = 'italic 26px Georgia, serif'; g.textAlign = 'left'; g.fillText('Mr. Whitlock, 41', 40, 780); g.fillStyle = 'rgba(28,24,18,.62)'; for (let i = 0; i < 22; i++) g.fillRect(510, 372 + i * 18, 190 + (i * 37) % 40, 6); for (let i = 0; i < 9; i++) g.fillRect(40, 812 + i * 17, 640 + (i * 53) % 60, 6); });
  // it looks like any other visit
  let w = stand(World.agency(AGENT, S.order.map(flyer), {}), [4, 5.4, 0], 'Whitlock Realty', ''), him = w.who, phase = 0, drip = 0, t = 0; $('#leave').hidden = true; goal(GOAL.back2);
  const talk = async (p, lines, opts) => { foc = p; him.userData.talk = 4; await ask({ who: 'Mr. Whitlock', lines, opts }); him.userData.talk = 0; foc = null; };
  const stuck = () => spot(w.door, 'Go outside', () => { Snd.knock(2, .5); cap('The door does not open.', 4); }, { r: 1.8 });
  tick = dt => { people(w, dt); him.rotation.y = Math.atan2(pos.x - him.position.x, pos.z - him.position.z) * .55; }; lift(); later2(900, () => { him.userData.talk = 3; Voice.play(HELLO.again, { room: .3, bg: 1 }); }); stuck();
  for (const q of w.fly) spot(q.p, C(q.id).name, () => cap('Closed.'), { r: 1.7 }).b.classList.add('done');
  await new Promise(go => spot(w.at.desk, 'Talk to Mr. Whitlock', async s => { drop(s); await talk(w.at.desk.clone().setY(1.55), [`"${LAST[0]}"`, `"${LAST[1]}"`], ['Where is it?']); go(); }, { r: 2.2 }));
  // the lights go, and come back on a different wall
  Snd.o(50, 1.6, .5); glitch(1); Voice.stop(); await cover(900); const at = [pos.x, pos.z, yaw]; w = stand(World.agency(AGENT, S.order.map(id => ({ id, t: own })), { night: 1, late: 1, ajar: 1 }), at, 'Whitlock Realty', ''); w.who.visible = false; $('#leave').hidden = true; tick = null; goal(GOAL.one); lift(); Snd.creak(); later2(700, () => cap('Mr. Whitlock is not at his desk.', 6)); stuck();
  for (const q of w.fly) spot(q.p, 'Whitlock Realty', async () => { foc = q.p; await ask({ who: 'Whitlock Realty', lines: ['Every flyer on the wall is for this office now. The rent is nothing.', '"Please note: a small inconvenience."'], opts: ['Step back'] }); foc = null; }, { r: 1.7 });
  await new Promise(go => { const p = new V3(6.2, 1.25, .3), k = async () => { foc = p; const ok = await hands({ type: 'hold', secs: .9, verb: 'Push the door open', prop: 'door', stop: 'Not now' }); foc = null; if (ok) go(); }; spot(p, 'Private', k, { r: 2 }); });
  Snd.creak(); await cover(600); w = stand(World.back(news), [2.1, 3.9, 0], 'Private', ''); $('#leave').hidden = true; him = World.soaked(AGENT); him.visible = false; w.g.add(him); lift(); Snd.wind?.set(.25);
  spot(w.at.keys, 'Look at the keys', async () => { foc = w.at.keys; await ask({ who: 'Ten keys', lines: ['One for every home on his walls. The tags are wet.'], opts: ['Leave them'] }); foc = null; }, { r: 1.6 });
  tick = dt => { if (phase) { him.userData.tick(dt, calm); if ((drip -= dt) < 0) { drip = .55; Snd.drip(); } t += dt; } };
  await new Promise(go => spot(w.at.paper, 'Read the newspaper', async s => { drop(s); foc = w.at.paper; Snd.paper(); await ask({ who: 'March 3, 1987', lines: ['"Realtor lost through ice. Mr. Whitlock, 41, was walking across the bay to show a home. He has not been found."', 'It is the same suit. It is the same smile.'], opts: ['Look away'] }); foc = null; go(); }, { r: 1.9 }));
  { const c = (v, m) => Math.max(.45, Math.min(m - .45, v)); him.position.set(c(pos.x + Math.sin(yaw) * 1.9, w.W), 0, c(pos.z + Math.cos(yaw) * 1.9, w.D)); him.rotation.y = Math.atan2(pos.x - him.position.x, pos.z - him.position.z); him.visible = true; phase = 1; w.lamp.intensity = 2.2; cap('Water is dripping on the floor behind you.', 6); }
  await new Promise(go => { const own = tick; tick = dt => { own(dt); const s = seenAt(him.position); if (s.on && t > .5 || t > 9) { tick = own; go(); } }; });
  // him
  hand?.cancel(); blackOn = true; keys = {}; joy = [0, 0]; $('#cap').textContent = ''; Snd.scream(); lunge(him); him.userData.jaw = soft ? .6 : 1.9; glitch(1.4); await wait(1100); await cover(500); him.position.set(pos.x - Math.sin(yaw) * .95, 0, pos.z - Math.cos(yaw) * .95); him.rotation.y = yaw; him.userData.jaw = .25; w.lamp.position.set(pos.x + .3, 2.1, pos.z); w.lamp.intensity = 3; pitch = 0; lift(); $('#cap').textContent = '';
  await talk(him.position.clone().setY(1.6), [`"${LAST[2]}"`, `"${LAST[3]}"`], ['Go on']); Snd.sting(); glitch(1); ending('last');
}
const later2 = (ms, f) => { const w = world; setTimeout(() => { if (world === w && mode === 'walk') f(); }, ms); };
function inLibrary() {
  const w = stand(World.reading(CLERK, isNight()), [4.5, 7.3, 0], 'Public library', clock()), late = S.used >= MOVES, e = errand?.k === 'web' ? errand : null; goal(GOAL.pc); $('#leave').textContent = 'Go outside'; $('#leave').onclick = () => !blackOn && !hand && $('#dlg').hidden && goTo('street', { from: 'library' }); enterBy(w.door, 'Go outside', () => goTo('street', { from: 'library' }));
  let n = 0; spot(w.at.help, 'Ask the librarian', async () => { foc = w.at.help.clone().setY(1.5); const l = HUSH[n++ % 2]; w.who.userData.talk = 3; await ask({ who: 'Librarian', lines: [`"${l}"`], opts: ['Lower your voice'] }); w.who.userData.talk = 0; foc = null; }, { r: 2.3 });
  spot(w.at.pc, 'Sit down at computer 2', async () => { if (late) return cap('The computers are off for the weekend.'); let c = e?.c; if (!c) { const L = S.order.map(C).filter(q => !S.out[q.id]), i = await ask({ who: 'Computer 2', lines: ['Which home?'], small: 1, opts: [...L.map(q => q.name), 'None of them'] }); if (i >= L.length) return; c = L[i]; } errand = null; tick = null; spend(c, 'web'); web(c); }, { r: 1.9 });
  let t = 14 + Math.random() * 10; tick = dt => { people(w, dt); if ((t -= dt) < 0) { t = 99; Snd.under(); later2(900, () => { Snd.slam(); glitch(.5); cap('A book falls, two shelves away. Nobody is standing there.', 5); }); } };
}
function inStore(o = {}) { // before the first night, or just looking
  const c = o.c, L = S.live, w = stand(World.store(KEEPER, KIT), [3.5, 5.3, .35], 'Corner Store', ''), money = () => $('#w2').textContent = `You have ${cash(S.cash)}`, till = w.who; money(); later2(700, () => { till.userData.talk = 2; Voice.play('What are you after? It\'s late.', { room: .25, bg: 1 }); });
  const list = () => goal(c ? GOAL.store : ''); list(); const key = c ? 'home' : 'look';
  const tell = () => later2(700, async () => { if (blackOn || hand || !$('#dlg').hidden) return tell(); (S.told ||= {})[key] = 1; save(); await ask({ whole: 1, who: 'Corner Store', lines: c ? STORE : [STORE[0], 'Find a home first, and then come back.'], opts: ['Look around'] }); }); if (!S.told?.[key]) tell();
  if (c) cap('The old man at the till reads the address on your lease twice.', 6);
  for (const q of w.items) { const v = KIT[q.k], s = spot(q.p, `${v.t}, ${cash(v.cost)}`, async () => { if (!c) return cap('You have nowhere to put it. Find a home first.'); foc = q.p; const got = S.kit[q.k], one = !v.n && got, poor = S.cash < v.cost; Snd.n(2200, .07, .25); const i = await ask({ who: v.t, lines: [v.d, one ? 'You already have one.' : poor ? `It costs ${cash(v.cost)}, and you have ${cash(S.cash)}.` : `${cash(v.cost)}${v.n ? ` for ${v.n}` : ''}. You have ${cash(S.cash)}.${got ? ` You already have ${got}.` : ''}`], opts: one || poor ? ['Put it back'] : [`Buy it for ${cash(v.cost)}`, 'Put it back'] }); foc = null; if (one || poor || i) return; S.cash -= v.cost; S.kit[q.k] = (got || 0) + (v.n || 1); Snd.ding(); save(); money(); list(); if (!v.n) { q.a.visible = false; s.b.classList.add('done'); } }, { r: 1.75 }); if (!v.n && S.kit[q.k]) q.a.visible = false; }
  spot(w.at.till, 'Ask the old man', async () => { foc = w.at.till.clone().setY(1.5); till.userData.talk = 2; await ask({ who: 'Man at the till', lines: ['"What are you after? It\'s late."', c ? HUNT[c.id] ? `He reads the address. ${c.name}. He taps the skin under his eye, then points at the peephole in his own door, and shakes his head.` : `He reads the address. ${c.name}. He puts a paper bag on the counter, and does not say anything else.` : 'You are only getting warm. He lets you.'], opts: ['Never mind'] }); till.userData.talk = 0; foc = null; }, { r: 2.2 });
  const out = async () => { if (!c) return goTo('street', { from: 'store' }); if (!Object.keys(S.kit).length && await ask({ who: 'Go home with nothing?', lines: ['You have not bought anything.'], opts: ['Go home', 'Keep looking'] })) return; tick = null; L.shopped = 1; save(); nextUp(); }; $('#leave').textContent = c ? 'Go home' : 'Go outside'; $('#leave').onclick = () => !blackOn && !hand && $('#dlg').hidden && out(); enterBy(w.door, c ? 'Go home to ' + c.name : 'Go outside', out); tick = dt => people(w, dt);
}
async function arrive2(c) { // up the path to the front door, while he watches from the car
  Snd.init(); await cover(); const w = stand(World.yard(c, AGENT), [0, 0, 0], c.name, 'Mr. Whitlock waits by the car'); const [x, z, y] = w.spawn; pos.set(x, 1.52, z); yaw = y; { const Y = YARD[c.id], gx = x + 2.2, X0 = w.at.door.x, cx = gx + (X0 > gx + .2 ? -1.55 : 1.55), m = Look.out(c.id); m.position.set(cx, 0, 2.9); m.scale.setScalar(.8); w.g.add(m); w.cols.push({ x0: cx - .28, z0: 2.62, x1: cx + .28, z1: 3.18, tall: 0 }); const q = new V3(cx, .5, 2.9); spot(q, Y[0], async s => { foc = q; await hands({ type: 'hold', verb: Y[0], prop: 'reach' }); const back = closeUp(Look.get(c.id, 'y0', side(c) === 'j')); await judge(note(c, Y[0], side(c) === 'j' ? Y[1] : Y[2], 'y0'), { who: Y[0], lines: [side(c) === 'j' ? Y[1] : Y[2]] }); back(); s.b.classList.add('done'); s.b.textContent = Y[0]; foc = null; }, { vague: 'Look closer', r: 1.7 }); }
  goal(GOAL.yard); $('#leave').textContent = 'Go straight in'; const go = async () => { await cover(260); tick = null; visit(c); lift(); }; $('#leave').onclick = () => !blackOn && !hand && go(); cap(`"It's open."`, 4);  Voice.play('It\'s open,', { room: .2, bg: 1 }); enterBy(w.at.door, 'Go inside', go, 3); let q = 0; tick = dt => { people(w, dt); w.who.rotation.y = Math.atan2(pos.x - w.who.position.x, pos.z - w.who.position.z); if (!q && pos.z < 3.4) { q = 1; w.who.userData.stare = 1; Snd.creak(); cap('The curtain moves. Nobody is supposed to be in there.', 5); } }; lift();
}
const spend = (c, k) => { const d = S.done[c.id] ||= {}; S.used++; d.spent = (d.spent || 0) + 1; d[k] = 1; save(); };
const canReport = c => { if (S.job || survived() < TIP) return false; const b = S.belief[c.id]; return ready(c) && count(c, 1) >= 3 && b && b !== 'small' && !((S.done[c.id]?.tip || 0) > 1); };
async function quiz(c) {
  office(); Snd.ding(); for (const q of c.agent) { note(c, 'Mr. Whitlock', `${q.q} ${q[side(c)]}`, 'agent'); await ask({ who: q.q, lines: [q[side(c)]], opts: ['Go on'] }); }
  stage.who.userData.stare = 1; stage.dip = .4; glitch(.4); await ask({ who: 'Did somebody die there?', lines: ['He taps the flyer, and goes on smiling.'], opts: ['Leave'] }); house(c);
}

/* ---------- shop window ---------- */
const clock = () => S.used >= MOVES ? 'Friday night' : `${S.job ? `Week ${S.job.week}, ` : ''}${DAYS[S.used / PER | 0]} ${TIMES[S.used % PER]}`;
const bar = b => `<div class="bar"><span class="big">${b || 'Whitlock Realty'}</span><span>${clock()}</span><span class="pips" role="img" aria-label="${MOVES - S.used} visits left">${Array.from({ length: MOVES }, (_, i) => `<i class="${i < S.used ? 'u' : ''}"></i>`).join('')}</span></div>`;
async function board(from) {
  if (!quick()) { S.at = null; save(); return goTo('office', { from }); }
  mode = 'ui'; stage = null; S.at = null; save(); show('page'); const pg = $('#page'), late = S.used >= MOVES;
  pg.style.backgroundImage = `linear-gradient(#0a0d0ce0,#0a0d0cf2),url(${desk()})`;
  pg.innerHTML = bar() + `<div class="in"><h2 style="font-size:clamp(28px,5vw,46px)">${late ? 'Friday night' : S.job ? 'Homes to report on' : 'Homes for rent'}</h2>
  <div class="fly">${S.order.map(id => { const c = C(id), n = (S.notes[id] || []).length; return `<button class="f ${S.out[id] ? 'x' : ''}" data-id="${id}" ${S.out[id] && !(S.solved[id] && !S.job) ? 'disabled' : ''}><img alt="" data-ph="${id}"><h3>${c.name}</h3><div class="rent"><b class="big">${cash(c.rent)}</b><span>a month</span></div><small class="inc">A small inconvenience.</small>${n ? `<small><b>${n} ${n > 1 ? 'notes' : 'note'}</b></small>` : ''}${S.out[id] ? `<b class="stamp big">${S.job ? 'Filed' : S.solved[id] ? 'Closed' : 'Gone'}</b>` : ''}${S.out[id] && S.solved[id] && !S.job ? '<small class="rd">Redo this home</small>' : ''}</button>`; }).join('')}</div>
  <div class="row" style="margin-top:34px"><span class="cash">${cash(S.cash)}${S.job ? `, rent ${cash(jobRent())} on Friday` : ''}</span><button class="btn line" id="quit">${S.job ? 'Finish the week' : late ? 'Walk out with nothing' : 'Start over'}</button></div></div>`;
  pg.scrollTop = 0;
  pg.querySelectorAll('.f').forEach(b => b.onclick = () => { const c = C(b.dataset.id); Snd.paper(); S.out[c.id] ? redo(c) : house(c); });
  $('#quit').onclick = async () => { if (S.job) return endWeek(); if (late) return ending('time'); if (await ask({ who: 'Start over?', lines: ['Your notes will be lost.'], opts: ['Start over', 'Keep looking'] }) === 0) { S = fresh(); board(); } };
  for (const im of pg.querySelectorAll('[data-ph]')) { if (!im.isConnected || mode !== 'ui') return; im.src = shoot(C(im.dataset.ph), 0); await nextFrame(); }
}
function plan(c) { // drawn from the same data the rooms are built from
  const L = HOMES[c.id], R0 = L.rooms, x0 = Math.min(...R0.map(r => r[1])), z0 = Math.min(...R0.map(r => r[2])), x1 = Math.max(...R0.map(r => r[3])), z1 = Math.max(...R0.map(r => r[4])), k = Math.min(250 / (x1 - x0), 215 / (z1 - z0)), X = v => ((v - x0) * k).toFixed(1), Z = v => ((v - z0) * k).toFixed(1), fill = { carpet: '#b9b09a', lino: '#a9b0a4', dark: '#a89a84', pale: '#bdb39e', tile: '#a3b0b0', slab: '#a8abaa' };
  const line = (ax, at, a, b, col, w) => ax === 'x' ? `<path d="M${X(a)} ${Z(at)}H${X(b)}" stroke="${col}" stroke-width="${w}"/>` : `<path d="M${X(at)} ${Z(a)}V${Z(b)}" stroke="${col}" stroke-width="${w}"/>`;
  const label = ([n, a, b, d, e]) => { if (!n) return ''; const w = (d - a) * k, h = (e - b) * k, cx = X((a + d) / 2), cy = +Z((b + e) / 2), up = w < 44 && h > w, two = !up && n.length * 5.4 > w, p = n.split(' '), m = two ? [p.slice(0, Math.ceil(p.length / 2)).join(' '), p.slice(Math.ceil(p.length / 2)).join(' ')] : [n]; return m.map((t, i) => `<text x="${cx}" y="${cy + 3 + (i - (m.length - 1) / 2) * 11}" ${up ? `transform="rotate(-90 ${cx} ${cy})"` : ''} text-anchor="middle" font-size="10" font-weight="700" fill="#17191a">${t}</text>`).join(''); };
  const [dx, dz, dr] = L.door;
  return `<svg viewBox="-6 -6 ${((x1 - x0) * k + 12).toFixed(0)} ${((z1 - z0) * k + 12).toFixed(0)}" role="img" aria-label="Floor plan. ${L.note}. Front door in red." style="width:100%;max-height:250px;display:block">${R0.map(r => `<rect x="${X(r[1])}" y="${Z(r[2])}" width="${((r[3] - r[1]) * k).toFixed(1)}" height="${((r[4] - r[2]) * k).toFixed(1)}" fill="${fill[r[5]]}"/>`).join('')}${L.walls.map(w => line(w[0], w[1], w[2], w[3], '#17191a', 3.4) + (w[4] || []).map(h => line(w[0], w[1], h[0], h[1], h[4] ? '#5f8294' : '#d3cebb', h[4] ? 3.4 : 4.4)).join('')).join('')}${line(dr % 2 ? 'z' : 'x', dr % 2 ? dx : dz, (dr % 2 ? dz : dx) - .42, (dr % 2 ? dz : dx) + .42, '#8e1f1a', 6)}${R0.map(label).join('')}</svg>`;
}
const askable = c => LEADS[c.id].back.filter((q, i) => S.done[c.id]?.['p' + q[0]] && !has(c, 'q' + i) && !(S.done[c.id]['w' + q[0]] > 1)).map(q => q[1]); // clues that somebody you have met can still explain
const name = p => /^Mrs?\./.test(p.who) ? p.who : 'the ' + p.who[0].toLowerCase() + p.who.slice(1);
function house(c) {
  if (cmp && cmp.id !== c.id) cmp = null;
  mode = 'ui'; stage = null; S.at = c.id; save(); show('page'); const d = S.done[c.id] ||= {}, pg = $('#page'), late = S.used >= MOVES, ns = S.notes[c.id] || [], bel = S.belief[c.id];
  const pic = f => `<img class="pf" alt="" data-f='${JSON.stringify(f)}'>`, again = { visit: 1, web: 1 };
  const act = (k, ic, t) => `<button class="act ${d[k] ? 'did' : ''}" data-k="${k}" ${d[k] && !again[k] || late && k !== 'photo' ? 'disabled' : ''}>${ic}<span>${t}</span></button>`;
  const person = (p, i) => { if (!d['p' + i]) return act('p' + i, pic(p.f), p.who); const q = LEADS[c.id].back.findIndex(q => q[0] === i), got = has(c, 'q' + q), shut = d['w' + i] > 1, on = has(c, LEADS[c.id].back[q][1]); return `<button class="act ${got ? 'did' : ''} ${!got && !shut && on ? 'ask' : ''}" data-k="b${i}" ${got || shut || late ? 'disabled' : ''}>${pic(p.f)}<span>${p.who}</span>${got ? '' : `<em>${shut ? 'Will not talk' : on ? 'Knows more' : 'Nothing to ask yet'}</em>`}</button>`; };
  const topic = askable(c), known = survived();
  const ok = ready(c), worse = count(c, 1), small = count(c, 2), death = bel && bel !== 'small';
  pg.style.backgroundImage = `linear-gradient(#0a0d0ce0,#0a0d0cf2),url(${desk()})`;
  pg.innerHTML = bar(`<button class="btn line" id="back">Back to the listings</button>`) + `<div class="in"><div class="sheet"><div class="top"><div class="pics">${[0, 1, 2].map(i => `<img class="ph" alt="Agency photograph ${i + 1} of ${c.name}" data-i="${i}">`).join('')}</div>
  <div><h2>${c.name}</h2><p style="margin-top:6px"><b>"${c.blurb}"</b></p><p class="inc">A small inconvenience.</p>
  <div class="cmp" style="margin-bottom:16px"><div><i style="width:${c.rent / c.avg * 100}%"></i><b>${cash(c.rent)}</b></div><div><i style="width:100%"></i><b>${cash(c.avg)} next door</b></div></div>${plan(c)}</div></div>
  <div class="two"><div><h3>Investigate</h3><div class="acts">${act('photo', icon('eye'), 'Pictures')}${act('visit', icon('house'), 'Go inside')}${act('web', icon('net'), 'Library')}${act('watch', icon('moon'), 'After dark')}${c.people.map(person).join('')}${act('agent', pic(AGENT), 'Mr. Whitlock')}</div></div>
  <div><h3>Notebook <span class="ct"><b class="g">${small}</b><b class="w">${worse}</b></span></h3>${cmp ? '<p class="hint">With which note?</p>' : ''}<ul class="notes">${ns.map((n, i) => `<li class="${n.link ? 'lk' : ''}"><div>${/^(s\d|h[01]|y0)$/.test(n.k) ? `<img class="th" alt="" data-t="${n.k}">` : ''}<b>${n.src}</b>${topic.includes(n.k) ? '<i class="tp">Ask about this</i>' : ''}<p>${n.text}</p></div><button class="mk m${n.m}" data-n="${i}" aria-label="Mark: ${MK[n.m]}">${MK[n.m]}</button>${n.link ? '' : `<button class="cp ${cmp?.text === n.text ? 'on' : ''}" data-c="${i}" aria-pressed="${cmp?.text === n.text}">${cmp ? cmp.text === n.text ? 'Comparing' : 'With this' : 'Compare'}</button>`}</li>`).join('') || '<li><p>Empty.</p></li>'}</ul>${ns.length || d.spent ? '<button class="cp" id="over">Start this home over</button>' : ''}</div></div>
  <div class="dec"><div class="wh"><h3>What happened here?</h3><div class="bel" role="radiogroup" aria-label="What happened here?">${Object.entries(KIND).map(([k, v]) => `<button role="radio" aria-checked="${bel === k}" class="bl ${bel === k ? 'on' : ''}" data-b="${k}"><b>${v.t}</b></button>`).join('')}</div></div>
  ${S.job ? `<div><button class="btn red" id="file" ${ok && bel ? '' : 'disabled'}>File your report</button></div><div><button class="btn" id="bribe" ${others(c) ? '' : 'disabled'}>Take his ${cash(PAY.bribe)} and write "small"</button></div><p class="rl">${cash(S.cash)}. Rent on Friday is ${cash(jobRent())}.</p>` : `<div><button class="btn red" id="acc" ${ok && worse >= 2 && death && !d.blown ? '' : 'disabled'}>Confront the agent</button></div><div><button class="btn red" id="rep" ${known >= TIP && ok && worse >= 3 && death && !(d.tip > 1) ? '' : 'disabled'}>Report it${known < TIP ? `<small>Survive ${TIP} homes: ${known}/${TIP}</small>` : ''}</button></div><div><button class="btn" id="sign" ${ok && bel ? '' : 'disabled'}>Sign, ${cash(c.rent)} a month</button></div>`}${ok && bel && !(death && worse < 2) ? '' : `<p class="lock">${ok ? bel ? 'That is only a feeling.' : '' : looked(c) ? 'The rooms cannot tell you everything. Who else would know?' : 'You have not seen enough of the inside.'}</p>`}</div></div></div>`;
  const keep = () => { const y = pg.scrollTop; house(c); pg.scrollTop = y; };
  $('#back').onclick = () => board(c.id); pg.querySelectorAll('.notes p').forEach(p => p.onclick = () => p.classList.toggle('all'));
  if ($('#over')) $('#over').onclick = async () => { const n = d.spent || 0; if (await ask({ who: `Start ${c.name} over?`, lines: ['Your notes are erased, and you get your moves back.'], opts: ['Start this home over', 'Keep my notes'] }) === 0) { const b = d.blown; wipe(c); S.used = Math.max(0, S.used - n); if (b) S.done[c.id] = { blown: 1 }; house(c); pg.scrollTop = 0; } };
  pg.querySelectorAll('.bl').forEach(b => b.onclick = () => { S.belief[c.id] = b.dataset.b; Snd.paper(); keep(); pg.querySelector(`.bl[data-b="${b.dataset.b}"]`)?.focus({ preventScroll: true }); });
  pg.querySelectorAll('.mk').forEach(b => b.onclick = () => { const n = ns[b.dataset.n], k = b.dataset.n; n.m = (n.m + 3) % 4; save(); keep(); pg.querySelector(`.mk[data-n="${k}"]`)?.focus({ preventScroll: true }); });
  pg.querySelectorAll('.cp[data-c]').forEach(b => b.onclick = async () => { const n = ns[b.dataset.c]; Snd.paper();
    if (!cmp) { cmp = { id: c.id, text: n.text }; return keep(); } const a = cmp; cmp = null; if (a.text === n.text) return keep();
    const ka = keyOf(c, a.text), kb = keyOf(c, n.text), hit = LEADS[c.id].link[side(c)].find(l => ka && kb && l[0] !== l[1] && [ka, kb].includes(l[0]) && [ka, kb].includes(l[1]));
    if (hit) { const old = ns.some(x => x.text === hit[2]), x = note(c, 'Put together', hit[2], 'link'); x.link = 1; Snd.ok(); await judge(x, { who: old ? 'You already saw this' : 'These two belong together', lines: [hit[2]] }); } else await ask({ who: 'Nothing there', lines: ['You read them side by side, twice. They have nothing to say to each other.'] });
    keep(); });
  (async () => { for (const im of pg.querySelectorAll('.ph,.pf')) { await nextFrame(); if (!im.isConnected || mode !== 'ui') return; if (im.dataset.f) { im.src = portrait(JSON.parse(im.dataset.f)); continue; } im.src = shoot(c, +im.dataset.i); im.onclick = () => ask({ who: '', img: im.src, lines: [c.name] }); } for (const im of pg.querySelectorAll('.th')) { await nextFrame(); if (!im.isConnected || mode !== 'ui') return; const k = im.dataset.t; im.src = snap(c.id, k[0] === 's' ? k[1] : k, (k[0] === 's' ? sideOf(c, k) : side(c)) === 'j'); } })();
  pg.querySelectorAll('.act').forEach(b => b.onclick = async () => {
    const k = b.dataset.k; Snd.init();
    if (k === 'photo') { d.photo = 1; await judge(note(c, 'The pictures', c.photo, 'photo'), { who: 'The pictures', img: await clue(c), lines: [c.photo] }); return keep(); }
    if (k[0] === 'b') { const i = +k[1], q = LEADS[c.id].back.findIndex(x => x[0] === i), hint = ASK[c.id][q], L = ns.filter(n => topic.includes(n.k)); if (!has(c, LEADS[c.id].back[q][1])) return ask({ who: c.people[i].who, lines: [hint, 'You have not found anything like that yet.'] });
      const j = await ask({ who: c.people[i].who, small: 1, lines: [hint, 'What do you want to ask about?'], opts: [...L.map(n => ({ t: `<b>${n.src}</b> ${n.text.length > 54 ? n.text.slice(0, 52) + '...' : n.text}` })), 'Nothing yet'] }); if (j >= L.length) return; if (L[j].k === LEADS[c.id].back[q][1]) return meet(c, i, q + 1);
      d['w' + i] = (d['w' + i] || 0) + 1; save(); await ask({ who: c.people[i].who, lines: [d['w' + i] > 1 ? 'They tell you that you have the wrong door, and that you should not come back to it.' : 'They look at you as if you had asked about the weather on the moon. They are losing patience.'] }); return keep(); }
    if (k === 'web' && !quick()) { errand = { k, c }; return goTo('street', { from: 'office' }); } spend(c, k);
    if (k === 'watch') return watch(c); if (k === 'visit') return quick() ? visit(c) : arrive2(c); if (k === 'web') return web(c); if (k[0] === 'p') return meet(c, +k[1]);
    return quiz(c);
  });
  if (S.job) { $('#file').onclick = () => file(c); $('#bribe').onclick = () => bribe(c); return; }
  $('#acc').onclick = () => confront(c); $('#rep').onclick = () => { if (quick()) return report(c); errand = { k: 'rep', c }; goTo('street', { from: 'office' }); };
  $('#sign').onclick = async () => { office(); if (await ask({ who: 'Mr. Whitlock', lines: [`"An excellent choice. ${cash(c.rent)} a month, one year. Initial here, here, and here, where it says inconvenience."`], opts: ['Sign', 'Not yet'] }) === 0) { await hands({ type: 'rub', verb: 'Sign your name', prop: 'pen', stop: '' }); return sign(c, c.rent); } house(c); };
}

/* ---------- redo one home ---------- */
// after an ending: same home again, either with your notes or from nothing with a new truth
async function redo(c) {
  const had = (S.notes[c.id] || []).length, i = await ask({ who: `Redo ${c.name}?`, lines: ['The other homes are off the market this time. It is only you and this one.'], opts: [...(had ? [{ t: 'Keep my notes and decide again. What happened there stays the same.' }] : []), { t: 'Start it from nothing. What happened there may change.' }, 'Not now'] });
  if (i === (had ? 2 : 1)) return; const clean = !had || i === 1; stage = null; N = null;
  Object.assign(S, { live: null, over: null, cash: START, kit: {}, out: Object.fromEntries(CASES.filter(x => x !== c).map(x => [x.id, 1])) });
  delete S.solved[c.id]; if (S.done[c.id]) delete S.done[c.id].tip;
  if (clean) { wipe(c); S.truth[c.id] = Math.random() < .5 ? 'j' : 'c'; S.liar[c.id] = liarFor(c, S.truth[c.id]); S.used = 0; } else { delete S.done[c.id]?.blown; S.used = Math.min(S.used, MOVES - 5); }
  Snd.init(); const w = mode === 'walk'; if (w) { await cover(260); tick = null; } house(c); $('#page').scrollTop = 0; if (w) lift();
}
// carry on in the same town: finished homes are closed, the rest keep your notes and their secrets
function onward() { cmp = null; Object.assign(S, { live: null, over: null, at: null, cash: START, kit: {}, used: 0, job: null, order: S.order.length === BASE.length && !S.order.some(k => C(k).job) ? S.order : shuffle(BASE.map(x => x.id)), out: Object.fromEntries(Object.keys(S.solved).map(k => [k, 1])) }); Snd.init(); board(); }
const wipe = c => { cmp = null; delete S.notes[c.id]; delete S.done[c.id]; delete S.belief[c.id]; };

/* ---------- the accusation, and the bargaining ---------- */
// wrath: 0 you worked it out, .5 you knew somebody died but not how, 1 you never noticed
function sign(c, rent) { const b = S.belief[c.id], w = side(c) === 'c' || b === c.kind ? 0 : b === 'small' ? 1 : .5; S.cash = Math.max(0, S.cash - deposit(rent)); S.live = { id: c.id, free: !rent, rent, n: 1, nerve: 100, wrath: w }; save(); shop(c); }
const SAY = { super: '"Somebody died there, and nothing natural did it."', self: '"Somebody took their own life there."', homi: '"Somebody was murdered there."' };
async function report(c) { // the pay phone across the road from the agency
  const t = side(c), b = S.belief[c.id], W = 'Tip line', d = S.done[c.id], quit = () => { stage = null; Snd.hum?.set(0); Snd.wind?.set(0); house(c); }; setStage(World.booth(), '#0a0f1a', 'Pay phone, Queen Street', 'Minus nineteen');
  if (!await hands({ type: 'hold', secs: 1.2, verb: 'Pick up the receiver', prop: 'phone', stop: 'Walk away' })) return quit(); if (!await hands({ type: 'turn', verb: 'Dial the tip line', prop: 'dial', stop: 'Hang up' })) return quit();
  if (!self.jiko.auto) { Snd.ring(); await wait(1500); Snd.ring(); await wait(1400); FX.phone(); }
  if (await ask({ who: W, lines: ['"Marrow Bay tip line. This call is recorded. What are you reporting?"', `${c.name}.`], opts: [{ t: SAY[b], cls: 'red' }, 'Hang up'] })) return quit();
  if (t === 'c') { await ask({ who: W, lines: ['Typing. More typing. Then the typing stops.', '"I have that address here. Nobody has died at that address."'], opts: ['"Are you sure?"'] }); await ask({ who: W, lines: ['"Stay where you are, please. We\'re sending a car to talk to you about false reports."'], opts: ['Wait for the car'] }); return ending('false', c); }
  if (b !== c.kind) { d.tip = (d.tip || 0) + 1; save(); await ask({ who: W, lines: ['"That doesn\'t match what I have on file for that address."', d.tip > 1 ? '"Please don\'t call about this again."' : '"Call back when you\'re sure what you\'re telling me."'], opts: ['Hang up'] }); return quit(); }
  let ev = (S.notes[c.id] || []).filter(n => !/^(agent|photo)$/.test(n.k)).sort((a, b) => (b.m === 1) - (a.m === 1) || (a.m === 3) - (b.m === 3)), pts = 0;
  for (let i = 0; i < 3 && ev.length; i++) { const L = ev.slice(0, 20), k = await ask({ who: W, small: 1, lines: [['"Go on. What makes you say that?"', '"All right. What else?"', '"One more. Take your time."'][i]], opts: L.map(n => ({ t: `<b>${n.src}</b> ${n.text.length > 54 ? n.text.slice(0, 52) + '...' : n.text}` })) }); pts += worth(c, L[k]); ev = ev.filter(x => x !== L[k]); FX.keys(); }
  if (pts < 6) { d.tip = (d.tip || 0) + 1; save(); await ask({ who: W, lines: ['"I can\'t open a file on talk."', d.tip > 1 ? '"Please don\'t call about this again."' : '"Papers. Records. Something somebody wrote down. Then call me back."'], opts: ['Hang up'] }); return quit(); }
  stage.dip = .8; glitch(.6); await ask({ who: W, lines: ['"You\'re the fourth person to call about that address. You\'re the first one with proof. Stay on the line, please."', 'Across the road, somebody turns off the lights.'], opts: ['Stay on the line'] }); return ending('report', c);
}
async function confront(c) {
  const ns = S.notes[c.id] || [], t = side(c), b = S.belief[c.id], W = 'Mr. Whitlock'; office();
  if (await ask({ who: W, lines: [`"Back again! ${c.name}, yes? You have a serious face today."`], opts: [{ t: SAY[b], cls: 'red' }, 'Never mind'] })) return house(c);
  if (t === 'c') {
    await ask({ who: W, lines: [`"${c.truth.c}"`], opts: ['"I..."'] });
    stage.who.userData.stare = 1; await ask({ who: W, lines: ['"It\'s a small town. The landlords share a list." He is already dialling. "I\'m sorry about this, I really am. It\'s minus twenty-two out. Do up your coat."'], opts: ['Go outside'] }); return ending('wrong', c);
  }
  stage.who.userData.stare = 1; stage.dip = .7; glitch(.8); Snd.o(55, 3, .3);
  if (b !== c.kind) { S.done[c.id].blown = 1; save(); await ask({ who: W, lines: ['The smile goes out. Then, slowly, it comes back. You were guessing, and now he knows it.', '"The rent is the rent. It\'s still available, if you would like to find out."'], opts: ['Leave'] }); return house(c); }
  await ask({ who: W, lines: [`"${c.truth.j}" He says it to the desk. "I did say there was an inconvenience."`], opts: ['"Small. You said small."'] });
  await ask({ who: W, lines: ['"What do you want?"', `${cash(c.rent)}.`], opts: ['Put your evidence on the desk'] });
  bargain(c, ns.filter(n => !/^(agent|photo)$/.test(n.k)));
}
async function bargain(c, ev) {
  const W = 'Mr. Whitlock', re = { 1: ['"People say things." But he writes a new number.', '"That\'s only talk." He crosses out a number anyway.'], 2: ['He turns it face down so he does not have to look at it.', '"You went through the furniture," he says, almost with respect.', 'He loosens his tie.'], 3: ['"Where did you get that?" His voice has lost its shape.', 'He reads it twice. His hands are not steady.', '"Who else has seen this?"'] }; let pts = 0, pat = 2;
  const now = () => Math.max(0, Math.round(c.rent * (1 - pts / 12) / 10) * 10); ev = [...ev].sort((a, b) => (b.m === 1) - (a.m === 1) || (a.m === 3) - (b.m === 3)); let lines = ['"Well?"'];
  for (;;) {
    const r = now(), last = !ev.length || !pat || !r, L = ev.slice(0, 20);
    if (!r) lines.push('"No rent. No deposit. Live there quietly until people forget, and I can take that line off the flyer. Please. Just stay."');
    const i = await ask({ who: W, small: 1, lines: [...lines, `<b class="of">His offer: ${r ? cash(r) + ' a month' : 'live there free'}</b>`], opts: [...(last ? [] : L.map(n => ({ t: `<b>${n.src}</b> ${n.text.length > 54 ? n.text.slice(0, 52) + '...' : n.text}` }))), { t: r ? `Take the deal at ${cash(r)}` : 'Take the keys', cls: 'red' }, 'Walk away from this home'] }), m = last ? 0 : L.length;
    if (i === m) return sign(c, r); if (i === m + 1) { S.out[c.id] = 1; save(); return board(); }
    const n = L[i], w = worth(c, n); ev = ev.filter(x => x !== n); if (w) { pts += w; stage.dip = .3; Snd.o(60, 1.4, .25); lines = [pick(re[w])]; } else { pat--; Snd.creak(); lines = [pat ? '"That?" He laughs, and means it. "Whoever told you that was having fun with you." He is leaning back now.' : '"No. We\'re finished." He closes the folder. "That\'s my last number."']; }
  }
}

/* ---------- the corner store ---------- */
function shop(c) {
  if (!quick()) return void goTo('store', { c });
  mode = 'ui'; stage = null; show('page'); const pg = $('#page'), L = S.live, knows = L.wrath === 0 && side(c) === 'j', back = shot('store', 960, 600, () => { const o = World.meet('counter', { hair: '#3a3530', cut: 'cap', top: '#4a5a4c', old: 1 }, 'Corner Store'); o.open(1); setScene(o.g, '#050505'); torch.intensity = 0; R.toneMappingExposure = 1.1; aim(...o.cam); }), pics = Object.fromEntries(Object.keys(KIT).map(k => [k, thing(k)]));
  const draw = () => { const y = pg.scrollTop; pg.style.backgroundImage = `linear-gradient(#0a0d0cb0,#0a0d0cf0 70%),url(${back})`; pg.innerHTML = `<div class="bar"><span class="big">Corner Store</span><span></span></div><div class="in"><h2 style="font-size:clamp(28px,5vw,46px)">${cash(S.cash)}</h2>${STORE.map(l => `<p>${l}</p>`).join('')}
    <div class="shop">${Object.entries(KIT).map(([k, v]) => { const got = S.kit[k], one = !v.n && got; return `<button class="it" data-k="${k}" ${S.cash < v.cost || one ? 'disabled' : ''}><img alt="" src="${pics[k]}"><b class="big">${v.t}</b><span>${v.d}</span><em>${one ? 'Bought' : cash(v.cost) + (v.n ? ` for ${v.n}` : '')}${v.n && got ? `, you have ${got}` : ''}</em></button>`; }).join('')}</div><div class="row" style="margin-top:28px"><button class="btn" id="in">Go home</button></div></div>`; pg.scrollTop = y;
    pg.querySelectorAll('.it').forEach(b => b.onclick = () => { const k = b.dataset.k, v = KIT[k]; S.cash -= v.cost; S.kit[k] = (S.kit[k] || 0) + (v.n || 1); Snd.ding(); save(); draw(); }); $('#in').onclick = () => { L.shopped = 1; save(); nextUp(); }; };
  draw(); pg.scrollTop = 0; Voice.play('What are you after? It\'s late.', { room: .12 });
}

/* ---------- walking ---------- */
let hush = 0, keys = {}, yaw = 0, pitch = 0, pos = new V3(), foc = null, bob = 0, joy = [0, 0], spots = [], capT = 0, tick = null;
const cap = (t, s = 4.5) => { $('#cap').textContent = t; $('#cap').style.opacity = 1; capT = s; };
function enter(c, o) { o.truth = side(c); if (!o.night) o.sides = [0, 1, 2, 3].map(k => sideOf(c, 's' + k) === 'j'); world = World.interior(c, o); const [x, z, y] = world.L.spawn; stage = null; foc = null; flakes = null; setScene(world.g, o.night ? '#05070b' : '#dfe8ec'); pos.set(x, 1.52, z); yaw = y; pitch = -.05; cam.fov = 70; keys = {}; joy = [0, 0]; size(); show('hud'); $('#leave').hidden = false; mode = 'walk'; spots = []; $('#pts').innerHTML = ''; tick = null; world.free = walkable(); }
function walkable() { // every spot on the floor you can really stand on
  const R = .26, s = .2, hit = (x, z) => world.cols.some(k => x > k.x0 - R && x < k.x1 + R && z > k.z0 - R && z < k.z1 + R), seen = new Set(), out = [], q = [[0, 0]];
  while (q.length && out.length < 3000) { const [a, b] = q.pop(), k = a + ',' + b, x = pos.x + a * s, z = pos.z + b * s; if (seen.has(k)) continue; seen.add(k); if (hit(x, z)) continue; out.push([x, z]); q.push([a + 1, b], [a - 1, b], [a, b + 1], [a, b - 1]); }
  return out;
}
function spot(p, label, fn, o = {}) { const b = document.createElement('button'); b.className = 'pt'; b.textContent = o.vague || label; b.hidden = true; const s = { p, b, fn, l: label, r: o.r || 2.2, ...o }; b.onclick = () => !blackOn && !hand && s.fn(s); $('#pts').append(b); spots.push(s); return s; }
const drop = s => { if (!s) return; s.b.remove(); spots = spots.filter(x => x !== s); };
/* ---------- what to do next: one line at a time ---------- */
// It says what is wrong, and roughly where to look. It never says what to press or which answer is right.
const PLACE = { door: 'Front door', curtain: 'Window', table: 'Table', tap: 'Sink', stove: 'Stove', fridge: 'Fridge', basin: 'Mirror', boxes: 'Boxes', lamp: 'Light', uv: 'Floor', closet: 'Closet', bath: 'Bathtub', bed: 'Bed' };
const GOAL = {
  back2: 'He is waiting at his desk.', one: 'One door in here has never been open.',
  street: 'One window on this street is full of cheap homes.', back: 'Somebody in town knows more than he does.', papers: 'The library keeps old newspapers.', tell: 'Somebody should be told. Not on his telephone.',
  office: 'Some homes on his walls are too cheap for their street.', late: 'The week is over.', pc: 'Old papers are kept on a computer now.', store: 'You cannot afford it all. What did the home tell you?',
  yard: 'Something was left outside the home.', inside: 'Things in here were cleaned, moved or covered up.', uv: 'Some marks only show in the dark.', enough: 'You have seen what there is to see.',
  chore: { door: 'Something by the way in is not finished.', curtain: 'Too much of the night is getting in.', table: 'Something is waiting for you at the table.', tap: 'Dinner is not quite over.', stove: 'You have not eaten yet.', fridge: 'There is a smell in the kitchen.', basin: 'You are not ready for bed yet.', boxes: 'You are still living out of boxes.', lamp: 'One of the lights is failing.', uv: 'There is a mark you keep looking at.', closet: 'Something small has been in the closet.', bath: 'Something is waiting to be washed.' },
  ways: 'Somebody may have tried to get in. Are any marks new?', block: 'You own one heavy crate. Where is it needed most?', sleep: 'There is nothing left to do but sleep.',
  noise: { tap: 'Water is running somewhere it should be off.', bath: 'Something is slowly filling up.', door: 'There is a sound at the way in.', phone: 'Something is ringing in the dark.', closet: 'Something is sliding along a rail.', xmirror: 'Something is breathing, close to glass.', xfridge: 'Cold light is spilling across the kitchen.', xunder: 'The scratching is low down, where you sleep.', xwindow: 'Something is tapping on glass.', xceiling: 'The steps are above you.', xbox: 'Something you carried in is ticking.', xburner: 'You can smell something hot.', xtub: 'The humming has an echo, like tiles.' },
  sig: { maple: 'Something is whistling in the kitchen.', quarry: 'Something is scraping behind wood.', lakeshore: 'Metal is turning, very quietly.', bakery: 'Something moved, behind a small iron door.', birch: 'The knocking is not at the door.', aurora: 'Somebody is whistling, but not in any room.', cedar: 'Something is pumping, low down.', ferry: 'There are voices, and a blue light.', chapel: 'A bell is ringing. It is not far.', beacon: 'You can hear water, where there is only wall.' },
  fuse: ['Something small was dropped on the floor.', 'Fuses belong in a box, close to the way in.'], follow: ['The sound is under the floor. It gets louder.', 'It has moved. Keep your head low.', 'It has moved again. It knows you are following.'], vigil: ['You dropped some candle ends when you moved in.'], keep: ['Some of what is on the floor is not yours.'],
  listen: 'Somebody may knock. Would you know him by it?', final: 'It has stopped moving. It wants to be understood.', quiet: 'It is quiet. The covers are the safest place.', seen: 'It has seen you. It only looks where it can see.',
  board: 'One floorboard sounds hollow when you walk on it.', code: 'It needs three numbers. Daylight is hiding them.', lost: 'Somebody dropped something in one of the rooms.', free: 'The neighbours may say more by daylight.', dusk: 'It is getting dark.' };
const goal = (t, n) => { $('#task').innerHTML = t ? `<li>${t}${n ? ` <i>${n}</i>` : ''}</li>` : ''; };
const tasks = l => $('#task').innerHTML = l.map(x => `<li class="${x[1] ? 'd' : ''}">${x[0]}</li>`).join('');
function clear(ax, az, bx, bz) { // wall between two points?
  const dx = bx - ax, dz = bz - az;
  for (const k of world.cols) { if (!k.tall) continue; let t0 = 0, t1 = .94;
    for (const [o, d, lo, hi] of [[ax, dx, k.x0, k.x1], [az, dz, k.z0, k.z1]]) { if (Math.abs(d) < 1e-6) { if (o < lo || o > hi) { t0 = 2; } continue; } let a = (lo - o) / d, b = (hi - o) / d; if (a > b) [a, b] = [b, a]; t0 = Math.max(t0, a); t1 = Math.min(t1, b); }
    if (t0 < t1) return false; }
  return true;
}
addEventListener('keydown', e => { if (mode !== 'walk' || hand || !$('#dlg').hidden) return; if (/Digit[1-6]/.test(e.code)) $('#kit').children[e.code[5] - 1]?.click(); keys[e.code] = 1; if (e.code === 'KeyE') { spots.find(s => s.b.classList.contains('n'))?.b.click(); } if (/Arrow|Space/.test(e.code) && e.target.tagName !== 'BUTTON' || /Arrow/.test(e.code)) e.preventDefault(); });
addEventListener('keyup', e => delete keys[e.code]); addEventListener('blur', () => keys = {});
{ let id = null, lx, ly; const g = $('#gl');
  g.onpointerdown = e => { id = e.pointerId; lx = e.clientX; ly = e.clientY; g.setPointerCapture(id); document.activeElement?.blur?.(); };
  g.onpointermove = e => { if (e.pointerId !== id || mode !== 'walk' || blackOn || hush) return; const k = e.pointerType === 'touch' ? .0062 : .0042; yaw += (e.clientX - lx) * k; pitch = Math.max(-1.35, Math.min(1.35, pitch + (e.clientY - ly) * k)); lx = e.clientX; ly = e.clientY; };
  g.onpointerup = g.onpointercancel = () => id = null;
  const p = $('#pad'), kn = p.firstElementChild; let pid = null; const mv = e => { const r = p.getBoundingClientRect(); let x = (e.clientX - r.left) / r.width * 2 - 1, y = (e.clientY - r.top) / r.height * 2 - 1; const l = Math.max(1, Math.hypot(x, y)); joy = [x / l, y / l]; kn.style.transform = `translate(${joy[0] * 38}px,${joy[1] * 38}px)`; };
  p.onpointerdown = e => { pid = e.pointerId; p.setPointerCapture(pid); mv(e); }; p.onpointermove = e => e.pointerId === pid && mv(e); p.onpointerup = p.onpointercancel = () => { pid = null; joy = [0, 0]; kn.style.transform = ''; }; }
function walk(dt) {
  const v = new V3(); const stop = hush || blackOn || !!hand || !!foc || !$('#dlg').hidden;
  if (foc) { const x = foc.x - pos.x, z = foc.z - pos.z, h = Math.max(.25, Math.hypot(x, z)), k = calm ? 1 : Math.min(1, dt * 5), dy = ((Math.atan2(-x, -z) - yaw) % 6.2832 + 9.4248) % 6.2832 - Math.PI; yaw += dy * k; pitch += (Math.max(-1.3, Math.atan2(foc.y - pos.y, h) - .16) - pitch) * k; cam.fov += (58 - cam.fov) * k; cam.updateProjectionMatrix(); } else if (cam.fov < 69.9) { cam.fov = calm ? 70 : Math.min(70, cam.fov + dt * 60); cam.updateProjectionMatrix(); }
  if (!stop) {
    if (keys.ArrowLeft || keys.KeyQ) yaw += 1.9 * dt; if (keys.ArrowRight) yaw -= 1.9 * dt;
    let f = (keys.KeyW || keys.ArrowUp ? 1 : 0) - (keys.KeyS || keys.ArrowDown ? 1 : 0) - joy[1], s = (keys.KeyD ? 1 : 0) - (keys.KeyA ? 1 : 0) + joy[0];
    const l = Math.max(1, Math.hypot(f, s)), sp = 1.75 * dt / l; f *= sp; s *= sp;
    const dx = -Math.sin(yaw) * f + Math.cos(yaw) * s, dz = -Math.cos(yaw) * f - Math.sin(yaw) * s, r = .24;
    const hit = (x, z) => world.cols.some(c => x > c.x0 - r && x < c.x1 + r && z > c.z0 - r && z < c.z1 + r);
    if (!hit(pos.x + dx, pos.z)) pos.x += dx; if (!hit(pos.x, pos.z + dz)) pos.z += dz;
    const m = Math.hypot(dx, dz); if (m > .001) { const b = bob; bob += m * 4.4; if ((b / Math.PI | 0) !== (bob / Math.PI | 0)) { Snd.step(); if (world.hollow && Math.hypot(world.hollow[0] - pos.x, world.hollow[1] - pos.z) < .85) { Snd.o(74, .22, .5); Snd.n(210, .14, .7, 0, 3); } } }
  }
  cam.position.set(pos.x, pos.y + (calm ? 0 : Math.sin(bob * 2) * .014), pos.z); cam.rotation.set(pitch, yaw, 0); cam.updateMatrixWorld();
  let best = null, bd = .3; const q = new V3();
  for (const s of spots) { const d = Math.hypot(s.p.x - pos.x, s.p.z - pos.z); q.copy(s.p).project(cam); const on = !stop && (!s.when || s.when()) && d < (s.far?.() ? 5 : s.r) && q.z < 1 && Math.abs(q.x) < .96 && Math.abs(q.y) < .9 && clear(pos.x, pos.z, s.p.x, s.p.z);
    s.b.hidden = !on; s.b.classList.remove('n'); s.b.classList.toggle('far', on && d >= s.r); if (on) { const hw = Math.min(110, s.b.offsetWidth / 2 + 8); s.b.style.left = Math.max(hw, Math.min(innerWidth - hw, (q.x + 1) / 2 * innerWidth)) + 'px'; s.b.style.top = Math.max(130, (1 - q.y) / 2 * innerHeight) + 'px'; const e = Math.hypot(q.x, q.y); if (e < bd && d < s.r) { bd = e; best = s; } } }
  best?.b.classList.add('n');
  if (capT > 0 && (capT -= dt) <= 0) $('#cap').style.opacity = 0;
}
const HELP = matchMedia('(hover:hover) and (pointer:fine)').matches && !/SmallInconvenienceApp/.test(navigator.userAgent) ? 'Drag to look. W A S D to walk. E to use.' : 'Drag to look.';
let uv = false;
function setUV(on) { uv = on; World.light(world, on ? 'uv' : 'day'); torch.color.set(on ? '#7b52ff' : '#fff1d8'); torch.intensity = on ? 15 : 0; $('#fear').style.opacity = on ? .7 : .3; $('#uv').textContent = on ? 'Blinds up' : 'Blacklight'; $('#uv').setAttribute('aria-pressed', on); }
function roomOf(c, p) { let b = null, m = 9; for (const [n, x0, z0, x1, z1] of HOMES[c.id].rooms) { const d = Math.hypot(Math.max(x0 - p.x, 0, p.x - x1), Math.max(z0 - p.z, 0, p.z - z1)); if (d < m - .01) { m = d; b = n; } } return b || 'Closet'; }
function visit(c) {
  Snd.init(); enter(c, {}); World.light(world, 'day'); R.toneMappingExposure = .56; setUV(false); $('#uv').hidden = false; $('#uv').onclick = () => { setUV(!uv); Snd.slide(); cap(uv ? 'You pull the blinds and switch on the blacklight.' : 'You let the daylight back in.'); }; $('#nerve').hidden = true; Snd.hum?.set(.25); Snd.wind?.set(.07);
  $('#w1').textContent = c.name; $('#w2').textContent = S.job ? 'City inspection' : 'He waits in the car'; $('#leave').textContent = 'Leave'; cap(HELP, 8);
  const d = S.done[c.id], t = side(c), seen = d.seen ||= {}, H = STORY[c.id].hand, L = LEADS[c.id]; let n0 = 0;
  const todo = [], aim2 = () => { const all = world.spots.length + L.hide.length + 1, n = Object.keys(seen).length, left = todo.filter(x => !seen[x.k]), last = left.find(x => x.k !== 'u'); goal(!left.length ? GOAL.enough : !last ? GOAL.uv : left.filter(x => x.k !== 'u').length < 3 ? `Not finished yet: ${roomOf(c, last.p)}` : GOAL.inside, `${n}/${all}`); };
  const thing = (p, label, k, first, rest, act, o) => { const x = spot(p, label, async () => { foc = p; const done = await hands({ type: act[0], verb: act[1], prop: k === 'u' ? 'torch' : k[0] === 'h' ? VIS[c.id].h[k[1]] : VIS[c.id].s[k], }); if (!done) { foc = null; return; } seen[k] = 1; x.b.classList.add('done'); x.b.textContent = label; Snd.creak(); const back = closeUp(k === 'u' ? Look.uv(world.ref.uv.material.map, c.id) : Look.get(c.id, k, (/^\d/.test(k) ? sideOf(c, 's' + k) : t) === 'j'), k === 'u'); await judge(note(c, label, first + ' ' + rest, /^\d/.test(k) ? 's' + k : k), { who: label, lines: [first, rest] }); back(); foc = null; aim2(); stir(++n0, c); }, { vague: 'Look closer', r: 1.7, ...o }); x.k = k; x.far = () => !seen[k] && todo.filter(y => !seen[y.k] && y.k !== 'u').length < 3; todo.push(x); if (seen[k]) { x.b.classList.add('done'); x.b.textContent = label; } };
  world.spots.forEach(s => { const p = c.props[s.prop]; thing(s.pos, p.l, '' + s.prop, p.t, said(c, 's' + s.prop), H.s[s.prop]); });
  L.hide.forEach((h, i) => thing(world.ref.at[h[0]], h[1], 'h' + i, h[2], pickT(h, t), H.h[i]));
  thing(world.ref.at.uv, L.uv.l, 'u', L.uv.t, L.uv[t], ['hold', 'Hold the light on it'], { when: () => uv, r: 2.2 }); aim2();
  $('#leave').onclick = () => { hand?.cancel(); setUV(false); tick = null; Snd.hum?.set(0); Snd.wind?.set(0); house(c); };
}
// The home reacts while you are in it. The same things happen whether or not somebody died, so they prove nothing.
let stirs = [];
function stir(n, c) {
  if (n === 1) stirs = shuffle(['slam', 'whisper', 'dark']); if (n === 3) return whitlock(); if (n === 5 && Math.random() < .5) return passer(c); if (n % 2 && n !== 1) return; const k = stirs.pop(), here = world; if (!k) return;
  setTimeout(() => { if (mode !== 'walk' || world !== here || N) return; if (k === 'slam') { Snd.slam(); glitch(.9); cap('A door slams in another room. The windows are shut.'); } if (k === 'whisper') { Snd.whisper(); Voice.wall(); glitch(.4); cap('A radio, maybe. Next door, maybe.'); } if (k === 'dark') { const was = uv; World.light(world, 'dark'); Snd.o(52, 2.5, .4); glitch(.7); setTimeout(() => { if (mode === 'walk' && world === here) { World.light(world, was ? 'uv' : 'day'); cap('A cloud over the sun. It took its time.'); } }, 1700); } }, 1600);
}
function whitlock() { // he said he would wait in the car
  const m = World.person(AGENT), here = world; m.visible = false; world.g.add(m); let st = 0, t = 2.5; m.userData.stare = 1;
  tick = dt => { if (world !== here || foc || hand || !$('#dlg').hidden) return; m.userData.tick(dt, calm); const dx = m.position.x - pos.x, dz = m.position.z - pos.z, D = Math.hypot(dx, dz), a = Math.atan2(-dx, -dz), off = Math.abs(((a - yaw) % 6.2832 + 9.4248) % 6.2832 - Math.PI), seen = off < .55 && clear(pos.x, pos.z, m.position.x, m.position.z);
    if (st === 0 && (t -= dt) < 0) { const o = world.free.filter(([x, z]) => { const X = x - pos.x, Z = z - pos.z, q = Math.hypot(X, Z), w = Math.abs(((Math.atan2(-X, -Z) - yaw) % 6.2832 + 9.4248) % 6.2832 - Math.PI); return q > 1.3 && q < 2.4 && w > 1.9 && clear(pos.x, pos.z, x, z); }); if (!o.length) { t = .5; return; } const p = pick(o); m.position.set(p[0], 0, p[1]); m.visible = true; st = 1; t = 14; Snd.creak(); cap('A floorboard, close behind you.'); }
    if (st) m.rotation.y = Math.atan2(-dx, -dz);
    if (st === 1) { t -= dt; if (seen) { st = 2; Snd.sting(); glitch(1); Voice.play('Everything all right?', { room: .5 }); m.userData.talk = 1.2; cap('"Everything all right?" says Mr. Whitlock. You did not hear the door.', 6); t = 2.5; } else if (t < 0) { m.visible = false; tick = null; } }
    else if (st === 2) { t -= dt; if (D < .55) t = 0; if (t < 0 && (!seen || t < -4)) { m.visible = false; tick = null; if (seen) { glitch(1); } $('#w2').textContent = 'Mr. Whitlock says he was in the car'; } } };
}

/* ---------- watching after dark ---------- */
let W = null;
function watch(c) {
  Snd.init(); stage = null; street(c, true); const o = World.lookout(c, scene, side(c)), [p, t, f] = extCam(c); aim(p, t, f); W = { ...o, t: 0, from: new V3(...t), f, c }; mode = 'watch'; show('hud'); $('#leave').hidden = false; $('#pts').innerHTML = ''; spots = []; $('#uv').hidden = $('#nerve').hidden = true; $('#fear').style.opacity = .5; tasks([]);
  $('#w1').textContent = c.name; $('#w2').textContent = '23:05, minus nineteen'; $('#leave').textContent = 'Skip ahead'; $('#leave').onclick = () => W && (W.t = Math.max(W.t, 6.2)); $('#cap').textContent = 'You stand across the road and stamp your feet.'; $('#cap').style.opacity = 1; Snd.hum?.set(.3); Snd.wind?.set(.28);
}
function watching(dt) {
  const w = W; if (!w) return; w.t += dt; const e = Math.min(1, Math.max(0, (w.t - 1.5) / 5)), k = calm ? (w.t > 1.5 ? 1 : 0) : e * e * (3 - 2 * e); const [p, , f] = extCam(w.c); if (w.c.type === 'block') cam.position.y = p[1] + (w.p.y + 1 - p[1]) * k;
  cam.fov = f + ((w.c.floors ? 6.2 : w.c.id === 'maple' || w.c.id === 'bakery' ? 12.5 : 10.5) * (innerWidth < innerHeight ? 1.5 : 1) - f) * k; { const q = w.from.clone().lerp(w.p, k); q.y -= cam.position.distanceTo(w.p) * Math.tan(cam.fov * .0087) * .42 * k; cam.lookAt(q); } cam.updateProjectionMatrix(); w.lit.material.opacity = Math.min(1, Math.max(0, (w.t - 4.2) / 1.6)); w.tick(Math.max(0, w.t - 4.2), dt, w.lit.material.opacity, calm);
  if (w.t > 4.2 && !w.s) { w.s = 1; Snd.o(64, 2.4, .25); $('#cap').textContent = LEADS[w.c.id].watch.t; }
  if (w.t > 6.4 && !w.d) { w.d = 1; $('#leave').hidden = true; const L = LEADS[w.c.id].watch, t = side(w.c); (async () => { while (!await hands({ type: 'hold', secs: 2.6, verb: 'Hold the binoculars steady', line: L.t, stop: '', prop: 'binoc' })); if (!self.jiko.auto) await wait(2600); glitch(.25); Snd.o(58, 2, .4); await judge(note(w.c, 'After dark', L.t + ' ' + L[t], 'w'), { who: 'After dark', lines: [L.t, L[t]] }); W = null; Snd.hum?.set(0); Snd.wind?.set(0); house(w.c); })(); }
}

/* ---------- living there ---------- */
let N = null;
const SRC = c => ({
  tap: { p: world.ref.at.tap, l: 'Turn off the tap', every: .8, s: () => Snd.drip(), j: 'It was open all the way. You closed it before bed.', c: 'A worn washer. You tighten it by hand.' },
  bath: { p: world.ref.at.bath, l: 'Pull the plug', every: 1.1, r: 2, s: () => { Snd.n(1400, .9, .13, 0, .6); Snd.drip(); }, on: () => world.ref.water.position.y = .47, off: () => world.ref.water.position.y = .12, j: 'The bath is full. The water is warm.', c: 'The tap was dripping. The bath has a few centimetres in it.' },
  door: { p: world.ref.at.door, l: 'Look through the peephole', every: 6, s: () => Snd.knock(3, .3), j: 'Nobody. The hall light is on, and it only comes on for people.', c: 'Your neighbour, very drunk, on the wrong floor. "Sorry," he says. "Sorry. Sorry."' },
  phone: { p: world.ref.at.table, l: 'Answer your phone', every: 2.6, s: () => Snd.ring(), j: 'Your own voice says, "I\'m already home."', c: 'A wrong number, looking for a pizza place.' },
  ...(c.id === 'quarry' ? {} : { closet: { p: world.ref.at.closet, l: 'Slide the closet shut', every: 5, s: () => Snd.slide(), on: () => world.ref.slide(1), off: () => { world.ref.slide(0); Snd.slide(); }, j: 'Something on the inside helps you close it.', c: 'The floor is not level. It rolls open by itself.' } }),
  sig: { p: world.ref.at[world.L.sig].clone(), every: 2.8, s: () => Snd.sig[c.id](), ...c.sig }
});
const DO = { tap: ['turn', 'Turn the tap off', 'tap'], bath: ['hold', 'Reach down and pull the plug', 'reach'], door: ['hold', 'Put your eye to the peephole', 'eye'], phone: ['hold', 'Pick it up', 'phone'], closet: ['hold', 'Push the closet shut', 'push'] }, SIG = { cedar: 'breaker', ferry: 'screw', chapel: 'reach', beacon: 'cloth', maple: 'pot', quarry: 'reach', lakeshore: 'lock', bakery: 'door', birch: 'reach', aurora: 'reach' };
const total = () => side(C(S.live.id)) === 'j' ? HUNT[S.live.id] ? 3 : 4 : 2;
/* ---------- protecting yourself ---------- */
const SHORT = { salt: 'Salt', candle: 'Candle', bell: 'Bell', camera: 'Camera', radio: 'Radio', wedge: 'Wedge', horn: 'Horn', shoe: 'Horseshoe' };
function kitBar() { const b = $('#kit'); b.hidden = !Object.keys(S.kit).length || N?.phase === 'evening' && !N.ways; b.innerHTML = Object.keys(KIT).filter(k => S.kit[k] !== undefined).map((k, i) => { const v = KIT[k]; return `<button data-k="${k}" ${v.n && !S.kit[k] || !v.n ? 'disabled' : ''}>${SHORT[k]}${v.n ? ` <b>${S.kit[k]}</b>` : ''}</button>`; }).join(''); b.querySelectorAll('button').forEach(x => x.onclick = () => use(x.dataset.k)); }
async function use(k) {
  if (blackOn || hand || !N || N.safe || !(S.kit[k] > 0) || !$('#dlg').hidden) return; const c = N.c, kind = c.kind, h = N.gh, G = N.g;
  if (k === 'wedge') { if (!N.ways) { if (!await hands({ type: 'hold', verb: 'Push the wedge under the door', prop: 'wedge', stop: 'Stop' })) return; cap(N.jiko ? 'It was never going to use the door.' : 'The draft stops. That is something.'); S.kit[k]--; save(); return kitBar(); } const e = Object.entries(N.ways).map(([q, w]) => [q, w, Math.hypot(w.p.x - pos.x, w.p.z - pos.z)]).sort((a, b) => a[2] - b[2])[0]; if (e[2] > 2.2) return cap('It has to go against something that opens.'); if (!await hands({ type: 'tap', n: 5, verb: 'Kick the wedge in tight', prop: 'wedge', stop: 'Stop' })) return; N.wedge = e[0]; S.kit[k]--; save(); kitBar(); return cap(`${e[1].l[0].toUpperCase() + e[1].l.slice(1)} will hold, once.`); }
  if (k === 'horn') { S.live.loud = 1; FX.horn(); glitch(.6); S.kit[k]--; save(); kitBar(); if (N.in) N.in.done = 'horn'; else if (N.v?.k) { N.v.did = 'horn'; N.v.gone = 1; } else { cap(N.jiko ? 'The whole street hears it. If anybody was wondering, they know now.' : 'Somebody shouts at you to go to bed.'); if (N.ways) seem(N.know + 1); } return; }
  if (N.ways && N.jiko && /salt|bell/.test(k)) { if (!await hands({ type: k === 'salt' ? 'turn' : 'tap3', verb: k === 'salt' ? 'Pour a line of salt' : 'Ring the bell', prop: k === 'salt' ? 'salt' : 'handbell', stop: 'Stop' })) return; S.kit[k]--; save(); kitBar(); if (k === 'bell') seem(N.know + 1); return cap(k === 'salt' ? 'It is only salt. He is only a man. He would step over it.' : 'It is a very clear sound. It carries all the way to the road.'); }
  if (N.in && k === 'camera') { const d = Math.hypot(N.in.m.position.x - pos.x, N.in.m.position.z - pos.z); flash(); S.kit[k]--; save(); kitBar(); if (d < 5 && clear(pos.x, pos.z, N.in.m.position.x, N.in.m.position.z)) { S.live.photo = 1; N.in.done = 'photo'; } else cap('The print shows an empty doorway. He is in another room.'); return; }
 
  if (k === 'salt') { if (!await hands({ type: 'turn', verb: 'Pour a ring of salt around yourself', prop: 'salt', stop: 'Stop' })) return; const m = World.saltRing(pos.x, pos.z); world.g.add(m); N.salt.push({ x: pos.x, z: pos.z, t: !N.jiko ? 60 : kind === 'super' ? 55 : kind === 'self' ? 12 : 26, m }); cap(!N.jiko ? 'You feel safer, and there is salt in your socks.' : kind === 'super' ? 'The air outside the ring goes flat, like a held breath.' : kind === 'self' ? 'Somewhere in the dark, somebody sighs. They were not trying to hurt you.' : 'The ring holds, but something is pacing around it.'); }
  if (k === 'candle') { if (!await hands({ type: 'hold', secs: 1.3, verb: 'Strike a match and light it', prop: 'candle', stop: 'Stop' })) return; const m = World.candle(pos.x - Math.sin(yaw) * .6, pos.z - Math.cos(yaw) * .6); world.g.add(m); N.fire.push({ x: m.position.x, z: m.position.z, t: 45, m }); cap(N.jiko && kind === 'self' ? 'The flame bends toward the corner, as if someone had leaned in to see it.' : 'A small warm circle. You can think in it.'); }
  if (k === 'bell') { if (!await hands({ type: 'tap3', verb: 'Ring the bell', prop: 'handbell', stop: 'Stop' })) return; if (N.jiko && !N.final) { hide(kind === 'super' ? 20 : kind === 'homi' ? 4 : 9); if (kind === 'homi') N.anger = .35; } cap(!N.jiko ? 'Somebody upstairs bangs on the floor.' : kind === 'homi' ? 'It goes. Then every door in the place shuts at once. That made it angry.' : 'The sound goes into every room, and something goes out ahead of it.'); }
  if (k === 'camera') { const on = N.jiko && h.on && G.visible, dx = on ? G.position.x - pos.x : 0, dz = on ? G.position.z - pos.z : 0, off = on ? Math.abs(((Math.atan2(-dx, -dz) - yaw) % 6.2832 + 9.4248) % 6.2832 - Math.PI) : 9; flash(); if (on && off < .75 && clear(pos.x, pos.z, G.position.x, G.position.z)) { hide(kind === 'homi' ? 24 : 9); N.nerve = Math.min(100, N.nerve + (kind === 'homi' ? 12 : 0)); cap(kind === 'homi' ? 'It holds still for the picture. In the print it is crying. Then the room is only a room.' : 'It throws up its hands and is gone.'); } else cap(on ? 'The print shows the back of your own head. It is behind you.' : 'The print shows an empty room. Only an empty room.'); }
  S.kit[k]--; save(); kitBar();
}
function flash() { Snd.n(3000, .1, .5); Snd.o(5200, .9, .02, .1, 'sine', 9000); const f = $('#flash'); f.classList.add('on'); setTimeout(() => f.classList.remove('on'), 90); }
async function grab() { // it has you
  if (!N || N.over || N.grab) return;
  N.grab = 1; hand?.cancel(); if (S.kit.shoe && !N.shoe) { N.shoe = 1; Snd.bell(); glitch(1); hide(12); N.grab = 0; return cap('The horseshoe over the door rings once, by itself. Something lets go of your collar.'); }
  Snd.scream(); lunge(); glitch(1.3); N.safe = 1; S.live.loud = 1; const ok = await hands({ type: 'tap', n: soft ? 8 : 13, limit: 5, verb: 'Get it off you', stop: '', prop: 'push' }); if (!N || N.over) return; N.safe = 0; N.nerve -= ok ? 12 : 34; hide(9); N.grab = 0; glitch(.9);
  cap(ok ? 'You are on your knees. There are finger marks on your wrist.' : pick(['It was right behind you.', 'Cold fingers in your hair, and then nothing.', 'It says your name the way your mother does.'])); if (N.nerve <= 0) flee();
}
async function duck() { const h = N.gh; N.safe = 1; foc = null; Snd.slide(); cap('It is coming. Do not breathe.'); setTimeout(() => N?.safe && Snd.walk(), 500); const ok = await hands({ type: 'breath', secs: 4.6, verb: 'Hold your breath', stop: '', limit: 12, prop: 'face' }); if (!N || N.over) return; N.safe = 0; if (ok) { hide(15); cap('It stood outside for a while. Then it went to look somewhere else.'); } else { N.nerve -= 4; grab(); } }
const got = g => N.src.filter(q => q.g === g).every(q => q.d);
const later = (ms, f) => { const n = N; setTimeout(() => { if (N === n && !N.over && mode === 'walk') f(); }, ms); };
async function night() {
  Snd.init(); const L = S.live, c = C(L.id), jiko = side(c) === 'j'; mode = 'load'; L.did ||= []; L.heard ||= []; L.plan ||= jiko ? [...shuffle(['noises', 'fuse', 'follow', 'vigil']).slice(0, 3), 'keep'] : shuffle(['noises', 'fuse', 'follow', 'vigil']).slice(0, 2);
  await black(L.n === 1 ? (L.free ? 'You move in the same evening. It does not take long. You own three boxes.' : 'You sign, you hand over the deposit, you carry in three boxes.') : `Night ${L.n}`, 1500); stage = null;
  enter(c, { night: 1, home: 1, closed: 1 }); World.light(world, 'evening'); torch.intensity = 0; R.toneMappingExposure = .7; Snd.hum?.set(.3); Snd.wind?.set(.1); Snd.drone(jiko ? .035 : 0); const at = world.ref.at; { const [x, z] = world.L.lamps[0]; at.lamp = new V3(x, 1.95, z); }
  N = { c, jiko, phase: 'evening', nerve: L.n === 1 ? 100 : Math.min(100, L.nerve + 40), t: 0, ev: 7, src: [], g: null, gh: { on: false, wait: 5, look: 0 }, flick: 0, wrath: L.wrath || 0, anger: 0, salt: [], fire: [], boo: 9, safe: 0, sct: 14 + Math.random() * 24, dbt: 9 + Math.random() * 12 }; kitBar();
  if (jiko) { N.g = World.ghost(c.id); N.jaw = N.g.userData.jaw; N.g.visible = false; world.g.add(N.g); }
  $('#nerve').hidden = false; $('#uv').hidden = true; torch.color.set('#fff1d8'); $('#w1').textContent = `Night ${L.n}`; $('#w2').textContent = '22:40'; $('#leave').textContent = 'Move out';
  $('#leave').onclick = async () => { if (hush) return; if (await ask({ night: 1, who: 'Move out now?', lines: ['You have nowhere to go.'], opts: ['Stay', 'Get out'] }) === 1) flee(); };
  const seen = new Set(), todo = shuffle(CHORES.filter(x => at[x[1]] && !L.did.includes(x[0]) && !(HUNT[c.id] && /door|curtain|closet/.test(x[1])))).filter(x => !seen.has(x[1]) && seen.add(x[1])).slice(0, HUNT[c.id] ? 1 : 3).map(([id, p, k, type, verb, prop, j, plain]) => ({ id, p: at[p], pl: p, k, type, verb, prop, t: jiko ? j[L.n > 2 ? 1 : 0] : plain }));
  if (HUNT[c.id]) ways(todo); const eve = () => { if (N?.phase !== 'evening') return; const j = todo.filter(x => !x.way), w = todo.filter(x => x.way), a = w.filter(x => x.d).length, b = j.filter(x => x.d).length; if (w.length && !N.block) return goal(a < w.length ? GOAL.ways : GOAL.block, a < w.length ? `${a}/${w.length}` : ''); const x = j.find(x => !x.d); goal(x ? GOAL.chore[x.pl] : GOAL.sleep, x ? `${b}/${j.length}` : ''); }; N.eve = eve; eve();
  const extra = { curtain: () => { world.ref.draw(); Snd.slide(); }, blanket: () => { world.ref.draw(); }, bulb: () => { world.ref.lampPower *= 1.35; N.flick = 1.2; }, mother: () => { if (jiko) glitch(.5); }, visitor: () => { if (jiko) { Snd.slam(); glitch(.7); } }, teeth: () => { if (jiko) put(true, 'behind'); }, dishes: () => Snd.drip() };
  for (const x of todo) x.s = spot(x.p, x.k, async s => { foc = x.p; const ok = await hands({ type: x.type, verb: x.verb, prop: x.prop, n: 6 }); foc = null; if (!ok || !N || N.over || x.d) return; x.d = 1; if (!x.way && !L.did.includes(x.id)) L.did.push(x.id); extra[x.id]?.(); cap(x.t, 6.5); drop(s); eve(); if (x.way && !N.block) blockable(x.way); }, { r: 2, vague: x.pl ? PLACE[x.pl] : x.way === 'third' ? N.ways.third.l.replace(/^the (.)/, (_, q) => q.toUpperCase()) : PLACE[x.way === 'door' ? 'door' : 'curtain'] });
  spot(at.bed, 'Go to bed', () => { const left = todo.filter(x => !x.d).length; if ((left || N.ways && !N.block) && !N.sure) { N.sure = 1; return cap(N.ways && !N.block ? 'Nothing heavy is standing against any of the ways in.' : 'Something is not finished. You could leave it.'); } if (jiko) N.nerve = Math.max(35, N.nerve - 7 * todo.filter(x => !x.d && !x.way).length); wake(); }, { vague: 'Bed' });
  tick = live; unblack(); cap(L.n === 1 ? (N.wrath ? 'Your name is on the wall by the door, in pencil, under a list of other names. You did not ask enough questions.' : jiko && HUNT[c.id] ? 'He goes back to the homes he has been in. If he comes, this place has to look empty.' : jiko ? 'It is only a place to live. You say so out loud.' : 'It is very quiet. Suspiciously quiet.') : pick(['The rooms feel recently used.', 'You hold your breath before the light comes on.', 'The air has a shape to it tonight.']), 5);
}
async function wake() {
  const L = S.live, J = N.jiko; if (!await hands({ type: 'hold', secs: 1.2, verb: 'Pull the covers up', prop: 'cloth', stop: 'Stay up' }) || !N || N.over || N.phase !== 'evening') return; hide(5); N.safe = 1;
  await black(jikoText(['You sleep.', 'You sleep, badly.', 'You lie with your eyes shut.', 'You do not sleep.']), 1500); if (!N || N.over) return; N.safe = 0; N.phase = 'dark'; kitBar(); N.t = 0; N.flick = 0; spots.slice().forEach(drop); const at = world.ref.at, plan = N.ways ? { say: L.n === 1 && !N.wrath && J ? ['Something woke you. You leave the lights off.', ''] : ['Something woke you. You leave the lights off.', 'Something woke you. The light switch does nothing.'] } : NIGHTS[L.plan[L.n - 1]];
  const dark = () => { World.light(world, 'dark'); torch.intensity = 4.6; R.toneMappingExposure = 1.15; }; dark(); { const [x, z, y] = world.L.wake; pos.set(x, 1.52, z); yaw = y; } pitch = 0; $('#w2').textContent = '02:41'; Snd.drone(J ? .07 : 0);
  // things that make a noise
  const base = SRC(N.c), all = Object.fromEntries(Object.entries(base).map(([k, v]) => [k, { ...v, task: v.task || { tap: 'Water is running', bath: 'The bath is running', door: 'Someone is knocking', phone: 'Your phone is ringing', closet: 'The closet is opening' }[k], type: DO[k]?.[0] || 'hold', verb: DO[k]?.[1] || v.l, prop: DO[k]?.[2] || SIG[N.c.id] }]));
  for (const [k, p, l, task, type, verb, prop, every, j, c] of NOISES) if (at[p]) all['x' + k] = { p: at[p], pl: p, l, task, type, verb, prop, every, j, c, s: () => { (FX[prop] || Snd.creak).call(Snd); if (k === 'under') Snd.under(); if (k === 'tub' && J) Snd.whisper(); if (k === 'ceiling') Snd.walk(); } };
  const noise = n => { const o = shuffle(Object.keys(all).filter(k => k !== 'sig' && !(N.ways && /^(door|closet|xwindow)$/.test(k)) && !L.heard.includes(k) && !(k === 'door' && world.L.sig === 'door'))).slice(0, n); L.heard.push(...o); return o.map(k => ({ ...all[k], k })); };
  const src = plan.steps || N.ways ? L.n === 1 ? [{ ...all.sig, k: 'sig' }, ...noise(1)] : noise(2) : [{ ...all.sig, k: 'sig' }, ...noise(3)], used = [[pos.x, pos.z]];
  const floor = () => { let best = null, bd = -1; for (const p of shuffle(world.free).slice(0, 90)) { const d = Math.min(...used.map(q => Math.hypot(q[0] - p[0], q[1] - p[1]))); if (d > bd) { bd = d; best = p; } if (d > 2.6) break; } used.push(best); return best; };
  for (const s of plan.steps || []) for (let i = 0; i < (s.n && !s.p ? s.n : 1); i++) { const q = s.p ? null : floor(), J2 = s.lay === 'keep' ? KEEP[N.c.id] : s.j; src.push({ ...s, k: 'step', p: q ? new V3(q[0], .3, q[1]) : at[s.p], q, i, r: 2.6, n: s.p ? s.n : 0, every: s.every, s: s.snd ? () => Snd[s.snd]() : null, j: J2[i % J2.length], c: s.c[i % (s.c.length || 1)] }); }
  N.src = src; const lit = s => !s.need || got(s.need);
  const hint = s => s.k === 'sig' ? GOAL.sig[N.c.id] : GOAL.noise[s.k] || (g => { const m = GOAL[L.plan[L.n - 1]]; return m[Math.max(0, plan.steps.findIndex(q => q.g === g && q.task === s.task))] || m[0]; })(s.g);
  const dl = () => { const left = src.filter(s => !s.d); if (N.in || N.v) return goal(''); if (N.gh.on && N.gh.look > .5 && !N.ways) return goal(GOAL.seen); const s = left.find(lit); goal(s ? hint(s) : N.ways && !N.quiet ? GOAL.listen : J && L.n === 4 && !N.ways ? GOAL.final : GOAL.quiet, s && src.length > 1 ? `${src.length - left.length}/${src.length}` : ''); };
  N.dl = dl; for (const s of src) { s.w = 1 + Math.random() * 2; s.on?.(); if (s.lay) { s.m = s.lay === 'keep' && Look.has(s.j) ? flatten(Look.thing(s.j)) : World.prop(s.lay); s.m.position.set(s.q[0], .06, s.q[1]); s.m.rotation.y = Math.random() * 6; world.g.add(s.m); }
    s.sp = spot(s.p, s.l, async x => { foc = s.p; const ok = await hands({ type: s.type, verb: s.verb, prop: s.prop, secs: s.secs, n: s.n, stop: 'Let go' }); foc = null; if (!ok || s.d || !N || N.over) return; s.d = 1; if (s.m) world.g.remove(s.m); if (s.lay === 'keep' && Look.has(s.j)) { const e = hold('own:' + s.j); e.set(.4, 0, 0); later(3800, () => e.end()); } if (s.flame) { const m = World.candle(s.q[0], s.q[1]); world.g.add(m); N.fire.push({ x: s.q[0], z: s.q[1], t: 70, m }); }
      if (s.lights) { World.light(world, 'evening'); torch.intensity = 0; R.toneMappingExposure = .7; if (J) { put(true, 'front'); Snd.sting(); glitch(.9); } later(2600, () => { if (N.phase !== 'dark') return; FX.breaker(); dark(); if (J) hide(6); if (!N.final) cap(J ? 'They go out again, one room at a time, coming toward you.' : 'They go out again. You give up on the wiring.'); }); }
      if (J && Math.random() < .45) { glitch(.8); Snd.whisper(); if (!N.gh.on && !s.lights) later(300 + Math.random() * 2500, () => put(true, Math.random() < .5 ? 'behind' : undefined)); } s.off?.(); drop(x); cap(s[J ? 'j' : 'c'], 5.5); if (J) N.nerve -= 3; dl(); if (src.every(q => q.d) && !N.after && (!N.ways || N.quiet)) { N.after = 1; after(); } }, { r: s.lay || s.flame ? 2.2 : 1.9, when: () => lit(s), vague: s.pl ? PLACE[s.pl] : { tap: 'Sink', bath: 'Bathtub', door: 'Front door', phone: 'Table', closet: 'Closet' }[s.k] || (s.p && s.need === 'f' ? 'Fuse box' : 'Look closer') }); }
  if (N.ways) callers(); if (J && !N.ways) spot(N.c.id === 'quarry' ? at.curtain : at.closet, N.c.id === 'quarry' ? 'Hide behind the curtain' : 'Hide in the closet', duck, { when: () => N.gh.on && !N.gh.glimpse && !N.final && !(src.some(q => q.k === 'closet' && !q.d)), r: 2.6 });
  if (J && L.n > 1 && Math.random() < .5) sleeper(); dl(); unblack(); if (J && L.n > 1) glitch(.7); cap(N.wrath && L.n === 1 ? 'Something is already in the room. It has been waiting to see whether you knew.' : plan.say[J ? 0 : 1], 7);
}
const jikoText = a => N.jiko ? a[S.live.n - 1] : 'You sleep.';
function after() {
  if (N.jiko && !N.ways && S.live.n === 4) { const g = N.g; N.final = 1; g.visible = true; g.position.set(world.L.final[0], 0, world.L.final[1]); N.gh.on = false; spot(new V3(world.L.final[0], 1.1, world.L.final[1]), 'Do something for it', offer, { r: 3 }); return; }
  spot(world.ref.at.bed, 'Get under the covers', async () => { if (await hands({ type: 'hold', secs: 1.2, verb: 'Pull the covers over your head', prop: 'cloth', stop: 'Not yet' }) && N && !N.over) morning(); });
}
async function offer() { // the last night: give it peace, or drive it out
  const c = N.c, G = N.g, R0 = STORY[c.id].rite, night = 1; N.safe = 1; const out = async (k, ms) => { N.safe = 0; await black(k, ms); unblack(); }; let bad = 0;
  const miss = async () => { bad++; Snd.scream(); lunge(); glitch(1.4); await wait(soft ? 300 : 900); N.nerve -= 30; G.position.set(world.L.final[0], 0, world.L.final[1]); if (N.wrath || N.nerve <= 0 || bad > 1) { N.safe = 0; if (N.wrath) await flee(); else if (N.nerve <= 0) await flee(); else { await out('That was not what it wanted. It stays beside you until the sun comes up.', 3000); ending('stay', c); } return true; } };
  const force = S.kit.salt > 0 && S.kit.bell > 0;
  const w = await ask({ night, who: 'It has stopped moving', lines: ['It is waiting to be understood.'], opts: ['Give it peace', ...(force ? ['Drive it out'] : []), 'Not yet'] });
  if (w === (force ? 2 : 1)) { N.safe = 0; return; }
  if (force && w === 1) { S.kit.salt--; S.kit.bell--; kitBar(); if (!await hands({ type: 'turn', verb: 'Pour the salt around it', prop: 'salt', stop: '', line: 'It turns its head to follow your hand.' })) return miss(); glitch(1); Snd.scream(); if (!await hands({ type: 'tap', n: 18, limit: 9, verb: 'Ring, and do not stop', prop: 'handbell', stop: '', snd: () => { Snd.bell(); glitch(.7); } })) { if (await miss()) return; N.safe = 0; return; } G.visible = false; await out('The bell goes on ringing after you have put it down.', 3000); return ending('banish', c); }
  if (!await hands({ type: 'hold', secs: 2.4, verb: 'Kneel, and make yourself look at its face', line: 'It is colder down here.', stop: '' })) { if (await miss()) return; }
  const names = shuffle([c, ...shuffle(BASE.filter(x => x !== c)).slice(0, S.live.tin ? 2 : 5)]);
  for (;;) { const i = await ask({ night, who: 'Say its name', lines: ['Its mouth moves when yours does.'], opts: names.map(x => `"${STORY[x.id].who}."`) }); if (names[i] === c) break; if (await miss()) return; }
  Snd.o(262, 3, .1); glitch(.5); const o = shuffle([c, ...shuffle(BASE.filter(x => x !== c)).slice(0, S.live.tin ? 2 : 4)]);
  for (;;) { const i = await ask({ night, who: STORY[c.id].who, lines: ['What does it need from you?'], opts: o.map(x => x.ghost.offer) }); if (o[i] === c) break; if (await miss()) return; }
  if (!await hands({ type: R0[0], verb: R0[1], prop: VIS[c.id].r, secs: 2.6, real: 1, stop: '', line: 'Its hand is next to yours.' })) { if (await miss()) return; }
  Snd.o(330, 3, .1); const END = shuffle([['super', '"What took you wasn\'t your fault, and it\'s over. You can come out now."'], ['self', '"I\'m not leaving. I\'ll sit here with you until it\'s light."'], ['homi', '"I know who did this to you. It\'s written down, and it\'ll stay written down."']]);
  for (;;) { const i = await ask({ night, who: STORY[c.id].who, lines: ['How did it end?'], opts: END.map(e => e[1]) }); if (END[i][0] === c.kind) break; if (await miss()) return; }
  S.live.peace = 1; Snd.o(262, 4, .12); Snd.o(392, 4, .09, .6); await out(c.ghost.wake[3], 3400); return ending('peace', c);
}
async function morning() {
  const L = S.live, c = N.c; tick = null; N.safe = 1; if (N.g) N.g.visible = false; Snd.dread?.set(0); Snd.drone(0); const msg = N.jiko ? c.ghost.wake[L.n - 1] : ['Morning. Somebody is frying bacon. Nothing happened at all.', 'Morning. The snowplow goes by and buries the cars. You are almost disappointed.'][L.n - 1];
  await black('', 500); if (!world) return; spots.slice().forEach(drop); tasks([]); World.light(world, 'day'); torch.intensity = 0; R.toneMappingExposure = .7; $('#w2').textContent = '07:15'; $('#leave').hidden = $('#nerve').hidden = true; $('#kit').hidden = true; $('#fear').style.opacity = .2; const A = HOMES[c.id].cams[0], D = new V3(A[1][0] - A[0][0], A[1][1] - A[0][1], A[1][2] - A[0][2]); pos.set(A[0][0], 1.45, A[0][2]); yaw = Math.atan2(-D.x, -D.z); pitch = -.22; hush = 1; unblack(); cap(msg, 7); await wait(self.jiko.auto ? 300 : 6200); hush = 0; await black('', 300);
  L.nerve = N?.nerve ?? 60; if (L.n >= total()) { unblack(); if (HUNT[c.id] && side(c) === 'j') { N = null; return tipoff(c); } return ending('plain', c); } L.n++; save(); nextUp();
}
async function flee() { if (N.over || rescued()) return; if (N.in) return caught(); N.over = 1; tick = null; N.safe = 1; hand?.cancel(); Snd.dread?.set(0); if (N.jiko && N.wrath) { Snd.scream(); lunge(); glitch(1.5); await wait(soft ? 400 : 1300); await black('You reach the front door. It is locked, from the outside, with a key you have never seen.', 3000); unblack(); return ending('taken', N.c); } await black('You do not remember the stairs. You are in the snow, in your socks, and your keys are inside.', 2800); unblack(); ending(N.jiko ? 'fled' : 'silly', N.c); }
function lunge(m) { const g = m || N.g, k = soft ? 1.5 : .56; if (!g) return; g.visible = true; g.rotation.z = 0; g.position.y = 0; g.userData.jaw = m ? .35 : soft ? .6 : 1.9; if (m) g.userData.look = null; if (g.userData.covers) g.userData.covers = 0; g.userData.tick(.4, calm); const h = g.userData.head.getWorldPosition(new V3()).sub(g.position); g.rotation.y = yaw; g.updateMatrixWorld(); g.userData.head.getWorldPosition(h).sub(g.position); g.position.set(pos.x - Math.sin(yaw) * k - h.x, pos.y - h.y - .02, pos.z - Math.cos(yaw) * k - h.z); pitch = 0; }
function live(dt) {
  if (N.in) prowl(dt); if (!N || N.over) return; const L = S.live, G = N.g, h = N.gh, busy = blackOn || N.over || N.safe || N.grab || !$('#dlg').hidden; if (G && (G.visible || N.sc)) G.userData.tick(dt, calm); if (N.sc && busy && !N.sc.hit) unscare(); if (busy) { $('#fear').style.opacity = .6; return; }
  if (N.sc) { G.userData.look = cam.position; scaring(dt); $('#nerve i').style.width = Math.max(0, N.nerve) + '%'; if (N.nerve <= 0) { unscare(); flee(); } return; }
  if (N.bed) sleeping(dt); if (N.jiko && N.phase === 'dark' && !N.v && !N.in && !hand && !foc && !N.final) { if ((N.sct -= dt) < 0) { N.sct = 20; scare(pick(['face', 'drop', 'crawl'])); } if ((N.dbt -= dt) < 0) { N.dbt = 24 + Math.random() * 26; doubt(); } }
  N.t += dt; for (const s of N.src) if (!s.d && s.every && (!s.need || got(s.need)) && (s.w -= dt) < 0) { Snd.from(s.p, s.s); s.w = s.every * (1 + Math.random() * .4); }
  { const e = N.phase === 'dark' && N.gh.on && N.gh.look > .5; if (e !== !!N.eyed) { N.eyed = e; N.dl?.(); } }
  // evening flicker, slow enough not to strobe
  if (N.flick > 0) { N.flick -= dt; const k = N.flick > 0 ? .35 + .65 * Math.abs(Math.cos(N.flick * 3)) : 1; world.ref.lamps.forEach(l => l.l.intensity = world.ref.lampPower * k); }
  if (N.phase === 'evening' && (N.ev -= dt) < 0) {
    N.ev = 8 + Math.random() * 8;
    if (!N.jiko) pick([() => { Snd.train(); cap('The last train.'); }, () => { Snd.walk(); cap('The man upstairs has got up for a glass of water.'); }, () => { Snd.creak(); cap('The wood is cooling. Probably.'); }, () => { Voice.wall(); cap('Somebody is arguing next door, quite happily.'); }])();
    else pick([() => { N.flick = 2.1; Snd.creak(); }, () => { Snd.walk(); cap('Footsteps. There is no floor above yours.'); }, () => Snd.creak(), () => { if (N.c.id !== 'quarry' && !N.ways) { world.ref.slide(.45); Snd.slide(); } else Snd.knock(2, -.6); }, () => Voice.ghost(N.c.id), () => { Voice.wall(); }, () => put(true), () => put(true), () => put(true)])();
  }
  if (N.phase === 'dark' && !N.v && !N.in && (N.boo -= dt) < 0) { N.boo = 13 + Math.random() * 14; if (N.jiko) pick([() => Snd.whisper(), () => { const q = Voice.ghost(N.c.id); cap('"' + q + '"', 3.5); }, () => { const q = Voice.ghost(N.c.id); cap('"' + q + '"', 3.5); }, () => { if (!h.on && !N.final) put(true); }, () => { Snd.run(); glitch(.6); cap('Something runs through the next room.'); }, () => { if (!N.ways) Snd.slam(); glitch(.9); }, () => { Snd.breath(); cap('That was not your breath.'); }, () => { Snd.scrape(); Snd.scrape(); Snd.creak(); }])(); else pick([() => Snd.creak(), () => { Snd.slam(); cap('The wind got the hall door.'); }, () => Snd.walk()])(); }
  for (const l of [N.salt, N.fire]) for (const q of [...l]) if ((q.t -= dt) < 0) { world.g.remove(q.m); l.splice(l.indexOf(q), 1); cap(l === N.salt ? 'The ring of salt has been scuffed open.' : 'The candle goes out.'); }
  const ring = N.salt.some(q => Math.hypot(q.x - pos.x, q.z - pos.z) < .85), warm = N.fire.some(q => Math.hypot(q.x - pos.x, q.z - pos.z) < 2.2), kind = N.c.kind; if (warm) N.nerve = Math.min(100, N.nerve + dt * 2.2);
  const mad = 1 + N.wrath * .45 + N.anger, hurt = (1 + N.wrath * .35) * (warm ? kind === 'self' ? 0 : .5 : 1);
  let fear = .42 + (100 - N.nerve) / 230, dread = 0;
  if (G) {
    if (N.phase === 'dark' && !N.ways && (L.n > 1 || N.wrath) && !h.on && !N.final && (h.wait -= dt) < 0) put(false);
    if (h.on || N.final) {
      const dx = G.position.x - pos.x, dz = G.position.z - pos.z, d = Math.hypot(dx, dz), a = Math.atan2(-dx, -dz), off = Math.abs(((a - yaw) % 6.2832 + 9.4248) % 6.2832 - Math.PI), seen = off < cam.fov * cam.aspect * .0087 * .85 + .1 && clear(pos.x, pos.z, G.position.x, G.position.z);
      const U = G.userData, away = h.mode === 'corner' && !h.saw; G.rotation.y = Math.atan2(-dx, -dz) + (away ? Math.PI : 0); if (N.c.id === 'bakery') U.covers += ((seen && d > 1.6 && h.look < 1.6 ? 1 : 0) - U.covers) * Math.min(1, dt * 7);
      if (N.final) { dread = .1; if (seen) N.nerve -= dt * 1.2; }
      else if (h.glimpse) { h.life -= dt;
        if (seen) { if (!h.saw) { h.saw = 1; h.life = Math.min(h.life, h.mode === 'behind' || h.mode === 'ceil' ? .85 : 1.1 + Math.random() * .6); if (d < 1.7) { Snd.sting(); U.jaw = N.jaw + .7; glitch(1.1); N.nerve -= 9; } else { Snd.o(68, 1.6, .35); if (h.mode === 'corner') Snd.breath(); N.nerve -= 5; } } dread = d < 1.7 ? .4 : .25; }
        else if (h.mode === 'behind' && !h.told && h.life < h.tell) { h.told = 1; if (Math.random() < .5) { Snd.breath(); cap('Something breathes out, just above your collar.'); } else { const q = Voice.ghost(N.c.id); cap('"' + q + '"', 3.5); } }
        if (h.life < 0 || d < .45) hide(4 + Math.random() * 10); }
      else if (seen) { h.look += dt; N.nerve -= dt * hurt * N.c.ghost.drain * (5 + 8 / Math.max(1, d)); dread = .3; fear += .2; if (h.look > 2.6 + N.wrath) { hide(3 + Math.random() * 5 - L.n * .5); Snd.breath(); } }
      else { const sp = N.c.ghost.pace * mad * (warm && kind === 'self' ? .15 : 1) * (.36 + L.n * .08), held = ring && d < 1.35; h.hop -= dt; // it never walks. It is simply closer.
        if (h.hop < 0) { const w = .25 + Math.random() * 1.5; h.hop = w; const m = Math.min(d - .55, sp * w * (.6 + Math.random() * .8)); if (!held) { G.position.x -= dx / d * m; G.position.z -= dz / d * m; } if (d < 3.5) Snd.n(110, .16, .7, 0, 2, Math.max(-1, Math.min(1, Math.sin(a - yaw) * -1))); if (d > 1.6 && Math.random() < .13) { const y = h.look; put(false); h.look = y; if (Math.random() < .5) Snd.run(); } }
        dread = Math.max(0, .18 - d * .04); if (d < 1 && !ring) grab(); }
    }
  }
  if (N.phase === 'dark') N.nerve -= dt * (N.jiko ? .34 : .1); else N.nerve = Math.min(100, N.nerve + dt * .15);
  if (dread > .05) tear = Math.max(tear, Math.min(.32, dread * .9) * (soft ? .5 : 1)); if (S.kit.radio) { const D = G && (h.on || N.final) ? Math.hypot(G.position.x - pos.x, G.position.z - pos.z) : 9; Snd.radio?.set(Math.max(0, .34 - D * .06), .1); }
  Snd.dread?.set(dread, .08); $('#fear').style.opacity = Math.min(1, fear); $('#nerve i').style.width = Math.max(0, N.nerve) + '%'; $('#nerve').classList.toggle('low', N.nerve < 30);
  if (N.phase === 'dark' && !calm) torch.intensity = 4.6 * (dread > .2 ? .72 + .2 * Math.sin(N.t * 5) : 1);
  if (N.nerve <= 0) flee();
}
// It can be anywhere: across the room, in a corner with its back to you, on the ceiling, or right behind you.
function put(glimpse, want) {
  if (!N?.g || N.final || N.gh.on && glimpse) return; const h = N.gh, mode = want || (glimpse ? pick(['far', 'far', 'far', 'behind', 'behind', 'corner', 'ceil']) : pick(['far', 'far', 'far', 'near'])), turn = (x, z) => Math.abs(((Math.atan2(-(x - pos.x), -(z - pos.z)) - yaw) % 6.2832 + 9.4248) % 6.2832 - Math.PI);
  const fit = m => world.free.filter(([x, z]) => { const D = Math.hypot(x - pos.x, z - pos.z), off = turn(x, z), see = clear(pos.x, pos.z, x, z); return m === 'behind' ? D > .75 && D < 1.35 && off > 2.1 && see : m === 'front' ? D > 1.3 && D < 3.6 && off < .5 && see : m === 'near' ? D > 1.5 && D < 2.4 && off > 1.5 : m === 'corner' ? D > 1.8 && D < 6 && off > .9 : D > 2.1 && D < 6 && (off > 1.1 || !see); });
  let m = mode, o = fit(m); if (!o.length) { m = 'far'; o = fit(m); } if (!o.length) return; if (m === 'corner') { const wall = p => world.cols.reduce((n, k) => n + (k.tall && p[0] > k.x0 - .55 && p[0] < k.x1 + .55 && p[1] > k.z0 - .55 && p[1] < k.z1 + .55), 0); o = [...o].sort((a, b) => wall(b) - wall(a)).slice(0, 8); }
  let p = pick(o); if (N.ways && N.entry && glimpse && !want && m !== 'ceil' && Math.random() < .5) { const w = N.ways[N.entry].p, q = world.free.filter(f => { const d = Math.hypot(f[0] - w.x, f[1] - w.z); return d > .35 && d < 1.1 && Math.hypot(f[0] - pos.x, f[1] - pos.z) > 1.6; }); if (q.length) { p = pick(q); m = 'far'; } }
  const g = N.g; g.position.set(p[0], m === 'ceil' ? world.L.H : 0, p[1]); g.rotation.z = m === 'ceil' ? Math.PI : 0; g.visible = true; g.userData.jaw = N.jaw; const life = m === 'behind' ? 4 + Math.random() * 6 : 6 + Math.random() * 5; Object.assign(h, { on: true, glimpse, mode: m, life, tell: life * (.3 + Math.random() * .5), told: 0, saw: m === 'front' ? 1 : 0, look: 0, hop: Math.random() });
}
const hide = w => { if (!N.g) return; N.g.visible = false; N.g.rotation.z = 0; N.g.position.y = 0; N.g.userData.jaw = N.jaw; N.gh.on = false; N.gh.wait = w; N.flick = N.phase === 'evening' ? 1 : 0; };

/* ---------- it does not always wait to be found ---------- */
// Attacks out of nowhere, once or twice a night in a haunted home. Softer scares keeps them further away and quieter.
Snd.bones = function (n = 14, d = 1.4) { for (let i = 0; i < n; i++) this.n(1700 + Math.random() * 2600, .02, .5 + Math.random() * .5, Math.random() * d, 3); };
const ahead = d => clear(pos.x, pos.z, pos.x - Math.sin(yaw) * d, pos.z - Math.cos(yaw) * d);
function scare(k) {
  const g = N?.g, h = N?.gh; if (!g || N.sc || N.v || N.in || N.final || N.over || N.phase !== 'dark') return false; if (k !== 'face' && soft) k = 'face'; if (k === 'drop' && !ahead(1.05)) k = 'face';
  if (k === 'crawl') { const o = world.free.filter(([x, z]) => { const d = Math.hypot(x - pos.x, z - pos.z); return d > 2.6 && d < 5 && clear(pos.x, pos.z, x, z); }), f = o.filter(([x, z]) => Math.abs(((Math.atan2(-(x - pos.x), -(z - pos.z)) - yaw) % 6.2832 + 9.4248) % 6.2832 - Math.PI) < .6); if (!o.length) k = 'face'; else { const p = pick(f.length ? f : o); hide(9); g.position.set(p[0], .1, p[1]); g.rotation.order = 'YXZ'; Snd.bones(20, 2); Snd.breath(); } }
  if (k !== 'crawl') { hide(9); Snd.hum?.set(0); } h.on = false; h.wait = 99; N.sc = { k, t: 0, hit: 0 }; if (g.userData.covers) g.userData.covers = 0; return true;
}
const unscare = () => { if (!N?.sc) return; const g = N.g; N.sc = null; g.rotation.set(0, 0, 0); g.userData.head.scale.setScalar(N.hs); torch.position.set(.16, -.14, 0); hide(10 + Math.random() * 8); N.sct = 35 + Math.random() * 40; };
function scaring(dt) {
  const s = N.sc, g = N.g, U = g.userData, H = U.head; s.t += dt; N.hs ||= H.scale.x; const shake = calm ? 0 : 1, T = s.t;
  const strike = () => { s.hit = s.t; g.rotation.set(0, 0, 0); Snd.scream(); Snd.sting(); glitch(.8); $('#cap').textContent = ''; N.nerve -= soft ? 5 : 11; s.up = s.k === 'drop'; s.d = ahead(1.15) ? 1 : ahead(.8) ? .74 : .6; g.visible = true; g.rotation.order = 'YXZ'; U.jaw = soft ? .6 : 1.75; pitch = .06; if (!soft) torch.position.set(0, -.3, 0); };
  if (s.k === 'crawl' && !s.hit) { // on the floor, in jerks, faster than it should be
    const dx = pos.x - g.position.x, dz = pos.z - g.position.z, d = Math.hypot(dx, dz); g.visible = true; s.hop = (s.hop || 0) - dt; if (s.hop < 0) s.hop = .19; if (s.hop > .09) { const m = Math.min(Math.max(0, d - .6), dt * (5.2 + T * 2.2)); g.position.x += dx / d * m; g.position.z += dz / d * m; if (Math.random() < .3) Snd.n(110, .1, .8, 0, 2); }
    g.rotation.set(1.22, Math.atan2(dx, dz), Math.sin(T * 26) * .1 * shake); H.rotation.x -= 1.15; H.rotation.z += Math.sin(T * 60) * .3 * shake; U.jaw = 1.3; tear = Math.max(tear, .12); if (d < 1.05 || T > 4) strike(); return;
  }
  if (!s.hit) { torch.intensity = T < .5 ? 0 : 4.6; if (T > (s.k === 'drop' ? .75 : .62)) strike(); return; } // the light goes first
  const e = T - s.hit, z = Math.sin(e * 74) * .24 + Math.sin(e * 190) * .1; H.rotation.z += z * shake * (soft ? .3 : 1); H.rotation.y += Math.sin(e * 105) * .16 * shake; if (!soft) H.scale.set(N.hs * .96, N.hs * 1.13, N.hs);
  { const d = soft ? 1.5 : s.d - Math.min(.16, e * .16) * s.d; torch.intensity = soft ? 4.6 : 5.2; g.rotation.set(0, yaw, s.up ? Math.PI : 0); g.position.set(0, 0, 0); g.updateMatrixWorld(); const q = H.getWorldPosition(new V3()); g.position.set(pos.x - Math.sin(yaw) * d - q.x, pos.y - q.y + .03 + (s.up ? Math.max(0, .1 - e) * 9 : 0), pos.z - Math.cos(yaw) * d - q.z); }
  if (!calm && !soft) { cam.fov = (innerWidth < innerHeight ? 50 : 40) - Math.min(10, e * 12); cam.updateProjectionMatrix(); yaw += Math.sin(e * 120) * .006; } tear = Math.max(tear, soft ? .05 : .12 + .3 * Math.random() * (e % .3 < .1)); if (e > (soft ? .7 : 1.05)) { unscare(); Snd.breath(); }
}
// things that are not attacks, and are worse
const LIES = ['Do not turn around', 'You have lived here before', 'Let it back in', 'Somebody else is reading this', 'Count the doors again', 'You locked it in with you'];
function doubt(k = pick(['list', 'list', 'you', 'steps', 'name'])) {
  if (k === 'list') { goal(pick(LIES)); Snd.o(49, 1.5, .3); const me = N; setTimeout(() => { if (N === me && !N.over && N.phase === 'dark' && !N.safe) N.dl(); }, 1500); }
  if (k === 'you') cap(pick(['You hear yourself say goodnight, from the next room.', 'The bed is warm. You have not been in it.', 'Your reflection in the window is standing closer than you are.']), 6);
  if (k === 'steps') { let n = 0; cap('You stop walking. The footsteps stop one step later.', 6); for (; n < 3; n++) setTimeout(() => N?.phase === 'dark' && Snd.step(), 500 + n * 430); }
  if (k === 'name') { Snd.whisper(); cap('Somebody says your name, the way your mother says it.', 6); }
}
function sleeper() { // somebody is already in your bed
const blanket = () => { // wool, checked, and lying over somebody
  const g = new THREE.BoxGeometry(1.06, .36, 1.3, 30, 5, 34), v = g.attributes.position, k = document.createElement('canvas'); k.width = k.height = 256; const q = k.getContext('2d');
  q.fillStyle = '#4b3430'; q.fillRect(0, 0, 256, 256); for (let i = 0; i < 256; i += 64) { q.fillStyle = 'rgba(18,14,16,.55)'; q.fillRect(i, 0, 26, 256); q.fillRect(0, i, 256, 26); q.fillStyle = 'rgba(150,132,104,.4)'; q.fillRect(i + 42, 0, 3, 256); q.fillRect(0, i + 42, 256, 3); }
  for (let i = 0; i < 5000; i++) { q.fillStyle = i % 2 ? 'rgba(0,0,0,.16)' : 'rgba(255,240,220,.06)'; q.fillRect(Math.random() * 256, Math.random() * 256, 1, 3); }
  for (let i = 0; i < v.count; i++) { const x = v.getX(i), z = v.getZ(i), h = .11 + .2 * Math.exp(-((x / .25) ** 2)) + .014 * Math.sin(x * 19 + z * 7) + .01 * Math.sin(z * 23 - x * 11); v.setY(i, -.18 + (v.getY(i) + .18) / .36 * h); }
  g.computeVertexNormals(); return new THREE.Mesh(g, new THREE.MeshLambertMaterial({ map: new THREE.CanvasTexture(k) })); };
  const b = world.L.home.find(q => q[0] === 'bed'), a = world.ref.at.bed; if (!b || !a) return; const G = new THREE.Group(), p = World.person({ hair: '#2a2320', cut: 'short', top: '#59636b' }), c = blanket(); p.rotation.x = -Math.PI / 2; p.position.set(0, .3, 1.86); for (const e of p.userData.eyes) { e.ball.scale.y = .08; e.ir.visible = false; e.lid.scale.y = .06; } c.position.set(0, .3, 1.3); G.add(p, c); G.position.set(b[1], 0, b[2]); G.rotation.y = Math.atan2(a.x - b[1], a.z - b[2]); world.g.add(G); N.bed = { G, p, t: 0, saw: 0, x: a.x, z: a.z };
}
function sleeping(dt) {
  const b = N.bed, d = Math.hypot(b.x - pos.x, b.z - pos.z), off = Math.abs(((Math.atan2(-(b.x - pos.x), -(b.z - pos.z)) - yaw) % 6.2832 + 9.4248) % 6.2832 - Math.PI), seen = off < .6 && clear(pos.x, pos.z, b.x, b.z); b.t += dt; if (seen) b.saw += dt;
  if (seen && !b.told && b.saw > .5) { b.told = 1; Snd.o(52, 3, .4); cap('Somebody is asleep in your bed. It is you.', 6); } if (b.woke) { b.p.userData.look = cam.position; b.p.userData.stare = 1; b.p.userData.tick(dt, calm); b.woke += dt; }
  if (seen && b.told && !b.woke && b.saw > 3.2) { b.woke = .01; Snd.breath(); glitch(.7); } if (b.woke > 1.6 || b.t > 60) { world.g.remove(b.G); N.bed = null; if (b.woke) { glitch(1.2); Snd.sting(); N.nerve -= 6; cap('The bed is empty, and still warm.', 5); } }
}

/* ---------- the man who comes back ---------- */
// In some homes the killer is still out there. At night people knock. You work out who it is from the knock, the walk and the words.
// Look through the peephole at the wrong moment and he sees the glass go dark, and then he knows that you are home.
const STEP = { drag() { for (let i = 0; i < 4; i++) { Snd.n(105, .16, 1.1, i * .95, 2); Snd.n(620, .5, .28, i * .95 + .38, .8); } }, keys() { for (let i = 0; i < 5; i++) { Snd.n(105, .16, .8, i * .6, 2); for (let k = 0; k < 4; k++) Snd.o(3300 + Math.random() * 2600, .14, .035, i * .6 + k * .06 + Math.random() * .04, 'triangle'); } }, none() { }, boots() { for (let i = 0; i < 5; i++) { Snd.n(85, .22, 1.7, i * .5, 1.6); Snd.n(1500, .07, .16, i * .5 + .03); } }, soft() { for (let i = 0; i < 7; i++) Snd.n(900, .2, .16, i * .4, .7); } };
const RAP = { 2: [0, 1.1], 3: [0, .19, .38], 4: [0, .62, 1.24, 1.86], 5: [0, .34, .68, 1.02, 1.36] }, rap = n => RAP[n].forEach(t => { Snd.n(150, .16, 1.8, t, 3); Snd.o(92, .12, .5, t); });
const WAYS = c => { const a = world.ref.at, H = HUNT[c.id]; return { door: { p: a.door, l: 'the front door' }, window: { p: a.curtain, l: 'the window' }, third: { p: a[H.third], l: H.way } }; };
const voiceK = (q, o = {}) => Voice.play(q, { rate: .97, low: 1500, room: .25, ...o });
// evening: check the three ways in, then decide which one to block
function ways(todo) {
  const L = S.live, H = HUNT[N.c.id], w = WAYS(N.c), ks = ['door', 'window', 'third']; N.ways = w; N.know = L.know ?? (N.jiko && N.wrath ? 1 : 0);
  if (N.jiko) { L.ents ||= []; const n = L.n - 1; L.ents[n] ||= pick(ks.filter(k => k !== L.ents[n - 1])); N.entry = L.ents[n]; } const rest = shuffle(ks.filter(k => k !== N.entry));
  for (const k of ks) { const T = TRACES[k]; todo.push({ id: 'way' + k, way: k, p: w[k].p, k: k === 'third' ? 'Check ' + H.way : T.l, type: T.type, verb: T.verb, prop: T.prop, t: k === N.entry ? T.fresh : k === rest[0] ? T.old : T.none }); }
}
let blocks = [];
function blockable(k) { // one heavy thing, three ways in. You can only hold a way that you have looked at
  const w = N.ways[k]; blocks = blocks.filter(b => spots.includes(b)); blocks.push(spot(w.p, 'Block ' + w.l, async () => { foc = w.p; const ok = await hands({ type: 'hold', verb: 'Push the crate against it', prop: 'push' }); foc = null; if (!ok || !N || N.over || N.block) return; N.block = k; blocks.forEach(drop); N.eve?.(); crate(w.p); Snd.thud(); cap('It is the only heavy thing you own.'); }, { r: 2.2 }));
}
const nearest = (p, a = 0) => world.free.reduce((b, f) => { const d = Math.abs(Math.hypot(f[0] - p.x, f[1] - p.z) - a); return d < b[0] ? [d, f] : b; }, [99, [pos.x, pos.z]])[1];
function crate(p) { const g = World.prop('crate'), [x, z] = nearest(p, .1); g.position.set(p.x + (x - p.x) * .55, 0, p.z + (z - p.z) * .55); g.rotation.y = Math.atan2(x - p.x, z - p.z); world.g.add(g); }
// a second at a time, and only while nothing else is going on
async function still(ms) { const n = N, k = self.jiko.auto ? .02 : 1; let t = 0; while (N === n && !N.over && (mode === 'walk' || N.peep) && t < ms * k) { await wait(self.jiko.auto ? 10 : 200); if (!hand && $('#dlg').hidden && !blackOn && !document.hidden && !N.peep) t += self.jiko.auto ? 60 : 200; } return N === n && !N.over && (mode === 'walk' || N.peep); }
const seem = k => { if (!N) return; N.know = Math.max(0, Math.min(3, k)); S.live.know = Math.min(2, N.know); N.dl?.(); };
function makeCaller() { const H = HUNT[N.c.id], v = { k: 1, who: 'Somebody', line: H.line, knocks: H.knocks, walk: H.walk }; if (S.live.n > 1) { const x = pick(['knocks', 'walk', 'line']); if (x === 'knocks') v.knocks = pick([2, 3, 4, 5].filter(n => n !== H.knocks)); if (x === 'walk') v.walk = pick(Object.keys(GAIT).filter(n => n !== H.walk)); if (x === 'line') v.line = CALLER.other; } return v; }
function makeGuest() { const H = HUNT[N.c.id], L = S.live, used = L.guests ||= [], o = GUESTS.filter(g => !used.includes(g.id)), g = !used.length ? GUESTS[0] : pick(o.length ? o : GUESTS); used.push(g.id); let knocks, walk; do { knocks = pick([2, 3, 4, 5]); walk = pick(['drag', 'keys', 'boots', 'boots', 'soft', 'soft', 'none']); } while (knocks === H.knocks && walk === H.walk); return { ...g, knocks, walk }; }
async function callers() { // everybody who comes tonight, one after another
  const L = S.live, J = N.jiko, he = J && (L.n > 1 || Math.random() < .6), n = L.n === 1 ? 2 : J ? L.n : 2, q = []; for (let i = 0; i < n - (he ? 1 : 0); i++) q.push(makeGuest()); if (he) q.splice(L.n === 1 ? q.length : Math.random() * (q.length + 1) | 0, 0, makeCaller());
  if (!await still(9000)) return;
  for (const v of q) { N.hold = 1; await arrive(v); if (!N || N.over || mode !== 'walk') return; N.hold = 0; N.dl(); if (!await still(6000 + Math.random() * 6000)) return; }
  if (!N || N.over) return; N.quiet = 1; N.dl(); if (N.src.every(s => s.d) && !N.after) { N.after = 1; after(); }
}
async function arrive(v) {
  N.v = v; STEP[v.walk](); if (!await still(v.walk === 'none' ? 300 : 3200)) return; rap(v.knocks); cap(`Somebody is at the door. ${COUNT[v.knocks]}`, 6); N.dl(); const say = () => v.k ? voiceK(v.line, { bg: 1 }) : Voice.play(v.line, { low: 1700, room: .25, bg: 1 });
  v.sp = spot(N.ways.door.p, 'Go to the door', () => atDoor(v), { r: 2.5 }); let t = 0; if (!await still(1900)) return; say();
  while (!v.did) { if (!await still(1000)) return; t++; if (N.peep || v.at) continue; if (t % 11 === 0) { rap(v.knocks); if (t < 30) say(); } if (t > 34) v.did = 'quiet'; }
  drop(v.sp); N.v = null; await (v.k ? hisTurn(v) : theirTurn(v));
}
async function atDoor(v) {
  if (v.at || v.did) return; v.at = 1; N.safe = 1; foc = N.ways.door.p; const him = v.k, W = 'At the door'; let first = 1;
  while (!v.did && N && !N.over) {
    const lines = [`<b>The knock.</b> ${COUNT[v.knocks]}`, `<b>The words.</b> ${first ? `"${v.line}"` : v.line}`, ...(v.heard ? [`<b>The walk.</b> ${GAIT[v.walk]}`] : []), ...(v.name ? [v.name] : [])]; first = 0;
    const o = [...(v.heard ? [] : ['Put your ear to the door']), ...(v.name ? [] : ['Call out: who is it?']), ...(v.seen ? [] : ['Look through the peephole']), { t: 'Open the door', cls: 'red' }, 'Keep still until they go'], i = await ask({ night: 1, whole: 1, who: W, lines, opts: o }); if (!N || N.over) return; const k = o[i].t || o[i];
    if (/ear/.test(k)) { if (await hands({ type: 'breath', secs: 2.6, verb: 'Listen, and do not breathe', prop: 'face', stop: 'Step back' })) { v.heard = 1; STEP[v.walk](); if (him) Snd.breath(); await wait(self.jiko.auto ? 0 : 1800); } }
    else if (/Call/.test(k)) { if (him) { v.name = `It is quiet for a moment too long. Then the same words again, in the same voice: ${v.line}`; seem(Math.max(2, N.know + 1)); await voiceK(v.line); } else { v.name = `"${v.who}," they say, and stamp their feet.`; seem(N.know + (N.jiko ? 1 : 0)); } }
    else if (/peephole/.test(k)) { if (!await hands({ type: 'hold', secs: 1.1, verb: 'Put your eye to the glass', prop: 'eye', stop: 'Step back' })) continue; v.seen = 1; if (him) { seem(3); await peep(v); v.did = 'peep'; } else { await peep(v); v.name = `You saw them. ${v.who}.`; } }
    else if (/Open/.test(k)) v.did = 'open'; else { if (await hands({ type: 'breath', secs: 4, verb: 'Do not move. Do not breathe', prop: 'face', stop: '', limit: 14 })) v.did = 'quiet'; else { v.did = 'quiet'; Snd.creak(); cap('The floor creaks under you.'); seem(N.know + 1); } }
  }
  if (N) { foc = null; N.safe = 0; } v.at = 0;
}
// a real place outside your door, with a real person in it
async function peep(v, open) {
  const me = N, him = v.k, g = him ? World.caller() : World.person(v.f), U = g.userData, o = World.porch(g, ['ferry', 'chapel', 'cedar'].includes(N.c.id)), keep = { bg: scene.background, e: R.toneMappingExposure, t: torch.intensity, f: cam.fov, fl: flakes }; N.peep = 1; const T = open ? him ? 1.05 : .82 : .95, tall = v.f?.kid ? .8 : 1;
  scene.remove(world.g, cam); const old = scene; scene = new THREE.Scene(); scene.background = new THREE.Color('#04070d'); scene.add(o.g, cam); torch.intensity = 0; R.toneMappingExposure = 1.15; flakes = o.g.userData.snow || null; mode = 'peep'; document.body.dataset.peep = open ? 'open' : 'hole'; if (open) { Snd.creak(); Snd.n(1400, .08, .5, 0, 5); }
  g.position.set(him && !open ? .55 : 0, 0, him && !open ? -2.05 : -T); if (him && !open) g.rotation.y = 2.6; aim([0, 1.5, 0], [0, open ? him ? 1.5 : 1.42 : 1.46, -1], open ? 62 : 88); U.look = him && !open ? null : cam.position; U.stare = him ? 1 : 0; let t = 0, sprung = 0;
  $('#cap').textContent = ''; peeping = dt => { t += dt; U.tick(dt, calm); if (him && !open && t > 2.1 && !sprung) { sprung = 1; o.lamp.intensity = 0; Snd.o(46, .8, .5); setTimeout(() => { if (!N?.peep) return; g.position.set(.015, -.17, -.4); g.rotation.y = 0; U.look = cam.position; U.jaw = .1; o.lamp.intensity = .9; o.lamp.position.set(.12, 1.75, .06); Snd.sting(); glitch(.8); voiceK(CALLER.knows, { low: 2600 }); say(`"${CALLER.knows}"`, 6); }, 420); } if (him && open) { g.position.z += dt * .5; } if (!calm) cam.position.x = Math.sin(t * .9) * .008; };
  if (!him) { U.talk = 2.5; if (!open) Voice.play(v.line, { low: 1700, room: .25 }); } if (him && !open && !self.jiko.auto) { for (let i = 0; i < 150 && N?.peep && t < 6.4; i++) await wait(100); } else await wait(self.jiko.auto ? 60 : open ? him ? 900 : 200 : 2800);
  const back = () => { delete document.body.dataset.peep; if (N !== me || !world) return; peeping = null; scene.remove(cam); o.g.traverse(m => { m.geometry?.dispose(); m.material?.dispose(); if (m.shadow?.map) { m.shadow.map.dispose(); m.shadow.map = null; } }); scene = old; scene.add(world.g, cam); torch.intensity = keep.t; R.toneMappingExposure = keep.e; cam.fov = keep.f; cam.updateProjectionMatrix(); flakes = keep.fl; mode = 'walk'; N.peep = 0; }; if (open) return back; back();
}
let peeping = null;
async function theirTurn(v) { // somebody harmless
  if (v.did === 'open') { const back = await peep(v, 1), line = v.open; if (!N) return; let gain = v.gain; if (v.item) { S.kit[v.item] = (S.kit[v.item] || 0) + 1; if (!N.jiko) gain = v.gain2; } if (v.hint) gain = N.jiko ? `They look past you for a moment, at ${N.ways[N.entry].l}. "Did you know that somebody's been at that?"` : 'They look past you for a moment, and tell you that you have a nice place.'; N.nerve = Math.min(100, N.nerve + v.nerve); await ask({ night: 1, who: v.who, lines: [`"${line}"`, gain.replace(/"/g, '\u201d').replace(/\u201d(Did)/, '\u201c$1')], opts: ['Say good night, and lock the door'] }); back?.(); Snd.slam(); save(); if (N && !N.over) { kitBar(); seem(N.know); } return; }
  STEP[v.walk](); N.nerve -= 6; if (Math.random() < .45) { cap('"I can see that you\'re home!" they shout, so that the whole street can hear. Then they go away.', 6); seem(N.know + 1); } else cap('They wait, and then they go away. You will never know what they wanted. It might have been help.', 6); await still(2500);
}
async function hisTurn(v) { // him
  const L = S.live; if (v.gone) { seem(1); cap('Every light on the street comes on. The steps are running, now.', 6); N.nerve = Math.min(100, N.nerve + 8); return void await still(3000); } if (v.did === 'open') { const back = await peep(v, 1); if (!N) return; back?.(); say(`"${CALLER.found}"`); voiceK(CALLER.found, { low: 5000 }); return struggle(1); }
  if (v.did === 'peep') cap('The peephole goes dark from the other side.', 5); else { STEP[v.walk](); cap(`The steps go away. They stop for a long time by ${N.ways[N.entry].l}.`, 6); }
  if (!await still(6500)) return; const last = L.n === total(); if ((last || L.n === 2 && Math.random() < .5) && N.know < 1) seem(1); if (N.know < 1) { cap('Nothing else happens. After a while you hear a car start.', 6); N.nerve = Math.min(100, N.nerve + 6); return void await still(3000); }
  const e = N.entry, w = N.ways[e], held = N.block === e || N.wedge === e; Snd.creak(); FX.lock(); glitch(.5); cap(`Something is moving at ${w.l}. Slowly. It is being tried.`, 5); if (!await still(3800)) return;
  if (held && N.know < 3) { if (N.wedge === e) N.wedge = null; Snd.thud(); Snd.thud(); N.nerve = Math.min(100, N.nerve + 8); seem(N.know - 1); cap(`${w.l[0].toUpperCase() + w.l.slice(1)} holds. You guessed right. The steps go all the way back to the road.`, 7); return void await still(4000); }
  if (held) { N.safe = 1; foc = w.p; Snd.slam(); const ok = await hands({ type: 'tap', n: soft ? 9 : 15, limit: 6.5, verb: 'Put your shoulder against it', line: 'He knows that you are here, and he is not being quiet any more.', stop: '', prop: 'push', snd: () => { Snd.thud(); glitch(.4); } }); if (!N || N.over) return; foc = null; N.safe = 0; if (ok) { N.nerve -= 8; seem(2); cap('It holds. Somebody across the way turns on a light, and he is gone.', 7); return void await still(4000); } }
  return inside(e);
}
// he is in the home. Get out of sight, and not where he looks first
async function inside(e) {
  const H = HUNT[N.c.id], w = N.ways[e], m = World.caller(), [x, z] = nearest(w.p, .5), sp = [], me = N; Snd.slam(); glitch(1); m.position.set(x, 0, z); world.g.add(m); N.in = { m, t: 0, path: null, cell: null, aim: null, wait: calm ? 5 : 3.6, step: 0, done: null }; say(`"${CALLER.inside}"`, 5); voiceK(CALLER.inside, { low: 3600 }); hide(99); N.dl();
  const place = (k, p, l) => p && sp.push(spot(p, l, async () => { if (!N.in || N.hid) return; N.hid = k; N.safe = 1; Snd.slide(); foc = p; cap(N.know === 3 ? 'He is going through the rooms. He is not in a hurry.' : 'He stands and listens.'); STEP[H.walk](); const ok = await hands({ type: 'breath', secs: N.know === 3 ? 7 : 5, verb: 'Hold your breath', stop: '', limit: 20, prop: 'face', line: 'The floor creaks, close by.' }); if (N !== me || N.over || !N.in) return; foc = null; N.safe = 0; N.hid = null; const bad = k === H.look ? 'first' : k === e || k === 'closet' && e === 'third' && H.third === 'closet' ? 'way' : 0; if (bad || !ok) { cap(bad === 'first' ? 'It is the first place he looks.' : bad ? 'That is the way he came in.' : 'He hears you breathe.'); return struggle(); } S.live.know = 0; N.in.done = 'hid'; }, { r: 2.6 }));
  place('closet', world.ref.at.closet, 'Hide in the closet'); place('curtain', world.ref.at.curtain, 'Hide behind the curtain'); place('bath', world.ref.at.bath, 'Hide in the bathtub');
  while (N === me && !N.over && N.in && !N.in.done && mode === 'walk') await wait(60); sp.forEach(drop); if (N !== me || N.over || !N.in) return; const how = N.in.done; world.g.remove(m); N.in = null; N.gh.wait = 8; seem(how === 'hid' ? 0 : 1); N.nerve = Math.max(8, N.nerve - (how === 'hid' ? 6 : 0)); Snd.slam();
  cap({ spared: SPARED, hid: 'He goes from room to room. Then the front door closes, quite gently. He has straightened the mat.', horn: 'Every light on the street comes on at once. He is out of the door before the echo.', photo: 'The flash goes off in his face. He puts up both hands, and runs. You have a picture of him.', fought: 'He goes out the way he came. There is a button in your hand, with the thread still in it.' }[how], 7); await still(5000);
}
const NAV = 5; function flow(tx, tz) { // steps to the target from everywhere, on one even grid through every doorway
  const F = world.map ||= (() => { const m = new Map(), r = .2, q = []; for (const f of world.free) { const a = Math.round(f[0] * NAV), b = Math.round(f[1] * NAV); q.push([a, b]); } const hit = (x, z) => world.cols.some(c => x > c.x0 - r && x < c.x1 + r && z > c.z0 - r && z < c.z1 + r); while (q.length) { const [a, b] = q.pop(), k = a + ',' + b; if (m.has(k) || m.size > 9000 || hit(a / NAV, b / NAV)) continue; m.set(k, [a / NAV, b / NAV]); q.push([a + 1, b], [a - 1, b], [a, b + 1], [a, b - 1]); } return m; })();
  let s = null, sd = 99; for (const [x, z] of F.values()) { const d = Math.hypot(x - tx, z - tz); if (d < sd) { sd = d; s = [Math.round(x * NAV), Math.round(z * NAV)]; } } const D = new Map([[s.join(), 0]]), q = [s]; for (let i = 0; i < q.length; i++) { const [x, z] = q[i], d = D.get(x + ',' + z); for (const [u, v] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) { const k = (x + u) + ',' + (z + v); if (F.has(k) && !D.has(k)) { D.set(k, d + 1); q.push([x + u, z + v]); } } } return { F, D };
}
function prowl(dt) { // he walks, he does not appear. Round corners and through doorways, like anybody
  const h = N.in, m = h.m; m.userData.look = cam.position; m.userData.tick(dt, calm); if (h.done || N.safe && !N.hid || blackOn) return; h.t += dt; const dx = pos.x - m.position.x, dz = pos.z - m.position.z, d = Math.hypot(dx, dz), sees = !N.hid && (d < 5 && clear(m.position.x, m.position.z, pos.x, pos.z) || h.t > 16);
  if (h.t < h.wait) { m.rotation.y += Math.sin(h.t * 2) * dt * .9; return; } if ((h.re = (h.re || 0) - dt) < 0) { h.re = .5; if (sees || !h.aim || Math.hypot(h.aim[0] - m.position.x, h.aim[1] - m.position.z) < .5) h.aim = sees ? [pos.x, pos.z] : N.hid ? pick(world.free) : nearest(world.ref.at[HUNT[N.c.id].look], .4); h.path = flow(...h.aim); }
  const { F, D } = h.path, X = Math.round(m.position.x * NAV), Z = Math.round(m.position.z * NAV); let best = null, bd = D.get(X + ',' + Z) ?? 999; for (const [u, v] of [[1, 0], [-1, 0], [0, 1], [0, -1], [1, 1], [1, -1], [-1, 1], [-1, -1]]) { const k = (X + u) + ',' + (Z + v), q = D.get(k); if (q !== undefined && q < bd) { bd = q; best = F.get(k); } }
  if (best) { const ax = best[0] - m.position.x, az = best[1] - m.position.z, q = Math.hypot(ax, az) || 1, v = (sees ? 1.15 : .75) * dt; m.position.x += ax / q * v; m.position.z += az / q * v; const want = Math.atan2(ax, az), dy = ((want - m.rotation.y) % 6.2832 + 9.4248) % 6.2832 - Math.PI; m.rotation.y += dy * Math.min(1, dt * 7); m.position.y = Math.abs(Math.sin(h.step * 3.4)) * .015; const o = h.step; h.step += v; if ((o / .62 | 0) !== (h.step / .62 | 0)) { const p = Math.max(-1, Math.min(1, Math.sin(Math.atan2(-dx, -dz) - yaw))); Snd.n(HUNT[N.c.id].walk === 'none' ? 240 : 95, .17, Math.max(.15, 1.5 - d * .2), 0, 2, p); if (HUNT[N.c.id].walk === 'drag') Snd.n(620, .35, .2, .2, .8, p); if (HUNT[N.c.id].walk === 'keys') Snd.o(4200, .12, .04, 0, 'triangle'); } }
  if (sees) N.nerve -= dt * 3; if (d < .8 && !N.hid) struggle();
}
const SPARED = 'Somebody across the street shouts. He lets go of you, and runs. Nobody will hear you twice.';
async function struggle(atDoor) {
  const me = N; if (N.fight || N.over) return; N.fight = 1; N.safe = 1; hand?.cancel(); foc = null; let m = N.in?.m; if (!m) { m = World.caller(); world.g.add(m); } Snd.sting(); Snd.scream(); lunge(m); glitch(1.2); if (N.in) { voiceK(CALLER.found, { low: 5000 }); say(`"${CALLER.found}"`); }
  const ok = await hands({ type: 'tap', n: (soft ? 8 : 13) + (N.wrath ? 3 : 0), limit: 5, verb: atDoor ? 'Get the door shut' : 'Get away from him', stop: '', prop: 'push' }); if (N !== me || N.over) return; N.fight = 0; N.safe = 0; N.nerve -= 30; const lost = !ok || N.nerve <= 0; if (lost && S.live.spared) return caught();
  if (lost) { S.live.spared = 1; save(); N.nerve = Math.max(25, N.nerve); Snd.knock(3, .8); if (N.in) { m.visible = false; N.in.done = 'spared'; return; } world.g.remove(m); Snd.slam(); seem(2); cap(SPARED, 7); return void await still(4000); } // once in a stay, somebody hears you
  if (N.in) { m.visible = false; N.in.done = 'fought'; return; } world.g.remove(m); Snd.slam(); seem(3); cap('You get your foot behind the door, and then your back. The lock turns. He knows that you are here now.', 7); if (!await still(6000)) return; const e = N.entry, held = N.block === e || N.wedge === e; if (!held) return inside(e); Snd.thud(); cap(`He goes round to ${N.ways[e].l}. It holds.`, 6); await still(4000);
}
async function caught() { if (N.over) return; N.over = 1; tick = null; N.safe = 1; hand?.cancel(); Snd.dread?.set(0); if (!self.jiko.auto) await wait(500); await black('He is very polite about it.', 2600); unblack(); ending('found', N.c); }
// the last morning: what do you know about him?
async function tipoff(c) {
  const H = HUNT[c.id], W = 'Tip line', L = S.live; let n = L.photo ? 1 : 0; setStage(World.booth(), '#0a0f1a', 'Pay phone, Queen Street', 'Three nights later'); if (!await hands({ type: 'turn', verb: 'Dial the tip line', prop: 'dial', stop: '' })) return tipoff(c);
  await ask({ who: W, lines: [`"${TIPS[0]}"`, ...(L.photo ? ['You tell her that you have a photograph. She stops typing.'] : [])], opts: ['Tell her'] }); const ks = [2, 3, 4, 5], gs = shuffle(Object.keys(GAIT)), ls = shuffle([...Object.values(HUNT).map(x => x.line), 'Gary? Gary, it is freezing. Let me in.']);
  if (ks[await ask({ who: W, lines: ['How does he knock, when he is being himself?'], opts: ks.map(k => COUNT[k]) })] === H.knocks) n++; FX.keys(); if (gs[await ask({ who: W, lines: ['How does he walk?'], opts: gs.map(k => GAIT[k]) })] === H.walk) n++; FX.keys(); if (ls[await ask({ who: W, lines: ['What does he say, to be let in?'], opts: ls })] === H.line) n++; FX.keys();
  const ok = n >= 3; await ask({ who: W, lines: [`"${TIPS[ok ? 1 : 2]}"`], opts: ['Hang up'] }); stage = null; await black(ok ? 'The fourth night. Two constables sit in your kitchen with the lights off.' : 'The fourth night. You sit in your kitchen with the lights off.', 2600); unblack(); ending(ok ? 'caught' : 'gone', c);
}

/* ---------- the days between ---------- */
const nextUp = () => { const L = S.live; return L.n > 1 && L.dusk !== L.n && (!self.jiko.auto || self.jiko.day) ? day() : night(); };
const digit = (n, dots) => { const e = document.createElement('canvas'); e.width = e.height = 128; const q = e.getContext('2d'); q.fillStyle = '#8fd0ff'; q.textAlign = 'center'; q.font = 'bold 86px cursive'; q.fillText(n, 64, 82); for (let i = 0; i < dots; i++) { q.beginPath(); q.arc(64 + (i - (dots - 1) / 2) * 20, 108, 6, 0, 7); q.fill(); } const t = new THREE.CanvasTexture(e); t.colorSpace = THREE.SRGBColorSpace; const m = new THREE.Mesh(new THREE.PlaneGeometry(.5, .5), new THREE.MeshBasicMaterial({ map: t, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending })); m.rotation.x = -Math.PI / 2; m.position.y = .025; m.visible = false; return m; };
const mood = i => Math.max(-2, Math.min(2, S.live.att[i])), warmth = (i, k) => { S.live.att[i] = Math.max(-2, Math.min(2, S.live.att[i] + k)); save(); };
function secrets(L) { // where things are hidden in this home, for as long as you live there
  const open = world.free.filter(([x, z]) => !world.cols.some(k => x > k.x0 - .42 && x < k.x1 + .42 && z > k.z0 - .42 && z < k.z1 + .42)), P = []; const src = shuffle(open.length > 8 ? open : world.free);
  while (P.length < 5) { let b = src[0], bd = -1; for (const p of src.slice(0, 160)) { const d = Math.min(9, ...P.map(q => Math.hypot(q[0] - p[0], q[1] - p[1]))) - Math.random() * .8; if (d > bd) { bd = d; b = p; } } P.push(b); }
  return { p: P, code: [0, 1, 2].map(() => 1 + Math.random() * 9 | 0) };
}
async function day() {
  const L = S.live, c = C(L.id), I = DAYS_IN[c.id]; mode = 'load'; await cover(); N = null; stage = null; const first = L.dayN !== L.n;
  L.att ||= c.people.map((p, i) => (LEADS[c.id].back.some((q, k) => q[0] === i && has(c, 'q' + k)) ? 1 : 0) - Math.min(2, S.done[c.id]?.['w' + i] || 0) - (S.liar[c.id] === i ? 1 : 0));
  if (first) { L.dayN = L.n; L.hours = 3; L.asked = {}; if (L.loud) L.att = L.att.map(a => Math.max(-2, a - 1)); const left = [0, 1, 2].filter(i => !(L.given ||= []).includes(i)); L.lost = L.pocket === undefined && left.length ? pick(left) : undefined; }
  enter(c, { home: 1 }); L.sec ||= secrets(L); const s = L.sec; save(); R.toneMappingExposure = .56; World.light(world, 'day'); setUV(false); $('#uv').hidden = false; $('#uv').onclick = () => { setUV(!uv); Snd.slide(); }; $('#nerve').hidden = true; Snd.hum?.set(.25); Snd.wind?.set(.07); Snd.drone(0); Snd.dread?.set(0);
  const at = world.ref.at, hud = () => { $('#w1').textContent = 'Day ' + L.n; $('#w2').textContent = L.hours ? `${L.hours} ${L.hours > 1 ? 'hours' : 'hour'} of light` : 'Dusk'; goal(!L.hours ? GOAL.dusk : !L.tin ? L.board ? GOAL.code : GOAL.board : L.lost !== undefined ? GOAL.lost : L.pocket !== undefined ? `Somebody nearby is missing ${I.own[L.pocket]}.` : GOAL.free); }; hud(); $('#leave').textContent = 'Wait for dark'; $('#leave').onclick = () => { if (!blackOn && !hand && $('#dlg').hidden) dusk(); };
  const marks = s.code.map((n, i) => { const m = digit(n, i + 1); m.position.x = s.p[i + 1][0]; m.position.z = s.p[i + 1][1]; m.rotation.z = Math.random() * 6; world.g.add(m); return m; }); tick = () => { for (const m of marks) m.visible = uv; };
  // one board that sounds wrong
  if (!L.tin) { const [x, z] = s.p[0], b = new THREE.Mesh(new THREE.BoxGeometry(.52, .012, .17), new THREE.MeshLambertMaterial({ color: '#4a3524' })); b.position.set(x, .008, z); b.rotation.y = .06; world.g.add(b); world.hollow = [x, z]; const q = new V3(x, .12, z);
    spot(q, 'The loose board', async w => { foc = q; if (!L.board) { await hands({ type: 'hold', verb: 'Lift the board', prop: 'plank' }); L.board = 1; Snd.creak(); save(); hud(); } if (await dials(s.code)) { L.tin = 1; const t = side(c) === 'j' ? I.tin[0] : I.tin[1]; Snd.ok(); if (side(c) === 'j') { L.nerve = Math.min(100, (L.nerve || 60) + 20); glitch(.8); Snd.whisper(); } else S.cash += 40; save(); drop(w); world.hollow = null; const back = closeUp(Look.get(c.id, 'tin', side(c) === 'j')); await ask({ who: 'Under the floor', lines: [t, ...(side(c) === 'j' ? [] : ['And $40.'])] }); back(); hud(); } foc = null; }, { vague: 'Look closer', r: 1.15 }); }
  if (L.lost !== undefined) { const [x, z] = s.p[4], m = new THREE.Group(), q0 = Look.thing(I.own[L.lost]); q0.rotation.x = -Math.PI / 2; q0.scale.setScalar(.5); m.add(q0); m.position.set(x, .02, z); world.g.add(m); spot(new V3(x, .2, z), 'Something on the floor', async w => { foc = w.p; await hands({ type: 'hold', prop: 'reach', verb: 'Pick it up' }); foc = null; world.g.remove(m); drop(w); L.pocket = L.lost; L.lost = undefined; save(); hud(); const o = I.own[L.pocket], back = closeUp(Look.get(c.id, o)); await ask({ who: o[0].toUpperCase() + o.slice(1), lines: ['It is not yours.'], opts: ['Put it in your pocket'] }); back(); }, { vague: 'Look closer', r: 1.8 }); }
  spot(at.bed, 'Lie down', async () => { if (!L.hours) return dusk(); await hands({ type: 'hold', verb: 'Lie down', prop: 'cloth' }); L.nerve = Math.min(100, (L.nerve || 60) + 15); await cover(700); lift(); hour(); }, { r: 2 });
  spot(at.door, 'Go out', async () => { if (!L.hours) return dusk(); const o = [...c.people.map(p => p.who), 'Corner Store'], i = await ask({ who: 'Go out', lines: [], opts: [...o, 'Stay in'] }); if (i > o.length - 1) return; L.hours--; save(); if (i === 3) { tick = null; return quick() ? shop(c) : goTo('store', { c }); } await cover(260); tick = null; callOn(c, i); lift(); }, { r: 2.2 });
  const hour = () => { L.hours--; save(); hud(); if (!L.hours) { World.light(world, 'evening'); uv = false; R.toneMappingExposure = .7; } };
  if (!L.hours) { World.light(world, 'evening'); R.toneMappingExposure = .7; } lift(); if (first && L.loud) { L.loud = 0; Snd.paper(); cap('A note comes under the door: "PLEASE."', 6); } save();
}
function dusk() { S.live.dusk = S.live.n; save(); tick = null; uv = false; $('#uv').hidden = true; torch.intensity = 0; night(); }
function dials(code) { // three wheels on a tin. Tap a wheel to turn it
  if (self.jiko.auto) return Promise.resolve(self.jiko.auto !== 'fail'); return new Promise(res => { const d = $('#dlg'), v = [0, 0, 0]; d.className = 'sub'; d.innerHTML = `<div><div class="tx"><div class="dials">${v.map((x, i) => `<button class="dl" data-i="${i}" aria-label="Wheel ${i + 1}">0</button>`).join('')}</div><div class="opts tri"><button class="op" id="dx">Leave it</button></div></div></div>`; d.hidden = false; keys = {};
    d.querySelectorAll('.dl').forEach(b => b.onclick = () => { const i = +b.dataset.i; v[i] = (v[i] + 1) % 10; b.textContent = v[i]; Snd.n(2600, .03, .5, 0, 4); if (v.every((x, k) => x === code[k])) { FX.lock(); setTimeout(() => { d.hidden = true; res(true); }, 350); } }); $('#dx').onclick = () => { d.hidden = true; res(false); }; });
}
const ARCH = p => p.f.kid ? 'k' : PEOPLE[p.who]?.[0][1] === 'f' ? 'f' : p.f.old ? 'o' : 'm';
async function callOn(c, i) { // the same door, now that they know you
  const L = S.live, p = c.people[i], [set, how, label] = STORY[c.id].how[i], I = DAYS_IN[c.id], j = side(c) === 'j', o = setStage(World.meet(set, p.f, label), '#050607', label, p.who), gap = () => o.kt = how !== 'knock' ? 1 : [0, .16, .42, 1, 1][mood(i) + 2]; Voice.tag = '|' + ARCH(p);
  const act = { knock: ['tap3', 'knock'], bell: ['tap', 'bell'], call: ['hold', 'wave'] }[how]; await hands({ type: act[0], prop: act[1], verb: 'Knock' }); if (!self.jiko.auto) await wait(700); gap(); if (o.kt) Snd.creak(); o.who.userData.stare = mood(i) < 0 ? 1 : 0; if (!self.jiko.auto) await wait(700);
  const say = l => `"${l}"`, T = TALK; let line = mood(i) < -1 ? T.shut[0] : pick(mood(i) < 0 ? T.chain : mood(i) ? T.warm : T.mid), extra = [];
  for (let n = 0; n < 3; n++) {
    const O = []; if (n < 2) { if (L.pocket !== undefined) O.push(['give', 'Hold out ' + I.own[L.pocket]]); if (mood(i) < 0) O.push(['sorry', 'Say sorry']); else { O.push(['night', 'Ask about last night'], ['who', 'Ask who lived there']); if (!L.asked[i]) O.push(['hello', 'Only say hello']); } } O.push(['go', 'Go home']);
    const k = O[await ask({ who: p.who, lines: [say(line), ...extra], opts: O.map(x => x[1]) })][0]; extra = []; if (k === 'go') break;
    if (k === 'give') { await hands({ type: 'hold', prop: 'own:' + I.own[L.pocket], verb: 'Hold it out' }); if (L.pocket === i) { L.pocket = undefined; L.given.push(i); warmth(i, 2); line = T.back[0]; const got = pick(['salt', 'candle', 'wedge', 'bell']); S.kit[got] = (S.kit[got] || 0) + 1; extra = [`<b>${KIT[got].t}</b>`]; Snd.ding(); } else line = T.notmine[0]; }
    if (k === 'sorry') { warmth(i, 1); line = T.sorry[0]; } if (k === 'hello') { L.asked[i] = 1; warmth(i, 1); line = pick(T.hello); }
    if (k === 'night') { if (mood(i) < 1) line = T.nothing[0]; else if (HUNT[c.id] && j) { const ks = ['door', 'window', 'third'], q = L.n - 1; L.ents ||= []; L.ents[q] ||= pick(ks.filter(x => x !== L.ents[q - 1])); line = T.see[L.ents[q]][0]; } else line = T.heard[j ? c.kind : 'small'][0]; }
    if (k === 'who') { if (mood(i) > 1) { const q = i % 3; line = T.gift[0]; extra = [`On the back of your hand they write: <b>${[0, 1, 2].map(x => x === q ? L.sec.code[x] : '_').join(' ')}</b>`]; } else { warmth(i, -1); line = T.pry[0]; } }
    gap(); o.who.userData.stare = mood(i) < 0 ? 1 : 0; save();
  }
  o.kt = 0; if (how === 'knock' && !self.jiko.auto) { await wait(450); Snd.slam(); await wait(250); } Voice.tag = ''; stage = null; day();
}
function rescued() { // somebody you were kind to hears you
  const L = S.live, i = N.nerve <= 0 && !N.in && !L.saved ? (L.att || []).findIndex(a => a > 1) : -1; if (i < 0) return false; L.saved = 1; N.nerve = 45; N.safe = 0; hand?.cancel(); hide(16); Snd.knock(3, .8); Voice.tag = '|' + ARCH(N.c.people[i]); Voice.play(TALK.save[0], { low: 1500, room: .3, bg: 1 }); Voice.tag = ''; save(); cap(`"${TALK.save[0]}" It is ${name(N.c.people[i])}. Whatever had hold of you lets go.`, 7); return true;
}
function passer(c) { // somebody at the edge of the room, in any home at all
  const here = world, m = World.person(World.WHO[c.id]); m.visible = false; m.userData.stare = 1; world.g.add(m); let t = 1.5, st = 0; tick = dt => { if (world !== here || foc || hand || !$('#dlg').hidden) return; m.userData.tick(dt, calm);
    if (!st && (t -= dt) < 0) { const o = world.free.filter(([x, z]) => { const X = x - pos.x, Z = z - pos.z, q = Math.hypot(X, Z), w = Math.abs(((Math.atan2(-X, -Z) - yaw) % 6.2832 + 9.4248) % 6.2832 - Math.PI); return q > 2 && q < 4.5 && w > 1.2 && clear(pos.x, pos.z, x, z); }); if (!o.length) { t = .5; return; } const p = pick(o); m.position.set(p[0], 0, p[1]); m.rotation.y = Math.atan2(pos.x - p[0], pos.z - p[1]); m.visible = true; st = 1; t = 12; Snd.breath(); return; }
    if (!st) return; t -= dt; const s = seenAt(m.position); if (st === 1 && s.on) { st = 2; t = .55; Snd.sting(); glitch(1); } else if (t < 0) { m.visible = false; world.g.remove(m); tick = null; if (st === 2) { glitch(1); Snd.o(50, 2, .4); } } };
}

/* ---------- working for the city ---------- */
// Lived through two homes? Then you can be paid to find out about the rest. The landlords talk to each other, and one of them is yours.
const ALIVE = new Set(['peace', 'stay', 'banish', 'caught', 'gone', 'plain']), jobRent = () => PAY.rent + PAY.up * S.job.heat, room = () => setStage(World.office(BOSS), '#050505', 'City Hall, Room 4', `Week ${S.job?.week || 1}`), BW = 'Housing inspector';
async function hired() {
  Snd.init(); S.over = null; N = null; cmp = null; if (!S.truth) return; const ids = CASES.filter(c => c.job).map(c => c.id), j = shuffle([1, 1, 0]);
  ids.forEach((id, i) => { const c = C(id); wipe(c); S.truth[id] = j[i] ? 'j' : 'c'; S.liar[id] = liarFor(c, S.truth[id]); });
  const rest = shuffle(BASE.filter(c => !S.solved[c.id])).slice(0, 5); for (const c of rest) { const d = S.done[c.id]; if (d) { delete d.blown; delete d.tip; } }
  Object.assign(S, { live: null, at: null, cash: 20, kit: {}, used: 0, out: {}, order: shuffle([...ids, ...rest.map(c => c.id)]), job: { week: 1, strikes: 0, heat: 0, filed: {} } }); errand = null; for (const k in flyers) flyers[k].k = null; save();
  room(); for (const l of BOSSL.offer) await ask({ who: BW, lines: [`"${l}"`], opts: ['Go on'] }); stage = null; board();
}
async function file(c) { // three clues, on paper, with your name under them
  room(); let ev = (S.notes[c.id] || []).filter(n => !/^(agent|photo)$/.test(n.k)).sort((a, b) => (b.link || 0) - (a.link || 0)), pts = 0; const b = S.belief[c.id];
  for (let i = 0; i < 3; i++) { const k = await ask({ who: `${c.name}: ${KIND[b].t.toLowerCase()}`, small: 1, lines: [`Proof ${i + 1} of 3`], opts: [...ev.map(n => ({ t: `<b>${n.src}</b> ${n.text.length > 54 ? n.text.slice(0, 52) + '...' : n.text}` })), 'Tear it up'] }); if (k >= ev.length) { stage = null; return house(c); } pts += worth(c, ev[k]); ev.splice(k, 1); FX.pen(); if (!ev.length) break; }
  S.job.filed[c.id] = { b, pts, new: 1 }; S.out[c.id] = 1; Snd.thud(); save(); stage = null; board(c.id);
}
async function bribe(c) { office(); const i = await ask({ who: 'Mr. Whitlock', lines: ['He puts an envelope on the desk, and a pen on the envelope.'], opts: [{ t: `Take ${cash(PAY.bribe)}`, cls: 'red' }, 'Leave it there'] }); stage = null; if (i) return house(c); S.cash += PAY.bribe; S.job.filed[c.id] = { b: 'small', pts: 9, paid: 1, new: 1 }; S.out[c.id] = 1; save(); board(c.id); }
async function endWeek() {
  const J = S.job, L = Object.entries(J.filed).filter(([, f]) => f.new); if (S.used < MOVES && Object.keys(J.filed).length < S.order.length && await ask({ who: 'Finish the week?', lines: [`Rent is ${cash(jobRent())}. You have ${cash(S.cash)}.`], opts: ['Finish the week', 'Not yet'] })) return; tick = null; errand = null; room();
  for (const [id, f] of L) { const c = C(id), j = side(c) === 'j', B = BOSSL; let l; f.new = 0; S.solved[id] = 'filed';
    if (j && f.b === 'small') { l = B.missed; J.strikes++; glitch(1); } else if (!j && f.b !== 'small') { l = B.false; J.strikes++; J.heat++; S.cash = Math.max(0, S.cash - PAY.fine); } else if (f.b !== (j ? c.kind : 'small')) l = B.kind; else if (f.pts < 6) l = B.none; else { l = B.good; if (j) J.heat++; if (!f.paid) S.cash += j ? PAY.j : PAY.c; f.ok = 1; }
    save(); await ask({ who: c.name, lines: [`"${l}"`, c.truth[side(c)], `<b class="of">${cash(S.cash)}</b>`], opts: ['Next'] }); }
  if (J.strikes > 2) return ending('fired'); const due = jobRent(); if (S.cash < due) { await ask({ who: 'Your room', lines: [`${cash(due)}. You have ${cash(S.cash)}.`], opts: ['Pack your things'] }); return ending('evicted'); }
  S.cash -= due; await ask({ who: 'Your room', lines: [J.heat ? `${cash(due)} this week. Your landlord has heard about you.` : `${cash(due)}. Paid.`], opts: ['Go to bed'] }); if (Object.keys(J.filed).length >= S.order.length) return ending('inspector'); J.week++; S.used = 0; save(); stage = null; board();
}

/* ---------- endings ---------- */
function ending(k, c) {
  const L = S.live, t = S.truth, free = L?.free, paid = cash(L?.rent || 0); tick = null; stage = null; hand?.cancel(); Snd.hum?.set(0); Snd.dread?.set(0); Snd.radio?.set(0); Snd.wind?.set(.12); Snd.drone(0); Voice.stop(); hush = 0;
  const rentLine = free ? 'You live there free. Mr. Whitlock never asks how you are sleeping.' : `You pay ${paid} a month${L && c && L.rent < c.rent ? `, down from ${cash(c.rent)}` : ''}.`;
  const E = {
    last: ['A small inconvenience', ['Mr. Whitlock has been dead since 1987. He never lied to you about it. You never asked.', 'By morning there is a new flyer in the window. It is for a job at Whitlock Realty, and it has your name on it.']],
    evicted: ['Nowhere to stay', [`"${BOSSL.evict}"`, 'You have a badge, a box of files, and a bus station.']], fired: ['Nowhere to stay', [`"${BOSSL.fired}"`, 'The room went with the job.']], inspector: ['The flyers come down', ['Every home has the truth nailed to its door. The room is yours for as long as you like. At night you still check the lock.']],
    wrong: ['Homeless', [`Nobody died at ${c?.name}. ${c?.truth.c}`, 'Your name is on the list now. You spend the night in the bus station, and then the bus station closes.']],
    time: ['Homeless', ['Friday night. Mr. Whitlock turns off the lights and says you are welcome to look in the window. It has started to snow again.']],
    false: ['Homeless, with a fine', [`Nobody died at ${c?.name}. ${c?.truth.c}`, 'The officer writes you a ticket for a false report, and then asks for your address. You do not have one.']],
    report: [HUNT[c?.id] ? 'Arrested' : 'On the record', [HUNT[c?.id] ? 'Two constables sit inside in the dark. On the third night there is a knock, and this time the police open the door.' : { homi: 'They open the file again. On Monday two cars stop outside, and by the end of the week somebody who thought it was over is explaining where they were that night.', self: 'The province takes his licence for what he left off the flyer. A small brass plate goes up in the hall, with a name on it. People in the building have started knocking on each other\'s doors.', super: 'The form has a box marked cause. They leave it empty, and they brick up the door. Nobody will be asked to sleep there again.' }[c?.kind], 'You do not get the home. You get four weeks at the Marrow Motel, and a door with a good lock.']],
    found: ['You were home', [S.belief[c?.id] === 'homi' ? 'You knew who might be out there. For one moment you forgot, or you guessed, or you were tired.' : 'Nobody told you that he had not been caught. It was not on the flyer, and you did not ask.', 'By Thursday the home has been cleaned. The new flyer says that it is available at once.']],
    caught: ['Arrested', ['You survived. On the fourth night he knocks, politely, and two constables open the door.', 'In his coat are the keys to eleven homes. The police report starts with your description of how he walks.', rentLine]],
    gone: ['Arrested, too late', ['You survived, but what you told them was not enough to find him by.', 'In the spring he is let in at a home across the lake. Somebody hears it, and they arrest him on the stairs.', rentLine]],
    fled: ['Homeless, and glad of it', [`You knew what it was, and it was still too much. You walk until it is light. Behind you, in ${c?.name}, somebody switches the lamp on.`]],
    silly: ['Homeless, because of a tap', ['Nothing was ever there. You left a perfectly good home in your socks, in January.']],
    plain: ['An ordinary home', [`Nobody died. The inconvenience was exactly as small as he said. You pay ${paid} a month and learn to live with the reason it is cheap. In spring you buy a plant.`]],
    peace: ['Home at last', [c?.ghost.peace, rentLine]],
    stay: ['It lets you stay', ['You were not wrong enough to be thrown out. You set the table for one, and it corrects you.', rentLine]],
    banish: ['Empty rooms', [c?.kind === 'super' ? 'Whatever it was, salt and iron were what it understood. The place is quiet all the way down.' : `It is quiet now. ${STORY[c?.id]?.first} is not at peace, only somewhere else, further in. On cold nights the walls feel leaned on.`, rentLine]],
    taken: ['The next small inconvenience', [S.belief[c?.id] === 'small' ? 'You signed without noticing that somebody had died there. It noticed that you had not noticed.' : 'You knew somebody had died there, but not how. It let you get it wrong for as long as it could stand to.', 'Mr. Whitlock has the carpet refreshed. In the spring there is a new flyer in the window.']]
  }[k];
  if (c) S.solved[c.id] = k; if (c && ALIVE.has(k) && !(S.lived ||= []).includes(c.id)) S.lived.push(c.id); const job = /evicted|fired|inspector/.test(k), due = k !== 'last' && DUE(k), hire = !job && k !== 'last' && survived() >= TIP; if (job && S.job) { S.job = null; S.order = shuffle(BASE.map(x => x.id)); } mode = 'title'; scenery(k, c); show('end'); N = null;
  let ends = []; try { ends = JSON.parse(localStorage.getItem('jikoEnds') || '[]'); if (!ends.includes(k)) ends.push(k); localStorage.setItem('jikoEnds', JSON.stringify(ends)); } catch { ends = [k]; }
  const j = c && t[c.id] === 'j', full = /caught|gone|report/.test(k), say = E[1].filter(p => p !== rentLine).slice(0, full || !c ? 2 : 1); if (c && !full && !E[1].some(p => p.includes(c.truth[t[c.id]]))) say.push(c.truth[t[c.id]]);
  $('#end').innerHTML = `<div class="sh"></div><div class="in">${c ? `<div class="vd"><span>${c.name}</span> <b class="${j ? 'j' : ''}">${j ? KIND[c.kind].t : 'Nobody died'}</b></div>` : ''}<h2>${E[0]}</h2>${say.map(p => `<p>${p}</p>`).join('')}${j && c.kind === 'self' ? '<p class="help">If this is close to home: in Canada, call or text 9-8-8, any hour, free.</p>' : ''}<button class="btn" id="on">Find a new place</button></div>`; $('#end').scrollTop = 0;
  S.over = { k, id: c?.id }; save(); $('#on').dataset.hire = hire || job ? 1 : '';
  $('#on').onclick = async () => { if (due) return lastDoor(); if (k === 'last') { S.lived = []; S = fresh(); opened = 0; return board(); } // the job is offered on the way out, not on the result
    if ((hire || job) && await ask({ who: BW, lines: [`"${BOSSL.offer[0]}"`], opts: [{ t: job ? 'Ask for the job again' : 'Take the inspector\'s job', cls: 'red' }, 'Find a new place'] }) === 0) return hired();
    if (BASE.every(x => S.solved[x.id])) { S = fresh(); return board(); } onward(); };
}
function arrest(c) { // him, between two constables, with the lights of the car on the wall
  const w = World.interior(c, { home: 1, closed: 1, night: true }); setScene(w.g, '#05070b'); World.light(w, 'evening'); flakes = null; torch.intensity = 0; R.toneMappingExposure = .8; const [p, t, f] = HOMES[c.id].cams[0], dx = t[0] - p[0], dz = t[2] - p[2], d = Math.hypot(dx, dz), X = dx / d, Z = dz / d, tall = innerWidth < innerHeight; aim([p[0], 1.45, p[2]], [p[0] + X, tall ? 1.12 : 1.08, p[2] + Z], tall ? 80 : 66); world = null; cast = [];
  const cop = GUESTS[0].f; for (const [o, q, u] of [[World.caller(), 1.75, 0], [World.person(cop), 1.65, tall ? -.42 : -.6], [World.person({ ...cop, hair: '#3a2a1e', skin: '#b98a66' }), 1.65, tall ? .42 : .6]]) { o.position.set(p[0] + X * q - Z * u, 0, p[2] + Z * q + X * u); o.rotation.y = Math.atan2(-X, -Z) - u * .5; o.userData.stare = u ? 0 : 1; w.g.add(o); cast.push(o); }
  for (const [col, u] of [['#ff2a20', -1], ['#2a5cff', 1], ['#fff0d4', 0]]) { const l = new THREE.PointLight(col, u ? 5 : 1.6, 5, 1.3); l.position.set(p[0] + X * .5 - Z * u, 1.9, p[2] + Z * .5 + X * u); w.g.add(l); }
}
function scenery(k, c) { // what you are looking at while you read how it went
  if (/caught|gone/.test(k) || k === 'report' && HUNT[c.id]) return arrest(k === 'gone' ? C('quarry') : c);
  const how = { found: 'dark', caught: 'day', gone: 'evening', peace: 'day', stay: 'dark', taken: 'dark', banish: 'evening', plain: 'evening' }[k]; if (k === 'report') { const o = World.booth(); setScene(o.g, '#0a0f1a'); flakes = o.g.userData.snow; torch.intensity = 0; R.toneMappingExposure = 1.15; world = null; return aim(...o.cam); }
  if (k === 'last') { const o = World.agency({ ...AGENT, dead: 'lakeshore' }, S.order.map(flyer), { night: 1, late: 1, ajar: 1 }); setScene(o.g, o.bg); flakes = null; torch.intensity = 0; R.toneMappingExposure = 1.2; world = null; o.who.userData.jaw = .3; cast = [o.who]; return aim([4, 1.45, innerWidth < innerHeight ? 3.1 : 2.75], [4, innerWidth < innerHeight ? 1.3 : 1.12, 1.15], innerWidth < innerHeight ? 62 : 58); }
  if (!how) { const b = c || pick(CASES); street(b, true); return aim(...extCam(b)); }
  const w = World.interior(c, { home: 1, closed: 1, night: how !== 'day' }); setScene(w.g, how === 'day' ? '#dfe8ec' : '#05070b'); World.light(w, how); flakes = null; torch.intensity = 0; R.toneMappingExposure = how === 'day' ? .8 : how === 'dark' ? 1.3 : .8; const [p, t, f] = HOMES[c.id].cams[0]; const slim = innerWidth < innerHeight; aim([p[0], 1.3, p[2]], [t[0], slim ? 1.3 - Math.hypot(t[0] - p[0], t[2] - p[2]) * .1 : 1.2, t[2]], f * .85);
  if (how === 'evening') return void (world = null); const o = k === 'found' ? World.caller() : how === 'day' ? World.person(World.WHO[c.id]) : World.ghost(c.id), dx = t[0] - p[0], dz = t[2] - p[2], d = Math.hypot(dx, dz), q = slim ? 1.45 : how === 'day' ? 1.25 : 1.05, u = slim ? .1 : .45; o.position.set(p[0] + dx / d * q - dz / d * u, 0, p[2] + dz / d * q + dx / d * u); o.rotation.y = Math.atan2(-dx, -dz) + .2; w.g.add(o); cast = [o]; const l = new THREE.PointLight(how === 'day' ? '#fff0d4' : '#d9c8a0', how === 'day' ? 3 : 2.2, 4, 1.3); l.position.set(p[0] + .3, 2, p[2] + .1); w.g.add(l); world = null;
}

/* ---------- start ---------- */
{ const n = document.createElement('canvas'); n.width = n.height = 160; const g = n.getContext('2d'), d = g.createImageData(160, 160); for (let i = 0; i < d.data.length; i += 4) { d.data[i] = d.data[i + 1] = d.data[i + 2] = Math.random() * 255; d.data[i + 3] = 255; } g.putImageData(d, 0, 0); document.documentElement.style.setProperty('--grain', `url(${n.toDataURL()})`); $('#grain').style.backgroundImage = `url(${n.toDataURL()})`; }
new ResizeObserver(() => { const w = $('#where'); if (w.offsetHeight) $('#task').style.top = w.offsetTop + w.offsetHeight + 10 + 'px'; }).observe($('#where'));
$('#mute').onclick = () => { muted = !muted; if (master) master.gain.value = muted ? 0 : .8; $('#mute').setAttribute('aria-label', muted ? 'Sound off' : 'Sound on'); $('#mute').classList.toggle('off', muted); };
$('#soft').onchange = e => { soft = e.target.checked; try { localStorage.setItem('jikoSoft', soft ? 1 : ''); } catch { } };
const resume = () => { Snd.init(); if (S.over) ending(S.over.k, S.over.id && C(S.over.id)); else if (S.live) S.live.shopped ? nextUp() : shop(C(S.live.id)); else if (S.at) house(C(S.at)); else board(); };
$('#go').onclick = () => { Snd.init(); S = fresh(); errand = null; opened = 0; if (quick()) board(); else goTo('street'); }; $('#skip').onchange = e => { skip = e.target.checked; try { skip ? localStorage.setItem('jikoSkip', 1) : localStorage.removeItem('jikoSkip'); } catch { } }; $('#cont').onclick = resume;
function start(d) {
  try { soft = !!localStorage.getItem('jikoSoft'); $('#soft').checked = soft; skip = !!localStorage.getItem('jikoSkip'); $('#skip').checked = skip; } catch { }
  try { const n = JSON.parse(localStorage.getItem('jikoEnds') || '[]').length; $('#cnt').textContent = n ? `${n} of 18 endings` : ''; } catch { }
  let old = d?.S; if (!old) try { old = JSON.parse(localStorage.getItem('jikoCA2')); } catch { }
  const lb = World.lobby(AGENT, pick(BASE).id); setScene(lb.g, '#1a130a'); torch.intensity = 0; R.toneMappingExposure = 1; lb.who.userData.look = cam.position; innerWidth < innerHeight ? aim([-.02, 1.24, .62], [.3, 1.34, -.5], 66) : aim(...lb.cam); cast = [lb.who, lb.b]; titleB = lb.b;
  if (old?.v === 2) { S = old; S.solved ||= {}; S.lived ||= Object.keys(S.solved).filter(k => ALIVE.has(S.solved[k])); for (const c of BASE) if (!S.truth[c.id]) { const t = S.truth[c.id] = Math.random() < .5 ? 'j' : 'c'; S.liar[c.id] = liarFor(c, t); S.order.push(c.id); if (S.live || S.over) S.out[c.id] ||= Object.keys(S.out).length > 3 ? 1 : 0; } S.cash = Math.min(S.cash, START); $('#cont').hidden = false; if (S.over) $('#cont').textContent = 'Back to your last home'; $('#go').textContent = 'Start a new search'; if (survived()) $('#cnt').textContent += `${$('#cnt').textContent ? ', ' : ''}${survived()} of ${BASE.length} homes survived`; if (d?.S && !S.live) resume(); }
}
let last = performance.now(), sway = 0, titleB = null, tw = 5;
function drift(now, dt) { if (!flakes || calm) return; const p = flakes.geometry.attributes.position; for (let i = 0; i < p.count; i++) { let y = p.getY(i) - dt * (.5 + (i % 7) * .09); if (y < 0) y += 13; p.setY(i, y); p.setX(i, p.getX(i) + Math.sin(now / 1400 + i) * dt * .22); } p.needsUpdate = true; }
let sec = -1;
function frame(now) {
  requestAnimationFrame(frame); const dt = Math.min(.05, (now - last) / 1000); last = now; tear = Math.max(0, tear - dt * 1.1); const T = now / 1000;
  if ((T | 0) !== sec) { sec = T | 0; const n = sec + 754; $('#osd').textContent = `PLAY  SP  ${String(n / 3600 | 0).padStart(2, 0)}:${String((n / 60 | 0) % 60).padStart(2, 0)}:${String(n % 60).padStart(2, 0)}`; }
  if (mode === 'title') { for (const p of cast) if (p.visible) p.userData.tick(dt, calm); if (titleB?.parent && cast.includes(titleB) && (tw -= dt) < 0) { titleB.visible = !titleB.visible; tw = titleB.visible ? 1.4 + Math.random() * 2 : 4 + Math.random() * 7; glitch(.5); } if (!calm) { drift(now, dt); sway += dt; cam.position.x += Math.cos(sway * .25) * dt * .03; } draw(T); }
  else if (mode === 'stage') { staging(dt); drift(now, dt); if (capT > 0 && (capT -= dt) <= 0) $('#cap').style.opacity = 0; draw(T); }
  else if (mode === 'watch') { watching(dt); drift(now, dt); draw(T); }
  else if (mode === 'peep') { peeping?.(dt); drift(now, dt); if (capT > 0 && (capT -= dt) <= 0) $('#cap').style.opacity = 0; draw(T); }
  else if (mode === 'look') { frameUp(); draw(T); }
  else if (mode === 'walk' && world) { walk(dt); if (tick) tick(dt); if (mode === 'walk' && world) draw(T); }
}
window.claude?.hot?.snapshot(() => ({ S }));
window.claude?.hot?.ready ? window.claude.hot.ready(start) : start(window.claude?.hot?.data ?? {});
requestAnimationFrame(frame);
// small handle for automated checks
self.jiko = { ask, get AC() { return AC; }, lastDoor, shoot, clue, peek, closeUp, frameUp, draw, snap, setFov(f) { cam.fov = f; cam.updateProjectionMatrix(); }, auto: 0, day: 0, dayTime: day, dusk, callOn, hired, file, bribe, endWeek, nextUp, dials, rescued, passer, digit, setCash(x) { S.cash = x; }, halt: 0, Voice, onward, report, hold, deposit, Snd, World, desk, snapshot, thing, library, portrait, get torch() { return torch; }, get cam() { return cam; }, get scene() { return scene; }, get hand() { return hand; }, get stage() { return stage; }, said, isLie, worth, hands, web, meet, shop, confront, bargain, redo, office, offer, use, grab, duck, stir, sign, set tear(v) { tear = v; }, get S() { return S; }, set S(x) { S = x; }, get N() { return N; }, get pos() { return pos; }, look(y, p) { yaw = y; pitch = p; }, get spots() { return spots; }, get mode() { return mode; }, get world() { return world; }, clear, SRC, get at() { return world.ref.at; }, get mem() { return { ...R.info.memory, programs: R.info.programs.length }; }, fresh, goTo, arrive2, report, flyer, develop, get errand() { return errand; }, get skip() { return skip; }, set skip(v) { skip = v; }, atDoor, prowl, inside, tipoff, peep, struggle, scare, doubt, sleeper, makeCaller, makeGuest, get foc() { return foc; }, board, house, night, visit, watch, setUV, keyOf, ending, put, C };
}
