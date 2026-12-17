// ===== W4：重新上架（2026-12-17）=====
// 1) 可玩角色「夾夾（治癒師）」退出：選角只剩 苦達斯／尋歡作樂／三杯兔子，援助也不會出現她。
// 2) 舊存檔自動轉移（只做一次，原資料完整封存在 SAVE.w4Heal，不刪）：
//    - 目前角色是夾夾 → 換成苦達斯（苦達斯原本的進度保留）。
//    - 夾夾等級比苦達斯高 → 苦達斯用夾夾的等級／經驗；關卡通關紀錄、難度選擇合併（取較高）。
//    - 夾夾身上其他角色也能用的裝備 → 放進共用倉庫（滿了放苦達斯背包），再放不下的才換金幣。
//    - 只有夾夾能用的短杖、專武、朝聖者套裝 → 依原本的賣價換成金幣。
//    - 變身藥水數量加給苦達斯。援助設定指向夾夾的改回預設。
// 3) 第一次載入轉移後，在選角畫面顯示一次說明。
(function(){
'use strict';
var HK='heal';
function gp(it){try{return Math.max(0,sellPrice(it)|0)}catch(e){return 0}}
function onlyHeal(it){return !!it&&((it.t==='w'&&(it.wc===HK||it.wcX===HK))||it.set==='pil')}
function clone(o){return JSON.parse(JSON.stringify(o))}
function merge(dst,src){if(!src||typeof src!=='object')return;for(var k in src){var a=dst[k],b=src[k];
  if(typeof b==='number'&&(typeof a!=='number'||b>a))dst[k]=b;else if(a===undefined||a===null||a===false||a===0)dst[k]=b}}
function retire(S){
  if(!S||typeof S!=='object')return S;
  var H=null,cur=false;
  if(!S.chars||typeof S.chars!=='object')S.chars={};
  if(S.hero===HK){cur=true;H={};for(var i=0;i<PERK.length;i++)H[PERK[i]]=S[PERK[i]];
    var nx=S.chars.kudas||m22Blank(S,'kudas');for(var j=0;j<PERK.length;j++)S[PERK[j]]=nx[PERK[j]];delete S.chars.kudas;S.hero='kudas';
    try{HEROK='kudas';m22ApplyHero()}catch(e){}}
  else if(S.chars[HK]){H=S.chars[HK]}
  delete S.chars[HK];delete S.heroH;delete S.healX;delete S.seenHl;
  if(S.ast&&typeof S.ast==='object'){delete S.ast[HK];for(var k in S.ast)if(S.ast[k]===HK)S.ast[k]=(typeof AST_DEF!=='undefined'&&AST_DEF[k]&&AST_DEF[k]!==HK)?AST_DEF[k]:(k==='kudas'?'bard':'kudas')}
  var gold=0,moved=0,note=null,keepIt=function(it){(S.w4HealItems=S.w4HealItems||[]).push(clone(it))};
  // 共用倉庫或別的角色身上若有夾夾專用道具（舊版停車的短杖、朝聖者套裝），依賣價換成金幣
  var strip=function(L){if(!Array.isArray(L))return L;var out=[];for(var q=0;q<L.length;q++){var it=L[q];if(onlyHeal(it)){gold+=gp(it);keepIt(it)}else out.push(it)}return out};
  S.wh=strip(Array.isArray(S.wh)?S.wh:[]);
  var heroes=[S];for(var ck in S.chars)heroes.push(S.chars[ck]);
  for(var h=0;h<heroes.length;h++){var c=heroes[h];if(c&&Array.isArray(c.inv)){var before=c.inv.length;c.inv=strip(c.inv);
      if(c.inv.length!==before&&c.eq){var ids={};c.inv.forEach(function(x){ids[x.id]=1});for(var sl in c.eq)if(c.eq[sl]&&!ids[c.eq[sl]])c.eq[sl]=0}}}
  // 第一次轉移：夾夾有玩過（Lv.2 以上、有通關、或正在用她）才把進度與裝備轉給苦達斯；沒玩過的空白角色只封存
  // 之後每次載入，遊戲本體會重建一個空白夾夾 → 直接丟掉，不再轉移
  if(H&&!S.w4){
    var arc=clone(H);arc.at=Date.now();arc.wasCurrent=cur;S.w4Heal=arc;
    var played=cur||(H.lv|0)>1||Object.keys((H.clear&&typeof H.clear==='object')?H.clear:{}).length>0;
    if(played){
      var K=(S.hero==='kudas')?S:(S.chars.kudas||(S.chars.kudas=m22Blank(S,'kudas')));
      var lvUp=false;
      if((H.lv|0)>(K.lv|0)){K.lv=H.lv;K.exp=H.exp|0;lvUp=true}
      K.clear=K.clear&&typeof K.clear==='object'&&!Array.isArray(K.clear)?K.clear:{};merge(K.clear,H.clear);
      K.dsel=K.dsel&&typeof K.dsel==='object'&&!Array.isArray(K.dsel)?K.dsel:{};merge(K.dsel,H.dsel);
      K.pots=(K.pots|0)+(H.pots|0);K.pots2=(K.pots2|0)+(H.pots2|0);
      var inv=Array.isArray(H.inv)?H.inv:[];
      for(var m=0;m<inv.length;m++){var it=inv[m];if(!it)continue;
        if(onlyHeal(it)||it.t==='w'){gold+=gp(it);keepIt(it);continue}   // 夾夾背包裡的武器都是短杖
        if(S.wh.length<WH_MAX){S.wh.push(it);moved++}else if(Array.isArray(K.inv)&&K.inv.length<BAG_MAX){K.inv.push(it);moved++}else{gold+=gp(it);keepIt(it)}}
      note={cur:cur,lv:lvUp?(H.lv|0):0,moved:moved}}}
  if(gold>0){S.gold=(S.gold|0)+gold}
  if(note||gold>0){note=note||{cur:false,lv:0,moved:0};note.gold=(note.gold|0)+gold;S.w4Note=note}
  S.w4={v:1};
  return S}
window.__w4={retire:retire};
// 存檔讀取（本機、雲端、匯入）都會經過 m21Migrate：包在最外層，舊版停車格式先由 m29 還原再轉移
window.m21Migrate=(function(o){return function(S){var r=o.apply(this,arguments);try{retire(S)}catch(e){try{console.warn('w4 retire',e)}catch(x){}}return r}})(window.m21Migrate);
// 選角只剩三位；就算有人從網址或舊程式叫到夾夾，也一律換成苦達斯
try{for(var i=CHS.ks.length-1;i>=0;i--)if(CHS.ks[i]===HK)CHS.ks.splice(i,1)}catch(e){}
if(typeof window.m22Pick==='function')window.m22Pick=(function(o){return function(k){return o.call(this,k===HK?'kudas':k)}})(window.m22Pick);
if(typeof window.m22Switch==='function')window.m22Switch=(function(o){return function(k){return o.call(this,k===HK?'kudas':k)}})(window.m22Switch);
// 已經在記憶體裡的存檔（先載入、後才載本檔的情況）也轉一次
try{if(typeof SAVE!=='undefined'&&SAVE&&!SAVE.w4){retire(SAVE);if(typeof m2Save==='function')m2Save()}}catch(e){}
// 一次性說明
var NT=null;
function noteText(n){var a=[];a.push(n.cur?'夾夾已離開冒險隊伍，你的角色換成苦達斯':'夾夾已離開冒險隊伍');
  var b=[];if(n.lv)b.push('等級 Lv.'+n.lv);b.push('通關紀錄');if(n.moved)b.push(n.moved+' 件裝備（放在共用倉庫）');
  var l2=b.join('、')+' 已轉給苦達斯';var l3=n.gold>0?'她專用的短杖與套裝換成金幣 +'+n.gold.toLocaleString('en-US'):'';return [a[0],l2,l3]}
window.drawChsel3=(function(o){return function(){var r=o.apply(this,arguments);try{
  if(typeof SAVE!=='undefined'&&SAVE&&SAVE.w4Note){if(!NT)NT=performance.now();var age=(performance.now()-NT)/1000,L=noteText(SAVE.w4Note);
    var al=age<9?1:Math.max(0,1-(age-9));X.save();X.globalAlpha=al;rrect(250,630,1030,716,12,'rgb(24,14,8)','rgb(255,226,140)',3);
    T(L[0],640,648,FS(18),[255,236,190],2,[0,0,0],'mm');T(L[1],640,673,FN(15),[235,230,220],2,[0,0,0],'mm');if(L[2])T(L[2],640,697,FN(15),[255,226,120],2,[0,0,0],'mm');X.restore();
    if(age>10){delete SAVE.w4Note;NT=null;try{m2Save()}catch(e){}}}}catch(e){}return r}})(window.drawChsel3);
})();
