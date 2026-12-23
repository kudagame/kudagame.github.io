// 蜜糖之家寵物 → 主遊戲第 1～9 關出戰（2026-12-23）
// 來源：localStorage.pet_save 的 S.eq（pets＋babies）；這台沒有寵物存檔時改讀 m2save.pet.deploy（雲端快照）。沒有派出寵物＝維持原本的西施犬。
// 威力、技能、能力、升級規則直接執行蜜糖之家自己的程式（pet_data／core／p3／gen／p51／update_1111），放在隔離的假 window 裡跑：
//   不會讀寫真正的 localStorage、不會碰畫面，兩邊公式永遠一致。這裡只負責「技能效果怎麼作用在主遊戲的怪」。
'use strict';
(function () {
  if (typeof stepPet !== 'function' || typeof hitMob !== 'function' || typeof SAVE === 'undefined') return;
  const BASE = 'pettest/', VQ = '?v=nds9';
  const FILES = ['assets/pets/manifest.js', 'assets/portraits/manifest.js', 'assets/pets/hybrids_p53.js', 'assets/pets/zombiedog.js', 'assets/pets/crystalhound.js',
    'pet/pet_data.js', 'pet/pet_hero_1112.js', 'pet/pet_core.js', 'pet/pet_art.js', 'pet/pet_p3.js', 'pet/pet_gen.js', 'pet/pet_p51.js', 'pet/pet_update_1111.js'];
  const SPN = { cat: '貓', retriever: '獵犬', bear: '小熊', fox: '小狐狸', pomeranian: '博美犬', rabbit: '兔子', raccoon: '浣熊', wolf: '小狼', owl: '小貓頭鷹', shihtzu: '西施犬', moonhound: '月牙犬', lanterncat: '燈尾貓', honeybear: '蜜熊', featherbun: '羽耳兔', puffdog: '蓬蓬犬', frostfox: '霜尾狐', starwolf: '星夜狼', liondog: '蜜糖獅子犬', zombiedog: '殭屍狗', crystalhound: '魔晶獵犬' };
  const DOGS = new Set(['retriever', 'pomeranian', 'shihtzu', 'moonhound', 'puffdog', 'liondog', 'zombiedog', 'crystalhound']);
  const TIERN = ['成年', '藍', '紫', '粉', '橘'], TIERC = [[143, 191, 122], [90, 160, 255], [176, 112, 255], [255, 127, 192], [255, 140, 20]];
  // 寵物傷害倍率（實測調整）：主人強化多少，寵物的實力 P 就跟著放大多少；高階寵物約佔主人輸出 15～25%
  const TUNE = 1, BOSS_CAP = 0.04;
  const rr = Math.random, now = () => (S0 ? S0.t : 0), num = v => +v || 0;
  const warn = (w, e) => { try { console.warn('[petside] ' + w, e) } catch (x) { } };

  // ---------- 1) 派出的是誰 ----------
  let psRaw = null, psObj = null;
  function readPS() { let raw = null; try { raw = localStorage.getItem('pet_save') } catch (e) { } if (raw === psRaw) return psObj; psRaw = raw; psObj = null; try { const o = JSON.parse(raw || 'null'); if (o && typeof o === 'object') psObj = o } catch (e) { } return psObj }
  const allOf = S => [].concat(Array.isArray(S && S.pets) ? S.pets : [], Array.isArray(S && S.babies) ? S.babies : []).filter(Boolean);
  const dayKey = t => Math.floor((t + 3 * 3600e3) / 864e5);   // 每天 05:00（台灣）換日，同 pet_core
  const isOut = p => { const w = p.walk || p.away; return !!w && !(w.until && w.until < Date.now()) };
  const young = p => !!p.baby && p.bornDay != null && dayKey(Date.now()) - p.bornDay < 1;
  function deployOf() { const d = typeof SAVE !== 'undefined' && SAVE && SAVE.pet && SAVE.pet.deploy; return d && d.id != null && SPN[d.sp] ? d : null }
  function chosen() {
    const S = readPS(), L = allOf(S);
    if (L.length) { if (S.eq == null || S.eq === 'xishi') return null; const p = L.find(q => String(q.id) === String(S.eq)); return p && SPN[p.sp] && !isOut(p) && !young(p) ? { src: 'pet_save', pet: p } : null }
    const d = deployOf(); return d && !young(d) ? { src: 'deploy', pet: d } : null;
  }
  // 快照欄位（pet_sync_main.js 有同一份）
  const DK = ['id', 'name', 'sp', 'tier', 'lv', 'xp', 'star', 'q', 'look', 'baby', 'bornDay', 'sk', 'sub', 'heir', 'dir', 'tr', 'perm', 'ib', 'line', 'lineX', 'tal', 'sizeTag', 'size', 'coat', 'peak', 'rank'];
  const snapOf = p => { const o = {}; for (const k of DK) if (p[k] !== undefined) o[k] = p[k]; return o };
  const samePet = (a, b) => !!a && !!b && String(a.id) === String(b.id) && a.sp === b.sp && (a.tier || 0) === (b.tier || 0) && !!a.baby === !!b.baby;
  const ahead = (a, b) => (a.lv || 1) > (b.lv || 1) || ((a.lv || 1) === (b.lv || 1) && num(a.xp) > num(b.xp));
  // 把派出的寵物寫進主遊戲存檔（跟著 Google 雲端存檔走）；別台裝置練到更高等級就先收回來
  function syncDeploy() {
    try {
      if (!SAVE) return; const S = readPS(), L = allOf(S); if (!L.length) return;
      const p = S.eq === 'xishi' || S.eq == null ? null : L.find(q => String(q.id) === String(S.eq)), d = deployOf();
      if (p && samePet(p, d) && ahead(d, p)) writePet(p.id, q => { q.lv = d.lv; q.xp = d.xp; q.peak = Math.max(q.peak || 1, d.lv || 1) });
      const q = p && allOf(readPS()).find(x => String(x.id) === String(p.id)), nx = q ? snapOf(q) : { eq: 'xishi' };
      if (!q && !(SAVE.pet && SAVE.pet.deploy)) return;
      if (!SAVE.pet || typeof SAVE.pet !== 'object' || Array.isArray(SAVE.pet)) SAVE.pet = {};
      if (JSON.stringify(SAVE.pet.deploy) !== JSON.stringify(nx)) SAVE.pet.deploy = JSON.parse(JSON.stringify(nx));
    } catch (e) { warn('deploy', e) }
  }
  // 只改 pet_save 裡那一隻的欄位：寫之前重讀最新的存檔，其他內容原封不動
  function writePet(id, f) {
    let S = null; try { S = JSON.parse(localStorage.getItem('pet_save') || 'null') } catch (e) { } const p = allOf(S).find(q => String(q.id) === String(id)); if (!p) return null;
    f(p); try { localStorage.setItem('pet_save', JSON.stringify(S)) } catch (e) { warn('save', e); return null } return p;
  }
  if (typeof m2Save === 'function') window.m2Save = (o => function () { syncDeploy(); return o.apply(this, arguments) })(m2Save);

  // ---------- 2) 載入蜜糖之家的規則與圖（只有派出寵物才載） ----------
  let P = null, loading = null, failAt = 0;
  function mkImage() {   // 圖片路徑補上 pettest/
    const im = new Image(), D = Object.getOwnPropertyDescriptor(HTMLImageElement.prototype, 'src');
    Object.defineProperty(im, 'src', { configurable: true, get() { return D.get.call(im) }, set(v) { D.set.call(im, /^(data:|https?:)/.test(v) ? v : BASE + v) } }); return im;
  }
  function loadEngine() {
    if (P || loading || Date.now() - failAt < 15000) return loading;
    loading = (async () => {
      const src = await Promise.all(FILES.map(async f => { const r = await fetch(BASE + f + VQ, { cache: 'no-cache' }); if (!r.ok) throw new Error(f + ' ' + r.status); return r.text() }));
      const win = {}, mem = { getItem: k => { if (k === 'm2save' && SAVE) return JSON.stringify(SAVE); return null }, setItem() { }, removeItem() { } };
      const doc = { createElement: t => document.createElement(t), querySelector: () => null, querySelectorAll: () => [], getElementById: () => null, addEventListener() { } };
      function FakeImage() { return mkImage() }
      src.forEach((t, i) => { try { new Function('window', 'localStorage', 'document', 'Image', 'addEventListener', 'setInterval', t)(win, mem, doc, FakeImage, () => { }, () => 0) } catch (e) { if (!/update_1111/.test(FILES[i])) throw e; warn(FILES[i], e) } });
      const K = win.PET; if (!K || !K.art || !K.petAtkOf) throw new Error('PET 沒有載入');
      K.S = K.newState(); await K.art.load(); K.startAll = 1; P = K;
    })().then(() => { loading = null; refresh(true) }, e => { loading = null; failAt = Date.now(); warn('load', e) });
    return loading;
  }

  // ---------- 3) 出戰資料（＝ pet_arena.js petInfo） ----------
  let PI = null, piSig = '';
  function build(p) {
    const b = JSON.parse(JSON.stringify(p)); if (!b.sk) b.sk = []; b.tier = Math.max(0, Math.min(4, b.tier | 0)); b.lv = b.lv || 1; if (b.q != null) b.q = Math.max(0, Math.min(3, b.q | 0));
    P.S = P.newState(); (b.baby ? P.S.babies : P.S.pets).push(b); P.migrate(P.S);
    const C = P.CFG, ow = {}, ab = {}, o = P.abOwner(b), q = P.abPet(b); for (const k in o) ow[k] = o[k].v; for (const k in q) ab[k] = q[k].v;
    const sk = P.fightSk(b), hy = P.HYB && P.HYB[b.sp], uses = [].concat(...sk.map(n => (P.SK[n] && P.SK[n].use || []).map(u => u[0])));
    const r = { id: p.id, b, sp: b.sp, hyb: hy ? (hy.hyb || hy.recipe) : null, tier: b.tier, lv: b.lv, sk, uses, ow, ab, sz: P.size(b), P: Math.max(1100, num(P.petAtkOf(b))), star: b.star || 0, name: P.label(b), art: P.artTier(b), cap: P.lvCapOf(b),
      sub: (b.sub || []).map(x => b.star === 2 ? [x[0], Math.round(x[1] * C.shinyMul * 10) / 10] : x) };
    for (const a of ['idle', 'run', 'walk', 'attack', 'cast', 'happy', 'hurt']) P.art.ensurePet(b.sp, r.art, a);
    P.art.photoInfo(b.sp, r.art); return r;
  }
  function refresh(force) {
    if (!SAVE) return; const c = chosen();
    if (!c) { if (PI) { PI = null; piSig = ''; reCalc() } return }
    if (!P) { loadEngine(); return }
    const sig = JSON.stringify(snapOf(c.pet)); if (!force && sig === piSig) return;
    try { const n = build(c.pet), same = PI && String(PI.id) === String(n.id); PI = n; piSig = sig; por = null; bbx = null; if (!same) A = null; reCalc() } catch (e) { warn('build', e); PI = null; piSig = sig }
  }
  function reCalc() { try { hsAt = -9; unitAt = -9; applyHp(); if (SAVE && typeof calcGS === 'function') calcGS() } catch (e) { warn('calc', e) } }
  setInterval(() => { try { refresh() } catch (e) { warn('refresh', e) } }, 1500);
  const ready = () => !!(PI && P && P.art.frame(PI.sp, PI.art, 'idle', 0, PI.star === 2));
  const playing = () => typeof mode !== 'undefined' && mode === 'play' && !!S0;
  const on = () => !!PI && playing();

  // ---------- 4) 一場戰鬥的狀態 ----------
  let A = null;
  function arena() { if (!A || A.s !== S0) { flushXp(); A = { s: S0, cd: {}, used: {}, buf: {}, pr: [], zones: [], dots: [], txt: [], dmg: 0, crit: 0, castU: -9, hurtU: -9, rageU: -9, scaleU: -9, giantU: -9, stompT: 0, extra: 0, bento: 0, xp: 0, kills: 0 } } return A }
  const has = n => !!PI && (PI.sk.includes(n) || PI.uses.includes(n));
  const spm = sp => !PI ? 0 : PI.sp === sp ? 1 : PI.hyb && PI.hyb.includes(sp) ? 0.6 : 0;   // 混血：原物種固有效果 60%
  const st = m => m.__ps || (m.__ps = {});
  const isBoss = m => m.kind === 'boss' || !!m.tbBoss || !!(S0.boss && S0.boss.m === m) || (typeof BIGK !== 'undefined' && !!BIGK[m.kind]);
  const alive = m => !!m && !m.gone && !m.dying && m.hp > 0 && !(m.kind === 'boss' && bossShielded());
  const seen = m => alive(m) && Math.abs(m.x - S0.cam - 640) < 620;
  const dist = (a, b) => Math.hypot(a.x - b.x, (a.y - b.y) * 2);
  const inR = (o, r, f) => S0.mobs.filter(m => seen(m) && dist(m, o) < r && (!f || f(m)));
  function near(o, r, f) { let b = null, bd = r || 760; for (const m of S0.mobs) { if (!seen(m) || (f && !f(m))) continue; const d = dist(m, o); if (d < bd) { bd = d; b = m } } return b }
  const fighting = () => S0.mobs.some(m => seen(m) && Math.abs(m.x - S0.P.x) < 640);
  const front = r => S0.mobs.filter(m => seen(m) && (m.x - S0.pet.x) * S0.P.face > -40 && Math.abs(m.x - S0.pet.x) < r && Math.abs(m.y - S0.pet.y) < 120);
  const ranged = m => m.kind === 'bow' || m.kind === 'king_archer';
  const small = m => !isBoss(m) && m.kind !== 'pillar' && !m.tbBug;
  const say = (x, y, s, c, big) => { const a = arena(); a.txt.push({ x, y, s, c: c || [255, 255, 255], t: now(), big }); if (a.txt.length > 12) a.txt.shift() };
  const poof = (x, y) => { try { puff(x, y, 9, [238, 238, 238], 34, 0.4, 3) } catch (e) { } };
  const clampX = x => { const s = S0, lo = s.lock ? s.cam + 60 : 40, hi = s.lock ? s.cam + W - 60 : WW - 40; return Math.max(lo, Math.min(hi, x)) };
  const push = (m, dx) => { m.x = clampX(m.x + dx) };
  const buff = (id, k, v, sec, name) => { arena().buf[id] = { k, v, u: now() + sec, name }; hsAt = -9 };

  // ---------- 5) 主人加成（＝ pet_arena.js heroStat；含固有技能、天性魔法、能力分享、應援） ----------
  let hsC = null, hsAt = -9; const HS0 = { atk: 0, crit: 0, cdmg: 0, dr: 0, dodge: 0, spd: 0, gold: 0, food: 0, exp: 0, pick: 0, skd: 0, combo: 0, chase: 0, loot: 0, shard: 0, hp: 0 };
  function staticStat() {
    const h = Object.assign({}, HS0); if (!PI) return h;
    for (const [k, v] of PI.sub) if (k in h) h[k] += +v || 0;
    const T = PI.tier, i = T - 2; if (i >= 0) { h.gold += [3, 4, 5][i] * spm('cat'); h.crit += [1.5, 2, 2.5][i] * spm('owl'); h.dodge += [1, 1.5, 2][i] * spm('rabbit'); h.chase += [2, 3, 4][i] * spm('retriever') }
    const w = PI.ow; for (const k of ['atk', 'spd', 'dr', 'exp', 'gold', 'hp']) h[k] += w[k] || 0;
    const ti = Math.max(1, T) - 1; if (has(64)) h.food += [3, 5, 7, 9][ti]; if (has(67)) h.gold += [4, 6, 8, 10][ti]; if (has(68)) h.spd += [2, 3, 4, 5][ti]; if (has(69)) h.exp += [3, 4, 6, 8][ti];
    if (has(24)) h.pick = 300; if (has(71)) h.pick += [60, 90, 120, 150][ti]; if (has(25)) h.food += 5.5; return h;
  }
  function hs() {
    if (!PI || !S0) return HS0; const t = S0.t; if (hsC && Math.abs(t - hsAt) < 0.1) return hsC; hsAt = t;
    const h = staticStat(), a = arena(); if (PI.tier >= 2 && S0.P.hp < HPMAX / 2) h.dr += [3, 4, 5][PI.tier - 2] * spm('bear');
    for (const k in a.buf) { const b = a.buf[k]; if (b.u < t) { delete a.buf[k]; continue } h[b.k] = (h[b.k] || 0) + b.v }
    h.dr = Math.min(60, h.dr); h.dodge = Math.min(25, h.dodge); h.food = Math.min(12, h.food); h.gold = Math.min(25, h.gold); return hsC = h;
  }
  // 主人現在的攻擊成長（跟同一位角色剛開局時比）：用蜜糖之家 P.RHERO 同一套公式，再加暴擊期望值
  let unitC = 1, unitAt = -9;
  function unit() {
    const t = performance.now() / 1000; if (t - unitAt < 1) return unitC; unitAt = t;
    try { const k = HEROK, a = P.RHERO.stats(k, SAVE).atk, z = P.RHERO.stats(k, null).atk, pc = Math.min(1, 0.32 + num(GS.crit)), z1 = 1 + 0.32 * 1.2; unitC = Math.max(1, Math.min(60, a / z * (1 + pc * (1.2 + num(GS.cdmg) * 2.2)) / z1 * (1 + num(GS.boss) * 0.5))) } catch (e) { unitC = 1 } return unitC;
  }
  // 關卡係數：關卡越後面怪物血量與主人技能都越大，寵物跟著放大（實測調整）
  const STK = [2, 2, 2.4, 2.8, 3.4, 4.4, 5.6, 6.2, 6.6, 7];
  const pw = () => PI.P * unit() * TUNE * (STK[RUN.st] || 3.2);

  // ---------- 6) 寵物傷害：一律走主遊戲 hitMob(…,'pet')，傷害數字、破盾、部位、DPS 都沿用原本流程 ----------
  let PD = null;
  function deal(m, d, nm, dot) {
    if (!alive(m)) return 0; const s = S0, n0 = s.dmg.length; let r = 0;
    if (isBoss(m) && m.hpmax) d = Math.min(d, m.hpmax * BOSS_CAP);
    const sv = dot ? [m.state, m.stun, m.vx, m.vh, m.wind, m.frz, m.moving] : null;
    PD = { v: d * (0.95 + rr() * 0.1), nm, dot }; try { r = hitMob(m, 'pet', { petside: 1 }) || 0 } finally { PD = null }
    for (let i = n0; i < s.dmg.length; i++) if (s.dmg[i].pet) { s.dmg[i].petName = nm; if (dot) s.dmg[i].petDot = 1 }
    if (sv && !m.dying && !m.gone) [m.state, m.stun, m.vx, m.vh, m.wind, m.frz, m.moving] = sv;
    const a = arena(); a.dmg += r; (a.by = a.by || {})[nm] = (a.by[nm] || 0) + r; a.max = Math.max(a.max || 0, r); return r;
  }
  function ph(m, mul, nm) {
    if (!alive(m)) return 0; const a = arena(), t = now(); let d = pw() * mul;
    if (has(23) && rr() < 0.2) d *= 1.5; if (a.rageU > t) d *= 1 + (PI.tier >= 3 ? 0.2 : 0.15); if (a.scaleU > t) d *= 1.3;
    if (m.__ps && m.__ps.vulnU > t) d *= 1 + m.__ps.vuln; return deal(m, d, nm);
  }
  function dot(m, tot, nm, col, max) { if (!alive(m)) return; const a = arena(), L = a.dots.filter(d => d.m === m && d.nm === nm); if (max ? L.length >= max : L.length) { L[0].n = 5; L[0].v = tot / 5; return } a.dots.push({ m, nm, col, n: 5, next: now() + 1, v: tot / 5 }) }
  window.m2Dmg = (o => function (v, m, mv, crit) {
    const r = o.apply(this, arguments); if (typeof r !== 'number' || !PI || !S0) return r;
    if (mv === 'pet') return PD ? Math.max(1, Math.round(PD.v * (v > 0 ? r / v : 1))) : r;
    if (!on()) return r; const h = hs(), s = m && m.__ps, t = S0.t; let k = 1 + h.atk / 100;
    if (h.skd && !/^(sw2?|up|b\d|shot\d*|atk\d*)$/.test(mv || '')) k *= 1 + h.skd / 100;
    if (h.combo) { const c = comboBonus(S0.combo); if (c) k *= (100 + c + h.combo) / (100 + c) }
    if (crit && h.cdmg) k *= (1 + num(GS.cdmg) + h.cdmg / 100) / (1 + num(GS.cdmg));
    if (s) { if (s.vulnU > t) k *= 1 + s.vuln; if (s.mark) { k *= 1 + s.mark; s.mark = 0 } if (s.floatU > t) { k *= 1.6; s.floatU = 0; s.ccU = 0; say(m.x, m.y - 150, '啵！', [180, 220, 255]) } if (s.cc === 'sleep' && s.ccU > t) k *= 1.2 }
    return Math.round(r * k);
  })(window.m2Dmg);
  if (typeof m2Crit === 'function') window.m2Crit = (o => function (m) { return o.apply(this, arguments) + (on() ? hs().crit / 100 : 0) })(window.m2Crit);
  if (typeof m2Zj === 'function') window.m2Zj = (o => function () { return o.apply(this, arguments) + (on() ? hs().chase / 100 : 0) })(window.m2Zj);
  window.hitMob = (o => function (m, mv, ctx) {
    if (!on() || !m) return o.apply(this, arguments);
    const pet = mv === 'pet', basic = pet && !PD, s = m.__ps, hp0 = m.hp, n0 = S0.dmg.length;
    if (basic) {   // 主遊戲寵物每 4 秒一發的普攻：換成這隻寵物的威力
      const t = now(), a = arena(); let d = pw(); if (has(23) && rr() < 0.2) d *= 1.5; if (a.rageU > t) d *= PI.tier >= 3 ? 1.2 : 1.15; if (a.scaleU > t) d *= 1.3; if (s && s.vulnU > t) d *= 1 + s.vuln;
      const r = deal(m, d, '普攻'); a.basic = (a.basic || 0) + 1; if (PI.tier >= 2 && spm('fox')) dot(m, pw() * [0, 0, 0.2, 0.25, 0.3][PI.tier] * spm('fox'), '狐火', [255, 132, 68]); return r;
    }
    if (s && s.poly && !isBoss(m) && m.hp > 1) m.hp = 1;   // 變成小動物：打 1 下就倒
    const r = o.apply(this, arguments);
    try {
      if (s && !(PD && PD.dot)) { if (s.cc === 'sleep' && s.ccU > now()) { s.ccU = 0; say(m.x, m.y - 150, '醒了', [205, 205, 205]) } }
      if (!pet) for (let i = n0; i < S0.dmg.length; i++) if (S0.dmg[i].crit && !S0.dmg[i].hurt) st(m).lastCrit = now();
      if (r > 0 && s && s.bond && s.bondU > now() && !(PD && PD.link)) { const q = s.bond; if (alive(q)) { const k = PD; setTimeout0(0.02, () => deal(q, r * 0.3, '毛線分傷', 1)); PD = k } }
    } catch (e) { warn('hit', e) } return r;
  })(window.hitMob);

  // ---------- 7) 受傷：減傷、閃避、護盾、起來呀 ----------
  window.m2Hurt = (o => function (v, x) {
    if (!on()) return o.apply(this, arguments); const s = S0, p = s.P, t = s.t, a = arena(), h = hs();
    if (h.dodge && t >= (p.invU || 0) && rr() * 100 < h.dodge) { p.invU = t + 0.25; proc('閃避', [120, 200, 255], '閃'); return 0 }
    let k = 1 - h.dr / 100, src = null, bd = 260; for (const m of s.mobs) if (m.__ps && m.__ps.weakU > t && !m.gone) { const d = Math.abs(m.x - (x == null ? p.x : x)); if (isBoss(m) || d < bd) { src = m; bd = Math.min(bd, d) } } if (src) k *= 1 - src.__ps.weak;
    const dn0 = p.downU || 0; let r = o.call(this, Math.max(1, Math.round(v * k)), x); if (!(r > 0)) return r;
    if (Math.abs(s.pet.x - p.x) < 200) a.hurtU = t + 0.45;
    if (a.shield && a.shield.u > t) { const e = Math.min(a.shield.v, r); a.shield.v -= e; r -= e; if (a.shield.v <= 0) a.shield = null; say(p.x, p.y - 190, '泡泡吸收 ' + Math.round(e), [185, 220, 255]) }
    if (r >= HPMAX * 0.2 || (p.downU || 0) > dn0) heavy();
    if (r >= p.hp && has(31) && !a.used31) { a.used31 = 1; use(31); p.hp = Math.max(p.hp, Math.round(HPMAX * 0.25)); p.invU = t + 1.2; say(p.x, p.y - 210, '起來呀！', [255, 250, 200], 1); return 0 }
    return Math.round(r);
  })(window.m2Hurt);
  const use = n => { const a = arena(); a.used[n] = (a.used[n] || 0) + 1 };
  function heavy() {
    const a = arena(), t = now(), T3 = PI.tier >= 3, p = S0.P, go = (n, cd) => { if (!has(n) || (a.cd[n] || 0) > t) return false; a.cd[n] = t + cd; use(n); a.castU = t + 0.5; callName(n); return true };
    if (go(304, cdOf(304))) a.scaleU = t + 6; if (go(58, 15)) buff(58, 'dr', 4, T3 ? 5 : 4, '受傷−4%');
    if (go(59, 10)) heal(HPMAX * (T3 ? 0.03 : 0.02)); if (go(61, 15)) a.rageU = t + 6;
  }
  function heal(v) { const p = S0.P; if (p.dead) return; v = Math.round(Math.min(v, HPMAX - p.hp)); if (v > 0) { p.hp += v; S0.heals.push({ t: now(), v, tick: true }) } }

  // ---------- 8) 移速、掉寶、最大生命、金幣、經驗、自動撿 ----------
  window.calcGS = (o => function () { const r = o.apply(this, arguments); try { if (PI && GS) { const h = staticStat(); GS.ms = (GS.ms || 0) + h.spd / 100; if (GS.g25 && h.loot) GS.g25.drop = (GS.g25.drop || 0) + h.loot / 100 } } catch (e) { warn('gs', e) } return r })(window.calcGS);
  let HB = typeof HPMAX === 'number' ? HPMAX : 0;
  function applyHp() { if (!HB) return; const old = HPMAX, k = PI ? 1 + (PI.ow.hp || 0) / 100 : 1; HPMAX = Math.round(HB * k); HEAL_CAP = Math.round(HPMAX * 0.08); if (S0 && S0.P) { if (S0.P.hp === old || S0.P.hp > HPMAX) S0.P.hp = HPMAX } }
  if (typeof m22ApplyHero === 'function') window.m22ApplyHero = (o => function () { const r = o.apply(this, arguments); HB = HPMAX; applyHp(); return r })(window.m22ApplyHero);
  if (typeof enhHpSync === 'function') window.enhHpSync = (o => function () { if (!PI) { const r = o.apply(this, arguments); HB = HPMAX; return r } const p = S0 && S0.P, hp = p ? p.hp : 0, full = hp === HPMAX; HPMAX = HB; const r = o.apply(this, arguments); HB = HPMAX; if (p) p.hp = hp; applyHp(); if (p && full) p.hp = HPMAX; return r })(window.enhHpSync);
  if (typeof m2Gold === 'function') window.m2Gold = (o => function (a) { if (a > 0 && on()) { const g = hs().gold; if (g) a = Math.round(a * (1 + g / 100)) } return o.call(this, a) })(window.m2Gold);
  if (typeof m25Gain === 'function') window.m25Gain = (o => function (x, why) { if (x > 0 && PI) { const g = staticStat().exp; if (g) x = x * (1 + g / 100) } return o.call(this, x, why) })(window.m25Gain);
  window.stepLoot = (o => function (dt) {
    if (on()) try { const r = hs().pick, p = S0.P; if (r > 62 && !p.dead) for (const L of S0.loot) if (L.state === 'rest' && S0.t - L.t0 > 0.6 && Math.hypot(L.x - p.x, (L.gy - p.y) * 2) < r) { const k = Math.min(1, dt * 7); L.x += (p.x - L.x) * k; L.gy += (p.y - L.gy) * k; L.y = L.gy } } catch (e) { warn('loot', e) }
    return o.apply(this, arguments);
  })(window.stepLoot);
  const coin = (m, k) => lootPush('coin', m, { amt: Math.max(1, Math.round((38 + rr() * 58) * ((typeof DIF === 'function' && DIF().gold) || 1) * (k || 1))) });
  const food = (m, n) => { const a = arena(), c = P.CFG.petFoodCapFight; for (let i = 0; i < n && a.extra < c; i++) { a.extra++; lootPush('food', m) } };
  function onKill(m) {   // 任何方式打倒的怪都算（同蜜糖之家：全隊擊倒數）
    const a = arena(), s = m.__ps || {}, h = hs(), boss = isBoss(m); if (m.kind === 'pillar') return; a.kills++; xpK++;
    if (s.poly === 'mouse') { let n = P.CFG.ratBread[PI.tier] || 0; if (n % 1) n = Math.floor(n) + (rr() < n % 1 ? 1 : 0); food(m, n) } else if (s.poly === 'pig') { food(m, P.CFG.pigBread[PI.tier] || 2); coin(m, 1); coin(m, 1) } else if (h.food && rr() * 100 < h.food) lootPush('food', m);
    if (has(54) && s.lastCrit > now() - 0.6 && !boss && rr() < 0.2) { for (let i = 0; i < 6; i++) coin(m); use(54); say(m.x, m.y - 170, '招財大爆擊！', [255, 213, 74], 1) }
    if (has(302) && rr() < 0.03) { coin(m, 2); lootPush('food', m); say(S0.P.x, S0.P.y - 190, '四葉草 ×2', [130, 255, 130]) }
    if ((m.str || boss) && spm('raccoon') && PI.tier >= 2 && rr() * 100 < [10, 15, 20][PI.tier - 2] * spm('raccoon')) { coin(m); coin(m) }
    const sh = (m.str || boss ? h.shard : 0) + (m.str && has(66) ? [3, 4, 5, 6][Math.max(1, PI.tier) - 1] : 0); if (sh && rr() * 100 < sh) { SAVE.shards = (SAVE.shards | 0) + 1; S0.log.push([S0.t, 'exp', '寵物幫忙找到 刻印碎片 ×1']) }
  }

  // ---------- 9) 經驗值寫回蜜糖之家（pet_core.js／pet_p51.js 同一條升級規則） ----------
  let xpK = 0, xpAt = 0;
  function gain(p, k) {
    const C = P.CFG, cap = P.lvCapOf(p); if (!p.lv) p.lv = 1; const lv0 = p.lv, g = Math.round(k * C.xpPerKill * (p.baby ? 1 : C.adult.xpMul)); p.xp = num(p.xp) + g;
    while (p.xp >= C.xpNeed * p.lv && p.lv < cap) { p.xp -= C.xpNeed * p.lv; p.lv++ } if (p.lv >= cap) p.xp = 0; p.peak = Math.max(p.peak || 1, p.lv); return p.lv > lv0 ? p.lv : 0;
  }
  function flushXp() {
    if (!xpK || !PI || !P) return; const k = xpK, c = chosen(); xpK = 0; xpAt = performance.now(); if (!c || String(c.pet.id) !== String(PI.id)) return; let up = 0;
    try { if (c.src === 'pet_save') writePet(PI.id, p => { up = gain(p, k) }); else up = gain(c.pet, k); syncDeploy(); if (A) A.xp += k * P.CFG.xpPerKill; if (up) { const n = PI.name; refresh(); if (playing()) say(S0.pet.x, S0.pet.y - 130, 'LEVEL UP', [255, 230, 120], 1); try { m21Toast('🐾 ' + n + ' 升到 Lv.' + up) } catch (e) { } } } catch (e) { warn('xp', e) }
  }
  addEventListener('pagehide', () => { try { flushXp(); if (SAVE) m2Save() } catch (e) { } }, true);
  setInterval(() => { if (xpK && (!playing() || performance.now() - xpAt > 4000)) flushXp() }, 1000);
  if (typeof m2Clear === 'function') window.m2Clear = (o => function () { flushXp(); return o.apply(this, arguments) })(window.m2Clear);

  // ---------- 10) 技能表（＝ pet_arena.js SKILL；k＝進化／混合技能的威力倍率） ----------
  const ELC = [0, [255, 130, 50], [140, 205, 255], [255, 240, 90], [255, 95, 95], [150, 255, 95], [170, 120, 230], [255, 250, 200]], ELN = ['', '灼傷', '寒冰', '觸電', '出血', '中毒', '陰影', '聖光'];
  const cc = (m, sec, k) => { if (!small(m)) return; const s = st(m); s.ccU = Math.max(s.ccU || 0, now() + sec); s.cc = k };
  const slow = (m, sec, v) => { m.slowU = Math.max(m.slowU || 0, now() + sec); m.slowK = 1 - v }, weak = (m, sec, v) => { const s = st(m); s.weakU = now() + sec; s.weak = v };
  const ELEM = (n, e, k) => {
    const nm = P.SK[n].name; if (n === 5) { ph(e, 0.4 * k, nm); dot(e, pw() * 0.4 * k, ELN[5], ELC[5], 3); return } ph(e, 0.5 * k, nm);
    if (n <= 4) dot(e, pw() * [0, 0.9, 0.6, 0.6, 0.9][n] * k, ELN[n], ELC[n]);
    if (n === 2) slow(e, 2, isBoss(e) ? 0.1 : 0.2); if (n === 6) isBoss(e) ? weak(e, 3, 0.03) : cc(e, 0.8, 'fear'); if (n === 7) { st(e).mark = 0.15; say(e.x, e.y - 160, '審判', [255, 255, 235]) }
  };
  function shoot(e, col, f, o) { arena().pr.push(Object.assign({ x: S0.pet.x + 34 * S0.pet.face, y: S0.pet.y - 46, m: e, sp: 720, col, f, u: now() + 2, tr: [] }, o || {})) }
  let bossCtrlU = 0, bossS = null; const bossCtrl = () => { if (bossS !== S0) { bossS = S0; bossCtrlU = 0 } if (bossCtrlU > now()) return false; bossCtrlU = now() + P.CFG.bossCtrlShare; return true };
  function poly(m, skin) {
    if (isBoss(m)) { if (!bossCtrl()) return; weak(m, 5, 0.05); poof(m.x, m.y - 80); say(m.x, m.y - 240, skin === 'pig' ? '王縮了一下（哼？）' : '王縮了一下（吱？）', [255, 240, 200]); const a = arena(); if (!a.bossFood) { a.bossFood = 1; food(m, 1) } return }
    if (!small(m)) return; const s = st(m); s.poly = skin; s.polyU = m.str ? now() + (skin === 'pig' ? 8 : 6) : Infinity; poof(m.x, m.y - 50); say(m.x, m.y - 120, skin === 'pig' ? '哼哼！' : '吱！', [255, 250, 210]);
    const L = S0.mobs.filter(x => alive(x) && x.__ps && x.__ps.poly); while (L.length > P.CFG.transformMax) unpoly(L.shift());
  }
  function unpoly(m) { const s = m.__ps; if (!s || !s.poly) return; s.poly = null; s.ccU = 0; poof(m.x, m.y - 50) }
  const boom = (c, x, y) => { S0.fx.push({ k: 'boom', x, y: y - 50, t0: now() }); poof(x, y - 40); inR({ x, y }, 170).forEach(m => { ph(m, (isBoss(m) ? 1 : 2) * c, '咕咕雞炸彈'); cc(m, 0.6, 'stun') }) };
  const pairOf = () => { const L = S0.mobs.filter(m => seen(m) && small(m) && !(m.__ps && m.__ps.bondU > now())); for (let i = 0; i < L.length; i++) for (let j = i + 1; j < L.length; j++) if (dist(L[i], L[j]) < 260) return [L[i], L[j]]; return null };
  const aid = (n, k, v, sec, nm) => ({ trig: fighting, run: (e, c) => buff(n, k, v * Math.max(1, c), sec, nm) });
  const pt = () => S0.pet, np = (r, f) => near(S0.pet, r, f), hx = () => S0.P;
  const SKILL = {
    8: { trig: () => np(440), run: (e, k) => { const p = pt(); poof(p.x, p.y - 20); p.x = e.x - 60 * (Math.sign(e.x - p.x) || 1); p.y = Math.max(YMIN, Math.min(YMAX + 12, e.y + 4)); ph(e, 0.8 * k, '突擊'); if (small(e)) push(e, 60 * (Math.sign(e.x - hx().x) || 1)) } },
    9: { trig: () => np(740), run: (e, k) => shoot(e, [200, 150, 255], m => ph(m, 1.3 * k, '魔力飛彈'), { big: 1 }) },
    10: { trig: () => np(740), run: (e, k) => inR(pt(), 740).slice(0, 3).forEach(m => { for (let i = 0; i < 3; i++) setTimeout0(0.05 + i * 0.15, () => { if (on() && alive(m)) shoot(m, [200, 150, 255], q => ph(q, 0.3 * k, '連結飛彈')) }) }) },
    11: aid(11, 'atk', 3, 8, '攻擊+3%'), 12: aid(12, 'skd', 4, 8, '技能+4%'), 13: aid(13, 'crit', 3, 8, '暴擊+3%'), 14: aid(14, 'cdmg', 8, 8, '暴傷+8%'), 15: aid(15, 'dr', 4, 8, '受傷−4%'), 16: aid(16, 'dodge', 3, 8, '閃避+3%'), 17: aid(17, 'chase', 3, 8, '追擊+3%'), 18: aid(18, 'combo', 5, 8, '連擊+5%'),
    19: { trig: fighting, run: () => energy() },
    20: { trig: () => np(520), run: e => { weak(e, 4, isBoss(e) ? 0.05 : 0.08); say(e.x, e.y - 160, '攻擊↓', [205, 160, 255]) } },
    21: { trig: () => np(520), run: e => { const s = st(e); s.vulnU = now() + 4; s.vuln = isBoss(e) ? 0.04 : 0.06; say(e.x, e.y - 160, '防禦↓', [205, 160, 255]) } },
    27: { trig: () => inR(pt(), 420, small).length >= 2, run: () => { inR(pt(), 420, small).forEach(m => { cc(m, 3, 'taunt') }); say(pt().x, pt().y - 130, '汪汪！來追我啊') } },
    29: { trig: () => fighting() && !arena().shield, run: () => shield(0.25, 6) },
    30: { trig: () => hx().hp <= HPMAX * 0.3 && !arena().used30, run: () => { arena().used30 = 1; arena().regen = { u: now() + 5, v: HPMAX * 0.2 * (PI.sp === 'shihtzu' ? 1.25 : 1) / 5, n: now() + 0.5 }; say(hx().x, hx().y - 200, '西施跑來放小泡泡！', [255, 250, 210]) }, once: 1 },
    32: { trig: () => np(420, m => !(m.__ps && m.__ps.poly)), run: () => { const m = inR(pt(), 420, x => !(x.__ps && x.__ps.poly) && x.kind !== 'pillar').sort((a, b) => b.hp - a.hp)[0]; if (m) poly(m, 'mouse') } },
    33: { trig: () => inR(pt(), 320).length >= 2 || (hx().hp < HPMAX / 2 && np(320)), run: () => { const e = np(420); if (!e) return; arena().zones.push({ k: 'glue', x: e.x, y: e.y, r: 150, u: now() + 4 }); inR(e, 150).forEach(m => { if (isBoss(m)) { if (bossCtrl()) slow(m, 1.5, 0.4) } else { cc(m, m.str ? 1.5 : 3, 'glue'); if (m.str) slow(m, 3.5, 0.3) } }) } },
    34: { trig: () => front(280).length >= 2, run: () => { front(280).forEach(m => { if (isBoss(m)) { if (bossCtrl()) weak(m, 3, 0.03) } else cc(m, m.str ? 1.2 : 2.5, 'dance') }); say(pt().x, pt().y - 130, '♪ 一起跳舞吧 ♪', [255, 205, 150]) } },
    35: { trig: () => S0.mobs.some(m => seen(m) && small(m) && ranged(m)), run: () => { const m = S0.mobs.filter(x => seen(x) && small(x) && ranged(x)).sort((a, b) => Math.abs(b.x - hx().x) - Math.abs(a.x - hx().x))[0]; if (!m) return; const p = pt(), x = p.x, y = p.y; p.x = m.x; p.y = m.y; m.x = clampX(hx().x + 90 * hx().face); m.y = hx().y; cc(m, 0.8, 'stun'); poof(x, y - 20); poof(m.x, m.y - 40) } },
    36: { trig: fighting, run: () => { for (let i = 0; i < 3; i++) arena().zones.push({ k: 'banana', x: pt().x + hx().face * (100 + i * 70), y: pt().y - 10 + (rr() * 50 - 25), r: 44, u: now() + 6 }) } },
    37: { trig: () => np(420, m => !(m.__ps && m.__ps.shaken)), run: e => { const a = arena(); if (isBoss(e)) { if ((a.boss37 || 0) >= 4) return; a.boss37 = (a.boss37 || 0) + 1; coin(e, 2); return } st(e).shaken = 1; coin(e, 0.6); if (rr() < 0.25) food(e, 1); say(e.x, e.y - 150, '抖抖！', [255, 250, 210]) } },
    38: { trig: pairOf, run: () => { const q = pairOf(); if (!q) return; const [a, b] = q, u = now() + 5; st(a).bond = b; st(b).bond = a; st(a).bondU = st(b).bondU = u; slow(a, 5, 0.5); slow(b, 5, 0.5) } },
    39: { trig: () => np(470), run: e => { if (isBoss(e)) { if (bossCtrl()) weak(e, 3, 0.04) } else weak(e, 6, e.str ? 0.15 : 0.3); say(e.x, e.y - 160, '縮小！', [160, 230, 255]) } },
    40: { trig: () => front(340).length >= 3, run: () => front(340).forEach(m => { if (isBoss(m)) { if (bossCtrl()) weak(m, 3, 0.03) } else cc(m, m.str ? 2 : 4, 'sleep') }) },
    42: { trig: () => inR(hx(), 170).length >= 3 || (inR(hx(), 270).length >= 2 && rr() < 0.02), run: () => { S0.mobs.forEach(m => { if (!seen(m) || !small(m)) return; push(m, (Math.sign(m.x - hx().x) || 1) * (m.str ? 100 : 220)); cc(m, 1, 'spin') }); say(pt().x, pt().y - 130, '超大聲汪！', null, 1); shake(5, 0.2) } },
    43: { trig: () => hx().hp < HPMAX * 0.4 && inR(hx(), 320).length >= 3, run: () => { hx().invU = Math.max(hx().invU || 0, now() + 1.5); say(hx().x, hx().y - 200, '躲貓貓', [255, 205, 150]) } },
    44: { trig: () => np(470, m => !(m.__ps && m.__ps.poly)), run: () => { const m = inR(pt(), 470, x => !(x.__ps && x.__ps.poly) && x.kind !== 'pillar').sort((a, b) => b.hp - a.hp)[0]; if (m) poly(m, 'pig') } },
    45: { trig: () => np(470), run: () => { const m = inR(pt(), 470).sort((a, b) => (b.str ? 1 : 0) - (a.str ? 1 : 0))[0]; if (!m) return; if (isBoss(m)) { st(m).mark = 0.15; say(m.x, m.y - 240, '小泡泡', [185, 220, 255]); return } cc(m, 4, 'float'); st(m).floatU = now() + 4 } },
    46: { trig: () => S0.mobs.filter(seen).length >= 3, run: (e0, k) => { const e = np(520, m => small(m) && !m.str && !(m.__ps && m.__ps.poly)); if (!e) { const q = np(620); if (q) boom(k, q.x, q.y); return } st(e).poly = 'chick'; st(e).polyU = Infinity; poof(e.x, e.y - 40); setTimeout0(2, () => { if (!on() || !alive(e)) return; const g = S0.mobs.filter(m => seen(m) && m !== e).sort((a, b) => dist(a, e) - dist(b, e))[0]; if (g) { e.x = g.x; e.y = g.y } say(e.x, e.y - 130, '咕咕—碰！', [255, 205, 100], 1); boom(k, e.x, e.y) }) } },
    47: { trig: () => S0.mobs.filter(m => seen(m) && small(m)).length >= 3, run: () => { const x = clampX(hx().x + hx().face * 220), y = hx().y; arena().zones.push({ k: 'bone', x, y, r: 20, u: now() + 3 }); S0.mobs.forEach(m => { if (seen(m) && small(m)) { cc(m, 3, 'lure'); st(m).lure = [x, y] } }) } },
    48: { trig: () => np(470), run: e => { if (isBoss(e)) { weak(e, 4, 0.04); buff(48, 'atk', 3, 4, '攻擊+3%') } else if (e.str) buff(48, 'atk', 5, 8, '攻擊+5%'); else coin(e, 0.5); say(e.x, e.y - 160, '順手牽羊', null) } },
    49: { trig: () => np(520), run: (e, k) => { ph(e, 1.2 * k, '天降平底鍋'); cc(e, e.str ? 0.8 : 2, 'stun'); arena().zones.push({ k: 'pan', m: e, x: e.x, y: e.y, t: now(), u: now() + 0.6 }); say(e.x, e.y - 180, '噹！', null, 1) } },
    50: { trig: () => front(900).length >= 2, run: (e, k) => arena().pr.push({ snow: 1, x: pt().x, y: pt().y - 4, vx: 620 * hx().face, r: 24, k, ids: {}, u: now() + 2.2 }) },
    51: { trig: () => S0.mobs.filter(m => seen(m) && small(m)).length >= 4, run: () => { arena().giantU = now() + 6; arena().stompT = 0 } },
    52: { trig: () => arena().bento < 2, run: () => { if (rr() < 0.4) { arena().bento++; food(pt(), 1); say(hx().x, hx().y - 200, '加油便當！叼來麵包', [255, 250, 210]) } } },
    53: { trig: () => np(620), run: (e, k) => { const L = PI.sk.filter(n => n <= 7); for (let j = 0; j < 2; j++) L.forEach(n => { const m = np(620); if (m) shoot(m, ELC[n], q => ELEM(n, q, 0.4 * k)) }); if (!L.length) for (let j = 0; j < 2; j++) shoot(e, ELC[1], q => ph(q, 0.4 * k, '狐火分身')) } },
    55: { trig: () => hx().hp <= HPMAX / 2 && !arena().shield, run: () => shield(PI.tier >= 3 ? 0.15 : 0.1, 8) },
    56: { trig: fighting, run: () => buff(56, 'atk', PI.tier >= 3 ? 8 : 6, 5, '攻擊+' + (PI.tier >= 3 ? 8 : 6) + '%') },
    63: { trig: () => np(520), run: e => slow(e, 4, isBoss(e) ? 0.08 : PI.tier >= 3 ? 0.2 : 0.15) },
  };
  function shield(f, sec) { arena().shield = { v: HPMAX * f, u: now() + sec, max: HPMAX * f, d: sec }; say(hx().x, hx().y - 200, '守護泡泡', [185, 220, 255]); try { sfx('summon', 0.25) } catch (e) { } }
  function energy() { const p = S0.P; if (p.rh < RHMAX) p.rh++; say(p.x, p.y - 200, '絕招能量 +1', [255, 205, 100]) }
  function cdOf(n) { const s = P.SK[n]; let red = (has(22) ? 0.15 : 0) + num((PI.sub.find(x => x[0] === 'pcd') || [0, 0])[1]) / 100 + num(PI.ab.pcd) / 100; red = Math.min(0.3, red); return Math.max(1, num(s && s.cd) * (1 - red) * P.CFG.skillCdMul) }
  const partsOf = n => { const s = P.SK[n]; if (!s) return []; return s.use ? s.use.filter(u => u[0] <= 7 || SKILL[u[0]]) : n <= 7 || SKILL[n] ? [[n, 1]] : [] };
  const defOf = n => n <= 7 ? { trig: () => np(640), run: (e, k) => shoot(e, ELC[n], m => ELEM(n, m, k)) } : SKILL[n];
  function callName(n) { const s = P.SK[n]; if (s) say(S0.pet.x, S0.pet.y - 128, s.name, [255, 230, 160]) }
  function useSkills() {
    const a = arena(), t = now();
    for (const n of PI.sk) {
      const s = P.SK[n]; if (!s || (a.cd[n] || 0) > t) continue;
      if (n === 301) { if (!fighting() || a.echo) continue; a.echo = 1; a.cd[n] = t + cdOf(n); use(n); a.castU = t + 0.5; callName(n); continue }
      if (n >= 302 && n <= 304) continue; const L = partsOf(n); if (!L.length) continue; const tg = defOf(L[0][0]).trig(); if (!tg) continue;
      const e = tg && tg.hp != null ? tg : np(760), go = k => { for (const [b, mul] of L) { const D = defOf(b); if (D) try { const q = e && alive(e) ? e : np(760); if (q || !/^(8|9)$/.test(b)) D.run(q || S0.pet, mul * k) } catch (x) { warn('skill ' + b, x) } } };
      go(1); if (a.echo) { a.echo = 0; go(0.5); say(S0.pet.x, S0.pet.y - 150, '迴聲！', [180, 220, 255]) }
      a.cd[n] = L.some(u => SKILL[u[0]] && SKILL[u[0]].once) ? Infinity : t + cdOf(n); use(n); a.castU = t + 0.5; if (e && e.x != null) S0.pet.face = e.x >= S0.pet.x ? 1 : -1; callName(n); a.gap = t + 0.35; return;   // 一次放一招，隔 0.35 秒
    }
  }
  const skillable = n => partsOf(n).length > 0 && num(P.SK[n].cd) > 0 || n === 301;

  // ---------- 11) 每一格 ----------
  function petStep(dt) {
    const s = S0, p = s.pet, H = s.P, t = s.t, a = arena(), T = PI.tier;
    for (const m of s.mobs) if (m.dying && !m.__pk) { m.__pk = 1; onKill(m) }
    if (s.winT != null) a.win = 1;
    const act = !H.dead && !s.trans && !s.ritual && s.winT == null;
    // 控制狀態：凍住怪物 AI（主遊戲 m.frz），逃跑／被骨頭引誘的由這裡移動
    for (const m of s.mobs) {
      const q = m.__ps; if (!q || m.gone || m.dying) continue; if (q.poly && t > q.polyU) unpoly(m);
      if (!(q.ccU > t) && !q.poly) continue; if (m.state === 'air' || m.state === 'down') continue; m.wind = 0; m.moving = false; m.frz = Math.max(m.frz || 0, t + 0.06); if (m.state === 'stun') { m.state = 'walk'; m.vx = 0 }
      const go = (x, y, v) => { const dx = x - m.x, dy = y - m.y, d = Math.hypot(dx, dy); if (d > 4) { m.x = clampX(m.x + dx / d * Math.min(d, v * dt)); m.y += dy / d * Math.min(d, v * 0.6 * dt); m.moving = true; m.face = dx > 0 ? 1 : -1 } };
      if (q.poly) { if (!q.wt || t > q.wn) { q.wn = t + 0.8 + rr(); q.wt = [m.x + rr() * 300 - 150, YMIN + rr() * (YMAX - YMIN)] } go(q.wt[0], q.wt[1], 130) }
      else if (q.cc === 'fear') go(m.x + (Math.sign(m.x - H.x) || 1) * 100, m.y, 210); else if (q.cc === 'lure' && q.lure) go(q.lure[0] + (m.id % 5 - 2) * 14, q.lure[1], 200); else if (q.cc === 'taunt') go(p.x + (m.x < p.x ? -70 : 70), p.y - 6, 170);
    }
    // 腳程：寵物自己的移動速度
    if (!s.tbPF && !s.__stand) { const k = (PI.sz ? PI.sz.spd : 1) * (1 + num(PI.ab.pspd) / 100) - 1, tx = H.x - 118 * H.face; if (k > 0 && Math.abs(tx - p.x) > 30 && t - p.spit > 0.3) p.x += (tx - p.x) * Math.min(1, dt * 4 * k) }
    // 持續傷害
    for (const d of a.dots) if (t >= d.next) { d.next += 1; d.n--; if (alive(d.m)) deal(d.m, d.v * (d.m.__ps && d.m.__ps.vulnU > t ? 1 + d.m.__ps.vuln : 1), d.nm, 1); else d.n = 0 } a.dots = a.dots.filter(d => d.n > 0 && !d.m.gone);
    // 投射物
    for (const b of a.pr) {
      if (b.snow) { b.x += b.vx * dt; b.r = Math.min(48, b.r + 14 * dt); for (const m of s.mobs) if (seen(m) && !b.ids[m.id] && Math.abs(m.x - b.x) < b.r + 30 && Math.abs(m.y - b.y) < 60) { b.ids[m.id] = 1; ph(m, (isBoss(m) ? 0.6 : 1.8) * b.k, '滾滾雪球'); if (small(m)) push(m, Math.sign(b.vx) * 110) } continue }
      if (!alive(b.m)) { b.u = 0; continue } const tx = b.m.x, ty = b.m.y - (b.m.h || 0) - 66, dx = tx - b.x, dy = ty - b.y, d = Math.hypot(dx, dy); b.tr.unshift([b.x, b.y]); b.tr.length = Math.min(4, b.tr.length);
      if (d < 26) { b.u = 0; const m = b.m; puff(b.x, b.y, 8, b.col, 24, 0.3, 2); s.fx.push({ k: 'boom', x: b.x, y: b.y, t0: t }); b.f(m) } else { b.x += dx / d * Math.min(d, b.sp * dt); b.y += dy / d * Math.min(d, b.sp * dt) }
    }
    a.pr = a.pr.filter(b => b.u > t); a.txt = a.txt.filter(x => t - x.t < 1.1);
    for (const z of a.zones) { if (z.k !== 'banana' && z.k !== 'star') continue; for (const m of s.mobs) { if (!seen(m) || z.used || Math.hypot(m.x - z.x, (m.y - z.y) * 2) > z.r) continue; if (z.k === 'banana') { z.used = 1; if (small(m)) { cc(m, m.str ? 0.6 : 1.2, 'slip'); say(m.x, m.y - 150, '滑倒！', [255, 250, 210]) } } else if (!(m.slowU > t)) slow(m, 2, isBoss(m) ? 0.05 : 0.15) } } a.zones = a.zones.filter(z => z.u > t && !z.used);
    if (has(303) && Math.abs(p.v) > 40 && !(a.starT > t)) { a.starT = t + 0.35; a.zones.push({ k: 'star', x: p.x, y: p.y, r: 60, u: t + 2.5 }) }
    if (a.shield && a.shield.u < t) a.shield = null;
    if (a.regen) { if (a.regen.u < t || H.dead) a.regen = null; else if (t >= a.regen.n) { a.regen.n += 0.5; heal(a.regen.v / 2) } }
    if (!act) return;
    // 固有技能（紫以上）：西施小泡泡、狼嚎、究極的應援
    if (T >= 2) {
      const z = spm('shihtzu'); if (z && !s.shield && H.hp <= HPMAX / 2 && !(a.inhCd > t)) { a.inhCd = t + [40, 35, 30][T - 2]; a.regen = { u: t + 10, v: HPMAX * [0.3, 0.4, 0.5][T - 2] * z / 10, n: t + 0.5 }; a.castU = t + 0.5; say(p.x, p.y - 128, '小泡泡', [185, 220, 255], 1) }
      if (spm('wolf') && !(a.howl > t) && fighting()) { a.howl = t + 20; a.castU = t + 0.5; buff('howl', 'atk', [3, 4, 5][T - 2] * spm('wolf'), 6, '狼嚎 攻擊+' + Math.round([3, 4, 5][T - 2] * spm('wolf') * 10) / 10 + '%'); say(p.x, p.y - 128, '狼嚎', [255, 230, 160]) }
      if (spm('pomeranian') && !(a.cheer > t) && fighting()) { a.cheer = t + 30 / (1 + 0.15 * (T - 2)) / spm('pomeranian'); energy() }
    }
    if (has(25) && !(a.dig > t)) { if (a.dig && rr() < 0.15) { food(p, 1); say(p.x, p.y - 128, '挖到麵包！', [255, 250, 210]) } a.dig = t + 30 }
    if (a.giantU > t) { a.stompT -= dt; if (a.stompT <= 0) { a.stompT = 2; shake(5, 0.2); puff(p.x, p.y - 4, 12, [214, 170, 128], 90, 0.4, 4); inR(p, 280).forEach(m => { ph(m, 0.6, '巨大化踩地'); cc(m, 0.5, 'stun') }) } }
    if (!(a.gap > t)) useSkills();
  }
  window.stepPet = (o => function (dt) { const r = o.apply(this, arguments); if (on()) try { petStep(dt) } catch (e) { warn('step', e); (window.__err = window.__err || []).push('petside: ' + (e && e.message)) } return r })(window.stepPet);

  // ---------- 12) 畫面：場上小人、頭像圈、技能、狀態 ----------
  const SCL = 2;
  function actOf() { const s = S0, p = s.pet, a = arena(), t = s.t; return a.hurtU > t ? 'hurt' : a.castU > t ? 'cast' : t - p.spit > -0.08 && t - p.spit < 0.4 ? 'attack' : s.winT != null || (typeof mode !== 'undefined' && mode === 'result') ? 'happy' : Math.abs(p.v) > 140 ? 'run' : Math.abs(p.v) > 30 ? 'walk' : 'idle' }
  let lastAct = '', actT = 0;
  window.spr = (o => function (n, x, y, op) {
    if (typeof n === 'string' && n.startsWith('pet_') && PI && S0 && typeof mode !== 'undefined' && mode !== 'title' && mode !== 'map' && ready()) {
      const ac = actOf(), t = S0.t; if (ac !== lastAct) { lastAct = ac; actT = t } const a = arena(), sc = a.giantU > t ? SCL * 2 : SCL;
      P.art.draw(X, { sp: PI.sp, tier: PI.b.tier, look: PI.b.look, baby: PI.b.baby, star: PI.star }, x, y, { act: ac, t: Math.max(0, ac === 'idle' || ac === 'run' || ac === 'walk' ? t : t - actT), flip: S0.pet.face < 0, scale: sc, noShadow: 1 }); return;
    }
    return o.apply(this, arguments);
  })(window.spr);
  let por = null;
  function portrait() {
    if (!PI || !P) return null; if (por) return por; const D = 82, src = P.art.photoCv(PI.sp, PI.art, PI.star === 2, 92, {}); if (!src) return null;
    const c = document.createElement('canvas'); c.width = c.height = D; const x = c.getContext('2d'); x.imageSmoothingEnabled = false; x.beginPath(); x.arc(D / 2, D / 2, 39, 0, Math.PI * 2); x.clip(); x.fillStyle = '#2a2130'; x.fillRect(0, 0, D, D); x.drawImage(src, (D - 92) / 2, (D - 92) / 2); return por = c;
  }
  function pie(x, y, r, k, col) { circ(x, y, r, 'rgba(12,10,16,0.86)', rgb(k >= 1 ? col : [120, 110, 100]), 2); if (k >= 1) circ(x, y, r - 3, rgb(col)); else if (k > 0) { X.save(); X.fillStyle = rgb(col, 0.6); X.beginPath(); X.moveTo(x, y); X.arc(x, y, r - 3, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * k); X.fill(); X.restore() } }
  const skCol = n => { const b = (partsOf(n)[0] || [n])[0]; return b <= 7 ? ELC[b] : b <= 10 ? [200, 150, 255] : b <= 19 || b === 56 ? [255, 205, 90] : b === 29 || b === 30 || b === 55 ? [130, 215, 255] : [150, 230, 150] };
  function hudPet() {
    const a = arena(), t = S0.t, cx = 640, cy = 58, R = 44, col = TIERC[PI.tier] || TIERC[0];
    circ(cx, cy, R - 4, null, rgb(col), 2);
    if (a.castU > t) circ(cx, cy, R + 8, null, rgb([255, 236, 150], 0.5 + 0.4 * Math.sin(t * 24)), 3);
    if (a.shield) arc(cx, cy, R + 12, -90, -90 + 360 * Math.max(0, Math.min(1, a.shield.v / a.shield.max)), 'rgb(150,215,255)', 4);
    // 等級牌（邊框＝靈性顏色）
    rrect(cx - 34, cy + R - 17, cx + 30, cy + R + 3, 7, 'rgba(20,14,22,0.94)', rgb(col), 2); T('Lv.' + PI.lv + ' ' + TIERN[PI.tier], cx - 2, cy + R - 7, FN(12), col.map(v => Math.min(255, v + 60)), 2, [0, 0, 0], 'mm');
    // 技能冷卻點
    const L = PI.sk.filter(skillable).slice(0, 4); 
    L.forEach((n, i) => { const cd = cdOf(n), k = a.cd[n] === Infinity ? 0 : Math.max(0, Math.min(1, 1 - ((a.cd[n] || 0) - t) / cd)); pie(cx + 44 + i * 23, cy + R + 16, 9, k, skCol(n)) });
    const B = Object.values(a.buf).filter(b => b.u > t).slice(-2); if (a.shield) B.push({ name: '泡泡護盾' }); if (B.length) T('▲' + B.map(b => b.name).join('　▲'), cx + 34, cy + R + 35, FN(12), [255, 230, 160], 2, [0, 0, 0], 'lm');
  }
  const CCI = { stun: ['暈', [255, 236, 110]], sleep: ['Zz', [190, 210, 255]], dance: ['♪', [255, 190, 230]], glue: ['黏', [255, 150, 200]], float: ['泡', [180, 225, 255]], spin: ['轉', [235, 235, 235]], slip: ['滑', [255, 240, 120]], fear: ['怕', [190, 140, 240]], lure: ['骨', [255, 245, 220]], taunt: ['！', [255, 140, 110]] };
  function fxTop(cx0, shy) {
    const a = arena(), t = S0.t, U_ = x => Math.round(x - cx0);
    for (const m of S0.mobs) { const q = m.__ps; if (!q || m.gone || m.dying || isBoss(m)) continue; const y = Math.round(m.y - (m.h || 0) + shy - 138); if (q.ccU > t && CCI[q.cc] && !q.poly) { const c = CCI[q.cc]; T(c[0], U_(m.x), y + Math.round(Math.sin(t * 6) * 3), FS(17), c[1], 3, [30, 16, 26], 'mm') } else if (q.weakU > t || q.vulnU > t) T(q.vulnU > t ? '防↓' : '攻↓', U_(m.x), y, FS(14), [205, 170, 255], 3, [30, 16, 26], 'mm'); if (q.floatU > t) circ(U_(m.x), Math.round(m.y + shy - 62), 60, 'rgba(170,215,255,0.16)', 'rgba(210,238,255,0.8)', 2) }
    for (const b of a.pr) {
      if (b.snow) { const x = U_(b.x), y = Math.round(b.y + shy - b.r); circ(x, y, b.r, 'rgb(232,242,252)', 'rgb(70,90,120)', 3); circ(x - b.r * 0.3, y - b.r * 0.3, b.r * 0.35, 'rgb(255,255,255)'); continue }
      const r = b.big ? 9 : 7; for (let i = b.tr.length - 1; i >= 0; i--) circ(U_(b.tr[i][0]), Math.round(b.tr[i][1] + shy), Math.max(2, r - 2 - i * 1.4), rgb(b.col, 0.55 - i * 0.12)); circ(U_(b.x), Math.round(b.y + shy), r, rgb(b.col), rgb(b.col.map(v => v * 0.45)), 2); circ(U_(b.x) - 2, Math.round(b.y + shy) - 2, r * 0.42, 'rgb(255,255,245)');
    }
    for (const z of a.zones) if (z.k === 'pan') P.art.px(X, P.art.PAN, U_(z.m.x) - 20, Math.round(z.m.y - (z.m.h || 0) + shy - 130 - (z.u - t) * 100), 4);
    for (const x of a.txt) { const k = (t - x.t) / 1.1; T(x.s, U_(x.x), Math.round(x.y + shy - k * 34), FS(x.big ? 24 : 17), x.c, 3, [26, 16, 22], 'mm', 1 - k * k) }
  }
  function zonesGround(cx0, shy) {
    if (!A || A.s !== S0) return; const t = S0.t; X.save(); X.imageSmoothingEnabled = false;
    for (const z of A.zones) { const x = Math.round(z.x - cx0), y = Math.round(z.y + shy); if (z.k === 'star') { X.fillStyle = 'rgba(255,236,140,' + (0.25 + 0.5 * Math.max(0, (z.u - t) / 2.5)).toFixed(2) + ')'; for (let i = 0; i < 4; i++) X.fillRect(x - 18 + i * 11, y - 4 - (i % 2) * 7, 4, 4) } else if (z.k === 'glue') { X.fillStyle = 'rgba(255,140,190,.5)'; X.beginPath(); X.ellipse(x, y, z.r, z.r * 0.35, 0, 0, 7); X.fill() } else if (z.k === 'banana') P.art.px(X, P.art.BANANA, x - 12, y - 16, 3); else if (z.k === 'bone') P.art.px(X, P.art.BONE, x - 12, y - 14, 3) }
    X.restore();
  }
  window.drawTele = (o => function (cx0, shy) { if (on()) try { zonesGround(cx0, shy) } catch (e) { warn('zone', e) } return o.apply(this, arguments) })(window.drawTele);
  // 變成老鼠／小豬／小雞：用蜜糖之家的小動物圖
  window.peacaDraw = (o => function (m, ents, SX, shy, t) {
    const q = m && m.__ps; if (q && q.poly && !m.gone && P && !isBoss(m)) { const rows = q.poly === 'pig' ? P.art.PIG : q.poly === 'chick' ? P.art.CHICK : P.art.MOUSE, k = 5; ents.push([m.y, () => { X.save(); X.imageSmoothingEnabled = false; X.translate(Math.round(SX(m.x)), Math.round(m.y - (m.h || 0) + shy)); if (m.dying) X.globalAlpha = 0.5; if (m.face < 0) X.scale(-1, 1); P.art.px(X, rows, -rows[0].length * k / 2, -rows.length * k + (Math.floor(t / 0.16) % 2 && m.moving ? -3 : 0), k); X.restore() }]); try { shadowE(SX(m.x), m.y + shy, 26) } catch (e) { } return true }
    return o ? o.apply(this, arguments) : false;
  })(window.peacaDraw);
  window.drawHUD = (o => function (cx0, shy) {
    if (!on() || !ready()) return o.apply(this, arguments); const pp = portrait(), old = IMG.peth; let r; try { fxTop(cx0, shy) } catch (e) { warn('fx', e) }
    try { if (pp) IMG.peth = pp; r = o.apply(this, arguments) } finally { IMG.peth = old } try { hudPet() } catch (e) { warn('hud', e) } return r;
  })(window.drawHUD);

  // ---------- 13) 給掌機面板（_nds.js）用 ----------
  let bbx = null;
  function mini(ctx, W0, H0, hop, bob) {
    if (!PI) return false; const ac = hop > 0 ? 'happy' : 'idle', t = performance.now() / 1000, A_ = P.art, fr = A_.frame(PI.sp, PI.art, ac, Math.floor(t * A_.fps(PI.sp, ac)), PI.star === 2); if (!fr) return false;
    if (!bbx) { const d = fr.getContext('2d').getImageData(0, 0, fr.width, fr.height).data; let a = fr.width, b = 0, c = fr.height; for (let y = 0; y < fr.height; y++) for (let x = 0; x < fr.width; x++) if (d[(y * fr.width + x) * 4 + 3] > 40) { a = Math.min(a, x); b = Math.max(b, x); c = Math.min(c, y) } bbx = [a, b, c] }
    const g = A_.meta(PI.sp).ground_y, k = Math.min(2, (W0 - 4) / (bbx[1] - bbx[0] + 1), (H0 - 16) / (g - bbx[2])), mx = (bbx[0] + bbx[1] + 1) / 2; ctx.drawImage(fr, Math.round(W0 / 2 - mx * k), Math.round(H0 - 14 - g * k - hop), Math.round(fr.width * k), Math.round(fr.height * k)); return true;
  }
  function nameText() { const c = chosen(); if (!c) return null; const p = c.pet, t = p.tier || 0; return (p.name || SPN[p.sp]) + (p.baby ? '寶寶' : '') + '　Lv.' + (p.lv || 1) + '・' + TIERN[t] }
  window.PETSIDE = { nameText, isDog: () => { const c = chosen(); return c ? DOGS.has(c.pet.sp) : true }, mini, active: () => !!PI, ready, refresh, chosen, flushXp,
    state: () => PI && { stK: STK[RUN.st], id: PI.id, sp: PI.sp, name: PI.name, tier: PI.tier, lv: PI.lv, P: Math.round(PI.P), unit: +unit().toFixed(3), power: Math.round(pw()), sk: PI.sk, cds: PI.sk.map(cdOf), stat: Object.assign({}, S0 ? hs() : staticStat()), used: A && Object.assign({}, A.used), basic: A && A.basic, dmg: A && Math.round(A.dmg), by: A && A.by, max: A && A.max, kills: A && A.kills, xp: A && A.xp, buffs: A && Object.values(A.buf).map(b => b.name), hpmax: HPMAX, ready: ready() },
    cast: n => { if (!on() || !P.SK[n]) return false; const L = partsOf(n), e = np(1200); L.forEach(([b, k]) => defOf(b).run(e || S0.pet, k)); return L.length } };
  if (typeof LOCALDEV !== 'undefined' && !LOCALDEV) delete window.PETSIDE.cast;
  addEventListener('storage', e => { if (e.key === 'pet_save') { psRaw = null; refresh() } });
  addEventListener('message', e => { if (e.origin === location.origin && e.data && e.data.erinnHoney === 'close') setTimeout(() => { psRaw = null; refresh(); try { m2Save() } catch (x) { } }, 60) });
})();
