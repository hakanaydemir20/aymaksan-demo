/* Aymaksan 3D görüntüleyici — dosya yalnızca tarayıcıda işlenir. */
import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { STLLoader } from 'three/addons/loaders/STLLoader.js';
import { OBJLoader } from 'three/addons/loaders/OBJLoader.js';
import { PLYLoader } from 'three/addons/loaders/PLYLoader.js';
import { ThreeMFLoader } from 'three/addons/loaders/3MFLoader.js';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';

const $ = (id) => document.getElementById(id);
const sahneEl = $('v3d-sahne'), drop = $('v3d-drop'), inp = $('v3d-dosya'), arac = $('v3d-arac');
const yuk = $('v3d-yukleniyor'), bilgi = $('v3d-bilgi'), modal = $('v3d-modal'), form = $('v3d-form');
const MAX = (window.aym3d?.maxMB || 25) * 1048576;
const OCCT = 'https://cdn.jsdelivr.net/npm/occt-import-js@0.0.23/dist/';
let dosya = null, model = null, renderer, scene, camera, controls, tel = false;

const malzeme = () => new THREE.MeshStandardMaterial({ color: 0xb8c2cf, metalness: 0.55, roughness: 0.38, side: THREE.DoubleSide });

function kur() {
  if (renderer) return;
  renderer = new THREE.WebGLRenderer({ antialias: true });
  renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
  sahneEl.appendChild(renderer.domElement);
  scene = new THREE.Scene();
  scene.background = new THREE.Color(0x131b2e);
  camera = new THREE.PerspectiveCamera(40, 1, 0.1, 1e6);
  scene.add(new THREE.HemisphereLight(0xffffff, 0x334155, 1.6));
  const d = new THREE.DirectionalLight(0xffffff, 2.2); d.position.set(1, 2, 1.5); camera.add(d); scene.add(camera);
  controls = new OrbitControls(camera, renderer.domElement);
  controls.enableDamping = true;
  new ResizeObserver(boyut).observe(sahneEl); boyut();
  renderer.setAnimationLoop(() => { controls.update(); renderer.render(scene, camera); });
}
function boyut() { const w = sahneEl.clientWidth, h = sahneEl.clientHeight; renderer.setSize(w, h); camera.aspect = w / h; camera.updateProjectionMatrix(); }

function sigdir() {
  const b = new THREE.Box3().setFromObject(model), s = b.getSize(new THREE.Vector3()), c = b.getCenter(new THREE.Vector3());
  const r = s.length() / 2 || 1;
  camera.near = r / 100; camera.far = r * 100; camera.updateProjectionMatrix();
  camera.position.copy(c).add(new THREE.Vector3(1, 0.8, 1.2).normalize().multiplyScalar(r * 3.4));
  controls.target.copy(c); controls.update();
  return s;
}

function scriptYukle(src) {
  return new Promise((ok, no) => { const s = document.createElement('script'); s.src = src; s.onload = ok; s.onerror = no; document.head.appendChild(s); });
}
async function stepOku(buf, ext) {
  if (!window.occtimportjs) await scriptYukle(OCCT + 'occt-import-js.js');
  const occt = await window.occtimportjs({ locateFile: (f) => OCCT + f });
  const fn = ext === 'iges' || ext === 'igs' ? occt.ReadIgesFile : ext === 'brep' ? occt.ReadBrepFile : occt.ReadStepFile;
  const res = fn(new Uint8Array(buf), null);
  if (!res.success || !res.meshes.length) throw new Error('STEP okunamadı');
  const g = new THREE.Group();
  for (const m of res.meshes) {
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.Float32BufferAttribute(m.attributes.position.array, 3));
    if (m.attributes.normal) geo.setAttribute('normal', new THREE.Float32BufferAttribute(m.attributes.normal.array, 3));
    geo.setIndex(m.index.array);
    if (!m.attributes.normal) geo.computeVertexNormals();
    const mat = malzeme(); if (m.color) mat.color.setRGB(m.color[0], m.color[1], m.color[2]);
    g.add(new THREE.Mesh(geo, mat));
  }
  return g;
}

async function ac(f) {
  const ext = f.name.split('.').pop().toLowerCase();
  if (f.size > MAX) return alertKutu('Dosya 25 MB sınırını aşıyor.');
  dosya = f; yuk.hidden = false; drop.hidden = true; kur();
  try {
    const buf = await f.arrayBuffer();
    let obj;
    if (['step', 'stp', 'iges', 'igs', 'brep'].includes(ext)) obj = await stepOku(buf, ext);
    else if (ext === 'stl') { const g = new STLLoader().parse(buf); g.computeVertexNormals(); obj = new THREE.Mesh(g, malzeme()); }
    else if (ext === 'ply') { const g = new PLYLoader().parse(buf); g.computeVertexNormals(); obj = new THREE.Mesh(g, malzeme()); }
    else if (ext === 'obj') { obj = new OBJLoader().parse(new TextDecoder().decode(buf)); obj.traverse((o) => o.isMesh && (o.material = malzeme())); }
    else if (ext === '3mf') obj = new ThreeMFLoader().parse(buf);
    else if (ext === 'glb' || ext === 'gltf') obj = (await new GLTFLoader().parseAsync(buf, '')).scene;
    else throw new Error('Desteklenmeyen format');
    if (model) scene.remove(model);
    model = obj; scene.add(model);
    const s = sigdir();
    bilgi.textContent = `${f.name} · ${s.x.toFixed(1)} × ${s.y.toFixed(1)} × ${s.z.toFixed(1)}`;
    arac.hidden = false;
  } catch (e) {
    console.error(e); drop.hidden = false; dosya = null;
    alertKutu('Dosya açılamadı. Farklı bir formatta (STEP veya STL) deneyin.');
  } finally { yuk.hidden = true; }
}
function alertKutu(m) { bilgi.textContent = m; arac.hidden = false; }

inp.addEventListener('change', () => inp.files[0] && ac(inp.files[0]));
['dragenter', 'dragover'].forEach((e) => sahneEl.addEventListener(e, (ev) => { ev.preventDefault(); sahneEl.classList.add('surukle'); }));
['dragleave', 'drop'].forEach((e) => sahneEl.addEventListener(e, (ev) => { ev.preventDefault(); sahneEl.classList.remove('surukle'); }));
sahneEl.addEventListener('drop', (ev) => ev.dataTransfer.files[0] && ac(ev.dataTransfer.files[0]));

arac.addEventListener('click', (ev) => {
  const a = ev.target.closest('button')?.dataset.a; if (!a) return;
  if (a === 'sigdir' && model) sigdir();
  if (a === 'tel' && model) { tel = !tel; model.traverse((o) => o.isMesh && [].concat(o.material).forEach((m) => (m.wireframe = tel))); }
  if (a === 'dondur' && controls) controls.autoRotate = !controls.autoRotate;
  if (a === 'yeni') inp.click();
  if (a === 'teklif') teklifAc(false);
  if (a === 'acil') teklifAc(true);
});

function teklifAc(acil) {
  $('v3d-acil').value = acil ? '1' : '0'; $('v3d-acil-not').hidden = !acil;
  $('v3d-baslik').textContent = acil ? 'Acil Teklif' : 'Hızlı Teklif';
  $('v3d-basari-baslik').textContent = acil ? 'Teklifiniz 12 saat içinde hazır.' : 'Teklifiniz 24 saat içinde hazır.';
  modal.classList.toggle('acil', acil);
  form.dosya_gonder.closest('label').hidden = !dosya;
  $('v3d-dosya-ad').textContent = dosya ? `Dosya: ${dosya.name}` : '';
  form.querySelector('.v3d-form-icerik').hidden = false; $('v3d-basari').hidden = true; $('v3d-hata').textContent = '';
  modal.showModal();
}
$('v3d-ekler').addEventListener('change', (e) => {
  $('v3d-ek-liste').innerHTML = [...e.target.files].map((f) => `<li>📎 ${f.name.replace(/[<>&]/g, '')} <small>${(f.size / 1048576).toFixed(1)} MB</small></li>`).join('');
});
modal.addEventListener('click', (e) => { if (e.target === modal || e.target.closest('[data-kapat]')) modal.close(); });

form.addEventListener('submit', async (e) => {
  e.preventDefault();
  const hata = $('v3d-hata'), btn = form.querySelector('.v3d-gonder');
  const fd = new FormData(form);
  if (!form.checkValidity()) { hata.textContent = 'Lütfen ad soyad, e-posta, telefon girin ve onay kutusunu işaretleyin.'; return; }
  fd.append('action', 'aymaksan_3d_teklif'); fd.append('nonce', aym3d.nonce);
  if (dosya && fd.get('dosya_gonder')) fd.append('model', dosya, dosya.name);
  const ekler = [...$('v3d-ekler').files];
  const toplam = ekler.reduce((t, f) => t + f.size, (dosya && fd.get('dosya_gonder')) ? dosya.size : 0);
  if (toplam > MAX) { hata.textContent = 'Dosyaların toplamı 25 MB sınırını aşıyor.'; return; }
  if (ekler.length > 10) { hata.textContent = 'En fazla 10 ek dosya gönderilebilir.'; return; }
  if (model) { const s = new THREE.Box3().setFromObject(model).getSize(new THREE.Vector3()); fd.append('olcu', `${s.x.toFixed(1)} x ${s.y.toFixed(1)} x ${s.z.toFixed(1)}`); }
  btn.disabled = true; btn.textContent = 'Gönderiliyor…'; hata.textContent = '';
  try {
    // Statik demo (GitHub Pages): sunucu yok, gönderim taklit edilir.
    const j = window.AYM_DEMO ? (await new Promise((ok) => setTimeout(ok, 700)), { success: true })
      : await (await fetch(aym3d.ajaxUrl, { method: 'POST', body: fd, credentials: 'same-origin' })).json();
    if (!j.success) throw new Error(j.data?.msg || 'Gönderilemedi');
    form.querySelector('.v3d-form-icerik').hidden = true; $('v3d-basari').hidden = false; const ac = $('v3d-acil').value; form.reset(); $('v3d-acil').value = ac; $('v3d-ek-liste').innerHTML = '';
  } catch (err) { hata.textContent = err.message || 'Gönderilemedi. Lütfen telefonla ulaşın.'; }
  finally { btn.disabled = false; btn.textContent = 'Teklif İste'; }
});
