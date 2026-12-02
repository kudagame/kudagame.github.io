// 資料：全部存在本機 localStorage（之後可換成雲端同步）
'use strict';
window.Store = (function () {
  const KEY = 'hwpet_trial_v1';
  let S = null;
  const pad = n => String(n).padStart(2, '0');
  const dayKey = (d = new Date()) => d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate());
  const uid = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 6);
  // 成長門檻：蛋→低年級 30（第一天就能孵）、→中年級 250、→高年級 800、→資優生 1800、→超級資優生 3600（確定性、只增不減；每天約 40–80 成長，約一學期到頂）
  const STAGE_AT = [0, 30, 250, 800, 1800, 3600];
  const RULES = {
    breadPerTask: 2, starPerTask: 1, ticketPerTask: 1,
    dailyTaskBreadCap: 20, playsPerDay: 3, growthPerBread: 10, growthPerSnack: 25,
    bonus: [
      { id: 'b1', label: '今天表現很棒', bread: 2, ticket: 0, star: 0 },
      { id: 'b2', label: '超級認真', bread: 4, ticket: 1, star: 1 },
      { id: 'b3', label: '今天的小英雄', bread: 6, ticket: 2, star: 2 },
    ],
    pinFailMax: 5, lockMinutes: 5, parentIdleSec: 90,
    // 小遊戲限制開關：目前「不限次數、不需要遊玩券」；之後要限制時改這兩個值即可
    gameNeedTicket: false, gameDailyLimit: 0, /* 0 = 不限 */
    maxPets: 6, breedMinStage: 2, breedMinutes: 3, eggWarmNeed: 3,
  };
  function blank() {
    return { v: 1, family: null, children: [], current: null, lock: { fails: 0, until: 0 }, audit: [] };
  }
  // 多隻寵物：c.pets 是全部夥伴，c.pet 是「現在帶在身邊的那隻」（不會存進檔案，只是捷徑）
  function attach(c) {
    if (!c.pets) c.pets = [];
    if (Object.prototype.hasOwnProperty.call(c, 'pet') && Object.getOwnPropertyDescriptor(c, 'pet').enumerable) { const p = c.pet; delete c.pet; if (p) { if (!p.id) p.id = uid(); c.pets.push(p); c.activePet = p.id } }
    ['eggs', 'deco', 'keepsakes', 'released', 'nest'].forEach(k => { if (!c[k]) c[k] = k === 'nest' ? null : [] });
    if (!c.res) c.res = { math: 0, lang: 0, sci: 0 };
    if (!c.seen) c.seen = {};
    Object.defineProperty(c, 'pet', {
      configurable: true, enumerable: false,
      get() { return this.pets.find(p => p.id === this.activePet) || this.pets[0] || null },
      set(v) { if (!v) return; if (!v.id) v.id = uid(); if (!this.pets.includes(v)) this.pets.push(v); this.activePet = v.id },
    });
    return c;
  }
  function load() {
    try { S = JSON.parse(localStorage.getItem(KEY)) || blank() } catch (e) { S = blank() }
    if (!S.lock) S.lock = { fails: 0, until: 0 };
    if (!S.audit) S.audit = [];
    S.children.forEach(attach);
    return S;
  }
  function save() {
    S.updatedAt = Date.now();
    try { localStorage.setItem(KEY, JSON.stringify(S)) } catch (e) { console.warn('save failed', e) }
    if (window.Sync) Sync.queue(S); // 之後接雲端同步（目前只有本機）
  }
  function child(id) { return S.children.find(c => c.id === (id || S.current)) || S.children[0] || null }
  function day(c, k) {
    c = c || child(); k = k || dayKey();
    if (!c.days[k]) c.days[k] = { tasks: [], proposals: [], bonus: [], fed: 0, snacks: 0, touches: 0, plays: 0, games: [], log: [], answers: [], taskBread: 0 };
    return c.days[k];
  }
  function newChild(name, grade) {
    return attach({
      id: uid(), name, grade: +grade || 1, createdAt: Date.now(),
      bread: 0, tickets: 0, stars: 0, res: { math: 0, lang: 0, sci: 0 }, eggs: [], deco: [], snacksOwned: 0,
      pets: [], activePet: null, days: {}, lastSeen: Date.now(),
    });
  }
  const TRAITS = ['愛睡覺', '貪吃鬼', '好奇寶寶', '小勇士', '溫柔派', '愛唱歌', '黏人精', '整理高手'];
  function newPet(species, name, extra) {
    const spots = ['head', 'chin', 'belly', 'back'];
    return Object.assign({ id: uid(), species, name, growth: 0, stage: 0, mood: 70, born: Date.now(), fav: spots[Math.floor(Math.random() * 4)], favFound: false, foods: [],
      hue: 0, variant: null, trait: TRAITS[Math.floor(Math.random() * TRAITS.length)], gen: 1 }, extra || {});
  }
  function stageFor(g) { let s = 0; for (let i = 0; i < STAGE_AT.length; i++) if (g >= STAGE_AT[i]) s = i; return s }
  function pendingBread(c) {
    c = c || child(); if (!c) return 0; let n = 0;
    const d = c.days[dayKey()]; if (d) d.tasks.forEach(t => { if (t.status === 'done') n += t.bread });
    return n;
  }
  function log(c, type, data) { const d = day(c); d.log.push(Object.assign({ t: Date.now(), type }, data || {})); }
  return { KEY, attach, TRAITS, load, save, get S() { return S }, set S(v) { S = v }, child, day, dayKey, uid, newChild, newPet, stageFor, STAGE_AT, RULES, pendingBread, log, blank };
})();
