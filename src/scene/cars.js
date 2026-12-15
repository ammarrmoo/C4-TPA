import * as THREE from 'three';
import { mat, box, mesh, rng, signBoard } from './helpers.js';
import { STALL_ROWS, STALL_W } from './lot.js';

const COLORS = ['#c8302c', '#f2f2f2', '#1f4e8c', '#222428', '#8a8f94', '#e0a526', '#2f7d5b', '#6b2f7d', '#d9d4c7', '#3b8fd1'];
export const RED = '#c8302c';

const glass = mat('#1d2a38', { roughness: 0.15, metalness: 0.6 });
const tyre = mat('#1a1a1a', { roughness: 0.9 });
const headM = mat('#fffbe6', { emissive: '#fff2b0', emissiveIntensity: 0.4 });
const tailM = mat('#b31b1b', { emissive: '#ff2a2a', emissiveIntensity: 0.4 });
const wheelGeos = new Map();

function wheels(g, r, xs, zHalf) {
  if (!wheelGeos.has(r)) {
    const w = new THREE.CylinderGeometry(r, r, 0.3, 14);
    w.rotateX(Math.PI / 2);
    wheelGeos.set(r, w);
  }
  for (const x of xs) for (const z of [zHalf, -zHalf]) g.add(mesh(wheelGeos.get(r), tyre, { x, y: r }));
}

function lights(g, half, y, zOff = 0.6) {
  for (const z of [zOff, -zOff]) {
    g.add(box(0.06, 0.18, 0.4, headM, { x: half + 0.01, y, z, cast: false }));
    g.add(box(0.06, 0.16, 0.45, tailM, { x: -half - 0.01, y, z, cast: false }));
  }
}

const evBadge = (g, x, y, z) =>
  g.add(box(0.3, 0.2, 0.05, mat('#39d98a', { emissive: '#39d98a', emissiveIntensity: 1 }), { x, y, z, cast: false }));

/** All vehicles face +x. userData.half = half length (for spacing and yielding). */
const BUILDERS = {
  car(color, ev) {
    const g = new THREE.Group();
    const body = mat(color, { roughness: 0.45, metalness: 0.3 });
    g.add(box(4.2, 0.7, 1.85, body, { y: 0.62 }));
    g.add(box(2.3, 0.62, 1.65, glass, { x: -0.2, y: 1.27 }));
    g.add(box(2.1, 0.08, 1.6, body, { x: -0.25, y: 1.6 }));
    wheels(g, 0.36, [1.35, -1.35], 0.85);
    lights(g, 2.1, 0.72);
    if (ev) evBadge(g, 1.5, 0.8, 0.94);
    g.userData.half = 2.1;
    return g;
  },
  suv(color, ev) {
    const g = new THREE.Group();
    const body = mat(color, { roughness: 0.45, metalness: 0.3 });
    g.add(box(4.6, 0.9, 1.95, body, { y: 0.8 }));
    g.add(box(3.1, 0.72, 1.8, glass, { x: -0.35, y: 1.6 }));
    g.add(box(3.0, 0.1, 1.82, body, { x: -0.4, y: 2.0 }));
    g.add(box(2.6, 0.06, 0.06, mat('#555'), { x: -0.4, y: 2.1, z: 0.7 }), box(2.6, 0.06, 0.06, mat('#555'), { x: -0.4, y: 2.1, z: -0.7 }));
    wheels(g, 0.42, [1.5, -1.5], 0.9);
    lights(g, 2.3, 0.95);
    if (ev) evBadge(g, 1.6, 1.0, 0.99);
    g.userData.half = 2.3;
    return g;
  },
  pickup(color) {
    const g = new THREE.Group();
    const body = mat(color, { roughness: 0.5, metalness: 0.25 });
    g.add(box(5.3, 0.8, 1.95, body, { y: 0.8 }));
    g.add(box(1.8, 0.75, 1.8, glass, { x: 0.75, y: 1.58 }));
    g.add(box(1.7, 0.1, 1.82, body, { x: 0.7, y: 1.98 }));
    // open bed walls
    g.add(box(2.4, 0.45, 0.1, body, { x: -1.4, y: 1.42, z: 0.93 }), box(2.4, 0.45, 0.1, body, { x: -1.4, y: 1.42, z: -0.93 }));
    g.add(box(0.1, 0.45, 1.95, body, { x: -2.6, y: 1.42 }));
    g.add(box(2.3, 0.05, 1.75, mat('#2a2a2a'), { x: -1.4, y: 1.22, cast: false }));
    wheels(g, 0.44, [1.75, -1.75], 0.9);
    lights(g, 2.65, 0.95);
    g.userData.half = 2.65;
    return g;
  },
  van(color) {
    const g = new THREE.Group();
    const body = mat(color, { roughness: 0.5, metalness: 0.2 });
    g.add(box(5, 1.95, 2, body, { y: 1.35 }));
    g.add(box(0.06, 0.8, 1.7, glass, { x: 2.51, y: 1.85, cast: false }));
    g.add(box(1.4, 0.6, 2.02, glass, { x: 1.3, y: 1.85, cast: false }));
    wheels(g, 0.4, [1.7, -1.7], 0.92);
    lights(g, 2.5, 0.85);
    g.userData.half = 2.5;
    return g;
  },
  bus() {
    const g = new THREE.Group();
    const white = mat('#f4f3ee', { roughness: 0.5 });
    g.add(box(11, 2.7, 2.55, white, { y: 1.75 }));
    g.add(box(9.6, 0.85, 2.57, glass, { x: -0.4, y: 2.3, cast: false }));
    g.add(box(0.06, 1.3, 2.2, glass, { x: 5.51, y: 2.1, cast: false }));
    g.add(box(11.02, 0.35, 2.58, mat('#0b7a3e'), { y: 1.05, cast: false }));
    g.add(box(10.6, 0.12, 2.3, mat('#d8d6cf'), { y: 3.15 }));
    const dest = signBoard(1.6, 0.32, [['JANE STN', 70, '#ffb020']], { bg: '#111' }, 0.04);
    dest.rotation.y = Math.PI / 2;
    dest.position.set(5.53, 2.95, 0);
    g.add(dest);
    wheels(g, 0.5, [3.6, -3.4], 1.12);
    lights(g, 5.5, 0.8, 0.9);
    g.userData.half = 5.5;
    return g;
  },
  boxTruck(color = '#f2f2f2') {
    const g = new THREE.Group();
    const cab = mat('#1f4e8c', { roughness: 0.5, metalness: 0.2 });
    g.add(box(2, 1.9, 2.2, cab, { x: 2.6, y: 1.35 }));
    g.add(box(0.06, 0.8, 1.9, glass, { x: 3.61, y: 1.8, cast: false }));
    g.add(box(5.2, 2.7, 2.4, mat(color), { x: -1, y: 1.85 }));
    g.add(box(4.6, 0.6, 2.42, mat('#ff9f1c'), { x: -1, y: 2.2, cast: false }));
    wheels(g, 0.48, [2.6, -0.4, -2.6], 1.05);
    lights(g, 3.6, 0.9, 0.75);
    g.userData.half = 3.6;
    return g;
  },
};

export function makeVehicle(type, color, { ev = false } = {}) {
  return BUILDERS[type](color, ev);
}
/** Back-compat: plain car. */
export const makeCar = (color, opts = {}) => makeVehicle('car', color, opts);

function pickType(R, ev) {
  const r = R();
  if (ev) return r < 0.6 ? 'car' : 'suv';
  if (r < 0.48) return 'car';
  if (r < 0.74) return 'suv';
  if (r < 0.87) return 'pickup';
  return 'van';
}

export function buildCars(world) {
  const { scene, tickers } = world;
  const R = rng(11);

  // The stall nearest the B8 pad always holds a red car
  const B8 = new THREE.Vector2(-40, 30);
  let nearest = null;
  for (const row of STALL_ROWS) {
    for (let k = 0; k < row.count; k++) {
      const d = B8.distanceTo(new THREE.Vector2(row.x0 + STALL_W * (k + 0.5), row.z));
      if (!nearest || d < nearest.d) nearest = { row, k, d };
    }
  }

  // Parked vehicles
  for (const row of STALL_ROWS) {
    for (let k = 0; k < row.count; k++) {
      const forcedRed = nearest.row === row && nearest.k === k;
      const empty = R() < (row.ev ? 0.35 : 0.28);
      const type = pickType(R, row.ev);
      const color = COLORS[Math.floor(R() * COLORS.length)];
      if (empty && !forcedRed) continue;
      const v = forcedRed ? makeVehicle('car', RED) : makeVehicle(type, color, { ev: row.ev });
      const nose = row.z < 0 ? -1 : 1; // nose-in toward the back of the stall
      v.rotation.y = nose > 0 ? -Math.PI / 2 : Math.PI / 2;
      v.position.set(row.x0 + STALL_W * (k + 0.5), 0.1, row.z + nose * (2.6 - v.userData.half));
      v.rotation.y += (R() - 0.5) * 0.06;
      scene.add(v);
    }
  }

  // A vendor delivery truck parked beside the B10 pop-up
  const truck = makeVehicle('boxTruck');
  truck.position.set(2, 0.1, 30);
  truck.rotation.y = Math.PI;
  scene.add(truck);

  // Traffic on the main aisle. Eastbound z=+2.5, westbound z=-2.5.
  const fleet = [
    ['car', COLORS[1], true], ['bus', null, false], ['suv', COLORS[2], true], ['pickup', COLORS[3], false],
    ['car', COLORS[5], true], ['boxTruck', '#f2f2f2', false], ['van', COLORS[8], true], ['suv', COLORS[6], false],
  ];
  const SPEED = { car: 7, suv: 6.6, pickup: 6.4, van: 6, bus: 4.6, boxTruck: 5 };
  const movers = fleet.map(([type, color, east], k) => {
    const v = makeVehicle(type, color, { ev: k === 4 });
    v.rotation.y = east ? 0 : Math.PI;
    const lane = fleet.filter((f) => f[2] === east);
    const idx = lane.findIndex((f) => f === fleet[k]);
    v.position.set(-95 + (idx / lane.length) * 190 + (east ? 0 : 20), 0.1, east ? 2.5 : -2.5);
    v.userData = { ...v.userData, east, speed: SPEED[type] };
    scene.add(v);
    return v;
  });
  world.movers = movers;

  const gapAhead = (v) => {
    let best = Infinity;
    for (const o of movers) {
      if (o === v || o.userData.east !== v.userData.east) continue;
      let d = (o.position.x - v.position.x) * (v.userData.east ? 1 : -1);
      if (d < 0) d += 190;
      d -= v.userData.half + o.userData.half;
      if (d < best) best = d;
    }
    return best;
  };

  tickers.push((t, dt) => {
    for (const v of movers) {
      const d = v.userData;
      const dir = d.east ? 1 : -1;
      const front = v.position.x + dir * d.half;
      let speed = d.speed;
      const scale = (dist, stopAt, range) => Math.max(0, Math.min(1, (dist - stopAt) / range));

      // keep distance from the vehicle ahead
      speed *= scale(gapAhead(v), 2.5, 6);
      // ease off at gates if the arm isn't up yet
      if (d.east && world.gates) {
        for (const gate of world.gates) {
          const dx = gate.x - front;
          if (dx > -0.5 && dx < 6 && gate.openness() < 0.8) speed *= scale(dx, 0.5, 4);
        }
      }
      // yield to pedestrians on crosswalks
      for (const cw of world.crosswalks || []) {
        const dist = (cw.x - front) * dir - cw.halfWidth;
        if (dist > -0.3 && dist < 9 && cw.occupied()) speed *= scale(dist, 0.6, 6);
      }

      v.position.x += dir * speed * dt;
      if (v.position.x > 95) v.position.x -= 190;
      if (v.position.x < -95) v.position.x += 190;
    }
  });
}
