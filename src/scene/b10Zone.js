import * as THREE from 'three';
import { mat, box, cyl, mesh, signBoard } from './helpers.js';
import { makePerson } from './people.js';

const ORANGE = '#ff9f1c';

/** Square pop-up canopy tent. */
function tent(color) {
  const g = new THREE.Group();
  const leg = mat('#d9d9d9', { metalness: 0.5, roughness: 0.4 });
  for (const [x, z] of [[-1.4, -1.4], [1.4, -1.4], [-1.4, 1.4], [1.4, 1.4]]) g.add(cyl(0.05, 0.05, 2.4, leg, { x, y: 1.2, z }, 6));
  const roof = mesh(new THREE.ConeGeometry(2.1, 1, 4), mat(color, { flatShading: true }), { y: 2.9 });
  roof.rotation.y = Math.PI / 4;
  g.add(roof);
  g.add(box(2.95, 0.3, 2.95, mat(color), { y: 2.3 }));
  return g;
}

function bistroTable() {
  const g = new THREE.Group();
  const metal = mat('#2e3338', { metalness: 0.5, roughness: 0.4 });
  g.add(cyl(0.5, 0.5, 0.06, mat('#f4f1e8'), { y: 0.78 }, 16));
  g.add(cyl(0.05, 0.05, 0.75, metal, { y: 0.4 }, 6));
  g.add(cyl(0.28, 0.28, 0.04, metal, { y: 0.03 }, 12));
  for (const a of [0, Math.PI]) {
    const c = new THREE.Group();
    c.add(box(0.42, 0.05, 0.42, mat(ORANGE), { y: 0.48 }));
    c.add(box(0.42, 0.45, 0.05, mat(ORANGE), { y: 0.72, z: -0.2 }));
    for (const [x, z] of [[-0.18, -0.18], [0.18, -0.18], [-0.18, 0.18], [0.18, 0.18]]) c.add(cyl(0.02, 0.02, 0.48, metal, { x, y: 0.24, z }, 5));
    c.position.set(Math.sin(a) * 0.75, 0, Math.cos(a) * 0.75);
    c.rotation.y = a + Math.PI;
    g.add(c);
  }
  return g;
}

export function buildB10(world) {
  const { scene, tickers, hotspots } = world;
  const g = new THREE.Group();

  // Pad (two reclaimed parking spots' worth, edged in B10 orange)
  g.add(box(14, 0.3, 8, mat('#b9b5aa'), { y: 0.15, cast: false }));
  g.add(box(14.2, 0.32, 0.3, mat(ORANGE), { y: 0.16, z: 4, cast: false }));
  g.add(box(14.2, 0.32, 0.3, mat(ORANGE), { y: 0.16, z: -4, cast: false }));

  // Tents: local vendor stall + sampling sponsor
  const t1 = tent(ORANGE);
  t1.position.set(-4.2, 0.3, -1);
  const t2 = tent('#f4f1e8');
  t2.position.set(-0.6, 0.3, -1);
  g.add(t1, t2);

  // Vendor counter under tent 1
  g.add(box(2.4, 1, 0.8, mat('#7a5534'), { x: -4.2, y: 0.8, z: -0.2 }));
  const vs = signBoard(2.2, 0.45, [['LOCAL VENDOR', 60]], { bg: ORANGE });
  vs.position.set(-4.2, 0.95, 0.22);
  g.add(vs);
  const cupM = mat('#ffffff');
  for (let k = 0; k < 5; k++) g.add(cyl(0.07, 0.055, 0.18, cupM, { x: -5 + k * 0.4, y: 1.39, z: -0.3 }, 8));

  // Sampling cooler under tent 2
  g.add(box(1.1, 0.9, 0.7, mat('#1c4f8f'), { x: -0.6, y: 0.75, z: -0.4 }));
  const ss = signBoard(1.6, 0.4, [['FREE SAMPLES', 60]], { bg: '#1c4f8f' });
  ss.position.set(-0.6, 1.5, 0.3);
  g.add(ss);

  // Seating
  for (const [x, z] of [[3.4, 1.4], [5.4, -0.6], [3.2, -2.2]]) {
    const t = bistroTable();
    t.position.set(x, 0.3, z);
    t.rotation.y = x * 0.7;
    g.add(t);
  }

  // People
  const folks = [
    ['#2c7fb8', -4.2, -1.1, false],
    ['#c8302c', -0.2, 1.1, false],
    ['#2f7d5b', 3.4, 2.15, true],
    ['#6b2f7d', 5.4, 0.15, true],
    ['#e0a526', 1.6, 2.4, false],
  ];
  const people = folks.map(([c, x, z, seated]) => {
    const p = makePerson({ shirt: c, seated });
    p.position.set(x, 0.3, z);
    p.userData.base = 0.3;
    g.add(p);
    return p;
  });

  // String lights between four poles
  const pole = mat('#5c6166', { metalness: 0.5 });
  const corners = [[-6.6, -3.6], [6.6, -3.6], [6.6, 3.6], [-6.6, 3.6]];
  for (const [x, z] of corners) g.add(cyl(0.07, 0.07, 3.6, pole, { x, y: 2.1, z }, 6));
  const bulbA = new THREE.MeshStandardMaterial({ color: '#fff3c4', emissive: '#ffcf5a', emissiveIntensity: 1.2 });
  const bulbB = bulbA.clone();
  const bulbGeo = new THREE.SphereGeometry(0.08, 8, 6);
  const wireM = new THREE.LineBasicMaterial({ color: '#333' });
  for (let i = 0; i < 4; i++) {
    const [x0, z0] = corners[i];
    const [x1, z1] = corners[(i + 1) % 4];
    const pts = [];
    for (let k = 0; k <= 16; k++) {
      const t = k / 16;
      const sag = Math.sin(Math.PI * t) * 0.55;
      const p = new THREE.Vector3(x0 + (x1 - x0) * t, 3.85 - sag, z0 + (z1 - z0) * t);
      pts.push(p);
      if (k > 0 && k < 16) {
        const b = new THREE.Mesh(bulbGeo, k % 2 ? bulbA : bulbB);
        b.position.copy(p).y -= 0.08;
        g.add(b);
      }
    }
    g.add(new THREE.Line(new THREE.BufferGeometry().setFromPoints(pts), wireM));
  }

  // Back sign + sandwich board
  g.add(cyl(0.08, 0.08, 4.2, pole, { x: 3.2, y: 2.1, z: -3.7 }, 6), cyl(0.08, 0.08, 4.2, pole, { x: 7.8 - 1.2, y: 2.1, z: -3.7 }, 6));
  const top = signBoard(4.2, 1.2, [['THIRD PLACE POP-UP', 50], ['B10 · Beyond Parking', 28, '#ffe8c4', '600']], { bg: '#1d2420', border: ORANGE });
  top.position.set(4.9, 3.6, -3.7);
  g.add(top);
  const sb = new THREE.Group();
  for (const s of [1, -1]) {
    const face = signBoard(0.9, 1.2, [['STALLS', 70], ['FROM', 50], ['$100', 90, '#ffe066'], ['/ DAY', 50]], { bg: '#222' }, 0.05);
    face.position.set(0, 0.62, s * 0.22);
    face.rotation.x = s * 0.2;
    sb.add(face);
  }
  sb.position.set(-6, 0.3, 2.6);
  sb.rotation.y = 0.5;
  g.add(sb);

  g.position.set(-16, 0, 30);
  scene.add(g);

  tickers.push((t) => {
    bulbA.emissiveIntensity = 0.9 + Math.sin(t * 3) * 0.5;
    bulbB.emissiveIntensity = 0.9 + Math.sin(t * 3 + Math.PI) * 0.5;
    people.forEach((p, i) => (p.position.y = p.userData.base + Math.abs(Math.sin(t * 2 + i)) * 0.04));
  });

  hotspots.register('b10', g, new THREE.Vector3(-16, 7.4, 29), { cam: [2, 7, 15] });
}
