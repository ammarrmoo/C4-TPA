import * as THREE from 'three';
import { mat, box, cyl, mesh, signBoard, rng } from './helpers.js';
import { makePerson } from './people.js';

const ROAD_HALF = 5; // main aisle spans z -5..5
const CROSSWALK_XS = [-33, 11]; // gaps between stall rows on both sides

function zebra(scene, x) {
  const white = new THREE.MeshBasicMaterial({ color: '#f4f1e8' });
  const geo = new THREE.PlaneGeometry(3, 0.55);
  geo.rotateX(-Math.PI / 2);
  for (let z = -4.4; z <= 4.4; z += 1.1) scene.add(mesh(geo, white, { x, y: 0.12, z, cast: false }));
}

/** A person who walks back and forth between two points, pausing at each end. */
function walker(scene, a, b, { speed = 1.3, pause = [1, 4], R }) {
  const p = makePerson();
  scene.add(p);
  const s = { from: a.clone(), to: b.clone(), t: R(), wait: 0, phase: R() * 6 };
  p.position.copy(s.from).lerp(s.to, s.t);
  const len = a.distanceTo(b);
  return {
    person: p,
    state: s,
    canStart: () => true,
    tick(dt) {
      if (s.wait > 0) {
        s.wait -= dt;
        p.userData.setWalk(0);
        return;
      }
      if (s.t === 0 && !this.canStart()) return;
      s.t = Math.min(1, s.t + (speed * dt) / len);
      p.position.copy(s.from).lerp(s.to, s.t);
      p.rotation.y = Math.atan2(s.to.x - s.from.x, s.to.z - s.from.z);
      s.phase += dt * speed * 6;
      p.userData.setWalk(s.phase);
      if (s.t >= 1) {
        [s.from, s.to] = [s.to, s.from];
        s.t = 0;
        s.wait = pause[0] + R() * (pause[1] - pause[0]);
      }
    },
  };
}

function ideaBoard() {
  const c = document.createElement('canvas');
  c.width = 768;
  c.height = 512;
  const g = c.getContext('2d');
  g.fillStyle = '#ffffff';
  g.fillRect(0, 0, 768, 512);
  g.fillStyle = '#0b7a3e';
  g.font = '800 54px Inter, Arial, sans-serif';
  g.fillText('C4 · Site visit: ideas', 36, 76);
  g.strokeStyle = '#0b7a3e';
  g.lineWidth = 4;
  g.beginPath();
  g.moveTo(36, 96);
  g.lineTo(560, 96);
  g.stroke();
  const notes = [
    ['#ffe066', 'EV wait\ntime?'],
    ['#9fd3ff', 'Solar\ncanopy'],
    ['#ffb3c7', 'Pop-up\ncafé'],
    ['#b8f2c8', 'Which\nbin?'],
    ['#ffd29f', 'Bike Share\nlink'],
    ['#d9c2ff', 'Measure\nfirst!'],
  ];
  notes.forEach(([col, text], i) => {
    const x = 40 + (i % 3) * 240;
    const y = 130 + Math.floor(i / 3) * 180;
    g.save();
    g.translate(x + 95, y + 75);
    g.rotate(((i * 37) % 9) / 100 - 0.04);
    g.fillStyle = 'rgba(0,0,0,0.12)';
    g.fillRect(-88, -68, 186, 150);
    g.fillStyle = col;
    g.fillRect(-95, -75, 186, 150);
    g.fillStyle = '#222';
    g.font = '700 34px Inter, Arial, sans-serif';
    g.textAlign = 'center';
    text.split('\n').forEach((line, li) => g.fillText(line, -2, -10 + li * 40));
    g.restore();
  });
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
}

/** The C4 class on a site visit, gathered round an idea board in the south-east corner. */
function c4Class(world) {
  const { scene, tickers } = world;
  const g = new THREE.Group();
  const R = rng(99);

  // Easel with idea board
  const legM = mat('#7a5534');
  for (const x of [-1.3, 1.3]) {
    const l = box(0.08, 2.6, 0.08, legM, { x, y: 1.3 });
    l.rotation.z = x > 0 ? -0.06 : 0.06;
    g.add(l);
  }
  const boardMat = new THREE.MeshStandardMaterial({ map: ideaBoard(), roughness: 0.6 });
  const edge = mat('#d9d9d9');
  g.add(mesh(new THREE.BoxGeometry(2.7, 1.8, 0.06), [edge, edge, edge, edge, boardMat, edge], { y: 1.75, z: 0.06 }));

  // Instructor beside the board, facing the class
  const prof = makePerson({ shirt: '#0b7a3e' });
  prof.position.set(1.9, 0, 0.6);
  prof.rotation.y = -0.4;
  g.add(prof);

  // Students in a semicircle facing the board
  const students = [];
  for (let i = 0; i < 11; i++) {
    const a = -1.15 + (i / 10) * 2.3;
    const r = i % 2 ? 4.4 : 3.6;
    const p = makePerson();
    p.position.set(Math.sin(a) * r, 0, 1 + Math.cos(a) * r);
    p.rotation.y = Math.atan2(-p.position.x, 1 - p.position.z) + (R() - 0.5) * 0.3;
    if (i % 3 === 0) p.add(box(0.3, 0.4, 0.03, mat('#f4f1e8'), { x: 0.22, y: 1.15, z: 0.22, cast: false })); // clipboard
    g.add(p);
    students.push(p);
  }

  // Light bulbs popping up above a few heads: ideas forming
  const bulbs = [2, 5, 8].map((i, k) => {
    const s = students[i];
    const b = new THREE.Group();
    b.add(mesh(new THREE.SphereGeometry(0.22, 14, 10), new THREE.MeshStandardMaterial({ color: '#fff6c2', emissive: '#ffd23f', emissiveIntensity: 1.6 }), { cast: false }));
    b.add(cyl(0.09, 0.11, 0.14, mat('#9aa3a8'), { y: -0.24, cast: false }, 10));
    b.position.set(s.position.x, 2.4, s.position.z);
    b.userData.k = k;
    g.add(b);
    return b;
  });

  // Sign
  g.add(cyl(0.06, 0.06, 2.4, mat('#5c6166'), { x: -3.2, y: 1.2, z: 0.2 }, 6));
  const sign = signBoard(2.6, 0.7, [['C4 CLASS', 52], ['Site visit · Section B', 28, '#cdeedb', '600']], { bg: '#0b7a3e' });
  sign.position.set(-3.2, 2.5, 0.2);
  g.add(sign);

  g.position.set(50.5, 0.1, 29.5);
  scene.add(g);

  tickers.push((t) => {
    bulbs.forEach((b) => {
      const cycle = (t * 0.35 + b.userData.k / 3) % 1; // grow, glow, fade, repeat
      const s = cycle < 0.15 ? cycle / 0.15 : cycle > 0.85 ? (1 - cycle) / 0.15 : 1;
      b.scale.setScalar(Math.max(0.001, s));
      b.position.y = 2.4 + cycle * 0.5;
    });
    students.forEach((p, i) => (p.rotation.z = Math.sin(t * 0.8 + i) * 0.02));
    prof.rotation.y = -0.4 + Math.sin(t * 0.6) * 0.35;
  });
}

export function buildPedestrians(world) {
  const { scene, tickers } = world;
  const R = rng(23);
  const walkers = [];

  // Crosswalks with people crossing; traffic yields (see cars.js)
  world.crosswalks = CROSSWALK_XS.map((x) => {
    zebra(scene, x);
    const crossers = [-0.6, 0.7].map((dx) =>
      walker(scene, new THREE.Vector3(x + dx, 0.1, -7), new THREE.Vector3(x + dx, 0.1, 7), { speed: 1.4, pause: [3, 9], R })
    );
    // only step off the curb when no vehicle is on or right next to the crossing
    crossers.forEach((w) => {
      w.canStart = () => !(world.movers || []).some((v) => Math.abs(v.position.x - x) < v.userData.half + 3);
      walkers.push(w);
    });
    return {
      x,
      halfWidth: 1.5,
      occupied: () => crossers.some((w) => Math.abs(w.person.position.z) < ROAD_HALF + 0.6 && w.state.wait <= 0),
    };
  });

  // People strolling on plazas and walkways
  const paths = [
    [[-27, -15.5], [-5, -19], 0.3], //  central plaza
    [[-42, -15], [-31, -15], 0.3], //   intro island
    [[16, 21.5], [39, 21.5], 0.3], //   B14 waste plaza
    [[-28, 7.6], [4, 7.6], 0.13], //    journey walk
    [[-62, -19], [-52, -8], 0.1], //    from Jane Station toward the entrance
  ];
  for (const [[ax, az], [bx, bz], y] of paths) {
    walkers.push(walker(scene, new THREE.Vector3(ax, y, az), new THREE.Vector3(bx, y, bz), { speed: 1.1 + R() * 0.4, pause: [0.5, 3], R }));
  }

  // An EV driver waiting by the charging bay
  const driver = makePerson({ shirt: '#39d98a' });
  driver.position.set(44.3, 0.1, -10.5);
  driver.rotation.y = 0.8;
  scene.add(driver);

  c4Class(world);

  tickers.push((t, dt) => walkers.forEach((w) => w.tick(dt)));
}
