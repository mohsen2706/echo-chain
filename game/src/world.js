// The game's state and rules: one round of Echo Chain, from the starting word to
// the win (10 echoes chained) or the end (3 strikes or the clock running out).
// This file knows nothing about drawing or input: it only moves the state forward
// and answers what happened, so a scripted test can play a whole round through it.
import {
  HINT_COST,
  LONG_WORD,
  MIN_ECHO,
  ROUND_SECONDS,
  STRIKES,
  WIN_CHAIN,
} from './config.js';
import { findEcho, isWord, randomStart, sharedLetters, sharedLetterString } from './words.js';

export const EVENT_NONE = 0;
export const EVENT_ECHO = 1;
export const EVENT_STRIKE = 2;
export const EVENT_WIN = 4;
export const EVENT_OVER = 8;

export function createWorld(random) {
  const state = freshState();

  function freshState() {
    return {
      // 'title' | 'play' | 'over' — the loop also draws a paused overlay itself.
      screen: 'title',
      startWord: '',
      lastWord: '',
      typed: '',
      // Every accepted word this round, starting word first.
      chain: [],
      used: new Set(),
      echoes: 0,
      score: 0,
      strikes: 0,
      timeLeft: ROUND_SECONDS,
      // The last thing the game said to the player, and whether it was good news.
      message: '',
      messageGood: true,
      // The hint on display, if the player asked for one.
      hint: '',
      won: false,
    };
  }

  function startRound() {
    const start = randomStart(random);
    Object.assign(state, freshState(), {
      screen: 'play',
      startWord: start,
      lastWord: start,
      chain: [start],
      used: new Set([start]),
      message: `The first word is ${start}. Echo it!`,
      messageGood: true,
    });
  }

  /** The letters the typed word would share with the last word, for live feedback. */
  function echoPreview() {
    if (state.typed.length < 3) return 0;
    return sharedLetters(state.lastWord, state.typed);
  }

  /**
   * Submit the typed word. Returns an event flag: ECHO when it chained, STRIKE when
   * it broke the echo, WIN when the chain reached ten, OVER when the round ended.
   * A word that is not in the list, is too short or was already used is refused
   * with a message and no strike: the player only loses a strike for a real,
   * new word that does not echo.
   */
  function submitWord() {
    const word = state.typed.toUpperCase();
    if (state.screen !== 'play') return EVENT_NONE;
    if (word.length < 3) {
      state.message = 'Too short — words need at least 3 letters.';
      state.messageGood = false;
      return EVENT_NONE;
    }
    if (!isWord(word)) {
      state.message = `${word} is not in the word list. Try another.`;
      state.messageGood = false;
      return EVENT_NONE;
    }
    if (state.used.has(word)) {
      state.message = `${word} is already in the chain. Find a new echo.`;
      state.messageGood = false;
      return EVENT_NONE;
    }
    const shared = sharedLetters(state.lastWord, word);
    if (shared < MIN_ECHO) {
      state.strikes += 1;
      state.typed = '';
      state.hint = '';
      state.message =
        shared === 0
          ? `${word} shares nothing with ${state.lastWord} — strike ${state.strikes} of ${STRIKES}!`
          : `${word} shares only ${shared} letter with ${state.lastWord} — an echo needs ${MIN_ECHO}. Strike ${state.strikes} of ${STRIKES}!`;
      state.messageGood = false;
      if (state.strikes >= STRIKES) {
        state.screen = 'over';
        state.won = false;
        return EVENT_STRIKE | EVENT_OVER;
      }
      return EVENT_STRIKE;
    }
    const bonus = word.length >= LONG_WORD ? 1 : 0;
    const points = shared + bonus;
    state.score += points;
    state.echoes += 1;
    state.chain.push(word);
    state.used.add(word);
    state.lastWord = word;
    state.typed = '';
    state.hint = '';
    const prevWord = state.chain[state.chain.length - 2];
    const sharedText = sharedLetterString(prevWord, word);
    state.message = `+${points}! ${word} echoes ${prevWord} (${sharedText.split('').join(' · ')}) — chain ${state.echoes} of ${WIN_CHAIN}.`;
    state.messageGood = true;
    if (state.echoes >= WIN_CHAIN) {
      state.screen = 'over';
      state.won = true;
      return EVENT_ECHO | EVENT_WIN | EVENT_OVER;
    }
    return EVENT_ECHO;
  }

  /** Suggest an echo word for the last word. Costs HINT_COST points, never below 0. */
  function askHint() {
    if (state.screen !== 'play') return;
    const hint = findEcho(state.lastWord, state.used, MIN_ECHO);
    if (hint === null) {
      state.message = 'No echo left in the list for this word — try a different one.';
      state.messageGood = false;
      return;
    }
    state.score = Math.max(0, state.score - HINT_COST);
    state.hint = hint;
    state.message = `Hint (−${HINT_COST}): try ${hint} — it shares ${sharedLetters(state.lastWord, hint)} letters.`;
    state.messageGood = true;
  }

  /** Advance the clock by `dt` seconds; the round ends at zero. */
  function step(dt) {
    if (state.screen !== 'play') return EVENT_NONE;
    state.timeLeft -= dt;
    if (state.timeLeft <= 0) {
      state.timeLeft = 0;
      state.screen = 'over';
      state.won = false;
      return EVENT_OVER;
    }
    return EVENT_NONE;
  }

  return { state, startRound, submitWord, askHint, step, echoPreview };
}
