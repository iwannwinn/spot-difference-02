import { SCENES, TOTAL_DIFFERENCES, differenceAt, sceneByIndex } from './scene-registry.js';

// All mutable game state in one place. Rendering and input read from here;
// only the functions below change it, so scoring rules stay consistent.
export const HINTS_PER_SCENE = 3;
export const WRONG_CLICK_SECONDS = 5;
export const WRONG_CLICK_POINTS = 25;
export const HINT_COST_POINTS = 40;

export const state = {
  sceneIndex: 0,
  found: new Set(),          // difference ids found in the current scene
  completedScenes: new Map(), // scene index -> { stars, secondsLeft, mistakes }
  score: 0,
  bestScore: 0,
  streak: 0,
  bestStreak: 0,
  mistakes: 0,               // in the current scene
  hintsLeft: HINTS_PER_SCENE,
  hintsUsedTotal: 0,
  timeLeft: 0,               // seconds, fractional
  timeLimit: 0,
  playing: false,            // timer running and clicks accepted
  overlayOpen: false,
  totalPlaySeconds: 0,
  magnifierOn: false,
  // transient effects, read by the renderer
  hintPulse: null,           // { diff, startedAt }
  wrongFlash: null,          // { panel, x, y, startedAt }
  findBurst: null,           // { diff, startedAt }
  hover: null,               // { panel, x, y } mouse position in panel space
  reticle: { panel: 0, x: 280, y: 210, visible: false },
};

export function currentScene() {
  return sceneByIndex(state.sceneIndex);
}

export function remainingCount() {
  return currentScene().differences.length - state.found.size;
}

export function totalFoundCount() {
  let total = 0;
  for (const [index, record] of state.completedScenes) {
    if (index !== state.sceneIndex) total += SCENES[index].differences.length;
    void record;
  }
  return total + state.found.size;
}

export function startScene(index, keepScore = true) {
  state.sceneIndex = index;
  state.found = new Set();
  state.mistakes = 0;
  state.streak = 0;
  state.hintsLeft = HINTS_PER_SCENE;
  state.timeLimit = currentScene().timeLimit;
  state.timeLeft = state.timeLimit;
  state.playing = true;
  state.hintPulse = null;
  state.wrongFlash = null;
  state.findBurst = null;
  state.reticle = { panel: 0, x: 280, y: 210, visible: false };
  if (!keepScore) {
    state.score = 0;
    state.completedScenes = new Map();
    state.hintsUsedTotal = 0;
    state.totalPlaySeconds = 0;
    state.bestStreak = 0;
  }
}

export function starsForScene() {
  // 3 stars: clean and quick. 2: a few slips. 1: finished, however messy.
  if (state.mistakes === 0 && state.timeLeft > state.timeLimit * 0.25) return 3;
  if (state.mistakes <= 3) return 2;
  return 1;
}

// Returns { kind: 'found'|'already'|'wrong'|'ignored', diff, points }
export function attemptMark(panel, x, y) {
  if (!state.playing || state.overlayOpen) return { kind: 'ignored' };
  const scene = currentScene();
  const diff = differenceAt(scene, x, y);
  if (diff && !state.found.has(diff.id)) {
    state.found.add(diff.id);
    state.streak += 1;
    state.bestStreak = Math.max(state.bestStreak, state.streak);
    const streakBonus = Math.min(state.streak - 1, 8) * 15;
    const points = 100 + streakBonus;
    state.score += points;
    state.bestScore = Math.max(state.bestScore, state.score);
    state.findBurst = { diff, startedAt: performance.now() };
    const sceneComplete = remainingCount() === 0;
    if (sceneComplete) state.playing = false; // freeze the clock at the last find
    return { kind: 'found', diff, points, sceneComplete };
  }
  if (diff && state.found.has(diff.id)) {
    return { kind: 'already', diff };
  }
  state.mistakes += 1;
  state.streak = 0;
  state.timeLeft = Math.max(0, state.timeLeft - WRONG_CLICK_SECONDS);
  state.score = Math.max(0, state.score - WRONG_CLICK_POINTS);
  state.wrongFlash = { panel, x, y, startedAt: performance.now() };
  return { kind: 'wrong' };
}

export function useHint() {
  if (!state.playing || state.overlayOpen) return null;
  if (state.hintsLeft <= 0) return null;
  const scene = currentScene();
  const unfound = scene.differences.filter((d) => !state.found.has(d.id));
  if (unfound.length === 0) return null;
  // Hint the difference nearest the middle of the hunt: fair, never the
  // very last one standing if there is a choice.
  const diff = unfound[Math.floor(Math.random() * unfound.length)];
  state.hintsLeft -= 1;
  state.hintsUsedTotal += 1;
  state.score = Math.max(0, state.score - HINT_COST_POINTS);
  state.hintPulse = { diff, startedAt: performance.now() };
  return diff;
}

export function completeCurrentScene() {
  const stars = starsForScene();
  const timeBonus = Math.round(state.timeLeft) * 2;
  state.score += timeBonus;
  state.bestScore = Math.max(state.bestScore, state.score);
  const previous = state.completedScenes.get(state.sceneIndex);
  if (!previous || stars > previous.stars) {
    state.completedScenes.set(state.sceneIndex, {
      stars,
      secondsLeft: Math.round(state.timeLeft),
      mistakes: state.mistakes,
    });
  }
  state.playing = false;
  return { stars, timeBonus };
}

export function allScenesComplete() {
  return state.completedScenes.size >= SCENES.length;
}

export function totalStars() {
  let sum = 0;
  for (const record of state.completedScenes.values()) sum += record.stars;
  return sum;
}

export { TOTAL_DIFFERENCES };
