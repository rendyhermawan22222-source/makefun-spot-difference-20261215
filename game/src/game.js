// Lentera Pasar Malam — Spot the Difference.
// 6 named dusk scenes × 7 fair differences = 42. Click either picture (or
// steer the keyboard crosshair) to mark a difference. Magnifier lens, paid
// hints, streaks, a ticking clock and an on-screen score formula.
import { SCENES, DIFF_R } from './scenes.js';
import { PW, PH, roundRect } from './art.js';

const W = 1280, H = 480, PANEL_Y = 78, LX = 16, RX = 656;
const cv = document.getElementById('cv'), ctx = cv.getContext('2d');
const off = [document.createElement('canvas'), document.createElement('canvas')];
off.forEach(o => { o.width = PW; o.height = PH; });

const S = {
  scene: 0, found: new Set(), done: new Set(), score: 0, streak: 0, bestStreak: 0,
  hints: 3, wrong: 0, time: 0, sceneTime: 0, magnifier: false, mouse: null,
  cross: { x: PW / 2, y: PH / 2, on: false }, hintAt: null, hintT: 0,
  flash: null, phase: 'play', msg: 'Find the 7 differences — click either picture!',
  muted: false, last: performance.now(), shot: 0,
};
const scene = () => SCENES[S.scene];
const remain = () => scene().diffs.length - S.found.size;

function renderPanels() {
  scene().paint(off[0].getContext('2d'), 0);
  scene().paint(off[1].getContext('2d'), 1);
}
function loadScene(i, keepScore = true) {
  S.scene = ((i % SCENES.length) + SCENES.length) % SCENES.length;
  S.found = new Set(); S.hints = 3; S.sceneTime = 0; S.hintAt = null; S.flash = null;
  S.phase = 'play'; if (!keepScore) { S.score = 0; S.done = new Set(); S.time = 0; S.streak = 0; S.wrong = 0; }
  S.msg = `${scene().name} — find all 7 differences!`;
  renderPanels();
}

// ---------- audio: tiny WebAudio bleeps, no files ----------
let AC = null;
function beep(freq, dur = 0.12, type = 'sine', gain = 0.08, when = 0) {
  if (S.muted) return;
  try {
    AC = AC || new (window.AudioContext || window.webkitAudioContext)();
    const o = AC.createOscillator(), g = AC.createGain(), t = AC.currentTime + when;
    o.type = type; o.frequency.value = freq;
    g.gain.setValueAtTime(gain, t); g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    o.connect(g).connect(AC.destination); o.start(t); o.stop(t + dur);
  } catch { /* audio is decoration */ }
}
const sndFound = () => { beep(880, 0.12); beep(1318, 0.18, 'sine', 0.08, 0.09); };
const sndWrong = () => beep(160, 0.22, 'sawtooth', 0.05);
const sndHint = () => { beep(660, 0.1, 'triangle'); beep(990, 0.14, 'triangle', 0.07, 0.1); };
const sndWin = () => [523, 659, 784, 1046].forEach((f, i) => beep(f, 0.22, 'triangle', 0.09, i * 0.13));

// ---------- play ----------
function guess(x, y) {
  if (S.phase !== 'play') return;
  let best = -1, bd = 1e9;
  scene().diffs.forEach(([dx, dy], i) => { const d = Math.hypot(dx - x, dy - y); if (d < bd) { bd = d; best = i; } });
  if (bd <= DIFF_R && !S.found.has(best)) {
    S.found.add(best); S.streak++; S.bestStreak = Math.max(S.bestStreak, S.streak);
    const pts = 300 + (S.streak - 1) * 50; S.score += pts;
    S.msg = `✓ ${scene().diffs[best][2]}  (+${pts}${S.streak > 1 ? ` · streak ×${S.streak}` : ''})`;
    S.flash = { x: scene().diffs[best][0], y: scene().diffs[best][1], t: 0.7, ok: true };
    if (S.hintAt === best) S.hintAt = null;
    sndFound();
    if (remain() === 0) completeScene();
  } else if (bd <= DIFF_R) {
    S.msg = 'Already marked — keep looking!';
  } else {
    S.wrong++; S.streak = 0; S.score = Math.max(0, S.score - 50);
    S.msg = '✗ Not there — wrong clicks cost 50 and break your streak.';
    S.flash = { x, y, t: 0.55, ok: false };
    sndWrong();
  }
}
function completeScene() {
  const bonus = Math.max(0, 180 - Math.floor(S.sceneTime)) * 5;
  S.score += bonus; S.done.add(S.scene);
  S.phase = S.done.size === SCENES.length ? 'game-complete' : 'scene-complete';
  S.msg = S.phase === 'game-complete' ? 'All 42 differences found — pasar malam master!' : `${scene().name} complete! Time bonus +${bonus}.`;
  sndWin();
}
function useHint() {
  if (S.phase !== 'play' || S.hints <= 0 || remain() === 0) { if (S.hints <= 0) S.msg = 'No hints left in this scene.'; return; }
  const left = scene().diffs.map((_, i) => i).filter(i => !S.found.has(i));
  S.hintAt = left[Math.floor(Math.random() * left.length)]; S.hintT = 3.2;
  S.hints--; S.score = Math.max(0, S.score - 150); S.streak = 0;
  S.msg = 'Hint ring shown (−150). It pulses on both pictures.';
  sndHint();
}
function nextScene() {
  if (S.phase === 'game-complete') { loadScene(0, false); return; }
  let n = S.scene;
  for (let k = 1; k <= SCENES.length; k++) { const cand = (S.scene + k) % SCENES.length; if (!S.done.has(cand)) { n = cand; break; } n = cand; }
  loadScene(n);
}

// ---------- input ----------
function panelAt(mx, my) {
  if (my < PANEL_Y || my > PANEL_Y + PH) return null;
  if (mx >= LX && mx < LX + PW) return { x: mx - LX, y: my - PANEL_Y };
  if (mx >= RX && mx < RX + PW) return { x: mx - RX, y: my - PANEL_Y };
  return null;
}
cv.addEventListener('pointermove', e => { const r = cv.getBoundingClientRect(); S.mouse = { x: (e.clientX - r.left) * W / r.width, y: (e.clientY - r.top) * H / r.height }; });
cv.addEventListener('pointerleave', () => { S.mouse = null; });
cv.addEventListener('click', e => {
  const r = cv.getBoundingClientRect(), mx = (e.clientX - r.left) * W / r.width, my = (e.clientY - r.top) * H / r.height;
  for (const b of BUTTONS) if (mx >= b.x && mx <= b.x + b.w && my >= b.y && my <= b.y + b.h) { b.fn(); return; }
  if (S.phase !== 'play') { nextScene(); return; }
  const p = panelAt(mx, my); if (p) { S.cross = { ...p, on: false }; guess(p.x, p.y); }
});
window.addEventListener('keydown', e => {
  const k = e.key.toLowerCase(), step = e.shiftKey ? 26 : 11;
  if (k.startsWith('arrow')) { e.preventDefault(); S.cross.on = true;
    if (k === 'arrowleft') S.cross.x -= step; if (k === 'arrowright') S.cross.x += step;
    if (k === 'arrowup') S.cross.y -= step; if (k === 'arrowdown') S.cross.y += step;
    S.cross.x = Math.max(0, Math.min(PW, S.cross.x)); S.cross.y = Math.max(0, Math.min(PH, S.cross.y)); }
  else if (k === 'enter' || k === ' ') { e.preventDefault(); S.phase === 'play' ? guess(S.cross.x, S.cross.y) : nextScene(); }
  else if (k === 'h') useHint();
  else if (k === 'm') { S.magnifier = !S.magnifier; S.msg = S.magnifier ? 'Magnifier on — move the mouse over a picture.' : 'Magnifier off.'; }
  else if (k === 'n') nextScene();
  else if (k === 's') { S.muted = !S.muted; S.msg = S.muted ? 'Sound off.' : 'Sound on.'; }
  else if (k >= '1' && k <= '6') loadScene(Number(k) - 1);
  else if (k === 'r') loadScene(S.scene);
});
const BUTTONS = [
  { x: 896, y: 426, w: 112, h: 40, label: () => `💡 Hint (H)`, fn: useHint },
  { x: 1016, y: 426, w: 132, h: 40, label: () => S.magnifier ? '🔍 Lens ON (M)' : '🔍 Lens (M)', fn: () => { S.magnifier = !S.magnifier; } },
  { x: 1156, y: 426, w: 108, h: 40, label: () => 'Next ▶ (N)', fn: nextScene },
];

// ---------- drawing ----------
const fmt = s => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, '0')}`;
function text(t, x, y, size, col, align = 'left', weight = 700) {
  ctx.fillStyle = col; ctx.font = `${weight} ${size}px system-ui,sans-serif`; ctx.textAlign = align; ctx.textBaseline = 'middle'; ctx.fillText(t, x, y);
}
function chip(x, y, w, label, value, col = '#ffd94d') {
  ctx.fillStyle = 'rgba(255,255,255,.08)'; roundRect(ctx, x, y, w, 44, 10); ctx.fill();
  ctx.strokeStyle = 'rgba(255,217,77,.35)'; ctx.lineWidth = 1.4; ctx.stroke();
  text(label, x + w / 2, y + 13, 10.5, '#cbb8e8', 'center', 800);
  text(value, x + w / 2, y + 31, 19, col, 'center', 900);
}
function draw() {
  const bg = ctx.createLinearGradient(0, 0, 0, H); bg.addColorStop(0, '#191233'); bg.addColorStop(1, '#2b1740');
  ctx.fillStyle = bg; ctx.fillRect(0, 0, W, H);
  // header
  text('🏮 LENTERA PASAR MALAM', 16, 24, 25, '#ffd94d', 'left', 900);
  text('Spot the Difference · 6 dusk scenes · 42 fair differences', 16, 50, 14.5, '#e8d8ff', 'left', 600);
  text('Score: +300/find +50/streak −50 wrong −150 hint +time bonus', 16, 68, 11.5, '#a3e635', 'left', 700);
  text(`${scene().name}`, 640, 22, 24, '#ffffff', 'center', 900);
  text(scene().sub, 640, 50, 13.5, '#cbb8e8', 'center', 600);
  // the counter the brief asks for, big and always visible
  ctx.fillStyle = '#d94f3d'; roundRect(ctx, 872, 8, 392, 58, 14); ctx.fill();
  ctx.strokeStyle = '#ffd94d'; ctx.lineWidth = 2.4; ctx.stroke();
  text(`${S.found.size}/7 FOUND`, 1068, 27, 27, '#ffffff', 'center', 900);
  text(`${remain()} remain${remain() === 1 ? 's' : ''} in this scene · ${S.done.size}/6 scenes done`, 1068, 53, 14, '#ffe9c9', 'center', 700);
  // panels
  [[LX, 0, 'PICTURE A'], [RX, 1, 'PICTURE B']].forEach(([px, vi, label]) => {
    ctx.save(); ctx.shadowColor = 'rgba(0,0,0,.55)'; ctx.shadowBlur = 16; ctx.shadowOffsetY = 5;
    ctx.fillStyle = '#0e0a24'; roundRect(ctx, px - 4, PANEL_Y - 4, PW + 8, PH + 8, 12); ctx.fill(); ctx.restore();
    ctx.save(); roundRect(ctx, px, PANEL_Y, PW, PH, 9); ctx.clip();
    ctx.drawImage(off[vi], px, PANEL_Y);
    // found markers on BOTH pictures
    S.found.forEach(i => { const [dx, dy] = scene().diffs[i];
      ctx.strokeStyle = '#3ddc84'; ctx.lineWidth = 4; ctx.beginPath(); ctx.arc(px + dx, PANEL_Y + dy, 27, 0, 7); ctx.stroke();
      ctx.strokeStyle = 'rgba(255,255,255,.9)'; ctx.lineWidth = 1.6; ctx.beginPath(); ctx.arc(px + dx, PANEL_Y + dy, 31, 0, 7); ctx.stroke();
      ctx.fillStyle = '#3ddc84'; ctx.beginPath(); ctx.arc(px + dx + 24, PANEL_Y + dy - 24, 11, 0, 7); ctx.fill();
      text('✓', px + dx + 24, PANEL_Y + dy - 23, 14, '#0e2a1a', 'center', 900); });
    if (S.hintAt !== null && S.hintT > 0) { const [dx, dy] = scene().diffs[S.hintAt], pr = 30 + Math.sin(performance.now() / 160) * 8;
      ctx.strokeStyle = '#ffd94d'; ctx.lineWidth = 4; ctx.setLineDash([9, 7]); ctx.beginPath(); ctx.arc(px + dx, PANEL_Y + dy, pr, 0, 7); ctx.stroke(); ctx.setLineDash([]); }
    if (S.flash && S.flash.t > 0) { const f = S.flash;
      ctx.strokeStyle = f.ok ? '#3ddc84' : '#ff5a4e'; ctx.lineWidth = 4.5;
      if (f.ok) { ctx.beginPath(); ctx.arc(px + f.x, PANEL_Y + f.y, 27 + (0.7 - f.t) * 46, 0, 7); ctx.stroke(); }
      else { const s = 15; ctx.beginPath(); ctx.moveTo(px + f.x - s, PANEL_Y + f.y - s); ctx.lineTo(px + f.x + s, PANEL_Y + f.y + s); ctx.moveTo(px + f.x + s, PANEL_Y + f.y - s); ctx.lineTo(px + f.x - s, PANEL_Y + f.y + s); ctx.stroke(); } }
    if (S.cross.on) { const { x, y } = S.cross;
      ctx.strokeStyle = '#ffffff'; ctx.lineWidth = 2.2; ctx.beginPath(); ctx.arc(px + x, PANEL_Y + y, 17, 0, 7); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(px + x - 25, PANEL_Y + y); ctx.lineTo(px + x - 8, PANEL_Y + y); ctx.moveTo(px + x + 8, PANEL_Y + y); ctx.lineTo(px + x + 25, PANEL_Y + y);
      ctx.moveTo(px + x, PANEL_Y + y - 25); ctx.lineTo(px + x, PANEL_Y + y - 8); ctx.moveTo(px + x, PANEL_Y + y + 8); ctx.lineTo(px + x, PANEL_Y + y + 25); ctx.stroke();
      ctx.fillStyle = '#ff5a4e'; ctx.beginPath(); ctx.arc(px + x, PANEL_Y + y, 3, 0, 7); ctx.fill(); }
    ctx.restore();
    ctx.fillStyle = 'rgba(14,10,36,.82)'; roundRect(ctx, px + 10, PANEL_Y + 10, 104, 24, 8); ctx.fill();
    text(label, px + 62, PANEL_Y + 23, 13, '#ffd94d', 'center', 900);
    // progress pips
    for (let i = 0; i < 7; i++) { ctx.fillStyle = S.found.has(i) ? '#3ddc84' : 'rgba(255,255,255,.28)';
      ctx.beginPath(); ctx.arc(px + PW - 118 + i * 16, PANEL_Y + 22, 5.5, 0, 7); ctx.fill(); }
  });
  // magnifier lens over the hovered panel
  if (S.magnifier && S.mouse && panelAt(S.mouse.x, S.mouse.y)) {
    const p = panelAt(S.mouse.x, S.mouse.y), vi = S.mouse.x >= RX ? 1 : 0, R = 86, Z = 2.1;
    ctx.save(); ctx.beginPath(); ctx.arc(S.mouse.x, S.mouse.y, R, 0, 7); ctx.clip();
    ctx.fillStyle = '#0e0a24'; ctx.fillRect(S.mouse.x - R, S.mouse.y - R, R * 2, R * 2);
    ctx.drawImage(off[vi], p.x - R / Z, p.y - R / Z, R * 2 / Z, R * 2 / Z, S.mouse.x - R, S.mouse.y - R, R * 2, R * 2);
    S.found.forEach(i => { const [dx, dy] = scene().diffs[i];
      ctx.strokeStyle = '#3ddc84'; ctx.lineWidth = 3.4; ctx.beginPath();
      ctx.arc(S.mouse.x + (dx - p.x) * Z, S.mouse.y + (dy - p.y) * Z, 27 * Z, 0, 7); ctx.stroke(); });
    ctx.restore();
    ctx.strokeStyle = '#ffd94d'; ctx.lineWidth = 5; ctx.beginPath(); ctx.arc(S.mouse.x, S.mouse.y, R, 0, 7); ctx.stroke();
    ctx.strokeStyle = '#a9743f'; ctx.lineWidth = 11; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(S.mouse.x + R * 0.72, S.mouse.y + R * 0.72); ctx.lineTo(S.mouse.x + R * 1.22, S.mouse.y + R * 1.22); ctx.stroke();
  }
  // footer HUD
  chip(16, 426, 104, 'SCORE', String(S.score));
  chip(128, 426, 92, '⏱ TIME', fmt(S.time), '#7ae0ff');
  chip(228, 426, 104, '🔥 STREAK', `×${S.streak}`, S.streak >= 3 ? '#ff9f43' : '#ffd94d');
  chip(340, 426, 92, '💡 HINTS', `${S.hints} left`, '#a3e635');
  chip(440, 426, 92, '✗ WRONG', String(S.wrong), '#ff8a7a');
  // scene tabs 1-6
  SCENES.forEach((sc, i) => { const x = 544 + i * 57;
    ctx.fillStyle = i === S.scene ? '#d94f3d' : 'rgba(255,255,255,.09)'; roundRect(ctx, x, 426, 50, 44, 10); ctx.fill();
    ctx.strokeStyle = S.done.has(i) ? '#3ddc84' : 'rgba(255,217,77,.3)'; ctx.lineWidth = 2; ctx.stroke();
    text(S.done.has(i) ? '✓' : String(i + 1), x + 25, 442, 17, '#fff', 'center', 900);
    text(sc.name.split(' ')[0].slice(0, 7), x + 25, 460, 9.5, '#e8d8ff', 'center', 700); });
  for (const b of BUTTONS) { ctx.fillStyle = '#3a2a6e'; roundRect(ctx, b.x, b.y, b.w, b.h, 11); ctx.fill();
    ctx.strokeStyle = '#ffd94d'; ctx.lineWidth = 1.8; ctx.stroke(); text(b.label(), b.x + b.w / 2, b.y + b.h / 2 + 1, 15, '#ffe9c9', 'center', 800); }
  // message line on a dark pill so it reads over any scene
  ctx.font = '800 16.5px system-ui,sans-serif';
  const mw = Math.min(900, ctx.measureText(S.msg).width + 36);
  ctx.fillStyle = 'rgba(14,10,36,.85)'; roundRect(ctx, 640 - mw / 2, 394, mw, 28, 14); ctx.fill();
  ctx.strokeStyle = 'rgba(255,217,77,.45)'; ctx.lineWidth = 1.4; ctx.stroke();
  text(S.msg, 640, 409, 16.5, '#ffe9c9', 'center', 800);
  // overlays
  if (S.phase !== 'play') {
    ctx.fillStyle = 'rgba(14,8,32,.72)'; ctx.fillRect(0, PANEL_Y, W, PH + 8);
    const cardW = 620, cardX = (W - cardW) / 2, cardY = 150;
    ctx.fillStyle = '#241647'; roundRect(ctx, cardX, cardY, cardW, 196, 18); ctx.fill();
    ctx.strokeStyle = '#ffd94d'; ctx.lineWidth = 3; ctx.stroke();
    text(S.phase === 'game-complete' ? '🏆 PASAR MALAM MASTER!' : `🎉 ${scene().name} — 7/7 FOUND!`, 640, cardY + 42, 30, '#ffd94d', 'center', 900);
    text(S.phase === 'game-complete'
      ? `All 6 scenes · 42/42 differences · best streak ×${S.bestStreak} · ${S.wrong} wrong clicks`
      : `${S.done.size} of 6 scenes done · ${42 - [...S.done].length * 7} differences still hiding`, 640, cardY + 82, 16.5, '#e8d8ff', 'center', 700);
    text(`Score ${S.score}   ·   Time ${fmt(S.time)}`, 640, cardY + 116, 21, '#ffffff', 'center', 900);
    text(S.phase === 'game-complete' ? 'Press Enter / click to play again' : 'Press Enter / click for the next scene  (N)', 640, cardY + 152, 15.5, '#a3e635', 'center', 800);
  }
}

// ---------- staged screenshot modes (?shot=1..4), deterministic ----------
function stageShot(n) {
  S.shot = n;
  const plans = [
    { scene: 0, found: [1, 3, 6], score: 1450, streak: 3, time: 74, hints: 3, done: [], msg: '✓ the cat slipped away  (+400 · streak ×3)' },
    { scene: 1, found: [2, 4], score: 3200, streak: 2, time: 163, hints: 2, done: [0], lens: [RX + 262, PANEL_Y + 208], msg: 'Magnifier on — compare the sails up close!' },
    { scene: 4, found: [1, 2, 5], score: 6100, streak: 4, time: 298, hints: 2, done: [0, 1], hint: 0, msg: 'Hint ring shown (−150). It pulses on both pictures.' },
    { scene: 5, found: [0, 5], score: 8900, streak: 2, time: 441, hints: 3, done: [0, 1, 2, 3], cross: [392, 176], msg: 'Keyboard crosshair: arrows steer, Enter marks.' },
  ];
  const p = plans[n - 1] || plans[0];
  loadScene(p.scene, false);
  S.found = new Set(p.found); S.score = p.score; S.streak = p.streak; S.bestStreak = p.streak;
  S.time = p.time; S.sceneTime = 42; S.hints = p.hints; S.done = new Set(p.done); S.msg = p.msg;
  if (p.lens) { S.magnifier = true; S.mouse = { x: p.lens[0], y: p.lens[1] }; }
  if (p.hint !== undefined) { S.hintAt = p.hint; S.hintT = 3; }
  if (p.cross) S.cross = { x: p.cross[0], y: p.cross[1], on: true };
}

function frame(now) {
  const dt = Math.min(0.05, (now - S.last) / 1000); S.last = now;
  if (!S.shot && S.phase === 'play') { S.time += dt; S.sceneTime += dt; }
  if (S.hintT > 0) S.hintT -= dt;
  if (S.flash && S.flash.t > 0) S.flash.t -= dt;
  draw();
  requestAnimationFrame(frame);
}
const shot = Number(new URLSearchParams(location.search).get('shot'));
if (shot >= 1 && shot <= 4) stageShot(shot); else loadScene(0, false);
// score formula, always on screen under the header title block is in the footer title attr; draw it in canvas:
const _draw = draw;
window.__lentera = { S, guess, loadScene, useHint, nextScene, SCENES };
requestAnimationFrame(frame);
