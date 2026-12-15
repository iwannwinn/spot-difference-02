// Shared flat-illustration helpers: every scene is painted with the same
// chunky shapes, ink outlines and seeded scatter so both panels always
// share one coherent art style. Panel space is 560 x 420 everywhere.
export const PANEL_W = 560;
export const PANEL_H = 420;
export const INK = '#26304f';

// Deterministic scatter: same seed, same stars / flowers / waves on both panels.
export function seededRandom(seed) {
  let state = seed >>> 0;
  return function next() {
    state = (state * 1664525 + 1013904223) >>> 0;
    return state / 4294967296;
  };
}

export function skyGradient(ctx, top, middle, bottom) {
  const g = ctx.createLinearGradient(0, 0, 0, PANEL_H);
  g.addColorStop(0, top);
  g.addColorStop(0.55, middle);
  g.addColorStop(1, bottom);
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, PANEL_W, PANEL_H);
}

export function circle(ctx, x, y, r, fill, strokeWidth = 0) {
  ctx.beginPath();
  ctx.arc(x, y, r, 0, Math.PI * 2);
  ctx.fillStyle = fill;
  ctx.fill();
  if (strokeWidth > 0) {
    ctx.lineWidth = strokeWidth;
    ctx.strokeStyle = INK;
    ctx.stroke();
  }
}

export function ellipse(ctx, x, y, rx, ry, fill, rotation = 0) {
  ctx.beginPath();
  ctx.ellipse(x, y, rx, ry, rotation, 0, Math.PI * 2);
  ctx.fillStyle = fill;
  ctx.fill();
}

export function roundedRect(ctx, x, y, w, h, r, fill, strokeWidth = 0) {
  ctx.beginPath();
  ctx.roundRect(x, y, w, h, r);
  ctx.fillStyle = fill;
  ctx.fill();
  if (strokeWidth > 0) {
    ctx.lineWidth = strokeWidth;
    ctx.strokeStyle = INK;
    ctx.stroke();
  }
}

export function polygon(ctx, points, fill, strokeWidth = 0) {
  ctx.beginPath();
  ctx.moveTo(points[0][0], points[0][1]);
  for (let i = 1; i < points.length; i++) ctx.lineTo(points[i][0], points[i][1]);
  ctx.closePath();
  ctx.fillStyle = fill;
  ctx.fill();
  if (strokeWidth > 0) {
    ctx.lineWidth = strokeWidth;
    ctx.lineJoin = 'round';
    ctx.strokeStyle = INK;
    ctx.stroke();
  }
}

export function thickLine(ctx, x1, y1, x2, y2, width, colour) {
  ctx.beginPath();
  ctx.moveTo(x1, y1);
  ctx.lineTo(x2, y2);
  ctx.lineWidth = width;
  ctx.lineCap = 'round';
  ctx.strokeStyle = colour;
  ctx.stroke();
}

export function cloud(ctx, x, y, scale, fill = '#ffffff') {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(scale, scale);
  ellipse(ctx, 0, 0, 34, 17, fill);
  ellipse(ctx, -24, 5, 24, 13, fill);
  ellipse(ctx, 25, 5, 26, 14, fill);
  ellipse(ctx, 2, -11, 22, 15, fill);
  ctx.restore();
}

export function sunWithRays(ctx, x, y, r, core = '#ffd166', ray = '#ffb703') {
  ctx.save();
  ctx.translate(x, y);
  ctx.strokeStyle = ray;
  ctx.lineWidth = 5;
  ctx.lineCap = 'round';
  for (let i = 0; i < 12; i++) {
    const a = (i / 12) * Math.PI * 2;
    ctx.beginPath();
    ctx.moveTo(Math.cos(a) * (r + 7), Math.sin(a) * (r + 7));
    ctx.lineTo(Math.cos(a) * (r + 19), Math.sin(a) * (r + 19));
    ctx.stroke();
  }
  ctx.restore();
  circle(ctx, x, y, r, core, 3);
  circle(ctx, x - r * 0.34, y - r * 0.12, 3.2, INK);
  circle(ctx, x + r * 0.34, y - r * 0.12, 3.2, INK);
  ctx.beginPath();
  ctx.arc(x, y + r * 0.14, r * 0.42, 0.15 * Math.PI, 0.85 * Math.PI);
  ctx.lineWidth = 3;
  ctx.strokeStyle = INK;
  ctx.stroke();
}

export function crescentMoon(ctx, x, y, r, fill = '#ffe9a8', bite = '#1b2450') {
  circle(ctx, x, y, r, fill, 3);
  circle(ctx, x + r * 0.45, y - r * 0.28, r * 0.82, bite);
  circle(ctx, x - r * 0.45, y + r * 0.3, 3, INK);
}

export function starField(ctx, seed, count, maxY, colour = '#ffffff') {
  const rnd = seededRandom(seed);
  for (let i = 0; i < count; i++) {
    const x = rnd() * PANEL_W;
    const y = rnd() * maxY;
    const r = 1 + rnd() * 2.2;
    ctx.globalAlpha = 0.45 + rnd() * 0.55;
    circle(ctx, x, y, r, colour);
    if (rnd() > 0.82) {
      thickLine(ctx, x - 6, y, x + 6, y, 1.6, colour);
      thickLine(ctx, x, y - 6, x, y + 6, 1.6, colour);
    }
  }
  ctx.globalAlpha = 1;
}

export function rollingHill(ctx, baseY, amp, colour, seed = 7) {
  const rnd = seededRandom(seed);
  const lift = rnd() * 10;
  ctx.beginPath();
  ctx.moveTo(0, PANEL_H);
  ctx.lineTo(0, baseY + lift);
  ctx.bezierCurveTo(140, baseY - amp, 300, baseY + amp * 0.7, 420, baseY - amp * 0.4);
  ctx.bezierCurveTo(490, baseY - amp, 530, baseY + 6, PANEL_W, baseY - 4);
  ctx.lineTo(PANEL_W, PANEL_H);
  ctx.closePath();
  ctx.fillStyle = colour;
  ctx.fill();
}

export function pineTree(ctx, x, y, scale, green = '#1e7a55', trunk = '#7a4a2b') {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(scale, scale);
  roundedRect(ctx, -5, -16, 10, 18, 3, trunk);
  polygon(ctx, [[0, -96], [30, -42], [-30, -42]], green, 2.5);
  polygon(ctx, [[0, -74], [36, -16], [-36, -16]], green, 2.5);
  ctx.restore();
}

export function roundTree(ctx, x, y, scale, leaf = '#3f9d4e', trunk = '#7a4a2b') {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(scale, scale);
  thickLine(ctx, 0, 0, 0, -52, 13, trunk);
  thickLine(ctx, 0, -34, -24, -56, 8, trunk);
  thickLine(ctx, 0, -40, 24, -62, 8, trunk);
  circle(ctx, 0, -86, 42, leaf, 3);
  circle(ctx, -34, -64, 28, leaf, 3);
  circle(ctx, 34, -64, 28, leaf, 3);
  circle(ctx, -14, -98, 9, 'rgba(255,255,255,0.22)');
  ctx.restore();
}

export function flowerPatch(ctx, seed, count, yMin, yMax, colours) {
  const rnd = seededRandom(seed);
  for (let i = 0; i < count; i++) {
    const x = 12 + rnd() * (PANEL_W - 24);
    const y = yMin + rnd() * (yMax - yMin);
    const c = colours[Math.floor(rnd() * colours.length)];
    thickLine(ctx, x, y, x, y - 9, 2.4, '#2e7d43');
    for (let p = 0; p < 5; p++) {
      const a = (p / 5) * Math.PI * 2;
      circle(ctx, x + Math.cos(a) * 4.6, y - 12 + Math.sin(a) * 4.6, 3.6, c);
    }
    circle(ctx, x, y - 12, 2.8, '#ffd166');
  }
}

export function grassTufts(ctx, seed, count, yMin, yMax, colour = '#2e7d43') {
  const rnd = seededRandom(seed);
  ctx.strokeStyle = colour;
  ctx.lineWidth = 2.4;
  ctx.lineCap = 'round';
  for (let i = 0; i < count; i++) {
    const x = rnd() * PANEL_W;
    const y = yMin + rnd() * (yMax - yMin);
    for (const lean of [-5, 0, 5]) {
      ctx.beginPath();
      ctx.moveTo(x, y);
      ctx.quadraticCurveTo(x + lean * 0.4, y - 8, x + lean, y - 14);
      ctx.stroke();
    }
  }
}

export function birdSilhouette(ctx, x, y, scale, colour = INK) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(scale, scale);
  ctx.beginPath();
  ctx.moveTo(-14, 0);
  ctx.quadraticCurveTo(-6, -8, 0, 0);
  ctx.quadraticCurveTo(6, -8, 14, 0);
  ctx.lineWidth = 3;
  ctx.lineCap = 'round';
  ctx.strokeStyle = colour;
  ctx.stroke();
  ctx.restore();
}

export function flagOnPole(ctx, x, y, poleH, flagColour, flip = 1) {
  thickLine(ctx, x, y, x, y - poleH, 4, INK);
  polygon(ctx, [[x, y - poleH], [x + 34 * flip, y - poleH + 9], [x, y - poleH + 19]], flagColour, 2.5);
  circle(ctx, x, y - poleH - 3, 4, '#ffd166', 2);
}

export function windowWithCross(ctx, x, y, w, h, glass = '#bfe8ef', frame = '#ffffff') {
  roundedRect(ctx, x, y, w, h, 5, glass, 3);
  thickLine(ctx, x + w / 2, y + 2, x + w / 2, y + h - 2, 3, frame);
  thickLine(ctx, x + 2, y + h / 2, x + w - 2, y + h / 2, 3, frame);
}

export function textLabel(ctx, words, x, y, size, colour = '#ffffff', align = 'center') {
  ctx.font = `900 ${size}px "Trebuchet MS", Verdana, sans-serif`;
  ctx.textAlign = align;
  ctx.textBaseline = 'middle';
  ctx.fillStyle = colour;
  ctx.fillText(words, x, y);
}
