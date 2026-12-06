// Mouse and keyboard input: hover + cursor verbs, click activation,
// Tab/arrow focus cycling, Enter/Space to use, I inventory, H hint,
// M mute, R restart, Escape clears the selected item. Every action
// answers at once — no animation locks, no waiting.
import { playClick, unlockAudio } from './audio/audio.js';

export function toLogical(canvas, clientX, clientY) {
  const r = canvas.getBoundingClientRect();
  return { x: (clientX - r.left) * (1280 / r.width), y: (clientY - r.top) * (720 / r.height) };
}

const CURSORS = { LOOK: 'help', TAKE: 'grab', TALK: 'pointer', USE: 'cell', TRAVEL: 'move' };

export function cursorFor(verb) {
  return CURSORS[verb] || 'pointer';
}

export function createInput(canvas, state, hooks) {
  // hooks: hotspots(), slots(), onHotspot(id), onSlot(index), onHint(),
  // onRestart(), onToggleMute(), onInventoryKey(), clearSelection()
  function focusList() {
    const list = hooks.hotspots().map((h) => ({ kind: 'hotspot', id: h.id }));
    hooks.slots().forEach((s, i) => list.push({ kind: 'slot', id: `slot:${i}`, index: i }));
    return list;
  }

  function setFocus(id) {
    state.focusId = id;
  }

  function focusNext(dir) {
    const list = focusList();
    if (!list.length) return;
    const cur = list.findIndex((f) => f.id === state.focusId);
    const next = list[(cur + dir + list.length) % list.length];
    setFocus(next.id);
  }

  function activateFocus() {
    if (!state.focusId) { focusNext(1); return; }
    if (state.focusId.startsWith('slot:')) {
      hooks.onSlot(Number(state.focusId.slice(5)));
    } else {
      hooks.onHotspot(state.focusId);
    }
  }

  function hotspotAt(x, y) {
    return hooks.hotspots().find((h) => x >= h.x && x <= h.x + h.w && y >= h.y && y <= h.y + h.h) || null;
  }

  function slotAt(x, y) {
    const slots = hooks.slots();
    for (let i = 0; i < slots.length; i++) {
      const s = slots[i];
      if (x >= s.x && x <= s.x + s.w && y >= s.y && y <= s.y + s.h) return i;
    }
    return -1;
  }

  canvas.addEventListener('mousemove', (e) => {
    const p = toLogical(canvas, e.clientX, e.clientY);
    state.mouse = p;
    const hs = hotspotAt(p.x, p.y);
    state.hoverId = hs ? hs.id : null;
    if (slotAt(p.x, p.y) >= 0) { canvas.style.cursor = 'pointer'; return; }
    if (hs) {
      const verb = state.selectedItem ? 'USE' : (hs.id === 'gate' && state.solved.gate ? 'TRAVEL' : hs.verb);
      canvas.style.cursor = cursorFor(verb);
    } else {
      canvas.style.cursor = 'default';
    }
  });

  canvas.addEventListener('mouseleave', () => {
    state.mouse = { x: -100, y: -100 };
    state.hoverId = null;
  });

  canvas.addEventListener('click', (e) => {
    unlockAudio();
    playClick();
    const p = toLogical(canvas, e.clientX, e.clientY);
    if (state.ending) { hooks.onRestart(); return; }
    const si = slotAt(p.x, p.y);
    if (si >= 0) { hooks.onSlot(si); return; }
    const hs = hotspotAt(p.x, p.y);
    if (hs) { setFocus(hs.id); hooks.onHotspot(hs.id); }
  });

  window.addEventListener('keydown', (e) => {
    if (e.key === 'Tab') {
      e.preventDefault();
      unlockAudio();
      focusNext(e.shiftKey ? -1 : 1);
      return;
    }
    if (e.key === 'ArrowRight' || e.key === 'ArrowDown') { e.preventDefault(); focusNext(1); return; }
    if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') { e.preventDefault(); focusNext(-1); return; }
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      unlockAudio();
      if (state.ending) { hooks.onRestart(); return; }
      activateFocus();
      return;
    }
    const k = e.key.toLowerCase();
    if (k === 'h') { hooks.onHint(); return; }
    if (k === 'm') { hooks.onToggleMute(); return; }
    if (k === 'r' && state.ending) { hooks.onRestart(); return; }
    if (k === 'i') { hooks.onInventoryKey(); return; }
    if (k === 'escape') { hooks.clearSelection(); }
  });

  return { focusNext, setFocus };
}
