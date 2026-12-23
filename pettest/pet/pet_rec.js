// 蜜糖之家：錄影按鈕（F9）＋強制更新按鈕。
//   - 從主遊戲旅店進來時，錄影一律由主遊戲負責（只有一支錄影、進出不中斷），這裡只顯示狀態並可開始／停止。
//   - 單獨開啟時，自己錄、自己下載。
'use strict';
(function () {
  const VER = 'v1223-nds12';
  let embedded = false; try { embedded = parent !== window && !!parent.document.getElementById('honeyFrame') } catch (e) { embedded = false }
  const host = () => { try { return embedded && parent.__recX && parent.__recX.toggle ? parent : null } catch (e) { return null } };
  const L = { on: false, mr: null, chunks: [], t0: 0, busy: false, res: null }; let R = { on: false, sec: 0 };
  const toast = s => { try { PET.ui.toast(s) } catch (e) { } };
  const css = document.createElement('style'); css.textContent = [
    '#petTools{position:fixed;left:calc(6px + env(safe-area-inset-left));top:calc(30px + env(safe-area-inset-top));z-index:40;display:flex;flex-wrap:wrap;gap:6px;pointer-events:none;max-width:calc(100vw - 70px)}',
    '#petTools>button{pointer-events:auto;min-height:44px;padding:6px 12px;font-size:16px;white-space:nowrap;display:inline-flex;align-items:center;gap:7px}#petTools #petBackMain{position:static}',
    '#petRec i{display:block;width:12px;height:12px;background:#d8432f;box-shadow:inset 3px 3px 0 #f58a6e,inset -3px -3px 0 #96261a,0 0 0 2px #1A1016}',
    '#petRec.on{background:#f5a3a3}#petRec.on i{animation:petRecB 1s steps(2) infinite}@keyframes petRecB{0%{opacity:1}100%{opacity:.15}}',
    '#petFU small{font-size:11px;opacity:.75;font-weight:700}#petRec b{min-width:2.4em;text-align:left;font-variant-numeric:tabular-nums}#petRec b:empty{display:none}',
    '#toast{z-index:41}@media(orientation:landscape){body:not(.mcOn) #toast{top:calc(80px + env(safe-area-inset-top))}}',
    'body.mcOn #petTools,body.panelOpen #petTools{display:none}',
    '@media(orientation:portrait){#petTools{top:calc(132px + env(safe-area-inset-top));max-width:calc(100vw - 58px)}}',
    '@media(orientation:portrait) and (max-width:480px){#petTools{gap:5px}#petTools>button{font-size:14px;padding:4px 8px;gap:5px}#petRec b{min-width:0}}',
    '@media(max-height:500px){#petTools>button{font-size:14px;padding:4px 9px}}'].join('\n'); document.head.appendChild(css);
  const box = document.createElement('div'); box.id = 'petTools';
  const rb = document.createElement('button'); rb.type = 'button'; rb.id = 'petRec'; rb.innerHTML = '<i></i><span>錄影</span><b></b>'; rb.title = '錄影（F9）';
  const fb = document.createElement('button'); fb.type = 'button'; fb.id = 'petFU'; fb.className = 'alt'; fb.innerHTML = '<span>強制更新</span><small>' + VER + '</small>'; fb.setAttribute('aria-label', '強制更新到最新版本，目前 ' + VER);
  document.body.appendChild(box); const bk = document.getElementById('petBackMain'); if (bk) box.appendChild(bk); box.append(rb, fb);
  // 上方資訊列換行時，這排按鈕往下讓，不蓋住資訊
  const under = () => { try { box.style.top = ''; const h = document.getElementById('hud'), q = h && h.lastElementChild && h.getBoundingClientRect(), t = box.getBoundingClientRect(); if (q && q.height && t.height && t.top < q.bottom + 4) box.style.top = Math.round(q.bottom + 6) + 'px'; } catch (e) { } }; under(); setInterval(under, 400); addEventListener('resize', under);
  // 照顧面板打開時，「摸摸頭 好感+11」這類提示放到院子下緣（手機直拿：面板和按鈕列中間），不蓋住面板文字和資訊列
  const tb = document.getElementById('toast'), pn = document.getElementById('panel');
  const tip = () => { try { const c = document.body.classList, st = tb.style; if (!c.contains('panelOpen') || c.contains('mcOn')) { if (st.bottom) st.cssText = ''; return }
    const p = pn.getBoundingClientRect(), b = document.getElementById('bar').getBoundingClientRect(), bt = b.height && b.top > innerHeight / 2 ? b.top : innerHeight, side = p.left >= 200, cv = PET.cv.getBoundingClientRect(), sy = document.getElementById('petSay'), q = sy && sy.className !== 'hide' ? sy.getBoundingClientRect() : null;
    st.top = 'auto'; st.left = side ? Math.round(p.left / 2 - 4) + 'px' : '50%'; st.width = 'max-content'; st.maxWidth = (side ? Math.round(p.left - 20) : innerWidth - 20) + 'px'; st.bottom = Math.round(innerHeight - (q && !side ? q.top : side ? Math.min(cv.bottom, bt) : bt) + 8) + 'px' } catch (e) { } };
  if (tb && pn) { new MutationObserver(tip).observe(tb, { childList: true }); new MutationObserver(tip).observe(document.body, { attributes: true, attributeFilter: ['class'] }); setInterval(tip, 300) }
  const mmss = s => Math.floor(s / 60) + ':' + String(Math.floor(s % 60)).padStart(2, '0');
  function show() { const on = R.on; rb.classList.toggle('on', on); const a = on ? '停止錄影' : '錄影', b = on ? mmss(R.sec) : ''; const [, sp, bb] = rb.children; if (sp.textContent !== a) sp.textContent = a; if (bb.textContent !== b) bb.textContent = b; rb.setAttribute('aria-label', on ? '錄影中，按一下停止' : '開始錄影') }

  // ---------- 單獨開啟時自己錄 ----------
  const pad = n => String(n).padStart(2, '0'), fname = () => { const d = new Date(); return '蜜糖之家_' + d.getFullYear() + pad(d.getMonth() + 1) + pad(d.getDate()) + '_' + pad(d.getHours()) + pad(d.getMinutes()) + pad(d.getSeconds()) };
  function start() {
    if (L.on || L.busy) return; const X = window.__recX; if (!X || !window.MediaRecorder || !HTMLCanvasElement.prototype.captureStream) { toast('這個瀏覽器不支援內建錄影'); return }
    const ok = m => { try { return MediaRecorder.isTypeSupported(m) } catch (e) { return false } }; let mt = M23REC.mp4.find(ok), ext = 'mp4'; if (!mt) { mt = M23REC.webm.find(ok) || ''; ext = 'webm' }
    let mr; try { mr = new MediaRecorder(X.open(), { mimeType: mt, videoBitsPerSecond: 8e6, audioBitsPerSecond: 160000 }) } catch (e) { X.close(); toast('無法開始錄影：' + e); return }
    const name = fname(), chunks = [], t0 = performance.now(); Object.assign(L, { on: true, mr, t0, chunks });
    mr.ondataavailable = e => { if (e.data && e.data.size) chunks.push(e.data) }; mr.onerror = () => { toast('錄影發生錯誤，已停止並保存'); stop() };
    mr.onstop = async () => { L.on = false; X.close(); L.busy = true; try { const b = await m23FixDuration(new Blob(chunks, { type: ext === 'mp4' ? 'video/mp4' : 'video/webm' }), ext, (performance.now() - t0) / 1000); const a = document.createElement('a'); a.download = name + '.' + ext; a.href = URL.createObjectURL(b); document.body.appendChild(a); a.click(); setTimeout(() => { a.remove(); URL.revokeObjectURL(a.href) }, 60000); L.res = { ok: b.size > 0, size: b.size, dl: a.download }; toast('錄影已下載（瀏覽器「下載」資料夾）') } catch (e) { toast('錄影存檔失敗：' + e) } L.busy = false; sync() };
    mr.start(2000); toast('開始錄影（再按一次停止）'); sync() }
  function stop() { if (!L.on) return; L.on = false; try { L.mr.stop() } catch (e) { try { window.__recX.close() } catch (x) { } } sync() }
  function toggle() { if (host()) { parent.postMessage({ erinnRec: 'toggle' }, location.origin); return } L.on ? stop() : start() }
  function sync() { if (!host()) R = { on: L.on, sec: L.on ? (performance.now() - L.t0) / 1000 : 0 }; show(); mc() }
  addEventListener('message', e => { if (e.origin !== location.origin || e.source !== parent || !e.data || !e.data.erinnRec || typeof e.data.erinnRec !== 'object') return; const d = e.data.erinnRec; R = { on: !!d.on, sec: +d.sec || 0 }; if (d.toast) toast(d.toast); show(); mc() });
  // 寵物戰鬥（框內主遊戲）自己的錄影鈕與 F9 也接到同一支錄影
  function mc() { const f = document.getElementById('mcFrame'); let w = null; try { w = f && f.contentWindow } catch (e) { } if (!w || typeof w.m21RecStart !== 'function') return; try { if (!w.__recPatched) { w.__recPatched = 1; w.m21RecStart = toggle; w.m21RecStop = toggle } const q = w.eval("typeof REC!=='undefined'?REC:null"); if (q) q.on = R.on } catch (e) { } }
  rb.addEventListener('click', e => { e.stopPropagation(); toggle(); rb.blur() });
  addEventListener('keydown', e => { if (e.key === 'F9' && !e.repeat) { e.preventDefault(); toggle() } });
  setInterval(sync, 500); if (host()) parent.postMessage({ erinnRec: 'query' }, location.origin);

  // ---------- 強制更新：先把錄影存好、存檔，再清掉舊版快取並重新載入 ----------
  let fu = false; const wait = ms => new Promise(r => setTimeout(r, ms));
  window.__forceUpdate = async () => {
    if (fu) return; fu = true; fb.firstChild.textContent = '更新中…'; try { PET.save && PET.save() } catch (e) { }
    if (embedded && typeof parent.__forceUpdate === 'function') { parent.__forceUpdate(); return }
    if (L.on) { stop(); await wait(200) } for (let i = 0; i < 60 && L.busy; i++) await wait(100);
    let had = false; try { const rs = await navigator.serviceWorker.getRegistrations(); had = rs.length > 0; await Promise.all(rs.map(r => r.unregister())) } catch (e) { }
    try { const ks = await caches.keys(); await Promise.all(ks.filter(k => !/^erinn-packs/.test(k)).map(k => caches.delete(k))) } catch (e) { }
    // 寵物戰鬥的美術由主遊戲的離線程式提供：原本有的話換上新版再重新載入
    if (had) try { const g = await navigator.serviceWorker.register('../sw.js'); await Promise.race([new Promise(r => { const t = setInterval(() => { if (g.active) { clearInterval(t); r() } }, 100) }), wait(8000)]) } catch (e) { }
    const q = new URLSearchParams(location.search); q.set('v', Date.now()); location.replace(location.origin + location.pathname + '?' + q) };
  fb.addEventListener('click', e => { e.stopPropagation(); window.__forceUpdate() });
  window.__petRec = () => ({ on: R.on, sec: R.sec, res: L.res, embedded, host: !!host() }); show();
})();
