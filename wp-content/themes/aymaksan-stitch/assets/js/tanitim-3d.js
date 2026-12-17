/* Ana sayfa 3D tanıtım: örnek flanş parçası, otomatik döner. */
import * as THREE from 'three';

const el = document.getElementById('v3d-tanitim-sahne');
if (el && window.WebGLRenderingContext) {
  const r = new THREE.WebGLRenderer({ antialias: true, alpha: true });
  r.setPixelRatio(Math.min(devicePixelRatio, 2));
  el.prepend(r.domElement);
  const sc = new THREE.Scene();
  const cam = new THREE.PerspectiveCamera(35, 1, 1, 2000);
  cam.position.set(0, 150, 260); cam.lookAt(0, 0, 0);
  sc.add(new THREE.HemisphereLight(0xffffff, 0x1e293b, 1.4));
  const d1 = new THREE.DirectionalLight(0xffffff, 2.4); d1.position.set(120, 200, 150); sc.add(d1);
  const d2 = new THREE.DirectionalLight(0x60a5fa, 1.2); d2.position.set(-150, 40, -100); sc.add(d2);

  const mat = new THREE.MeshStandardMaterial({ color: 0xc3ccd8, metalness: 0.75, roughness: 0.28 });
  const parca = new THREE.Group();
  // Flanş gövdesi: döndürülmüş profil (iç delikli)
  const P = [[30, -23], [60, -23], [60, -11], [38, -11], [38, 23], [30, 23], [30, -23]].map(([x, y]) => new THREE.Vector2(x, y));
  parca.add(new THREE.Mesh(new THREE.LatheGeometry(P, 128), mat));
  // Cıvata delikleri (koyu iç yüzey) + kama yuvası hissi
  const delikMat = new THREE.MeshStandardMaterial({ color: 0x0f172a, metalness: 0.3, roughness: 0.8 });
  for (let i = 0; i < 6; i++) {
    const a = (i / 6) * Math.PI * 2;
    const h = new THREE.Mesh(new THREE.CylinderGeometry(5, 5, 12.4, 32), delikMat);
    h.position.set(Math.cos(a) * 49, -17, Math.sin(a) * 49); parca.add(h);
  }
  const kenar = new THREE.LineSegments(new THREE.EdgesGeometry(new THREE.LatheGeometry(P, 48), 30), new THREE.LineBasicMaterial({ color: 0x60a5fa, transparent: true, opacity: 0.35 }));
  parca.add(kenar);
  parca.rotation.x = 0.35;
  sc.add(parca);

  // Zemin ızgarası
  const g = new THREE.GridHelper(420, 21, 0x3b82f6, 0x334155); g.position.y = -60; g.material.transparent = true; g.material.opacity = 0.25; sc.add(g);

  const boyut = () => { const w = el.clientWidth, h = el.clientHeight; r.setSize(w, h); cam.aspect = w / h; cam.updateProjectionMatrix(); };
  new ResizeObserver(boyut).observe(el); boyut();

  let gorunur = true, mx = 0, my = 0;
  new IntersectionObserver(([e]) => { gorunur = e.isIntersecting; }).observe(el);
  el.addEventListener('pointermove', (e) => { const b = el.getBoundingClientRect(); mx = (e.clientX - b.left) / b.width - 0.5; my = (e.clientY - b.top) / b.height - 0.5; });
  el.addEventListener('pointerleave', () => { mx = my = 0; });
  const az = matchMedia('(prefers-reduced-motion: reduce)').matches;
  r.setAnimationLoop((t) => {
    if (!gorunur) return;
    if (!az) parca.rotation.y = t * 0.00035;
    parca.rotation.x += ((0.35 + my * 0.5) - parca.rotation.x) * 0.06;
    parca.rotation.z += ((mx * 0.4) - parca.rotation.z) * 0.06;
    r.render(sc, cam);
  });
}
