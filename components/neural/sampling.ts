/**
 * Shape sampling for the neural dot engine. Kept free of three.js so shape
 * definitions can be imported eagerly without pulling WebGL into the bundle.
 */

export type Pt = { x: number; y: number };
export type Shape = { points: Pt[]; spacing: number; height: number };
export type ShapeSource = (target: number) => Promise<Shape>;

export const WORLD_WIDTH = 4.4;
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
export function padShape(shape: Shape, N: number): Pt[] {
  const pts = shape.points.slice(0, N);
  const base = shape.points.length;
  while (pts.length < N) {
    const p = shape.points[Math.floor(Math.random() * base)];
    pts.push({ x: p.x + (Math.random() - 0.5) * shape.spacing * 0.5, y: p.y + (Math.random() - 0.5) * shape.spacing * 0.5 });
  }
  return pts;
}

export function buildNeighbours(points: Pt[], k: number, maxDist: number) {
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
