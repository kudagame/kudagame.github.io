/* _lmj.js（m9／rec10，2026-11-27）：塔巴勒塔斯（第九關）獎勵先接入
   1) 套裝「煉魔機心」b 黑煉符殼甲／p 齒輪導管腿甲／s 沉雷踏靴／n 賢者藍晶爐心（四位英雄都能穿）
      b：受擊 12% 完全無傷＋黑紫煉金陣（內建冷卻 1 秒；紅圈大招也算）
      p：移速 +6%；連續移動 2 秒後，下一次命中附帶「煉金爆裂」（攻擊力 60%、半徑 70px、可暴擊、冷卻 3 秒）
      s：每走 260px 踩出小雷擊（攻擊力 45%、半徑 90px、可暴擊、小怪硬直 0.2 秒）
      n：命中累積煉金能量（上限 100；普攻 +2、技能 +4；每秒最多 +5）；未滿 4 件時，滿了放「藍晶脈衝」（攻擊力 120% 範圍）並歸零
      2 件：攻擊 +4%（傷害 ×1.04）、受到傷害 −3%
      4 件「風暴之心」：能量滿自動發動、取代藍晶脈衝；6 秒內攻速 +25%、命中追加連鎖雷（攻擊力 35%、3 個目標、每 0.25 秒最多一次）；結束歸零
   2) 專武 SP26 煉魔符機大劍（苦達斯）／SP27 藍晶煉爐杖（夾夾）／SP28 雷弦煉魔琴（詩人）／SP29 金石符導弓（三杯兔子）
   所有追加傷害都走 hitMob（吃角色數值、每一下各自判定暴擊）。「攻擊力 N%」＝該英雄自己普攻每一下的平均底數 × N%（rec11 起；苦達斯 POOL.n、詩人 POOL.n×調音倍率、三杯兔子 POOL.n×普射倍率、夾夾 HL.atk），暴擊倍率也用英雄自己的。風暴之心連鎖雷：夾夾內建冷卻 0.4 秒（其他人 0.25 秒；rec13 起）。
   掉落：第九關還沒做 → 暫時接在第八關最終王 大巫妖（pf3_lich）：低機率掉 1 件套裝（優先沒有的）。專武暫不掉落（等第九關）。 */
(function(){'use strict';
var FXM={"shield":{"w":120,"h":170,"n":4,"ax":60,"ay":162},"circle":{"w":140,"h":90,"n":4,"ax":70,"ay":66},"burst":{"w":160,"h":124,"n":5,"ax":80,"ay":62},"ring":{"w":200,"h":130,"n":4,"ax":100,"ay":98},"pulse":{"w":320,"h":170,"n":4,"ax":160,"ay":130},"storm":{"w":150,"h":230,"n":4,"ax":75,"ay":214},"slash":{"w":130,"h":120,"n":3,"ax":40,"ay":60},"pool":{"w":160,"h":60,"n":3,"ax":80,"ay":34},"seal":{"w":44,"h":44,"n":2,"ax":22,"ay":22},"sealx":{"w":120,"h":100,"n":4,"ax":60,"ay":52}};
var ATK0=2560,CRITM=1.87;   // 後備值（讀不到英雄表時才用）
// 每位英雄自己的普攻基準（每一下的平均底數）與暴擊倍率：追加傷害「攻擊力 N%」＝這個底數 × N%
var BASE={};
function avg(a){var t=0;for(var i=0;i<a.length;i++)t+=a[i];return a.length?t/a.length:0}
function calcBase(h){var n=avg(POOL0.n),cm=avg(POOL0.c)/n,v=n;
  try{if(h==='bard'&&typeof BCH!=='undefined'){var ks=['b1','b2','b3','b4'],m=[];for(var i=0;i<ks.length;i++)if(BCH[ks[i]])m.push(BCH[ks[i]].mul||1);v=n*avg(m)}
    else if(h==='archer'&&typeof AR!=='undefined'&&AR.shot){v=n*(AR.shot.mul||1)}
    else if(h==='heal'&&typeof HL!=='undefined'&&HL.atk){var hv=[];for(var j=0;j<HL.atk.length;j++){var D=HL.atk[j];for(var q=0;q<(D.n||1);q++)hv.push(D.v)}v=avg(hv);cm=HL.crit||cm}}catch(e){warn(e)}
  if(!(v>0)){v=ATK0;cm=CRITM}return BASE[h]={v:v,cm:cm}}
function base(){var h=hk()||'kudas';return BASE[h]||calcBase(h)}
var POOL0={n:POOL.n.slice(),c:POOL.c.slice()};
var C={bProc:0.12,bICD:1,pMs:0.06,pNeed:2,pPct:0.60,pR:70,pCD:3,sStep:260,sPct:0.45,sR:90,sStag:0.2,eMax:100,eN:2,eSk:4,eRate:5,pulsePct:1.20,pulseR:150,
  set2Atk:0.04,set2Def:0.03,stDur:6,stAspd:0.25,chPct:0.35,chN:3,chGap:0.25,chGapH:0.4,chR:300,
  w26N:4,w26Pct:1.80,w26Spd:1000,w26Life:0.45,part:0.15,w27Dur:3,w27Heal:0.02,w27Def:0.08,w27R:70,w28P:0.20,w28Pct:0.30,w28N:3,w29Pct:0.50,w29R:70,w29Delay:1};
var L={in:0,q:[],fx:[],bolts:[],e:0,tok:C.eRate,stU:-9,stT0:-9,bU:-9,mvT:0,arm:false,pU:-9,walk:0,lx:null,ly:null,w26:0,pools:[],seals:[],waves:[],log:[],err:0};

function warn(e){if(L.err++<5)console.warn('[lmj]',e)}
function S(){return typeof S0!=='undefined'?S0:null}
function hk(){try{return HEROK}catch(e){return null}}
// ---------------- 裝備：套裝、專武 ----------------
var PARTS={b:'黑煉符殼甲',p:'齒輪導管腿甲',s:'沉雷踏靴',n:'賢者藍晶爐心'};
var PTX={b:'受擊時 12% 機率完全無傷，閃一下黑紫煉金陣（內建冷卻 1 秒；紅圈大招也算）',
  p:'移動速度 +6%。連續移動 2 秒後，下一次命中附帶「煉金爆裂」：攻擊力 60%、半徑 70px，可暴擊（冷卻 3 秒）',
  s:'每走 260px 自動踩出一圈小雷擊：攻擊力 45%、半徑 90px，可暴擊，小怪硬直 0.2 秒',
  n:'命中累積煉金能量（上限 100）：普攻 +2、技能 +4，每秒最多 +5。未滿 4 件時，滿了放「藍晶脈衝」（攻擊力 120% 範圍傷害）後歸零'};
if(typeof GSET!=='undefined'){
  GSET.lmj={n:'煉魔機心',parts:PARTS,bon:[[2,'煉魔共鳴','攻擊 +4%、受到傷害 −3%'],[4,'風暴之心','爐心能量滿自動發動（取代藍晶脈衝）：6 秒內攻擊速度 +25%，命中追加連鎖雷擊（攻擊力 35%、3 個目標、每 0.25 秒最多一次），結束後能量歸零']]};
  Object.defineProperty(GSET.lmj,'hero',{get:function(){return hk()},enumerable:true});   // 四位英雄都算「自己的」套裝
}
window.itemLines=(function(o){return function(it){var out=o(it);try{if(it&&it.set==='lmj'&&PTX[it.t])out.splice(1,0,['部件效果',PTX[it.t],[150,215,255]])}catch(e){}return out}})(window.itemLines);
Object.assign(SPW,{
 SP26:{n:'煉魔符機大劍',c:'k',r:6,st:[],src:'lmj',d:0,a:'煉金裂斬',tx:'重擊、斬風每命中 4 次，放一道「煉金裂斬」直線波（攻擊力 180%，穿透）。對王的部位傷害 +15%。塔巴勒塔斯掉落（第九關）'},
 SP27:{n:'藍晶煉爐杖',c:'h',r:6,st:[],src:'lmj',d:0,a:'藍液池',tx:'溢出的治療凝成藍液池，持續 3 秒：站在池裡每秒回復 2% HP、受到傷害 −8%。塔巴勒塔斯掉落（第九關）'},
 SP28:{n:'雷弦煉魔琴',c:'b',r:6,st:[],src:'lmj',d:0,a:'雷弦',tx:'節奏命中時 20% 機率放連鎖雷（攻擊力 30%、跳 3 個目標）；節奏滿 5 或調音第 4 擊必定觸發。塔巴勒塔斯掉落（第九關）'},
 SP29:{n:'金石符導弓',c:'a',r:6,st:[],src:'lmj',d:0,a:'金石符印',tx:'蓄力箭穿透命中後留下金石符印，1 秒後爆炸（攻擊力 50%、半徑 70px）。對王的部位傷害 +15%。塔巴勒塔斯掉落（第九關）'}});
window.m2Assets=(function(o){return function(){return o().concat(Object.keys(FXM).map(function(k){return 'lmj_fx_'+k}))}})(window.m2Assets);
function cnt(){var n=0,h={};try{for(var i=0;i<SLOTS.length;i++){var sl=SLOTS[i][0],it=eqItem(sl);if(it&&it.set==='lmj'){n++;h[it.t]=1}}}catch(e){}return {n:n,h:h}}
var EQ={n:0,h:{}};
function has(t){return !!EQ.h[t]}
function spOn(id){try{return GS.sp===id}catch(e){return false}}
function stormOn(){var s=S();return !!s&&s.t<L.stU}
function syncAspd(){try{var want=stormOn()?C.stAspd:0;if((GS.__lmjA||0)!==want){GS.aspd=(GS.aspd||0)-(GS.__lmjA||0)+want;GS.__lmjA=want}}catch(e){}}
window.calcGS=(function(o){return function(){var r=o.apply(this,arguments);try{EQ=cnt();if(has('p'))GS.ms=(GS.ms||0)+C.pMs;GS.lmjN=EQ.n;GS.__lmjA=0;syncAspd()}catch(e){warn(e)}return r}})(window.calcGS);
// ---------------- 追加傷害（吃數值、可暴擊）----------------
function live(m){return m&&!m.gone&&!m.dying&&m.kind!=='pillar'&&m.hp>0}
function isBoss(m){try{return m.kind==='boss'||(S0.boss&&S0.boss.m===m)}catch(e){return false}}
function cy(m){return m.y-(m.h||0)-(isBoss(m)?170:60)}
function procHit(m,pct,lab,o){o=o||{};var s=S();if(!s||!live(m))return 0;var sv=[POOL.n,POOL.c],st=[m.state,m.stun,m.vx,m.vh],hs=s.hitstop,n0=s.dmg.length,B0=base(),v=Math.max(1,Math.round(B0.v*pct)),r=0;
  POOL.n=[v];POOL.c=[Math.round(v*B0.cm)];L.in++;var bm=(typeof B22!=='undefined')?B22.mul:null,ad=(typeof A27!=='undefined')?A27.dr:null;if(bm!==null)B22.mul=1;if(ad!==null)A27.dr=0;
  try{r=hitMob(m,'n',{multi:!!o.multi})}catch(e){warn(e)}finally{POOL.n=sv[0];POOL.c=sv[1];L.in--;if(bm!==null)B22.mul=bm;if(ad!==null)A27.dr=ad}
  if(!m.dying){m.state=st[0];m.stun=st[1];m.vx=st[2];m.vh=st[3]}s.hitstop=Math.max(hs,Math.min(s.hitstop,0.02));
  for(var i=n0;i<s.dmg.length;i++){var d=s.dmg[i];if(d&&d.v>0&&!d.zj&&!d.pet)d.label=(d.crit?'暴擊・':'')+lab}
  if(o.stag&&r>0&&!m.dying&&!isBoss(m)&&m.state!=='air'&&m.state!=='down'){m.state='stun';m.stun=Math.max(m.stun||0,s.t+o.stag)}
  L.log.push([+s.t.toFixed(2),lab,r]);if(L.log.length>400)L.log.shift();
  return r}
function area(x,y,rx,ry){var s=S(),out=[];for(var i=0;i<s.mobs.length;i++){var m=s.mobs[i];if(!live(m))continue;var b=isBoss(m)?60:0,dx=(m.x-x)/(rx+b),dy=(m.y-y)/(ry+b*0.4);if(dx*dx+dy*dy<=1&&(m.h||0)<200)out.push(m)}return out}
function areaHit(x,y,R,pct,lab,o){var tg=area(x,y,R,R*0.45);for(var i=0;i<tg.length;i++)procHit(tg[i],pct,lab,Object.assign({multi:tg.length>=2},o||{}));return tg.length}
function later(f){L.q.push(f)}
function fx(k,x,y,dur,o){var s=S();L.fx.push(Object.assign({k:k,x:x,y:y,t0:s.t,dur:dur,face:1},o||{}))}
// 連鎖雷：從被打的那隻開始，跳到最近的下一隻（共 n 個目標）
function chain(m0,n,pct,lab,col){var s=S(),hit=[],cur=m0,px=s.P.x,py=s.P.y-(s.P.h||0)-70;
  for(var k=0;k<n&&cur;k++){hit.push(cur);var x2=cur.x,y2=cy(cur);L.bolts.push({x1:px,y1:py,x2:x2,y2:y2,t0:s.t,col:col,seed:Math.random()*1e4});px=x2;py=y2;
    procHit(cur,pct,lab,{});var best=null,bd=C.chR;for(var i=0;i<s.mobs.length;i++){var m=s.mobs[i];if(!live(m)||hit.indexOf(m)>=0)continue;var d=Math.hypot(m.x-cur.x,(m.y-cur.y)*1.6);if(d<bd){bd=d;best=m}}cur=best}
  try{sfx('crit',0.3)}catch(e){}return hit.length}
// ---------------- 受傷：b 無傷、2 件 −3%、SP27 池內 −8% ----------------
function inPool(){var s=S();if(!s||!L.pools.length)return false;var P=s.P;for(var i=0;i<L.pools.length;i++){var p=L.pools[i];if(s.t>=p.u)continue;var dx=(P.x-p.x)/C.w27R,dy=(P.y-p.y)/(C.w27R*0.4);if(dx*dx+dy*dy<=1)return true}return false}
window.m2Hurt=(function(o){return function(v,x){var s=S();try{var P=s.P,t=s.t;
  if(has('b')&&t>=(P.invU||0)&&t>=L.bU&&v>0&&Math.random()<C.bProc){L.bU=t+C.bICD;fx('circle',P.x,P.y,0.42);fx('shield',P.x,P.y-(P.h||0),0.42,{gy:P.y+2});
    s.dmg.push({t:t,x:P.x,y:P.y-(P.h||0)-190,v:0,crit:false,label:'無傷',zj:false,pet:false,zero:true});try{proc('黑煉符殼',[126,85,152],'煉');sfx('clank',0.35)}catch(e){}
    L.log.push([+t.toFixed(2),'無傷',v]);return 0}}catch(e){warn(e)}
  var r=o.apply(this,arguments);
  try{if(r>0){var k=1;if(EQ.n>=2)k*=1-C.set2Def;if(spOn('SP27')&&hk()==='heal'&&inPool())k*=1-C.w27Def;if(k!==1)r=Math.max(1,Math.round(r*k))}}catch(e){warn(e)}return r}})(window.m2Hurt);
// ---------------- 傷害倍率：2 件 +4%、SP26／SP29 對王的部位 +15% ----------------
window.m2Dmg=(function(o){return function(v,m,mv,crit){var r=o.apply(this,arguments);if(typeof r!=='number'||mv==='pet'||!m)return r;try{var k=1;
  if(EQ.n>=2)k*=1+C.set2Atk;
  if(m.part&&((spOn('SP26')&&hk()==='kudas')||(spOn('SP29')&&hk()==='archer')))k*=1+C.part;   // 第九關王的部位（m.part）用
  if(k!==1)r=Math.round(r*k)}catch(e){}return r}})(window.m2Dmg);
// ---------------- 命中：能量、爆裂、風暴連鎖雷、專武 ----------------
function isSkill(mv){var h=hk(),s=S();if(mv!=='n')return true;if(h==='bard'){var a=s.P.act;return !(a&&/^(b[1-4]|ba)$/.test(a.type))}return false}
function gain(n){var s=S();if(!has('n')||stormOn())return;var g=Math.min(n,L.tok);if(g<=0)return;L.tok-=g;L.e=Math.min(C.eMax,L.e+g);
  if(L.e>=C.eMax)later(function(){full()})}
function full(){var s=S(),P=s.P,t=s.t;if(L.e<C.eMax)return;L.e=0;
  if(EQ.n>=4){L.stU=t+C.stDur;L.stT0=t;L.chU=-9;syncAspd();try{proc('風暴之心',[255,214,120],'雷');sfx('summon',0.45);s.callout={t0:t,txt:'風暴之心'}}catch(e){}L.log.push([+t.toFixed(2),'風暴之心',0])}
  else{fx('pulse',P.x,P.y,0.5);var n=areaHit(P.x,P.y,C.pulseR,C.pulsePct,'藍晶脈衝');try{proc('藍晶脈衝',[79,162,232],'晶');shake(6,0.2)}catch(e){}L.log.push([+t.toFixed(2),'藍晶脈衝n',n])}}
window.m2OnHit=(function(o){return function(m,mv,v,crit,hy){var r=o.apply(this,arguments);if(L.in||mv==='pet')return r;try{var s=S(),t=s.t,P=s.P,h=hk();
  if(has('n'))gain(isSkill(mv)?C.eSk:C.eN);
  if(L.arm&&has('p')&&v>0){L.arm=false;L.pU=t+C.pCD;L.mvT=0;var bx=m.x,by=m.y,byy=cy(m);later(function(){fx('burst',bx,byy,0.36,{gy:by});areaHit(bx,by,C.pR,C.pPct,'煉金爆裂');try{sfx('crit',0.35)}catch(e){}})}
  if(stormOn()&&t>=(L.chU||-9)&&v>0){L.chU=t+(hk()==='heal'?C.chGapH:C.chGap);var m1=m;later(function(){chain(m1,C.chN,C.chPct,'連鎖雷擊','storm')})}
  if(h==='kudas'&&spOn('SP26')&&(mv==='slam'||mv==='wind')&&v>0){L.w26++;if(L.w26>=C.w26N){L.w26=0;later(function(){var f=P.face||1;L.waves.push({x:P.x+40*f,y:P.y,dir:f,t0:s.t,hit:{}});fx('slash',P.x+40*f,P.y-70,C.w26Life,{face:f,mv:C.w26Spd*f});try{sub('苦達斯','煉金裂斬！',0.9);sfx('wind',0.4)}catch(e){}})}}
  if(h==='bard'&&spOn('SP28')&&v>0){var a=P.act;if(a&&/^b[1-4]$/.test(a.type)&&!a.__lmj){var full5=(P.rh>=(typeof RHMAX!=='undefined'?RHMAX:5))||a.type==='b4';
    if(full5||Math.random()<C.w28P){a.__lmj=1;var m2=m;later(function(){chain(m2,C.w28N,C.w28Pct,'雷弦','w28')})}else a.__lmj=1}}
  }catch(e){warn(e)}return r}})(window.m2OnHit);
// SP29：蓄力箭（穿透）命中 → 金石符印
if(typeof window.arArrowHit==='function'){window.arArrowHit=(function(o){return function(b,m){var h0=m&&m.hp,r=o.apply(this,arguments);try{
  if(hk()==='archer'&&spOn('SP29')&&b&&b.pierce&&/^c\d/.test(b.k||'')&&(r>0||(m&&m.hp<h0))&&live(m)){var s=S();
    if(!L.seals.some(function(q){return q.m===m&&s.t<q.u}))L.seals.push({m:m,x:m.x,y:m.y,t0:s.t,u:s.t+C.w29Delay})}}catch(e){warn(e)}return r}})(window.arArrowHit)}
// SP27：溢出治療 → 藍液池
(function(){var ho=window.hlOver;window.hlOver=function(v){var r=ho?ho.apply(this,arguments):undefined;try{var s=S();
  if(hk()==='heal'&&spOn('SP27')&&v>0&&s&&!L.poolIn){var P=s.P,t=s.t,last=L.pools[L.pools.length-1];
    if(last&&t<last.u&&Math.hypot(P.x-last.x,P.y-last.y)<C.w27R*0.6){last.u=t+C.w27Dur}else{L.pools.push({x:P.x,y:P.y,t0:t,u:t+C.w27Dur,tk:t+1});if(L.pools.length>3)L.pools.shift()}}}catch(e){warn(e)}return r}})();
// ---------------- 每格 ----------------
window.m2Step=(function(o){return function(dt){o.apply(this,arguments);var s=S();if(!s||!s.P)return;try{var P=s.P,t=s.t;
  L.tok=Math.min(C.eRate,L.tok+C.eRate*dt);
  // 移動：p 連續 2 秒、s 每 260px
  var moved=0;if(L.lx!=null&&!P.dead){moved=Math.hypot(P.x-L.lx,P.y-L.ly);if(moved>40)moved=0}L.lx=P.x;L.ly=P.y;
  if(moved>0.3){L.mvT+=dt;L.idle=0}else{L.idle=(L.idle||0)+dt;if(L.idle>0.15)L.mvT=0}
  if(has('p')&&!L.arm&&t>=L.pU&&L.mvT>=C.pNeed){L.arm=true;try{proc('煉金爆裂 就緒',[233,194,102],'爆')}catch(e){}}
  if(has('s')&&moved>0&&P.h<=1){L.walk+=moved;if(L.walk>=C.sStep){L.walk-=C.sStep;fx('ring',P.x,P.y,0.34);areaHit(P.x,P.y,C.sR,C.sPct,'沉雷',{stag:C.sStag});try{sfx('hit',0.25)}catch(e){}}}
  // 佇列裡的追加傷害（不在 hitMob 裡面巢狀觸發）
  var q=L.q;L.q=[];for(var i=0;i<q.length;i++){try{q[i]()}catch(e){warn(e)}}
  syncAspd();
  // SP26 裂斬波
  for(var w=0;w<L.waves.length;w++){var W=L.waves[w],age=t-W.t0;if(age>C.w26Life){W.done=1;continue}W.x+=C.w26Spd*dt*W.dir;
    for(var k=0;k<s.mobs.length;k++){var m=s.mobs[k];if(!live(m)||W.hit[m.id])continue;var bb=isBoss(m);if(Math.abs(m.x-W.x)<(bb?110:60)&&Math.abs(m.y-W.y)<(bb?70:50)&&(m.h||0)<160){W.hit[m.id]=1;procHit(m,C.w26Pct,'煉金裂斬',{multi:Object.keys(W.hit).length>=2})}}}
  L.waves=L.waves.filter(function(W){return !W.done});
  // SP27 藍液池：每秒回 2%
  L.pools=L.pools.filter(function(p){return t<p.u});
  if(L.pools.length&&!P.dead&&inPool()){L.pAcc=(L.pAcc||0)+dt;if(L.pAcc>=1){L.pAcc-=1;var hv=Math.min(HPMAX-P.hp,Math.round(HPMAX*C.w27Heal));if(hv>0){L.poolIn=1;try{P.hp+=hv;s.heals.push({t:t,x:P.x,y:P.y-(P.h||0)-150,v:hv})}finally{L.poolIn=0}}}}else L.pAcc=0;
  // SP29 符印爆炸
  for(var j=0;j<L.seals.length;j++){var q2=L.seals[j];if(q2.m&&!q2.m.gone){q2.x=q2.m.x;q2.y=q2.m.y;q2.cy=cy(q2.m)}if(t>=q2.u&&!q2.done){q2.done=1;fx('sealx',q2.x,q2.cy||q2.y-60,0.36);areaHit(q2.x,q2.y,C.w29R,C.w29Pct,'金石符印');try{sfx('crit',0.3)}catch(e){}}}
  L.seals=L.seals.filter(function(q){return !q.done});
  L.fx=L.fx.filter(function(f){return t-f.t0<f.dur});L.bolts=L.bolts.filter(function(b){return t-b.t0<0.26});
  if(P.dead){L.stU=-9;syncAspd()}
  }catch(e){warn(e)}}})(window.m2Step);
// 換關／重開：清掉
window.m2Begin=(function(o){return function(){L.e=0;L.tok=C.eRate;L.stU=-9;L.fx=[];L.bolts=[];L.pools=[];L.seals=[];L.waves=[];L.q=[];L.arm=false;L.mvT=0;L.walk=0;L.lx=null;L.w26=0;L.pU=-9;L.bU=-9;
  var r=o.apply(this,arguments);try{syncAspd()}catch(e){}return r}})(window.m2Begin);
// ---------------- 畫 ----------------
function im(k){var i=typeof IMG!=='undefined'&&IMG['lmj_fx_'+k];return i&&i.width?i:null}
function frame(k,i,x,y,face){var M=FXM[k],I=im(k);if(!I)return;i=Math.max(0,Math.min(M.n-1,i|0));X.save();X.imageSmoothingEnabled=false;
  if(face<0){X.translate(Math.round(x),0);X.scale(-1,1);X.drawImage(I,i*M.w,0,M.w,M.h,-M.ax,Math.round(y-M.ay),M.w,M.h)}else X.drawImage(I,i*M.w,0,M.w,M.h,Math.round(x-M.ax),Math.round(y-M.ay),M.w,M.h);X.restore()}
function px(x,y,w,h,c){X.fillStyle=c;X.fillRect(Math.round(x),Math.round(y),w,h)}
function boltDraw(b,SX,shy){var x1=SX(b.x1),y1=b.y1+shy,x2=SX(b.x2),y2=b.y2+shy,n=Math.max(3,Math.round(Math.hypot(x2-x1,y2-y1)/22)),sd=b.seed,pts=[[x1,y1]];
  var nx=-(y2-y1),ny=x2-x1,ln=Math.hypot(nx,ny)||1;nx/=ln;ny/=ln;
  for(var i=1;i<n;i++){sd=(sd*9301+49297)%233280;var o=(sd/233280-0.5)*22,k=i/n;pts.push([x1+(x2-x1)*k+nx*o,y1+(y2-y1)*k+ny*o])}pts.push([x2,y2]);
  var cs=b.col==='w28'?['#1A1016','#2A6BC4','#9AD8FA','#E4F8FF']:['#1A1016','#C8923F','#FFE9A8','#E4F8FF'];
  [[7,0],[5,1],[3,2],[1,3]].forEach(function(L2){var w=L2[0],c=cs[L2[1]];for(var i=0;i<pts.length-1;i++){var a=pts[i],z=pts[i+1],m=Math.max(1,Math.round(Math.hypot(z[0]-a[0],z[1]-a[1])/2));
    for(var j=0;j<=m;j++){var x=a[0]+(z[0]-a[0])*j/m,y=a[1]+(z[1]-a[1])*j/m;px(x-(w>>1),y-(w>>1),w,w,c)}}});
  px(x2-3,y2-3,6,6,cs[0]);px(x2-2,y2-2,4,4,cs[3])}
window.m2Ents=(function(o){return function(ents,SX,shy){var r=o.apply(this,arguments);try{var s=S();if(!s||!s.P)return r;var t=s.t,P=s.P;
  // 地面類（在角色下面）
  L.pools.forEach(function(p){ents.push([-99990,function(){var fi=Math.floor(t*6)%3,left=p.u-t;if(left<0.6&&Math.floor(t*10)%2)return;frame('pool',fi,SX(p.x),p.y+shy,1)}])});
  L.fx.forEach(function(f){var k=(t-f.t0)/f.dur,M=FXM[f.k],fi=Math.floor(k*M.n);
    if(f.k==='circle'||f.k==='ring'||f.k==='pulse')ents.push([-99980,function(){frame(f.k,fi,SX(f.x),f.y+shy,1)}]);
    else if(f.k==='slash')ents.push([f.y+300,function(){frame('slash',Math.floor((t-f.t0)*20)%3,SX(f.x+(f.mv||0)*(t-f.t0)),f.y+shy,f.face)}]);
    else ents.push([f.k==='shield'?f.gy:(f.gy||f.y)+300,function(){frame(f.k,fi,SX(f.x),f.y+shy,1)}])});
  L.seals.forEach(function(q){ents.push([q.y+301,function(){frame('seal',Math.floor(t*8)%2,SX(q.x),(q.cy||q.y-60)+shy-Math.round(Math.sin(t*6)*2),1)}])});
  if(stormOn())ents.push([P.y+1,function(){if(P.dead)return;frame('storm',Math.floor(t*12)%4,SX(P.x),P.y-(P.h||0)+shy,1)}]);
  if(L.bolts.length)ents.push([99998,function(){L.bolts.forEach(function(b){boltDraw(b,SX,shy)})}]);
  if(has('n')&&!P.dead)ents.push([99997,function(){var x=Math.round(SX(P.x))-24,y=Math.round(P.y+shy+14),st=stormOn(),k=st?Math.max(0,(L.stU-t)/C.stDur):L.e/C.eMax,w=Math.round(46*k);
    px(x,y,48,6,'#1A1016');px(x+1,y+1,46,4,'#2C2832');if(w>0){px(x+1,y+1,w,4,st?'#C8923F':'#2A6BC4');px(x+1,y+1,w,1,st?'#FFE9A8':'#9AD8FA')}}]);
  }catch(e){warn(e)}return r}})(window.m2Ents);
// ---------------- 掉落（暫接第八關 大巫妖；之後搬去第九關）----------------
function DIFN(){try{return RUN.d|0}catch(e){return 0}}
function rate(n,h,ext){var d=DIFN();if(d<=0)return n;if(d===1)return h;return ext?ext[Math.min(ext.length-1,d-2)]:h}
var LICH_P=[0.06,0.10,[0.14,0.18,0.22]];
function owned(t){var n=0;try{(SAVE.inv||[]).forEach(function(it){if(it&&it.set==='lmj'&&it.t===t)n++})}catch(e){}return n}
function mkLmj(t){var it=mkItem(t,4,4);it.set='lmj';if(it.lines.length)it.lines.pop();return it}
function lmjLoot(m){if(!m||m.__lmjL||m.kind!=='pf3_lich')return;m.__lmjL=1;var p=rate(LICH_P[0],LICH_P[1],LICH_P[2]);if(Math.random()>=p)return;
  var ts=['b','p','s','n'],miss=ts.filter(function(t){return !owned(t)}),t=(miss.length?miss:ts)[Math.floor(Math.random()*(miss.length||4))];
  var it=mkLmj(t);lootPush('gear',m,{it:it,vx:U(-200,200)});try{proc('煉魔機心',[150,215,255],'套')}catch(e){}}
window.m2BossLoot=(function(o){return function(m){var r=o.apply(this,arguments);try{lmjLoot(m)}catch(e){warn(e)}return r}})(window.m2BossLoot);

})();
