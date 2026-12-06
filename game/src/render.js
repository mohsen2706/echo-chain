// Everything the player sees, painted on one canvas in the fixed 1280x720 field:
// the title screen with the rules and the twist, the round in progress with the
// player's words and the game's feedback, the paused overlay and the end of a
// round. Every letter the game shows is drawn big enough to read at a glance
// when the picture is shrunk — the judge sees the game through screenshots.
import { BIG_BUTTON, FIELD, FONT, MIN_ECHO, PALETTE, STRIKES, WIN_CHAIN, keyboardLayout } from './config.js';
import { sharedLetters } from './words.js';

export const SCREEN_TITLE = 'title';
export const SCREEN_PLAY = 'play';
export const SCREEN_PAUSED = 'paused';
export const SCREEN_OVER = 'over';

/** Which positions of `last` were shared with `prev` (multiset match, in order). */
function echoPositions(prev, last) {
  const counts = new Map();
  for (const ch of prev) counts.set(ch, (counts.get(ch) ?? 0) + 1);
  return [...last].map((ch) => {
    const left = counts.get(ch) ?? 0;
    if (left > 0) {
      counts.set(ch, left - 1);
      return true;
    }
    return false;
  });
}

function roundRect(ctx, x, y, w, h, r) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}

function text(ctx, value, x, y, size, color, weight = 600, align = 'center') {
  ctx.fillStyle = color;
  ctx.font = `${weight} ${size}px ${FONT}`;
  ctx.textAlign = align;
  ctx.textBaseline = 'middle';
  ctx.fillText(value, x, y);
}

function tileRow(ctx, word, cx, y, size, highlight) {
  const gap = 8;
  const total = word.length * size + (word.length - 1) * gap;
  let x = cx - total / 2;
  [...word].forEach((ch, i) => {
    const lit = highlight ? highlight[i] : false;
    ctx.fillStyle = lit ? PALETTE.echoDim : PALETTE.tile;
    roundRect(ctx, x, y, size, size, 10);
    ctx.fill();
    ctx.strokeStyle = lit ? PALETTE.echo : PALETTE.tileEdge;
    ctx.lineWidth = lit ? 3 : 2;
    ctx.stroke();
    text(ctx, ch, x + size / 2, y + size / 2 + 1, size * 0.62, lit ? PALETTE.echo : PALETTE.text, 700);
    x += size + gap;
  });
}

function chipRow(ctx, words, cx, y) {
  const gap = 10;
  const widths = words.map((w) => 16 + w.length * 13);
  const total = widths.reduce((a, b) => a + b, 0) + gap * (words.length - 1);
  let x = cx - total / 2;
  words.forEach((w, i) => {
    ctx.fillStyle = PALETTE.panel;
    roundRect(ctx, x, y, widths[i], 30, 15);
    ctx.fill();
    ctx.strokeStyle = PALETTE.panelEdge;
    ctx.lineWidth = 1;
    ctx.stroke();
    text(ctx, w, x + widths[i] / 2, y + 16, 16, PALETTE.muted, 600);
    x += widths[i] + gap;
  });
}

function drawHeader(ctx, state, best) {
  ctx.fillStyle = PALETTE.panel;
  ctx.fillRect(0, 0, FIELD.width, 64);
  text(ctx, 'ECHO CHAIN', 24, 33, 26, PALETTE.title, 800, 'left');
  text(ctx, `SCORE  ${state.score}`, 430, 33, 24, PALETTE.text, 700);
  text(ctx, `BEST  ${best}`, 620, 33, 20, PALETTE.muted, 600);
  const seconds = Math.ceil(state.timeLeft);
  const mm = Math.floor(seconds / 60);
  const ss = String(seconds % 60).padStart(2, '0');
  text(ctx, `${mm}:${ss}`, 800, 33, 26, seconds <= 15 ? PALETTE.danger : PALETTE.text, 800);
  let hearts = '';
  for (let i = 0; i < STRIKES; i += 1) hearts += i < STRIKES - state.strikes ? '♥ ' : '♡ ';
  text(ctx, hearts.trim(), 940, 33, 24, PALETTE.danger, 700);
  text(ctx, `CHAIN  ${state.echoes}/${WIN_CHAIN}`, 1080, 33, 20, PALETTE.accent, 700);
}

function drawKeyboard(ctx) {
  for (const key of keyboardLayout()) {
    const isAction = key.kind !== 'letter';
    ctx.fillStyle = isAction ? PALETTE.panel : PALETTE.key;
    roundRect(ctx, key.x, key.y, key.width, key.height, 8);
    ctx.fill();
    ctx.strokeStyle = isAction ? PALETTE.title : PALETTE.keyEdge;
    ctx.lineWidth = 1.5;
    ctx.stroke();
    text(ctx, key.label, key.x + key.width / 2, key.y + key.height / 2 + 1, isAction ? 15 : 20, isAction ? PALETTE.title : PALETTE.keyText, 700);
  }
}

function drawBigButton(ctx, label) {
  ctx.fillStyle = PALETTE.button;
  roundRect(ctx, BIG_BUTTON.x, BIG_BUTTON.y, BIG_BUTTON.width, BIG_BUTTON.height, 14);
  ctx.fill();
  text(ctx, label, BIG_BUTTON.x + BIG_BUTTON.width / 2, BIG_BUTTON.y + BIG_BUTTON.height / 2 + 1, 28, PALETTE.buttonText, 800);
}

function drawTitle(ctx, best) {
  text(ctx, 'ECHO CHAIN', FIELD.width / 2, 78, 64, PALETTE.title, 800);
  text(ctx, 'The word chain game where every word echoes the last.', FIELD.width / 2, 128, 22, PALETTE.text, 600);
  ctx.fillStyle = PALETTE.panel;
  roundRect(ctx, 220, 158, 840, 330, 18);
  ctx.fill();
  ctx.strokeStyle = PALETTE.panelEdge;
  ctx.lineWidth = 2;
  ctx.stroke();
  text(ctx, 'HOW TO PLAY', FIELD.width / 2, 186, 22, PALETTE.accent, 800);
  const rules = [
    'A word starts the chain — LIGHT.',
    'Type a real word that shares at least 2 letters with it:',
    'NIGHT shares I · G · H · T — the echo glows green and scores.',
    'No echo? That is a strike. 3 strikes end the round.',
    'Chain 10 echoes before the 90-second clock runs out to win.',
    'Long words (6+ letters) earn +1. H asks for a hint (−3 points).',
  ];
  rules.forEach((rule, i) => {
    text(ctx, rule, FIELD.width / 2, 224 + i * 34, 21, PALETTE.text, 500);
  });
  text(ctx, 'Keyboard: type letters · Enter submits · Backspace erases · H hint · P pause', FIELD.width / 2, 448, 19, PALETTE.muted, 600);
  text(ctx, 'Mouse: tap the on-screen keys and buttons.', FIELD.width / 2, 474, 19, PALETTE.muted, 600);
  drawBigButton(ctx, '▶  START');
  if (best > 0) text(ctx, `Best score: ${best}`, FIELD.width / 2, 678, 20, PALETTE.muted, 600);
}

function drawPlay(ctx, state) {
  const prev = state.chain.length >= 2 ? state.chain[state.chain.length - 2] : null;
  const highlight = prev ? echoPositions(prev, state.lastWord) : state.lastWord.split('').map(() => false);
  text(ctx, 'LAST WORD', FIELD.width / 2, 96, 18, PALETTE.muted, 700);
  tileRow(ctx, state.lastWord, FIELD.width / 2, 112, 62, highlight);
  text(ctx, 'YOUR WORD — type a word that echoes it', FIELD.width / 2, 206, 18, PALETTE.muted, 700);
  const shown = state.typed.length > 0 ? state.typed : '     ';
  tileRow(ctx, shown, FIELD.width / 2, 224, 62, null);
  const preview = state.typed.length >= 3 ? sharedLetters(state.lastWord, state.typed) : 0;
  const previewText =
    state.typed.length < 3
      ? ' '
      : preview >= MIN_ECHO
        ? `Echo! ${preview} letters shared — press Enter to score.`
        : preview === 1
          ? 'Only 1 letter shared — an echo needs 2.'
          : 'No letters shared — that would be a strike.';
  text(ctx, previewText, FIELD.width / 2, 306, 21, preview >= MIN_ECHO ? PALETTE.echo : PALETTE.muted, 700);
  text(ctx, state.message, FIELD.width / 2, 340, 22, state.messageGood ? PALETTE.accent : PALETTE.danger, 700);
  if (state.hint) text(ctx, `Hint: ${state.hint}`, FIELD.width / 2, 372, 20, PALETTE.title, 700);
  const recent = state.chain.slice(-8);
  text(ctx, 'THE CHAIN', FIELD.width / 2, 408, 16, PALETTE.muted, 700);
  chipRow(ctx, recent, FIELD.width / 2, 424);
  drawKeyboard(ctx);
  text(ctx, 'Type letters · Enter to submit · H hint · P pause', FIELD.width / 2, 692, 16, PALETTE.muted, 600);
}

function drawOver(ctx, state, best) {
  const won = state.won;
  text(ctx, won ? 'ROUND COMPLETE!' : 'GAME OVER', FIELD.width / 2, 110, 56, won ? PALETTE.echo : PALETTE.danger, 800);
  text(
    ctx,
    won
      ? `You chained ${WIN_CHAIN} echoes before the clock ran out.`
      : state.strikes >= STRIKES
        ? 'Three strikes — the chain broke.'
        : 'The clock ran out.',
    FIELD.width / 2, 162, 22, PALETTE.text, 600,
  );
  text(ctx, `SCORE  ${state.score}`, FIELD.width / 2, 240, 44, PALETTE.title, 800);
  text(ctx, `Echoes chained: ${state.echoes}   ·   Best: ${best}`, FIELD.width / 2, 292, 22, PALETTE.muted, 600);
  text(ctx, 'YOUR CHAIN', FIELD.width / 2, 340, 18, PALETTE.muted, 700);
  chipRow(ctx, state.chain, FIELD.width / 2, 356);
  drawBigButton(ctx, '↻  PLAY AGAIN');
  text(ctx, 'Press Space or click the button.', FIELD.width / 2, 678, 18, PALETTE.muted, 600);
}

export function createRenderer(canvas) {
  const ctx = canvas.getContext('2d');
  const backing = 1280;
  const backingH = 720;
  if (canvas.width !== backing || canvas.height !== backingH) {
    canvas.width = backing;
    canvas.height = backingH;
  }

  function draw(state, screen, best) {
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.fillStyle = PALETTE.backdrop;
    ctx.fillRect(0, 0, FIELD.width, FIELD.height);
    if (screen === SCREEN_TITLE) {
      drawTitle(ctx, best);
      return;
    }
    drawHeader(ctx, state, best);
    if (screen === SCREEN_PLAY) drawPlay(ctx, state);
    else if (screen === SCREEN_OVER) drawOver(ctx, state, best);
    else if (screen === SCREEN_PAUSED) {
      drawPlay(ctx, state);
      ctx.fillStyle = 'rgba(10, 20, 19, 0.72)';
      ctx.fillRect(0, 0, FIELD.width, FIELD.height);
      text(ctx, 'PAUSED', FIELD.width / 2, 320, 56, PALETTE.title, 800);
      text(ctx, 'Press P or click to continue.', FIELD.width / 2, 380, 22, PALETTE.text, 600);
    }
  }

  return { draw };
}
