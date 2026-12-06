// Tiny WebAudio synth: short oscillator blips for clicks, takes, solves
// and endings. No audio files, no network. Created lazily on the first
// user gesture, so it never blocks loading or autoplay policies.
let ctx = null;
let muted = false;

export function setMuted(value) { muted = value; }

function audioCtx() {
  if (ctx) return ctx;
  try {
    const AC = window.AudioContext || window.webkitAudioContext;
    ctx = AC ? new AC() : null;
  } catch { ctx = null; }
  return ctx;
}

export function unlockAudio() {
  const c = audioCtx();
  if (c && c.state === 'suspended') c.resume().catch(() => {});
}

function blip(freq, dur, type, gain, when) {
  if (muted) return;
  const c = audioCtx();
  if (!c) return;
  try {
    const t = c.currentTime + (when || 0);
    const osc = c.createOscillator();
    const g = c.createGain();
    osc.type = type || 'sine';
    osc.frequency.setValueAtTime(freq, t);
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(gain || 0.06, t + 0.012);
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    osc.connect(g); g.connect(c.destination);
    osc.start(t); osc.stop(t + dur + 0.02);
  } catch { /* sound is garnish; never break the game */ }
}

export function playClick() { blip(660, 0.07, 'triangle', 0.05, 0); }
export function playTake() { blip(520, 0.09, 'triangle', 0.06, 0); blip(780, 0.1, 'triangle', 0.05, 0.07); }
export function playSolve() {
  blip(523, 0.12, 'sine', 0.07, 0);
  blip(659, 0.12, 'sine', 0.07, 0.1);
  blip(784, 0.2, 'sine', 0.07, 0.2);
}
export function playWrong() { blip(220, 0.12, 'sawtooth', 0.03, 0); }
export function playEnding(win) {
  if (win) { blip(523, 0.16, 'sine', 0.07, 0); blip(659, 0.16, 'sine', 0.07, 0.14); blip(784, 0.16, 'sine', 0.07, 0.28); blip(1047, 0.3, 'sine', 0.07, 0.42); }
  else { blip(392, 0.2, 'sine', 0.06, 0); blip(330, 0.24, 'sine', 0.06, 0.18); blip(262, 0.34, 'sine', 0.06, 0.36); }
}
