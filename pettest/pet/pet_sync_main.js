// 2026-12-20 蜜糖之家 ↔ 正式小遊戲 共用資源同步（金幣、剩食麵包、零食材料、刻印碎片）。
// 正式小遊戲把這些存在 localStorage.m2save：金幣 SAVE.gold、刻印碎片 SAVE.shards、剩食麵包 SAVE.pet.bread、零食材料 SAVE.pet.snackMat。
// 蜜糖之家原本只存在自己的 pet_save（S.gold／S.bread／S.snackMat／S.shards），兩邊各記各的 → 數字對不起來。
// 做法：以「變動量合併」雙向同步，不覆蓋、不遺失任何一邊的既有數量：
//   合併值 ＝ 蜜糖之家目前值 ＋（主遊戲目前值 − 上次同步時主遊戲的值）
//   第一次同步（還沒有紀錄）＝ 兩邊既有數量相加（例如主遊戲 208,110 ＋ 蜜糖之家原本的金幣）。
//   合併後兩邊寫成同一個值，並記下這個值。之後任一邊增加／花費，另一邊下次同步時就會套用同樣的變動。
// 只改 m2save 裡這幾個欄位，其他內容一個字都不動；沒有主遊戲存檔時什麼都不做。
'use strict';
(function (P) {
  const KEYS = ['gold', 'bread', 'snackMat', 'shards'];
  const num = v => { v = Math.floor(+v); return isFinite(v) && v > 0 ? v : 0 };
  function readMain() { try { const o = JSON.parse(localStorage.getItem('m2save') || 'null'); return o && typeof o === 'object' ? o : null } catch (e) { return null } }
  const mainGet = (M, k) => k === 'gold' || k === 'shards' ? num(M[k]) : num(M.pet && typeof M.pet === 'object' ? M.pet[k] : 0);
  function mainSet(M, k, v) {
    if (k === 'gold' || k === 'shards') { M[k] = v; return }
    if (!M.pet || typeof M.pet !== 'object' || Array.isArray(M.pet)) M.pet = {};
    M.pet[k] = v;
  }
  let busy = false;
  // 回傳是否有變動
  P.syncMain = function (why) {
    const S = P.S; if (!S || busy) return false;
    const M = readMain(); if (!M) return false;
    busy = true;
    try {
      const last = S.mainSync && typeof S.mainSync === 'object' ? S.mainSync : null;
      const snap = {}; let petChanged = false, mainChanged = false;
      for (const k of KEYS) {
        const p = num(S[k]), m = mainGet(M, k);
        let v = last ? p + (m - num(last[k])) : p + m;
        if (v < 0) v = 0;
        if (S[k] !== v) { S[k] = v; petChanged = true }
        if (m !== v || ((k === 'bread' || k === 'snackMat') && !(M.pet && typeof M.pet === 'object'))) { mainSet(M, k, v); mainChanged = true }
        snap[k] = v;
      }
      const snapChanged = !last || KEYS.some(k => num(last[k]) !== snap[k]) || KEYS.some(k => !(k in last));
      if (snapChanged) { S.mainSync = snap; petChanged = true }
      if (mainChanged) { try { M.ts = Date.now(); localStorage.setItem('m2save', JSON.stringify(M)) } catch (e) { } }
      if (petChanged && why !== 'load') { try { localStorage.setItem('pet_save', JSON.stringify(S)) } catch (e) { } }
      return petChanged || mainChanged;
    } finally { busy = false }
  };
  const L0 = P.load;
  P.load = function () { const S = L0.apply(this, arguments); try { P.syncMain('load') } catch (e) { console.warn('[syncMain]', e) } return S };
  const S0 = P.save;
  P.save = function () { try { P.syncMain('save') } catch (e) { console.warn('[syncMain]', e) } return S0.apply(this, arguments) };
  // 另一邊（主遊戲）改了存檔、或切回這個頁面時再同步一次，並更新上方資源列
  const refresh = () => {
    if (!P.S) return;
    let ch = false; try { ch = P.syncMain('event') } catch (e) { }
    if (ch) { try { P.save() } catch (e) { } try { if (P.ui && P.ui.hud) P.ui.hud() } catch (e) { } try { if (P.redraw) P.redraw() } catch (e) { } }
  };
  addEventListener('storage', e => { if (e.key === 'm2save') refresh() });
  addEventListener('focus', refresh);
  addEventListener('pageshow', refresh);
  document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'visible') refresh() });
  setInterval(refresh, 2000);
})(window.PET = window.PET || {});
