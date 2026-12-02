// 主程式：首次設定、分頁、上方錢包、孩子切換
'use strict';
window.App = (function () {
  let cur = 'home';
  const $ = UI.$;
  function boot() {
    Store.load();
    const F = Store.S.family; if (F && F.settings) UI.setMuted(F.settings.sound === false);
    document.querySelectorAll('#tabbar .tab').forEach(b => b.onclick = () => { UI.sfx('s_ui_click', .4); go(b.dataset.tab) });
    $('#parentBtn').onclick = () => Parent.open();
    $('#childBtn').onclick = switchChild;
    if (!Store.S.family || !Store.S.children.length) return setup();
    enter();
  }
  // ---------- 首次設定 ----------
  function setup() {
    $('#topbar').classList.add('hidden'); $('#tabbar').classList.add('hidden');
    show('setup');
    const r = $('#scr-setup');
    r.innerHTML = `<div class="setup">
      <div class="logo"><img class="px" src="assets/icon_192.png"><h1>${T.app}<small>${T.appNote}</small></h1></div>
      <p class="lead">做完功課 → 大人確認 → 拿到麵包 → 養大你的小夥伴！</p>
      <div class="card">
        <h2>① 建立家庭（家長操作）</h2>
        <p class="muted small">試用版先用這台裝置上的「本機家庭帳號」，暫代 Google 登入；資料只存在這台裝置。</p>
        <label>家長稱呼<input id="sParent" maxlength="10" placeholder="例如：姑姑、媽媽" value=""></label>
        <h2>② 孩子</h2>
        <div id="kidRows"></div>
        <button class="btn alt" id="addKid">＋再加一位孩子</button>
        <h2>③ 家長密碼</h2>
        <p class="muted small">確認功課、加碼獎勵、改清單時要輸入。4–6 位數字，請不要讓孩子看到。</p>
        <button class="btn huge" id="sGo">設定密碼並開始</button>
      </div></div>`;
    const rows = $('#kidRows');
    const addRow = () => { const d = document.createElement('div'); d.className = 'row kidrow'; d.innerHTML = `<input class="kName" maxlength="10" placeholder="孩子名字或代號"><select class="kGrade">${[1, 2, 3, 4, 5, 6].map(g => `<option value="${g}">${g} 年級</option>`).join('')}</select>`; rows.appendChild(d) };
    addRow();
    $('#addKid').onclick = addRow;
    $('#sGo').onclick = async () => {
      const kids = [...rows.querySelectorAll('.kidrow')].map(d => ({ n: d.querySelector('.kName').value.trim(), g: d.querySelector('.kGrade').value })).filter(k => k.n);
      if (!kids.length) return UI.toast('請至少輸入一位孩子的名字');
      const parentName = $('#sParent').value.trim() || '家長';
      Pin.create(async (hash, salt) => {
        const acc = await Auth.get('local').signIn({ displayName: parentName });
        Store.S.family = { id: acc.uid, provider: 'local', parentName, createdAt: Date.now(), pinHash: hash, pinSalt: salt, settings: { bedtime: '20:30', bedtimeLock: false, sound: true } };
        Store.S.children = kids.map(k => Store.newChild(k.n, k.g)); Store.S.current = Store.S.children[0].id; Store.save();
        UI.toast('設定完成！先請大人幫孩子加上今天的功課吧', 3000);
        enter();
      });
    };
  }
  function enter() {
    $('#topbar').classList.remove('hidden'); $('#tabbar').classList.remove('hidden');
    go('home'); setTimeout(() => Pet.greet(), 500);
  }
  function show(name) {
    document.querySelectorAll('.screen').forEach(s => { const on = s.id === 'scr-' + name; s.classList.toggle('on', on); s.classList.toggle('off', !on) });
  }
  function go(tab) {
    cur = tab; show(tab);
    document.querySelectorAll('#tabbar .tab').forEach(b => b.classList.toggle('on', b.dataset.tab === tab));
    Pet.stop();
    if (tab === 'home') Pet.render(); else if (tab === 'tasks') Tasks.render(); else if (tab === 'game') Game.render(); else if (tab === 'diary') Diary.render();
    refreshWallet(); flash();
  }
  function refresh() { if (!Store.S.family) return; go(cur) }
  function refreshWallet() {
    const c = Store.child(); if (!c) return;
    $('#childName').textContent = c.name; $('#wBread').textContent = c.bread; $('#wPending').textContent = Store.pendingBread(c);
    $('#wTicket').textContent = c.tickets; $('#wTicket').parentElement.classList.toggle('hidden', !Store.RULES.gameNeedTicket); $('#wStar').textContent = c.stars;
    $('.lockpill').classList.toggle('dim', !Store.pendingBread(c));
    const d = Store.day(c); const todo = d.tasks.filter(t => t.status === 'todo' || t.status === 'redo').length;
    const b = $('#badgeTasks'); b.textContent = todo; b.classList.toggle('hidden', !todo);
  }
  // 大人確認後，回到孩子畫面時寵物說話
  function flash() {
    const c = Store.child(); if (!c || !c.flash || !c.pet || Store.stageFor(c.pet.growth) === 0) { if (c && c.flash && cur === 'home') { c.flash = null; Store.save() } return }
    if (UI.isOpen()) return;
    const f = c.flash; c.flash = null; Store.save();
    const cat = f.type === 'confirmed' ? (Store.day(c).tasks.every(t => t.status === 'ok') ? 'all_done' : 'confirmed') : f.type === 'redo' ? 'redo' : 'bonus';
    setTimeout(() => { if (cur === 'home') Pet.sayCat(cat); else UI.toast(`${c.pet.name}：${Pet.line(cat)}`, 3500) }, 400);
  }
  function switchChild() {
    const kids = Store.S.children;
    const sh = UI.open(`<h2>現在是誰？</h2><div class="kidpick">${kids.map(k => `<button class="btn big ${k.id === Store.S.current ? '' : 'alt'}" data-k="${k.id}">${UI.esc(k.name)}<small>${k.grade} 年級${k.pet ? '・' + UI.esc(k.pet.name) : ''}</small></button>`).join('')}</div><p class="muted small">要新增孩子，請按「👪 家長」→「👧 孩子」。</p>`);
    sh.querySelectorAll('[data-k]').forEach(b => b.onclick = () => { Store.S.current = b.dataset.k; Store.save(); UI.close(); go('home'); setTimeout(() => Pet.greet(), 400) });
  }
  // 離線用的 service worker（file:// 開時不支援，會自動略過）
  if ('serviceWorker' in navigator && location.protocol.startsWith('http')) {
    window.addEventListener('load', () => navigator.serviceWorker.register('sw.js', { scope: './' }).catch(e => console.warn('SW', e)));
  }
  // 每分鐘檢查換日、睡覺時間
  let lastDay = Store.dayKey();
  setInterval(() => { if (Store.dayKey() !== lastDay) { lastDay = Store.dayKey(); refresh() } }, 60000);
  window.addEventListener('DOMContentLoaded', boot);
  return { go, refresh, refreshWallet, get cur() { return cur } };
})();
