// 家長面板：輸入密碼後才打開；一段時間沒動作就自動關閉（不是另一個「模式」）
'use strict';
window.Parent = (function () {
  let idleT = 0, openedAt = 0, tab = 'confirm', spot = null, cid = null;
  function open(t) {
    if (!Store.S.family) return;
    Pin.ask({ title: '家長確認', onOk: () => { tab = t || 'confirm'; cid = Store.S.current; openedAt = Date.now(); spot = null; show() } });
  }
  function bumpIdle() {
    clearTimeout(idleT);
    idleT = setTimeout(() => { if (UI.isOpen() && document.querySelector('#sheet.parent')) { UI.close(); UI.toast('家長畫面一段時間沒動作，已自動關閉') } }, Store.RULES.parentIdleSec * 1000);
  }
  function child() { return Store.S.children.find(c => c.id === cid) || Store.child() }
  function show() {
    const c = child();
    const tabs = [['confirm', '✅ 確認功課'], ['tasks', '📝 今日功課'], ['kids', '👧 孩子'], ['settings', '⚙️ 設定']];
    const body = tab === 'confirm' ? confirmHtml(c) : tab === 'tasks' ? tasksHtml(c) : tab === 'kids' ? kidsHtml() : settingsHtml();
    const sh = UI.open(`<h2>👪 家長</h2>
      ${tab === 'kids' || tab === 'settings' ? '' : `<div class="kidchips">${Store.S.children.map(k => `<button class="chip ${k.id === c.id ? 'on' : ''}" data-kid="${k.id}">${UI.esc(k.name)}</button>`).join('')}</div>`}
      <div class="ptabs">${tabs.map(([k, l]) => `<button class="ptab ${tab === k ? 'on' : ''}" data-tab="${k}">${l}</button>`).join('')}</div>
      <div class="pbody">${body}</div>`, { cls: 'parent', onClose: () => { clearTimeout(idleT); App.refresh() } });
    sh.addEventListener('pointerdown', bumpIdle); sh.addEventListener('input', bumpIdle); bumpIdle();
    sh.querySelectorAll('[data-kid]').forEach(b => b.onclick = () => { cid = b.dataset.kid; spot = null; show() });
    sh.querySelectorAll('[data-tab]').forEach(b => b.onclick = () => { tab = b.dataset.tab; show() });
    if (tab === 'confirm') bindConfirm(sh, c); else if (tab === 'tasks') bindTasks(sh, c); else if (tab === 'kids') bindKids(sh); else bindSettings(sh);
  }
  // ---------- 確認 ----------
  function confirmHtml(c) {
    const d = Store.day(c); const pend = d.tasks.filter(t => t.status === 'done');
    if (pend.length && (!spot || !pend.find(t => t.id === spot.id))) spot = UI.pick(pend);
    const bonusGiven = d.bonus.length;
    return `
      ${pend.length ? `<div class="spot">🔍 <b>抽查一下：</b>請孩子把「<b>${UI.esc(spot.title)}</b>」拿給你看。</div>` : ''}
      ${d.tasks.length ? '' : '<p class="muted">今天還沒有功課，先到「📝 今日功課」加上去。</p>'}
      <ul class="plist">${d.tasks.map(t => `<li class="st-${t.status}"><span>${t.icon || Tasks.iconFor(t.title)} ${UI.esc(t.title)}</span>
        ${t.status === 'done' ? `<span class="pbtns"><button class="btn ok" data-ok="${t.id}">好 👍</button><button class="btn alt" data-redo="${t.id}">再改改</button></span>` :
          t.status === 'ok' ? '<span class="okmark">✅ 已確認</span>' : t.status === 'redo' ? '<span class="muted">✏️ 修改中</span>' : '<span class="muted">還沒做</span>'}</li>`).join('')}</ul>
      ${pend.length > 1 ? `<button class="btn huge ok" id="okAll">全部確認（${pend.length} 項）</button>` : ''}
      <h3>🎁 加碼鼓勵 <small class="muted">（今天已加碼 ${bonusGiven} 次）</small></h3>
      <div class="bonusrow">${Store.RULES.bonus.map(b => `<button class="btn bonus" data-bonus="${b.id}"><b>${b.label}</b><small>🍞+${b.bread}${b.ticket && Store.RULES.gameNeedTicket ? ` 🎟+${b.ticket}` : ''}${b.star ? ` ⭐+${b.star}` : ''}</small></button>`).join('')}</div>
      <p class="muted small">「再改改」不會扣任何東西，寵物會溫柔鼓勵孩子。確認後孩子會拿到麵包和星星。</p>`;
  }
  function grant(c, t) {
    const d = Store.day(c), R = Store.RULES;
    const room = Math.max(0, R.dailyTaskBreadCap - d.taskBread); const b = Math.min(t.bread, room);
    t.status = 'ok'; t.okAt = Date.now(); d.taskBread += b; c.bread += b; c.stars += R.starPerTask; if (t.ticket) c.tickets += R.ticketPerTask;
    Store.log(c, 'confirm', { title: t.title, bread: b });
    c.flash = { type: 'confirmed', t: Date.now() };
  }
  function audit(c, n, kind) {
    Store.S.audit.unshift({ t: Date.now(), child: c.name, n, kind, secs: Math.round((Date.now() - openedAt) / 1000), device: navigator.userAgent.slice(0, 60) });
    Store.S.audit = Store.S.audit.slice(0, 50);
  }
  function bindConfirm(sh, c) {
    const d = Store.day(c);
    sh.querySelectorAll('[data-ok]').forEach(b => b.onclick = () => { const t = d.tasks.find(x => x.id === b.dataset.ok); grant(c, t); audit(c, 1, '單項'); afterConfirm(c); });
    sh.querySelectorAll('[data-redo]').forEach(b => b.onclick = () => { const t = d.tasks.find(x => x.id === b.dataset.redo); t.status = 'redo'; Store.log(c, 'redo', { title: t.title }); c.flash = { type: 'redo', t: Date.now() }; Store.save(); show() });
    const all = sh.querySelector('#okAll');
    if (all) all.onclick = () => {
      const quick = Date.now() - openedAt < 5000;
      const pend = d.tasks.filter(t => t.status === 'done'); pend.forEach(t => grant(c, t)); audit(c, pend.length, '全部'); afterConfirm(c);
      if (quick) setTimeout(() => UI.toast('小提醒：有空的話，順手看一眼孩子的作業喔 😊', 3500), 300);
    };
    sh.querySelectorAll('[data-bonus]').forEach(b => b.onclick = () => {
      const bo = Store.RULES.bonus.find(x => x.id === b.dataset.bonus);
      c.bread += bo.bread; c.tickets += bo.ticket; c.stars += bo.star; d.bonus.push({ id: bo.id, t: Date.now() });
      Store.log(c, 'bonus', { label: bo.label, bread: bo.bread }); c.flash = { type: 'bonus', t: Date.now(), label: bo.label };
      Store.save(); UI.sfx('j_pet_award', .5); UI.toast(`已加碼「${bo.label}」：🍞+${bo.bread}${bo.ticket && Store.RULES.gameNeedTicket ? ' 🎟+' + bo.ticket : ''}${bo.star ? ' ⭐+' + bo.star : ''}`); show();
    });
  }
  function afterConfirm(c) {
    const d = Store.day(c);
    if (d.tasks.length && d.tasks.every(t => t.status === 'ok') && !d.allDoneGiven) {
      d.allDoneGiven = true; c.bread += 2; c.stars += 1; Store.log(c, 'alldone'); UI.toast('今天全部完成！再送 🍞+2 ⭐+1', 3000);
    }
    Store.save(); UI.sfx('j_pet_award', .5); spot = null; show();
  }
  // ---------- 今日功課 ----------
  function tasksHtml(c) {
    const d = Store.day(c);
    return `<div class="tpl">${Tasks.TEMPLATES.map((t, i) => `<button class="chip tplchip" data-tpl="${i}">${t.icon} ${t.title}</button>`).join('')}</div>
      <div class="row"><input id="newTask" maxlength="20" placeholder="自己輸入項目，例如：數學第 12 頁"><button class="btn" id="addTask">＋加入</button></div>
      <div class="row"><button class="btn alt" id="copyY">複製昨天的清單</button></div>
      <ul class="plist edit">${d.tasks.map(t => `<li><span>${t.icon || Tasks.iconFor(t.title)} <input class="tname" data-name="${t.id}" value="${UI.esc(t.title)}" maxlength="20"></span>
        <span class="pbtns"><label class="small">🍞<select data-bread="${t.id}">${[1, 2, 3].map(n => `<option ${t.bread === n ? 'selected' : ''}>${n}</option>`).join('')}</select></label>
        <button class="btn alt sm" data-del="${t.id}" aria-label="刪除">🗑</button></span></li>`).join('') || '<li class="muted">還沒有項目，點上面的常用項目就能加入。</li>'}</ul>
      ${d.proposals.filter(p => p.status === 'wait').length ? `<h3>💡 孩子的提案</h3><ul class="plist">${d.proposals.filter(p => p.status === 'wait').map(p => `<li><span>${UI.esc(p.title)}</span><span class="pbtns"><button class="btn ok sm" data-pyes="${p.id}">答應（🍞1）</button><button class="btn alt sm" data-pno="${p.id}">下次再說</button></span></li>`).join('')}</ul>` : ''}`;
  }
  function addTask(c, title, icon) {
    const d = Store.day(c); title = title.trim(); if (!title) return;
    d.tasks.push({ id: Store.uid(), title, icon: icon || Tasks.iconFor(title), bread: Store.RULES.breadPerTask, ticket: true, status: 'todo' });
    Store.save();
  }
  function bindTasks(sh, c) {
    const d = Store.day(c);
    sh.querySelectorAll('[data-tpl]').forEach(b => b.onclick = () => { const t = Tasks.TEMPLATES[+b.dataset.tpl]; addTask(c, t.title, t.icon); show() });
    sh.querySelector('#addTask').onclick = () => { addTask(c, sh.querySelector('#newTask').value); show() };
    sh.querySelector('#copyY').onclick = () => {
      const y = c.days[Store.dayKey(new Date(Date.now() - 86400000))];
      if (!y || !y.tasks.length) return UI.toast('昨天沒有清單');
      y.tasks.forEach(t => addTask(c, t.title, t.icon)); show();
    };
    sh.querySelectorAll('[data-name]').forEach(i => i.onchange = () => { const t = d.tasks.find(x => x.id === i.dataset.name); t.title = i.value.trim() || t.title; Store.save() });
    sh.querySelectorAll('[data-bread]').forEach(s => s.onchange = () => { const t = d.tasks.find(x => x.id === s.dataset.bread); t.bread = +s.value; Store.save() });
    sh.querySelectorAll('[data-del]').forEach(b => b.onclick = () => { d.tasks = d.tasks.filter(x => x.id !== b.dataset.del); Store.save(); show() });
    sh.querySelectorAll('[data-pyes]').forEach(b => b.onclick = () => { const p = d.proposals.find(x => x.id === b.dataset.pyes); p.status = 'yes'; d.tasks.push({ id: Store.uid(), title: p.title, icon: '💡', bread: 1, ticket: false, status: 'todo' }); Store.save(); show() });
    sh.querySelectorAll('[data-pno]').forEach(b => b.onclick = () => { const p = d.proposals.find(x => x.id === b.dataset.pno); p.status = 'no'; Store.save(); show() });
  }
  // ---------- 孩子 ----------
  function kidsHtml() {
    return `<ul class="plist">${Store.S.children.map(k => `<li><span><b>${UI.esc(k.name)}</b>・${k.grade} 年級 ${k.pet ? `・${T.species[k.pet.species].label}「${UI.esc(k.pet.name)}」` : ''}</span>
      <span class="pbtns"><button class="btn alt sm" data-ren="${k.id}">改名／年級</button>${Store.S.children.length > 1 ? `<button class="btn alt sm" data-rm="${k.id}">刪除</button>` : ''}</span></li>`).join('')}</ul>
      <h3>＋新增孩子</h3><div class="row"><input id="kName" maxlength="10" placeholder="名字或代號"><select id="kGrade">${[1, 2, 3, 4, 5, 6].map(g => `<option value="${g}">${g} 年級</option>`).join('')}</select><button class="btn" id="kAdd">新增</button></div>`;
  }
  function bindKids(sh) {
    sh.querySelector('#kAdd').onclick = () => {
      const n = sh.querySelector('#kName').value.trim(); if (!n) return;
      const k = Store.newChild(n, sh.querySelector('#kGrade').value); Store.S.children.push(k); Store.save(); show();
    };
    sh.querySelectorAll('[data-ren]').forEach(b => b.onclick = () => {
      const k = Store.S.children.find(x => x.id === b.dataset.ren);
      const n = prompt('名字或代號', k.name); if (n && n.trim()) k.name = n.trim().slice(0, 10);
      const g = prompt('年級（1–6）', k.grade); if (g && +g >= 1 && +g <= 6) k.grade = +g; Store.save(); show();
    });
    sh.querySelectorAll('[data-rm]').forEach(b => b.onclick = () => {
      const k = Store.S.children.find(x => x.id === b.dataset.rm);
      if (!confirm(`確定要刪除「${k.name}」和牠的寵物紀錄嗎？這個動作不能復原。`)) return;
      Store.S.children = Store.S.children.filter(x => x.id !== k.id); if (Store.S.current === k.id) Store.S.current = Store.S.children[0].id; cid = Store.S.current; Store.save(); show();
    });
  }
  // ---------- 設定 ----------
  function settingsHtml() {
    const F = Store.S.family, s = F.settings;
    return `<div class="setrow"><label><input type="checkbox" id="bedLock" ${s.bedtimeLock ? 'checked' : ''}> 睡前鎖定：</label>
        <input type="time" id="bedTime" value="${s.bedtime}"> <span class="muted small">之後小遊戲關閉、寵物睡覺</span></div>
      <div class="setrow"><label><input type="checkbox" id="snd" ${s.sound !== false ? 'checked' : ''}> 音效</label></div>
      <div class="setrow"><button class="btn alt" id="chPin">更改家長密碼</button></div>
      <div class="setrow"><b>帳號：</b>${UI.esc(F.parentName)}（${UI.esc(Auth.get(F.provider).label)}）<br><span class="muted small">正式版會改成「用 Google 帳號登入」，並把孩子綁在家長帳號下、雲端備份。</span></div>
      <h3>確認紀錄（最近 10 筆）</h3><ul class="plist small">${Store.S.audit.slice(0, 10).map(a => `<li><span>${new Date(a.t).toLocaleString('zh-TW', { hour12: false })}</span><span>${UI.esc(a.child)}・${a.kind} ${a.n} 項・開面板後 ${a.secs} 秒</span></li>`).join('') || '<li class="muted">還沒有紀錄</li>'}</ul>
      <div class="setrow"><button class="btn alt" id="exp">匯出資料（備份檔）</button> <button class="btn alt danger" id="reset">全部重來</button></div>`;
  }
  function bindSettings(sh) {
    const s = Store.S.family.settings;
    sh.querySelector('#bedLock').onchange = e => { s.bedtimeLock = e.target.checked; Store.save() };
    sh.querySelector('#bedTime').onchange = e => { s.bedtime = e.target.value || '20:30'; Store.save() };
    sh.querySelector('#snd').onchange = e => { s.sound = e.target.checked; UI.setMuted(!s.sound); Store.save() };
    sh.querySelector('#chPin').onclick = () => Pin.create((h, salt) => { Store.S.family.pinHash = h; Store.S.family.pinSalt = salt; Store.save(); UI.toast('密碼改好了') }, '設定新的家長密碼');
    sh.querySelector('#exp').onclick = () => {
      const blob = new Blob([JSON.stringify(Store.S, null, 1)], { type: 'application/json' });
      const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = '日課小窩備份_' + Store.dayKey() + '.json'; a.click();
    };
    sh.querySelector('#reset').onclick = () => {
      if (!confirm('確定要清除這台裝置上的所有資料嗎？')) return; if (!confirm('真的確定？寵物和紀錄都會不見。')) return;
      localStorage.removeItem(Store.KEY); location.reload();
    };
  }
  return { open };
})();
