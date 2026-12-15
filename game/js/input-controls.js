import { PANEL_W, PANEL_H } from './drawing-helpers.js';
import { state } from './game-state.js';

// Mouse + full keyboard play. The keyboard reticle mirrors the mouse:
// arrows/WASD move it, Tab swaps panels, Enter marks, H hints, M toggles
// the magnifier (which then follows the reticle), Esc opens the scene map.
export function panelPoint(canvas, event) {
  const rect = canvas.getBoundingClientRect();
  return {
    x: ((event.clientX - rect.left) / rect.width) * PANEL_W,
    y: ((event.clientY - rect.top) / rect.height) * PANEL_H,
  };
}

export function attachInput(canvases, handlers) {
  canvases.forEach((canvas, panel) => {
    canvas.addEventListener('pointermove', (event) => {
      const point = panelPoint(canvas, event);
      state.hover = { panel, x: point.x, y: point.y };
      state.reticle.panel = panel;
      state.reticle.x = point.x;
      state.reticle.y = point.y;
    });
    canvas.addEventListener('pointerleave', () => {
      if (state.hover && state.hover.panel === panel) state.hover = null;
    });
    canvas.addEventListener('pointerdown', (event) => {
      canvas.focus();
      const point = panelPoint(canvas, event);
      state.reticle.visible = false;
      handlers.onMark(panel, point.x, point.y);
    });
  });

  window.addEventListener('keydown', (event) => {
    const key = event.key.toLowerCase();
    if (key === 'escape') {
      handlers.onToggleMap();
      return;
    }
    if (state.overlayOpen) return;
    const step = event.shiftKey ? 26 : 9;
    const moves = {
      arrowleft: [-step, 0], a: [-step, 0],
      arrowright: [step, 0], d: [step, 0],
      arrowup: [0, -step], w: [0, -step],
      arrowdown: [0, step], s: [0, step],
    };
    if (moves[key]) {
      event.preventDefault();
      state.reticle.visible = true;
      state.reticle.x = clamp(state.reticle.x + moves[key][0], 8, PANEL_W - 8);
      state.reticle.y = clamp(state.reticle.y + moves[key][1], 8, PANEL_H - 8);
      syncHoverToReticle();
      return;
    }
    if (key === 'tab') {
      event.preventDefault();
      state.reticle.visible = true;
      state.reticle.panel = state.reticle.panel === 0 ? 1 : 0;
      canvases[state.reticle.panel].focus();
      syncHoverToReticle();
      return;
    }
    if (key === 'enter' || key === ' ') {
      event.preventDefault();
      state.reticle.visible = true;
      handlers.onMark(state.reticle.panel, state.reticle.x, state.reticle.y);
      return;
    }
    if (key === 'h') handlers.onHint();
    if (key === 'm') handlers.onToggleMagnifier();
    if (key >= '1' && key <= '8') handlers.onJumpToScene(Number(key) - 1);
  });
}

function syncHoverToReticle() {
  // The magnifier follows the reticle during keyboard play.
  state.hover = { panel: state.reticle.panel, x: state.reticle.x, y: state.reticle.y };
}

function clamp(value, min, max) {
  return Math.max(min, Math.min(max, value));
}
