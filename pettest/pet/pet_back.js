// 蜜糖之家是艾爾琳之旅的附屬系統：這裡不播開場動畫，並提供「回旅店／回艾爾琳之旅」按鈕回到小遊戲。
'use strict';
(function () {
  let fromInn = /[?&]from=inn/.test(location.search);
  try { if (sessionStorage.getItem('erinn_from_inn') === '1') fromInn = true } catch (e) { }
  const css = document.createElement('style');
  css.textContent = `
#petBackMain{position:fixed;left:calc(6px + env(safe-area-inset-left));top:calc(30px + env(safe-area-inset-top));z-index:40;min-height:44px;padding:6px 14px;font-size:16px;font-weight:bold;border-radius:10px}
body.mcOn #petBackMain,body.panelOpen #petBackMain{display:none}
@media(orientation:portrait){#petBackMain{top:calc(132px + env(safe-area-inset-top))}}
`;
  document.head.appendChild(css);
  const b = document.createElement('button');
  b.id = 'petBackMain'; b.type = 'button'; b.className = 'alt';
  b.textContent = fromInn ? '◀ 回旅店' : '◀ 回艾爾琳之旅';
  b.setAttribute('aria-label', fromInn ? '回到任務旅店・夜路亭' : '回到艾爾琳之旅');
  const mount = () => document.body.appendChild(b);
  if (document.body) mount(); else document.addEventListener('DOMContentLoaded', mount, { once: true });
  b.addEventListener('click', e => {
    e.stopPropagation();
    try { if (window.PET && PET.save) PET.save() } catch (x) { }
    try { sessionStorage.removeItem('erinn_from_inn'); if (fromInn) sessionStorage.setItem('erinn_back_to_inn', '1') } catch (x) { }
    location.href = '../';
  });
})();
