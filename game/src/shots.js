// The screenshot scenes behind ?shot=start|play|end. Each one plays the real rules
// forward from a fresh world, steered by the game's own hint finder (the best echo
// available), so every frame is what a short game really looks like and the same
// seed always gives the same frame.
import { findEcho } from './words.js';
import { SCREEN_OVER, SCREEN_PLAY, SCREEN_TITLE } from './render.js';

/** Play one echo by asking the hint finder and submitting its word. */
function playEcho(world) {
  const hint = findEcho(world.state.lastWord, world.state.used, 2);
  if (hint === null) return false;
  world.state.typed = hint;
  world.submitWord();
  return true;
}

/**
 * Set `world` to the named scene (start, play or end; any other name is start) and
 * return the screen to draw over it and the best score to show.
 */
export function stageShot(name, world) {
  if (name !== 'play' && name !== 'end') {
    return { screen: SCREEN_TITLE, best: 0 };
  }
  world.startRound();
  if (name === 'play') {
    // Four echoes in, a fifth word half-typed: a round in progress, with the
    // player's words, the glowing echo letters and the game's feedback on screen.
    for (let i = 0; i < 4; i += 1) {
      if (!playEcho(world)) break;
    }
    const next = findEcho(world.state.lastWord, world.state.used, 2);
    if (next !== null) world.state.typed = next.slice(0, 3);
    world.state.timeLeft = 64;
    return { screen: SCREEN_PLAY, best: world.state.score + 12 };
  }
  // The end scene plays the round out to a win: ten echoes chained, the final
  // score and the chain on the end screen.
  for (let i = 0; i < 12 && world.state.screen === 'play'; i += 1) {
    if (!playEcho(world)) break;
  }
  return { screen: SCREEN_OVER, best: world.state.score };
}
