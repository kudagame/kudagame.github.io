// 艾爾琳之旅：第一次進入小遊戲時播放開場動畫（最後修訂版，火車頭較小）。可跳過；看過或跳過後不再自動播；
// 自動播放被擋時顯示播放鍵。播完或跳過後就是小遊戲封面。
// 另外：從蜜糖之家「回旅店」回來時（sessionStorage erinn_back_to_inn），直接回到任務旅店・夜路亭。
'use strict';
(function () {
  const KEY = 'erinn_intro_coaster_v1';
  const SRC = 'intro/coaster_intro.mp4';
  let backInn = false;
  try { backInn = sessionStorage.getItem('erinn_back_to_inn') === '1'; if (backInn) sessionStorage.removeItem('erinn_back_to_inn') } catch (e) { }
  if (backInn) {
    const t0 = performance.now();
    const go = () => {
      try {
        if (typeof SAVE !== 'undefined' && SAVE && typeof mode !== 'undefined' && !document.getElementById('boot') && typeof m2OpenMap === 'function') {
          if (mode === 'title') { CHS.ok = true; m2OpenMap(); if (mode === 'map') return }
        }
      } catch (e) { }
      if (performance.now() - t0 < 30000) setTimeout(go, 120);
    };
    setTimeout(go, 0);
  }
  let seen = false;
  try { seen = localStorage.getItem(KEY) === '1' } catch (e) { }
  if (seen || backInn || /[?&]nointro=1/.test(location.search)) return;
  const mark = () => { try { localStorage.setItem(KEY, '1') } catch (e) { } };

  const css = document.createElement('style');
  css.textContent = `
#erinnIntro{position:fixed;inset:0;z-index:1000;background:#000;display:flex;align-items:center;justify-content:center}
#erinnIntro video{width:100%;height:100%;object-fit:contain;background:#000;display:block}
#erinnIntro button{position:absolute;font:bold 17px 'NSerif','NSans',serif;color:#ffecc8;background:rgba(16,10,8,.88);border:2px solid #d6ac54;border-radius:8px;padding:8px 18px;min-height:48px;cursor:pointer;text-shadow:0 0 2px #000,0 0 2px #000}
#erinnIntro button:active{transform:translateY(1px)}
#erinnIntroSkip{top:calc(10px + env(safe-area-inset-top));right:calc(12px + env(safe-area-inset-right))}
#erinnIntroSkip:active{transform:translateY(1px)}
#erinnIntroStart{left:50%;top:50%;transform:translate(-50%,-50%);font-size:22px;padding:14px 30px;min-height:64px;border-radius:12px}
#erinnIntro #erinnIntroStart:active{transform:translate(-50%,calc(-50% + 1px))}
#erinnIntro .eiLoad{position:absolute;left:50%;bottom:calc(18px + env(safe-area-inset-bottom));transform:translateX(-50%);color:#f3d27a;font:bold 15px sans-serif;background:#1a1016cc;padding:4px 12px;border-radius:10px}
`;
  document.head.appendChild(css);

  const box = document.createElement('div');
  box.id = 'erinnIntro';
  box.setAttribute('role', 'dialog');
  box.setAttribute('aria-label', '艾爾琳之旅開場動畫');
  box.innerHTML = '<video id="erinnIntroVideo" src="' + SRC + '" playsinline webkit-playsinline preload="auto"></video>'
    + '<button id="erinnIntroSkip" type="button">跳過 ▶</button>'
    + '<button id="erinnIntroStart" type="button" hidden>▶ 播放開場動畫</button>'
    + '<div class="eiLoad" hidden>開場動畫載入中…</div>';
  const mount = () => { (document.body || document.documentElement).appendChild(box) };
  if (document.body) mount(); else document.addEventListener('DOMContentLoaded', mount, { once: true });

  const v = box.querySelector('#erinnIntroVideo');
  const skip = box.querySelector('#erinnIntroSkip');
  const start = box.querySelector('#erinnIntroStart');
  const load = box.querySelector('.eiLoad');
  let done = false, started = false;

  const close = () => {
    if (done) return; done = true; mark();
    try { v.pause() } catch (e) { }
    box.remove(); css.remove();
    removeEventListener('keydown', onKey, true);
  };
  // 貓商人 ESC 修正：開場動畫若因影片錯誤或載入逾時被移除，這個攔截 Esc 的監聽器原本沒有拆掉，之後所有 Esc（貓商人、暫停、背包…）都會被吃掉
  const onKey = e => { if (!box.isConnected) { removeEventListener('keydown', onKey, true); return } if (e.key === 'Escape') { e.stopPropagation(); close() } };
  addEventListener('keydown', onKey, true);
  skip.addEventListener('click', e => { e.stopPropagation(); close() });
  v.addEventListener('ended', close);
  v.addEventListener('error', () => { if (!done) { done = true; box.remove(); css.remove(); removeEventListener('keydown', onKey, true) } });

  const showStart = () => { if (done) return; start.hidden = false; load.hidden = true };
  const tryPlay = () => {
    if (done || started) return;
    let p;
    try { v.muted = false; p = v.play() } catch (e) { return showStart() }
    if (p && p.then) p.then(() => { started = true; start.hidden = true }).catch(() => showStart());
    else { started = true }
  };
  start.addEventListener('click', e => {
    e.stopPropagation();
    start.hidden = true;
    let p; try { p = v.play() } catch (err) { return close() }
    if (p && p.then) p.then(() => { started = true }).catch(() => close());
  });
  let stallT = 0;
  v.addEventListener('waiting', () => { clearTimeout(stallT); stallT = setTimeout(() => { if (!done && started) load.hidden = false }, 1500) });
  v.addEventListener('playing', () => { clearTimeout(stallT); load.hidden = true; started = true });

  if (v.readyState >= 2) tryPlay(); else v.addEventListener('canplay', tryPlay, { once: true });
  setTimeout(() => { if (!done && !started && start.hidden) { if (v.readyState >= 2) tryPlay(); else showStart() } }, 4000);
  setTimeout(() => { if (!done && !started && v.readyState < 2) { done = true; box.remove(); css.remove(); removeEventListener('keydown', onKey, true) } }, 20000);
})();
