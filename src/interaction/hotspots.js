import * as THREE from 'three';
import { PANEL_BY_ID } from '../content.js';

export const ZONE_COLORS = {
  intro: '#ffd23f',
  section: '#7ce0ff',
  B8: '#c77dff',
  B10: '#ff9f1c',
  B13: '#39d98a',
  B14: '#4f9dff',
  conclusion: '#ff8a65',
};

export function colorFor(h) {
  return ZONE_COLORS[h.team || h.zone] || '#ffffff';
}

function badgeTexture(text, color, done) {
  const c = document.createElement('canvas');
  c.width = c.height = 128;
  const g = c.getContext('2d');
  g.beginPath();
  g.arc(64, 64, 56, 0, Math.PI * 2);
  g.fillStyle = done ? '#ffffff' : color;
  g.fill();
  g.lineWidth = 8;
  g.strokeStyle = done ? color : '#ffffff';
  g.stroke();
  g.fillStyle = done ? color : '#0d2018';
  g.textAlign = 'center';
  g.textBaseline = 'middle';
  g.font = `800 ${text.length > 2 ? 38 : 58}px Inter, Arial, sans-serif`;
  g.fillText(done ? '✓' : text, 64, 68);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
}

export function createHotspots(world) {
  const { scene, camera, renderer, tickers } = world;
  const entries = new Map(); // id -> { h, object, beacon, sprite, ring, anchor, cam, opts }
  const pickables = [];
  const listeners = { select: [], hover: [] };
  let hovered = null;

  function register(id, object, anchor, opts = {}) {
    const h = PANEL_BY_ID[id];
    if (!h) throw new Error(`Unknown panel ${id}`);
    const color = colorFor(h);
    const badgeText = h.team || { intro: '1', section: '2', conclusion: '4' }[h.zone];

    const beacon = new THREE.Group();
    beacon.position.copy(anchor);
    const gem = new THREE.Mesh(
      new THREE.OctahedronGeometry(0.45, 0),
      new THREE.MeshStandardMaterial({ color, emissive: color, emissiveIntensity: 0.8, flatShading: true })
    );
    gem.position.y = -0.9;
    beacon.add(gem);
    const sprite = new THREE.Sprite(new THREE.SpriteMaterial({ map: badgeTexture(badgeText, color, false), depthTest: false }));
    sprite.scale.setScalar(1.2);
    sprite.position.y = 0.4;
    sprite.renderOrder = 10;
    beacon.add(sprite);
    scene.add(beacon);

    const ring = new THREE.Mesh(
      new THREE.RingGeometry(1.6, 2.0, 48),
      new THREE.MeshBasicMaterial({ color, transparent: true, opacity: 0.35, side: THREE.DoubleSide, depthWrite: false })
    );
    ring.rotation.x = -Math.PI / 2;
    ring.position.set(anchor.x, 0.35, anchor.z);
    scene.add(ring);

    const e = { id, h, object, badgeText, beacon, gem, sprite, ring, anchor: anchor.clone(), cam: opts.cam || [0, 6, 14], opts, color, visited: false };
    entries.set(id, e);

    const tag = (o) => {
      o.traverse((c) => {
        if (c.isMesh || c.isSprite) {
          c.userData.hotspotId = id;
          pickables.push(c);
        }
      });
    };
    (Array.isArray(object) ? object : [object]).forEach(tag);
    tag(beacon);
    return e;
  }

  function view(id) {
    const e = entries.get(id);
    const target = new THREE.Vector3(e.anchor.x, Math.max(1.2, e.anchor.y * 0.42), e.anchor.z);
    const pos = target.clone().add(new THREE.Vector3(...e.cam).multiplyScalar(1.55));
    return { pos, target };
  }

  function markVisited(id) {
    const e = entries.get(id);
    if (!e || e.visited) return;
    e.visited = true;
    e.sprite.material.map = badgeTexture(e.badgeText, e.color, true);
    e.sprite.material.needsUpdate = true;
  }

  // ── Pointer handling ──
  const ray = new THREE.Raycaster();
  const ndc = new THREE.Vector2();
  let downAt = null;
  const el = renderer.domElement;

  function pick(ev) {
    const r = el.getBoundingClientRect();
    ndc.set(((ev.clientX - r.left) / r.width) * 2 - 1, -((ev.clientY - r.top) / r.height) * 2 + 1);
    ray.setFromCamera(ndc, camera);
    const hit = ray.intersectObjects(pickables, false)[0];
    return hit ? hit.object.userData.hotspotId : null;
  }

  el.addEventListener('pointermove', (ev) => {
    if (ev.pointerType === 'touch') return;
    const id = pick(ev);
    if (id !== hovered) {
      hovered = id;
      el.style.cursor = id ? 'pointer' : '';
      listeners.hover.forEach((f) => f(id ? entries.get(id) : null, ev));
    } else if (id) {
      listeners.hover.forEach((f) => f(entries.get(id), ev));
    }
  });
  el.addEventListener('pointerleave', () => {
    hovered = null;
    listeners.hover.forEach((f) => f(null));
  });
  el.addEventListener('pointerdown', (ev) => (downAt = [ev.clientX, ev.clientY]));
  el.addEventListener('pointerup', (ev) => {
    if (!downAt) return;
    const moved = Math.hypot(ev.clientX - downAt[0], ev.clientY - downAt[1]);
    downAt = null;
    if (moved > 6) return;
    const id = pick(ev);
    if (id) select(id);
  });

  function select(id) {
    listeners.select.forEach((f) => f(id));
  }

  let activeId = null;
  tickers.push((t) => {
    for (const e of entries.values()) {
      const on = e.id === hovered || e.id === activeId;
      const bob = Math.sin(t * 2 + e.anchor.x) * 0.15;
      e.beacon.position.y = e.anchor.y + bob;
      e.gem.rotation.y = t * 1.2;
      const s = on ? 1.35 : 1;
      e.beacon.scale.lerp(new THREE.Vector3(s, s, s), 0.2);
      const pulse = (Math.sin(t * 2.5 + e.anchor.z) + 1) / 2;
      e.ring.material.opacity = on ? 0.75 : e.visited ? 0.15 : 0.2 + pulse * 0.25;
      e.ring.scale.setScalar(on ? 1.15 : 1 + pulse * 0.08);
    }
  });

  return {
    register,
    view,
    select,
    markVisited,
    setActive: (id) => (activeId = id),
    get: (id) => entries.get(id),
    entries,
    on: (evt, f) => listeners[evt].push(f),
  };
}
