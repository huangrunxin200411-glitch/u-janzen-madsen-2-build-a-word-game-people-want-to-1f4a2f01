// Compound's renderer: paints the screens into the page and keeps the HUD honest. The game
// is a DOM app, so the renderer builds real elements the player clicks.

import { ROUNDS, SPARKS_PER_ROUND } from './config.js';
import { EVENT_ROUND_END } from './world.js';

export const SCREEN_HOWTO = 0;
export const SCREEN_PLAY = 1;
export const SCREEN_ROUND_END = 2;
export const SCREEN_OVER = 3;

export function createRenderer(world, onSelect, onStart, onNext) {
  const screen = document.getElementById('screen');
  const hudRound = document.getElementById('hud-round');
  const hudScore = document.getElementById('hud-score');
  const hudSparks = document.getElementById('hud-sparks');
  const hudFound = document.getElementById('hud-found');
  const status = document.getElementById('status');

  function drawHud() {
    const s = world.state;
    hudRound.textContent = `Round ${Math.min(s.round + 1, ROUNDS.length)}/${ROUNDS.length}`;
    hudScore.textContent = `Score ${s.score}`;
    hudSparks.textContent = `Sparks ${'✦'.repeat(Math.max(0, s.sparks))}${'✧'.repeat(Math.max(0, SPARKS_PER_ROUND - s.sparks))}`;
    hudFound.textContent = `Found ${s.found.length}/4`;
  }

  function drawHowto() {
    screen.innerHTML = '';
    const box = document.createElement('div');
    box.className = 'howto';
    box.innerHTML = `<h2>How to play</h2>
      <ol>
        <li>Each round shows <b>8 word tiles</b> that hide <b>4 compound words</b>.</li>
        <li>Click two tiles to forge them into one word — <b>SUN + FLOWER</b> makes a real word.</li>
        <li>A right pair scores <b>100 points</b> and shows what the new word means.</li>
        <li>A wrong pair costs <b>one spark</b>. You have 3 sparks a round; spare sparks are a bonus.</li>
        <li>Find all 4 words to finish the round. Four rounds, one score.</li>
      </ol>
      <div class="example">Try it: <b>SUN + FLOWER = SUNFLOWER</b> — a tall flower that turns to face the sun.<br>
      <b>MOON + LIGHT = MOONLIGHT</b> — the light of the moon at night.</div>`;
    screen.appendChild(box);
    const btn = document.createElement('button');
    btn.className = 'start-btn';
    btn.textContent = 'Start forging';
    btn.addEventListener('click', onStart);
    screen.appendChild(btn);
  }

  function drawPlay() {
    const s = world.state;
    screen.innerHTML = '';
    const grid = document.createElement('div');
    grid.className = 'tiles';
    s.tiles.forEach((tile, i) => {
      const el = document.createElement('div');
      el.className = `tile ${tile.state}${s.selected === i ? ' selected' : ''}`;
      el.textContent = tile.word;
      el.addEventListener('click', () => onSelect(i));
      grid.appendChild(el);
    });
    screen.appendChild(grid);
    const msg = document.createElement('p');
    msg.id = 'message';
    msg.className = s.messageKind;
    msg.textContent = s.message;
    screen.appendChild(msg);
    if (s.found.length > 0) {
      const list = document.createElement('div');
      list.className = 'found-list';
      const h = document.createElement('h2');
      h.textContent = `Found this round (${s.found.length}/4)`;
      list.appendChild(h);
      const ul = document.createElement('ul');
      for (const c of s.found) {
        const li = document.createElement('li');
        li.innerHTML = `<b>${c.word}</b> <span>— ${c.meaning}</span>`;
        ul.appendChild(li);
      }
      list.appendChild(ul);
      screen.appendChild(list);
    }
  }

  function drawRoundEnd() {
    const s = world.state;
    screen.innerHTML = '';
    const box = document.createElement('div');
    box.className = 'result';
    const allFound = s.found.length === 4;
    box.innerHTML = `<h2>${allFound ? 'Round complete!' : 'Out of sparks'}</h2>
      <p>${s.message}</p>
      <p class="big">Score ${s.score}</p>`;
    screen.appendChild(box);
    const btn = document.createElement('button');
    btn.className = 'next-btn';
    btn.textContent = s.round + 1 >= ROUNDS.length ? 'See final score' : 'Next round';
    btn.addEventListener('click', onNext);
    screen.appendChild(btn);
  }

  function drawOver(best) {
    const s = world.state;
    screen.innerHTML = '';
    const box = document.createElement('div');
    box.className = 'result';
    box.innerHTML = `<h2>All four rounds done!</h2>
      <p class="big">Score ${s.score}</p>
      <p>${best > 0 ? `Best score ${best}` : 'Your first game — play again to beat it.'}</p>
      <p>Four rounds, sixteen compound words. The words were real; the alchemy was yours.</p>`;
    screen.appendChild(box);
    const btn = document.createElement('button');
    btn.className = 'start-btn';
    btn.textContent = 'Play again';
    btn.addEventListener('click', onStart);
    screen.appendChild(btn);
  }

  function draw(screenName, best) {
    drawHud();
    if (screenName === SCREEN_HOWTO) drawHowto();
    else if (screenName === SCREEN_PLAY) drawPlay();
    else if (screenName === SCREEN_ROUND_END) drawRoundEnd();
    else if (screenName === SCREEN_OVER) drawOver(best);
  }

  function announce(message) {
    status.textContent = message;
  }

  return { draw, drawHud, announce };
}
