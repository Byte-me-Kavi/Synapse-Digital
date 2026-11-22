import * as THREE from "three";

/**
 * Neural dot engine.
 *
 * Renders a field of dots ("neurons") that assemble into a shape, wired to
 * their nearest neighbours ("synapses"). Shapes can be swapped at runtime and
 * the dots burst apart and re-form into the new shape. The cursor pushes dots
 * apart; disturbed dots fire signals that ripple through their neighbours.
 * Optional idle choreography (a wandering "thought" + pulse waves) keeps it
 * alive when nobody is interacting.
 */

export type Pt = { x: number; y: number };
export type Shape = { points: Pt[]; spacing: number; height: number };
export type ShapeSource = (target: number) => Promise<Shape>;

export const WORLD_WIDTH = 4.4;
const PRIMARY = new THREE.Color("#FF3489");
const BLUSH = new THREE.Color("#FF7DB4");
const SAMPLE_W = 360;

/* ───────────────────────── Shape sampling ───────────────────────── */

/** Even, stipple-like sampling of the opaque pixels of a canvas. */
function stipple(canvas: HTMLCanvasElement, target: number): Shape {
  const W = canvas.width;
  const H = canvas.height;
  const data = canvas.getContext("2d", { willReadFrequently: true })!.getImageData(0, 0, W, H).data;

  const candidates: Pt[] = [];
  for (let y = 0; y < H; y++)
    for (let x = 0; x < W; x++)
      if (data[(y * W + x) * 4 + 3] > 140) candidates.push({ x: x + Math.random() - 0.5, y: y + Math.random() - 0.5 });

  for (let i = candidates.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [candidates[i], candidates[j]] = [candidates[j], candidates[i]];
  }

  const minDist = Math.sqrt(candidates.length / target) * 0.92;
  const grid = new Map<string, Pt[]>();
  const accepted: Pt[] = [];
  for (const p of candidates) {
    const cx = Math.floor(p.x / minDist);
    const cy = Math.floor(p.y / minDist);
    let ok = true;
    for (let gx = cx - 1; gx <= cx + 1 && ok; gx++)
      for (let gy = cy - 1; gy <= cy + 1 && ok; gy++)
        for (const q of grid.get(`${gx},${gy}`) ?? [])
          if ((q.x - p.x) ** 2 + (q.y - p.y) ** 2 < minDist * minDist) {
            ok = false;
            break;
          }
    if (!ok) continue;
    accepted.push(p);
    const key = `${cx},${cy}`;
    if (!grid.has(key)) grid.set(key, []);
    grid.get(key)!.push(p);
    if (accepted.length >= target) break;
  }

  const scale = WORLD_WIDTH / W;
  return {
    points: accepted.map((p) => ({ x: (p.x - W / 2) * scale, y: -(p.y - H / 2) * scale })),
    spacing: minDist * scale,
    height: H * scale,
  };
}

/** Shape from an image's alpha channel (e.g. the emblem PNG). */
export function imageShape(src: string): ShapeSource {
  return async (target) => {
    const img = new Image();
    img.src = src;
    await img.decode();
    const canvas = document.createElement("canvas");
    canvas.width = SAMPLE_W;
    canvas.height = Math.round((img.height / img.width) * SAMPLE_W);
    canvas.getContext("2d")!.drawImage(img, 0, 0, canvas.width, canvas.height);
    return stipple(canvas, target);
  };
}

/** Shape drawn with Canvas 2D on a 360 × (360·aspect) canvas. Draw in white. */
export function drawnShape(draw: (ctx: CanvasRenderingContext2D, W: number, H: number) => void, aspect = 0.56): ShapeSource {
  return async (target) => {
    const canvas = document.createElement("canvas");
    canvas.width = SAMPLE_W;
    canvas.height = Math.round(SAMPLE_W * aspect);
    const ctx = canvas.getContext("2d", { willReadFrequently: true })!;
    ctx.fillStyle = ctx.strokeStyle = "#fff";
    ctx.lineCap = "round";
    ctx.lineJoin = "round";
    draw(ctx, canvas.width, canvas.height);
    return stipple(canvas, target);
  };
}

/** Pad a shape to exactly N points (duplicates jittered slightly). */
function padShape(shape: Shape, N: number): Pt[] {
  const pts = shape.points.slice(0, N);
  const base = shape.points.length;
  while (pts.length < N) {
    const p = shape.points[Math.floor(Math.random() * base)];
    pts.push({ x: p.x + (Math.random() - 0.5) * shape.spacing * 0.5, y: p.y + (Math.random() - 0.5) * shape.spacing * 0.5 });
  }
  return pts;
}

function buildNeighbours(points: Pt[], k: number, maxDist: number) {
  const grid = new Map<string, number[]>();
  points.forEach((p, i) => {
    const key = `${Math.floor(p.x / maxDist)},${Math.floor(p.y / maxDist)}`;
    if (!grid.has(key)) grid.set(key, []);
    grid.get(key)!.push(i);
  });
  const neighbours: number[][] = points.map(() => []);
  const pairs = new Set<string>();
  points.forEach((p, i) => {
    const cx = Math.floor(p.x / maxDist);
    const cy = Math.floor(p.y / maxDist);
    const near: { j: number; d: number }[] = [];
    for (let gx = cx - 1; gx <= cx + 1; gx++)
      for (let gy = cy - 1; gy <= cy + 1; gy++)
        for (const j of grid.get(`${gx},${gy}`) ?? []) {
          if (j === i) continue;
          const d = (points[j].x - p.x) ** 2 + (points[j].y - p.y) ** 2;
          if (d < maxDist * maxDist) near.push({ j, d });
        }
    near.sort((a, b) => a.d - b.d);
    for (const { j } of near.slice(0, k)) {
      const key = i < j ? `${i}-${j}` : `${j}-${i}`;
      if (pairs.has(key)) continue;
      pairs.add(key);
      neighbours[i].push(j);
      neighbours[j].push(i);
    }
  });
  const pairList = Array.from(pairs, (s) => s.split("-").map(Number) as [number, number]);
  return { neighbours, pairList };
}

/* ───────────────────────── Shaders ───────────────────────── */

const pointVert = /* glsl */ `
  attribute float aExcite;
  attribute float aSize;
  uniform float uPixelRatio;
  uniform float uScale;
  varying float vExcite;
  varying float vX;
  void main() {
    vec4 mv = modelViewMatrix * vec4(position, 1.0);
    gl_Position = projectionMatrix * mv;
    vExcite = aExcite;
    vX = position.x;
    gl_PointSize = aSize * uScale * uPixelRatio * (1.0 + aExcite * 1.1) * (9.0 / -mv.z);
  }
`;

const pointFrag = /* glsl */ `
  uniform vec3 uBase;
  uniform vec3 uViolet;
  uniform vec3 uPink;
  varying float vExcite;
  varying float vX;
  void main() {
    float d = length(gl_PointCoord - 0.5);
    if (d > 0.5) discard;
    float edge = smoothstep(0.5, 0.32, d);
    vec3 brand = mix(uViolet, uPink, smoothstep(-2.2, 2.2, vX));
    vec3 col = mix(uBase, brand, clamp(vExcite * 1.4, 0.0, 1.0));
    gl_FragColor = vec4(col, edge);
  }
`;

const lineVert = /* glsl */ `
  attribute float aAlpha;
  varying float vAlpha;
  varying float vX;
  void main() {
    vAlpha = aAlpha;
    vX = position.x;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

const lineFrag = /* glsl */ `
  uniform vec3 uViolet;
  uniform vec3 uPink;
  uniform float uOpacity;
  varying float vAlpha;
  varying float vX;
  void main() {
    vec3 col = mix(uViolet, uPink, smoothstep(-2.2, 2.2, vX));
    gl_FragColor = vec4(col, vAlpha * uOpacity);
  }
`;

/* ───────────────────────── Scene ───────────────────────── */

export interface NeuralOptions {
  shapes: ShapeSource[];
  /** Dot count on desktop / small screens */
  count?: { desktop: number; mobile: number };
  initialShape?: number;
  /** Seconds before dots begin assembling */
  startDelay?: number;
  /** Wandering "thought" + pulse waves when nobody interacts */
  idle?: boolean;
  /** Breathing room around the shape (1 = edge to edge) */
  fit?: number;
  onFirstInteraction?: () => void;
}

export interface NeuralController {
  setShape: (index: number) => void;
  dispose: () => void;
}

export async function createNeuralScene(wrap: HTMLElement, opts: NeuralOptions): Promise<NeuralController | null> {
  const { shapes, count = { desktop: 2600, mobile: 1300 }, initialShape = 0, startDelay = 0, idle = true, fit = 1.06 } = opts;

  const isSmall = window.matchMedia("(max-width: 768px)").matches;
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const target = isSmall ? count.mobile : count.desktop;

  const sampled = await Promise.all(shapes.map((s) => s(target)));
  if (sampled.some((s) => s.points.length === 0)) return null;

  let renderer: THREE.WebGLRenderer;
  try {
    renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: "high-performance" });
  } catch {
    return null;
  }
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  renderer.setPixelRatio(dpr);
  renderer.setClearColor(0x000000, 0);
  Object.assign(renderer.domElement.style, { width: "100%", height: "100%", display: "block" });
  wrap.appendChild(renderer.domElement);

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(32, 1, 0.1, 100);
  const group = new THREE.Group();
  scene.add(group);

  // Shapes → equal-length target sets + their synapse wiring
  const N = Math.max(...sampled.map((s) => s.points.length));
  const shapeData = sampled.map((s) => {
    const pts = padShape(s, N);
    return { pts, spacing: s.spacing, ...buildNeighbours(pts, 3, s.spacing * 2.6) };
  });
  const maxHeight = Math.max(...sampled.map((s) => s.height));
  const maxP = Math.max(...shapeData.map((s) => s.pairList.length));

  let cur = Math.min(initialShape, shapes.length - 1);
  let neighbours = shapeData[cur].neighbours;
  let pairList = shapeData[cur].pairList;
  let spacing = shapeData[cur].spacing;

  // Simulation state
  const tx = new Float32Array(N), ty = new Float32Array(N), tz = new Float32Array(N);
  const pos = new Float32Array(N * 3);
  const vel = new Float32Array(N * 3);
  const excite = new Float32Array(N);
  const size = new Float32Array(N);
  const seed = new Float32Array(N);
  const lastFire = new Float32Array(N).fill(-10);

  const loadTargets = (k: number) => {
    const pts = shapeData[k].pts;
    for (let i = 0; i < N; i++) {
      tx[i] = pts[i].x;
      ty[i] = pts[i].y;
    }
  };
  loadTargets(cur);

  for (let i = 0; i < N; i++) {
    seed[i] = Math.random();
    tz[i] = (seed[i] - 0.5) * 0.12;
    size[i] = 0.75 + Math.random() * 0.55;
    const r = 3 + Math.random() * 3;
    const th = Math.random() * Math.PI * 2;
    const ph = Math.acos(2 * Math.random() - 1);
    pos[i * 3] = reduceMotion ? tx[i] : r * Math.sin(ph) * Math.cos(th);
    pos[i * 3 + 1] = reduceMotion ? ty[i] : r * Math.sin(ph) * Math.sin(th);
    pos[i * 3 + 2] = reduceMotion ? tz[i] : r * Math.cos(ph);
  }

  // Points
  const pGeo = new THREE.BufferGeometry();
  const pPos = new THREE.BufferAttribute(pos, 3).setUsage(THREE.DynamicDrawUsage);
  const pExc = new THREE.BufferAttribute(excite, 1).setUsage(THREE.DynamicDrawUsage);
  pGeo.setAttribute("position", pPos);
  pGeo.setAttribute("aExcite", pExc);
  pGeo.setAttribute("aSize", new THREE.BufferAttribute(size, 1));
  const pMat = new THREE.ShaderMaterial({
    vertexShader: pointVert,
    fragmentShader: pointFrag,
    transparent: true,
    depthWrite: false,
    uniforms: {
      uBase: { value: new THREE.Color("#ffffff") },
      uViolet: { value: PRIMARY },
      uPink: { value: BLUSH },
      uPixelRatio: { value: dpr },
      uScale: { value: 3.2 },
    },
  });
  const points = new THREE.Points(pGeo, pMat);
  points.frustumCulled = false;
  group.add(points);

  // Synapses
  const lPosArr = new Float32Array(maxP * 6);
  const lAlphaArr = new Float32Array(maxP * 2);
  const lGeo = new THREE.BufferGeometry();
  const lPos = new THREE.BufferAttribute(lPosArr, 3).setUsage(THREE.DynamicDrawUsage);
  const lAlpha = new THREE.BufferAttribute(lAlphaArr, 1).setUsage(THREE.DynamicDrawUsage);
  lGeo.setAttribute("position", lPos);
  lGeo.setAttribute("aAlpha", lAlpha);
  lGeo.setDrawRange(0, pairList.length * 2);
  const lMat = new THREE.ShaderMaterial({
    vertexShader: lineVert,
    fragmentShader: lineFrag,
    transparent: true,
    depthWrite: false,
    uniforms: { uViolet: { value: PRIMARY }, uPink: { value: BLUSH }, uOpacity: { value: 1 } },
  });
  const lines = new THREE.LineSegments(lGeo, lMat);
  lines.frustumCulled = false;
  group.add(lines);

  const renderOnce = () => renderer.render(scene, camera);

  // Theme: dots use the foreground colour (mono); brand colours only when active
  const applyTheme = () => {
    const dark = document.documentElement.classList.contains("dark");
    pMat.uniforms.uBase.value.set(dark ? "#ffffff" : "#101014");
    lMat.uniforms.uOpacity.value = dark ? 0.9 : 0.75;
    if (reduceMotion) renderOnce();
  };
  applyTheme();
  const mo = new MutationObserver(applyTheme);
  mo.observe(document.documentElement, { attributes: true, attributeFilter: ["class"] });

  // Fit shapes to the container
  const resize = () => {
    const w = wrap.clientWidth;
    const h = wrap.clientHeight;
    if (!w || !h) return;
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    const halfFov = THREE.MathUtils.degToRad(camera.fov / 2);
    const distW = (WORLD_WIDTH * fit) / 2 / (Math.tan(halfFov) * camera.aspect);
    const distH = (maxHeight * fit) / 2 / Math.tan(halfFov);
    camera.position.set(0, 0, Math.max(distW, distH, 6));
    camera.updateProjectionMatrix();
    pMat.uniforms.uScale.value = THREE.MathUtils.clamp(w / 210, 1.6, 3.4);
    if (reduceMotion) renderOnce();
  };
  resize();
  const ro = new ResizeObserver(resize);
  ro.observe(wrap);

  // Pointer → world position on the z=0 plane (group space)
  const mouse = { x: 999, y: 999, nx: 0, ny: 0, active: false, speed: 0, lastMove: -10 };
  const ray = new THREE.Raycaster();
  const plane = new THREE.Plane(new THREE.Vector3(0, 0, 1), 0);
  const hit = new THREE.Vector3();
  const ndc = new THREE.Vector2();
  let interacted = false;
  let prevMX = 0, prevMY = 0;

  const onMove = (e: PointerEvent) => {
    const r = wrap.getBoundingClientRect();
    ndc.set(((e.clientX - r.left) / r.width) * 2 - 1, -((e.clientY - r.top) / r.height) * 2 + 1);
    mouse.nx = ndc.x;
    mouse.ny = ndc.y;
    ray.setFromCamera(ndc, camera);
    if (ray.ray.intersectPlane(plane, hit)) {
      group.worldToLocal(hit);
      mouse.x = hit.x;
      mouse.y = hit.y;
      mouse.active = true;
      mouse.lastMove = performance.now() / 1000;
    }
    if (!interacted) {
      interacted = true;
      opts.onFirstInteraction?.();
    }
  };
  const onLeave = () => {
    mouse.active = false;
    mouse.x = mouse.y = 999;
    mouse.nx = mouse.ny = 0;
  };
  wrap.addEventListener("pointermove", onMove);
  wrap.addEventListener("pointerdown", onMove);
  wrap.addEventListener("pointerleave", onLeave);
  wrap.addEventListener("pointercancel", onLeave);

  // Neural firing: signals hop to neighbours with decaying energy
  type Signal = { i: number; at: number; e: number };
  let queue: Signal[] = [];
  const REFRACTORY = 0.7;
  const fire = (i: number, e: number, t: number) => {
    if (t - lastFire[i] < REFRACTORY) return;
    lastFire[i] = t;
    excite[i] = Math.max(excite[i], e);
    const next = e * 0.84;
    if (next < 0.14) return;
    for (const n of neighbours[i])
      if (t - lastFire[n] >= REFRACTORY) queue.push({ i: n, at: t + 0.04 + Math.random() * 0.03, e: next });
  };

  const clock = new THREE.Clock();
  let raf = 0;
  let visible = true;
  let nextSpontaneous = 1.5;
  const startAt = reduceMotion ? 0 : startDelay;
  const R = 0.85;

  // Morph state: dots burst apart, then re-form with a staggered pull
  let morphStart = -10;

  // Idle choreography
  let idleAmt = 0;
  const ghost = { x: 0, y: 0, R: 0.62 };
  const ripple = { x: 0, y: 0, start: -10, active: false };
  let nextRipple = 0;
  const RIPPLE_SPEED = 2.3, RIPPLE_BAND = 0.24, RIPPLE_MAX = 5.2;

  const frame = () => {
    raf = requestAnimationFrame(frame);
    const dt = Math.min(clock.getDelta(), 1 / 30);
    const t = clock.elapsedTime;
    const step = dt * 60;
    const assembling = t > startAt;
    const settle = assembling ? Math.min((t - startAt) / 1.6, 1) : 0;

    const mdx = mouse.x - prevMX, mdy = mouse.y - prevMY;
    mouse.speed = mouse.active ? Math.min(Math.hypot(mdx, mdy) * 6, 1) * 0.6 + mouse.speed * 0.4 : 0;
    prevMX = mouse.x;
    prevMY = mouse.y;

    const nowS = performance.now() / 1000;
    const userIdle = !mouse.active || nowS - mouse.lastMove > 2.5;
    const idleTarget = idle && userIdle && t > startAt + 1.6 && !reduceMotion ? 1 : 0;
    idleAmt += (idleTarget - idleAmt) * (idleTarget ? 0.02 : 0.15) * step;

    ghost.x = 1.85 * Math.sin(t * 0.41) + 0.25 * Math.sin(t * 1.3);
    ghost.y = 0.72 * Math.sin(t * 0.67 + 1.3);

    if (idleAmt > 0.5 && t > nextRipple) {
      const k = Math.floor(Math.random() * N);
      ripple.x = tx[k];
      ripple.y = ty[k];
      ripple.start = t;
      ripple.active = true;
      nextRipple = t + 4.5 + Math.random() * 2.5;
    }
    const rippleR = (t - ripple.start) * RIPPLE_SPEED;
    if (ripple.active && rippleR > RIPPLE_MAX) ripple.active = false;
    const rippleFade = ripple.active ? 1 - rippleR / RIPPLE_MAX : 0;

    if (!reduceMotion && t > nextSpontaneous && t > startAt + 1.8) {
      fire(Math.floor(Math.random() * N), 0.9, t);
      nextSpontaneous = t + 1.4 + Math.random() * 1.8;
    }

    if (queue.length) {
      const due: Signal[] = [];
      const later: Signal[] = [];
      for (const s of queue) (s.at <= t ? due : later).push(s);
      queue = later.length > 4000 ? later.slice(-4000) : later;
      for (const s of due) fire(s.i, s.e, t);
    }

    const baseSpring = 0.012 + settle * 0.03;
    const damping = Math.pow(0.86, step);
    const sinceMorph = t - morphStart;

    for (let i = 0; i < N; i++) {
      const ix = i * 3;
      let px = pos[ix], py = pos[ix + 1], pz = pos[ix + 2];
      const breathe = reduceMotion ? 0 : Math.sin(t * 0.9 + seed[i] * 6.283) * 0.035;
      let ax = 0, ay = 0, az = 0;

      if (assembling) {
        // During a morph each dot waits a little (staggered) before being pulled in
        let spring = baseSpring;
        if (sinceMorph < 1.6) {
          const k = (sinceMorph - seed[i] * 0.45) / 0.5;
          spring *= k <= 0 ? 0.05 : Math.min(k, 1);
        }
        ax = (tx[i] - px) * spring;
        ay = (ty[i] - py) * spring;
        az = (tz[i] + breathe - pz) * spring;
      }

      if (mouse.active) {
        const dx = px - mouse.x, dy = py - mouse.y;
        const d2 = dx * dx + dy * dy;
        if (d2 < R * R) {
          const d = Math.sqrt(d2) + 1e-4;
          const f = (1 - d / R) ** 2 * (0.09 + mouse.speed * 0.12);
          ax += (dx / d) * f;
          ay += (dy / d) * f;
          az += (seed[i] - 0.5) * f * 2.2;
          const e = 1 - d / R;
          if (e > 0.55 && Math.random() < 0.08 * step) fire(i, 0.75 + e * 0.25, t);
          excite[i] = Math.max(excite[i], e * 0.6);
        }
      }

      if (idleAmt > 0.01) {
        const dx = px - ghost.x, dy = py - ghost.y;
        const d2 = dx * dx + dy * dy;
        if (d2 < ghost.R * ghost.R) {
          const d = Math.sqrt(d2) + 1e-4;
          const e = 1 - d / ghost.R;
          const f = e * e * 0.045 * idleAmt;
          ax += (dx / d) * f;
          ay += (dy / d) * f;
          az += (seed[i] - 0.5) * f * 2.6;
          excite[i] = Math.max(excite[i], e * 0.45 * idleAmt);
          if (e > 0.7 && Math.random() < 0.02 * step * idleAmt) fire(i, 0.8, t);
        }
      }

      if (rippleFade > 0) {
        const dx = tx[i] - ripple.x, dy = ty[i] - ripple.y;
        const band = Math.abs(Math.sqrt(dx * dx + dy * dy) - rippleR);
        if (band < RIPPLE_BAND) {
          const w = (1 - band / RIPPLE_BAND) * rippleFade * idleAmt;
          az += w * 0.05;
          excite[i] = Math.max(excite[i], w * 0.55);
        }
      }

      vel[ix] = (vel[ix] + ax * step) * damping;
      vel[ix + 1] = (vel[ix + 1] + ay * step) * damping;
      vel[ix + 2] = (vel[ix + 2] + az * step) * damping;
      px += vel[ix] * step;
      py += vel[ix + 1] * step;
      pz += vel[ix + 2] * step;
      pos[ix] = px;
      pos[ix + 1] = py;
      pos[ix + 2] = pz;

      excite[i] *= Math.pow(0.94, step);
    }

    // Synapses: visible when firing or stretched apart
    const P = pairList.length;
    const maxLen = spacing * 6;
    for (let p = 0; p < P; p++) {
      const [a, b] = pairList[p];
      const ia = a * 3, ib = b * 3;
      const o = p * 6;
      lPosArr[o] = pos[ia];
      lPosArr[o + 1] = pos[ia + 1];
      lPosArr[o + 2] = pos[ia + 2];
      lPosArr[o + 3] = pos[ib];
      lPosArr[o + 4] = pos[ib + 1];
      lPosArr[o + 5] = pos[ib + 2];
      const dx = pos[ia] - pos[ib], dy = pos[ia + 1] - pos[ib + 1], dz = pos[ia + 2] - pos[ib + 2];
      const len = Math.sqrt(dx * dx + dy * dy + dz * dz);
      const dispA = Math.abs(pos[ia] - tx[a]) + Math.abs(pos[ia + 1] - ty[a]);
      const dispB = Math.abs(pos[ib] - tx[b]) + Math.abs(pos[ib + 1] - ty[b]);
      const stretch = Math.min((dispA + dispB) * 1.6, 0.7) * settle;
      const signal = Math.min(excite[a], excite[b]) * 1.1;
      let alpha = Math.max(stretch, signal);
      if (len > maxLen) alpha *= Math.max(0, 1 - (len - maxLen) / maxLen);
      lAlphaArr[p * 2] = alpha;
      lAlphaArr[p * 2 + 1] = alpha;
    }

    const ry = mouse.nx * 0.28 + Math.sin(t * 0.35) * 0.06;
    const rx = -mouse.ny * 0.18 + Math.sin(t * 0.27) * 0.03;
    group.rotation.y += (ry - group.rotation.y) * 0.05 * step;
    group.rotation.x += (rx - group.rotation.x) * 0.05 * step;

    pPos.needsUpdate = true;
    pExc.needsUpdate = true;
    lPos.needsUpdate = true;
    lAlpha.needsUpdate = true;
    renderOnce();
  };

  const start = () => {
    if (!raf && visible && !document.hidden && !reduceMotion) {
      clock.getDelta();
      raf = requestAnimationFrame(frame);
    }
  };
  const stop = () => {
    cancelAnimationFrame(raf);
    raf = 0;
  };
  const io = new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    if (visible) start();
    else stop();
  });
  io.observe(wrap);
  const onVis = () => (document.hidden ? stop() : start());
  document.addEventListener("visibilitychange", onVis);

  if (reduceMotion) renderOnce();
  else start();

  const setShape = (k: number) => {
    if (k === cur || k < 0 || k >= shapeData.length) return;
    cur = k;
    loadTargets(k);
    ({ neighbours, pairList, spacing } = shapeData[k]);
    lGeo.setDrawRange(0, pairList.length * 2);

    if (reduceMotion) {
      for (let i = 0; i < N; i++) {
        pos[i * 3] = tx[i];
        pos[i * 3 + 1] = ty[i];
        pos[i * 3 + 2] = tz[i];
      }
      pPos.needsUpdate = true;
      renderOnce();
      return;
    }

    // Burst: push dots outward and into depth, then let them re-form
    const t = clock.elapsedTime;
    morphStart = t;
    for (let i = 0; i < N; i++) {
      const ix = i * 3;
      const px = pos[ix], py = pos[ix + 1];
      const d = Math.hypot(px, py) + 0.3;
      vel[ix] += (px / d) * 0.05 * (0.5 + seed[i]);
      vel[ix + 1] += (py / d) * 0.05 * (0.5 + seed[i]);
      vel[ix + 2] += (seed[i] - 0.5) * 0.22;
      excite[i] = Math.max(excite[i], 0.35 * seed[i]);
    }
    for (let k2 = 0; k2 < 5; k2++) fire(Math.floor(Math.random() * N), 1, t);
  };

  return {
    setShape,
    dispose: () => {
      stop();
      io.disconnect();
      ro.disconnect();
      mo.disconnect();
      document.removeEventListener("visibilitychange", onVis);
      wrap.removeEventListener("pointermove", onMove);
      wrap.removeEventListener("pointerdown", onMove);
      wrap.removeEventListener("pointerleave", onLeave);
      wrap.removeEventListener("pointercancel", onLeave);
      pGeo.dispose();
      lGeo.dispose();
      pMat.dispose();
      lMat.dispose();
      renderer.dispose();
      renderer.domElement.remove();
    },
  };
}
