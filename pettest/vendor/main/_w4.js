// ===== W4：重新上架（2026-12-17）=====
// 1) 可玩角色「夾夾（治癒師）」不開放：選角只剩 苦達斯／尋歡作樂／三杯兔子，援助也不會出現她。
// 2) 舊存檔最少處理（使用者 12/17：「就存著檔 但不能用」）：夾夾的資料原封不動收在 SAVE.w4Heal（等級、背包、裝備、進度都不改），
//    共用倉庫／其他角色背包裡只有她能用的短杖、朝聖者套裝原樣收進 SAVE.w4HealHold（不賣、不換金幣），遊戲裡不顯示、不能用。
//    目前選夾夾的存檔 → 開啟時換成苦達斯（苦達斯原本的進度照舊）。不搬等級、不搬裝備、不給金幣。
//    以後要恢復：把 SAVE.w4Heal 放回 SAVE.chars.heal、SAVE.w4HealHold 放回倉庫即可。
(function(){
'use strict';
var HK='heal';
function onlyHeal(it){return !!it&&((it.t==='w'&&(it.wc===HK||it.wcX===HK))||it.set==='pil')}
function retire(S){
  if(!S||typeof S!=='object')return S;
  if(!S.chars||typeof S.chars!=='object')S.chars={};
  var H=null,cur=false;
  if(S.hero===HK){cur=true;H={};for(var i=0;i<PERK.length;i++)H[PERK[i]]=S[PERK[i]];
    var nx=S.chars.kudas||m22Blank(S,'kudas');for(var j=0;j<PERK.length;j++)S[PERK[j]]=nx[PERK[j]];delete S.chars.kudas;S.hero='kudas';
    try{HEROK='kudas';m22ApplyHero()}catch(e){}}
  else if(S.chars[HK])H=S.chars[HK];
  delete S.chars[HK];delete S.heroH;delete S.healX;
  // 第一次：原樣封存；之後每次載入遊戲本體會重建一個空白夾夾 → 丟掉空白的，封存的不動
  if(H&&!S.w4Heal){H.wasCurrent=cur;S.w4Heal=H}
  if(S.ast&&typeof S.ast==='object'){delete S.ast[HK];for(var k in S.ast)if(S.ast[k]===HK)S.ast[k]=(typeof AST_DEF!=='undefined'&&AST_DEF[k]&&AST_DEF[k]!==HK)?AST_DEF[k]:(k==='kudas'?'bard':'kudas')}
  var hold=function(L){if(!Array.isArray(L))return L;var out=[];for(var q=0;q<L.length;q++){var it=L[q];if(onlyHeal(it))(S.w4HealHold=S.w4HealHold||[]).push(it);else out.push(it)}return out};
  S.wh=hold(Array.isArray(S.wh)?S.wh:[]);
  var heroes=[S];for(var ck in S.chars)heroes.push(S.chars[ck]);
  for(var h=0;h<heroes.length;h++){var c=heroes[h];if(c&&Array.isArray(c.inv)){var before=c.inv.length;c.inv=hold(c.inv);
      if(c.inv.length!==before&&c.eq){var ids={};c.inv.forEach(function(x){ids[x.id]=1});for(var sl in c.eq)if(c.eq[sl]&&!ids[c.eq[sl]])c.eq[sl]=0}}}
  delete S.w4Note;S.w4={v:2};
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
// T-106：朝聖者套裝已移除；若本檔在 m29 之後才把夾夾封存資料搬進 w4HealHold，這裡再清一次套裝標記
try{if(typeof SAVE!=='undefined'&&SAVE&&typeof window.__pilStrip==='function')window.__pilStrip(SAVE)}catch(e){}
})();
