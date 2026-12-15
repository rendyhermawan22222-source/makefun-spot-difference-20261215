// Six named dusk scenes, 7 fair differences each (42 total).
// paint(c, v): v=0 left picture, v=1 right picture. Every branch on `v`
// is one listed difference; everything else is drawn identically.
import { PW, PH, sky, stars, moon, lantern, lanternString, sign, roundRect, person, cat, crate, plant, fish, clockFace, lampPost, bunting, ground, rng, pick } from './art.js';

const LAMP = ['#ff5a4e', '#ffb340', '#ffd94d', '#4ecdc4', '#ff7ab6'];

// ---------- 1 · Pasar Lentera (night market) ----------
function pasar(c, v) {
  sky(c, '#241b4d', '#6b2d5b', '#e2703a'); stars(c, 11, 60, 120);
  moon(c, 66, 52, 25, v === 1);                                    // D1 crescent moon
  c.fillStyle = '#1d1538';                                         // rooftops
  [[0, 150, 120], [430, 138, 178], [150, 168, 90]].forEach(([x, y, w]) => { c.fillRect(x, y, w, 90); c.beginPath(); c.moveTo(x - 6, y); c.lineTo(x + w / 2, y - 30); c.lineTo(x + w + 6, y); c.fill(); });
  c.fillStyle = '#ffd94d'; [[30, 175], [70, 195], [480, 165], [540, 190], [185, 190]].forEach(([x, y]) => c.fillRect(x, y, 11, 14));
  lanternString(c, -10, 26, 300, 8, 34, 7, LAMP, 21, 10);
  lanternString(c, 300, 8, 618, 30, 34, 7, [...LAMP].reverse(), 22, 10);
  lantern(c, 304, 84, 21, pick(v, '#ff5a4e', '#2ec4b6'));           // D2 big lantern colour
  if (!v) { c.strokeStyle = '#ffe9a8'; c.lineWidth = 1.6; c.beginPath(); c.moveTo(430, 150); c.quadraticCurveTo(418, 118, 428, 96); c.stroke();
    c.fillStyle = '#ff7ab6'; c.beginPath(); c.ellipse(429, 76, 17, 21, 0, 0, 7); c.fill();
    c.fillStyle = 'rgba(255,255,255,.55)'; c.beginPath(); c.ellipse(422, 67, 5, 8, -0.5, 0, 7); c.fill();
    c.fillStyle = '#c94f86'; c.beginPath(); c.moveTo(424, 96); c.lineTo(434, 96); c.lineTo(429, 103); c.fill(); } // D3 balloon gone
  ground(c, 288, '#3a2545', 31);
  const stall = (x, awn, label, goods) => {
    c.fillStyle = '#5a3a22'; c.fillRect(x - 72, 218, 144, 74);
    c.fillStyle = '#7a4e2c'; c.fillRect(x - 78, 210, 156, 12);
    for (let i = 0; i < 8; i++) { c.fillStyle = i % 2 ? '#fff3e0' : awn; c.beginPath(); c.moveTo(x - 84 + i * 21, 176); c.lineTo(x - 63 + i * 21, 176); c.lineTo(x - 68 + i * 21, 202); c.lineTo(x - 89 + i * 21, 202); c.fill(); }
    c.fillStyle = awn; c.fillRect(x - 84, 168, 168, 9);
    c.strokeStyle = '#3a2412'; c.lineWidth = 5; c.beginPath(); c.moveTo(x - 78, 292); c.lineTo(x - 78, 176); c.moveTo(x + 78, 292); c.lineTo(x + 78, 176); c.stroke();
    sign(c, x, 196, 92, 26, label, '#2b1d3e', '#ffd94d', 16);
    goods(x);
  };
  stall(112, '#d94f3d', pick(v, 'SATE', 'SOTO'), x => {             // D4 sign text
    c.fillStyle = '#ffb340'; for (let i = 0; i < 6; i++) { c.fillRect(x - 58 + i * 20, 232, 13, 20); c.fillStyle = i % 2 ? '#ff5a4e' : '#ffb340'; }
    c.fillStyle = '#8a5a30'; c.fillRect(x - 64, 254, 128, 8);
    person(c, x + 40, 292, 0.82, '#2ec4b6', '#a96a42', '#ffd94d');
  });
  stall(304, '#2e8f86', 'ES TEH', x => {
    for (let i = 0; i < 5; i++) { c.fillStyle = ['#ff7ab6', '#ffd94d', '#4ecdc4', '#ff9f43', '#a3e635'][i]; roundRect(c, x - 56 + i * 24, 228, 16, 26, 4); c.fill(); c.strokeStyle = '#fff3e0'; c.lineWidth = 2; c.beginPath(); c.moveTo(x - 48 + i * 24, 228); c.lineTo(x - 42 + i * 24, 214); c.stroke(); }
    person(c, x - 44, 292, 0.82, '#ff7ab6', '#c98a5a');
  });
  stall(496, pick(v, '#7c4dff', '#ff9f43'), 'KUE', x => {           // D5 awning colour
    const cols = ['#ffd94d', '#ff7ab6', '#a3e635', '#ffb340'];
    for (let r2 = 0; r2 < 2; r2++) for (let i = 0; i < 4; i++) { c.fillStyle = cols[(i + r2) % 4]; c.beginPath(); c.arc(x - 48 + i * 30, 240 + r2 * 22, 11, 0, 7); c.fill(); c.fillStyle = '#fff3e0'; c.beginPath(); c.arc(x - 48 + i * 30, 236 + r2 * 22, 4, 0, 7); c.fill(); }
    person(c, x + 46, 292, 0.82, '#ffd94d', '#8a5636', '#d94f3d');
  });
  crate(c, 196, 330, 42); crate(c, 238, 330, 34, '#8a5f36');
  for (let i = 0; i < (v ? 2 : 4); i++) { c.fillStyle = '#e8f2ff'; c.beginPath(); c.ellipse(196, 296 - i * 9, 17, 6, 0, 0, 7); c.fill(); c.strokeStyle = '#4ecdc4'; c.lineWidth = 2; c.stroke(); } // D6 bowl stack
  if (!v) cat(c, 414, 322, 1.05);                                   // D7 cat gone
  person(c, 356, 336, 0.95, '#4ecdc4'); person(c, 40, 338, 0.9, '#ff9f43', '#8a5636');
  lantern(c, 560, 120, 12, '#ffd94d'); lantern(c, 36, 118, 11, '#ff7ab6');
}

// ---------- 2 · Pelabuhan Senja (harbour at dusk) ----------
function pelabuhan(c, v) {
  sky(c, '#2b2a5e', '#b84a6e', '#ff9e57'); stars(c, 41, 40, 90);
  const sx = pick(v, 452, 452), sy = pick(v, 150, 118);            // D1 sun higher
  const g = c.createRadialGradient(sx, sy, 4, sx, sy, 90); g.addColorStop(0, 'rgba(255,220,140,.95)'); g.addColorStop(1, 'rgba(255,160,80,0)');
  c.fillStyle = g; c.beginPath(); c.arc(sx, sy, 90, 0, 7); c.fill();
  c.fillStyle = '#ffe3a0'; c.beginPath(); c.arc(sx, sy, 30, 0, 7); c.fill();
  c.fillStyle = '#3a2a5e'; c.beginPath(); c.moveTo(0, 196); c.lineTo(120, 158); c.lineTo(250, 196); c.closePath(); c.fill();
  c.fillStyle = '#2e2150'; c.beginPath(); c.moveTo(470, 196); c.lineTo(560, 166); c.lineTo(608, 196); c.closePath(); c.fill();
  // lighthouse
  c.fillStyle = '#f4ead8'; c.beginPath(); c.moveTo(66, 212); c.lineTo(76, 96); c.lineTo(98, 96); c.lineTo(108, 212); c.fill();
  c.fillStyle = '#d94f3d'; [[150, 172], [112, 130]].forEach(([a, b]) => { c.beginPath(); c.moveTo(70 + (212 - b) * 0.09, b); c.lineTo(104 - (212 - b) * 0.09, b); c.lineTo(102 - (212 - a) * 0.09, a); c.lineTo(72 + (212 - a) * 0.09, a); c.fill(); });
  c.fillStyle = '#2b2340'; c.fillRect(72, 80, 30, 17); c.beginPath(); c.moveTo(68, 80); c.lineTo(87, 64); c.lineTo(106, 80); c.fill();
  c.fillStyle = '#ffe9a8'; c.fillRect(79, 83, 16, 11);
  if (!v) { const bg = c.createLinearGradient(95, 88, 330, 130); bg.addColorStop(0, 'rgba(255,233,168,.55)'); bg.addColorStop(1, 'rgba(255,233,168,0)');
    c.fillStyle = bg; c.beginPath(); c.moveTo(95, 82); c.lineTo(340, 108); c.lineTo(340, 162); c.lineTo(95, 96); c.fill(); } // D2 beam gone
  // sea
  const sea = c.createLinearGradient(0, 196, 0, PH); sea.addColorStop(0, '#7a4a7e'); sea.addColorStop(0.25, '#3d4a8a'); sea.addColorStop(1, '#1d2a5e');
  c.fillStyle = sea; c.fillRect(0, 196, PW, PH - 196);
  const r = rng(55); c.strokeStyle = 'rgba(255,200,140,.5)'; c.lineWidth = 2.4; c.lineCap = 'round';
  for (let i = 0; i < 26; i++) { const y = 206 + r() * 118, x = 400 + (r() - 0.5) * (60 + (y - 196) * 1.1), w = 12 + r() * 30; c.beginPath(); c.moveTo(x, y); c.lineTo(x + w, y); c.stroke(); }
  c.strokeStyle = 'rgba(180,220,255,.35)';
  for (let i = 0; i < 30; i++) { const y = 204 + r() * 126, x = r() * PW, w = 10 + r() * 24; c.beginPath(); c.moveTo(x, y); c.lineTo(x + w, y); c.stroke(); }
  const boat = (x, y, s, hull, sail) => {
    c.strokeStyle = '#3a2412'; c.lineWidth = 4 * s; c.beginPath(); c.moveTo(x, y); c.lineTo(x, y - 78 * s); c.stroke();
    c.fillStyle = sail; c.beginPath(); c.moveTo(x + 4 * s, y - 76 * s); c.lineTo(x + 4 * s, y - 8 * s); c.lineTo(x + 46 * s, y - 8 * s); c.closePath(); c.fill();
    c.fillStyle = '#fff3e0'; c.beginPath(); c.moveTo(x - 4 * s, y - 68 * s); c.lineTo(x - 4 * s, y - 8 * s); c.lineTo(x - 34 * s, y - 8 * s); c.closePath(); c.fill();
    c.fillStyle = hull; c.beginPath(); c.moveTo(x - 52 * s, y); c.lineTo(x + 56 * s, y); c.lineTo(x + 40 * s, y + 20 * s); c.lineTo(x - 36 * s, y + 20 * s); c.closePath(); c.fill();
    c.fillStyle = 'rgba(255,255,255,.25)'; c.fillRect(x - 52 * s, y, 108 * s, 4 * s);
  };
  boat(238, 246, 1.05, '#8a4a2c', pick(v, '#ff5a4e', '#2ec4b6'));    // D3 sail colour
  boat(520, 226, 0.72, '#5a3a6e', '#ffd94d');
  boat(130, 292, 0.8, '#2e6e8e', '#fff3e0');
  // pier + crates + flag
  c.fillStyle = '#4a3220'; c.fillRect(300, 300, 308, 12);
  for (let i = 0; i < 6; i++) c.fillRect(312 + i * 54, 300, 9, 40);
  crate(c, 352, 300, 40); crate(c, 396, 300, 34, '#8a5f36');
  if (v) crate(c, 352, 262, 36, '#b9834e');                          // D4 extra crate
  c.strokeStyle = '#2b2340'; c.lineWidth = 4; c.beginPath(); c.moveTo(470, 300); c.lineTo(470, 222); c.stroke();
  c.fillStyle = pick(v, '#d94f3d', '#2e9e5b');                       // D5 flag colour
  c.beginPath(); c.moveTo(470, 222); c.lineTo(512, 232); c.lineTo(470, 244); c.fill();
  person(c, 560, 300, 0.9, '#ffd94d', '#8a5636', '#d94f3d');
  lantern(c, 470, 268, 10, '#ffb340');
  const gulls = v ? 3 : 5;                                           // D6 gull count
  c.strokeStyle = '#2b2340'; c.lineWidth = 2.6; c.lineCap = 'round';
  [[180, 70], [228, 52], [272, 78], [150, 104], [318, 44]].slice(0, gulls).forEach(([x, y]) => {
    c.beginPath(); c.moveTo(x - 13, y); c.quadraticCurveTo(x - 5, y - 8, x, y); c.quadraticCurveTo(x + 5, y - 8, x + 13, y); c.stroke(); });
  // buoy
  c.fillStyle = pick(v, '#ff5a4e', '#ffd94d');                       // D7 buoy colour
  c.beginPath(); c.moveTo(330, 322); c.lineTo(344, 300); c.lineTo(358, 322); c.closePath(); c.fill();
  c.fillStyle = '#fff3e0'; c.fillRect(337, 310, 14, 5);
}

// ---------- 3 · Rumah Kaca (greenhouse) ----------
function rumahKaca(c, v) {
  sky(c, '#173a4d', '#2e7a7e', '#a8d8a8'); stars(c, 61, 26, 70);
  moon(c, 548, 46, 20, false);
  // glass dome
  c.fillStyle = 'rgba(190,240,230,.20)'; c.beginPath(); c.moveTo(40, 300); c.lineTo(40, 170); c.quadraticCurveTo(40, 40, 304, 34); c.quadraticCurveTo(568, 40, 568, 170); c.lineTo(568, 300); c.closePath(); c.fill();
  c.strokeStyle = 'rgba(230,255,250,.65)'; c.lineWidth = 3; c.stroke();
  c.lineWidth = 2; c.strokeStyle = 'rgba(230,255,250,.4)';
  for (const x of [128, 216, 304, 392, 480]) { c.beginPath(); c.moveTo(x, 300); c.lineTo(x, 60 + Math.abs(x - 304) * 0.28); c.stroke(); }
  for (const y of [110, 170, 230]) { c.beginPath(); c.moveTo(44, y); c.quadraticCurveTo(304, y - 44, 564, y); c.stroke(); }
  lanternString(c, 60, 96, 548, 96, 40, 9, LAMP, 63, 9);
  ground(c, 298, '#2c4a34', 67);
  c.fillStyle = '#8a6a48'; c.fillRect(30, 292, 548, 10);
  sign(c, 304, 84, 170, 32, pick(v, 'ANGGREK', 'MELATI'), '#173a2e', '#a3e635', 19); // D1 sign text
  plant(c, 92, 300, 1.5, '#2e9e5b', '#c25e3a', pick(v, '#ff7ab6', '#ffd94d'));        // D2 flower colour
  plant(c, 180, 302, 1.15, '#3fae6a', '#2e8f86');
  plant(c, 252, 300, 1.35, '#2e9e5b', pick(v, '#7c4dff', '#d94f3d'), '#ff9f43');      // D3 pot colour
  plant(c, 368, 302, 1.2, '#57b96e', '#c25e3a', '#ff7ab6');
  plant(c, 452, 300, 1.45, '#2e9e5b', '#b9834e');
  plant(c, 530, 302, 1.05, '#3fae6a', '#2e6e8e', '#ffd94d');
  // shelf with small pots
  c.fillStyle = '#5a3a22'; c.fillRect(120, 218, 150, 8); c.fillRect(338, 218, 150, 8);
  [145, 185, 225].forEach((x, i) => plant(c, x, 218, 0.62, '#57b96e', ['#c25e3a', '#2e8f86', '#ffd94d'][i], i === 1 ? '#ff7ab6' : null));
  [363, 403, 443].forEach((x, i) => plant(c, x, 218, 0.62, '#2e9e5b', ['#7c4dff', '#c25e3a', '#2e6e8e'][i]));
  if (!v) { // hanging plant, left
    c.strokeStyle = '#d8c9a0'; c.lineWidth = 2; c.beginPath(); c.moveTo(140, 120); c.lineTo(140, 152); c.stroke();
    plant(c, 140, 186, 0.85, '#57b96e', '#d94f3d', '#ffd94d');
  }                                                                    // D4 hanging plant gone
  c.strokeStyle = '#d8c9a0'; c.beginPath(); c.moveTo(468, 120); c.lineTo(468, 152); c.stroke();
  plant(c, 468, 186, 0.85, '#2e9e5b', '#2e8f86', '#ff7ab6');
  if (!v) { // butterfly
    c.fillStyle = '#ff9f43'; [[-13, -6], [13, -6], [-10, 7], [10, 7]].forEach(([dx, dy]) => { c.beginPath(); c.ellipse(316 + dx, 168 + dy, 12, 8, dx > 0 ? 0.6 : -0.6, 0, 7); c.fill(); });
    c.fillStyle = '#7c4dff'; [[-13, -6], [13, -6]].forEach(([dx, dy]) => { c.beginPath(); c.arc(316 + dx, 168 + dy, 3.4, 0, 7); c.fill(); });
    c.fillStyle = '#2b2340'; c.beginPath(); c.ellipse(316, 168, 3.4, 11, 0, 0, 7); c.fill();
  }                                                                    // D5 butterfly gone
  // watering can
  c.fillStyle = pick(v, '#2ec4b6', '#ff5a4e');                         // D6 can colour
  roundRect(c, 292, 276, 40, 26, 6); c.fill();
  c.beginPath(); c.moveTo(292, 282); c.lineTo(264, 266); c.lineTo(270, 258); c.lineTo(294, 272); c.fill();
  c.strokeStyle = pick(v, '#2ec4b6', '#ff5a4e'); c.lineWidth = 5; c.beginPath(); c.arc(312, 276, 13, Math.PI, 0); c.stroke();
  // cactus with flower only on right
  c.fillStyle = '#2e8f5b'; roundRect(c, 56, 238, 20, 52, 9); c.fill(); roundRect(c, 38, 252, 13, 26, 6); c.fill(); roundRect(c, 80, 246, 13, 30, 6); c.fill();
  c.fillStyle = '#c25e3a'; c.beginPath(); c.moveTo(46, 290); c.lineTo(86, 290); c.lineTo(80, 306); c.lineTo(52, 306); c.fill();
  if (v) { c.fillStyle = '#ff5a8a'; for (let p = 0; p < 6; p++) { const a = p / 6 * 6.283; c.beginPath(); c.arc(66 + Math.cos(a) * 7, 232 + Math.sin(a) * 7, 5.5, 0, 7); c.fill(); } c.fillStyle = '#ffe9a8'; c.beginPath(); c.arc(66, 232, 4, 0, 7); c.fill(); } // D7 cactus flower
  cat(c, 500, 330, 0.95, '#e8e2d4');
}

// ---------- 4 · Menara Jam Kota Tua (old-town clocktower) ----------
function menara(c, v) {
  sky(c, '#2a2350', '#7a3a6e', '#e2703a'); stars(c, 71, 55, 110);
  moon(c, 72, 50, 22, false);
  const building = (x, w, h, col, roof) => {
    c.fillStyle = col; c.fillRect(x, 300 - h, w, h);
    c.fillStyle = roof; c.beginPath(); c.moveTo(x - 6, 300 - h); c.lineTo(x + w / 2, 300 - h - 34); c.lineTo(x + w + 6, 300 - h); c.fill();
    for (let r2 = 0; r2 < Math.floor(h / 44); r2++) for (let i = 0; i < Math.floor(w / 34); i++) {
      c.fillStyle = (r2 * 3 + i + x) % 3 ? '#ffd94d' : '#4a3a6e'; c.fillRect(x + 12 + i * 34, 300 - h + 16 + r2 * 44, 16, 22); }
  };
  building(8, 128, 150, '#6e3a4e', '#3a2340'); building(472, 128, 168, '#5a3a5e', '#2e1d3e');
  building(140, 92, 104, '#7a4a3a', '#40263a'); building(376, 92, 112, '#63405a', '#33203e');
  // tower
  c.fillStyle = '#a85a44'; c.fillRect(258, 118, 92, 182);
  c.fillStyle = 'rgba(0,0,0,.16)'; for (let y = 134; y < 296; y += 22) c.fillRect(258, y, 92, 3);
  c.fillStyle = '#7a3a2c'; c.fillRect(250, 108, 108, 14);
  c.fillStyle = '#2e6e6a'; c.beginPath(); c.moveTo(252, 108); c.lineTo(304, 44); c.lineTo(356, 108); c.fill();
  c.strokeStyle = '#1d1830'; c.lineWidth = 3; c.beginPath(); c.moveTo(304, 44); c.lineTo(304, 22); c.stroke();
  c.fillStyle = pick(v, '#d94f3d', '#ffd94d');                          // D1 flag colour
  c.beginPath(); c.moveTo(304, 22); c.lineTo(334, 29); c.lineTo(304, 37); c.fill();
  clockFace(c, 304, 152, 34, pick(v, 6, 9), pick(v, 30, 45));          // D2 clock time
  c.fillStyle = '#3a2340'; roundRect(c, 288, 238, 32, 62, 14); c.fill();
  c.fillStyle = v ? '#3a2c50' : '#ffd94d'; roundRect(c, 290, 196, 28, 34, 12); c.fill(); // D3 tower window dark
  sign(c, 304, 318, 150, 26, 'KOTA TUA', '#2b1d3e', '#ffd94d', 16);
  ground(c, 300, '#33244a', 73);
  c.fillStyle = 'rgba(255,217,77,.16)'; c.beginPath(); c.ellipse(304, 326, 190, 13, 0, 0, 7); c.fill();
  bunting(c, 20, 128, 252, 96, 30, LAMP); bunting(c, 356, 96, 590, 128, 30, [...LAMP].reverse());
  lampPost(c, 176, 322, 92, true);
  lampPost(c, 432, 322, 92, v === 0);                                  // D4 lamp unlit
  // bicycle
  const bx = 96, by = 318, bikeCol = pick(v, '#2ec4b6', '#ff5a4e');    // D5 bike colour
  c.strokeStyle = '#1d1830'; c.lineWidth = 4;
  [bx - 30, bx + 32].forEach(x => { c.beginPath(); c.arc(x, by, 17, 0, 7); c.stroke(); });
  c.strokeStyle = bikeCol; c.lineWidth = 4.4; c.beginPath();
  c.moveTo(bx - 30, by); c.lineTo(bx - 4, by - 26); c.lineTo(bx + 26, by - 24); c.lineTo(bx + 32, by);
  c.moveTo(bx - 4, by - 26); c.lineTo(bx + 4, by); c.lineTo(bx - 30, by); c.moveTo(bx + 4, by); c.lineTo(bx + 26, by - 24); c.stroke();
  c.strokeStyle = '#1d1830'; c.lineWidth = 4; c.beginPath(); c.moveTo(bx - 12, by - 32); c.lineTo(bx + 2, by - 32); c.moveTo(bx + 26, by - 24); c.lineTo(bx + 30, by - 36); c.stroke();
  c.fillStyle = '#a9743f'; c.fillRect(bx + 30, by - 30, 22, 15);
  plant(c, bx + 41, by - 28, 0.42, '#57b96e', '#a9743f', '#ff7ab6');
  // pigeons
  const pigeon = (x, y, s) => { c.fillStyle = '#9aa7c4'; c.beginPath(); c.ellipse(x, y, 11 * s, 7.5 * s, -0.3, 0, 7); c.fill();
    c.beginPath(); c.arc(x + 10 * s, y - 6 * s, 4.6 * s, 0, 7); c.fill();
    c.fillStyle = '#5a6a8e'; c.beginPath(); c.moveTo(x - 10 * s, y); c.lineTo(x - 20 * s, y + 5 * s); c.lineTo(x - 9 * s, y + 5 * s); c.fill();
    c.fillStyle = '#ffb340'; c.beginPath(); c.moveTo(x + 14 * s, y - 6 * s); c.lineTo(x + 19 * s, y - 4.6 * s); c.lineTo(x + 14 * s, y - 3.4 * s); c.fill(); };
  pigeon(492, 326, 1); pigeon(528, 332, 0.85);
  if (!v) pigeon(462, 334, 0.9);                                       // D6 pigeon gone
  sign(c, 520, 238, 104, 30, pick(v, 'KOPI', 'TEH'), '#173a2e', '#a3e635', 17); // D7 sign text
  person(c, 216, 334, 0.92, '#ff7ab6'); person(c, 392, 334, 0.92, '#2ec4b6', '#8a5636', '#ffd94d');
  lantern(c, 240, 210, 10, '#ff5a4e'); lantern(c, 368, 210, 10, '#ffb340');
}

// ---------- 5 · Terumbu Karang (coral reef) ----------
function terumbu(c, v) {
  const g = c.createLinearGradient(0, 0, 0, PH); g.addColorStop(0, '#1a6e9e'); g.addColorStop(0.6, '#12507e'); g.addColorStop(1, '#0a2e57');
  c.fillStyle = g; c.fillRect(0, 0, PW, PH);
  c.fillStyle = 'rgba(190,240,255,.13)';
  for (let i = 0; i < 5; i++) { c.beginPath(); c.moveTo(60 + i * 120, 0); c.lineTo(110 + i * 120, 0); c.lineTo(70 + i * 120, 300); c.lineTo(10 + i * 120, 300); c.fill(); }
  ground(c, 302, '#d9c08a', 83);
  const r = rng(85); c.fillStyle = 'rgba(160,120,70,.5)';
  for (let i = 0; i < 40; i++) c.beginPath(), c.arc(r() * PW, 306 + r() * 30, 2 + r() * 4, 0, 7), c.fill();
  const coral = (x, y, s, col) => {
    c.strokeStyle = col; c.lineCap = 'round';
    const branch = (bx, by, a, len, w, d) => { if (!d) return; const tx = bx + Math.cos(a) * len, ty = by + Math.sin(a) * len;
      c.lineWidth = w; c.beginPath(); c.moveTo(bx, by); c.lineTo(tx, ty); c.stroke();
      c.fillStyle = col; c.beginPath(); c.arc(tx, ty, w * 0.62, 0, 7); c.fill();
      branch(tx, ty, a - 0.42, len * 0.74, w * 0.72, d - 1); branch(tx, ty, a + 0.38, len * 0.7, w * 0.72, d - 1); };
    branch(x, y, -Math.PI / 2, 34 * s, 9 * s, 4);
  };
  coral(84, 312, 1.15, pick(v, '#ff7a59', '#b07fe8'));                  // D1 coral colour
  coral(520, 314, 1.3, '#ff5a8a'); coral(300, 318, 0.8, '#ffb340');
  const weed = (x, h, col) => { c.strokeStyle = col; c.lineWidth = 7; c.lineCap = 'round'; c.beginPath(); c.moveTo(x, 314);
    c.bezierCurveTo(x - 14, 314 - h * 0.4, x + 14, 314 - h * 0.7, x - 4, 314 - h); c.stroke(); };
  weed(160, 96, '#2e9e5b'); weed(182, 70, '#57b96e'); weed(452, 104, '#2e9e5b'); weed(428, 72, '#3fae6a');
  // anemone + clownfish home
  c.fillStyle = '#ff7ab6'; for (let i = 0; i < 14; i++) { const a = i / 14 * 6.283; c.beginPath(); c.ellipse(226 + Math.cos(a) * 20, 296 + Math.sin(a) * 9, 7, 13, a, 0, 7); c.fill(); }
  fish(c, 226, 282, 0.8, '#ff9f43', 1);
  fish(c, 150, 120, 1.5, pick(v, '#ffd94d', '#ff5a4e'), 1, '#2b6ea8');  // D2 big fish colour
  fish(c, 330, 84, 1.05, '#4ecdc4', 1); fish(c, 420, 140, 0.9, '#ff7ab6', -1);
  fish(c, 96, 196, 0.85, '#a3e635', 1); fish(c, 512, 92, 1.1, '#ffb340', -1);
  const school = [[262, 150], [292, 168], [262, 186], [322, 150], [352, 186]];
  school.forEach(([x, y]) => fish(c, x, y, 0.52, '#cfe8ff', 1, '#4a90c4'));
  if (!v) { // sea turtle
    c.fillStyle = '#3f8f5f'; c.beginPath(); c.ellipse(468, 226, 40, 26, -0.15, 0, 7); c.fill();
    c.fillStyle = '#57b96e'; c.beginPath(); c.ellipse(468, 222, 32, 20, -0.15, 0, 7); c.fill();
    c.strokeStyle = '#2e6e46'; c.lineWidth = 2.4;
    [[-16, -8], [2, -12], [18, -4], [-8, 6], [12, 8]].forEach(([dx, dy]) => { c.beginPath(); c.arc(468 + dx, 222 + dy, 8, 0, 7); c.stroke(); });
    c.fillStyle = '#3f8f5f'; c.beginPath(); c.arc(512, 214, 11, 0, 7); c.fill();
    c.beginPath(); c.ellipse(438, 248, 15, 7, 0.7, 0, 7); c.fill(); c.beginPath(); c.ellipse(498, 250, 15, 7, -0.7, 0, 7); c.fill();
    c.fillStyle = '#10203a'; c.beginPath(); c.arc(516, 211, 2.2, 0, 7); c.fill();
  }                                                                    // D3 turtle gone
  if (!v) { c.fillStyle = '#ff9f43'; c.save(); c.translate(368, 322); c.rotate(0.4);
    for (let i = 0; i < 5; i++) { c.rotate(6.283 / 5); c.beginPath(); c.ellipse(0, -13, 6, 14, 0, 0, 7); c.fill(); }
    c.fillStyle = '#ffd94d'; c.beginPath(); c.arc(0, 0, 6, 0, 7); c.fill(); c.restore(); } // D4 starfish gone
  const bubbles = v ? 4 : 9;                                           // D5 bubble count
  c.strokeStyle = 'rgba(220,245,255,.85)'; c.lineWidth = 1.8;
  [[120, 250, 6], [134, 224, 4.5], [122, 198, 5.5], [138, 172, 4], [126, 146, 6], [142, 122, 4], [130, 98, 5], [146, 76, 3.6], [134, 54, 4.6]].slice(0, bubbles)
    .forEach(([x, y, rr]) => { c.beginPath(); c.arc(x, y, rr, 0, 7); c.stroke(); c.fillStyle = 'rgba(255,255,255,.7)'; c.beginPath(); c.arc(x - rr * 0.35, y - rr * 0.35, rr * 0.28, 0, 7); c.fill(); });
  // shell + pearl
  c.fillStyle = pick(v, '#ffb6d9', '#ffe9a8');                         // D6 shell colour
  c.beginPath(); c.moveTo(52, 326); c.quadraticCurveTo(52, 296, 82, 296); c.quadraticCurveTo(112, 296, 112, 326); c.closePath(); c.fill();
  c.strokeStyle = 'rgba(160,80,120,.6)'; c.lineWidth = 2;
  for (let i = -2; i <= 2; i++) { c.beginPath(); c.moveTo(82, 326); c.lineTo(82 + i * 13, 300); c.stroke(); }
  c.fillStyle = '#fff'; c.beginPath(); c.arc(82, 318, 7, 0, 7); c.fill();
  // octopus peeking from rocks
  c.fillStyle = '#6e5a7e'; c.beginPath(); c.ellipse(566, 322, 44, 20, 0, Math.PI, 0); c.fill();
  c.fillStyle = pick(v, '#b07fe8', '#4ecdc4');                         // D7 octopus colour
  c.beginPath(); c.arc(566, 296, 19, Math.PI, 0); c.fill(); c.fillRect(547, 296, 38, 12);
  c.fillStyle = '#10203a'; c.beginPath(); c.arc(559, 294, 2.6, 0, 7); c.arc(574, 294, 2.6, 0, 7); c.fill();
  c.strokeStyle = pick(v, '#b07fe8', '#4ecdc4'); c.lineWidth = 6; c.lineCap = 'round';
  c.beginPath(); c.moveTo(550, 306); c.quadraticCurveTo(536, 316, 528, 308); c.stroke();
  c.beginPath(); c.moveTo(582, 306); c.quadraticCurveTo(596, 316, 602, 306); c.stroke();
}

// ---------- 6 · Stasiun Kereta Malam (night train station) ----------
function stasiun(c, v) {
  sky(c, '#1a1d42', '#3a2a5e', '#7a3a5e'); stars(c, 91, 80, 130);
  moon(c, 556, 48, 23, false);
  c.fillStyle = '#241a3e'; c.fillRect(0, 120, 608, 14);               // canopy beam
  for (let i = 0; i < 12; i++) { c.fillStyle = i % 2 ? '#3a2a5e' : '#2e2150'; c.beginPath(); c.moveTo(i * 52, 134); c.lineTo(i * 52 + 26, 152); c.lineTo(i * 52 + 52, 134); c.fill(); }
  lanternString(c, 8, 150, 300, 142, 26, 6, LAMP, 93, 9);
  lanternString(c, 308, 142, 600, 150, 26, 6, [...LAMP].reverse(), 94, 9);
  sign(c, 304, 92, 300, 40, pick(v, 'STASIUN LENTERA', 'STASIUN SENJA'), '#14102c', '#ffd94d', 21); // D1 station name
  clockFace(c, 92, 86, 27, pick(v, 11, 8), pick(v, 55, 20));           // D2 clock time
  // train
  const body = pick(v, '#2e6e8e', '#8e2e4a');                           // D3 train colour
  c.fillStyle = body; roundRect(c, 30, 196, 430, 78, 12); c.fill();
  c.fillStyle = 'rgba(255,255,255,.18)'; c.fillRect(30, 196, 430, 12);
  c.fillStyle = '#ffd94d'; c.fillRect(30, 252, 430, 7);
  for (let i = 0; i < 7; i++) {
    const x = 52 + i * 58;
    c.fillStyle = (i === 3 && v) ? '#2b2c4a' : '#ffe9a8';              // D4 one window dark
    roundRect(c, x, 214, 40, 30, 6); c.fill();
    if (!(i === 3 && v)) { c.fillStyle = 'rgba(90,50,20,.75)'; c.beginPath(); c.arc(x + 20, 232, 7, 0, 7); c.fill(); c.fillRect(x + 12, 238, 16, 7); }
  }
  c.fillStyle = '#1d1830'; [80, 150, 330, 410].forEach(x => { c.beginPath(); c.arc(x, 282, 15, 0, 7); c.fill(); c.fillStyle = '#8a93b8'; c.beginPath(); c.arc(x, 282, 6, 0, 7); c.fill(); c.fillStyle = '#1d1830'; });
  c.fillStyle = '#ffd94d'; c.beginPath(); c.arc(452, 232, 9, 0, 7); c.fill();
  const bg = c.createLinearGradient(460, 232, 580, 250); bg.addColorStop(0, 'rgba(255,233,168,.5)'); bg.addColorStop(1, 'rgba(255,233,168,0)');
  c.fillStyle = bg; c.beginPath(); c.moveTo(458, 224); c.lineTo(590, 244); c.lineTo(590, 272); c.lineTo(458, 242); c.fill();
  sign(c, 150, 176, 150, 26, pick(v, '→ YOGYA', '→ SOLO'), '#173a2e', '#a3e635', 16); // D5 destination
  // platform
  ground(c, 298, '#3a2c50', 97);
  c.fillStyle = '#ffd94d'; for (let x = 8; x < 608; x += 34) c.fillRect(x, 300, 20, 5);
  c.strokeStyle = '#8a93b8'; c.lineWidth = 3; c.beginPath(); c.moveTo(0, 296); c.lineTo(608, 296); c.stroke();
  // signal
  c.strokeStyle = '#1d1830'; c.lineWidth = 5; c.beginPath(); c.moveTo(520, 300); c.lineTo(520, 196); c.stroke();
  c.fillStyle = '#14102c'; roundRect(c, 506, 158, 28, 44, 7); c.fill();
  c.fillStyle = v ? '#5a2030' : '#ff5a4e'; c.beginPath(); c.arc(520, 170, 8, 0, 7); c.fill();
  c.fillStyle = v ? '#3ddc84' : '#1d4a34'; c.beginPath(); c.arc(520, 190, 8, 0, 7); c.fill(); // D6 signal flips
  lampPost(c, 478, 322, 84, true);
  // luggage + bench + cat
  c.fillStyle = '#5a3a22'; c.fillRect(196, 306, 120, 8); c.fillRect(204, 314, 8, 18); c.fillRect(300, 314, 8, 18);
  c.fillRect(196, 288, 120, 7);
  if (!v) { c.fillStyle = '#c23b2e'; roundRect(c, 222, 268, 44, 34, 6); c.fill();   // D7 suitcase gone
    c.strokeStyle = '#7a1f16'; c.lineWidth = 3; c.strokeRect(222, 268, 44, 34);
    c.beginPath(); c.moveTo(236, 268); c.lineTo(236, 258); c.lineTo(252, 258); c.lineTo(252, 268); c.stroke();
    c.fillStyle = '#ffd94d'; c.fillRect(222, 282, 44, 5); }
  c.fillStyle = '#2e8f86'; roundRect(c, 336, 282, 36, 26, 6); c.fill();
  person(c, 404, 334, 0.95, '#ff9f43', '#8a5636', '#2e6e8e');
  person(c, 120, 334, 0.92, '#ff7ab6');
  cat(c, 556, 330, 0.95, '#3a3a55');
  plant(c, 44, 332, 0.8, '#2e9e5b', '#c25e3a', '#ffd94d');
}

export const SCENES = [
  { id: 'pasar', name: 'Pasar Lentera', sub: 'Night market · sate, es teh & kue', paint: pasar, diffs: [
    [66, 52, 'the moon turned crescent'], [304, 84, 'the big lantern changed colour'], [429, 80, 'the pink balloon vanished'],
    [112, 196, 'SATE became SOTO'], [496, 182, 'the KUE awning changed colour'], [196, 292, 'two bowls left the stack'], [414, 308, 'the cat slipped away']] },
  { id: 'pelabuhan', name: 'Pelabuhan Senja', sub: 'Harbour at dusk · boats & lighthouse', paint: pelabuhan, diffs: [
    [452, 132, 'the sun climbed higher'], [200, 122, 'the lighthouse beam went out'], [262, 208, 'the red sail turned teal'],
    [352, 258, 'an extra crate appeared'], [490, 232, 'the pier flag turned green'], [298, 58, 'two gulls flew off'], [344, 312, 'the buoy turned yellow']] },
  { id: 'rumah-kaca', name: 'Rumah Kaca', sub: 'Greenhouse · orchids under glass', paint: rumahKaca, diffs: [
    [304, 84, 'ANGGREK became MELATI'], [92, 252, 'the orchid blooms turned yellow'], [252, 292, 'the violet pot turned red'],
    [140, 172, 'a hanging plant vanished'], [316, 168, 'the butterfly fluttered off'], [312, 288, 'the watering can turned red'], [66, 232, 'the cactus flowered']] },
  { id: 'menara', name: 'Menara Jam Kota Tua', sub: 'Old-town clocktower · kopi & pigeons', paint: menara, diffs: [
    [318, 29, 'the tower flag turned gold'], [304, 152, 'the clock jumped ahead'], [304, 212, 'a tower window went dark'],
    [432, 222, 'a street lamp went out'], [96, 300, 'the bicycle turned red'], [462, 330, 'a pigeon wandered off'], [520, 238, 'KOPI became TEH']] },
  { id: 'terumbu', name: 'Terumbu Karang', sub: 'Coral reef · turtle, clownfish & pearl', paint: terumbu, diffs: [
    [84, 262, 'the coral turned violet'], [150, 120, 'the big fish turned red'], [468, 226, 'the turtle swam away'],
    [368, 322, 'the starfish vanished'], [138, 82, 'half the bubbles popped'], [82, 312, 'the shell turned gold'], [566, 294, 'the octopus turned teal']] },
  { id: 'stasiun', name: 'Stasiun Kereta Malam', sub: 'Night station · last train home', paint: stasiun, diffs: [
    [304, 92, 'the station changed its name'], [92, 86, 'the station clock jumped'], [398, 264, 'the train turned maroon'],
    [246, 229, 'a carriage window went dark'], [150, 176, 'YOGYA became SOLO'], [520, 180, 'the signal turned green'], [244, 284, 'the red suitcase vanished']] },
];
export const DIFF_R = 34;
