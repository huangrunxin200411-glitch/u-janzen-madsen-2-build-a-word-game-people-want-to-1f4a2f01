// Compound's world: the rounds, the tiles, the combining. A round shows eight tiles that hide
// four compound words. Click two tiles: if they are a compound pair, the word is forged, its
// meaning shown and points scored; if not, a spark is spent. Find all four to finish the round.

import { BONUS_PER_SPARK, POINTS_PER_COMPOUND, ROUNDS, SPARKS_PER_ROUND } from './config.js';

export const EVENT_FOUND = 1;
export const EVENT_WRONG = 2;
export const EVENT_ROUND_END = 4;
export const EVENT_OVER = 8;

export function createWorld(random) {
  const state = {
    round: 0,
    tiles: [],
    selected: -1,
    found: [],
    sparks: SPARKS_PER_ROUND,
    score: 0,
    message: '',
    messageKind: '',
    roundOver: false,
    over: false,
  };

  function loadRound(index) {
    const round = ROUNDS[index];
    state.round = index;
    state.tiles = random.shuffle(round.tiles).map((word) => ({ word, state: 'open' }));
    state.selected = -1;
    state.found = [];
    state.sparks = SPARKS_PER_ROUND;
    state.message = `Round ${index + 1}: ${round.theme} — find 4 compound words.`;
    state.messageKind = '';
    state.roundOver = false;
  }

  function reset() {
    state.score = 0;
    state.over = false;
    loadRound(0);
  }

  function roundDef() {
    return ROUNDS[state.round];
  }

  /** The compound the two tile words make, or null. Either click order counts. */
  function compoundOf(a, b) {
    return roundDef().compounds.find((c) =>
      (c.parts[0] === a && c.parts[1] === b) || (c.parts[0] === b && c.parts[1] === a));
  }

  function foundCount() {
    return state.found.length;
  }

  function select(index) {
    if (state.roundOver || state.over) return 0;
    const tile = state.tiles[index];
    if (!tile || tile.state !== 'open') return 0;
    if (state.selected === index) { state.selected = -1; return 0; }
    if (state.selected === -1) { state.selected = index; return 0; }
    const first = state.tiles[state.selected];
    const second = tile;
    const match = compoundOf(first.word, second.word);
    if (match) {
      first.state = 'found';
      second.state = 'found';
      state.found.push(match);
      state.score += POINTS_PER_COMPOUND;
      state.message = `${match.word} — ${match.meaning}`;
      state.messageKind = 'good';
      state.selected = -1;
      if (state.found.length === roundDef().compounds.length) {
        const bonus = state.sparks * BONUS_PER_SPARK;
        state.score += bonus;
        state.message = `Round ${state.round + 1} complete! All 4 found — spark bonus +${bonus}.`;
        state.roundOver = true;
        return EVENT_FOUND | EVENT_ROUND_END;
      }
      return EVENT_FOUND;
    }
    state.sparks -= 1;
    state.message = `${first.word} + ${second.word} is not a word. A spark fizzles out.`;
    state.messageKind = 'bad';
    first.state = 'wrong';
    second.state = 'wrong';
    state.selected = -1;
    if (state.sparks <= 0) {
      state.roundOver = true;
      const missed = roundDef().compounds.filter((c) => !state.found.includes(c)).map((c) => c.word).join(', ');
      state.message = `Out of sparks. The words were: ${missed}.`;
      return EVENT_WRONG | EVENT_ROUND_END;
    }
    // Clear the wrong flash on the next pick.
    setTimeout(() => {
      for (const t of state.tiles) if (t.state === 'wrong') t.state = 'open';
    }, 450);
    return EVENT_WRONG;
  }

  function nextRound() {
    if (state.round + 1 >= ROUNDS.length) {
      state.over = true;
      return EVENT_OVER;
    }
    loadRound(state.round + 1);
    return 0;
  }

  return { state, reset, loadRound, select, nextRound, foundCount, roundDef };
}
