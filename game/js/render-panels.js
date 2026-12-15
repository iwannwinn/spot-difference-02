import { PANEL_W, PANEL_H, INK } from './drawing-helpers.js';
import { currentScene, state } from './game-state.js';

// Each panel is painted once into an offscreen canvas (original / altered
// twin); every frame we blit it and draw the living layer on top: found
// markers on BOTH panels, hint pulse, wrong-click X, keyboard reticle and
// the magnifier lens.
const offscreens = [document.createElement('canvas'), document.createElement('canvas')];
for (const c of offscreens) {
  c.width = PANEL_W;
  c.height = PANEL_H;
}

let paintedSceneId = null;

export function repaintScenePanels() {
  const scene = currentScene();
  const altIds = new Set(scene.differences.map((d) => d.id));
  scene.paint(offscreens[0].getContext('2d'), new Set());
  scene.paint(offscreens[1].getContext('2d'), altIds);
  paintedSceneId = scene.id;
}

export function drawPanels(canvases, now) {
  if (paintedSceneId !== currentScene().id) repaintScenePanels();
  for (let panel = 0; panel < 2; panel++) {
    const ctx = canvases[panel].getContext('2d');
    ctx.clearRect(0, 0, PANEL_W, PANEL_H);
    ctx.drawImage(offscreens[panel], 0, 0);
    drawFoundMarkers(ctx, now);
    drawHintPulse(ctx, panel, now);
    drawWrongFlash(ctx, panel, now);
    if (state.reticle.visible && state.reticle.panel === panel) drawReticle(ctx);
    if (state.magnifierOn && state.hover && state.hover.panel === panel) {
      drawMagnifier(ctx, panel, state.hover.x, state.hover.y);
    }
  }
}

function drawFoundMarkers(ctx, now) {
  const scene = currentScene();
  for (const diff of scene.differences) {
    if (!state.found.has(diff.id)) continue;
    const isFresh = state.findBurst && state.findBurst.diff.id === diff.id
      && now - state.findBurst.startedAt < 650;
    const pop = isFresh ? 1 + 0.45 * (1 - (now - state.findBurst.startedAt) / 650) : 1;
    const r = Math.max(20, diff.r * 0.82) * pop;
    // soft glow, gold ring, white inner ring, tick badge
    ctx.beginPath();
    ctx.arc(diff.x, diff.y, r + 7, 0, Math.PI * 2);
    ctx.fillStyle = 'rgba(245,185,33,0.28)';
    ctx.fill();
    ctx.beginPath();
    ctx.arc(diff.x, diff.y, r, 0, Math.PI * 2);
    ctx.lineWidth = 5.5;
    ctx.strokeStyle = '#f5b921';
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(diff.x, diff.y, r - 4.5, 0, Math.PI * 2);
    ctx.lineWidth = 2.2;
    ctx.strokeStyle = '#ffffff';
    ctx.stroke();
    const bx = diff.x + r * 0.72;
    const by = diff.y - r * 0.72;
    ctx.beginPath();
    ctx.arc(bx, by, 11, 0, Math.PI * 2);
    ctx.fillStyle = '#2bb673';
    ctx.fill();
    ctx.lineWidth = 2.5;
    ctx.strokeStyle = '#ffffff';
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(bx - 5, by);
    ctx.lineTo(bx - 1.5, by + 4);
    ctx.lineTo(bx + 5.5, by - 4.5);
    ctx.lineWidth = 3;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.strokeStyle = '#ffffff';
    ctx.stroke();
    if (isFresh) drawSparkles(ctx, diff.x, diff.y, r, (now - state.findBurst.startedAt) / 650);
  }
}

function drawSparkles(ctx, x, y, r, t) {
  ctx.save();
  ctx.globalAlpha = 1 - t;
  ctx.fillStyle = '#ffd166';
  for (let i = 0; i < 8; i++) {
    const a = (i / 8) * Math.PI * 2 + t * 1.2;
    const dist = r + 6 + t * 26;
    const sx = x + Math.cos(a) * dist;
    const sy = y + Math.sin(a) * dist;
    ctx.beginPath();
    ctx.moveTo(sx, sy - 6);
    ctx.lineTo(sx + 2.4, sy - 2.4);
    ctx.lineTo(sx + 6, sy);
    ctx.lineTo(sx + 2.4, sy + 2.4);
    ctx.lineTo(sx, sy + 6);
    ctx.lineTo(sx - 2.4, sy + 2.4);
    ctx.lineTo(sx - 6, sy);
    ctx.lineTo(sx - 2.4, sy - 2.4);
    ctx.closePath();
    ctx.fill();
  }
  ctx.restore();
}

function drawHintPulse(ctx, panel, now) {
  if (!state.hintPulse) return;
  const age = now - state.hintPulse.startedAt;
  if (age > 1800) {
    state.hintPulse = null;
    return;
  }
  // The hint glows on the original panel only: it points, it does not solve.
  if (panel !== 0) return;
  const { diff } = state.hintPulse;
  const wave = (age % 600) / 600;
  for (let ring = 0; ring < 2; ring++) {
    const t = (wave + ring * 0.5) % 1;
    ctx.beginPath();
    ctx.arc(diff.x, diff.y, 14 + t * 44, 0, Math.PI * 2);
    ctx.lineWidth = 4;
    ctx.strokeStyle = `rgba(255,107,87,${0.9 * (1 - t)})`;
    ctx.stroke();
  }
  ctx.beginPath();
  ctx.arc(diff.x, diff.y, 12, 0, Math.PI * 2);
  ctx.lineWidth = 3.5;
  ctx.setLineDash([6, 5]);
  ctx.strokeStyle = '#ff6b57';
  ctx.stroke();
  ctx.setLineDash([]);
}

function drawWrongFlash(ctx, panel, now) {
  if (!state.wrongFlash || state.wrongFlash.panel !== panel) return;
  const age = now - state.wrongFlash.startedAt;
  if (age > 620) {
    state.wrongFlash = null;
    return;
  }
  const { x, y } = state.wrongFlash;
  const s = 15 * (1 + 0.3 * Math.sin((age / 620) * Math.PI));
  ctx.save();
  ctx.globalAlpha = 1 - age / 620;
  ctx.beginPath();
  ctx.arc(x, y, s + 8, 0, Math.PI * 2);
  ctx.fillStyle = 'rgba(217,44,44,0.18)';
  ctx.fill();
  ctx.lineWidth = 6;
  ctx.lineCap = 'round';
  ctx.strokeStyle = '#d92c2c';
  ctx.beginPath();
  ctx.moveTo(x - s, y - s);
  ctx.lineTo(x + s, y + s);
  ctx.moveTo(x + s, y - s);
  ctx.lineTo(x - s, y + s);
  ctx.stroke();
  ctx.restore();
}

function drawReticle(ctx) {
  const { x, y } = state.reticle;
  ctx.save();
  ctx.beginPath();
  ctx.arc(x, y, 21, 0, Math.PI * 2);
  ctx.lineWidth = 3.5;
  ctx.strokeStyle = '#ffffff';
  ctx.stroke();
  ctx.beginPath();
  ctx.arc(x, y, 21, 0, Math.PI * 2);
  ctx.lineWidth = 2;
  ctx.setLineDash([7, 6]);
  ctx.strokeStyle = INK;
  ctx.stroke();
  ctx.setLineDash([]);
  ctx.lineWidth = 3;
  ctx.lineCap = 'round';
  ctx.strokeStyle = INK;
  for (const [dx, dy] of [[0, -30], [0, 30], [-30, 0], [30, 0]]) {
    ctx.beginPath();
    ctx.moveTo(x + dx * 0.72, y + dy * 0.72);
    ctx.lineTo(x + dx, y + dy);
    ctx.stroke();
  }
  ctx.beginPath();
  ctx.arc(x, y, 3.2, 0, Math.PI * 2);
  ctx.fillStyle = '#ff6b57';
  ctx.fill();
  ctx.restore();
}

const LENS_R = 86;
const LENS_ZOOM = 2.1;

function drawMagnifier(ctx, panel, x, y) {
  ctx.save();
  // lens shadow + glass
  ctx.beginPath();
  ctx.arc(x + 5, y + 7, LENS_R, 0, Math.PI * 2);
  ctx.fillStyle = 'rgba(29,36,64,0.35)';
  ctx.fill();
  ctx.beginPath();
  ctx.arc(x, y, LENS_R, 0, Math.PI * 2);
  ctx.clip();
  const srcW = (LENS_R * 2) / LENS_ZOOM;
  const srcH = (LENS_R * 2) / LENS_ZOOM;
  ctx.drawImage(
    offscreens[panel],
    x - srcW / 2, y - srcH / 2, srcW, srcH,
    x - LENS_R, y - LENS_R, LENS_R * 2, LENS_R * 2,
  );
  // markers stay visible inside the lens, scaled with the glass
  ctx.translate(x, y);
  ctx.scale(LENS_ZOOM, LENS_ZOOM);
  ctx.translate(-x, -y);
  drawFoundMarkers(ctx, performance.now());
  ctx.restore();
  // rim + handle + glint
  ctx.beginPath();
  ctx.arc(x, y, LENS_R, 0, Math.PI * 2);
  ctx.lineWidth = 7;
  ctx.strokeStyle = '#26304f';
  ctx.stroke();
  ctx.beginPath();
  ctx.arc(x, y, LENS_R - 5, 0, Math.PI * 2);
  ctx.lineWidth = 2.5;
  ctx.strokeStyle = '#f5b921';
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(x + LENS_R * 0.68, y + LENS_R * 0.68);
  ctx.lineTo(x + LENS_R * 1.18, y + LENS_R * 1.18);
  ctx.lineWidth = 17;
  ctx.lineCap = 'round';
  ctx.strokeStyle = '#26304f';
  ctx.stroke();
  ctx.beginPath();
  ctx.ellipse(x - LENS_R * 0.42, y - LENS_R * 0.5, 26, 12, -0.7, 0, Math.PI * 2);
  ctx.fillStyle = 'rgba(255,255,255,0.35)';
  ctx.fill();
}
