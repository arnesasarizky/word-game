// BLENDSMITH — keyboard and mouse, one place. Number keys 1-9 pick tiles,
// Enter/Space advances after a correct blend, R restarts from the end screen,
// Esc goes back to the menu. Clicks on tiles and buttons do the same.
import { pickTile, advance, startGame, newGame } from './game.js';
import { sfx } from './audio.js';

export function bindInput(state, render) {
  const app = document.getElementById('app');

  app.addEventListener('click', (ev) => {
    const tile = ev.target.closest('[data-tile]');
    if (tile) {
      const result = pickTile(state, Number(tile.dataset.tile));
      if (result === 'selected' || result === 'deselected') sfx.click();
      if (result === 'correct') sfx.correct();
      if (result === 'wrong') sfx.wrong();
      render();
      return;
    }
    const action = ev.target.closest('[data-action]');
    if (!action) return;
    doAction(state, action.dataset.action, render);
  });

  document.addEventListener('keydown', (ev) => {
    if (state.screen === 'play' && /^[1-9]$/.test(ev.key)) {
      const idx = Number(ev.key) - 1;
      if (idx < state.round.tiles.length) {
        const result = pickTile(state, idx);
        if (result === 'selected' || result === 'deselected') sfx.click();
        if (result === 'correct') sfx.correct();
        if (result === 'wrong') sfx.wrong();
        render();
      }
      return;
    }
    if (ev.key === 'Enter' || ev.key === ' ') {
      if (state.screen === 'feedback') {
        advance(state);
        render();
      } else if (state.screen === 'menu' || state.screen === 'end') {
        doAction(state, 'play', render);
      }
      return;
    }
    if ((ev.key === 'r' || ev.key === 'R') && state.screen === 'end') {
      doAction(state, 'play', render);
      return;
    }
    if (ev.key === 'Escape' && state.screen !== 'menu') {
      const fresh = newGame(state.seed);
      Object.assign(state, fresh);
      render();
    }
  });
}

function doAction(state, action, render) {
  if (action === 'play') {
    sfx.click();
    startGame(state);
  } else if (action === 'next') {
    advance(state);
  } else if (action === 'menu') {
    const fresh = newGame(state.seed);
    Object.assign(state, fresh);
  }
  render();
}
