import * as THREE from 'three';
import { mat, box, mesh } from './helpers.js';

export const SHIRTS = ['#2c7fb8', '#c8302c', '#2f7d5b', '#6b2f7d', '#e0a526', '#ff7a1a', '#3b8fd1', '#d94f8a', '#5c6166', '#f2f2f2'];
export const PANTS = ['#2b3340', '#3d4a5c', '#1f1f24', '#6b5a45', '#47506b'];
export const SKINS = ['#f1c9a5', '#e0b48c', '#c68e63', '#a0673f', '#7a4a2a', '#5a3520'];

const headGeo = new THREE.SphereGeometry(0.17, 12, 10);
const torsoGeo = new THREE.CapsuleGeometry(0.2, 0.42, 4, 8);
const legGeo = new THREE.BoxGeometry(0.14, 0.78, 0.16);
legGeo.translate(0, -0.39, 0); // pivot at the hip

let seed = 1;
const pick = (arr) => arr[(seed = (seed * 16807) % 2147483647) % arr.length];

/**
 * Simple low-poly person, facing +z. Origin at the feet.
 * userData.legs can be swung for walking; userData.setWalk(phase) does it.
 */
export function makePerson({ shirt = pick(SHIRTS), pants = pick(PANTS), skin = pick(SKINS), seated = false } = {}) {
  const g = new THREE.Group();
  const hipY = seated ? 0.5 : 0.8;
  const legs = [-0.09, 0.09].map((x) => {
    const l = mesh(legGeo, mat(pants), { x, y: hipY });
    if (seated) l.rotation.x = -Math.PI / 2;
    g.add(l);
    return l;
  });
  g.add(mesh(torsoGeo, mat(shirt), { y: hipY + 0.38 }));
  g.add(mesh(headGeo, mat(skin), { y: hipY + 0.86 }));
  // simple arms
  for (const x of [-0.27, 0.27]) g.add(box(0.1, 0.55, 0.12, mat(shirt), { x, y: hipY + 0.32 }));
  g.userData.legs = legs;
  g.userData.setWalk = (phase) => {
    legs[0].rotation.x = Math.sin(phase) * 0.5;
    legs[1].rotation.x = -Math.sin(phase) * 0.5;
  };
  return g;
}
