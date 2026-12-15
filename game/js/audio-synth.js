// Tiny WebAudio synth: no audio files, every sound is a few oscillators.
// The context is created lazily on the first user gesture.
let audioCtx = null;
let soundOn = true;

export function setSoundOn(on) {
  soundOn = on;
}

export function isSoundOn() {
  return soundOn;
}

function ensureContext() {
  if (!audioCtx) {
    const Ctor = window.AudioContext || window.webkitAudioContext;
    if (!Ctor) return null;
    audioCtx = new Ctor();
  }
  if (audioCtx.state === 'suspended') audioCtx.resume();
  return audioCtx;
}

function tone(freq, startDelay, duration, type = 'sine', volume = 0.16) {
  if (!soundOn) return;
  const ctx = ensureContext();
  if (!ctx) return;
  const t0 = ctx.currentTime + startDelay;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.type = type;
  osc.frequency.setValueAtTime(freq, t0);
  gain.gain.setValueAtTime(0, t0);
  gain.gain.linearRampToValueAtTime(volume, t0 + 0.015);
  gain.gain.exponentialRampToValueAtTime(0.0001, t0 + duration);
  osc.connect(gain).connect(ctx.destination);
  osc.start(t0);
  osc.stop(t0 + duration + 0.05);
}

// A find chimes higher as the streak grows — the ladder is the reward.
export function playFindChime(streak) {
  const scale = [523.25, 587.33, 659.25, 783.99, 880, 1046.5, 1174.66, 1318.51, 1567.98];
  const base = scale[Math.min(streak, scale.length - 1)];
  tone(base, 0, 0.34, 'sine', 0.2);
  tone(base * 1.5, 0.07, 0.36, 'sine', 0.16);
  tone(base * 2, 0.14, 0.42, 'triangle', 0.12);
}

export function playWrongBuzz() {
  tone(164.81, 0, 0.22, 'square', 0.07);
  tone(138.59, 0.05, 0.26, 'square', 0.07);
}

export function playHintShimmer() {
  tone(1318.51, 0, 0.3, 'sine', 0.1);
  tone(1760, 0.09, 0.34, 'sine', 0.1);
  tone(2349.32, 0.18, 0.4, 'sine', 0.08);
}

export function playTick() {
  tone(1046.5, 0, 0.07, 'triangle', 0.06);
}

export function playSceneFanfare() {
  const notes = [523.25, 659.25, 783.99, 1046.5, 783.99, 1046.5];
  notes.forEach((freq, i) => tone(freq, i * 0.13, 0.44, 'triangle', 0.17));
}

export function playGrandFinale() {
  const notes = [523.25, 659.25, 783.99, 1046.5, 1318.51, 1567.98, 2093];
  notes.forEach((freq, i) => {
    tone(freq, i * 0.16, 0.6, 'triangle', 0.18);
    tone(freq / 2, i * 0.16, 0.6, 'sine', 0.1);
  });
}

export function playClick() {
  tone(783.99, 0, 0.09, 'triangle', 0.08);
}
