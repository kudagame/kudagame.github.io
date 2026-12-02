// 雲端同步層（試用版：只有本機，不連網）
// 正式上線時：實作 FirestoreAdapter（或其他雲端），在家長用 Google 登入後 Sync.use(adapter)。
// 規則：家庭文件 families/{familyId}；孩子 families/{familyId}/children/{childId}；
//       麵包、遊玩券只能由「家長確認」寫入（雲端規則檢查 parent uid），孩子端只送「我做好了」。
'use strict';
window.Sync = (function () {
  const LocalAdapter = {
    id: 'local', online: false,
    async push(/* state */) { return true },      // 已經存在 localStorage，不需要做事
    async pull() { return null },                  // 沒有雲端資料
  };
  /* 範例（未啟用）：
  const FirestoreAdapter = {
    id: 'firestore', online: true,
    async push(state) { await setDoc(doc(db, 'families', state.family.id), toCloud(state), { merge: true }) },
    async pull(familyId) { const snap = await getDoc(doc(db, 'families', familyId)); return snap.exists() ? fromCloud(snap.data()) : null },
  };
  */
  let adapter = LocalAdapter, timer = 0, pending = null;
  function queue(state) {
    if (!adapter.online) return;
    pending = state; clearTimeout(timer);
    timer = setTimeout(() => { const s = pending; pending = null; adapter.push(s).catch(e => console.warn('sync', e)) }, 1500);
  }
  return { queue, use(a) { adapter = a }, get adapter() { return adapter }, LocalAdapter };
})();
