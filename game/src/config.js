// Every tuning number, colour and layout rule in one place. The playfield is a fixed
// 1280x720 logical area; the renderer scales it to the window, so no rule below depends
// on the screen size.

export const FIELD = { width: 1280, height: 720 };

/** The simulation's fixed step, in seconds: 60 updates a second whatever the display's rate. */
export const STEP = 1 / 60;

/** Seconds on the clock for one round. */
export const ROUND_SECONDS = 90;

/** Strikes (words with no echo) before the round ends. */
export const STRIKES = 3;

/** Echoes chained to win the round. */
export const WIN_CHAIN = 10;

/** Letters two words must share (counted with multiplicity) for an echo. */
export const MIN_ECHO = 2;

/** Points a hint costs. */
export const HINT_COST = 3;

/** Bonus point for a word of this length or more. */
export const LONG_WORD = 6;

export const PALETTE = {
  backdrop: '#0e1b1a',
  panel: '#16302d',
  panelEdge: '#2a524c',
  title: '#ffd166',
  accent: '#4fc3a1',
  echo: '#7ee787',
  echoDim: '#2e6b4f',
  danger: '#ef6a6a',
  text: '#f2f5f0',
  muted: '#9db8b2',
  tile: '#1e3d39',
  tileEdge: '#3d6b63',
  input: '#123332',
  inputEdge: '#4fc3a1',
  key: '#1e3d39',
  keyEdge: '#3d6b63',
  keyText: '#eaf4f0',
  button: '#ffd166',
  buttonText: '#1a2b28',
};

export const FONT = 'system-ui, -apple-system, "Segoe UI", sans-serif';

/** Where the best score is kept between visits (this browser only). */
export const BEST_KEY = 'echo-chain.best';

/** The on-screen keyboard, three rows, as fractions of the field width. */
export const KEY_ROWS = ['QWERTYUIOP', 'ASDFGHJKL', 'ZXCVBNM'];

/** The rectangle of the on-screen keyboard area (the renderer draws the keys inside it). */
export const KEYBOARD = { x: 290, y: 528, width: 700, height: 132, gap: 8 };

/**
 * The key rectangles, in field coordinates, in the same order the renderer draws them:
 * rows of letters, then a bottom row with the action buttons (Enter, Clear, Hint).
 */
export function keyboardLayout() {
  const keys = [];
  const rows = KEY_ROWS.length;
  const rowHeight = (KEYBOARD.height - 34 - (rows - 1) * KEYBOARD.gap) / rows;
  for (let r = 0; r < rows; r += 1) {
    const row = KEY_ROWS[r];
    const keyWidth = (KEYBOARD.width - (row.length - 1) * KEYBOARD.gap) / row.length;
    const rowWidth = row.length * keyWidth + (row.length - 1) * KEYBOARD.gap;
    const x0 = KEYBOARD.x + (KEYBOARD.width - rowWidth) / 2;
    for (let i = 0; i < row.length; i += 1) {
      keys.push({
        label: row[i],
        kind: 'letter',
        x: x0 + i * (keyWidth + KEYBOARD.gap),
        y: KEYBOARD.y + r * (rowHeight + KEYBOARD.gap),
        width: keyWidth,
        height: rowHeight,
      });
    }
  }
  const by = KEYBOARD.y + rows * rowHeight + (rows - 1) * KEYBOARD.gap + 6;
  const bw = (KEYBOARD.width - 2 * KEYBOARD.gap) / 3;
  keys.push({ label: 'ENTER', kind: 'enter', x: KEYBOARD.x, y: by, width: bw, height: 30 });
  keys.push({ label: 'CLEAR', kind: 'clear', x: KEYBOARD.x + bw + KEYBOARD.gap, y: by, width: bw, height: 30 });
  keys.push({ label: 'HINT  −3', kind: 'hint', x: KEYBOARD.x + 2 * (bw + KEYBOARD.gap), y: by, width: bw, height: 30 });
  return keys;
}

/** The big start / play-again button on the title and end screens. */
export const BIG_BUTTON = { x: 490, y: 590, width: 300, height: 64 };
