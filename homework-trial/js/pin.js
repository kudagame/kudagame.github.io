// 家長密碼：數字鍵每次隨機排列、錯 5 次鎖 5 分鐘
'use strict';
window.Pin = (function () {
  const R = () => Store.RULES;
  function locked() { const L = Store.S.lock; return L.until && Date.now() < L.until ? Math.ceil((L.until - Date.now()) / 1000) : 0 }
  function padHtml(randomize) {
    const digits = randomize ? UI.shuffle([0, 1, 2, 3, 4, 5, 6, 7, 8, 9]) : [1, 2, 3, 4, 5, 6, 7, 8, 9, 0];
    const keys = digits.slice(0, 9).map(d => `<button class="key" data-k="${d}">${d}</button>`).join('') +
      `<button class="key fn" data-k="del">⌫</button><button class="key" data-k="${digits[9]}">${digits[9]}</button><button class="key fn ok" data-k="ok">確定</button>`;
    return `<div class="pindots" id="pinDots"></div><div class="pinmsg" id="pinMsg"></div><div class="keypad">${keys}</div>`;
  }
  function bind(sh, onSubmit, max) {
    let v = '';
    const dots = sh.querySelector('#pinDots');
    const draw = () => { dots.innerHTML = Array.from({ length: Math.max(4, v.length) }, (_, i) => `<i class="${i < v.length ? 'on' : ''}"></i>`).join('') };
    draw();
    sh.querySelectorAll('.key').forEach(b => b.addEventListener('click', () => {
      const k = b.dataset.k; UI.sfx('s_ui_click', 0.4);
      if (k === 'del') v = v.slice(0, -1);
      else if (k === 'ok') { onSubmit(v, () => { v = ''; draw() }); return }
      else if (v.length < (max || 6)) v += k;
      draw();
    }));
  }
  // 驗證：成功呼叫 onOk()
  function ask(opts) {
    opts = opts || {};
    const sec = locked();
    if (sec) { UI.toast(`密碼錯太多次，請 ${Math.ceil(sec / 60)} 分鐘後再試`); return }
    const sh = UI.open(`<h2>👪 ${UI.esc(opts.title || '請家長輸入密碼')}</h2>
      <p class="muted small">數字位置每次都會換，孩子偷看也記不住。</p><div id="padWrap"></div>`, { cls: 'pin' });
    function render(note) {
      sh.querySelector('#padWrap').innerHTML = padHtml(true);
      if (note) sh.querySelector('#pinMsg').textContent = note;
      bind(sh, submit);
    }
    function submit(v) {
      const F = Store.S.family, msg = sh.querySelector('#pinMsg');
      if (v.length < 4) { msg.textContent = '密碼是 4–6 位數字'; return }
      if (Auth.hashPin(v, F.pinSalt) === F.pinHash) {
        Store.S.lock = { fails: 0, until: 0 }; Store.save(); UI.close(); opts.onOk && opts.onOk();
        return;
      }
      const L = Store.S.lock; L.fails = (L.fails || 0) + 1;
      if (L.fails >= R().pinFailMax) { L.until = Date.now() + R().lockMinutes * 60000; L.fails = 0; Store.save(); UI.close(); UI.toast(`錯 ${R().pinFailMax} 次了，先鎖 ${R().lockMinutes} 分鐘`, 3500); return }
      Store.save(); render(`密碼不對（還可以試 ${R().pinFailMax - L.fails} 次）`);
    }
    render();
  }
  // 設定新密碼（輸入兩次）
  function create(onDone, title) {
    let first = null;
    const sh = UI.open(`<h2>${UI.esc(title || '設定家長密碼')}</h2><p class="muted small" id="pinStep">請輸入 4–6 位數字（孩子不要看喔）</p>${padHtml(false)}`, { cls: 'pin' });
    const msg = sh.querySelector('#pinMsg'), step = sh.querySelector('#pinStep');
    bind(sh, (v, reset) => {
      if (v.length < 4) { msg.textContent = '至少 4 位數字'; return }
      if (first == null) { first = v; reset(); step.textContent = '請再輸入一次確認'; msg.textContent = ''; return }
      if (v !== first) { first = null; reset(); step.textContent = '兩次不一樣，請重新輸入'; return }
      const salt = Store.uid(); UI.close(); onDone(Auth.hashPin(v, salt), salt);
    });
  }
  return { ask, create, locked };
})();
