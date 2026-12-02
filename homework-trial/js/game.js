// 小遊戲「大掃除」（暫名C）：單指拖曳移動、寵物自動攻擊、沒有輸的結局
'use strict';
window.Game = (function () {
  const DUR = 150; // 秒
  const E = { // r 半徑（邏輯像素）、hp、spd、xp、drop 資源
    dust: { hp: 1, spd: 34, r: 7, xp: 1, res: 'sci', sc: 1.6 },
    eraser: { hp: 1, spd: 40, r: 6, xp: 1, res: 'lang', sc: 1.6 },
    bug: { hp: 2, spd: 46, r: 7, xp: 2, res: 'sci', sc: 1.6 },
    mouse: { hp: 2, spd: 58, r: 8, xp: 2, res: 'sci', sc: 1.6 },
    homework: { hp: 3, spd: 30, r: 8, xp: 3, res: 'math', sc: 1.6 },
    raccoon: { hp: 6, spd: 44, r: 11, xp: 5, res: 'math', pet: true, tame: true },
    rabbit: { hp: 5, spd: 60, r: 10, xp: 4, res: 'lang', pet: true, tame: true },
    wolf: { hp: 8, spd: 48, r: 12, xp: 6, res: 'sci', pet: true, tame: true },
    boss: { hp: 90, spd: 22, r: 22, xp: 30, res: 'math', sc: 1.4, boss: true },
  };
  const WAVES = [ // [開始秒, 種類, 每秒生成]
    [0, 'dust', 0.8], [8, 'eraser', 0.6], [30, 'bug', 0.7], [55, 'mouse', 0.6], [70, 'homework', 0.5],
    [85, 'raccoon', 0.15], [92, 'rabbit', 0.18], [100, 'wolf', 0.1], [0, 'dust', 0], 
  ];
  const CARDS = [
    { id: 'rate', icon: '🫧', name: '泡泡連發', desc: '泡泡射得更快', max: 5 },
    { id: 'multi', icon: '✨', name: '多重泡泡', desc: '一次多射一顆', max: 3 },
    { id: 'broom', icon: '🧹', name: '旋轉掃把', desc: '掃把繞著你轉', max: 4 },
    { id: 'spray', icon: '🌸', name: '香香噴霧', desc: '身邊的搗蛋鬼慢慢變乾淨', max: 3 },
    { id: 'shoe', icon: '👟', name: '跑跑鞋', desc: '移動更快', max: 3 },
    { id: 'magnet', icon: '🧲', name: '吸吸磁鐵', desc: '更遠就能吸到亮晶晶', max: 3 },
    { id: 'power', icon: '💪', name: '超級泡泡', desc: '泡泡更有力', max: 4 },
    { id: 'pierce', icon: '🌟', name: '星星穿透', desc: '泡泡可以穿過一個敵人', max: 2 },
  ];
  let cv, ctx, W, H, DPR, S, raf = 0, G = null, last = 0, onEnd = null;
  function can(c) {
    const d = Store.day(c), F = Store.S.family;
    if (!c.pet || Store.stageFor(c.pet.growth) === 0) return { ok: false, why: '先讓寵物孵化，才能一起大掃除喔！' };
    if (F.settings.bedtimeLock && Pet.isNight()) return { ok: false, why: '現在是睡覺時間，寵物睡著了。明天再玩吧！' };
    const R = Store.RULES;
    if (R.gameDailyLimit > 0 && d.plays >= R.gameDailyLimit) return { ok: false, why: `今天已經玩 ${R.gameDailyLimit} 次了，寵物累了。明天再玩！` };
    if (R.gameNeedTicket && c.tickets <= 0) return { ok: false, why: '沒有遊玩券了。做完功課、給大人確認，就會拿到遊玩券喔！' };
    return { ok: true };
  }
  function render() {
    const c = Store.child(); const root = document.getElementById('scr-game'); if (!c) return;
    const d = Store.day(c); const chk = can(c); const best = Math.max(0, ...Object.values(c.days).flatMap(x => (x.games || []).map(g => g.kills)));
    root.innerHTML = `<div class="gamehome">
      <h2>🧹 ${T.game}</h2>
      <div class="gcard"><canvas id="gPrev" width="300" height="120"></canvas>
      <p>院子裡跑來好多搗蛋鬼！<br>手指按住畫面拖一拖，${c.pet ? UI.esc(c.pet.name) : '寵物'}就會跟著跑，還會<b>自動</b>吹泡泡把它們變成亮晶晶。</p>
      <ul class="rules"><li>⏱ 一局 2 分半，撐到最後就完成！</li><li>👑 把「大作業怪」打跑，就能提早完成、多拿獎勵</li><li>💫 被碰到只會頭暈一下下，<b>不會輸</b></li><li>🥚 調皮的小動物變乾淨後，有機會留下一顆蛋</li></ul></div>
      <div class="gstat">${Store.RULES.gameNeedTicket ? `<span class="pill">🎟 遊玩券 <b>${c.tickets}</b></span>` : ''}<span class="pill">今天玩了 <b>${d.plays}${Store.RULES.gameDailyLimit ? '／' + Store.RULES.gameDailyLimit : ' 局'}</b></span><span class="pill">最佳 <b>${best}</b></span></div>
      ${chk.ok ? `<button class="btn huge" id="gStart">開始大掃除</button>` : `<div class="empty"><p>${UI.esc(chk.why)}</p></div>`}
      <p class="muted small center">撿到的${Object.keys(T.res).map(k => T.resIcon[k] + T.res[k]).join('、')}可以在小屋「🎁 做東西」做點心和家具。</p></div>`;
    const b = root.querySelector('#gStart'); if (b) b.onclick = () => start(c);
    const pc = root.querySelector('#gPrev'); if (pc) { const x = pc.getContext('2d'); x.imageSmoothingEnabled = false; const ids = ['dust', 'eraser', 'bug', 'mouse', 'homework']; Spr.preload(ids.map(i => 'assets/mon/' + i + '.png').concat(c.pet ? [Spr.petSrc(c.pet.species, Store.stageFor(c.pet.growth), 'run')] : [])).then(() => { x.clearRect(0, 0, 300, 120); if (c.pet) Spr.drawPet(x, c.pet.species, Store.stageFor(c.pet.growth), 'run', 0, 50, 110, 1.5); ids.forEach((id, i) => Spr.drawMon(x, id, 0, 120 + i * 38, 100, 2.2)) }) }
  }
  // ---------- 開始 ----------
  function start(c, opts) {
    const chk = can(c); if (!chk.ok && !(opts && opts.free)) return UI.toast(chk.why);
    if (!(opts && opts.free)) { if (Store.RULES.gameNeedTicket) c.tickets--; Store.day(c).plays++; Store.save(); App.refreshWallet() }
    const stage = Store.stageFor(c.pet.growth);
    const layer = document.getElementById('gameLayer'); layer.classList.remove('hidden');
    cv = document.getElementById('gameCanvas'); ctx = cv.getContext('2d');
    resize();
    G = {
      c, sp: c.pet.species, stage, t: 0, x: W / 2, y: H / 2, vx: 0, vy: 0, flip: false, dizzy: 0, inv: 0,
      en: [], shots: [], gems: [], fx: [], spawnAcc: {}, kills: 0, lvl: 1, xp: 0, need: 4,
      up: { rate: 0, multi: 0, broom: 0, spray: 0, shoe: 0, magnet: 0, power: 0, pierce: 0 },
      fireT: 0, res: { math: 0, lang: 0, sci: 0 }, egg: null, bossSpawned: false, bossDown: false, paused: false, ended: false,
      drag: null, shinyGot: 0, demo: !!(opts && opts.demo),
    };
    Spr.preload(['dust', 'eraser', 'bug', 'mouse', 'homework', 'boss', 'spark', 'egg'].map(i => 'assets/mon/' + i + '.png').concat(['run', 'idle', 'hurt', 'happy', 'attack'].map(a => Spr.petSrc(G.sp, stage, a)), ['raccoon', 'rabbit', 'wolf'].map(s => Spr.petSrc(s, 0, 'run'))));
    bindInput();
    hud(); showSay(Pet.line('game'));
    last = performance.now(); raf = requestAnimationFrame(loop);
    UI.sfx('s_pet_sweep', .5);
  }
  function resize() {
    DPR = Math.min(2, window.devicePixelRatio || 1); W = window.innerWidth; H = window.innerHeight;
    cv.width = W * DPR; cv.height = H * DPR; cv.style.width = W + 'px'; cv.style.height = H + 'px';
    S = Math.max(2, Math.min(4, Math.round(Math.min(W, H) / 190)));
  }
  function bindInput() {
    const pt = e => ({ x: e.clientX, y: e.clientY });
    cv.onpointerdown = e => { if (!G || G.paused) return; G.drag = { sx: pt(e).x, sy: pt(e).y, x: pt(e).x, y: pt(e).y }; cv.setPointerCapture(e.pointerId) };
    cv.onpointermove = e => { if (G && G.drag) { const p = pt(e); G.drag.x = p.x; G.drag.y = p.y } };
    cv.onpointerup = cv.onpointercancel = () => { if (G) G.drag = null };
  }
  function spawn(kind, x, y) {
    const d = E[kind]; let px = x, py = y;
    if (px == null) { const side = Math.floor(Math.random() * 4); px = side === 0 ? -20 : side === 1 ? W + 20 : Math.random() * W; py = side === 2 ? -20 : side === 3 ? H + 20 : Math.random() * H; if (side < 2) py = Math.random() * H }
    const scale = 1 + G.t / DUR * 0.6;
    const shiny = !d.boss && Math.random() < 0.01; // 稀有：金色亮晶晶版本
    G.en.push({ k: kind, x: px, y: py, hp: d.hp * scale * (shiny ? 2 : 1), max: d.hp * scale * (shiny ? 2 : 1), spd: d.spd, r: d.r, hit: 0, slow: 0, shiny, ph: Math.random() * 6 });
  }
  function nearest() { let b = null, bd = 1e9; for (const e of G.en) { const dd = (e.x - G.x) ** 2 + (e.y - G.y) ** 2; if (dd < bd) { bd = dd; b = e } } return b }
  function loop(now) {
    raf = 0; if (!G || G.ended) return;
    let dt = Math.min(0.05, (now - last) / 1000); last = now;
    if (!G.paused) update(dt);
    draw(now / 1000);
    raf = requestAnimationFrame(loop);
  }
  function update(dt) {
    G.t += dt; const u = G.up;
    // 移動（浮動搖桿：拖曳方向）
    const sp = (95 + u.shoe * 18) * (G.dizzy > 0 ? 0.45 : 1);
    if (G.drag) {
      const dx = G.drag.x - G.drag.sx, dy = G.drag.y - G.drag.sy, L = Math.hypot(dx, dy);
      if (L > 6) { const k = Math.min(1, L / 50); G.x += dx / L * sp * k * dt * (S / 2.4); G.y += dy / L * sp * k * dt * (S / 2.4); G.flip = dx < 0; G.moving = true } else G.moving = false;
    } else if (G.demo) { // 自動測試用：繞圈
      G.x = W / 2 + Math.cos(G.t * 0.8) * W * 0.3; G.y = H / 2 + Math.sin(G.t * 1.1) * H * 0.25; G.flip = Math.sin(G.t * 0.8) > 0; G.moving = true;
    } else G.moving = false;
    G.x = Math.max(20, Math.min(W - 20, G.x)); G.y = Math.max(70, Math.min(H - 20, G.y));
    G.dizzy -= dt; G.inv -= dt;
    // 生成
    if (G.t < DUR - 2) for (const [t0, k, rate] of WAVES.slice().reverse()) {
      if (!rate || G.t < t0) continue;
      const r = rate * (1 + (G.t - t0) / 90) * (W * H > 600000 ? 1.3 : 1);
      G.spawnAcc[k] = (G.spawnAcc[k] || 0) + r * dt;
      while (G.spawnAcc[k] >= 1 && G.en.length < 55) { G.spawnAcc[k]--; spawn(k) }
    }
    if (!G.bossSpawned && G.t >= 105) { G.bossSpawned = true; spawn('boss', W / 2, -30); showSay('哇！大作業怪出現了！一起把它變乾淨！', 3000); UI.sfx('s_pet_knock', .7) }
    // 自動攻擊
    G.fireT -= dt; const rate = 0.5 / (1 + u.rate * 0.3);
    if (G.fireT <= 0 && G.dizzy <= 0 && G.en.length) {
      G.fireT = rate; G.vol = (G.vol || 0) + 1; const boss = G.en.find(e => E[e.k].boss); const tg = boss && G.vol % 2 === 0 ? boss : nearest();
      if (tg) {
        const a0 = Math.atan2(tg.y - G.y, tg.x - G.x); const n = 1 + u.multi;
        for (let i = 0; i < n; i++) { const a = a0 + (i - (n - 1) / 2) * 0.22; G.shots.push({ x: G.x, y: G.y - 8 * S, vx: Math.cos(a) * 260 * S / 2.4, vy: Math.sin(a) * 260 * S / 2.4, life: 1.4, dmg: 1.2 + u.power * 0.5, pierce: u.pierce }) }
        G.flip = tg.x < G.x; G.atkT = 0.25;
      }
    }
    G.atkT = (G.atkT || 0) - dt;
    for (const s of G.shots) { s.x += s.vx * dt; s.y += s.vy * dt; s.life -= dt }
    // 掃把
    const brooms = []; if (u.broom) for (let i = 0; i < u.broom + 1; i++) { const a = G.t * 3 + i * Math.PI * 2 / (u.broom + 1); brooms.push({ x: G.x + Math.cos(a) * 34 * S, y: G.y - 8 * S + Math.sin(a) * 34 * S }) }
    G.brooms = brooms;
    // 敵人
    for (const e of G.en) {
      const dx = G.x - e.x, dy = (G.y - 6 * S) - e.y, L = Math.hypot(dx, dy) || 1;
      const v = e.spd * (S / 2.4) * (e.slow > 0 ? 0.5 : 1); e.x += dx / L * v * dt; e.y += dy / L * v * dt; e.flip = dx < 0; e.hit -= dt; e.slow -= dt;
      const er = e.r * S;
      for (const s of G.shots) if (s.life > 0 && Math.hypot(s.x - e.x, s.y - e.y) < er + 4 * S && s.last !== e) { e.hp -= s.dmg; e.hit = .12; s.last = e; if (s.pierce-- <= 0) s.life = 0 }
      for (const b of brooms) if (Math.hypot(b.x - e.x, b.y - e.y) < er + 8 * S) { e.hp -= dt * 4; e.hit = .05 }
      if (u.spray && L < (40 + u.spray * 12) * S) { e.hp -= dt * (0.8 + u.spray * 0.6); e.slow = .3 }
      if (L < er + 9 * S && G.inv <= 0) { G.dizzy = 1.0; G.inv = 2.0; UI.sfx('s_pet_knock', .4); pushFx('💫', G.x, G.y - 30 * S) }
    }
    for (let i = 0; i < G.en.length; i++) for (let j = i + 1; j < G.en.length; j++) {
      const a = G.en[i], b = G.en[j], dx = b.x - a.x, dy = b.y - a.y, d2 = dx * dx + dy * dy, m = (a.r + b.r) * S * 0.8;
      if (d2 < m * m && d2 > 0.01) { const d = Math.sqrt(d2), k = (m - d) / d * 0.25; a.x -= dx * k; a.y -= dy * k; b.x += dx * k; b.y += dy * k }
    }
    G.shots = G.shots.filter(s => s.life > 0 && s.x > -30 && s.x < W + 30 && s.y > -30 && s.y < H + 30);
    // 清掉的敵人 → 亮晶晶
    const alive = [];
    for (const e of G.en) {
      if (e.hp > 0) { alive.push(e); continue }
      G.kills++; const d = E[e.k];
      for (let i = 0; i < 6; i++) G.fx.push({ img: 'spark', x: e.x, y: e.y - e.r * S, vx: (Math.random() - .5) * 120, vy: (Math.random() - .5) * 120 - 40, life: .6 });
      G.gems.push({ x: e.x, y: e.y - 4, xp: d.xp * (e.shiny ? 5 : 1), shiny: e.shiny });
      if (Math.random() < (d.boss ? 1 : e.shiny ? 1 : d.pet ? 0.5 : 0.07)) { const n = d.boss ? 5 : e.shiny ? 3 : 1; G.res[d.res] += n; pushFx(T.resIcon[d.res] + '+' + n, e.x, e.y - 20) }
      if (e.shiny) { G.shinyGot++; pushFx('金色亮晶晶！', e.x, e.y - 40) }
      if (d.tame && !G.egg && Math.random() < 0.3) { G.egg = { from: e.k, t: Date.now() }; pushFx('🥚 留下一顆蛋！', e.x, e.y - 50); UI.sfx('s_pet_hatch', .6) }
      if (d.boss) { G.bossDown = true }
    }
    G.en = alive;
    // 吸亮晶晶
    const mag = (50 + G.up.magnet * 26) * S;
    for (const g of G.gems) { const dx = G.x - g.x, dy = G.y - 8 * S - g.y, L = Math.hypot(dx, dy); if (L < mag) { g.x += dx / L * 300 * dt; g.y += dy / L * 300 * dt } if (L < 12 * S) { g.got = true; G.xp += g.xp } }
    G.gems = G.gems.filter(g => !g.got);
    for (const f of G.fx) { f.life -= dt; f.x += (f.vx || 0) * dt; f.y += (f.vy || -30) * dt }
    G.fx = G.fx.filter(f => f.life > 0);
    if (G.xp >= G.need) { G.xp -= G.need; G.lvl++; G.need = Math.round(G.need * 1.25 + 2); levelUp() }
    // 結束條件：時間到，或打跑大作業怪且清空
    if (G.bossDown && !G.en.some(e => E[e.k].boss)) { if (!G.clearT) { G.clearT = G.t; G.en.forEach(e => e.hp = 0); showSay('大作業怪被打跑了！全部變乾淨了！', 2500) } if (G.t - G.clearT > 1.5) return end(true) }
    if (G.t >= DUR) return end(false);
    hudTick();
  }
  function pushFx(txt, x, y) { G.fx.push({ txt, x, y, vy: -40, life: 1.2 }) }
  function draw(time) {
    ctx.setTransform(DPR, 0, 0, DPR, 0, 0); ctx.imageSmoothingEnabled = false;
    const bg = Spr.img('assets/bg/yard.jpg');
    if (bg.complete && bg.naturalWidth) { const k = Math.max(W / bg.naturalWidth, H / bg.naturalHeight); const bw = bg.naturalWidth * k, bh = bg.naturalHeight * k; ctx.drawImage(bg, (W - bw) / 2, (H - bh) / 2, bw, bh) } else { ctx.fillStyle = '#9ccc65'; ctx.fillRect(0, 0, W, H) }
    ctx.fillStyle = 'rgba(255,255,240,.18)'; ctx.fillRect(0, 0, W, H);
    for (const g of G.gems) { ctx.fillStyle = g.shiny ? '#ffd23f' : '#7fe3ff'; ctx.beginPath(); ctx.moveTo(g.x, g.y - 5 * S / 2); ctx.lineTo(g.x + 3 * S / 2, g.y); ctx.lineTo(g.x, g.y + 5 * S / 2); ctx.lineTo(g.x - 3 * S / 2, g.y); ctx.closePath(); ctx.fill(); ctx.strokeStyle = '#1A1016'; ctx.lineWidth = 1; ctx.stroke() }
    if (G.up.spray) { ctx.fillStyle = 'rgba(255,170,210,.16)'; ctx.beginPath(); ctx.arc(G.x, G.y - 6 * S, (40 + G.up.spray * 12) * S, 0, Math.PI * 2); ctx.fill() }
    const list = G.en.slice().sort((a, b) => a.y - b.y);
    for (const e of list) {
      ctx.fillStyle = 'rgba(40,30,20,.2)'; ctx.beginPath(); ctx.ellipse(e.x, e.y, e.r * S, e.r * S * .35, 0, 0, Math.PI * 2); ctx.fill();
      if (e.hit > 0) ctx.globalAlpha = .55;
      const d = E[e.k];
      if (d.pet) Spr.drawPet(ctx, e.k, 0, 'run', time + e.ph, e.x, e.y + 2, S * 0.62, e.flip);
      else Spr.drawMon(ctx, e.k, time + e.ph, e.x, e.y + 2, S * (d.sc || 1.6), e.flip);
      ctx.globalAlpha = 1;
      if (e.shiny) { ctx.fillStyle = 'rgba(255,215,60,.35)'; ctx.beginPath(); ctx.arc(e.x, e.y - e.r * S, e.r * S * 1.3, 0, Math.PI * 2); ctx.fill() }
      if (d.boss) { const w = 60 * S; ctx.fillStyle = '#fff'; ctx.fillRect(e.x - w / 2, e.y - 60 * S, w, 5 * S); ctx.fillStyle = '#ff7aa8'; ctx.fillRect(e.x - w / 2, e.y - 60 * S, w * Math.max(0, e.hp / e.max), 5 * S); ctx.strokeStyle = '#1A1016'; ctx.strokeRect(e.x - w / 2, e.y - 60 * S, w, 5 * S) }
    }
    // 寵物
    ctx.fillStyle = 'rgba(40,30,20,.25)'; ctx.beginPath(); ctx.ellipse(G.x, G.y, 12 * S, 4 * S, 0, 0, Math.PI * 2); ctx.fill();
    if (G.inv > 0 && Math.floor(time * 10) % 2) ctx.globalAlpha = .6;
    const act = G.dizzy > 0 ? 'hurt' : G.atkT > 0 ? 'attack' : G.moving ? 'run' : 'idle';
    Spr.drawPet(ctx, G.sp, G.stage, act, time, G.x, G.y, S * 0.8, G.flip); ctx.globalAlpha = 1;
    if (G.dizzy > 0) { ctx.font = `${10 * S}px sans-serif`; ctx.textAlign = 'center'; ctx.fillText('💫', G.x + Math.cos(time * 8) * 10 * S, G.y - 44 * S) }
    for (const s of G.shots) { ctx.fillStyle = 'rgba(190,235,255,.9)'; ctx.beginPath(); ctx.arc(s.x, s.y, 4 * S, 0, Math.PI * 2); ctx.fill(); ctx.strokeStyle = '#4a90c8'; ctx.lineWidth = 1.5; ctx.stroke(); ctx.fillStyle = '#fff'; ctx.fillRect(s.x - S * 1.5, s.y - S * 1.5, S, S) }
    if (G.brooms) { ctx.font = `${12 * S}px sans-serif`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; for (const b of G.brooms) ctx.fillText('🧹', b.x, b.y); ctx.textBaseline = 'alphabetic' }
    for (const f of G.fx) {
      ctx.globalAlpha = Math.min(1, f.life * 2);
      if (f.img) Spr.drawMon(ctx, f.img, 0, f.x, f.y, S); else { ctx.font = `bold ${7 * S}px sans-serif`; ctx.textAlign = 'center'; ctx.lineWidth = 3; ctx.strokeStyle = '#fff'; ctx.strokeText(f.txt, f.x, f.y); ctx.fillStyle = '#7a3b1a'; ctx.fillText(f.txt, f.x, f.y) }
      ctx.globalAlpha = 1;
    }
    if (G.drag) { ctx.strokeStyle = 'rgba(255,255,255,.7)'; ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(G.drag.sx, G.drag.sy, 34, 0, Math.PI * 2); ctx.stroke(); const dx = G.drag.x - G.drag.sx, dy = G.drag.y - G.drag.sy, L = Math.min(34, Math.hypot(dx, dy)), a = Math.atan2(dy, dx); ctx.fillStyle = 'rgba(255,255,255,.8)'; ctx.beginPath(); ctx.arc(G.drag.sx + Math.cos(a) * L, G.drag.sy + Math.sin(a) * L, 14, 0, Math.PI * 2); ctx.fill() }
  }
  // ---------- HUD ----------
  function hud() {
    document.getElementById('gameHud').innerHTML = `<div class="ghud"><div class="gtime"><i id="gTimeBar"></i><span id="gTime"></span></div>
      <div class="gres" id="gRes"></div><div class="glvl">Lv <b id="gLvl">1</b><div class="gxp"><i id="gXp"></i></div></div></div><div id="gSay" class="gsay hidden"></div>`;
  }
  let sayT = 0;
  function showSay(t, ms) { const s = document.getElementById('gSay'); if (!s || !t) return; s.textContent = (G && G.c.pet ? G.c.pet.name + '：' : '') + t; s.classList.remove('hidden'); clearTimeout(sayT); sayT = setTimeout(() => s.classList.add('hidden'), ms || 2500) }
  function hudTick() {
    const left = Math.max(0, DUR - G.t); const m = Math.floor(left / 60), s = Math.floor(left % 60);
    document.getElementById('gTime').textContent = `${m}:${String(s).padStart(2, '0')}　清掉 ${G.kills}`;
    document.getElementById('gTimeBar').style.width = (left / DUR * 100) + '%';
    document.getElementById('gRes').textContent = Object.keys(G.res).map(k => T.resIcon[k] + G.res[k]).join(' ') + (G.egg ? ' 🥚' : '');
    document.getElementById('gLvl').textContent = G.lvl; document.getElementById('gXp').style.width = (G.xp / G.need * 100) + '%';
  }
  function levelUp() {
    G.paused = true; G.drag = null; UI.sfx('j_pet_tierup', .4);
    const pool = CARDS.filter(c => G.up[c.id] < c.max); const pick = UI.shuffle(pool).slice(0, 3);
    if (!pick.length) { G.paused = false; return }
    const ov = document.getElementById('gameOverlay'); ov.classList.remove('hidden');
    ov.innerHTML = `<div class="lvup"><h2>升級了！選一個新能力</h2><div class="cards">${pick.map(c => `<button class="ucard" data-u="${c.id}"><span class="ui">${c.icon}</span><b>${c.name}</b><small>${c.desc}</small><i>Lv ${G.up[c.id] + 1}</i></button>`).join('')}</div></div>`;
    ov.querySelectorAll('[data-u]').forEach(b => b.onclick = () => { G.up[b.dataset.u]++; ov.classList.add('hidden'); ov.innerHTML = ''; G.paused = false; last = performance.now() });
    if (G.demo) setTimeout(() => { const b = ov.querySelector('[data-u]'); if (b) b.click() }, 600);
  }
  // ---------- 結算 ----------
  function end(clear) {
    if (G.ended) return; G.ended = true; cancelAnimationFrame(raf); raf = 0;
    const c = G.c, d = Store.day(c);
    const bonus = clear ? 2 : 0; // 提早完成：每種資源再 +2
    Object.keys(G.res).forEach(k => { G.res[k] += 1 + bonus; c.res[k] = (c.res[k] || 0) + G.res[k] }); // 每局保底每種 +1
    if (clear) c.stars += 1;
    if (G.egg) { const egg = Object.assign({ id: Store.uid(), warm: 0 }, G.egg); if (Math.random() < 0.08) egg.rare = 'rainbow'; c.eggs.push(egg) }
    d.games.push({ t: Date.now(), kills: G.kills, clear, lvl: G.lvl, egg: !!G.egg, shiny: G.shinyGot });
    Store.log(c, 'game', { kills: G.kills, clear }); Store.save();
    UI.sfx(clear ? 'j_pet_award' : 's_pet_hatch', .6);
    const ov = document.getElementById('gameOverlay'); ov.classList.remove('hidden');
    const lim = Store.RULES.gameDailyLimit, canAgain = (!lim || d.plays < lim) && (!Store.RULES.gameNeedTicket || c.tickets > 0);
    ov.innerHTML = `<div class="result"><div class="bigemoji">${clear ? '🏆' : '✨'}</div>
      <h2>${clear ? '提早完成！大作業怪被打跑了！' : '時間到！院子變乾淨了！'}</h2>
      <p class="quote">「${UI.esc(Pet.line('game'))}」</p>
      <div class="rgrid"><div>清掉搗蛋鬼<b>${G.kills}</b></div><div>等級<b>Lv ${G.lvl}</b></div>${G.shinyGot ? `<div>金色亮晶晶<b>${G.shinyGot}</b></div>` : ''}</div>
      <p class="gain">${Object.keys(G.res).map(k => `<span class="pill">${T.resIcon[k]} ${T.res[k]} +${G.res[k]}</span>`).join(' ')}${clear ? ' <span class="pill">⭐ +1</span>' : ''}${G.egg ? ' <span class="pill">🥚 撿到一顆蛋！</span>' : ''}</p>
      <div class="rest"><p>🥤 ${UI.esc(Pet.line('rest'))}</p><p class="muted small">休息一下，看看遠方 <b id="restSec">20</b> 秒</p></div>
      <div class="row center"><button class="btn big" id="gDone">回到小窩</button>${canAgain ? `<button class="btn big alt" id="gAgain" disabled>再玩一次${Store.RULES.gameNeedTicket ? '（🎟1）' : ''}</button>` : ''}</div></div>`;
    let sec = 20; const tick = setInterval(() => { sec--; const e = document.getElementById('restSec'); if (e) e.textContent = Math.max(0, sec); if (sec <= 0) { clearInterval(tick); const a = document.getElementById('gAgain'); if (a) a.disabled = false } }, 1000);
    ov.querySelector('#gDone').onclick = () => { clearInterval(tick); close(); App.go('home') };
    const ag = ov.querySelector('#gAgain'); if (ag) ag.onclick = () => { clearInterval(tick); close(); start(c) };
  }
  function close() {
    cancelAnimationFrame(raf); raf = 0; G = null;
    document.getElementById('gameLayer').classList.add('hidden'); const ov = document.getElementById('gameOverlay'); ov.classList.add('hidden'); ov.innerHTML = '';
    App.refresh();
  }
  // 測試用：快轉（只在網址帶 ?qa=1 時開放，正式版不會出現）
  function qaFast(sec) { if (G) G.t = Math.max(G.t, sec) }
  window.addEventListener('resize', () => { if (G && cv) resize() });
  return { render, start, close, qaFast, get state() { return G } };
})();
