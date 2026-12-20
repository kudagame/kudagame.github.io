// 線下測試包專用（PACK ONLY）第四版：站位與互動按鍵
// 根因：
//  1) 女神祭壇（shrine）的貓商人／搗蛋鬼生成點寫死在 x=1010（m21NpcSpot），女神像在 x=980、y=560，NPC 的 y 又是走道正中間 562 → NPC 直接站在神像台座上。
//  2) 寵物（西施或同行寵物）永遠跟在主角背後 118px、同一條 y（+24），主角走到神像前祈禱時，寵物也擠在台座前；前方（靠鏡頭那排）一直空著。
//  3) 祈禱（game.js stepWaves）跟 NPC 對話（m2.js m2Step）都用同一個 IN.use()（E／F），同一格兩個都判定 → 一按 E 同時開商店又開始祈禱；兩個提示框也會同時畫出來疊在一起。
// 修法：
//  - NPC 生成點：祭壇改到神像左前方的前排（x=神像−340、y=前排），其他關也一律站前排、避開礦坑口與神像。
//  - 寵物站位：沒有戰鬥時（畫面內沒有活著的怪），主角在神像／NPC／礦坑口附近 → 寵物改站主角斜後方的前排，不擋互動物件；戰鬥中照舊跟隨。
//  - 互動焦點：同一時間只認「離主角最近」的那一個互動物件；E 只觸發它，提示也只畫它，另一個要走近才會換焦點。
//  - 肩撞是「→→ 連按」、踱地是「↓↓ 連按」，不是 E；戰鬥鍵不會吃掉祈禱／對話。
(function(){
'use strict';
function S(){return (typeof S0!=='undefined'&&S0&&S0.P)?S0:null}
function frontY(){return Math.min(616,(typeof YMAX!=='undefined'?YMAX:604)+10)}
// ---------- 1) NPC 生成點 ----------
if(typeof window.m21NpcSpot==='function'){var sp0=window.m21NpcSpot;window.m21NpcSpot=function(n){var r=sp0.apply(this,arguments);
  try{var s=S(),P=s.P,fy=Math.max(YMIN,(typeof YMAX!=='undefined'?YMAX:604)-6);
    if(n==='shrine')return [P.x<640?STATUE.x-340:STATUE.x-700,fy];
    var x=r[0];if(n==='canyon'&&x>CAVE.x0-200&&x<CAVE.x1+160)x=CAVE.x0-220;return [x,fy]}catch(e){}return r}}
// ---------- 互動焦點 ----------
function cands(){var s=S();if(!s||s.trans||s.ritual)return [];var P=s.P,a=[];
  try{if(s.stage==='shrine'&&s.statueOn&&nearStatue())a.push({k:'statue',d:Math.hypot((P.x-STATUE.x)/210,(P.y-STATUE.y-20)/80)})}catch(e){}
  try{var n=s.npc;if(n&&!P.dead&&Math.abs(P.x-n.x)<130&&Math.abs(P.y-n.y)<90)a.push({k:'npc',d:Math.hypot((P.x-n.x)/130,(P.y-n.y)/90)})}catch(e){}
  try{if(s.stage==='canyon'&&s.caveOn&&nearCave())a.push({k:'cave',d:Math.abs(P.x-(CAVE.x0+CAVE.x1)/2)/((CAVE.x1-CAVE.x0)/2+1)})}catch(e){}
  return a.sort(function(x,y){return x.d-y.d})}
var FOCUS=null;
function focus(){var a=cands();FOCUS=a.length?a[0].k:null;return a}
var BLOCK=false;
if(typeof IN!=='undefined'&&IN&&typeof IN.use==='function'){var use0=IN.use;IN.use=function(){return BLOCK?false:use0.apply(this,arguments)}}
// 有兩個以上互動物件同時在範圍內 → 只有焦點那一個收得到 E
function only(keep,fn,self,args){var a=focus();BLOCK=a.length>1&&FOCUS!==null&&keep.indexOf(FOCUS)<0;try{return fn.apply(self,args)}finally{BLOCK=false}}
if(typeof window.stepWaves==='function'){var sw0=window.stepWaves;window.stepWaves=function(){return only(['statue','cave'],sw0,this,arguments)}}
if(typeof window.m2Step==='function'){var ms0=window.m2Step;window.m2Step=function(){var r=only(['npc'],ms0,this,arguments);
  try{var s=S();if(s&&s.npc&&s.npc.near&&FOCUS&&FOCUS!=='npc'&&cands().length>1)s.npc.near=false}catch(e){}return r}}
// 提示框：焦點不是神像時，不畫祈禱提示（statueOn 只在 drawHUD 期間暫時關掉；神像光暈在 drawWorld，不受影響）
if(typeof window.drawHUD==='function'){var hd0=window.drawHUD;window.drawHUD=function(){var s=S(),off=false;
  try{if(s&&s.stage==='shrine'&&s.statueOn){var a=cands();if(a.length>1&&a[0].k!=='statue'){off=true;s.statueOn=false}}}catch(e){}
  try{return hd0.apply(this,arguments)}finally{if(off)s.statueOn=true}}}
// ---------- 2) 寵物站位 ----------
function calm(s){var P=s.P;return !(s.mobs||[]).some(function(m){return !m.gone&&!m.dying&&Math.abs(m.x-P.x)<760})}
function busyNear(s){var P=s.P;
  if(s.stage==='shrine'&&Math.abs(P.x-STATUE.x)<330)return true;
  if(s.npc&&Math.abs(P.x-s.npc.x)<260)return true;
  if(s.stage==='canyon'&&s.caveOn&&P.x>CAVE.x0-260)return true;
  return false}
function anchor(s){var P=s.P,f=P.face||1,fy=frontY(),ax=P.x-150*f;
  // 不站在神像台座、NPC 身上
  try{if(s.stage==='shrine'&&Math.abs(ax-STATUE.x)<150)ax=STATUE.x+(ax<STATUE.x?-170:170)}catch(e){}
  if(s.npc&&Math.abs(ax-s.npc.x)<110)ax=s.npc.x+(ax<s.npc.x?-130:130);
  ax=Math.max(40,Math.min(WW-40,ax));return [ax,fy]}
if(typeof window.stepPet==='function'){var pt0=window.stepPet;window.stepPet=function(dt){var s=S(),sv=null;
  try{if(s&&!s.P.dead&&calm(s)&&busyNear(s)){var a=anchor(s),P=s.P;sv=[P.x,P.y];P.x=a[0]+118*(P.face||1);P.y=a[1]-24;s.__stand=1}else if(s)s.__stand=0}catch(e){sv=null}
  try{return pt0.apply(this,arguments)}finally{if(sv){s.P.x=sv[0];s.P.y=sv[1]}}}}
window.__stand={focus:function(){focus();return FOCUS},cands:cands};
})();
