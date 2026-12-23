// 錄影畫面合成（主遊戲與蜜糖之家共用）：把「上螢幕＋下螢幕」或「蜜糖之家整頁」合成到同一張畫布再錄。
//   - 上螢幕（遊戲畫布）每一格即時畫；下螢幕與介面用自己的描圖程式照著網頁元素重畫，分段做、不卡遊戲。
//   - 進出蜜糖之家時只換來源，不停止錄影；聲音也接到同一條音軌。
'use strict';
(function () {
  const MAIN = (() => { try { return typeof REC !== 'undefined' && typeof AB !== 'undefined' && !!document.getElementById('c') } catch (e) { return false } })();
  const TOUCH = (() => { try { return matchMedia('(pointer:coarse)').matches || navigator.maxTouchPoints > 0 } catch (e) { return false } })();
  const KEY = 'erinn_recmode';
  const SKIP = new Set(['m21rec', 'm21toast', 'fu-busy', 'cloudChip', 'boot', 'sa', 'petLoadCss']);
  const LIVE = new Set(['c', 'cv']);
  let MODE = 'dual'; try { if (localStorage.getItem(KEY) === 'battle') MODE = 'battle' } catch (e) { }

  // ---------- 小工具 ----------
  const mk = (w, h) => { const c = document.createElement('canvas'); c.width = Math.max(1, Math.round(w)); c.height = Math.max(1, Math.round(h)); c.lang = document.documentElement.lang || 'zh-Hant'; return c };
  const pf = v => parseFloat(v) || 0;
  function split(s, sep) { const o = []; let d = 0, b = ''; for (const ch of s) { if (ch === '(') d++; else if (ch === ')') d--; if (!d && (sep === ' ' ? ch === ' ' : ch === sep)) { if (b.trim()) o.push(b.trim()); b = '' } else b += ch } if (b.trim()) o.push(b.trim()); return o }
  const CLEAR = c => !c || c === 'transparent' || /^rgba\(.*,\s*0\)$/.test(c) || /\/\s*0\)$/.test(c);
  const FONT = cs => (cs.fontStyle === 'normal' ? '' : cs.fontStyle + ' ') + cs.fontWeight + ' ' + cs.fontSize + ' ' + cs.fontFamily; // cs.font 有時會是空字串，自己組
  const memo = (max, f) => { const m = new Map(); return k => { let v = m.get(k); if (v !== undefined) return v; v = f(k); if (m.size > max) m.clear(); m.set(k, v); return v } };
  const shadows = memo(400, s => !s || s === 'none' ? [] : split(s, ',').map(t => {
    const inset = /\binset\b/.test(t); t = t.replace(/\binset\b/, '').trim(); const m = t.match(/^((?:rgba?|color|hsla?|oklab|oklch|lab|lch)\([^)]*\)|#\w+|[a-z]+)?\s*(.*)$/i); let col = m && m[1], rest = m ? m[2] : t;
    const n = (rest.match(/-?[\d.]+(?:e-?\d+)?px|(?:^|\s)0(?=\s|$)/g) || []).map(pf); return { inset, col: col || '#000', x: n[0] || 0, y: n[1] || 0, b: n[2] || 0, s: n[3] || 0 } }));
  function rr(g, x, y, w, h, r) {
    if (w <= 0 || h <= 0) { g.rect(x, y, 0, 0); return }
    if (!r || !r.some(q => q[0] > 0)) { g.rect(x, y, w, h); return }
    const f = Math.min(1, w / Math.max(1e-6, r[0][0] + r[1][0]), w / Math.max(1e-6, r[3][0] + r[2][0]), h / Math.max(1e-6, r[0][1] + r[3][1]), h / Math.max(1e-6, r[1][1] + r[2][1]));
    const c = r.map(q => [q[0] * f, q[1] * f]); g.moveTo(x + c[0][0], y); g.lineTo(x + w - c[1][0], y);
    if (c[1][0]) g.ellipse(x + w - c[1][0], y + c[1][1], c[1][0], c[1][1], 0, -Math.PI / 2, 0); g.lineTo(x + w, y + h - c[2][1]);
    if (c[2][0]) g.ellipse(x + w - c[2][0], y + h - c[2][1], c[2][0], c[2][1], 0, 0, Math.PI / 2); g.lineTo(x + c[3][0], y + h);
    if (c[3][0]) g.ellipse(x + c[3][0], y + h - c[3][1], c[3][0], c[3][1], 0, Math.PI / 2, Math.PI); g.lineTo(x, y + c[0][1]);
    if (c[0][0]) g.ellipse(x + c[0][0], y + c[0][1], c[0][0], c[0][1], 0, Math.PI, Math.PI * 1.5); g.closePath();
  }
  function radii(cs, w, h) { const one = v => { const p = v.split(' '), a = p[0], b = p[1] || p[0]; return [a.endsWith('%') ? pf(a) / 100 * w : pf(a), b.endsWith('%') ? pf(b) / 100 * h : pf(b)] }; return [one(cs.borderTopLeftRadius), one(cs.borderTopRightRadius), one(cs.borderBottomRightRadius), one(cs.borderBottomLeftRadius)] }
  const shr = (r, t, ri, b, l) => [[Math.max(0, r[0][0] - l), Math.max(0, r[0][1] - t)], [Math.max(0, r[1][0] - ri), Math.max(0, r[1][1] - t)], [Math.max(0, r[2][0] - ri), Math.max(0, r[2][1] - b)], [Math.max(0, r[3][0] - l), Math.max(0, r[3][1] - b)]];
  const IMGS = new Map();
  function bgImg(url) { let im = IMGS.get(url); if (!im) { im = new Image(); im.src = url; if (IMGS.size > 200) IMGS.clear(); IMGS.set(url, im) } return im }
  const okUrl = u => { try { const q = new URL(u, location.href); return q.protocol === 'data:' || q.protocol === 'blob:' || q.origin === location.origin } catch (e) { return false } };

  // ---------- 漸層 ----------
  function stopsOf(parts, L, rep) {
    let st = []; for (const t of parts) { const m = t.match(/^((?:[a-z-]+\([^)]*\))|#\w+|[a-z]+)\s*(.*)$/i); if (!m) continue; const ps = m[2] ? m[2].split(/\s+/) : []; const v = p => p.endsWith('%') ? pf(p) / 100 : pf(p) / (L || 1); if (!ps.length) st.push([m[1], null]); for (const p of ps) st.push([m[1], v(p)]) }
    if (!st.length) return []; if (st[0][1] == null) st[0][1] = 0; if (st[st.length - 1][1] == null) st[st.length - 1][1] = 1;
    for (let i = 1; i < st.length; i++) if (st[i][1] == null) { let j = i; while (st[j][1] == null) j++; const a = st[i - 1][1], b = st[j][1]; for (let q = i; q < j; q++) st[q][1] = a + (b - a) * (q - i + 1) / (j - i + 1) }
    for (let i = 1; i < st.length; i++) st[i][1] = Math.max(st[i][1], st[i - 1][1]);
    if (rep) { const a = st[0][1], per = st[st.length - 1][1] - a; if (per > 0.0004) { const o = []; for (let n = -Math.ceil(a / per); n * per + a < 1 && o.length < 4000; n++) for (const [c, p] of st) o.push([c, p + n * per]); st = o } }
    return st }
  function addStops(gr, st) { for (const [c, p] of st) { if (p < 0 || p > 1) continue; try { gr.addColorStop(p, c) } catch (e) { } } if (st.length) { const a = st.filter(s => s[1] < 0).pop(); if (a) try { gr.addColorStop(0, a[0]) } catch (e) { } const b = st.find(s => s[1] > 1); if (b) try { gr.addColorStop(1, b[0]) } catch (e) { } } }
  function paintGrad(g, img, x, y, w, h) {
    const m = img.match(/^(repeating-)?(linear|radial)-gradient\((.*)\)$/s); if (!m) return; const parts = split(m[3], ','), rep = !!m[1];
    if (m[2] === 'linear') { let a = 180, h0 = parts[0]; if (/^-?[\d.]+(deg|turn|rad)$/.test(h0)) { a = pf(h0) * (h0.endsWith('turn') ? 360 : h0.endsWith('rad') ? 57.29578 : 1); parts.shift() } else if (/^to /.test(h0)) { const t = h0; const vx = /right/.test(t) ? 1 : /left/.test(t) ? -1 : 0, vy = /bottom/.test(t) ? 1 : /top/.test(t) ? -1 : 0; a = vx && vy ? Math.atan2(vx * h, -vy * w) * 57.29578 : vx ? (vx > 0 ? 90 : 270) : (vy > 0 ? 180 : 0); parts.shift() }
      const r = a / 57.29578, s = Math.sin(r), c = Math.cos(r), L = Math.abs(w * s) + Math.abs(h * c), cx = x + w / 2, cy = y + h / 2; const gr = g.createLinearGradient(cx - s * L / 2, cy + c * L / 2, cx + s * L / 2, cy - c * L / 2); addStops(gr, stopsOf(parts, L, rep)); g.fillStyle = gr; g.fillRect(x, y, w, h); return }
    let px = w / 2, py = h / 2, circle = false, side = 'farthest-corner', ex = null; const h0 = parts[0];
    if (/\bat\b|circle|ellipse|side|corner/.test(h0) || /^[\d.]+(px|%)/.test(h0)) { parts.shift(); const [sh, at] = h0.split(/\s*\bat\b\s*/); circle = /circle/.test(sh); const sm = sh.match(/(closest|farthest)-(side|corner)/); if (sm) side = sm[0]; const nums = sh.match(/[\d.]+(px|%)/g); if (nums) { ex = nums; if (nums.length === 1) circle = true }
      if (at) { const q = at.trim().split(/\s+/), f = (v, L) => v === 'center' ? L / 2 : v === 'left' || v === 'top' ? 0 : v === 'right' || v === 'bottom' ? L : v.endsWith('%') ? pf(v) / 100 * L : pf(v); px = f(q[0], w); py = f(q[1] || 'center', h) } }
    const dx = [Math.abs(px), Math.abs(w - px)], dy = [Math.abs(py), Math.abs(h - py)]; let rx, ry; const far = /^far/.test(side), pick = far ? Math.max : Math.min;
    if (ex) { rx = ex[0].endsWith('%') ? pf(ex[0]) / 100 * w : pf(ex[0]); ry = ex[1] ? (ex[1].endsWith('%') ? pf(ex[1]) / 100 * h : pf(ex[1])) : rx }
    else if (circle) { rx = ry = /side/.test(side) ? pick(...dx, ...dy) : Math.hypot(pick(...dx), pick(...dy)) } else { rx = pick(...dx); ry = pick(...dy); if (/corner/.test(side)) { rx *= Math.SQRT2; ry *= Math.SQRT2 } }
    rx = Math.max(rx, 0.01); ry = Math.max(ry, 0.01); g.save(); g.beginPath(); g.rect(x, y, w, h); g.clip(); g.translate(x + px, y + py); g.scale(1, ry / rx); const gr = g.createRadialGradient(0, 0, 0, 0, 0, rx); addStops(gr, stopsOf(parts, rx, rep)); g.fillStyle = gr; g.fillRect(-px - 1, (-py - 1) * rx / ry, w + 2, (h + 2) * rx / ry); g.restore() }
  function paintBg(g, cs, x, y, w, h) { // 回傳 false＝有圖還沒載入好
    let ok = true; const ims = split(cs.backgroundImage, ','), sz = split(cs.backgroundSize, ','), po = split(cs.backgroundPosition, ','), re = split(cs.backgroundRepeat, ',');
    for (let i = ims.length - 1; i >= 0; i--) { const im = ims[i]; if (im === 'none') continue; const s = sz[i % sz.length] || 'auto', p = (po[i % po.length] || '0% 0%').split(' '), rp = re[i % re.length] || 'repeat'; let src = null, iw = w, ih = h;
      const u = im.match(/^url\(["']?(.*?)["']?\)$/s); if (u) { const url = u[1].replace(/\\"/g, '"'); if (!okUrl(url)) continue; src = bgImg(url); if (!src.complete || !src.naturalWidth) { ok = ok && src.complete; continue } iw = src.naturalWidth; ih = src.naturalHeight }
      if (s === 'cover' || s === 'contain') { const f = (s === 'cover' ? Math.max : Math.min)(w / iw, h / ih); iw *= f; ih *= f } else if (s !== 'auto') { const q = s.split(' '), a = q[0] === 'auto' ? null : q[0].endsWith('%') ? pf(q[0]) / 100 * w : pf(q[0]), b = !q[1] || q[1] === 'auto' ? null : q[1].endsWith('%') ? pf(q[1]) / 100 * h : pf(q[1]), ar = ih / iw; if (a != null && b != null) { iw = a; ih = b } else if (a != null) { ih = src ? a * ar : h; iw = a } else if (b != null) { iw = src ? b / ar : w; ih = b } }
      if (iw < 0.5 || ih < 0.5) continue; const pos = (v, L, l) => { v = v || '0%'; if (v.endsWith('%')) return (L - l) * pf(v) / 100; const c = v.match(/calc\((-?[\d.]+)% ([+-]) ([\d.]+)px\)/); return c ? (L - l) * pf(c[1]) / 100 + (c[2] === '-' ? -1 : 1) * pf(c[3]) : pf(v) }; let bx = pos(p[0], w, iw), by = pos(p[1], h, ih); const nx = /no-repeat|repeat-y/.test(rp), ny = /no-repeat|repeat-x/.test(rp);
      let x0 = bx, y0 = by; if (!nx) { x0 = bx % iw; if (x0 > 0) x0 -= iw } if (!ny) { y0 = by % ih; if (y0 > 0) y0 -= ih } let n = 0;
      g.save(); g.beginPath(); g.rect(x, y, w, h); g.clip(); g.imageSmoothingEnabled = cs.imageRendering !== 'pixelated';
      for (let yy = y0; yy < h && n < 3000; yy += ih) { for (let xx = x0; xx < w && n < 3000; xx += iw, n++) { if (src) g.drawImage(src, x + xx, y + yy, iw, ih); else paintGrad(g, im, x + xx, y + yy, iw, ih); if (nx) break } if (ny) break } g.restore() }
    return ok }

  // ---------- 方框（背景、邊框、陰影）：畫一次就存成小圖重複用 ----------
  const DECO = new Map(); let decoPx = 0;
  function deco(cs, w, h, k) {
    const bw = [pf(cs.borderTopWidth), pf(cs.borderRightWidth), pf(cs.borderBottomWidth), pf(cs.borderLeftWidth)], bs = cs.boxShadow, bc = cs.backgroundColor, bi = cs.backgroundImage; const hasB = bw[0] || bw[1] || bw[2] || bw[3];
    if (!hasB && bs === 'none' && bi === 'none' && CLEAR(bc)) return null;
    const key = [Math.round(w * 4), Math.round(h * 4), k, bc, bi === 'none' ? '' : bi + cs.backgroundSize + cs.backgroundPosition + cs.backgroundRepeat, hasB ? cs.borderTopWidth + cs.borderRightWidth + cs.borderBottomWidth + cs.borderLeftWidth + cs.borderTopColor + cs.borderRightColor + cs.borderBottomColor + cs.borderLeftColor + cs.borderTopStyle : '', cs.borderTopLeftRadius + cs.borderTopRightRadius + cs.borderBottomRightRadius + cs.borderBottomLeftRadius, bs].join('|');
    let d = DECO.get(key); if (d) return d;
    const sh = shadows(bs); let pad = 1; for (const s of sh) if (!s.inset) pad = Math.max(pad, Math.max(Math.abs(s.x), Math.abs(s.y)) + s.b + s.s + 1); pad = Math.ceil(pad);
    const c = mk(Math.ceil((w + pad * 2) * k), Math.ceil((h + pad * 2) * k)), g = c.getContext('2d'); g.scale(k, k); g.translate(pad, pad); const R = radii(cs, w, h), FAR = 20000;
    for (let i = sh.length - 1; i >= 0; i--) { const s = sh[i]; if (s.inset) continue; g.save(); g.beginPath(); g.rect(-pad, -pad, w + pad * 2, h + pad * 2); rr(g, 0, 0, w, h, R); g.clip('evenodd'); const r2 = R.map(q => q.map(v => v ? Math.max(0, v + s.s) : 0));
      g.fillStyle = s.col; g.beginPath(); if (s.b) { g.shadowColor = s.col; g.shadowBlur = s.b * k; g.shadowOffsetX = FAR * k; g.fillStyle = '#000'; rr(g, s.x - s.s - FAR, s.y - s.s, w + s.s * 2, h + s.s * 2, r2) } else rr(g, s.x - s.s, s.y - s.s, w + s.s * 2, h + s.s * 2, r2); g.fill(); g.restore() }
    const px = bw[3], py = bw[0], pw = w - bw[1] - bw[3], ph = h - bw[0] - bw[2], Ri = shr(R, ...bw); let ok = true;
    if (!CLEAR(bc) || bi !== 'none') { g.save(); g.beginPath(); rr(g, 0, 0, w, h, R); g.clip(); if (!CLEAR(bc)) { g.fillStyle = bc; g.fillRect(0, 0, w, h) } if (bi !== 'none' && pw > 0 && ph > 0) ok = paintBg(g, cs, px, py, pw, ph); g.restore() }
    for (let i = sh.length - 1; i >= 0; i--) { const s = sh[i]; if (!s.inset || pw <= 0 || ph <= 0) continue; g.save(); g.beginPath(); rr(g, px, py, pw, ph, Ri); g.clip(); const r2 = Ri.map(q => q.map(v => Math.max(0, v - s.s))), o = s.b ? FAR : 0; if (s.b) { g.shadowColor = s.col; g.shadowBlur = s.b * k; g.shadowOffsetX = FAR * k; g.fillStyle = '#000' } else g.fillStyle = s.col; const M = s.b * 2 + Math.abs(s.x) + Math.abs(s.y) + Math.abs(s.s) + 20;
      g.beginPath(); g.rect(px - M - o, py - M, pw + M * 2, ph + M * 2); const iw = pw - s.s * 2, ih = ph - s.s * 2; if (iw > 0 && ih > 0) rr(g, px + s.x + s.s - o, py + s.y + s.s, iw, ih, r2); g.fill('evenodd'); g.restore() }
    if (hasB && cs.borderTopStyle !== 'none' || hasB) { const cols = [cs.borderTopColor, cs.borderRightColor, cs.borderBottomColor, cs.borderLeftColor], st = [cs.borderTopStyle, cs.borderRightStyle, cs.borderBottomStyle, cs.borderLeftStyle], same = bw.every(v => v === bw[0]) && cols.every(v => v === cols[0]);
      if (same && /dash|dot/.test(st[0])) { g.strokeStyle = cols[0]; g.lineWidth = bw[0]; g.setLineDash(st[0] === 'dotted' ? [bw[0], bw[0]] : [bw[0] * 3, bw[0] * 2.4]); g.beginPath(); rr(g, bw[0] / 2, bw[0] / 2, w - bw[0], h - bw[0], shr(R, bw[0] / 2, bw[0] / 2, bw[0] / 2, bw[0] / 2)); g.stroke(); g.setLineDash([]) }
      else { const ring = () => { g.beginPath(); rr(g, 0, 0, w, h, R); if (pw > 0 && ph > 0) rr(g, px, py, pw, ph, Ri); }; if (cols.every(v => v === cols[0])) { if (!CLEAR(cols[0])) { ring(); g.fillStyle = cols[0]; g.fill('evenodd') } }
        else { const q = [[[0, 0], [w, 0], [w - bw[1], py], [px, py]], [[w, 0], [w, h], [w - bw[1], h - bw[2]], [w - bw[1], py]], [[w, h], [0, h], [px, h - bw[2]], [w - bw[1], h - bw[2]]], [[0, h], [0, 0], [px, py], [px, h - bw[2]]]]; for (let i = 0; i < 4; i++) { if (!bw[i] || CLEAR(cols[i]) || st[i] === 'none') continue; g.save(); g.beginPath(); q[i].forEach((p, j) => j ? g.lineTo(...p) : g.moveTo(...p)); g.closePath(); g.clip(); ring(); g.fillStyle = cols[i]; g.fill('evenodd'); g.restore() } } } }
    d = { c, pad, w: c.width / k, h: c.height / k }; if (ok) { if (DECO.size > 500 || decoPx > 2.4e7) { DECO.clear(); decoPx = 0 } DECO.set(key, d); decoPx += c.width * c.height } return d }

  // ---------- 文字 ----------
  const FM = new Map(), LINES = new WeakMap();
  function fm(g, font) { let m = FM.get(font); if (!m) { const q = g.measureText('國g'); m = { a: q.fontBoundingBoxAscent || 0, d: q.fontBoundingBoxDescent || 0, sp: g.measureText(' ').width }; if (FM.size > 200) FM.clear(); FM.set(font, m) } return m }
  function lineSplit(n, rects, rng) { const d = n.data, c = LINES.get(n), sig = rects.length + '|' + Math.round(rects[0].width) + '|' + Math.round(rects[rects.length - 1].width); if (c && c.d === d && c.sig === sig) return c.L; const L = []; let i = 0, lt = null, b = ''; for (const ch of d) { rng.setStart(n, i); rng.setEnd(n, i + ch.length); i += ch.length; const q = rng.getClientRects(), r = q[q.length - 1]; if (r && r.width > 0) { if (lt != null && Math.abs(r.top - lt) > 3) { L.push(b); b = '' } lt = r.top } b += ch } L.push(b); LINES.set(n, { d, sig, L }); return L }
  function put(g, cs, s, x, y, k) { const ts = cs.textShadow; if (ts && ts !== 'none') { const L = shadows(ts); for (let i = L.length - 1; i >= 0; i--) { const q = L[i]; if (!q.b) { g.fillStyle = q.col; g.fillText(s, x + q.x, y + q.y) } else { g.save(); g.shadowColor = q.col; g.shadowBlur = q.b * k; g.shadowOffsetX = (q.x + 9000) * k; g.shadowOffsetY = q.y * k; g.fillStyle = '#000'; g.fillText(s, x - 9000, y); g.restore() } } } g.fillStyle = cs.color; g.fillText(s, x, y) }
  function text(E, n, cs) {
    const g = E.g; if (!n.data.trim()) return; const rng = n.ownerDocument.createRange(); rng.selectNodeContents(n); const R = [...rng.getClientRects()].filter(r => r.width > 0 && r.height > 0); if (!R.length) return;
    if (cs.color && CLEAR(cs.color)) return; const pre = /^pre/.test(cs.whiteSpace); let L = [n.data]; const vert = /^vertical/.test(cs.writingMode); if (!vert && R.length > 1 && R.some(r => Math.abs(r.top - R[0].top) > 3)) L = lineSplit(n, R, rng);
    g.font = FONT(cs); try { g.letterSpacing = cs.letterSpacing === 'normal' ? '0px' : cs.letterSpacing } catch (e) { } g.textBaseline = 'alphabetic'; const m = fm(g, FONT(cs));
    for (let i = 0; i < L.length && i < R.length; i++) { const r = R[i], x0 = r.left + E.dx, y0 = r.top + E.dy; let raw = L[i], s = pre ? raw.replace(/\n/g, '') : raw.replace(/\s+/g, ' ').trim(); if (!s) continue; if (cs.textTransform === 'uppercase') s = s.toUpperCase();
      if (E.M || vert) { g.save(); g.translate(x0 + r.width / 2, y0 + r.height / 2); if (E.M) g.transform(E.M[0], E.M[1], E.M[2], E.M[3], 0, 0); if (vert) g.rotate(Math.PI / 2); g.textAlign = 'center'; put(g, cs, s, 0, (m.a - m.d) / 2, E.k); g.restore(); g.textAlign = 'left' }
      else { let x = x0; if (!pre && /^\s/.test(raw) && r.width - g.measureText(s).width > m.sp * 0.6) x += m.sp; put(g, cs, s, x, y0 + r.height / 2 + (m.a - m.d) / 2, E.k) } } }

  // ---------- 走訪網頁元素（可中斷，分段畫） ----------
  const hit = (r, c) => r.right > c[0] && r.left < c[2] && r.bottom > c[1] && r.top < c[3];
  function fitRect(cs, sw, sh, x, y, w, h) { const f = cs.objectFit; if (!sw || !sh || f === 'fill' || !f) return [x, y, w, h]; const q = f === 'cover' ? Math.max(w / sw, h / sh) : f === 'none' ? 1 : f === 'scale-down' ? Math.min(1, w / sw, h / sh) : Math.min(w / sw, h / sh); return [x + (w - sw * q) / 2, y + (h - sh * q) / 2, sw * q, sh * q] }
  function pseudo(E, el, which, bx) { const cs = E.win.getComputedStyle(el, which); if (!cs || cs.content === 'none' || cs.display === 'none') return; const o = pf(cs.opacity); if (o < 0.02) return; const w = pf(cs.width) + (cs.boxSizing === 'border-box' ? 0 : pf(cs.borderLeftWidth) + pf(cs.borderRightWidth)), h = pf(cs.height) + (cs.boxSizing === 'border-box' ? 0 : pf(cs.borderTopWidth) + pf(cs.borderBottomWidth)); if (w <= 0 || h <= 0) return; const d = deco(cs, w, h, E.k); if (!d) return; const g = E.g; g.save(); g.globalAlpha = E.al * o; g.drawImage(d.c, bx[0] + pf(cs.left) + pf(cs.marginLeft) - d.pad, bx[1] + pf(cs.top) + pf(cs.marginTop) - d.pad, d.w, d.h); g.restore() }
  const PSE = { 'nds-lcd': '::after', 'nds-stone-wrap': '::before', 'nds-ann-bubble': '::before' };
  const SVGC = new Map();
  function* paint(E, el, cs) {
    if (performance.now() > E.end) yield;
    if (cs.display === 'none' || (el.id && SKIP.has(el.id)) || (el.dataset && el.dataset.norec)) return; const op = pf(cs.opacity); if (op < 0.02) return;
    const g = E.g, tag = el.tagName, r = el.getBoundingClientRect(), vis = cs.visibility !== 'hidden'; const cr = [E.cr[0] - E.dx, E.cr[1] - E.dy, E.cr[2] - E.dx, E.cr[3] - E.dy], inn = cs.display === 'contents' || hit(r, cr); const clips = !/^visible/.test(cs.overflowX) || !/^visible/.test(cs.overflowY);
    if (!inn && clips) return;
    const sv = { al: E.al, M: E.M, cr: E.cr, fl: E.fl }; E.al *= op; if (cs.transform !== 'none') { const m = cs.transform.match(/^matrix\(([^)]*)\)/); if (m) { const v = m[1].split(',').map(Number), P = E.M || [1, 0, 0, 1], N = [P[0] * v[0] + P[2] * v[1], P[1] * v[0] + P[3] * v[1], P[0] * v[2] + P[2] * v[3], P[1] * v[2] + P[3] * v[3]]; E.M = Math.abs(N[0] - 1) + Math.abs(N[3] - 1) + Math.abs(N[1]) + Math.abs(N[2]) < 0.002 ? null : N } }
    g.save(); g.globalAlpha = E.al; if (cs.filter !== 'none') { E.fl = (E.fl ? E.fl + ' ' : '') + cs.filter; try { g.filter = E.fl } catch (e) { } }
    // 自己的座標：有旋轉時以中心點為準
    const M = E.M, w = M ? (el.offsetWidth || r.width) : r.width, h = M ? (el.offsetHeight || r.height) : r.height; const cx = r.left + r.width / 2 + E.dx, cy = r.top + r.height / 2 + E.dy; const X0 = M ? -w / 2 : r.left + E.dx, Y0 = M ? -h / 2 : r.top + E.dy; const enter = () => { if (M) g.transform(M[0], M[1], M[2], M[3], cx, cy) };
    if (inn && vis && r.width > 0 && r.height > 0) { g.save(); enter(); const d = deco(cs, w, h, E.k); if (d) g.drawImage(d.c, X0 - d.pad, Y0 - d.pad, d.w, d.h);
      const bl = pf(cs.borderLeftWidth) + pf(cs.paddingLeft), bt = pf(cs.borderTopWidth) + pf(cs.paddingTop), iw = w - bl - pf(cs.borderRightWidth) - pf(cs.paddingRight), ih = h - bt - pf(cs.borderBottomWidth) - pf(cs.paddingBottom), ix = X0 + bl, iy = Y0 + bt;
      try {
        if (tag === 'CANVAS') { if (el.width && el.height && iw > 0 && ih > 0) { const q = fitRect(cs, el.width, el.height, ix, iy, iw, ih); if (LIVE.has(el.id)) { g.clearRect(...q); E.live.push({ el, r: q }) } else { g.imageSmoothingEnabled = !(cs.imageRendering === 'pixelated' || cs.imageRendering === 'crisp-edges') || el.width > q[2] * E.k; g.drawImage(el, ...q) } } }
        else if (tag === 'IMG' || tag === 'VIDEO') { const sw = el.naturalWidth || el.videoWidth, sh2 = el.naturalHeight || el.videoHeight; if (sw && iw > 0 && ih > 0 && okUrl(el.currentSrc || el.src)) { const R = radii(cs, w, h); g.beginPath(); rr(g, ix, iy, iw, ih, shr(R, bt, 0, 0, bl)); g.clip(); g.imageSmoothingEnabled = !(cs.imageRendering === 'pixelated' || cs.imageRendering === 'crisp-edges'); g.drawImage(el, ...fitRect(cs, sw, sh2, ix, iy, iw, ih)) } }
        else if (tag === 'svg') { const key = el.outerHTML + cs.color; let im = SVGC.get(key); if (!im) { let s = new XMLSerializer().serializeToString(el); s = s.replace(/currentColor/g, cs.color).replace(/<svg/, '<svg width="' + w + '" height="' + h + '"'); im = new Image(); im.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(s); if (SVGC.size > 60) SVGC.clear(); SVGC.set(key, im) } if (im.complete && im.naturalWidth) g.drawImage(im, X0, Y0, w, h) }
        else if (tag === 'INPUT' && el.type === 'range') { const f = (el.value - (el.min || 0)) / ((el.max || 100) - (el.min || 0) || 1), y = iy + ih / 2; g.fillStyle = '#efefef'; g.beginPath(); rr(g, ix, y - 3, iw, 6, [[3, 3], [3, 3], [3, 3], [3, 3]]); g.fill(); const ac = cs.accentColor === 'auto' ? '#f3d27a' : cs.accentColor; g.fillStyle = ac; g.beginPath(); rr(g, ix, y - 3, Math.max(6, iw * f), 6, [[3, 3], [3, 3], [3, 3], [3, 3]]); g.fill(); g.beginPath(); g.arc(ix + 8 + (iw - 16) * f, y, 8, 0, 7); g.fill() }
        else if (tag === 'INPUT' && (el.type === 'checkbox' || el.type === 'radio')) { g.fillStyle = el.checked ? '#f3d27a' : '#fff'; g.fillRect(ix, iy, iw, ih); g.strokeStyle = '#1a1016'; g.strokeRect(ix, iy, iw, ih); if (el.checked) { g.fillStyle = '#1a1016'; g.fillRect(ix + iw * .28, iy + ih * .28, iw * .44, ih * .44) } }
        else if (tag === 'INPUT' || tag === 'SELECT' || tag === 'TEXTAREA') { const s = tag === 'SELECT' ? ((el.selectedOptions[0] || {}).textContent || '').trim() + ' ▾' : el.type === 'password' ? '•'.repeat(el.value.length) : (el.value || el.placeholder || ''); if (s && el.type !== 'file') { g.save(); g.beginPath(); g.rect(ix, iy, iw, ih); g.clip(); g.font = FONT(cs); const m = fm(g, FONT(cs)); put(g, cs, s, ix + 3, iy + ih / 2 + (m.a - m.d) / 2, E.k); g.restore() } }
      } catch (e) { E.err = String(e) } g.restore() }
    if (tag === 'IFRAME') { if (vis && inn) { let dw = null, doc = null; try { dw = el.contentWindow; doc = el.contentDocument } catch (e) { } if (doc && doc.body) { const s2 = { win: E.win, dx: E.dx, dy: E.dy }; E.win = dw; E.dx += r.left + pf(cs.borderLeftWidth); E.dy += r.top + pf(cs.borderTopWidth); g.save(); g.beginPath(); g.rect(E.dx, E.dy, r.width, r.height); g.clip(); yield* page(E, doc, r.width, r.height); g.restore(); Object.assign(E, s2) } } }
    else if (!/^(CANVAS|IMG|VIDEO|svg|INPUT|SELECT|TEXTAREA|SCRIPT|STYLE|AUDIO|LINK|TEMPLATE)$/.test(tag)) {
      if (clips) { const bt = pf(cs.borderTopWidth), bl = pf(cs.borderLeftWidth), br = pf(cs.borderRightWidth), bb = pf(cs.borderBottomWidth); g.beginPath(); if (M) { const t = g.getTransform(); enter(); rr(g, X0 + bl, Y0 + bt, w - bl - br, h - bt - bb, shr(radii(cs, w, h), bt, br, bb, bl)); g.clip(); g.setTransform(t) } else { rr(g, X0 + bl, Y0 + bt, w - bl - br, h - bt - bb, shr(radii(cs, w, h), bt, br, bb, bl)); g.clip(); E.cr = [Math.max(E.cr[0], X0), Math.max(E.cr[1], Y0), Math.min(E.cr[2], X0 + w), Math.min(E.cr[3], Y0 + h)] } }
      yield* kids(E, el, cs, vis, inn); if (inn && el.id && PSE[el.id] && vis) try { pseudo(E, el, PSE[el.id], [X0 + pf(cs.borderLeftWidth), Y0 + pf(cs.borderTopWidth)]) } catch (e) { } }
    g.restore(); E.al = sv.al; E.M = sv.M; E.cr = sv.cr; E.fl = sv.fl }
  function* kids(E, el, cs, vis, inn) { const flow = [], neg = [], pos = []; let i = 0; for (const n of el.childNodes) { if (n.nodeType === 3) { if (vis && inn) flow.push([n, null]); continue } if (n.nodeType !== 1 || /^(SCRIPT|STYLE|LINK|META|TEMPLATE)$/.test(n.tagName)) continue; const c = E.win.getComputedStyle(n); if (c.display === 'none') continue; const z = c.zIndex === 'auto' ? 0 : +c.zIndex; if (c.position === 'static' && c.zIndex === 'auto') flow.push([n, c]); else (z < 0 ? neg : pos).push([n, c, z, i++]) }
    const by = (a, b) => a[2] - b[2] || a[3] - b[3]; neg.sort(by); pos.sort(by); for (const [n, c] of neg.concat(flow, pos)) { if (c) yield* paint(E, n, c); else try { E.g.globalAlpha = E.al; text(E, n, cs) } catch (e) { E.err = String(e) } } }
  function* page(E, doc, w, h) { const hs = E.win.getComputedStyle(doc.documentElement), bs = E.win.getComputedStyle(doc.body); const col = !CLEAR(hs.backgroundColor) ? hs.backgroundColor : bs.backgroundColor; if (!CLEAR(col)) { E.g.globalAlpha = 1; E.g.fillStyle = col; E.g.fillRect(E.dx, E.dy, w, h) } yield* kids(E, doc.body, bs, true, true) }

  // ---------- 決定要錄哪一塊 ----------
  const rectOf = (el, w) => { if (!el) return null; const cs = (w || window).getComputedStyle(el); if (cs.display === 'none' || cs.visibility === 'hidden') return null; const r = el.getBoundingClientRect(); return r.width > 4 && r.height > 4 ? r : null };
  function honey() { const f = document.getElementById('honeyFrame'); if (!f) return null; try { const d = f.contentDocument; if (d && d.body && d.readyState !== 'loading' && d.getElementById('cv')) return f } catch (e) { } return null }
  function lower() { const a = []; const r1 = rectOf(document.getElementById('nds-console')); if (r1) a.push(r1); const r2 = r1 && rectOf(document.querySelector('#mob .panel')); if (r2) a.push(r2); return a }
  function view() {
    if (!MAIN) return { kind: 'pet', win: window, doc: document, crop: [0, 0, innerWidth, innerHeight] };
    const f = honey(); if (f) return { kind: 'pet', win: f.contentWindow, doc: f.contentDocument, crop: [0, 0, f.clientWidth, f.clientHeight] };
    const cv = document.getElementById('c'); if (MODE === 'dual') { const L = lower(); if (L.length) { L.push(cv.getBoundingClientRect()); const x0 = Math.max(0, Math.min(...L.map(r => r.left))), y0 = Math.max(0, Math.min(...L.map(r => r.top))), x1 = Math.min(innerWidth, Math.max(...L.map(r => r.right))), y1 = Math.min(innerHeight, Math.max(...L.map(r => r.bottom))); return { kind: 'dual', win: window, doc: document, crop: [x0, y0, x1 - x0, y1 - y0] } } }
    return { kind: 'battle', cv, crop: [0, 0, cv.width, cv.height] } }
  function outSize(v) { if (v.kind === 'battle') return [v.crop[2], v.crop[3]]; const [, , w, h] = v.crop; const k = Math.min(1920 / Math.max(w, h), Math.sqrt(2.04e6 / (w * h)), Math.max(2, (window.devicePixelRatio || 1))); const r = n => Math.max(160, Math.round(n * k / 16) * 16); return [r(w), r(h)] }

  // ---------- 錄影中的狀態 ----------
  let S = null; const stat = { paints: 0, paintMs: 0, frames: 0, composeMs: 0, slices: 0, maxSlice: 0, err: '' };
  function geom(v) { const [, , w, h] = v.crop; let kx = S.w / w, ky = S.h / h; if (Math.abs(kx / ky - 1) > 0.03) kx = ky = Math.min(kx, ky); return { kx, ky, ox: Math.round((S.w - w * kx) / 2), oy: Math.round((S.h - h * ky) / 2) } }
  function begin(v, G) { const W = Math.round(v.crop[2] * G.kx), H = Math.round(v.crop[3] * G.ky); let b = S.buf[S.bi ^= 1]; if (!b || b.width !== W || b.height !== H) b = S.buf[S.bi] = mk(W, H); const g = b.getContext('2d'); if ('lang' in g) g.lang = document.documentElement.lang || 'zh-Hant'; g.setTransform(1, 0, 0, 1, 0, 0); g.globalAlpha = 1; g.filter = 'none'; g.clearRect(0, 0, W, H); g.setTransform(G.kx, 0, 0, G.ky, -v.crop[0] * G.kx, -v.crop[1] * G.ky); g.save();
    const E = { g, win: v.win, k: G.kx, dx: 0, dy: 0, al: 1, M: null, fl: '', cr: [v.crop[0], v.crop[1], v.crop[0] + v.crop[2], v.crop[1] + v.crop[3]], live: [], end: 0, b }; const pw = v.win.innerWidth, ph = v.win.innerHeight; return { E, it: page(E, v.doc, pw, ph), t0: performance.now(), ms: 0 } }
  function step(ms) { const J = S.job; const t = performance.now(); J.E.end = t + ms; let d; try { d = J.it.next().done } catch (e) { stat.err = String(e && e.stack || e); S.job = null; S.buf = []; return true } const u = performance.now() - t; J.ms += u; stat.slices++; stat.maxSlice = Math.max(stat.maxSlice, u); if (d) { J.E.g.restore(); if (J.E.err) stat.err = J.E.err; S.job = null; S.layer = { c: J.E.b, live: J.E.live, key: S.key }; stat.paints++; stat.paintMs += J.ms } return d }
  function tick() {
    if (!S) return; S.raf = requestAnimationFrame(tick); const t = performance.now(); let v; try { v = view() } catch (e) { stat.err = String(e); return } audioTick();
    const key = v.kind + v.crop.map(n => Math.round(n)).join(','); const G = geom(v);
    if (v.kind !== 'battle') { const fresh = S.key !== key || (S.win && S.win !== v.win); if (fresh) { S.key = key; S.win = v.win; S.job = begin(v, G); step(1e9); S.last = t } else { if (!S.job && t - S.last >= S.every) { S.job = begin(v, G); S.last = t } if (S.job) step(S.slice) } } else { S.key = key; S.job = null; S.win = null }
    if (t - S.lf < 1000 / S.fps - 3) return; S.lf = t; const o = S.og; o.setTransform(1, 0, 0, 1, 0, 0); o.globalAlpha = 1; const wd = v.crop[2] * G.kx, hd = v.crop[3] * G.ky, bars = S.w - wd > 12 || S.h - hd > 12; o.imageSmoothingEnabled = true; o.imageSmoothingQuality = 'high';
    const src = v.kind === 'battle' ? [{ el: v.cv, r: v.crop }] : S.layer ? S.layer.live : []; const main = src[src.length - 1];
    if (bars) { o.fillStyle = '#0d0906'; o.fillRect(0, 0, S.w, S.h); if (main) try { const q = S.tiny || (S.tiny = mk(24, 14)), tg = q.getContext('2d'); tg.imageSmoothingEnabled = true; tg.drawImage(main.el, 0, 0, 24, 14); const f = Math.max(S.w / 24, S.h / 14); o.globalAlpha = 0.45; o.drawImage(q, (S.w - 24 * f) / 2, (S.h - 14 * f) / 2, 24 * f, 14 * f); o.globalAlpha = 1 } catch (e) { } } else { o.fillStyle = '#000'; o.fillRect(0, 0, S.w, S.h) }
    for (const q of src) try { if (q.el.isConnected && q.el.width) o.drawImage(q.el, G.ox + (q.r[0] - v.crop[0]) * G.kx, G.oy + (q.r[1] - v.crop[1]) * G.ky, q.r[2] * G.kx, q.r[3] * G.ky) } catch (e) { stat.err = String(e) }
    if (v.kind !== 'battle' && S.layer) o.drawImage(S.layer.c, G.ox, G.oy); stat.frames++; stat.composeMs += performance.now() - t }

  // ---------- 聲音：主遊戲、蜜糖之家音樂音效、寵物戰鬥都接到同一條錄音軌 ----------
  function hookMedia() { const set = window.__recMedia = new Set(), P = HTMLMediaElement.prototype, op = P.play; P.play = function () { if (set.size > 24) for (const e of set) if (e.paused || e.ended) set.delete(e); set.add(this); const r = op.apply(this, arguments); try { const X = recorder(); if (X) X.media(this, window) } catch (e) { } return r } }
  function recorder() { if (S) return window.__recX; try { if (!MAIN && parent !== window && parent.__recX && parent.__recX.on()) return parent.__recX } catch (e) { } return null }
  function audioOpen() { const C = window.AudioContext || window.webkitAudioContext; if (!C) return null; try { const ac = new C(), dst = ac.createMediaStreamDestination(); if (ac.state !== 'running') ac.resume().catch(() => { }); return { ac, dst, src: new Map(), last: 0 } } catch (e) { return null } }
  function addStream(k, st, win, el) { const A = S && S.au; if (!A || !st || !st.getAudioTracks().length) return; const o = A.src.get(k); if (o) { if (!el) return; try { o.n.disconnect() } catch (e) { } } try { const n = A.ac.createMediaStreamSource(st), g = A.ac.createGain(); n.connect(g); g.connect(A.dst); A.src.set(k, { n, g, win, el }); if (el) g.gain.value = el.muted ? 0 : el.volume } catch (e) { stat.err = 'audio ' + e } }
  function media(el, win) { if (!S || !S.au) return; const cap = el.captureStream || el.mozCaptureStream; if (!cap) return; const st = cap.call(el); if (st.getAudioTracks().length) addStream(el, st, win, el); else st.addEventListener('addtrack', () => addStream(el, st, win, el)) }
  function gameStream(w) { try { return w.eval("typeof AB!=='undefined'&&AB.rec?AB.rec.stream:null") } catch (e) { return null } }
  function audioTick() { const A = S.au; if (!A) return; for (const [k, o] of A.src) if (o.el) { const v = o.el.muted ? 0 : o.el.volume; if (Math.abs(o.g.gain.value - v) > 0.004) o.g.gain.value = v } const t = performance.now(); if (t - A.last < 300) return; A.last = t; if (A.ac.state === 'suspended') A.ac.resume().catch(() => { });
    for (const [k, o] of A.src) { let dead = false; try { dead = !!(o.win && o.win !== window && (o.win.closed || !o.win.frameElement)) } catch (e) { dead = true } if (dead || (o.el && (o.el.ended || (o.el.paused && o.el.readyState > 1)))) { try { o.n.disconnect(); o.g.disconnect() } catch (e) { } A.src.delete(k) } }
    if (MAIN && !A.src.has(window) && AB.rec) addStream(window, AB.rec.stream, window); let pw = MAIN ? null : window; if (MAIN) { const f = document.getElementById('honeyFrame'); if (f) try { pw = f.contentWindow } catch (e) { } }
    if (pw) { try { for (const el of pw.__recMedia || []) if (!el.paused && !el.ended && !A.src.has(el)) media(el, pw); const mc = pw.document.getElementById('mcFrame'); if (mc && !A.src.has(mc.contentWindow)) { const st = gameStream(mc.contentWindow); if (st) addStream(mc.contentWindow, st, mc.contentWindow) } } catch (e) { } } }

  // ---------- 開／關 ----------
  function open() { close(); Object.assign(stat, { paints: 0, paintMs: 0, frames: 0, composeMs: 0, slices: 0, maxSlice: 0, err: '' }); const v = view(), [w, h] = outSize(v), out = mk(w, h), og = out.getContext('2d', { alpha: false }); const fps = Math.ceil(w / 16) * Math.ceil(h / 16) * 60 <= 245760 && !(TOUCH && v.kind !== 'battle') ? 60 : 30;
    S = { w, h, out, og, fps, buf: [], bi: 0, job: null, layer: null, key: '', win: null, last: 0, lf: 0, every: TOUCH ? 90 : 60, slice: TOUCH ? 4 : 5, au: null, raf: 0 }; S.au = audioOpen(); tick(); const st = out.captureStream(fps); if (S.au) { for (const tr of S.au.dst.stream.getAudioTracks()) st.addTrack(tr) } else if (MAIN && AB.rec) for (const tr of AB.rec.stream.getAudioTracks()) st.addTrack(tr); return st }
  function close() { if (!S) return; cancelAnimationFrame(S.raf); const A = S.au; S = null; DECO.clear(); decoPx = 0; if (A) try { A.ac.close() } catch (e) { } }
  const X = window.__recX = { open, close, media, on: () => !!S, mode: () => MODE, label: () => '錄影畫面：' + (MODE === 'dual' ? '雙螢幕（含下螢幕）' : '僅戰鬥畫面'), setMode(m) { MODE = m === 'battle' ? 'battle' : 'dual'; try { localStorage.setItem(KEY, MODE) } catch (e) { } }, flip() { X.setMode(MODE === 'dual' ? 'battle' : 'dual'); try { m21Toast(X.label(), 1600) } catch (e) { } }, stat: () => ({ ...stat, size: S && [S.w, S.h], fps: S && S.fps, kind: S && view().kind, src: S && S.au ? S.au.src.size : 0 }) };

  if (!MAIN) { hookMedia(); return }
  // ---------- 主遊戲端：把錄影狀態告訴蜜糖之家，並接受它的開始／停止 ----------
  const tell = x => { const f = document.getElementById('honeyFrame'); if (f && f.contentWindow) try { f.contentWindow.postMessage({ erinnRec: Object.assign({ on: REC.on, sec: REC.on ? (performance.now() - REC.t0) / 1000 : 0 }, x || {}) }, location.origin) } catch (e) { } };
  X.toggle = () => { REC.on ? m21RecStop() : m21RecStart(); tell() };
  addEventListener('message', e => { if (e.origin !== location.origin || !e.data) return; if (e.data.erinnRec === 'toggle') X.toggle(); else if (e.data.erinnRec === 'query') tell() });
  let lastOn = false; setInterval(() => { if (REC.on || lastOn !== REC.on) tell(); lastOn = REC.on }, 500);
  const oT = window.m21Toast; if (typeof oT === 'function') window.m21Toast = function (s) { if (document.getElementById('honeyFrame')) tell({ toast: String(s) }); return oT.apply(this, arguments) };
})();
