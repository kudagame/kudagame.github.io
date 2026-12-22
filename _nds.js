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
    if (e.pet) return '寵物火球';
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
  function petIsDog() { try { const n = petNameText(); return /犬|狗/.test(n) || n === '火球小夥伴'; } catch (e) { return false; } }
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
  function annToggleMute() {
    syncFromSave();
    ST.annMute = !ST.annMute;
    if (ST.annMute) { ANN.queue = []; ANN.nextLow = null; ANN.bubbleUntil = 0; }
    persist(false);
    annRender(true);
  }

  // ---------- 事件偵測 ----------
  function annScanEvents(now) {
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
      const show = !ST.on && !annMuted() && ANN.bubbleText && now < ANN.bubbleUntil && typeof mode !== 'undefined' && mode === 'play' && !(typeof UI !== 'undefined' && UI && UI.kind) && !PET_UI.popOpen;
      if (show) {
        if (miniBub.textContent !== ANN.bubbleText) miniBub.textContent = ANN.bubbleText;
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
  function renderPetHtml() {
    const cur = ANN.cur;
    const muted = annMuted();
    const hist = ANN.hist.slice(cur ? 1 : 0, 12);
    const histHtml = hist.length ? hist.map(h => '<div class="ann-row"><span class="ann-tag t-' + h.cat + '">' + annEsc(h.tag) + '</span><span class="ann-time">' + annTime(h.at) + '</span><span class="ann-txt">' + annEsc(h.text) + '</span></div>').join('')
      : '<div class="ann-empty">還沒有其他播報，等等就會出現囉。</div>';
    return '<div class="ann-wrap">' +
      '<div class="ann-top"><div class="ann-avatar"><canvas width="96" height="96"></canvas></div>' +
      '<div class="ann-main"><div class="ann-name">🎙️ ' + annEsc(petNameText()) + '・實況播報' + (muted ? '<span class="ann-muted">安靜模式</span>' : '') + '</div>' +
      '<div class="ann-bub">' + (cur ? '<span class="ann-tag t-' + cur.cat + '">' + annEsc(cur.tag) + '</span>' + annEsc(cur.text) : '嗨！我是你的實況播報員，戰鬥、掉寶和攻略都會在這裡播報～') + '</div>' +
      '<div class="ann-acts"><button class="nds-btn" data-ann-tip="1">📖 聽一句攻略</button><button class="nds-btn' + (muted ? ' on' : '') + '" data-ann-mute="1">' + (muted ? '🔇 安靜模式：開' : '🔊 安靜模式：關') + '</button></div></div></div>' +
      '<div class="ann-hist-h">近期播報紀錄</div><div class="ann-hist">' + histHtml + '</div></div>';
  }
  function wirePetContainer(target) {
    const tip = target.querySelector('[data-ann-tip]');
    const mu = target.querySelector('[data-ann-mute]');
    if (tip) tip.addEventListener('click', e => { e.stopPropagation(); annOnDemandTip(); });
    if (mu) mu.addEventListener('click', e => { e.stopPropagation(); annToggleMute(); });
    const cv = target.querySelector('canvas');
    if (cv) drawPetMini(cv);
  }
  let annLastSeq = -1, annLastMute = null;
  function annRender(force) {
    const m = annMuted();
    if (!force && annLastSeq === ANN.seq && annLastMute === m) return;
    annLastSeq = ANN.seq; annLastMute = m;
    const targets = [];
    if (ST.on && ST.tab === 'pet' && isModUnlocked('pet')) targets.push(lcdEl);
    if (!ST.on && PET_UI.popOpen) targets.push(petPopBody);
    for (const t of targets) {
      const hs = t.querySelector('.ann-hist'); const sc = hs ? hs.scrollTop : 0;
      t.innerHTML = renderPetHtml(); wirePetContainer(t);
      const hs2 = t.querySelector('.ann-hist'); if (hs2) hs2.scrollTop = sc;
    }
  }

  function petNameText() {
    try {
      const ps = JSON.parse(localStorage.getItem('pet_save') || 'null');
      if (ps && Array.isArray(ps.pets) && ps.pets.length) {
        const cur = ps.pets.find(p => p && (p.active || p.id === ps.activeId)) || ps.pets[0];
        if (cur && cur.name) return cur.name;
      }
    } catch (e) { }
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
    '#nds-frame-art{position:absolute;inset:0;display:none;pointer-events:none;z-index:6;background-size:100% 100%;background-repeat:no-repeat;image-rendering:auto}',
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
    '.nds-pop-x{appearance:none;border:1px solid #d6ac54;background:rgba(60,34,18,.9);color:#ffe6a8;border-radius:5px;padding:2px 8px;font:bold 12px NSans,sans-serif;cursor:pointer}',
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
    game: { src: 'assets/nds/frame_game.png', inset: [0.0879, 0.1416, 0.0879, 0.1357] },
    jpunk: { src: 'assets/nds/frame_jpunk.png', inset: [0.0892, 0.1445, 0.0892, 0.1367] },
    cyber: { src: 'assets/nds/frame_cyber.png', inset: [0.0840, 0.1367, 0.0827, 0.1387] },
    petcute: { src: 'assets/nds/frame_pet.png', inset: [0.1016, 0.1416, 0.0983, 0.1377] },
    // 苦達斯在左右兩側往內傾：安全區取整段高度都不碰到人物的範圍，再多留一點內距
    kudas: { src: 'assets/nds/frame_kudas.png', inset: [0.1439, 0.1436, 0.2331, 0.1377], padX: 0.018 },
  };
  const FRAME_STATE = {}; // id -> {ok, url, inset}
  const frameArtEl = document.createElement('div');
  frameArtEl.id = 'nds-frame-art';
  con.appendChild(frameArtEl);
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
  function activeFrameArt() {
    const id = activeTheme().id;
    frameProbe(id);
    const st = FRAME_STATE[id];
    return st && st.ok ? st : null;
  }
  function applyFrameArt() {
    const fa = ST.on ? activeFrameArt() : null;
    con.classList.toggle('art-frame', !!fa);
    con.classList.toggle('art-kudas', !!(fa && activeTheme().id === 'kudas'));
    if (!fa) {
      frameArtEl.style.display = 'none';
      hingeEl.style.margin = ''; bodyRowReset();
      return;
    }
    frameArtEl.style.display = 'block';
    frameArtEl.style.backgroundImage = 'url("' + fa.url + '")';
    const W = con.clientWidth, H = con.clientHeight;
    if (!W || !H) return;
    const [l, t, r, b] = fa.inset;
    const px = Math.round(W * (fa.padX || 0));
    const pl = Math.round(W * l) + 4 + px, pt = Math.round(H * t) + 2, pr = Math.round(W * r) + 4 + px, pb = Math.round(H * b) + 2;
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

  function applyLayout(mobL) {
    const cvEl = document.getElementById('c');
    document.documentElement.classList.toggle('nds-on', !!ST.on);
    applyThemeStyles();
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
    con.style.display = 'flex';

    const touchOn = !!(window.__mob && window.__mob.on && window.__mob.im === 'touch');
    if (touchOn && mobL && mobL.mode === 'panel') {
      const py = Math.round(mobL.gh) + (mobL.top0 || 0);
      const ph = Math.max(150, vh - py);
      const wide = vw >= 740 && vh < vw;
      const cw = wide ? Math.max(360, Math.min(vw - 24, Math.round(vw * 0.56))) : Math.max(300, vw - 12);
      const cx = Math.round((vw - cw) / 2);
      Object.assign(con.style, { left: cx + 'px', top: (py + 4) + 'px', width: cw + 'px', height: (ph - 8) + 'px' });
      applyFrameArt();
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
  }

  function setNdsOn(v, silent) {
    ST.on = !!v;
    if (ST.on) {
      PET_UI.popOpen = false;
      petPop.classList.remove('open');
    }
    persist(false);
    applyLayout();
    try { if (window.__mob && window.__mob.relayout) window.__mob.relayout(); } catch (e) { }
    renderAll(true);
    if (!silent) {
      try { if (typeof m21Toast === 'function') m21Toast(ST.on ? '已開啟 NDS模式（雙螢幕控制台）' : '已關閉 NDS模式（標準畫面）'); } catch (e) { }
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
    try {
      const im = (typeof IMG !== 'undefined' && IMG) ? (IMG.pet_idle || IMG.peth) : null;
      if (im && im.width) {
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
      try {
        const mini = !!(typeof S0 !== 'undefined' && S0 && S0.boss && (S0.boss.mini || S0.boss.pmini)) || !!(m && m.mini);
        const f = mini ? (e => /中王/.test(e)) : (e => /首領/.test(e)); f.key = mini ? 'mini' : 'boss';
        annSay('react', annPick('react', f), 3);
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
        PET_UI.popOpen = !PET_UI.popOpen;
        petPop.classList.toggle('open', PET_UI.popOpen);
        if (PET_UI.popOpen) {
          try { if (typeof sfx === 'function') sfx('coin', 0.25); } catch (e2) { }
          renderAll(true);
        }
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
        if (btn(x0 + 153, y, x0 + 300, y + 42, 'NDS模式：' + (ST.on ? '開' : '關'), true, ndsCol) && inp) {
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
    frameProbe(id);
    const st = FRAME_STATE[id];
    if (!st || !st.ok || !st.img) return false;
    const [l, t, r, b] = st.inset;
    const px = st.padX || 0;
    const ow = 1 - l - r - 2 * px, oh = 1 - t - b;
    if (ow <= 0.2 || oh <= 0.2) return false;
    const CW = typeof W === 'number' ? W : 1280, CH = typeof H === 'number' ? H : 720;
    let fw = (x1 - x0) / ow, fh = (y1 - y0) / oh;
    let fx = x0 - fw * (l + px), fy = y0 - fh * t;
    if (id === 'kudas') {
      // 整張外框完整放進畫面（不裁掉兩側的苦達斯），等比縮放
      const nat = st.img.naturalWidth / st.img.naturalHeight || 1.5;
      fh = CH; fw = fh * nat;
      if (fw > CW) { fw = CW; fh = fw / nat; }
      fx = (CW - fw) / 2; fy = (CH - fh) / 2;
    } else {
      const k = Math.max(1, CW / fw, CH / fh);
      if (k > 1) { // 外框比畫面小：以開口中心等比放大到蓋滿畫面
        const cx = fx + fw / 2, cy = fy + fh / 2;
        fw *= k; fh *= k; fx = cx - fw / 2; fy = cy - fh / 2;
      }
    }
    X.save();
    X.fillStyle = activeTheme().bagFill;
    X.fillRect(0, 0, typeof W === 'number' ? W : 1280, typeof H === 'number' ? H : 720);
    X.imageSmoothingEnabled = true;
    X.drawImage(st.img, Math.round(fx), Math.round(fy), Math.round(fw), Math.round(fh));
    if (id === 'kudas') {
      // 背包內容幾乎佔滿畫面，兩側苦達斯會在文字後面：墊一層半透明暗底，人物保留可見、文字仍清楚
      X.fillStyle = 'rgba(12,4,8,0.42)';
      X.fillRect(0, 0, CW, CH);
    }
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
      if (!ST.on) {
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

  // ---------- 主迴圈定期更新 ----------
  function loop() {
    const now = performance.now();
    try {
      syncFromSave();
      pollS0Log();
      tickDps(now);
      annTick(now);
      renderAll(false);
      annRender(false);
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
    buyDpsStone: () => { ST.dpsStone = true; persist(false); renderAll(true); },
    pushLog,
    state: ST,
    themes: THEMES,
    frameArt: () => ({ state: FRAME_STATE, active: !!activeFrameArt() }),
    stonePrice: STONE_PRICE,
  };
})();
