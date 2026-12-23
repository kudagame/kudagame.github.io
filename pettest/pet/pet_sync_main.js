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
  // 2026-12-23 出戰寵物快照：把「派出」的那一隻寫進 m2save.pet.deploy，主遊戲第 1～9 關與雲端存檔都用得到（主遊戲 _petside.js 有同一份欄位表）
  const DK = ['id', 'name', 'sp', 'tier', 'lv', 'xp', 'star', 'q', 'look', 'baby', 'bornDay', 'sk', 'sub', 'heir', 'dir', 'tr', 'perm', 'ib', 'line', 'lineX', 'tal', 'sizeTag', 'size', 'coat', 'peak', 'rank'];
  const allOf = S => [].concat(Array.isArray(S && S.pets) ? S.pets : [], Array.isArray(S && S.babies) ? S.babies : []).filter(Boolean);
  const ahead = (a, b) => (a.lv || 1) > (b.lv || 1) || ((a.lv || 1) === (b.lv || 1) && (+a.xp || 0) > (+b.xp || 0));
  const same = (a, b) => !!a && !!b && String(a.id) === String(b.id) && a.sp === b.sp && (a.tier || 0) === (b.tier || 0) && !!a.baby === !!b.baby;
  const adopt = (p, d) => { if (!same(p, d) || !ahead(d, p)) return false; p.lv = d.lv; p.xp = d.xp; p.peak = Math.max(p.peak || 1, d.lv || 1); return true };
  function deploySync(S, M) {   // 回傳 [蜜糖之家有變, 主遊戲存檔有變]
    const L = allOf(S); if (!L.length) return [false, false];
    const p = S.eq == null || S.eq === 'xishi' ? null : L.find(q => String(q.id) === String(S.eq)), d = M.pet && typeof M.pet === 'object' ? M.pet.deploy : null;
    if (!p && !d) return [false, false];
    const up = adopt(p, d); let nx = { eq: 'xishi' }; if (p) { nx = {}; for (const k of DK) if (p[k] !== undefined) nx[k] = p[k] }
    if (JSON.stringify(d) === JSON.stringify(nx)) return [up, false];
    if (!M.pet || typeof M.pet !== 'object' || Array.isArray(M.pet)) M.pet = {};
    M.pet.deploy = JSON.parse(JSON.stringify(nx)); return [up, true];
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
      const dp = deploySync(S, M); if (dp[0]) petChanged = true; if (dp[1]) mainChanged = true;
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
  // 主遊戲打怪給寵物的等級／經驗寫在 pet_save：這一頁還開著時先收進來，之後存檔才不會蓋掉
  function pullXp() { if (!P.S) return false; let ch = false; try { const o = JSON.parse(localStorage.getItem('pet_save') || 'null'), L = allOf(P.S); for (const d of allOf(o)) if (adopt(L.find(q => String(q.id) === String(d.id)), d)) ch = true } catch (e) { } return ch }
  addEventListener('storage', e => { if (e.key === 'pet_save' && pullXp()) { try { if (P.redraw) P.redraw() } catch (x) { } } if (e.key === 'm2save') refresh() });
  addEventListener('focus', refresh);
  addEventListener('pageshow', refresh);
  document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'visible') refresh() });
  setInterval(refresh, 2000);
})(window.PET = window.PET || {});
