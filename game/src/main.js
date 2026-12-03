// BLENDSMITH — bootstrap. One state object, one render, one clock.
// The clock ticks once a second while a round is being played. The feedback
// screen pauses the clock and auto-advances after a short read, so the
// player sees their forged word in peace.
import { newGame, tick, advance } from './game.js';
import { render } from './render.js';
import { bindInput } from './input.js';
import { applyShot } from './shots.js';
import { CONFIG } from './config.js';

const params = new URLSearchParams(window.location.search);
const seed = Number(params.get('seed') || Date.now() % 2147483647);
const state = newGame(seed);
const shot = params.get('shot');
let feedbackSince = 0;

bindInput(state, () => {
  if (state.screen === 'feedback') feedbackSince = Date.now();
  render(state);
});

if (shot) {
  applyShot(state, shot);
  render(state);
} else {
  render(state);
  window.setInterval(() => {
    if (state.screen === 'play') {
      tick(state, 1);
      render(state);
    } else if (state.screen === 'feedback' && Date.now() - feedbackSince > CONFIG.feedbackMs) {
      advance(state);
      render(state);
    }
  }, 250);
}

// Test hook: the play-tester and screenshot driver read state from here.
window.__blendsmith = { state };
