// 蜜糖之家是艾爾琳之旅的附屬系統：這裡不播開場動畫，並提供「回旅店／回艾爾琳之旅」按鈕回到小遊戲。
'use strict';
(function () {
  let fromInn = /[?&]from=inn/.test(location.search);
  const css = document.createElement('style');
  css.textContent = `
#petBackMain{position:fixed;left:calc(6px + env(safe-area-inset-left));top:calc(30px + env(safe-area-inset-top));z-index:40;min-height:44px;padding:6px 14px;font-size:16px;font-weight:bold;border-radius:10px}
body.mcOn #petBackMain,body.panelOpen #petBackMain{display:none}
@media(orientation:portrait){#petBackMain{top:calc(132px + env(safe-area-inset-top))}}
`;
  document.head.appendChild(css);
  // 從旅店以框內頁開啟時，返回只關閉框內頁，旅店不用重新載入
  let embedded = false; try { embedded = window.parent !== window && /[?&]embed=inn/.test(location.search) } catch (e) { embedded = false }
  if (embedded) fromInn = true;
  const b = document.createElement('button');
  b.id = 'petBackMain'; b.type = 'button'; b.className = 'alt';
  b.textContent = fromInn ? '◀ 回旅店' : '◀ 回艾爾琳之旅';
  b.setAttribute('aria-label', fromInn ? '回到任務旅店・夜路亭' : '回到艾爾琳之旅');
  const mount = () => document.body.appendChild(b);
  if (document.body) mount(); else document.addEventListener('DOMContentLoaded', mount, { once: true });
  b.addEventListener('click', e => {
    e.stopPropagation();
    try { if (window.PET && PET.save) PET.save() } catch (x) { }
    if (embedded) { try { parent.postMessage({ erinnHoney: 'close' }, location.origin) } catch (x) { } return }
    try { sessionStorage.removeItem('erinn_from_inn'); if (fromInn) sessionStorage.setItem('erinn_back_to_inn', '1') } catch (x) { }
    location.href = '../';
  });
})();

// 載入畫面：美術（院子背景）畫出來之前，先顯示正式的載入畫面，不讓還沒載好的色塊場景閃出來。
(function () {
  const cover = document.getElementById('petLoadCover');
  if (!cover) return;
  const t0 = performance.now();
  let gone = false;
  const hide = () => {
    if (gone) return; gone = true;
    cover.classList.add('out');
    setTimeout(() => { cover.remove(); const c = document.getElementById('petLoadCss'); if (c) c.remove() }, 320);
  };
  const tick = () => {
    const P = window.PET;
    const failed = cover === null ? false : !!document.querySelector('#bootStatus button');
    if (failed) return hide();
    if (P && P.booted && P.yardBgDrawn && performance.now() - t0 > 250) {
      requestAnimationFrame(() => requestAnimationFrame(hide)); return;
    }
    if (performance.now() - t0 > 20000) return hide();
    setTimeout(tick, 50);
  };
  tick();
})();
