// Keyboard and mouse input. Letters and backspace act at once, through the hooks
// the loop passes in (they write straight into the world's typed word), so a key
// is never lost between two frames and backspace always edits what is on screen.
// One-shot presses (start, submit, hint, pause) are queued as bit flags and taken
// once by the loop. Mouse clicks land on the on-screen keyboard and buttons the
// renderer draws, through the layout in config.js — the same rectangles both
// sides use.
import { BIG_BUTTON, keyboardLayout } from './config.js';

export const ACTION_CONFIRM = 1;
export const ACTION_PAUSE = 2;

const LETTERS = new Set('ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split(''));
const SUBMIT = new Set(['Enter']);
const HINT = new Set(['KeyH']);
const PAUSE = new Set(['KeyP', 'Escape']);
const CONFIRM = new Set(['Space']);
const ERASE = new Set(['Backspace']);

export function createInput(canvas, toField, hooks) {
  let actions = 0;
  let hintAsked = false;

  function handleKey(event) {
    if (CONFIRM.has(event.code) || SUBMIT.has(event.code)) {
      if (!event.repeat) actions |= ACTION_CONFIRM;
      event.preventDefault();
      return;
    }
    if (HINT.has(event.code)) {
      if (!event.repeat) hintAsked = true;
      return;
    }
    if (PAUSE.has(event.code)) {
      if (!event.repeat) actions |= ACTION_PAUSE;
      return;
    }
    if (ERASE.has(event.code)) {
      hooks.onBackspace();
      event.preventDefault();
      return;
    }
    if (event.code.startsWith('Key') && LETTERS.has(event.code.slice(3))) {
      hooks.onLetter(event.code.slice(3));
    }
  }

  function handleClick(event) {
    const rect = canvas.getBoundingClientRect();
    const point = toField(event.clientX - rect.left, event.clientY - rect.top);
    for (const key of keyboardLayout()) {
      if (point.x >= key.x && point.x <= key.x + key.width && point.y >= key.y && point.y <= key.y + key.height) {
        if (key.kind === 'letter') hooks.onLetter(key.label);
        else if (key.kind === 'enter') actions |= ACTION_CONFIRM;
        else if (key.kind === 'clear') hooks.onClear();
        else if (key.kind === 'hint') hintAsked = true;
        return;
      }
    }
    if (
      point.x >= BIG_BUTTON.x && point.x <= BIG_BUTTON.x + BIG_BUTTON.width &&
      point.y >= BIG_BUTTON.y && point.y <= BIG_BUTTON.y + BIG_BUTTON.height
    ) {
      actions |= ACTION_CONFIRM;
    }
  }

  window.addEventListener('keydown', handleKey);
  canvas.addEventListener('pointerdown', handleClick);

  return {
    /** One-shot presses since the last call, as ACTION_* flags. */
    takeActions() {
      const taken = actions;
      actions = 0;
      return taken;
    },
    /** True once when the hint key or button was pressed. */
    takeHint() {
      const taken = hintAsked;
      hintAsked = false;
      return taken;
    },
  };
}
