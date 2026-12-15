import {
  circle, ellipse, polygon, roundedRect, seededRandom, skyGradient, thickLine, INK,
} from '../drawing-helpers.js';

// Scene 6 — Coral Reef: fish, a turtle and a treasure chest, 9 differences.
export const coralReef = {
  id: 'coral-reef',
  title: 'Coral Reef',
  subtitle: 'Bubbles, treasure and one very old turtle',
  timeLimit: 180,
  differences: [
    { id: 'turtle-spots', x: 392, y: 148, r: 40, label: 'the turtle shell lost its spots' },
    { id: 'clownfish-stripes', x: 150, y: 176, r: 32, label: 'the clownfish lost a stripe' },
    { id: 'extra-seahorse', x: 486, y: 238, r: 30, label: 'a seahorse drifted in' },
    { id: 'chest-gems', x: 123, y: 314, r: 36, label: 'the treasure chest gained a ruby' },
    { id: 'missing-starfish', x: 300, y: 384, r: 30, label: 'a starfish wandered off' },
    { id: 'jellyfish-colour', x: 84, y: 92, r: 34, label: 'the jellyfish changed colour' },
    { id: 'bubble-trail', x: 252, y: 84, r: 32, label: 'extra bubbles rose up' },
    { id: 'coral-branch', x: 524, y: 306, r: 34, label: 'a coral branch broke off' },
    { id: 'big-fish-eye', x: 322, y: 232, r: 34, label: 'the big fish winked' },
  ],
  paint(ctx, alt) {
    skyGradient(ctx, '#0b5e7a', '#128091', '#2a9db8');
    // god rays from the surface
    ctx.fillStyle = 'rgba(255,255,220,0.13)';
    for (const x of [60, 190, 330, 460]) {
      polygon(ctx, [[x, 0], [x + 46, 0], [x + 96, 420], [x + 10, 420]], 'rgba(255,255,220,0.13)');
    }
    // distant reef silhouettes
    ellipse(ctx, 70, 330, 110, 60, 'rgba(10,70,95,0.55)');
    ellipse(ctx, 500, 320, 120, 70, 'rgba(10,70,95,0.55)');
    // sandy floor
    ctx.fillStyle = '#f2d492';
    ctx.beginPath();
    ctx.moveTo(0, 368);
    ctx.bezierCurveTo(150, 344, 320, 380, 560, 356);
    ctx.lineTo(560, 420); ctx.lineTo(0, 420);
    ctx.closePath(); ctx.fill();
    const rnd = seededRandom(29);
    for (let i = 0; i < 40; i++) ellipse(ctx, rnd() * 560, 372 + rnd() * 42, 5 + rnd() * 8, 2.5, 'rgba(180,140,80,0.5)');
    paintSeaweed(ctx, 36, 392, 1);
    paintSeaweed(ctx, 540, 396, 0.85);
    paintSeaweed(ctx, 330, 400, 0.6);
    paintCoralGarden(ctx, alt);
    paintJellyfish(ctx, alt);
    paintFishSchool(ctx);
    paintClownfish(ctx, alt);
    paintBigFish(ctx, alt);
    paintTurtle(ctx, alt);
    if (alt.has('extra-seahorse')) paintSeahorse(ctx, 486, 238);
    paintSeahorse(ctx, 448, 300);
    paintTreasureChest(ctx, alt);
    // starfish + shells on the sand
    paintStarfish(ctx, 196, 392, '#ff8fab');
    if (!alt.has('missing-starfish')) paintStarfish(ctx, 300, 384, '#ffb703');
    paintStarfish(ctx, 428, 398, '#c084fc');
    for (const [x, y, c] of [[250, 402, '#fff3d6'], [356, 394, '#ffd6e0'], [160, 406, '#ffe9a8']]) {
      ctx.beginPath();
      ctx.arc(x, y, 11, Math.PI, 0);
      ctx.fillStyle = c;
      ctx.fill();
      ctx.lineWidth = 2;
      ctx.strokeStyle = INK;
      ctx.stroke();
      for (const a of [-0.6, 0, 0.6]) thickLine(ctx, x, y, x + Math.sin(a) * 10, y - Math.cos(a) * 10, 1.8, 'rgba(38,48,79,0.5)');
    }
    paintBubbles(ctx, alt);
  },
};

function paintBubbles(ctx, alt) {
  const trails = [
    { x: 252, n: alt.has('bubble-trail') ? 8 : 4 },
    { x: 120, n: 5 },
    { x: 470, n: 4 },
  ];
  for (const trail of trails) {
    for (let i = 0; i < trail.n; i++) {
      const y = 168 - i * 22;
      const x = trail.x + Math.sin(i * 1.4) * 9;
      const r = 4 + (i % 3) * 2.4;
      circle(ctx, x, y, r, 'rgba(255,255,255,0.22)');
      ctx.beginPath();
      ctx.arc(x, y, r, 0, Math.PI * 2);
      ctx.lineWidth = 1.8;
      ctx.strokeStyle = 'rgba(255,255,255,0.8)';
      ctx.stroke();
      circle(ctx, x - r * 0.35, y - r * 0.35, r * 0.28, 'rgba(255,255,255,0.9)');
    }
  }
}

function paintSeaweed(ctx, x, y, scale) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(scale, scale);
  ctx.lineCap = 'round';
  for (const [dx, h, c] of [[-14, 92, '#1e9e6a'], [0, 118, '#27b37c'], [14, 84, '#17875a']]) {
    ctx.beginPath();
    ctx.moveTo(dx, 0);
    ctx.bezierCurveTo(dx - 16, -h * 0.35, dx + 16, -h * 0.65, dx - 4, -h);
    ctx.lineWidth = 11;
    ctx.strokeStyle = c;
    ctx.stroke();
  }
  ctx.restore();
}

function paintCoralGarden(ctx, alt) {
  // branching coral, right (one branch missing in the twin)
  ctx.lineCap = 'round';
  const branches = [
    [512, 384, 512, 322], [512, 348, 486, 318], [512, 338, 538, 306],
    [512, 322, 496, 292], [512, 322, 528, 290],
  ];
  branches.forEach(([x1, y1, x2, y2], i) => {
    if (alt.has('coral-branch') && i === 4) return;
    thickLine(ctx, x1, y1, x2, y2, 13 - i, '#ff7b9c');
    circle(ctx, x2, y2, 8, '#ffb3c6', 2);
  });
  // brain coral + tube sponges, left and centre
  ellipse(ctx, 62, 378, 42, 26, '#f4845f');
  ctx.strokeStyle = 'rgba(160,70,40,0.7)';
  ctx.lineWidth = 3;
  for (const r of [10, 19, 28]) {
    ctx.beginPath();
    ctx.ellipse(62, 378, r + 8, r * 0.62, 0, Math.PI, Math.PI * 2);
    ctx.stroke();
  }
  for (const [x, h, c] of [[392, 54, '#c084fc'], [416, 40, '#a855f7'], [368, 34, '#d8b4fe']]) {
    roundedRect(ctx, x - 11, 396 - h, 22, h, 9, c, 2.5);
    ellipse(ctx, x, 396 - h, 11, 5, '#7e22ce');
  }
  // anemone with waving tentacles
  ellipse(ctx, 238, 388, 30, 13, '#ff8fab');
  ctx.strokeStyle = '#ff6b9d';
  ctx.lineWidth = 5;
  ctx.lineCap = 'round';
  for (let i = 0; i < 9; i++) {
    const x = 216 + i * 5.5;
    ctx.beginPath();
    ctx.moveTo(x, 384);
    ctx.quadraticCurveTo(x + (i % 2 ? 7 : -7), 366, x + (i % 2 ? 10 : -10), 354);
    ctx.stroke();
    circle(ctx, x + (i % 2 ? 10 : -10), 352, 4, '#ffd6e0');
  }
}

function paintJellyfish(ctx, alt) {
  const bell = alt.has('jellyfish-colour') ? '#4cc9f0' : '#ff8fab';
  const deep = alt.has('jellyfish-colour') ? '#4361ee' : '#e75480';
  ctx.save();
  ctx.translate(84, 92);
  circle(ctx, 0, 0, 40, 'rgba(255,255,255,0.14)');
  ctx.beginPath();
  ctx.arc(0, 4, 30, Math.PI, 0);
  ctx.quadraticCurveTo(22, 16, 12, 10);
  ctx.quadraticCurveTo(4, 18, -4, 10);
  ctx.quadraticCurveTo(-14, 18, -22, 10);
  ctx.quadraticCurveTo(-30, 14, -30, 4);
  ctx.closePath();
  ctx.fillStyle = bell;
  ctx.fill();
  ctx.lineWidth = 3;
  ctx.strokeStyle = INK;
  ctx.stroke();
  ellipse(ctx, -11, -12, 9, 6, 'rgba(255,255,255,0.55)', -0.5);
  circle(ctx, -9, -2, 2.8, INK);
  circle(ctx, 9, -2, 2.8, INK);
  ctx.beginPath();
  ctx.arc(0, 2, 6, 0.15 * Math.PI, 0.85 * Math.PI);
  ctx.lineWidth = 2.4;
  ctx.strokeStyle = INK;
  ctx.stroke();
  ctx.lineCap = 'round';
  for (let i = 0; i < 6; i++) {
    const x = -24 + i * 9.6;
    ctx.beginPath();
    ctx.moveTo(x, 12);
    ctx.bezierCurveTo(x - 9, 34, x + 9, 48, x - 3, 72);
    ctx.lineWidth = 4.5;
    ctx.strokeStyle = deep;
    ctx.stroke();
  }
  ctx.restore();
  // small companion jellyfish
  ctx.save();
  ctx.translate(168, 66);
  ctx.scale(0.55, 0.55);
  ctx.beginPath();
  ctx.arc(0, 4, 30, Math.PI, 0);
  ctx.lineTo(30, 10); ctx.lineTo(-30, 10);
  ctx.closePath();
  ctx.fillStyle = '#c084fc';
  ctx.fill();
  ctx.lineWidth = 3.5;
  ctx.strokeStyle = INK;
  ctx.stroke();
  ctx.lineCap = 'round';
  for (let i = 0; i < 5; i++) {
    const x = -20 + i * 10;
    ctx.beginPath();
    ctx.moveTo(x, 12);
    ctx.bezierCurveTo(x - 8, 32, x + 8, 46, x - 2, 66);
    ctx.lineWidth = 5;
    ctx.strokeStyle = '#a855f7';
    ctx.stroke();
  }
  ctx.restore();
}

function paintFish(ctx, x, y, scale, body, fin, flip = 1) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(scale * flip, scale);
  polygon(ctx, [[-24, 0], [-42, -15], [-42, 15]], fin, 2.2);
  ellipse(ctx, 0, 0, 30, 17, body);
  polygon(ctx, [[-4, -15], [10, -26], [16, -13]], fin, 2);
  circle(ctx, 17, -4, 4.2, '#ffffff', 1.8);
  circle(ctx, 18.5, -4, 2.3, INK);
  ctx.beginPath();
  ctx.arc(24, 3, 5, 0.2 * Math.PI, 0.9 * Math.PI);
  ctx.lineWidth = 2.2;
  ctx.strokeStyle = INK;
  ctx.stroke();
  ctx.restore();
}

function paintFishSchool(ctx) {
  const school = [
    [196, 92, 0.55], [232, 76, 0.48], [262, 98, 0.52], [222, 116, 0.44], [292, 78, 0.42],
  ];
  for (const [x, y, s] of school) paintFish(ctx, x, y, s, '#ffd166', '#fb8500', 1);
  paintFish(ctx, 330, 300, 0.6, '#4cc9f0', '#4361ee', -1);
  paintFish(ctx, 366, 326, 0.5, '#4cc9f0', '#4361ee', -1);
}

function paintClownfish(ctx, alt) {
  ctx.save();
  ctx.translate(150, 176);
  polygon(ctx, [[-30, 0], [-50, -18], [-50, 18]], '#fb8500', 2.5);
  ellipse(ctx, 0, 0, 38, 22, '#ff8c1a');
  ctx.save();
  ctx.beginPath();
  ctx.ellipse(0, 0, 38, 22, 0, 0, Math.PI * 2);
  ctx.clip();
  ctx.fillStyle = '#ffffff';
  const stripes = alt.has('clownfish-stripes') ? [14] : [14, -12];
  for (const x of stripes) {
    ctx.beginPath();
    ctx.ellipse(x, 0, 7, 24, 0.12, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.restore();
  polygon(ctx, [[-6, -19], [8, -32], [16, -17]], '#fb8500', 2.2);
  ellipse(ctx, 2, 10, 11, 6, '#ffb703', 0.6);
  circle(ctx, 24, -5, 5, '#ffffff', 2);
  circle(ctx, 25.5, -5, 2.8, INK);
  ctx.beginPath();
  ctx.arc(31, 4, 6, 0.2 * Math.PI, 0.9 * Math.PI);
  ctx.lineWidth = 2.4;
  ctx.strokeStyle = INK;
  ctx.stroke();
  ctx.restore();
  // anemone home below the clownfish
  ellipse(ctx, 150, 226, 34, 12, '#ff8fab');
  ctx.strokeStyle = '#ff6b9d';
  ctx.lineWidth = 5;
  ctx.lineCap = 'round';
  for (let i = 0; i < 8; i++) {
    const x = 126 + i * 7;
    ctx.beginPath();
    ctx.moveTo(x, 222);
    ctx.quadraticCurveTo(x + (i % 2 ? 6 : -6), 208, x + (i % 2 ? 9 : -9), 198);
    ctx.stroke();
  }
}

function paintBigFish(ctx, alt) {
  ctx.save();
  ctx.translate(282, 240);
  polygon(ctx, [[-52, 0], [-86, -30], [-86, 30]], '#5b4b9e', 3);
  ellipse(ctx, 0, 0, 64, 36, '#7b6fd0');
  ellipse(ctx, 8, 14, 46, 20, '#a79be0');
  polygon(ctx, [[-14, -32], [14, -52], [28, -28]], '#5b4b9e', 2.5);
  ellipse(ctx, -2, 18, 18, 9, '#5b4b9e', 0.7);
  ctx.strokeStyle = 'rgba(38,48,79,0.5)';
  ctx.lineWidth = 3;
  for (const dx of [-30, -12, 6]) {
    ctx.beginPath();
    ctx.arc(dx, 0, 26, -1.1, 1.1);
    ctx.stroke();
  }
  if (alt.has('big-fish-eye')) {
    ctx.beginPath();
    ctx.arc(40, -10, 7, 0.1 * Math.PI, 0.9 * Math.PI);
    ctx.lineWidth = 3.5;
    ctx.lineCap = 'round';
    ctx.strokeStyle = INK;
    ctx.stroke();
  } else {
    circle(ctx, 40, -10, 8, '#ffffff', 2.5);
    circle(ctx, 42.5, -10, 4.2, INK);
    circle(ctx, 44, -12, 1.6, '#ffffff');
  }
  ctx.beginPath();
  ctx.arc(52, 8, 9, 0.15 * Math.PI, 0.85 * Math.PI);
  ctx.lineWidth = 3;
  ctx.strokeStyle = INK;
  ctx.stroke();
  circle(ctx, 30, 4, 7, 'rgba(255,139,171,0.6)');
  ctx.restore();
}

function paintTurtle(ctx, alt) {
  ctx.save();
  ctx.translate(392, 148);
  // flippers
  ellipse(ctx, -52, 30, 24, 11, '#3f9d6e', 0.7);
  ellipse(ctx, 48, 32, 24, 11, '#3f9d6e', -0.7);
  ellipse(ctx, -58, -18, 20, 10, '#35b06a', -0.6);
  // head
  circle(ctx, 72, -6, 17, '#57b96a', 2.8);
  circle(ctx, 78, -11, 3.4, INK);
  circle(ctx, 79.5, -12.5, 1.3, '#ffffff');
  ctx.beginPath();
  ctx.arc(80, 0, 6, 0.1 * Math.PI, 0.8 * Math.PI);
  ctx.lineWidth = 2.4;
  ctx.strokeStyle = INK;
  ctx.stroke();
  circle(ctx, 66, 2, 5, 'rgba(255,139,171,0.6)');
  // shell
  ellipse(ctx, 0, 0, 64, 44, '#2e7d5b');
  ellipse(ctx, 0, -4, 54, 36, '#3f9d6e');
  ctx.strokeStyle = 'rgba(20,80,55,0.8)';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.ellipse(0, -4, 34, 24, 0, 0, Math.PI * 2);
  ctx.stroke();
  for (const a of [0.4, 1.2, 2.0, 2.8, 3.6, 4.4, 5.2]) {
    thickLine(ctx, Math.cos(a) * 34, -4 + Math.sin(a) * 24, Math.cos(a) * 54, -4 + Math.sin(a) * 36, 3, 'rgba(20,80,55,0.8)');
  }
  if (!alt.has('turtle-spots')) {
    for (const [dx, dy, r] of [[-16, -16, 8], [14, -20, 7], [0, 4, 9], [-34, 2, 6], [32, 2, 6]]) {
      circle(ctx, dx, dy, r, 'rgba(255,209,102,0.75)');
    }
  }
  ellipse(ctx, -20, -26, 16, 8, 'rgba(255,255,255,0.35)', -0.4);
  ctx.restore();
}

function paintSeahorse(ctx, x, y) {
  ctx.save();
  ctx.translate(x, y);
  ctx.beginPath();
  ctx.moveTo(0, -34);
  ctx.quadraticCurveTo(20, -30, 16, -8);
  ctx.quadraticCurveTo(26, 14, 8, 26);
  ctx.quadraticCurveTo(-10, 38, -16, 22);
  ctx.quadraticCurveTo(-20, 8, -6, 10);
  ctx.lineWidth = 15;
  ctx.lineCap = 'round';
  ctx.strokeStyle = '#ffb703';
  ctx.stroke();
  ctx.lineWidth = 2.5;
  ctx.strokeStyle = 'rgba(160,100,10,0.7)';
  for (const dy of [-22, -8, 6, 18]) {
    ctx.beginPath();
    ctx.moveTo(-6, dy);
    ctx.quadraticCurveTo(8, dy + 4, 18, dy - 2);
    ctx.stroke();
  }
  circle(ctx, 2, -38, 11, '#ffb703', 2.5);
  polygon(ctx, [[10, -42], [28, -38], [10, -32]], '#fb8500', 2.2);
  circle(ctx, 4, -40, 2.8, INK);
  polygon(ctx, [[-6, -46], [-2, -58], [4, -47]], '#fb8500', 2);
  ellipse(ctx, -14, -14, 12, 6, 'rgba(255,209,102,0.8)', -0.7);
  ctx.restore();
}

function paintTreasureChest(ctx, alt) {
  ctx.save();
  ctx.translate(118, 348);
  ellipse(ctx, 0, 40, 62, 10, 'rgba(160,120,60,0.5)');
  // open lid
  ctx.save();
  ctx.translate(-44, -16);
  ctx.rotate(-0.85);
  roundedRect(ctx, 0, -34, 88, 36, 14, '#7a4a2b', 3);
  roundedRect(ctx, 36, -34, 16, 36, 4, '#ffd166', 2.5);
  ctx.restore();
  // gold pile
  ellipse(ctx, 0, -14, 46, 16, '#ffd166');
  const rnd = seededRandom(17);
  for (let i = 0; i < 16; i++) circle(ctx, -38 + rnd() * 76, -22 + rnd() * 14, 6, '#ffb703', 1.8);
  // gems; the ruby is new in the twin
  polygon(ctx, [[-24, -30], [-14, -40], [-4, -30], [-14, -20]], '#2ec4b6', 2);
  polygon(ctx, [[16, -32], [25, -41], [34, -32], [25, -23]], '#c084fc', 2);
  if (alt.has('chest-gems')) polygon(ctx, [[-4, -36], [5, -47], [14, -36], [5, -26]], '#e63946', 2);
  // box
  roundedRect(ctx, -48, -12, 96, 50, 7, '#8a5a36', 3.5);
  ctx.strokeStyle = 'rgba(90,58,34,0.8)';
  ctx.lineWidth = 3;
  for (const y of [4, 20]) { ctx.beginPath(); ctx.moveTo(-46, y); ctx.lineTo(46, y); ctx.stroke(); }
  roundedRect(ctx, -8, -12, 16, 50, 4, '#ffd166', 2.5);
  roundedRect(ctx, -11, 2, 22, 20, 5, '#ffb703', 2.5);
  circle(ctx, 0, 10, 4.5, INK);
  thickLine(ctx, 0, 12, 0, 18, 3.5, INK);
  // spilled coins
  for (const [dx, dy] of [[-58, 34], [56, 36], [42, 42], [-40, 42]]) circle(ctx, dx, dy, 7, '#ffd166', 2);
  ctx.restore();
}

function paintStarfish(ctx, x, y, colour) {
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(0.35);
  ctx.beginPath();
  for (let i = 0; i < 10; i++) {
    const a = (i / 10) * Math.PI * 2 - Math.PI / 2;
    const r = i % 2 ? 9 : 20;
    const px = Math.cos(a) * r;
    const py = Math.sin(a) * r;
    if (i === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
  }
  ctx.closePath();
  ctx.fillStyle = colour;
  ctx.fill();
  ctx.lineWidth = 2.5;
  ctx.lineJoin = 'round';
  ctx.strokeStyle = INK;
  ctx.stroke();
  circle(ctx, 0, 0, 3, 'rgba(255,255,255,0.8)');
  for (let i = 0; i < 5; i++) {
    const a = (i / 5) * Math.PI * 2 - Math.PI / 2;
    circle(ctx, Math.cos(a) * 11, Math.sin(a) * 11, 2.2, 'rgba(255,255,255,0.8)');
  }
  ctx.restore();
}
