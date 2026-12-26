// ===== T-118：NDS模式（全裝置掌機雙螢幕多模組 ＋ 標準裝置整合介面 ＋ 解鎖條件）=====
'use strict';
(function () {
  if (window.__nds) return;

  const LS_KEY = 'erinn_nds';
  const DPS_IDLE_MS = 3000; // 3 秒防稀釋門檻
  const STONE_PRICE = 3500; // 旅店小舖「測傷魔石」價格

  const THEMES = [
    {
      id: 'game',
      name: '符合遊戲風格',
      shortName: '遊戲原風',
      desc: '苦達小遊戲原味深木石紋與古銅金邊框',
      unlockText: '免費預設',
      price: 0,
      shell: 'linear-gradient(180deg,#3f2a18 0%,#2b1c10 42%,#1f130a 84%,#150c06 100%)',
      shellBorder: '#d6ac54',
      shellHighlight: '#ffe8a8',
      hinge: 'linear-gradient(180deg,#52361d 0%,#352110 55%,#221409 100%)',
      bezel: '#140d08',
      accent: '#ffe28a',
      tabBg: '#2e1e11',
      tabOn: '#6b421c',
      titleCol: '#fff2cc',
      bagOuter: [214, 172, 84],
      bagInner: [138, 96, 46],
      bagFill: 'rgba(18,12,10,0.95)',
      bagCorner: [255, 232, 168],
      swatch: ['#3f2a18', '#d6ac54', '#150c06'],
    },
    {
      id: 'jpunk',
      name: '日式東方龐克風格',
      shortName: '東方龐克',
      desc: '朱紅漆器、金箔鉚釘與浮世波紋鳥居飾邊',
      unlockText: '到達第 6 關解鎖',
      price: 0,
      shell: 'linear-gradient(180deg,#7c141d 0%,#4f0c14 42%,#2e070c 85%,#1b0407 100%)',
      shellBorder: '#f0c050',
      shellHighlight: '#ffe79e',
      hinge: 'repeating-linear-gradient(90deg,#3a0a10 0px,#3a0a10 14px,#59121a 14px,#59121a 28px)',
      bezel: '#18080b',
      accent: '#ffd05c',
      tabBg: '#3b0c12',
      tabOn: '#8a1b24',
      titleCol: '#ffe8a3',
      bagOuter: [240, 192, 80],
      bagInner: [176, 36, 48],
      bagFill: 'rgba(28,8,12,0.95)',
      bagCorner: [255, 224, 130],
      swatch: ['#7c141d', '#f0c050', '#1b0407'],
    },
    {
      id: 'cyber',
      name: '賽博龐克科技風格',
      shortName: '賽博科技',
      desc: '黑曜機甲、霓虹青與洋紅切角掃描光暈',
      unlockText: '擊敗首領／通關任一關卡，或旅店小舖 4,000 金幣購買',
      price: 4000,
      shell: 'linear-gradient(180deg,#111933 0%,#0b1024 45%,#070a17 88%,#04060f 100%)',
      shellBorder: '#00f0ff',
      shellHighlight: '#ff2a85',
      hinge: 'linear-gradient(90deg,#081529 0%,#142648 48%,#2b0f2c 100%)',
      bezel: '#060a14',
      accent: '#00f0ff',
      tabBg: '#101c38',
      tabOn: '#153a5c',
      titleCol: '#99f8ff',
      bagOuter: [0, 240, 255],
      bagInner: [255, 42, 133],
      bagFill: 'rgba(7,11,22,0.96)',
      bagCorner: [255, 90, 165],
      swatch: ['#0b1024', '#00f0ff', '#ff2a85'],
    },
    {
      id: 'petcute',
      name: '寵物可愛風格',
      shortName: '寵物可愛',
      desc: '暖奶油粉彩、薰衣草滾邊與像素肉球愛心',
      unlockText: '解鎖寵物互動即可使用',
      price: 0,
      shell: 'linear-gradient(180deg,#fff2e2 0%,#ffdbe8 46%,#e8dcff 100%)',
      shellBorder: '#ff8fb3',
      shellHighlight: '#ffffff',
      hinge: 'linear-gradient(90deg,#ff9ebc 0%,#f7b7d2 50%,#c8a8ff 100%)',
      bezel: '#2a1b24',
      accent: '#ff9ec4',
      tabBg: '#5e354a',
      tabOn: '#a64d79',
      titleCol: '#4a1d32',
      bagOuter: [255, 148, 184],
      bagInner: [200, 168, 255],
      bagFill: 'rgba(38,24,32,0.95)',
      bagCorner: [255, 232, 240],
      swatch: ['#fff2e2', '#ff8fb3', '#c8a8ff'],
    },
    {
      id: 'kudas',
      name: '苦達斯主題性感風格',
      shortName: '苦達斯主題',
      desc: '暗紅絲絨黑金魅惑邊框，融入苦達斯角色立繪徽章',
      unlockText: '到達第 8 關，或旅店小舖 5,000 金幣購買',
      price: 5000,
      shell: 'linear-gradient(180deg,#3d0b1e 0%,#260713 44%,#17040c 82%,#0e0207 100%)',
      shellBorder: '#f0c46c',
      shellHighlight: '#ff4d79',
      hinge: 'linear-gradient(90deg,#240611 0%,#5e102b 52%,#260713 100%)',
      bezel: '#15060c',
      accent: '#ff6b93',
      tabBg: '#360c1c',
      tabOn: '#7a183b',
      titleCol: '#ffd89c',
      bagOuter: [240, 196, 108],
      bagInner: [224, 58, 102],
      bagFill: 'rgba(22,7,13,0.96)',
      bagCorner: [255, 110, 148],
      swatch: ['#5e102b', '#f0c46c', '#15060c'],
    },
  ];
  const THEME_MAP = Object.fromEntries(THEMES.map(t => [t.id, t]));

  const MODS = [
    { id: 'log', icon: '📜', name: '戰報', full: '戰報／掉落紀錄' },
    { id: 'pet', icon: '🎙️', name: '夥伴播報', full: '寵物實況播報員' },
    { id: 'dps', icon: '⚔️', name: 'DPS', full: '即時 DPS 統計' },
    { id: 'theme', icon: '🎨', name: '外框', full: '外框／面板風格' },
  ];

  // ---------- 持久化狀態（相容舊存檔） ----------
  function defaultState() {
    return {
      on: false,
      tab: 'log',
      theme: 'game',
      dpsStone: false,
      boughtThemes: {},
      petBattled: false,
      petBond: { affection: 12, pets: 0, lastPetAt: 0 },
      dpsExp: false,
      bossKills: 0,
      annMute: false,
    };
  }

  function loadLS() {
    try {
      const o = JSON.parse(localStorage.getItem(LS_KEY) || 'null');
      return o && typeof o === 'object' ? o : null;
    } catch (e) { return null; }
  }

  function mergeState(base, patch) {
    if (!patch || typeof patch !== 'object') return base;
    if (typeof patch.on === 'boolean') base.on = patch.on;
    if (typeof patch.tab === 'string' && MODS.some(m => m.id === patch.tab)) base.tab = patch.tab;
    if (typeof patch.theme === 'string' && THEME_MAP[patch.theme]) base.theme = patch.theme;
    if (patch.dpsStone) base.dpsStone = true;
    if (patch.petBattled) base.petBattled = true;
    if (typeof patch.dpsExp === 'boolean') base.dpsExp = patch.dpsExp;
    if (typeof patch.annMute === 'boolean') base.annMute = patch.annMute;
    if (typeof patch.bossKills === 'number' && patch.bossKills > base.bossKills) base.bossKills = patch.bossKills;
    if (patch.boughtThemes && typeof patch.boughtThemes === 'object') {
      base.boughtThemes = Object.assign({}, base.boughtThemes, patch.boughtThemes);
    }
    if (patch.petBond && typeof patch.petBond === 'object') {
      base.petBond = {
        affection: Math.max(base.petBond.affection, Math.min(100, +patch.petBond.affection || 0)),
        pets: Math.max(base.petBond.pets, (+patch.petBond.pets || 0) | 0),
        lastPetAt: Math.max(base.petBond.lastPetAt, +patch.petBond.lastPetAt || 0),
      };
    }
    return base;
  }

  const ST = mergeState(defaultState(), loadLS());
  let syncedSaveRef = null;

  function syncFromSave() {
    if (typeof SAVE === 'undefined' || !SAVE) return;
    if (syncedSaveRef === SAVE) return;
    syncedSaveRef = SAVE;
    if (SAVE.nds && typeof SAVE.nds === 'object') mergeState(ST, SAVE.nds);
    SAVE.nds = ST;
  }

  function persist(saveGame) {
    try { localStorage.setItem(LS_KEY, JSON.stringify(ST)); } catch (e) { }
    try {
      if (typeof SAVE !== 'undefined' && SAVE) {
        SAVE.nds = ST;
        if (saveGame && typeof m2Save === 'function') m2Save();
      }
    } catch (e) { }
  }

  // ---------- 進度與解鎖條件 ----------
  function maxStageReached() {
    syncFromSave();
    let best = 1;
    try {
      if (typeof RUN !== 'undefined' && RUN && RUN.st > best) best = RUN.st;
      if (typeof NST === 'number' && typeof stUnlocked === 'function') {
        for (let i = NST; i >= 1; i--) {
          if (stUnlocked(i)) { best = Math.max(best, i); break; }
        }
      }
      if (typeof SAVE !== 'undefined' && SAVE && SAVE.clear && typeof STG !== 'undefined') {
        for (let i = 1; i < STG.length; i++) {
          const g = STG[i];
          if (g && (SAVE.clear[g.id] || 0) > 0) best = Math.max(best, Math.min(STG.length - 1, i + 1));
        }
      }
    } catch (e) { }
    return best;
  }

  function anyStageCleared() {
    try {
      if (ST.bossKills > 0) return true;
      if (typeof SAVE !== 'undefined' && SAVE && SAVE.clear) {
        for (const k in SAVE.clear) if ((SAVE.clear[k] || 0) > 0) return true;
      }
    } catch (e) { }
    return false;
  }

  function hasPetRecord() {
    syncFromSave();
    if (ST.petBattled) return true;
    if (ST.petBond && ST.petBond.pets > 0) return true;
    if (maxStageReached() >= 2) return true;
    try {
      if (typeof SAVE !== 'undefined' && SAVE && SAVE.pet && typeof SAVE.pet === 'object') {
        if ((SAVE.pet.bread || 0) > 0 || (SAVE.pet.snackMat || 0) > 0 || SAVE.pet.active || SAVE.pet.owned) return true;
      }
      const ps = localStorage.getItem('pet_save');
      if (ps && ps.length > 4) return true;
      const b1 = localStorage.getItem('pet_bal1_bonds');
      if (b1 && b1 !== '[]' && b1.length > 2) return true;
      const b2 = localStorage.getItem('pet_bal1_got');
      if (b2 && b2 !== '{}' && b2.length > 2) return true;
    } catch (e) { }
    return false;
  }

  function isModUnlocked(id) {
    const st = maxStageReached();
    if (id === 'log') return st >= 3;
    if (id === 'pet') return hasPetRecord();
    if (id === 'dps') return st >= 5 || !!ST.dpsStone;
    if (id === 'theme') return true;
    return false;
  }

  function modUnlockHint(id) {
    if (id === 'log') return '到達第 3 關（赤岩礦坑）後自動解鎖';
    if (id === 'pet') return '曾帶寵物出戰，或有蜜糖之家／寵物互動紀錄即可解鎖';
    if (id === 'dps') return '到達第 5 關自動解鎖，或在旅店小舖購買「測傷魔石」（' + STONE_PRICE.toLocaleString('en-US') + ' 金幣）';
    if (id === 'theme') return '符合遊戲風格免費預設，完成關卡或旅店小舖可解鎖更多風格';
    return '';
  }

  function isThemeUnlocked(id) {
    syncFromSave();
    if (id === 'game') return true;
    if (ST.boughtThemes && ST.boughtThemes[id]) return true;
    const st = maxStageReached();
    if (id === 'petcute') return isModUnlocked('pet');
    if (id === 'jpunk') return st >= 6;
    if (id === 'cyber') return anyStageCleared();
    if (id === 'kudas') return st >= 8;
    return false;
  }

  function activeTheme() {
    syncFromSave();
    const id = isThemeUnlocked(ST.theme) ? ST.theme : 'game';
    return THEME_MAP[id] || THEMES[0];
  }

  // ---------- 模組 1：戰報／掉落紀錄 ----------
  const LOG_MAX = 120;
  const BLOG = {
    entries: [],
    filter: 'all',
    gold: 0,
    exp: 0,
    kills: 0,
    gear: 0,
    seenS0Log: 0,
    lastS0: null,
    bagTab: 'equip',
    bagScroll: 0,
    dirty: true,
  };

  function fmtNow() {
    const d = new Date(), p = n => String(n).padStart(2, '0');
    return p(d.getHours()) + ':' + p(d.getMinutes()) + ':' + p(d.getSeconds());
  }

  function pushLog(cat, icon, text, color) {
    const rt = (typeof S0 !== 'undefined' && S0 && typeof S0.t === 'number') ? S0.t : 0;
    const mm = String(Math.floor(rt / 60)).padStart(2, '0');
    const ss = String(Math.floor(rt % 60)).padStart(2, '0');
    BLOG.entries.unshift({ ts: fmtNow(), rt: mm + ':' + ss, cat, icon, text, color: color || '#f3dfb0' });
    if (BLOG.entries.length > LOG_MAX) BLOG.entries.length = LOG_MAX;
    BLOG.dirty = true;
  }

  function rarHex(r) {
    try {
      if (typeof RAR !== 'undefined' && RAR[r] && RAR[r].col) {
        const c = RAR[r].col;
        return 'rgb(' + c[0] + ',' + c[1] + ',' + c[2] + ')';
      }
    } catch (e) { }
    return '#ffe6a8';
  }

  function pollS0Log() {
    if (typeof S0 === 'undefined' || !S0) return;
    if (BLOG.lastS0 !== S0) {
      BLOG.lastS0 = S0;
      BLOG.seenS0Log = 0;
      BLOG.gold = S0.runGold || 0;
      BLOG.exp = 0;
      BLOG.kills = S0.kills || 0;
      BLOG.gear = (S0.runItems && S0.runItems.length) || 0;
    }
    if (Array.isArray(S0.log) && S0.log.length > BLOG.seenS0Log) {
      for (let i = BLOG.seenS0Log; i < S0.log.length; i++) {
        const row = S0.log[i];
        if (!row) continue;
        const k = row[1], msg = String(row[2] || '');
        if (k === 'coin') {
          const m = msg.match(/(\d[\d,]*)/);
          if (m) BLOG.gold += parseInt(m[1].replace(/,/g, ''), 10) || 0;
          pushLog('loot', '🪙', msg, '#ffd966');
        } else if (k === 'exp') {
          const m = msg.match(/(\d[\d,]*)/);
          if (m) BLOG.exp += parseInt(m[1].replace(/,/g, ''), 10) || 0;
          pushLog('combat', '✨', msg, '#9ae6b4');
        } else if (k && typeof k === 'object' && k.t) {
          BLOG.gear++;
          pushLog('loot', '🎁', msg, rarHex(k.r));
        } else if (k === 'food' || k === 'sock' || String(k).startsWith('tfpot')) {
          pushLog('loot', '🎒', msg, '#f6c89f');
        } else {
          pushLog('combat', '⚔️', msg, '#e2d8c5');
        }
      }
      BLOG.seenS0Log = S0.log.length;
    }
    if ((S0.kills || 0) > BLOG.kills) {
      BLOG.kills = S0.kills;
      BLOG.dirty = true;
    }
  }

  // ---------- 模組 3：即時 DPS 統計（3 秒防稀釋） ----------
  const DPS = {
    totalDmg: 0,
    activeMs: 0,
    maxHit: 0,
    hits: 0,
    bySource: {},
    lastHitWallMs: 0,
    lastTickWallMs: 0,
    frozen: false,
    pauseReason: '',
    seenS0: null,
    seenDmgLen: 0,
    curMove: '',
    curMoveAt: 0,
  };

  const MV_NAME = {
    sw: '普攻連斬', sw2: '普攻連斬', up: '上挑連斬', air: '空中下劈',
    stab: '心臟刺擊', wind: '大劍斬風', slam: '大地橫掃', chg: '肩撞衝擊', stomp: '踱地震擊',
    pet: '寵物火球', bleed: '出血持續', zj: '暴擊追擊',
    b1: '琴擊連奏', b2: '三連音', b3: '希望旋律', b4: '共鳴震擊', kwind: '助戰斬風',
    shot: '連射箭矢', wing: '翼矛穿刺', fire: '烈焰箭', rain: '藥酒箭雨', flip: '後翻扇射', snipe: '狙擊箭', ult: '絕招爆發',
  };

  function resolveMoveName(e) {
    if (e.pet) return e.petName ? '寵物 ' + e.petName : '寵物火球';
    if (e.bleed) return '出血持續';
    if (e.zj) return '暴擊追擊';
    if (e.label && /雷擊|劍雨|旋轉|出血追加/.test(e.label)) return e.label;
    const now = performance.now();
    if (DPS.curMove && now - DPS.curMoveAt < 250) {
      return MV_NAME[DPS.curMove] || DPS.curMove;
    }
    try {
      const a = typeof S0 !== 'undefined' && S0 && S0.P && S0.P.act;
      if (a && a.type) return MV_NAME[a.type] || '技能攻擊';
    } catch (e2) { }
    return '普通攻擊';
  }

  function liveMobsCount() {
    try {
      if (typeof S0 === 'undefined' || !S0 || !Array.isArray(S0.mobs)) return 0;
      let n = 0;
      for (let i = 0; i < S0.mobs.length; i++) {
        const m = S0.mobs[i];
        if (!m || m.gone || m.dying) continue;
        if (typeof m.hp === 'number' && m.hp <= 0) continue;
        n++;
      }
      return n;
    } catch (e) { return 0; }
  }

  function inActivePlay() {
    try {
      return typeof mode !== 'undefined' && mode === 'play' &&
        !(typeof paused !== 'undefined' && paused) &&
        !(typeof UI !== 'undefined' && UI && UI.kind);
    } catch (e) { return false; }
  }

  function recordDamage(val, srcName, nowMs) {
    val = Math.round(+val || 0);
    if (!(val > 0)) return;
    const now = nowMs != null ? nowMs : performance.now();
    DPS.totalDmg += val;
    DPS.hits++;
    if (val > DPS.maxHit) DPS.maxHit = val;
    const k = srcName || '普通攻擊';
    DPS.bySource[k] = (DPS.bySource[k] || 0) + val;
    if (DPS.activeMs === 0) DPS.activeMs = 250;
    DPS.lastHitWallMs = now;
    DPS.lastTickWallMs = now;
    DPS.frozen = false;
    DPS.pauseReason = '';
  }

  function resetDps() {
    DPS.totalDmg = 0;
    DPS.activeMs = 0;
    DPS.maxHit = 0;
    DPS.hits = 0;
    DPS.bySource = {};
    DPS.lastHitWallMs = 0;
    DPS.lastTickWallMs = performance.now();
    DPS.frozen = false;
    DPS.pauseReason = '';
    renderAll(true);
  }

  function tickDps(now) {
    if (typeof S0 !== 'undefined' && S0) {
      if (DPS.seenS0 !== S0) {
        DPS.seenS0 = S0;
        DPS.seenDmgLen = Array.isArray(S0.dmg) ? S0.dmg.length : 0;
      }
      if (Array.isArray(S0.dmg)) {
        if (S0.dmg.length < DPS.seenDmgLen) DPS.seenDmgLen = 0;
        for (let i = DPS.seenDmgLen; i < S0.dmg.length; i++) {
          const e = S0.dmg[i];
          if (!e || e.hurt || e.zero || !(e.v > 0)) continue;
          recordDamage(e.v, resolveMoveName(e), now);
        }
        DPS.seenDmgLen = S0.dmg.length;
      }
    }

    if (!DPS.lastTickWallMs) DPS.lastTickWallMs = now;
    const dt = Math.max(0, Math.min(250, now - DPS.lastTickWallMs));
    DPS.lastTickWallMs = now;

    if (DPS.totalDmg <= 0 || DPS.lastHitWallMs <= 0) {
      DPS.frozen = false;
      DPS.pauseReason = '';
      return;
    }

    const playing = inActivePlay();
    const mobs = liveMobsCount();
    const sinceHit = now - DPS.lastHitWallMs;

    if (!playing) {
      DPS.frozen = true;
      DPS.pauseReason = '非戰鬥暫停';
      return;
    }
    if (mobs <= 0) {
      DPS.frozen = true;
      DPS.pauseReason = '場上無敵人（防稀釋）';
      return;
    }
    if (sinceHit > DPS_IDLE_MS) {
      DPS.frozen = true;
      DPS.pauseReason = '超過 3 秒未命中（防稀釋）';
      return;
    }
    DPS.frozen = false;
    DPS.pauseReason = '';
    DPS.activeMs += dt;
  }

  function currentDps() {
    if (DPS.totalDmg <= 0 || DPS.activeMs <= 0) return 0;
    return Math.round(DPS.totalDmg / Math.max(0.25, DPS.activeMs / 1000));
  }

  // ---------- 模組 2：寵物實況播報員（取代摸摸頭）----------
  const PET_UI = { popOpen: false, hopUntil: 0, hearts: [] };
  // 全部台詞離線內建，不呼叫任何 API；每個分類用「洗牌袋」抽，抽完一輪前不重複。
  const ANN_BANK = {
    stage: [
      { st: 1, t: '第一關赤岩峽谷：先把路上的小怪清乾淨再往前，別急著衝。' },
      { st: 2, t: '第二關灰色荒野的敵人比峽谷耐打，記得邊打邊撿烤麵包補食物。' },
      { st: 3, t: '第三關看守者之間：4 根赤晶柱還在時，看守者不會受傷，先把柱子打碎！' },
      { st: 3, t: '第三關：赤晶柱全部打碎後，看守者會跪地 8 秒，這段時間全部算無防備暴擊！' },
      { st: 3, t: '看守者的重砸會先出現預警圈，看到圈就先走開再回來打。' },
      { st: 3, t: '看守者被打倒後，赤晶柱可能重生保護牠，看到「赤晶柱重生」就再去拆柱子。' },
      { st: 4, t: '第四關大地結晶變異蜘蛛從天花板降下，沒有無敵階段，落地就能開打。' },
      { st: 4, t: '蜘蛛的招式有黏液噴吐、女王的爪牙、毒爪踩踏、咆哮和猛毒襲擊，還會叫出黑蜘蛛。' },
      { st: 4, t: '第四關前面有三個怪物區域：大地魔像碎片、坑道蠍、乙太薩滿，清完才會到蜘蛛巢穴。' },
      { st: 5, t: '第五關憤怒的水晶監視者：大地守護石還在時，牠只會受到 20% 傷害，先打碎守護石！' },
      { st: 5, t: '第五關守護石破壞後，監視者會跪地 5 秒，接著出現腐蝕石碑和毒霧。' },
      { st: 5, t: '神聖屬性的裝備對柱子、石碑傷害 +30%，打第三關和第五關很好用。' },
      { st: 6, t: '第六關貝卡古墳的走廊有中王：鉤爪之翼和復活的金屬食人魔。' },
      { st: 6, t: '第六關首領是半巫妖，在半巫妖祭壇等你。' },
      { st: 6, t: '半巫妖喊「起來……」時會召喚食屍鬼，還會在身邊放一個大範圍預警圈，先離開再清小怪。' },
      { st: 6, t: '半巫妖會瞬移到你身邊附近，打完一輪就準備重新找牠。' },
      { st: 7, t: '第七關貝卡古墳・2層的中王是死神鐮和復活的步兵隊長。' },
      { st: 7, t: '第七關首領是報喪女妖，在貝卡古墳・報喪祭殿。' },
      { st: 7, t: '死神鐮會掉落墓徑收割鐮（SP24，苦達斯專屬），裝上後斬風會變成斷魂弧。' },
      { st: 8, t: '第八關貝卡遺跡・亡者大反攻有四間王房，要一路打過去。' },
      { st: 8, t: '第八關第一間王房：復活的護衛騎士・復仇之刃。' },
      { st: 8, t: '第八關指揮官空洞騎士：貼身超過 2.8 秒會被「紅光震退」，打一下就拉開。' },
      { st: 8, t: '第八關復活的巨魔：貼身超過 2.6 秒會被「怒踏」，別一直黏在牠身邊。' },
      { st: 8, t: '第八關大巫妖：貼身超過 2.2 秒就會反擊「別靠近我」，打完快退。' },
      { st: 8, t: '第八關 8-1 有聖水感染條，感染滿了受到的傷害 +30%，撿聖水就能清空。' },
      { st: 9, t: '第九關貝卡古墳・決戰：最終王塔巴勒塔斯是部位破壞戰。' },
      { st: 9, t: '塔巴勒塔斯依序打上段・頭部、中段・拳肩、下段・腳，最後才是核心。' },
      { st: 9, t: '塔巴勒塔斯的核心封環解開後，核心會一直露出來，而且受到傷害 ×1.5！' },
      { st: 9, t: '塔巴勒塔斯第三層會降下吊籠，跳進吊籠，從空中打藍晶核心。' },
      { st: 0, t: '隱藏關卡萊比地下城的首領是寶石掠奪者，通關後有機會出現。' },
      { st: 0, t: '王房不會出現搗蛋鬼和貓商人，想強化或抽裝備要在進王房前處理。' },
      { st: 0, t: '中王和首領被打倒都會掉比較多金幣和裝備，記得回頭撿。' },
      { st: 0, t: '首領有護盾或保護的時候，攻擊會顯示「無效」，先找解除保護的方法。' },
    ],
    cheer: [
      '加油！這一刀很漂亮！',
      '穩住，你打得到牠！',
      '別退，節奏還在你手上！',
      '好！繼續壓上去！',
      '我在旁邊看著呢，你可以的！',
      '這一場我們一起拿下！',
      '漂亮的走位！再來一下！',
      '首領再硬，也擋不住你！',
      '看準空檔，再出手！',
      '就是現在，全力輸出！',
      '不要放棄，牠的血條一直在掉！',
      '汪！打得好！',
      '再撐一下，勝利就在前面！',
      '你的連擊好帥！',
      '我幫你加油，衝啊！',
      '站穩，下一擊會更痛！',
      '首領開始慌了，繼續！',
      '我們不會輸的！',
    ],
    loot: [
      '撿到 {gold} 金幣！錢包又鼓了一點～',
      '{gold} 金幣入手！今天運氣不錯喔。',
      '金幣 +{gold}！存起來，旅店小舖用得到。',
      '叮！{gold} 金幣滾進口袋了。',
      '又是 {gold} 金幣，繼續撿繼續賺！',
      '{gold} 金幣到手，離下一件好裝備更近了。',
      '獲得 {item}！等等去背包看看吧。',
      '掉寶了：{item}！',
      '{item} 入手！看看詞條合不合用。',
      '哇，{item}！這趟沒白來。',
      '{item} 撿到了，記得比較一下再決定換不換。',
      '地上有 {item}，已經收好囉！',
      '{item}！背包又多一件裝備。',
      '經驗值 +{exp}！離升級又近一步。',
      '經驗值 +{exp}，等級慢慢往上爬～',
      '撿到烤麵包！食物補起來，援助就能再叫出來。',
      '撿到變身藥水！等等可以在背包裡使用。',
      '撿到臭襪子……也有 30 金幣啦。',
      '背包滿了，多的裝備自動賣掉換成金幣了。',
      '首領的戰利品掉出來了，快去撿！',
      '好東西掉在地上，走過去就會自動撿起來。',
      '{item} 看起來不錯，等一下打開背包裝備看看。',
      '金幣一直在增加，等等回旅店可以買測傷魔石喔。',
      '{gold} 金幣！打怪撿錢兩不誤～',
      '戰利品入袋：{item}！',
      '經驗值 +{exp}！加油，快升級了。',
    ],
    react: [
      '暴擊 {dmg}！這一擊超痛！',
      '{dmg} 的暴擊！太帥了！',
      '哇！{dmg} 傷害的暴擊！',
      '無防備暴擊 {dmg}！抓到空檔了！',
      '暴擊 {dmg}，敵人整個被打飛！',
      '{dmg}！這一記暴擊我都看呆了。',
      '連擊 {combo} 下！傷害加成一直往上疊！',
      '{combo} 連擊！手感正好，繼續保持！',
      '連擊 {combo}！別讓它斷掉～',
      '{combo} 連擊達成！太厲害了！',
      '打倒首領了！太棒了！',
      '首領倒下了！我們贏了這一場！',
      '中王解決了！繼續往前走吧。',
      '漂亮！首領被你打倒了！',
      '首領戰勝利！去撿戰利品吧～',
      '血量偏低了！小心閃躲，注意走位。',
      'HP 不多了，先拉開距離喘口氣！',
      '血量危險！別硬拚，先閃再說。',
      '注意血量！被包圍的話先突出去。',
      '被打倒地也別慌，站起來再找回節奏！',
      '被打中了！下一招先看預警圈。',
      '好痛！等等再找機會反擊。',
      '敵人倒地了！現在用大劍術會變成免費的雙重斬風。',
      '連續打倒好多敵人！氣勢正旺！',
      '這一波清得很乾淨！',
      '打得漂亮！繼續前進吧。',
    ],
    trivia: [
      '敵人倒在前方時用大劍術，會變成免費的雙重斬風，不消耗節奏。',
      '苦達斯裝備墓徑收割鐮時，斬風會變成斷魂弧；倒地追擊就是免費・雙重斷魂弧。',
      '斷魂弧射程 +30%，生命低於 18% 的小怪會直接被收割。',
      '斷魂弧打王不會收割，但這一下傷害 +12%，還會留下 3 秒魂痕，期間王受到的傷害 +8%。',
      '測傷魔石的 DPS 統計有 3 秒防稀釋：超過 3 秒沒打中，或場上沒有敵人，計時就會暫停。',
      '還沒到第 5 關也能用 DPS 統計：到旅店小舖花 3,500 金幣買測傷魔石就能提早解鎖。',
      '標準模式下，右上角的測傷魔石會顯示即時 DPS；戰鬥中發暖光，暫停計算時變成冷色。',
      '點一下右上角的測傷魔石，就能展開或收合 DPS 明細。',
      '暫停選單或設定裡可以開關「NDS模式」，手機、平板、電腦都能用。',
      'NDS模式開啟時，下螢幕可以切換戰報、夥伴播報、DPS 和外框。',
      '外框主題有五種：符合遊戲風格、日式東方龐克、賽博龐克科技、寵物可愛、苦達斯主題。',
      '「符合遊戲風格」外框免費就能用，其他外框靠關卡、寵物或旅店小舖解鎖。',
      '日式東方龐克風格外框，到達第 6 關就會解鎖。',
      '寵物可愛風格外框，解鎖夥伴播報後就能使用。',
      '標準模式下，外框主題會套用在背包視窗的外框上。',
      '背包裡有「戰報」分頁，到達第 3 關後就能查看戰鬥和掉落紀錄。',
      '旅店小舖在任務旅店裡，可以買測傷魔石和外框風格。',
      '賽博龐克科技風格外框可以在旅店小舖用 4,000 金幣購買。',
      '苦達斯主題外框可以在旅店小舖用 5,000 金幣購買，或到達第 8 關解鎖。',
      '連擊在 5 秒內繼續打就能延續，連擊越高，傷害加成越高。',
      '連擊到 10 下傷害 +10%，到 30 下 +35%，到 50 下就有 +65%！',
      '從背後攻擊會觸發無防備暴擊，繞到敵人後面試試。',
      '節奏累積到 3 以上再用大劍術，才會放出斬風；不夠的話是大地橫掃。',
      '同一個方向連按兩下是肩撞，可以衝撞並暈眩敵人。',
      '↓ 連按兩下是踱地，震地並讓範圍內的敵人緩速。',
      '食物集滿 3/3 時，可以召喚援助角色。',
      '西施犬的火球能量集滿就會自動噴出，打中敵人還會補充能量。',
      '背包最多放 80 件裝備，滿了就先賣掉或分解。',
      '分解裝備可以得到刻印碎片，強化裝備時會用到。',
      '火焰屬性命中會灼傷 3 秒，冰霜屬性會讓敵人緩速 30%。',
      '閃電屬性會追加 50% 雷擊，跳到附近的另一隻敵人身上。',
      '裝備可以在背包按 J 或 Enter 直接裝備。',
      '背包裡按 G 可以一次賣掉所有綠色裝備。',
      '任務旅店的共用倉庫，三個角色可以一起使用。',
      '蜜糖之家的入口在任務旅店裡，可以去照顧寵物、接救援委託。',
      '剩食麵包和零食材料會跟蜜糖之家共用，撿到可以帶回去。',
      '跳躍後在空中按攻擊，可以使出下劈。',
      '心臟刺擊會讓敵人出血，之後持續追加傷害。',
      '裝備上的稀有度越高，通常能力越好，記得比較背包裡的裝備。',
      '每個角色的裝備、背包和關卡進度各自獨立，但金幣是共用的。',
      'NDS模式的「戰報」會記下金幣、經驗值和掉落的裝備。',
      '我是你的實況播報員，想聽攻略就按「聽一句攻略」！',
      '想要上下雙螢幕嗎？打開暫停選單或設定，把「NDS模式」切成開，下螢幕就會出現控制台。',
      'NDS模式的下螢幕有「外框」分頁，點一下就能更換 5 款面板外框風格。',
      '沒開 NDS模式也想換外框？打開背包，按「外框」就能挑 5 款風格。',
      '日式東方龐克風格是朱紅漆器和金箔鳥居，到達第 6 關就會解鎖。',
      '賽博龐克科技風格是黑曜機甲配霓虹光，擊敗首領或通關任一關卡就能解鎖。',
      '寵物可愛風格是奶油粉彩和肉球愛心，解鎖夥伴播報後就能換上。',
      '苦達斯主題性感風格是暗紅絲絨黑金邊框，到達第 8 關，或在旅店小舖購買就能解鎖。',
      '西施犬的 HP 降到一半以下時，會自動花能量撐起守護泡泡，10 秒內回復一半 HP。',
      '苦達斯被打後 3.2 秒內打中敵人，會觸發「復仇」回血。',
    ],
  };
  const ANN_TAG = { stage: '攻略', cheer: '助威', loot: '掉寶', react: '戰況', trivia: '小知識' };
  const ANN = {
    cur: null, until: 0, hold: 0, queue: [], nextLow: null, hist: [],
    bags: {}, seq: 0, seenS0: null, seenDmg: 0, seenLog: 0,
    nextBossAt: 0, bossTurn: 0, nextIdleAt: 0, lastKillAt: 0, kills: 0,
    lowHpSaid: false, bubbleUntil: 0, bubbleText: '', lastBossKey: '',
  };
  function annHoldMs(text) { return Math.max(6000, Math.min(8500, 4500 + String(text || '').length * 90)); }
  function annMuted() { syncFromSave(); return !!ST.annMute; }
  function annPick(cat, filter) {
    const all = ANN_BANK[cat] || [];
    let idx = all.map((_, i) => i);
    if (filter) { const f = idx.filter(i => filter(all[i])); if (f.length) idx = f; }
    const key = cat + (filter ? ':' + filter.key : '');
    let bag = ANN.bags[key];
    if (!bag || !bag.length || bag.some(i => !idx.includes(i))) {
      bag = idx.slice();
      for (let i = bag.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [bag[i], bag[j]] = [bag[j], bag[i]]; }
      // 新一輪的第一句不要和上一輪最後一句相同
      if (bag.length > 1 && ANN.bags[key + ':last'] === bag[bag.length - 1]) { [bag[0], bag[bag.length - 1]] = [bag[bag.length - 1], bag[0]]; }
      ANN.bags[key] = bag;
    }
    const i = bag.pop();
    ANN.bags[key + ':last'] = i;
    const e = all[i];
    return typeof e === 'string' ? e : e.t;
  }
  function annFill(tpl, vars) {
    return String(tpl).replace(/\{(gold|item|dmg|exp|combo)\}/g, (m, k) => {
      const v = vars && vars[k];
      if (v == null) return m;
      return typeof v === 'number' ? v.toLocaleString('en-US') : String(v);
    });
  }
  function annCurStage() {
    try { if (typeof mode !== 'undefined' && mode === 'play' && typeof RUN !== 'undefined' && RUN && !RUN.bonus) return RUN.st | 0; } catch (e) { }
    return 0;
  }
  function annBossAlive() {
    try {
      if (typeof mode === 'undefined' || mode !== 'play' || typeof S0 === 'undefined' || !S0 || !S0.boss) return false;
      const m = S0.boss.m;
      if (m && (m.dying || m.gone || (typeof m.hp === 'number' && m.hp <= 0))) return false;
      return true;
    } catch (e) { return false; }
  }
  function annFlavor(text, cat) {
    // 輕度口吻：播報員是西施犬時，偶爾在句尾加一聲「汪！」
    if ((cat === 'cheer' || cat === 'loot') && petIsDog() && Math.random() < 0.2) return text + ' 汪！';
    return text;
  }
  function petIsDog() { try { if (window.PETSIDE && PETSIDE.nameText()) return PETSIDE.isDog(); const n = petNameText(); return /犬|狗/.test(n) || n === '火球小夥伴'; } catch (e) { return false; } }
  function annShow(entry, now) {
    ANN.cur = entry;
    ANN.hold = annHoldMs(entry.text);
    ANN.until = now + ANN.hold;
    entry.at = Date.now();
    ANN.hist.unshift(entry);
    if (ANN.hist.length > 12) ANN.hist.length = 12;
    ANN.seq++;
    if (!ST.on) { ANN.bubbleText = entry.text; ANN.bubbleUntil = ANN.until; }
    annRender(true);
  }
  // pri: 3＝高優先（稀有掉寶／打倒首領／血量偏低），2＝一般事件，1＝閒聊；onDemand＝玩家按「聽一句攻略」
  function annSay(cat, text, pri, onDemand) {
    if (!text) return false;
    if (!onDemand && annMuted()) return false;
    if (!onDemand && !isModUnlocked('pet')) return false;
    const now = performance.now();
    const entry = { cat, tag: ANN_TAG[cat] || cat, text: annFlavor(text, cat), pri: pri || 1 };
    if (!ANN.cur || now >= ANN.until) {
      annAdvance(now);
      if (onDemand || !ANN.cur || now >= ANN.until) { annShow(entry, now); return true; }
      // 保留時間剛結束時換上了排隊中的台詞，新台詞改走下面的排隊規則
    }
    // 目前台詞還在 6～8 秒保留時間內：不覆蓋，改排隊
    if (onDemand) { ANN.queue = ANN.queue.filter(q => !q.onDemand); entry.onDemand = true; ANN.queue.unshift(entry); return true; }
    if ((pri || 1) >= 3) {
      if (ANN.queue.length >= 2) {
        let lo = 0; for (let i = 1; i < ANN.queue.length; i++) if (ANN.queue[i].pri < ANN.queue[lo].pri) lo = i;
        if (ANN.queue[lo].pri >= 3 && ANN.queue[lo].onDemand) return false;
        ANN.queue.splice(lo, 1);
      }
      ANN.queue.push(entry);
      return true;
    }
    if ((pri || 1) === 2) { ANN.nextLow = entry; return true; }
    return false; // 閒聊在保留時間內直接略過
  }
  function annAdvance(now) {
    if (ANN.cur && now < ANN.until) return;
    let next = null;
    if (ANN.queue.length) {
      let bi = 0; for (let i = 1; i < ANN.queue.length; i++) if (ANN.queue[i].pri > ANN.queue[bi].pri) bi = i;
      next = ANN.queue.splice(bi, 1)[0];
    } else if (ANN.nextLow) { next = ANN.nextLow; ANN.nextLow = null; }
    if (next) annShow(next, now);
  }
  function annStageTip() {
    const st = annCurStage();
    const f = e => st ? (e.st === st || e.st === 0) : true;
    f.key = 'st' + st;
    return annPick('stage', f);
  }
  function annOnDemandTip() {
    const boss = annBossAlive();
    const trivia = !boss && Math.random() >= 0.6;
    annSay(trivia ? 'trivia' : 'stage', trivia ? annPick('trivia') : annStageTip(), 3, true);
    try { if (typeof sfx === 'function') sfx('coin', 0.25); } catch (e) { }
  }
  // 點寵物才說話：每次點一下從文案庫抽下一句（洗牌不重複）。王戰中混入助威與該關攻略，平常是攻略、小知識與不帶數字的戰況／掉寶句子
  function annTapLine() {
    if (!isModUnlocked('pet')) {
      try { if (typeof m21Toast === 'function') m21Toast('夥伴播報尚未解鎖：' + modUnlockHint('pet')); } catch (e) { }
      return false;
    }
    const plain = e => !/[{]/.test(typeof e === 'string' ? e : e.t);
    let cat, text;
    if (annBossAlive()) {
      const r = Math.random();
      if (r < 0.45) { cat = 'cheer'; text = annPick('cheer'); }
      else if (r < 0.85) { cat = 'stage'; text = annStageTip(); }
      else { cat = 'trivia'; text = annPick('trivia'); }
    } else {
      const r = Math.random();
      if (r < 0.38) { cat = 'stage'; text = annStageTip(); }
      else if (r < 0.76) { cat = 'trivia'; text = annPick('trivia'); }
      else if (r < 0.88) { cat = 'react'; plain.key = 'plain'; text = annPick('react', plain); }
      else if (r < 0.95) { cat = 'cheer'; text = annPick('cheer'); }
      else { cat = 'loot'; plain.key = 'plain'; text = annPick('loot', plain); }
    }
    const now = performance.now();
    const entry = { cat, tag: ANN_TAG[cat] || cat, text: annFlavor(text, cat), pri: 3, tap: true };
    ANN.queue = []; ANN.nextLow = null;
    annShow(entry, now);
    ANN.bubbleText = entry.text; ANN.bubbleUntil = now + 7000;
    ANN.bubbleHtml = '<span class="ann-tag t-' + entry.cat + '">' + annEsc(entry.tag) + '</span>' + annEsc(entry.text);
    PET_UI.hopUntil = now + 480;
    try { if (typeof sfx === 'function') sfx('coin', 0.25); } catch (e) { }
    if (isPortraitDeck() && UPPER.kind !== 'pet') { closeUpperModal(); showTapBubble(); }
    annRender(true);
    return true;
  }
  function annToggleMute() {
    syncFromSave();
    ST.annMute = !ST.annMute;
    if (ST.annMute) { ANN.queue = []; ANN.nextLow = null; ANN.bubbleUntil = 0; }
    persist(false);
    annRender(true);
  }

  // ---------- 事件偵測 ----------
  function annScanEvents(now) {
    return; // 點寵物才說話：不再隨場景／計時自動播報
    if (typeof S0 === 'undefined' || !S0) return;
    if (ANN.seenS0 !== S0) {
      ANN.seenS0 = S0; ANN.seenDmg = Array.isArray(S0.dmg) ? S0.dmg.length : 0; ANN.seenLog = Array.isArray(S0.log) ? S0.log.length : 0;
      ANN.kills = S0.kills || 0; ANN.lowHpSaid = false; ANN.nextIdleAt = now + 9000; ANN.nextBossAt = now + 7000;
      return;
    }
    const playing = inActivePlay();
    // 掉寶／金幣／經驗
    if (Array.isArray(S0.log)) {
      if (S0.log.length < ANN.seenLog) ANN.seenLog = 0;
      for (let i = ANN.seenLog; i < S0.log.length; i++) {
        const row = S0.log[i]; if (!row) continue;
        const k = row[1], msg = String(row[2] || '');
        const num = (msg.match(/([\d,]+)\s*$/) || msg.match(/([\d,]+)/) || [])[1];
        if (k === 'coin' && /刻印碎片/.test(msg)) {
          annSay('loot', '刻印碎片 +' + (num || '') + '！強化裝備時會用到。', 2);
        } else if (k === 'coin' && !/金幣/.test(msg)) {
          // 其他非金幣訊息不播報
        } else if (k === 'coin') {
          const g = num ? parseInt(num.replace(/,/g, ''), 10) : 0;
          if (g >= 300 || Math.random() < 0.25) { annSay('loot', annFill(annPickGold(), { gold: g }), 2); }
        } else if (k === 'exp' && /經驗/.test(msg)) {
          const x = num ? parseInt(num.replace(/,/g, ''), 10) : 0;
          if (x > 0 && Math.random() < 0.5) annSay('loot', annFill(annPickExp(), { exp: x }), 2);
        } else if (k && typeof k === 'object' && k.t) {
          let nm = ''; try { nm = (typeof RAR !== 'undefined' && RAR[k.r] ? RAR[k.r].st || '' : '') + itName(k); } catch (e) { nm = '新裝備'; }
          if (/背包滿了/.test(msg)) annSay('loot', '背包滿了，多的裝備自動賣掉換成金幣了。', 2);
          else annSay('loot', annFill(annPickItem(), { item: nm }), (k.r | 0) >= 3 ? 3 : 2);
        } else if (k === 'food') annSay('loot', '撿到烤麵包！食物補起來，援助就能再叫出來。', 1);
        else if (k === 'sock') annSay('loot', '撿到臭襪子……也有 30 金幣啦。', 1);
        else if (String(k).startsWith('tfpot')) annSay('loot', '撿到變身藥水！在背包裡可以用。', 2);
      }
      ANN.seenLog = S0.log.length;
    }
    // 大暴擊
    if (Array.isArray(S0.dmg)) {
      if (S0.dmg.length < ANN.seenDmg) ANN.seenDmg = 0;
      let best = null;
      for (let i = ANN.seenDmg; i < S0.dmg.length; i++) {
        const e = S0.dmg[i];
        if (!e || e.hurt || e.zero || !(e.v > 0) || !e.crit) continue;
        if (!best || e.v > best.v) best = e;
      }
      ANN.seenDmg = S0.dmg.length;
      const thr = Math.max(DPS.maxHit * 0.6, 1500);
      if (best && best.v >= thr && now - (ANN.lastCritAt || 0) > 9000) {
        ANN.lastCritAt = now;
        const f = e => e.includes('{dmg}'); f.key = 'dmg';
        let t = annPick('react', f);
        if (best.label && /無防備/.test(best.label)) t = '無防備暴擊 {dmg}！抓到空檔了！';
        annSay('react', annFill(t, { dmg: Math.round(best.v) }), 2);
      }
    }
    // 連擊里程碑
    const kills = S0.kills || 0;
    if (kills > ANN.kills) { ANN.kills = kills; ANN.lastKillAt = now; }
    const combo = S0.combo || 0;
    if ([10, 20, 30, 50].includes(combo) && ANN.lastCombo !== combo) {
      ANN.lastCombo = combo;
      const f = e => e.includes('{combo}'); f.key = 'combo';
      annSay('react', annFill(annPick('react', f), { combo }), 2);
    } else if (combo < 10) ANN.lastCombo = 0;
    // 血量偏低
    const P = S0.P;
    if (P && typeof HPMAX === 'number' && HPMAX > 0 && playing) {
      const r = P.hp / HPMAX;
      if (r > 0 && r < 0.3 && !ANN.lowHpSaid) {
        ANN.lowHpSaid = true;
        const f = e => /血量|HP/.test(e); f.key = 'low';
        annSay('react', annPick('react', f), 3);
      } else if (r > 0.5) ANN.lowHpSaid = false;
    }
    // 王關：攻略與助威交替，偶爾助威
    if (playing && annBossAlive()) {
      if (now >= ANN.nextBossAt) {
        ANN.bossTurn++;
        if (ANN.bossTurn % 3 === 0) annSay('cheer', annPick('cheer'), 2);
        else annSay('stage', annStageTip(), 2);
        ANN.nextBossAt = now + 11000 + Math.random() * 3000;
      }
    } else if (playing && now >= ANN.nextIdleAt) {
      // 跑圖空檔：沒有敵人、或剛打完一段時間
      const idle = liveMobsCount() === 0 || now - ANN.lastKillAt > 6000;
      if (idle) { if (Math.random() < 0.7) annSay('trivia', annPick('trivia'), 1); else annSay('stage', annStageTip(), 1); }
      ANN.nextIdleAt = now + 14000 + Math.random() * 6000;
    }
  }
  function annPickGold() { const f = e => e.includes('{gold}'); f.key = 'gold'; return annPick('loot', f); }
  function annPickExp() { const f = e => e.includes('{exp}'); f.key = 'exp'; return annPick('loot', f); }
  function annPickItem() { const f = e => e.includes('{item}'); f.key = 'item'; return annPick('loot', f); }

  function annTick(now) {
    annScanEvents(now);
    annAdvance(now);
    if (miniBub) {
      const show = (!ST.on || isPortraitDeck()) && ANN.bubbleText && now < ANN.bubbleUntil && typeof mode !== 'undefined' && mode === 'play' && !(typeof UI !== 'undefined' && UI && UI.kind) && !PET_UI.popOpen;
      if (show) {
        const bt = ANN.bubbleHtml || annEsc(ANN.bubbleText);
        if (miniBub.__html !== bt) { miniBub.innerHTML = bt; miniBub.__html = bt; const al = annLen(bt); for (const k of ['al1', 'al2', 'al3', 'al4']) miniBub.classList.toggle(k, k === al); }
        const cv = document.getElementById('c');
        const r = cv && cv.getBoundingClientRect();
        if (r && r.width) {
          miniBub.style.display = 'block';
          const cx = r.left + r.width * (640 / 1280), top = r.top + r.height * (118 / 720);
          const w = miniBub.offsetWidth;
          miniBub.style.left = Math.round(Math.max(6, Math.min(innerWidth - w - 6, cx - w / 2))) + 'px';
          miniBub.style.top = Math.round(top) + 'px';
        }
      } else miniBub.style.display = 'none';
    }
  }

  // ---------- 畫面 ----------
  function annEsc(s) { return String(s == null ? '' : s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c])); }
  function annTime(ts) { const d = new Date(ts || Date.now()), p = n => String(n).padStart(2, '0'); return p(d.getHours()) + ':' + p(d.getMinutes()) + ':' + p(d.getSeconds()); }
  // 對話字數分級：18 字以內大字、19～38 中字、39～65 稍小、超過 65 再小一點 → 整句一眼看完，不用捲
  function annLen(t) { const n = [...String(t || '').replace(/<[^>]*>/g, '')].length; return n <= 18 ? 'al1' : n <= 38 ? 'al2' : n <= 65 ? 'al3' : 'al4'; }
  function renderPetHtml() {
    const cur = ANN.cur;
    const hist = ANN.hist.slice(cur ? 1 : 0, 12);
    const histHtml = hist.length ? hist.map(h => '<div class="ann-row"><span class="ann-tag t-' + h.cat + '">' + annEsc(h.tag) + '</span><span class="ann-time">' + annTime(h.at) + '</span><span class="ann-txt">' + annEsc(h.text) + '</span></div>').join('')
      : '<div class="ann-empty">還沒有其他句子，點寵物就會說下一句。</div>';
    return '<div class="ann-wrap">' +
      '<div class="ann-top"><div class="ann-avatar"><canvas width="96" height="96"></canvas></div>' +
      '<div class="ann-main"><div class="ann-name">🎙️ ' + annEsc(petNameText()) + '・夥伴聊天</div>' +
      '<div class="ann-bub ' + annLen(cur ? cur.text : '嗨！點一下我（寵物頭像）就會跟你說一句話～') + '">' + (cur ? '<span class="ann-tag t-' + cur.cat + '">' + annEsc(cur.tag) + '</span>' + annEsc(cur.text) : '嗨！點一下我（寵物頭像）就會跟你說一句話～') + '</div>' +
      '<div class="ann-acts"><button class="nds-btn" data-ann-tap="1">🐾 點寵物說話</button></div></div></div>' +
      '<div class="ann-hist-h">近期播報紀錄</div><div class="ann-hist">' + histHtml + '</div></div>';
  }
  function wirePetContainer(target) {
    const tap = target.querySelector('[data-ann-tap]');
    if (tap) tap.addEventListener('click', e => { e.stopPropagation(); annTapLine(); });
    const av = target.querySelector('.ann-avatar');
    if (av) { av.title = '點寵物說話'; av.style.cursor = 'pointer'; av.addEventListener('click', e => { e.stopPropagation(); annTapLine(); }); }
    const cv = target.querySelector('canvas');
    if (cv) drawPetMini(cv);
  }
  let annLastSeq = -1;
  function annRender(force) {
    if (!force && annLastSeq === ANN.seq) return;
    annLastSeq = ANN.seq;
    const targets = [];
    if (ST.on && ST.tab === 'pet' && isModUnlocked('pet')) targets.push(lcdEl);
    if (!ST.on && PET_UI.popOpen) targets.push(petPopBody);
    for (const t of targets) {
      const hs = t.querySelector('.ann-hist'); const sc = hs ? hs.scrollTop : 0;
      t.innerHTML = renderPetHtml(); wirePetContainer(t);
      const hs2 = t.querySelector('.ann-hist'); if (hs2) hs2.scrollTop = sc;
    }
  }

  // 派出戰鬥的寵物名字（蜜糖之家 pet_save 的 eq → 雲端快照 m2save.pet.deploy → 原本的火球小夥伴）
  function petNameText() {
    try { const n = window.PETSIDE && PETSIDE.nameText(); if (n) return n; } catch (e) { }
    return '火球小夥伴';
  }

  // ---------- T-105 上螢幕冗餘桌面技能格／背包隱藏（全裝置支援） ----------
  (function installT105Fallback() {
    if (window.__t105) return;
    const X_ = typeof X !== 'undefined' ? X : null;
    if (!X_) return;
    const P2 = CanvasRenderingContext2D.prototype;
    const dsc = Object.getOwnPropertyDescriptor(P2, 'globalAlpha');
    let inHUD = false, pend = false, H = null;
    const ndsHide = () => ST.on && typeof mode !== 'undefined' && mode === 'play' && !(typeof paused !== 'undefined' && paused) && !(typeof UI !== 'undefined' && UI && UI.kind);
    const SPOTS_ = [[1218, 574], [810, 604], [748, 604], [686, 604], [872, 604], [934, 604]];
    const gpos = (x, y) => { const m = X_.getTransform(); return [m.a * x + m.c * y + m.e, m.b * x + m.d * y + m.f]; };
    const spot = (x, y) => { if (x == null) return false; const [a, b] = gpos(x, y); return SPOTS_.some(p => Math.abs(p[0] - a) < 3 && Math.abs(p[1] - b) < 3); };
    const begin = () => { if (H || !dsc || !dsc.set) return; H = { sv: dsc.get.call(X_) }; dsc.set.call(X_, 0); };
    const end = () => { if (!H || !dsc || !dsc.set) return; dsc.set.call(X_, H.sv); H = null; };
    const touch = (x, y, isArc) => {
      if (pend) { pend = false; begin(); return; }
      if (H && x != null) { const [a, b] = gpos(x, y); if (a < 580 || b < 500) end(); }
      else if (isArc && !H && spot(x, y) && ndsHide()) begin();
    };
    const oBP = P2.beginPath;
    P2.beginPath = function () { if (this === X_) this.__t105p = null; return oBP.apply(this, arguments); };
    for (const f of ['arc', 'moveTo', 'lineTo', 'rect', 'roundRect', 'ellipse']) {
      const o = P2[f]; if (!o) continue;
      P2[f] = function (x, y) { if (this === X_ && inHUD && !this.__t105p) this.__t105p = [x, y, f === 'arc']; return o.apply(this, arguments); };
    }
    for (const f of ['fill', 'stroke', 'clip']) {
      const o = P2[f]; P2[f] = function () { if (this === X_ && inHUD) { const p = this.__t105p; touch(p ? p[0] : null, p ? p[1] : null, !!(p && p[2])); } return o.apply(this, arguments); };
    }
    for (const f of ['fillRect', 'strokeRect', 'clearRect']) {
      const o = P2[f]; P2[f] = function (x, y) { if (this === X_ && inHUD) touch(x, y, false); return o.apply(this, arguments); };
    }
    for (const f of ['fillText', 'strokeText']) {
      const o = P2[f]; P2[f] = function (t, x, y) { if (this === X_ && inHUD) touch(x, y, false); return o.apply(this, arguments); };
    }
    const oDI = P2.drawImage;
    P2.drawImage = function () { if (this === X_ && inHUD) { const g = arguments.length >= 9 ? [arguments[5], arguments[6]] : [arguments[1], arguments[2]]; touch(g[0], g[1], false); } return oDI.apply(this, arguments); };
    if (dsc && dsc.set) {
      Object.defineProperty(P2, 'globalAlpha', {
        configurable: true, enumerable: dsc.enumerable,
        get: function () { return dsc.get.call(this); },
        set: function (v) { if (this === X_ && H && inHUD) { H.sv = v; return dsc.set.call(this, 0); } return dsc.set.call(this, v); }
      });
    }
    const oRS = P2.restore;
    P2.restore = function () { const r = oRS.apply(this, arguments); if (this === X_ && H && inHUD) dsc.set.call(this, 0); return r; };
    const hookTile = () => {
      const o = window.w29Tile; if (typeof o !== 'function' || o.__t105) return;
      const f = function () { const r = o.apply(this, arguments); if (inHUD && ndsHide()) { pend = false; end(); pend = true; } return r; };
      f.__t105 = 1; window.w29Tile = f;
    };
    const wrapHUD = () => {
      const o = window.drawHUD; if (typeof o !== 'function' || o.__t105) return;
      const f = function () { hookTile(); const was = inHUD; inHUD = true; pend = false; try { return o.apply(this, arguments); } finally { pend = false; end(); inHUD = was; } };
      f.__t105 = 1; window.drawHUD = f;
    };
    wrapHUD(); hookTile();
    window.__t105 = { on: () => ndsHide() };
  })();

  // ---------- DOM 與 5 大外框風格專屬裝飾 ----------
  const stEl = document.createElement('style');
  stEl.id = 'nds-style';
  stEl.textContent = [
    'html.nds-on #wrap{display:block!important}',
    'html.nds-on #c{position:fixed!important;box-sizing:border-box;border-radius:6px 6px 2px 2px;transition:border-color .15s}',
    '#nds-console{position:fixed;z-index:26;display:none;flex-direction:column;box-sizing:border-box;font-family:NSans,sans-serif;color:#f4e6c8;user-select:none;-webkit-user-select:none;touch-action:manipulation;border-radius:10px 10px 14px 14px;overflow:hidden;box-shadow:0 8px 28px rgba(0,0,0,.78),inset 0 2px 0 rgba(255,255,255,.22)}',
    'html.nds-on #nds-console{display:flex}',
    '#nds-hinge{position:relative;display:flex;align-items:center;gap:6px;padding:5px 10px;border-bottom:2px solid rgba(0,0,0,.55);flex-shrink:0}',
    '#nds-led{width:8px;height:8px;border-radius:50%;background:#4ade80;box-shadow:0 0 6px #4ade80;flex-shrink:0}',
    '#nds-title{font-size:12px;font-weight:bold;letter-spacing:.5px;text-shadow:0 1px 0 rgba(0,0,0,.75);margin-right:auto;white-space:nowrap}',
    '#nds-tabs{display:flex;gap:5px;flex-wrap:nowrap}',
    '.nds-tab{appearance:none;border:2px solid rgba(255,255,255,.22);border-radius:6px;padding:4px 9px;font:bold 12px NSans,sans-serif;color:#e7dcc4;cursor:pointer;display:inline-flex;align-items:center;gap:4px;text-shadow:0 1px 0 #000;transition:transform .08s,border-color .12s;white-space:nowrap}',
    '.nds-tab:active{transform:translateY(1px)}',
    '.nds-tab.on{color:#fff;box-shadow:inset 0 0 0 1px rgba(255,255,255,.28),0 0 8px rgba(255,230,140,.28)}',
    '.nds-tab.locked{opacity:.62;filter:saturate(.45)}',
    '#nds-off-btn{appearance:none;border:1px solid rgba(255,255,255,.25);background:rgba(0,0,0,.35);color:#e7dcc4;border-radius:5px;padding:3px 7px;font:bold 11px NSans,sans-serif;cursor:pointer;margin-left:4px}',
    '#nds-off-btn:hover{background:rgba(180,50,40,.55);color:#fff}',
    '#nds-body-row{position:relative;flex:1;display:flex;min-height:0;padding:7px 9px 9px;gap:8px}',
    '#nds-lcd{position:relative;flex:1;border-radius:7px;padding:8px 10px;overflow:hidden;display:flex;flex-direction:column;border:3px solid rgba(0,0,0,.65);box-shadow:inset 0 2px 10px rgba(0,0,0,.75);min-height:0;min-width:0}',
    /* 專屬主題飾件 */
    '#nds-deco-strip{height:4px;flex-shrink:0;display:none}',
    '#nds-console.th-jpunk #nds-deco-strip{display:block;background:repeating-linear-gradient(90deg,#f0c050 0px,#f0c050 6px,#7c141d 6px,#7c141d 12px,#1b0407 12px,#1b0407 16px)}',
    '#nds-console.th-cyber #nds-deco-strip{display:block;background:linear-gradient(90deg,#00f0ff 0%,#ff2a85 50%,#00f0ff 100%);box-shadow:0 0 8px #00f0ff}',
    '#nds-console.th-cyber #nds-lcd{border-color:#00f0ff;box-shadow:inset 0 0 14px rgba(0,240,255,.22),0 0 10px rgba(255,42,133,.25)}',
    '#nds-console.th-cyber #nds-lcd::after{content:"";position:absolute;inset:0;pointer-events:none;background:repeating-linear-gradient(180deg,rgba(0,240,255,.045) 0px,rgba(0,240,255,.045) 1px,transparent 1px,transparent 4px)}',
    '#nds-console.th-petcute #nds-deco-strip{display:block;background:repeating-linear-gradient(90deg,#ff8fb3 0px,#ff8fb3 10px,#fff2e2 10px,#fff2e2 16px,#c8a8ff 16px,#c8a8ff 26px)}',
    '#nds-console.th-petcute #nds-title{text-shadow:0 1px 0 rgba(255,255,255,.7)}',
    '#nds-console.th-kudas #nds-deco-strip{display:block;background:linear-gradient(90deg,#f0c46c 0%,#ff4d79 35%,#f0c46c 70%,#ff4d79 100%)}',
    '#nds-console.th-kudas #nds-lcd{border-color:#b83258;box-shadow:inset 0 0 18px rgba(255,77,121,.22)}',
    /* 苦達斯主題右側真實立繪徽章欄 */
    '#nds-kudas-side{display:none;width:104px;flex-shrink:0;border-radius:8px;border:2px solid #f0c46c;background:radial-gradient(circle at 50% 34%,rgba(255,77,121,.28),rgba(20,4,11,.94));flex-direction:column;align-items:center;justify-content:center;padding:5px 4px;gap:3px;box-shadow:inset 0 0 12px rgba(240,196,108,.2)}',
    '#nds-console.th-kudas #nds-kudas-side{display:flex}',
    '#nds-kudas-side canvas{width:84px;height:108px;image-rendering:pixelated;image-rendering:crisp-edges}',
    '#nds-kudas-side .kd-cap{font-size:10px;color:#ffd89c;letter-spacing:1px;text-shadow:0 1px 0 #000}',
    /* 角落裝飾標記 */
    '.nds-corner-badge{position:absolute;font-size:10px;pointer-events:none;opacity:.85;z-index:2}',
    '.nds-lockbox{margin:auto;text-align:center;padding:12px 16px;max-width:460px;background:rgba(255,255,255,.04);border:2px dashed rgba(255,220,140,.35);border-radius:8px}',
    '.nds-lockbox .lk-ico{font-size:28px;margin-bottom:4px}',
    '.nds-lockbox .lk-t{font-size:15px;color:#ffe6a0;margin-bottom:6px}',
    '.nds-lockbox .lk-d{font-size:12px;color:#d6ccb8;line-height:1.5}',
    '.nds-log-top{display:flex;align-items:center;gap:6px;flex-wrap:wrap;margin-bottom:6px;flex-shrink:0}',
    '.nds-pill{border:1px solid rgba(214,172,84,.5);background:rgba(40,28,16,.75);color:#e7dcc4;border-radius:12px;padding:2px 9px;font:bold 11px NSans,sans-serif;cursor:pointer}',
    '.nds-pill.on{background:#9b6520;border-color:#ffe28a;color:#fff}',
    '.nds-log-stat{margin-left:auto;font-size:11px;color:#ffd97a;white-space:nowrap}',
    '.nds-log-list{flex:1;overflow-y:auto;display:flex;flex-direction:column;gap:3px;padding-right:4px;min-height:0;touch-action:pan-y}',
    '.nds-log-row{display:flex;align-items:center;gap:6px;font-size:12px;padding:3px 6px;border-radius:4px;background:rgba(255,255,255,.04);line-height:1.3}',
    '.nds-log-rt{font-size:10px;color:#9da5b2;font-family:monospace;flex-shrink:0}',
    '.nds-pet-wrap{display:flex;align-items:center;gap:12px;height:100%;min-height:0}',
    '.nds-pet-stage{position:relative;width:106px;height:106px;flex-shrink:0;border-radius:8px;background:radial-gradient(circle at 50% 62%,rgba(255,220,130,.18),rgba(0,0,0,.45));border:2px solid rgba(214,172,84,.55);cursor:pointer;display:flex;align-items:center;justify-content:center}',
    '.nds-pet-stage canvas{width:92px;height:92px;image-rendering:pixelated;image-rendering:crisp-edges}',
    '.nds-pet-info{flex:1;display:flex;flex-direction:column;gap:5px;min-width:0}',
    '.nds-pet-head{display:flex;align-items:center;gap:8px;flex-wrap:wrap}',
    '.nds-pet-name{font-size:15px;color:#ffe6a0}',
    '.nds-pet-mood{font-size:11px;padding:2px 7px;border-radius:10px;background:rgba(255,140,170,.22);border:1px solid rgba(255,140,170,.55);color:#ffd2e0}',
    '.nds-bar{height:10px;border-radius:5px;background:rgba(0,0,0,.55);border:1px solid rgba(214,172,84,.5);overflow:hidden;position:relative}',
    '.nds-bar > i{display:block;height:100%;background:linear-gradient(90deg,#ff7aa2,#ffd27a)}',
    '.nds-pet-bub{font-size:12px;color:#fff6dc;background:rgba(255,244,214,.1);border:1px solid rgba(255,226,150,.35);border-radius:6px;padding:4px 8px}',
    '.nds-pet-acts{display:flex;align-items:center;gap:8px;flex-wrap:wrap}',
    '.nds-btn{appearance:none;border:2px solid #d6ac54;background:linear-gradient(180deg,#6e431c,#46280f);color:#fff4d6;border-radius:6px;padding:4px 12px;font:bold 12px NSans,sans-serif;cursor:pointer;text-shadow:0 1px 0 #000}',
    '.nds-btn:hover{filter:brightness(1.12)}',
    '.nds-btn:active{transform:translateY(1px)}',
    '.nds-dps-head{display:flex;align-items:center;gap:10px;flex-wrap:wrap;margin-bottom:6px;flex-shrink:0}',
    '.nds-dot{display:inline-block;width:9px;height:9px;border-radius:50%;flex-shrink:0}',
    '.nds-dot.run{background:#4ade80;box-shadow:0 0 8px #4ade80;animation:ndspulse 1.1s ease-in-out infinite}',
    '.nds-dot.frz{background:#f59e0b;box-shadow:0 0 4px rgba(245,158,11,.5)}',
    '.nds-dot.idl{background:#6b7280}',
    '@keyframes ndspulse{0%,100%{opacity:1;transform:scale(1)}50%{opacity:.5;transform:scale(.82)}}',
    '.nds-dps-big{font-size:22px;color:#ffe680;font-weight:bold;text-shadow:0 2px 0 #000;line-height:1}',
    '.nds-dps-meta{display:flex;gap:10px;flex-wrap:wrap;font-size:11px;color:#d8ccb4;margin-bottom:6px;flex-shrink:0}',
    '.nds-dps-bars{flex:1;overflow-y:auto;display:flex;flex-direction:column;gap:4px;min-height:0;touch-action:pan-y}',
    '.nds-sk-row{display:flex;align-items:center;gap:6px;font-size:11px}',
    '.nds-sk-name{width:84px;flex-shrink:0;color:#f3dfb0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}',
    '.nds-sk-bar{flex:1;height:10px;border-radius:4px;background:rgba(0,0,0,.5);overflow:hidden;border:1px solid rgba(255,255,255,.12)}',
    '.nds-sk-bar > i{display:block;height:100%;background:linear-gradient(90deg,#f59e0b,#fde047)}',
    '.nds-sk-val{width:76px;text-align:right;color:#e6dcc8;font-family:monospace;flex-shrink:0}',
    '.nds-th-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(138px,1fr));gap:6px;overflow-y:auto;min-height:0;padding-right:2px;touch-action:pan-y}',
    '.nds-th-card{border:2px solid rgba(255,255,255,.2);border-radius:7px;padding:6px 8px;background:rgba(255,255,255,.04);cursor:pointer;display:flex;flex-direction:column;gap:4px}',
    '.nds-th-card.on{border-color:#ffe27a;background:rgba(255,226,122,.12);box-shadow:0 0 8px rgba(255,226,122,.22)}',
    '.nds-th-card.locked{opacity:.68}',
    '.nds-sw{display:flex;gap:3px;height:10px}',
    '.nds-sw > i{flex:1;border-radius:2px;border:1px solid rgba(0,0,0,.4)}',
    '#nds-dps-cap{position:fixed;right:10px;top:58px;z-index:28;display:none;font-family:NSans,sans-serif;color:#f4e6c8;user-select:none;-webkit-user-select:none}',
    '#nds-dps-pill{display:flex;flex-direction:column;align-items:center;gap:1px;padding:2px 2px 3px;background:none;border:0;cursor:pointer;font:bold 12px NSans,sans-serif;color:#ffe69a;-webkit-tap-highlight-color:transparent}',
    '#nds-stone-wrap{position:relative;width:46px;height:46px;display:block;pointer-events:none}',
    '#nds-stone-wrap::before{content:"";position:absolute;left:50%;top:50%;width:44px;height:44px;margin:-22px 0 0 -22px;border-radius:50%;background:radial-gradient(circle,rgba(255,176,64,.62) 0%,rgba(255,128,40,.30) 42%,rgba(255,110,30,0) 70%);opacity:0;transition:opacity .2s}',
    '#nds-stone-cv{position:relative;width:46px;height:46px;display:block;image-rendering:pixelated;image-rendering:crisp-edges;transition:filter .2s}',
    '#nds-dps-pill.st-run #nds-stone-wrap::before{opacity:1;animation:ndsstonepulse 1.15s ease-in-out infinite}',
    '#nds-dps-pill.st-run #nds-stone-cv{filter:brightness(1.16) saturate(1.12) drop-shadow(0 0 5px rgba(255,168,60,.95)) drop-shadow(0 0 11px rgba(255,110,30,.55))}',
    '#nds-dps-pill.st-frz #nds-stone-cv{filter:brightness(.66) saturate(.42) hue-rotate(172deg) drop-shadow(0 0 3px rgba(120,170,220,.35))}',
    '#nds-dps-pill.st-idl #nds-stone-cv{filter:brightness(.88) saturate(.82)}',
    '@keyframes ndsstonepulse{0%,100%{transform:scale(.92);opacity:.72}50%{transform:scale(1.14);opacity:1}}',
    '#nds-cap-txt{display:block;font:bold 11px NSans,sans-serif;line-height:1.1;color:#ffe08a;white-space:nowrap;text-shadow:0 1px 0 #000,1px 0 0 #000,-1px 0 0 #000,0 -1px 0 #000,0 2px 3px rgba(0,0,0,.8);pointer-events:none}',
    '#nds-dps-pill.st-frz #nds-cap-txt{color:#b9cfe0}',
    '#nds-dps-pill.st-idl #nds-cap-txt{color:#d8ccb4}',
    '.nds-stone-ico{width:30px;height:30px;flex-shrink:0;image-rendering:pixelated;image-rendering:crisp-edges;display:inline-block;vertical-align:middle}',
    '.nds-stone-ico.st-run{filter:brightness(1.14) saturate(1.1) drop-shadow(0 0 4px rgba(255,168,60,.9))}',
    '.nds-stone-ico.st-frz{filter:brightness(.66) saturate(.42) hue-rotate(172deg)}',
    '.nds-stone-ico.st-idl{filter:brightness(.9) saturate(.85)}',
    '#nds-dps-pop{margin-top:5px;width:252px;max-width:calc(100vw - 24px);background:rgba(16,11,9,.94);border:2px solid #d6ac54;border-radius:9px;padding:8px 10px;box-shadow:0 8px 24px rgba(0,0,0,.75);display:none}',
    '#nds-dps-cap.exp #nds-dps-pop{display:block}',
    '#nds-pet-pop{position:fixed;left:50%;top:106px;transform:translateX(-50%);z-index:32;display:none;width:380px;max-width:calc(100vw - 20px);max-height:calc(100vh - 118px);overflow:hidden;background:rgba(20,13,10,.96);border:3px solid #d6ac54;border-radius:11px;padding:10px 12px;box-shadow:0 10px 30px rgba(0,0,0,.8);font-family:NSans,sans-serif;color:#f4e6c8;user-select:none}',
    '#nds-pet-pop.open{display:block}',
    '.nds-pop-hdr{display:flex;align-items:center;justify-content:space-between;margin-bottom:8px;padding-bottom:5px;border-bottom:1px solid rgba(214,172,84,.35)}',
    /* 真實像素外框圖：蓋在下螢幕最上層，中央開口透明，不攔截點擊 */
    '#nds-frame-art{position:absolute;inset:0;display:none;pointer-events:none;z-index:6}',
    '#nds-frame-art canvas{position:absolute;inset:0;width:100%;height:100%;display:block;pointer-events:none}',
    '#nds-console.art-frame{background:transparent!important;border-color:transparent!important;box-shadow:none!important;border-radius:0;overflow:visible}',
    '#nds-console.art-frame #nds-hinge{background:transparent!important;border-bottom-color:rgba(255,255,255,.14)}',
    '#nds-console.art-frame #nds-deco-strip{display:none!important}',
    '#nds-console.art-frame #nds-lcd{background:rgba(10,6,8,.55)}',
    '#nds-console.art-frame #nds-kudas-side{display:none!important}',
    '#nds-console.art-frame #nds-hinge{padding-top:3px;padding-bottom:3px}',
    /* 模組 2：寵物實況播報員 */
    '.ann-wrap{display:flex;flex-direction:column;gap:4px;height:100%;min-height:0;flex:1}',
    '.ann-top{display:flex;gap:10px;align-items:stretch;flex-shrink:0}',
    '.ann-avatar{width:60px;height:60px;flex-shrink:0;border-radius:8px;background:radial-gradient(circle at 50% 62%,rgba(255,220,130,.18),rgba(0,0,0,.45));border:2px solid rgba(214,172,84,.55);display:flex;align-items:center;justify-content:center}',
    '.ann-avatar canvas{width:54px;height:54px;image-rendering:pixelated;image-rendering:crisp-edges}',
    '.ann-main{flex:1;min-width:0;display:flex;flex-direction:column;gap:5px}',
    '.ann-name{font-size:12px;font-weight:bold;color:#ffe6a0;display:flex;align-items:center;gap:6px}',
    '.ann-muted{font-size:10px;padding:1px 6px;border-radius:8px;background:rgba(120,130,150,.35);color:#dbe3f0}',
    '.ann-bub{position:relative;font-size:15px;line-height:1.45;font-weight:bold;color:#fff8e4;background:linear-gradient(180deg,rgba(255,244,214,.16),rgba(255,226,150,.08));border:2px solid rgba(255,226,150,.55);border-radius:9px;padding:6px 10px;min-height:44px;text-shadow:0 1px 0 rgba(0,0,0,.6);animation:annin .25s ease-out}',
    '@keyframes annin{from{opacity:.25;transform:translateY(3px)}to{opacity:1;transform:none}}',
    '.ann-acts{display:flex;gap:8px;flex-wrap:wrap}',
    '.ann-acts .nds-btn{padding:4px 10px}',
    '.nds-btn.on{border-color:#9fb3d9;background:linear-gradient(180deg,#3b4a66,#243049)}',
    '.ann-hist-h{font-size:11px;color:#d9c79c;flex-shrink:0;border-top:1px solid rgba(214,172,84,.3);padding-top:3px}',
    '.ann-hist{flex:1;min-height:0;overflow-y:auto;display:flex;flex-direction:column;gap:3px;touch-action:pan-y;padding-right:2px}',
    /* NDS 下螢幕較扁：左邊當前播報、右邊近期播報紀錄，紀錄區才有高度可以捲動看 10～12 句 */
    '#nds-lcd .ann-wrap{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1.2fr);grid-template-rows:auto minmax(0,1fr);column-gap:10px;row-gap:3px}',
    '#nds-lcd .ann-top{grid-column:1;grid-row:1 / 3;align-self:center}',
    '#nds-lcd .ann-hist-h{grid-column:2;grid-row:1;border-top:0;border-left:1px solid rgba(214,172,84,.3);padding:0 0 0 8px}',
    '#nds-lcd .ann-hist{grid-column:2;grid-row:2;border-left:1px solid rgba(214,172,84,.3);padding-left:6px}',
    '#nds-lcd .ann-avatar{width:52px;height:52px}',
    '#nds-lcd .ann-avatar canvas{width:46px;height:46px}',
    '#nds-lcd .ann-bub{font-size:14px;min-height:38px;padding:5px 9px}',
    /* 苦達斯外框的安全區較窄：改回上下排列，避免右邊紀錄欄被擠成窄條 */
    '#nds-console.art-kudas #nds-lcd .ann-wrap{display:flex;flex-direction:column;gap:3px}',
    '#nds-console.art-kudas #nds-lcd .ann-top{align-self:stretch}',
    '#nds-console.art-kudas #nds-lcd .ann-hist-h{border-left:0;border-top:1px solid rgba(214,172,84,.3);padding:2px 0 0}',
    '#nds-console.art-kudas #nds-lcd .ann-hist{border-left:0;padding-left:0;flex:1;min-height:0}',
    '#nds-console.art-kudas #nds-lcd .ann-main{flex-direction:row;flex-wrap:wrap;align-items:center}',
    '#nds-console.art-kudas #nds-lcd .ann-name{width:100%}',
    '#nds-console.art-kudas #nds-lcd .ann-bub{flex:1 1 200px;min-height:0}',
    '#nds-lcd .ann-main{gap:4px}',
    '#nds-pet-pop .ann-wrap{height:auto}',
    '#nds-pet-pop .ann-hist{max-height:min(250px,38vh);flex:none}',
    '.ann-row{display:flex;align-items:flex-start;gap:6px;font-size:12px;line-height:1.4;color:#efe4cc;background:rgba(0,0,0,.22);border-radius:5px;padding:3px 6px}',
    '.ann-time{font-size:10px;color:#a89a80;flex-shrink:0;margin-top:2px;font-family:monospace}',
    '.ann-txt{flex:1;min-width:0}',
    '.ann-tag{display:inline-block;flex-shrink:0;font-size:10px;font-weight:bold;line-height:1.5;padding:0 5px;border-radius:4px;margin-right:5px;border:1px solid rgba(255,255,255,.25);color:#1b120a;vertical-align:1px}',
    '.ann-row .ann-tag{margin-right:0;margin-top:1px}',
    '.ann-tag.t-stage{background:#ffd27a}',
    '.ann-tag.t-cheer{background:#ff9bb5}',
    '.ann-tag.t-loot{background:#ffe66b}',
    '.ann-tag.t-react{background:#ffb27a}',
    '.ann-tag.t-trivia{background:#9fe0c0}',
    '.ann-empty{font-size:11px;color:#b8ab92;padding:4px 6px}',
    '#nds-ann-bubble{position:fixed;z-index:27;display:none;pointer-events:none;max-width:min(300px,70vw);font:bold 12px/1.4 NSans,sans-serif;color:#3a2410;background:rgba(255,248,228,.95);border:2px solid #c9973f;border-radius:9px;padding:4px 9px;box-shadow:0 3px 10px rgba(0,0,0,.45)}',
    '#nds-ann-bubble::before{content:"";position:absolute;left:50%;top:-8px;margin-left:-6px;border:6px solid transparent;border-bottom-color:#c9973f;border-top:0}',
    /* 窄螢幕（直式手機）：安全開口很窄，分頁列與播報內容改為精簡排列，確保分頁、關閉、聽一句攻略、安靜模式都看得到、點得到 */
    '#nds-console.art-narrow #nds-title{display:none}',
    '#nds-console.art-narrow #nds-hinge{gap:3px;justify-content:center;padding-left:2px;padding-right:2px}',
    '#nds-console.art-narrow #nds-tabs{gap:2px}',
    '#nds-console.art-narrow .nds-tab{padding:3px 4px;font-size:10px;gap:2px;border-width:1px}',
    '#nds-console.art-narrow #nds-off-btn{padding:3px 4px;font-size:10px;margin-left:1px}',
    '#nds-console.art-narrow #nds-lcd{padding:4px 5px;overflow-y:auto;touch-action:pan-y}',
    '#nds-console.art-narrow #nds-lcd .ann-top{gap:5px}',
    '#nds-console.art-narrow #nds-lcd .ann-avatar{width:34px;height:34px}',
    '#nds-console.art-narrow #nds-lcd .ann-avatar canvas{width:30px;height:30px}',
    '#nds-console.art-narrow #nds-lcd .ann-name{font-size:10px}',
    '#nds-console.art-narrow #nds-lcd .ann-bub{font-size:11px;line-height:1.3;padding:3px 6px;min-height:0}',
    '#nds-console.art-narrow #nds-lcd .ann-acts{gap:4px}',
    '#nds-console.art-narrow #nds-lcd .ann-acts .nds-btn{padding:3px 5px;font-size:10px}',
    '#nds-console.art-narrow #nds-lcd .ann-hist-h{font-size:10px}',
    '#nds-console.art-narrow #nds-off-btn{white-space:nowrap}',
    '#nds-console.art-narrow #nds-lcd .ann-main{flex-direction:column;align-items:stretch;gap:3px}',
    '#nds-console.art-narrow #nds-lcd .ann-bub{flex:0 0 auto}',
    '#nds-console.art-narrow #nds-lcd .ann-acts{flex-wrap:nowrap;justify-content:flex-start}',
    '#nds-console.art-narrow #nds-lcd .ann-acts .nds-btn{white-space:nowrap;padding:2px 4px}',
    '#nds-console.art-narrow #nds-lcd .ann-hist-h,#nds-console.art-narrow #nds-lcd .ann-hist{display:none}',
    '#nds-console.art-narrow #nds-lcd .ann-wrap{display:flex;flex-direction:column;gap:3px}',
    '#nds-console.art-narrow #nds-lcd .ann-top{grid-column:auto;grid-row:auto;align-self:stretch}',
    '#nds-console.art-narrow #nds-lcd .ann-acts .nds-btn{font-size:9px;padding:2px 3px}',
    '#nds-console.art-narrow #nds-hinge{padding-right:0}',
    /* 直式手機 NDS：下螢幕只留外框＋快捷鍵（掌機面板），功能改在整個直式畫面上以大字面板開啟 */
    '#nds-deck{position:absolute;display:none;z-index:7;box-sizing:border-box;align-items:center;justify-content:center}',
    '#nds-console.deck-mode #nds-deck{display:flex}',
    '#nds-console.deck-mode #nds-hinge{display:none!important}',
    '#nds-console.deck-mode #nds-body-row{display:none!important}',
    /* T-122：掌機面板 —— 功能畫面嵌在沒有按鍵的區域 */
    '#nds-console.deck-mode.hh-fn #nds-body-row{display:flex!important;position:absolute;z-index:5;box-sizing:border-box;padding:0!important;margin:0;pointer-events:auto}',
    '#nds-console.deck-mode.hh-fn #nds-lcd{border-radius:9px;padding:5px 6px;overflow-y:auto;overflow-x:hidden;touch-action:pan-y;background:rgba(8,5,6,.82)!important;border:3px solid rgba(20,12,6,.9);box-shadow:inset 0 3px 10px rgba(0,0,0,.8),0 0 0 2px rgba(214,172,84,.55),0 2px 6px rgba(0,0,0,.6)}',
    '#nds-console.deck-mode.hh-fn #nds-kudas-side{display:none!important}',
    '#nds-console.deck-mode #nds-deck{z-index:8}',
    '#gba-shell{position:absolute;inset:0;width:100%;height:100%;pointer-events:none;z-index:0;display:none}',
    '#nds-console.deck-mode #gba-shell{display:block}',
    '#nds-console.deck-mode #gba-spk{display:block!important}',
    '#nds-console.wide-idle #nds-deck,#nds-console.wide-idle #nds-body-row,#nds-console.wide-idle #nds-head,#nds-console.wide-idle #nds-kudas-side{visibility:hidden!important}',
    '#nds-console.deck-mode.hh-fn #nds-lcd{font-size:12px}',
    '#nds-console.deck-mode.hh-fn #nds-lcd .nds-th-grid{grid-template-columns:repeat(2,minmax(0,1fr))!important;gap:5px!important}',
    '#nds-console.deck-mode.hh-fn.hh-narrow #nds-lcd .nds-th-grid{grid-template-columns:minmax(0,1fr)!important}',
    '#nds-console.deck-mode.hh-fn #nds-lcd .nds-th-card{padding:4px 6px!important;gap:2px!important;min-width:0;overflow:hidden}',
    '#nds-console.deck-mode.hh-fn #nds-lcd .nds-th-card *{white-space:normal!important;overflow-wrap:anywhere;max-width:100%}',
    '#nds-console.deck-mode.hh-fn #nds-lcd .nds-th-card b{font-size:12px!important}',
    '#nds-console.deck-mode.hh-fn #nds-lcd .ann-avatar{width:40px!important;height:40px!important}',
    '#nds-console.deck-mode.hh-fn #nds-lcd .ann-avatar canvas{width:36px!important;height:36px!important}',
    '#nds-console.deck-mode.hh-fn #nds-lcd .ann-bub{font-size:13px!important;line-height:1.35!important;padding:4px 7px!important}',
    '#nds-console.deck-mode.hh-fn #nds-lcd .ann-name{font-size:12px!important}',
    /* 寵物說的話：依字數分級字體；整句放在頭像旁或獨佔一列，歷史紀錄排在下面 */
    '#nds-console.deck-mode.hh-fn #nds-lcd .ann-bub.al1{font-size:18px!important}#nds-console.deck-mode.hh-fn #nds-lcd .ann-bub.al2{font-size:15.5px!important}#nds-console.deck-mode.hh-fn #nds-lcd .ann-bub.al3{font-size:14px!important}#nds-console.deck-mode.hh-fn #nds-lcd .ann-bub.al4{font-size:12.5px!important}',
    '#nds-console.deck-mode.hh-fn #nds-lcd .ann-wrap{display:flex!important;flex-direction:column;gap:4px;height:auto!important;flex:none}',
    '#nds-console.deck-mode.hh-fn #nds-lcd .ann-top{display:grid!important;grid-template-columns:auto minmax(0,1fr) auto;column-gap:7px;row-gap:3px;align-items:center;align-self:stretch}',
    '#nds-console.deck-mode.hh-fn #nds-lcd .ann-main{display:contents!important}',
    '#nds-console.deck-mode.hh-fn #nds-lcd .ann-avatar{grid-column:1;grid-row:1 / 3;align-self:start}',
    '#nds-console.deck-mode.hh-fn #nds-lcd .ann-name{grid-column:2;grid-row:1;display:block;min-width:0;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}',
    '#nds-console.deck-mode.hh-fn #nds-lcd .ann-acts{grid-column:3;grid-row:1}',
    '#nds-console.deck-mode.hh-fn #nds-lcd .ann-acts .nds-btn{white-space:nowrap;padding:3px 7px!important;font-size:12px!important}',
    '#nds-console.deck-mode.hh-fn #nds-lcd .ann-bub{grid-column:2 / 4;grid-row:2;min-height:0!important}',
    '#nds-console.deck-mode.hh-fn.hh-narrow #nds-lcd .ann-avatar{grid-row:1;width:32px!important;height:32px!important}#nds-console.deck-mode.hh-fn.hh-narrow #nds-lcd .ann-avatar canvas{width:28px!important;height:28px!important}',
    '#nds-console.deck-mode.hh-fn.hh-narrow #nds-lcd .ann-bub{grid-column:1 / 4}',
    '#nds-console.deck-mode.hh-fn.hh-short #nds-lcd .ann-hist-h,#nds-console.deck-mode.hh-fn.hh-short #nds-lcd .ann-hist{display:none!important}',
    '#nds-console.deck-mode.hh-fn:not(.hh-short) #nds-lcd .ann-hist-h{display:block!important;border-left:0!important;padding:3px 0 0!important;border-top:1px solid rgba(214,172,84,.3)!important}',
    '#nds-console.deck-mode.hh-fn:not(.hh-short) #nds-lcd .ann-hist{display:flex!important;flex:none;overflow:visible!important;border-left:0!important;padding-left:0!important}',
    '#nds-console.deck-mode.hh-fn #nds-lcd .nds-kpi{white-space:nowrap;min-width:0}',
    '#nds-console.deck-mode.hh-fn #nds-lcd .nds-log-top{flex-wrap:wrap}',
    'html.nds-deck-on #mob{z-index:27!important}',
    '#nds-deck-grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:7px 6px;width:100%}',
    /* 兩段式 GB：快捷鍵改成開口頂端一小排（6 顆），下螢幕本體放搖桿與技能鍵 */
    '#nds-console.deck-mode #nds-deck{align-items:stretch;pointer-events:none}',
    '#nds-console.deck-mode #nds-deck-grid{grid-template-columns:repeat(6,minmax(0,1fr));gap:4px;height:32px;align-items:stretch}',
    '#nds-console.deck-mode #nds-deck .nds-deck-btn{pointer-events:auto;min-height:0;height:32px;padding:0 1px;font-size:12px;border-radius:7px;gap:2px;border-width:1.5px}',
    '#nds-console.deck-mode #nds-deck .nds-deck-btn span:first-child{font-size:12px}',
    '#nds-console.deck-mode{pointer-events:none}',
    'html.nds-deck-on #mob{z-index:27!important}',
    'html.nds-deck-on #mob .panel{background:transparent!important;border-top-color:transparent!important;box-shadow:none!important}',
    '.nds-deck-btn{appearance:none;border:2px solid rgba(255,255,255,.25);border-radius:9px;padding:7px 2px;font:bold 14px NSans,sans-serif;color:#f4e6c8;cursor:pointer;display:flex;align-items:center;justify-content:center;gap:3px;white-space:nowrap;text-shadow:0 1px 0 #000;box-shadow:0 2px 0 rgba(0,0,0,.45)}',
    '.nds-deck-btn.on{color:#fff;border-color:#ffe08a;box-shadow:inset 0 0 0 1px rgba(255,255,255,.3),0 0 8px rgba(255,230,140,.35)}',
    '.nds-deck-btn.locked{opacity:.6;filter:saturate(.45)}',
    '.nds-deck-btn:active{transform:translateY(1px)}',
    '.nds-deck-btn.off{background:rgba(0,0,0,.45);border-color:rgba(255,255,255,.28)}',
    /* 上螢幕寵物泡泡、寵物大面板：同一套字數分級 */
    '#nds-ann-bubble.al1,#nds-ann-bubble.tap.al1{font-size:17px}#nds-ann-bubble.al2,#nds-ann-bubble.tap.al2{font-size:15px}#nds-ann-bubble.al3,#nds-ann-bubble.tap.al3{font-size:14px;max-width:min(340px,84vw)}#nds-ann-bubble.al4,#nds-ann-bubble.tap.al4{font-size:12.5px;max-width:min(380px,88vw)}',
    '#nds-upper .petup .ann-bub.al1{font-size:20px}#nds-upper .petup .ann-bub.al2{font-size:17px}#nds-upper .petup .ann-bub.al3{font-size:15.5px}#nds-upper .petup .ann-bub.al4{font-size:14px}',
    '#nds-pet-pop .ann-bub.al1{font-size:18px}#nds-pet-pop .ann-bub.al2{font-size:15.5px}#nds-pet-pop .ann-bub.al3{font-size:14px}#nds-pet-pop .ann-bub.al4{font-size:13px}',
    '#nds-upper{position:fixed;inset:0;z-index:45;display:none;flex-direction:column;box-sizing:border-box;background:linear-gradient(#1d130c,#0e0907);color:#f4e6c8;font-family:NSans,sans-serif;font-size:15px;padding:env(safe-area-inset-top) env(safe-area-inset-right) env(safe-area-inset-bottom) env(safe-area-inset-left)}',
    '#nds-upper.open{display:flex}',
    '.nds-up-hdr{flex:none;display:flex;align-items:center;justify-content:space-between;gap:8px;padding:10px 12px;border-bottom:2px solid rgba(214,172,84,.55);background:rgba(0,0,0,.35)}',
    '.nds-up-title{font-size:20px;font-weight:bold;color:#ffe6a0;text-shadow:0 1px 0 #000}',
    '.nds-up-x{appearance:none;border:2px solid #d6ac54;background:linear-gradient(180deg,#6e431c,#46280f);color:#fff4d6;border-radius:9px;padding:8px 14px;font:bold 16px NSans,sans-serif;cursor:pointer;min-height:42px}',
    '#nds-upper-body{flex:1;min-height:0;overflow-y:auto;padding:12px;display:flex;flex-direction:column;-webkit-overflow-scrolling:touch}',
    '#nds-upper-body .nds-log-list,#nds-upper-body .nds-dps-bars,#nds-upper-body .nds-th-grid{flex:1;min-height:0}',
    '#nds-upper .nds-log-row{font-size:15px!important;padding:7px 8px!important}',
    '#nds-upper .nds-log-row *{font-size:15px!important}',
    '#nds-upper .nds-dps-big{font-size:40px!important}',
    '#nds-upper .nds-dps-bars{font-size:15px}',
    '#nds-upper .nds-sk-name{width:120px;font-size:15px}',
    '#nds-upper .nds-th-grid{grid-template-columns:1fr;gap:10px;align-content:start}',
    '#nds-upper .nds-th-card b{font-size:17px!important}',
    '#nds-upper .nds-th-card div{font-size:14px!important}',
    '#nds-upper .nds-th-card{padding:12px!important;cursor:pointer}',
    '#nds-upper .nds-lockbox{font-size:16px;text-align:center;padding:30px 10px}',
    '#nds-ann-bubble.tap{pointer-events:auto;cursor:pointer;max-width:min(340px,88vw);font-size:15px;padding:8px 12px;z-index:44}',
    '#nds-pbag{position:fixed;inset:0;z-index:46;display:none;flex-direction:column;box-sizing:border-box;background:linear-gradient(#1d130c,#0e0907);color:#f4e6c8;font:15px NSans,sans-serif;padding:env(safe-area-inset-top) env(safe-area-inset-right) env(safe-area-inset-bottom) env(safe-area-inset-left)}',
    '#nds-pbag.open{display:flex}',
    '#nds-up-dock{position:fixed;left:0;right:0;bottom:0;z-index:47;display:none;grid-template-columns:repeat(6,minmax(0,1fr));gap:6px;padding:8px 8px calc(8px + env(safe-area-inset-bottom));box-sizing:border-box;background:rgba(10,6,4,.92);border-top:2px solid rgba(214,172,84,.55)}',
    '#nds-up-dock.show{display:grid}',
    '#nds-up-dock .nds-deck-btn{min-height:46px;font-size:14px;padding:6px 1px}',
    'html.nds-tallbag #nds-pbag{display:flex}',
    'html.nds-tallbag #c{visibility:hidden}',
    '#nds-upper.open,#nds-pbag.open{padding-bottom:calc(70px + env(safe-area-inset-bottom))}',
    '.petup{display:flex;flex-direction:column;gap:10px;flex:1;min-height:0}',
    '.petup-sec{display:flex;flex-direction:column;min-height:0;background:rgba(0,0,0,.28);border:2px solid rgba(214,172,84,.45);border-radius:10px;padding:8px 10px;box-sizing:border-box}',
    '.petup-talk{flex:0 0 auto;max-height:46%}',
    '.petup-loot{flex:1 1 0}',
    '.petup-h{flex:none;font-size:17px;font-weight:bold;color:#ffe28a;margin-bottom:6px}',
    '.petup .ann-wrap{height:auto;flex:1}',
    '.petup .ann-avatar{width:84px;height:84px}',
    '.petup .ann-avatar canvas{width:80px;height:80px;image-rendering:pixelated}',
    '.petup .ann-bub{font-size:16px}',
    '.petup .ann-hist{max-height:96px}',
    '.petup .nds-kpis{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:6px;flex:none;margin-bottom:6px}',
    '.petup .nds-kpi{display:flex;flex-direction:column;align-items:center;gap:1px;padding:4px 2px;border-radius:8px;background:linear-gradient(180deg,rgba(255,226,150,.13),rgba(255,226,150,.04));border:2px solid rgba(214,172,84,.4);white-space:nowrap;min-width:0}',
    '.petup .nds-kpi .kpi-l{font-size:12px;font-weight:bold;color:#e8d3a0}',
    '.petup .nds-kpi .kpi-v{font-size:18px;font-weight:bold;color:#ffe680;line-height:1.1;text-shadow:0 2px 0 #000}',
    '.petup-loot-list{flex:1;min-height:0;overflow-y:auto;display:flex;flex-direction:column;gap:3px}',
    '.petup-empty{margin:auto;color:#c9bfa8;font-size:14px;text-align:center;padding:14px 8px;line-height:1.5}',
    '@media (min-width:640px){.petup{flex-direction:row}.petup-talk{flex:1 1 0;max-height:none}.petup-loot{flex:1 1 0}.petup .ann-hist{max-height:none}}',
    '.pb-top{flex:none;padding:8px 10px 6px;border-bottom:2px solid rgba(214,172,84,.5);background:rgba(0,0,0,.3)}',
    '.pb-hdr{display:flex;align-items:center;gap:8px;font-size:14px;color:#ffe28a;margin-bottom:6px}',
    '.pb-hdr b{font-size:20px;color:#ffe6a0;margin-right:auto}',
    '.pb-card{display:flex;gap:10px;align-items:flex-start;background:rgba(0,0,0,.35);border:2px solid rgba(214,172,84,.45);border-radius:10px;padding:8px;min-height:118px}',
    '.pb-card canvas{width:64px;height:64px;image-rendering:pixelated;flex:none;border-radius:6px}',
    '.pb-info{flex:1;min-width:0}',
    '.pb-name{font-size:18px;font-weight:bold;line-height:1.25}',
    '.pb-sub{font-size:14px;color:#dccfb2;margin:2px 0 4px}',
    '.pb-line{display:flex;justify-content:space-between;gap:8px;font-size:14px;line-height:1.45}',
    '.pb-line span:first-child{color:#d6ac54;flex:none}',
    '.pb-line span:last-child{text-align:right}',
    '.pb-cmp{margin-top:4px;font-size:14px;color:#cfc4ae;border-top:1px dashed rgba(214,172,84,.35);padding-top:3px}',
    '.pb-cmp b.up{color:#86efac}.pb-cmp b.dn{color:#fca5a5}',
    '.pb-acts{display:flex;gap:8px;margin-top:8px}',
    '.pb-btn{appearance:none;flex:1;min-height:46px;border:2px solid #d6ac54;border-radius:9px;background:linear-gradient(180deg,#6e431c,#46280f);color:#fff4d6;font:bold 16px NSans,sans-serif;cursor:pointer;text-shadow:0 1px 0 #000}',
    '.pb-btn:disabled{opacity:.45;filter:grayscale(.5)}',
    '.pb-btn.sell{border-color:#e0b050;color:#ffd27a}.pb-btn.dis{border-color:#6aa8ff;color:#bcdcff}',
    '.pb-btn.confirm{background:linear-gradient(180deg,#9a3030,#5a1818);border-color:#ff9b8a}',
    '.pb-msg{min-height:20px;font-size:14px;color:#96ff96;text-align:center;margin-top:4px}',
    '.pb-tabs{flex:none;display:flex;gap:6px;padding:8px 10px 4px}',
    '.pb-tab{flex:1;min-height:40px;appearance:none;border:2px solid rgba(255,255,255,.22);border-radius:8px;background:rgba(40,26,14,.8);color:#e7dcc4;font:bold 15px NSans,sans-serif;cursor:pointer}',
    '.pb-tab.on{border-color:#ffe08a;color:#fff;background:rgba(120,82,36,.9)}',
    '.pb-grid{flex:1;min-height:0;overflow-y:auto;display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:7px;padding:6px 10px;align-content:start;-webkit-overflow-scrolling:touch}',
    '.pb-cell{position:relative;aspect-ratio:1/1;min-height:56px;border:2px solid rgba(150,120,70,.6);border-radius:8px;background:rgba(40,30,24,.85);display:flex;align-items:center;justify-content:center;cursor:pointer;padding:0}',
    '.pb-cell canvas{width:48px;height:48px;image-rendering:pixelated}',
    '.pb-cell img{width:44px;height:44px;image-rendering:pixelated}',
    '.pb-cell.sel{border-color:#ffec96;box-shadow:0 0 0 2px rgba(255,236,150,.55)}',
    '.pb-cell .pb-e{position:absolute;right:2px;top:2px;background:rgba(200,60,40,.95);color:#fff;font:bold 11px NSans,sans-serif;border-radius:4px;padding:0 4px}',
    '.pb-cell .pb-n{position:absolute;right:3px;bottom:1px;color:#f0dcff;font:bold 12px NSans,sans-serif;text-shadow:0 1px 0 #000}',
    '.pb-cell .pb-st{position:absolute;left:3px;top:1px;font:bold 12px NSans,sans-serif;text-shadow:0 1px 0 #000}',
    '.pb-quick{flex:none;display:flex;gap:8px;padding:6px 10px 10px}',
    '.pb-quick .pb-btn{min-height:42px;font-size:14px}',
    /* 大字背包改版：上半 ~58% 大字說明卡＋操作鈕，下半 ~40% 分頁＋快速賣出＋小格子 */
    '#nds-pbag.open,#nds-pbag.tall{display:flex}',
    '.pb-top{flex:0 0 58%;min-height:0;display:flex;flex-direction:column;padding:6px 10px 6px;box-sizing:border-box}',
    '.pb-hdr{margin-bottom:6px}',
    '.pb-hdr b{font-size:21px}',
    '.pb-hdr span{font-size:14px}',
    '.pb-detail{flex:1;min-height:0;overflow-y:auto;display:flex;flex-direction:column;-webkit-overflow-scrolling:touch}',
    '.pb-card{flex:1 0 auto;display:flex;flex-direction:column;gap:8px;padding:12px 12px 10px;border-radius:12px;background:linear-gradient(180deg,rgba(40,26,14,.75),rgba(12,8,6,.8));border:2px solid rgba(214,172,84,.55);min-height:0}',
    '.pb-head{display:flex;gap:12px;align-items:center;flex:none}',
    '.pb-ico{width:60px;height:60px;flex:none;display:flex;align-items:center;justify-content:center;border:2px solid rgba(214,172,84,.6);border-radius:9px;background:rgba(0,0,0,.45)}',
    '.pb-ico canvas,.pb-ico img{width:54px!important;height:54px!important;image-rendering:pixelated;border-radius:4px}',
    '.pb-title{flex:1;min-width:0}',
    '.pb-name{font-size:22px;font-weight:bold;line-height:1.2}',
    '.pb-tags{display:flex;flex-wrap:wrap;gap:5px;margin-top:5px;align-items:center}',
    '.pb-pill{display:inline-block;font-size:13px;font-weight:bold;line-height:1;padding:4px 8px;border-radius:999px;border:1.5px solid currentColor;background:rgba(0,0,0,.35)}',
    '.pb-pill.eq{color:#fff;background:rgba(200,60,40,.95);border-color:#ff9b8a}',
    '.pb-meta{font-size:14px;color:#dccfb2}',
    '.pb-stats{display:flex;flex-direction:column;gap:2px;flex:none}',
    '.pb-line{font-size:17px;line-height:1.45;padding:2px 2px;border-bottom:1px solid rgba(214,172,84,.14)}',
    '.pb-line.main span:last-child{font-size:20px;font-weight:bold}',
    '.pb-line.main span:first-child{color:#ffe08a;font-weight:bold}',
    '.pb-line span:first-child{color:#d6ac54}',
    '.pb-line.aff span:first-child{color:#9fdcff}',
    '.pb-cmp{margin-top:2px;font-size:16px;line-height:1.45;color:#e8dcc2;border:1.5px dashed rgba(214,172,84,.45);border-radius:8px;padding:6px 9px;background:rgba(0,0,0,.28);flex:none}',
    '.pb-cmp b{font-size:18px}',
    '.pb-cmp .pb-cmp-row{display:flex;justify-content:space-between;gap:8px}',
    '.pb-cmp b.up{color:#86efac}.pb-cmp b.dn{color:#fca5a5}',
    '.pb-cols{display:grid;grid-template-columns:minmax(0,1.08fr) minmax(0,1fr);gap:10px;align-items:start;flex:none}',
    '.pb-cols .pb-cmp{margin-top:0;font-size:15px;padding:6px 8px}',
    '.pb-cols .pb-cmp b{font-size:17px}',
    '.pb-cols .pb-line{font-size:16px}',
    '.pb-cols .pb-line span:first-child{flex:none;margin-right:6px}',
    '.pb-cols .pb-line{flex-wrap:wrap}',
    '.pb-cols .pb-line.main span:last-child{font-size:19px}',
    '.pb-top{flex-basis:69%}',
    '.pb-msg.empty{display:none}',
    '.pb-top{padding-top:4px}',
    '.pb-acts{margin-top:6px}',
    '.pb-card{padding:10px 12px 8px;gap:6px}',
    '.pb-line{line-height:1.38;padding:1px 2px}',
    '.pb-cmp{padding:5px 9px;line-height:1.38}',
    '.pb-cmp .pb-cmp-row{line-height:1.38}',
    '.pb-cmp-rows.two{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));column-gap:18px}',
    '.pb-cmp-rows.two .pb-cmp-row span{overflow-wrap:anywhere}',
    '.pb-detail{scrollbar-width:thin;scrollbar-color:rgba(214,172,84,.6) transparent}',
    '.pb-detail::-webkit-scrollbar{width:5px}.pb-detail::-webkit-scrollbar-thumb{background:rgba(214,172,84,.6);border-radius:3px}',
    '.pb-detail>.pb-foot{flex:none;margin-top:0;padding:5px 12px 0;border-top:1px solid rgba(214,172,84,.3)}',
    '.pb-detail>.pb-card{border-bottom-left-radius:8px;border-bottom-right-radius:8px}',
    '.pb-foot{display:flex;justify-content:space-between;gap:8px;font-size:15px;color:#cdbf9f;margin-top:auto;padding-top:6px;border-top:1px solid rgba(214,172,84,.3);flex:none}',
    '.pb-acts{flex:none;margin-top:8px;gap:8px}',
    '.pb-acts .pb-btn{min-height:44px;font-size:17px}',
    '.pb-msg{min-height:18px;font-size:14px;margin-top:2px}',
    '.pb-low{flex:1 1 0;min-height:0;display:flex;flex-direction:column;border-top:2px solid rgba(214,172,84,.4);background:rgba(0,0,0,.22)}',
    '.pb-tabs{padding:6px 10px 4px;gap:6px}',
    '.pb-tab{min-height:34px;font-size:15px}',
    '.pb-quick{padding:2px 10px 5px;gap:8px}',
    '.pb-quick .pb-btn{min-height:32px;font-size:14px;border-radius:8px}',
    '.pb-grid{flex:1;min-height:0;grid-template-columns:repeat(auto-fill,50px);justify-content:start;gap:6px;padding:4px 10px 8px}',
    '.pb-cell{width:50px;height:50px;min-height:0;aspect-ratio:auto;border-radius:7px;border-width:2px}',
    '.pb-cell canvas{width:40px;height:40px}',
    '.pb-cell img{width:38px;height:38px}',
    '.pb-cell .pb-e{font-size:10px;padding:0 3px;right:1px;top:1px}',
    '.pb-cell .pb-st{font-size:11px}',
    '.pb-cell .pb-plus{position:absolute;right:2px;bottom:0;color:#ffec78;font:bold 11px NSans,sans-serif;text-shadow:0 1px 0 #000}',
    '@media (min-width:600px){.pb-grid{grid-template-columns:repeat(auto-fill,62px);gap:8px 10px}.pb-cell{width:52px;height:52px}.pb-cell canvas{width:42px;height:42px}.pb-name{font-size:24px}.pb-line{font-size:18px}.pb-top{flex-basis:58%}.pb-ico,.pb-ico canvas{width:64px!important;height:64px!important}}',

    '.pb-empty{grid-column:1/-1;text-align:center;color:#b8ab92;padding:20px;font-size:15px}',
    '.nds-pop-x{appearance:none;border:1px solid #d6ac54;background:rgba(60,34,18,.9);color:#ffe6a8;border-radius:5px;padding:2px 8px;font:bold 12px NSans,sans-serif;cursor:pointer}',
    /* T-120：桌機／平板 NDS 下螢幕字體放大（直式手機 GB 掌機面板 deck-mode 與窄開口 art-narrow 不受影響） */
    '#nds-console.nds-big:not(.deck-mode) #nds-hinge{padding-top:4px;padding-bottom:4px}',
    '#nds-console.nds-big:not(.deck-mode) #nds-led{width:11px;height:11px}',
    '#nds-console.nds-big:not(.deck-mode) #nds-title{font-size:17px}',
    '#nds-console.nds-big:not(.deck-mode) #nds-tabs{gap:7px}',
    '#nds-console.nds-big:not(.deck-mode) .nds-tab{font-size:16px;padding:5px 14px;border-radius:8px}',
    '#nds-console.nds-big:not(.deck-mode) #nds-off-btn{font-size:15px;padding:5px 11px;border-radius:7px}',
    '#nds-console.nds-big:not(.deck-mode) #nds-lcd{padding:7px 10px}',
    /* 夥伴播報 */
    '#nds-console.nds-big:not(.deck-mode) #nds-lcd .ann-wrap{row-gap:5px;column-gap:14px}',
    '#nds-console.nds-big:not(.deck-mode) #nds-lcd .ann-top{gap:12px}',
    '#nds-console.nds-big:not(.deck-mode) #nds-lcd .ann-avatar{width:64px;height:64px;border-radius:10px}',
    '#nds-console.nds-big:not(.deck-mode) #nds-lcd .ann-avatar canvas{width:58px;height:58px}',
    '#nds-console.nds-big:not(.deck-mode) #nds-lcd .ann-name{font-size:17px}',
    '#nds-console.nds-big:not(.deck-mode) #nds-lcd .ann-main{gap:6px}',
    '#nds-console.nds-big:not(.deck-mode) #nds-lcd .ann-bub{font-size:23px;line-height:1.35;padding:7px 14px;min-height:0;border-radius:11px;display:flex;align-items:center;flex-wrap:wrap}',
    '#nds-console.nds-big:not(.deck-mode) #nds-lcd .ann-acts .nds-btn{font-size:16px;padding:6px 14px;border-radius:8px}',
    '#nds-console.nds-big:not(.deck-mode) #nds-lcd .ann-hist-h{font-size:15px;font-weight:bold}',
    '#nds-console.nds-big:not(.deck-mode) #nds-lcd .ann-hist{gap:5px}',
    '#nds-console.nds-big:not(.deck-mode) #nds-lcd .ann-row{font-size:16px;line-height:1.35;padding:4px 9px;gap:8px;font-weight:bold}',
    '#nds-console.nds-big:not(.deck-mode) #nds-lcd .ann-time{font-size:13px;margin-top:3px}',
    '#nds-console.nds-big:not(.deck-mode) #nds-lcd .ann-tag{font-size:13px;padding:0 6px}',
    '#nds-console.nds-big:not(.deck-mode) #nds-lcd .ann-empty{font-size:15px}',
    /* 戰報：上方大數字統計卡＋紀錄列 */
    '.nds-kpis{display:none}',
    '#nds-console.nds-big:not(.deck-mode) #nds-lcd .nds-kpis{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:8px;flex-shrink:0;margin-bottom:6px}',
    '#nds-console.nds-big:not(.deck-mode) #nds-lcd .nds-kpi{display:flex;align-items:baseline;justify-content:center;gap:7px;padding:3px 6px;border-radius:8px;background:linear-gradient(180deg,rgba(255,226,150,.13),rgba(255,226,150,.04));border:2px solid rgba(214,172,84,.5);white-space:nowrap;overflow:hidden}',
    '#nds-console.nds-big:not(.deck-mode) #nds-lcd .nds-kpi .kpi-l{font-size:15px;font-weight:bold;color:#e8d3a0}',
    '#nds-console.nds-big:not(.deck-mode) #nds-lcd .nds-kpi .kpi-v{font-size:27px;font-weight:bold;color:#ffe680;line-height:1.1;text-shadow:0 2px 0 #000}',
    '#nds-console.nds-big:not(.deck-mode) #nds-lcd .nds-log-top{margin-bottom:5px;gap:8px}',
    '#nds-console.nds-big:not(.deck-mode) #nds-lcd .nds-pill{font-size:15px;padding:3px 13px;border-radius:14px}',
    '#nds-console.nds-big:not(.deck-mode) #nds-lcd .nds-log-stat{font-size:15px}',
    '#nds-console.nds-big:not(.deck-mode) #nds-lcd .nds-log-list{gap:4px}',
    '#nds-console.nds-big:not(.deck-mode) #nds-lcd .nds-log-row{font-size:16px;padding:4px 9px;gap:9px;font-weight:bold}',
    '#nds-console.nds-big:not(.deck-mode) #nds-lcd .nds-log-rt{font-size:14px}',
    '#nds-console.nds-big:not(.deck-mode) #nds-lcd .nds-log-list>div[style]{font-size:16px!important}',
    /* DPS */
    '#nds-console.nds-big:not(.deck-mode) #nds-lcd .nds-dps-big{font-size:36px}',
    '#nds-console.nds-big:not(.deck-mode) #nds-lcd .nds-dps-big small{font-size:17px!important}',
    '#nds-console.nds-big:not(.deck-mode) #nds-lcd .nds-dps-head{gap:12px;margin-bottom:5px}',
    '#nds-console.nds-big:not(.deck-mode) #nds-lcd .nds-dps-head>span[style]{font-size:16px!important;font-weight:bold}',
    '#nds-console.nds-big:not(.deck-mode) #nds-lcd .nds-dps-head .nds-btn{font-size:15px!important;padding:4px 13px!important}',
    '#nds-console.nds-big:not(.deck-mode) #nds-lcd .nds-stone-ico{width:40px;height:40px}',
    '#nds-console.nds-big:not(.deck-mode) #nds-lcd .nds-dps-meta{font-size:16px;gap:18px;margin-bottom:6px}',
    '#nds-console.nds-big:not(.deck-mode) #nds-lcd .nds-dps-meta b{color:#ffe680;font-size:18px}',
    '#nds-console.nds-big:not(.deck-mode) #nds-lcd .nds-dps-bars{gap:6px}',
    '#nds-console.nds-big:not(.deck-mode) #nds-lcd .nds-sk-row{font-size:17px;font-weight:bold;gap:10px}',
    '#nds-console.nds-big:not(.deck-mode) #nds-lcd .nds-sk-name{width:130px;color:#ffe9b8}',
    '#nds-console.nds-big:not(.deck-mode) #nds-lcd .nds-sk-bar{height:18px;border-radius:6px}',
    '#nds-console.nds-big:not(.deck-mode) #nds-lcd .nds-sk-val{width:140px;font-size:16px;font-weight:bold;color:#fff1cc}',
    '#nds-console.nds-big:not(.deck-mode) #nds-lcd .nds-dps-bars>div[style]{font-size:16px!important}',
    /* 外框 */
    '#nds-console.nds-big:not(.deck-mode) #nds-lcd .nds-th-grid{grid-template-columns:repeat(auto-fill,minmax(190px,1fr));gap:8px}',
    '#nds-console.nds-big:not(.deck-mode) #nds-lcd .nds-th-card{padding:7px 10px;gap:5px;border-radius:9px}',
    '#nds-console.nds-big:not(.deck-mode) #nds-lcd .nds-th-card b{font-size:16px!important}',
    '#nds-console.nds-big:not(.deck-mode) #nds-lcd .nds-th-card span{font-size:14px!important}',
    '#nds-console.nds-big:not(.deck-mode) #nds-lcd .nds-th-card>div:last-child{font-size:14px!important;line-height:1.35!important}',
    '#nds-console.nds-big:not(.deck-mode) #nds-lcd .nds-sw{height:14px}',
    '#nds-console.nds-big:not(.deck-mode) #nds-lcd .nds-lockbox .lk-ico{font-size:34px}',
    '#nds-console.nds-big:not(.deck-mode) #nds-lcd .nds-lockbox .lk-t{font-size:20px}',
    '#nds-console.nds-big:not(.deck-mode) #nds-lcd .nds-lockbox .lk-d{font-size:16px}',
    /* T-120 修正：苦達斯外框原本上下排列，放大後下方紀錄被切掉 → 改回左右排列；外框卡片標題列允許換行不互相重疊 */
    '#nds-console.nds-big.art-kudas:not(.deck-mode) #nds-lcd .ann-wrap{display:grid;grid-template-columns:minmax(0,1.25fr) minmax(0,1fr);grid-template-rows:auto minmax(0,1fr);column-gap:14px;row-gap:4px}',
    '#nds-console.nds-big.art-kudas:not(.deck-mode) #nds-lcd .ann-top{grid-column:1;grid-row:1 / 3;align-self:center}',
    '#nds-console.nds-big.art-kudas:not(.deck-mode) #nds-lcd .ann-main{flex-direction:column;align-items:stretch;flex-wrap:nowrap}',
    '#nds-console.nds-big.art-kudas:not(.deck-mode) #nds-lcd .ann-bub{flex:0 0 auto}',
    '#nds-console.nds-big.art-kudas:not(.deck-mode) #nds-lcd .ann-hist-h{grid-column:2;grid-row:1;border-top:0;border-left:1px solid rgba(214,172,84,.3);padding:0 0 0 10px}',
    '#nds-console.nds-big.art-kudas:not(.deck-mode) #nds-lcd .ann-hist{grid-column:2;grid-row:2;border-left:1px solid rgba(214,172,84,.3);padding-left:8px}',
    '#nds-console.nds-big:not(.deck-mode) #nds-lcd .ann-acts{justify-content:flex-start}',
    '#nds-console.nds-big:not(.deck-mode) #nds-lcd .nds-th-grid{grid-template-columns:repeat(auto-fill,minmax(200px,1fr));align-content:start}',
    '#nds-console.nds-big:not(.deck-mode) #nds-lcd .nds-th-card>div:first-child{flex-wrap:wrap;row-gap:1px}',
    '#nds-console.nds-big:not(.deck-mode) #nds-lcd .nds-th-card b{white-space:nowrap}',
    '#nds-console.nds-big:not(.deck-mode) #nds-lcd .nds-th-card span{white-space:nowrap;margin-left:auto}',
    /* T-120 修正 2：內容高度要塞進下螢幕開口（約 150px），避免上下被切 */
    '#nds-console.nds-big:not(.deck-mode) #nds-lcd .ann-top{align-self:stretch;align-items:center}',
    '#nds-console.nds-big.art-kudas:not(.deck-mode) #nds-lcd .ann-top{align-self:stretch;align-items:center}',
    '#nds-console.nds-big:not(.deck-mode) #nds-lcd .ann-avatar{width:60px;height:60px}',
    '#nds-console.nds-big:not(.deck-mode) #nds-lcd .ann-avatar canvas{width:54px;height:54px}',
    '#nds-console.nds-big:not(.deck-mode) #nds-lcd .ann-name{font-size:16px}',
    '#nds-console.nds-big:not(.deck-mode) #nds-lcd .ann-main{gap:4px;justify-content:center}',
    '#nds-console.nds-big:not(.deck-mode) #nds-lcd .ann-bub{font-size:21px;line-height:1.3;padding:5px 12px}',
    '#nds-console.nds-big:not(.deck-mode) #nds-lcd .ann-acts .nds-btn{font-size:15px;padding:4px 12px}',
    '#nds-console.nds-big:not(.deck-mode) #nds-lcd .nds-log-stat{display:none}',
    '#nds-console.nds-big:not(.deck-mode) #nds-lcd .nds-log-top{margin-bottom:4px}',
    '#nds-console.nds-big:not(.deck-mode) #nds-lcd .nds-kpis{margin-bottom:4px}',
    '#nds-console.nds-big:not(.deck-mode) #nds-lcd .nds-kpi{padding:1px 6px}',
    '#nds-console.nds-big:not(.deck-mode) #nds-lcd .nds-kpi .kpi-v{font-size:25px}',
    '#nds-console.nds-big:not(.deck-mode) #nds-lcd .nds-log-row{padding:3px 9px}',
    '#nds-console.nds-big:not(.deck-mode) #nds-lcd .nds-th-grid{grid-template-columns:repeat(5,minmax(0,1fr));gap:7px}',
    '#nds-console.nds-big:not(.deck-mode) #nds-lcd .nds-th-card{padding:6px 7px;gap:4px}',
    '#nds-console.nds-big:not(.deck-mode) #nds-lcd .nds-th-card b{font-size:15px!important;white-space:normal}',
    '#nds-console.nds-big:not(.deck-mode) #nds-lcd .nds-th-card>div:first-child{flex-direction:column;align-items:flex-start;gap:0}',
    '#nds-console.nds-big:not(.deck-mode) #nds-lcd .nds-th-card span{margin-left:0}',
    '#nds-console.nds-big:not(.deck-mode) #nds-lcd .nds-sw{height:12px}',
    /* T-120 修正 3：夥伴播報按鈕移到名字同一列右側，不再被下緣切掉；外框改 3 欄並排、說明只留一行 */
    '#nds-console.nds-big:not(.deck-mode) #nds-lcd .ann-main{display:grid;grid-template-columns:minmax(0,1fr) auto;grid-template-rows:auto auto;align-items:center;align-content:center;column-gap:8px;row-gap:4px}',
    '#nds-console.nds-big:not(.deck-mode) #nds-lcd .ann-name{grid-column:1;grid-row:1}',
    '#nds-console.nds-big:not(.deck-mode) #nds-lcd .ann-acts{grid-column:2;grid-row:1;justify-content:flex-end;flex-wrap:nowrap}',
    '#nds-console.nds-big:not(.deck-mode) #nds-lcd .ann-bub{grid-column:1 / 3;grid-row:2}',
    '#nds-console.nds-big:not(.deck-mode) #nds-lcd .ann-acts .nds-btn{white-space:nowrap;padding:3px 10px}',
    '#nds-console.nds-big:not(.deck-mode) #nds-lcd .nds-th-grid{grid-template-columns:repeat(3,minmax(0,1fr));gap:6px 8px}',
    '#nds-console.nds-big:not(.deck-mode) #nds-lcd .nds-th-card{padding:4px 9px;gap:3px}',
    '#nds-console.nds-big:not(.deck-mode) #nds-lcd .nds-th-card>div:first-child{flex-direction:row;align-items:center;justify-content:space-between;flex-wrap:nowrap}',
    '#nds-console.nds-big:not(.deck-mode) #nds-lcd .nds-th-card b{font-size:16px!important;white-space:nowrap}',
    '#nds-console.nds-big:not(.deck-mode) #nds-lcd .nds-th-card span{margin-left:auto}',
    '#nds-console.nds-big:not(.deck-mode) #nds-lcd .nds-th-card>div:last-child{font-size:13px!important;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}',
    '#nds-console.nds-big:not(.deck-mode) #nds-lcd .nds-sw{height:9px}',
    /* T-120 修正 4：名字太長被擠成兩行且上緣被切 → 按鈕改放頭像下方，名字獨佔一列不換行 */
    '#nds-console.nds-big:not(.deck-mode) #nds-lcd .ann-top{display:grid;grid-template-columns:auto minmax(0,1fr);grid-template-rows:auto auto;align-content:center;justify-items:center;column-gap:12px;row-gap:6px}',
    '#nds-console.nds-big:not(.deck-mode) #nds-lcd .ann-avatar{grid-column:1;grid-row:1}',
    '#nds-console.nds-big:not(.deck-mode) #nds-lcd .ann-top>.ann-acts,#nds-console.nds-big:not(.deck-mode) #nds-lcd .ann-main>.ann-acts{grid-column:1;grid-row:2}',
    '#nds-console.nds-big:not(.deck-mode) #nds-lcd .ann-main{grid-column:2;grid-row:1 / 3;display:flex;flex-direction:column;justify-content:center;align-items:stretch;gap:5px;width:100%}',
    '#nds-console.nds-big:not(.deck-mode) #nds-lcd .ann-name{white-space:nowrap;font-size:16px}',
    '#nds-console.nds-big:not(.deck-mode) #nds-lcd .ann-acts .nds-btn{font-size:14px;padding:4px 8px}',
    '#nds-console.nds-big:not(.deck-mode) #nds-lcd .nds-th-card{padding:3px 9px;gap:2px}',
    '#nds-console.nds-big:not(.deck-mode) #nds-lcd .nds-th-grid{gap:5px 8px}',
    /* T-120 修正 5：按鈕／外框第二列底部略被切 → 縮小間距與內距 */
    '#nds-console.nds-big:not(.deck-mode) #nds-lcd .ann-main{gap:3px;justify-content:flex-start}',
    '#nds-console.nds-big:not(.deck-mode) #nds-lcd .ann-acts .nds-btn{padding:2px 10px;font-size:15px}',
    '#nds-console.nds-big:not(.deck-mode) #nds-lcd .ann-bub{padding:4px 12px}',
    '#nds-console.nds-big:not(.deck-mode) #nds-lcd .nds-th-card{padding:2px 9px;gap:1px;border-width:2px}',
    '#nds-console.nds-big:not(.deck-mode) #nds-lcd .nds-sw{height:8px}',
    '#nds-console.nds-big:not(.deck-mode) #nds-lcd .nds-th-grid{gap:4px 8px}',
    /* T-120 修正 6：按鈕改到名字同一列右側（該處原本空白），不再貼近下緣 */
    '#nds-console.nds-big:not(.deck-mode) #nds-lcd .ann-main{display:grid;grid-template-columns:minmax(0,1fr) auto;grid-template-rows:auto auto;align-items:center;align-content:center;column-gap:8px;row-gap:5px}',
    '#nds-console.nds-big:not(.deck-mode) #nds-lcd .ann-name{grid-column:1;grid-row:1}',
    '#nds-console.nds-big:not(.deck-mode) #nds-lcd .ann-main>.ann-acts{grid-column:2;grid-row:1;justify-content:flex-end;flex-wrap:nowrap;align-self:center}',
    '#nds-console.nds-big:not(.deck-mode) #nds-lcd .ann-bub{grid-column:1 / 3;grid-row:2}',
    '#nds-console.nds-big:not(.deck-mode) #nds-lcd .ann-acts .nds-btn{padding:3px 10px;font-size:15px;white-space:nowrap}',
    /* T-120 修正 7：名字要完整 → 還原直向排列，整體靠上並縮小垂直間距，讓按鈕完整露出 */
    '#nds-console.nds-big:not(.deck-mode) #nds-lcd .ann-main{display:flex;flex-direction:column;justify-content:flex-start;align-items:stretch;gap:4px}',
    '#nds-console.nds-big:not(.deck-mode) #nds-lcd .ann-top{align-content:start;align-items:start}',
    '#nds-console.nds-big:not(.deck-mode) #nds-lcd .ann-bub{flex:0 0 auto}',
    '#nds-console.nds-big:not(.deck-mode) #nds-lcd .ann-acts{justify-content:flex-end}',
    '#nds-console.nds-big:not(.deck-mode) #nds-lcd .ann-acts .nds-btn{padding:2px 10px;font-size:15px}',
    /* T-120 修正 8：按鈕放在對話框右側（同一列），長句子 3 行時也不會被下緣切掉，名字完整 */
    '#nds-console.nds-big:not(.deck-mode) #nds-lcd .ann-main{display:grid;grid-template-columns:minmax(0,1fr) auto;grid-template-rows:auto auto;align-items:center;align-content:center;column-gap:8px;row-gap:5px}',
    '#nds-console.nds-big:not(.deck-mode) #nds-lcd .ann-name{grid-column:1 / 3;grid-row:1}',
    '#nds-console.nds-big:not(.deck-mode) #nds-lcd .ann-bub{grid-column:1;grid-row:2;align-self:stretch}',
    '#nds-console.nds-big:not(.deck-mode) #nds-lcd .ann-main>.ann-acts{grid-column:2;grid-row:2;justify-content:flex-end;flex-wrap:nowrap;align-self:center}',
    '#nds-console.nds-big:not(.deck-mode) #nds-lcd .ann-acts .nds-btn{padding:6px 9px;font-size:15px;white-space:nowrap}',
    /* T-120 修正 9：左邊播報欄加寬，對話框不會被擠成窄條 */
    '#nds-console.nds-big.art-kudas:not(.deck-mode) #nds-lcd .ann-wrap,#nds-console.nds-big:not(.deck-mode) #nds-lcd .ann-wrap{grid-template-columns:minmax(0,1.75fr) minmax(0,1fr)}',
    '#nds-console.nds-big:not(.deck-mode) #nds-lcd .ann-bub{font-size:21px;line-height:1.28;padding:4px 10px}',
    /* T-120 修正 10：左欄再加寬，名字與按鈕同一列、對話框獨佔下一列且夠寬 */
    '#nds-console.nds-big:not(.deck-mode) #nds-lcd .ann-wrap,#nds-console.nds-big.art-kudas:not(.deck-mode) #nds-lcd .ann-wrap{grid-template-columns:minmax(0,2.1fr) minmax(0,1fr)}',
    '#nds-console.nds-big:not(.deck-mode) #nds-lcd .ann-name{grid-column:1;grid-row:1;white-space:nowrap}',
    '#nds-console.nds-big:not(.deck-mode) #nds-lcd .ann-main>.ann-acts{grid-column:2;grid-row:1;align-self:center;justify-content:flex-end}',
    '#nds-console.nds-big:not(.deck-mode) #nds-lcd .ann-bub{grid-column:1 / 3;grid-row:2;font-size:22px;line-height:1.3;padding:5px 12px}',
    '#nds-console.nds-big:not(.deck-mode) #nds-lcd .ann-acts .nds-btn{padding:4px 10px;font-size:15px}',
    /* T-120 修正 11：摺疊機／較窄的平板，左欄不夠寬 → 按鈕改回對話框下方（下螢幕較高，放得下） */
    '@media (max-width:980px){#nds-console.nds-big:not(.deck-mode) #nds-lcd .ann-main{display:flex;flex-direction:column;justify-content:center;align-items:stretch;gap:8px}#nds-console.nds-big:not(.deck-mode) #nds-lcd .ann-acts{justify-content:flex-start}#nds-console.nds-big:not(.deck-mode) #nds-lcd .ann-acts .nds-btn{font-size:16px;padding:6px 14px}#nds-console.nds-big:not(.deck-mode) #nds-lcd .ann-bub{font-size:23px}}',
    /* T-120 修正 12：右邊紀錄欄較窄時，標籤＋時間一列、內容獨佔下一列，不會被擠成一直排單字；歷史區不出現橫向捲軸 */
    '#nds-console.nds-big:not(.deck-mode) #nds-lcd .ann-hist{overflow-x:hidden}',
    '#nds-console.nds-big:not(.deck-mode) #nds-lcd .ann-row{flex-wrap:wrap;row-gap:1px}',
    '#nds-console.nds-big:not(.deck-mode) #nds-lcd .ann-row .ann-txt{flex:1 1 100%;min-width:0;word-break:break-all;line-height:1.35}',
    '/* T-120 修正 13：摺疊機（768 寬）下螢幕字反而太大 → 只在較窄寬度把字體與內距縮到約 78%，桌機 1280 不變 */',
    '@media (max-width:980px){#nds-console.nds-big:not(.deck-mode) #nds-hinge{padding:3px 8px;gap:4px}',
    '@media (max-width:980px){#nds-console.nds-big:not(.deck-mode) #nds-title{font-size:13px}',
    '@media (max-width:980px){#nds-console.nds-big:not(.deck-mode) #nds-tabs{gap:4px}',
    '@media (max-width:980px){#nds-console.nds-big:not(.deck-mode) .nds-tab{font-size:13px;padding:4px 8px;border-radius:7px}',
    '@media (max-width:980px){#nds-console.nds-big:not(.deck-mode) #nds-off-btn{font-size:12px;padding:4px 7px;margin-left:2px;white-space:nowrap;flex-shrink:0}',
    '@media (max-width:980px){#nds-console.nds-big:not(.deck-mode) #nds-lcd{padding:6px 8px}',
    '@media (max-width:980px){#nds-console.nds-big:not(.deck-mode) #nds-lcd .ann-avatar{width:50px;height:50px}',
    '@media (max-width:980px){#nds-console.nds-big:not(.deck-mode) #nds-lcd .ann-avatar canvas{width:44px;height:44px}',
    '@media (max-width:980px){#nds-console.nds-big:not(.deck-mode) #nds-lcd .ann-top{column-gap:9px;row-gap:5px}',
    '@media (max-width:980px){#nds-console.nds-big:not(.deck-mode) #nds-lcd .ann-name{font-size:13px}',
    '@media (max-width:980px){#nds-console.nds-big:not(.deck-mode) #nds-lcd .ann-main{gap:6px}',
    '@media (max-width:980px){#nds-console.nds-big:not(.deck-mode) #nds-lcd .ann-bub{font-size:17px;line-height:1.32;padding:4px 9px;border-radius:9px}',
    '@media (max-width:980px){#nds-console.nds-big:not(.deck-mode) #nds-lcd .ann-acts .nds-btn{font-size:13px;padding:4px 11px}',
    '@media (max-width:980px){#nds-console.nds-big:not(.deck-mode) #nds-lcd .ann-hist-h{font-size:12px}',
    '@media (max-width:980px){#nds-console.nds-big:not(.deck-mode) #nds-lcd .ann-row{font-size:13px;padding:3px 7px;gap:6px}',
    '@media (max-width:980px){#nds-console.nds-big:not(.deck-mode) #nds-lcd .ann-time{font-size:11px;margin-top:2px}',
    '@media (max-width:980px){#nds-console.nds-big:not(.deck-mode) #nds-lcd .ann-tag{font-size:11px;padding:0 5px}',
    '@media (max-width:980px){#nds-console.nds-big:not(.deck-mode) #nds-lcd .ann-empty{font-size:12px}',
    '@media (max-width:980px){#nds-console.nds-big:not(.deck-mode) #nds-lcd .nds-kpis{gap:6px;margin-bottom:4px}',
    '@media (max-width:980px){#nds-console.nds-big:not(.deck-mode) #nds-lcd .nds-kpi{gap:5px;padding:1px 5px;border-radius:6px}',
    '@media (max-width:980px){#nds-console.nds-big:not(.deck-mode) #nds-lcd .nds-kpi .kpi-l{font-size:12px}',
    '@media (max-width:980px){#nds-console.nds-big:not(.deck-mode) #nds-lcd .nds-kpi .kpi-v{font-size:20px}',
    '@media (max-width:980px){#nds-console.nds-big:not(.deck-mode) #nds-lcd .nds-pill{font-size:12px;padding:2px 10px}',
    '@media (max-width:980px){#nds-console.nds-big:not(.deck-mode) #nds-lcd .nds-log-row{font-size:13px;padding:2px 7px;gap:7px}',
    '@media (max-width:980px){#nds-console.nds-big:not(.deck-mode) #nds-lcd .nds-log-rt{font-size:11px}',
    '@media (max-width:980px){#nds-console.nds-big:not(.deck-mode) #nds-lcd .nds-log-list>div[style]{font-size:13px!important}',
    '@media (max-width:980px){#nds-console.nds-big:not(.deck-mode) #nds-lcd .nds-dps-big{font-size:28px}',
    '@media (max-width:980px){#nds-console.nds-big:not(.deck-mode) #nds-lcd .nds-dps-big small{font-size:13px!important}',
    '@media (max-width:980px){#nds-console.nds-big:not(.deck-mode) #nds-lcd .nds-dps-head{gap:9px;margin-bottom:4px}',
    '@media (max-width:980px){#nds-console.nds-big:not(.deck-mode) #nds-lcd .nds-dps-head>span[style]{font-size:13px!important}',
    '@media (max-width:980px){#nds-console.nds-big:not(.deck-mode) #nds-lcd .nds-dps-head .nds-btn{font-size:12px!important;padding:3px 10px!important}',
    '@media (max-width:980px){#nds-console.nds-big:not(.deck-mode) #nds-lcd .nds-stone-ico{width:32px;height:32px}',
    '@media (max-width:980px){#nds-console.nds-big:not(.deck-mode) #nds-lcd .nds-dps-meta{font-size:13px;gap:14px;margin-bottom:5px}',
    '@media (max-width:980px){#nds-console.nds-big:not(.deck-mode) #nds-lcd .nds-dps-meta b{font-size:14px}',
    '@media (max-width:980px){#nds-console.nds-big:not(.deck-mode) #nds-lcd .nds-dps-bars{gap:5px}',
    '@media (max-width:980px){#nds-console.nds-big:not(.deck-mode) #nds-lcd .nds-sk-row{font-size:13px;gap:8px}',
    '@media (max-width:980px){#nds-console.nds-big:not(.deck-mode) #nds-lcd .nds-sk-name{width:104px}',
    '@media (max-width:980px){#nds-console.nds-big:not(.deck-mode) #nds-lcd .nds-sk-bar{height:14px;border-radius:5px}',
    '@media (max-width:980px){#nds-console.nds-big:not(.deck-mode) #nds-lcd .nds-sk-val{width:112px;font-size:13px}',
    '@media (max-width:980px){#nds-console.nds-big:not(.deck-mode) #nds-lcd .nds-dps-bars>div[style]{font-size:13px!important}',
    '@media (max-width:980px){#nds-console.nds-big:not(.deck-mode) #nds-lcd .nds-th-grid{gap:4px 6px}',
    '@media (max-width:980px){#nds-console.nds-big:not(.deck-mode) #nds-lcd .nds-th-card{padding:2px 7px}',
    '@media (max-width:980px){#nds-console.nds-big:not(.deck-mode) #nds-lcd .nds-th-card b{font-size:13px!important}',
    '@media (max-width:980px){#nds-console.nds-big:not(.deck-mode) #nds-lcd .nds-th-card span{font-size:11px!important}',
    '@media (max-width:980px){#nds-console.nds-big:not(.deck-mode) #nds-lcd .nds-th-card>div:last-child{font-size:11px!important}',
    '@media (max-width:980px){#nds-console.nds-big:not(.deck-mode) #nds-lcd .nds-sw{height:7px}',
    '@media (max-width:980px){#nds-console.nds-big:not(.deck-mode) #nds-lcd .nds-lockbox .lk-ico{font-size:27px}',
    '@media (max-width:980px){#nds-console.nds-big:not(.deck-mode) #nds-lcd .nds-lockbox .lk-t{font-size:16px}',
    '@media (max-width:980px){#nds-console.nds-big:not(.deck-mode) #nds-lcd .nds-lockbox .lk-d{font-size:13px}',
    '@media (max-width:980px){#nds-console.nds-big:not(.deck-mode) #nds-lcd .nds-th-grid{grid-template-columns:repeat(2,minmax(0,1fr))}',
  ].join('\n');
  document.head.appendChild(stEl);

  // Lower NDS console DOM
  const con = document.createElement('div');
  con.id = 'nds-console';
  con.innerHTML = '<div id="nds-hinge"><span id="nds-led"></span><span id="nds-title">NDS模式</span><div id="nds-tabs"></div><button id="nds-off-btn" title="關閉 NDS模式">關閉</button></div>' +
    '<div id="nds-deco-strip"></div>' +
    '<div id="nds-body-row"><div id="nds-lcd"></div><div id="nds-kudas-side"><canvas width="84" height="108"></canvas><span class="kd-cap">✦ 苦達斯 ✦</span></div></div>';
  document.body.appendChild(con);
  const hingeEl = con.querySelector('#nds-hinge');
  const titleEl = con.querySelector('#nds-title');
  const tabsEl = con.querySelector('#nds-tabs');
  const lcdEl = con.querySelector('#nds-lcd');
  const kudasCv = con.querySelector('#nds-kudas-side canvas');
  con.querySelector('#nds-off-btn').addEventListener('click', e => { e.stopPropagation(); setNdsOn(false); });

  // ---------- 下螢幕真實像素外框圖（GPT 製作）----------
  // 每個主題一個固定檔名；圖檔存在才套用，缺少時自動退回原本的 CSS 外框。
  // inset＝中央開口（不含切角）相對整張圖的比例 [左, 上, 右, 下]，內容會排在開口內。
  const FRAME_ART = {
    // slice＝5 段式橫向切片（原圖 px）：[左翼寬 lw, 右翼寬 rw, 中央飾件 cx0, cx1, 內容安全左界, 內容安全右界]
    // 左翼／右翼／中央飾件永遠以 1:1 比例繪製，只有中間的素面橫框會被拉長，任何螢幕比例都不會變形
    game: { src: 'assets/nds/frame_game.png', inset: [0.0879, 0.1416, 0.0879, 0.1357], slice: [150, 150, 330, 696, 100, 924] },
    jpunk: { src: 'assets/nds/frame_jpunk.png', inset: [0.0892, 0.1445, 0.0892, 0.1367], slice: [236, 226, 290, 738, 100, 924] },
    cyber: { src: 'assets/nds/frame_cyber.png', inset: [0.0840, 0.1367, 0.0827, 0.1387], slice: [124, 128, 336, 692, 96, 930] },
    petcute: { src: 'assets/nds/frame_pet.png', inset: [0.1016, 0.1416, 0.0983, 0.1377], slice: [172, 172, 318, 706, 112, 912] },
    // 苦達斯在左右兩側往內傾：安全區取整段高度都不碰到人物的範圍，再多留一點內距
    // 苦達斯：NDS 下螢幕用兩側有苦達斯的版本；背包視窗另用細邊框版本（bagSrc），背包維持原本大小
    // 之後若有吟遊詩人／弓箭手等角色主題，只要加上 bagSrc（與選填 bagInset）就能用各自的背包外框
    kudas: { src: 'assets/nds/frame_kudas.png', inset: [0.1439, 0.1436, 0.2331, 0.1377], padX: 0.018, slice: [252, 290, 292, 724, 160, 772], bagSrc: 'assets/nds/frame_kudas_bag.png', bagInset: [0.0862, 0.1503, 0.0862, 0.1254] },
  };
  const FRAME_STATE = {}; // id -> {ok, url, inset}
  const frameArtEl = document.createElement('div');
  frameArtEl.id = 'nds-frame-art';
  con.appendChild(frameArtEl);
  const frameCv = document.createElement('canvas');
  frameCv.id = 'nds-frame-canvas';
  frameArtEl.appendChild(frameCv);
  let FRAME_DRAW = null; // 最近一次繪製資訊（除錯／驗證用）
  function frameProbe(id) {
    const fa = FRAME_ART[id];
    if (!fa || FRAME_STATE[id]) return;
    const st = FRAME_STATE[id] = { ok: false, loading: true, url: '', inset: fa.inset, padX: fa.padX || 0, img: null };
    const im = new Image();
    im.onload = () => {
      st.loading = false;
      try {
        // 沒有預先量好開口時，從圖片中央往外找透明開口
        let inset = fa.inset;
        const cv = document.createElement('canvas');
        cv.width = im.naturalWidth; cv.height = im.naturalHeight;
        const cx = cv.getContext('2d');
        cx.drawImage(im, 0, 0);
        const W = cv.width, H = cv.height;
        const d = cx.getImageData(0, 0, W, H).data;
        const A = (x, y) => d[(y * W + x) * 4 + 3];
        if (!inset && A(W >> 1, H >> 1) < 40) {
          let l = W >> 1, r = W >> 1, t = H >> 1, b = H >> 1;
          while (l > 0 && A(l - 1, H >> 1) < 40) l--;
          while (r < W - 1 && A(r + 1, H >> 1) < 40) r++;
          while (t > 0 && A(W >> 1, t - 1) < 40) t--;
          while (b < H - 1 && A(W >> 1, b + 1) < 40) b++;
          // 避開切角：取開口內完整的矩形
          inset = [l / W + 0.012, t / H + 0.02, (W - 1 - r) / W + 0.012, (H - 1 - b) / H + 0.02];
        }
        if (!inset || A(W >> 1, H >> 1) >= 40) { st.ok = false; return; } // 中央沒有透明開口就不套用
        st.inset = inset;
        st.img = im;
        st.url = fa.src;
        st.ok = true;
        BAG_FRAME_DIRTY = true;
      } catch (e) { st.ok = false; }
      applyThemeStyles();
      if (ST.on) applyLayout();
    };
    im.onerror = () => { st.loading = false; st.ok = false; };
    im.src = fa.src;
  }
  let BAG_FRAME_DIRTY = false;
  // 背包專用外框：主題有 bagSrc 時，背包視窗改用這張圖（NDS 下螢幕仍用 src）
  const BAG_FRAME_STATE = {}; // id -> {ok, loading, inset, img}
  function bagFrameProbe(id) {
    const fa = FRAME_ART[id];
    if (!fa || !fa.bagSrc || BAG_FRAME_STATE[id]) return;
    const st = BAG_FRAME_STATE[id] = { ok: false, loading: true, inset: fa.bagInset || null, img: null };
    const im = new Image();
    im.onload = () => {
      st.loading = false;
      try {
        const cv = document.createElement('canvas');
        cv.width = im.naturalWidth; cv.height = im.naturalHeight;
        const cx = cv.getContext('2d');
        cx.drawImage(im, 0, 0);
        const W = cv.width, H = cv.height;
        const d = cx.getImageData(0, 0, W, H).data;
        const A = (x, y) => d[(y * W + x) * 4 + 3];
        let inset = st.inset;
        if (!inset && A(W >> 1, H >> 1) < 40) {
          let l = W >> 1, r = W >> 1, t = H >> 1, b = H >> 1;
          while (l > 0 && A(l - 1, H >> 1) < 40) l--;
          while (r < W - 1 && A(r + 1, H >> 1) < 40) r++;
          while (t > 0 && A(W >> 1, t - 1) < 40) t--;
          while (b < H - 1 && A(W >> 1, b + 1) < 40) b++;
          inset = [l / W + 0.012, t / H + 0.02, (W - 1 - r) / W + 0.012, (H - 1 - b) / H + 0.02];
        }
        if (!inset || A(W >> 1, H >> 1) >= 40) { st.ok = false; return; }
        st.inset = inset;
        st.img = im;
        st.ok = true;
        BAG_FRAME_DIRTY = true;
      } catch (e) { st.ok = false; }
      if (ST.on) applyLayout();
    };
    im.onerror = () => { st.loading = false; st.ok = false; };
    im.src = fa.bagSrc;
  }
  function activeFrameArt() {
    const id = activeTheme().id;
    frameProbe(id);
    const st = FRAME_STATE[id];
    return st && st.ok ? st : null;
  }
  // 5 段式外框繪製：
  //  W/H 接近或大於原圖比例（3:2）→ 以高度決定比例 s = H/natH，左翼、右翼、中央飾件保持原比例，
  //  左右中段（素面橫框）各自拉長補滿；W/H 比原圖窄（直式手機）→ 整張等比縮放（下螢幕高度會先調整成接近 3:2）。
  // 直式 GB模式：下螢幕很高。外框依寬度等比縮放（不拉高、不變形）：整張貼在頂端，
  // 把原本的底邊橫框移到最底端，中間用側邊框的一段上下鏡像重複補滿，看起來是一整片掌機下半部。
  // 苦達斯左右是人物：整張貼頂，只移底部中央橫框，兩側用左側開口旁的紅邊（右側左右鏡像）延伸。
  const TALL_P = {
    game: { bandY: 584, inL: 80, inR: 944, rows: [225, 255], lw: 100, rw: 100 },
    jpunk: { bandY: 584, inL: 80, inR: 944, rows: [160, 180], lw: 100, rw: 100 },
    cyber: { bandY: 584, inL: 78, inR: 946, rows: [150, 170], lw: 96, rw: 96 },
    petcute: { bandY: 584, inL: 84, inR: 940, rows: [505, 530], lw: 112, rw: 112 },
    // 直式 GB 下螢幕的苦達斯主題：改用背包專用細邊框 frame_kudas_bag.png（兩側是乾淨的玫瑰邊條，沒有人物）
    kudasBag: { bandY: 566, inL: 70, inR: 954, rows: [330, 420], lw: 80, rw: 80 },
  };
  function kudasBagTallArt() {
    bagFrameProbe('kudas');
    const st = BAG_FRAME_STATE.kudas;
    return st && st.ok && st.img ? st : null;
  }
  function drawTallFrame(id, fa, g, W, H, imgOverride) {
    const img = imgOverride || fa.img;
    const natW = img.naturalWidth || 1024, natH = img.naturalHeight || 683;
    const s = W / natW;
    g.imageSmoothingEnabled = true;
    g.imageSmoothingQuality = 'high';
    const fullH = natH * s;
    const put = (sx, sy, sw, sh, dx, dy, dw, dh) => { if (sw <= 0 || sh <= 0 || dw <= 0 || dh <= 0) return; g.drawImage(img, sx, sy, sw, sh, dx, dy, dw, dh); };
    g.clearRect(0, 0, W, H);
    const ins = fa.inset;
    if (H <= fullH + 2) {
      put(0, 0, natW, natH, 0, 0, W, fullH);
      return { mode: 'tall-fit', s, safeL: ins[0] * W, safeR: ins[2] * W };
    }
    put(0, 0, natW, natH, 0, 0, W, fullH);
    const tiles = (gapTop, gapBot, r0, r1, draw) => {
      const th = (r1 - r0) * s;
      let y = gapTop, flip = false, guard = 0;
      while (y < gapBot - 0.5 && guard++ < 200) {
        const h = Math.min(th, gapBot - y);
        const srcH = h / s;
        if (!flip) draw(r0, srcH, y, h, false);
        else draw(r1 - srcH, srcH, y, h, true);
        y += h; flip = !flip;
      }
    };
    if (id === 'kudas' && !imgOverride) {
      // 背包細邊框還沒載入時先整張等比貼頂，載入後會重畫成細邊框
      put(0, 0, natW, natH, 0, 0, W, fullH);
      return { mode: 'tall-fit', s, safeL: ins[0] * W, safeR: ins[2] * W };
    }
    const P = (id === 'kudas' && imgOverride) ? TALL_P.kudasBag : (TALL_P[id] || TALL_P.game);
    const bandY = P.bandY, bandH = (natH - bandY) * s;
    g.clearRect(P.inL * s, (bandY - 2) * s, (P.inR - P.inL) * s, H - (bandY - 2) * s + 1);
    const gapTop = (bandY - 2) * s, gapBot = H - bandH + 2 * s;
    tiles(gapTop, gapBot, P.rows[0], P.rows[1], (sy, srcH, y, h, flip) => {
      const lw = P.lw * s, rw = P.rw * s;
      if (!flip) {
        put(0, sy, P.lw, srcH, 0, y, lw, h);
        put(natW - P.rw, sy, P.rw, srcH, W - rw, y, rw, h);
      } else {
        g.save(); g.translate(0, y + h); g.scale(1, -1);
        put(0, sy, P.lw, srcH, 0, 0, lw, h);
        // 右側邊條：座標已平移到 (0, y+h)，所以本地 y 要用 0（原本誤用 y，鏡像片段被畫到別處 → 右側出現一條條橫向斷縫）
        put(natW - P.rw, sy, P.rw, srcH, W - rw, 0, rw, h);
        g.restore();
      }
    });
    put(0, bandY, natW, natH - bandY, 0, H - bandH, W, bandH);
    return { mode: 'tall', s, safeL: ins[0] * W, safeR: ins[2] * W };
  }

  function drawFrameArtCanvas(id, fa) {
    const img = fa.img;
    const W = con.clientWidth, H = con.clientHeight;
    if (!W || !H || !img) return null;
    const natW = img.naturalWidth || 1024, natH = img.naturalHeight || 683;
    const dpr = Math.max(1, Math.min(3, window.devicePixelRatio || 1));
    const pw = Math.round(W * dpr), ph = Math.round(H * dpr);
    if (frameCv.width !== pw || frameCv.height !== ph) { frameCv.width = pw; frameCv.height = ph; }
    const g = frameCv.getContext('2d');
    g.setTransform(1, 0, 0, 1, 0, 0);
    g.clearRect(0, 0, pw, ph);
    g.setTransform(dpr, 0, 0, dpr, 0, 0);
    g.imageSmoothingEnabled = true;
    g.imageSmoothingQuality = 'high';
    const art = FRAME_ART[id] || {};
    const sl = art.slice;
    const ratio = W / H, natRatio = natW / natH;
    let info;
    const put = (sx0, sx1, dx0, dx1) => {
      if (sx1 - sx0 <= 0 || dx1 - dx0 <= 0) return;
      g.drawImage(img, sx0, 0, sx1 - sx0, natH, dx0, 0, dx1 - dx0, H);
    };
    if (isHHDeck() && ratio < natRatio - 0.005) {
      const kb = id === 'kudas' ? kudasBagTallArt() : null;
      info = drawTallFrame(id, fa, g, W, H, kb ? kb.img : null);
      if (kb) {
        const bi = kb.inset || [0.0862, 0.1503, 0.0862, 0.1254];
        info.safeL = bi[0] * W; info.safeR = bi[2] * W; info.topIn = bi[1]; info.botIn = bi[3]; info.kbag = true;
      }
      info.W = W; info.H = H; info.id = id; info.dpr = dpr;
      FRAME_DRAW = info;
      return info;
    }
    if (sl && ratio >= natRatio - 0.005) {
      const [lw, rw, cx0, cx1] = sl;
      let s = H / natH;
      const need = lw + rw + (cx1 - cx0);
      if (need * s > W) s = W / need; // 保險：固定段放不下時整體等比縮小
      const lwD = lw * s, rwD = rw * s, cwD = (cx1 - cx0) * s;
      const cL = W / 2 - cwD / 2, cR = W / 2 + cwD / 2;
      const e = 0.5 / dpr; // 切片接縫稍微重疊，避免出現細縫
      put(0, lw, 0, lwD + e);
      put(lw, cx0, lwD - e, cL + e);
      put(cx1, natW - rw, cR - e, W - rwD + e);
      put(cx0, cx1, cL, cR);
      put(natW - rw, natW, W - rwD, W);
      const safeL = sl[4] != null ? sl[4] * s : lwD;
      const safeR = sl[5] != null ? (natW - sl[5]) * s : rwD;
      info = { mode: 'slice', s, lwD, rwD, cwD, cL, cR, safeL, safeR };
    } else {
      // 等比：寬度優先，置中（高度若不足由版面調整補齊）
      const s = Math.min(W / natW, H / natH);
      const dw = natW * s, dh = natH * s;
      const dx = (W - dw) / 2, dy = (H - dh) / 2;
      g.drawImage(img, 0, 0, natW, natH, dx, dy, dw, dh);
      const ins = fa.inset;
      info = { mode: 'uniform', s, dx, dy, safeL: dx + ins[0] * dw, safeR: W - (dx + dw - ins[2] * dw) };
    }
    info.W = W; info.H = H; info.id = id; info.dpr = dpr;
    FRAME_DRAW = info;
    return info;
  }

  // 直式／窄螢幕：下螢幕比外框原比例（3:2）更高時，把下螢幕高度縮到接近 3:2，外框就能整張等比顯示、不壓扁
  function fitConsoleToFrameAspect() {
    if (!ST.on) return;
    if (isHHDeck()) return; // 直式 GB模式：下螢幕要一路延伸到底，不縮成 3:2
    const fa = activeFrameArt();
    if (!fa || !fa.img) return;
    const W = con.clientWidth, H = con.clientHeight;
    if (!W || !H) return;
    const natRatio = (fa.img.naturalWidth || 1024) / (fa.img.naturalHeight || 683);
    if (W / H < natRatio - 0.005) {
      const nh = Math.max(160, Math.round(W / natRatio));
      if (nh < H) con.style.height = nh + 'px';
    }
  }

  function applyFrameArt() {
    const fa = ST.on ? activeFrameArt() : null;
    con.classList.toggle('art-frame', !!fa);
    con.classList.toggle('art-kudas', !!(fa && activeTheme().id === 'kudas'));
    con.classList.toggle('art-narrow', !!fa && con.clientWidth > 0 && con.clientWidth < 480);
    con.classList.toggle('nds-big', !isHHDeck() && innerWidth >= 600); // T-120：桌機／平板放大下螢幕字
    if (!fa) {
      frameArtEl.style.display = 'none';
      hingeEl.style.margin = ''; bodyRowReset();
      FRAME_DRAW = null;
      return;
    }
    frameArtEl.style.display = 'block';
    fitConsoleToFrameAspect();
    const W = con.clientWidth, H = con.clientHeight;
    if (!W || !H) return;
    const info = drawFrameArtCanvas(activeTheme().id, fa);
    if (!info) return;
    const [, t, , b] = fa.inset;
    const px = Math.round((fa.padX || 0) * (fa.img.naturalWidth || 1024) * info.s);
    const pl = Math.round(info.safeL) + 4 + px, pr = Math.round(info.safeR) + 4 + px;
    const pt = Math.round(H * t) + 2, pb = Math.round(H * b) + 2;
    hingeEl.style.margin = pt + 'px ' + pr + 'px 0 ' + pl + 'px';
    const row = con.querySelector('#nds-body-row');
    if (row) row.style.padding = '5px ' + pr + 'px ' + pb + 'px ' + pl + 'px';
  }
  function bodyRowReset() {
    const row = con.querySelector('#nds-body-row');
    if (row) row.style.padding = '';
  }

  // ---------- 測傷魔石圖示：直接沿用遊戲現有 48×48 道具圖「赤焰魔晶碎屑」（itemicons48/115），不自己畫新圖 ----------
  const STONE_SRC = 'itemicons48/115_赤焰魔晶碎屑.png';
  const stoneImg = new Image();
  stoneImg.onload = () => { stoneDirty = true; };
  stoneImg.src = STONE_SRC;
  let stoneDirty = true, stoneLastState = '';
  const dpsStateCls = () => DPS.totalDmg <= 0 ? 'idl' : (DPS.frozen ? 'frz' : 'run');
  function drawStoneWidget(state) {
    if (!stoneCv) return;
    if (!stoneDirty && state === stoneLastState) return;
    stoneDirty = false; stoneLastState = state;
    const g = stoneCv.getContext('2d');
    g.clearRect(0, 0, 46, 46);
    g.imageSmoothingEnabled = false;
    const src = (window.__icon48 && window.__icon48.IM && window.__icon48.IM['pet:115']) || stoneImg;
    if (src && (src.naturalWidth || src.width)) g.drawImage(src, 0, 0, 46, 46);
  }

  // Non-NDS DPS Mini Capsule DOM
  const dpsCap = document.createElement('div');
  dpsCap.id = 'nds-dps-cap';
  dpsCap.innerHTML = '<div id="nds-dps-pill" class="st-idl" role="button" title="測傷魔石：點一下看 DPS 明細"><span id="nds-stone-wrap"><canvas id="nds-stone-cv" width="46" height="46"></canvas></span><span id="nds-cap-txt">DPS 0/s</span></div><div id="nds-dps-pop"></div>';
  document.body.appendChild(dpsCap);
  const dpsPill = dpsCap.querySelector('#nds-dps-pill');
  const stoneCv = dpsCap.querySelector('#nds-stone-cv');
  const dpsTxt = dpsCap.querySelector('#nds-cap-txt');
  const dpsPop = dpsCap.querySelector('#nds-dps-pop');
  dpsPill.addEventListener('click', e => {
    e.stopPropagation();
    ST.dpsExp = !ST.dpsExp;
    dpsCap.classList.toggle('exp', ST.dpsExp);
    persist(false);
    renderDpsCapsule(true);
  });

  // Non-NDS Pet Popup DOM
  const petPop = document.createElement('div');
  petPop.id = 'nds-pet-pop';
  petPop.innerHTML = '<div class="nds-pop-hdr"><span style="font-size:14px;color:#ffe6a0;font-weight:bold">🎙️ 夥伴播報</span><button class="nds-pop-x" id="nds-pet-x">關閉</button></div><div id="nds-pet-body"></div>';
  document.body.appendChild(petPop);
  const petPopBody = petPop.querySelector('#nds-pet-body');
  const miniBub = document.createElement('div');
  miniBub.id = 'nds-ann-bubble';
  document.body.appendChild(miniBub);
  function placePetPop() {
    try {
      const cv = document.getElementById('c');
      const r = cv && cv.getBoundingClientRect();
      if (!r || !r.height) return;
      const portraitBottom = r.top + r.height * (110 / 720);
      const top = Math.max(6, Math.min(portraitBottom + 8, innerHeight - 160));
      petPop.style.top = Math.round(top) + 'px';
      petPop.style.maxHeight = Math.round(innerHeight - top - 8) + 'px';
    } catch (e) { }
  }
  petPop.querySelector('#nds-pet-x').addEventListener('click', e => {
    e.stopPropagation();
    PET_UI.popOpen = false;
    petPop.classList.remove('open');
  });

  // ---------- 繪製苦達斯真實素材徽章（僅取用現有 IMG.por / IMG.kudas_idle，絕不憑空造圖） ----------
  function drawKudasEmblem() {
    if (!kudasCv) return;
    const ctx = kudasCv.getContext('2d');
    if (!ctx) return;
    ctx.clearRect(0, 0, kudasCv.width, kudasCv.height);
    ctx.imageSmoothingEnabled = false;
    // 暗紅黑金菱形光環背板
    const g = ctx.createRadialGradient(42, 46, 6, 42, 46, 46);
    g.addColorStop(0, 'rgba(255,77,121,0.45)');
    g.addColorStop(0.65, 'rgba(120,18,52,0.25)');
    g.addColorStop(1, 'rgba(16,4,10,0)');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, 84, 108);
    // 金邊菱形框
    ctx.strokeStyle = 'rgba(240,196,108,0.65)';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(42, 6); ctx.lineTo(78, 52); ctx.lineTo(42, 98); ctx.lineTo(6, 52); ctx.closePath();
    ctx.stroke();
    try {
      const sprite = (typeof IMG !== 'undefined' && IMG) ? (IMG.kudas_idle || IMG.por) : null;
      if (sprite && sprite.width) {
        const sc = Math.min(76 / sprite.width, 92 / sprite.height);
        const dw = Math.round(sprite.width * sc), dh = Math.round(sprite.height * sc);
        ctx.drawImage(sprite, Math.round(42 - dw / 2), Math.round(98 - dh), dw, dh);
      }
      const por = (typeof IMG !== 'undefined' && IMG && IMG.por && IMG.por.width) ? IMG.por : null;
      if (por) {
        ctx.save();
        ctx.beginPath(); ctx.arc(64, 22, 14, 0, Math.PI * 2); ctx.clip();
        ctx.drawImage(por, 50, 8, 28, 28);
        ctx.restore();
        ctx.strokeStyle = '#f0c46c'; ctx.lineWidth = 2;
        ctx.beginPath(); ctx.arc(64, 22, 14, 0, Math.PI * 2); ctx.stroke();
      }
    } catch (e) { }
  }

  // ---------- 主題套用與版面計算 ----------
  function applyThemeStyles() {
    const th = activeTheme();
    con.className = 'th-' + th.id;
    con.style.background = th.shell;
    con.style.border = '3px solid ' + th.shellBorder;
    hingeEl.style.background = th.hinge;
    titleEl.style.color = th.titleCol || '#fff4d6';
    titleEl.textContent = th.id === 'petcute' ? '🐾 NDS模式' : (th.id === 'jpunk' ? '⛩️ NDS模式' : (th.id === 'cyber' ? '⚡ NDS模式' : (th.id === 'kudas' ? '🌹 NDS模式' : 'NDS模式')));
    lcdEl.style.background = th.bezel;
    if (th.id === 'kudas') drawKudasEmblem();
    applyFrameArt();
    const cvEl = document.getElementById('c');
    if (cvEl) {
      if (ST.on) {
        cvEl.style.border = '3px solid ' + th.shellBorder;
        cvEl.style.boxShadow = '0 0 0 1px ' + th.shellHighlight + '55, 0 4px 18px rgba(0,0,0,.7)';
      } else {
        cvEl.style.border = '';
        cvEl.style.boxShadow = '';
      }
    }
  }

  // 桌機／摺疊 NDS：背包打開時暫時收起下螢幕，遊戲畫面（含背包）放大到整個視窗高度；關掉背包就回到上下雙螢幕
  let BAGFULL_LAST = false;
  function bagIsOpen() {
    try { return typeof UI !== 'undefined' && !!UI && UI.kind === 'bag'; } catch (e) { return false; }
  }
  function bagFullActive() { return !!ST.on && !isPortraitDeck() && bagIsOpen(); }
  let LAST_MOBL = null;
  let LAST_MODE = '';
  function applyLayout(mobL) {
    if (mobL) LAST_MOBL = mobL;
    else if (window.__mob && window.__mob.im === 'touch') mobL = LAST_MOBL;
    const cvEl = document.getElementById('c');
    document.documentElement.classList.toggle('nds-on', !!ST.on);
    applyThemeStyles();
    if (bagFullActive()) {
      const vw = innerWidth, vh = innerHeight;
      con.style.display = 'none';
      document.documentElement.classList.add('nds-bagfull');
      if (cvEl && vw && vh) {
        let gh = vh - 8, gw = Math.round(gh * 16 / 9);
        if (gw > vw - 8) { gw = vw - 8; gh = Math.round(gw * 9 / 16); }
        Object.assign(cvEl.style, { width: gw + 'px', height: gh + 'px', left: Math.round((vw - gw) / 2) + 'px', top: Math.round((vh - gh) / 2) + 'px' });
      }
      return;
    }
    document.documentElement.classList.remove('nds-bagfull');
    if (!ST.on) {
      con.style.display = 'none';
      if (cvEl && !(window.__mob && window.__mob.im === 'touch')) {
        cvEl.style.left = '';
        cvEl.style.top = '';
        try { if (typeof fit === 'function') fit(); } catch (e) { }
      }
      return;
    }

    const vw = innerWidth, vh = innerHeight;
    if (!vw || !vh) return;
    // T-122：寬螢幕觸控的標題畫面不顯示下螢幕（避免蓋住 確定／J 選擇／返回 等觸控鍵）
    let mdNow = ''; try { mdNow = typeof mode !== 'undefined' ? mode : ''; } catch (e) { }
    if (mdNow !== LAST_MODE) { LAST_MODE = mdNow; }
    // （外框與掌機外殼照常顯示，只是不放功能面板與分頁）
    con.style.display = 'flex';

    const touchOn = !!(window.__mob && window.__mob.on && window.__mob.im === 'touch');
    if (touchOn && mobL && mobL.mode === 'panel') {
      const py = Math.round(mobL.gh) + (mobL.top0 || 0);
      const ph = Math.max(150, vh - py);
      const wide = vw >= 740 && vh < vw;
      const cw = wide ? Math.max(360, Math.min(vw - 24, Math.round(vw * 0.56))) : Math.max(300, vw - 12);
      const cx = Math.round((vw - cw) / 2);
      if (cvEl && mobL.gw && mobL.gh) Object.assign(cvEl.style, { width: Math.round(mobL.gw) + 'px', height: Math.round(mobL.gh) + 'px', left: Math.round(mobL.gx || 0) + 'px', top: Math.round(mobL.gy || 0) + 'px' });
      // T-122：觸控寬螢幕 → 外框包住整個下半部
      if (isWideTouchDeck()) Object.assign(con.style, { left: '0px', top: py + 'px', width: vw + 'px', height: (vh - py) + 'px' });
      else Object.assign(con.style, { left: cx + 'px', top: (py + 4) + 'px', width: cw + 'px', height: (ph - 8) + 'px' });
      applyFrameArt();
      renderDeck(false);
      layoutDeck();
      return;
    }

    const minLower = Math.max(210, Math.min(340, Math.round(vh * 0.37)));
    const maxUpperH = Math.max(180, vh - minLower - 12);
    let gw = Math.min(vw - 12, Math.floor(maxUpperH * 16 / 9));
    let gh = Math.round(gw * 9 / 16);
    if (gh > maxUpperH) { gh = maxUpperH; gw = Math.round(gh * 16 / 9); }
    const gx = Math.round((vw - gw) / 2);
    const gy = 4;
    if (cvEl) {
      Object.assign(cvEl.style, { width: gw + 'px', height: gh + 'px', left: gx + 'px', top: gy + 'px' });
    }
    const cw = Math.min(vw - 12, Math.max(gw, Math.min(820, vw - 16)));
    const cx = Math.round((vw - cw) / 2);
    const cy = gy + gh + 4;
    const ch = Math.max(180, vh - cy - 6);
    Object.assign(con.style, { left: cx + 'px', top: cy + 'px', width: cw + 'px', height: ch + 'px' });
    applyFrameArt();
    renderDeck(false);
    layoutDeck();
  }

  function setNdsOn(v, silent) {
    ST.on = !!v;
    if (!ST.on && UPPER.kind) closeUpperModal();
    if (ST.on) {
      PET_UI.popOpen = false;
      petPop.classList.remove('open');
    }
    persist(false);
    applyLayout();
    try { if (window.__mob && window.__mob.relayout) window.__mob.relayout(); } catch (e) { }
    renderAll(true);
    if (!silent) {
      try { if (typeof m21Toast === 'function') m21Toast(isPortraitPhone() ? (ST.on ? '已開啟 GB模式（掌機面板）' : '已關閉 GB模式') : (ST.on ? '已開啟 NDS模式（雙螢幕控制台）' : '已關閉 NDS模式（標準畫面）')); } catch (e) { }
    }
  }

  if (typeof window.fit === 'function') {
    const origFit = window.fit;
    window.fit = function () {
      if (ST.on) { applyLayout(); return; }
      return origFit.apply(this, arguments);
    };
  }
  addEventListener('resize', () => { if (ST.on) applyLayout(); });

  // ---------- 繪製夥伴像素動畫小畫布 ----------
  function drawPetMini(canvas) {
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    const now = performance.now();
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.imageSmoothingEnabled = false;
    const hop = now < PET_UI.hopUntil ? Math.sin(((PET_UI.hopUntil - now) / 480) * Math.PI) * 14 : 0;
    const bob = Math.floor(now / 380) % 2 ? 2 : 0;
    ctx.fillStyle = 'rgba(0,0,0,0.35)';
    ctx.beginPath();
    ctx.ellipse(48, 82, 24 - hop * 0.4, 6, 0, 0, Math.PI * 2);
    ctx.fill();
    let drew = false;
    try { drew = !!(window.PETSIDE && PETSIDE.mini(ctx, canvas.width, canvas.height, hop, bob)); } catch (e) { }
    try {
      const im = (typeof IMG !== 'undefined' && IMG) ? (IMG.pet_idle || IMG.peth) : null;
      if (!drew && im && im.width) {
        const sc = Math.min(72 / im.width, 72 / im.height);
        const dw = Math.round(im.width * sc), dh = Math.round(im.height * sc);
        ctx.drawImage(im, Math.round(48 - dw / 2), Math.round(80 - dh - hop + bob), dw, dh);
        drew = true;
      }
    } catch (e) { }
    if (!drew) {
      ctx.fillStyle = '#ffad42';
      ctx.fillRect(30, 38 - hop + bob, 36, 36);
    }
    PET_UI.hearts = PET_UI.hearts.filter(h => now - h.t0 < 780);
    for (const h of PET_UI.hearts) {
      const age = now - h.t0;
      if (age < 0) continue;
      const p = age / 780;
      ctx.save();
      ctx.globalAlpha = 1 - p;
      ctx.fillStyle = h.col;
      ctx.font = 'bold 16px NSans,sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText(h.sym, h.x + Math.sin(p * 6) * 5, h.y - p * 26);
      ctx.restore();
    }
  }

  // ---------- 渲染各模組內容 ----------
  let lastRenderAt = 0;

  function renderTabs() {
    const th = activeTheme();
    tabsEl.innerHTML = '';
    for (const m of MODS) {
      const unl = isModUnlocked(m.id);
      const b = document.createElement('button');
      b.className = 'nds-tab' + (ST.tab === m.id ? ' on' : '') + (unl ? '' : ' locked');
      b.style.background = ST.tab === m.id ? th.tabOn : th.tabBg;
      if (ST.tab === m.id) b.style.borderColor = th.accent;
      b.title = unl ? m.full : ('未解鎖：' + modUnlockHint(m.id));
      b.innerHTML = '<span>' + (unl ? m.icon : '🔒') + '</span><span>' + m.name + '</span>';
      b.addEventListener('click', e => {
        e.stopPropagation();
        ST.tab = m.id;
        persist(false);
        renderAll(true);
      });
      tabsEl.appendChild(b);
    }
  }

  function renderLockHtml(id) {
    const m = MODS.find(x => x.id === id);
    return '<div class="nds-lockbox"><div class="lk-ico">🔒</div><div class="lk-t">' + (m ? m.full : id) + '（尚未解鎖）</div><div class="lk-d">' + modUnlockHint(id) + '</div></div>';
  }

  function renderLogModule(target) {
    if (!isModUnlocked('log')) { target.innerHTML = renderLockHtml('log'); return; }
    const rows = BLOG.entries.filter(e => BLOG.filter === 'all' ? true : (BLOG.filter === 'loot' ? e.cat === 'loot' : e.cat !== 'loot'));
    const htmlRows = rows.length
      ? rows.slice(0, 60).map(e => '<div class="nds-log-row"><span class="nds-log-rt">' + e.rt + '</span><span>' + e.icon + '</span><span style="color:' + e.color + '">' + e.text + '</span></div>').join('')
      : '<div style="margin:auto;color:#9da5b2;font-size:12px">尚無戰報紀錄，進入關卡擊敗敵人或拾取戰利品後會即時顯示。</div>';
    target.innerHTML =
      '<div class="nds-log-top">' +
      '<button class="nds-pill ' + (BLOG.filter === 'all' ? 'on' : '') + '" data-f="all">全部</button>' +
      '<button class="nds-pill ' + (BLOG.filter === 'loot' ? 'on' : '') + '" data-f="loot">掉落</button>' +
      '<button class="nds-pill ' + (BLOG.filter === 'combat' ? 'on' : '') + '" data-f="combat">戰鬥</button>' +
      '<span class="nds-log-stat">🪙 ' + BLOG.gold.toLocaleString('en-US') + '　✨ ' + BLOG.exp.toLocaleString('en-US') + '　🎁 ' + BLOG.gear + '　💀 ' + BLOG.kills + '</span>' +
      '</div><div class="nds-kpis">' +
      '<div class="nds-kpi"><span class="kpi-l">💀 擊殺</span><span class="kpi-v">' + BLOG.kills.toLocaleString('en-US') + '</span></div>' +
      '<div class="nds-kpi"><span class="kpi-l">🪙 金幣</span><span class="kpi-v">' + BLOG.gold.toLocaleString('en-US') + '</span></div>' +
      '<div class="nds-kpi"><span class="kpi-l">✨ 經驗</span><span class="kpi-v">' + BLOG.exp.toLocaleString('en-US') + '</span></div>' +
      '<div class="nds-kpi"><span class="kpi-l">🎁 裝備</span><span class="kpi-v">' + BLOG.gear.toLocaleString('en-US') + '</span></div>' +
      '</div><div class="nds-log-list">' + htmlRows + '</div>';
    target.querySelectorAll('.nds-pill').forEach(btn => {
      btn.addEventListener('click', e => {
        e.stopPropagation();
        BLOG.filter = btn.dataset.f;
        renderAll(true);
      });
    });
  }

  function renderDpsInner(compact) {
    const dpsVal = currentDps();
    const dotCls = DPS.totalDmg <= 0 ? 'idl' : (DPS.frozen ? 'frz' : 'run');
    const statusTxt = DPS.totalDmg <= 0 ? '待機中（攻擊後開始）' : (DPS.frozen ? ('已暫停（' + (DPS.pauseReason || '防稀釋') + '）') : '計算中');
    const sec = (DPS.activeMs / 1000).toFixed(1);
    const srcs = Object.entries(DPS.bySource).sort((a, b) => b[1] - a[1]).slice(0, compact ? 4 : 6);
    const maxS = srcs.length ? srcs[0][1] : 1;
    const barsHtml = srcs.length
      ? srcs.map(([k, v]) => {
        const pct = Math.round(v / Math.max(1, DPS.totalDmg) * 100);
        const w = Math.max(4, Math.round(v / Math.max(1, maxS) * 100));
        return '<div class="nds-sk-row"><span class="nds-sk-name">' + k + '</span><div class="nds-sk-bar"><i style="width:' + w + '%"></i></div><span class="nds-sk-val">' + v.toLocaleString('en-US') + ' (' + pct + '%)</span></div>';
      }).join('')
      : '<div style="font-size:11px;color:#9da5b2;padding:6px 0">尚未造成傷害。超過 3 秒未命中或場上無敵人時，計時將自動暫停防稀釋。</div>';
    return '<div class="nds-dps-head">' +
      '<canvas class="nds-stone-ico st-' + dotCls + '" width="46" height="46" title="測傷魔石"></canvas>' +
      '<span class="nds-dot ' + dotCls + '"></span>' +
      '<span class="nds-dps-big">' + dpsVal.toLocaleString('en-US') + ' <small style="font-size:12px;color:#d6ccb8">/秒</small></span>' +
      '<span style="font-size:11px;color:' + (dotCls === 'run' ? '#86efac' : '#fcd34d') + '">' + statusTxt + '</span>' +
      '<button class="nds-btn" data-dps-rst="1" style="margin-left:auto;padding:2px 9px;font-size:11px">歸零</button>' +
      '</div><div class="nds-dps-meta">' +
      '<span>活躍時間 <b>' + sec + 's</b></span>' +
      '<span>總傷害 <b>' + DPS.totalDmg.toLocaleString('en-US') + '</b></span>' +
      '<span>最高單擊 <b>' + DPS.maxHit.toLocaleString('en-US') + '</b></span>' +
      '</div><div class="nds-dps-bars">' + barsHtml + '</div>';
  }

  function renderThemeModule(target) {
    const cur = activeTheme().id;
    const cards = THEMES.map(th => {
      const unl = isThemeUnlocked(th.id);
      const on = cur === th.id;
      return '<div class="nds-th-card ' + (on ? 'on' : '') + ' ' + (unl ? '' : 'locked') + '" data-th="' + th.id + '">' +
        '<div style="display:flex;align-items:center;justify-content:space-between;gap:4px">' +
        '<b style="font-size:12px;color:' + (on ? '#ffe680' : '#f4e6c8') + '">' + (unl ? '' : '🔒 ') + th.name + '</b>' +
        '<span style="font-size:10px;color:' + (on ? '#86efac' : (unl ? '#93c5fd' : '#fca5a5')) + '">' + (on ? '套用中' : (unl ? '已解鎖' : '未解鎖')) + '</span>' +
        '</div><div class="nds-sw">' + th.swatch.map(c => '<i style="background:' + c + '"></i>').join('') + '</div>' +
        '<div style="font-size:10px;color:#cfc4ae;line-height:1.35">' + (unl ? th.desc : th.unlockText) + '</div></div>';
    }).join('');
    target.innerHTML = '<div class="nds-th-grid">' + cards + '</div>';
    target.querySelectorAll('.nds-th-card').forEach(card => {
      card.addEventListener('click', e => {
        e.stopPropagation();
        const id = card.dataset.th;
        if (!isThemeUnlocked(id)) {
          const th = THEME_MAP[id];
          try { if (typeof m21Toast === 'function') m21Toast('尚未解鎖「' + th.name + '」：' + th.unlockText); } catch (e2) { }
          return;
        }
        ST.theme = id;
        persist(false);
        applyThemeStyles();
        renderAll(true);
        try { if (typeof sfx === 'function') sfx('ready', 0.3); } catch (e2) { }
      });
    });
  }

  function renderDpsCapsule(force) {
    const show = !ST.on && isModUnlocked('dps') && typeof mode !== 'undefined' && mode === 'play';
    dpsCap.style.display = show ? 'block' : 'none';
    if (!show) return;
    const dpsVal = currentDps();
    const stCls = dpsStateCls();
    dpsPill.className = 'st-' + stCls;
    drawStoneWidget(stCls);
    dpsTxt.textContent = 'DPS ' + dpsVal.toLocaleString('en-US') + '/s';
    dpsCap.classList.toggle('exp', !!ST.dpsExp);
    if (ST.dpsExp || force) {
      dpsPop.innerHTML = renderDpsInner(true);
      paintStoneIcons(dpsPop);
      const rb = dpsPop.querySelector('[data-dps-rst]');
      if (rb) rb.addEventListener('click', e => { e.stopPropagation(); resetDps(); });
    }
  }

  function paintStoneIcons(root) {
    if (!root) return;
    const src = (window.__icon48 && window.__icon48.IM && window.__icon48.IM['pet:115']) || stoneImg;
    if (!(src && (src.naturalWidth || src.width))) return;
    root.querySelectorAll('canvas.nds-stone-ico').forEach(cv => {
      const g = cv.getContext('2d');
      g.clearRect(0, 0, cv.width, cv.height);
      g.imageSmoothingEnabled = false;
      g.drawImage(src, 0, 0, cv.width, cv.height);
    });
  }

  function renderAll(force) {
    syncFromSave();
    const now = performance.now();
    if (!force && now - lastRenderAt < 220) return;
    lastRenderAt = now;

    renderDpsCapsule(force);

    if (PET_UI.popOpen && !ST.on) {
      if (!petPop.classList.contains('open')) petPop.classList.add('open');
      placePetPop();
      if (!petPopBody.querySelector('.ann-wrap')) { petPopBody.innerHTML = renderPetHtml(); wirePetContainer(petPopBody); }
    }

    if (!ST.on) return;
    if (activeTheme().id === 'kudas') drawKudasEmblem();
    renderTabs();
    if (ST.tab === 'log') {
      renderLogModule(lcdEl);
    } else if (ST.tab === 'pet') {
      if (!isModUnlocked('pet')) lcdEl.innerHTML = renderLockHtml('pet');
      else if (!lcdEl.querySelector('.ann-wrap')) { lcdEl.innerHTML = renderPetHtml(); wirePetContainer(lcdEl); }
    } else if (ST.tab === 'dps') {
      if (!isModUnlocked('dps')) lcdEl.innerHTML = renderLockHtml('dps');
      else {
        lcdEl.innerHTML = renderDpsInner(false);
        paintStoneIcons(lcdEl);
        const rb = lcdEl.querySelector('[data-dps-rst]');
        if (rb) rb.addEventListener('click', e => { e.stopPropagation(); resetDps(); });
      }
    } else if (ST.tab === 'theme') {
      renderThemeModule(lcdEl);
    }
  }

  // ---------- 遊戲勾子：戰鬥／傷害／掉寶／關卡／寵物點擊 ----------
  function wrapMove(fnName, getMv) {
    const o = window[fnName];
    if (typeof o !== 'function') return;
    window[fnName] = function () {
      try {
        const mv = getMv ? getMv.apply(this, arguments) : fnName;
        if (mv) { DPS.curMove = String(mv); DPS.curMoveAt = performance.now(); }
      } catch (e) { }
      return o.apply(this, arguments);
    };
  }
  wrapMove('hitMob', (m, mv) => mv || 'sw');
  wrapMove('bHit', (m, mv, pool) => pool === 'kwind' ? 'kwind' : (mv || 'b1'));
  wrapMove('aHit', (m, mv) => mv || 'shot');
  wrapMove('hlHit', () => '技能攻擊');

  if (typeof window.m2Begin === 'function') {
    const o = window.m2Begin;
    window.m2Begin = function (st, d, bonus) {
      const r = o.apply(this, arguments);
      try {
        syncFromSave();
        ST.petBattled = true;
        persist(false);
        const g = bonus ? (typeof BONUS !== 'undefined' ? BONUS : null) : (typeof STG !== 'undefined' ? STG[st] : null);
        if (g) pushLog('combat', '🚩', '出發：' + (g.n || '') + ' ' + (g.t || ''), '#93c5fd');
      } catch (e) { }
      return r;
    };
  }

  if (typeof window.m2BossLoot === 'function') {
    const o = window.m2BossLoot;
    window.m2BossLoot = function (m) {
      try {
        ST.bossKills = (ST.bossKills || 0) + 1;
        persist(false);
        pushLog('boss', '👑', '擊敗首領！戰利品掉落', '#fde047');
      } catch (e) { }
      return o.apply(this, arguments);
    };
  }

  if (typeof window.m2Clear === 'function') {
    const o = window.m2Clear;
    window.m2Clear = function () {
      const r = o.apply(this, arguments);
      try {
        const g = typeof STGD === 'function' ? STGD() : null;
        pushLog('boss', '🏆', '通關成功：' + (g ? g.t : '關卡'), '#86efac');
        persist(false);
      } catch (e) { }
      return r;
    };
  }

  // 非 NDS 模式：點擊 HUD 現有寵物頭像（cx=640, cy=58, R=50）直接開關夥伴播報彈窗
  const mainCv = document.getElementById('c');
  if (mainCv) {
    let lastPetHudTap = 0;
    const handlePetHudTap = (clientX, clientY, e) => {
      if (ST.on) return;
      if (!inActivePlay()) return;
      const now = performance.now();
      if (now - lastPetHudTap < 260) return;
      const r = mainCv.getBoundingClientRect();
      if (!r.width || !r.height) return;
      const gx = (clientX - r.left) / r.width * (typeof W === 'number' ? W : 1280);
      const gy = (clientY - r.top) / r.height * (typeof H === 'number' ? H : 720);
      const dx = gx - 640, dy = gy - 58;
      if (dx * dx + dy * dy <= 54 * 54) {
        lastPetHudTap = now;
        if (e && e.stopPropagation) e.stopPropagation();
        if (!isModUnlocked('pet')) {
          try { if (typeof m21Toast === 'function') m21Toast('夥伴播報尚未解鎖：' + modUnlockHint('pet')); } catch (e2) { }
          return;
        }
        PET_UI.popOpen = false;
        petPop.classList.remove('open');
        annTapLine();
      }
    };
    mainCv.addEventListener('pointerdown', e => handlePetHudTap(e.clientX, e.clientY, e), true);
    mainCv.addEventListener('touchstart', e => {
      const t = e.changedTouches && e.changedTouches[0];
      if (t) handlePetHudTap(t.clientX, t.clientY, e);
    }, { capture: true, passive: true });
  }

  // ---------- 暫停選單／設定 加入「NDS模式」跨裝置開關 ----------
  if (typeof window.m21OptRows === 'function') {
    window.m21OptRows = function (x0, y0, inp) {
      const o = typeof m24Opt === 'function' ? m24Opt() : (SAVE && SAVE.opt || { mus: 1, sfx: 1, musV: 80, sfxV: 80 });
      let hit = false;
      const vrow = (y, lab, w) => {
        const on = o[w], v = o[w + 'V'] != null ? o[w + 'V'] : 80;
        const c = on ? [150, 255, 150] : [255, 150, 140];
        if (btn(x0, y, x0 + 54, y + 42, '－', true) && inp) { if (typeof m24Vol === 'function') m24Vol(w, -10); hit = true; }
        if (btn(x0 + 60, y, x0 + 240, y + 42, lab + '：' + (on ? v + '%' : '關'), true, c) && inp) { m21Mute(w); hit = true; }
        if (btn(x0 + 246, y, x0 + 300, y + 42, '＋', true) && inp) { if (typeof m24Vol === 'function') m24Vol(w, 10); hit = true; }
        const bw = 168, bx = x0 + 66, by = y + 35;
        X.fillStyle = 'rgba(0,0,0,0.5)'; X.fillRect(bx, by, bw, 4);
        const f = on ? v / 100 : 0;
        X.fillStyle = rgb(on ? [70, 150, 70] : [120, 70, 60]); X.fillRect(bx, by, Math.round(bw * f), 4);
        X.fillStyle = rgb(on ? [150, 240, 150] : [200, 120, 110]); X.fillRect(bx, by, Math.round(bw * f), 2);
      };
      vrow(y0, '音樂', 'mus');
      vrow(y0 + 50, '音效', 'sfx');
      {
        const y = y0 + 100;
        if (btn(x0, y, x0 + 300, y + 42, REC.on ? '停止錄影（F9）' : '開始錄影（F9）', true, REC.on ? [255, 120, 110] : [255, 236, 200]) && inp) {
          REC.on ? m21RecStop() : m21RecStart(); hit = true;
        }
        if (typeof m21CamIcon === 'function') m21CamIcon(x0 + 30, y + 21, REC.on);
      }
      {
        const y = y0 + 150;
        if (btn(x0, y, x0 + 147, y + 42, '匯出存檔', true) && inp) { m21Export(); hit = true; }
        if (btn(x0 + 153, y, x0 + 300, y + 42, '匯入存檔', true) && inp) { m21Import(); hit = true; }
      }
      {
        const y = y0 + 200;
        if (btn(x0, y, x0 + 147, y + 42, '按鍵設定', true, [160, 220, 255]) && inp) {
          CLICK = null; if (typeof w29Open === 'function') w29Open(); hit = true;
        }
        const ndsCol = ST.on ? [140, 255, 175] : [235, 220, 185];
        const gbLbl = (innerWidth < 480 && innerHeight > innerWidth) ? 'GB模式' : 'NDS模式';
        if (btn(x0 + 153, y, x0 + 300, y + 42, gbLbl + '：' + (ST.on ? '開' : '關'), true, ndsCol) && inp) {
          CLICK = null; setNdsOn(!ST.on); hit = true;
        }
      }
      if (inp) {
        if (press(['BracketLeft']) && typeof m24Vol === 'function') m24Vol('mus', -10);
        if (press(['BracketRight']) && typeof m24Vol === 'function') m24Vol('mus', 10);
        if (press(['Semicolon']) && typeof m24Vol === 'function') m24Vol('sfx', -10);
        if (press(['Quote']) && typeof m24Vol === 'function') m24Vol('sfx', 10);
      }
      return hit;
    };
  }

  // ---------- 模組 1（非 NDS 背包分頁）＋ 模組 4（非 NDS 背包外框主題） ----------
  // 背包視窗：用真實外框圖當邊框。把外框的中央開口對齊原本的背包面板範圍，外框往外延伸（必要時等比放大蓋住畫面邊緣）。
  function drawBagArtFrame(x0, y0, x1, y1) {
    const id = activeTheme().id;
    const fa = FRAME_ART[id];
    let st, px;
    if (fa && fa.bagSrc) {
      // 專用背包外框（例如苦達斯細邊框）：和其他主題一樣把開口對齊原本的背包面板，背包不縮小
      bagFrameProbe(id);
      st = BAG_FRAME_STATE[id];
      px = 0;
    } else {
      frameProbe(id);
      st = FRAME_STATE[id];
      px = st ? (st.padX || 0) : 0;
    }
    if (!st || !st.ok || !st.img) return false;
    const [l, t, r, b] = st.inset;
    const ow = 1 - l - r - 2 * px, oh = 1 - t - b;
    if (ow <= 0.2 || oh <= 0.2) return false;
    const CW = typeof W === 'number' ? W : 1280, CH = typeof H === 'number' ? H : 720;
    let fw = (x1 - x0) / ow, fh = (y1 - y0) / oh;
    let fx = x0 - fw * (l + px), fy = y0 - fh * t;
    const k = Math.max(1, CW / fw, CH / fh);
    if (k > 1) { // 外框比畫面小：以開口中心等比放大到蓋滿畫面
      const cx = fx + fw / 2, cy = fy + fh / 2;
      fw *= k; fh *= k; fx = cx - fw / 2; fy = cy - fh / 2;
    }
    X.save();
    X.fillStyle = activeTheme().bagFill;
    X.fillRect(0, 0, typeof W === 'number' ? W : 1280, typeof H === 'number' ? H : 720);
    X.imageSmoothingEnabled = true;
    X.drawImage(st.img, Math.round(fx), Math.round(fy), Math.round(fw), Math.round(fh));
    X.restore();
    return true;
  }

  function drawThemedBagFrame(x0, y0, x1, y1) {
    try { if (drawBagArtFrame(x0, y0, x1, y1)) return; } catch (e) { }
    const th = activeTheme();
    const out = th.bagOuter, inn = th.bagInner, cor = th.bagCorner;
    rrect(x0, y0, x1, y1, 14, th.bagFill, rgb(out), 4);
    rrect(x0 + 7, y0 + 7, x1 - 7, y1 - 7, 10, null, rgb(inn, 0.85), 2);
    const pts = [[x0 + 14, y0 + 14], [x1 - 14, y0 + 14], [x0 + 14, y1 - 14], [x1 - 14, y1 - 14]];
    for (const [px, py] of pts) {
      X.fillStyle = rgb(cor);
      X.fillRect(px - 3, py - 3, 6, 6);
      X.fillStyle = rgb(inn);
      X.fillRect(px - 1, py - 1, 2, 2);
    }
    if (th.id === 'cyber') {
      X.strokeStyle = 'rgba(0,240,255,0.6)'; X.lineWidth = 2;
      X.beginPath(); X.moveTo(x0 + 26, y0 + 2); X.lineTo(x0 + 96, y0 + 2); X.moveTo(x1 - 96, y1 - 2); X.lineTo(x1 - 26, y1 - 2); X.stroke();
    } else if (th.id === 'petcute') {
      T('🐾', x0 + 28, y0 + 26, FN(14), [255, 175, 205], 0, [0, 0, 0], 'mm');
      T('♥', x1 - 28, y0 + 26, FN(14), [255, 175, 205], 0, [0, 0, 0], 'mm');
    } else if (th.id === 'kudas' && typeof IMG !== 'undefined' && IMG && IMG.por && IMG.por.width) {
      X.save();
      X.beginPath(); X.arc(x1 - 30, y0 + 30, 16, 0, Math.PI * 2); X.clip();
      X.drawImage(IMG.por, x1 - 46, y0 + 14, 32, 32);
      X.restore();
      X.strokeStyle = rgb(out); X.lineWidth = 2;
      X.beginPath(); X.arc(x1 - 30, y0 + 30, 16, 0, Math.PI * 2); X.stroke();
    }
  }

  function drawBagLogTab(inp) {
    drawThemedBagFrame(70, 50, 1210, 670);
    T('背包・戰報紀錄', 640, 84, FS(30), [255, 236, 200], 3, [60, 20, 10], 'mm');
    rrect(100, 118, 1180, 162, 8, 'rgba(0,0,0,0.45)', 'rgba(214,172,84,0.45)', 1);
    T('本次金幣：' + BLOG.gold.toLocaleString('en-US') + '　本次經驗：' + BLOG.exp.toLocaleString('en-US') + '　掉落裝備：' + BLOG.gear + ' 件　擊殺：' + BLOG.kills,
      120, 140, FN(16), [255, 226, 120], 2, [0, 0, 0], 'lm');
    const flts = [['all', '全部'], ['loot', '掉落'], ['combat', '戰鬥']];
    flts.forEach(([fk, fl], i) => {
      const bx = 910 + i * 86;
      if (btn(bx, 124, bx + 78, 156, fl, true, BLOG.filter === fk ? [255, 220, 110] : [200, 190, 175]) && inp) {
        BLOG.filter = fk; BLOG.bagScroll = 0;
      }
    });
    const rows = BLOG.entries.filter(e => BLOG.filter === 'all' ? true : (BLOG.filter === 'loot' ? e.cat === 'loot' : e.cat !== 'loot'));
    const maxVis = 13;
    const maxSc = Math.max(0, rows.length - maxVis);
    BLOG.bagScroll = Math.max(0, Math.min(maxSc, BLOG.bagScroll));
    rrect(100, 174, 1180, 616, 8, 'rgba(8,6,6,0.68)', 'rgba(150,120,70,0.45)', 1);
    if (!rows.length) {
      T('尚無戰報紀錄，進入關卡擊敗敵人或拾取戰利品後會自動記錄。', 640, 380, FN(17), [185, 175, 160], 2, [0, 0, 0], 'mm');
    } else {
      for (let i = 0; i < maxVis; i++) {
        const e = rows[BLOG.bagScroll + i];
        if (!e) break;
        const ry = 194 + i * 31;
        if (i % 2 === 0) { X.fillStyle = 'rgba(255,255,255,0.035)'; X.fillRect(108, ry - 12, 1064, 28); }
        T(e.rt, 124, ry + 2, FN(13), [160, 168, 180], 1, [0, 0, 0], 'lm');
        T(e.icon + '  ' + e.text, 196, ry + 2, FN(15), [245, 234, 210], 2, [0, 0, 0], 'lm');
      }
      if (maxSc > 0) {
        if (btn(1110, 182, 1170, 212, '▲', BLOG.bagScroll > 0) && inp) BLOG.bagScroll = Math.max(0, BLOG.bagScroll - 3);
        if (btn(1110, 578, 1170, 608, '▼', BLOG.bagScroll < maxSc) && inp) BLOG.bagScroll = Math.min(maxSc, BLOG.bagScroll + 3);
      }
    }
    T('↑↓ 捲動戰報　I / Esc 關閉背包', 640, 648, FN(14), [200, 190, 170], 2, [0, 0, 0], 'mm');
    if (inp) {
      if (press(['ArrowUp', 'KeyW'])) BLOG.bagScroll = Math.max(0, BLOG.bagScroll - 2);
      if (press(['ArrowDown', 'KeyS'])) BLOG.bagScroll = Math.min(maxSc, BLOG.bagScroll + 2);
      if (press(['KeyI', 'Escape'])) { BLOG.bagTab = 'equip'; m2CloseUI(); }
    }
  }

  if (typeof window.bagUI === 'function') {
    const origBag = window.bagUI;
    window.bagUI = function (inp) {
      syncFromSave();
      const origPanelBG = window.panelBG;
      // 桌機 NDS：背包打開時下螢幕收起、背包滿高顯示，這時也要套主題背包外框（苦達斯＝frame_kudas_bag.png）
      if (!ST.on || bagFullActive()) {
        window.panelBG = function (x0, y0, x1, y1) {
          if (x0 === 70 && y0 === 50 && x1 === 1210 && y1 === 670) { drawThemedBagFrame(x0, y0, x1, y1); return; }
          return origPanelBG.apply(this, arguments);
        };
      }
      let r;
      try {
        if (!ST.on && BLOG.bagTab === 'log' && isModUnlocked('log')) {
          drawBagLogTab(inp);
        } else {
          if (BLOG.bagTab === 'log' && (ST.on || !isModUnlocked('log'))) BLOG.bagTab = 'equip';
          r = origBag.apply(this, arguments);
        }
      } finally {
        window.panelBG = origPanelBG;
      }

      if (!ST.on) {
        const logUnl = isModUnlocked('log');
        const eqOn = BLOG.bagTab !== 'log';
        if (btn(96, 66, 186, 98, '裝備', true, eqOn ? [255, 224, 120] : [185, 175, 160]) && inp) {
          BLOG.bagTab = 'equip';
        }
        const logLab = logUnl ? '戰報' : '🔒戰報';
        if (btn(194, 66, 294, 98, logLab, true, !eqOn ? [255, 224, 120] : (logUnl ? [185, 220, 255] : [140, 135, 130])) && inp) {
          if (logUnl) { BLOG.bagTab = 'log'; BLOG.bagScroll = 0; }
          else if (typeof m21Toast === 'function') m21Toast('戰報分頁尚未解鎖：' + modUnlockHint('log'));
        }
        const th = activeTheme();
        if (btn(304, 66, 470, 98, '外框：' + th.shortName, true, [220, 200, 255]) && inp) {
          const unlocked = THEMES.filter(t => isThemeUnlocked(t.id));
          if (unlocked.length > 1) {
            const idx = unlocked.findIndex(t => t.id === th.id);
            const next = unlocked[(idx + 1) % unlocked.length];
            ST.theme = next.id;
            persist(false);
            try { sfx('ready', 0.3); m21Toast('背包外框已切換：' + next.name); } catch (e) { }
          } else {
            try { m21Toast('目前套用「' + th.name + '」（推進關卡或到旅店小舖解鎖更多外框）'); } catch (e) { }
          }
        }
      }
      return r;
    };
  }

  // ---------- 旅店小舖（購買「測傷魔石」與進階外框風格） ----------
  if (typeof SPOTS !== 'undefined' && typeof drawMap === 'function') {
    const SHOP_SP = { n: '旅店小舖', d: '測傷魔石・外框風格', x: 810, ax: 825, ay: 222, box: [745, 245, 905, 395] };
    const shopIdx = () => SPOTS.indexOf(SHOP_SP);
    const ensureShop = () => { if (shopIdx() < 0) SPOTS.push(SHOP_SP); };
    ensureShop();

    const SHOP_ITEMS = [
      {
        id: 'dps_stone',
        name: '測傷魔石',
        price: STONE_PRICE,
        desc: '立即解鎖「即時 DPS 統計」模組（含 3 秒防稀釋，免等到第 5 關）',
        owned: () => isModUnlocked('dps'),
        buy: () => { ST.dpsStone = true; persist(true); },
      },
      {
        id: 'th_cyber',
        name: '外框風格：賽博龐克科技風格',
        price: 4000,
        desc: '黑曜機甲霓虹青洋紅外框（NDS模式套用整台機殼／標準模式套用背包外框）',
        owned: () => isThemeUnlocked('cyber'),
        buy: () => { ST.boughtThemes.cyber = true; ST.theme = 'cyber'; applyThemeStyles(); persist(true); },
      },
      {
        id: 'th_kudas',
        name: '外框風格：苦達斯主題性感風格',
        price: 5000,
        desc: '暗紅絲絨黑金魅惑邊框＋苦達斯立繪徽章（NDS模式／背包外框皆可用）',
        owned: () => isThemeUnlocked('kudas'),
        buy: () => { ST.boughtThemes.kudas = true; ST.theme = 'kudas'; applyThemeStyles(); persist(true); },
      },
    ];

    function drawShopUI(inp) {
      woodPanel(180, 90, 1100, 630);
      T('旅店小舖', 640, 134, FS(34), [255, 236, 200], 3, [60, 20, 10], 'mm');
      T('持有金幣：' + (SAVE.gold || 0).toLocaleString('en-US'), 1060, 134, FN(18), [255, 226, 120], 2, [0, 0, 0], 'rm');
      SHOP_ITEMS.forEach((it, i) => {
        const y = 178 + i * 124;
        const own = it.owned();
        const can = !own && (SAVE.gold || 0) >= it.price;
        rrect(220, y, 1060, y + 106, 10, 'rgba(20,13,9,0.88)', own ? 'rgb(120,210,140)' : 'rgb(214,172,84)', 2);
        let tx = 246;
        if (it.id === 'dps_stone') {
          const src = (window.__icon48 && window.__icon48.IM && window.__icon48.IM['pet:115']) || stoneImg;
          if (src && (src.naturalWidth || src.width)) {
            X.save(); X.imageSmoothingEnabled = false;
            X.drawImage(src, 236, y + 15, 76, 76);
            X.restore();
          }
          tx = 322;
        }
        T(it.name, tx, y + 32, FS(22), own ? [150, 255, 175] : [255, 236, 190], 2, [0, 0, 0], 'lm');
        T(it.desc, tx, y + 66, FN(15), [220, 210, 190], 2, [0, 0, 0], 'lm');
        const bLab = own ? '已擁有' : ('購買（' + it.price.toLocaleString('en-US') + ' 金幣）');
        if (btn(836, y + 28, 1038, y + 76, bLab, can, own ? [140, 220, 150] : [255, 210, 100]) && inp && can) {
          SAVE.gold -= it.price;
          if (typeof S0 !== 'undefined' && S0) S0.gold = SAVE.gold;
          it.buy();
          try { sfx('coin', 0.45); m21Toast('已購買「' + it.name + '」！'); } catch (e) { }
          renderAll(true);
        }
      });
      if (btn(550, 562, 730, 604, '離開（Esc）', true) && inp) m2CloseUI();
      if (inp && press(['Escape'])) m2CloseUI();
    }

    window.innGo = (o => function (i) {
      if (i === shopIdx()) {
        try { sfx('coin', 0.35); } catch (e) { }
        m2UI('nds_shop');
        return;
      }
      return o.apply(this, arguments);
    })(window.innGo);

    window.m2Overlay = (o => function () {
      if (typeof UI !== 'undefined' && UI && UI.kind === 'nds_shop') {
        const inp = !UI.fresh; UI.fresh = false;
        drawShopUI(inp);
        return;
      }
      return o.apply(this, arguments);
    })(window.m2Overlay);

    window.drawMap = (o => function () {
      ensureShop();
      return o.apply(this, arguments);
    })(window.drawMap);
  }


  // ---------- 直式手機 NDS 掌機面板：下螢幕只有外框＋快捷鍵，功能在整個直式畫面以大字面板開啟 ----------
  function isPortraitPhone() {
    return innerWidth < 480 && innerHeight > innerWidth;
  }
  function isPortraitDeck() {
    return !!ST.on && isPortraitPhone();
  }
  // T-122：觸控寬螢幕（摺疊機展開等，下方是觸控按鍵區）也用「外框包住整個下半部」的掌機面板
  function isTouchIM() { try { return !!(window.__mob && window.__mob.on && window.__mob.im === 'touch'); } catch (e) { return false; } }
  function isWideTouchDeck() {
    if (!ST.on || isPortraitPhone() || !isTouchIM()) return false;
    const L = LAST_MOBL;
    return !L || L.mode === 'panel';
  }
  function isHHDeck() { return isPortraitDeck() || isWideTouchDeck(); }
  const shellCv = document.createElement('canvas');
  shellCv.id = 'gba-shell';
  const spkCv = document.createElement('canvas'); spkCv.id = 'gba-spk'; spkCv.style.cssText = 'position:absolute;inset:0;width:100%;height:100%;pointer-events:none;z-index:7;display:none';
  con.appendChild(shellCv); con.appendChild(spkCv);
  const deckEl = document.createElement('div');
  deckEl.id = 'nds-deck';
  deckEl.innerHTML = '<div id="nds-deck-grid"></div>';
  con.appendChild(deckEl);
  const deckGrid = deckEl.firstChild;
  const upper = document.createElement('div');
  upper.id = 'nds-upper';
  upper.innerHTML = '<div class="nds-up-hdr"><span class="nds-up-title"></span><button class="nds-up-x" type="button">✕ 關閉</button></div><div id="nds-upper-body"></div>';
  document.body.appendChild(upper);
  const upperBody = upper.querySelector('#nds-upper-body');
  const upperTitle = upper.querySelector('.nds-up-title');
  const pbag = document.createElement('div');
  pbag.id = 'nds-pbag';
  document.body.appendChild(pbag);
  const upDock = document.createElement('div');
  upDock.id = 'nds-up-dock';
  document.body.appendChild(upDock);
  let DOCK_SIG = '';
  function tallBagActive() { return bagFullActive() && innerHeight > innerWidth; }
  function renderUpDock() {
    const deckPanel = isHHDeck() && !!UPPER.kind; // T-123：摺疊展開的大螢幕面板也顯示底部分頁
    const tall = tallBagActive();
    const show = deckPanel || tall; // T-123：摺疊展開直向開背包（tall）時也顯示底部分頁，才能點寵物
    upDock.classList.toggle('show', show);
    document.documentElement.classList.toggle('nds-tallbag', tall);
    if (tall && !pbag.classList.contains('tall')) { pbag.classList.add('tall'); PB.tab = 'bag'; PB.msg = ''; PB.confirm = null; renderPBag(); }
    if (!tall && pbag.classList.contains('tall')) { pbag.classList.remove('tall'); if (!(isPortraitDeck() && UPPER.kind === 'bag')) pbag.classList.remove('open'); }
    if (!show) { DOCK_SIG = ''; return; }
    const cur = tall ? 'bag' : UPPER.kind;
    const th = activeTheme();
    const sig = [cur, th.id, isModUnlocked('log'), isModUnlocked('dps'), isModUnlocked('pet'), tall].join('|');
    if (sig === DOCK_SIG) return;
    DOCK_SIG = sig;
    upDock.innerHTML = '';
    for (const m of DECK_BTNS) {
      const unl = (m.id === 'bag' || m.id === 'off') ? true : isModUnlocked(m.id);
      const b = document.createElement('button');
      b.type = 'button';
      b.className = 'nds-deck-btn' + (cur === m.id ? ' on' : '') + (unl ? '' : ' locked') + (m.id === 'off' ? ' off' : '');
      b.dataset.dock = m.id;
      if (m.id !== 'off') b.style.background = cur === m.id ? th.tabOn : th.tabBg;
      b.innerHTML = (m.icon ? '<span>' + (unl ? m.icon : '🔒') + '</span>' : '') + '<span>' + m.name + '</span>';
      b.addEventListener('click', e => {
        e.stopPropagation();
        if (tallBagActive()) {
          if (m.id === 'bag') { try { m2CloseUI(); } catch (e2) { } return; }
          try { m2CloseUI(); } catch (e2) { }
          if (m.id === 'off') { setNdsOn(false); return; }
          if (m.id === 'pet' && !isModUnlocked('pet')) return;
          openUpper(m.id);
          return;
        }
        deckTap(m.id);
      });
      upDock.appendChild(b);
    }
  }
  const UPPER = { kind: null, pausedByUs: false };
  function upperPause() {
    try { if (typeof paused !== 'undefined' && !paused) { paused = true; UPPER.pausedByUs = true; } } catch (e) { }
  }
  function upperUnpause() {
    try { if (UPPER.pausedByUs && typeof paused !== 'undefined') paused = false; } catch (e) { }
    UPPER.pausedByUs = false;
  }
  function closeUpperModal() {
    const was = UPPER.kind;
    UPPER.kind = null;
    upper.classList.remove('open');
    pbag.classList.remove('open');
    upperBody.innerHTML = '';
    if (was) upperUnpause();
    renderDeck(true);
  }
  upper.querySelector('.nds-up-x').addEventListener('click', e => { e.stopPropagation(); closeUpperModal(); });
  function showTapBubble() { if (miniBub) miniBub.classList.add('tap'); }
  miniBub.addEventListener('click', e => { e.stopPropagation(); ANN.bubbleUntil = 0; miniBub.style.display = 'none'; });
  const DECK_BTNS = [
    { id: 'bag', icon: '🎒', name: '背包' },
    { id: 'log', icon: '📜', name: '戰報' },
    { id: 'dps', icon: '⚔️', name: 'DPS' },
    { id: 'theme', icon: '🎨', name: '外框' },
    { id: 'pet', icon: '🐾', name: '寵物' },
    { id: 'off', icon: '', name: '關閉' },
  ];
  const UPPER_TITLE = { log: '📜 GB 戰報', dps: '⚔️ GB DPS', theme: '🎨 GB 外框', pet: '🐾 寵物對話與掉落明細' };
  let HH_COLLAPSED = false;
  function hhPlay() {
    try { return typeof mode !== 'undefined' && mode === 'play' && !(typeof paused !== 'undefined' && paused) && !(typeof UI !== 'undefined' && UI && UI.kind); } catch (e) { return false; }
  }
  function deckTap(id) {
    try { if (typeof sfx === 'function') sfx('coin', 0.2); } catch (e) { }
    if (isHHDeck() && hhPlay()) {
      // T-122：遊戲中功能直接嵌在掌機面板的空白區，分頁只切換內容
      if (id === 'off') { if (UPPER.kind) closeUpperModal(); HH_COLLAPSED = true; renderDeck(true); hhPlace(true); return; }
      if (id === 'bag') { HH_COLLAPSED = false; openUpper('bag'); return; }
      if (UPPER.kind) closeUpperModal();
      HH_COLLAPSED = false;
      if (MODS.some(m => m.id === id)) { ST.tab = id; persist(false); }
      renderAll(true);
      renderDeck(true);
      hhPlace(true);
      if (!HH.zone) openUpper(id); // 空位真的放不下時改開大字面板，不會點了沒反應
      return;
    }
    if (id === 'off') { closeUpperModal(); setNdsOn(false); return; }
    if (id === 'pet') { // T-123：寵物改開「寵物對話與掉落明細」大螢幕
      if (!isModUnlocked('pet')) { annTapLine(); return; }
      if (UPPER.kind === 'pet') { closeUpperModal(); return; }
      openUpper('pet'); return;
    }
    if (UPPER.kind === id) { closeUpperModal(); return; }
    openUpper(id);
  }
  function openUpper(id) {
    const wasOpen = !!UPPER.kind;
    UPPER.kind = id;
    ANN.bubbleUntil = 0;
    if (!wasOpen) upperPause();
    if (id === 'bag') {
      upper.classList.remove('open');
      PB.tab = 'bag'; PB.msg = ''; PB.confirm = null;
      pbag.classList.add('open');
      renderPBag();
    } else {
      pbag.classList.remove('open');
      upper.classList.add('open');
      upperTitle.textContent = UPPER_TITLE[id] || '';
      renderUpper(true);
    }
    renderDeck(true);
  }
  function renderUpper(force) {
    if (!UPPER.kind || UPPER.kind === 'bag') return;
    const id = UPPER.kind;
    if (id === 'log') {
      if (!isModUnlocked('log')) { upperBody.innerHTML = renderLockHtml('log'); return; }
      renderLogModule(upperBody);
    } else if (id === 'dps') {
      if (!isModUnlocked('dps')) { upperBody.innerHTML = renderLockHtml('dps'); return; }
      upperBody.innerHTML = renderDpsInner(false);
      paintStoneIcons(upperBody);
      const rb = upperBody.querySelector('[data-dps-rst]');
      if (rb) rb.addEventListener('click', e => { e.stopPropagation(); resetDps(); renderUpper(true); });
    } else if (id === 'theme') {
      renderThemeModule(upperBody);
    } else if (id === 'pet') {
      renderPetUpper(force);
    }
  }
  // T-123：寵物對話與掉落明細 大螢幕
  let PETUP_SIG = '';
  function renderPetUpper(force) {
    if (!isModUnlocked('pet')) { upperBody.innerHTML = renderLockHtml('pet'); PETUP_SIG = 'lock'; return; }
    const loot = BLOG.entries.filter(e => e.cat === 'loot');
    const sig = [ANN.seq, BLOG.entries.length, loot.length, BLOG.gold, BLOG.exp, BLOG.gear, BLOG.kills].join('|');
    if (!force && sig === PETUP_SIG && upperBody.querySelector('.petup')) return;
    PETUP_SIG = sig;
    const hs0 = upperBody.querySelector('.ann-hist'), ls0 = upperBody.querySelector('.petup-loot-list');
    const hsTop = hs0 ? hs0.scrollTop : 0, lsTop = ls0 ? ls0.scrollTop : 0;
    const rows = loot.length
      ? loot.slice(0, 80).map(e => '<div class="nds-log-row"><span class="nds-log-rt">' + e.rt + '</span><span>' + e.icon + '</span><span style="color:' + e.color + '">' + e.text + '</span></div>').join('')
      : '<div class="petup-empty">還沒有掉落紀錄。進入關卡撿到金幣、經驗或裝備後，寵物會在這裡幫你整理明細。</div>';
    upperBody.innerHTML = '<div class="petup">' +
      '<section class="petup-sec petup-talk"><div class="petup-h">💬 寵物對話</div>' + renderPetHtml() + '</section>' +
      '<section class="petup-sec petup-loot"><div class="petup-h">🎁 掉落明細</div>' +
      '<div class="nds-kpis">' +
      '<div class="nds-kpi"><span class="kpi-l">🎁 掉落筆數</span><span class="kpi-v">' + loot.length.toLocaleString('en-US') + '</span></div>' +
      '<div class="nds-kpi"><span class="kpi-l">🪙 金幣</span><span class="kpi-v">' + BLOG.gold.toLocaleString('en-US') + '</span></div>' +
      '<div class="nds-kpi"><span class="kpi-l">✨ 經驗</span><span class="kpi-v">' + BLOG.exp.toLocaleString('en-US') + '</span></div>' +
      '<div class="nds-kpi"><span class="kpi-l">🎁 裝備</span><span class="kpi-v">' + BLOG.gear.toLocaleString('en-US') + '</span></div>' +
      '</div><div class="nds-log-list petup-loot-list">' + rows + '</div></section></div>';
    wirePetContainer(upperBody);
    const hs1 = upperBody.querySelector('.ann-hist'), ls1 = upperBody.querySelector('.petup-loot-list');
    if (hs1) hs1.scrollTop = hsTop; if (ls1) ls1.scrollTop = lsTop;
  }
  let deckSig = '';
  let DECK_CLS = null;
  function renderDeck(force) {
    const on = isHHDeck();
    con.classList.toggle('deck-mode', on);
    con.classList.toggle('wide-deck', on && !isPortraitDeck());
    // T-122：寬螢幕觸控在標題／選角畫面下方不放功能（分頁與下螢幕內容），只留外框與掌機外殼
    let mdR = ''; try { mdR = typeof mode !== 'undefined' ? mode : ''; } catch (e) { }
    con.classList.toggle('wide-idle', on && !isPortraitDeck() && (mdR === 'title' || mdR === 'map' || mdR === 'chsel'));
    document.documentElement.classList.toggle('nds-deck-on', on);
    if (DECK_CLS !== on) { DECK_CLS = on; setTimeout(() => { try { if (window.__mob && window.__mob.relayout) window.__mob.relayout(); } catch (e) { } }, 0); }
    if (!on) {
      if (UPPER.kind) closeUpperModal();
      return;
    }
    const th = activeTheme();
    const sig = [th.id, UPPER.kind, isModUnlocked('log'), isModUnlocked('dps'), isModUnlocked('pet'), ST.tab, HH_COLLAPSED, hhPlay()].join('|');
    if (!force && sig === deckSig) return;
    deckSig = sig;
    deckGrid.innerHTML = '';
    for (const m of DECK_BTNS) {
      const unl = (m.id === 'bag' || m.id === 'off') ? true : isModUnlocked(m.id);
      const b = document.createElement('button');
      b.type = 'button';
      const dcur = (hhPlay() && !UPPER.kind) ? (HH_COLLAPSED ? null : ST.tab) : UPPER.kind;
      b.className = 'nds-deck-btn' + (dcur === m.id ? ' on' : '') + (unl ? '' : ' locked') + (m.id === 'off' ? ' off' : '');
      b.dataset.deck = m.id;
      if (m.id !== 'off') b.style.background = dcur === m.id ? th.tabOn : th.tabBg;
      b.innerHTML = (m.icon ? '<span>' + (unl ? m.icon : '🔒') + '</span>' : '') + '<span>' + m.name + '</span>';
      b.addEventListener('click', e => { e.stopPropagation(); deckTap(m.id); });
      deckGrid.appendChild(b);
    }
  }
  function layoutDeck() {
    if (!isHHDeck()) return;
    const fa = activeFrameArt();
    const W = con.clientWidth;
    if (!W) return;
    // 兩段式 GB：下螢幕從遊戲畫面下方一路延伸到手機底端；快捷鍵只佔開口頂端一小排
    const top0 = parseFloat(con.style.top) || 0;
    const want = Math.max(160, Math.round(innerHeight - top0 - 4));
    if (Math.abs((parseFloat(con.style.height) || con.clientHeight) - want) > 1) con.style.height = want + 'px';
    const H = con.clientHeight;
    const info = FRAME_DRAW;
    let pl = 14, pr = 14, pt = Math.round(H * 0.15), pb = Math.round(H * 0.14);
    let natH = 683;
    if (fa && info) {
      const kb = !!info.kbag;
      natH = kb ? 683 : (fa.img.naturalHeight || 683);
      const px = kb ? 0 : Math.round((fa.padX || 0) * (fa.img.naturalWidth || 1024) * info.s);
      pl = Math.round(info.safeL) + 4 + px; pr = Math.round(info.safeR) + 4 + px;
      // 外框依寬度等比縮放，所以上緣內框位置＝inset × 原圖高 × s；快捷鍵小排貼在上緣內框下方約 12px
      const topIn = kb ? info.topIn : fa.inset[1], botIn = kb ? info.botIn : fa.inset[3];
      pt = Math.round(topIn * natH * info.s) + 12;
      pb = Math.round(botIn * natH * info.s) + 2;
    }
    deckEl.style.left = pl + 'px';
    deckEl.style.right = pr + 'px';
    deckEl.style.top = pt + 'px';
    deckEl.style.bottom = 'auto';
    deckEl.style.height = '32px';
    // 告訴 mob.js 搖桿與技能鍵可以放的範圍（視窗座標）
    const cr = con.getBoundingClientRect();
    const ct = cr.top + pt + 32 + 10, cb = cr.bottom - pb - 4;
    // 左右：搖桿與技能鍵必須整個落在外框內側開口內（再留 6px）
    const cl = cr.left + (fa && info ? info.safeL : 36) + 6;
    const crr = cr.right - (fa && info ? info.safeR : 36) - 6;
    const rs = document.documentElement.style;
    rs.setProperty('--gb-ctrl-top', ct.toFixed(1) + 'px');
    rs.setProperty('--gb-ctrl-bot', cb.toFixed(1) + 'px');
    rs.setProperty('--gb-ctrl-left', cl.toFixed(1) + 'px');
    rs.setProperty('--gb-ctrl-right', crr.toFixed(1) + 'px');
    const sig = [ct, cb, cl, crr].map(v => v.toFixed(1)).join('|');
    if (sig !== GB_CTRL_SIG) { GB_CTRL_SIG = sig; setTimeout(() => { try { if (window.__mob && window.__mob.relayout) window.__mob.relayout(); } catch (e) { } }, 0); }
  }
  let GB_CTRL_SIG = '';

  // ---------- T-122：掌機面板外殼＋功能區定位 ----------
  const HH = { zone: null, ctrlTop: 0, sig: '' };
  function hhRects() {
    try { const m = window.__mobLayout && window.__mobLayout(); if (!m || !m.hud) return null; return m; } catch (e) { return null; }
  }
  function hhPlayButtons(m) {
    const out = [];
    if (!m) return out;
    for (const b of m.btn || []) { if (['pause', 'bagO', 'charO', 'rec', 'mute'].includes(b[0])) continue; out.push({ id: b[0], l: b[1], t: b[2], r: b[1] + b[3], b: b[2] + b[4] }); }
    if (m.pad) out.push({ id: "joy", l: m.pad[0], t: m.pad[1], r: m.pad[0] + m.pad[2], b: m.pad[1] + m.pad[2] });
    return out;
  }
  function hhPlace(force) {
    const on = isHHDeck() && con.style.display !== 'none';
    const show = on && hhPlay() && !HH_COLLAPSED && !UPPER.kind;
    con.classList.toggle('hh-fn', !!show);
    const row = con.querySelector('#nds-body-row');
    if (!on) { HH.zone = null; drawShell(); return; }
    const cr = con.getBoundingClientRect();
    const fa = activeFrameArt(), info = FRAME_DRAW;
    let pl = 14, pr = 14, pt = Math.round(cr.height * 0.15), pb = Math.round(cr.height * 0.14);
    if (fa && info) {
      const kb = !!info.kbag;
      const natH = kb ? 683 : (fa.img.naturalHeight || 683);
      const px = kb ? 0 : Math.round((fa.padX || 0) * (fa.img.naturalWidth || 1024) * info.s);
      pl = Math.round(info.safeL) + 4 + px; pr = Math.round(info.safeR) + 4 + px;
      pt = Math.round((kb ? info.topIn : fa.inset[1]) * natH * info.s) + 12;
      pb = Math.round((kb ? info.botIn : fa.inset[3]) * natH * info.s) + 2;
    }
    const m = hhRects();
    const btns = hhPlayButtons(m);
    let zone = null;
    if (show && m) {
      const deckBot = cr.top + pt + 32;
      if (isPortraitDeck()) {
        let top = Infinity;
        for (const b of btns) top = Math.min(top, b.t);
        if (!isFinite(top)) top = cr.bottom - pb - 200;
        zone = { l: cr.left + pl, t: deckBot + 8, r: cr.right - pr, b: top - 10 };
      } else {
        // 寬螢幕觸控：功能區放在左搖桿與右側技能鍵之間
        // 兩種分法取寬敞的：全寬放在所有按鍵上方（上下分開），或夾在十字鍵與戰鬥鍵中間（左右分開）；兩種都不會壓到按鍵
        const mid = innerWidth / 2;
        let topAll = Infinity;
        for (const b of btns) if (b.b > deckBot) topAll = Math.min(topAll, b.t);
        const full = { l: cr.left + pl, t: deckBot + 8, r: cr.right - pr, b: Math.min(topAll - 10, cr.bottom - pb - 4) };
        let leftEdge = cr.left + pl, rightEdge = cr.right - pr;
        for (const b of btns) {
          if (b.id === 'joy' || (b.l + b.r) / 2 < mid * 0.62) leftEdge = Math.max(leftEdge, b.r);
          else rightEdge = Math.min(rightEdge, b.l);
        }
        let bottom = cr.bottom - pb - 4;
        const zl = leftEdge + 10, zr = rightEdge - 10;
        for (const b of btns) {
          const cx = (b.l + b.r) / 2;
          if (cx >= zl - 30 && cx <= zr + 30 && b.t < bottom && b.b > deckBot) bottom = Math.min(bottom, b.t - 8);
        }
        zone = full.b - full.t >= 80 ? full : { l: zl, t: deckBot + 8, r: zr, b: bottom };
      }
      // SELECT/START 膠囊在底邊中央：功能區底邊要在它們上方
      for (const id of ['rec', 'pause']) { try { const e = document.querySelector('#mob [data-id=' + id + ']'); if (e && e.classList.contains('hh-pill') && e.style.display !== 'none') { const pr = e.getBoundingClientRect(); if (pr.height && pr.right > zone.l && pr.left < zone.r) zone.b = Math.min(zone.b, pr.top - 6); } } catch (e) { } }
      // 右側音量滾輪：功能區右緣讓開，不蓋到文字
      try { const e = document.querySelector('#mob [data-id=mute]'); if (e && e.style.display !== 'none') { const q = e.getBoundingClientRect(); if (q.width && q.left - 4 < zone.r && q.right > zone.l && q.top < zone.b && q.bottom > zone.t) zone.r = q.left - 4; } } catch (e) { }
      if (zone.b - zone.t < 70 || zone.r - zone.l < 120) zone = null;
    }
    if (zone && row) {
      row.style.left = (zone.l - cr.left - con.clientLeft) + 'px';
      row.style.top = (zone.t - cr.top - con.clientTop) + 'px';
      row.style.width = (zone.r - zone.l) + 'px';
      row.style.height = (zone.b - zone.t) + 'px';
      row.style.right = 'auto'; row.style.bottom = 'auto';
      con.classList.toggle('hh-narrow', zone.r - zone.l < 400);
      con.classList.toggle('hh-short', zone.b - zone.t < 175 && zone.r - zone.l < 400);
    } else if (show) {
      con.classList.remove('hh-fn');
    }
    HH.zone = zone;
    HH.ctrl = btns;
    HH.m = m;
    drawShell();
  }
  const SHELL_PAL = {
    game: { a: '#4a3320', b: '#33220f', c: '#22160a', hi: 'rgba(255,214,140,.20)', lo: 'rgba(0,0,0,.45)', well: '#160d06', rim: '#8a6532', grain: 'rgba(255,220,160,.05)', dot: '#0e0804', dotHi: 'rgba(255,214,150,.18)' },
    jpunk: { a: '#7a1a1f', b: '#5a1016', c: '#3a0a0e', hi: 'rgba(255,210,120,.24)', lo: 'rgba(0,0,0,.45)', well: '#260609', rim: '#d4a24a', grain: 'rgba(255,200,120,.06)', dot: '#1c0406', dotHi: 'rgba(255,220,150,.22)' },
    cyber: { a: '#3a414c', b: '#2a3038', c: '#1b1f25', hi: 'rgba(120,240,255,.20)', lo: 'rgba(0,0,0,.5)', well: '#10141a', rim: '#3fd4ea', grain: 'rgba(180,240,255,.05)', dot: '#080b0f', dotHi: 'rgba(120,240,255,.25)' },
    petcute: { a: '#f6e3cf', b: '#ecd0b6', c: '#dcba9c', hi: 'rgba(255,255,255,.45)', lo: 'rgba(120,70,60,.28)', well: '#c9a284', rim: '#e08aa6', grain: 'rgba(255,255,255,.12)', dot: '#a87f66', dotHi: 'rgba(255,255,255,.5)' },
    kudas: { a: '#5a1426', b: '#400d1b', c: '#280812', hi: 'rgba(255,190,140,.18)', lo: 'rgba(0,0,0,.5)', well: '#1a050c', rim: '#c9a04e', grain: 'rgba(255,160,180,.05)', dot: '#120308', dotHi: 'rgba(240,196,108,.25)' },
  };
  function drawSpeaker(W, H, dpr, P, cr, btns) {
    const pw = Math.round(W * dpr), ph = Math.round(H * dpr);
    if (spkCv.width !== pw || spkCv.height !== ph) { spkCv.width = pw; spkCv.height = ph; }
    const g = spkCv.getContext('2d');
    g.setTransform(dpr, 0, 0, dpr, 0, 0); g.clearRect(0, 0, W, H);
    if (!isHHDeck() || con.style.display === 'none') return;
    // 外框內側安全範圍
    let pl = 14, pr = 14, pb = Math.round(H * 0.06);
    try { const fa = activeFrameArt(), info = FRAME_DRAW; if (fa && info) { const kb = !!info.kbag; const natH = kb ? 683 : (fa.img.naturalHeight || 683); const px = kb ? 0 : Math.round((fa.padX || 0) * (fa.img.naturalWidth || 1024) * info.s); pl = Math.round(info.safeL) + 4 + px; pr = Math.round(info.safeR) + 4 + px; pb = Math.round((kb ? info.botIn : fa.inset[3]) * natH * info.s) + 2; } } catch (e) { }
    const n = 6, len = Math.max(24, Math.min(40, H * 0.085)), gapS = Math.max(7, len * 0.26), ang = -25 * Math.PI / 180;
    const totalW = (n - 1) * gapS + len * Math.abs(Math.sin(ang)) + 6, totalH = len * Math.abs(Math.cos(ang)) + 6;
    const rects = [];
    for (const q of (btns || [])) rects.push([q.l - cr.left, q.t - cr.top, q.r - cr.left, q.b - cr.top]);
    try { for (const e of document.querySelectorAll('#mob .b, #mob .pad')) { if (e.style.display === 'none' || getComputedStyle(e).visibility === 'hidden') continue; const r = e.getBoundingClientRect(); if (r.width) rects.push([r.left - cr.left, r.top - cr.top, r.right - cr.left, r.bottom - cr.top]); } } catch (e) { }
    try { const z = HH.zone; if (z && con.classList.contains('hh-fn')) rects.push([z.l - cr.left, z.t - cr.top, z.r - cr.left, z.b - cr.top]); } catch (e) { }
    const pad = 5;
    const free = (x, y) => { const L0 = x - totalW / 2 - pad, R0 = x + totalW / 2 + pad, T0 = y - totalH / 2 - pad, B0 = y + totalH / 2 + pad; if (L0 < pl || R0 > W - pr || B0 > H - pb) return false; for (const r of rects) { if (r[2] > L0 && r[0] < R0 && r[3] > T0 && r[1] < B0) return false; } return true; };
    const x0 = W - pr - totalW / 2 - 6, y0 = H - pb - totalH / 2 - 6;
    let best = null;
    for (let y = y0; y > H * 0.45 && !best; y -= 6) for (let x = x0; x > W * 0.5; x -= 6) { if (free(x, y)) { best = [x, y]; break; } }
    if (!best) for (let y = y0; y > H * 0.45 && !best; y -= 6) for (let x = pl + totalW / 2 + 4; x < W * 0.5; x += 6) { if (free(x, y)) { best = [x, y]; break; } }
    if (!best) return;
    const [gx, gy] = best;
    for (let i = 0; i < n; i++) {
      const x = gx + (i - (n - 1) / 2) * gapS;
      g.save(); g.translate(x, gy); g.rotate(ang);
      const sw = Math.max(3, len * 0.13);
      g.fillStyle = P.dotHi; g.beginPath(); g.roundRect(-sw / 2 + 1.2, -len / 2 + 1.5, sw, len, sw / 2); g.fill();
      const sg = g.createLinearGradient(-sw / 2, 0, sw / 2, 0); sg.addColorStop(0, P.dot); sg.addColorStop(1, P.well);
      g.fillStyle = sg; g.beginPath(); g.roundRect(-sw / 2, -len / 2, sw, len, sw / 2); g.fill();
      g.lineWidth = 0.8; g.strokeStyle = 'rgba(0,0,0,.45)'; g.stroke();
      g.restore();
    }
  }
  function drawShell() {
    const on = isHHDeck() && con.style.display !== 'none';
    if (!on) return;
    const W = con.clientWidth, H = con.clientHeight;
    if (!W || !H) return;
    const dpr = Math.max(1, Math.min(3, window.devicePixelRatio || 1));
    const pw = Math.round(W * dpr), ph = Math.round(H * dpr);
    if (shellCv.width !== pw || shellCv.height !== ph) { shellCv.width = pw; shellCv.height = ph; }
    const g = shellCv.getContext('2d');
    g.setTransform(dpr, 0, 0, dpr, 0, 0);
    g.clearRect(0, 0, W, H);
    const th = activeTheme().id;
    const P = SHELL_PAL[th] || SHELL_PAL.game;
    const fa = activeFrameArt(), info = FRAME_DRAW;
    const inL = fa && info ? Math.max(4, info.safeL - 6) : 8, inR = fa && info ? Math.max(4, info.safeR - 6) : 8;
    // 機殼底色
    const grd = g.createLinearGradient(0, 0, 0, H);
    grd.addColorStop(0, P.a); grd.addColorStop(0.45, P.b); grd.addColorStop(1, P.c);
    g.fillStyle = grd; g.fillRect(0, 0, W, H);
    // 霧面質感：細顆粒＋斜向拉絲
    g.save();
    g.beginPath(); g.rect(inL, 0, W - inL - inR, H); g.clip();
    g.strokeStyle = P.grain; g.lineWidth = 1;
    for (let y = 0; y < H; y += 3) { g.beginPath(); g.moveTo(inL, y + 0.5); g.lineTo(W - inR, y + 0.5); g.stroke(); }
    const rg = g.createRadialGradient(W / 2, H * 0.55, 10, W / 2, H * 0.55, Math.max(W, H) * 0.7);
    rg.addColorStop(0, 'rgba(255,255,255,.06)'); rg.addColorStop(1, 'rgba(0,0,0,.28)');
    g.fillStyle = rg; g.fillRect(0, 0, W, H);
    g.restore();
    // 上緣鉸鏈稜線
    const hy = Math.round(H * 0.02) + 2;
    g.fillStyle = P.lo; g.fillRect(inL, hy + 5, W - inL - inR, 3);
    g.fillStyle = P.hi; g.fillRect(inL, hy + 3, W - inL - inR, 2);
    const cr = con.getBoundingClientRect();
    const m = HH.m;
    const btns = HH.ctrl || [];
    const well = (cx, cy, rx, ry) => {
      g.save();
      g.beginPath(); g.ellipse(cx, cy, rx + 7, ry + 7, 0, 0, Math.PI * 2);
      g.fillStyle = P.lo; g.fill();
      g.beginPath(); g.ellipse(cx, cy, rx + 4, ry + 4, 0, 0, Math.PI * 2);
      const wg = g.createRadialGradient(cx, cy - ry * 0.3, rx * 0.2, cx, cy, Math.max(rx, ry) + 4);
      wg.addColorStop(0, P.well); wg.addColorStop(1, P.well);
      g.fillStyle = wg; g.fill();
      g.lineWidth = 2; g.strokeStyle = P.rim; g.globalAlpha = 0.55; g.stroke(); g.globalAlpha = 1;
      g.beginPath(); g.ellipse(cx, cy + 1.5, rx + 5.5, ry + 5.5, 0, 0.15 * Math.PI, 0.85 * Math.PI);
      g.lineWidth = 2; g.strokeStyle = P.hi; g.stroke();
      g.restore();
    };
    let joyC = null, rightC = null;
    if (m && m.hud && btns.length) {
      const joy = btns.find(b => b.id === 'joy');
      if (joy) { joyC = [(joy.l + joy.r) / 2 - cr.left, (joy.t + joy.b) / 2 - cr.top]; well(joyC[0], joyC[1], (joy.r - joy.l) / 2 + 6, (joy.b - joy.t) / 2 + 6); }
      const rb = btns.filter(b => b.id !== 'joy');
      if (rb.length) {
        const l = Math.min(...rb.map(b => b.l)), r = Math.max(...rb.map(b => b.r)), t = Math.min(...rb.map(b => b.t)), bb = Math.max(...rb.map(b => b.b));
        rightC = [(l + r) / 2 - cr.left, (t + bb) / 2 - cr.top];
        well(rightC[0] + 2, rightC[1] + 2, (r - l) / 2 + 8, (bb - t) / 2 + 8);
      }
    } else {
      // 選單畫面：左方向盤、右確定鍵
      try {
        const ml = window.__mobLayout && window.__mobLayout();
        if (ml && ml.pad && ml.pad[2]) {
          const px = ml.pad[0] + ml.pad[2] / 2 - cr.left, py = ml.pad[1] + ml.pad[2] / 2 - cr.top;
          if (py > 0) { joyC = [px, py]; well(px, py, ml.pad[2] / 2 + 8, ml.pad[2] / 2 + 8); }
          const ok = (ml.btn || []).find(b => b[0] === 'ok');
          if (ok) { const ox = ok[1] + ok[3] / 2 - cr.left, oy = ok[2] + ok[4] / 2 - cr.top; rightC = [ox, oy]; well(ox, oy, ok[3] / 2 + 34, ok[4] / 2 + 22); }
        }
      } catch (e) { }
    }
    // T-122b：SELECT／START 膠囊鍵的斜向凹槽
    for (const id of ['rec', 'pause']) { try { const e = document.querySelector('#mob [data-id=' + id + ']'); if (!e || !e.classList.contains('hh-pill') || e.style.display === 'none') continue; const pr = e.getBoundingClientRect(); if (!pr.width) continue;
      const cx = (pr.left + pr.right) / 2 - cr.left, cy = (pr.top + pr.bottom) / 2 - cr.top, hw = pr.width / 2 + 4, hh2 = pr.height / 2 + 4;
      g.save(); g.translate(cx, cy); g.rotate(-25 * Math.PI / 180);
      g.fillStyle = P.lo; g.beginPath(); g.roundRect(-hw - 1, -hh2 + 1.5, hw * 2 + 2, hh2 * 2, hh2 + 1); g.fill();
      g.fillStyle = P.well; g.beginPath(); g.roundRect(-hw, -hh2, hw * 2, hh2 * 2, hh2); g.fill();
      g.lineWidth = 1.2; g.strokeStyle = 'rgba(0,0,0,.55)'; g.beginPath(); g.roundRect(-hw, -hh2, hw * 2, hh2 * 2, hh2); g.stroke();
      g.restore(); } catch (e) { } }
    // T-122b：經典 Game Boy 斜向喇叭槽改畫在外框之上的覆蓋層（外框圖 z-index 6 會蓋住右下角）
    try { drawSpeaker(W, H, dpr, P, cr, btns); } catch (e) { window.__hhErr = 'spk ' + e; }

  }

  // ---------- 直式全螢幕大字背包（讀寫真正的背包／裝備資料） ----------
  const PB = { tab: 'bag', selId: null, selSlot: null, selPot: 0, confirm: null, msg: '', msgAt: 0 };
  const pbEsc = annEsc;
  function pbRgb(c) { return 'rgb(' + c[0] + ',' + c[1] + ',' + c[2] + ')'; }
  function pbMsg(t) { PB.msg = t; PB.msgAt = performance.now(); }
  function pbEquipped(sl) { try { return eqItem(sl); } catch (e) { return null; } }
  function pbMainVal(it) {
    try {
      if (it.t === 'w') { const [a, b] = wRange(it); return ['攻擊力', (a + b) / 2]; }
      const M = GMAIN[it.t] || ['數值', '+'];
      return [M[0], it.v || 0];
    } catch (e) { return null; }
  }
  function pbSellOne(it, how, sure) {
    if (!it || isEq(it)) return;
    // 精靈鍛造過的武器：紅色警告視窗，預設取消
    if (!sure && pbKept(it)) { PB.confirm = null; window.__sf.sellWarn(it, how, () => pbSellOne(it, how, true)); return; }
    if (!sure && it.r >= 4 && !(PB.confirm && PB.confirm[0] === it.id && PB.confirm[1] === how)) { PB.confirm = [it.id, how]; pbMsg('英雄級裝備：再按一次確認' + (how === 'sell' ? '賣掉' : '分解')); renderPBag(); return; }
    PB.confirm = null;
    SAVE.inv = SAVE.inv.filter(i => i !== it);
    if (how === 'sell') { const p = sellPrice(it); SAVE.gold += p; if (S0) S0.gold = SAVE.gold; pbMsg('賣出 ' + itName(it) + '　+' + p + ' 金幣'); try { sfx('coin', 0.4); } catch (e) { } }
    else { SAVE.shards += RAR[it.r].sh; pbMsg('分解 ' + itName(it) + '　刻印碎片 +' + RAR[it.r].sh); try { sfx('clank', 0.4); } catch (e) { } }
    PB.selId = null;
    try { m2Save(); } catch (e) { }
    renderPBag();
  }
  // 精靈鍛造過的武器：不進批次賣出，賣完會提示保護了幾件
  const pbKept = i => !!(window.__sf && window.__sf.kept(i));
  function pbBulk(r, label) {
    const L = SAVE.inv.filter(i => i.r === r && !isEq(i) && !pbKept(i));
    const gd = window.__sf ? window.__sf.guardTx(window.__sf.guardN(r)) : '';
    if (!L.length) { pbMsg('沒有可賣的' + label + '裝備' + (gd ? '　' + gd : '')); renderPBag(); return; }
    let g = 0; for (const it of L) g += sellPrice(it);
    SAVE.inv = SAVE.inv.filter(i => !L.includes(i));
    SAVE.gold += g; if (S0) S0.gold = SAVE.gold;
    pbMsg('賣掉 ' + L.length + ' 件' + label + '裝備　+' + g.toLocaleString('en-US') + ' 金幣' + (gd ? '　' + gd : ''));
    if (PB.selId && !SAVE.inv.some(i => i.id === PB.selId)) PB.selId = null;
    try { sfx('coin', 0.5); m2Save(); } catch (e) { }
    renderPBag();
  }
  function pbFmtDiff(d, pct) { return (d > 0 ? '+' : '') + (Math.round(d * 10) / 10) + (pct ? '%' : ''); }
  function pbDetailHtml(it) {
    if (!it) return '<div class="pb-detail"><div class="pb-card"><div class="pb-info" style="text-align:center;color:#b8ab92;padding:30px 0;font-size:17px">點下面的格子選一件裝備</div></div></div>';
    const R = RAR[it.r];
    const eq = isEq(it);
    let lines = [];
    try { lines = itemLines(it); } catch (e) { }
    const lh = lines.map(([a, b, c], idx) => '<div class="pb-line' + (idx < (it.t === 'w' ? 2 : 1) ? ' main' : ' aff') + '"><span>' + pbEsc(a) + '</span><span style="color:' + pbRgb(c || [255, 255, 255]) + '">' + pbEsc(b) + '</span></div>').join('');
    let cmp = '';
    const cur = pbEquipped(it.t);
    const dcls = d => d > 0.0001 ? 'up' : d < -0.0001 ? 'dn' : '';
    if (eq) cmp = '<div class="pb-cmp">✔ 這件目前裝備中</div>';
    else if (cur) {
      const rows = [];
      const a = pbMainVal(it), b = pbMainVal(cur);
      if (a && b) { const d = a[1] - b[1]; rows.push('<div class="pb-cmp-row"><span>' + pbEsc(a[0]) + '</span><b class="' + dcls(d) + '">' + pbFmtDiff(d, it.t !== 'w') + '</b></div>'); }
      if (it.t !== 'w') {
        try { if (GSUB[it.t]) { const d = (it.v2 || 0) - (cur.v2 || 0); rows.push('<div class="pb-cmp-row"><span>' + pbEsc(GSUB[it.t][0]) + '</span><b class="' + dcls(d) + '">' + pbFmtDiff(d, true) + '</b></div>'); } } catch (e) { }
      } else {
        try { const [a1, b1] = wRange(it), [a2, b2] = wRange(cur); const m1 = 0.6 + 0.4 * ((a1 + b1) / 2) / 30, m2 = 0.6 + 0.4 * ((a2 + b2) / 2) / 30; const d = m1 - m2; rows.push('<div class="pb-cmp-row"><span>傷害倍率</span><b class="' + dcls(d) + '">' + (d > 0 ? '+' : '') + d.toFixed(2) + '</b></div>'); } catch (e) { }
      }
      // 附加詞條：兩邊都有的比差值，只有一邊有的列出
      try {
        const map = L => { const m = {}; for (const [id, v] of (L || [])) m[id] = (m[id] || 0) + v; return m; };
        const A = map(it.lines), B = map(cur.lines);
        for (const id of new Set([...Object.keys(A), ...Object.keys(B)])) {
          const Ln = LINES.find(l => l[0] === id); if (!Ln) continue;
          const d = (A[id] || 0) - (B[id] || 0);
          if (Math.abs(d) < 0.0001) continue;
          rows.push('<div class="pb-cmp-row"><span>' + pbEsc(Ln[1]) + '</span><b class="' + dcls(d) + '">' + pbFmtDiff(d, true) + '</b></div>');
        }
      } catch (e) { }
      cmp = '<div class="pb-cmp"><div>與目前裝備【' + pbEsc(itName(cur)) + '】對比：</div><div class="pb-cmp-rows' + (rows.length >= 3 ? ' two' : '') + '">' + rows.join('') + '</div></div>';
    } else cmp = '<div class="pb-cmp">' + pbEsc(SLOTN[it.t] || '裝備') + '欄目前是空的，裝備後直接生效</div>';
    let enh = 0; try { enh = effE(it) || 0; } catch (e) { }
    const rc = pbRgb(R.col);
    const cf = PB.confirm && PB.confirm[0] === it.id ? PB.confirm[1] : null;
    const acts = '<div class="pb-acts">' +
      '<button class="pb-btn" data-pb="eq"' + (eq ? ' disabled' : '') + '>' + (eq ? '已裝備' : '裝備') + '</button>' +
      '<button class="pb-btn sell' + (cf === 'sell' ? ' confirm' : '') + '" data-pb="sell"' + (eq ? ' disabled' : '') + '>' + (cf === 'sell' ? '確認賣掉' : '賣掉') + '</button>' +
      '<button class="pb-btn dis' + (cf === 'dis' ? ' confirm' : '') + '" data-pb="dis"' + (eq ? ' disabled' : '') + '>' + (cf === 'dis' ? '確認分解' : '分解') + '</button>' + (it.t === 'w' && window.__sf && window.__sf.unlocked() ? '<button class="pb-btn" data-pb="sf" style="color:#8ff5e0">精靈鍛造</button>' : '') + '</div>';
    return '<div class="pb-detail"><div class="pb-card" data-pb-card="' + it.id + '">' +
      '<div class="pb-head"><div class="pb-ico" style="border-color:' + rc + '"><canvas width="64" height="64" data-pb-icon="' + it.id + '"></canvas></div>' +
      '<div class="pb-title"><div class="pb-name" style="color:' + rc + '">' + pbEsc(R.st ? R.st + ' ' : '') + pbEsc(itName(it)) + (enh ? ' <span style="color:#ffec78">+' + enh + '</span>' : '') + '</div>' +
      '<div class="pb-tags"><span class="pb-pill" style="color:' + rc + '">' + pbEsc(R.n) + '</span><span class="pb-meta">' + pbEsc(SLOTN[it.t] || '裝備') + '　' + (it.t === 'w' ? 'Lv' + (it.k + 1) : 'Lv' + (it.k * 2 + 1)) + '</span>' + (eq ? '<span class="pb-pill eq">裝備中</span>' : '') + '</div></div></div>' +
      '<div class="pb-stats">' + lh + '</div>' + cmp +
      '</div><div class="pb-foot"><span>賣出 ' + sellPrice(it) + ' 金幣</span><span>分解 刻印碎片 ×' + R.sh + '</span></div></div>' + acts;
  }
  function pbPotHtml(k) {
    const F = TFS[k], key = k === 2 ? 'pots2' : 'pots', n = SAVE[key] || 0, on = SAVE.tf === k;
    return '<div class="pb-detail"><div class="pb-card"><div class="pb-head"><div class="pb-ico" style="border-color:' + pbRgb(F.col) + '"><img data-pb-pot="' + k + '" alt=""></div>' +
      '<div class="pb-title"><div class="pb-name" style="color:' + pbRgb(F.col) + '">' + pbEsc(F.pot) + '</div><div class="pb-tags"><span class="pb-pill" style="color:' + pbRgb(F.col) + '">消耗品</span><span class="pb-meta">持有 ×' + n + '</span>' + (on ? '<span class="pb-pill eq">使用中</span>' : '') + '</div></div></div>' +
      '<div class="pb-stats"><div class="pb-line main"><span>效果</span><span>' + pbEsc(F.bonus) + '</span></div></div></div></div>' +
      '<div class="pb-acts"><button class="pb-btn" data-pb="pot"' + (!on && n < 1 ? ' disabled' : '') + '>' + (on ? '解除變身' : '使用') + '</button></div>';
  }
  function pbagSel() { return PB.tab === 'eq' ? (PB.selSlot ? pbEquipped(PB.selSlot) : null) : (SAVE.inv || []).find(i => i.id === PB.selId); }
  window.__pbagRender = () => { try { renderPBag(); } catch (e) { } };
  function renderPBag() {
    if (UPPER.kind !== 'bag' && !tallBagActive()) return;
    const L = SAVE.inv || [];
    let sel = PB.selId != null ? L.find(i => i.id === PB.selId) : null;
    if (!sel && PB.tab === 'bag' && L.length) { sel = L[0]; PB.selId = sel.id; }
    const wn = L.filter(i => i.r === 0 && !isEq(i) && !pbKept(i)).length, gn = L.filter(i => i.r === 1 && !isEq(i) && !pbKept(i)).length, gk = r => window.__sf ? window.__sf.guardN(r) : 0;
    let top;
    if (PB.tab === 'pot') top = pbPotHtml(PB.selPot === 2 ? 2 : 1);
    else if (PB.tab === 'eq') { const it = PB.selSlot ? pbEquipped(PB.selSlot) : null; top = it ? pbDetailHtml(it) : '<div class="pb-detail"><div class="pb-card"><div class="pb-info" style="text-align:center;color:#b8ab92;padding:30px 0;font-size:17px">點下面的裝備欄查看身上裝備</div></div></div>'; }
    else top = pbDetailHtml(sel);
    let grid = '';
    if (PB.tab === 'bag') {
      grid = L.length ? L.map((it, i) => { let en = 0; try { en = effE(it) || 0; } catch (e) { } return '<button class="pb-cell' + (sel && it.id === sel.id ? ' sel' : '') + '" style="border-color:' + pbRgb(RAR[it.r].fr || RAR[it.r].col) + '" data-pb-item="' + it.id + '" data-pb-idx="' + i + '"><canvas width="48" height="48" data-pb-icon="' + it.id + '"></canvas>' + (isEq(it) ? '<span class="pb-e">E</span>' : '') + (RAR[it.r].st ? '<span class="pb-st" style="color:' + pbRgb(RAR[it.r].col) + '">' + RAR[it.r].st + '</span>' : '') + (en ? '<span class="pb-plus">+' + en + '</span>' : '') + '</button>'; }).join('') : '<div class="pb-empty">背包是空的</div>';
    } else if (PB.tab === 'eq') {
      grid = SLOTS.map(([sl, nm]) => { const it = pbEquipped(sl); return '<button class="pb-cell' + (PB.selSlot === sl ? ' sel' : '') + '" data-pb-slot="' + sl + '">' + (it ? '<canvas width="48" height="48" data-pb-icon="' + it.id + '"></canvas>' : '') + '<span class="pb-n">' + nm + '</span></button>'; }).join('');
    } else {
      grid = [1, 2].map(k => '<button class="pb-cell' + ((PB.selPot === 2 ? 2 : 1) === k ? ' sel' : '') + '" data-pb-potcell="' + k + '"><img data-pb-pot="' + k + '" alt=""><span class="pb-n">×' + (SAVE[k === 2 ? 'pots2' : 'pots'] || 0) + '</span></button>').join('');
    }
    pbag.innerHTML = '<div class="pb-top"><div class="pb-hdr"><b>' + (isPortraitPhone() ? '🎒 GB 背包' : '🎒 背包') + '</b><span>金幣 ' + (SAVE.gold || 0).toLocaleString('en-US') + '　碎片 ' + (SAVE.shards || 0) + '　' + L.length + '/80</span><button class="nds-up-x" data-pb="close" type="button">✕ 關閉</button></div>' + top +
      '<div class="pb-msg' + (performance.now() - PB.msgAt < 2600 && PB.msg ? '' : ' empty') + '">' + pbEsc(performance.now() - PB.msgAt < 2600 ? PB.msg : '') + '</div></div>' +
      '<div class="pb-low"><div class="pb-tabs"><button class="pb-tab' + (PB.tab === 'bag' ? ' on' : '') + '" data-pb-tab="bag">背包</button><button class="pb-tab' + (PB.tab === 'eq' ? ' on' : '') + '" data-pb-tab="eq">身上裝備</button><button class="pb-tab' + (PB.tab === 'pot' ? ' on' : '') + '" data-pb-tab="pot">消耗品</button></div>' +
      '<div class="pb-quick"><button class="pb-btn sell" data-pb="bulk0"' + (wn || gk(0) ? '' : ' disabled') + '>全部賣掉一般（' + wn + '）</button><button class="pb-btn" data-pb="bulk1" style="color:#9cf08a"' + (gn || gk(1) ? '' : ' disabled') + '>全部賣掉綠色（' + gn + '）</button></div>' +
      '<div class="pb-grid">' + grid + '</div></div>';
    pbag.querySelectorAll('canvas[data-pb-icon]').forEach(cv => {
      const id = +cv.dataset.pbIcon;
      const it = L.find(i => i.id === id) || SLOTS.map(x => pbEquipped(x[0])).find(i => i && i.id === id);
      if (!it) return;
      try { const g = cv.getContext('2d'); g.imageSmoothingEnabled = false; g.drawImage(gearIconC(it), 0, 0, cv.width, cv.height); if (window.__sf) window.__sf.mini(g, it, cv.width); } catch (e) { }
    });
    pbag.querySelectorAll('img[data-pb-pot]').forEach(im => { try { const src = IMG[TFS[+im.dataset.pbPot].ic + '_big']; if (src && src.src) im.src = src.src; } catch (e) { } });
    pbag.querySelectorAll('[data-pb-item]').forEach(c => c.addEventListener('click', e => { e.stopPropagation(); PB.selId = +c.dataset.pbItem; PB.confirm = null; renderPBag(); }));
    pbag.querySelectorAll('[data-pb-slot]').forEach(c => c.addEventListener('click', e => { e.stopPropagation(); PB.selSlot = c.dataset.pbSlot; renderPBag(); }));
    pbag.querySelectorAll('[data-pb-potcell]').forEach(c => c.addEventListener('click', e => { e.stopPropagation(); PB.selPot = +c.dataset.pbPotcell; renderPBag(); }));
    pbag.querySelectorAll('[data-pb-tab]').forEach(c => c.addEventListener('click', e => { e.stopPropagation(); PB.tab = c.dataset.pbTab; PB.confirm = null; renderPBag(); }));
    pbag.querySelectorAll('[data-pb]').forEach(c => c.addEventListener('click', e => {
      e.stopPropagation();
      const a = c.dataset.pb;
      if (a === 'close') { if (tallBagActive()) { try { m2CloseUI(); } catch (e2) { } return; } closeUpperModal(); return; }
      if (a === 'eq') { const it = L.find(i => i.id === PB.selId); if (it && !isEq(it)) { try { bagEquip(it); } catch (e2) { } pbMsg('已裝備 ' + itName(it)); } renderPBag(); return; }
      if (a === 'sell' || a === 'dis') { const it = L.find(i => i.id === PB.selId); pbSellOne(it, a); return; }
      if (a === 'sf') { const it = pbagSel(); if (it && window.__sf) window.__sf.open(it.id); return; }
      if (a === 'bulk0') { pbBulk(0, '一般'); return; }
      if (a === 'bulk1') { pbBulk(1, '綠色'); return; }
      if (a === 'pot') { const k = PB.selPot === 2 ? 2 : 1; try { m21Transform(SAVE.tf === k ? 0 : k); } catch (e2) { } pbMsg(SAVE.tf === k ? '已變身' : '已解除變身'); renderPBag(); return; }
    }));
  }

  // ---------- 主迴圈定期更新 ----------
  function loop() {
    const now = performance.now();
    try {
      syncFromSave();
      try { const m = typeof mode !== 'undefined' ? mode : ''; if (m !== LAST_MODE) { LAST_MODE = m; if (ST.on) { applyLayout(); try { if (window.__mob && window.__mob.relayout) window.__mob.relayout(); } catch (e) { } } } } catch (e) { }
      pollS0Log();
      tickDps(now);
      annTick(now);
      const bf = bagFullActive();
      if (bf !== BAGFULL_LAST) { BAGFULL_LAST = bf; applyLayout(); }
      try { renderUpDock(); } catch (e) { }
      try { if (innerHeight > innerWidth && window.__mob && window.__mob.im === "touch" && !ST.on) { setNdsOn(true, true); try { window.__mob.relayout(); } catch (e) { } } } catch (e) { }
      try { hhPlace(false); } catch (e) { window.__hhErr = String(e && e.stack || e); }
      renderAll(false);
      annRender(false);
      if (ST.on) {
        renderDeck(false);
        if (UPPER.kind && UPPER.kind !== 'bag' && UPPER.kind !== 'theme' && performance.now() - (UPPER.lastAt || 0) > 300) { UPPER.lastAt = performance.now(); renderUpper(false); }
      }
      if (ST.on && ST.tab === 'pet' && isModUnlocked('pet')) {
        const cv = lcdEl.querySelector('canvas');
        if (cv) drawPetMini(cv);
      } else if (PET_UI.popOpen && !ST.on) {
        const cv = petPopBody.querySelector('canvas');
        if (cv) drawPetMini(cv);
      }
    } catch (e) {
      (window.__err = window.__err || []).push('nds: ' + e);
    }
    requestAnimationFrame(loop);
  }
  requestAnimationFrame(loop);

  if (ST.on) setTimeout(() => applyLayout(), 0);

  // 公開 API（供 mob.js 與自動化驗證呼叫）
  window.__nds = {
    isOn: () => !!ST.on,
    toggle: () => setNdsOn(!ST.on),
    setOn: (v, silent) => setNdsOn(!!v, silent),
    setTab: (id) => { if (MODS.some(m => m.id === id)) { ST.tab = id; persist(false); renderAll(true); } },
    setTheme: (id) => { if (THEME_MAP[id] && isThemeUnlocked(id)) { ST.theme = id; persist(false); applyThemeStyles(); renderAll(true); return true; } return false; },
    forceThemePreview: (id) => { if (THEME_MAP[id]) { ST.theme = id; ST.boughtThemes[id] = true; applyThemeStyles(); renderAll(true); return true; } return false; },
    syncLayout: (mobL) => applyLayout(mobL),
    unlocks: () => ({
      stage: maxStageReached(),
      log: isModUnlocked('log'),
      pet: isModUnlocked('pet'),
      dps: isModUnlocked('dps'),
      theme: isModUnlocked('theme'),
      themes: Object.fromEntries(THEMES.map(t => [t.id, isThemeUnlocked(t.id)])),
    }),
    dps: () => ({
      dps: currentDps(),
      totalDmg: DPS.totalDmg,
      activeMs: Math.round(DPS.activeMs),
      maxHit: DPS.maxHit,
      hits: DPS.hits,
      frozen: DPS.frozen,
      pauseReason: DPS.pauseReason,
      liveMobs: liveMobsCount(),
      bySource: Object.assign({}, DPS.bySource),
      expanded: !!ST.dpsExp,
    }),
    resetDps,
    recordDamage,
    ann: {
      bank: ANN_BANK,
      counts: () => Object.fromEntries(Object.entries(ANN_BANK).map(([k, v]) => [k, v.length])),
      total: () => Object.values(ANN_BANK).reduce((a, v) => a + v.length, 0),
      say: (cat, text, pri) => annSay(cat, text, pri || 1),
      tip: () => annOnDemandTip(),
      mute: (v) => { if (!!v !== annMuted()) annToggleMute(); return annMuted(); },
      muted: () => annMuted(),
      holdMs: (t) => annHoldMs(t),
      cur: () => ANN.cur ? { cat: ANN.cur.cat, tag: ANN.cur.tag, text: ANN.cur.text, hold: ANN.hold, left: Math.max(0, Math.round(ANN.until - performance.now())) } : null,
      queue: () => ANN.queue.map(q => ({ cat: q.cat, text: q.text, pri: q.pri })),
      hist: () => ANN.hist.map(h => ({ cat: h.cat, tag: h.tag, text: h.text })),
      reset: () => { ANN.cur = null; ANN.until = 0; ANN.queue = []; ANN.nextLow = null; ANN.hist = []; ANN.bubbleUntil = 0; ANN.seq++; annRender(true); },
      bossAlive: () => annBossAlive(),
    },
    openPetPop: (v) => { PET_UI.popOpen = !!v; petPop.classList.toggle('open', PET_UI.popOpen); renderAll(true); },
    setDpsExp: (v) => { ST.dpsExp = !!v; persist(false); renderDpsCapsule(true); },
    setBagTab: (t) => { BLOG.bagTab = t; },
    bagFull: () => bagFullActive(),
    deck: () => ({ portrait: isPortraitDeck(), upper: UPPER.kind, bagTab: PB.tab, selId: PB.selId }),
    tapPet: () => annTapLine(),
    buyDpsStone: () => { ST.dpsStone = true; persist(false); renderAll(true); },
    pushLog,
    state: ST,
    themes: THEMES,
    frameArt: () => ({ state: FRAME_STATE, active: !!activeFrameArt(), draw: FRAME_DRAW }),
    stonePrice: STONE_PRICE,
  };

  // ---------- T-120：「強制更新」按鈕＋版本標籤（暫停選單、設定面板、標題畫面） ----------
  const APP_VER = 'w4-20261227-sf1';
  window.__APP_VER = APP_VER;
  window.__APP_VER_LABEL = 'v1227-sf1';
  const APP_VER_LABEL = 'v1227-sf1';
  let FU_BUSY = false;
  window.__forceUpdate = async function () {
    if (FU_BUSY) return;
    FU_BUSY = true;
    // 正在錄影：先停下來並把影片存好再更新
    try { if (REC.on) m21RecStop(); await Promise.race([new Promise(r => setTimeout(r, 300)).then(() => REC.q), new Promise(r => setTimeout(r, 8000))]); } catch (e) { }
    // 先讓「更新中…」真的畫出來再開始清除，避免清得太快玩家看不到提示
    try { const ov = document.createElement('div'); ov.id = 'fu-busy'; ov.textContent = '更新中…';
      ov.style.cssText = 'position:fixed;left:50%;top:50%;transform:translate(-50%,-50%);z-index:2147483647;padding:14px 34px;border-radius:12px;background:rgba(20,12,8,.92);border:3px solid #d6ac54;color:#ffe9b8;font:bold 26px sans-serif;box-shadow:0 4px 18px #000;pointer-events:none';
      document.body.appendChild(ov); } catch (e) { }
    await new Promise(r => setTimeout(r, 450));
    try { if (navigator.serviceWorker && navigator.serviceWorker.getRegistrations) { const regs = await navigator.serviceWorker.getRegistrations(); await Promise.all(regs.map(r => r.unregister())); } } catch (e) { }
    // 只刪殼層／設定等程式快取；保留大型資源包 erinn-packs，玩家不用重下載美術與音樂
    try { if (window.caches) { const ks = await caches.keys(); await Promise.all(ks.filter(k => !/^erinn-packs/.test(k)).map(k => caches.delete(k))); } } catch (e) { }
    // 試玩網址的 ?sftest=1 要留著，更新後才不會變回一般模式
    let keepQ = ''; try { if (new URLSearchParams(location.search).get('sftest') === '1') keepQ = 'sftest=1&'; } catch (e) { }
    location.replace(location.origin + location.pathname + '?' + keepQ + 'v=' + Date.now());
  };
  const fuLabel = () => FU_BUSY ? '更新中…' : '強制更新';
  function fuBtn(x0, y0, x1, y1, inp) {
    let hit = false;
    try { hit = btn(x0, y0, x1, y1, fuLabel(), true, [150, 210, 255]); } catch (e) { return false; }
    if (hit && inp !== false) { CLICK = null; window.__forceUpdate(); return true; }
    return false;
  }
  // 錄影畫面：雙螢幕（含下螢幕）／僅戰鬥畫面（錄影中切換也立刻生效）
  function recModeBtn(x0, y0, x1, y1, inp) {
    const X9 = window.__recX; if (!X9) return false;
    let hit = false;
    try { hit = btn(x0, y0, x1, y1, X9.label(), true, X9.mode() === 'dual' ? [140, 255, 175] : [255, 226, 150]); } catch (e) { return false; }
    if (hit && inp !== false) { CLICK = null; X9.flip(); return true; }
    return false;
  }
  function fuVerText(x, y, align) { try { T(APP_VER_LABEL, x, y, FN(13), [255, 226, 150], 2, [0, 0, 0], align || 'lm'); } catch (e) { } }
  if (typeof m21Pause === 'function') {
    const oP = m21Pause;
    const nP = function () {
      const r = oP.apply(this, arguments);
      try { if (paused) { recModeBtn(490, 562, 790, 604, true); fuBtn(872, 470, 1046, 512, true); fuVerText(959, 526, 'mm'); } } catch (e) { }
      return r;
    };
    try { m21Pause = nP; } catch (e) { }
    window.m21Pause = nP;
  }
  if (typeof m21SetUI === 'function') {
    const oS = m21SetUI;
    const nS = function (inp) {
      const r = oS.apply(this, arguments);
      try { recModeBtn(490, 450, 790, 492, inp); fuBtn(490, 524, 664, 566, inp); fuVerText(676, 545, 'lm'); } catch (e) { }
      return r;
    };
    try { m21SetUI = nS; } catch (e) { }
    window.m21SetUI = nS;
  }
  if (typeof window.drawTitle === 'function') {
    window.drawTitle = (o => function () {
      const r = o.apply(this, arguments);
      try {
        if (typeof mode !== 'undefined' && mode === 'title') {
          const pw = 150, ph = 42, px = 22, py = (typeof H === 'number' ? H : 720) - ph - 22;
          fuBtn(px, py, px + pw, py + ph, true);
          fuVerText(px + pw + 10, py + ph / 2, 'lm');
        }
      } catch (e) { }
      return r;
    })(window.drawTitle);
  }
  // T-122：_nds.js 在 mob.js 之後才載入；直式觸控開啟時在這裡補開 GB 掌機模式，並重新排版（全新訪客或 NDS 關閉都一樣）
  try {
    const autoGB = () => { try { if (innerHeight > innerWidth && window.__mob && window.__mob.im === 'touch' && !ST.on) { setNdsOn(true, true); try { window.__mob.relayout(); } catch (e) { } } } catch (e) { } };
    autoGB(); setTimeout(autoGB, 300); setTimeout(autoGB, 1500);
    addEventListener('resize', () => setTimeout(autoGB, 50));
    addEventListener('orientationchange', () => setTimeout(autoGB, 300));
  } catch (e) { }

  // ---------- 貓商人：手機直式掌機下螢幕「返回 Esc」按鈕（觸控按鍵在鍵盤模式下會隱藏，這裡補一顆固定可見的返回鍵） ----------
  try {
    const catBack = document.createElement('button');
    catBack.id = 'nds-cat-back';
    catBack.type = 'button';
    catBack.innerHTML = '<span style="font-size:17px;line-height:1.1">返回</span><span style="font-size:12px;line-height:1.1;opacity:.9">Esc</span>';
    catBack.style.cssText = 'position:fixed;display:none;z-index:60;flex-direction:column;align-items:center;justify-content:center;box-sizing:border-box;border-radius:12px;color:#fff3d2;border:2px solid #e2bb66;'
      + 'background:radial-gradient(circle at 35% 28%,#7a5428 0%,#553819 45%,#33200e 100%);'
      + 'box-shadow:inset 0 2px 0 rgba(255,236,180,.55),inset 0 -5px 0 rgba(0,0,0,.38),inset 0 0 0 1px rgba(40,24,10,.8),0 4px 0 #1a0f06,0 6px 8px rgba(0,0,0,.55);'
      + 'text-shadow:0 1px 0 #000,1px 0 0 #000,-1px 0 0 #000,0 -1px 0 #000;font-family:NSans,sans-serif;font-weight:bold;padding:0;touch-action:manipulation;cursor:pointer';
    document.body.appendChild(catBack);
    const catSendEsc = () => {
      try { sfx('coin', 0.2); } catch (e) { }
      // 與按 Esc 完全相同：直接送出 Escape 鍵，說明面板開著時先關說明
      try { window.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', code: 'Escape', bubbles: true })); } catch (e) { }
      setTimeout(() => { try { window.dispatchEvent(new KeyboardEvent('keyup', { key: 'Escape', code: 'Escape', bubbles: true })); } catch (e) { } }, 80);
    };
    // 第一次觸控會讓觸控按鍵出現、按鈕位置上移，放開時已不在按鈕上而不會觸發 click，所以改在按下時就執行返回
    catBack.addEventListener('pointerdown', e => { e.stopPropagation(); e.preventDefault(); catBack.style.transform = 'translateY(3px)'; catSendEsc(); });
    catBack.addEventListener('pointerup', e => { e.stopPropagation(); catBack.style.transform = ''; });
    catBack.addEventListener('pointercancel', () => { catBack.style.transform = ''; });
    catBack.addEventListener('click', e => { e.stopPropagation(); e.preventDefault(); catBack.style.transform = ''; });
    const CATK = ['forge', 'draw', 'rr', 'inh', 'up'];
    const catOpen = () => { try { return typeof UI !== 'undefined' && UI && ((UI.npc && CATK.includes(UI.kind)) || UI.kind === 'nds_shop'); } catch (e) { return false; } };
    const catBackTick = () => {
      let show = false;
      try { show = isPortraitDeck() && catOpen(); } catch (e) { }
      if (!show) { if (catBack.style.display !== 'none') catBack.style.display = 'none'; return; }
      const cr = con.getBoundingClientRect();
      const deck = document.getElementById('nds-deck');
      let top = cr.top + 60;
      if (deck && deck.getBoundingClientRect().height > 0) top = deck.getBoundingClientRect().bottom + 22;
      let bot = cr.bottom - 16;
      // 觸控模式下方已有掌機按鍵（方向盤、返回等）時，放在它們上方
      try {
        const els = document.querySelectorAll('#mob .b, #mob .pad');
        for (const e of els) { const r = e.getBoundingClientRect(); if (r.width > 0 && r.height > 0 && getComputedStyle(e).display !== 'none' && r.top > top) bot = Math.min(bot, r.top - 14); }
      } catch (e) { }
      const w = 118, h = 60;
      let cy = (top + bot) / 2;
      if (bot - top < h) cy = top + h / 2;
      const cx = cr.left + cr.width / 2;
      catBack.style.display = 'flex';
      catBack.style.left = Math.round(cx - w / 2) + 'px';
      catBack.style.top = Math.round(cy - h / 2) + 'px';
      catBack.style.width = w + 'px';
      catBack.style.height = h + 'px';
    };
    setInterval(catBackTick, 150);
  } catch (e) { }
})();
