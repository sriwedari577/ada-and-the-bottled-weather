// Captain Brine's dialogue. Brine remembers: his lines change when Ada
// has looked at Gran's portrait, given him the gull feather, or relit his
// lantern. Revisit him and the remembered lines appear.
import { setDialogue } from '../state.js';

export function brineGreeting(state) {
  const m = state.memory;
  const firstVisit = !m.metBrine;
  m.metBrine = true;
  if (m.lanternLit && m.gaveFeather) {
    setDialogue(state, 'CAPTAIN BRINE',
      'You lit my lantern AND kept a feather, like your gran. She bottled the first dawn I ever saw. Open her stall, Ada — I will hold the tide till you do.',
      'REMEMBERS: lantern lit + feather kept');
    return;
  }
  if (m.lanternLit) {
    setDialogue(state, 'CAPTAIN BRINE',
      'That light — I remember now. Your gran lit this same lantern the night the storm turned. You have her hands, Ada.',
      'REMEMBERS: you relit his lantern');
    return;
  }
  if (m.sawPortrait && m.gaveFeather) {
    setDialogue(state, 'CAPTAIN BRINE',
      'You looked at her portrait, and you carry a gull feather. She kept one in her apron pocket, same as you. Ask me about the lamp when you are ready.',
      'REMEMBERS: portrait + feather');
    return;
  }
  if (m.sawPortrait) {
    setDialogue(state, 'CAPTAIN BRINE',
      'You looked at her portrait up at the stall, did you? She taught me the knots on this rope. The lamp up the steps needs sun-crystal light, mind.',
      'REMEMBERS: you saw Gran’s portrait');
    return;
  }
  if (m.gaveFeather) {
    setDialogue(state, 'CAPTAIN BRINE',
      'A gull feather for an old sailor. Your gran kept one in her apron. My lantern is dark — only sun-crystal light wakes a tide-lantern.',
      'REMEMBERS: you gave him the feather');
    return;
  }
  if (!firstVisit) {
    setDialogue(state, 'CAPTAIN BRINE',
      'Back again? The tide waits for no one, Ada. My lantern is dark, and the lamp on the steps will not light itself.',
      null);
    return;
  }
  setDialogue(state, 'CAPTAIN BRINE',
    'Ada! Your gran’s stall is dark and dawn is near. My tide-lantern is out — only sun-crystal light wakes it. The gulls took my wick, the cheeky things.',
    null);
}

export function brineAfterLantern(state) {
  state.memory.lanternLit = true;
  setDialogue(state, 'CAPTAIN BRINE',
    'Light! I remember everything now — your gran, the storm, the first bottled dawn. Take my tide chart. It says: storm first, then dawn. Go, Ada.',
    'REMEMBERS: lantern lit — he gives you the tide chart');
}

export function brineFeatherLine(state) {
  state.memory.gaveFeather = true;
  setDialogue(state, 'CAPTAIN BRINE',
    'A feather... Your gran kept one in her apron pocket, and she gave me one the winter I lost my ship. I will remember you brought me this, Ada.',
    'REMEMBERS: you gave him the feather');
}

export function adaAside(state, line) {
  setDialogue(state, 'ADA', line, null);
}
