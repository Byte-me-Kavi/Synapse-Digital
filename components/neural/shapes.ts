import { drawnShape, imageShape, type ShapeSource } from "./sampling";

/** The Synapse Digital emblem */
export const LOGO_SHAPES: ShapeSource[] = [imageShape("/brand/emblem-white.png")];

/* Service shapes, drawn on a 360 × 200 canvas (same proportions as the emblem). */

const browser = drawnShape((c) => {
  c.lineWidth = 12;
  c.beginPath();
  c.roundRect(46, 14, 268, 172, 20);
  c.stroke();
  c.beginPath();
  c.moveTo(46, 50);
  c.lineTo(314, 50);
  c.stroke();
  for (const x of [70, 90, 110]) {
    c.beginPath();
    c.arc(x, 32, 5, 0, Math.PI * 2);
    c.fill();
  }
  // hero block + text lines + button
  c.beginPath();
  c.roundRect(72, 72, 104, 90, 10);
  c.fill();
  c.lineWidth = 10;
  for (const [y, w] of [
    [84, 96],
    [108, 84],
    [132, 60],
  ]) {
    c.beginPath();
    c.moveTo(200, y);
    c.lineTo(200 + w, y);
    c.stroke();
  }
  c.beginPath();
  c.roundRect(198, 148, 62, 16, 8);
  c.fill();
});

const network = drawnShape((c) => {
  const nodes: [number, number, number][] = [
    [96, 100, 34],
    [268, 46, 28],
    [268, 156, 28],
  ];
  c.lineWidth = 12;
  for (const [x, y, r] of nodes) {
    c.beginPath();
    c.arc(x, y, r, 0, Math.PI * 2);
    c.stroke();
    c.beginPath();
    c.arc(x, y, r * 0.32, 0, Math.PI * 2);
    c.fill();
  }
  c.lineWidth = 11;
  const link = (a: [number, number, number], b: [number, number, number]) => {
    const ang = Math.atan2(b[1] - a[1], b[0] - a[0]);
    c.beginPath();
    c.moveTo(a[0] + Math.cos(ang) * (a[2] + 10), a[1] + Math.sin(ang) * (a[2] + 10));
    c.lineTo(b[0] - Math.cos(ang) * (b[2] + 10), b[1] - Math.sin(ang) * (b[2] + 10));
    c.stroke();
  };
  link(nodes[0], nodes[1]);
  link(nodes[0], nodes[2]);
});

const chart = drawnShape((c) => {
  c.lineWidth = 10;
  c.beginPath();
  c.moveTo(56, 18);
  c.lineTo(56, 184);
  c.lineTo(318, 184);
  c.stroke();
  for (const [x, h] of [
    [86, 36],
    [134, 62],
    [182, 48],
    [230, 92],
  ]) {
    c.beginPath();
    c.roundRect(x, 172 - h, 28, h, 6);
    c.fill();
  }
  c.lineWidth = 12;
  c.beginPath();
  c.moveTo(78, 128);
  c.lineTo(146, 92);
  c.lineTo(196, 112);
  c.lineTo(296, 32);
  c.stroke();
  c.beginPath();
  c.moveTo(262, 30);
  c.lineTo(298, 30);
  c.lineTo(298, 66);
  c.stroke();
});

/** Wi-Fi signal over an access point, linked to two devices */
const wifi = drawnShape((c) => {
  const cx = 180, cy = 120;
  c.lineWidth = 12;
  for (const r of [32, 62, 92]) {
    c.beginPath();
    c.arc(cx, cy, r, -Math.PI * 0.8, -Math.PI * 0.2);
    c.stroke();
  }
  c.beginPath();
  c.arc(cx, cy, 9, 0, Math.PI * 2);
  c.fill();
  // access point
  c.lineWidth = 10;
  c.beginPath();
  c.roundRect(110, 146, 140, 36, 18);
  c.stroke();
  for (const x of [148, 170, 192]) {
    c.beginPath();
    c.arc(x, 164, 4.5, 0, Math.PI * 2);
    c.fill();
  }
  // wired links to devices
  for (const [x1, x2, nx] of [
    [110, 60, 44],
    [250, 300, 316],
  ]) {
    c.beginPath();
    c.moveTo(x1, 164);
    c.lineTo(x2, 164);
    c.stroke();
    c.beginPath();
    c.arc(nx, 164, 14, 0, Math.PI * 2);
    c.stroke();
  }
});

/** AI chat bubble with "typing" dots and a sparkle */
const chat = drawnShape((c) => {
  c.lineWidth = 12;
  c.beginPath();
  c.roundRect(70, 22, 196, 124, 30);
  c.stroke();
  // tail
  c.beginPath();
  c.moveTo(110, 146);
  c.lineTo(92, 182);
  c.lineTo(146, 146);
  c.stroke();
  for (const x of [128, 168, 208]) {
    c.beginPath();
    c.arc(x, 84, 12, 0, Math.PI * 2);
    c.fill();
  }
  // sparkle
  const star = (x: number, y: number, r: number) => {
    c.beginPath();
    c.moveTo(x, y - r);
    c.quadraticCurveTo(x, y, x + r, y);
    c.quadraticCurveTo(x, y, x, y + r);
    c.quadraticCurveTo(x, y, x - r, y);
    c.quadraticCurveTo(x, y, x, y - r);
    c.fill();
  };
  star(304, 52, 30);
  star(318, 128, 16);
});

/** Order matches Home "What We Do": Websites → Social → SEO → AI → Network */
export const SERVICE_SHAPES: ShapeSource[] = [browser, network, chart, chat, wifi];
