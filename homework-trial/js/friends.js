// 夥伴們：多隻寵物、孵蛋、蛋蛋屋（兩隻好朋友一起顧出一顆蛋）、送回大自然、回憶收藏、驚喜事件
'use strict';
window.Friends = (function () {
  const R = () => Store.RULES;
  let tab = 'pets', pickA = null, pickB = null, tick = 0;
  const VAR = { shiny: '✨ 閃亮亮', rainbow: '🌈 彩虹毛' };
  const KEEP = { cat: '小麵包屑徽章', bear: '蜂蜜罐徽章', fox: '跳跳尾巴徽章', raccoon: '小面具徽章', rabbit: '紅蘿蔔徽章', wolf: '月亮徽章' };
  const spLabel = sp => (T.species[sp] && T.species[sp].label) || T.enemies[sp] || '小夥伴';
  function thumb(cv, p, size) {
    const x = cv.getContext('2d'); x.imageSmoothingEnabled = false; const st = Store.stageFor(p.growth);
    const draw = () => {
      x.clearRect(0, 0, cv.width, cv.height);
      if (st === 0) { const im = Spr.img('assets/mon/egg.png'); if (im.complete) x.drawImage(im, cv.width / 2 - 21, cv.height - 52, 42, 48); return }
      Spr.drawPet(x, p.species, st, 'idle', 0, cv.width / 2, cv.height - 4, size || 1.5, false, p);
    };
    Spr.preload([Spr.petSrc(p.species, Math.max(1, st), 'idle'), 'assets/mon/egg.png', 'assets/mon/spark.png']).then(draw);
  }
  function open(t) { if (t) tab = t; render() }
  function render() {
    clearInterval(tick);
    const c = Store.child();
    const tabs = [['pets', `🐾 夥伴 ${c.pets.length}`], ['eggs', `🥚 蛋 ${c.eggs.length}`], ['nest', '🏠 蛋蛋屋' + (c.nest && Date.now() >= c.nest.readyAt ? ' ❗' : '')], ['memo', '🏅 回憶']];
    const body = tab === 'pets' ? petsHtml(c) : tab === 'eggs' ? eggsHtml(c) : tab === 'nest' ? nestHtml(c) : memoHtml(c);
    const sh = UI.open(`<h2>🐾 我的夥伴們</h2><div class="ptabs">${tabs.map(([k, l]) => `<button class="ptab ${tab === k ? 'on' : ''}" data-ft="${k}">${l}</button>`).join('')}</div><div class="fbody">${body}</div>`, { cls: 'friends', onClose: () => { clearInterval(tick); App.refresh() } });
    sh.querySelectorAll('[data-ft]').forEach(b => b.onclick = () => { tab = b.dataset.ft; render() });
    sh.querySelectorAll('canvas[data-pid]').forEach(cv => { const p = c.pets.find(x => x.id === cv.dataset.pid); if (p) thumb(cv, p) });
    if (tab === 'pets') bindPets(sh, c); else if (tab === 'eggs') bindEggs(sh, c); else if (tab === 'nest') bindNest(sh, c);
  }
  // ---------- 夥伴 ----------
  function petsHtml(c) {
    return `<p class="muted small">小屋最多住 ${R().maxPets} 隻。點「帶在身邊」換一隻出來玩。</p><div class="fgrid">${c.pets.map(p => { const st = Store.stageFor(p.growth); return `
      <div class="fcard ${p.id === c.pet.id ? 'on' : ''}"><canvas width="110" height="96" data-pid="${p.id}"></canvas>
        <b>${UI.esc(p.name)}</b><small>${spLabel(p.species)}・${T.stages[st]}${p.gen > 1 ? `・第 ${p.gen} 代` : ''}</small>
        <small class="trait">個性：${UI.esc(p.trait || '溫柔派')}</small>${p.variant ? `<small class="var">${VAR[p.variant]}</small>` : ''}
        ${p.id === c.pet.id ? '<span class="okmark">在身邊</span>' : `<button class="btn sm" data-act="${p.id}">帶在身邊</button>`}
        ${c.pets.length > 1 && st > 0 ? `<button class="link" data-rel="${p.id}">送回大自然</button>` : ''}</div>`}).join('')}</div>`;
  }
  function bindPets(sh, c) {
    sh.querySelectorAll('[data-act]').forEach(b => b.onclick = () => { c.activePet = b.dataset.act; Store.save(); UI.sfx('s_pet_tap', .5); render() });
    sh.querySelectorAll('[data-rel]').forEach(b => b.onclick = () => release(c, c.pets.find(p => p.id === b.dataset.rel)));
  }
  function release(c, p) {
    const st = Store.stageFor(p.growth);
    const sh = UI.open(`<div class="center"><canvas width="140" height="120" id="relCv"></canvas><h2>讓「${UI.esc(p.name)}」去大自然旅行？</h2>
      <p>${UI.esc(p.name)}已經長大，可以自己去森林、海邊和山上看看了。<br>牠會交到新朋友，<b>還會寄明信片回來</b>給你喔！</p>
      <p class="muted small">你會得到一枚「${KEEP[p.species] || '回憶徽章'}」和一些禮物，這是你們一起長大的紀念。</p>
      <div class="row center"><button class="btn big alt" data-close>再陪牠一下</button><button class="btn big" id="relOk">祝牠一路順風！</button></div></div>`);
    thumb(sh.querySelector('#relCv'), p, 2);
    sh.querySelector('#relOk').onclick = () => {
      const gift = st * 2 + 1; ['math', 'lang', 'sci'].forEach(k => c.res[k] += gift); c.stars += st + 1;
      c.keepsakes.push({ name: p.name, species: p.species, stage: st, variant: p.variant || null, t: Date.now(), badge: KEEP[p.species] || '回憶徽章' });
      c.released.push({ name: p.name, species: p.species, t: Date.now() });
      c.pets = c.pets.filter(x => x.id !== p.id); if (c.activePet === p.id) c.activePet = c.pets[0].id;
      Store.log(c, 'release', { name: p.name }); Store.save(); UI.sfx('j_pet_award', .5);
      const bye = { cat: '謝謝你一直照顧我。我會想你的，到了新地方會寫信給你喔！', bear: '我要去找全世界最好吃的蜂蜜了！找到了，第一個跟你說！', fox: '出發囉！我會跳過好多座山，把看到的都寄給你！' }[p.species] || '謝謝你！我會常常想起你，掰掰～';
      UI.open(`<div class="center"><div class="bigemoji">🌳🎒✨</div><h2>${UI.esc(p.name)}出發旅行了！</h2><p class="quote">「${UI.esc(bye)}」</p>
        <p class="gain"><span class="pill">🏅 ${KEEP[p.species] || '回憶徽章'}</span> <span class="pill">⭐ +${st + 1}</span> ${['math', 'lang', 'sci'].map(k => `<span class="pill">${T.resIcon[k]} +${gift}</span>`).join(' ')}</p>
        <button class="btn big" id="byeOk">好，下次見！</button></div>`, { cls: 'celebrate' }).querySelector('#byeOk').onclick = () => { tab = 'memo'; render() };
    };
  }
  // ---------- 蛋 ----------
  function eggLabel(e) { return e.from === 'nest' ? `${UI.esc(e.pn || '好朋友')}的蛋` : `${UI.esc(T.enemies[e.from] || '神祕')}的蛋` }
  function eggsHtml(c) {
    if (!c.eggs.length) return `<div class="empty"><div class="bigemoji">🥚</div><p>還沒有蛋。<br>大掃除裡和調皮的小動物變成朋友，或用「蛋蛋屋」，都可能得到蛋喔！</p></div>`;
    return `<p class="muted small">每顆蛋要溫暖 ${R().eggWarmNeed} 次（每次 🍞1）就會孵化。你現在有 🍞${c.bread}。</p><div class="fgrid">${c.eggs.map(e => `
      <div class="fcard"><img class="px eggimg ${e.rare === 'rainbow' || e.variant === 'rainbow' ? 'rainbowegg' : ''}" src="assets/mon/egg.png"><b>${eggLabel(e)}</b>
      <small>${'🔥'.repeat(e.warm || 0)}${'⚪'.repeat(R().eggWarmNeed - (e.warm || 0))}</small>${e.rare === 'rainbow' ? '<small class="var">彩虹蛋！</small>' : ''}
      <button class="btn sm" data-warm="${e.id}" ${c.bread > 0 ? '' : 'disabled'}>溫暖它（🍞1）</button></div>`).join('')}</div>`;
  }
  function bindEggs(sh, c) {
    sh.querySelectorAll('[data-warm]').forEach(b => b.onclick = () => {
      const e = c.eggs.find(x => x.id === b.dataset.warm); if (!e || c.bread <= 0) return;
      if ((e.warm || 0) + 1 >= R().eggWarmNeed && c.pets.length >= R().maxPets) return UI.toast(`小屋最多住 ${R().maxPets} 隻，先讓一隻長大的夥伴去旅行，才有位置喔`, 3500);
      c.bread--; e.warm = (e.warm || 0) + 1; UI.sfx('s_pet_knock', .5); Store.save(); App.refreshWallet();
      if (e.warm >= R().eggWarmNeed) hatch(c, e); else render();
    });
  }
  function hatch(c, e) {
    const species = e.species || e.from;
    const variant = e.variant || (e.rare === 'rainbow' ? 'rainbow' : (Math.random() < 0.05 ? 'shiny' : null));
    const sh = UI.open(`<div class="center"><canvas width="160" height="130" id="hCv"></canvas><h2>🐣 孵化了！</h2>
      <p>是一隻${spLabel(species)}${variant ? `，而且是<b>${VAR[variant]}</b>的稀有毛色！` : '！'}</p>
      <label>幫牠取名字：<input id="hName" maxlength="8" value="${UI.esc(spLabel(species).slice(-1) === '熊' ? '小熊' : '小' + spLabel(species).slice(-1))}"></label>
      <div class="row center"><button class="btn big" id="hOk">歡迎回家！</button></div></div>`, { cls: 'celebrate', noClose: true });
    const tmp = Store.newPet(species, '', { growth: Store.STAGE_AT[1], stage: 1, hue: e.hue || 0, variant, trait: e.trait || undefined, gen: e.gen || 1, parents: e.parents || null });
    if (!tmp.trait) tmp.trait = UI.pick(Store.TRAITS);
    thumb(sh.querySelector('#hCv'), tmp, 2.2); UI.sfx('j_pet_birth', .6);
    sh.querySelector('#hOk').onclick = () => {
      tmp.name = sh.querySelector('#hName').value.trim() || '小夥伴';
      c.eggs = c.eggs.filter(x => x.id !== e.id); c.pets.push(tmp); Store.log(c, 'hatchEgg', { name: tmp.name, species, variant });
      Store.save(); tab = 'pets'; render();
    };
  }
  // ---------- 蛋蛋屋 ----------
  function eligible(c) { return c.pets.filter(p => Store.stageFor(p.growth) >= R().breedMinStage && p.nestDay !== Store.dayKey()) }
  function nestHtml(c) {
    if (c.nest) {
      const left = c.nest.readyAt - Date.now();
      return `<div class="nest"><div class="bigemoji">🏠💕</div><p><b>${UI.esc(c.nest.names.join(' 和 '))}</b>正在蛋蛋屋裡一起顧一顆蛋……</p>
        ${left > 0 ? `<p class="big" id="nestLeft">還要 ${fmt(left)}</p><p class="muted small">可以先去做別的事，等一下再回來看！</p>` : `<button class="btn huge" id="nestTake">🥚 蛋好了！抱回家</button>`}</div>`;
    }
    const el = eligible(c);
    return `<p>選兩隻「${T.stages[R().breedMinStage]}」以上的好朋友住進蛋蛋屋，${R().breedMinutes} 分鐘後會出現一顆新的蛋！<br><span class="muted small">寶寶會混合爸媽的毛色和個性，偶爾還會出現稀有毛色喔。每隻夥伴一天可以住一次。</span></p>
      ${el.length < 2 ? `<div class="empty"><p>需要兩隻「${T.stages[R().breedMinStage]}」以上、今天還沒住過的夥伴。<br>多餵麵包讓牠們長大吧！</p></div>` : `<div class="fgrid">${el.map(p => `<button class="fcard pick ${p.id === pickA || p.id === pickB ? 'on' : ''}" data-pick="${p.id}"><canvas width="110" height="96" data-pid="${p.id}"></canvas><b>${UI.esc(p.name)}</b><small>${spLabel(p.species)}・${T.stages[Store.stageFor(p.growth)]}</small></button>`).join('')}</div>
      <button class="btn huge" id="nestGo" ${pickA && pickB ? '' : 'disabled'}>💕 一起住進蛋蛋屋</button>`}`;
  }
  const fmt = ms => { const s = Math.max(0, Math.ceil(ms / 1000)); return `${Math.floor(s / 60)} 分 ${String(s % 60).padStart(2, '0')} 秒` };
  function bindNest(sh, c) {
    sh.querySelectorAll('[data-pick]').forEach(b => b.onclick = () => {
      const id = b.dataset.pick;
      if (pickA === id) pickA = null; else if (pickB === id) pickB = null; else if (!pickA) pickA = id; else if (!pickB) pickB = id; else { pickA = pickB; pickB = id }
      render();
    });
    const go = sh.querySelector('#nestGo');
    if (go) go.onclick = () => {
      const a = c.pets.find(p => p.id === pickA), b = c.pets.find(p => p.id === pickB); if (!a || !b) return;
      a.nestDay = b.nestDay = Store.dayKey();
      c.nest = { a: a.id, b: b.id, names: [a.name, b.name], start: Date.now(), readyAt: Date.now() + R().breedMinutes * 60000, egg: makeEgg(a, b) };
      pickA = pickB = null; Store.log(c, 'nest', { names: c.nest.names }); Store.save(); UI.sfx('s_pet_hatch', .5); render();
    };
    const take = sh.querySelector('#nestTake');
    if (take) take.onclick = () => {
      const e = c.nest.egg; c.eggs.push(e); c.nest = null; Store.log(c, 'nestEgg'); Store.save(); UI.sfx('j_pet_award', .5);
      UI.toast(e.variant ? '這顆蛋好像在發光……！' : '抱到一顆暖暖的蛋！', 3000); tab = 'eggs'; render();
    };
    if (c.nest && c.nest.readyAt > Date.now()) tick = setInterval(() => { const el = document.getElementById('nestLeft'); if (!el) return clearInterval(tick); const left = c.nest.readyAt - Date.now(); if (left <= 0) render(); else el.textContent = '還要 ' + fmt(left) }, 1000);
  }
  // 遺傳：物種從爸媽挑一個、毛色取平均再小小變化、個性遺傳其一、少量機會稀有毛色
  function makeEgg(a, b) {
    const species = Math.random() < .5 ? a.species : b.species;
    let hue = ((a.hue || 0) + (b.hue || 0)) / 2 + (Math.random() * 50 - 25);
    if (Math.random() < 0.15) hue = Math.floor(Math.random() * 12) * 30; // 突然冒出新毛色
    let variant = null; const pv = a.variant || b.variant;
    if (pv && Math.random() < 0.3) variant = pv; else { const r = Math.random(); variant = r < 0.02 ? 'rainbow' : r < 0.08 ? 'shiny' : null }
    return { id: Store.uid(), from: 'nest', pn: a.name + '和' + b.name, species, hue: Math.round(hue), variant, trait: Math.random() < .5 ? a.trait : b.trait, gen: Math.max(a.gen || 1, b.gen || 1) + 1, parents: [a.name, b.name], warm: 0 };
  }
  // ---------- 回憶 ----------
  function memoHtml(c) {
    const ks = c.keepsakes, pcs = c.postcards || [];
    return `<h3>🏅 回憶徽章</h3>${ks.length ? `<ul class="plist">${ks.map(k => `<li><span>🏅 <b>${UI.esc(k.badge)}</b>：${UI.esc(k.name)}（${spLabel(k.species)}・${T.stages[k.stage]}）</span><span class="muted small">${new Date(k.t).toLocaleDateString('zh-TW')}</span></li>`).join('')}</ul>` : '<p class="muted">長大的夥伴去旅行時，會留下一枚回憶徽章。</p>'}
      <h3>💌 明信片</h3>${pcs.length ? `<ul class="plist">${pcs.slice().reverse().map(p => `<li><span>💌 ${UI.esc(p.from)}：「${UI.esc(p.text)}」</span></li>`).join('')}</ul>` : '<p class="muted">去旅行的夥伴，偶爾會寄明信片回來喔。</p>'}`;
  }
  // ---------- 驚喜事件（每天最多一次）----------
  const POST = [
    ['我在海邊撿到好漂亮的貝殼，分你一點！', 'sci'], ['今天爬到山頂，看到彩虹了！', 'sci'], ['我在森林圖書館認識了貓頭鷹老師，牠說要多讀書！', 'lang'],
    ['我學會數星星了，一共有好多好多顆！', 'math'], ['新朋友教我唱歌，我唱給你聽：啦啦啦～', 'lang'], ['我找到一棵會結蜂蜜餅乾的樹（應該是我在作夢）！', 'math'],
  ];
  function surprise() {
    const c = Store.child(); if (!c || !c.pet) return false;
    const k = Store.dayKey(); if (c.seen[k]) return false; c.seen[k] = 1; Store.save();
    // 生日紀念
    const days = Math.floor((Date.now() - c.pet.born) / 86400000);
    if ([7, 30, 100].includes(days)) { c.bread += 3; c.stars += 1; Store.log(c, 'anniv', { days }); Store.save(); show('🎂', `今天是你和${c.pet.name}認識第 ${days} 天！`, `謝謝你每天陪我，今天是我們的紀念日耶！`, '🍞 +3　⭐ +1'); return true }
    if (c.released.length && Math.random() < 0.4) {
      const r = UI.pick(c.released), [text, res] = UI.pick(POST); c.res[res] += 3; (c.postcards = c.postcards || []).push({ from: r.name, text, t: Date.now() }); Store.log(c, 'postcard', { from: r.name }); Store.save();
      show('💌', `${r.name}寄明信片來了！`, text, `${T.resIcon[res]} ${T.res[res]} +3`); return true;
    }
    if (Math.random() < 0.12) {
      ['math', 'lang', 'sci'].forEach(x => c.res[x] += 2); c.stars += 1; Store.log(c, 'meteor'); Store.save();
      show('🌠', '哇！有流星劃過小屋上面！', `${c.pet.name}：快許願！……我許好了，希望${c.name}每天都開開心心！`, `${['math', 'lang', 'sci'].map(x => T.resIcon[x] + '+2').join(' ')}　⭐ +1`); return true;
    }
    return false;
  }
  function show(icon, title, text, gift) {
    UI.open(`<div class="center"><div class="bigemoji">${icon}</div><h2>${UI.esc(title)}</h2><p class="quote">${UI.esc(text)}</p><p class="gain"><span class="pill">🎁 ${gift}</span></p><button class="btn big" data-close>好開心！</button></div>`, { cls: 'celebrate', onClose: () => App.refresh() });
    UI.sfx('j_pet_award', .5);
  }
  return { open, surprise, makeEgg };
})();
