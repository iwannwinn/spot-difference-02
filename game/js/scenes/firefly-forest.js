import {
  circle, crescentMoon, ellipse, pineTree, polygon, roundedRect, seededRandom,
  skyGradient, starField, thickLine, INK,
} from '../drawing-helpers.js';

// Scene 8 — Firefly Forest: the hardest hunt, small glows in the dark, 9 differences.
export const fireflyForest = {
  id: 'firefly-forest',
  title: 'Firefly Forest',
  subtitle: 'Glow-worms, mushrooms and something in the hollow tree',
  timeLimit: 165,
  differences: [
    { id: 'hollow-eyes', x: 116, y: 238, r: 30, label: 'the hollow tree blinked' },
    { id: 'mushroom-spots', x: 452, y: 336, r: 34, label: 'a mushroom lost its spots' },
    { id: 'firefly-count', x: 330, y: 150, r: 36, label: 'more fireflies woke up' },
    { id: 'moon-reflection', x: 280, y: 378, r: 34, label: 'the moon reflection broke apart' },
    { id: 'frog-crown', x: 392, y: 342, r: 30, label: 'the frog found a crown' },
    { id: 'bridge-plank', x: 196, y: 342, r: 32, label: 'a bridge plank changed colour' },
    { id: 'deer-antler', x: 516, y: 168, r: 32, label: 'the deer grew a point on its antler' },
    { id: 'lantern-glow', x: 244, y: 302, r: 30, label: 'the path lantern went out' },
    { id: 'owl-bowtie', x: 356, y: 118, r: 30, label: 'the owl put on a bow tie' },
  ],
  paint(ctx, alt) {
    skyGradient(ctx, '#12244d', '#1d3a5f', '#2a5a6e');
    starField(ctx, 201, 80, 180);
    crescentMoon(ctx, 84, 62, 28, '#fff3d6', '#16294f');
    // layered forest silhouettes
    for (let i = 0; i < 9; i++) pineTree(ctx, 30 + i * 64, 300, 1.25, '#16324a', '#10243a');
    for (let i = 0; i < 7; i++) pineTree(ctx, 60 + i * 80, 330, 1.05, '#1b4638', '#122e26');
    // mossy ground + pond
    ctx.fillStyle = '#1f5c40';
    ctx.fillRect(0, 330, 560, 90);
    ellipse(ctx, 300, 386, 190, 38, '#14506e');
    ellipse(ctx, 300, 382, 176, 32, '#1b6a8a');
    paintMoonReflection(ctx, alt);
    paintBigTree(ctx, alt);
    paintOwlBranch(ctx, alt);
    paintDeer(ctx, alt);
    paintBridge(ctx, alt);
    paintMushrooms(ctx, alt);
    paintFrog(ctx, alt);
    paintPathLantern(ctx, alt);
    paintFireflies(ctx, alt);
    // ferns + glowing flowers along the bank
    const rnd = seededRandom(87);
    for (let i = 0; i < 16; i++) {
      const x = rnd() * 560;
      const y = 348 + rnd() * 62;
      if (x > 130 && x < 470 && y > 360) continue;
      circle(ctx, x, y, 7, 'rgba(123,241,211,0.25)');
      circle(ctx, x, y, 3.2, '#7bf1d3');
    }
  },
};

function paintMoonReflection(ctx, alt) {
  ctx.fillStyle = 'rgba(255,243,214,0.75)';
  if (alt.has('moon-reflection')) {
    for (const [x, y, w] of [[252, 366, 26], [292, 378, 34], [262, 392, 22], [306, 400, 18]]) {
      ellipse(ctx, x, y, w, 4, 'rgba(255,243,214,0.55)');
    }
  } else {
    ellipse(ctx, 280, 378, 30, 22, 'rgba(255,243,214,0.5)');
    ellipse(ctx, 280, 374, 20, 15, 'rgba(255,243,214,0.75)');
    ellipse(ctx, 288, 368, 14, 10, 'rgba(27,106,138,0.9)');
  }
  const rnd = seededRandom(64);
  ctx.strokeStyle = 'rgba(255,255,255,0.4)';
  ctx.lineWidth = 2.5;
  ctx.lineCap = 'round';
  for (let i = 0; i < 12; i++) {
    const x = 150 + rnd() * 300;
    const y = 360 + rnd() * 44;
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.quadraticCurveTo(x + 11, y - 3.5, x + 22, y);
    ctx.stroke();
  }
}

function paintBigTree(ctx, alt) {
  // gnarled trunk
  ctx.beginPath();
  ctx.moveTo(74, 380);
  ctx.quadraticCurveTo(88, 280, 96, 200);
  ctx.quadraticCurveTo(100, 150, 84, 104);
  ctx.lineTo(118, 96);
  ctx.quadraticCurveTo(126, 150, 132, 210);
  ctx.quadraticCurveTo(140, 290, 156, 380);
  ctx.closePath();
  ctx.fillStyle = '#4a3260';
  ctx.fill();
  ctx.lineWidth = 3.5;
  ctx.strokeStyle = INK;
  ctx.stroke();
  // roots
  for (const [x2, y2] of [[52, 392], [88, 398], [150, 396], [182, 388]]) {
    ctx.beginPath();
    ctx.moveTo(114, 366);
    ctx.quadraticCurveTo((114 + x2) / 2, 384, x2, y2);
    ctx.lineWidth = 13;
    ctx.lineCap = 'round';
    ctx.strokeStyle = '#4a3260';
    ctx.stroke();
  }
  // branches + canopy blobs
  thickLine(ctx, 104, 140, 40, 88, 15, '#4a3260');
  thickLine(ctx, 112, 128, 196, 76, 14, '#4a3260');
  thickLine(ctx, 108, 104, 130, 44, 11, '#4a3260');
  for (const [x, y, r] of [[52, 78, 46], [128, 52, 52], [204, 72, 44], [96, 96, 40], [168, 104, 36]]) {
    circle(ctx, x, y, r, '#1e6b4a', 3);
  }
  for (const [x, y, r] of [[70, 64, 22], [150, 44, 24], [196, 62, 18]]) {
    circle(ctx, x, y, r, '#27875e');
  }
  // hanging moss + tiny glowing berries
  ctx.strokeStyle = 'rgba(90,180,130,0.8)';
  ctx.lineWidth = 3.5;
  ctx.lineCap = 'round';
  for (const x of [44, 84, 150, 196, 226]) {
    ctx.beginPath();
    ctx.moveTo(x, 108);
    ctx.quadraticCurveTo(x - 6, 140, x + 3, 166);
    ctx.stroke();
  }
  const rnd = seededRandom(15);
  for (let i = 0; i < 18; i++) {
    const x = 30 + rnd() * 210;
    const y = 30 + rnd() * 100;
    circle(ctx, x, y, 5, 'rgba(255,139,171,0.3)');
    circle(ctx, x, y, 2.6, '#ff8fab');
  }
  // the hollow: two eyes blink shut in the twin
  ellipse(ctx, 116, 242, 27, 36, '#241536');
  ellipse(ctx, 116, 242, 27, 36, 'rgba(0,0,0,0)');
  ctx.beginPath();
  ctx.ellipse(116, 242, 27, 36, 0, 0, Math.PI * 2);
  ctx.lineWidth = 3.5;
  ctx.strokeStyle = INK;
  ctx.stroke();
  if (alt.has('hollow-eyes')) {
    ctx.strokeStyle = '#ffd166';
    ctx.lineWidth = 3.5;
    ctx.lineCap = 'round';
    for (const ex of [104, 128]) {
      ctx.beginPath();
      ctx.arc(ex, 236, 6, 0.15 * Math.PI, 0.85 * Math.PI);
      ctx.stroke();
    }
  } else {
    circle(ctx, 104, 238, 6.5, '#ffd166');
    circle(ctx, 128, 238, 6.5, '#ffd166');
    circle(ctx, 104, 238, 2.8, INK);
    circle(ctx, 128, 238, 2.8, INK);
  }
  ctx.beginPath();
  ctx.arc(116, 258, 9, 0.2 * Math.PI, 0.8 * Math.PI);
  ctx.lineWidth = 3;
  ctx.strokeStyle = 'rgba(255,209,102,0.8)';
  ctx.stroke();
  // swing hanging from a branch
  thickLine(ctx, 196, 84, 188, 196, 3, '#c9b18a');
  thickLine(ctx, 214, 88, 216, 196, 3, '#c9b18a');
  roundedRect(ctx, 178, 196, 48, 10, 4, '#8a5a36', 2.5);
}

function paintOwlBranch(ctx, alt) {
  thickLine(ctx, 292, 138, 420, 122, 12, '#3a2a50');
  thickLine(ctx, 356, 130, 388, 104, 7, '#3a2a50');
  for (const [x, y] of [[306, 128], [402, 118], [392, 100]]) {
    ellipse(ctx, x, y, 17, 9, '#1e6b4a', -0.5);
    ellipse(ctx, x + 12, y + 6, 14, 8, '#27875e', 0.5);
  }
  ctx.save();
  ctx.translate(356, 104);
  ellipse(ctx, 0, 6, 20, 25, '#7a5c8f');
  ellipse(ctx, 0, 14, 12, 16, '#c9b8dd');
  polygon(ctx, [[-17, -14], [-11, -28], [-3, -16]], '#5f4575', 2);
  polygon(ctx, [[17, -14], [11, -28], [3, -16]], '#5f4575', 2);
  circle(ctx, -7.5, -7, 8, '#fff3d6');
  circle(ctx, 7.5, -7, 8, '#fff3d6');
  circle(ctx, -7.5, -7, 3.6, INK);
  circle(ctx, 7.5, -7, 3.6, INK);
  circle(ctx, -9, -8.5, 1.3, '#ffffff');
  circle(ctx, 6, -8.5, 1.3, '#ffffff');
  polygon(ctx, [[-3.5, 0], [3.5, 0], [0, 5.5]], '#ffb703');
  ellipse(ctx, -19, 8, 6.5, 15, '#5f4575', 0.35);
  ellipse(ctx, 19, 8, 6.5, 15, '#5f4575', -0.35);
  if (alt.has('owl-bowtie')) {
    polygon(ctx, [[0, 16], [-15, 9], [-15, 23]], '#e63946', 2);
    polygon(ctx, [[0, 16], [15, 9], [15, 23]], '#e63946', 2);
    circle(ctx, 0, 16, 4, '#a41623', 1.8);
  }
  thickLine(ctx, -6, 30, -6, 36, 3.5, '#ffb703');
  thickLine(ctx, 6, 30, 6, 36, 3.5, '#ffb703');
  ctx.restore();
}

function paintDeer(ctx, alt) {
  ctx.save();
  ctx.translate(440, 268);
  ellipse(ctx, 0, 66, 46, 9, 'rgba(0,0,0,0.3)');
  for (const dx of [-24, -12, 18, 30]) {
    roundedRect(ctx, dx - 4.5, 18, 9, 44, 4.5, '#8a5a48', 2.2);
    ellipse(ctx, dx, 64, 7, 4, '#26304f');
  }
  ellipse(ctx, 0, 4, 40, 24, '#a9714f');
  ellipse(ctx, -4, 12, 28, 15, '#c98d64');
  for (const [dx, dy] of [[-18, -6], [2, -12], [16, -2], [-6, 4]]) circle(ctx, dx, dy, 4.5, 'rgba(255,243,214,0.85)');
  // neck + head turned toward the viewer
  ctx.beginPath();
  ctx.moveTo(28, -10);
  ctx.quadraticCurveTo(44, -34, 40, -56);
  ctx.lineTo(58, -52);
  ctx.quadraticCurveTo(58, -26, 44, 4);
  ctx.closePath();
  ctx.fillStyle = '#a9714f';
  ctx.fill();
  ctx.lineWidth = 2.5;
  ctx.strokeStyle = INK;
  ctx.stroke();
  ellipse(ctx, 52, -58, 17, 13, '#b57f57', 0.3);
  ellipse(ctx, 64, -52, 9, 7, '#e8c39a', 0.3);
  circle(ctx, 70, -54, 3, INK);
  circle(ctx, 48, -62, 3.4, INK);
  circle(ctx, 49.2, -63.2, 1.2, '#ffffff');
  ellipse(ctx, 36, -70, 11, 5.5, '#8a5a48', -0.7);
  ellipse(ctx, 58, -74, 11, 5.5, '#8a5a48', 0.5);
  // antlers; the twin grows an extra point
  ctx.strokeStyle = '#e8dcc3';
  ctx.lineWidth = 4.5;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(42, -70);
  ctx.quadraticCurveTo(30, -92, 16, -100);
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(34, -84);
  ctx.lineTo(24, -98);
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(56, -72);
  ctx.quadraticCurveTo(62, -96, 76, -104);
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(60, -88);
  ctx.lineTo(70, -100);
  ctx.stroke();
  if (alt.has('deer-antler')) {
    ctx.beginPath();
    ctx.moveTo(66, -96);
    ctx.lineTo(84, -102);
    ctx.stroke();
    circle(ctx, 86, -102, 4, '#ffd166', 1.8);
  }
  // tail
  ellipse(ctx, -40, -6, 9, 13, '#c98d64', 0.5);
  ctx.restore();
}

function paintBridge(ctx, alt) {
  // little arched bridge over the pond's left edge
  ctx.beginPath();
  ctx.moveTo(120, 368);
  ctx.quadraticCurveTo(196, 322, 272, 368);
  ctx.lineWidth = 15;
  ctx.lineCap = 'round';
  ctx.strokeStyle = '#7a4a2b';
  ctx.stroke();
  const plankColours = ['#a9713a', '#b57f45', '#a9713a', '#c98d54', '#a9713a', '#b57f45', '#a9713a'];
  plankColours.forEach((c, i) => {
    const t = i / 6;
    const x = 128 + t * 136;
    const y = 362 - Math.sin(t * Math.PI) * 26;
    const colour = alt.has('bridge-plank') && i === 3 ? '#2ec4b6' : c;
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(Math.cos(t * Math.PI) * -0.42);
    roundedRect(ctx, -11, -7, 22, 14, 4, colour, 2.2);
    ctx.restore();
  });
  // rope rails
  ctx.strokeStyle = '#c9b18a';
  ctx.lineWidth = 3.5;
  ctx.beginPath();
  ctx.moveTo(122, 336);
  ctx.quadraticCurveTo(196, 296, 270, 336);
  ctx.stroke();
  for (const t of [0.08, 0.3, 0.5, 0.7, 0.92]) {
    const x = 122 + t * 148;
    const yTop = 336 - Math.sin(t * Math.PI) * 26;
    thickLine(ctx, x, yTop, x, yTop + 26, 4, '#7a4a2b');
  }
}

function paintMushrooms(ctx, alt) {
  const shrooms = [
    { x: 452, y: 360, s: 1.25, cap: '#e63946', spots: !alt.has('mushroom-spots') },
    { x: 404, y: 372, s: 0.8, cap: '#c084fc', spots: true },
    { x: 496, y: 378, s: 0.65, cap: '#ff8fab', spots: true },
    { x: 60, y: 402, s: 0.9, cap: '#e63946', spots: true },
    { x: 104, y: 410, s: 0.6, cap: '#ffb703', spots: true },
  ];
  for (const m of shrooms) {
    ctx.save();
    ctx.translate(m.x, m.y);
    ctx.scale(m.s, m.s);
    circle(ctx, 0, -18, 30, 'rgba(255,209,102,0.16)');
    roundedRect(ctx, -9, -16, 18, 30, 8, '#fff3d6', 2.5);
    ctx.beginPath();
    ctx.arc(0, -14, 30, Math.PI, 0);
    ctx.quadraticCurveTo(0, -2, -30, -14);
    ctx.closePath();
    ctx.fillStyle = m.cap;
    ctx.fill();
    ctx.lineWidth = 3;
    ctx.strokeStyle = INK;
    ctx.stroke();
    if (m.spots) {
      for (const [dx, dy, r] of [[-16, -28, 5.5], [2, -38, 6.5], [17, -26, 5], [-4, -22, 4]]) {
        circle(ctx, dx, dy, r, '#ffffff');
      }
    }
    ctx.restore();
  }
}

function paintFrog(ctx, alt) {
  // lily pad + frog; a golden crown appears in the twin
  ctx.beginPath();
  ctx.ellipse(392, 382, 34, 12, 0, 0.3, Math.PI * 2 - 0.3);
  ctx.lineTo(392, 382);
  ctx.closePath();
  ctx.fillStyle = '#2e9e5b';
  ctx.fill();
  ctx.lineWidth = 2.5;
  ctx.strokeStyle = INK;
  ctx.stroke();
  circle(ctx, 362, 376, 7, '#ff8fab', 2);
  ctx.save();
  ctx.translate(392, 368);
  ellipse(ctx, 0, 2, 20, 14, '#57b96a');
  ellipse(ctx, 0, 8, 13, 8, '#d9f6c9');
  circle(ctx, -11, -12, 7.5, '#57b96a', 2.2);
  circle(ctx, 11, -12, 7.5, '#57b96a', 2.2);
  circle(ctx, -11, -13, 3.4, '#ffffff');
  circle(ctx, 11, -13, 3.4, '#ffffff');
  circle(ctx, -11, -13, 1.9, INK);
  circle(ctx, 11, -13, 1.9, INK);
  ctx.beginPath();
  ctx.arc(0, -2, 9, 0.15 * Math.PI, 0.85 * Math.PI);
  ctx.lineWidth = 2.4;
  ctx.strokeStyle = INK;
  ctx.stroke();
  circle(ctx, -15, 0, 4.5, 'rgba(255,139,171,0.7)');
  circle(ctx, 15, 0, 4.5, 'rgba(255,139,171,0.7)');
  ellipse(ctx, -19, 12, 10, 5.5, '#3f9d4e', 0.4);
  ellipse(ctx, 19, 12, 10, 5.5, '#3f9d4e', -0.4);
  if (alt.has('frog-crown')) {
    polygon(ctx, [[-13, -20], [-13, -34], [-6, -26], [0, -38], [6, -26], [13, -34], [13, -20]], '#ffd166', 2.2);
    circle(ctx, 0, -27, 3, '#e63946', 1.6);
  }
  ctx.restore();
}

function paintPathLantern(ctx, alt) {
  thickLine(ctx, 226, 330, 226, 278, 6, '#3a2a50');
  thickLine(ctx, 226, 278, 244, 278, 5, '#3a2a50');
  thickLine(ctx, 244, 278, 244, 288, 3, INK);
  const on = !alt.has('lantern-glow');
  if (on) circle(ctx, 244, 302, 30, 'rgba(255,209,102,0.38)');
  roundedRect(ctx, 232, 288, 24, 28, 7, on ? '#ffd166' : '#5a6480', 3);
  polygon(ctx, [[228, 290], [244, 276], [260, 290]], '#26304f', 2.5);
  if (on) circle(ctx, 244, 302, 6, '#fff3d6');
  ellipse(ctx, 226, 334, 17, 5, '#122e26');
}

function paintFireflies(ctx, alt) {
  const base = [
    [286, 196], [330, 150], [392, 196], [452, 150], [250, 120],
    [486, 120], [300, 262], [428, 262], [180, 220], [520, 300],
  ];
  const extra = [[312, 176], [356, 128], [404, 168], [268, 158], [462, 196], [344, 222]];
  const flies = alt.has('firefly-count') ? base.concat(extra) : base;
  for (const [x, y] of flies) {
    circle(ctx, x, y, 11, 'rgba(255,240,150,0.28)');
    circle(ctx, x, y, 4.2, '#fff3a0');
    ellipse(ctx, x - 5, y - 5, 5, 2.8, 'rgba(255,255,255,0.65)', -0.6);
    ellipse(ctx, x + 5, y - 5, 5, 2.8, 'rgba(255,255,255,0.65)', 0.6);
  }
}
