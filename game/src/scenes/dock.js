// Scene 2 — Canal Dock: Captain Brine, his dark tide-lantern, the
// fishing net, the boat, the gulls and the lighthouse steps.
import { drawAda, drawBrine, drawWater, panel, roundRect, starSky } from '../paint.js';

export function hotspots(state) {
  return [
    { id: 'brine', x: 108, y: 138, w: 176, h: 248, label: 'Captain Brine', verb: 'TALK' },
    { id: 'tidelantern', x: 306, y: 196, w: 96, h: 118, label: state.solved.lantern ? 'Lit tide-lantern' : "Brine's tide-lantern", verb: 'USE' },
    { id: 'net', x: 448, y: 276, w: 168, h: 96, label: 'Fishing net', verb: 'TAKE' },
    { id: 'boat', x: 648, y: 246, w: 224, h: 116, label: "Brine's boat", verb: 'LOOK' },
    { id: 'gulls', x: 696, y: 104, w: 140, h: 64, label: 'Gulls', verb: 'TAKE' },
    { id: 'steps', x: 892, y: 132, w: 104, h: 248, label: 'Lighthouse steps', verb: 'USE' },
    { id: 'back', x: 24, y: 398, w: 150, h: 44, label: 'Back to the stall', verb: 'USE' },
  ];
}

export function paintScene(ctx, state) {
  starSky(ctx, 1280, 452, 4242);
  drawWater(ctx, 330, 1280, 122, 31);
  // Wooden dock planks.
  ctx.fillStyle = '#6e5334'; ctx.fillRect(0, 300, 1280, 152);
  ctx.fillStyle = '#5a442c';
  for (let x = 0; x < 1280; x += 86) ctx.fillRect(x, 300, 4, 152);
  ctx.fillStyle = '#4a3826'; ctx.fillRect(0, 300, 1280, 8);
  // Mooring posts and rope.
  ctx.fillStyle = '#4a3220'; ctx.fillRect(340, 250, 16, 90); ctx.fillRect(900, 250, 16, 90);
  ctx.strokeStyle = '#c9b98a'; ctx.lineWidth = 3;
  ctx.beginPath(); ctx.moveTo(348, 268); ctx.quadraticCurveTo(620, 310, 908, 268); ctx.stroke();
  // Captain Brine.
  drawBrine(ctx, 196, 252, 1.05);
  ctx.fillStyle = '#ffe9a8'; ctx.font = 'bold 13px system-ui, sans-serif'; ctx.textAlign = 'center';
  ctx.fillText('CAPTAIN BRINE', 196, 388);
  // Tide-lantern on its post: dark, or warm when relit.
  ctx.fillStyle = '#4a3220'; ctx.fillRect(348, 240, 10, 80);
  ctx.fillStyle = state.solved.lantern ? '#ffd94d' : '#3a3a44';
  roundRect(ctx, 326, 196, 54, 52, 6); ctx.fill();
  if (state.solved.lantern) {
    // Soft radial glow, fading out instead of a flat solid disc.
    const glow = ctx.createRadialGradient(353, 222, 8, 353, 222, 54);
    glow.addColorStop(0, 'rgba(255,217,77,0.55)');
    glow.addColorStop(0.5, 'rgba(255,217,77,0.22)');
    glow.addColorStop(1, 'rgba(255,217,77,0)');
    ctx.fillStyle = glow;
    ctx.beginPath(); ctx.arc(353, 222, 54, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#fff3b0'; ctx.fillRect(336, 208, 34, 28);
  } else {
    ctx.fillStyle = '#8a8a9a'; ctx.fillRect(336, 208, 34, 28);
  }
  ctx.fillStyle = '#ffe9a8'; ctx.font = '12px system-ui, sans-serif'; ctx.textAlign = 'center';
  ctx.fillText(state.solved.lantern ? 'LIT ✓' : 'DARK', 353, 268);
  // Fishing net with a glinting crystal.
  ctx.strokeStyle = '#c9b98a'; ctx.lineWidth = 2;
  for (let i = 0; i < 6; i++) { ctx.beginPath(); ctx.moveTo(448 + i * 32, 276); ctx.lineTo(448 + i * 32, 372); ctx.stroke(); }
  for (let i = 0; i < 4; i++) { ctx.beginPath(); ctx.moveTo(448, 276 + i * 32); ctx.lineTo(616, 276 + i * 32); ctx.stroke(); }
  if (!state.found.crystal) {
    ctx.fillStyle = '#ffd94d';
    ctx.beginPath(); ctx.moveTo(532, 300); ctx.lineTo(546, 322); ctx.lineTo(538, 348); ctx.lineTo(526, 348); ctx.lineTo(518, 322); ctx.closePath(); ctx.fill();
    ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.arc(532, 318, 4, 0, Math.PI * 2); ctx.fill();
  }
  if (!state.found.crystal) {
    ctx.fillStyle = '#ffe9a8'; ctx.font = '12px system-ui, sans-serif'; ctx.textAlign = 'center';
    ctx.fillText('something glints in the net', 560, 392);
  }
  // Boat.
  ctx.fillStyle = '#7a3b2e';
  ctx.beginPath(); ctx.moveTo(648, 280); ctx.lineTo(872, 280); ctx.lineTo(840, 352); ctx.lineTo(680, 352); ctx.closePath(); ctx.fill();
  ctx.fillStyle = '#5a2a20'; ctx.fillRect(740, 232, 10, 52);
  ctx.fillStyle = '#f2e3c8';
  ctx.beginPath(); ctx.moveTo(750, 236); ctx.lineTo(750, 280); ctx.lineTo(812, 280); ctx.closePath(); ctx.fill();
  ctx.fillStyle = '#ffe9a8'; ctx.font = '12px system-ui, sans-serif'; ctx.textAlign = 'center';
  ctx.fillText("Brine's boat, the SALT GULL", 760, 372);
  // Gulls.
  ctx.strokeStyle = '#eef0ea'; ctx.lineWidth = 3; ctx.lineCap = 'round';
  const gull = (x, y, s) => { ctx.beginPath(); ctx.moveTo(x - 18 * s, y); ctx.quadraticCurveTo(x - 6 * s, y - 10 * s, x, y); ctx.quadraticCurveTo(x + 6 * s, y - 10 * s, x + 18 * s, y); ctx.stroke(); };
  gull(720, 122, 1); gull(772, 140, 0.8); gull(812, 116, 0.7);
  if (!state.found.feather) {
    ctx.fillStyle = '#f2f2ea';
    ctx.beginPath(); ctx.ellipse(760, 158, 12, 5, 0.5, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#ffe9a8'; ctx.font = '12px system-ui, sans-serif'; ctx.textAlign = 'center';
    ctx.fillText('a dropped feather', 766, 178);
  }
  // Lighthouse steps, rising right.
  ctx.fillStyle = '#8a8a9a';
  for (let i = 0; i < 6; i++) ctx.fillRect(892 + i * 6, 356 - i * 38, 104 - i * 8, 38);
  // Back sign.
  panel(ctx, 24, 398, 150, 44, 'rgba(20,26,44,0.92)');
  ctx.fillStyle = '#ffe9a8'; ctx.font = 'bold 13px system-ui, sans-serif'; ctx.textAlign = 'center';
  ctx.fillText('← BACK TO STALL', 99, 426);
  // Ada.
  drawAda(ctx, 448, 288, 1.0, 'right');
  ctx.fillStyle = 'rgba(255,233,168,0.9)'; ctx.font = 'bold 13px system-ui, sans-serif'; ctx.textAlign = 'center';
  ctx.fillText('ADA', 448, 404);
  // Checklist board.
  panel(ctx, 1000, 60, 264, 376, 'rgba(20,26,44,0.92)');
  ctx.fillStyle = '#ffd94d'; ctx.font = 'bold 15px system-ui, sans-serif'; ctx.textAlign = 'left';
  ctx.fillText('TONIGHT’S LIST', 1018, 88);
  // Steps label, drawn after the checklist board and centred clear of
  // it, so the arrow is never clipped under the board's edge.
  ctx.fillStyle = '#ffd94d'; ctx.font = 'bold 13px system-ui, sans-serif'; ctx.textAlign = 'center';
  ctx.fillText('LIGHTHOUSE ↑', 872, 116);
}
