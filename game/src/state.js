// The single mutable game state: scene, clock, inventory, puzzle flags,
// dialogue memory and the visible feedback/dialogue lines. Every module
// reads and writes this one object, passed in by main.js.
import { START_MINUTES } from './config.js';

export function createState() {
  return {
    scene: 'stall',
    minutes: START_MINUTES,
    inventory: ['lantern-oil', 'empty-bottle'],
    selectedItem: null,
    // Puzzle flags, one per story puzzle plus its steps.
    solved: { shutter: false, gate: false, lantern: false, stormGlass: false, lamp: false },
    found: { key: false, feather: false, crystal: false, storm: false, chart: false },
    // Dialogue memory: what Ada has seen, said and done.
    memory: { metBrine: false, sawPortrait: false, gaveFeather: false, lanternLit: false, readChart: false },
    dialogue: {
      speaker: 'ADA',
      line: 'The shutter is stuck, the stall is dark, and dawn is coming. Gran would know what to do.',
      memoryTag: null,
    },
    feedback: 'Click a glowing hotspot, or press Tab to move focus. I opens the inventory.',
    hint: '',
    ending: null, // 'reopen' | 'missed'
    endingReason: '',
    moves: 0,
    muted: false,
    hoverId: null,
    focusId: null,
    mouse: { x: -100, y: -100 },
    startedAt: Date.now(),
  };
}

export function advanceClock(state, minutes) {
  state.minutes += minutes;
  state.moves += 1;
}

export function setFeedback(state, text) {
  state.feedback = text;
}

export function setDialogue(state, speaker, line, memoryTag) {
  state.dialogue = { speaker, line, memoryTag: memoryTag || null };
}

export function hasItem(state, id) {
  return state.inventory.includes(id);
}

export function giveItem(state, id) {
  if (!state.inventory.includes(id)) state.inventory.push(id);
}

export function removeItem(state, id) {
  state.inventory = state.inventory.filter((x) => x !== id);
  if (state.selectedItem === id) state.selectedItem = null;
}

export function solvedCount(state) {
  return ['shutter', 'gate', 'lantern', 'lamp'].filter((k) => state.solved[k]).length;
}

export function objectivesDone(state) {
  return {
    shutter: state.solved.shutter,
    gate: state.solved.gate,
    lantern: state.solved.lantern,
    lamp: state.solved.lamp,
    open: state.ending === 'reopen',
  };
}
