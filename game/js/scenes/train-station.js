import {
  circle, cloud, ellipse, polygon, roundedRect, seededRandom, skyGradient,
  textLabel, thickLine, windowWithCross, INK,
} from '../drawing-helpers.js';

// Scene 7 — Pinewick Station: a cheerful train and a big clock, 9 differences.
export const trainStation = {
  id: 'train-station',
  title: 'Pinewick Station',
  subtitle: 'Suitcases, pigeons and the 4:10 to somewhere',
  timeLimit: 175,
  differences: [
    { id: 'clock-hands', x: 96, y: 108, r: 36, label: 'the station clock tells a different time' },
    { id: 'sign-letter', x: 330, y: 84, r: 40, label: 'a letter fell off the station sign' },
    { id: 'passenger-hat', x: 398, y: 246, r: 30, label: 'a passenger put on a hat' },
    { id: 'train-lamp', x: 518, y: 276, r: 28, label: 'the train headlamp went out' },
    { id: 'suitcase-colour', x: 150, y: 356, r: 34, label: 'a suitcase was swapped' },
    { id: 'extra-pigeon', x: 252, y: 372, r: 30, label: 'another pigeon joined the platform' },
    { id: 'poster-sun', x: 196, y: 196, r: 32, label: 'the travel poster lost its sun' },
    { id: 'steam-puff', x: 470, y: 140, r: 34, label: 'the steam puff grew' },
    { id: 'bench-cat', x: 66, y: 322, r: 32, label: 'the bench cat rolled over' },
  ],
  paint(ctx, alt) {
    skyGradient(ctx, '#8fd0e8', '#d8f0f7', '#fef3c7');
    cloud(ctx, 180, 46, 0.75);
    cloud(ctx, 452, 38, 0.6, 'rgba(255,255,255,0.9)');
    paintStationBuilding(ctx, alt);
    paintClockTower(ctx, alt);
    // platform + tracks
    ctx.fillStyle = '#9aa3b8';
    ctx.fillRect(0, 330, 560, 90);
    ctx.fillStyle = '#7c8595';
    ctx.fillRect(0, 330, 560, 12);
    ctx.strokeStyle = 'rgba(70,80,105,0.55)';
    ctx.lineWidth = 2.5;
    for (let x = 30; x < 560; x += 54) { ctx.beginPath(); ctx.moveTo(x, 346); ctx.lineTo(x - 14, 420); ctx.stroke(); }
    ctx.fillStyle = '#ffd166';
    ctx.fillRect(0, 344, 560, 6);
    paintTrain(ctx, alt);
    paintBenchAndCat(ctx, alt);
    paintLuggage(ctx, alt);
    paintPigeons(ctx, alt);
    paintLampPost(ctx, 536, 348);
    paintLampPost(ctx, 36, 348);
  },
};

function paintStationBuilding(ctx, alt) {
  roundedRect(ctx, 150, 118, 330, 214, 8, '#e8b08a', 3.5);
  ctx.strokeStyle = 'rgba(160,90,60,0.5)';
  ctx.lineWidth = 2.5;
  for (let y = 146; y < 330; y += 24) { ctx.beginPath(); ctx.moveTo(154, y); ctx.lineTo(476, y); ctx.stroke(); }
  // canopy roof
  polygon(ctx, [[136, 132], [188, 96], [442, 96], [494, 132]], '#5b4b9e', 3.5);
  for (let i = 0; i < 12; i++) circle(ctx, 152 + i * 30, 134, 10, i % 2 ? '#6d5cb8' : '#5b4b9e', 2);
  // station sign (a letter drops in the twin)
  roundedRect(ctx, 218, 58, 224, 44, 12, '#26304f', 3.5);
  textLabel(ctx, alt.has('sign-letter') ? 'PINEW CK' : 'PINEWICK', 330, 81, 32, '#ffd166');
  thickLine(ctx, 248, 102, 248, 118, 5, INK);
  thickLine(ctx, 412, 102, 412, 118, 5, INK);
  // arched windows + door
  for (const wx of [176, 248, 392]) {
    ctx.beginPath();
    ctx.moveTo(wx, 268);
    ctx.lineTo(wx, 196);
    ctx.arc(wx + 24, 196, 24, Math.PI, 0);
    ctx.lineTo(wx + 48, 268);
    ctx.closePath();
    ctx.fillStyle = '#bfe8ef';
    ctx.fill();
    ctx.lineWidth = 3.5;
    ctx.strokeStyle = INK;
    ctx.stroke();
    thickLine(ctx, wx + 24, 174, wx + 24, 268, 3, '#ffffff');
    thickLine(ctx, wx + 2, 222, wx + 46, 222, 3, '#ffffff');
  }
  roundedRect(ctx, 306, 216, 52, 116, 20, '#128091', 3.5);
  circle(ctx, 332, 246, 13, '#bfe8ef', 3);
  circle(ctx, 350, 282, 4, '#ffd166', 2);
  // travel poster (its sun vanishes in the twin)
  roundedRect(ctx, 168, 160, 56, 72, 6, '#fff7e8', 3);
  ctx.save();
  ctx.beginPath();
  ctx.roundRect(172, 164, 48, 64, 4);
  ctx.clip();
  ctx.fillStyle = '#8fd0e8';
  ctx.fillRect(172, 164, 48, 64);
  if (!alt.has('poster-sun')) circle(ctx, 206, 182, 10, '#ffd166', 2.2);
  polygon(ctx, [[172, 228], [192, 196], [206, 216], [216, 202], [220, 228]], '#5dbb63');
  ctx.restore();
  textLabel(ctx, 'VISIT', 196, 244, 13, '#c1443c');
  // hanging flower baskets
  for (const bx of [272, 368]) {
    thickLine(ctx, bx, 140, bx, 158, 3, INK);
    polygon(ctx, [[bx - 20, 158], [bx + 20, 158], [bx + 12, 178], [bx - 12, 178]], '#7a4a2b', 2.5);
    for (let i = 0; i < 6; i++) circle(ctx, bx - 16 + i * 6.5, 154 - (i % 2) * 5, 6, ['#ff6b9d', '#ffd166', '#c084fc'][i % 3]);
  }
}

function paintClockTower(ctx, alt) {
  roundedRect(ctx, 52, 140, 88, 192, 8, '#d98e63', 3.5);
  ctx.strokeStyle = 'rgba(140,75,45,0.55)';
  ctx.lineWidth = 2.5;
  for (let y = 168; y < 330; y += 26) { ctx.beginPath(); ctx.moveTo(56, y); ctx.lineTo(136, y); ctx.stroke(); }
  polygon(ctx, [[42, 146], [96, 84], [150, 146]], '#c1443c', 3.5);
  circle(ctx, 96, 80, 7, '#ffd166', 2.5);
  // clock face; hands move in the twin
  circle(ctx, 96, 108, 34, '#fff7e8', 4);
  for (let i = 0; i < 12; i++) {
    const a = (i / 12) * Math.PI * 2;
    thickLine(ctx, 96 + Math.cos(a) * 26, 108 + Math.sin(a) * 26, 96 + Math.cos(a) * 30, 108 + Math.sin(a) * 30, 3, INK);
  }
  const hourA = alt.has('clock-hands') ? -0.5 : -2.2;
  const minA = alt.has('clock-hands') ? 2.4 : 0.35;
  thickLine(ctx, 96, 108, 96 + Math.cos(hourA) * 17, 108 + Math.sin(hourA) * 17, 5, INK);
  thickLine(ctx, 96, 108, 96 + Math.cos(minA) * 25, 108 + Math.sin(minA) * 25, 3.5, '#c1443c');
  circle(ctx, 96, 108, 4.5, INK);
  windowWithCross(ctx, 76, 196, 40, 48, '#ffd166', '#ffffff');
  roundedRect(ctx, 74, 272, 44, 60, 18, '#5b4b9e', 3);
  circle(ctx, 110, 304, 3.5, '#ffd166');
}

function paintTrain(ctx, alt) {
  // steam puffs above the chimney (bigger in the twin)
  const puff = alt.has('steam-puff') ? 1.6 : 1;
  ellipse(ctx, 470, 142, 20 * puff, 15 * puff, 'rgba(255,255,255,0.95)');
  ellipse(ctx, 492, 122, 15 * puff, 11 * puff, 'rgba(255,255,255,0.85)');
  ellipse(ctx, 512, 104, 11 * puff, 8 * puff, 'rgba(255,255,255,0.7)');
  // carriage
  roundedRect(ctx, 252, 218, 176, 92, 14, '#128091', 3.5);
  roundedRect(ctx, 252, 218, 176, 22, 10, '#0d5c68', 3);
  textLabel(ctx, 'PINEWICK LINE', 340, 294, 15, '#ffe9a8');
  const passengers = [
    { x: 282, skin: '#f2c49b', hair: '#5a3a22' },
    { x: 340, skin: '#8d5a3b', hair: '#26304f' },
    { x: 398, skin: '#f2c49b', hair: '#c1443c' },
  ];
  passengers.forEach((p, i) => {
    roundedRect(ctx, p.x - 22, 248, 44, 42, 9, '#bfe8ef', 3);
    circle(ctx, p.x, 268, 13, p.skin, 2.5);
    ctx.beginPath();
    ctx.arc(p.x, 266, 13, Math.PI, 0);
    ctx.fillStyle = p.hair;
    ctx.fill();
    circle(ctx, p.x - 4.5, 269, 2, INK);
    circle(ctx, p.x + 4.5, 269, 2, INK);
    ctx.beginPath();
    ctx.arc(p.x, 274, 5, 0.15 * Math.PI, 0.85 * Math.PI);
    ctx.lineWidth = 2.2;
    ctx.strokeStyle = INK;
    ctx.stroke();
    if (i === 2 && alt.has('passenger-hat')) {
      roundedRect(ctx, p.x - 13, 238, 26, 18, 4, '#ffd166', 2.5);
      roundedRect(ctx, p.x - 19, 253, 38, 7, 3.5, '#ffd166', 2.5);
    }
    if (i === 0) {
      // waving hand
      thickLine(ctx, p.x + 16, 284, p.x + 24, 270, 5, p.skin);
      circle(ctx, p.x + 25, 267, 5.5, p.skin, 2);
    }
  });
  // locomotive front
  roundedRect(ctx, 428, 196, 104, 114, 16, '#c1443c', 3.5);
  roundedRect(ctx, 428, 196, 104, 26, 12, '#a03330', 3);
  roundedRect(ctx, 452, 160, 34, 44, 8, '#26304f', 3);
  polygon(ctx, [[446, 164], [492, 164], [484, 146], [454, 146]], '#26304f', 3);
  circle(ctx, 469, 240, 17, '#bfe8ef', 3.5);
  circle(ctx, 469, 240, 9, '#8fd0e8');
  // headlamp (out in the twin)
  const lampOn = !alt.has('train-lamp');
  if (lampOn) circle(ctx, 518, 276, 26, 'rgba(255,209,102,0.45)');
  circle(ctx, 518, 276, 13, lampOn ? '#ffd166' : '#8a93a8', 3);
  circle(ctx, 514, 272, 4, 'rgba(255,255,255,0.8)');
  polygon(ctx, [[500, 310], [548, 310], [532, 334], [500, 334]], '#7c8595', 3);
  // wheels + connecting rod
  for (const [x, r] of [[288, 21], [352, 21], [404, 21], [462, 27], [514, 21]]) {
    circle(ctx, x, 332 - r + 14, r, '#26304f', 3);
    circle(ctx, x, 332 - r + 14, r * 0.55, '#7c8595');
    circle(ctx, x, 332 - r + 14, 5, '#ffd166', 2);
    for (let s = 0; s < 4; s++) {
      const a = (s / 4) * Math.PI * 2 + 0.4;
      thickLine(ctx, x, 332 - r + 14, x + Math.cos(a) * r * 0.8, 332 - r + 14 + Math.sin(a) * r * 0.8, 3.5, '#c9cedb');
    }
  }
  thickLine(ctx, 462, 319, 514, 325, 6, '#c9cedb');
  // track ballast under the train
  ctx.fillStyle = '#6b7280';
  ctx.fillRect(240, 344, 320, 10);
}

function paintBenchAndCat(ctx, alt) {
  for (const y of [306, 320]) roundedRect(ctx, 18, y, 104, 9, 4, '#8a5a36', 2.5);
  roundedRect(ctx, 18, 334, 104, 10, 4, '#a9713a', 2.5);
  thickLine(ctx, 30, 344, 30, 366, 6, '#26304f');
  thickLine(ctx, 110, 344, 110, 366, 6, '#26304f');
  // cat asleep on the bench; rolled onto its back in the twin
  ctx.save();
  ctx.translate(66, 322);
  if (alt.has('bench-cat')) ctx.scale(1, -1);
  ellipse(ctx, 0, 4, 30, 13, '#f49d37');
  circle(ctx, -28, -2, 13, '#f49d37', 2.5);
  polygon(ctx, [[-38, -10], [-36, -22], [-27, -13]], '#f49d37', 2.2);
  polygon(ctx, [[-24, -13], [-18, -24], [-14, -11]], '#f49d37', 2.2);
  for (const dx of [-6, 6, 18]) thickLine(ctx, dx, -6, dx - 3, 6, 4, '#d97b1e');
  ctx.beginPath();
  ctx.arc(30, 2, 15, -1.2, 1.6);
  ctx.lineWidth = 7;
  ctx.lineCap = 'round';
  ctx.strokeStyle = '#f49d37';
  ctx.stroke();
  ctx.strokeStyle = INK;
  ctx.lineWidth = 2.2;
  for (const ex of [-33, -23]) {
    ctx.beginPath();
    ctx.arc(ex, -3, 3.6, 0.15 * Math.PI, 0.85 * Math.PI);
    ctx.stroke();
  }
  ellipse(ctx, -12, 15, 10, 5, '#f49d37');
  ellipse(ctx, 12, 15, 10, 5, '#f49d37');
  ctx.restore();
}

function paintLuggage(ctx, alt) {
  // stacked suitcases
  const big = alt.has('suitcase-colour') ? '#5b4b9e' : '#c1443c';
  roundedRect(ctx, 128, 344, 58, 40, 9, big, 3);
  thickLine(ctx, 146, 344, 146, 384, 5, '#ffd166');
  thickLine(ctx, 168, 344, 168, 384, 5, '#ffd166');
  roundedRect(ctx, 148, 332, 20, 13, 6, 'none', 0);
  ctx.beginPath();
  ctx.arc(158, 344, 11, Math.PI, 0);
  ctx.lineWidth = 4.5;
  ctx.strokeStyle = '#5a3a22';
  ctx.stroke();
  roundedRect(ctx, 138, 312, 44, 32, 8, '#128091', 3);
  thickLine(ctx, 160, 312, 160, 344, 5, '#ffe9a8');
  // hat box + umbrella
  circle(ctx, 214, 366, 19, '#ffd166', 3);
  ellipse(ctx, 214, 352, 19, 7, '#ffb703');
  thickLine(ctx, 238, 384, 252, 322, 4.5, INK);
  polygon(ctx, [[252, 322], [228, 348], [252, 342], [276, 348]], '#ff6b9d', 2.5);
  // porter's trolley with a trunk
  roundedRect(ctx, 448, 362, 74, 34, 8, '#7a4a2b', 3);
  thickLine(ctx, 448, 379, 522, 379, 4, '#ffd166');
  circle(ctx, 462, 404, 10, '#26304f', 2.5);
  circle(ctx, 508, 404, 10, '#26304f', 2.5);
  thickLine(ctx, 448, 368, 424, 348, 5, '#7c8595');
}

function paintPigeons(ctx, alt) {
  const birds = alt.has('extra-pigeon')
    ? [[206, 388], [252, 372], [286, 394]]
    : [[206, 388], [286, 394]];
  for (const [x, y] of birds) {
    ellipse(ctx, x, y, 15, 11, '#8a93a8');
    ellipse(ctx, x + 3, y + 3, 10, 7, '#c9cedb');
    polygon(ctx, [[x - 13, y - 2], [x - 26, y - 8], [x - 24, y + 4]], '#6b7280', 2);
    circle(ctx, x + 13, y - 9, 7.5, '#5b7fa6', 2);
    polygon(ctx, [[x + 20, y - 9], [x + 28, y - 6], [x + 20, y - 4]], '#ffb703');
    circle(ctx, x + 15, y - 11, 1.8, INK);
    thickLine(ctx, x - 3, y + 10, x - 3, y + 16, 2.5, '#e07a5f');
    thickLine(ctx, x + 5, y + 10, x + 5, y + 16, 2.5, '#e07a5f');
  }
  // scattered crumbs
  const rnd = seededRandom(43);
  for (let i = 0; i < 12; i++) circle(ctx, 190 + rnd() * 120, 396 + rnd() * 16, 2.4, '#e8c98a');
}

function paintLampPost(ctx, x, y) {
  thickLine(ctx, x, y, x, y - 78, 6, '#26304f');
  circle(ctx, x, y - 92, 22, 'rgba(255,209,102,0.35)');
  roundedRect(ctx, x - 11, y - 106, 22, 27, 7, '#ffd166', 3);
  polygon(ctx, [[x - 15, y - 104], [x, y - 120], [x + 15, y - 104]], '#26304f', 2.5);
  ellipse(ctx, x, y + 2, 16, 5, '#26304f');
}
