// 孩子的功課清單（孩子只能勾「我做好了」，不能自己加有獎勵的項目）
'use strict';
window.Tasks = (function () {
  const TEMPLATES = [
    { icon: '📝', title: '國語習作' }, { icon: '🔢', title: '數學習作' }, { icon: '📖', title: '閱讀 20 分鐘' },
    { icon: '✍️', title: '生字練習' }, { icon: '📒', title: '聯絡簿簽名' }, { icon: '🎹', title: '練琴' },
    { icon: '🔤', title: '英文作業' }, { icon: '🌱', title: '自然作業' }, { icon: '🗺️', title: '社會作業' },
    { icon: '📄', title: '考卷訂正' }, { icon: '🎒', title: '整理書包' }, { icon: '🧹', title: '幫忙做家事' },
  ];
  function iconFor(title) { const t = TEMPLATES.find(x => x.title === title); return t ? t.icon : '⭐' }
  function render() {
    const c = Store.child(); const root = document.getElementById('scr-tasks'); if (!c) return;
    const d = Store.day(c); const R = Store.RULES;
    const pend = d.tasks.filter(t => t.status === 'done').length, ok = d.tasks.filter(t => t.status === 'ok').length;
    const now = new Date();
    root.innerHTML = `
      <div class="taskhead"><h2>📒 ${now.getMonth() + 1} 月 ${now.getDate()} 日的功課</h2>
        <div class="prog"><i style="width:${d.tasks.length ? ok / d.tasks.length * 100 : 0}%"></i><span>${ok}／${d.tasks.length} 完成</span></div></div>
      ${d.tasks.length ? '' : `<div class="empty"><div class="bigemoji">📭</div><p>今天還沒有功課清單。<br>請大人按右上角的「👪 家長」加上去喔！</p></div>`}
      <ul class="tasklist">${d.tasks.map(t => `
        <li class="task st-${t.status}">
          <span class="ticon">${t.icon || iconFor(t.title)}</span>
          <div class="tmain"><b>${UI.esc(t.title)}</b><small>完成可得 🍞×${t.bread}${t.ticket && Store.RULES.gameNeedTicket ? ' ・🎟×1' : ''}</small>${t.status === 'redo' ? '<small class="redo">大人說：再改一下下就好，加油！</small>' : ''}</div>
          ${t.status === 'todo' ? `<button class="btn big" data-done="${t.id}">我做好了</button>` : ''}
          ${t.status === 'redo' ? `<button class="btn big" data-done="${t.id}">我改好了</button>` : ''}
          ${t.status === 'done' ? `<div class="stcol"><span class="locked">🔒 等大人確認</span><button class="link" data-undo="${t.id}">其實還沒好</button></div>` : ''}
          ${t.status === 'ok' ? `<span class="okmark">✅ 確認了</span>` : ''}
        </li>`).join('')}</ul>
      ${pend ? `<button class="btn huge" id="callParent">🙋 請大人來確認（${pend} 項）</button>` : ''}
      ${d.proposals.length ? `<div class="props"><b>我的提案：</b>${d.proposals.map(p => `<span class="pill">${UI.esc(p.title)}（${p.status === 'wait' ? '等大人看' : p.status === 'yes' ? '大人答應了' : '下次再說'}）</span>`).join(' ')}</div>` : ''}
      <button class="btn alt" id="propose">💡 我想多做一件事（提案給大人）</button>`;
    root.querySelectorAll('[data-done]').forEach(b => b.onclick = () => markDone(c, b.dataset.done));
    root.querySelectorAll('[data-undo]').forEach(b => b.onclick = () => { const t = d.tasks.find(x => x.id === b.dataset.undo); t.status = 'todo'; Store.save(); render(); App.refresh() });
    const cp = root.querySelector('#callParent'); if (cp) cp.onclick = () => Parent.open('confirm');
    root.querySelector('#propose').onclick = () => propose(c);
  }
  function markDone(c, id) {
    const d = Store.day(c); const t = d.tasks.find(x => x.id === id); if (!t) return;
    t.status = 'done'; t.doneAt = Date.now(); Store.log(c, 'tick', { title: t.title }); Store.save();
    UI.sfx('s_ui_click', .6);
    const msg = c.pet && Store.stageFor(c.pet.growth) > 0 ? Pet.line('ticked') : '做好了！麵包先放在籃子裡，等大人確認喔。';
    UI.toast(`🔒 +${t.bread} 麵包等大人確認　${c.pet ? c.pet.name + '：' : ''}${msg}`, 3800);
    render(); App.refresh();
  }
  function propose(c) {
    const d = Store.day(c);
    if (d.proposals.filter(p => p.status === 'wait').length >= 2) return UI.toast('今天已經提案兩件了，等大人看完喔');
    const sh = UI.open(`<h2>💡 提案給大人</h2><p class="muted">你想多做什麼？大人答應了才會變成功課喔。</p>
      <input id="propIn" maxlength="20" placeholder="例如：多看一本書"><div class="row"><button class="btn big" id="propOk">送出提案</button></div>`);
    sh.querySelector('#propOk').onclick = () => {
      const v = sh.querySelector('#propIn').value.trim(); if (!v) return;
      d.proposals.push({ id: Store.uid(), title: v, status: 'wait' }); Store.save(); UI.close(); UI.toast('送出了！等大人看看'); render();
    };
  }
  return { render, TEMPLATES, iconFor };
})();
