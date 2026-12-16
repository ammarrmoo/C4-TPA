import * as THREE from 'three';
import { mat, box, cyl, mesh, signBoard, textTexture, groundDecal } from './helpers.js';
import { SDGS } from '../content.js';

const GREEN = '#0b7a3e';
const pole = () => mat('#5c6166', { metalness: 0.5, roughness: 0.4 });

/** Barrier gate with auto-lifting arm. */
function makeGate(world, x, booth = true, label = 'TICKETS') {
  const g = new THREE.Group();
  if (booth) {
    const b = new THREE.Group();
    b.add(box(2.4, 2.6, 2.4, mat('#f3f1ea'), { y: 1.3 }));
    b.add(box(2.42, 1.0, 2.42, mat('#9fd3e6', { roughness: 0.1, metalness: 0.3 }), { y: 1.75, cast: false }));
    b.add(box(3.0, 0.3, 3.0, mat(GREEN), { y: 2.75 }));
    const s = signBoard(2.2, 0.5, [[label, 70]], { bg: GREEN });
    s.position.set(0, 3.2, 0);
    b.add(s);
    b.position.set(x + 1, 0.1, 8.6);
    g.add(b);
  }
  g.add(box(0.5, 1.2, 0.5, mat('#e8c21e'), { x, y: 0.7, z: 6 }));
  const pivot = new THREE.Group();
  pivot.position.set(x, 1.15, 5.8);
  const stripes = textTexture([[' ', 10]], { w: 256, h: 16, bg: '#ffffff' });
  {
    const c = stripes.image.getContext('2d');
    c.fillStyle = '#d32f2f';
    for (let i = 0; i < 256; i += 32) c.fillRect(i, 0, 16, 16);
    stripes.needsUpdate = true;
  }
  const arm = mesh(new THREE.BoxGeometry(0.14, 0.14, 5.4), new THREE.MeshStandardMaterial({ map: stripes }), { z: -2.7 });
  pivot.add(arm);
  g.add(pivot);
  world.scene.add(g);

  let open = 0;
  let forced = 0;
  const gate = {
    x,
    group: g,
    openness: () => open,
    force: (secs = 6) => (forced = secs),
  };
  world.tickers.push((t, dt) => {
    forced = Math.max(0, forced - dt);
    let want = forced > 0 ? 1 : 0;
    for (const car of world.movers || []) {
      if (!car.userData.east) continue;
      const dx = x - car.position.x;
      if (dx > -3.5 && dx < 10) want = 1;
    }
    open += (want - open) * Math.min(1, dt * 3);
    pivot.rotation.x = open * 1.35;
  });
  (world.gates ||= []).push(gate);
  return gate;
}

export function buildLandmarks(world) {
  const { scene, hotspots, tickers } = world;
  const P = pole();

  // ── 1 · Welcome monument at the entrance road ──
  const welcome = new THREE.Group();
  welcome.add(box(7.4, 0.8, 1.4, mat('#b9b5aa'), { y: 0.4 }));
  const ws = signBoard(7, 3, [
    ['WILLARD MOBILITY HUB', 50],
    ['265 Willard Ave · Toronto', 30, '#cdeedb', '500'],
    [' ', 14],
    ['Section B e-Portfolio', 44, '#ffe066'],
    ['C4 3.0 · Fall 2026', 28, '#cdeedb', '500'],
  ], { bg: GREEN }, 0.5);
  ws.position.y = 2.3;
  welcome.add(ws);
  const pBadge = signBoard(1.3, 1.3, [['P', 110]], { bg: '#ffffff', fg: GREEN }, 0.55);
  pBadge.position.set(-3.6, 3.6, 0);
  welcome.add(pBadge);
  welcome.position.set(-64, 0, 10);
  welcome.rotation.y = 0.35;
  scene.add(welcome);

  // ── 2 · Lot directory sign ──
  const dir = new THREE.Group();
  dir.add(cyl(0.1, 0.1, 4.6, P, { x: -1.3, y: 2.3 }), cyl(0.1, 0.1, 4.6, P, { x: 1.3, y: 2.3 }));
  const ds = signBoard(3.2, 3.6, [
    ['LOT DIRECTORY', 46, '#ffe066'],
    [' ', 12],
    ['1  INTRODUCTION', 34],
    ['    Entrance', 26, '#cdeedb', '500'],
    ['2  SECTION ANALYSIS', 34],
    ['    Central plaza', 26, '#cdeedb', '500'],
    ['3  PROJECTS', 34],
    ['    B8 · B10 · B13 · B14', 26, '#cdeedb', '500'],
    ['4  CONCLUSION', 34],
    ['    Exit gate', 26, '#cdeedb', '500'],
  ], { bg: GREEN, border: '#ffffff' });
  ds.position.y = 2.9;
  dir.add(ds);
  dir.position.set(-44, 0.1, -9.5);
  scene.add(dir);

  // ── 3 · Entrance ticket booth (+ gate) ──
  const entry = makeGate(world, -50, true, 'TICKETS');

  // ── 4 · Billboard with SDG tiles ──
  const bb = new THREE.Group();
  bb.add(cyl(0.22, 0.22, 5, P, { x: -4, y: 2.5 }), cyl(0.22, 0.22, 5, P, { x: 4, y: 2.5 }));
  const bs = signBoard(13, 5, [
    ['THE CHALLENGE', 24, '#ffe066'],
    ['Re-imagining how', 38],
    ['Toronto moves', 38],
    [' ', 10],
    ['Choice · Ease · Speed at the mobility hub', 22, '#cdeedb', '500'],
  ], { bg: '#0d3b24', border: '#ffe066' }, 0.3);
  bs.position.y = 7.4;
  bb.add(bs);
  // SDG tiles
  SDGS.forEach((s, i) => {
    const tex = textTexture([[String(s.n), 120, '#ffffff', '800'], ['SDG', 40, '#ffffff', '700']], { w: 256, h: 256, bg: s.color });
    const m = new THREE.MeshStandardMaterial({ map: tex });
    const side = mat(s.color);
    const tile = mesh(new THREE.BoxGeometry(1.6, 1.6, 1.6), [side, side, m, side, m, side], { x: (i - (SDGS.length - 1) / 2) * 2.1, y: 1.1, z: 3.2 });
    tile.userData.bob = i;
    bb.add(tile);
  });
  bb.position.set(-40, 0.3, -25);
  scene.add(bb);
  const tiles = bb.children.filter((c) => c.userData.bob !== undefined);
  tickers.push((t) => tiles.forEach((tile) => (tile.position.y = 1.1 + Math.sin(t * 1.5 + tile.userData.bob) * 0.12)));

  // ── 5 · Info kiosk on the central plaza ──
  const kiosk = new THREE.Group();
  kiosk.add(box(2.4, 3.2, 0.5, mat('#1f2a24'), { y: 1.9 }));
  const ks = signBoard(2.1, 2.7, [
    ['HUB MAP', 44, '#ffe066'],
    [' ', 10],
    ['B13  ⚡  ENERGY', 34, '#7cf7b4'],
    ['+', 34],
    ['B14  ♻  MATERIALS', 34, '#9fd3ff'],
    [' ', 10],
    ['= ONE SYSTEM', 36, '#ffffff'],
  ], { bg: '#10261b' }, 0.52);
  ks.position.y = 1.95;
  kiosk.add(ks);
  kiosk.add(box(3, 0.2, 1.2, mat(GREEN), { y: 3.6 }));
  kiosk.position.set(-16, 0.3, -16);
  scene.add(kiosk);

  // ── 6 · Traffic light (Continue / Start / Stop) ──
  const tl = new THREE.Group();
  tl.add(cyl(0.12, 0.15, 4.6, P, { y: 2.3 }));
  tl.add(box(0.9, 2.5, 0.7, mat('#222'), { y: 5.4 }));
  const lampCols = ['#ff3b30', '#ffb020', '#2fe07a'];
  const lamps = lampCols.map((c, i) => {
    const m = new THREE.MeshStandardMaterial({ color: c, emissive: c, emissiveIntensity: 0.1 });
    const l = mesh(new THREE.SphereGeometry(0.28, 16, 12), m, { y: 6.2 - i * 0.78, z: 0.3, cast: false });
    tl.add(l);
    return l;
  });
  const tls = signBoard(3.1, 0.55, [['STOP · START · CONTINUE', 36]], { bg: '#222' });
  tls.position.set(0, 3.6, 0.2);
  tl.add(tls);
  tl.position.set(-5, 0.1, -7);
  scene.add(tl);
  tickers.push((t) => {
    const phase = Math.floor(t / 1.6) % 3;
    lamps.forEach((l, i) => (l.material.emissiveIntensity = i === phase ? 2.2 : 0.08));
  });

  // ── 7 · Journey walk: cones + milestone flags + arrows ──
  const journey = new THREE.Group();
  const coneM = mat('#ff7a1a');
  const stripeM = mat('#ffffff');
  const milestones = ['KICK-OFF', 'RESEARCH', 'OCT 26 · TPA', 'PIVOT', 'BUILD', 'DEC 11 · REPORT'];
  milestones.forEach((label, i) => {
    const x = -28 + i * 6;
    const cone = new THREE.Group();
    cone.add(box(0.9, 0.08, 0.9, mat('#222'), { y: 0.04 }));
    cone.add(mesh(new THREE.ConeGeometry(0.38, 1.1, 14), coneM, { y: 0.6 }));
    cone.add(mesh(new THREE.CylinderGeometry(0.21, 0.27, 0.18, 14), stripeM, { y: 0.66 }));
    cone.position.set(x, 0.13, 9.5);
    journey.add(cone);
    const f = signBoard(2.2, 0.5, [[`${i + 1} · ${label}`, 40]], { bg: i === 2 || i === 3 ? '#c27a12' : GREEN });
    f.position.set(x, 1.75, 9.5);
    journey.add(f);
    journey.add(cyl(0.03, 0.03, 0.4, P, { x, y: 1.35, z: 9.5 }));
    if (i < milestones.length - 1) {
      const arrowTex = textTexture([['➜', 200, '#ffffff', '800']], { bg: null, w: 256, h: 256 });
      journey.add(groundDecal(2.2, 2.2, arrowTex, { x: x + 3, z: 9.5, y: 0.15, opacity: 0.9 }));
    }
  });
  scene.add(journey);

  // ── 8 · "Future Directions" road sign ──
  const fut = new THREE.Group();
  fut.add(cyl(0.1, 0.1, 5, P, { y: 2.5 }));
  const f1 = signBoard(3.6, 1.0, [['FUTURE DIRECTIONS →', 52]], { bg: GREEN, border: '#ffffff' });
  f1.position.set(1.4, 4.4, 0);
  const f2 = signBoard(3.2, 0.8, [['JOINT PILOT  ·  NEXT STEPS', 34]], { bg: '#1c4f8f' });
  f2.position.set(1.2, 3.4, 0);
  const f3 = signBoard(2.6, 0.7, [['HANDOVER TO TPA', 34]], { bg: '#c27a12' });
  f3.position.set(1, 2.55, 0);
  fut.add(f1, f2, f3);
  fut.position.set(6.5, 0.1, 9.5);
  scene.add(fut);

  // One stop per section: clicking any of these objects opens the whole section
  hotspots.register('intro', [welcome, dir, entry.group, bb], new THREE.Vector3(-44, 7.6, -9.5), { cam: [8, 15, 28] });
  hotspots.register('section', [kiosk, tl, journey, fut], new THREE.Vector3(-16, 6.5, -16), { cam: [4, 17, 30] });

  // ── 12 · Exit gate + gantry ──
  const exit = makeGate(world, 50, true, 'EXIT');
  const gantry = new THREE.Group();
  gantry.add(cyl(0.18, 0.18, 6, P, { z: -6.2, y: 3 }), cyl(0.18, 0.18, 6, P, { z: 6.2, y: 3 }));
  gantry.add(box(0.3, 0.3, 12.8, P, { y: 6 }));
  const es = signBoard(7, 1.3, [['THANK YOU · EXIT', 54, '#ffe066'], ['Conclusion & reflection', 28, '#ffffff', '500']], { bg: GREEN }, 0.25);
  es.rotation.y = -Math.PI / 2;
  es.position.set(0, 6.9, 0);
  gantry.add(es);
  gantry.position.set(54, 0.1, 0);
  exit.group.add(gantry);
  hotspots.register('conclusion', exit.group, new THREE.Vector3(51, 11, 3), { cam: [-12, 2, 14], onOpen: () => exit.force(8) });
}
