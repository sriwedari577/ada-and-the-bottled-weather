// Inventory: selection, combining, and the pictured strip's geometry.
// Combining follows one story recipe: sun crystal sealed in an empty
// bottle makes Bottled Sunlight, the only light the lamp will take.
import { ITEMS, ITEM_ORDER } from '../config.js';
import { giveItem, removeItem, setFeedback } from '../state.js';

export const COMBINE_RECIPES = [
  { a: 'sun-crystal', b: 'empty-bottle', result: 'bottled-sunlight',
    message: 'COMBINED: Sun Crystal + Empty Bottle → Bottled Sunlight. The glass hums with yesterday afternoon.' },
];

export const SLOT_W = 104;
export const SLOT_H = 66;
export const STRIP_Y = 552;
export const STRIP_X = 24;

export function slotRect(index) {
  return { x: STRIP_X + index * (SLOT_W + 8), y: STRIP_Y, w: SLOT_W, h: SLOT_H };
}

export function orderedInventory(state) {
  return ITEM_ORDER.filter((id) => state.inventory.includes(id));
}

export function itemAt(state, index) {
  const list = orderedInventory(state);
  return list[index] || null;
}

export function tryCombine(state, firstId, secondId) {
  for (const r of COMBINE_RECIPES) {
    const match = (r.a === firstId && r.b === secondId) || (r.a === secondId && r.b === firstId);
    if (match) {
      if (r.result === 'bottled-sunlight' && !state.solved.lantern) {
        // Combine-first would softlock the lantern: the tide-lantern
        // wants the bare Sun Crystal, and sealing it early leaves
        // nothing to wake the lantern with. Refuse, keep both items.
        state.selectedItem = null;
        setFeedback(state, 'Not yet — the bare Sun Crystal must wake Brine’s tide-lantern first. Combine it only after the lantern burns.');
        return false;
      }
      removeItem(state, r.a);
      removeItem(state, r.b);
      giveItem(state, r.result);
      state.selectedItem = null;
      setFeedback(state, r.message);
      return true;
    }
  }
  const a = ITEMS[firstId], b = ITEMS[secondId];
  // A failed combine puts both items away: leaving the first selected
  // would turn the next item click into another combine attempt.
  // Never name the crystal+bottle recipe before the lantern is lit:
  // sealing it early is refused, so the nudge must say lantern first.
  state.selectedItem = null;
  if (!state.solved.lantern) {
    setFeedback(state, `Those do not combine: ${a.name} and ${b.name} do nothing together. The bare Sun Crystal must wake Brine’s tide-lantern first.`);
  } else {
    setFeedback(state, `Those do not combine: ${a.name} and ${b.name} do nothing together. Try the Sun Crystal in the Empty Bottle.`);
  }
  return false;
}

// Clicking an inventory slot: first click selects, second click on
// another slot tries a combination, clicking the selected slot clears it.
export function clickSlot(state, id) {
  if (state.selectedItem === id) {
    state.selectedItem = null;
    setFeedback(state, `${ITEMS[id].name} put away.`);
    return 'clear';
  }
  if (state.selectedItem) {
    const first = state.selectedItem;
    return tryCombine(state, first, id) ? 'combined' : 'no-combine';
  }
  state.selectedItem = id;
  setFeedback(state, `${ITEMS[id].name} selected — click a hotspot to use it, or another item to combine. ${ITEMS[id].detail}`);
  return 'select';
}
