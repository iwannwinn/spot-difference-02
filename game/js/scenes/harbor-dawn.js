import {
  circle, cloud, ellipse, flagOnPole, polygon, roundedRect, seededRandom,
  skyGradient, sunWithRays, textLabel, thickLine, birdSilhouette, INK,
} from '../drawing-helpers.js';

// Scene 1 — Harbor Dawn: warm-up scene, big friendly shapes, 9 differences.
export const harborDawn = {
  id: 'harbor-dawn',
  title: 'Harbor Dawn',
  subtitle: 'Gulls, crates and one sleepy lighthouse',
  timeLimit: 210,
  differences: [
    { id: 'lighthouse-flag', x: 492, y: 52, r: 30, label: 'the lighthouse flag changed colour' },
    { id: 'missing-gull', x: 196, y: 66, r: 28, label: 'a gull flew away' },
    { id: 'sail-stripes', x: 168, y: 218, r: 42, label: 'the big sail lost its stripes' },
    { id: 'extra-cloud', x: 352, y: 58, r: 38, label: 'an extra little cloud drifted in' },
    { id: 'lighthouse-window', x: 478, y: 168, r: 26, label: 'the lighthouse window went dark' },
    { id: 'buoy-colour', x: 332, y: 318, r: 30, label: 'the buoy was repainted' },
    { id: 'jumping-fish', x: 258, y: 342, r: 30, label: 'a fish leapt out of the water' },
    { id: 'dock-crate', x: 96, y: 356, r: 34, label: 'a crate vanished from the dock' },
    { id: 'rowboat-lantern', x: 364, y: 264, r: 28, label: 'the rowboat lantern went out' },
  ],
  paint(ctx, alt) {
    skyGradient(ctx, '#8fd0e8', '#ffd9a0', '#ffb98a');
    sunWithRays(ctx, 78, 74, 34);
    cloud(ctx, 210, 52, 0.85, 'rgba(255,255,255,0.92)');
    cloud(ctx, 120, 122, 0.6, 'rgba(255,255,255,0.8)');
    if (alt.has('extra-cloud')) cloud(ctx, 352, 58, 0.62, 'rgba(255,255,255,0.95)');
    else cloud(ctx, 352, 58, 0.62, 'rgba(255,255,255,0.0)');
    cloud(ctx, 430, 96, 0.55, 'rgba(255,255,255,0.75)');
    // gulls
    birdSilhouette(ctx, 150, 84, 1);
    if (!alt.has('missing-gull')) birdSilhouette(ctx, 196, 66, 0.85);
    birdSilhouette(ctx, 248, 96, 0.7);
    birdSilhouette(ctx, 300, 70, 0.6);
    // distant headland + sea
    polygon(ctx, [[0, 208], [120, 168], [250, 196], [360, 176], [560, 204], [560, 240], [0, 240]], '#7fb08a');
    const sea = ctx.createLinearGradient(0, 226, 0, 420);
    sea.addColorStop(0, '#2a9db8');
    sea.addColorStop(1, '#146b8a');
    ctx.fillStyle = sea;
    ctx.fillRect(0, 226, 560, 194);
    const rnd = seededRandom(41);
    ctx.strokeStyle = 'rgba(255,255,255,0.55)';
    ctx.lineWidth = 3;
    ctx.lineCap = 'round';
    for (let i = 0; i < 46; i++) {
      const x = 14 + rnd() * 532;
      const y = 240 + rnd() * 150;
      const w = 12 + rnd() * 22;
      ctx.beginPath();
      ctx.moveTo(x, y);
      ctx.quadraticCurveTo(x + w / 2, y - 5, x + w, y);
      ctx.stroke();
    }
    // sun glitter path
    ctx.fillStyle = 'rgba(255,209,102,0.35)';
    for (let i = 0; i < 9; i++) ellipse(ctx, 78 + (i % 3 - 1) * 14, 248 + i * 18, 26 - i, 4, 'rgba(255,209,102,0.4)');
    paintLighthouse(ctx, alt);
    paintSailboat(ctx, alt);
    paintRowboat(ctx, alt);
    // buoy
    const buoy = alt.has('buoy-colour') ? '#8e5bd6' : '#ff7b3f';
    polygon(ctx, [[332, 292], [348, 330], [316, 330]], buoy, 3);
    roundedRect(ctx, 318, 308, 28, 9, 4, '#ffffff', 2);
    circle(ctx, 332, 288, 6, '#ffd166', 2.5);
    ellipse(ctx, 332, 336, 26, 6, 'rgba(255,255,255,0.45)');
    // jumping fish (altered twin only)
    if (alt.has('jumping-fish')) {
      ctx.save();
      ctx.translate(258, 342);
      ctx.rotate(-0.5);
      ellipse(ctx, 0, 0, 24, 11, '#ffb703');
      polygon(ctx, [[-20, 0], [-36, -12], [-36, 12]], '#fb8500', 2.5);
      circle(ctx, 13, -3, 3.4, INK);
      ctx.restore();
      ellipse(ctx, 258, 362, 30, 6, 'rgba(255,255,255,0.6)');
    }
    paintDock(ctx, alt);
  },
};

function paintLighthouse(ctx, alt) {
  // rocks
  ellipse(ctx, 478, 252, 74, 26, '#6b7280');
  ellipse(ctx, 440, 262, 40, 18, '#596273');
  ellipse(ctx, 520, 264, 42, 18, '#7c8595');
  // tower with bands
  polygon(ctx, [[452, 248], [462, 104], [494, 104], [504, 248]], '#ffffff', 3);
  ctx.save();
  ctx.beginPath();
  ctx.moveTo(452, 248); ctx.lineTo(462, 104); ctx.lineTo(494, 104); ctx.lineTo(504, 248);
  ctx.closePath(); ctx.clip();
  ctx.fillStyle = '#e63946';
  ctx.fillRect(448, 132, 64, 26);
  ctx.fillRect(448, 186, 64, 26);
  ctx.restore();
  // lamp room + roof
  roundedRect(ctx, 460, 78, 36, 28, 5, '#ffe9a8', 3);
  thickLine(ctx, 478, 80, 478, 104, 3, INK);
  polygon(ctx, [[454, 80], [478, 58], [502, 80]], '#26304f', 3);
  flagOnPole(ctx, 478, 60, 26, alt.has('lighthouse-flag') ? '#128091' : '#e63946', 1);
  // door + window
  roundedRect(ctx, 466, 214, 24, 34, 10, '#5b4b9e', 3);
  circle(ctx, 484, 232, 3, '#ffd166');
  const lit = !alt.has('lighthouse-window');
  roundedRect(ctx, 467, 157, 22, 22, 5, lit ? '#ffd166' : '#33415e', 3);
  if (lit) circle(ctx, 478, 168, 15, 'rgba(255,209,102,0.35)');
  // keeper's cottage
  roundedRect(ctx, 392, 216, 52, 36, 4, '#fff3d6', 3);
  polygon(ctx, [[386, 218], [418, 196], [450, 218]], '#b5542d', 3);
  roundedRect(ctx, 408, 228, 18, 24, 4, '#128091', 2.5);
  roundedRect(ctx, 396, 224, 12, 12, 3, '#bfe8ef', 2);
}

function paintSailboat(ctx, alt) {
  // hull
  polygon(ctx, [[104, 292], [238, 292], [216, 324], [126, 324]], '#b5542d', 3);
  roundedRect(ctx, 104, 284, 134, 12, 5, '#7a4a2b', 2.5);
  textLabel(ctx, 'WREN', 171, 308, 15, '#ffe9a8');
  // mast + sails
  thickLine(ctx, 171, 288, 171, 150, 5, '#5a3a22');
  polygon(ctx, [[178, 158], [178, 282], [232, 282]], '#fff7e8', 3);
  polygon(ctx, [[164, 166], [164, 282], [112, 282]], '#ffe9a8', 3);
  if (!alt.has('sail-stripes')) {
    ctx.save();
    ctx.beginPath();
    ctx.moveTo(178, 158); ctx.lineTo(178, 282); ctx.lineTo(232, 282);
    ctx.closePath(); ctx.clip();
    ctx.fillStyle = '#ff6b57';
    for (const y of [196, 228, 260]) ctx.fillRect(172, y, 66, 13);
    ctx.restore();
  }
  flagOnPole(ctx, 171, 152, 20, '#128091', 1);
  // sailor + crates on deck
  circle(ctx, 140, 272, 9, '#f2c49b', 2.5);
  polygon(ctx, [[128, 266], [152, 266], [146, 256], [134, 256]], '#ffd166', 2.5);
  roundedRect(ctx, 196, 264, 22, 20, 3, '#c98d54', 2.5);
  ellipse(ctx, 171, 332, 74, 8, 'rgba(255,255,255,0.4)');
}

function paintRowboat(ctx, alt) {
  polygon(ctx, [[356, 300], [452, 300], [434, 326], [372, 326]], '#128091', 3);
  roundedRect(ctx, 356, 293, 96, 10, 5, '#0d5c68', 2.5);
  thickLine(ctx, 388, 300, 356, 330, 5, '#7a4a2b');
  thickLine(ctx, 420, 300, 452, 330, 5, '#7a4a2b');
  // fisher with rod
  circle(ctx, 404, 272, 10, '#8d5a3b', 2.5);
  polygon(ctx, [[390, 266], [418, 266], [410, 254], [398, 254]], '#e63946', 2.5);
  roundedRect(ctx, 394, 282, 20, 16, 5, '#ffd166', 2.5);
  thickLine(ctx, 412, 286, 462, 252, 3.5, INK);
  thickLine(ctx, 462, 252, 462, 292, 1.8, 'rgba(255,255,255,0.85)');
  circle(ctx, 462, 296, 4, '#ff6b57', 2);
  // stern lantern
  thickLine(ctx, 364, 296, 364, 272, 4, INK);
  const on = !alt.has('rowboat-lantern');
  if (on) circle(ctx, 364, 264, 17, 'rgba(255,209,102,0.4)');
  roundedRect(ctx, 355, 254, 18, 20, 4, on ? '#ffd166' : '#8a93a8', 2.5);
  ellipse(ctx, 404, 334, 56, 7, 'rgba(255,255,255,0.35)');
}

function paintDock(ctx, alt) {
  ctx.fillStyle = '#8a5a36';
  ctx.fillRect(0, 372, 300, 48);
  ctx.strokeStyle = '#6e4525';
  ctx.lineWidth = 3;
  for (let x = 18; x < 300; x += 36) { ctx.beginPath(); ctx.moveTo(x, 374); ctx.lineTo(x, 420); ctx.stroke(); }
  thickLine(ctx, 0, 374, 300, 374, 5, '#5a3a22');
  for (const x of [26, 140, 254]) roundedRect(ctx, x, 360, 14, 34, 4, '#6e4525', 2.5);
  // crates: the middle stack loses one crate in the twin
  roundedRect(ctx, 58, 338, 38, 34, 4, '#c98d54', 3);
  thickLine(ctx, 58, 338, 96, 372, 3, '#8a5a36');
  thickLine(ctx, 96, 338, 58, 372, 3, '#8a5a36');
  if (!alt.has('dock-crate')) {
    roundedRect(ctx, 78, 306, 36, 32, 4, '#dda15e', 3);
    thickLine(ctx, 78, 306, 114, 338, 3, '#a9713a');
    thickLine(ctx, 114, 306, 78, 338, 3, '#a9713a');
  }
  roundedRect(ctx, 150, 342, 34, 30, 4, '#b07a45', 3);
  // barrels + rope coil + gull on a post
  for (const x of [206, 238]) {
    roundedRect(ctx, x, 336, 28, 38, 9, '#7a4a2b', 3);
    thickLine(ctx, x + 2, 348, x + 26, 348, 3, '#c9cedb');
    thickLine(ctx, x + 2, 362, x + 26, 362, 3, '#c9cedb');
  }
  ellipse(ctx, 128, 366, 20, 7, '#d9b380');
  ellipse(ctx, 128, 366, 12, 4, '#b98d54');
  ellipse(ctx, 261, 352, 13, 9, '#ffffff');
  circle(ctx, 272, 344, 7, '#ffffff', 2);
  polygon(ctx, [[278, 344], [288, 347], [278, 350]], '#ffb703');
  circle(ctx, 274, 342, 1.8, INK);
}
