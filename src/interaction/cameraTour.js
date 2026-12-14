import * as THREE from 'three';

// Zone overview shots: [camera position], [look-at target]
export const ZONE_VIEWS = {
  overview: { pos: [-2, 78, 92], target: [-12, 0, 2] },
  aerial: { pos: [-140, 120, 150], target: [0, 0, 0] },
  intro: { pos: [-34, 26, 36], target: [-48, 0, -4] },
  section: { pos: [-4, 26, 36], target: [-10, 0, -3] },
  projects: { pos: [-4, 66, 74], target: [-6, 0, 6] },
  conclusion: { pos: [34, 14, 22], target: [50, 2, 2] },
};

const ease = (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);

export function createCameraRig(world) {
  const { camera, controls, tickers } = world;
  let tween = null;

  function flyTo(pos, target, duration = 1.6) {
    const p = pos instanceof THREE.Vector3 ? pos : new THREE.Vector3(...pos);
    const tg = target instanceof THREE.Vector3 ? target : new THREE.Vector3(...target);
    tween = {
      fromP: camera.position.clone(),
      fromT: controls.target.clone(),
      toP: p,
      toT: tg,
      t: 0,
      dur: duration,
    };
    controls.enabled = false;
  }

  tickers.push((_, dt) => {
    if (!tween) return;
    tween.t = Math.min(1, tween.t + dt / tween.dur);
    const k = ease(tween.t);
    camera.position.lerpVectors(tween.fromP, tween.toP, k);
    // arc slightly upward mid-flight for a nicer sweep
    camera.position.y += Math.sin(Math.PI * k) * 6;
    controls.target.lerpVectors(tween.fromT, tween.toT, k);
    if (tween.t >= 1) {
      tween = null;
      controls.enabled = true;
    }
  });

  return {
    flyTo,
    flyToZone: (zone, d) => {
      const v = ZONE_VIEWS[zone];
      flyTo(v.pos, v.target, d);
    },
    busy: () => !!tween,
  };
}
