// Context hints: one honest hint per scene and puzzle state, from the
// story clues Ada already has. H costs no clock time.
import { setDialogue } from '../state.js';

export function currentHint(state) {
  if (state.ending) return 'The story is over. Press R to play again.';
  if (state.scene === 'stall' && !state.solved.shutter) {
    return "Hint: Gran's note on the stall says it plainly — oil the shutter runners, never water. Use the Lantern Oil on the shutter.";
  }
  if (state.scene === 'stall' && state.solved.shutter && !state.found.key) {
    return 'Hint: the crate inside the shutter is open now. Take what is inside it.';
  }
  if (state.scene === 'stall' && !state.solved.gate) {
    return 'Hint: the canal gate wants the brass key from the crate. Use the key on the gate, then take the canal steps.';
  }
  if (state.scene === 'stall' && state.solved.lamp) {
    return 'Hint: the lamp is lit and dawn is close. Open the stall — the big sign is the hotspot.';
  }
  if (state.scene === 'dock' && !state.found.crystal) {
    return 'Hint: something glints in the fishing net by the boat. Take it — Brine said only sun-crystal light wakes a tide-lantern.';
  }
  if (state.scene === 'dock' && !state.solved.lantern) {
    return 'Hint: use the Sun Crystal on the tide-lantern. Only sun-crystal light wakes it.';
  }
  if (state.scene === 'dock' && state.solved.lantern) {
    return 'Hint: Brine remembers now. Take the lighthouse steps — and talk to him again; he says something different.';
  }
  if (state.scene === 'lighthouse' && !state.found.storm) {
    return 'Hint: the old chest by the steps holds a bottle of bottled thunder. Take it.';
  }
  if (state.scene === 'lighthouse' && !state.solved.stormGlass) {
    return "Hint: the tide chart says storm first, then dawn. Use the Storm Bottle on the lamp housing.";
  }
  if (state.scene === 'lighthouse' && !state.solved.lantern) {
    return 'Hint: Brine’s tide-lantern is still dark. Go back down to the dock and use the Sun Crystal on it first — only after the lantern burns should you seal the crystal in the Empty Bottle.';
  }
  if (state.scene === 'lighthouse' && !state.solved.lamp) {
    return 'Hint: seal the Sun Crystal in the Empty Bottle (click one, then the other), then use the Bottled Sunlight on the lamp.';
  }
  return 'Hint: head back to the stall and open it before 06:00.';
}

export function showHint(state) {
  const hint = currentHint(state);
  state.hint = hint;
  setDialogue(state, 'HINT', hint, null);
  return hint;
}
