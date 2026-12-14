import * as THREE from 'three';
import { mat, box, cyl, mesh, signBoard, rng } from './helpers.js';

const slotM = mat('#111');

function label(text, bg) {
  const s = signBoard(0.95, 0.28, [[text, 74]], { bg });
  return s;
}

/** Urban Geode: faceted garbage bin. */
function geode() {
  const g = new THREE.Group();
  const shell = mesh(new THREE.DodecahedronGeometry(0.6, 0), mat('#4a4f57', { flatShading: true, roughness: 0.5, metalness: 0.3 }), { y: 0.62 });
  shell.scale.set(1, 1.15, 1);
  g.add(shell);
  // crystal accents
  const crystal = mat('#9b7fd1', { flatShading: true, emissive: '#5e3fa3', emissiveIntensity: 0.25 });
  for (const [x, z, r] of [[0.32, 0.3, 0.3], [-0.35, 0.2, -0.4], [0.05, -0.4, 0.2]]) {
    const c = mesh(new THREE.OctahedronGeometry(0.14, 0), crystal, { x, y: 0.95, z });
    c.rotation.z = r;
    g.add(c);
  }
  g.add(cyl(0.22, 0.22, 0.06, slotM, { y: 1.3 }));
  const l = label('GARBAGE', '#3a3f46');
  l.position.set(0, 0.35, 0.62);
  g.add(l);
  return g;
}

/** Tree-shaped organics bin. */
function treeBin() {
  const g = new THREE.Group();
  g.add(cyl(0.42, 0.5, 1.0, mat('#7a5534'), { y: 0.5 }, 10));
  const crown = mesh(new THREE.IcosahedronGeometry(0.62, 0), mat('#3e9a43', { flatShading: true }), { y: 1.35 });
  crown.scale.y = 0.75;
  g.add(crown);
  g.add(cyl(0.2, 0.2, 0.06, slotM, { y: 1.72 }));
  const l = label('ORGANICS', '#2f7a35');
  l.position.set(0, 0.45, 0.5);
  g.add(l);
  return g;
}

/** Water-bottle-shaped recycling bin. */
function bottleBin() {
  const g = new THREE.Group();
  const blue = mat('#2f7fd6', { roughness: 0.3, metalness: 0.1, transparent: true, opacity: 0.92 });
  g.add(cyl(0.45, 0.45, 1.1, blue, { y: 0.55 }, 16));
  g.add(cyl(0.2, 0.45, 0.35, blue, { y: 1.27 }, 16));
  g.add(cyl(0.2, 0.2, 0.18, blue, { y: 1.53 }, 16));
  g.add(cyl(0.23, 0.23, 0.14, mat('#1c4f8f'), { y: 1.68 }, 16));
  // label band
  g.add(cyl(0.46, 0.46, 0.25, mat('#e9f2fb'), { y: 0.75 }, 16));
  const l = label('RECYCLING', '#1c4f8f');
  l.position.set(0, 0.35, 0.47);
  g.add(l);
  return g;
}

export function wasteStation(scale = 1) {
  const g = new THREE.Group();
  g.add(box(4.2, 0.12, 1.6, mat('#9c978b'), { y: 0.06 }));
  const a = geode();
  a.position.x = -1.4;
  const b = treeBin();
  const c = bottleBin();
  c.position.x = 1.4;
  g.add(a, b, c);
  g.scale.setScalar(scale);
  return g;
}

function qrTexture() {
  const c = document.createElement('canvas');
  c.width = 256;
  c.height = 340;
  const g = c.getContext('2d');
  g.fillStyle = '#0b7a3e';
  g.fillRect(0, 0, 256, 340);
  g.fillStyle = '#fff';
  g.fillRect(28, 20, 200, 200);
  const R = rng(5);
  const n = 21;
  const s = 180 / n;
  g.fillStyle = '#111';
  for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) if (R() > 0.55) g.fillRect(38 + i * s, 30 + j * s, s, s);
  const finder = (x, y) => {
    g.fillStyle = '#111';
    g.fillRect(x, y, s * 7, s * 7);
    g.fillStyle = '#fff';
    g.fillRect(x + s, y + s, s * 5, s * 5);
    g.fillStyle = '#111';
    g.fillRect(x + s * 2, y + s * 2, s * 3, s * 3);
  };
  finder(38, 30);
  finder(38 + s * 14, 30);
  finder(38, 30 + s * 14);
  g.fillStyle = '#fff';
  g.textAlign = 'center';
  g.font = '800 34px Arial, sans-serif';
  g.fillText('SCAN TO PLAY', 128, 270);
  g.font = '800 44px Arial, sans-serif';
  g.fillStyle = '#ffe066';
  g.fillText('SORTIFY', 128, 318);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
}

export function buildB14(world) {
  const { scene, hotspots, tickers } = world;
  const pole = mat('#5c6166', { metalness: 0.5 });

  // ── Featured three-bin station on the P2 waste plaza ──
  const featured = wasteStation(1.6);
  featured.position.set(20, 0.3, 18);
  scene.add(featured);
  const fs = signBoard(4.2, 0.8, [['SORT IT RIGHT', 60]], { bg: '#0b7a3e' });
  fs.position.set(20, 3.6, 17.2);
  scene.add(fs, cyl(0.06, 0.06, 3.3, pole, { x: 18, y: 1.95, z: 17.2 }), cyl(0.06, 0.06, 3.3, pole, { x: 22, y: 1.95, z: 17.2 }));

  // ── QR stand ──
  const qr = new THREE.Group();
  qr.add(cyl(0.08, 0.08, 1.4, pole, { y: 0.7 }));
  const panelMat = new THREE.MeshStandardMaterial({ map: qrTexture(), roughness: 0.5, emissive: '#ffffff', emissiveIntensity: 0.08 });
  const panel = mesh(new THREE.BoxGeometry(1.3, 1.72, 0.08), [mat('#222'), mat('#222'), mat('#222'), mat('#222'), panelMat, panelMat], { y: 2.2 });
  panel.rotation.x = -0.12;
  qr.add(panel);
  // a phone floating in front, bobbing
  const phone = new THREE.Group();
  phone.add(box(0.5, 0.95, 0.06, mat('#1b1b1f'), { cast: false }));
  phone.add(box(0.44, 0.84, 0.01, mat('#ffe066', { emissive: '#ffd23f', emissiveIntensity: 0.7 }), { z: 0.035, cast: false }));
  phone.position.set(0.9, 2.6, 0.6);
  qr.add(phone);
  qr.position.set(28, 0.3, 18);
  scene.add(qr);

  // ── Station signpost ──
  const sp = new THREE.Group();
  sp.add(cyl(0.1, 0.1, 4, pole, { y: 2 }));
  const arrows = [
    ['→ STATION 2 · EV CHARGERS', '#0b7a3e', 3.4, 0.15],
    ['← STATION 3 · JANE STN', '#2c7fb8', 3.0, -0.25],
    ['← STATION 4 · BIKE SHARE', '#c27a12', 2.6, 0.3],
  ];
  for (const [t, bg, y, r] of arrows) {
    const s = signBoard(3, 0.42, [[t, 40]], { bg });
    s.position.set(0, y, 0);
    s.rotation.y = r;
    sp.add(s);
  }
  const top = signBoard(1.4, 0.5, [['STATION 1 / 4', 52]], { bg: '#111' });
  top.position.set(0, 4.05, 0);
  sp.add(top);
  sp.position.set(36, 0.3, 18);
  scene.add(sp);

  hotspots.register('b14', [featured, qr, sp], new THREE.Vector3(28, 6.8, 18), { cam: [0, 11, 22] });

  // ── The other three stations from B14's site plan ──
  for (const [x, y, z, r] of [
    [41.5, 0.1, -14.5, 0], //    near EV chargers (P1)
    [-46, 0.3, -16, 0], //       near Jane Station / Bike Share (P1)
    [-38, 0.1, 13, 0], //        near entrance walk (P2)
  ]) {
    const s = wasteStation(1);
    s.position.set(x, y, z);
    s.rotation.y = r;
    scene.add(s);
  }

  tickers.push((t) => {
    phone.position.y = 2.6 + Math.sin(t * 2) * 0.12;
    phone.rotation.y = Math.sin(t) * 0.4;
  });
}
