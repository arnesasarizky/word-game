// BLENDSMITH — the rules, as pure state. No DOM in here: the browser shell
// (render.js / input.js) drives this object and draws what it says.
// A game: 10 rounds. Each round shows a definition and 9 word tiles.
// Pick exactly two tiles. If they are the round's blend pair, you forge the
// blended word and score; if not, you lose 5 seconds and your streak.
import { BLENDS, isKnownBlend } from './data.js';
import { CONFIG } from './config.js';
import { mulberry32, pickSome, shuffle } from './rng.js';

export const SCREENS = ['menu', 'play', 'feedback', 'end'];

// All part-words that can appear as tiles, each once.
function allPartWords() {
  const words = new Set();
  for (const p of BLENDS) {
    words.add(p.a);
    words.add(p.b);
  }
  return [...words];
}

// Build one round's tile board: the two correct parts plus 7 distractors.
// Guarantees: 9 unique tiles, and the correct pair is the ONLY pair on the
// board that forms a known blend. Tries fresh draws until the board is clean.
export function buildRound(puzzle, rand) {
  const pool = allPartWords().filter(
    (w) => w !== puzzle.a && w !== puzzle.b && !isKnownBlend(w, puzzle.a) && !isKnownBlend(w, puzzle.b),
  );
  for (let attempt = 0; attempt < 200; attempt++) {
    const distractors = pickSome(pool, CONFIG.tilesPerRound - 2, rand);
    const tiles = shuffle([puzzle.a, puzzle.b, ...distractors], rand);
    let clean = true;
    for (let i = 0; i < tiles.length && clean; i++) {
      for (let j = i + 1; j < tiles.length; j++) {
        const pair = [tiles[i], tiles[j]];
        const isCorrect =
          (pair[0] === puzzle.a && pair[1] === puzzle.b) || (pair[0] === puzzle.b && pair[1] === puzzle.a);
        if (!isCorrect && isKnownBlend(pair[0], pair[1])) clean = false;
      }
    }
    if (clean) return { puzzle, tiles };
  }
  // Extremely unlikely fallback: the correct pair plus the first 7 safe words.
  return { puzzle, tiles: shuffle([puzzle.a, puzzle.b, ...pool.slice(0, 7)], rand) };
}

export function newGame(seed) {
  const rand = mulberry32(seed);
  const order = shuffle(BLENDS, rand).slice(0, CONFIG.roundsPerGame);
  return {
    seed,
    rand,
    order,
    screen: 'menu',
    roundIndex: 0,
    round: null,
    selected: [],
    score: 0,
    streak: 0,
    bestStreak: 0,
    correctCount: 0,
    wrongCount: 0,
    timeLeft: CONFIG.timeLimitSeconds,
    lastResult: null,
    discovered: [],
    endBonus: 0,
  };
}

export function startGame(state) {
  state.screen = 'play';
  state.roundIndex = 0;
  state.score = 0;
  state.streak = 0;
  state.bestStreak = 0;
  state.correctCount = 0;
  state.wrongCount = 0;
  state.timeLeft = CONFIG.timeLimitSeconds;
  state.discovered = [];
  state.endBonus = 0;
  state.lastResult = null;
  dealRound(state);
  return state;
}

export function dealRound(state) {
  state.round = buildRound(state.order[state.roundIndex], state.rand);
  state.selected = [];
  state.lastResult = null;
}

export function tick(state, seconds) {
  if (state.screen !== 'play') return false;
  state.timeLeft = Math.max(0, state.timeLeft - seconds);
  if (state.timeLeft <= 0) {
    finishGame(state);
    return true;
  }
  return false;
}

// Toggle one tile. Returns 'selected', 'deselected', 'correct', 'wrong' or null.
export function pickTile(state, tileIndex) {
  if (state.screen !== 'play' || !state.round) return null;
  const at = state.selected.indexOf(tileIndex);
  if (at >= 0) {
    state.selected.splice(at, 1);
    return 'deselected';
  }
  if (state.selected.length >= 2) return null;
  state.selected.push(tileIndex);
  if (state.selected.length < 2) return 'selected';

  const [first, second] = state.selected.map((i) => state.round.tiles[i]);
  const { puzzle } = state.round;
  const correct =
    (first === puzzle.a && second === puzzle.b) || (first === puzzle.b && second === puzzle.a);
  if (correct) {
    const gained = CONFIG.basePoints + CONFIG.streakBonus * state.streak;
    state.score += gained;
    state.streak += 1;
    state.bestStreak = Math.max(state.bestStreak, state.streak);
    state.correctCount += 1;
    state.discovered.push(puzzle.answer);
    state.lastResult = { kind: 'correct', gained, answer: puzzle.answer, def: puzzle.def };
    state.screen = 'feedback';
  } else {
    state.timeLeft = Math.max(0, state.timeLeft - CONFIG.wrongPickTimePenalty);
    state.streak = 0;
    state.wrongCount += 1;
    state.lastResult = { kind: 'wrong', penalty: CONFIG.wrongPickTimePenalty };
    state.selected = [];
    if (state.timeLeft <= 0) finishGame(state);
  }
  return correct ? 'correct' : 'wrong';
}

export function advance(state) {
  if (state.screen !== 'feedback') return;
  state.roundIndex += 1;
  if (state.roundIndex >= CONFIG.roundsPerGame) {
    finishGame(state);
    return;
  }
  state.screen = 'play';
  dealRound(state);
}

export function finishGame(state) {
  if (state.screen === 'end') return;
  if (state.correctCount === CONFIG.roundsPerGame) {
    state.endBonus = Math.ceil(state.timeLeft) * CONFIG.endBonusPerSecond;
    state.score += state.endBonus;
  }
  state.screen = 'end';
}

export function accuracy(state) {
  const total = state.correctCount + state.wrongCount;
  return total === 0 ? 100 : Math.round((state.correctCount / total) * 100);
}
