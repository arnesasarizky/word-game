// BLENDSMITH — all sound is synthesized with WebAudio. No audio files,
// no network, nothing to load. Each effect is a few short oscillator notes.
let ctx = null;

function audioCtx() {
  if (typeof window === 'undefined' || !window.AudioContext) return null;
  if (!ctx) ctx = new window.AudioContext();
  if (ctx.state === 'suspended') ctx.resume().catch(() => {});
  return ctx;
}

function tone(freq, at, dur, type = 'sine', vol = 0.12) {
  const ac = audioCtx();
  if (!ac) return;
  const osc = ac.createOscillator();
  const gain = ac.createGain();
  osc.type = type;
  osc.frequency.value = freq;
  gain.gain.setValueAtTime(0.0001, ac.currentTime + at);
  gain.gain.exponentialRampToValueAtTime(vol, ac.currentTime + at + 0.02);
  gain.gain.exponentialRampToValueAtTime(0.0001, ac.currentTime + at + dur);
  osc.connect(gain).connect(ac.destination);
  osc.start(ac.currentTime + at);
  osc.stop(ac.currentTime + at + dur + 0.05);
}

export const sfx = {
  click() {
    tone(660, 0, 0.07, 'triangle', 0.08);
  },
  correct() {
    tone(523, 0, 0.12, 'sine', 0.12);
    tone(659, 0.09, 0.12, 'sine', 0.12);
    tone(784, 0.18, 0.22, 'sine', 0.14);
  },
  wrong() {
    tone(220, 0, 0.16, 'sawtooth', 0.05);
    tone(175, 0.1, 0.2, 'sawtooth', 0.05);
  },
  win() {
    [523, 659, 784, 1047].forEach((f, i) => tone(f, i * 0.11, 0.25, 'sine', 0.12));
  },
};
