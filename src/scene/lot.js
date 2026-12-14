import * as THREE from 'three';
import { mat, box, cyl, mesh, textTexture, groundDecal, signBoard, rng } from './helpers.js';

// Lot extents and stall rows, shared with cars.js
export const LOT = { x0: -56, x1: 56, z0: -40, z1: 40 };
export const STALL_W = 3;

// Each row: stalls centred along x, at depth-centre z. ev = under B13 canopy.
export const STALL_ROWS = [
  { x0: -30, count: 7, z: -8, ev: false }, // north, plaza side
  { x0: 15, count: 8, z: -8, ev: true }, //   B13 canopy row
  { x0: 15, count: 8, z: -24, ev: false }, // B13 back row
  { x0: 14, count: 11, z: 8, ev: false }, // B14 front row
  { x0: 14, count: 11, z: 30, ev: false }, // B14 back row
  { x0: -30, count: 10, z: 16, ev: false }, // behind journey walk
];

export function buildLot(world) {
  const { scene } = world;
  const R = rng(42);

  // Grass
  const grass = mesh(new THREE.PlaneGeometry(260, 200), mat('#7fae5a'), { cast: false });
  grass.rotation.x = -Math.PI / 2;
  scene.add(grass);

  // Asphalt lot
  const asphalt = mat('#3d4247', { roughness: 0.95 });
  const lotW = LOT.x1 - LOT.x0;
  const lotD = LOT.z1 - LOT.z0;
  const lot = mesh(new THREE.BoxGeometry(lotW, 0.1, lotD), asphalt, { y: 0.05, cast: false });
  scene.add(lot);

  // Curb around lot
  const curbM = mat('#c9c6bd');
  scene.add(box(lotW + 1, 0.25, 0.5, curbM, { y: 0.12, z: LOT.z0 }));
  scene.add(box(lotW + 1, 0.25, 0.5, curbM, { y: 0.12, z: LOT.z1 }));
  for (const x of [LOT.x0, LOT.x1]) {
    scene.add(box(0.5, 0.25, lotD / 2 - 5, curbM, { x, y: 0.12, z: -(lotD / 4 + 2.5) }));
    scene.add(box(0.5, 0.25, lotD / 2 - 5, curbM, { x, y: 0.12, z: lotD / 4 + 2.5 }));
  }

  // Entrance / exit roads + a street beyond
  scene.add(mesh(new THREE.BoxGeometry(40, 0.1, 10), asphalt, { x: -76, y: 0.05, cast: false }));
  scene.add(mesh(new THREE.BoxGeometry(40, 0.1, 10), asphalt, { x: 76, y: 0.05, cast: false }));

  // Lane markings
  const white = new THREE.MeshBasicMaterial({ color: '#f4f1e8' });
  const yellow = new THREE.MeshBasicMaterial({ color: '#f2c230' });
  const dash = new THREE.PlaneGeometry(2.2, 0.2);
  const dashes = new THREE.InstancedMesh(dash, yellow, 60);
  const m4 = new THREE.Matrix4();
  const q = new THREE.Quaternion().setFromEuler(new THREE.Euler(-Math.PI / 2, 0, 0));
  let i = 0;
  for (let x = -94; x < 96 && i < 60; x += 4, i++) {
    m4.compose(new THREE.Vector3(x, 0.11, 0), q, new THREE.Vector3(1, 1, 1));
    dashes.setMatrixAt(i, m4);
  }
  dashes.count = i;
  scene.add(dashes);

  // Stall lines (instanced)
  const lineGeo = new THREE.PlaneGeometry(0.14, 6);
  let n = 0;
  for (const r of STALL_ROWS) n += r.count + 1;
  const lines = new THREE.InstancedMesh(lineGeo, white, n);
  n = 0;
  for (const r of STALL_ROWS) {
    for (let k = 0; k <= r.count; k++) {
      m4.compose(new THREE.Vector3(r.x0 + k * STALL_W, 0.11, r.z), q, new THREE.Vector3(1, 1, 1));
      lines.setMatrixAt(n++, m4);
    }
  }
  scene.add(lines);

  // Painted zone labels
  scene.add(groundDecal(7, 3.5, textTexture([['P1', 150, '#ffffff', '800']], { bg: null, w: 256, h: 128 }), { x: 10, z: -16, opacity: 0.85 }));
  scene.add(groundDecal(7, 3.5, textTexture([['P2', 150, '#ffffff', '800']], { bg: null, w: 256, h: 128 }), { x: 10, z: 22, opacity: 0.85 }));
  scene.add(
    groundDecal(10, 2.4, textTexture([['EV CHARGING ONLY', 64, '#9cf0b8', '800']], { bg: null, w: 512, h: 128 }), {
      x: 27,
      z: -3.6,
      opacity: 0.9,
    })
  );

  // Concrete islands / plazas
  const concrete = mat('#b9b5aa');
  const islands = [
    { x: -14, z: -17, w: 30, d: 10 }, // central plaza (section analysis)
    { x: 28, z: 18, w: 28, d: 9 }, //    B14 waste plaza
    { x: -40, z: -21, w: 22, d: 14 }, // intro billboard island
  ];
  for (const s of islands) scene.add(box(s.w, 0.3, s.d, concrete, { x: s.x, y: 0.15, z: s.z, cast: false }));

  // Green "journey walk" strip
  const walk = mesh(new THREE.BoxGeometry(34, 0.12, 4), mat('#2e9e5b', { roughness: 0.9 }), { x: -13, y: 0.07, z: 9.5, cast: false });
  scene.add(walk);

  // Trees
  const trunkM = mat('#6b4a2f');
  const leafM = [mat('#3f8f3a', { flatShading: true }), mat('#4fa34a', { flatShading: true }), mat('#2f7a35', { flatShading: true })];
  const tree = (x, z, s = 1) => {
    const g = new THREE.Group();
    g.add(cyl(0.18 * s, 0.25 * s, 2 * s, trunkM, { y: s }));
    const leaves = mesh(new THREE.IcosahedronGeometry(1.4 * s, 0), leafM[Math.floor(R() * 3)], { y: 2.6 * s });
    leaves.scale.y = 1.2;
    g.add(leaves);
    g.position.set(x, 0, z);
    g.rotation.y = R() * Math.PI;
    scene.add(g);
  };
  for (let x = -54; x <= 54; x += 7) {
    if (Math.abs(x) > 4) tree(x + R() * 2, LOT.z0 - 4 - R() * 3, 0.9 + R() * 0.4);
    tree(x + R() * 2, LOT.z1 + 4 + R() * 3, 0.9 + R() * 0.4);
  }
  for (const [x, z] of [[-26, -19], [-2, -19], [36, 21], [-52, -32], [-30, -32], [-56, 24], [54, -36], [54, 34]]) tree(x, z, 0.8 + R() * 0.3);
  for (let z = -34; z <= 34; z += 8) {
    if (Math.abs(z) > 8) {
      tree(LOT.x0 - 5 - R() * 3, z, 1 + R() * 0.3);
      tree(LOT.x1 + 5 + R() * 3, z, 1 + R() * 0.3);
    }
  }

  // Lamp posts
  const poleM = mat('#5c6166', { metalness: 0.5 });
  const lampM = mat('#fff6d8', { emissive: '#fff1b8', emissiveIntensity: 0.6 });
  for (const x of [-40, -20, 0, 20, 40]) {
    for (const z of [-5.6, 5.6]) {
      if (x === 0 && z < 0) continue;
      const g = new THREE.Group();
      g.add(cyl(0.08, 0.12, 6, poleM, { y: 3 }));
      g.add(box(1.4, 0.12, 0.2, poleM, { x: 0.6, y: 6 }));
      g.add(box(0.6, 0.12, 0.35, lampM, { x: 1.1, y: 5.9 }));
      g.position.set(x, 0, z);
      g.rotation.y = z > 0 ? Math.PI / 2 : -Math.PI / 2;
      scene.add(g);
    }
  }

  // Jane Station entrance (context building)
  const station = new THREE.Group();
  station.add(box(10, 3.2, 6, mat('#e8e4da'), { y: 1.6 }));
  station.add(box(11, 0.4, 7, mat('#7a2c2c'), { y: 3.4 }));
  const ss = signBoard(7, 1.2, [['JANE STATION', 64, '#ffffff', '800']], { bg: '#7a2c2c' });
  ss.position.set(0, 4.3, 3.1);
  station.add(ss);
  station.position.set(-70, 0, -24);
  station.rotation.y = 0.35;
  scene.add(station);

  // Bike share dock
  const bike = new THREE.Group();
  bike.add(box(9, 0.15, 1.6, mat('#9aa3a8'), { y: 0.08 }));
  for (let k = 0; k < 6; k++) {
    const b = new THREE.Group();
    const frame = mat('#2c7fb8');
    b.add(mesh(new THREE.TorusGeometry(0.35, 0.06, 6, 14), mat('#222'), { x: -0.55, y: 0.4 }));
    b.add(mesh(new THREE.TorusGeometry(0.35, 0.06, 6, 14), mat('#222'), { x: 0.55, y: 0.4 }));
    b.add(box(1.1, 0.08, 0.08, frame, { y: 0.75 }));
    b.add(box(0.08, 0.5, 0.08, frame, { x: 0.45, y: 0.95 }));
    b.rotation.y = Math.PI / 2;
    b.position.set(-3.75 + k * 1.5, 0.1, 0);
    bike.add(b);
  }
  const bs = signBoard(3, 0.8, [['BIKE SHARE', 60]], { bg: '#2c7fb8' });
  bs.position.set(-5.2, 1.4, 0);
  bike.add(cyl(0.06, 0.06, 1, poleM, { x: -5.2, y: 0.5 }));
  bike.add(bs);
  bike.position.set(-46, 0.3, -31);
  scene.add(bike);

  return { tree };
}
