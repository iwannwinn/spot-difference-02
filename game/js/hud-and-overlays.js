import { SCENES, TOTAL_DIFFERENCES } from './scene-registry.js';
import {
  allScenesComplete, currentScene, remainingCount, state, totalFoundCount, totalStars,
} from './game-state.js';

// DOM side of the game: header, counter, timer bar, message line and the
// overlay screens (scene map, scene complete, time up, grand finale).
const el = (id) => document.getElementById(id);

export function formatClock(seconds) {
  const s = Math.max(0, Math.ceil(seconds));
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;
}

export function refreshHud() {
  const scene = currentScene();
  el('scene-kicker').textContent = `Scene ${state.sceneIndex + 1} of ${SCENES.length}`;
  el('scene-title').textContent = scene.title;
  el('scene-subtitle').textContent = scene.subtitle;
  el('score-value').textContent = state.score.toLocaleString('en-US');
  el('best-value').textContent = state.bestScore.toLocaleString('en-US');
  const streakEl = el('streak-value');
  streakEl.textContent = state.streak >= 2 ? `🔥 ${state.streak}` : '—';
  streakEl.classList.toggle('hot', state.streak >= 3);
  const remaining = remainingCount();
  el('counter-big').textContent = remaining;
  el('counter-words').innerHTML = remaining === 1
    ? 'difference<br>still hiding'
    : 'differences<br>still hiding';
  el('counter-found').textContent = `found ${state.found.size} / ${scene.differences.length}`;
  el('hint-count').textContent = `(${state.hintsLeft})`;
  el('hint-button').disabled = state.hintsLeft <= 0 || !state.playing;
  el('progress-words').textContent =
    `Progress ${totalFoundCount()} / ${TOTAL_DIFFERENCES} differences · ${totalStars()} ★`;
  refreshTimer();
}

export function refreshTimer() {
  const value = el('timer-value');
  value.textContent = formatClock(state.timeLeft);
  value.classList.toggle('low', state.timeLeft <= 30 && state.playing);
  const fraction = state.timeLimit > 0 ? state.timeLeft / state.timeLimit : 0;
  const fill = el('timer-fill');
  fill.style.width = `${Math.max(0, Math.min(1, fraction)) * 100}%`;
  fill.style.background = fraction > 0.45 ? '#2bb673' : fraction > 0.2 ? '#f5b921' : '#e63946';
}

export function setMessage(words, kind = '') {
  const bar = el('message-bar');
  bar.textContent = words;
  bar.className = kind;
  bar.id = 'message-bar';
}

function openOverlay(title, textHtml) {
  state.overlayOpen = true;
  el('overlay-title').textContent = title;
  el('overlay-text').innerHTML = textHtml;
  el('scene-grid').innerHTML = '';
  el('overlay-actions').innerHTML = '';
  el('overlay').hidden = false;
}

export function closeOverlay() {
  state.overlayOpen = false;
  el('overlay').hidden = true;
}

function addAction(label, primary, onClick) {
  const button = document.createElement('button');
  button.type = 'button';
  button.className = primary ? 'overlay-button primary' : 'overlay-button';
  button.textContent = label;
  button.addEventListener('click', onClick);
  el('overlay-actions').appendChild(button);
  return button;
}

function starRow(stars) {
  return '★'.repeat(stars) + '☆'.repeat(3 - stars);
}

export function showSceneMap(onPickScene, onClose) {
  openOverlay(
    'Scene map',
    `Eight rooms, ${TOTAL_DIFFERENCES} differences. Pick any scene — ` +
    `you have found <strong>${totalFoundCount()} / ${TOTAL_DIFFERENCES}</strong> ` +
    `and earned <strong>${totalStars()} ★</strong> so far.`,
  );
  const grid = el('scene-grid');
  SCENES.forEach((scene, index) => {
    const record = state.completedScenes.get(index);
    const tile = document.createElement('button');
    tile.type = 'button';
    tile.className = 'scene-tile' + (index === state.sceneIndex ? ' current' : '');
    tile.innerHTML =
      `<span class="tile-num">Scene ${index + 1}${index === state.sceneIndex ? ' · playing' : ''}</span>` +
      `<span class="tile-name">${scene.title}</span>` +
      `<span class="tile-meta">${scene.differences.length} differences · ${formatClock(scene.timeLimit)}</span>` +
      `<span class="tile-stars">${record ? starRow(record.stars) : '☆☆☆'}</span>`;
    tile.addEventListener('click', () => onPickScene(index));
    grid.appendChild(tile);
  });
  addAction('Back to the hunt', true, onClose);
}

export function showSceneComplete(result, onNext, onMap, onReplay) {
  const scene = currentScene();
  const isLast = state.sceneIndex >= SCENES.length - 1;
  openOverlay(
    `${scene.title} — complete!`,
    `<span style="font-size:34px;color:#f5b921;letter-spacing:6px">${starRow(result.stars)}</span><br>` +
    `Every difference found with <strong>${formatClock(state.timeLeft)}</strong> to spare ` +
    `(time bonus <strong>+${result.timeBonus}</strong>). ` +
    `Mistakes: <strong>${state.mistakes}</strong> · Score: <strong>${state.score.toLocaleString('en-US')}</strong>.`,
  );
  if (!isLast) addAction(`Next scene: ${SCENES[state.sceneIndex + 1].title} →`, true, onNext);
  addAction('Scene map', isLast, onMap);
  addAction('Replay this scene', false, onReplay);
}

export function showTimeUp(onRetry, onMap, onKeepGoing) {
  const scene = currentScene();
  openOverlay(
    'Time up!',
    `The clock beat you in <strong>${scene.title}</strong> — ` +
    `<strong>${remainingCount()}</strong> difference${remainingCount() === 1 ? '' : 's'} still hiding. ` +
    `Keep your ${state.found.size} finds and take 60 more seconds for −100 points, or start the scene fresh.`,
  );
  addAction('+60 seconds (−100 pts)', true, onKeepGoing);
  addAction('Restart scene', false, onRetry);
  addAction('Scene map', false, onMap);
}

export function showGrandFinale(onPlayAgain, onMap) {
  const minutes = Math.floor(state.totalPlaySeconds / 60);
  const seconds = Math.round(state.totalPlaySeconds % 60);
  openOverlay(
    '🏆 Mirrorlight Master!',
    `All <strong>${SCENES.length} scenes</strong> solved — every one of the ` +
    `<strong>${TOTAL_DIFFERENCES} differences</strong> found.` +
    `<span class="big-stats">` +
    `<span class="big-stat"><span>Final score</span><strong>${state.score.toLocaleString('en-US')}</strong></span>` +
    `<span class="big-stat"><span>Stars</span><strong>${totalStars()} / ${SCENES.length * 3} ★</strong></span>` +
    `<span class="big-stat"><span>Best streak</span><strong>🔥 ${state.bestStreak}</strong></span>` +
    `<span class="big-stat"><span>Hunt time</span><strong>${minutes}:${String(seconds).padStart(2, '0')}</strong></span>` +
    `</span>` +
    (allScenesComplete() && totalStars() >= 21
      ? 'Nearly flawless — the twins never stood a chance.'
      : 'Replay any scene from the map to chase three stars everywhere.'),
  );
  addAction('Play again from scene 1', true, onPlayAgain);
  addAction('Scene map', false, onMap);
}
