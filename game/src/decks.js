// The three deck scans of Starforge Station, painted from code on canvas.
// draw(ctx, alt) paints one scan; alt(id) is true only in the duplicated
// scan, where each of the ten glitches changes exactly one detail.

import {
  W, H, rr, fillRR, circle, ring, ellipse, line, poly, gradient, glow,
  star, sparkle, starfield, text, leaf, flower,
} from './paint.js';

/* ================= Deck 1 · Docking Bay ================= */

function drawDockingBay(ctx, alt) {
  // Bay wall and floor
  ctx.fillStyle = gradient(ctx, 0, 0, 0, H, [[0, '#173a5e'], [0.72, '#10294a'], [1, '#0a1c36']]);
  ctx.fillRect(0, 0, W, H);
  for (let x = 0; x <= W; x += 65) line(ctx, x, 0, x, 312, 'rgba(120,180,255,.13)', 2);
  line(ctx, 0, 312, W, 312, 'rgba(120,180,255,.25)', 2);
  ctx.fillStyle = gradient(ctx, 0, 312, 0, H, [[0, '#274b73'], [1, '#162f4d']]);
  ctx.fillRect(0, 312, W, H - 312);
  for (let i = 0; i < 9; i++) {
    poly(ctx, [[i * 62, 390], [i * 62 + 30, 390], [i * 62 + 52, 356], [i * 62 + 22, 356]],
      i % 2 ? 'rgba(255,183,77,.5)' : 'rgba(10,20,40,.45)');
  }
  ellipse(ctx, 260, 336, 240, 16, 'rgba(0,0,0,.22)');

  // Great window onto space, ringed planet outside
  fillRR(ctx, 24, 26, 196, 158, 26, '#081426');
  ctx.save();
  rr(ctx, 24, 26, 196, 158, 26); ctx.clip();
  ctx.fillStyle = gradient(ctx, 0, 26, 0, 184, [[0, '#0b1030'], [1, '#1d2a63']]);
  ctx.fillRect(24, 26, 196, 158);
  starfield(ctx, 41, 70, 28, 30, 216, 180);
  glow(ctx, 92, 102, 62, 'rgba(255,150,70,.35)');
  circle(ctx, 92, 102, 36, '#ff9a4d');
  ellipse(ctx, 92, 92, 36, 10, '#ffb877');
  ellipse(ctx, 84, 114, 30, 8, '#f27f3a');
  circle(ctx, 78, 96, 7, '#e86f2e'); circle(ctx, 106, 118, 5, '#e86f2e');
  if (!alt('planet-ring')) {
    ctx.strokeStyle = '#ffd76e'; ctx.lineWidth = 6;
    ctx.beginPath(); ctx.ellipse(92, 106, 56, 15, -0.32, 0, Math.PI * 2); ctx.stroke();
    ctx.strokeStyle = 'rgba(255,240,200,.8)'; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.ellipse(92, 106, 63, 18, -0.32, 0, Math.PI * 2); ctx.stroke();
  }
  circle(ctx, 178, 62, 13, '#cfe3ff');
  circle(ctx, 173, 58, 3.4, '#a9c2e8'); circle(ctx, 183, 67, 2.6, '#a9c2e8');
  sparkle(ctx, 196, 140, 9, '#fff3c4');
  ctx.restore();
  ctx.strokeStyle = '#5f87b8'; ctx.lineWidth = 5;
  rr(ctx, 24, 26, 196, 158, 26); ctx.stroke();
  line(ctx, 122, 28, 122, 182, 'rgba(120,180,255,.35)', 3);

  // Bay sign
  fillRR(ctx, 248, 30, 104, 40, 10, '#0d213f');
  ctx.strokeStyle = '#ffb84d'; ctx.lineWidth = 2.5;
  rr(ctx, 248, 30, 104, 40, 10); ctx.stroke();
  text(ctx, alt('bay-sign') ? 'BAY 1' : 'BAY 7', 300, 51, 25, '#ffd76e');
  circle(ctx, 258, 40, 3, '#37e0a0'); circle(ctx, 342, 40, 3, '#ff8ae2');

  // Hanging work lamp
  line(ctx, 452, 0, 452, 34, '#8fb4dd', 3);
  poly(ctx, [[430, 58], [474, 58], [462, 34], [442, 34]], '#ffb84d');
  if (!alt('lamp')) {
    glow(ctx, 452, 74, 52, 'rgba(255,220,120,.55)');
    circle(ctx, 452, 60, 9, '#fff3c4');
  } else {
    circle(ctx, 452, 60, 9, '#5a6b84');
  }

  // Rocket on its pad
  ellipse(ctx, 382, 322, 78, 13, 'rgba(0,0,0,.35)');
  poly(ctx, [[340, 238], [306, 312], [344, 312]], '#e8506b');
  poly(ctx, [[424, 238], [458, 312], [420, 312]], '#e8506b');
  poly(ctx, [[382, 52], [424, 128], [424, 300], [340, 300], [340, 128]], '#eef3ff');
  poly(ctx, [[382, 52], [406, 96], [358, 96]], '#e8506b');
  ctx.fillStyle = gradient(ctx, 340, 0, 424, 0,
    [[0, 'rgba(90,120,190,.28)'], [0.45, 'rgba(255,255,255,0)'], [1, 'rgba(90,120,190,.3)']]);
  ctx.fillRect(340, 96, 84, 204);
  fillRR(ctx, 340, 196, 84, 22, 4, alt('rocket-stripe') ? '#37b6e0' : '#ffb84d');
  fillRR(ctx, 340, 268, 84, 14, 4, '#2b3a8f');
  // Porthole, with the ship's cat astronaut inside
  circle(ctx, 382, 152, 31, '#2b3a8f');
  circle(ctx, 382, 152, 25, '#bfe9ff');
  if (!alt('cat-pilot')) {
    circle(ctx, 382, 158, 14, '#ffcf9e');
    poly(ctx, [[370, 150], [372, 138], [380, 146]], '#ffcf9e');
    poly(ctx, [[394, 150], [392, 138], [384, 146]], '#ffcf9e');
    circle(ctx, 376, 156, 2.4, '#26304d'); circle(ctx, 388, 156, 2.4, '#26304d');
    ellipse(ctx, 382, 163, 3.4, 2.2, '#e87a8a');
    line(ctx, 366, 162, 374, 163, '#c98d5f', 1.4);
    line(ctx, 398, 162, 390, 163, '#c98d5f', 1.4);
  } else {
    starfield(ctx, 7, 12, 362, 132, 402, 172, 0.9);
  }
  ring(ctx, 382, 152, 28, '#ffd76e', 4);
  star(ctx, 382, 242, 13, '#e8506b');
  text(ctx, 'SF-9', 382, 292, 13, '#8fa0e8');
  // Exhaust wisps
  ellipse(ctx, 382, 316, 26, 8, 'rgba(200,225,255,.5)');
  ellipse(ctx, 360, 324, 18, 6, 'rgba(200,225,255,.35)');
  ellipse(ctx, 404, 324, 18, 6, 'rgba(200,225,255,.35)');

  // Fuel pump and gauge, hose snaking to the rocket
  fillRR(ctx, 248, 196, 52, 92, 10, '#2e7d8f');
  fillRR(ctx, 256, 206, 36, 30, 6, '#0d213f');
  circle(ctx, 274, 221, 12, '#eef3ff');
  const needle = alt('gauge') ? -0.5 : 0.85;
  line(ctx, 274, 221, 274 + Math.sin(needle) * 9, 221 - Math.cos(needle) * 9, '#e8506b', 2.6);
  circle(ctx, 274, 221, 2.4, '#26304d');
  fillRR(ctx, 258, 246, 32, 9, 4, '#37e0a0');
  fillRR(ctx, 258, 261, 32, 9, 4, '#ffd76e');
  circle(ctx, 266, 282, 5, '#ff8ae2'); circle(ctx, 282, 282, 5, '#37b6e0');
  ctx.strokeStyle = '#ffb84d'; ctx.lineWidth = 6; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(300, 262);
  ctx.quadraticCurveTo(330, 292, 344, 262); ctx.stroke();

  // Cargo crates, stencilled with a star
  const crate = (x, y, s, colour) => {
    fillRR(ctx, x, y, s, s, 6, colour);
    ctx.strokeStyle = 'rgba(0,0,0,.3)'; ctx.lineWidth = 3;
    rr(ctx, x + 4, y + 4, s - 8, s - 8, 4); ctx.stroke();
    line(ctx, x + 4, y + 4, x + s - 4, y + s - 4, 'rgba(0,0,0,.18)', 3);
    line(ctx, x + s - 4, y + 4, x + 4, y + s - 4, 'rgba(0,0,0,.18)', 3);
  };
  crate(34, 262, 62, '#c47b3a');
  crate(102, 272, 52, '#a8642f');
  crate(58, 208, 54, '#d98e46');
  if (!alt('crate-mark')) {
    star(ctx, 85, 235, 15, '#fff3c4');
  } else {
    circle(ctx, 85, 235, 13, '#fff3c4');
    circle(ctx, 92, 230, 11, '#d98e46');
  }
  text(ctx, 'O₂', 65, 293, 17, 'rgba(255,243,196,.9)');
  text(ctx, 'FRAGILE', 128, 298, 10, 'rgba(255,243,196,.85)');

  // Loader robot with a waving arm
  ellipse(ctx, 196, 330, 34, 8, 'rgba(0,0,0,.3)');
  fillRR(ctx, 172, 262, 48, 52, 14, '#37b6e0');
  fillRR(ctx, 180, 276, 32, 22, 6, '#0d213f');
  circle(ctx, 189, 287, 4, '#37e0a0'); circle(ctx, 203, 287, 4, '#37e0a0');
  line(ctx, 189, 294, 203, 294, '#37e0a0', 2.4);
  fillRR(ctx, 178, 238, 36, 28, 10, '#5cc8ec');
  circle(ctx, 189, 252, 4.6, '#0d213f'); circle(ctx, 203, 252, 4.6, '#0d213f');
  circle(ctx, 190.5, 250.5, 1.6, '#fff'); circle(ctx, 204.5, 250.5, 1.6, '#fff');
  line(ctx, 196, 238, 196, 222, '#8fb4dd', 3);
  circle(ctx, 196, 216, 8, alt('robot-antenna') ? '#37e0a0' : '#ff5d7d');
  circle(ctx, 193, 213, 2.6, 'rgba(255,255,255,.85)');
  line(ctx, 172, 276, 148, 252, '#2e7d8f', 9);
  circle(ctx, 146, 250, 8, '#ffd76e');
  line(ctx, 220, 276, 242, 296, '#2e7d8f', 9);
  circle(ctx, 244, 298, 8, '#ffd76e');
  fillRR(ctx, 180, 314, 13, 16, 5, '#2e7d8f');
  fillRR(ctx, 200, 314, 13, 16, 5, '#2e7d8f');
  star(ctx, 196, 306, 6, '#fff3c4');

  // Traffic cone (sometimes the scanner forgets it)
  if (!alt('cone')) {
    ellipse(ctx, 300, 344, 22, 6, 'rgba(0,0,0,.3)');
    poly(ctx, [[300, 300], [318, 342], [282, 342]], '#ff7a3a');
    poly(ctx, [[293, 320], [307, 320], [311, 331], [289, 331]], '#fff3e0');
    fillRR(ctx, 278, 340, 44, 7, 3, '#e85f24');
  }

  // Station cat in a tiny suit, supervising from the floor
  if (!alt('floor-cat')) {
    ellipse(ctx, 478, 352, 26, 7, 'rgba(0,0,0,.3)');
    ellipse(ctx, 478, 334, 17, 15, '#eef3ff');
    fillRR(ctx, 466, 326, 24, 16, 6, '#37b6e0');
    circle(ctx, 478, 312, 15, 'rgba(190,233,255,.85)');
    circle(ctx, 478, 314, 10, '#8a93b8');
    poly(ctx, [[469, 308], [470, 298], [477, 305]], '#8a93b8');
    poly(ctx, [[487, 308], [486, 298], [479, 305]], '#8a93b8');
    circle(ctx, 474, 313, 1.9, '#26304d'); circle(ctx, 482, 313, 1.9, '#26304d');
    ellipse(ctx, 478, 318, 2.6, 1.8, '#e87a8a');
    ctx.strokeStyle = '#8a93b8'; ctx.lineWidth = 5; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(493, 340);
    ctx.quadraticCurveTo(508, 330, 504, 314); ctx.stroke();
  }
}

/* ================= Deck 2 · Hydroponics Dome ================= */

function drawHydroponics(ctx, alt) {
  // Dawn sky inside the glass dome
  ctx.fillStyle = gradient(ctx, 0, 0, 0, H,
    [[0, '#2a2a72'], [0.42, '#7a4a9e'], [0.68, '#e87a8a'], [1, '#ffd9a0']]);
  ctx.fillRect(0, 0, W, H);
  starfield(ctx, 23, 46, 10, 8, 510, 150, 0.8);
  glow(ctx, 260, 250, 190, 'rgba(255,190,110,.4)');
  circle(ctx, 260, 252, 40, '#ffe9a8');
  // Dome ribs
  ctx.strokeStyle = 'rgba(220,240,255,.5)'; ctx.lineWidth = 4;
  for (const rx of [90, 170, 260, 350, 430]) {
    ctx.beginPath();
    ctx.ellipse(260, 330, rx, 322, 0, Math.PI, Math.PI * 2);
    ctx.stroke();
  }
  ctx.beginPath(); ctx.ellipse(260, 330, 256, 322, 0, Math.PI, Math.PI * 2);
  ctx.strokeStyle = 'rgba(220,240,255,.75)'; ctx.lineWidth = 6; ctx.stroke();
  for (const ry of [70, 140, 210]) {
    ctx.beginPath(); ctx.ellipse(260, ry + 120, 250 - ry * 0.55, 46, 0, Math.PI * 1.08, Math.PI * 1.92);
    ctx.strokeStyle = 'rgba(220,240,255,.32)'; ctx.lineWidth = 3; ctx.stroke();
  }
  // Distant hills and meadow floor
  ellipse(ctx, 90, 330, 190, 62, '#3f7d5a');
  ellipse(ctx, 440, 334, 190, 66, '#356e4f');
  ctx.fillStyle = gradient(ctx, 0, 308, 0, H, [[0, '#4c9a66'], [1, '#2c6b45']]);
  ctx.fillRect(0, 308, W, H - 308);
  ellipse(ctx, 260, 322, 270, 20, '#57a873');
  for (let i = 0; i < 26; i++) {
    const gx = 14 + ((i * 197) % 492);
    line(ctx, gx, 384 - (i % 5) * 9, gx + 3, 372 - (i % 5) * 9, '#6fce8f', 2.4);
  }

  // Garden sign
  fillRR(ctx, 196, 26, 128, 38, 10, 'rgba(13,40,34,.88)');
  ctx.strokeStyle = '#37e0a0'; ctx.lineWidth = 2.5;
  rr(ctx, 196, 26, 128, 38, 10); ctx.stroke();
  text(ctx, alt('garden-sign') ? 'CO₂ GARDEN' : 'O₂ GARDEN', 260, 46, 19, '#a8ffd9');
  line(ctx, 222, 64, 222, 84, '#2c6b45', 5);
  line(ctx, 298, 64, 298, 84, '#2c6b45', 5);

  // Hanging seed pod
  line(ctx, 118, 58, 118, 92, '#2c6b45', 3);
  leaf(ctx, 118, 66, 30, -0.5, '#57a873');
  leaf(ctx, 118, 66, 30, Math.PI + 0.5, '#4c9a66');
  ellipse(ctx, 118, 116, 17, 25, alt('seed-pod') ? '#37b6e0' : '#b45ae0');
  ellipse(ctx, 112, 108, 6, 12, 'rgba(255,255,255,.4)');
  sparkle(ctx, 140, 98, 7, '#fff3c4');

  // Butterfly (sometimes missing)
  if (!alt('butterfly')) {
    ellipse(ctx, 176, 108, 17, 11, '#ff8ae2', -0.6);
    ellipse(ctx, 208, 108, 17, 11, '#ff8ae2', 0.6);
    ellipse(ctx, 180, 126, 12, 8, '#ffb84d', 0.5);
    ellipse(ctx, 204, 126, 12, 8, '#ffb84d', -0.5);
    circle(ctx, 172, 104, 4, '#fff3c4'); circle(ctx, 212, 104, 4, '#fff3c4');
    ellipse(ctx, 192, 117, 4.5, 14, '#3a2a5e');
    line(ctx, 192, 104, 182, 90, '#3a2a5e', 2.2);
    line(ctx, 192, 104, 202, 90, '#3a2a5e', 2.2);
    circle(ctx, 182, 89, 3, '#ffd76e'); circle(ctx, 202, 89, 3, '#ffd76e');
  }

  // Bees around the hive box
  fillRR(ctx, 384, 66, 54, 62, 8, '#c47b3a');
  for (let i = 0; i < 4; i++) fillRR(ctx, 384, 78 + i * 14, 54, 5, 2, '#a8642f');
  ellipse(ctx, 411, 108, 11, 8, '#5e3a1a');
  const bee = (x, y) => {
    ellipse(ctx, x, y, 11, 8, '#ffd76e');
    line(ctx, x - 3, y - 7, x - 3, y + 7, '#3a2a1a', 4);
    line(ctx, x + 4, y - 7, x + 4, y + 7, '#3a2a1a', 4);
    ellipse(ctx, x - 2, y - 11, 8, 4.5, 'rgba(220,240,255,.85)', -0.5);
    circle(ctx, x + 10, y - 1, 1.8, '#3a2a1a');
  };
  bee(356, 92);
  if (!alt('second-bee')) bee(462, 84);
  bee(448, 140);

  // Giant bloom on the left
  ctx.strokeStyle = '#2c6b45'; ctx.lineWidth = 8; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(84, 330);
  ctx.quadraticCurveTo(74, 268, 86, 222); ctx.stroke();
  leaf(ctx, 80, 286, 44, -0.35, '#57a873');
  leaf(ctx, 79, 306, 38, Math.PI + 0.4, '#4c9a66');
  flower(ctx, 88, 196, 40, alt('big-bloom') ? '#5aa8ff' : '#ff6fae', '#ffe27a');
  flower(ctx, 44, 282, 15, '#ffb84d', '#fff3c4');
  flower(ctx, 132, 306, 13, '#b45ae0', '#ffe27a');
  flower(ctx, 160, 272, 11, '#ff8ae2', '#fff3c4');

  // Tomato trellis on the right
  line(ctx, 452, 330, 452, 196, '#7a4a26', 6);
  line(ctx, 500, 330, 500, 196, '#7a4a26', 6);
  line(ctx, 444, 212, 508, 212, '#7a4a26', 5);
  line(ctx, 444, 262, 508, 262, '#7a4a26', 5);
  ctx.strokeStyle = '#2c6b45'; ctx.lineWidth = 5;
  ctx.beginPath(); ctx.moveTo(476, 332);
  ctx.quadraticCurveTo(458, 280, 478, 238);
  ctx.quadraticCurveTo(494, 206, 476, 188); ctx.stroke();
  leaf(ctx, 466, 258, 36, -0.3, '#57a873');
  leaf(ctx, 484, 226, 34, Math.PI + 0.35, '#4c9a66');
  leaf(ctx, 470, 302, 32, -0.5, '#4c9a66');
  const tomato = (x, y) => {
    circle(ctx, x, y, 12, '#f0443a');
    circle(ctx, x - 4, y - 4, 3.6, 'rgba(255,255,255,.7)');
    star(ctx, x, y - 11, 6, '#2c6b45', 5);
  };
  tomato(458, 238); tomato(494, 252); tomato(470, 288);
  if (!alt('tomato')) tomato(496, 300);
  flower(ctx, 452, 196, 10, '#ffe27a', '#ffb84d');

  // Watering bot in the middle, spraying (or not)
  ellipse(ctx, 262, 344, 46, 9, 'rgba(0,0,0,.25)');
  fillRR(ctx, 236, 282, 54, 48, 16, '#e8b13a');
  fillRR(ctx, 246, 296, 34, 20, 6, '#0d2b22');
  circle(ctx, 256, 306, 3.8, '#37e0a0'); circle(ctx, 270, 306, 3.8, '#37e0a0');
  fillRR(ctx, 244, 256, 38, 30, 12, '#f2c14e');
  circle(ctx, 256, 271, 4.2, '#26304d'); circle(ctx, 270, 271, 4.2, '#26304d');
  circle(ctx, 257.5, 269.5, 1.5, '#fff'); circle(ctx, 271.5, 269.5, 1.5, '#fff');
  leaf(ctx, 263, 254, 22, -1.15, '#57a873');
  line(ctx, 236, 300, 206, 278, '#b8862a', 9);
  poly(ctx, [[206, 278], [190, 266], [198, 258], [214, 268]], '#37b6e0');
  line(ctx, 290, 300, 316, 322, '#b8862a', 9);
  circle(ctx, 318, 324, 8, '#ffd76e');
  circle(ctx, 248, 336, 10, '#3a2a5e'); circle(ctx, 278, 336, 10, '#3a2a5e');
  circle(ctx, 248, 336, 4, '#aab6e8'); circle(ctx, 278, 336, 4, '#aab6e8');
  if (!alt('sprinkler')) {
    ctx.strokeStyle = 'rgba(140,220,255,.85)'; ctx.lineWidth = 2.6; ctx.lineCap = 'round';
    for (let i = 0; i < 7; i++) {
      const a = Math.PI * (0.72 + i * 0.09);
      ctx.beginPath();
      ctx.moveTo(196, 262);
      ctx.quadraticCurveTo(196 + Math.cos(a) * 44, 262 + Math.sin(a) * 34 - 16,
        196 + Math.cos(a) * 74, 262 + Math.sin(a) * 62 + 26);
      ctx.stroke();
    }
    circle(ctx, 138, 306, 3, '#8cdcff'); circle(ctx, 152, 322, 2.6, '#8cdcff');
    circle(ctx, 168, 296, 2.4, '#8cdcff');
  }

  // Pond with a frog
  ellipse(ctx, 392, 356, 66, 20, '#2e7d9e');
  ellipse(ctx, 392, 352, 58, 16, '#46a8cc');
  ellipse(ctx, 362, 350, 16, 6, '#57a873');
  flower(ctx, 362, 344, 8, '#ff8ae2', '#ffe27a');
  ellipse(ctx, 428, 358, 13, 5, '#4c9a66');
  if (!alt('frog')) {
    ellipse(ctx, 398, 346, 13, 9, '#5fce62');
    circle(ctx, 391, 338, 5.5, '#5fce62'); circle(ctx, 405, 338, 5.5, '#5fce62');
    circle(ctx, 391, 337, 2.6, '#fff'); circle(ctx, 405, 337, 2.6, '#fff');
    circle(ctx, 391, 337, 1.4, '#26304d'); circle(ctx, 405, 337, 1.4, '#26304d');
    ctx.strokeStyle = '#2c6b45'; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.arc(398, 346, 6, 0.25, Math.PI - 0.25); ctx.stroke();
    circle(ctx, 387, 345, 2.6, 'rgba(255,138,226,.8)');
    circle(ctx, 409, 345, 2.6, 'rgba(255,138,226,.8)');
  }

  // Mushroom cluster, spotted or plain
  const mushroom = (x, y, s, spotted) => {
    fillRR(ctx, x - s * 0.22, y, s * 0.44, s * 0.62, 5, '#fff0d9');
    ctx.fillStyle = '#e8506b';
    ctx.beginPath(); ctx.arc(x, y + 2, s * 0.62, Math.PI, 0); ctx.fill();
    if (spotted) {
      circle(ctx, x - s * 0.3, y - s * 0.28, s * 0.13, '#fff0d9');
      circle(ctx, x + s * 0.18, y - s * 0.42, s * 0.16, '#fff0d9');
      circle(ctx, x + s * 0.4, y - s * 0.16, s * 0.1, '#fff0d9');
    }
  };
  mushroom(196, 344, 34, !alt('mushrooms'));
  mushroom(228, 356, 24, !alt('mushrooms'));
  mushroom(170, 358, 20, !alt('mushrooms'));

  // Potted sprouts and a watering can
  fillRR(ctx, 36, 338, 34, 28, 5, '#c47b3a');
  leaf(ctx, 53, 340, 30, -1.9, '#57a873');
  leaf(ctx, 53, 340, 30, -1.25, '#6fce8f');
  ellipse(ctx, 330, 362, 20, 13, alt('watering-can') ? '#ff8ae2' : '#37b6e0');
  line(ctx, 348, 356, 368, 344, alt('watering-can') ? '#e06bb8' : '#2e8fb8', 6);
  ctx.strokeStyle = alt('watering-can') ? '#e06bb8' : '#2e8fb8'; ctx.lineWidth = 5;
  ctx.beginPath(); ctx.arc(330, 352, 15, Math.PI, 0); ctx.stroke();
}

/* ================= Deck 3 · Command Bridge ================= */

function drawBridge(ctx, alt) {
  ctx.fillStyle = gradient(ctx, 0, 0, 0, H, [[0, '#1b1440'], [0.7, '#241a56'], [1, '#150f38']]);
  ctx.fillRect(0, 0, W, H);
  for (let x = 0; x <= W; x += 52) line(ctx, x, 0, x, H, 'rgba(160,140,255,.08)', 2);

  // Panoramic viewport
  fillRR(ctx, 22, 20, 476, 138, 30, '#070b26');
  ctx.save();
  rr(ctx, 22, 20, 476, 138, 30); ctx.clip();
  ctx.fillStyle = gradient(ctx, 0, 20, 0, 158, [[0, '#05071c'], [1, '#1d2a63']]);
  ctx.fillRect(22, 20, 476, 138);
  starfield(ctx, 97, 110, 26, 24, 494, 154);
  glow(ctx, 420, 92, 76, 'rgba(120,90,255,.4)');
  circle(ctx, 420, 92, 42, '#7a5ae0');
  ellipse(ctx, 420, 80, 42, 12, '#9778f0');
  ellipse(ctx, 410, 106, 34, 10, '#6547c4');
  circle(ctx, 402, 88, 8, '#5a3fb0'); circle(ctx, 438, 110, 6, '#5a3fb0');
  ctx.strokeStyle = 'rgba(200,180,255,.85)'; ctx.lineWidth = 5;
  ctx.beginPath(); ctx.ellipse(420, 98, 64, 16, -0.24, 0, Math.PI * 2); ctx.stroke();
  circle(ctx, 330, 52, 12, '#cfe3ff');
  circle(ctx, 326, 48, 3, '#a9c2e8');
  if (!alt('second-moon')) {
    circle(ctx, 478, 40, 8, '#ffe9a8');
    circle(ctx, 475, 37, 2, '#e0c078');
  }
  // Passing shuttle
  poly(ctx, [[96, 66], [132, 76], [96, 86], [106, 76]], '#eef3ff');
  poly(ctx, [[106, 76], [88, 60], [92, 76], [88, 92]], '#ff8ae2');
  circle(ctx, 116, 76, 4, '#37b6e0');
  line(ctx, 88, 76, 58, 76, 'rgba(140,220,255,.7)', 3);
  sparkle(ctx, 210, 48, 8, '#fff3c4');
  sparkle(ctx, 268, 118, 6, '#cfe3ff');
  ctx.restore();
  ctx.strokeStyle = '#6a5ac8'; ctx.lineWidth = 5;
  rr(ctx, 22, 20, 476, 138, 30); ctx.stroke();
  line(ctx, 180, 22, 180, 156, 'rgba(160,140,255,.4)', 4);
  line(ctx, 340, 22, 340, 156, 'rgba(160,140,255,.4)', 4);

  // Star-map panel (left wall)
  fillRR(ctx, 24, 178, 108, 96, 12, '#120d33');
  ctx.strokeStyle = 'rgba(140,220,255,.6)'; ctx.lineWidth = 2;
  rr(ctx, 24, 178, 108, 96, 12); ctx.stroke();
  text(ctx, 'STAR MAP', 78, 192, 11, '#8cdcff');
  const constellation = [[42, 248], [60, 224], [82, 236], [98, 212], [116, 226]];
  ctx.strokeStyle = 'rgba(140,220,255,.75)'; ctx.lineWidth = 2;
  ctx.beginPath();
  constellation.forEach(([x, y], i) => (i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)));
  ctx.stroke();
  for (const [x, y] of constellation) star(ctx, x, y, 5.5, '#ffe27a', 4);
  if (!alt('extra-star')) star(ctx, 52, 206, 6.5, '#ff8ae2', 4);
  circle(ctx, 112, 256, 4, '#37e0a0');

  // Wall clock showing ship time
  circle(ctx, 478, 196, 24, '#eef3ff');
  ring(ctx, 478, 196, 24, '#ffb84d', 4);
  for (let i = 0; i < 12; i++) {
    const a = (i * Math.PI) / 6;
    circle(ctx, 478 + Math.sin(a) * 18, 196 - Math.cos(a) * 18, 1.7, '#8fa0e8');
  }
  const hourA = alt('clock') ? 2.6 : 0.6;
  line(ctx, 478, 196, 478 + Math.sin(hourA) * 11, 196 - Math.cos(hourA) * 11, '#26304d', 3.6);
  line(ctx, 478, 196, 478 + Math.sin(2.2) * 16, 196 - Math.cos(2.2) * 16, '#26304d', 2.6);
  circle(ctx, 478, 196, 3, '#e8506b');

  // Hologram planet on its projector table
  ellipse(ctx, 260, 316, 92, 17, 'rgba(0,0,0,.35)');
  poly(ctx, [[196, 312], [324, 312], [306, 282], [214, 282]], '#2b2060');
  ellipse(ctx, 260, 282, 46, 10, '#3a2a7d');
  ellipse(ctx, 260, 280, 34, 7, '#8cdcff');
  poly(ctx, [[232, 276], [288, 276], [306, 196], [214, 196]],
    'rgba(110,200,255,.14)');
  glow(ctx, 260, 226, 74, 'rgba(90,200,255,.4)');
  circle(ctx, 260, 226, 44, alt('holo-planet') ? 'rgba(255,138,226,.82)' : 'rgba(70,190,240,.82)');
  ellipse(ctx, 244, 212, 20, 12, 'rgba(55,224,160,.75)', -0.4);
  ellipse(ctx, 278, 240, 16, 10, 'rgba(55,224,160,.7)', 0.3);
  ellipse(ctx, 262, 226, 10, 7, 'rgba(255,243,196,.8)');
  ctx.strokeStyle = 'rgba(220,245,255,.8)'; ctx.lineWidth = 2;
  ctx.beginPath(); ctx.ellipse(260, 226, 44, 15, 0, 0, Math.PI * 2); ctx.stroke();
  ctx.beginPath(); ctx.ellipse(260, 226, 15, 44, 0, 0, Math.PI * 2); ctx.stroke();
  ctx.strokeStyle = 'rgba(255,226,122,.9)'; ctx.lineWidth = 3;
  ctx.beginPath(); ctx.ellipse(260, 232, 62, 17, -0.28, 0, Math.PI * 2); ctx.stroke();
  circle(ctx, 316, 204, 6, '#ffe27a');
  sparkle(ctx, 206, 190, 7, '#cfe3ff');

  // Captain's chair behind the table
  fillRR(ctx, 228, 318, 64, 46, 14, alt('chair') ? '#2e9e7d' : '#c43a5e');
  fillRR(ctx, 238, 328, 44, 26, 10, alt('chair') ? '#37c49a' : '#e8506b');
  star(ctx, 260, 341, 9, '#ffe27a');
  fillRR(ctx, 218, 336, 16, 30, 7, '#3a2a7d');
  fillRR(ctx, 286, 336, 16, 30, 7, '#3a2a7d');
  circle(ctx, 226, 340, 4, '#37e0a0'); circle(ctx, 294, 340, 4, '#ff8ae2');

  // Left console with a bar chart
  poly(ctx, [[24, 386], [24, 306], [148, 286], [168, 386]], '#241a56');
  poly(ctx, [[34, 306], [140, 289], [146, 330], [34, 344]], '#0d2b3d');
  const bars = alt('chart') ? [14, 26, 10, 30, 18] : [26, 12, 32, 16, 24];
  const barColours = ['#37e0a0', '#37b6e0', '#ffd76e', '#ff8ae2', '#b45ae0'];
  bars.forEach((hgt, i) => {
    fillRR(ctx, 46 + i * 19, 338 - hgt - i * 1.6, 13, hgt, 3, barColours[i]);
  });
  for (let i = 0; i < 6; i++) circle(ctx, 48 + i * 19, 362, 5, barColours[i % 5]);
  fillRR(ctx, 40, 374, 104, 8, 4, 'rgba(160,140,255,.4)');

  // Officer robot at the left console, wearing (or not) a cap
  ellipse(ctx, 168, 378, 26, 7, 'rgba(0,0,0,.35)');
  fillRR(ctx, 148, 318, 40, 44, 13, '#8a93e8');
  fillRR(ctx, 156, 330, 24, 17, 5, '#120d33');
  circle(ctx, 163, 338, 3.2, '#ffd76e'); circle(ctx, 173, 338, 3.2, '#ffd76e');
  fillRR(ctx, 152, 292, 32, 28, 10, '#aab2f2');
  circle(ctx, 162, 306, 4, '#120d33'); circle(ctx, 174, 306, 4, '#120d33');
  circle(ctx, 163.4, 304.6, 1.4, '#fff'); circle(ctx, 175.4, 304.6, 1.4, '#fff');
  line(ctx, 162, 314, 174, 314, '#120d33', 2.2);
  if (!alt('officer-cap')) {
    ctx.fillStyle = '#2b3a8f';
    ctx.beginPath(); ctx.arc(168, 294, 19, Math.PI, 0); ctx.fill();
    fillRR(ctx, 146, 292, 44, 6, 3, '#1d2a63');
    star(ctx, 168, 282, 6, '#ffd76e');
  } else {
    line(ctx, 168, 292, 168, 278, '#aab6e8', 3);
    circle(ctx, 168, 273, 6, '#ff8ae2');
  }
  line(ctx, 148, 332, 126, 348, '#6a74c8', 8);
  circle(ctx, 124, 350, 7, '#ffd76e');
  line(ctx, 188, 332, 206, 352, '#6a74c8', 8);
  circle(ctx, 208, 354, 7, '#ffd76e');

  // Right console: button row, lever and a mug of cocoa
  poly(ctx, [[352, 386], [372, 286], [496, 306], [496, 386]], '#241a56');
  poly(ctx, [[374, 289], [486, 306], [486, 344], [380, 330]], '#0d2b3d');
  const buttonColours = ['#ff5d7d', '#ffd76e', '#37e0a0', '#37b6e0', '#ff8ae2'];
  buttonColours.forEach((colour, i) => {
    const shown = alt('buttons') && i === 2 ? '#5a6b84' : colour;
    circle(ctx, 398 + i * 20, 310 + i * 2.4, 7, shown);
    circle(ctx, 395.5 + i * 20, 307.5 + i * 2.4, 2.2, 'rgba(255,255,255,.8)');
  });
  ctx.strokeStyle = 'rgba(140,220,255,.8)'; ctx.lineWidth = 2.6;
  ctx.beginPath();
  ctx.moveTo(392, 334);
  ctx.lineTo(414, 322); ctx.lineTo(432, 332); ctx.lineTo(456, 318); ctx.lineTo(478, 328);
  ctx.stroke();
  // Lever, up or down
  fillRR(ctx, 392, 356, 44, 12, 6, '#120d33');
  const leverTop = alt('lever') ? [404, 372] : [424, 340];
  line(ctx, 414, 362, leverTop[0], leverTop[1], '#aab6e8', 5);
  circle(ctx, leverTop[0], leverTop[1], 9, '#e8506b');
  circle(ctx, leverTop[0] - 3, leverTop[1] - 3, 3, 'rgba(255,255,255,.8)');
  if (!alt('cocoa')) {
    fillRR(ctx, 458, 350, 26, 24, 5, '#ff8ae2');
    ctx.strokeStyle = '#ff8ae2'; ctx.lineWidth = 4;
    ctx.beginPath(); ctx.arc(488, 362, 8, -Math.PI / 2, Math.PI / 2); ctx.stroke();
    ellipse(ctx, 471, 351, 12, 4, '#6b3a26');
    star(ctx, 471, 363, 6, '#fff3c4', 4);
    ctx.strokeStyle = 'rgba(255,255,255,.65)'; ctx.lineWidth = 2.4;
    ctx.beginPath(); ctx.moveTo(465, 342);
    ctx.quadraticCurveTo(461, 334, 465, 327); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(476, 342);
    ctx.quadraticCurveTo(472, 334, 476, 327); ctx.stroke();
  }
  // Floor light strips
  fillRR(ctx, 180, 380, 160, 5, 2.5, 'rgba(90,200,255,.55)');
  fillRR(ctx, 24, 380, 120, 5, 2.5, 'rgba(255,138,226,.4)');
  fillRR(ctx, 376, 380, 120, 5, 2.5, 'rgba(255,215,110,.4)');
}

export const DECKS = [
  {
    id: 'docking-bay',
    name: 'Docking Bay',
    tagline: 'The SF-9 is fuelled, loaded and very nearly ready.',
    draw: drawDockingBay,
    diffs: [
      { id: 'planet-ring', x: 92, y: 104, r: 52, label: 'The planet lost its ring' },
      { id: 'bay-sign', x: 300, y: 50, r: 34, label: 'Bay 7 became Bay 1' },
      { id: 'lamp', x: 452, y: 56, r: 30, label: 'The work lamp went out' },
      { id: 'cat-pilot', x: 382, y: 152, r: 34, label: 'The cat pilot vanished' },
      { id: 'rocket-stripe', x: 382, y: 207, r: 34, label: 'The rocket stripe changed colour' },
      { id: 'gauge', x: 274, y: 221, r: 28, label: 'The fuel gauge needle moved' },
      { id: 'crate-mark', x: 85, y: 235, r: 32, label: 'Star stencil became a moon' },
      { id: 'robot-antenna', x: 196, y: 216, r: 26, label: 'Antenna light turned green' },
      { id: 'cone', x: 300, y: 322, r: 30, label: 'The traffic cone is missing' },
      { id: 'floor-cat', x: 478, y: 330, r: 34, label: 'The supervisor cat left' },
    ],
  },
  {
    id: 'hydroponics',
    name: 'Hydroponics Dome',
    tagline: 'Dawn over the garden that breathes for the station.',
    draw: drawHydroponics,
    diffs: [
      { id: 'garden-sign', x: 260, y: 45, r: 40, label: 'O₂ garden became CO₂' },
      { id: 'seed-pod', x: 118, y: 116, r: 32, label: 'The seed pod changed colour' },
      { id: 'butterfly', x: 192, y: 114, r: 34, label: 'The butterfly fluttered off' },
      { id: 'second-bee', x: 462, y: 84, r: 28, label: 'A bee went missing' },
      { id: 'big-bloom', x: 88, y: 196, r: 44, label: 'The great bloom turned blue' },
      { id: 'tomato', x: 496, y: 300, r: 28, label: 'A tomato was picked' },
      { id: 'sprinkler', x: 168, y: 282, r: 42, label: 'The sprinkler stopped spraying' },
      { id: 'frog', x: 398, y: 344, r: 30, label: 'The pond frog hopped away' },
      { id: 'mushrooms', x: 198, y: 336, r: 38, label: 'The mushrooms lost their spots' },
      { id: 'watering-can', x: 330, y: 356, r: 30, label: 'The watering can turned pink' },
    ],
  },
  {
    id: 'bridge',
    name: 'Command Bridge',
    tagline: 'The night watch, a hologram, and one mug of cocoa.',
    draw: drawBridge,
    diffs: [
      { id: 'second-moon', x: 478, y: 40, r: 26, label: 'A moon slipped away' },
      { id: 'extra-star', x: 52, y: 206, r: 26, label: 'A star left the star map' },
      { id: 'clock', x: 478, y: 196, r: 30, label: 'Ship time jumped' },
      { id: 'holo-planet', x: 260, y: 226, r: 50, label: 'The hologram turned pink' },
      { id: 'chair', x: 260, y: 340, r: 38, label: "The captain's chair changed colour" },
      { id: 'chart', x: 92, y: 316, r: 42, label: 'The chart bars rearranged' },
      { id: 'officer-cap', x: 168, y: 286, r: 32, label: "The officer lost its cap" },
      { id: 'buttons', x: 438, y: 315, r: 34, label: 'A console button went dark' },
      { id: 'lever', x: 416, y: 352, r: 32, label: 'The lever was pulled' },
      { id: 'cocoa', x: 472, y: 356, r: 30, label: 'The cocoa mug vanished' },
    ],
  },
];
