// Boot and render loop for Ada and the Bottled Weather: draws the
// current scene, the checklist board, the dialogue panel, the pictured
// inventory strip, the feedback strip and the footer counts, and wires
// input to the puzzle logic. One frame answers every click at once.
import { CANVAS_H, CANVAS_W, DAWN_MINUTES, GAME_COUNTS, ITEMS, OBJECTIVES, SCENE_NAMES, formatClock } from './config.js';
import { createState, objectivesDone, setFeedback } from './state.js';
import { createInput } from './input.js';
import { hotspots as stallHotspots, paintScene as paintStall } from './scenes/stall.js';
import { hotspots as dockHotspots, paintScene as paintDock } from './scenes/dock.js';
import { hotspots as lighthouseHotspots, paintScene as paintLighthouse } from './scenes/lighthouse.js';
import { activateHotspot } from './puzzles/puzzles.js';
import { clickSlot, orderedInventory, slotRect } from './inventory/inventory.js';
import { showHint } from './hints/hints.js';
import { endingSubtitle, endingTitle } from './endings/endings.js';
import { applyShot } from './shots.js';
import { drawAda, drawBrine, drawItemIcon, panel, roundRect } from './paint.js';
import { playEnding, playTake, setMuted } from './audio/audio.js';

const SCENES = {
  stall: { hotspots: stallHotspots, paint: paintStall },
  dock: { hotspots: dockHotspots, paint: paintDock },
  lighthouse: { hotspots: lighthouseHotspots, paint: paintLighthouse },
};

let state = createState();
const canvas = document.getElementById('game');
const ctx = canvas.getContext('2d');
const statusEl = document.getElementById('status');
let endingSoundPlayed = false;

function resizeCanvas() {
  const dpr = Math.min(2, window.devicePixelRatio || 1);
  canvas.width = CANVAS_W * dpr;
  canvas.height = CANVAS_H * dpr;
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
}
resizeCanvas();
window.addEventListener('resize', resizeCanvas);

applyShot(state, window.location.search);

function currentHotspots() {
  return SCENES[state.scene].hotspots(state);
}

function allSlots() {
  const slots = [];
  for (let i = 0; i < 8; i++) slots.push(slotRect(i));
  return slots;
}

function restart() {
  const muted = state.muted;
  // Mutate the state object in place, never replace it: the input
  // handlers captured this exact object when the game booted, and a
  // fresh object would leave them reading a stale `ending` forever —
  // every click after a restart would restart again instead of playing.
  Object.assign(state, createState());
  state.muted = muted;
  setMuted(muted);
  endingSoundPlayed = false;
  setFeedback(state, 'A new night. The shutter is stuck, the stall is dark, and dawn is coming.');
}

createInput(canvas, state, {
  hotspots: currentHotspots,
  slots: allSlots,
  onHotspot: (id) => {
    if (state.ending) return;
    activateHotspot(state, id);
    if (state.ending && !endingSoundPlayed) { endingSoundPlayed = true; playEnding(state.ending === 'reopen'); }
    syncStatus();
  },
  onSlot: (index) => {
    if (state.ending) return;
    const id = orderedInventory(state)[index];
    if (!id) { setFeedback(state, 'An empty satchel slot. Take objects from the scenes to fill it.'); return; }
    clickSlot(state, id);
    playTake();
    syncStatus();
  },
  onHint: () => { showHint(state); syncStatus(); },
  onRestart: restart,
  onToggleMute: () => {
    state.muted = !state.muted;
    setMuted(state.muted);
    setFeedback(state, state.muted ? 'Sound off. Press M to turn it back on.' : 'Sound on.');
  },
  onInventoryKey: () => {
    const list = orderedInventory(state);
    if (!list.length) { setFeedback(state, 'Satchel is empty.'); return; }
    state.focusId = 'slot:0';
    const first = list[0];
    setFeedback(state, `Satchel: ${list.map((id) => ITEMS[id].name).join(', ')}. ${ITEMS[first].name} — ${ITEMS[first].detail} Tab moves, Enter uses.`);
  },
  clearSelection: () => {
    if (state.selectedItem) { state.selectedItem = null; setFeedback(state, 'Selection cleared.'); }
  },
});

function syncStatus() {
  if (statusEl) statusEl.textContent = `${SCENE_NAMES[state.scene]}. ${formatClock(state.minutes)}. ${state.dialogue.speaker}: ${state.dialogue.line} ${state.feedback}`;
}

// Exposed for automated play-testing in a real browser: read-only state
// plus the hotspot geometry the pointer actually clicks.
window.__ada = {
  get state() { return state; },
  hotspots: currentHotspots,
  slots: allSlots,
  items: () => orderedInventory(state),
  restart,
};

function drawChecklist() {
  const done = objectivesDone(state);
  ctx.font = '14px system-ui, sans-serif';
  ctx.textAlign = 'left';
  ctx.textBaseline = 'alphabetic';
  OBJECTIVES.forEach((o, i) => {
    const y = 118 + i * 34;
    const isDone = done[o.id];
    ctx.fillStyle = isDone ? '#7ddb8a' : '#ffe9a8';
    ctx.strokeStyle = isDone ? '#7ddb8a' : 'rgba(255,233,168,0.6)';
    ctx.lineWidth = 2;
    ctx.strokeRect(1018, y - 14, 18, 18);
    if (isDone) {
      ctx.beginPath(); ctx.moveTo(1021, y - 5); ctx.lineTo(1027, y + 1); ctx.lineTo(1035, y - 11); ctx.stroke();
    }
    ctx.fillStyle = isDone ? '#9fe8a8' : '#f2e8c8';
    ctx.fillText(o.label, 1044, y + 1, 210);
  });
  ctx.fillStyle = '#8fb8d8';
  ctx.font = '13px system-ui, sans-serif';
  ctx.fillText(`Puzzles solved: ${['shutter', 'gate', 'lantern', 'lamp'].filter((k) => state.solved[k]).length} / 4`, 1018, 300);
  ctx.fillStyle = '#ffe9a8';
  ctx.fillText('H = hint · I = satchel', 1018, 322);
  ctx.fillText('M = sound · Tab = focus', 1018, 342);
  ctx.fillStyle = '#8fb8d8';
  ctx.fillText('Brine remembers what', 1018, 372);
  ctx.fillText('Ada does. Talk twice!', 1018, 390);
  ctx.fillText('Resting costs 35 min.', 1018, 410);
}

function drawDialoguePanel() {
  panel(ctx, 24, 450, 1232, 80, 'rgba(14,20,38,0.94)');
  ctx.textAlign = 'left';
  ctx.fillStyle = '#ffd94d';
  ctx.font = 'bold 14px system-ui, sans-serif';
  ctx.fillText(state.dialogue.speaker, 44, 474);
  if (state.dialogue.memoryTag) {
    ctx.fillStyle = '#7ddb8a';
    ctx.font = 'bold 12px system-ui, sans-serif';
    ctx.fillText(state.dialogue.memoryTag, 200, 474);
  }
  ctx.fillStyle = '#f5f0dc';
  ctx.font = '17px system-ui, sans-serif';
  wrapText(state.dialogue.line, 44, 500, 1190, 21);
}

function wrapText(text, x, y, maxW, lh) {
  const words = text.split(' ');
  let line = '';
  let yy = y;
  for (const w of words) {
    const test = line ? `${line} ${w}` : w;
    if (ctx.measureText(test).width > maxW && line) {
      ctx.fillText(line, x, yy);
      line = w;
      yy += lh;
    } else line = test;
  }
  ctx.fillText(line, x, yy);
}

function drawInventoryStrip() {
  ctx.fillStyle = '#ffe9a8';
  ctx.font = 'bold 13px system-ui, sans-serif';
  ctx.textAlign = 'left';
  ctx.fillText('SATCHEL — click an item, then a hotspot (or another item to combine):', 24, 544);
  const list = orderedInventory(state);
  for (let i = 0; i < 8; i++) {
    const s = slotRect(i);
    const id = list[i];
    const selected = id && state.selectedItem === id;
    ctx.fillStyle = id ? 'rgba(40,52,80,0.95)' : 'rgba(24,32,54,0.7)';
    roundRect(ctx, s.x, s.y, s.w, s.h, 8);
    ctx.fill();
    ctx.strokeStyle = selected ? '#ffd94d' : 'rgba(255,233,168,0.4)';
    ctx.lineWidth = selected ? 3 : 1.5;
    ctx.stroke();
    if (id) {
      drawItemIcon(ctx, id, s.x + 24, s.y + 34, 44);
      ctx.fillStyle = '#f5f0dc';
      ctx.font = '12px system-ui, sans-serif';
      ctx.textAlign = 'left';
      ctx.fillText(ITEMS[id].short, s.x + 48, s.y + 30);
      ctx.fillStyle = '#8fb8d8';
      ctx.font = '10px system-ui, sans-serif';
      ctx.fillText(selected ? 'SELECTED' : 'click to use', s.x + 48, s.y + 48, 52);
    } else {
      ctx.fillStyle = 'rgba(255,233,168,0.35)';
      ctx.font = '12px system-ui, sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText('· empty ·', s.x + s.w / 2, s.y + 38);
    }
    ctx.textAlign = 'left';
  }
  // Selected-item readout, right of the strip.
  if (state.selectedItem) {
    ctx.fillStyle = '#ffd94d';
    ctx.font = 'bold 14px system-ui, sans-serif';
    ctx.fillText(`USING: ${ITEMS[state.selectedItem].name} — click a hotspot`, 930, 586);
  } else {
    ctx.fillStyle = '#8fb8d8';
    ctx.font = '13px system-ui, sans-serif';
    ctx.fillText('No item selected.', 930, 586);
  }
}

function drawFeedbackStrip() {
  ctx.fillStyle = '#1c2a44';
  ctx.fillRect(0, 622, 1280, 40);
  ctx.fillStyle = '#ffd94d';
  ctx.font = 'bold 13px system-ui, sans-serif';
  ctx.textAlign = 'left';
  ctx.fillText('WHAT CHANGED:', 24, 647);
  ctx.fillStyle = '#ffffff';
  ctx.font = '14px system-ui, sans-serif';
  ctx.fillText(state.feedback.slice(0, 128), 150, 647, 1100);
}

function drawHeader() {
  ctx.fillStyle = 'rgba(8,12,24,0.82)';
  ctx.fillRect(0, 0, 1280, 44);
  ctx.fillStyle = '#ffd94d';
  ctx.font = 'bold 17px system-ui, sans-serif';
  ctx.textAlign = 'left';
  ctx.fillText('ADA AND THE BOTTLED WEATHER', 24, 29);
  ctx.fillStyle = '#f5f0dc';
  ctx.font = '15px system-ui, sans-serif';
  ctx.fillText(SCENE_NAMES[state.scene], 460, 29);
  const left = Math.max(0, DAWN_MINUTES - state.minutes);
  ctx.fillStyle = left <= 20 ? '#ff8a7a' : '#7fd4d8';
  ctx.font = 'bold 16px system-ui, sans-serif';
  ctx.textAlign = 'right';
  ctx.fillText(`🕯 ${formatClock(state.minutes)}  ·  dawn ${formatClock(DAWN_MINUTES)}  ·  ${left} min left`, 1256, 29);
  ctx.textAlign = 'left';
}

function drawFooter() {
  ctx.fillStyle = '#0a0f1e';
  ctx.fillRect(0, 668, 1280, 52);
  ctx.fillStyle = '#ffd94d';
  ctx.font = 'bold 14px system-ui, sans-serif';
  ctx.textAlign = 'left';
  ctx.fillText(`${GAME_COUNTS.scenes} SCENES × ${GAME_COUNTS.puzzles} PUZZLES × ${GAME_COUNTS.items} ITEMS × ${GAME_COUNTS.characters} CHARACTERS × ${GAME_COUNTS.endings} ENDINGS`, 24, 691);
  ctx.fillStyle = '#8fb8d8';
  ctx.font = '13px system-ui, sans-serif';
  ctx.fillText('Click / Tab + Enter · I satchel · H hint · M sound · Esc clear — a point-and-click story, painted in code', 24, 710);
  ctx.textAlign = 'right';
  ctx.fillStyle = '#f5f0dc';
  ctx.fillText('Original game · no network · WebAudio only', 1256, 691);
  ctx.textAlign = 'left';
}

function drawHotspotMarkers() {
  for (const hs of currentHotspots()) {
    const active = state.hoverId === hs.id || state.focusId === hs.id;
    if (!active) continue;
    const verb = state.selectedItem ? 'USE' : (hs.id === 'gate' && state.solved.gate ? 'TRAVEL' : hs.verb);
    // Marker: dashed ellipse + verb pill above the hotspot.
    const cx = hs.x + hs.w / 2, cy = hs.y + hs.h / 2;
    ctx.save();
    ctx.strokeStyle = '#ffd94d';
    ctx.lineWidth = 3;
    ctx.setLineDash([6, 5]);
    ctx.beginPath(); ctx.ellipse(cx, cy, hs.w / 2 + 6, hs.h / 2 + 6, 0, 0, Math.PI * 2); ctx.stroke();
    ctx.setLineDash([]);
    ctx.font = 'bold 13px system-ui, sans-serif';
    const label = `${verb} · ${hs.label}`;
    const tw = ctx.measureText(label).width + 18;
    const px = Math.max(8, Math.min(1272 - tw, cx - tw / 2));
    const py = Math.max(52, hs.y - 30);
    ctx.fillStyle = 'rgba(10,14,30,0.88)';
    roundRect(ctx, px, py, tw, 24, 12); ctx.fill();
    ctx.strokeStyle = '#ffd94d'; ctx.stroke();
    ctx.fillStyle = '#ffe9a8';
    ctx.textAlign = 'left'; ctx.textBaseline = 'middle';
    ctx.fillText(label, px + 9, py + 13);
    ctx.restore();
    ctx.textBaseline = 'alphabetic';
  }
  // Cursor verb pill near the mouse.
  if (state.mouse.x > 0 && !state.ending) {
    const hs = currentHotspots().find((h) => state.mouse.x >= h.x && state.mouse.x <= h.x + h.w && state.mouse.y >= h.y && state.mouse.y <= h.y + h.h);
    if (hs) {
      const verb = state.selectedItem ? `USE ${ITEMS[state.selectedItem].short}` : hs.verb;
      ctx.fillStyle = 'rgba(10,14,30,0.9)';
      ctx.font = 'bold 12px system-ui, sans-serif';
      const t = ctx.measureText(verb).width + 14;
      roundRect(ctx, state.mouse.x + 14, state.mouse.y + 10, t, 22, 11); ctx.fill();
      ctx.fillStyle = '#ffd94d';
      ctx.fillText(verb, state.mouse.x + 21, state.mouse.y + 26);
    }
  }
}

function drawEnding() {
  const win = state.ending === 'reopen';
  const grad = ctx.createLinearGradient(0, 0, 0, 720);
  if (win) { grad.addColorStop(0, '#3a2a5e'); grad.addColorStop(0.55, '#c96a4a'); grad.addColorStop(1, '#f2b04d'); }
  else { grad.addColorStop(0, '#1b2a52'); grad.addColorStop(1, '#5a6a8a'); }
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 1280, 720);
  ctx.fillStyle = win ? '#fff3b0' : '#dfe8f2';
  ctx.beginPath(); ctx.arc(1150, 88, 40, 0, Math.PI * 2); ctx.fill();
  // Stall silhouette with lit bottles.
  ctx.fillStyle = '#2a1e14';
  ctx.fillRect(340, 330, 600, 200);
  // Contiguous striped awning, attached to the stall roof (top y=330):
  // every block drawn, alternating red/cream, overlapping the roof.
  for (let i = 0; i < 8; i++) {
    ctx.fillStyle = i % 2 ? '#f2e3c8' : '#c94f43';
    ctx.fillRect(340 + i * 75, 312, 75, 34);
  }
  ctx.fillStyle = '#ffd94d';
  for (let i = 0; i < 6; i++) { ctx.beginPath(); ctx.arc(400 + i * 90, 420, 12, 0, Math.PI * 2); ctx.fill(); }
  ctx.fillStyle = '#ffe9a8';
  ctx.font = 'bold 24px system-ui, sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText(win ? 'OPEN' : 'CLOSED', 640, 490);
  drawAda(ctx, 470, 408, 1.05, 'right');
  drawBrine(ctx, 820, 392, 0.95);
  ctx.fillStyle = win ? '#fff8e0' : '#eef2f8';
  ctx.font = 'bold 52px system-ui, sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText(endingTitle(state), 640, 170);
  ctx.font = '20px system-ui, sans-serif';
  wrapTextCentered(endingSubtitle(state), 640, 215, 900, 28);
  ctx.font = '17px system-ui, sans-serif';
  // Reason line sits above the stall awning blocks (which start at y=300),
  // so the awning never strikes through the text.
  ctx.fillText(state.endingReason, 640, 278);
  ctx.fillText(`Puzzles solved: ${['shutter', 'gate', 'lantern', 'lamp'].filter((k) => state.solved[k]).length} / 4 · Moves: ${state.moves} · Finished at ${formatClock(state.minutes)}`, 640, 560);
  ctx.font = 'bold 18px system-ui, sans-serif';
  ctx.fillText('Click anywhere or press R to play again', 640, 610);
  ctx.textAlign = 'left';
}

function wrapTextCentered(text, cx, y, maxW, lh) {
  const words = text.split(' ');
  let line = '';
  let yy = y;
  const lines = [];
  for (const w of words) {
    const test = line ? `${line} ${w}` : w;
    if (ctx.measureText(test).width > maxW && line) { lines.push(line); line = w; }
    else line = test;
  }
  lines.push(line);
  for (const l of lines) { ctx.fillText(l, cx, yy); yy += lh; }
}

function frame() {
  ctx.clearRect(0, 0, CANVAS_W, CANVAS_H);
  SCENES[state.scene].paint(ctx, state);
  drawChecklist();
  drawHotspotMarkers();
  drawDialoguePanel();
  drawInventoryStrip();
  drawFeedbackStrip();
  drawHeader();
  drawFooter();
  if (state.ending) drawEnding();
  requestAnimationFrame(frame);
}

syncStatus();
requestAnimationFrame(frame);
