// 任務旅店・夜路亭：蜜糖之家入口（附屬系統）。地板上放蜜糖之家的蜂蜜小門，走近選取後 Enter／點一下進入 pettest/?from=inn。
'use strict';
(function () {
  if (typeof SPOTS === 'undefined' || typeof drawMap !== 'function') return;
  const DOOR = new Image(); DOOR.src = 'intro/honey_door.png';
  const SP = { n: '蜜糖之家', d: '照顧寵物・救援委託（附屬系統）', x: 560, ax: 569, ay: 392, box: [502, 415, 636, 613] };
  const doorIdx = () => SPOTS.indexOf(SP);
  function ensure() { if (doorIdx() < 0) SPOTS.push(SP) }
  ensure();
  function goHoney() {
    try { sfx('coin', 0.35) } catch (e) { }
    try { m2Save() } catch (e) { }
    try { sessionStorage.setItem('erinn_from_inn', '1') } catch (e) { }
    openHoney();
  }
  // 蜜糖之家用框內頁蓋在旅店上：旅店不離開，回來時直接看到旅店，不必重新載入整個遊戲
  function openHoney() {
    if (document.getElementById('honeyFrame')) return;
    try { if (typeof AC !== 'undefined' && AC.state === 'running') AC.suspend().catch(() => { }) } catch (e) { }
    const f = document.createElement('iframe');
    f.id = 'honeyFrame'; f.title = '蜜糖之家'; f.setAttribute('allow', 'autoplay');
    f.style.cssText = 'position:fixed;inset:0;width:100%;height:100%;border:0;z-index:900;background:#0d0906';
    f.src = 'pettest/?from=inn&embed=inn&v=20261220-honeysync';
    f.addEventListener('load', () => { try { f.contentWindow.focus() } catch (e) { } });
    document.body.appendChild(f);
    try { history.pushState({ erinnHoney: 1 }, '') } catch (e) { }
  }

  // 2026-12-20 蜜糖之家 ↔ 主遊戲共用資源（金幣 SAVE.gold、刻印碎片 SAVE.shards、剩食麵包 SAVE.pet.bread、零食材料 SAVE.pet.snackMat）：
  // 蜜糖之家開著時主遊戲停在旅店不重新載入；蜜糖之家會把共用資源寫回 localStorage.m2save。
  // 主遊戲記憶體裡的 SAVE 若沒更新，之後任何一次 m2Save 都會把舊數字寫回去蓋掉。所以：
  //   1) 每次 m2Save 之前，把「蜜糖之家寫入的變動」套進記憶體 SAVE；2) 從蜜糖之家回旅店時立刻套用，旅店畫面馬上顯示新數字。
  const SK = ['gold', 'bread', 'snackMat', 'shards'];
  const num = v => { v = Math.floor(+v); return isFinite(v) && v > 0 ? v : 0 };
  const getF = (M, k) => k === 'gold' || k === 'shards' ? num(M[k]) : num(M.pet && typeof M.pet === 'object' ? M.pet[k] : 0);
  const setF = (M, k, v) => { if (k === 'gold' || k === 'shards') { M[k] = v; return } if (!M.pet || typeof M.pet !== 'object' || Array.isArray(M.pet)) M.pet = {}; M.pet[k] = v };
  let seen = null; // 主遊戲最後一次看到的磁碟共用值
  function diskSave() { try { const o = JSON.parse(localStorage.getItem('m2save') || 'null'); return o && typeof o === 'object' ? o : null } catch (e) { return null } }
  function snapshot() { const d = diskSave(); if (!d) { seen = null; return } seen = {}; for (const k of SK) seen[k] = getF(d, k) }
  function pullShared() {
    try {
      if (typeof SAVE === 'undefined' || !SAVE) return;
      const d = diskSave(); if (!d) return;
      if (!seen) { snapshot(); return }
      for (const k of SK) { const dv = getF(d, k), delta = dv - seen[k]; if (delta) setF(SAVE, k, Math.max(0, getF(SAVE, k) + delta)); seen[k] = dv }
    } catch (e) { }
  }
  if (typeof m2Save === 'function') {
    window.m2Save = (o => function () { pullShared(); const r = o.apply(this, arguments); snapshot(); return r })(m2Save);
  }
  snapshot();
  addEventListener('storage', e => { if (e.key === 'm2save') pullShared() });
  addEventListener('pagehide', () => { try { pullShared() } catch (e) { } }, true);
  function closeHoney(fromPop) {
    const f = document.getElementById('honeyFrame');
    if (!f) return;
    f.remove();
    try { pullShared(); m2Save() } catch (e) { }
    try { if (typeof AC !== 'undefined' && AC.state === 'suspended') AC.resume().catch(() => { }) } catch (e) { }
    try { window.focus() } catch (e) { }
    if (!fromPop && history.state && history.state.erinnHoney) { try { history.back() } catch (e) { } }
  }
  addEventListener('message', e => { if (e.origin === location.origin && e.data && e.data.erinnHoney === 'close') closeHoney(false) });
  addEventListener('popstate', () => { if (document.getElementById('honeyFrame')) closeHoney(true) });
  window.innGo = (o => function (i) { const h = doorIdx(); if (h >= 0 && i === h) { goHoney(); return } return o.apply(this, arguments) })(window.innGo);
  const L = ['ArrowLeft', 'KeyA'], R = ['ArrowRight', 'KeyD'];
  window.mapInput = (o => function () {
    ensure();
    const h = doorIdx();
    if (h >= 0 && mode === 'map' && !UI.kind && !(typeof pk23 === 'function' && pk23().alert)) {
      const left = press(L) || GPP.l, right = press(R) || GPP.r;
      let to = -1;
      if (INN.spot === h) {
        if (left) to = 0; else if (right) to = 1;
        else if (IN.start() || press(['KeyJ', 'Space']) || GPP.jump) { goHoney(); for (const k of ['Enter', 'KeyJ', 'Space']) delete KP[k]; GPP.jump = 0; return }
      } else if (INN.spot === 0 && right) to = h;
      else if (INN.spot === 1 && left) to = h;
      if (to >= 0) {
        INN.spot = to;
        for (const k of L.concat(R)) delete KP[k]; GPP.l = 0; GPP.r = 0;
        try { sfx('coin', 0.2) } catch (e) { }
        return;
      }
    }
    return o.apply(this, arguments);
  })(window.mapInput);
  window.drawMap = (o => function () {
    ensure();
    const r = o.apply(this, arguments);
    try {
      if (mode !== 'map' || !DOOR.complete || !DOOR.naturalWidth) return r;
      const h = doorIdx(), sel = h >= 0 && INN.spot === h && !UI.kind, t = performance.now() / 1000;
      const s = 1.75, w = DOOR.naturalWidth * s, hh = DOOR.naturalHeight * s, b = SP.box;
      if (sel) {
        X.save(); X.globalAlpha = 0.22 + 0.08 * Math.sin(t * 5); X.fillStyle = 'rgb(255,226,140)'; X.fillRect(b[0], b[1], b[2] - b[0], b[3] - b[1]); X.restore();
        for (const [lw, c] of [[6, 'rgba(120,70,20,0.8)'], [3, 'rgb(255,210,110)'], [1, 'rgb(255,250,220)']]) { X.strokeStyle = c; X.lineWidth = lw; X.strokeRect(b[0], b[1], b[2] - b[0], b[3] - b[1]) }
      }
      X.save(); X.fillStyle = 'rgba(30,14,6,0.35)'; X.beginPath(); X.ellipse(SP.x, b[3] - 4, w * 0.55, 9, 0, 0, Math.PI * 2); X.fill(); X.restore();
      X.save(); X.imageSmoothingEnabled = false; X.drawImage(DOOR, Math.round(SP.x - w / 2), Math.round(b[3] - hh), Math.round(w), Math.round(hh)); X.restore();
      // 角色站在門旁邊時，角色畫在門前面
      if (Math.abs(INN.x - SP.x) < 150) spr(innHero(t), INN.x, 628, { flip: INN.face < 0 });
    } catch (e) { }
    return r;
  })(window.drawMap);
})();
