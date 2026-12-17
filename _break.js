// ===== 第四版：角色招式「破防值」（線下測試包）=====
// 接在原本的王破防條上（m28 W3：刺蠍 b.brk 1→0 破防、暈 3 秒、每破一次門檻 ×1.25 最多 ×1.67、出招破綻時 2 倍），不另起一套。
// 破防條＝100 點。每次「主角」命中有破防條的王：扣「招式破防值」＋「傷害折算」（原本照傷害扣，現在只算 BRKDW=6%，讓裝備好壞不再決定一切）。
// 寵物攻擊不給破防值（寵物照舊靠 #28 王破防條 +2%＝2 點、#57、#62）。
(function(){
var DW=0.06;window.BRKDW=DW;
// [角色][招式]＝破防值（100 點滿條）
var T={
 kudas:{sw:2,sw2:2,up:3,air:4,stab:6,slam:12,wind:8,chg:30,stomp:30,spin:1,assist:8},
 bard:{b1:1,b2:1,b3:1,b4:4,ba:1,ring:5,bl:18,bls:3,bs:9,bp:20,bu:2,buFin:10,assist:8},
 archer:{n:1,sn:1.5,c1:3,c2:6,c3:18,wing:25,rain:1,mist:0,fire:8,chain:4,fa:2,dr:10,au:3,auFin:12,as:2,assist:8},
 heal:{a1:1,bolt:0.5,a3:4,link:6,ph:4,phFin:14,pu:16,ctr:3,gl:4,ub:15,uboom:8,ucry:2,spirit:0.5,assist:8}};
var NAME={kudas:{sw:'J 連斬1',sw2:'J 連斬2',up:'J 挑斬',air:'空中 J 下劈',stab:'K 心臟刺擊',slam:'L 大地橫掃',wind:'L 斬風（每道）',chg:'→→ 肩撞',stomp:'↓↓ 踱地',spin:'旋轉符文追斬',assist:'援助苦達 特大斬風（每道）'},
 bard:{b1:'J 第1段',b2:'J 第2段',b3:'J 第3段',b4:'J 第4段 調音敲擊',ba:'空中 J 音符',ring:'K 三連音（每圈）',bl:'L 旋律衝擊',bls:'L 旋音射擊',bs:'→→ 跪地滑行（每段）',bp:'↓↓ 跪地彈奏',bu:'K+L 交響曲（每段）',buFin:'K+L 交響曲 終結',assist:'援助苦達 特大斬風（每道）'},
 archer:{n:'J 射擊',sn:'狙擊模式 J',c1:'蓄力 1 段',c2:'蓄力 2 段',c3:'蓄滿 尋心箭',wing:'K 翼矛',rain:'↓K 箭雨（每波）',mist:'箭雨霧氣',fire:'L 烈焰箭 爆炸',chain:'L 烈焰箭 連鎖',fa:'↓L 後翻扇射（每支）',dr:'狙擊 龍矢',au:'J+K 穿天龍矢（每段）',auFin:'J+K 穿天龍矢 終結',as:'援助兔子 箭',assist:'援助苦達 特大斬風（每道）'},
 heal:{a1:'J 刺擊／第1段',bolt:'J 光彈',a3:'J 第3段 光掌',link:'K 生命連結 甩鏈',ph:'L 幻痛（每彈）',phFin:'L 幻痛 最後爆炸',pu:'↓K 生命脈動 荊棘',ctr:'↓L 防護 反擊',gl:'K+L 召喚輝光 結晶',ub:'J+K 天使之翼 光爆',uboom:'天使之翼 光柱爆',ucry:'天使之翼 光點',spirit:'光靈追打',assist:'援助苦達 特大斬風（每道）'}};
function stk(){return (new Error().stack||'')}
function near(a,b){return Math.abs(a-b)<0.02}
function poolName(mv){try{var K=(typeof POOLKEY!=='undefined'&&POOLKEY[mv])||[mv];var k0=K[0];for(var k in POOL){if(k!==k0&&k!==K[1]&&POOL[k]===POOL[k0])return k}}catch(e){}return ''}
// 這一下是哪一招
function which(m,mv){var H=HEROK,P=S0.P,a=P&&P.act,at=a&&a.type,st=stk(),pn=poolName(mv),mul=(typeof B22!=='undefined'?B22.mul:1);
  if(pn==='kwind')return 'assist';
  if(H==='kudas'){if(mv==='sw'&&st.indexOf('m2Spin')>=0)return 'spin';return T.kudas[mv]!=null?mv:null}
  if(H==='bard'){
    if(st.indexOf('bUltStep')>=0)return mv==='wind'?'buFin':'bu';
    if(st.indexOf('bKneelImpact')>=0)return 'bp';
    if(st.indexOf('bNotesStep')>=0)return pn==='chg'?'ring':pn==='slam'?'bls':'ba';
    if(mv==='wind')return 'bl';
    if(at==='bs')return 'bs';
    if(at&&T.bard[at]!=null)return at;return 'b1'}
  if(H==='archer'){
    if(st.indexOf('arUltStep')>=0)return mv==='wind'?'auFin':'au';
    if(st.indexOf('arZonesStep')>=0){if(mv==='up')return 'wing';return near(mul,AR.rain.mul)?'rain':'mist'}
    if(st.indexOf('arFireBoom')>=0)return near(mul,AR.fire.mul)?'fire':'chain';
    if(pn==='slam'&&typeof A27!=='undefined'&&A27.dr)return 'dr';
    if(pn==='chg'){if(mv==='slam')return 'c3';if(near(mul,AR.chg.mul[1]*0.5))return 'c2';if(near(mul,AR.chg.mul[0]*0.5))return 'c1';return 'fa'}
    if(at==='as')return 'sn';return 'n'}
  if(H==='heal'){var v=POOL.n&&POOL.n[0];
    if(st.indexOf('hlUltStep')>=0)return v>=8000?'ub':v>=4000?'uboom':'ucry';
    if(st.indexOf('hlGlStep')>=0)return 'gl';
    if(st.indexOf('hlPuFire')>=0)return 'pu';
    if(st.indexOf('hlPhStep')>=0)return v>=6000?'phFin':'ph';
    if(st.indexOf('hlLinkTo')>=0)return 'link';
    if(st.indexOf('hlBoltsStep')>=0)return 'bolt';
    if(st.indexOf('hlAtkHit')>=0)return (a&&a.k===2)?'a3':'a1';
    if(st.indexOf('hlShield')>=0||st.indexOf('hlAttacker')>=0||(HL.pr&&v===HL.pr.ctr))return 'ctr';
    return 'spirit'}
  return null}
var LOG=[];window.__brk={T:T,NAME:NAME,DW:DW,log:LOG,which:which};
var o=window.hitMob;
window.hitMob=function(m,mv,ctx){var s=S0,b=s&&s.boss,on=false,k=null,pun=false;
  try{on=mv!=='pet'&&m&&m.kind==='boss'&&b&&b.m===m&&b.w3==='sc'&&typeof b.brk==='number'&&s.t>=(b.stagU||0)&&!m.dying;
    if(on){k=which(m,mv);pun=!!(b.atk&&b.atk.pun&&s.t>=b.atk.pun)}}catch(e){on=false}
  var r=o.apply(this,arguments);
  try{if(on&&k&&r>0){var bp=(T[HEROK]||{})[k]||0;if(bp>0){var sc=(W3B.sc.brkK)/(b.brkK||W3B.sc.brkK);var d=bp/100*sc*(pun?2:1);b.brk-=d;
      LOG.push({t:+s.t.toFixed(2),h:HEROK,k:k,bp:bp,pun:pun,brk:+b.brk.toFixed(3)});if(LOG.length>200)LOG.shift();
      if(b.brk<=0){b.brk=0;b.stagU=0}}}   // stagU=0：讓 m28 下一格照原本流程觸發「破防！」暈 3 秒（不會被「暈完補滿」那行吃掉）
  }catch(e){}
  return r};
})();
