// 蜜糖之家首次進入開場動畫：只在這台裝置第一次進入時播一次，可跳過；看過或跳過後不再自動播。
'use strict';
(function () {
  const KEY = 'pet_intro_coaster_v1';
  const SRC = 'assets/intro/coaster_intro.mp4';
  let seen = false;
  try { seen = localStorage.getItem(KEY) === '1' } catch (e) { }
  if (seen || /[?&]nointro=1/.test(location.search)) return;
  const mark = () => { try { localStorage.setItem(KEY, '1') } catch (e) { } };

  const css = document.createElement('style');
  css.textContent = `
#petIntro{position:fixed;inset:0;z-index:1000;background:#1A1016;display:flex;align-items:center;justify-content:center}
#petIntro video{width:100%;height:100%;object-fit:contain;background:#000;display:block}
#petIntro button{position:absolute;font-size:17px;padding:8px 18px;min-height:48px}
#petIntroSkip{top:calc(10px + env(safe-area-inset-top));right:calc(12px + env(safe-area-inset-right))}
#petIntroStart{left:50%;top:50%;transform:translate(-50%,-50%);font-size:22px;padding:14px 30px;min-height:64px;border-radius:14px}
#petIntroStart:active{transform:translate(-50%,calc(-50% + 1px))}
#petIntro .piLoad{position:absolute;left:50%;bottom:calc(18px + env(safe-area-inset-bottom));transform:translateX(-50%);color:#f3d27a;font-size:15px;background:#1a1016cc;padding:4px 12px;border-radius:10px}
`;
  document.head.appendChild(css);

  const box = document.createElement('div');
  box.id = 'petIntro';
  box.setAttribute('role', 'dialog');
  box.setAttribute('aria-label', '蜜糖之家開場動畫');
  box.innerHTML = '<video id="petIntroVideo" src="' + SRC + '" playsinline webkit-playsinline preload="auto"></video>'
    + '<button id="petIntroSkip" class="alt" type="button">跳過 ▶</button>'
    + '<button id="petIntroStart" type="button" hidden>▶ 播放開場動畫</button>'
    + '<div class="piLoad" hidden>開場動畫載入中…</div>';
  const mount = () => { (document.body || document.documentElement).appendChild(box) };
  if (document.body) mount(); else document.addEventListener('DOMContentLoaded', mount, { once: true });

  const v = box.querySelector('#petIntroVideo');
  const skip = box.querySelector('#petIntroSkip');
  const start = box.querySelector('#petIntroStart');
  const load = box.querySelector('.piLoad');
  let done = false, started = false;

  const close = () => {
    if (done) return; done = true; mark();
    try { v.pause() } catch (e) { }
    box.remove(); css.remove();
    removeEventListener('keydown', onKey, true);
  };
  const onKey = e => { if (e.key === 'Escape') { e.stopPropagation(); close() } };
  addEventListener('keydown', onKey, true);
  skip.addEventListener('click', e => { e.stopPropagation(); close() });
  v.addEventListener('ended', close);
  v.addEventListener('error', () => { if (!done) { done = true; box.remove(); css.remove() } });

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
  setTimeout(() => { if (!done && !started && v.readyState < 2) { done = true; box.remove(); css.remove() } }, 20000);
})();
