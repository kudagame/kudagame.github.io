// 點陣圖載入與繪製（最近鄰放大，不模糊）
'use strict';
window.Spr = (function () {
  const META = {"cat":{"w":64,"h":64,"ground":58,"fps":{"idle":7,"walk":8,"run":12,"attack":10,"happy":7,"eat":6,"sleep":3,"hurt":6},"frames":{"idle":8,"walk":4,"run":4,"attack":6,"happy":6,"eat":4,"sleep":4,"hurt":2}},"bear":{"w":88,"h":90,"ground":86,"fps":{"idle":7,"walk":8,"run":12,"attack":10,"happy":7,"eat":6,"sleep":3,"hurt":6},"frames":{"idle":8,"walk":4,"run":4,"attack":6,"happy":6,"eat":4,"sleep":4,"hurt":2}},"fox":{"w":64,"h":64,"ground":58,"fps":{"idle":7,"walk":8,"run":12,"attack":10,"happy":7,"eat":6,"sleep":3,"hurt":6},"frames":{"idle":8,"walk":4,"run":4,"attack":6,"happy":6,"eat":4,"sleep":4,"hurt":2}},"raccoon":{"w":64,"h":64,"ground":58,"fps":{"idle":7,"walk":8,"run":12,"attack":10,"happy":7,"eat":6,"sleep":3,"hurt":6},"frames":{"idle":8,"walk":4,"run":4,"attack":6,"happy":6,"eat":4,"sleep":4,"hurt":2}},"rabbit":{"w":64,"h":64,"ground":58,"fps":{"idle":7,"walk":8,"run":12,"attack":10,"happy":7,"eat":6,"sleep":3,"hurt":6},"frames":{"idle":8,"walk":4,"run":4,"attack":6,"happy":6,"eat":4,"sleep":4,"hurt":2}},"wolf":{"w":64,"h":64,"ground":58,"fps":{"idle":7,"walk":8,"run":12,"attack":10,"happy":7,"eat":6,"sleep":3,"hurt":6},"frames":{"idle":8,"walk":4,"run":4,"attack":6,"happy":6,"eat":4,"sleep":4,"hurt":2}}};
  // 各物種在畫面上的倍率修正（熊的畫布比較大）
  const SIZE = { cat: 1, fox: 1, bear: 0.78, raccoon: 1, rabbit: 1, wolf: 0.9 };
  const TIER = ['adult', 'blue', 'purple', 'pink', 'orange']; // 低年級→超級資優生
  const MON = { bug: 2, mouse: 2, homework: 2, eraser: 2, dust: 2, boss: 1, egg: 1, spark: 1, bread: 1 };
  const imgs = {};
  function img(src) {
    if (!imgs[src]) { const im = new Image(); im.src = src; imgs[src] = im }
    return imgs[src];
  }
  function petSrc(sp, stage, act) {
    const tier = ['raccoon', 'rabbit', 'wolf'].includes(sp) ? 'adult' : TIER[Math.max(0, stage - 1)];
    return 'assets/pets/' + sp + '/' + tier + '_' + act + '.png';
  }
  function preload(list) {
    return Promise.all(list.map(src => new Promise(r => { const im = img(src); if (im.complete && im.naturalWidth) return r(); im.onload = r; im.onerror = r })));
  }
  function allPetFiles(sp, stage) { return ['idle', 'walk', 'run', 'attack', 'happy', 'eat', 'sleep', 'hurt'].map(a => petSrc(sp, stage, a)) }
  // 換毛色：只轉有彩度的像素（外框、白色、黑色不動）；結果快取
  const tintCache = {};
  function tinted(im, hue) {
    hue = ((Math.round(hue) % 360) + 360) % 360; if (!hue) return im;
    const key = im.src + '|' + hue; if (tintCache[key]) return tintCache[key];
    const c = document.createElement('canvas'); c.width = im.naturalWidth; c.height = im.naturalHeight;
    const x = c.getContext('2d'); x.drawImage(im, 0, 0);
    try {
      const d = x.getImageData(0, 0, c.width, c.height), a = d.data, hh = hue / 360;
      for (let i = 0; i < a.length; i += 4) {
        if (!a[i + 3]) continue; const r = a[i] / 255, g = a[i + 1] / 255, b = a[i + 2] / 255;
        const mx = Math.max(r, g, b), mn = Math.min(r, g, b), l = (mx + mn) / 2; if (mx === mn) continue;
        const dd = mx - mn, sa = l > .5 ? dd / (2 - mx - mn) : dd / (mx + mn); if (sa < .15 || l < .14) continue;
        let h = mx === r ? (g - b) / dd + (g < b ? 6 : 0) : mx === g ? (b - r) / dd + 2 : (r - g) / dd + 4; h = (h / 6 + hh) % 1;
        const q = l < .5 ? l * (1 + sa) : l + sa - l * sa, p = 2 * l - q;
        const f = t => { t = (t + 1) % 1; return t < 1 / 6 ? p + (q - p) * 6 * t : t < .5 ? q : t < 2 / 3 ? p + (q - p) * (2 / 3 - t) * 6 : p };
        a[i] = f(h + 1 / 3) * 255; a[i + 1] = f(h) * 255; a[i + 2] = f(h - 1 / 3) * 255;
      }
      x.putImageData(d, 0, 0);
    } catch (e) { return im } // file:// 開時不能讀像素，就用原色
    return (tintCache[key] = c);
  }
  // 畫寵物：x,y 為腳底中心；scale 為像素倍率；look = {hue, variant}
  function drawPet(ctx, sp, stage, act, t, x, y, scale, flip, look) {
    const m = META[sp]; if (!m) return null;
    const n = m.frames[act] || 1, fps = m.fps[act] || 8, f = Math.floor(t * fps) % n;
    let im = img(petSrc(sp, stage, act)); if (!im.complete || !im.naturalWidth) return null;
    let hue = look && look.hue || 0;
    if (look && look.variant === 'rainbow') hue = (Math.floor(t * 3) % 6) * 60;
    if (hue) im = tinted(im, hue);
    const s = scale * (SIZE[sp] || 1), w = m.w * s, h = m.h * s;
    const dx = Math.round(x - w / 2), dy = Math.round(y - m.ground * s);
    ctx.save(); ctx.imageSmoothingEnabled = false;
    if (flip) { ctx.translate(dx + w, dy); ctx.scale(-1, 1); ctx.drawImage(im, f * m.w, 0, m.w, m.h, 0, 0, w, h) }
    else ctx.drawImage(im, f * m.w, 0, m.w, m.h, dx, dy, w, h);
    ctx.restore();
    if (look && (look.variant === 'shiny' || look.variant === 'rainbow')) { // 閃亮亮：身邊有小星光
      const sk = img('assets/mon/spark.png');
      if (sk.complete) for (let i = 0; i < 3; i++) { const ph = t * 1.3 + i * 2.1, k = (Math.sin(ph * 2) + 1) / 2; if (k < .35) continue; const sx = x + Math.cos(ph) * w * .28, sy = dy + h * (.35 + .25 * Math.sin(ph * 1.7)); ctx.globalAlpha = k; ctx.drawImage(sk, sx - 3.5 * s * .6, sy - 3.5 * s * .6, 7 * s * .6, 7 * s * .6); ctx.globalAlpha = 1 }
    }
    return { x: dx, y: dy, w, h, s };
  }
  function drawMon(ctx, id, t, x, y, scale, flip) {
    const im = img('assets/mon/' + id + '.png'); if (!im.complete || !im.naturalWidth) return;
    const n = MON[id] || 1, fw = im.naturalWidth / n, fh = im.naturalHeight, f = Math.floor(t * 4) % n;
    const w = fw * scale, h = fh * scale;
    ctx.save(); ctx.imageSmoothingEnabled = false;
    if (flip) { ctx.translate(Math.round(x + w / 2), Math.round(y - h)); ctx.scale(-1, 1); ctx.drawImage(im, f * fw, 0, fw, fh, 0, 0, w, h) }
    else ctx.drawImage(im, f * fw, 0, fw, fh, Math.round(x - w / 2), Math.round(y - h), w, h);
    ctx.restore();
  }
  return { META, SIZE, img, petSrc, preload, allPetFiles, drawPet, drawMon };
})();
