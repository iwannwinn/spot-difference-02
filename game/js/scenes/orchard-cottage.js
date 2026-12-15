import {
  circle, cloud, ellipse, flowerPatch, grassTufts, polygon, rollingHill,
  roundedRect, roundTree, seededRandom, skyGradient, sunWithRays, thickLine,
  windowWithCross, INK,
} from '../drawing-helpers.js';

// Scene 2 — Orchard Cottage: garden details, 9 differences.
export const orchardCottage = {
  id: 'orchard-cottage',
  title: 'Orchard Cottage',
  subtitle: 'Apples, sunflowers and a very smug cat',
  timeLimit: 200,
  differences: [
    { id: 'chimney-smoke', x: 352, y: 80, r: 34, label: 'the chimney smoke puffed bigger' },
    { id: 'door-colour', x: 282, y: 292, r: 34, label: 'the front door was repainted' },
    { id: 'curtain-pattern', x: 222, y: 238, r: 30, label: 'the curtains lost their dots' },
    { id: 'missing-apple', x: 112, y: 140, r: 30, label: 'an apple was picked' },
    { id: 'extra-bee', x: 452, y: 150, r: 28, label: 'a bee joined the orchard' },
    { id: 'cat-colour', x: 356, y: 356, r: 34, label: 'the cat changed its coat' },
    { id: 'fence-picket', x: 470, y: 322, r: 30, label: 'a fence picket is missing' },
    { id: 'sunflower-size', x: 52, y: 292, r: 34, label: 'a sunflower grew taller' },
    { id: 'watering-can', x: 168, y: 362, r: 32, label: 'the watering can moved house' },
  ],
  paint(ctx, alt) {
    skyGradient(ctx, '#7ec8e3', '#cdeffd', '#fef3c7');
    sunWithRays(ctx, 500, 66, 30);
    cloud(ctx, 110, 58, 0.9);
    cloud(ctx, 300, 42, 0.65, 'rgba(255,255,255,0.9)');
    cloud(ctx, 420, 116, 0.55, 'rgba(255,255,255,0.8)');
    rollingHill(ctx, 250, 34, '#8fce6e', 12);
    rollingHill(ctx, 308, 26, '#5dbb63', 23);
    ctx.fillStyle = '#4aa855';
    ctx.fillRect(0, 352, 560, 68);
    paintCottage(ctx, alt);
    paintAppleTree(ctx, 104, 268, 1.05, alt);
    paintAppleTree(ctx, 472, 282, 0.82, null);
    roundTree(ctx, 36, 300, 0.62, '#57a773');
    // garden rows
    for (let row = 0; row < 3; row++) {
      const y = 382 + row * 15;
      ctx.fillStyle = row % 2 ? '#7a5230' : '#8a5f38';
      ctx.beginPath();
      ctx.ellipse(120, y, 118, 9, 0, 0, Math.PI * 2);
      ctx.fill();
      const rnd = seededRandom(90 + row);
      for (let i = 0; i < 9; i++) {
        const x = 26 + i * 24 + rnd() * 6;
        circle(ctx, x, y - 6, 6, '#3f9d4e');
        circle(ctx, x - 5, y - 3, 4.5, '#57b96a');
        circle(ctx, x + 5, y - 3, 4.5, '#2e7d43');
      }
    }
    paintSunflowers(ctx, alt);
    paintFence(ctx, alt);
    paintCat(ctx, alt);
    // watering can: original by the path, twin further left
    const canX = alt.has('watering-can') ? 118 : 168;
    paintWateringCan(ctx, canX, 362);
    if (alt.has('extra-bee')) paintBee(ctx, 452, 150);
    paintBee(ctx, 150, 128);
    flowerPatch(ctx, 55, 26, 356, 414, ['#ff6b9d', '#ffffff', '#c084fc', '#ff8fab']);
    grassTufts(ctx, 61, 34, 352, 416);
    // stepping-stone path to the door
    for (let i = 0; i < 4; i++) ellipse(ctx, 282 + (i % 2 ? 9 : -9), 352 + i * 17, 24 - i * 2, 8, '#d8cfc0');
  },
};

function paintCottage(ctx, alt) {
  // chimney + smoke, seated into the roof slope
  roundedRect(ctx, 322, 112, 34, 72, 4, '#b5542d', 3);
  ctx.strokeStyle = 'rgba(90,58,34,0.6)';
  ctx.lineWidth = 2.5;
  for (const y of [128, 144, 160]) { ctx.beginPath(); ctx.moveTo(324, y); ctx.lineTo(354, y); ctx.stroke(); }
  const puff = alt.has('chimney-smoke') ? 1.55 : 1;
  ellipse(ctx, 340, 94, 17 * puff, 13 * puff, 'rgba(255,255,255,0.92)');
  ellipse(ctx, 354, 76, 13 * puff, 10 * puff, 'rgba(255,255,255,0.8)');
  ellipse(ctx, 370, 60, 9 * puff, 7 * puff, 'rgba(255,255,255,0.65)');
  // walls + roof
  roundedRect(ctx, 196, 196, 176, 140, 8, '#fff3d6', 3.5);
  polygon(ctx, [[182, 202], [284, 118], [386, 202]], '#c1443c', 3.5);
  ctx.strokeStyle = 'rgba(120,30,30,0.45)';
  ctx.lineWidth = 3;
  for (let i = 0; i < 4; i++) {
    ctx.beginPath();
    ctx.moveTo(212 + i * 16, 188 - i * 16);
    ctx.lineTo(356 - i * 16, 188 - i * 16);
    ctx.stroke();
  }
  circle(ctx, 284, 168, 17, '#bfe8ef', 3.5);
  thickLine(ctx, 284, 152, 284, 184, 3, '#ffffff');
  thickLine(ctx, 268, 168, 300, 168, 3, '#ffffff');
  // door
  const door = alt.has('door-colour') ? '#5b4b9e' : '#128091';
  roundedRect(ctx, 262, 252, 42, 84, 16, door, 3.5);
  circle(ctx, 283, 276, 11, '#bfe8ef', 3);
  circle(ctx, 296, 300, 4, '#ffd166', 2);
  // windows with curtains
  for (const wx of [206, 322]) {
    windowWithCross(ctx, wx, 222, 40, 46);
    ctx.fillStyle = '#ff8fab';
    ctx.beginPath();
    ctx.moveTo(wx + 2, 224); ctx.lineTo(wx + 15, 224); ctx.lineTo(wx + 9, 266); ctx.lineTo(wx + 2, 266);
    ctx.closePath(); ctx.fill();
    ctx.beginPath();
    ctx.moveTo(wx + 38, 224); ctx.lineTo(wx + 25, 224); ctx.lineTo(wx + 31, 266); ctx.lineTo(wx + 38, 266);
    ctx.closePath(); ctx.fill();
    if (!(alt.has('curtain-pattern') && wx === 206)) {
      for (const [dx, dy] of [[7, 234], [8, 250], [33, 234], [32, 250]]) circle(ctx, wx + dx, dy, 2.6, '#ffffff');
    }
    roundedRect(ctx, wx - 3, 268, 46, 12, 4, '#7a4a2b', 2.5);
    for (let i = 0; i < 4; i++) circle(ctx, wx + 5 + i * 11, 266, 5, ['#ff6b9d', '#ffd166', '#c084fc', '#ff8fab'][i]);
  }
  // porch lantern + welcome mat
  thickLine(ctx, 318, 244, 318, 258, 3, INK);
  circle(ctx, 318, 266, 13, 'rgba(255,209,102,0.4)');
  roundedRect(ctx, 310, 257, 16, 18, 4, '#ffd166', 2.5);
  ellipse(ctx, 283, 342, 34, 8, '#e07a5f');
}

function paintAppleTree(ctx, x, y, scale, alt) {
  roundTree(ctx, x, y, scale, '#2f8f4e');
  const apples = [
    [-30, -108], [8, -124], [38, -96], [-48, -76], [22, -70],
    [-12, -84], [52, -64], [-38, -52], [6, -48], [34, -124],
  ];
  apples.forEach(([dx, dy], i) => {
    if (alt && alt.has('missing-apple') && i === 1) return;
    const ax = x + dx * scale;
    const ay = y + dy * scale;
    circle(ctx, ax, ay, 8.5 * scale, '#e63946', 2.2);
    ellipse(ctx, ax + 4 * scale, ay - 8 * scale, 5 * scale, 3 * scale, '#57b96a', -0.6);
    circle(ctx, ax - 3 * scale, ay - 3 * scale, 2.4 * scale, 'rgba(255,255,255,0.65)');
  });
  // fallen apples + basket
  circle(ctx, x - 34, y + 8, 7, '#e63946', 2);
  circle(ctx, x + 18, y + 12, 7, '#e63946', 2);
  polygon(ctx, [[x + 34, y - 2], [x + 66, y - 2], [x + 60, y + 20], [x + 40, y + 20]], '#c98d54', 2.5);
  circle(ctx, x + 44, y - 6, 7, '#e63946', 2);
  circle(ctx, x + 57, y - 6, 7, '#ffb703', 2);
}

function paintSunflowers(ctx, alt) {
  const heads = [
    { x: 52, top: alt.has('sunflower-size') ? 252 : 292, big: alt.has('sunflower-size') },
    { x: 84, top: 312, big: false },
    { x: 512, top: 300, big: false },
    { x: 536, top: 330, big: false },
  ];
  for (const h of heads) {
    thickLine(ctx, h.x, 392, h.x, h.top + 14, 5, '#2e7d43');
    ellipse(ctx, h.x - 13, h.top + 52, 13, 6, '#3f9d4e', -0.6);
    ellipse(ctx, h.x + 13, h.top + 72, 13, 6, '#57b96a', 0.6);
    const r = h.big ? 24 : 17;
    for (let p = 0; p < 12; p++) {
      const a = (p / 12) * Math.PI * 2;
      ellipse(ctx, h.x + Math.cos(a) * r, h.top + Math.sin(a) * r, r * 0.52, r * 0.3, '#ffb703', a);
    }
    circle(ctx, h.x, h.top, r * 0.62, '#7a4a2b', 2.5);
    const rnd = seededRandom(h.x);
    for (let i = 0; i < 12; i++) circle(ctx, h.x + (rnd() - 0.5) * r, h.top + (rnd() - 0.5) * r, 1.8, '#5a3a22');
  }
}

function paintFence(ctx, alt) {
  ctx.fillStyle = '#ffffff';
  for (let i = 0; i < 7; i++) {
    const x = 404 + i * 22;
    if (alt.has('fence-picket') && i === 3) continue;
    polygon(ctx, [[x, 306], [x + 7, 296], [x + 14, 306], [x + 14, 348], [x, 348]], '#ffffff', 2.5);
  }
  roundedRect(ctx, 400, 316, 152, 8, 3, '#f1e6d2', 2);
  roundedRect(ctx, 400, 334, 152, 8, 3, '#f1e6d2', 2);
  for (let i = 0; i < 5; i++) {
    const x = 18 + i * 22;
    polygon(ctx, [[x, 322], [x + 7, 312], [x + 14, 322], [x + 14, 358], [x, 358]], '#ffffff', 2.5);
  }
  roundedRect(ctx, 14, 330, 112, 8, 3, '#f1e6d2', 2);
}

function paintCat(ctx, alt) {
  const coat = alt.has('cat-colour') ? '#4a4e69' : '#f49d37';
  const stripe = alt.has('cat-colour') ? '#2b2d42' : '#d97b1e';
  ctx.save();
  ctx.translate(356, 356);
  // tail curled round
  ctx.beginPath();
  ctx.arc(16, 16, 24, -0.4, 2.4);
  ctx.lineWidth = 9;
  ctx.lineCap = 'round';
  ctx.strokeStyle = coat;
  ctx.stroke();
  ellipse(ctx, 0, 8, 26, 20, coat);
  circle(ctx, -14, -14, 17, coat, 2.5);
  polygon(ctx, [[-28, -24], [-24, -40], [-12, -29]], coat, 2.5);
  polygon(ctx, [[-8, -29], [0, -42], [4, -25]], coat, 2.5);
  polygon(ctx, [[-25, -27], [-23, -35], [-16, -29]], '#ffb3c1');
  polygon(ctx, [[-5, -30], [0, -37], [2, -28]], '#ffb3c1');
  for (const dx of [-4, 6, 16]) thickLine(ctx, dx, -6, dx - 3, 8, 4, stripe);
  // sleepy closed eyes + nose + whiskers
  ctx.strokeStyle = INK;
  ctx.lineWidth = 2.4;
  ctx.lineCap = 'round';
  for (const ex of [-21, -7]) {
    ctx.beginPath();
    ctx.arc(ex, -15, 4.5, 0.15 * Math.PI, 0.85 * Math.PI);
    ctx.stroke();
  }
  polygon(ctx, [[-16, -8], [-11, -8], [-13.5, -4]], '#ff6b9d');
  for (const s of [-1, 1]) {
    thickLine(ctx, -14 + s * 8, -6, -14 + s * 22, -9, 1.6, INK);
    thickLine(ctx, -14 + s * 8, -3, -14 + s * 22, -1, 1.6, INK);
  }
  ellipse(ctx, -20, 26, 11, 6, coat);
  ellipse(ctx, 2, 27, 11, 6, coat);
  ctx.restore();
  textZzz(ctx);
}

function textZzz(ctx) {
  ctx.font = '900 17px "Trebuchet MS", Verdana, sans-serif';
  ctx.fillStyle = '#5b4b9e';
  ctx.textAlign = 'left';
  ctx.fillText('z', 388, 322);
  ctx.font = '900 22px "Trebuchet MS", Verdana, sans-serif';
  ctx.fillText('z', 400, 306);
}

function paintWateringCan(ctx, x, y) {
  ctx.save();
  ctx.translate(x, y);
  roundedRect(ctx, -18, -16, 38, 32, 7, '#128091', 3);
  polygon(ctx, [[-18, -6], [-40, -20], [-34, -28], [-16, -16]], '#0d5c68', 2.5);
  ellipse(ctx, -38, -25, 8, 5, '#ffd166', -0.7);
  ctx.beginPath();
  ctx.arc(24, 0, 13, -1.2, 1.2);
  ctx.lineWidth = 5;
  ctx.strokeStyle = '#0d5c68';
  ctx.stroke();
  thickLine(ctx, -8, -16, 12, -16, 5, '#0d5c68');
  circle(ctx, 2, 0, 6, '#ffd166', 2);
  ctx.restore();
}

function paintBee(ctx, x, y) {
  ctx.save();
  ctx.translate(x, y);
  ellipse(ctx, -3, -11, 10, 6, 'rgba(255,255,255,0.85)', -0.5);
  ellipse(ctx, 7, -11, 9, 5.5, 'rgba(255,255,255,0.7)', 0.5);
  ellipse(ctx, 0, 0, 15, 11, '#ffd166');
  ctx.save();
  ctx.beginPath();
  ctx.ellipse(0, 0, 15, 11, 0, 0, Math.PI * 2);
  ctx.clip();
  ctx.fillStyle = INK;
  ctx.fillRect(-7, -12, 6, 24);
  ctx.fillRect(3, -12, 6, 24);
  ctx.restore();
  circle(ctx, 12, -2, 2.2, INK);
  ctx.restore();
  ctx.setLineDash([3, 6]);
  ctx.beginPath();
  ctx.arc(x - 34, y + 16, 26, Math.PI * 1.1, Math.PI * 1.9);
  ctx.lineWidth = 2;
  ctx.strokeStyle = 'rgba(38,48,79,0.55)';
  ctx.stroke();
  ctx.setLineDash([]);
}
