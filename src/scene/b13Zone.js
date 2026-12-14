import * as THREE from 'three';
import { mat, box, cyl, mesh, signBoard } from './helpers.js';
import { makeCar } from './cars.js';

function solarTexture() {
  const c = document.createElement('canvas');
  c.width = 512;
  c.height = 256;
  const g = c.getContext('2d');
  g.fillStyle = '#c9d2dc';
  g.fillRect(0, 0, 512, 256);
  const cols = 16;
  const rows = 6;
  for (let i = 0; i < cols; i++) {
    for (let j = 0; j < rows; j++) {
      const x = 4 + i * 32;
      const y = 4 + j * 42;
      const grd = g.createLinearGradient(x, y, x + 28, y + 38);
      grd.addColorStop(0, '#1b3a6b');
      grd.addColorStop(1, '#2b5aa0');
      g.fillStyle = grd;
      g.fillRect(x, y, 28, 38);
      g.strokeStyle = 'rgba(255,255,255,0.15)';
      g.beginPath();
      g.moveTo(x + 14, y);
      g.lineTo(x + 14, y + 38);
      g.stroke();
    }
  }
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
}

function charger(glowColor = '#39d98a') {
  const g = new THREE.Group();
  g.add(box(0.55, 1.7, 0.4, mat('#f1f3f2'), { y: 0.85 }));
  g.add(box(0.56, 0.35, 0.41, mat('#0b7a3e'), { y: 1.55 }));
  g.add(box(0.36, 0.3, 0.05, mat('#0e1a14', { emissive: glowColor, emissiveIntensity: 0.9 }), { y: 1.15, z: 0.21, cast: false }));
  return g;
}

export function buildB13(world) {
  const { scene, tickers, hotspots } = world;

  // ── Solar canopy over the EV row (x 15..39, z -5..-11) ──
  const canopy = new THREE.Group();
  const steel = mat('#d7dade', { metalness: 0.6, roughness: 0.4 });
  for (const x of [16, 23, 31, 38]) {
    canopy.add(cyl(0.18, 0.22, 4.6, steel, { x, y: 2.3, z: -11.3 }));
    canopy.add(box(0.25, 0.25, 6, steel, { x, y: 4.6, z: -8.5 }));
  }
  const roof = mesh(new THREE.BoxGeometry(25, 0.18, 7.4), [steel, steel, new THREE.MeshStandardMaterial({ map: solarTexture(), roughness: 0.25, metalness: 0.4 }), steel, steel, steel], {
    x: 27,
    y: 4.85,
    z: -8.3,
  });
  roof.rotation.x = 0.12;
  canopy.add(roof);
  const cs = signBoard(5, 0.9, [['SOLAR EV CANOPY', 58]], { bg: '#0b7a3e' });
  cs.position.set(27, 4.1, -4.6);
  canopy.add(cs);
  scene.add(canopy);

  // chargers along the back of the canopy row
  for (let k = 0; k < 8; k++) {
    const ch = charger();
    ch.position.set(16.5 + k * 3, 0.1, -11.6);
    scene.add(ch);
  }
  // A B14 three-bin station sits next to the chargers (added in b14Zone)

  // ── EV charging bay hotspot (x 46, z -8) ──
  const bay = new THREE.Group();
  bay.add(box(5.2, 0.04, 6.2, mat('#14532d', { roughness: 0.9 }), { y: 0.12, cast: false }));
  const ch = charger('#7cf7b4');
  ch.position.set(0, 0.1, -3.4);
  ch.scale.setScalar(1.25);
  bay.add(ch);
  const ev = makeCar('#f2f2f2', { ev: true });
  ev.rotation.y = Math.PI / 2;
  ev.position.set(0, 0.1, 0.2);
  bay.add(ev);
  // cable
  const curve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(0.2, 1.5, -3.15),
    new THREE.Vector3(0.6, 0.5, -2.6),
    new THREE.Vector3(0.9, 0.7, -1.7),
    new THREE.Vector3(0.95, 0.8, -1.3),
  ]);
  bay.add(mesh(new THREE.TubeGeometry(curve, 20, 0.05, 6), mat('#111')));
  const glowRing = mesh(new THREE.RingGeometry(2.6, 3, 40), new THREE.MeshBasicMaterial({ color: '#39d98a', transparent: true, opacity: 0.5, side: THREE.DoubleSide }), { y: 0.16, cast: false, receive: false });
  glowRing.rotation.x = -Math.PI / 2;
  bay.add(glowRing);
  const bs = signBoard(3.4, 0.9, [['RESERVE · 20 MIN', 54]], { bg: '#0b7a3e' });
  bs.position.set(0, 3, -3.6);
  bay.add(cyl(0.06, 0.06, 2.6, steel, { x: -1.2, y: 1.3, z: -3.6 }));
  bay.add(cyl(0.06, 0.06, 2.6, steel, { x: 1.2, y: 1.3, z: -3.6 }));
  bay.add(bs);
  bay.position.set(47.5, 0, -8);
  scene.add(bay);

  // ── Battery storage (BESS) container ──
  const bess = new THREE.Group();
  bess.add(box(7, 3, 3, mat('#eef1f0'), { y: 1.6 }));
  for (let k = 0; k < 6; k++) bess.add(box(0.6, 2, 0.06, mat('#c2c8c6'), { x: -2.7 + k * 1.1, y: 1.6, z: 1.53 }));
  bess.add(box(7.05, 0.4, 3.05, mat('#0b7a3e'), { y: 3.0 }));
  const bl = signBoard(3, 0.7, [['BATTERY STORAGE', 54]], { bg: '#0b7a3e' });
  bl.position.set(0, 2.45, 1.6);
  bess.add(bl);
  const bars = [];
  for (let k = 0; k < 5; k++) {
    const b = box(0.35, 0.2, 0.06, mat('#39d98a', { emissive: '#39d98a', emissiveIntensity: 1 }), { x: 2.4 + (k % 1), y: 0.8 + k * 0.28, z: 1.57, cast: false });
    b.material = b.material.clone();
    bars.push(b);
    bess.add(b);
  }
  bess.add(box(7.6, 0.2, 3.6, mat('#a9a69c'), { y: 0.1 }));
  bess.position.set(46, 0.1, -27);
  scene.add(bess);

  hotspots.register('b13', [canopy, bay, bess], new THREE.Vector3(30, 7.6, -9), { cam: [6, 15, 28] });

  // ── Energy flow particles: canopy → BESS → charger bay ──
  const path = new THREE.CatmullRomCurve3([
    new THREE.Vector3(38, 4.9, -11),
    new THREE.Vector3(42, 3.5, -18),
    new THREE.Vector3(44, 3.4, -25.5),
    new THREE.Vector3(48, 3.4, -22),
    new THREE.Vector3(48.5, 2.2, -12.5),
  ]);
  const dots = [];
  const dotM = new THREE.MeshBasicMaterial({ color: '#ffd84a' });
  const dotG = new THREE.SphereGeometry(0.16, 8, 8);
  for (let k = 0; k < 18; k++) {
    const d = new THREE.Mesh(dotG, dotM);
    d.userData.o = k / 18;
    dots.push(d);
    scene.add(d);
  }

  tickers.push((t) => {
    for (const d of dots) d.position.copy(path.getPointAt((d.userData.o + t * 0.06) % 1));
    glowRing.material.opacity = 0.3 + 0.25 * Math.sin(t * 3);
    const level = Math.floor((t * 1.5) % 6);
    bars.forEach((b, i) => (b.material.emissiveIntensity = i < level ? 1.2 : 0.1));
  });
}
