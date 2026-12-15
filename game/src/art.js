// Lentera Pasar Malam — procedural canvas art helpers.
// Every scene is drawn with vector shapes at panel size 608x340; no images,
// no fonts beyond system sans, no network. Seeded RNG keeps renders identical.
export const PW = 608, PH = 340;

export function rng(seed) {
  let a = seed >>> 0;
  return () => { a |= 0; a = (a + 0x6D2B79F5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
}
export const pick = (v, a, b) => (v ? b : a);

export function sky(c, top, mid, bot) {
  const g = c.createLinearGradient(0, 0, 0, PH);
  g.addColorStop(0, top); g.addColorStop(0.55, mid); g.addColorStop(1, bot);
  c.fillStyle = g; c.fillRect(0, 0, PW, PH);
}
export function stars(c, seed, n = 70, ymax = 170) {
  const r = rng(seed); c.fillStyle = '#fff8e0';
  for (let i = 0; i < n; i++) { c.globalAlpha = 0.35 + r() * 0.65; const s = r() < 0.12 ? 2.4 : 1.4; c.fillRect(r() * PW, r() * ymax, s, s); }
  c.globalAlpha = 1;
}
export function moon(c, x, y, r, crescent, col = '#ffe9a8') {
  c.save(); c.shadowColor = col; c.shadowBlur = 26;
  c.fillStyle = col; c.beginPath(); c.arc(x, y, r, 0, 7); c.fill(); c.restore();
  c.fillStyle = 'rgba(210,170,90,.45)';
  [[-0.35, -0.2, 0.18], [0.25, 0.3, 0.13], [0.4, -0.35, 0.1]].forEach(([dx, dy, s]) => { c.beginPath(); c.arc(x + dx * r, y + dy * r, s * r, 0, 7); c.fill(); });
  if (crescent) { c.fillStyle = '#2a2350'; c.beginPath(); c.arc(x + r * 0.55, y - r * 0.25, r * 0.85, 0, 7); c.fill(); }
}
export function lantern(c, x, y, r, col, glow = true) {
  if (glow) { const g = c.createRadialGradient(x, y, 1, x, y, r * 3.2); g.addColorStop(0, col + 'aa'); g.addColorStop(1, col + '00'); c.fillStyle = g; c.beginPath(); c.arc(x, y, r * 3.2, 0, 7); c.fill(); }
  c.fillStyle = col; c.beginPath(); c.ellipse(x, y, r * 0.82, r, 0, 0, 7); c.fill();
  c.strokeStyle = 'rgba(90,30,10,.55)'; c.lineWidth = 1.2;
  for (const k of [-0.5, 0, 0.5]) { c.beginPath(); c.ellipse(x, y, Math.abs(k) * r * 0.82 + 1, r, 0, 0, 7); c.stroke(); }
  c.fillStyle = '#7a3b12'; c.fillRect(x - r * 0.4, y - r - 3, r * 0.8, 4); c.fillRect(x - r * 0.4, y + r - 1, r * 0.8, 4);
  c.strokeStyle = '#e8b34b'; c.lineWidth = 1.6; c.beginPath(); c.moveTo(x, y + r + 3); c.lineTo(x, y + r + 11); c.stroke();
  c.fillStyle = '#ffe9a8'; c.beginPath(); c.arc(x, y, r * 0.32, 0, 7); c.fill();
}
export function lanternString(c, x0, y0, x1, y1, sag, n, cols, seed = 7, r = 11) {
  const r2 = rng(seed);
  c.strokeStyle = 'rgba(20,14,40,.8)'; c.lineWidth = 1.6; c.beginPath();
  for (let i = 0; i <= 24; i++) { const t = i / 24, x = x0 + (x1 - x0) * t, y = y0 + (y1 - y0) * t + Math.sin(t * Math.PI) * sag; i ? c.lineTo(x, y) : c.moveTo(x, y); }
  c.stroke();
  for (let i = 0; i < n; i++) {
    const t = (i + 0.5) / n, x = x0 + (x1 - x0) * t, y = y0 + (y1 - y0) * t + Math.sin(t * Math.PI) * sag;
    lantern(c, x, y + r + 4, r * (0.85 + r2() * 0.3), cols[i % cols.length]);
  }
}
export function sign(c, x, y, w, h, text, bg, fg, size = 17) {
  c.fillStyle = bg; roundRect(c, x - w / 2, y - h / 2, w, h, 6); c.fill();
  c.strokeStyle = fg; c.lineWidth = 2; roundRect(c, x - w / 2 + 3, y - h / 2 + 3, w - 6, h - 6, 4); c.stroke();
  c.fillStyle = fg; c.font = `800 ${size}px system-ui,sans-serif`; c.textAlign = 'center'; c.textBaseline = 'middle';
  c.fillText(text, x, y + 1);
}
export function roundRect(c, x, y, w, h, r) {
  c.beginPath(); c.moveTo(x + r, y); c.arcTo(x + w, y, x + w, y + h, r); c.arcTo(x + w, y + h, x, y + h, r);
  c.arcTo(x, y + h, x, y, r); c.arcTo(x, y, x + w, y, r); c.closePath();
}
export function person(c, x, y, s, shirt, skin = '#c98a5a', hat = null) {
  c.fillStyle = '#2b2340'; c.fillRect(x - 5 * s, y - 26 * s, 4.4 * s, 26 * s); c.fillRect(x + 1 * s, y - 26 * s, 4.4 * s, 26 * s);
  c.fillStyle = shirt; roundRect(c, x - 8 * s, y - 52 * s, 16 * s, 28 * s, 5 * s); c.fill();
  c.strokeStyle = shirt; c.lineWidth = 4.6 * s; c.lineCap = 'round';
  c.beginPath(); c.moveTo(x - 7 * s, y - 48 * s); c.lineTo(x - 13 * s, y - 30 * s); c.stroke();
  c.beginPath(); c.moveTo(x + 7 * s, y - 48 * s); c.lineTo(x + 13 * s, y - 32 * s); c.stroke();
  c.fillStyle = skin; c.beginPath(); c.arc(x, y - 60 * s, 7.5 * s, 0, 7); c.fill();
  c.fillStyle = '#241a2e'; c.beginPath(); c.arc(x, y - 63 * s, 7.5 * s, Math.PI, 0); c.fill();
  if (hat) { c.fillStyle = hat; c.beginPath(); c.ellipse(x, y - 65 * s, 12 * s, 3.4 * s, 0, 0, 7); c.fill(); c.fillRect(x - 6 * s, y - 72 * s, 12 * s, 7 * s); }
}
export function cat(c, x, y, s, col = '#f2a541') {
  c.fillStyle = col;
  c.beginPath(); c.ellipse(x, y - 9 * s, 13 * s, 9 * s, 0, 0, 7); c.fill();
  c.beginPath(); c.arc(x + 12 * s, y - 17 * s, 7.5 * s, 0, 7); c.fill();
  for (const d of [-4, 4]) { c.beginPath(); c.moveTo(x + (12 + d - 3) * s, y - 22 * s); c.lineTo(x + (12 + d) * s, y - 29 * s); c.lineTo(x + (12 + d + 3) * s, y - 22 * s); c.fill(); }
  c.strokeStyle = col; c.lineWidth = 4 * s; c.lineCap = 'round';
  c.beginPath(); c.moveTo(x - 12 * s, y - 10 * s); c.quadraticCurveTo(x - 22 * s, y - 22 * s, x - 16 * s, y - 30 * s); c.stroke();
  c.fillStyle = '#241a2e'; c.beginPath(); c.arc(x + 15 * s, y - 18 * s, 1.4 * s, 0, 7); c.fill();
  c.strokeStyle = 'rgba(120,60,10,.6)'; c.lineWidth = 2 * s;
  for (const d of [-5, 0, 5]) { c.beginPath(); c.moveTo(x + d * s, y - 17 * s); c.lineTo(x + d * s, y - 9 * s); c.stroke(); }
}
export function crate(c, x, y, w, col = '#a9743f') {
  c.fillStyle = col; c.fillRect(x - w / 2, y - w * 0.72, w, w * 0.72);
  c.strokeStyle = 'rgba(70,40,15,.7)'; c.lineWidth = 2; c.strokeRect(x - w / 2, y - w * 0.72, w, w * 0.72);
  c.beginPath(); c.moveTo(x - w / 2, y - w * 0.72); c.lineTo(x + w / 2, y); c.moveTo(x + w / 2, y - w * 0.72); c.lineTo(x - w / 2, y); c.stroke();
}
export function plant(c, x, y, s, leaf = '#2e9e5b', pot = '#c25e3a', flower = null) {
  c.fillStyle = pot; c.beginPath(); c.moveTo(x - 13 * s, y - 20 * s); c.lineTo(x + 13 * s, y - 20 * s); c.lineTo(x + 9 * s, y); c.lineTo(x - 9 * s, y); c.closePath(); c.fill();
  c.fillStyle = 'rgba(0,0,0,.18)'; c.fillRect(x - 13 * s, y - 20 * s, 26 * s, 5 * s);
  c.strokeStyle = leaf; c.lineWidth = 3 * s; c.lineCap = 'round';
  const r = rng(x * 3 + y);
  for (let i = 0; i < 9; i++) {
    const a = -Math.PI / 2 + (i - 4) * 0.34, len = (30 + r() * 22) * s;
    const tx = x + Math.cos(a) * len, ty = y - 20 * s + Math.sin(a) * len;
    c.beginPath(); c.moveTo(x, y - 20 * s); c.quadraticCurveTo(x + Math.cos(a) * len * 0.5, y - 20 * s + Math.sin(a) * len * 0.7, tx, ty); c.stroke();
    c.fillStyle = leaf; c.beginPath(); c.ellipse(tx, ty, 7 * s, 3.6 * s, a, 0, 7); c.fill();
    if (flower && i % 3 === 0) { c.fillStyle = flower; for (let p = 0; p < 5; p++) { const pa = p / 5 * 6.283; c.beginPath(); c.arc(tx + Math.cos(pa) * 4 * s, ty + Math.sin(pa) * 4 * s, 3.4 * s, 0, 7); c.fill(); } c.fillStyle = '#ffe9a8'; c.beginPath(); c.arc(tx, ty, 2.6 * s, 0, 7); c.fill(); }
  }
}
export function fish(c, x, y, s, col, dir = 1, stripe = '#ffffff') {
  c.save(); c.translate(x, y); c.scale(dir * s, s);
  c.fillStyle = col; c.beginPath(); c.ellipse(0, 0, 17, 9.5, 0, 0, 7); c.fill();
  c.beginPath(); c.moveTo(-15, 0); c.lineTo(-26, -10); c.lineTo(-26, 10); c.closePath(); c.fill();
  c.beginPath(); c.moveTo(-2, -8); c.lineTo(5, -15); c.lineTo(9, -7); c.closePath(); c.fill();
  c.fillStyle = stripe; c.fillRect(2, -8.6, 5, 17.2);
  c.fillStyle = '#10203a'; c.beginPath(); c.arc(10, -2, 2.1, 0, 7); c.fill();
  c.fillStyle = '#fff'; c.beginPath(); c.arc(10.7, -2.7, 0.8, 0, 7); c.fill();
  c.restore();
}
export function clockFace(c, x, y, r, hour, minute, ring = '#e8b34b') {
  c.fillStyle = '#fff6dd'; c.beginPath(); c.arc(x, y, r, 0, 7); c.fill();
  c.strokeStyle = ring; c.lineWidth = r * 0.14; c.stroke();
  c.fillStyle = '#3a2c18';
  for (let i = 0; i < 12; i++) { const a = i / 12 * 6.283; c.beginPath(); c.arc(x + Math.sin(a) * r * 0.8, y - Math.cos(a) * r * 0.8, i % 3 ? r * 0.045 : r * 0.075, 0, 7); c.fill(); }
  const ha = ((hour % 12) + minute / 60) / 12 * 6.283, ma = minute / 60 * 6.283;
  c.strokeStyle = '#2b1d0e'; c.lineCap = 'round';
  c.lineWidth = r * 0.13; c.beginPath(); c.moveTo(x, y); c.lineTo(x + Math.sin(ha) * r * 0.52, y - Math.cos(ha) * r * 0.52); c.stroke();
  c.lineWidth = r * 0.09; c.beginPath(); c.moveTo(x, y); c.lineTo(x + Math.sin(ma) * r * 0.78, y - Math.cos(ma) * r * 0.78); c.stroke();
  c.fillStyle = '#c23b2e'; c.beginPath(); c.arc(x, y, r * 0.1, 0, 7); c.fill();
}
export function lampPost(c, x, y, h, lit = true) {
  c.strokeStyle = '#1d1830'; c.lineWidth = 5; c.lineCap = 'round';
  c.beginPath(); c.moveTo(x, y); c.lineTo(x, y - h); c.stroke();
  c.fillStyle = '#1d1830'; c.fillRect(x - 9, y - 4, 18, 5);
  if (lit) { const g = c.createRadialGradient(x, y - h - 8, 1, x, y - h - 8, 46); g.addColorStop(0, 'rgba(255,214,120,.85)'); g.addColorStop(1, 'rgba(255,214,120,0)'); c.fillStyle = g; c.beginPath(); c.arc(x, y - h - 8, 46, 0, 7); c.fill(); }
  c.fillStyle = lit ? '#ffe1a0' : '#5a5470'; c.beginPath(); c.arc(x, y - h - 8, 8, 0, 7); c.fill();
  c.strokeStyle = '#1d1830'; c.lineWidth = 2.4; c.stroke();
  c.fillStyle = '#1d1830'; c.beginPath(); c.moveTo(x - 11, y - h - 13); c.lineTo(x, y - h - 24); c.lineTo(x + 11, y - h - 13); c.closePath(); c.fill();
}
export function bunting(c, x0, y0, x1, y1, sag, cols) {
  c.strokeStyle = 'rgba(20,14,40,.75)'; c.lineWidth = 1.6; c.beginPath();
  for (let i = 0; i <= 24; i++) { const t = i / 24, x = x0 + (x1 - x0) * t, y = y0 + (y1 - y0) * t + Math.sin(t * Math.PI) * sag; i ? c.lineTo(x, y) : c.moveTo(x, y); }
  c.stroke();
  for (let i = 0; i < 11; i++) {
    const t = (i + 0.5) / 11, x = x0 + (x1 - x0) * t, y = y0 + (y1 - y0) * t + Math.sin(t * Math.PI) * sag;
    c.fillStyle = cols[i % cols.length]; c.beginPath(); c.moveTo(x - 9, y); c.lineTo(x + 9, y); c.lineTo(x, y + 17); c.closePath(); c.fill();
  }
}
export function ground(c, y, col, speckleSeed = 3) {
  c.fillStyle = col; c.fillRect(0, y, PW, PH - y);
  const r = rng(speckleSeed); c.fillStyle = 'rgba(255,255,255,.10)';
  for (let i = 0; i < 90; i++) c.fillRect(r() * PW, y + r() * (PH - y), 5 + r() * 12, 2);
}
