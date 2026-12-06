// Shared canvas-painting helpers: panels, stars, the two characters and
// the small pictured objects used in the inventory strip and the scenes.
// All art is drawn in code; no image files are loaded.
import { ITEMS } from './config.js';

export function roundRect(ctx, x, y, w, h, r) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}

export function panel(ctx, x, y, w, h, fill, stroke) {
  ctx.fillStyle = fill;
  roundRect(ctx, x, y, w, h, 12);
  ctx.fill();
  ctx.strokeStyle = stroke || 'rgba(255,235,180,0.35)';
  ctx.lineWidth = 2;
  ctx.stroke();
}

// Deterministic stars from a seed hash, so every render matches.
export function starSky(ctx, w, h, seed) {
  const grad = ctx.createLinearGradient(0, 0, 0, h);
  grad.addColorStop(0, '#0b1026');
  grad.addColorStop(0.6, '#1b2a52');
  grad.addColorStop(1, '#2c4a6e');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, w, h);
  let s = seed;
  const rand = () => { s = (s * 1103515245 + 12345) % 2147483648; return s / 2147483648; };
  for (let i = 0; i < 90; i++) {
    const x = rand() * w, y = rand() * h * 0.55, r = rand() * 1.6 + 0.4;
    ctx.fillStyle = `rgba(255,255,230,${0.35 + rand() * 0.55})`;
    ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); ctx.fill();
  }
  // Moon with a soft halo.
  ctx.fillStyle = 'rgba(255,244,200,0.18)';
  ctx.beginPath(); ctx.arc(w - 130, 78, 52, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#fdf3c8';
  ctx.beginPath(); ctx.arc(w - 130, 78, 32, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = 'rgba(180,170,130,0.5)';
  ctx.beginPath(); ctx.arc(w - 142, 70, 7, 0, Math.PI * 2); ctx.fill();
  ctx.beginPath(); ctx.arc(w - 118, 88, 5, 0, Math.PI * 2); ctx.fill();
}

export function drawWater(ctx, y, w, h, seed) {
  const grad = ctx.createLinearGradient(0, y, 0, y + h);
  grad.addColorStop(0, '#16324a');
  grad.addColorStop(1, '#0a1c2c');
  ctx.fillStyle = grad;
  ctx.fillRect(0, y, w, h);
  ctx.strokeStyle = 'rgba(150,210,235,0.35)';
  ctx.lineWidth = 2;
  let s = seed;
  for (let i = 0; i < 14; i++) {
    s = (s * 1103515245 + 12345) % 2147483648;
    const yy = y + 8 + (s % Math.max(1, h - 16));
    const xx = (s * 7) % w;
    ctx.beginPath(); ctx.moveTo(xx, yy); ctx.lineTo(xx + 46, yy); ctx.stroke();
  }
}

// Ada: teal hooded cloak, amber satchel, silhouette reads at a glance.
export function drawAda(ctx, x, y, scale, facing) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(facing === 'left' ? -scale : scale, scale);
  ctx.fillStyle = 'rgba(0,0,0,0.35)';
  ctx.beginPath(); ctx.ellipse(4, 96, 34, 8, 0, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#2e7d7a'; // cloak
  ctx.beginPath();
  ctx.moveTo(0, 18); ctx.quadraticCurveTo(-30, 46, -26, 96); ctx.lineTo(26, 96);
  ctx.quadraticCurveTo(30, 46, 0, 18); ctx.fill();
  ctx.fillStyle = '#1f5a58';
  ctx.beginPath(); ctx.moveTo(0, 18); ctx.quadraticCurveTo(-12, 50, -10, 96); ctx.lineTo(10, 96); ctx.quadraticCurveTo(12, 50, 0, 18); ctx.fill();
  ctx.fillStyle = '#f2c9a0'; // face
  ctx.beginPath(); ctx.arc(2, 6, 13, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#2e7d7a'; // hood
  ctx.beginPath(); ctx.arc(0, -2, 17, Math.PI * 0.95, Math.PI * 2.05); ctx.fill();
  ctx.fillStyle = '#ffd94d';
  ctx.beginPath(); ctx.arc(0, -18, 5, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#e8a33d'; // satchel
  roundRect(ctx, 14, 52, 16, 20, 4); ctx.fill();
  ctx.fillStyle = '#7a4a1e';
  ctx.fillRect(16, 48, 12, 5);
  ctx.restore();
}

// Captain Brine: broad coat, white beard, captain's cap, lantern in hand.
export function drawBrine(ctx, x, y, scale) {
  ctx.save();
  ctx.translate(x, y); ctx.scale(scale, scale);
  ctx.fillStyle = 'rgba(0,0,0,0.35)';
  ctx.beginPath(); ctx.ellipse(4, 118, 44, 9, 0, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#3a4a6b'; // coat
  ctx.beginPath();
  ctx.moveTo(0, 30); ctx.quadraticCurveTo(-40, 62, -36, 118); ctx.lineTo(36, 118);
  ctx.quadraticCurveTo(40, 62, 0, 30); ctx.fill();
  ctx.fillStyle = '#2c3850';
  ctx.fillRect(-6, 30, 12, 88);
  ctx.fillStyle = '#f2c9a0';
  ctx.beginPath(); ctx.arc(0, 14, 16, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#eef0ea'; // beard
  ctx.beginPath(); ctx.moveTo(-14, 16); ctx.quadraticCurveTo(0, 52, 14, 16); ctx.quadraticCurveTo(0, 28, -14, 16); ctx.fill();
  ctx.fillStyle = '#24304a'; // cap
  ctx.beginPath(); ctx.arc(0, 2, 17, Math.PI, 0); ctx.fill();
  ctx.fillRect(-19, 0, 38, 6);
  ctx.fillStyle = '#ffd94d';
  ctx.fillRect(-4, -8, 8, 6);
  ctx.fillStyle = '#8a6a2a'; // lantern handle + lamp
  ctx.fillRect(34, 52, 4, 22);
  ctx.fillStyle = '#f5c04a';
  roundRect(ctx, 28, 72, 18, 24, 4); ctx.fill();
  ctx.fillStyle = '#fff3b0';
  ctx.fillRect(32, 77, 10, 14);
  ctx.restore();
}

// One pictured inventory object, drawn small, by item id.
export function drawItemIcon(ctx, id, x, y, s) {
  const c = ITEMS[id];
  ctx.save();
  ctx.translate(x, y);
  ctx.fillStyle = 'rgba(0,0,0,0.25)';
  ctx.beginPath(); ctx.ellipse(0, s * 0.42, s * 0.42, s * 0.14, 0, 0, Math.PI * 2); ctx.fill();
  if (id === 'lantern-oil') {
    ctx.fillStyle = '#8a6a2a'; roundRect(ctx, -s * 0.22, -s * 0.3, s * 0.44, s * 0.72, 4); ctx.fill();
    ctx.fillStyle = c.color; roundRect(ctx, -s * 0.16, -s * 0.08, s * 0.32, s * 0.44, 3); ctx.fill();
    ctx.fillStyle = '#5b4a22'; ctx.fillRect(-s * 0.08, -s * 0.44, s * 0.16, s * 0.16);
  } else if (id === 'empty-bottle' || id === 'storm-bottle' || id === 'bottled-sunlight') {
    ctx.fillStyle = c.color;
    ctx.beginPath(); ctx.moveTo(-s * 0.1, -s * 0.42); ctx.lineTo(s * 0.1, -s * 0.42); ctx.lineTo(s * 0.14, -s * 0.2);
    ctx.quadraticCurveTo(s * 0.3, 0, s * 0.24, s * 0.3); ctx.lineTo(-s * 0.24, s * 0.3);
    ctx.quadraticCurveTo(-s * 0.3, 0, -s * 0.14, -s * 0.2); ctx.closePath(); ctx.fill();
    ctx.fillStyle = 'rgba(255,255,255,0.55)'; ctx.fillRect(-s * 0.16, -s * 0.05, s * 0.07, s * 0.28);
    ctx.fillStyle = '#8a6a2a'; ctx.fillRect(-s * 0.1, -s * 0.5, s * 0.2, s * 0.1);
    if (id === 'storm-bottle') { ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.moveTo(0, -s * 0.05); ctx.lineTo(-s * 0.08, s * 0.12); ctx.lineTo(0, s * 0.12); ctx.lineTo(-s * 0.02, s * 0.28); ctx.fill(); }
    if (id === 'bottled-sunlight') { ctx.fillStyle = '#fffbe0'; ctx.beginPath(); ctx.arc(0, s * 0.08, s * 0.12, 0, Math.PI * 2); ctx.fill(); }
  } else if (id === 'brass-key') {
    ctx.strokeStyle = c.color; ctx.lineWidth = s * 0.12; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.arc(-s * 0.16, -s * 0.18, s * 0.16, 0, Math.PI * 2); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(-s * 0.04, -s * 0.06); ctx.lineTo(s * 0.24, s * 0.32); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(s * 0.12, s * 0.16); ctx.lineTo(s * 0.26, s * 0.1); ctx.moveTo(s * 0.18, s * 0.24); ctx.lineTo(s * 0.3, s * 0.2); ctx.stroke();
  } else if (id === 'tide-chart') {
    ctx.fillStyle = c.color; roundRect(ctx, -s * 0.34, -s * 0.4, s * 0.68, s * 0.8, 3); ctx.fill();
    ctx.strokeStyle = '#5b7fa6'; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(-s * 0.24, -s * 0.1); ctx.quadraticCurveTo(0, s * 0.14, s * 0.24, -s * 0.18); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(-s * 0.24, s * 0.2); ctx.lineTo(s * 0.24, s * 0.2); ctx.stroke();
  } else if (id === 'gull-feather') {
    ctx.strokeStyle = '#c9c9b8'; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(-s * 0.3, s * 0.35); ctx.quadraticCurveTo(0, -s * 0.2, s * 0.28, -s * 0.42); ctx.stroke();
    ctx.fillStyle = c.color;
    ctx.beginPath(); ctx.ellipse(s * 0.02, -s * 0.05, s * 0.13, s * 0.36, 0.5, 0, Math.PI * 2); ctx.fill();
  } else if (id === 'sun-crystal') {
    ctx.fillStyle = c.color;
    ctx.beginPath(); ctx.moveTo(0, -s * 0.46); ctx.lineTo(s * 0.22, -s * 0.08); ctx.lineTo(s * 0.1, s * 0.4); ctx.lineTo(-s * 0.1, s * 0.4); ctx.lineTo(-s * 0.22, -s * 0.08); ctx.closePath(); ctx.fill();
    ctx.fillStyle = 'rgba(255,255,255,0.6)'; ctx.beginPath(); ctx.moveTo(0, -s * 0.46); ctx.lineTo(s * 0.1, -s * 0.08); ctx.lineTo(-s * 0.1, -s * 0.08); ctx.closePath(); ctx.fill();
  }
  ctx.restore();
}

export function drawBottleRow(ctx, x, y, count, lit) {
  for (let i = 0; i < count; i++) {
    const bx = x + i * 30;
    ctx.fillStyle = i < lit ? '#7fd4d8' : '#3d5a74';
    ctx.beginPath();
    ctx.moveTo(bx - 6, y - 18); ctx.lineTo(bx + 6, y - 18); ctx.lineTo(bx + 8, y - 8);
    ctx.quadraticCurveTo(bx + 10, y + 10, bx + 6, y + 16); ctx.lineTo(bx - 6, y + 16);
    ctx.quadraticCurveTo(bx - 10, y + 10, bx - 8, y - 8); ctx.closePath(); ctx.fill();
    ctx.fillStyle = 'rgba(255,255,255,0.5)'; ctx.fillRect(bx - 5, y - 4, 3, 14);
  }
}
