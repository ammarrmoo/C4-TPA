import * as THREE from 'three';
import { mat, box, cyl, mesh, signBoard, groundDecal } from './helpers.js';
import { makeVehicle } from './cars.js';
import { makePerson } from './people.js';

const PURPLE = '#c77dff';
const ACCESS_BLUE = '#1f5fbf';

function canvasTex(w, h, draw) {
  const c = document.createElement('canvas');
  c.width = w;
  c.height = h;
  draw(c.getContext('2d'), w, h);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = 8;
  return t;
}

/** Blue accessible stall with a simplified wheelchair symbol. */
const stallTex = () =>
  canvasTex(256, 512, (g, w, h) => {
    g.fillStyle = ACCESS_BLUE;
    g.fillRect(0, 0, w, h);
    g.strokeStyle = '#fff';
    g.fillStyle = '#fff';
    g.lineWidth = 14;
    g.lineCap = 'round';
    const cx = 128;
    const cy = 300;
    g.beginPath();
    g.arc(cx - 6, cy - 120, 18, 0, Math.PI * 2); // head
    g.fill();
    g.beginPath();
    g.moveTo(cx - 12, cy - 92); // back
    g.lineTo(cx - 20, cy - 10);
    g.lineTo(cx + 40, cy - 10); // seat
    g.lineTo(cx + 62, cy + 50); // leg
    g.stroke();
    g.beginPath();
    g.arc(cx - 20, cy + 30, 52, -0.2, Math.PI * 1.55); // wheel
    g.stroke();
  });

/** Hatched shared access aisle. */
const aisleTex = () =>
  canvasTex(128, 512, (g, w, h) => {
    g.fillStyle = '#3d4247';
    g.fillRect(0, 0, w, h);
    g.strokeStyle = '#ffffff';
    g.lineWidth = 12;
    for (let y = -w; y < h + w; y += 44) {
      g.beginPath();
      g.moveTo(0, y);
      g.lineTo(w, y + w);
      g.stroke();
    }
    g.strokeRect(6, 6, w - 12, h - 12);
  });

function solarTex() {
  return canvasTex(256, 192, (g, w, h) => {
    g.fillStyle = '#c9d2dc';
    g.fillRect(0, 0, w, h);
    for (let i = 0; i < 8; i++) for (let j = 0; j < 4; j++) {
      g.fillStyle = (i + j) % 2 ? '#1b3a6b' : '#234a86';
      g.fillRect(4 + i * 31.5, 4 + j * 46.5, 28, 42);
    }
  });
}

/** Tree with glowing ring lights around its trunk. */
function ringLitTree(ringMats) {
  const g = new THREE.Group();
  g.add(cyl(0.2, 0.28, 2.2, mat('#6b4a2f'), { y: 1.1 }));
  const leaves = mesh(new THREE.IcosahedronGeometry(1.5, 0), mat('#3f8f3a', { flatShading: true }), { y: 2.9 });
  leaves.scale.y = 1.15;
  g.add(leaves);
  g.add(cyl(0.9, 0.95, 0.18, mat('#8a8579'), { y: 0.09 }, 16)); // planter ring
  for (const [y, r, m] of [[0.22, 0.75, ringMats[0]], [1.3, 0.38, ringMats[1]]]) {
    const ring = mesh(new THREE.TorusGeometry(r, 0.06, 8, 32), m, { y, cast: false });
    ring.rotation.x = Math.PI / 2;
    g.add(ring);
  }
  return g;
}

export function buildB8(world) {
  const { scene, tickers, hotspots } = world;
  const g = new THREE.Group();

  // Purple edging marks the B8 design area
  g.add(box(15.2, 0.14, 0.3, mat(PURPLE), { y: 0.1, z: 4.2, cast: false }));
  g.add(box(15.2, 0.14, 0.3, mat(PURPLE), { y: 0.1, z: -4.2, cast: false }));

  // ── Accessible parking: two stalls sharing one hatched access aisle (AODA) ──
  const sTex = stallTex();
  g.add(groundDecal(2.6, 5.6, sTex, { x: -5.9, z: 0, y: 0.12 }));
  g.add(groundDecal(2.6, 5.6, sTex, { x: -1.7, z: 0, y: 0.12 }));
  g.add(groundDecal(1.6, 5.6, aisleTex(), { x: -3.8, z: 0, y: 0.12 }));
  const van = makeVehicle('van', '#f2f2f2');
  van.rotation.y = -Math.PI / 2;
  van.position.set(-5.9, 0.1, -0.2);
  g.add(van);
  const post = mat('#5c6166', { metalness: 0.5 });
  for (const x of [-5.9, -1.7]) {
    g.add(cyl(0.05, 0.05, 2.2, post, { x, y: 1.1, z: -3.5 }, 6));
    const s = signBoard(0.6, 0.75, [['♿', 120, '#ffffff'], ['PERMIT', 40]], { bg: ACCESS_BLUE });
    s.position.set(x, 2.0, -3.5);
    g.add(s);
  }

  // ── Safety hub: 4 × 3 m aluminium shelter, solar roof, LED strip, bench, emergency call ──
  const hub = new THREE.Group();
  hub.add(box(5.2, 0.2, 4.2, mat('#b9b5aa'), { y: 0.1, cast: false }));
  const alu = mat('#c9ced3', { metalness: 0.7, roughness: 0.3 });
  for (const [x, z] of [[-2, -1.5], [2, -1.5], [-2, 1.5], [2, 1.5]]) hub.add(box(0.12, 2.6, 0.12, alu, { x, y: 1.5, z }));
  const glassM = new THREE.MeshStandardMaterial({ color: '#bfe3ff', transparent: true, opacity: 0.35, roughness: 0.05, metalness: 0.2 });
  hub.add(box(4, 2.1, 0.05, glassM, { y: 1.35, z: -1.5, cast: false }));
  hub.add(box(0.05, 2.1, 3, glassM, { x: -2, y: 1.35, cast: false }));
  hub.add(box(4.4, 0.18, 3.4, alu, { y: 2.85 }));
  const panel = mesh(new THREE.BoxGeometry(4.1, 0.06, 3.1), [alu, alu, new THREE.MeshStandardMaterial({ map: solarTex(), roughness: 0.25, metalness: 0.4 }), alu, alu, alu], { y: 3.0 });
  panel.rotation.x = -0.08;
  hub.add(panel);
  const ledM = new THREE.MeshStandardMaterial({ color: '#ffffff', emissive: '#fff4d6', emissiveIntensity: 2 });
  hub.add(box(4.2, 0.05, 0.08, ledM, { y: 2.74, z: 1.6, cast: false }), box(4.2, 0.05, 0.08, ledM, { y: 2.74, z: -1.6, cast: false }));
  // bench
  hub.add(box(2.6, 0.08, 0.5, mat('#7a5534'), { y: 0.65, z: -1.1 }));
  for (const x of [-1.1, 1.1]) hub.add(box(0.08, 0.45, 0.4, alu, { x, y: 0.4, z: -1.1 }));
  // fascia sign
  const hs = signBoard(3, 0.42, [['SAFETY HUB', 60]], { bg: PURPLE }, 0.06);
  hs.position.set(0, 2.55, 1.66);
  hub.add(hs);
  // emergency call post
  const sos = new THREE.Group();
  sos.add(cyl(0.12, 0.14, 2.2, mat('#f2c230'), { y: 1.1 }, 10));
  sos.add(box(0.32, 0.45, 0.1, mat('#222'), { y: 1.35, z: 0.12 }));
  sos.add(mesh(new THREE.CylinderGeometry(0.07, 0.07, 0.06, 12), mat('#e53935', { emissive: '#e53935', emissiveIntensity: 0.8 }), { y: 1.25, z: 0.18 }).rotateX(Math.PI / 2));
  const beacon = new THREE.MeshStandardMaterial({ color: '#4fa3ff', emissive: '#2f8bff', emissiveIntensity: 2 });
  sos.add(mesh(new THREE.SphereGeometry(0.16, 12, 10), beacon, { y: 2.35, cast: false }));
  sos.position.set(2.5, 0.2, 1.4);
  hub.add(sos);
  // a person waiting under the light
  const rider = makePerson({ shirt: '#d94f8a', seated: true });
  rider.position.set(-0.4, 0.2, -1.25);
  hub.add(rider);
  hub.add(new THREE.PointLight('#fff1cc', 6, 9, 2).translateY(2.5));
  hub.position.set(4.2, 0, -1.2);
  g.add(hub);

  // ── Reflective MMA walkway from the drive aisle to the hub ──
  const mmaM = new THREE.MeshStandardMaterial({ color: '#ffffff', emissive: '#e8f1ff', emissiveIntensity: 0.35, roughness: 0.3 });
  const stripe = new THREE.PlaneGeometry(1.8, 0.42).rotateX(-Math.PI / 2);
  for (let z = 1.3; z <= 4; z += 0.75) g.add(mesh(stripe, mmaM, { x: 4.2, y: 0.13, z, cast: false }));

  // ── Trees with ring lights ──
  const ringA = new THREE.MeshStandardMaterial({ color: '#fff2c4', emissive: '#ffd36b', emissiveIntensity: 1.6 });
  const ringB = ringA.clone();
  for (const [x, z] of [[7.3, 2.8], [0.6, -3.5], [7.3, -3.4]]) {
    const t = ringLitTree([ringA, ringB]);
    t.position.set(x, 0.1, z);
    g.add(t);
  }

  // ── Wayfinding sign with braille ──
  const wf = new THREE.Group();
  wf.add(cyl(0.08, 0.08, 3.2, post, { y: 1.6 }, 8));
  const signs = [
    ['← JANE STN · BIKE SHARE', '#2c7fb8', 3.0, 0],
    ['EV CHARGING →', '#0b7a3e', 2.55, 0],
    ['SAFETY HUB ↓', PURPLE, 2.1, 0],
  ];
  for (const [t, bg, y] of signs) {
    const s = signBoard(2.2, 0.36, [[t, 46]], { bg });
    s.position.set(0, y, 0);
    wf.add(s);
  }
  const plate = box(0.5, 0.3, 0.04, mat('#2b2f33'), { y: 1.35, z: 0.1 });
  wf.add(plate);
  const dotM = mat('#d9d9d9');
  for (let i = 0; i < 6; i++) for (let j = 0; j < 3; j++) if ((i * 7 + j * 3) % 4) wf.add(mesh(new THREE.SphereGeometry(0.018, 6, 4), dotM, { x: -0.18 + i * 0.07, y: 1.42 - j * 0.07, z: 0.13, cast: false }));
  wf.position.set(1.2, 0.1, 3.3);
  wf.rotation.y = 0.25;
  g.add(wf);

  g.position.set(-40, 0, 30);
  scene.add(g);

  tickers.push((t) => {
    beacon.emissiveIntensity = 1.2 + Math.sin(t * 4) * 1;
    ringA.emissiveIntensity = 1.4 + Math.sin(t * 1.5) * 0.4;
    ringB.emissiveIntensity = 1.4 + Math.sin(t * 1.5 + 1.5) * 0.4;
    mmaM.emissiveIntensity = 0.3 + (Math.sin(t * 2) + 1) * 0.12;
  });

  hotspots.register('b8', g, new THREE.Vector3(-40, 7.4, 29), { cam: [2, 7, 15] });
}
