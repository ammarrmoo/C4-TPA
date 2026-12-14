import * as THREE from 'three';
import { mat, box, cyl, mesh, signBoard } from './helpers.js';
import { TEAM } from '../content.js';
import { ZONE_COLORS } from '../interaction/hotspots.js';

/**
 * Placeholder project pads for teams whose work hasn't been added to the lot yet.
 * Replace a pad with real objects (like b13Zone.js / b14Zone.js) once the report is in.
 */
function placeholderPad(world, code, x, z) {
  const { scene, tickers, hotspots } = world;
  const color = ZONE_COLORS[code];
  const team = TEAM.teams.find((t) => t.code === code);
  const g = new THREE.Group();

  g.add(box(14, 0.3, 8, mat('#b9b5aa'), { y: 0.15, cast: false }));
  g.add(box(14.2, 0.32, 0.3, mat(color), { y: 0.16, z: 4, cast: false }));
  g.add(box(14.2, 0.32, 0.3, mat(color), { y: 0.16, z: -4, cast: false }));

  // Sign
  const pole = mat('#5c6166', { metalness: 0.5 });
  g.add(cyl(0.1, 0.1, 3.4, pole, { x: -2.4, y: 1.7, z: -2.6 }), cyl(0.1, 0.1, 3.4, pole, { x: 2.4, y: 1.7, z: -2.6 }));
  const s = signBoard(5.6, 2, [
    [code, 70, '#ffffff', '800'],
    [team?.name?.startsWith('TODO') ? 'Project coming soon' : team.name, 30, '#ffffff', '600'],
  ], { bg: '#1d2420', border: color });
  s.position.set(0, 3.2, -2.6);
  g.add(s);

  // Floating "model goes here" placeholder
  const holo = mesh(
    new THREE.IcosahedronGeometry(1.3, 0),
    new THREE.MeshStandardMaterial({ color, emissive: color, emissiveIntensity: 0.5, wireframe: true }),
    { y: 2, z: 1.2, cast: false }
  );
  g.add(holo);
  const plinth = cyl(1.2, 1.4, 0.5, mat('#e9e6de'), { y: 0.55, z: 1.2 });
  g.add(plinth);

  // Cones along the front edge
  const coneM = mat('#ff7a1a');
  for (const cx of [-6, -3.5, 3.5, 6]) g.add(mesh(new THREE.ConeGeometry(0.3, 0.9, 12), coneM, { x: cx, y: 0.75, z: 3.3 }));

  g.position.set(x, 0, z);
  scene.add(g);
  tickers.push((t) => {
    holo.rotation.y = t * 0.6;
    holo.position.y = 2 + Math.sin(t * 1.5) * 0.2;
  });
  hotspots.register(code.toLowerCase(), g, new THREE.Vector3(x, 7.2, z - 1), { cam: [0, 7, 15] });
}

export function buildPlaceholders(world) {
  placeholderPad(world, 'B8', -40, 30);
  placeholderPad(world, 'B10', -16, 30);
}
