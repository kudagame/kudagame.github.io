// 線下測試包專用（PACK ONLY）fd1：首次發現加成
// 規則：每個領域 × 每個階級（只套用夢幻 ★5、傳說 ★6）。該領域還沒拿過「這一階的任何一件」時，
// 該階權重 ×3 再重新歸一化；拿到第一件後恢復。轉蛋最高 ★4，不套用。品階提升／轉蛋不會清掉關卡加成。
// 王的夢幻 35／傳說 100 保底次數不受影響；保底強迫掉落仍走原本路徑，撿到後該關該階加成關閉。
// 事件（隱藏關、暮色刺蠍、隱藏麵包）不套用。不寫雲端／線上 m2save。
(function(){
'use strict';
var MUL=3;
var TIERS=[5,6];
var STAGES=['canyon','s2','mine','spider','crystal','peaca','peacaf2','peacaf3','tabar','money'];

function fs(S){
  if(!S)return null;
  if(!S.firstSeen||typeof S.firstSeen!=='object'||Array.isArray(S.firstSeen))S.firstSeen={};
  return S.firstSeen;
}
function init(S){
  if(!S)return;
  var F=fs(S);
  if(F._v===1)return;
  var inv=S.inv||[], has5=0, has6=0, i, it, st, k;
  for(i=0;i<inv.length;i++){it=inv[i];if(!it)continue;if(it.r===5)has5=1;if(it.r===6)has6=1;}
  if(has5||has6){
    for(i=0;i<STAGES.length;i++){
      k='main:'+STAGES[i];
      F[k]=F[k]||{};
      if(has5)F[k]['5']=1;
      if(has6)F[k]['6']=1;
    }
  }
  F._v=1;
}
function domain(){
  try{
    if(typeof STGD==='function'){
      var g=STGD();
      if(g&&g.id)return 'main:'+g.id;
    }
  }catch(e){}
  return null;
}
function seen(dom,tier){
  try{
    if(!dom||typeof SAVE==='undefined'||!SAVE)return false;
    var F=SAVE.firstSeen,o;
    if(!F)return false;
    o=F[dom];
    return !!(o&&o[String(tier)]);
  }catch(e){return false;}
}
function mark(dom,tier){
  try{
    if(!dom||(tier!==5&&tier!==6)||typeof SAVE==='undefined'||!SAVE)return;
    init(SAVE);
    var F=fs(SAVE);
    F[dom]=F[dom]||{};
    F[dom][String(tier)]=1;
  }catch(e){}
}
function boostWeights(ws,dom){
  if(!ws||!dom)return ws;
  var out=new Array(ws.length),i,r,w,chg=0;
  for(i=0;i<ws.length;i++){
    r=ws[i][0];w=ws[i][1];
    if((r===5||r===6)&&w>0&&!seen(dom,r)){w=w*MUL;chg=1;}
    out[i]=[r,w];
  }
  return chg?out:ws;
}

if(typeof window.rollRar==='function'){
  window.rollRar=(function(o){return function(minR){
    if(minR==null)minR=0;
    // 保底強迫掉落：完全走原本路徑，不改權重、不改計數
    if(typeof M24!=='undefined'&&M24&&M24.force!=null)return o.apply(this,arguments);
    if(typeof rarWeights!=='function'||typeof DIF!=='function')return o.apply(this,arguments);
    var ws=boostWeights(rarWeights(DIF(),minR),domain());
    var tot=0,i,r;
    for(i=0;i<ws.length;i++)tot+=ws[i][1];
    r=Math.random()*tot;
    for(i=0;i<ws.length;i++){if((r-=ws[i][1])<0)return ws[i][0];}
    return minR;
  };})(window.rollRar);
}

if(typeof window.m2GotGear==='function'){
  window.m2GotGear=(function(o){return function(it){
    var r=o.apply(this,arguments);
    try{
      if(it&&(it.r===5||it.r===6)){
        var d=domain();
        if(d){mark(d,it.r);if(typeof m2Save==='function')m2Save();}
      }
    }catch(e){}
    return r;
  };})(window.m2GotGear);
}

if(typeof window.m21Migrate==='function'){
  window.m21Migrate=(function(o){return function(S){
    var r=o.apply(this,arguments);
    try{init(S||(typeof SAVE!=='undefined'?SAVE:null));}catch(e){}
    return r;
  };})(window.m21Migrate);
}
try{if(typeof SAVE!=='undefined'&&SAVE)init(SAVE);}catch(e){}

window.__firstDisc={
  init:init, domain:domain, seen:seen, mark:mark, boost:boostWeights,
  tiers:TIERS, stages:STAGES, mul:MUL
};
})();
