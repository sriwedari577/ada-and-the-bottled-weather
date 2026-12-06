// Puzzle logic: every hotspot activation goes through here. Each of
// the four story puzzles solves only from its dialogue or scene clue;
// wrong uses answer at once with a hint, never a lock or a wait.
import { advanceClock, giveItem, hasItem, removeItem, setDialogue, setFeedback } from '../state.js';
import { brineAfterLantern, brineFeatherLine, brineGreeting } from '../dialogue/dialogue.js';
import { checkDawnMissed, openStall } from '../endings/endings.js';
import { playSolve, playTake, playWrong } from '../audio/audio.js';

function look(state, text) {
  advanceClock(state, 3);
  setDialogue(state, 'ADA', text, null);
  setFeedback(state, `Ada looks: ${text}`);
}

function takeItem(state, id, text) {
  giveItem(state, id);
  advanceClock(state, 3);
  playTake();
  setFeedback(state, text);
}

// The one verb a hotspot answers with when no item is selected.
export function activateHotspot(state, hotspotId) {
  const item = state.selectedItem;
  if (item) return useItemOn(state, hotspotId, item);
  switch (hotspotId) {
    case 'portrait': {
      state.memory.sawPortrait = true;
      look(state, 'Gran, smiling, a gull feather in her apron pocket. She bottled the first dawn this market ever saw.');
      break;
    }
    case 'note':
      look(state, '“Shutter sticks in salt air. Oil the runners — oil, never water. The spare key is in the crate.” — Gran');
      break;
    case 'shutter':
      if (state.solved.shutter) look(state, 'The shutter slides sweetly now. The crate inside is open.');
      else look(state, 'Stuck fast. Salt has dried in the runners. Gran’s note says oil, never water.');
      break;
    case 'crate':
      if (!state.solved.shutter) { look(state, 'The crate is behind the stuck shutter. Oil the shutter first.'); break; }
      if (!state.found.key) {
        state.found.key = true;
        takeItem(state, 'brass-key', 'TOOK: Brass Key from the crate. It fits the canal gate, surely.');
        setDialogue(state, 'ADA', 'The spare key! Gran always hid it in the crate.', null);
      } else look(state, 'The crate is empty now, smelling of cedar and rain.');
      break;
    case 'shelf':
      look(state, 'Five bottles on the shelf, two still glowing. Tonight’s weather is waiting to be bottled.');
      break;
    case 'sign': openStall(state); break;
    case 'bench': {
      advanceClock(state, 35);
      setDialogue(state, 'ADA', 'Just a moment’s rest... the stars are very bright. But dawn does not wait.');
      setFeedback(state, 'Ada rests. +35 minutes. Dawn is coming — resting too often loses the morning.');
      break;
    }
    case 'gate':
      if (state.solved.gate) { travel(state, 'dock'); break; }
      look(state, 'Locked. The gate wants a brass key, and the canal steps beyond it lead to the dock.');
      break;
    case 'brine': advanceClock(state, 3); brineGreeting(state); break;
    case 'tidelantern':
      if (state.solved.lantern) look(state, 'The tide-lantern burns warm and steady. Brine hums an old shanty.');
      else look(state, 'Dark and cold. Brine said only sun-crystal light wakes a tide-lantern.');
      break;
    case 'net':
      if (!state.found.crystal) {
        state.found.crystal = true;
        takeItem(state, 'sun-crystal', 'TOOK: Sun Crystal from the fishing net. It holds yesterday afternoon.');
        setDialogue(state, 'ADA', 'A sun crystal, tangled in the net! This is what Brine’s lantern needs.', null);
      } else if (hasItem(state, 'sun-crystal') || hasItem(state, 'bottled-sunlight')) {
        look(state, 'Only wet rope and small fish now. The crystal is safe in Ada’s satchel.');
      } else {
        look(state, 'Only wet rope and small fish now. The crystal’s light burns in the lighthouse lamp, far above the net.');
      }
      break;
    case 'boat':
      look(state, 'The SALT GULL bobs at her rope. Brine carved her name himself, the winter he lost his ship.');
      break;
    case 'gulls':
      if (!state.found.feather) {
        state.found.feather = true;
        takeItem(state, 'gull-feather', 'TOOK: Gull Feather. Gran kept one in her apron pocket.');
        setDialogue(state, 'ADA', 'A white feather, still warm. Gran would have kept it.', null);
      } else look(state, 'The gulls wheel and cry over the canal, arguing about nothing.');
      break;
    case 'steps': travel(state, 'lighthouse'); break;
    case 'back': travel(state, 'stall'); break;
    case 'lamp':
      if (state.solved.lamp) look(state, 'The lamp burns with bottled sunlight. Dawn is bottled, and the stall can open.');
      else look(state, 'The lamp is dark. The chart table says: storm first, then dawn.');
      break;
    case 'tower':
      look(state, 'White stripes, red stripes, and a lamp room full of night. The lamp is the last thing between Ada and dawn.');
      break;
    case 'chest':
      if (!state.found.storm) {
        state.found.storm = true;
        takeItem(state, 'storm-bottle', 'TOOK: Storm Bottle from the old chest. It hums low, like bottled thunder.');
        setDialogue(state, 'ADA', 'Bottled thunder! The chart says storm first — this goes in the lamp housing.', null);
      } else look(state, 'The chest holds only dust and a smell of rain.');
      break;
    case 'charttable': {
      state.memory.readChart = true;
      advanceClock(state, 3);
      setDialogue(state, 'ADA', 'The tide chart, in Brine’s hand: “Storm first, then dawn. Sun-crystal light last.” So that is the order.', null);
      setFeedback(state, 'CLUE READ: storm first, then dawn. Use the Storm Bottle on the lamp, then Bottled Sunlight.');
      if (!hasItem(state, 'tide-chart') && state.solved.lantern) {
        // The chart itself stays with Brine unless he gave it; reading is free.
      }
      break;
    }
    case 'telescope':
      look(state, 'Through the telescope: the whole floating market asleep, one dark stall, and the first pale line of dawn.');
      break;
    case 'down': travel(state, 'dock'); break;
    default:
      look(state, 'Nothing more here.');
  }
  checkDawnMissed(state);
  return true;
}

function travel(state, scene) {
  advanceClock(state, 5);
  state.scene = scene;
  state.focusId = null;
  const names = { stall: "Gran's stall", dock: 'the canal dock', lighthouse: 'the lighthouse steps' };
  setFeedback(state, `Ada walks to ${names[scene]}. (+5 min)`);
  setDialogue(state, 'ADA', scene === 'dock' ? 'Salt air, gulls, and Brine’s boat. The dock smells of rope and rain.'
    : scene === 'lighthouse' ? 'Up the steps, past the gulls. The lamp room waits.'
    : 'Home. The stall, the shutter, the smell of cedar.');
  checkDawnMissed(state);
}

// Using a selected inventory item on a hotspot: the puzzle solutions.
export function useItemOn(state, hotspotId, itemId) {
  const wrong = (text) => {
    advanceClock(state, 3);
    playWrong();
    setFeedback(state, text);
    state.selectedItem = null;
    checkDawnMissed(state);
  };
  const solve = (minutes, text) => {
    advanceClock(state, minutes);
    playSolve();
    state.selectedItem = null;
    setFeedback(state, text);
  };

  if (hotspotId === 'shutter' && itemId === 'lantern-oil') {
    if (state.solved.shutter) { wrong('The shutter is already open — the oil did its work.'); return true; }
    state.solved.shutter = true;
    removeItem(state, 'lantern-oil');
    solve(10, 'SOLVED 1/4 — OIL ON THE RUNNERS → SHUTTER SLIDES OPEN. The crate inside is open, and something glints in it.');
    setDialogue(state, 'ADA', 'There! Oil, never water, just like Gran wrote. The shutter slides like it remembers how.', null);
    checkDawnMissed(state);
    return true;
  }
  if (hotspotId === 'gate' && itemId === 'brass-key') {
    if (state.solved.gate) { wrong('The gate is already unlocked.'); return true; }
    state.solved.gate = true;
    removeItem(state, 'brass-key');
    solve(10, 'SOLVED 2/4 — BRASS KEY → GATE UNLOCKS. The canal steps down to the dock are open.');
    setDialogue(state, 'ADA', 'The key turns sweetly. Dock, here I come.', null);
    checkDawnMissed(state);
    return true;
  }
  if (hotspotId === 'tidelantern' && itemId === 'sun-crystal') {
    if (state.solved.lantern) { wrong('The lantern already burns.'); return true; }
    state.solved.lantern = true;
    // The crystal is a light, not fuel: it stays in Ada's satchel, so it
    // can still be sealed in the Empty Bottle for the lighthouse lamp.
    giveItem(state, 'tide-chart');
    state.found.chart = true;
    solve(10, 'SOLVED 3/4 — SUN-CRYSTAL LIGHT → TIDE-LANTERN RELIT. Brine remembers everything, and gives Ada his tide chart. The crystal stays warm in her satchel.');
    brineAfterLantern(state);
    checkDawnMissed(state);
    return true;
  }
  if (hotspotId === 'tidelantern' && itemId === 'bottled-sunlight') {
    wrong('Keep the sealed sunlight for the lighthouse lamp — the tide-lantern wants the bare Sun Crystal. Combine it only after the lantern burns.');
    return true;
  }
  if (hotspotId === 'lamp' && itemId === 'storm-bottle') {
    if (state.solved.lamp) { wrong('The lamp already burns.'); return true; }
    if (state.solved.stormGlass) { wrong('The storm glass is already set. Now the lamp needs Bottled Sunlight.'); return true; }
    state.solved.stormGlass = true;
    removeItem(state, 'storm-bottle');
    solve(10, 'STORM FIRST — the Storm Bottle settles the lamp glass. Now: Bottled Sunlight, as the chart says.');
    setDialogue(state, 'ADA', 'Storm first, then dawn. The glass hums. Now for the sunlight.', null);
    checkDawnMissed(state);
    return true;
  }
  if (hotspotId === 'lamp' && itemId === 'bottled-sunlight') {
    if (state.solved.lamp) { wrong('The lamp already burns.'); return true; }
    if (!state.solved.stormGlass) {
      wrong('The lamp glass shudders — the chart says STORM FIRST. Use the Storm Bottle on the lamp before the sunlight.');
      return true;
    }
    state.solved.lamp = true;
    removeItem(state, 'bottled-sunlight');
    solve(10, 'SOLVED 4/4 — BOTTLED SUNLIGHT → LAMP BURNS AT DAWN. The light spills over the market. Back to the stall — OPEN IT!');
    setDialogue(state, 'ADA', 'It burns! Bottled dawn, shining over the whole canal. Now — open the stall!', null);
    checkDawnMissed(state);
    return true;
  }
  if (hotspotId === 'brine' && itemId === 'gull-feather') {
    advanceClock(state, 3);
    removeItem(state, 'gull-feather');
    playTake();
    brineFeatherLine(state);
    setFeedback(state, 'Brine takes the feather gently. He remembers Gran — and he will remember Ada brought it.');
    state.selectedItem = null;
    checkDawnMissed(state);
    return true;
  }
  if (hotspotId === 'brine') {
    advanceClock(state, 3);
    brineGreeting(state);
    setFeedback(state, 'Brine talks. Talk to him again later — he remembers what Ada has done.');
    state.selectedItem = null;
    checkDawnMissed(state);
    return true;
  }
  // Generic wrong uses, each with a story nudge, never a dead end.
  const nudges = {
    shutter: 'Oil is what the shutter wants — Gran’s note says oil, never water.',
    gate: 'The gate wants the brass key from the crate behind the shutter.',
    tidelantern: 'Only sun-crystal light wakes a tide-lantern. Check the fishing net.',
    lamp: 'The lamp wants storm first, then Bottled Sunlight. Read the chart table.',
    chest: 'The chest opens by hand — no item needed.',
    net: 'Hands, not tools, untangle a net.',
  };
  wrong(`That does nothing here. ${nudges[hotspotId] || 'Try looking first — the scene usually tells you what it wants.'}`);
  return true;
}
