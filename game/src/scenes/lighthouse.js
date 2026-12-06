// Scene 3 — Lighthouse Steps: the tower and lamp, the old chest, the
// chart table, the telescope and the way back down to the dock.
import { drawAda, drawWater, panel, roundRect, starSky } from '../paint.js';

export function hotspots(state) {
  return [
    { id: 'lamp', x: 656, y: 56, w: 108, h: 96, label: state.solved.lamp ? 'Burning lamp' : 'Lighthouse lamp', verb: 'USE' },
    { id: 'tower', x: 620, y: 152, w: 180, h: 190, label: 'Lighthouse tower', verb: 'LOOK' },
    { id: 'chest', x: 116, y: 296, w: 136, h: 88, label: 'Old chest', verb: 'TAKE' },
    { id: 'charttable', x: 296, y: 276, w: 156, h: 96, label: 'Chart table', verb: 'LOOK' },
    { id: 'telescope', x: 476, y: 176, w: 88, h: 112, label: 'Telescope', verb: 'LOOK' },
    { id: 'down', x: 856, y: 248, w: 128, h: 152, label: 'Steps down to dock', verb: 'USE' },
  ];
}

export function paintScene(ctx, state) {
  starSky(ctx, 1280, 452, 987);
  drawWater(ctx, 396, 1280, 56, 55);
  // Rocky ground.
  ctx.fillStyle = '#3d4450'; ctx.fillRect(0, 330, 1280, 122);
  ctx.fillStyle = '#4a525e';
  ctx.beginPath(); ctx.moveTo(0, 360); ctx.lineTo(300, 340); ctx.lineTo(700, 352); ctx.lineTo(1280, 338); ctx.lineTo(1280, 452); ctx.lineTo(0, 452); ctx.closePath(); ctx.fill();
  // Lighthouse tower, striped, with the lamp room on top.
  ctx.fillStyle = '#e8e0c8'; ctx.fillRect(620, 152, 180, 190);
  ctx.fillStyle = '#c94f43';
  ctx.fillRect(620, 200, 180, 34); ctx.fillRect(620, 268, 180, 34);
  ctx.fillStyle = '#3a3a44'; ctx.fillRect(610, 136, 200, 20);
  // Lamp room: dark glass, or a dawn beam when lit.
  if (state.solved.lamp) {
    ctx.fillStyle = 'rgba(255,217,77,0.35)';
    ctx.beginPath(); ctx.moveTo(710, 100); ctx.lineTo(300, 40); ctx.lineTo(300, 150); ctx.closePath(); ctx.fill();
    ctx.beginPath(); ctx.moveTo(710, 100); ctx.lineTo(1150, 52); ctx.lineTo(1150, 140); ctx.closePath(); ctx.fill();
  }
  ctx.fillStyle = state.solved.lamp ? '#fff3b0' : '#2c3440';
  roundRect(ctx, 656, 56, 108, 84, 8); ctx.fill();
  ctx.strokeStyle = '#8a8a9a'; ctx.lineWidth = 3; ctx.stroke();
  ctx.fillStyle = state.solved.stormGlass ? '#7fd4d8' : '#5b7fa6';
  ctx.fillRect(668, 68, 84, 12);
  // Dark label plate so the lamp status stays legible under the focus ellipse.
  ctx.fillStyle = 'rgba(10,14,30,0.88)'; ctx.fillRect(640, 147, 140, 21);
  ctx.fillStyle = '#ffe9a8'; ctx.font = 'bold 12px system-ui, sans-serif'; ctx.textAlign = 'center';
  ctx.fillText(state.solved.lamp ? 'BURNING ✓' : state.solved.stormGlass ? 'STORM GLASS SET' : 'DARK LAMP', 710, 162);
  // Door.
  ctx.fillStyle = '#4a3220'; ctx.fillRect(688, 282, 44, 60);
  ctx.fillStyle = '#ffd94d'; ctx.beginPath(); ctx.arc(724, 312, 3, 0, Math.PI * 2); ctx.fill();
  // Old chest.
  ctx.fillStyle = '#8a6a42'; ctx.fillRect(116, 296, 136, 88);
  ctx.fillStyle = '#6e5334'; ctx.fillRect(116, 296, 136, 14);
  ctx.fillStyle = '#d9b45b'; ctx.fillRect(176, 320, 16, 20);
  if (state.solved.stormGlass === false && !state.found.storm) {
    ctx.fillStyle = '#5b7fa6'; ctx.beginPath(); ctx.arc(184, 292, 9, 0, Math.PI * 2); ctx.fill();
  }
  ctx.fillStyle = '#ffe9a8'; ctx.font = '12px system-ui, sans-serif'; ctx.textAlign = 'center';
  ctx.fillText(state.found.storm ? 'chest — empty' : 'old chest', 184, 404);
  // Chart table with the tide chart pinned under a stone.
  ctx.fillStyle = '#6e5334'; ctx.fillRect(296, 300, 156, 12); ctx.fillRect(306, 312, 10, 56); ctx.fillRect(432, 312, 10, 56);
  ctx.fillStyle = '#f2e8c8'; ctx.save(); ctx.translate(312, 282); ctx.rotate(0.03); ctx.fillRect(0, 0, 120, 44); ctx.restore();
  ctx.strokeStyle = '#5b7fa6'; ctx.lineWidth = 2;
  ctx.beginPath(); ctx.moveTo(322, 306); ctx.quadraticCurveTo(372, 322, 420, 292); ctx.stroke();
  ctx.fillStyle = '#333'; ctx.font = '11px system-ui, sans-serif'; ctx.textAlign = 'left';
  ctx.fillText('storm first,', 322, 296); ctx.fillText('then dawn', 322, 310);
  ctx.fillStyle = '#ffe9a8'; ctx.font = '12px system-ui, sans-serif'; ctx.textAlign = 'center';
  ctx.fillText('chart table — read it', 348, 392);
  // Telescope on its tripod.
  ctx.strokeStyle = '#4a3220'; ctx.lineWidth = 5;
  ctx.beginPath(); ctx.moveTo(520, 288); ctx.lineTo(500, 240); ctx.moveTo(520, 288); ctx.lineTo(540, 240); ctx.stroke();
  ctx.fillStyle = '#8a6a2a'; ctx.save(); ctx.translate(520, 210); ctx.rotate(-0.35);
  roundRect(ctx, -50, -14, 100, 28, 14); ctx.fill(); ctx.restore();
  ctx.fillStyle = '#7fd4d8'; ctx.beginPath(); ctx.arc(566, 192, 10, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#ffe9a8'; ctx.font = '12px system-ui, sans-serif'; ctx.textAlign = 'center';
  ctx.fillText('telescope', 520, 308);
  // Steps down.
  ctx.fillStyle = '#8a8a9a';
  for (let i = 0; i < 5; i++) ctx.fillRect(856 + i * 4, 356 - i * 30, 128 - i * 6, 30);
  ctx.fillStyle = '#ffd94d'; ctx.font = 'bold 13px system-ui, sans-serif'; ctx.textAlign = 'center';
  ctx.fillText('DOWN TO DOCK ↓', 880, 240);
  // Ada.
  drawAda(ctx, 448, 288, 1.0, 'right');
  ctx.fillStyle = 'rgba(255,233,168,0.9)'; ctx.font = 'bold 13px system-ui, sans-serif'; ctx.textAlign = 'center';
  ctx.fillText('ADA', 448, 404);
  // Checklist board.
  panel(ctx, 1000, 60, 264, 376, 'rgba(20,26,44,0.92)');
  ctx.fillStyle = '#ffd94d'; ctx.font = 'bold 15px system-ui, sans-serif'; ctx.textAlign = 'left';
  ctx.fillText('TONIGHT’S LIST', 1018, 88);
}
