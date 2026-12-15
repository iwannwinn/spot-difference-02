import {
  birdSilhouette, circle, cloud, ellipse, polygon, roundedRect, seededRandom,
  skyGradient, sunWithRays, thickLine, INK,
} from '../drawing-helpers.js';

// Scene 5 — Desert Oasis: palms, a tent and a camel, 9 differences.
export const desertOasis = {
  id: 'desert-oasis',
  title: 'Desert Oasis',
  subtitle: 'Dates, dunes and one very proud camel',
  timeLimit: 185,
  differences: [
    { id: 'palm-dates', x: 126, y: 158, r: 30, label: 'a bunch of dates was harvested' },
    { id: 'tent-stripe', x: 380, y: 272, r: 40, label: 'the tent lost a stripe' },
    { id: 'camel-blanket', x: 282, y: 282, r: 36, label: 'the camel blanket changed pattern' },
    { id: 'cactus-flower', x: 508, y: 262, r: 28, label: 'the cactus flower bloomed' },
    { id: 'extra-bird', x: 330, y: 84, r: 28, label: 'another bird crossed the sky' },
    { id: 'pond-lily', x: 196, y: 356, r: 30, label: 'a lily pad drifted away' },
    { id: 'clay-jars', x: 462, y: 348, r: 32, label: 'a clay jar disappeared' },
    { id: 'dune-flag', x: 66, y: 252, r: 28, label: 'the dune marker flag changed colour' },
    { id: 'sun-face', x: 486, y: 70, r: 38, label: 'the sun opened its eyes wider' },
  ],
  paint(ctx, alt) {
    skyGradient(ctx, '#6ec6e8', '#bfe8ef', '#ffe3a3');
    // sun (its face changes in the twin)
    sunWithRays(ctx, 486, 70, 34);
    if (alt.has('sun-face')) {
      circle(ctx, 474, 66, 6, '#ffffff', 2);
      circle(ctx, 498, 66, 6, '#ffffff', 2);
      circle(ctx, 474, 66, 3, INK);
      circle(ctx, 498, 66, 3, INK);
    }
    cloud(ctx, 120, 52, 0.7, 'rgba(255,255,255,0.9)');
    cloud(ctx, 300, 40, 0.55, 'rgba(255,255,255,0.8)');
    birdSilhouette(ctx, 250, 92, 0.9, '#3a4a7d');
    birdSilhouette(ctx, 292, 70, 0.7, '#3a4a7d');
    if (alt.has('extra-bird')) birdSilhouette(ctx, 330, 84, 0.8, '#3a4a7d');
    // far dunes
    ctx.fillStyle = '#f2c879';
    ctx.beginPath();
    ctx.moveTo(0, 262);
    ctx.bezierCurveTo(120, 196, 220, 252, 340, 222);
    ctx.bezierCurveTo(440, 198, 520, 238, 560, 224);
    ctx.lineTo(560, 420); ctx.lineTo(0, 420);
    ctx.closePath(); ctx.fill();
    ctx.fillStyle = '#eab464';
    ctx.beginPath();
    ctx.moveTo(0, 318);
    ctx.bezierCurveTo(150, 268, 300, 330, 430, 300);
    ctx.bezierCurveTo(500, 286, 540, 306, 560, 300);
    ctx.lineTo(560, 420); ctx.lineTo(0, 420);
    ctx.closePath(); ctx.fill();
    // dune ripple lines
    const rnd = seededRandom(7);
    ctx.strokeStyle = 'rgba(180,120,50,0.45)';
    ctx.lineWidth = 2.5;
    ctx.lineCap = 'round';
    for (let i = 0; i < 26; i++) {
      const x = rnd() * 520;
      const y = 286 + rnd() * 118;
      ctx.beginPath();
      ctx.moveTo(x, y);
      ctx.quadraticCurveTo(x + 22, y - 6, x + 44, y);
      ctx.stroke();
    }
    paintPond(ctx, alt);
    paintPalm(ctx, 112, 330, 1.15, alt, true);
    paintPalm(ctx, 176, 344, 0.8, null, false);
    paintPalm(ctx, 60, 356, 0.62, null, false);
    paintTent(ctx, alt);
    paintCamel(ctx, alt);
    paintCactus(ctx, 508, 348, 1, alt);
    paintCactus(ctx, 36, 392, 0.55, null);
    // dune marker flag
    thickLine(ctx, 66, 282, 66, 240, 4, INK);
    polygon(ctx, [[66, 240], [94, 248], [66, 257]], alt.has('dune-flag') ? '#128091' : '#e63946', 2.5);
    // clay jars by the tent (one missing in the twin)
    paintJar(ctx, 438, 352, '#c1443c');
    if (!alt.has('clay-jars')) paintJar(ctx, 466, 348, '#e07a5f');
    paintJar(ctx, 492, 356, '#a85751');
    // rocks + dry grass
    for (const [x, y, s] of [[330, 392, 1], [368, 402, 0.7], [96, 404, 0.8]]) {
      ellipse(ctx, x, y, 20 * s, 11 * s, '#b08968');
      ellipse(ctx, x - 6 * s, y - 5 * s, 11 * s, 7 * s, '#c9a37e');
    }
  },
};

function paintPond(ctx, alt) {
  ellipse(ctx, 196, 368, 128, 40, '#2a9db8');
  ellipse(ctx, 196, 362, 116, 33, '#3fb6cf');
  const rnd = seededRandom(53);
  ctx.strokeStyle = 'rgba(255,255,255,0.65)';
  ctx.lineWidth = 3;
  ctx.lineCap = 'round';
  for (let i = 0; i < 14; i++) {
    const x = 96 + rnd() * 200;
    const y = 342 + rnd() * 44;
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.quadraticCurveTo(x + 12, y - 4, x + 24, y);
    ctx.stroke();
  }
  // lily pads (one drifts away in the twin)
  const pads = alt.has('pond-lily') ? [[140, 376], [250, 382]] : [[140, 376], [196, 356], [250, 382]];
  for (const [x, y] of pads) {
    ctx.beginPath();
    ctx.ellipse(x, y, 17, 8, 0, 0.35, Math.PI * 2 - 0.35);
    ctx.lineTo(x, y);
    ctx.closePath();
    ctx.fillStyle = '#2e9e5b';
    ctx.fill();
    ctx.lineWidth = 2;
    ctx.strokeStyle = INK;
    ctx.stroke();
  }
  circle(ctx, 140, 368, 6, '#ff8fab', 2);
  circle(ctx, 250, 374, 6, '#ffd166', 2);
  // reeds at the edge
  for (const x of [84, 96, 300, 312]) {
    thickLine(ctx, x, 386, x - 4, 344, 3.5, '#2e7d43');
    roundedRect(ctx, x - 8, 330, 8, 20, 4, '#8a5a36', 2);
  }
}

function paintPalm(ctx, x, y, scale, alt, withDates) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(scale, scale);
  // curved trunk with rings
  ctx.beginPath();
  ctx.moveTo(-9, 0);
  ctx.quadraticCurveTo(-14, -90, 6, -168);
  ctx.lineTo(22, -164);
  ctx.quadraticCurveTo(8, -88, 11, 0);
  ctx.closePath();
  ctx.fillStyle = '#a9713a';
  ctx.fill();
  ctx.lineWidth = 3;
  ctx.strokeStyle = INK;
  ctx.stroke();
  ctx.strokeStyle = 'rgba(90,58,34,0.7)';
  ctx.lineWidth = 2.5;
  for (let i = 1; i < 6; i++) {
    const ty = -i * 27;
    ctx.beginPath();
    ctx.moveTo(-8 + i * 1.6, ty);
    ctx.quadraticCurveTo(2 + i * 1.6, ty - 5, 13 + i * 1.2, ty);
    ctx.stroke();
  }
  // fronds
  const topX = 14;
  const topY = -168;
  ctx.lineCap = 'round';
  for (let i = 0; i < 9; i++) {
    const spread = (i - 4) / 4; // -1 (far left) to 1 (far right)
    const ex = topX + spread * 82;
    const ey = topY + 16 + Math.abs(spread) * 30;
    ctx.beginPath();
    ctx.moveTo(topX, topY);
    ctx.quadraticCurveTo(topX + spread * 46, topY - 42 + Math.abs(spread) * 12, ex, ey);
    ctx.lineWidth = 8;
    ctx.strokeStyle = i % 2 ? '#2e9e5b' : '#35b06a';
    ctx.stroke();
  }
  // date bunches (the tall palm loses one in the twin)
  if (withDates) {
    const bunches = alt && alt.has('palm-dates') ? [[26, -146]] : [[2, -148], [26, -146]];
    for (const [dx, dy] of bunches) {
      for (let i = 0; i < 7; i++) {
        circle(ctx, dx + (i % 3 - 1) * 8, dy + Math.floor(i / 3) * 10, 6, '#fb8500', 1.8);
      }
    }
  } else {
    circle(ctx, 4, -150, 7, '#7a4a2b', 2);
    circle(ctx, 22, -148, 7, '#8a5a36', 2);
  }
  ctx.restore();
}

function paintTent(ctx, alt) {
  // striped nomad tent
  polygon(ctx, [[338, 344], [408, 226], [478, 344]], '#fff3d6', 3.5);
  ctx.save();
  ctx.beginPath();
  ctx.moveTo(338, 344); ctx.lineTo(408, 226); ctx.lineTo(478, 344);
  ctx.closePath(); ctx.clip();
  const stripes = alt.has('tent-stripe') ? [398, 428] : [368, 398, 428];
  ctx.fillStyle = '#c1443c';
  for (const x of stripes) {
    ctx.beginPath();
    ctx.moveTo(x, 344);
    ctx.lineTo(408 + (x - 408) * 0.16, 226);
    ctx.lineTo(408 + (x + 18 - 408) * 0.16, 226);
    ctx.lineTo(x + 18, 344);
    ctx.closePath(); ctx.fill();
  }
  ctx.restore();
  // doorway flap + rug + lantern
  polygon(ctx, [[388, 344], [408, 282], [428, 344]], '#5b4b9e', 3);
  polygon(ctx, [[408, 282], [428, 344], [408, 344]], '#4a3d85');
  ellipse(ctx, 408, 356, 44, 10, '#c1443c');
  ellipse(ctx, 408, 356, 32, 7, '#ffd166');
  thickLine(ctx, 408, 226, 408, 204, 4, INK);
  polygon(ctx, [[408, 204], [434, 211], [408, 219]], '#ffd166', 2.5);
  thickLine(ctx, 352, 330, 330, 356, 3, INK);
  thickLine(ctx, 464, 330, 486, 356, 3, INK);
  circle(ctx, 408, 262, 15, 'rgba(255,209,102,0.4)');
  roundedRect(ctx, 400, 250, 16, 22, 5, '#ffd166', 2.5);
}

function paintCamel(ctx, alt) {
  ctx.save();
  // Facing the pond, tail toward the tent, so the head stays clear of both.
  ctx.translate(288, 322);
  ctx.scale(-0.95, 0.95);
  ellipse(ctx, 0, 58, 74, 11, 'rgba(160,110,50,0.45)');
  // legs
  for (const dx of [-42, -24, 30, 48]) {
    roundedRect(ctx, dx - 6, 6, 12, 48, 6, '#d9a05b', 2.5);
    ellipse(ctx, dx + 2, 56, 10, 5, '#b07a45');
  }
  // body + two humps
  ellipse(ctx, 0, -12, 62, 30, '#e3aa63');
  ctx.beginPath();
  ctx.arc(-26, -36, 22, Math.PI, 0);
  ctx.fillStyle = '#e3aa63';
  ctx.fill();
  ctx.beginPath();
  ctx.arc(24, -36, 22, Math.PI, 0);
  ctx.fill();
  // saddle blanket between the humps (pattern changes in the twin)
  roundedRect(ctx, -24, -52, 48, 40, 7, '#c1443c', 3);
  if (alt.has('camel-blanket')) {
    for (const dx of [-14, 0, 14]) circle(ctx, dx, -32, 5.5, '#ffd166', 1.8);
  } else {
    ctx.strokeStyle = '#ffd166';
    ctx.lineWidth = 3.5;
    ctx.lineJoin = 'round';
    ctx.beginPath();
    ctx.moveTo(-20, -28);
    for (let i = 0; i < 4; i++) {
      ctx.lineTo(-20 + (i + 0.5) * 10, -40);
      ctx.lineTo(-20 + (i + 1) * 10, -28);
    }
    ctx.stroke();
  }
  for (let i = 0; i < 6; i++) thickLine(ctx, -20 + i * 8, -12, -20 + i * 8, -4, 3, '#ffd166');
  // neck + head
  ctx.beginPath();
  ctx.moveTo(48, -28);
  ctx.quadraticCurveTo(78, -58, 74, -92);
  ctx.lineTo(94, -90);
  ctx.quadraticCurveTo(96, -52, 66, -14);
  ctx.closePath();
  ctx.fillStyle = '#e3aa63';
  ctx.fill();
  ctx.lineWidth = 2.5;
  ctx.strokeStyle = INK;
  ctx.stroke();
  ellipse(ctx, 92, -92, 20, 12, '#e3aa63', 0.25);
  ellipse(ctx, 106, -86, 11, 8, '#f0c084', 0.25);
  circle(ctx, 112, -88, 2.4, INK);
  circle(ctx, 86, -98, 3.2, INK);
  ctx.beginPath();
  ctx.arc(84, -100, 6, Math.PI * 1.05, Math.PI * 1.75);
  ctx.lineWidth = 3;
  ctx.strokeStyle = INK;
  ctx.stroke();
  polygon(ctx, [[72, -104], [78, -118], [86, -104]], '#d9a05b', 2.2);
  // bridle + tassel
  thickLine(ctx, 96, -80, 76, -58, 3.5, '#c1443c');
  circle(ctx, 76, -54, 6, '#ffd166', 2);
  // tail
  ctx.beginPath();
  ctx.moveTo(-60, -26);
  ctx.quadraticCurveTo(-74, 2, -66, 26);
  ctx.lineWidth = 6;
  ctx.lineCap = 'round';
  ctx.strokeStyle = '#d9a05b';
  ctx.stroke();
  circle(ctx, -66, 30, 7, '#7a4a2b');
  ctx.restore();
}

function paintCactus(ctx, x, y, scale, alt) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(scale, scale);
  roundedRect(ctx, -13, -86, 26, 86, 13, '#2e9e5b', 3);
  roundedRect(ctx, -38, -58, 16, 34, 8, '#2e9e5b', 3);
  roundedRect(ctx, -38, -34, 28, 14, 7, '#2e9e5b', 3);
  roundedRect(ctx, 22, -70, 16, 38, 8, '#35b06a', 3);
  roundedRect(ctx, 10, -42, 28, 14, 7, '#35b06a', 3);
  ctx.strokeStyle = 'rgba(20,90,50,0.6)';
  ctx.lineWidth = 2.2;
  for (const dx of [-6, 0, 6]) { ctx.beginPath(); ctx.moveTo(dx, -80); ctx.lineTo(dx, -8); ctx.stroke(); }
  if (alt && alt.has('cactus-flower')) {
    for (let p = 0; p < 6; p++) {
      const a = (p / 6) * Math.PI * 2;
      ellipse(ctx, Math.cos(a) * 9, -92 + Math.sin(a) * 9, 8, 5.5, '#ff6b9d', a);
    }
    circle(ctx, 0, -92, 5.5, '#ffd166', 2);
  } else {
    circle(ctx, 0, -90, 5, '#ff8fab', 2);
  }
  ctx.restore();
}

function paintJar(ctx, x, y, colour) {
  ctx.save();
  ctx.translate(x, y);
  ctx.beginPath();
  ctx.moveTo(-7, -30);
  ctx.lineTo(7, -30);
  ctx.quadraticCurveTo(16, -16, 14, 0);
  ctx.quadraticCurveTo(12, 14, 0, 14);
  ctx.quadraticCurveTo(-12, 14, -14, 0);
  ctx.quadraticCurveTo(-16, -16, -7, -30);
  ctx.closePath();
  ctx.fillStyle = colour;
  ctx.fill();
  ctx.lineWidth = 2.5;
  ctx.strokeStyle = INK;
  ctx.stroke();
  thickLine(ctx, -12, -8, 12, -8, 3, '#ffd166');
  ellipse(ctx, 0, -31, 8, 3.5, '#7a4a2b');
  ctx.restore();
}
