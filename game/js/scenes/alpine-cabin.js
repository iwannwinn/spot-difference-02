import {
  circle, crescentMoon, ellipse, pineTree, polygon, roundedRect, seededRandom,
  skyGradient, starField, thickLine, windowWithCross, INK,
} from '../drawing-helpers.js';

// Scene 4 — Alpine Cabin: snow, pine trees and a snowman, 9 differences.
export const alpineCabin = {
  id: 'alpine-cabin',
  title: 'Alpine Cabin',
  subtitle: 'Snow boots, cocoa and one cheeky fox',
  timeLimit: 190,
  differences: [
    { id: 'peak-snowcap', x: 150, y: 96, r: 36, label: 'the mountain snowcap shrank' },
    { id: 'cabin-window', x: 196, y: 252, r: 28, label: 'a cabin window went dark' },
    { id: 'icicles', x: 262, y: 238, r: 30, label: 'an icicle snapped off' },
    { id: 'snowman-scarf', x: 448, y: 262, r: 32, label: 'the snowman swapped scarves' },
    { id: 'snowman-nose', x: 448, y: 238, r: 26, label: 'the carrot nose flipped direction' },
    { id: 'pine-snow', x: 66, y: 238, r: 34, label: 'snow slid off the pine tree' },
    { id: 'ski-colour', x: 318, y: 318, r: 32, label: 'the skis were repainted' },
    { id: 'extra-fox', x: 512, y: 356, r: 34, label: 'a fox trotted into the snow' },
    { id: 'sled-position', x: 120, y: 362, r: 36, label: 'the sled slid downhill' },
  ],
  paint(ctx, alt) {
    skyGradient(ctx, '#2b3a7d', '#6a7fc9', '#cfd8f5');
    starField(ctx, 99, 70, 170);
    crescentMoon(ctx, 508, 58, 26, '#fff3d6', '#33448c');
    paintMountains(ctx, alt);
    // snowy ground with drifts
    ctx.fillStyle = '#eef3ff';
    ctx.beginPath();
    ctx.moveTo(0, 300);
    ctx.bezierCurveTo(140, 278, 300, 312, 430, 292);
    ctx.bezierCurveTo(500, 282, 540, 296, 560, 290);
    ctx.lineTo(560, 420);
    ctx.lineTo(0, 420);
    ctx.closePath();
    ctx.fill();
    ellipse(ctx, 110, 398, 130, 24, '#dde7fb');
    ellipse(ctx, 452, 404, 140, 22, '#dde7fb');
    // falling snow
    const rnd = seededRandom(123);
    ctx.fillStyle = 'rgba(255,255,255,0.9)';
    for (let i = 0; i < 80; i++) circle(ctx, rnd() * 560, rnd() * 400, 1.4 + rnd() * 2.4, 'rgba(255,255,255,0.85)');
    paintPineCluster(ctx, alt);
    paintCabin(ctx, alt);
    paintSnowman(ctx, alt);
    paintSkis(ctx, alt);
    if (alt.has('extra-fox')) paintFox(ctx, 512, 356);
    // sled: original by the cabin, twin slid left and down
    if (alt.has('sled-position')) paintSled(ctx, 74, 384);
    else paintSled(ctx, 120, 362);
    // footprints in the snow
    ctx.fillStyle = 'rgba(160,180,220,0.7)';
    for (let i = 0; i < 7; i++) {
      ellipse(ctx, 250 + i * 26, 378 + (i % 2) * 9, 7, 4, 'rgba(160,180,220,0.7)', 0.4);
    }
    // lantern on a post lighting the path
    thickLine(ctx, 352, 372, 352, 316, 6, '#4a3260');
    circle(ctx, 352, 306, 24, 'rgba(255,209,102,0.35)');
    roundedRect(ctx, 340, 292, 24, 28, 6, '#ffd166', 3);
    polygon(ctx, [[336, 294], [352, 280], [368, 294]], '#26304f', 2.5);
  },
};

function paintMountains(ctx, alt) {
  polygon(ctx, [[-20, 300], [150, 78], [320, 300]], '#5a6bb0', 3);
  polygon(ctx, [[210, 300], [392, 104], [560, 300]], '#48569c', 3);
  polygon(ctx, [[330, 300], [486, 140], [580, 300]], '#5a6bb0', 3);
  // snowcaps; the big peak's cap shrinks in the twin
  const cap = alt.has('peak-snowcap') ? 0.55 : 1;
  polygon(ctx, [
    [150, 78],
    [150 + 52 * cap, 78 + 62 * cap],
    [150 + 26 * cap, 78 + 44 * cap],
    [150 + 4 * cap, 78 + 66 * cap],
    [150 - 24 * cap, 78 + 42 * cap],
    [150 - 50 * cap, 78 + 60 * cap],
  ], '#ffffff');
  polygon(ctx, [[392, 104], [434, 152], [412, 140], [394, 158], [374, 138], [352, 150]], '#ffffff');
  polygon(ctx, [[486, 140], [516, 176], [498, 166], [484, 180], [468, 164], [456, 174]], '#ffffff');
  // rocky shading
  polygon(ctx, [[150, 78], [320, 300], [196, 300]], 'rgba(38,48,79,0.20)');
  polygon(ctx, [[392, 104], [560, 300], [448, 300]], 'rgba(38,48,79,0.20)');
}

function paintPineCluster(ctx, alt) {
  pineTree(ctx, 66, 322, 1.15, '#14532d');
  if (!alt.has('pine-snow')) {
    ellipse(ctx, 66, 238, 26, 10, '#ffffff');
    ellipse(ctx, 50, 268, 20, 8, '#ffffff');
    ellipse(ctx, 84, 268, 18, 8, '#ffffff');
  }
  pineTree(ctx, 522, 330, 1.0, '#14532d');
  ellipse(ctx, 522, 252, 22, 9, '#ffffff');
  pineTree(ctx, 392, 318, 0.78, '#1b6b3a');
  ellipse(ctx, 392, 258, 17, 7, '#ffffff');
  pineTree(ctx, 116, 306, 0.66, '#1b6b3a');
  pineTree(ctx, 470, 306, 0.6, '#14532d');
}

function paintCabin(ctx, alt) {
  // log walls
  roundedRect(ctx, 150, 222, 168, 104, 8, '#8a5a36', 3.5);
  ctx.strokeStyle = 'rgba(90,58,34,0.75)';
  ctx.lineWidth = 3;
  for (let y = 240; y < 324; y += 16) { ctx.beginPath(); ctx.moveTo(154, y); ctx.lineTo(314, y); ctx.stroke(); }
  for (const x of [150, 318]) for (let y = 232; y < 326; y += 16) circle(ctx, x, y, 6, '#a9713a', 2);
  // snowy roof
  polygon(ctx, [[132, 228], [234, 152], [336, 228]], '#5a3a22', 3.5);
  polygon(ctx, [[132, 228], [234, 152], [336, 228], [318, 228], [234, 168], [150, 228]], '#ffffff');
  // chimney + smoke curls, seated into the roof slope
  roundedRect(ctx, 260, 122, 28, 72, 4, '#7c8595', 3);
  ellipse(ctx, 274, 108, 13, 10, 'rgba(255,255,255,0.9)');
  ellipse(ctx, 286, 90, 10, 8, 'rgba(255,255,255,0.75)');
  ellipse(ctx, 300, 74, 8, 6, 'rgba(255,255,255,0.6)');
  // icicles along the eave; one missing in the twin
  const icicleX = [168, 196, 224, 262, 290, 314];
  icicleX.forEach((x, i) => {
    if (alt.has('icicles') && i === 3) return;
    const len = 20 + (i % 3) * 8;
    polygon(ctx, [[x - 5, 226], [x + 5, 226], [x, 226 + len]], 'rgba(191,232,239,0.95)', 1.6);
  });
  // door with wreath
  roundedRect(ctx, 222, 258, 42, 68, 8, '#5b4b9e', 3.5);
  circle(ctx, 243, 282, 13, '#2e7d43', 2.5);
  circle(ctx, 243, 282, 7, '#5b4b9e');
  for (let i = 0; i < 6; i++) {
    const a = (i / 6) * Math.PI * 2;
    circle(ctx, 243 + Math.cos(a) * 10, 282 + Math.sin(a) * 10, 2.6, '#e63946');
  }
  circle(ctx, 256, 298, 3.5, '#ffd166', 1.8);
  // windows: left one goes dark in the twin
  const leftGlass = alt.has('cabin-window') ? '#33415e' : '#ffd166';
  windowWithCross(ctx, 172, 242, 42, 42, leftGlass, '#5a3a22');
  windowWithCross(ctx, 276, 242, 42, 42, '#ffd166', '#5a3a22');
  if (!alt.has('cabin-window')) circle(ctx, 193, 263, 26, 'rgba(255,209,102,0.28)');
  circle(ctx, 297, 263, 26, 'rgba(255,209,102,0.28)');
  // wood pile
  for (let row = 0; row < 3; row++) {
    for (let i = 0; i < 3 - (row === 2 ? 1 : 0); i++) {
      circle(ctx, 332 + i * 17 + row * 6, 316 - row * 15, 8.5, '#c98d54', 2.2);
      circle(ctx, 332 + i * 17 + row * 6, 316 - row * 15, 3.5, '#a9713a');
    }
  }
}

function paintSnowman(ctx, alt) {
  ellipse(ctx, 448, 356, 52, 12, 'rgba(160,180,220,0.55)');
  circle(ctx, 448, 322, 36, '#ffffff', 3);
  circle(ctx, 448, 272, 27, '#ffffff', 3);
  circle(ctx, 448, 234, 20, '#ffffff', 3);
  // buttons
  circle(ctx, 448, 266, 3.4, INK);
  circle(ctx, 448, 282, 3.4, INK);
  circle(ctx, 448, 314, 3.6, INK);
  circle(ctx, 448, 332, 3.6, INK);
  // stick arms, one waving
  thickLine(ctx, 424, 272, 388, 244, 5, '#7a4a2b');
  thickLine(ctx, 392, 248, 382, 232, 3.5, '#7a4a2b');
  thickLine(ctx, 472, 272, 504, 252, 5, '#7a4a2b');
  thickLine(ctx, 500, 256, 510, 242, 3.5, '#7a4a2b');
  // face: coal eyes, smile, carrot nose (flips in the twin)
  circle(ctx, 441, 230, 2.8, INK);
  circle(ctx, 455, 230, 2.8, INK);
  ctx.beginPath();
  ctx.arc(448, 238, 9, 0.2 * Math.PI, 0.8 * Math.PI);
  ctx.lineWidth = 2.4;
  ctx.strokeStyle = INK;
  ctx.stroke();
  if (alt.has('snowman-nose')) polygon(ctx, [[446, 234], [446, 242], [418, 238]], '#fb8500', 2);
  else polygon(ctx, [[450, 234], [450, 242], [478, 238]], '#fb8500', 2);
  circle(ctx, 434, 240, 5, 'rgba(255,139,171,0.65)');
  circle(ctx, 462, 240, 5, 'rgba(255,139,171,0.65)');
  // scarf
  const scarf = alt.has('snowman-scarf') ? '#2ec4b6' : '#e63946';
  roundedRect(ctx, 424, 250, 48, 15, 7, scarf, 2.5);
  roundedRect(ctx, 458, 260, 15, 34, 6, scarf, 2.5);
  thickLine(ctx, 460, 294, 460, 302, 3, scarf);
  thickLine(ctx, 466, 294, 466, 302, 3, scarf);
  thickLine(ctx, 472, 294, 472, 302, 3, scarf);
  // top hat
  roundedRect(ctx, 430, 196, 36, 24, 4, '#26304f', 2.5);
  roundedRect(ctx, 420, 216, 56, 9, 4, '#26304f', 2.5);
  roundedRect(ctx, 430, 210, 36, 8, 3, '#e63946');
}

function paintSkis(ctx, alt) {
  const ski = alt.has('ski-colour') ? '#8e5bd6' : '#e63946';
  ctx.save();
  ctx.translate(318, 318);
  ctx.rotate(0.32);
  for (const dx of [-11, 11]) {
    roundedRect(ctx, dx - 6, -52, 12, 104, 6, ski, 2.5);
    thickLine(ctx, dx, -40, dx, 40, 3.5, '#ffffff');
    roundedRect(ctx, dx - 8, -6, 16, 14, 3, '#26304f', 2);
  }
  ctx.restore();
  thickLine(ctx, 292, 282, 282, 352, 4, '#7c8595');
  circle(ctx, 293, 278, 5, '#26304f', 2);
  thickLine(ctx, 344, 282, 354, 352, 4, '#7c8595');
  circle(ctx, 343, 278, 5, '#26304f', 2);
}

function paintSled(ctx, x, y) {
  ctx.save();
  ctx.translate(x, y);
  ctx.strokeStyle = '#8a5a36';
  ctx.lineWidth = 5;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(-44, 18);
  ctx.lineTo(38, 18);
  ctx.quadraticCurveTo(54, 18, 52, 2);
  ctx.stroke();
  for (const dx of [-30, -6, 18]) thickLine(ctx, dx, 16, dx, 2, 5, '#8a5a36');
  for (let i = 0; i < 4; i++) roundedRect(ctx, -46, -12 + i * 1, 92, 7, 3, i % 2 ? '#c1443c' : '#e07a5f', 2);
  thickLine(ctx, 50, 4, 76, -8, 3, '#5a3a22');
  ctx.restore();
}

function paintFox(ctx, x, y) {
  ctx.save();
  ctx.translate(x, y);
  ellipse(ctx, 0, 22, 40, 8, 'rgba(160,180,220,0.6)');
  // big tail with white tip
  ctx.beginPath();
  ctx.ellipse(34, 2, 26, 13, -0.7, 0, Math.PI * 2);
  ctx.fillStyle = '#f4845f';
  ctx.fill();
  ctx.lineWidth = 2.5;
  ctx.strokeStyle = INK;
  ctx.stroke();
  ellipse(ctx, 50, -8, 11, 8, '#ffffff', -0.7);
  ellipse(ctx, 0, 0, 30, 17, '#f4845f');
  ellipse(ctx, -4, 8, 20, 10, '#fff3d6');
  for (const dx of [-18, 14]) {
    roundedRect(ctx, dx - 5, 10, 10, 16, 4, '#e06a3b', 2);
    ellipse(ctx, dx, 27, 8, 4.5, '#26304f');
  }
  circle(ctx, -32, -12, 15, '#f4845f', 2.5);
  polygon(ctx, [[-44, -20], [-42, -38], [-32, -26]], '#f4845f', 2.5);
  polygon(ctx, [[-28, -26], [-20, -40], [-16, -24]], '#f4845f', 2.5);
  polygon(ctx, [[-42, -24], [-41, -34], [-35, -26]], '#26304f');
  polygon(ctx, [[-26, -28], [-21, -36], [-19, -26]], '#26304f');
  polygon(ctx, [[-46, -8], [-30, -4], [-44, 4]], '#fff3d6', 2);
  circle(ctx, -45, -7, 3.2, INK);
  circle(ctx, -34, -15, 2.6, INK);
  ctx.restore();
}
