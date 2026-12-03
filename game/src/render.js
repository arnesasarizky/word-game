// BLENDSMITH — everything the player sees. One render() redraws #app from
// the state object, so the screen can never disagree with the rules.
import { CONFIG } from './config.js';
import { accuracy } from './game.js';

function esc(text) {
  return text.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}

function mmss(seconds) {
  const s = Math.ceil(seconds);
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;
}

function hud(state) {
  const low = state.timeLeft <= 15 ? ' low' : '';
  return `<header class="hud">
    <div class="hud-box"><span class="hud-label">SCORE</span><span class="hud-value">${state.score}</span></div>
    <div class="hud-box"><span class="hud-label">ROUND</span><span class="hud-value">${Math.min(state.roundIndex + 1, CONFIG.roundsPerGame)} / ${CONFIG.roundsPerGame}</span></div>
    <div class="hud-box"><span class="hud-label">STREAK</span><span class="hud-value">🔥 ${state.streak}</span></div>
    <div class="hud-box${low}"><span class="hud-label">TIME</span><span class="hud-value">${mmss(state.timeLeft)}</span></div>
  </header>`;
}

function menuScreen(state) {
  return `<main class="screen menu">
    <p class="kicker">A WORD GAME ABOUT FORGING NEW WORDS</p>
    <h1 class="title">BLEND<span>SMITH</span></h1>
    <p class="tagline">Two everyday words melt into one. Your job: find the pair, forge the blend.</p>
    <section class="howto">
      <h2>HOW TO PLAY</h2>
      <ol>
        <li><b>Read the clue.</b> It describes one brand-new word.</li>
        <li><b>Pick TWO tiles</b> — the two words that melt into it. Click, or press 1–9.</li>
        <li><b>Forge it.</b> A right pair scores 100 + a streak bonus. A wrong pair costs 5 seconds.</li>
      </ol>
      <p class="example">Example: <b>breakfast</b> + <b>lunch</b> = <b class="answer-word">brunch</b> — the meal at 11 a.m.</p>
      <p class="twist">The twist: every board hides exactly ONE true blend. The other tiles are decoys — and some of them look like they belong together.</p>
    </section>
    <p class="goal">10 rounds · 90 seconds · how many blends can you forge?</p>
    <button class="big-btn" data-action="play">▶ &nbsp;START FORGING</button>
    <p class="keys">Mouse or keys 1–9 to pick tiles · Enter to continue · R to restart</p>
  </main>`;
}

function playScreen(state) {
  const { round } = state;
  const tiles = round.tiles
    .map((word, i) => {
      const sel = state.selected.includes(i) ? ' selected' : '';
      const wrong = state.lastResult && state.lastResult.kind === 'wrong' ? ' shake' : '';
      return `<button class="tile${sel}${wrong}" data-tile="${i}"><span class="tile-key">${i + 1}</span>${esc(word)}</button>`;
    })
    .join('');
  const wrongNote =
    state.lastResult && state.lastResult.kind === 'wrong'
      ? `<p class="wrong-note">Not a blend — that cost you 5 seconds. Try another pair.</p>`
      : `<p class="hint">Pick TWO tiles that melt into one word.</p>`;
  return `<main class="screen play">
    ${hud(state)}
    <section class="clue-card">
      <p class="clue-label">FORGE THE WORD THAT MEANS…</p>
      <p class="clue">${esc(round.puzzle.def)}</p>
    </section>
    <div class="grid">${tiles}</div>
    ${wrongNote}
  </main>`;
}

function feedbackScreen(state) {
  const { puzzle } = state.round;
  const { gained, answer } = state.lastResult;
  return `<main class="screen play">
    ${hud(state)}
    <section class="clue-card">
      <p class="clue-label">FORGE THE WORD THAT MEANS…</p>
      <p class="clue">${esc(puzzle.def)}</p>
    </section>
    <div class="forge">
      <span class="forge-part">${esc(puzzle.a)}</span>
      <span class="forge-plus">+</span>
      <span class="forge-part">${esc(puzzle.b)}</span>
      <span class="forge-arrow">→</span>
      <span class="forge-answer">${esc(answer)}</span>
    </div>
    <p class="forged">FORGED! +${gained} points · streak ${state.streak}</p>
    <button class="big-btn" data-action="next">NEXT ROUND →</button>
  </main>`;
}

function endScreen(state) {
  const book = state.discovered.length
    ? state.discovered.map((w) => `<li>${esc(w)}</li>`).join('')
    : '<li class="empty">No blends forged this time.</li>';
  const bonus =
    state.endBonus > 0 ? `<p class="bonus">Time bonus: +${state.endBonus} points</p>` : '';
  return `<main class="screen end">
    <p class="kicker">THE FORGE COOLS DOWN</p>
    <h1 class="title small">GAME OVER</h1>
    <p class="final-score">${state.score}</p>
    <p class="final-label">POINTS</p>
    <div class="stats">
      <div><b>${state.correctCount}</b><span>blends forged</span></div>
      <div><b>${state.bestStreak}</b><span>best streak</span></div>
      <div><b>${accuracy(state)}%</b><span>accuracy</span></div>
    </div>
    ${bonus}
    <section class="book">
      <h2>YOUR BLEND BOOK</h2>
      <ul>${book}</ul>
    </section>
    <button class="big-btn" data-action="play">↻ &nbsp;FORGE AGAIN (R)</button>
    <button class="ghost-btn" data-action="menu">Back to menu</button>
  </main>`;
}

export function render(state) {
  const app = document.getElementById('app');
  if (state.screen === 'menu') app.innerHTML = menuScreen(state);
  else if (state.screen === 'play') app.innerHTML = playScreen(state);
  else if (state.screen === 'feedback') app.innerHTML = feedbackScreen(state);
  else app.innerHTML = endScreen(state);
  document.title = `BLENDSMITH — forge ${state.score} points`;
}
