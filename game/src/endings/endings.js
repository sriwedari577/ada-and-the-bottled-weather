// The two endings and the dawn clock that decides between them.
// Reopen: all four puzzles solved and the stall opened before 06:00.
// Missed: the clock reaches 06:00 first. Both are painted end screens.
import { DAWN_MINUTES, formatClock } from '../config.js';
import { setDialogue, setFeedback } from '../state.js';

export function checkDawnMissed(state) {
  if (state.ending) return false;
  if (state.minutes >= DAWN_MINUTES) {
    state.ending = 'missed';
    state.endingReason = `The clock struck ${formatClock(DAWN_MINUTES)} and the market woke without Ada's stall.`;
    setDialogue(state, 'DAWN', 'The sun came up over the canal, and the stall stayed dark. Gran’s weather stayed bottled — for another night.', null);
    setFeedback(state, 'ENDING: dawn missed. Press R or click to play again and beat the clock.');
    return true;
  }
  return false;
}

export function openStall(state) {
  if (state.ending) return false;
  if (!state.solved.lamp) {
    setFeedback(state, 'Not yet — the lighthouse lamp is still dark. The stall cannot open until its weather is bottled.');
    return false;
  }
  state.minutes += 10;
  state.moves += 1;
  if (state.minutes >= DAWN_MINUTES) {
    state.ending = 'missed';
    state.endingReason = 'Ada reached the sign as the sun rose — one moment too late.';
    setDialogue(state, 'DAWN', 'Too late by a breath. The market opened without her.', null);
    setFeedback(state, 'ENDING: dawn missed. Press R or click to play again.');
    return false;
  }
  state.ending = 'reopen';
  state.endingReason = `Ada opened the stall at ${formatClock(state.minutes)}, with ${DAWN_MINUTES - state.minutes} minutes of night to spare.`;
  setDialogue(state, 'ADA', 'Open! Bottled weather for sale — storm, sun and the first dawn of the day. Gran, we did it.', null);
  setFeedback(state, 'ENDING: the stall reopens at dawn. Press R or click to play again.');
  return true;
}

export function endingTitle(state) {
  return state.ending === 'reopen' ? 'THE STALL REOPENS AT DAWN' : 'DAWN MISSED';
}

export function endingSubtitle(state) {
  return state.ending === 'reopen'
    ? 'Lanterns lit, bottles full, and Captain Brine holding the tide. The floating market wakes to Ada’s weather.'
    : 'The market woke without Ada. The shutter stayed shut, the bottles stayed full — but the night market returns tomorrow.';
}
