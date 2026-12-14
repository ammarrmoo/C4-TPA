import * as THREE from 'three';
import { mat, box, mesh, rng } from './helpers.js';
import { STALL_ROWS, STALL_W } from './lot.js';

const COLORS = ['#c8302c', '#f2f2f2', '#1f4e8c', '#222428', '#8a8f94', '#e0a526', '#2f7d5b', '#6b2f7d', '#d9d4c7', '#3b8fd1'];

const wheelGeo = new THREE.CylinderGeometry(0.36, 0.36, 0.28, 14);
wheelGeo.rotateX(Math.PI / 2);
const glass = mat('#1d2a38', { roughness: 0.15, metalness: 0.6 });
const tyre = mat('#1a1a1a', { roughness: 0.9 });
const headM = mat('#fffbe6', { emissive: '#fff2b0', emissiveIntensity: 0.4 });
const tailM = mat('#b31b1b', { emissive: '#ff2a2a', emissiveIntensity: 0.4 });

/** Low-poly car, nose pointing +x. */
export function makeCar(color, { ev = false } = {}) {
  const g = new THREE.Group();
  const body = mat(color, { roughness: 0.45, metalness: 0.3 });
  g.add(box(4.2, 0.7, 1.85, body, { y: 0.62 }));
  g.add(box(2.3, 0.62, 1.65, glass, { x: -0.2, y: 1.27 }));
  g.add(box(2.1, 0.08, 1.6, body, { x: -0.25, y: 1.6 }));
  for (const [x, z] of [[1.35, 0.85], [1.35, -0.85], [-1.35, 0.85], [-1.35, -0.85]]) {
    g.add(mesh(wheelGeo, tyre, { x, y: 0.36, z }));
  }
  g.add(box(0.06, 0.18, 0.4, headM, { x: 2.11, y: 0.72, z: 0.6, cast: false }));
  g.add(box(0.06, 0.18, 0.4, headM, { x: 2.11, y: 0.72, z: -0.6, cast: false }));
  g.add(box(0.06, 0.16, 0.45, tailM, { x: -2.11, y: 0.75, z: 0.6, cast: false }));
  g.add(box(0.06, 0.16, 0.45, tailM, { x: -2.11, y: 0.75, z: -0.6, cast: false }));
  if (ev) {
    // small green EV badge / charge port light
    g.add(box(0.3, 0.2, 0.05, mat('#39d98a', { emissive: '#39d98a', emissiveIntensity: 1 }), { x: 1.5, y: 0.8, z: 0.94, cast: false }));
  }
  return g;
}

export function buildCars(world) {
  const { scene, tickers } = world;
  const R = rng(11);

  // Parked cars
  for (const row of STALL_ROWS) {
    for (let k = 0; k < row.count; k++) {
      if (R() < (row.ev ? 0.35 : 0.28)) continue; // empty stall
      const car = makeCar(COLORS[Math.floor(R() * COLORS.length)], { ev: row.ev });
      const nose = row.z < 0 ? -1 : 1; // nose-in toward the back of the stall
      car.rotation.y = nose > 0 ? -Math.PI / 2 : Math.PI / 2;
      car.position.set(row.x0 + STALL_W * (k + 0.5), 0.1, row.z + nose * 0.4);
      car.rotation.y += (R() - 0.5) * 0.06;
      scene.add(car);
    }
  }

  // Moving cars on the main aisle. Eastbound z=+2.5, westbound z=-2.5.
  const movers = [];
  const SPAN = 190; // -95 .. 95
  for (let k = 0; k < 6; k++) {
    const east = k % 2 === 0;
    const car = makeCar(COLORS[(k * 3) % COLORS.length], { ev: k === 2 });
    car.rotation.y = east ? 0 : Math.PI;
    car.position.set(-95 + (k / 6) * SPAN, 0.1, east ? 2.5 : -2.5);
    car.userData = { east, speed: 6 + (k % 3) * 1.2, wait: 0 };
    scene.add(car);
    movers.push(car);
  }
  world.movers = movers;

  tickers.push((t, dt) => {
    for (const car of movers) {
      const d = car.userData;
      let v = d.speed;
      // ease off near gates if arm isn't up yet
      if (d.east && world.gates) {
        for (const gate of world.gates) {
          const dx = gate.x - car.position.x;
          if (dx > 0 && dx < 6 && gate.openness() < 0.8) v *= Math.max(0, (dx - 2.5) / 3.5);
        }
      }
      car.position.x += (d.east ? 1 : -1) * v * dt;
      if (car.position.x > 95) car.position.x = -95;
      if (car.position.x < -95) car.position.x = 95;
    }
  });
}
