import {
  allScenesComplete, attemptMark, completeCurrentScene, currentScene,
  remainingCount, startScene, state, useHint,
} from './game-state.js';
import { SCENES } from './scene-registry.js';
import { drawPanels, repaintScenePanels } from './render-panels.js';
import { attachInput } from './input-controls.js';
import {
  closeOverlay, formatClock, refreshHud, refreshTimer, setMessage,
  showGrandFinale, showSceneComplete, showSceneMap, showTimeUp,
} from './hud-and-overlays.js';
import {
  isSoundOn, playClick, playFindChime, playGrandFinale, playHintShimmer,
  playSceneFanfare, playTick, playWrongBuzz, setSoundOn,
} from './audio-synth.js';

// Mirrorlight — Eight Rooms of Almost.
// Boot, the frame/timer loop, and every button's behaviour.
const canvases = [document.getElementById('panel-left'), document.getElementById('panel-right')];
const cards = [document.getElementById('card-left'), document.getElementById('card-right')];

function beginScene(index, keepScore = true) {
  closeOverlay();
  startScene(index, keepScore);
  repaintScenePanels();
  refreshHud();
  const scene = currentScene();
  setMessage(
    `${scene.title}: ${scene.differences.length} differences hide in the twin. ` +
    `You have ${formatClock(scene.timeLimit)} — good hunting!`,
  );
}

function openMap() {
  playClick();
  showSceneMap(
    (index) => { playClick(); beginScene(index); },
    () => { playClick(); closeOverlay(); refreshHud(); },
  );
}

function finishScene() {
  const result = completeCurrentScene();
  refreshHud();
  if (allScenesComplete()) {
    playGrandFinale();
    showGrandFinale(
      () => { playClick(); beginScene(0, false); },
      openMap,
    );
  } else {
    playSceneFanfare();
    showSceneComplete(
      result,
      () => { playClick(); beginScene(state.sceneIndex + 1); },
      openMap,
      () => { playClick(); beginScene(state.sceneIndex); },
    );
  }
}

function handleMark(panel, x, y) {
  const result = attemptMark(panel, x, y);
  if (result.kind === 'found') {
    playFindChime(state.streak - 1);
    const left = remainingCount();
    if (result.sceneComplete) {
      setMessage(`Found it — ${result.diff.label}. That was the last one!`, 'good');
      refreshHud();
      const finishedIndex = state.sceneIndex;
      setTimeout(() => {
        if (state.sceneIndex === finishedIndex && !state.overlayOpen) finishScene();
      }, 750);
    } else {
      setMessage(
        `Found it — ${result.diff.label}! +${result.points} points` +
        (state.streak >= 2 ? ` · 🔥 streak ${state.streak}` : '') +
        ` · ${left} still hiding.`,
        'good',
      );
    }
  } else if (result.kind === 'already') {
    setMessage('Already marked — that one is in the bag. Keep hunting!', '');
  } else if (result.kind === 'wrong') {
    playWrongBuzz();
    cards[panel].classList.remove('shake');
    void cards[panel].offsetWidth;
    cards[panel].classList.add('shake');
    setMessage('Not there — that spot is identical. −5 seconds, −25 points, streak lost.', 'bad');
    if (state.timeLeft <= 0) handleTimeUp();
  }
  refreshHud();
}

function handleHint() {
  const diff = useHint();
  if (diff) {
    playHintShimmer();
    setMessage(
      `Hint: something changed around the glowing rings on the original. ` +
      `${state.hintsLeft} hint${state.hintsLeft === 1 ? '' : 's'} left (−40 points).`,
      '',
    );
  } else if (state.playing) {
    setMessage('No hints left in this scene — trust your eyes!', 'bad');
  }
  refreshHud();
}

function handleTimeUp() {
  if (!state.playing) return;
  state.playing = false;
  playWrongBuzz();
  refreshHud();
  showTimeUp(
    () => { playClick(); beginScene(state.sceneIndex); },
    openMap,
    () => {
      playClick();
      state.score = Math.max(0, state.score - 100);
      state.timeLeft = 60;
      state.timeLimit = Math.max(state.timeLimit, 60);
      state.playing = true;
      closeOverlay();
      setMessage('Sixty more seconds on the clock. Make them count!', '');
      refreshHud();
    },
  );
}

function toggleMagnifier() {
  state.magnifierOn = !state.magnifierOn;
  const button = document.getElementById('magnifier-button');
  button.setAttribute('aria-pressed', String(state.magnifierOn));
  button.textContent = state.magnifierOn ? '🔍 Magnifier on' : '🔍 Magnifier';
  playClick();
  setMessage(
    state.magnifierOn
      ? 'Magnifier on — move over either picture to zoom in. Clicks still mark.'
      : 'Magnifier off.',
    '',
  );
}

document.getElementById('hint-button').addEventListener('click', handleHint);
document.getElementById('magnifier-button').addEventListener('click', toggleMagnifier);
document.getElementById('map-button').addEventListener('click', openMap);
document.getElementById('restart-button').addEventListener('click', () => {
  playClick();
  beginScene(state.sceneIndex);
});
document.getElementById('sound-button').addEventListener('click', (event) => {
  setSoundOn(!isSoundOn());
  event.currentTarget.setAttribute('aria-pressed', String(isSoundOn()));
  event.currentTarget.textContent = isSoundOn() ? '🔊 Sound' : '🔇 Muted';
  if (isSoundOn()) playClick();
});

attachInput(canvases, {
  onMark: handleMark,
  onHint: handleHint,
  onToggleMagnifier: toggleMagnifier,
  onToggleMap: () => {
    if (state.overlayOpen) {
      closeOverlay();
      refreshHud();
    } else {
      openMap();
    }
  },
  onJumpToScene: (index) => {
    if (index < SCENES.length && index !== state.sceneIndex) beginScene(index);
  },
});

// Frame loop: countdown, low-time ticks, and the living marker layer.
let lastFrame = performance.now();
let lastTickSecond = -1;
function frame(now) {
  const dt = Math.min(0.1, (now - lastFrame) / 1000);
  lastFrame = now;
  if (state.playing && !state.overlayOpen) {
    state.timeLeft -= dt;
    state.totalPlaySeconds += dt;
    const whole = Math.ceil(state.timeLeft);
    if (state.timeLeft <= 10.5 && whole !== lastTickSecond && whole > 0) {
      lastTickSecond = whole;
      playTick();
    }
    if (state.timeLeft <= 0) {
      state.timeLeft = 0;
      refreshTimer();
      handleTimeUp();
    } else {
      refreshTimer();
    }
  }
  drawPanels(canvases, now);
  requestAnimationFrame(frame);
}

// Optional deep link: ?scene=3 opens straight into that room.
const requestedScene = Number(new URLSearchParams(location.search).get('scene'));
beginScene(
  Number.isInteger(requestedScene) && requestedScene >= 1 && requestedScene <= SCENES.length
    ? requestedScene - 1
    : 0,
  false,
);
requestAnimationFrame(frame);

// A tiny handle for automated playtests; harmless in normal play.
window.__mirrorlight = { state, beginScene, handleMark, handleHint, SCENES };
