import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import './styles.css';

import { TEAM, ZONES, PANELS, PANEL_BY_ID } from './content.js';
import { buildLot } from './scene/lot.js';
import { buildCars } from './scene/cars.js';
import { buildLandmarks } from './scene/landmarks.js';
import { buildB13 } from './scene/b13Zone.js';
import { buildB14 } from './scene/b14Zone.js';
import { buildPlaceholders } from './scene/placeholderZones.js';
import { buildB10 } from './scene/b10Zone.js';
import { buildPedestrians } from './scene/pedestrians.js';
import { createHotspots, colorFor } from './interaction/hotspots.js';
import { createCameraRig, ZONE_VIEWS } from './interaction/cameraTour.js';
import { renderPanel, headerFor, tocBlock } from './ui/render.js';

// ───────────────────────── Renderer / scene ─────────────────────────
const container = document.getElementById('scene');
const renderer = new THREE.WebGLRenderer({ antialias: true });
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
renderer.setSize(window.innerWidth, window.innerHeight);
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 1.05;
container.appendChild(renderer.domElement);

const scene = new THREE.Scene();
scene.background = new THREE.Color('#cfe6f2');
scene.fog = new THREE.Fog('#cfe6f2', 140, 320);

const camera = new THREE.PerspectiveCamera(45, window.innerWidth / window.innerHeight, 0.5, 600);
camera.position.set(...ZONE_VIEWS.aerial.pos);

const controls = new OrbitControls(camera, renderer.domElement);
controls.target.set(0, 0, 0);
controls.enableDamping = true;
controls.dampingFactor = 0.08;
controls.maxPolarAngle = 1.38;
controls.minDistance = 6;
controls.maxDistance = 200;
controls.screenSpacePanning = false;

// Lights
scene.add(new THREE.HemisphereLight('#e6f4ff', '#6d8a52', 1.1));
const sun = new THREE.DirectionalLight('#fff4e0', 2.2);
sun.position.set(-50, 80, 40);
sun.castShadow = true;
sun.shadow.mapSize.set(4096, 4096);
Object.assign(sun.shadow.camera, { left: -80, right: 80, top: 60, bottom: -60, near: 10, far: 220 });
sun.shadow.bias = -0.0005;
sun.shadow.normalBias = 0.03;
scene.add(sun);

// Shared world object passed to builders
const world = { scene, camera, renderer, controls, tickers: [] };
world.hotspots = createHotspots(world);
const rig = createCameraRig(world);

buildLot(world);
buildCars(world);
buildLandmarks(world);
buildB13(world);
buildB14(world);
buildB10(world);
buildPlaceholders(world);
buildPedestrians(world);

// ───────────────────────── UI ─────────────────────────
const $ = (id) => document.getElementById(id);
const ORDER = PANELS.map((p) => p.id);
const visited = new Set();
let current = null;

// Landing (rubric 1)
$('landing-title').textContent = TEAM.portfolioTitle;

// Menu (rubric 2 · always-visible TOC): the 4 sections, with the teams under Projects
const menuRow = (p, label) =>
  `<li data-li="${p.id}"><button data-goto="${p.id}"><span class="dot" style="background:${colorFor(p)}"></span>${label}<span class="tick">✓</span></button></li>`;
$('menu').innerHTML = ZONES.map((z, i) => {
  const panels = PANELS.filter((p) => p.zone === z.id);
  if (z.id === 'projects') {
    return `<div class="zone"><button class="zone-btn" data-zone="projects"><span class="zone-n">${i + 1}</span>${z.label}</button>
      <ul>${panels.map((p) => menuRow(p, p.title)).join('')}</ul></div>`;
  }
  const p = panels[0];
  return `<div class="zone" data-li="${p.id}"><button class="zone-btn" data-goto="${p.id}"><span class="zone-n">${i + 1}</span>${z.label}<span class="tick">✓</span></button></div>`;
}).join('');

function scrollToItem(elId) {
  const el = document.getElementById(elId);
  if (el) $('p-body').scrollTo({ top: el.offsetTop - $('p-body').offsetTop - 8, behavior: 'smooth' });
}

document.addEventListener('click', (e) => {
  const jump = e.target.closest('[data-jump]');
  if (jump) return scrollToItem(jump.dataset.jump);
  const go = e.target.closest('[data-goto]');
  if (go) {
    e.preventDefault();
    if (!$('textview').hidden) closeTextView();
    if (go.dataset.goto !== current) open(go.dataset.goto);
    if (go.dataset.item) setTimeout(() => scrollToItem(`pi-${go.dataset.item}`), 50);
    return;
  }
  const zone = e.target.closest('[data-zone]');
  if (zone) {
    closePanel();
    rig.flyToZone(zone.dataset.zone);
  }
});

$('menu-toggle').addEventListener('click', () => {
  const c = $('hud').classList.toggle('collapsed');
  $('menu-toggle').setAttribute('aria-expanded', String(!c));
});

// Panel
function open(id, { fly = true } = {}) {
  const h = PANEL_BY_ID[id];
  if (!h) return;
  current = id;
  const head = headerFor(h);
  const panel = $('panel');
  panel.hidden = false;
  panel.style.setProperty('--accent', head.color);
  panel.style.animation = 'none';
  void panel.offsetWidth;
  panel.style.animation = '';
  const zi = ZONES.findIndex((z) => z.id === h.zone);
  $('p-chip').textContent = `Section ${zi + 1}`;
  $('p-where').textContent = ZONES[zi].label;
  $('p-kicker').textContent = h.team ? `Launchpad team ${h.team}` : '';
  $('p-title').textContent = head.title;
  $('p-object').textContent = `In the lot: ${head.object}`;
  $('p-body').innerHTML = renderPanel(h, true);
  $('p-body').scrollTop = 0;
  // the embedded game autofocuses on load, which would scroll the panel; undo that if the reader hasn't scrolled yet
  const openedAt = performance.now();
  $('p-body').querySelector('iframe')?.addEventListener('load', () => {
    if (performance.now() - openedAt < 4000) $('p-body').scrollTop = 0;
  });
  const idx = ORDER.indexOf(id);
  $('p-count').textContent = `${idx + 1} / ${ORDER.length}`;
  $('p-prev').disabled = idx === 0;
  $('p-next').textContent = idx === ORDER.length - 1 ? 'Finish ✓' : 'Next ▶';

  world.hotspots.setActive(id);
  world.hotspots.get(id)?.opts.onOpen?.();
  $('tooltip').hidden = true;
  world.hotspots.markVisited(id);
  visited.add(id);
  updateProgress();
  document.querySelectorAll('[data-li]').forEach((li) => {
    li.classList.toggle('visited', visited.has(li.dataset.li));
    li.querySelector('button').classList.toggle('active', li.dataset.li === id);
  });

  if (fly) {
    const v = world.hotspots.view(id);
    // when the panel covers the right side, nudge the camera so the object sits left of centre
    if (window.innerWidth > 820) {
      const right = new THREE.Vector3().subVectors(v.target, v.pos).cross(new THREE.Vector3(0, 1, 0)).normalize();
      const shift = right.multiplyScalar(v.pos.distanceTo(v.target) * 0.12);
      v.target.add(shift);
      v.pos.add(shift);
    }
    rig.flyTo(v.pos, v.target);
  }
  history.replaceState(null, '', `#${id}`);
  $('help').style.opacity = 0;
}

function closePanel() {
  $('panel').hidden = true;
  $('p-body').innerHTML = ''; // stops embedded game
  world.hotspots.setActive(null);
  current = null;
  history.replaceState(null, '', location.pathname + location.search);
  document.querySelectorAll('[data-li] button.active').forEach((b) => b.classList.remove('active'));
}

function updateProgress() {
  $('progress-fill').style.width = `${(visited.size / ORDER.length) * 100}%`;
  $('progress-text').textContent = `${visited.size}/${ORDER.length} explored`;
}
updateProgress();

$('p-close').addEventListener('click', closePanel);
$('p-prev').addEventListener('click', () => open(ORDER[Math.max(0, ORDER.indexOf(current) - 1)]));
$('p-next').addEventListener('click', () => {
  const i = ORDER.indexOf(current);
  if (i === ORDER.length - 1) {
    closePanel();
    rig.flyToZone('overview', 2.4);
  } else open(ORDER[i + 1]);
});
document.addEventListener('keydown', (e) => {
  if (!$('textview').hidden || !$('landing').hidden) return;
  if (e.key === 'Escape') closePanel();
  if (e.key === 'ArrowRight' && current) $('p-next').click();
  if (e.key === 'ArrowLeft' && current) $('p-prev').click();
});

world.hotspots.on('select', (id) => open(id));

// Tooltip
world.hotspots.on('hover', (e, ev) => {
  const tip = $('tooltip');
  if (!e) return (tip.hidden = true);
  tip.hidden = false;
  tip.innerHTML = `<b>${e.h.title}</b><small>${ZONES.find((z) => z.id === e.h.zone).label} · click to open</small>`;
  if (ev) {
    tip.style.left = ev.clientX + 'px';
    tip.style.top = ev.clientY + 'px';
  }
});

// HUD buttons
$('tour-btn').addEventListener('click', () => open(current ? current : ORDER[0]));
$('overview-btn').addEventListener('click', () => {
  closePanel();
  rig.flyToZone('overview');
});

// Text view
function openTextView() {
  const body = ZONES.map((z, i) => {
    const panels = PANELS.filter((p) => p.zone === z.id)
      .map((p) => {
        const head = headerFor(p);
        const heading = p.team ? `<h2>${head.title}</h2>` : '';
        return `<section class="tv-entry" id="tvp-${p.id}" style="--accent:${head.color}">${heading}${renderPanel(p, false)}</section>`;
      })
      .join('');
    return `<div class="tv-zone">${i + 1}. ${z.label}</div>${panels}`;
  }).join('');
  $('tv-body').innerHTML = `<header><p class="eyebrow">${TEAM.section} · Management e-Portfolio</p><h1>${TEAM.portfolioTitle}</h1>
    <p class="lead">${TEAM.portfolioSubtitle}</p><h3>Contents</h3>${tocBlock(false)}</header>${body}`;
  $('textview').hidden = false;
  $('textview').scrollTop = 0;
}
function closeTextView() {
  $('textview').hidden = true;
}
$('text-btn').addEventListener('click', openTextView);
$('landing-text').addEventListener('click', () => {
  enter(false);
  openTextView();
});
$('tv-close').addEventListener('click', closeTextView);
$('print-btn').addEventListener('click', () => window.print());

// Enter
function enter(flyIn = true) {
  const l = $('landing');
  l.classList.add('leaving');
  setTimeout(() => (l.hidden = true), 600);
  $('hud').hidden = false;
  if (window.innerWidth <= 820) $('hud').classList.add('collapsed');
  const deep = location.hash.slice(1);
  if (PANEL_BY_ID[deep]) open(deep);
  else if (flyIn) rig.flyToZone('intro', 2.8);
}
$('enter-btn').addEventListener('click', () => enter());

// ───────────────────────── Loop ─────────────────────────
const clock = new THREE.Clock();
function frame() {
  const dt = Math.min(clock.getDelta(), 0.05);
  const t = clock.elapsedTime;
  for (const f of world.tickers) f(t, dt);
  // slow idle drift while the landing is up
  if (!$('landing').hidden && !rig.busy()) {
    const a = t * 0.04;
    camera.position.set(Math.cos(a) * 150, 95, Math.sin(a) * 150);
  }
  controls.update();
  renderer.render(scene, camera);
  requestAnimationFrame(frame);
}
frame();
$('enter-btn').disabled = false;
$('enter-btn').innerHTML = '<span class="enter-label">Enter the lot</span><span class="enter-arrow">→</span>';
$('enter-btn').classList.add('ready');

window.addEventListener('resize', () => {
  camera.aspect = window.innerWidth / window.innerHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(window.innerWidth, window.innerHeight);
});
