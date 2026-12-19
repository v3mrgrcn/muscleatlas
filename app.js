import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { MeshoptDecoder } from 'three/addons/libs/meshopt_decoder.module.js';
import { MUSCLES, EXERCISES, GEAR } from './data.js';
import { frame, phase } from './figure.js';

const $ = id => document.getElementById(id);
const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

/* ---------- Sahne ---------- */
const stage = $('stage');
const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
renderer.outputColorSpace = THREE.SRGBColorSpace;
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 1.15;
stage.appendChild(renderer.domElement);

const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(32, 1, 0.05, 50);
const HOME = { pos: new THREE.Vector3(0.85, 1.15, 3.5), target: new THREE.Vector3(0, 0.86, 0) };
camera.position.copy(HOME.pos);

const controls = new OrbitControls(camera, renderer.domElement);
controls.target.copy(HOME.target);
controls.enableDamping = true;
controls.minDistance = 0.55;
controls.maxDistance = 6;
controls.maxPolarAngle = Math.PI * 0.9;
controls.screenSpacePanning = true;

scene.add(new THREE.HemisphereLight(0xfff2e8, 0x3a2a24, 1.6));
const key = new THREE.DirectionalLight(0xfff6ee, 2.6); key.position.set(1.5, 3, 3); scene.add(key);
const fill = new THREE.DirectionalLight(0xffe8dc, 1.1); fill.position.set(-2.5, 1.5, 2); scene.add(fill);
const rim = new THREE.DirectionalLight(0xffd9c8, 1.8); rim.position.set(-1, 2.5, -3.5); scene.add(rim);
const rim2 = new THREE.DirectionalLight(0xffffff, 1.2); rim2.position.set(2.5, 1, -2.5); scene.add(rim2);

// Malzemeler: kas lifi çizgileri ve uçlarda beyaz tendon (shader eklentisi)
const MUSCLE = 0xc4553f, SEL = 0xffa36b, DIM = 0x6e3a31, BONE = 0xe9dfd0, BONE_DIM = 0x8a8278;
const bones = [];
function fiberMaterial(color, isBone) {
  const m = new THREE.MeshStandardMaterial({ color, roughness: isBone ? 0.7 : 0.48, metalness: 0 });
  m.onBeforeCompile = sh => {
    sh.vertexShader = sh.vertexShader
      .replace('#include <common>', '#include <common>\nattribute vec4 _fib;\nvarying vec4 vFib;')
      .replace('#include <begin_vertex>', '#include <begin_vertex>\nvFib = _fib;');
    sh.fragmentShader = sh.fragmentShader
      .replace('#include <common>', '#include <common>\nvarying vec4 vFib;')
      .replace('#include <color_fragment>', isBone ? '#include <color_fragment>' : `#include <color_fragment>
        float ang = atan(vFib.z, vFib.y) * length(vFib.yz);
        float ph = ang * 2200.0 + sin(vFib.x * 37.0) * 1.3;
        float ph2 = ang * 650.0 + vFib.x * 9.0;
        float k1 = 1.0 - smoothstep(0.6, 1.6, fwidth(ph));
        float k2 = 1.0 - smoothstep(0.6, 1.6, fwidth(ph2));
        diffuseColor.rgb *= 0.9 + 0.09 * sin(ph) * k1 + 0.06 * sin(ph2) * k2;
        float lenK = smoothstep(0.07, 0.18, vFib.w);
        float ends = 1.0 - smoothstep(0.0, 0.085, vFib.x) * smoothstep(1.0, 0.9, vFib.x);
        diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.93, 0.89, 0.83), ends * lenK * 0.9);`);
  };
  m.customProgramCacheKey = () => isBone ? 'bone' : 'fiber';
  return m;
}

const body = new THREE.Group(); scene.add(body);
// zemin gölgesi
{
  const c = document.createElement('canvas'); c.width = c.height = 128;
  const g = c.getContext('2d'), gr = g.createRadialGradient(64, 64, 4, 64, 64, 64);
  gr.addColorStop(0, 'rgba(0,0,0,.35)'); gr.addColorStop(1, 'rgba(0,0,0,0)');
  g.fillStyle = gr; g.fillRect(0, 0, 128, 128);
  const sh = new THREE.Mesh(new THREE.PlaneGeometry(1.0, 0.6), new THREE.MeshBasicMaterial({ map: new THREE.CanvasTexture(c), transparent: true, depthWrite: false }));
  sh.rotation.x = -Math.PI / 2; sh.position.y = 0.002; scene.add(sh);
}

const meshes = [];   // tıklanabilir kas meshleri
const groups = {};
const loader = new GLTFLoader();
loader.setMeshoptDecoder(MeshoptDecoder);
const loadEl = $('loading');
// GitHub Pages: model/body.glb · Claude artifact: varlık (asset) adresi
const MODEL_URLS = ['model/body.glb', '/_blob/10982e4a92aeef379ac209a99dee5366'];
function loadModel(i = 0) {
loader.load(MODEL_URLS[i], gltf => {
  const root = gltf.scene;
  root.traverse(o => {
    if (!o.isMesh) return;
    o.geometry.computeVertexNormals();
    const id = o.name === 'bone' || o.name === 'other' ? o.name : o.name.replace(/[._]?[RLM]$/, '');
    if (id === 'bone') { o.material = fiberMaterial(BONE, true); bones.push(o); }
    else {
      o.material = fiberMaterial(MUSCLE, false);
      if (MUSCLES[id]) { o.userData.id = id; meshes.push(o); (groups[id] ||= []).push(o); }
      else o.userData.other = true;
    }
  });
  const box = new THREE.Box3().setFromObject(root);
  root.position.set(-(box.min.x + box.max.x) / 2, -box.min.y, -(box.min.z + box.max.z) / 2);
  body.add(root);
  root.updateMatrixWorld(true);
  loadEl?.remove();
  paint();
  ready = true;
  if (pending) { const p = pending; pending = null; open(...p); }
}, e => {
  if (loadEl && e.total) loadEl.textContent = `3D model yükleniyor… %${Math.round(e.loaded / e.total * 100)}`;
  else if (loadEl) loadEl.textContent = `3D model yükleniyor… ${(e.loaded / 1048576).toFixed(1)} MB`;
}, () => {
  if (i + 1 < MODEL_URLS.length) return loadModel(i + 1);
  if (loadEl) loadEl.textContent = '3D model yüklenemedi. Sayfayı yenilemeyi dene.';
});
}
loadModel();
let ready = false, pending = null;

/* ---------- Etkileşim ---------- */
const ray = new THREE.Raycaster();
const ptr = new THREE.Vector2();
let hover = null, selected = null;
const tip = $('tip');

// Seçim vurgusu: seçili kas parlak ve nabız gibi parlar, diğerleri kararır;
// derin kaslarda üstteki kaslar ve kemikler yarı saydam olur.
function ghost(mat, on, op) {
  if (mat.transparent !== on) { mat.transparent = on; mat.needsUpdate = true; }
  mat.opacity = on ? op : 1; mat.depthWrite = !on;
}
function paint() {
  const deep = selected && MUSCLES[selected].deep;
  for (const m of meshes) {
    const id = m.userData.id;
    const sel = id === selected, hov = id === hover && !sel;
    const mat = m.material;
    mat.color.set(sel ? SEL : selected ? (hov ? MUSCLE : DIM) : MUSCLE);
    mat.emissive.set(sel ? 0xff4a10 : hov ? 0x5a1a0a : 0x000000);
    mat.emissiveIntensity = sel ? 0.55 : 1;
    ghost(mat, !!deep && !sel, hov ? 0.35 : 0.13);
    m.renderOrder = sel ? 0 : 1;
  }
  for (const b of bones) { b.material.color.set(selected ? BONE_DIM : BONE); ghost(b.material, !!deep, 0.1); b.renderOrder = 1; }
}
function pulse(now) {
  if (!selected || !groups[selected]) return;
  const k = reduce ? 0.55 : 0.4 + 0.3 * (0.5 + 0.5 * Math.sin(now / 260));
  for (const m of groups[selected]) m.material.emissiveIntensity = k;
}
function pick(e) {
  const r = renderer.domElement.getBoundingClientRect();
  ptr.set(((e.clientX - r.left) / r.width) * 2 - 1, -((e.clientY - r.top) / r.height) * 2 + 1);
  ray.setFromCamera(ptr, camera);
  const hits = ray.intersectObjects(body.children, true).filter(h => h.object.userData.id);
  const solid = hits.find(h => !h.object.material.transparent);
  const hit = solid || hits[0];
  return hit ? hit.object.userData.id : null;
}
let down = null;
renderer.domElement.addEventListener('pointerdown', e => { down = [e.clientX, e.clientY]; });
renderer.domElement.addEventListener('pointerup', e => {
  if (!down) return;
  const moved = Math.hypot(e.clientX - down[0], e.clientY - down[1]);
  down = null;
  if (moved > 6) return;
  const id = pick(e);
  if (id) open(id); else if (e.pointerType !== 'mouse') hideTip();
});
renderer.domElement.addEventListener('pointermove', e => {
  if (e.pointerType !== 'mouse') return;
  const id = pick(e);
  if (id !== hover) { hover = id; paint(); }
  renderer.domElement.style.cursor = id ? 'pointer' : 'grab';
  if (id) {
    tip.textContent = `${MUSCLES[id].latin} (${MUSCLES[id].tr})`;
    tip.style.transform = `translate(${e.clientX + 14}px, ${e.clientY + 14}px)`;
    tip.hidden = false;
  } else hideTip();
});
renderer.domElement.addEventListener('pointerleave', () => { hover = null; paint(); hideTip(); });
function hideTip() { tip.hidden = true; }

/* ---------- Kamera geçişleri ---------- */
let fly = null;
function flyTo(pos, target, ms = 700) {
  fly = { p0: camera.position.clone(), t0: controls.target.clone(), p1: pos, t1: target, start: performance.now(), ms: reduce ? 1 : ms };
}
function focus(id) {
  const box = new THREE.Box3();
  for (const m of groups[id]) box.expandByObject(m);
  const c = box.getCenter(new THREE.Vector3());
  const size = box.getSize(new THREE.Vector3()).length();
  const side = MUSCLES[id].side;
  const d = Math.max(1.05, Math.min(2.4, size * 3));
  const sx = Math.sign(c.x) || 1;
  const pos = side === 'Arka' ? new THREE.Vector3(c.x - sx * 0.25, c.y + 0.1, -d)
    : side === 'Yan' ? new THREE.Vector3(c.x + sx * d, c.y + 0.1, d * 0.35)
    : side === 'Alt' ? new THREE.Vector3(c.x + sx * 0.3, Math.max(0.05, c.y - d * 0.45), d * 0.85)
    : new THREE.Vector3(c.x + sx * 0.25, c.y + 0.1, d);
  flyTo(pos, c);
}
const views = {
  front: () => flyTo(new THREE.Vector3(0, 0.95, 3.6), HOME.target.clone()),
  back: () => flyTo(new THREE.Vector3(0, 0.95, -3.6), HOME.target.clone()),
  reset: () => flyTo(HOME.pos.clone(), HOME.target.clone())
};
$('vFront').onclick = views.front;
$('vBack').onclick = views.back;
$('vReset').onclick = views.reset;
function zoom(k) {
  const v = camera.position.clone().sub(controls.target);
  const d = THREE.MathUtils.clamp(v.length() * k, controls.minDistance, controls.maxDistance);
  flyTo(controls.target.clone().add(v.setLength(d)), controls.target.clone(), 300);
}
$('zIn').onclick = () => zoom(0.7);
$('zOut').onclick = () => zoom(1.4);

/* ---------- Boyut ---------- */
function resize() {
  const w = stage.clientWidth, h = stage.clientHeight;
  renderer.setSize(w, h, false);
  camera.aspect = w / h; camera.fov = camera.aspect < 0.75 ? 42 : 32; camera.updateProjectionMatrix();
}
const stageRO = new ResizeObserver(resize); stageRO.observe(stage);

function loop(now) {
  if (fly) {
    const u = Math.min(1, (now - fly.start) / fly.ms), e = 1 - (1 - u) ** 3;
    camera.position.lerpVectors(fly.p0, fly.p1, e);
    controls.target.lerpVectors(fly.t0, fly.t1, e);
    if (u >= 1) fly = null;
  }
  controls.update();
  pulse(now);
  renderer.render(scene, camera);
  animateCards(now);
  requestAnimationFrame(loop);
}

/* ---------- Kas paneli ---------- */
const panel = $('panel'), pbody = $('pbody');
let tab = 'info', gearFilter = 'all';

function list(arr) { return `<ul>${arr.map(x => `<li>${esc(x)}</li>`).join('')}</ul>`; }

function renderInfo(m) {
  return `
    <section><h3>Ne işe yarar?</h3>${list(m.func)}</section>
    <section class="weak"><h3>Zayıf olduğunda</h3>${list(m.weak)}</section>
    <section class="strong"><h3>Güçlü olduğunda</h3>${list(m.strong)}</section>
    <button class="cta" id="goTrain" type="button">Kası güçlendir</button>
    <p class="note">Bilgilendirme amaçlıdır. Ağrı veya sağlık sorunun varsa egzersize başlamadan önce bir uzmana danış.</p>`;
}
function renderTrain(m) {
  const exs = m.ex.map(k => [k, EXERCISES[k]]);
  const gears = [...new Set(exs.flatMap(([, x]) => x.g))].filter(g => g !== 'mat');
  const chips = ['all', ...gears].map(g => `<button type="button" class="chip${gearFilter === g ? ' on' : ''}" data-g="${g}">${g === 'all' ? 'Tümü' : esc(GEAR[g])}</button>`).join('');
  const cards = exs.filter(([, x]) => gearFilter === 'all' || x.g.includes(gearFilter)).map(([k, x]) => `
    <article class="ex${x.txt ? ' txt' : ''}">
      ${x.txt ? '' : `<svg viewBox="0 4 200 158" role="img" aria-label="${esc(x.n)} animasyonu"><line class="ground" x1="6" y1="151.5" x2="194" y2="151.5"/><g data-ex="${k}">${frame(x, 0)}</g></svg>`}
      <div>
        <h4>${esc(x.n)}</h4>
        <p class="meta">${x.g.map(g => esc(GEAR[g])).join(' · ')} · <b>${esc(x.set)}</b></p>
        <ol>${x.s.map(s => `<li>${esc(s)}</li>`).join('')}</ol>
      </div>
    </article>`).join('');
  return `<button type="button" class="back" id="goInfo">← Kas bilgisine dön</button>
    <h3 class="trainh">Evde güçlendirme</h3>
    <div class="chips" role="group" aria-label="Ekipman filtresi">${chips}</div>
    ${cards || '<p class="note">Bu ekipmanla egzersiz yok.</p>'}`;
}
function render() {
  const m = MUSCLES[selected]; if (!m) return;
  $('pLatin').textContent = m.latin;
  $('pTr').textContent = m.tr ? `(${m.tr})` : '';
  $('pRegion').textContent = `${m.region} · ${m.side}`;
  pbody.innerHTML = tab === 'info' ? renderInfo(m) : renderTrain(m);
  pbody.scrollTop = 0;
  $('goTrain')?.addEventListener('click', () => { tab = 'train'; gearFilter = 'all'; render(); save(); });
  $('goInfo')?.addEventListener('click', () => { tab = 'info'; render(); save(); });
  pbody.querySelectorAll('.chip').forEach(b => b.addEventListener('click', () => { gearFilter = b.dataset.g; render(); }));
}
function open(id, t = 'info', fromHash = false) {
  if (!MUSCLES[id]) return;
  if (!ready) { pending = [id, t, fromHash]; return; }
  selected = id; tab = t; gearFilter = 'all';
  paint(); render();
  document.body.classList.add('open');
  panel.setAttribute('aria-hidden', 'false');
  focus(id);
  if (!fromHash && location.hash !== '#' + id) history.replaceState(null, '', '#' + id);
  closeList();
  save();
}
function close() {
  selected = null; paint();
  document.body.classList.remove('open');
  panel.setAttribute('aria-hidden', 'true');
  if (location.hash) history.replaceState(null, '', location.pathname + location.search);
  save();
}
$('pClose').onclick = close;
addEventListener('keydown', e => { if (e.key === 'Escape') { if (!$('list').hidden) closeList(); else close(); } });

function animateCards(now) {
  if (tab !== 'train' || !selected) return;
  const u = reduce ? (Math.floor(now / 1600) % 2) : phase(now);
  pbody.querySelectorAll('g[data-ex]').forEach(g => { g.innerHTML = frame(EXERCISES[g.dataset.ex], u); });
}

/* ---------- Kas listesi ---------- */
const listEl = $('list');
const SECTIONS = [
  ['Baş ve boyun', ['face', 'jaw', 'hyoid', 'sternocleido', 'neckdeep']],
  ['Gövde ön', ['pectoralis', 'pecminor', 'serratus', 'intercostal', 'rectus', 'obliques']],
  ['Omuz ve kol', ['deltoideus', 'subscap', 'biceps', 'brachialis', 'triceps', 'forearm', 'extensors', 'hand']],
  ['Sırt', ['trapezius', 'rhomboid', 'infraspinatus', 'teres', 'latissimus', 'erector', 'qlumborum']],
  ['Kalça ve leğen', ['iliopsoas', 'gluteus', 'gmedius', 'deeprot', 'tfl', 'pelvic']],
  ['Bacak ve ayak', ['quadriceps', 'sartorius', 'adductors', 'hamstrings', 'popliteus', 'tibialis', 'fibularis', 'gastrocnemius', 'soleus', 'deepcalf', 'foot']]
];
listEl.querySelector('ul').innerHTML = SECTIONS.map(([h, ids]) => `<li class="sec">${h}</li>` + ids.map(id => `<li><button type="button" data-id="${id}"><b>${esc(MUSCLES[id].latin)}</b><span>${esc(MUSCLES[id].tr)} · ${esc(MUSCLES[id].region)}</span></button></li>`).join('')).join('');
listEl.addEventListener('click', e => { const b = e.target.closest('button[data-id]'); if (b) open(b.dataset.id); });
$('listBtn').onclick = () => { listEl.hidden = !listEl.hidden; $('listBtn').setAttribute('aria-expanded', String(!listEl.hidden)); };
function closeList() { listEl.hidden = true; $('listBtn').setAttribute('aria-expanded', 'false'); }

/* ---------- Durum ---------- */
function save() { window.claude?.hot?.snapshot?.(() => ({ selected, tab })); }
function start(d) {
  const h = location.hash.slice(1);
  if (MUSCLES[h]) open(h, 'info', true);
  else if (d && MUSCLES[d.selected]) open(d.selected, d.tab || 'info');
}
addEventListener('hashchange', () => { const h = location.hash.slice(1); if (MUSCLES[h]) open(h, 'info', true); });

resize();
requestAnimationFrame(loop);
window.claude?.hot?.ready ? window.claude.hot.ready(start) : start(window.claude?.hot?.data ?? {});

// PWA: GitHub Pages gibi normal sunucularda çevrimdışı önbellek
if ('serviceWorker' in navigator && location.protocol === 'https:' && !location.hostname.endsWith('claude.ai') && !location.hostname.endsWith('claudeusercontent.com')) {
  navigator.serviceWorker.register('sw.js').catch(() => {});
}
