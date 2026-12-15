import { harborDawn } from './scenes/harbor-dawn.js';
import { orchardCottage } from './scenes/orchard-cottage.js';
import { nightMarket } from './scenes/night-market.js';
import { alpineCabin } from './scenes/alpine-cabin.js';
import { desertOasis } from './scenes/desert-oasis.js';
import { coralReef } from './scenes/coral-reef.js';
import { trainStation } from './scenes/train-station.js';
import { fireflyForest } from './scenes/firefly-forest.js';

// The eight rooms, in rising difficulty: big friendly shapes first,
// small glows in the dark last. 9 differences each, 72 in total.
export const SCENES = [
  harborDawn,
  orchardCottage,
  nightMarket,
  alpineCabin,
  desertOasis,
  coralReef,
  trainStation,
  fireflyForest,
];

export const TOTAL_DIFFERENCES = SCENES.reduce((sum, scene) => sum + scene.differences.length, 0);

export function sceneByIndex(index) {
  return SCENES[Math.max(0, Math.min(SCENES.length - 1, index))];
}

export function differenceAt(scene, x, y) {
  // Nearest unfound-or-found difference whose fair hit-circle holds the point.
  let best = null;
  let bestDist = Infinity;
  for (const diff of scene.differences) {
    const dist = Math.hypot(x - diff.x, y - diff.y);
    if (dist <= diff.r && dist < bestDist) {
      best = diff;
      bestDist = dist;
    }
  }
  return best;
}
