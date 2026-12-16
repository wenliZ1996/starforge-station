// Synthesised scanner sounds with WebAudio: no audio files, works offline.

let ctx = null;
let muted = false;

function ensureContext() {
  if (!ctx) {
    const AC = window.AudioContext || window.webkitAudioContext;
    if (AC) ctx = new AC();
  }
  if (ctx && ctx.state === 'suspended') ctx.resume();
  return ctx;
}

function tone(freq, start, dur, type = 'sine', gain = 0.16, slideTo = null) {
  const ac = ensureContext();
  if (!ac || muted) return;
  const osc = ac.createOscillator();
  const amp = ac.createGain();
  const t0 = ac.currentTime + start;
  osc.type = type;
  osc.frequency.setValueAtTime(freq, t0);
  if (slideTo) osc.frequency.exponentialRampToValueAtTime(slideTo, t0 + dur);
  amp.gain.setValueAtTime(0, t0);
  amp.gain.linearRampToValueAtTime(gain, t0 + 0.015);
  amp.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
  osc.connect(amp).connect(ac.destination);
  osc.start(t0);
  osc.stop(t0 + dur + 0.05);
}

export function soundFound(streak) {
  const base = 660 + Math.min(streak, 8) * 55;
  tone(base, 0, 0.16, 'sine', 0.18);
  tone(base * 1.5, 0.07, 0.22, 'sine', 0.16);
  tone(base * 2, 0.14, 0.3, 'triangle', 0.1);
}

export function soundWrong() {
  tone(196, 0, 0.22, 'sawtooth', 0.07, 147);
}

export function soundHint() {
  tone(880, 0, 0.14, 'triangle', 0.12, 1320);
  tone(1320, 0.12, 0.2, 'triangle', 0.1);
}

export function soundBlink() {
  tone(440, 0, 0.1, 'square', 0.05, 880);
  tone(880, 0.12, 0.1, 'square', 0.05, 440);
  tone(440, 0.24, 0.12, 'square', 0.05, 880);
}

export function soundWin() {
  [523, 659, 784, 1047, 784, 1047].forEach((f, i) =>
    tone(f, i * 0.13, 0.34, 'triangle', 0.16));
}

export function soundLose() {
  [392, 330, 262, 196].forEach((f, i) =>
    tone(f, i * 0.18, 0.36, 'triangle', 0.14));
}

export function toggleMute() {
  muted = !muted;
  return muted;
}
