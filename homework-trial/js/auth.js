// 帳號層（之後換成 Google 登入／Firebase：只要實作同一組介面即可）
// 介面：provider.id、signIn(info) → {uid, displayName, email}、signOut()、current()
'use strict';
window.Auth = (function () {
  const LocalProvider = {
    id: 'local',
    label: '本機家庭帳號（暫代 Google 登入）',
    async signIn(info) {
      const uid = 'local-' + Date.now().toString(36) + Math.random().toString(36).slice(2, 7);
      return { uid, displayName: info.displayName || '家長', email: '' };
    },
    async signOut() {},
  };
  // 預留：GoogleProvider（Firebase Auth signInWithPopup / signInWithRedirect）
  // const GoogleProvider = { id: 'google', label: '用 Google 帳號登入', async signIn(){ /* TODO 正式版 */ }, async signOut(){} };
  const providers = { local: LocalProvider };
  return {
    providers,
    get(id) { return providers[id] || LocalProvider },
    hashPin(pin, salt) { return sha256(salt + ':' + pin + ':hwpet') },
  };
})();
