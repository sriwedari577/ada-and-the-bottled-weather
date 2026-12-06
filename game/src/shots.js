// Deterministic capture states for screenshots: ?shot=cover, dialogue,
// puzzle or ending puts the game in one exact, reachable-looking state
// before the first frame. No randomness anywhere in these states.
import { setDialogue, setFeedback } from './state.js';

export function applyShot(state, search) {
  const shot = new URLSearchParams(search).get('shot');
  if (!shot) return 'start';
  if (shot === 'cover') {
    state.scene = 'stall';
    state.selectedItem = 'lantern-oil';
    state.hoverId = 'shutter';
    state.focusId = 'shutter';
    state.minutes = 252;
    setDialogue(state, 'CAPTAIN BRINE',
      '“Oil, never water — your gran taught me that, and she taught you too. The shutter will remember.”',
      'REMEMBERED WORDS · CAPTAIN BRINE');
    setFeedback(state, 'OIL ON THE RUNNERS → SHUTTER SLIDES OPEN. Ada holds the Lantern Oil — click the stuck shutter to use it.');
    return 'cover';
  }
  if (shot === 'dialogue') {
    state.scene = 'dock';
    state.solved.lantern = true;
    state.solved.shutter = true;
    state.solved.gate = true;
    state.found.key = true;
    state.found.crystal = true;
    state.found.feather = true;
    state.found.storm = true;
    state.found.chart = true;
    state.memory.metBrine = true;
    state.memory.lanternLit = true;
    state.memory.sawPortrait = true;
    state.memory.gaveFeather = true;
    // Five pictured items: the reachable peak — storm bottle taken at
    // the lighthouse, then back down to the dock before combining.
    state.inventory = ['empty-bottle', 'tide-chart', 'gull-feather', 'sun-crystal', 'storm-bottle'];
    state.minutes = 305;
    state.hoverId = 'brine';
    setDialogue(state, 'CAPTAIN BRINE',
      '“You lit my lantern AND kept a feather, like your gran. She bottled the first dawn I ever saw. Open her stall, Ada.”',
      'REMEMBERS: lantern lit + feather kept');
    setFeedback(state, 'SOLVED 3/4 — SUN-CRYSTAL LIGHT → TIDE-LANTERN RELIT. Brine remembers everything, and gives Ada his tide chart.');
    return 'dialogue';
  }
  if (shot === 'puzzle') {
    state.scene = 'lighthouse';
    state.solved.shutter = true;
    state.solved.gate = true;
    state.solved.lantern = true;
    state.solved.stormGlass = true;
    state.found.key = true;
    state.found.crystal = true;
    state.found.storm = true;
    state.found.chart = true;
    state.memory.readChart = true;
    state.inventory = ['tide-chart', 'bottled-sunlight'];
    state.selectedItem = 'bottled-sunlight';
    state.hoverId = 'lamp';
    state.focusId = 'lamp';
    state.minutes = 322;
    setDialogue(state, 'ADA',
      '“Storm first, then dawn — the chart was right. Now the Bottled Sunlight goes into the lamp.”',
      null);
    setFeedback(state, 'COMBINED: Sun Crystal + Empty Bottle → Bottled Sunlight. Use it on the lamp — storm glass is already set.');
    return 'puzzle';
  }
  if (shot === 'ending' || shot === 'end') {
    state.scene = 'stall';
    state.solved = { shutter: true, gate: true, lantern: true, stormGlass: true, lamp: true };
    state.inventory = ['tide-chart'];
    state.minutes = 340;
    state.moves = 28;
    state.ending = 'reopen';
    state.endingReason = 'Ada opened the stall at 05:40, with 20 minutes of night to spare.';
    setDialogue(state, 'ADA', '“Open! Bottled weather for sale — storm, sun and the first dawn of the day. Gran, we did it.”', null);
    setFeedback(state, 'ENDING: the stall reopens at dawn. Press R or click to play again.');
    return 'ending';
  }
  if (shot === 'ending2' || shot === 'missed') {
    state.scene = 'stall';
    state.minutes = 360;
    state.ending = 'missed';
    state.endingReason = 'The clock struck 06:00 and the market woke without Ada’s stall.';
    setDialogue(state, 'DAWN', '“The sun came up over the canal, and the stall stayed dark.”', null);
    setFeedback(state, 'ENDING: dawn missed. Press R or click to play again.');
    return 'ending2';
  }
  return 'start';
}
