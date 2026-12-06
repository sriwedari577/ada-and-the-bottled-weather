// Scene 1 — Gran's floating night-market stall: painting and hotspots.
// The shutter puzzle, the portrait, the note, the crate, the sign and
// the canal gate all live here.
import { drawAda, drawBottleRow, drawWater, panel, roundRect, starSky } from '../paint.js';

export function hotspots(state) {
  return [
    { id: 'portrait', x: 56, y: 108, w: 96, h: 116, label: "Gran's portrait", verb: 'LOOK' },
    { id: 'note', x: 168, y: 186, w: 78, h: 64, label: "Gran's note", verb: 'LOOK' },
    { id: 'shutter', x: 258, y: 118, w: 216, h: 212, label: state.solved.shutter ? 'Open shutter' : 'Stuck shutter', verb: state.solved.shutter ? 'LOOK' : 'USE' },
    { id: 'crate', x: 496, y: 296, w: 116, h: 84, label: 'Wooden crate', verb: 'TAKE' },
    { id: 'shelf', x: 636, y: 104, w: 190, h: 96, label: 'Weather bottles', verb: 'LOOK' },
    { id: 'sign', x: 636, y: 236, w: 190, h: 72, label: 'Stall sign — OPEN', verb: 'USE' },
    { id: 'bench', x: 56, y: 318, w: 156, h: 72, label: 'Bench — rest a while', verb: 'USE' },
    { id: 'gate', x: 848, y: 196, w: 132, h: 184, label: state.solved.gate ? 'Canal steps' : 'Locked canal gate', verb: 'USE' },
  ];
}

export function paintScene(ctx, state) {
  starSky(ctx, 1280, 452, 1234);
  drawWater(ctx, 396, 1280, 56, 77);
  // Market stall: posts, striped awning, counter.
  ctx.fillStyle = '#4a3220';
  ctx.fillRect(220, 96, 18, 300); ctx.fillRect(830, 96, 18, 300);
  ctx.fillStyle = '#7a3b2e';
  for (let i = 0; i < 10; i++) {
    ctx.fillStyle = i % 2 ? '#c94f43' : '#f2e3c8';
    ctx.beginPath();
    ctx.moveTo(210 + i * 66, 96); ctx.lineTo(210 + (i + 1) * 66, 96);
    ctx.lineTo(210 + (i + 1) * 66 - 14, 66); ctx.lineTo(210 + i * 66 - 14, 66);
    ctx.closePath(); ctx.fill();
  }
  ctx.fillStyle = '#5a3d26';
  ctx.fillRect(200, 300, 660, 18);
  ctx.fillStyle = '#6b4a2f';
  ctx.fillRect(200, 318, 660, 78);
  ctx.fillStyle = '#3d2a1a';
  ctx.fillRect(200, 318, 660, 8);
  // Portrait of Gran, in a gilt frame.
  ctx.fillStyle = '#d9b45b'; ctx.fillRect(56, 108, 96, 116);
  ctx.fillStyle = '#274b63'; ctx.fillRect(64, 116, 80, 100);
  ctx.fillStyle = '#e8b98a'; ctx.beginPath(); ctx.arc(104, 152, 20, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#8a8a9a'; ctx.beginPath(); ctx.arc(104, 142, 22, Math.PI, 0); ctx.fill();
  ctx.fillStyle = '#7a3b2e'; ctx.beginPath(); ctx.moveTo(104, 168); ctx.quadraticCurveTo(76, 190, 74, 216); ctx.lineTo(134, 216); ctx.quadraticCurveTo(132, 190, 104, 168); ctx.fill();
  ctx.fillStyle = '#ffe9a8'; ctx.font = 'bold 12px system-ui, sans-serif'; ctx.textAlign = 'center';
  ctx.fillText('GRAN', 104, 232);
  // Shutter: stuck slats, or open with warm light when solved.
  if (state.solved.shutter) {
    ctx.fillStyle = '#ffd94d';
    ctx.fillRect(258, 118, 216, 212);
    ctx.fillStyle = 'rgba(255,220,120,0.35)';
    ctx.fillRect(258, 118, 216, 212);
    ctx.fillStyle = '#3a2a18';
    ctx.fillRect(258, 118, 216, 14); ctx.fillRect(258, 316, 216, 14);
    ctx.fillStyle = '#7a4a1e'; ctx.font = 'bold 15px system-ui, sans-serif'; ctx.textAlign = 'center';
    ctx.fillText('OPEN FOR BUSINESS', 366, 220);
  } else {
    ctx.fillStyle = '#5a4632';
    ctx.fillRect(258, 118, 216, 212);
    ctx.fillStyle = '#6e5940';
    for (let i = 0; i < 7; i++) ctx.fillRect(258, 128 + i * 28, 216, 16);
    ctx.fillStyle = '#e8a33d'; ctx.font = 'bold 15px system-ui, sans-serif'; ctx.textAlign = 'center';
    ctx.fillText('STUCK FAST', 366, 220);
    ctx.fillStyle = '#ffd94d'; ctx.fillRect(360, 236, 12, 12);
  }
  // Note pinned to the counter, drawn inside its own hotspot rect so the
  // shutter's focus ellipse (which starts at x=252) never crosses its text.
  ctx.fillStyle = '#f2e8c8'; ctx.fillRect(168, 190, 80, 62);
  ctx.fillStyle = '#333'; ctx.font = '11px system-ui, sans-serif'; ctx.textAlign = 'left';
  ctx.fillText('Oil, never', 176, 212); ctx.fillText('water!', 176, 226); ctx.fillText('— Gran', 176, 240);
  ctx.fillStyle = '#c94f43'; ctx.beginPath(); ctx.arc(208, 194, 4, 0, Math.PI * 2); ctx.fill();
  // Crate, open once the shutter is oiled.
  ctx.fillStyle = '#8a6a42'; ctx.fillRect(496, 296, 116, 84);
  ctx.fillStyle = '#6e5334'; ctx.fillRect(496, 296, 116, 12);
  if (state.solved.shutter && !state.found.key) {
    ctx.fillStyle = '#ffd94d'; ctx.beginPath(); ctx.arc(554, 306, 10, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#3a2a18'; ctx.font = 'bold 11px system-ui, sans-serif'; ctx.textAlign = 'center';
    ctx.fillText('KEY!', 554, 310);
  }
  if (state.found.key) {
    ctx.fillStyle = '#3a2a18'; ctx.font = '12px system-ui, sans-serif'; ctx.textAlign = 'center';
    ctx.fillText('empty', 554, 340);
  }
  // Shelf of weather bottles.
  ctx.fillStyle = '#4a3220'; ctx.fillRect(636, 186, 190, 10);
  drawBottleRow(ctx, 660, 160, 5, state.solved.lamp ? 5 : 2);
  ctx.fillStyle = '#ffe9a8'; ctx.font = 'bold 13px system-ui, sans-serif'; ctx.textAlign = 'center';
  ctx.fillText('BOTTLED WEATHER', 731, 128);
  // Stall sign.
  ctx.fillStyle = state.solved.lamp ? '#2e7d4a' : '#5a4632';
  roundRect(ctx, 636, 236, 190, 72, 8); ctx.fill();
  ctx.strokeStyle = '#ffd94d'; ctx.lineWidth = 2; ctx.stroke();
  ctx.fillStyle = '#ffe9a8'; ctx.font = 'bold 17px system-ui, sans-serif'; ctx.textAlign = 'center';
  ctx.fillText(state.solved.lamp ? 'OPEN THE STALL' : 'CLOSED', 731, 272);
  ctx.fillStyle = '#ffe9a8'; ctx.font = '12px system-ui, sans-serif';
  ctx.fillText(state.solved.lamp ? 'click to open!' : 'lamp is dark', 731, 292);
  // Bench.
  ctx.fillStyle = '#6e5334'; ctx.fillRect(56, 330, 156, 12); ctx.fillRect(66, 342, 10, 40); ctx.fillRect(192, 342, 10, 40);
  ctx.fillStyle = '#ffe9a8'; ctx.font = '12px system-ui, sans-serif'; ctx.textAlign = 'center';
  ctx.fillText('rest here (+35 min)', 134, 398);
  // Canal gate, right.
  ctx.fillStyle = state.solved.gate ? '#3f7d5a' : '#4a4a58';
  ctx.fillRect(848, 196, 132, 184);
  ctx.strokeStyle = '#c9c9b8'; ctx.lineWidth = 3;
  for (let i = 0; i < 5; i++) { ctx.beginPath(); ctx.moveTo(862 + i * 26, 196); ctx.lineTo(862 + i * 26, 380); ctx.stroke(); }
  ctx.beginPath(); ctx.moveTo(848, 250); ctx.lineTo(980, 250); ctx.moveTo(848, 320); ctx.lineTo(980, 320); ctx.stroke();
  if (!state.solved.gate) {
    ctx.fillStyle = '#d9b45b'; ctx.fillRect(904, 268, 20, 26);
    ctx.beginPath(); ctx.arc(914, 264, 10, 0, Math.PI * 2); ctx.stroke();
  }
  ctx.fillStyle = '#ffe9a8'; ctx.font = 'bold 12px system-ui, sans-serif'; ctx.textAlign = 'center';
  ctx.fillText(state.solved.gate ? 'CANAL STEPS ↓' : 'LOCKED GATE', 914, 402);
  // Ada, standing at her stall.
  drawAda(ctx, 438, 288, 1.05, 'right');
  ctx.fillStyle = 'rgba(255,233,168,0.9)'; ctx.font = 'bold 13px system-ui, sans-serif'; ctx.textAlign = 'center';
  ctx.fillText('ADA', 438, 404);
  // Checklist board, right edge.
  panel(ctx, 1000, 60, 264, 376, 'rgba(20,26,44,0.92)');
  ctx.fillStyle = '#ffd94d'; ctx.font = 'bold 15px system-ui, sans-serif'; ctx.textAlign = 'left';
  ctx.fillText('TONIGHT’S LIST', 1018, 88);
}
