// 共用小工具：彈窗、提示、音效、跳脫
'use strict';
window.UI = (function () {
  const $ = s => document.querySelector(s);
  const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
  let onClose = null;
  function open(html, opts) {
    opts = opts || {};
    const m = $('#modal'), sh = $('#sheet');
    sh.className = 'sheet' + (opts.cls ? ' ' + opts.cls : '');
    sh.innerHTML = (opts.noClose ? '' : '<button class="xbtn" data-close aria-label="關閉">✕</button>') + html;
    m.classList.remove('hidden');
    onClose = opts.onClose || null;
    sh.querySelectorAll('[data-close]').forEach(b => b.addEventListener('click', close));
    return sh;
  }
  function close() {
    $('#modal').classList.add('hidden'); $('#sheet').innerHTML = '';
    const f = onClose; onClose = null; if (f) f();
  }
  function isOpen() { return !$('#modal').classList.contains('hidden') }
  let tt = 0;
  function toast(msg, ms) {
    const t = $('#toast'); t.textContent = msg; t.classList.remove('hidden');
    clearTimeout(tt); tt = setTimeout(() => t.classList.add('hidden'), ms || 2200);
  }
  // 音效（第一次點按後才會出聲；失敗就安靜）
  const cache = {}; let muted = false;
  function sfx(name, vol) {
    if (muted) return;
    try {
      let a = cache[name]; if (!a) { a = cache[name] = new Audio('assets/sfx/' + name + '.mp3'); a.preload = 'auto' }
      const b = a.cloneNode(); b.volume = vol == null ? 0.6 : vol; b.play().catch(() => {});
    } catch (e) {}
  }
  function shuffle(a) { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]] } return a }
  function pick(a) { return a && a.length ? a[Math.floor(Math.random() * a.length)] : '' }
  return { $, esc, open, close, isOpen, toast, sfx, shuffle, pick, setMuted(v) { muted = v } };
})();
