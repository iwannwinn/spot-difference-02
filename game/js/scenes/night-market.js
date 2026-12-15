import {
  circle, crescentMoon, ellipse, polygon, roundedRect, seededRandom,
  skyGradient, starField, textLabel, thickLine, INK,
} from '../drawing-helpers.js';

// Scene 3 — Night Market: lanterns and stalls under a crescent moon, 9 differences.
export const nightMarket = {
  id: 'night-market',
  title: 'Night Market',
  subtitle: 'Lanterns, dumplings and a very patient owl',
  timeLimit: 195,
  differences: [
    { id: 'big-lantern', x: 96, y: 108, r: 34, label: 'the big lantern changed colour' },
    { id: 'missing-bulb', x: 280, y: 100, r: 28, label: 'a string-light bulb went missing' },
    { id: 'awning-stripes', x: 150, y: 196, r: 42, label: 'the dumpling stall awning lost its stripes' },
    { id: 'price-sign', x: 428, y: 232, r: 30, label: 'the price on the sign changed' },
    { id: 'extra-jar', x: 509, y: 288, r: 30, label: 'an extra spice jar appeared' },
    { id: 'owl-eyes', x: 514, y: 128, r: 28, label: 'the owl opened its eyes' },
    { id: 'banner-flag', x: 356, y: 150, r: 30, label: 'a banner flag vanished' },
    { id: 'steam-swirl', x: 96, y: 235, r: 30, label: 'the dumpling steam curled the other way' },
    { id: 'drum-pattern', x: 66, y: 336, r: 34, label: 'the drum lost its zigzag' },
  ],
  paint(ctx, alt) {
    skyGradient(ctx, '#141b45', '#2b2d6b', '#4a3a7d');
    starField(ctx, 77, 90, 210);
    crescentMoon(ctx, 472, 64, 30, '#ffe9a8', '#1c2352');
    // rooftops silhouette
    ctx.fillStyle = '#232a5e';
    const roofs = [[0, 150, 90], [78, 128, 80], [150, 158, 96], [238, 122, 84], [314, 150, 92], [398, 130, 84], [474, 156, 86]];
    for (const [x, y, w] of roofs) {
      ctx.fillRect(x, y, w, 270 - y);
      polygon(ctx, [[x - 6, y], [x + w / 2, y - 26], [x + w + 6, y]], '#1a2050');
    }
    const rnd = seededRandom(31);
    for (let i = 0; i < 34; i++) {
      const x = 12 + rnd() * 536;
      const y = 140 + rnd() * 96;
      ctx.globalAlpha = 0.5 + rnd() * 0.5;
      roundedRect(ctx, x, y, 9, 12, 2, '#ffd166');
    }
    ctx.globalAlpha = 1;
    paintStringLights(ctx, alt);
    paintBanner(ctx, alt);
    paintOwl(ctx, alt);
    // cobbled ground
    ctx.fillStyle = '#3d3468';
    ctx.fillRect(0, 348, 560, 72);
    const cob = seededRandom(19);
    for (let i = 0; i < 60; i++) {
      ellipse(ctx, cob() * 560, 356 + cob() * 58, 13 + cob() * 12, 5 + cob() * 4, 'rgba(255,255,255,0.10)');
    }
    ellipse(ctx, 280, 392, 270, 26, 'rgba(255,209,102,0.10)');
    paintDumplingStall(ctx, alt);
    paintSpiceStall(ctx, alt);
    paintToyStall(ctx);
    paintDrum(ctx, alt);
    paintShoppers(ctx);
  },
};

function paintStringLights(ctx, alt) {
  const rows = [
    { y: 58, sag: 34, bulbs: 9 },
    { y: 104, sag: 26, bulbs: 8 },
  ];
  rows.forEach((row, ri) => {
    ctx.beginPath();
    ctx.moveTo(-6, row.y);
    ctx.quadraticCurveTo(280, row.y + row.sag * 2, 566, row.y - 6);
    ctx.lineWidth = 2.5;
    ctx.strokeStyle = 'rgba(10,12,40,0.8)';
    ctx.stroke();
    const colours = ['#ffd166', '#ff8fab', '#7bf1d3', '#ffb703', '#c084fc'];
    for (let i = 0; i < row.bulbs; i++) {
      const t = (i + 0.5) / row.bulbs;
      const x = -6 + t * 572;
      const y = (1 - t) * (1 - t) * row.y + 2 * (1 - t) * t * (row.y + row.sag * 2) + t * t * (row.y - 6);
      if (ri === 0 && i === 4 && alt.has('missing-bulb')) continue;
      thickLine(ctx, x, y, x, y + 8, 2.5, INK);
      circle(ctx, x, y + 15, 12, 'rgba(255,209,102,0.28)');
      circle(ctx, x, y + 15, 7, colours[(i + ri * 2) % colours.length], 2);
    }
  });
  // big hanging lantern, left
  thickLine(ctx, 96, 40, 96, 78, 3, INK);
  const big = alt.has('big-lantern') ? '#2ec4b6' : '#ff5964';
  circle(ctx, 96, 108, 42, 'rgba(255,209,102,0.22)');
  ellipse(ctx, 96, 108, 27, 31, big);
  ctx.strokeStyle = 'rgba(38,48,79,0.55)';
  ctx.lineWidth = 2.5;
  for (const dx of [-16, 0, 16]) {
    ctx.beginPath();
    ctx.ellipse(96, 108, Math.abs(dx) + 6, 31, 0, 0, Math.PI * 2);
    ctx.stroke();
  }
  roundedRect(ctx, 84, 74, 24, 9, 3, '#ffd166', 2);
  roundedRect(ctx, 84, 133, 24, 9, 3, '#ffd166', 2);
  thickLine(ctx, 96, 142, 96, 160, 3, '#ffd166');
  circle(ctx, 96, 164, 5, '#ffd166', 2);
  textLabel(ctx, '福', 96, 109, 24, '#fff3d6');
}

function paintBanner(ctx, alt) {
  thickLine(ctx, 300, 128, 300, 210, 5, '#5a3a22');
  thickLine(ctx, 412, 128, 412, 210, 5, '#5a3a22');
  ctx.beginPath();
  ctx.moveTo(300, 132);
  ctx.quadraticCurveTo(356, 152, 412, 132);
  ctx.lineWidth = 2.5;
  ctx.strokeStyle = INK;
  ctx.stroke();
  const colours = ['#ff5964', '#ffd166', '#2ec4b6', '#c084fc', '#ff8fab', '#7bf1d3'];
  for (let i = 0; i < 6; i++) {
    if (alt.has('banner-flag') && i === 3) continue;
    const t = (i + 0.5) / 6;
    const x = 300 + t * 112;
    const y = 132 + Math.sin(t * Math.PI) * 11;
    polygon(ctx, [[x - 9, y], [x + 9, y], [x, y + 24]], colours[i], 2);
  }
}

function paintOwl(ctx, alt) {
  thickLine(ctx, 478, 168, 552, 158, 9, '#4a3260');
  ctx.save();
  ctx.translate(514, 128);
  ellipse(ctx, 0, 8, 21, 27, '#8d6e63');
  ellipse(ctx, 0, 16, 13, 17, '#d7b899');
  polygon(ctx, [[-18, -16], [-12, -30], [-4, -18]], '#6d4c41', 2);
  polygon(ctx, [[18, -16], [12, -30], [4, -18]], '#6d4c41', 2);
  circle(ctx, -8, -8, 8.5, '#fff3d6');
  circle(ctx, 8, -8, 8.5, '#fff3d6');
  if (alt.has('owl-eyes')) {
    circle(ctx, -8, -8, 4, INK);
    circle(ctx, 8, -8, 4, INK);
    circle(ctx, -9.5, -9.5, 1.4, '#ffffff');
    circle(ctx, 6.5, -9.5, 1.4, '#ffffff');
  } else {
    ctx.strokeStyle = INK;
    ctx.lineWidth = 2.6;
    ctx.lineCap = 'round';
    for (const ex of [-8, 8]) {
      ctx.beginPath();
      ctx.arc(ex, -9, 5, 0.15 * Math.PI, 0.85 * Math.PI);
      ctx.stroke();
    }
  }
  polygon(ctx, [[-4, 0], [4, 0], [0, 6]], '#ffb703');
  ellipse(ctx, -20, 10, 7, 16, '#6d4c41', 0.35);
  ellipse(ctx, 20, 10, 7, 16, '#6d4c41', -0.35);
  thickLine(ctx, -7, 34, -7, 40, 3.5, '#ffb703');
  thickLine(ctx, 7, 34, 7, 40, 3.5, '#ffb703');
  ctx.restore();
}

function stallBase(ctx, x, w, counterColour) {
  roundedRect(ctx, x, 300, w, 58, 6, counterColour, 3);
  thickLine(ctx, x + 8, 300, x + 8, 214, 6, '#5a3a22');
  thickLine(ctx, x + w - 8, 300, x + w - 8, 214, 6, '#5a3a22');
  roundedRect(ctx, x - 4, 292, w + 8, 14, 5, '#7a4a2b', 2.5);
}

function paintDumplingStall(ctx, alt) {
  stallBase(ctx, 66, 168, '#a85751');
  // awning
  polygon(ctx, [[52, 216], [76, 182], [224, 182], [248, 216]], '#ff5964', 3);
  if (!alt.has('awning-stripes')) {
    ctx.save();
    ctx.beginPath();
    ctx.moveTo(52, 216); ctx.lineTo(76, 182); ctx.lineTo(224, 182); ctx.lineTo(248, 216);
    ctx.closePath(); ctx.clip();
    ctx.fillStyle = '#fff3d6';
    for (let x = 66; x < 250; x += 30) ctx.fillRect(x, 178, 15, 42);
    ctx.restore();
  }
  for (let i = 0; i < 8; i++) circle(ctx, 64 + i * 25, 218, 9, i % 2 ? '#fff3d6' : '#ff5964', 2);
  // steamer baskets + dumplings
  for (const bx of [96, 150, 204]) {
    roundedRect(ctx, bx - 24, 272, 48, 22, 6, '#d9a05b', 2.5);
    thickLine(ctx, bx - 24, 283, bx + 24, 283, 2.5, '#a9713a');
    for (let d = -1; d <= 1; d++) {
      ctx.beginPath();
      ctx.arc(bx + d * 14, 272, 8, Math.PI, 0);
      ctx.fillStyle = '#fff7e8';
      ctx.fill();
      ctx.lineWidth = 2;
      ctx.strokeStyle = INK;
      ctx.stroke();
    }
  }
  // steam swirls above the middle basket
  const dir = alt.has('steam-swirl') ? -1 : 1;
  ctx.strokeStyle = 'rgba(255,255,255,0.85)';
  ctx.lineWidth = 4;
  ctx.lineCap = 'round';
  for (const sx of [84, 108]) {
    ctx.beginPath();
    ctx.moveTo(sx, 252);
    ctx.bezierCurveTo(sx + 12 * dir, 240, sx - 12 * dir, 232, sx + 4 * dir, 218);
    ctx.stroke();
  }
  textLabel(ctx, 'DUMPLINGS', 150, 330, 17, '#ffe9a8');
  // cook
  circle(ctx, 150, 238, 13, '#f2c49b', 2.5);
  roundedRect(ctx, 136, 216, 28, 12, 6, '#ffffff', 2.5);
  circle(ctx, 145, 237, 2, INK);
  circle(ctx, 155, 237, 2, INK);
  ctx.beginPath();
  ctx.arc(150, 242, 5, 0.15 * Math.PI, 0.85 * Math.PI);
  ctx.lineWidth = 2.2;
  ctx.strokeStyle = INK;
  ctx.stroke();
}

function paintSpiceStall(ctx, alt) {
  stallBase(ctx, 380, 150, '#5b4b9e');
  polygon(ctx, [[368, 216], [390, 184], [520, 184], [542, 216]], '#2ec4b6', 3);
  ctx.save();
  ctx.beginPath();
  ctx.moveTo(368, 216); ctx.lineTo(390, 184); ctx.lineTo(520, 184); ctx.lineTo(542, 216);
  ctx.closePath(); ctx.clip();
  ctx.fillStyle = '#fff3d6';
  for (let x = 382; x < 545; x += 30) ctx.fillRect(x, 180, 15, 40);
  ctx.restore();
  for (let i = 0; i < 7; i++) circle(ctx, 380 + i * 25, 218, 9, i % 2 ? '#2ec4b6' : '#fff3d6', 2);
  // price sign
  roundedRect(ctx, 404, 216, 48, 34, 6, '#fff7e8', 3);
  textLabel(ctx, alt.has('price-sign') ? '9' : '6', 428, 234, 26, '#c1443c');
  // spice jars in two rows
  const spices = ['#e63946', '#ffb703', '#f4845f', '#7fb069', '#c084fc', '#ff8fab'];
  spices.forEach((c, i) => {
    const x = 398 + i * 21;
    roundedRect(ctx, x, 262, 17, 30, 5, c, 2.2);
    roundedRect(ctx, x + 2, 255, 13, 8, 3, '#7a4a2b', 2);
  });
  const lower = alt.has('extra-jar') ? 6 : 5;
  for (let i = 0; i < lower; i++) {
    const x = 404 + i * 21;
    roundedRect(ctx, x, 300 - 24, 17, 24, 5, spices[(i + 3) % spices.length], 2.2);
    roundedRect(ctx, x + 2, 270, 13, 7, 3, '#7a4a2b', 2);
  }
  textLabel(ctx, 'SPICES', 455, 334, 17, '#ffe9a8');
  // seller
  circle(ctx, 492, 240, 12, '#8d5a3b', 2.5);
  polygon(ctx, [[478, 234], [506, 234], [498, 220], [486, 220]], '#ffd166', 2.5);
  circle(ctx, 488, 239, 2, INK);
  circle(ctx, 497, 239, 2, INK);
}

function paintToyStall(ctx) {
  stallBase(ctx, 252, 112, '#2a7f9e');
  polygon(ctx, [[242, 216], [262, 188], [354, 188], [374, 216]], '#ffd166', 3);
  for (let i = 0; i < 6; i++) circle(ctx, 254 + i * 22, 218, 8, i % 2 ? '#ffd166' : '#fff3d6', 2);
  // pinwheels + toy boats on the counter
  for (const [x, c] of [[278, '#ff5964'], [308, '#2ec4b6'], [338, '#c084fc']]) {
    thickLine(ctx, x, 294, x, 256, 3.5, '#7a4a2b');
    for (let p = 0; p < 4; p++) {
      const a = (p / 4) * Math.PI * 2 + 0.4;
      polygon(ctx, [[x, 248], [x + Math.cos(a) * 17, 248 + Math.sin(a) * 17],
        [x + Math.cos(a + 0.9) * 10, 248 + Math.sin(a + 0.9) * 10]], c, 1.8);
    }
    circle(ctx, x, 248, 4, '#fff7e8', 2);
  }
  textLabel(ctx, 'TOYS', 308, 330, 17, '#ffe9a8');
}

function paintDrum(ctx, alt) {
  ctx.save();
  ctx.translate(66, 336);
  polygon(ctx, [[-26, -22], [26, -22], [20, 26], [-20, 26]], '#c1443c', 3);
  ellipse(ctx, 0, -22, 26, 8, '#fff3d6');
  ctx.strokeStyle = '#ffd166';
  ctx.lineWidth = 3.5;
  ctx.lineJoin = 'round';
  if (!alt.has('drum-pattern')) {
    ctx.beginPath();
    ctx.moveTo(-21, 2);
    for (let i = 0; i < 4; i++) {
      ctx.lineTo(-21 + (i + 0.5) * 10.5, -8);
      ctx.lineTo(-21 + (i + 1) * 10.5, 2);
    }
    ctx.stroke();
  }
  thickLine(ctx, -20, 14, 20, 14, 3.5, '#ffd166');
  thickLine(ctx, -30, -34, -8, -24, 4.5, '#7a4a2b');
  circle(ctx, -32, -36, 6, '#ffd166', 2);
  thickLine(ctx, 30, -34, 8, -24, 4.5, '#7a4a2b');
  circle(ctx, 32, -36, 6, '#ffd166', 2);
  ctx.restore();
}

function paintShoppers(ctx) {
  const people = [
    { x: 238, coat: '#ffd166', skin: '#8d5a3b', hat: '#ff5964' },
    { x: 356, coat: '#7bf1d3', skin: '#f2c49b', hat: null },
    { x: 198, coat: '#c084fc', skin: '#f2c49b', hat: '#2ec4b6' },
  ];
  for (const p of people) {
    ellipse(ctx, p.x, 404, 22, 6, 'rgba(0,0,0,0.3)');
    roundedRect(ctx, p.x - 13, 356, 26, 42, 11, p.coat, 2.5);
    circle(ctx, p.x, 342, 12, p.skin, 2.5);
    if (p.hat) polygon(ctx, [[p.x - 15, 336], [p.x + 15, 336], [p.x + 8, 322], [p.x - 8, 322]], p.hat, 2.5);
    else ctx.beginPath(), ctx.arc(p.x, 340, 12, Math.PI, 0), ctx.fillStyle = '#26304f', ctx.fill();
    circle(ctx, p.x - 4, 342, 1.9, INK);
    circle(ctx, p.x + 4, 342, 1.9, INK);
    roundedRect(ctx, p.x + 12, 366, 16, 20, 4, '#fff7e8', 2.2);
  }
}
