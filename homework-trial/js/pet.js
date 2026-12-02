// 小屋：寵物顯示、觸摸互動、餵食、成長、對話
'use strict';
window.Pet = (function () {
  const L = () => window.LINES;
  const QUESTIONS = [
    { q: '今天你最開心的事是什麼？', a: ['下課玩', '吃好吃的', '跟家人聊天', '學到新東西'] },
    { q: '你今天最喜歡哪一個科目？', a: ['國語', '數學', '自然', '英文', '體育', '美勞'] },
    { q: '如果可以飛，你想去哪裡？', a: ['月亮上', '海邊', '雲上面', '外婆家'] },
    { q: '你今天吃了什麼好吃的？', a: ['白飯', '麵條', '水果', '點心'] },
    { q: '今天哪一件事，讓你覺得有點驕傲？', a: ['功課做完了', '幫忙做家事', '對人很有禮貌', '學會新東西'] },
    { q: '你最喜歡什麼顏色？', a: ['紅色', '藍色', '黃色', '綠色', '粉紅色', '紫色'] },
  ];
  const DECO = [
    { id: 'plant', icon: '🪴', name: '小盆栽', cost: { sci: 12 }, pos: [0.12, 0.70] },
    { id: 'books', icon: '📚', name: '小書堆', cost: { lang: 12 }, pos: [0.86, 0.72] },
    { id: 'abacus', icon: '🧮', name: '算盤擺飾', cost: { math: 12 }, pos: [0.70, 0.86] },
    { id: 'lamp', icon: '🌟', name: '星星燈', cost: { math: 6, lang: 6, sci: 6 }, pos: [0.30, 0.30] },
    { id: 'bear', icon: '🧸', name: '小布偶', cost: { math: 9, lang: 9, sci: 9 }, pos: [0.22, 0.86] },
    { id: 'ball', icon: '🧶', name: '毛線球', cost: { sci: 6, math: 6 }, pos: [0.52, 0.90] },
  ];
  const SNACK_COST = { math: 2, lang: 2, sci: 2 };
  const FOODS = ['蜂蜜小餅乾', '水果軟糖', '牛奶布丁', '香蕉蛋糕', '草莓果凍'];
  let cv, ctx, raf = 0, W = 0, H = 0, DPR = 1, PX = 3, groundY = 0;
  const st = { x: 0, tx: 0, act: 'idle', until: 0, flip: false, t0: performance.now(), box: null, wob: 0, parts: [], brush: 0, lastTouchLine: 0, nextWander: 0 };
  let press = null;

  function fill(s, extra) {
    const c = Store.child(), p = c && c.pet;
    const d = c ? Store.day(c) : null;
    const lastTask = d && [...d.tasks].reverse().find(t => t.status === 'ok');
    const anyTask = lastTask || (d && d.tasks[0]);
    const map = Object.assign({
      名: c ? c.name : '你', 寵: p ? p.name : '我', 科: anyTask ? anyTask.title : '功課',
      數: c ? c.stars : 1, 食: UI.pick(FOODS), 物: (c && c.deco.length) ? (DECO.find(x => x.id === c.deco[c.deco.length - 1]) || {}).name || '小盆栽' : '小毯子',
    }, extra || {});
    return String(s).replace(/\{(.)\}/g, (m, k) => map[k] != null ? map[k] : m);
  }
  // 口頭禪（喵、嗯～）大約五句出現一次，不要每句都有
  function tame(t, sp) {
    if (Math.random() < 0.2) return t;
    if (sp === 'cat') t = t.replace(/喵([？！?!～。]*)(」|$)/g, (m, p, q) => (p || '') + q).replace(/喵([，、])/g, '$1').replace(/……喵/g, '……').replace(/喵/g, '');
    if (sp === 'bear') t = t.replace(/^嗯～/, '').replace(/，嗯[～。]?$/, '。').replace(/，嗯。/g, '。').replace(/嗯～$/, '');
    t = t.replace(/^[，、]/, '').replace(/，。/g, '。').replace(/。。/g, '。');
    return t.trim() || t;
  }
  function line(cat, extra) {
    const c = Store.child(); const sp = c && c.pet ? c.pet.species : 'cat';
    const g = L()[cat]; if (!g) return '';
    const own = g[sp] && g[sp].length ? g[sp] : (g.cat || []);
    const pool = own.concat(g.all || []);
    return tame(fill(UI.pick(pool), extra), sp);
  }
  let bubbleT = 0;
  function say(text, ms) {
    const b = document.getElementById('bubble'); if (!b || !text) return;
    b.innerHTML = UI.esc(text); b.classList.remove('hidden'); b.classList.remove('pop'); void b.offsetWidth; b.classList.add('pop');
    clearTimeout(bubbleT); bubbleT = setTimeout(() => b.classList.add('hidden'), ms || 5200);
  }
  function sayCat(cat, extra, ms) { say(line(cat, extra), ms) }
  function isNight() {
    const F = Store.S.family; const d = new Date(); const h = d.getHours() + d.getMinutes() / 60;
    const bt = (F && F.settings && F.settings.bedtime) || '20:30'; const [bh, bm] = bt.split(':').map(Number);
    return h >= bh + bm / 60 || h < 6;
  }
  function decayMood(c) {
    const p = c.pet; if (!p) return; const now = Date.now();
    if (!p.moodAt) p.moodAt = now;
    const steps = Math.floor((now - p.moodAt) / (30 * 60000));
    if (steps > 0) { p.mood = Math.max(30, p.mood - steps); p.moodAt = now }
  }
  // ---------- 畫面 ----------
  function render() {
    const c = Store.child(); const root = document.getElementById('scr-home');
    if (!c) { root.innerHTML = ''; return }
    if (!c.pet) return renderChoose(root, c);
    decayMood(c);
    const p = c.pet, stage = Store.stageFor(p.growth); p.stage = stage;
    const next = Store.STAGE_AT[stage + 1], prev = Store.STAGE_AT[stage];
    const pct = next ? Math.round((p.growth - prev) / (next - prev) * 100) : 100;
    const hearts = Math.max(1, Math.min(5, Math.round(p.mood / 20)));
    const decoHtml = c.deco.map(id => { const d = DECO.find(x => x.id === id); return d ? `<span class="deco" style="left:${d.pos[0] * 100}%;top:${d.pos[1] * 100}%">${d.icon}</span>` : '' }).join('');
    const pend = Store.pendingBread(c);
    root.innerHTML = `
      <div class="petinfo">
        <div class="pname"><b>${UI.esc(p.name)}</b> <span class="tag">${T.species[p.species].label}・${T.stages[stage]}</span></div>
        <div class="gbar" title="成長"><i style="width:${pct}%"></i><span>${next ? `成長 ${p.growth}／${next}` : '已經是最高階段了！'}</span></div>
        <div class="mood" title="心情">${'❤️'.repeat(hearts)}${'🤍'.repeat(5 - hearts)}</div>
      </div>
      <div class="scene ${isNight() ? 'night' : ''}" id="scene">
        ${decoHtml}
        <canvas id="petCanvas"></canvas>
        <div id="bubble" class="bubble hidden"></div>
        ${c.eggs.length ? `<button class="eggbox" id="eggBox"><img class="px" src="assets/mon/egg.png"> ×${c.eggs.length}</button>` : ''}
        ${pend ? `<div class="pendtray" id="pendTray">🔒 ${pend} 個麵包等大人確認</div>` : ''}
      </div>
      <div class="actions">
        <div class="breadtray" id="breadTray" title="拖到寵物身上，或直接點">
          <img class="px dragbread" id="dragBread" src="assets/mon/bread.png" draggable="false"><span>×<b>${c.bread}</b></span>
        </div>
        <button class="btn big" id="btnFeed">🍞 餵麵包</button>
        <button class="btn big alt" id="btnSnack">🍪 點心 ×${c.snacksOwned}</button>
        <button class="btn big alt" id="btnChat">💬 聊聊</button>
        <button class="btn big alt" id="btnAsk">❓ 問我</button>
        <button class="btn big alt" id="btnMake">🎁 做東西</button>
        <button class="btn big alt" id="btnFriends">🐾 夥伴們 ${c.pets.length}${c.eggs.length ? `・🥚${c.eggs.length}` : ''}${c.nest && Date.now() >= c.nest.readyAt ? ' ❗' : ''}</button>
      </div>
      <p class="hint">摸摸頭、下巴、肚子、背背，找找牠最喜歡哪裡；按住不放是抱抱，手指來回滑是梳毛。</p>`;
    cv = document.getElementById('petCanvas'); ctx = cv.getContext('2d');
    resize();
    st.x = st.tx = W * 0.5;
    bindScene(c);
    document.getElementById('btnFeed').onclick = () => feed('bread');
    document.getElementById('btnSnack').onclick = () => c.snacksOwned ? feed('snack') : openMake();
    document.getElementById('btnChat').onclick = () => chat();
    document.getElementById('btnAsk').onclick = () => ask();
    document.getElementById('btnMake').onclick = () => openMake();
    document.getElementById('btnFriends').onclick = () => Friends.open();
    const eb = document.getElementById('eggBox'); if (eb) eb.onclick = () => Friends.open('eggs');
    bindDrag(c);
    Store.save();
    start();
  }
  function renderChoose(root, c) {
    root.innerHTML = `<div class="choose"><h2>${UI.esc(c.name)}，選一顆蛋當夥伴吧！</h2>
      <div class="pets3">${['cat', 'bear', 'fox'].map(sp => `<button class="petcard" data-sp="${sp}"><canvas width="128" height="128" data-prev="${sp}"></canvas><b>${T.species[sp].label}</b><small>${T.species[sp].desc}</small></button>`).join('')}</div>
      <div class="nameRow hidden" id="nameRow"><label>幫牠取個名字：<input id="petName" maxlength="8" placeholder="名字"></label><button class="btn big" id="petOk">就是你了！</button></div></div>`;
    let chosen = null;
    root.querySelectorAll('canvas[data-prev]').forEach(cv2 => {
      const sp = cv2.dataset.prev; Spr.preload([Spr.petSrc(sp, 1, 'idle')]).then(() => {
        const x = cv2.getContext('2d'); x.imageSmoothingEnabled = false;
        let t = 0; const loop = () => { if (!cv2.isConnected) return; x.clearRect(0, 0, 128, 128); Spr.drawPet(x, sp, 1, 'idle', t, 64, 118, 2); t += 1 / 30; setTimeout(loop, 33) }; loop();
      });
    });
    root.querySelectorAll('.petcard').forEach(b => b.onclick = () => {
      chosen = b.dataset.sp; root.querySelectorAll('.petcard').forEach(x => x.classList.toggle('sel', x === b));
      const nr = root.querySelector('#nameRow'); nr.classList.remove('hidden');
      const inp = root.querySelector('#petName'); inp.value = T.species[chosen].def; inp.focus(); inp.select();
    });
    root.querySelector('#petOk').onclick = () => {
      const nm = root.querySelector('#petName').value.trim() || T.species[chosen].def;
      c.pet = Store.newPet(chosen, nm); Store.log(c, 'adopt', { name: nm }); Store.save(); UI.sfx('s_pet_hatch');
      render(); setTimeout(() => say(`我還在蛋裡面……給我一點麵包的溫暖，我就會出來喔！`), 400);
      App.refresh();
    };
  }
  function resize() {
    if (!cv) return; const r = cv.getBoundingClientRect(); DPR = Math.min(2, window.devicePixelRatio || 1);
    W = r.width; H = r.height; cv.width = Math.round(W * DPR); cv.height = Math.round(H * DPR);
    PX = Math.max(2, Math.min(4, Math.floor(H / 125))); groundY = H * 0.86;
  }
  function start() { if (!raf) raf = requestAnimationFrame(loop) }
  function stop() { cancelAnimationFrame(raf); raf = 0 }
  function setAct(a, ms) { st.act = a; st.until = performance.now() + (ms || 1200); st.t0 = performance.now() }
  function loop(now) {
    raf = 0;
    if (!cv || !cv.isConnected || document.getElementById('scr-home').classList.contains('off')) return;
    const c = Store.child(); if (!c || !c.pet) return;
    const p = c.pet, stage = Store.stageFor(p.growth);
    ctx.setTransform(DPR, 0, 0, DPR, 0, 0); ctx.clearRect(0, 0, W, H); ctx.imageSmoothingEnabled = false;
    const t = (now - st.t0) / 1000;
    if (st.act !== 'idle' && st.act !== 'walk' && now > st.until) st.act = 'idle';
    const night = isNight();
    // 走動
    if (stage > 0 && (st.act === 'idle' || st.act === 'walk')) {
      if (night) st.act = 'sleep';
      else {
        if (now > st.nextWander && Math.random() < 0.01) { st.tx = W * (0.2 + Math.random() * 0.6); st.nextWander = now + 4000 }
        const dx = st.tx - st.x;
        if (Math.abs(dx) > 3) { st.act = 'walk'; st.flip = dx < 0; st.x += Math.sign(dx) * Math.min(Math.abs(dx), 1.2 * PX * 0.5) }
        else st.act = 'idle';
      }
    }
    // 影子
    ctx.fillStyle = 'rgba(60,30,20,.22)'; ctx.beginPath(); ctx.ellipse(st.x, groundY, 15 * PX, 4 * PX, 0, 0, Math.PI * 2); ctx.fill();
    if (stage === 0) {
      drawOthers(c, now);
      const im = Spr.img('assets/mon/egg.png'); const s = PX * 2.2; const w = 14 * s, h = 16 * s;
      const wob = st.wob > now ? Math.sin(now / 50) * 0.18 : Math.sin(now / 700) * 0.03;
      ctx.save(); ctx.translate(st.x, groundY); ctx.rotate(wob);
      if (im.complete) ctx.drawImage(im, -w / 2, -h, w, h); ctx.restore();
      st.box = { x: st.x - w / 2, y: groundY - h, w, h };
    } else {
      const act = st.act;
      drawOthers(c, now);
      const r = Spr.drawPet(ctx, p.species, stage, act, t, st.x, groundY, PX, st.flip, p);
      if (r) { const m = Spr.META[p.species]; st.box = { x: r.x + r.w * 0.18, y: r.y + r.h * 0.2, w: r.w * 0.64, h: (m.ground / m.h) * r.h * 0.8 } }
      if (act === 'sleep' && Math.floor(now / 900) % 2 === 0) { ctx.font = `${8 * PX}px sans-serif`; ctx.fillStyle = '#5b6fb5'; ctx.fillText('Z z', st.x + 10 * PX, groundY - 40 * PX) }
    }
    // 粒子
    st.parts = st.parts.filter(q => q.life > 0);
    for (const q of st.parts) {
      q.life -= 1 / 60; q.x += q.vx; q.y += q.vy; q.vy += q.g || 0;
      ctx.globalAlpha = Math.max(0, Math.min(1, q.life * 2));
      if (q.img) { const im = Spr.img(q.img); const s = q.s || PX; if (im.complete) ctx.drawImage(im, q.x - im.width * s / 2, q.y - im.height * s / 2, im.width * s, im.height * s) }
      else { ctx.font = `${q.size || 22}px sans-serif`; ctx.textAlign = 'center'; ctx.fillText(q.ch, q.x, q.y) }
      ctx.globalAlpha = 1;
    }
    raf = requestAnimationFrame(loop);
  }
  // 其他夥伴在後面散步（比較小），點一下可以換牠出來
  const others = {};
  function drawOthers(c, now) {
    st.otherBoxes = [];
    const list = c.pets.filter(q => q.id !== c.pet.id).slice(0, 4);
    list.forEach((q, i) => {
      const o = others[q.id] || (others[q.id] = { x: W * (0.15 + 0.7 * Math.random()), tx: 0, next: 0, flip: false });
      if (now > o.next) { o.tx = W * (0.1 + 0.8 * Math.random()); o.next = now + 3000 + Math.random() * 5000 }
      const dx = o.tx - o.x; let act = 'idle';
      const qs = Store.stageFor(q.growth);
      if (isNight()) act = 'sleep'; else if (Math.abs(dx) > 3) { act = 'walk'; o.flip = dx < 0; o.x += Math.sign(dx) * 0.6 }
      const gy = groundY - H * 0.16 - (i % 2) * H * 0.04, sc = Math.max(1.5, PX * 0.62);
      ctx.fillStyle = 'rgba(60,30,20,.16)'; ctx.beginPath(); ctx.ellipse(o.x, gy, 11 * sc, 3 * sc, 0, 0, Math.PI * 2); ctx.fill();
      if (qs === 0) { const im = Spr.img('assets/mon/egg.png'); if (im.complete) ctx.drawImage(im, o.x - 7 * sc * 1.6, gy - 16 * sc * 1.6, 14 * sc * 1.6, 16 * sc * 1.6); st.otherBoxes.push({ id: q.id, x: o.x - 12 * sc, y: gy - 26 * sc, w: 24 * sc, h: 26 * sc }); return }
      const r = Spr.drawPet(ctx, q.species, qs, act, now / 1000 + i, o.x, gy, sc, o.flip, q);
      if (r) st.otherBoxes.push({ id: q.id, x: r.x + r.w * .2, y: r.y + r.h * .25, w: r.w * .6, h: r.h * .65 });
    });
  }
  function burst(kind, x, y, n) {
    for (let i = 0; i < (n || 6); i++) {
      const a = Math.random() * Math.PI * 2, sp = 1 + Math.random() * 2;
      if (kind === 'heart') st.parts.push({ ch: UI.pick(['❤️', '💕', '💗']), x: x + (Math.random() - .5) * 30, y, vx: Math.cos(a) * .6, vy: -1.2 - Math.random(), life: 1.1, size: 18 + Math.random() * 12 });
      else if (kind === 'spark') st.parts.push({ img: 'assets/mon/spark.png', x, y, vx: Math.cos(a) * sp, vy: Math.sin(a) * sp - 1, life: 1, s: PX });
      else if (kind === 'crumb') st.parts.push({ ch: '·', x: x + (Math.random() - .5) * 20, y, vx: (Math.random() - .5) * 2, vy: -1, g: .12, life: .8, size: 26 });
      else st.parts.push({ ch: kind, x: x + (Math.random() - .5) * 40, y, vx: (Math.random() - .5), vy: -1, life: 1.2, size: 24 });
    }
  }
  // ---------- 觸摸 ----------
  function zoneAt(x, y) {
    const b = st.box; if (!b) return null;
    if (x < b.x || x > b.x + b.w || y < b.y || y > b.y + b.h) return null;
    const rx = (x - b.x) / b.w, ry = (y - b.y) / b.h; const front = st.flip ? rx < 0.4 : rx > 0.6;
    if (ry < 0.42) return 'head';
    if (front && ry < 0.7) return 'chin';
    if (ry > 0.66) return 'belly';
    return 'back';
  }
  function bindScene(c) {
    const pos = e => { const r = cv.getBoundingClientRect(); return { x: e.clientX - r.left, y: e.clientY - r.top } };
    cv.addEventListener('pointerdown', e => {
      const p = pos(e); press = { x: p.x, y: p.y, sx: p.x, t: performance.now(), zone: zoneAt(p.x, p.y), moved: 0, hugged: false, strokes: 0, dir: 0 };
      cv.setPointerCapture(e.pointerId);
      press.timer = setTimeout(() => { if (press && press.zone && press.moved < 14) { press.hugged = true; hug(c) } }, 650);
    });
    cv.addEventListener('pointermove', e => {
      if (!press) return; const p = pos(e); const dx = p.x - press.x; press.moved += Math.abs(dx) + Math.abs(p.y - press.y);
      const d = Math.sign(dx); if (d && Math.abs(dx) > 6) { if (press.dir && d !== press.dir) press.strokes++; press.dir = d }
      press.x = p.x; press.y = p.y;
      if (press.strokes >= 3 && zoneAt(p.x, p.y) && !press.brushed) { press.brushed = true; brush(c) }
    });
    const up = e => {
      if (!press) return; clearTimeout(press.timer); const pr = press; press = null;
      if (pr.hugged || pr.brushed) return;
      if (pr.moved < 14) {
        const ob = !pr.zone && (st.otherBoxes || []).find(b => pr.x > b.x && pr.x < b.x + b.w && pr.y > b.y && pr.y < b.y + b.h);
        if (ob) { const q = c.pets.find(x => x.id === ob.id); c.activePet = q.id; Store.save(); UI.sfx('s_pet_tap', .5); render(); say(Store.stageFor(q.growth) ? `換我出來玩囉！我是${q.name}！` : `（${q.name}的蛋被抱過來了）`); App.refreshWallet(); return }
        if (pr.zone) touch(c, pr.zone, pr.x, pr.y);
        else if (c.pet && Store.stageFor(c.pet.growth) > 0 && !isNight()) { st.tx = Math.max(W * .12, Math.min(W * .88, pr.x)) }
      }
    };
    cv.addEventListener('pointerup', up); cv.addEventListener('pointercancel', up);
  }
  function touchCommon(c, mood) {
    const p = c.pet; p.mood = Math.min(100, p.mood + mood); p.moodAt = Date.now();
    const d = Store.day(c); d.touches++; Store.save(); updateHearts(c);
  }
  function updateHearts(c) {
    const m = document.querySelector('#scr-home .mood'); if (!m) return;
    const h = Math.max(1, Math.min(5, Math.round(c.pet.mood / 20))); m.textContent = '❤️'.repeat(h) + '🤍'.repeat(5 - h);
  }
  function touch(c, zone, x, y) {
    const p = c.pet; const stage = Store.stageFor(p.growth);
    if (stage === 0) { st.wob = performance.now() + 700; UI.sfx('s_pet_knock', .5); say(UI.pick(['（蛋輕輕晃了一下）', '（裡面好像有聲音……咚咚）', '（蛋暖暖的）', '再給我一點麵包的溫暖嘛～'])); return }
    if (isNight()) { sayCat('sleep'); return }
    UI.sfx('s_pet_tap', .5); setAct('happy', 1300); burst('heart', x, y, 4);
    touchCommon(c, 3);
    if (zone === p.fav && !p.favFound) { p.favFound = true; Store.log(c, 'fav', { zone }); Store.save(); burst('spark', x, y, 10); sayCat('fav_spot'); return }
    if (zone === p.fav && Math.random() < .35) { sayCat('fav_spot'); return }
    sayCat(zone === 'head' ? 'pat_head' : 'pat_body');
  }
  function hug(c) {
    if (!c.pet || Store.stageFor(c.pet.growth) === 0) return;
    UI.sfx('s_pet_tap', .6); setAct('happy', 1800); burst('heart', st.x, groundY - 50 * PX * .6, 10); touchCommon(c, 6);
    Store.log(c, 'hug'); say(UI.pick(['抱抱！暖呼呼的～', '嘿嘿，再抱緊一點！', '被抱抱最安心了。']).replace('', ''));
  }
  function brush(c) {
    if (!c.pet || Store.stageFor(c.pet.growth) === 0) return;
    UI.sfx('s_pet_sweep', .5); setAct('happy', 1500); burst('spark', st.x, groundY - 30 * PX, 6); touchCommon(c, 4); Store.log(c, 'brush'); sayCat('brush');
  }
  // ---------- 餵食 ----------
  function feed(kind) {
    const c = Store.child(); if (!c || !c.pet) return;
    const p = c.pet; const before = Store.stageFor(p.growth);
    if (kind === 'snack') {
      if (!c.snacksOwned) return UI.toast('還沒有點心，先用大掃除撿到的東西做一份吧');
      c.snacksOwned--; p.growth += Store.RULES.growthPerSnack;
      const food = UI.pick(FOODS); const first = !p.foods.includes(food); if (first) p.foods.push(food);
      Store.day(c).snacks++; Store.log(c, 'snack', { food });
      if (before > 0) say(line(first ? 'new_food' : 'feed', { 食: food }));
    } else {
      if (c.bread <= 0) {
        const pend = Store.pendingBread(c);
        say(pend ? line('waiting') : `${c.name}，做完功課、給大人確認後，就會有麵包喔！`); return;
      }
      c.bread--; p.growth += Store.RULES.growthPerBread; Store.day(c).fed++; Store.log(c, 'feed');
      if (before > 0 && Math.random() < 0.05) { // 驚喜：金色麵包
        p.growth += 30; Store.log(c, 'golden'); burst('spark', st.x, groundY - 30 * PX, 14);
        say(UI.pick(['欸欸！這個麵包金光閃閃的！咬一口……哇，全身都暖起來了！', '哇！是傳說中的金色麵包！我感覺長大了一點點！']), 6000);
      } else if (before > 0) sayCat('feed');
    }
    p.mood = Math.min(100, p.mood + 8); p.moodAt = Date.now();
    UI.sfx('s_pet_feed', .6);
    if (before === 0) { st.wob = performance.now() + 900; say(UI.pick(['（蛋變得更暖了）', '（蛋裡傳來開心的咕嚕聲）', '（蛋殼上出現小小的裂縫……）'])) }
    else { setAct('eat', 1600); burst('crumb', st.x + (st.flip ? -12 : 12) * PX, groundY - 20 * PX, 5) }
    const after = Store.stageFor(p.growth);
    Store.save(); App.refreshWallet();
    if (after > before) setTimeout(() => growUp(c, before, after), 900);
    else softRefresh(c);
  }
  function softRefresh(c) {
    const p = c.pet, stage = Store.stageFor(p.growth), next = Store.STAGE_AT[stage + 1], prev = Store.STAGE_AT[stage];
    const g = document.querySelector('#scr-home .gbar'); if (g) { const pct = next ? Math.round((p.growth - prev) / (next - prev) * 100) : 100; g.querySelector('i').style.width = pct + '%'; g.querySelector('span').textContent = next ? `成長 ${p.growth}／${next}` : '已經是最高階段了！' }
    const bt = document.querySelector('#breadTray b'); if (bt) bt.textContent = c.bread;
    const sn = document.getElementById('btnSnack'); if (sn) sn.textContent = `🍪 點心 ×${c.snacksOwned}`;
    updateHearts(c);
  }
  function growUp(c, from, to) {
    Store.log(c, 'grow', { to }); Store.save();
    Spr.preload(Spr.allPetFiles(c.pet.species, to)).then(() => {
      render();
      UI.sfx(from === 0 ? 'j_pet_birth' : 'j_pet_tierup', .6);
      burst('spark', st.x, groundY - 30 * PX, 18); setAct('happy', 2500);
      const txt = from === 0 ? fill('（蛋裂開）……哈囉？你就是{名}嗎？我是{寵}，請多多指教！') : line('grow');
      say(txt, 7000);
      UI.open(`<div class="center"><div class="bigemoji">${from === 0 ? '🐣' : '🌟'}</div><h2>${from === 0 ? '孵化了！' : '長大了！'}</h2>
        <p><b>${UI.esc(c.pet.name)}</b> 變成「${T.stages[to]}」了！</p><p class="quote">「${UI.esc(txt)}」</p><button class="btn big" data-close>太棒了！</button></div>`, { cls: 'celebrate' });
    });
  }
  // 拖曳麵包
  function bindDrag(c) {
    const src = document.getElementById('dragBread'); if (!src) return;
    let ghost = null;
    src.addEventListener('pointerdown', e => {
      e.preventDefault(); if (c.bread <= 0) { feed('bread'); return }
      ghost = src.cloneNode(); ghost.className = 'px ghostbread'; document.body.appendChild(ghost);
      const mv = ev => { ghost.style.left = ev.clientX + 'px'; ghost.style.top = ev.clientY + 'px' };
      mv(e);
      const upf = ev => {
        window.removeEventListener('pointermove', mv); window.removeEventListener('pointerup', upf);
        if (ghost) ghost.remove(); ghost = null;
        const r = cv.getBoundingClientRect(); const x = ev.clientX - r.left, y = ev.clientY - r.top;
        const b = st.box;
        if (b && x > b.x - 30 && x < b.x + b.w + 30 && y > b.y - 30 && y < b.y + b.h + 30) feed('bread');
        else if (Math.hypot(ev.clientX - e.clientX, ev.clientY - e.clientY) < 10) feed('bread');
      };
      window.addEventListener('pointermove', mv); window.addEventListener('pointerup', upf);
    });
  }
  // ---------- 聊天、問答、做東西 ----------
  function contextLine() {
    const c = Store.child(); const d = Store.day(c); const h = new Date().getHours();
    if (isNight()) return line('night');
    const tasks = d.tasks; const pending = tasks.filter(t => t.status === 'done').length; const ok = tasks.filter(t => t.status === 'ok').length;
    if (tasks.length && ok === tasks.length) return line('all_done');
    if (pending) return line('waiting');
    if (!tasks.length && Math.random() < .5) return line('no_tasks');
    if (c.pet.mood < 45) return line('mood_low');
    return h < 11 ? line('morning') : line('afternoon');
  }
  function greet() {
    const c = Store.child(); if (!c || !c.pet) return;
    if (Store.stageFor(c.pet.growth) === 0) { say('（蛋在籃子裡，暖暖的。給它麵包的溫暖，就會孵化喔！）'); return }
    const gap = Date.now() - (c.lastSeen || Date.now()); c.lastSeen = Date.now(); Store.save();
    if (gap > 3 * 86400000) return sayCat('reunion');
    if (window.Friends && Friends.surprise()) return;
    // 記憶回呼：昨天的回答
    const y = new Date(Date.now() - 86400000); const yd = c.days[Store.dayKey(y)];
    if (yd && yd.answers && yd.answers.length && Math.random() < .5) { const a = yd.answers[yd.answers.length - 1]; return say(`我記得你昨天說「${a.a}」，我一直記在心裡喔！`) }
    if (yd && yd.tasks.some(t => t.status === 'ok') && Math.random() < .4) { const t = yd.tasks.find(t => t.status === 'ok'); return say(line('memory', { 科: t.title })) }
    say(contextLine());
  }
  function chat() {
    const c = Store.child(); if (!c.pet || Store.stageFor(c.pet.growth) === 0) return say('（蛋靜靜的，好像在聽你說話）');
    if (isNight()) return sayCat('sleep');
    const r = Math.random();
    say(r < .4 ? line('chat') : r < .55 ? line('weather') : r < .7 ? line('play') : contextLine());
    setAct('happy', 900);
  }
  function ask() {
    const c = Store.child(); if (!c.pet || Store.stageFor(c.pet.growth) === 0) return say('（等我孵出來，再問你問題喔！）');
    const q = UI.pick(QUESTIONS); const tail = UI.pick(c.pet.species === 'cat' ? ['', '', '', '喵？'] : c.pet.species === 'bear' ? ['', '', '嗯～'] : ['', '告訴我告訴我！']);
    const sh = UI.open(`<h2>${UI.esc(c.pet.name)} 想問你</h2><p class="quote">「${UI.esc(q.q)}${tail}」</p><div class="opts">${q.a.map(a => `<button class="btn big alt" data-a="${UI.esc(a)}">${UI.esc(a)}</button>`).join('')}</div>`);
    sh.querySelectorAll('[data-a]').forEach(b => b.onclick = () => {
      const a = b.dataset.a; const d = Store.day(c); d.answers.push({ q: q.q, a }); Store.log(c, 'answer', { q: q.q, a }); touchCommon(c, 4); UI.close();
      setAct('happy', 1500); burst('heart', st.x, groundY - 40 * PX, 5);
      say(UI.pick([`原來是「${a}」！我記住了。`, `「${a}」！我也好喜歡！`, `嘿嘿，「${a}」，聽起來好棒！`]));
    });
  }
  function canPay(c, cost) { return Object.keys(cost).every(k => (c.res[k] || 0) >= cost[k]) }
  function costStr(cost) { return Object.keys(cost).map(k => `${T.resIcon[k]}${cost[k]}`).join(' ') }
  function openMake() {
    const c = Store.child();
    const sh = UI.open(`<h2>🎁 做東西</h2>
      <p class="muted">大掃除撿到的東西：${Object.keys(T.res).map(k => `<span class="pill">${T.resIcon[k]} ${T.res[k]} <b>${c.res[k] || 0}</b></span>`).join(' ')}</p>
      <div class="makeList">
        <div class="mk"><span class="mi">🍪</span><div><b>寵物點心</b><small>吃了成長 +${Store.RULES.growthPerSnack}，還會說新台詞</small></div><button class="btn" data-mk="snack" ${canPay(c, SNACK_COST) ? '' : 'disabled'}>${costStr(SNACK_COST)}</button></div>
        ${DECO.map(d => `<div class="mk"><span class="mi">${d.icon}</span><div><b>${d.name}</b><small>放在小屋裡</small></div>${c.deco.includes(d.id) ? '<span class="done">已擺好</span>' : `<button class="btn" data-mk="${d.id}" ${canPay(c, d.cost) ? '' : 'disabled'}>${costStr(d.cost)}</button>`}</div>`).join('')}
      </div>`);
    sh.querySelectorAll('[data-mk]').forEach(b => b.onclick = () => {
      const id = b.dataset.mk; const cost = id === 'snack' ? SNACK_COST : DECO.find(d => d.id === id).cost;
      if (!canPay(c, cost)) return; Object.keys(cost).forEach(k => c.res[k] -= cost[k]);
      if (id === 'snack') { c.snacksOwned++; UI.toast('做好一份點心了！') } else { c.deco.push(id); Store.log(c, 'deco', { id }); UI.toast('擺進小屋了！') }
      Store.save(); UI.sfx('s_pet_hatch', .4); UI.close(); render();
    });
  }
  window.addEventListener('resize', () => { if (cv && cv.isConnected) resize() });
  return { render, start, stop, say, sayCat, line, fill, tame, burstAt: (k, n) => burst(k, st.x, groundY - 30 * PX, n), greet, feed, isNight, DECO, QUESTIONS, box: () => st.box };
})();
