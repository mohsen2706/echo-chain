// Boot and the one loop: input is read every frame, the clock advances in fixed
// 1/60 s steps, and the renderer paints what is there. The game moves between four
// screens: title, play, paused and game over.
//
// ?seed=N fixes the starting word. ?shot=start|play|end (with &seed=N) stages that
// scene instead of running the loop, paints it twice and sets window.__shotReady
// for a screenshot.
import { BEST_KEY, STEP } from './config.js';
import { createRandom } from './random.js';
import { createWorld, EVENT_ECHO, EVENT_OVER, EVENT_STRIKE } from './world.js';
import { ACTION_CONFIRM, ACTION_PAUSE, createInput } from './input.js';
import { createRenderer, SCREEN_OVER, SCREEN_PAUSED, SCREEN_PLAY, SCREEN_TITLE } from './render.js';
import { stageShot } from './shots.js';

/** The longest frame the loop catches up on; a longer stall (a hidden tab) is dropped. */
const MAX_FRAME = 0.25;

const params = new URLSearchParams(window.location.search);
const shot = params.get('shot');
const seedParam = Number.parseInt(params.get('seed') ?? '', 10);
const seed = Number.isInteger(seedParam) ? seedParam : Math.floor(Math.random() * 4294967296);

const canvas = document.getElementById('game');
const status = document.getElementById('status');
const world = createWorld(createRandom(seed));
const renderer = createRenderer(canvas);

function toField(clientX, clientY) {
  const rect = canvas.getBoundingClientRect();
  return {
    x: (clientX / rect.width) * 1280,
    y: (clientY / rect.height) * 720,
  };
}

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

function runShot(name) {
  const scene = stageShot(name, world);
  let painted = 0;
  function paint() {
    renderer.draw(world.state, scene.screen, scene.best);
    painted += 1;
    if (painted < 2) requestAnimationFrame(paint);
    else window.__shotReady = true;
  }
  requestAnimationFrame(paint);
}

function runGame() {
  const state = world.state;
  let screen = SCREEN_TITLE;
  let paused = false;
  let best = readBest();
  let accumulator = 0;
  let last = performance.now();

  const input = createInput(canvas, toField, {
    onLetter(letter) {
      if (screen === SCREEN_PLAY && !paused && state.typed.length < 8) state.typed += letter;
    },
    onBackspace() {
      if (screen === SCREEN_PLAY && !paused) state.typed = state.typed.slice(0, -1);
    },
    onClear() {
      if (screen === SCREEN_PLAY && !paused) state.typed = '';
    },
  });

  // Screen readers (and anyone watching the page's text) hear the screen changes.
  function announce(message) {
    status.textContent = message;
  }

  function startGame() {
    world.startRound();
    paused = false;
    accumulator = 0;
    screen = SCREEN_PLAY;
    announce(`Playing. The first word is ${state.startWord}. Echo it!`);
  }

  function endGame() {
    screen = SCREEN_OVER;
    if (state.score > best) {
      best = state.score;
      saveBest(best);
    }
    announce(
      state.won
        ? `Round complete! Score ${state.score}. Best ${best}.`
        : `Game over. Score ${state.score}. Best ${best}.`,
    );
  }

  function handleActions() {
    const actions = input.takeActions();
    if (actions & ACTION_CONFIRM) {
      if (screen === SCREEN_TITLE || screen === SCREEN_OVER) startGame();
      else if (screen === SCREEN_PAUSED) {
        paused = false;
        screen = SCREEN_PLAY;
        announce('Playing.');
      } else if (screen === SCREEN_PLAY && !paused) {
        // Enter (or the on-screen ENTER key) submits the typed word.
        const events = world.submitWord();
        if (events & EVENT_OVER) endGame();
        else announce(state.message);
      }
    }
    if (actions & ACTION_PAUSE) {
      if (screen === SCREEN_PLAY && !paused) {
        paused = true;
        screen = SCREEN_PAUSED;
        announce('Paused.');
      } else if (screen === SCREEN_PAUSED) {
        paused = false;
        screen = SCREEN_PLAY;
        announce('Playing.');
      }
    }
    if (input.takeHint()) {
      if (screen === SCREEN_PLAY && !paused) {
        world.askHint();
        announce(state.message);
      }
    }
  }

  function step() {
    const events = world.step(STEP);
    if (events & EVENT_OVER) endGame();
    else if (events & EVENT_ECHO) announce(state.message);
    else if (events & EVENT_STRIKE) announce(state.message);
  }

  function frame(now) {
    requestAnimationFrame(frame);
    accumulator += Math.min((now - last) / 1000, MAX_FRAME);
    last = now;
    handleActions();
    if (screen === SCREEN_PLAY && !paused) {
      while (accumulator >= STEP && screen === SCREEN_PLAY && !paused) {
        step();
        accumulator -= STEP;
      }
      if (accumulator >= STEP) accumulator = 0;
    } else {
      accumulator = 0;
    }
    // A submit is a confirm press while playing: the world reads the typed word.
    renderer.draw(state, screen, best);
  }

  // Leaving the tab pauses a running game rather than letting the clock run unseen.
  document.addEventListener('visibilitychange', () => {
    if (document.hidden && screen === SCREEN_PLAY && !paused) {
      paused = true;
      screen = SCREEN_PAUSED;
      announce('Paused.');
    }
  });

  announce('Echo Chain. Press Space or click to start.');
  requestAnimationFrame(frame);
}

if (shot) runShot(shot);
else runGame();
