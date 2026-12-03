// BLENDSMITH — screenshot states. ?shot=menu|play|feedback|end puts the game
// into a fixed, deterministic screen so the maker's screenshots are real
// renders of the game's own code, reproducible every run.
import { newGame, startGame, pickTile, advance, finishGame } from './game.js';

function forgeCurrentRound(state) {
  const { puzzle } = state.round;
  pickTile(state, state.round.tiles.indexOf(puzzle.a));
  pickTile(state, state.round.tiles.indexOf(puzzle.b));
}

export function applyShot(state, shot) {
  if (!shot) return false;
  if (shot === 'menu') {
    Object.assign(state, newGame(7));
    return true;
  }
  if (shot === 'play') {
    Object.assign(state, newGame(7));
    startGame(state);
    return true;
  }
  if (shot === 'feedback') {
    Object.assign(state, newGame(7));
    startGame(state);
    forgeCurrentRound(state);
    return true;
  }
  if (shot === 'end') {
    Object.assign(state, newGame(7));
    startGame(state);
    // Forge three blends for a realistic score and blend book, then end.
    for (let r = 0; r < 3 && state.screen !== 'end'; r++) {
      forgeCurrentRound(state);
      if (state.screen === 'feedback') advance(state);
    }
    finishGame(state);
    return true;
  }
  return false;
}
