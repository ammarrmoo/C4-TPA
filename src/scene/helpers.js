import * as THREE from 'three';

const matCache = new Map();

/** Cached standard material by colour + options. */
export function mat(color, opts = {}) {
  const key = color + JSON.stringify(opts);
  if (!matCache.has(key)) {
    matCache.set(key, new THREE.MeshStandardMaterial({ color, roughness: 0.75, metalness: 0.05, ...opts }));
  }
  return matCache.get(key);
}

/** Mesh helper with shadows on. */
export function mesh(geometry, material, { x = 0, y = 0, z = 0, cast = true, receive = true } = {}) {
  const m = new THREE.Mesh(geometry, material);
  m.position.set(x, y, z);
  m.castShadow = cast;
  m.receiveShadow = receive;
  return m;
}

export function box(w, h, d, material, pos = {}) {
  return mesh(new THREE.BoxGeometry(w, h, d), material, pos);
}

export function cyl(rt, rb, h, material, pos = {}, seg = 12) {
  return mesh(new THREE.CylinderGeometry(rt, rb, h, seg), material, pos);
}

/**
 * Draw lines of text onto a canvas texture.
 * lines: array of [text, sizePx, colour?, weight?]
 */
export function textTexture(lines, { w = 512, h = 256, bg = '#0b7a3e', fg = '#ffffff', border = null, pad = 24, scale = 1 } = {}) {
  const c = document.createElement('canvas');
  c.width = w;
  c.height = h;
  const g = c.getContext('2d');
  if (bg) {
    g.fillStyle = bg;
    g.fillRect(0, 0, w, h);
  }
  if (border) {
    g.strokeStyle = border;
    g.lineWidth = 10 * scale;
    g.strokeRect(5, 5, w - 10, h - 10);
  }
  // sizes are authored for a 512px-wide canvas; signBoard passes scale for hi-res
  const fontFor = (size, weight) => `${weight} ${size}px "Inter", "Helvetica Neue", Arial, sans-serif`;
  // shrink any line that would overflow, instead of truncating
  const fitted = lines.map(([text, size, color = fg, weight = '700']) => {
    let s = size * scale;
    g.font = fontFor(s, weight);
    const max = w - pad * scale * 2;
    const width = g.measureText(text).width;
    if (width > max) s *= max / width;
    return { text, s, color, weight, slot: size * scale };
  });
  const total = fitted.reduce((sum, l) => sum + l.slot * 1.25, 0);
  let y = (h - total) / 2;
  g.textAlign = 'center';
  g.textBaseline = 'middle';
  for (const l of fitted) {
    g.font = fontFor(l.s, l.weight);
    g.fillStyle = l.color;
    g.fillText(l.text, w / 2, y + (l.slot * 1.25) / 2);
    y += l.slot * 1.25;
  }
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 8;
  return tex;
}

/** A sign board: box with text on front and back faces. */
export function signBoard(w, h, lines, texOpts = {}, depth = 0.15) {
  const ratio = w / h;
  const tw = 1024;
  const th = Math.min(2048, Math.round(tw / ratio));
  const tex = textTexture(lines, { w: tw, h: th, scale: tw / 512, ...texOpts });
  const face = new THREE.MeshStandardMaterial({ map: tex, roughness: 0.6 });
  const edge = mat('#2b2f33');
  const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, depth), [edge, edge, edge, edge, face, face]);
  m.castShadow = true;
  return m;
}

/** Flat decal lying on the ground. */
export function groundDecal(w, d, texture, { x = 0, z = 0, y = 0.03, rot = 0, opacity = 1 } = {}) {
  const m = new THREE.Mesh(
    new THREE.PlaneGeometry(w, d),
    new THREE.MeshStandardMaterial({ map: texture, transparent: true, opacity, roughness: 0.9, depthWrite: false })
  );
  m.rotation.x = -Math.PI / 2;
  m.rotation.z = rot;
  m.position.set(x, y, z);
  m.receiveShadow = true;
  return m;
}

/** Seeded random so the lot looks the same on every visit. */
export function rng(seed = 7) {
  let s = seed;
  return () => {
    s = (s * 16807) % 2147483647;
    return (s - 1) / 2147483646;
  };
}
