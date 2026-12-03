// The screenshot scenes behind ?shot=start|play|end. Each one plays the real game forward from
// a fresh world by clicking real tiles, so the frame is what a real game looks like and the same
// seed always gives the same frame.
import { SCREEN_HOWTO, SCREEN_OVER, SCREEN_PLAY } from './render.js';

/** Click the two tiles of `compound` (by their words) in the current round. */
function forge(world, a, b) {
  const tiles = world.state.tiles;
  const ia = tiles.findIndex((t) => t.word === a && t.state === 'open');
  const ib = tiles.findIndex((t) => t.word === b && t.state === 'open');
  if (ia < 0 || ib < 0) return;
  world.select(ia);
  world.select(ib);
}

/**
 * Set `world` to the named scene (start, play or end; any other name is start) and return the
 * screen to draw and the best score to show.
 */
export function stageShot(name, world) {
  world.reset();
  if (name !== 'play' && name !== 'end') return { screen: SCREEN_HOWTO, best: 0 };
  // Play: forge two of round 1's four compounds, and leave one tile selected.
  forge(world, 'SUN', 'FLOWER');
  forge(world, 'MOON', 'LIGHT');
  const tiles = world.state.tiles;
  const open = tiles.findIndex((t) => t.state === 'open');
  if (open >= 0) world.select(open);
  if (name === 'play') return { screen: SCREEN_PLAY, best: 0 };
  // End: finish every round, then the final screen.
  // Deselect the tile the play scene left selected, then forge every remaining compound.
  if (world.state.selected >= 0) world.select(world.state.selected);
  for (let r = 0; r < 4; r++) {
    const def = world.roundDef();
    for (const c of def.compounds) {
      if (!world.state.found.includes(c)) forge(world, c.parts[0], c.parts[1]);
    }
    if (r < 3) world.nextRound();
  }
  world.nextRound();
  return { screen: SCREEN_OVER, best: world.state.score };
}
