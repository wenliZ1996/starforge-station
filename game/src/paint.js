// Shared canvas painting helpers for the three deck scans.
// Every scene is drawn from code: the game ships no image files at all.

export const W = 520; // logical scene width; canvases render at 2x
export const H = 390; // logical scene height

export function rr(ctx, x, y, w, h, r) {
  const rad = Math.min(r, w / 2, h / 2);
  ctx.beginPath();
  ctx.moveTo(x + rad, y);
  ctx.arcTo(x + w, y, x + w, y + h, rad);
  ctx.arcTo(x + w, y + h, x, y + h, rad);
  ctx.arcTo(x, y + h, x, y, rad);
  ctx.arcTo(x, y, x + w, y, rad);
  ctx.closePath();
}

export function fillRR(ctx, x, y, w, h, r, colour) {
  ctx.fillStyle = colour;
  rr(ctx, x, y, w, h, r);
  ctx.fill();
}

export function circle(ctx, x, y, r, colour) {
  ctx.fillStyle = colour;
  ctx.beginPath();
  ctx.arc(x, y, r, 0, Math.PI * 2);
  ctx.fill();
}

export function ring(ctx, x, y, r, colour, width = 3) {
  ctx.strokeStyle = colour;
  ctx.lineWidth = width;
  ctx.beginPath();
  ctx.arc(x, y, r, 0, Math.PI * 2);
  ctx.stroke();
}

export function ellipse(ctx, x, y, rx, ry, colour, rot = 0) {
  ctx.fillStyle = colour;
  ctx.beginPath();
  ctx.ellipse(x, y, rx, ry, rot, 0, Math.PI * 2);
  ctx.fill();
}

export function line(ctx, x1, y1, x2, y2, colour, width = 3, cap = 'round') {
  ctx.strokeStyle = colour;
  ctx.lineWidth = width;
  ctx.lineCap = cap;
  ctx.beginPath();
  ctx.moveTo(x1, y1);
  ctx.lineTo(x2, y2);
  ctx.stroke();
}

export function poly(ctx, points, colour) {
  ctx.fillStyle = colour;
  ctx.beginPath();
  ctx.moveTo(points[0][0], points[0][1]);
  for (let i = 1; i < points.length; i++) ctx.lineTo(points[i][0], points[i][1]);
  ctx.closePath();
  ctx.fill();
}

export function gradient(ctx, x0, y0, x1, y1, stops) {
  const g = ctx.createLinearGradient(x0, y0, x1, y1);
  for (const [at, colour] of stops) g.addColorStop(at, colour);
  return g;
}

export function glow(ctx, x, y, r, colour) {
  const g = ctx.createRadialGradient(x, y, 0, x, y, r);
  g.addColorStop(0, colour);
  g.addColorStop(1, 'rgba(0,0,0,0)');
  ctx.fillStyle = g;
  ctx.beginPath();
  ctx.arc(x, y, r, 0, Math.PI * 2);
  ctx.fill();
}

export function star(ctx, x, y, r, colour, points = 5) {
  ctx.fillStyle = colour;
  ctx.beginPath();
  for (let i = 0; i < points * 2; i++) {
    const rad = i % 2 === 0 ? r : r * 0.45;
    const a = -Math.PI / 2 + (i * Math.PI) / points;
    const px = x + Math.cos(a) * rad;
    const py = y + Math.sin(a) * rad;
    if (i === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
  }
  ctx.closePath();
  ctx.fill();
}

export function sparkle(ctx, x, y, r, colour) {
  poly(ctx, [[x, y - r], [x + r * 0.22, y - r * 0.22], [x + r, y],
    [x + r * 0.22, y + r * 0.22], [x, y + r], [x - r * 0.22, y + r * 0.22],
    [x - r, y], [x - r * 0.22, y - r * 0.22]], colour);
}

// Deterministic pseudo-random from a seed, so both scans share a starfield.
export function seeded(seed) {
  let s = seed >>> 0;
  return () => {
    s = (s * 1664525 + 1013904223) >>> 0;
    return s / 4294967296;
  };
}

export function starfield(ctx, seed, count, x0, y0, x1, y1, alpha = 1) {
  const rand = seeded(seed);
  for (let i = 0; i < count; i++) {
    const x = x0 + rand() * (x1 - x0);
    const y = y0 + rand() * (y1 - y0);
    const r = 0.7 + rand() * 1.7;
    ctx.globalAlpha = alpha * (0.35 + rand() * 0.65);
    circle(ctx, x, y, r, rand() > 0.82 ? '#ffe9a8' : '#dfe9ff');
  }
  ctx.globalAlpha = 1;
}

export function text(ctx, str, x, y, size, colour, align = 'center', weight = 800) {
  ctx.fillStyle = colour;
  ctx.font = `${weight} ${size}px "Avenir Next", "Segoe UI", system-ui, sans-serif`;
  ctx.textAlign = align;
  ctx.textBaseline = 'middle';
  ctx.fillText(str, x, y);
}

export function leaf(ctx, x, y, len, angle, colour) {
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(angle);
  ctx.fillStyle = colour;
  ctx.beginPath();
  ctx.moveTo(0, 0);
  ctx.quadraticCurveTo(len * 0.5, -len * 0.32, len, 0);
  ctx.quadraticCurveTo(len * 0.5, len * 0.32, 0, 0);
  ctx.fill();
  line(ctx, 2, 0, len - 3, 0, 'rgba(0,60,30,.35)', 1.6);
  ctx.restore();
}

export function flower(ctx, x, y, r, petal, centre) {
  for (let i = 0; i < 6; i++) {
    const a = (i * Math.PI) / 3;
    ellipse(ctx, x + Math.cos(a) * r * 0.72, y + Math.sin(a) * r * 0.72,
      r * 0.62, r * 0.4, petal, a);
  }
  circle(ctx, x, y, r * 0.42, centre);
  circle(ctx, x - r * 0.12, y - r * 0.12, r * 0.14, 'rgba(255,255,255,.75)');
}
