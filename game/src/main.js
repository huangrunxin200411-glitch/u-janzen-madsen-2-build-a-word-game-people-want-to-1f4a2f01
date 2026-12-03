// Boot and the one loop: the game is a DOM app, so there is no frame loop — the renderer
// repaints on each move. The game moves between four screens: how to play, play, round end
// and final score.
//
// ?seed=N fixes the tile shuffle. ?shot=start|play|end (with &seed=N) stages that scene
// instead of running the game, paints it and sets window.__shotReady for a screenshot.
import { BEST_KEY } from './config.js';
import { createRandom } from './random.js';
import { createWorld, EVENT_OVER, EVENT_ROUND_END } from './world.js';
import { createRenderer, SCREEN_HOWTO, SCREEN_OVER, SCREEN_PLAY, SCREEN_ROUND_END } from './render.js';
import { stageShot } from './shots.js';

const params = new URLSearchParams(window.location.search);
const shot = params.get('shot');
const seedParam = Number.parseInt(params.get('seed') ?? '', 10);
const seed = Number.isInteger(seedParam) ? seedParam : Math.floor(Math.random() * 4294967296);

const world = createWorld(createRandom(seed));

function readBest() {
  try {
    return Number.parseInt(window.localStorage.getItem(BEST_KEY) ?? '0', 10) || 0;
  } catch {
    return 0;
  }
}

function saveBest(value) {
  try {
    window.localStorage.setItem(BEST_KEY, String(value));
  } catch {
    // Storage can be off (private windows): the best score then lasts this visit only.
  }
}

let screen = SCREEN_HOWTO;
let best = readBest();
let renderer = null;

function refresh() {
  renderer.draw(screen, best);
}

function startGame() {
  world.reset();
  screen = SCREEN_PLAY;
  renderer.announce('Round 1. Find 4 compound words.');
  refresh();
}

function onSelect(index) {
  const events = world.select(index);
  renderer.announce(world.state.message);
  if (events & EVENT_ROUND_END) screen = SCREEN_ROUND_END;
  refresh();
}

function onNext() {
  const events = world.nextRound();
  if (events & EVENT_OVER) {
    screen = SCREEN_OVER;
    if (world.state.score > best) {
      best = world.state.score;
      saveBest(best);
    }
    renderer.announce(`Game over. Score ${world.state.score}. Best ${best}.`);
  } else {
    screen = SCREEN_PLAY;
    renderer.announce(world.state.message);
  }
  refresh();
}

renderer = createRenderer(world, onSelect, startGame, onNext);

if (shot) {
  const scene = stageShot(shot, world);
  screen = scene.screen;
  best = scene.best || best;
  refresh();
  window.__shotReady = true;
} else {
  refresh();
  renderer.announce('Compound. Press Start forging to play.');
}
