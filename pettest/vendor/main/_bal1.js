/* _bal1.js（M3 重做，2026-11-27）：照 m3/M3_原始設計_從對話找回.md 的數字。
   1) SP24 墓徑收割鐮（死神鐮掉落、苦達斯專屬）：斬風 → 斷魂弧（射程 +30%、青綠刀光、小怪 18% 以下直接收割；王：這一下 +12%、魂痕 3 秒期間受傷 +8%）
   2) SP25 歸眠短杖（半巫妖掉落、夾夾專屬）：幻痛最後一爆留下 4 秒紫焰圈「請回」（rec5 起用使用者定名；圈內敵人緩速 20%／王 10%；夾夾站在圈內治療 +12%）
   3) tfpot3 報喪魂瓶 → 青燈女妖（O，報喪女妖掉落）：受到傷害 −8%、每擊倒一隻回復 2% 最大生命；漂浮 6–7px
   4) tfpot4 沉鐵瓶 → 沉鐵巨漢（P，金屬食人魔掉落）：跺地 → 沉鐵重踏（傷害 110%＋震波 35% 範圍傷害；小怪擊退 50px、王不擊退）
   5) 寵物（目前只記在存檔紀錄）：晚旌（復活的步兵隊長）、鉤燈小妖玲（鉤爪之翼）——牽絆紀錄放進共用 localStorage 的 pet_bal1_bonds，蜜糖之家之後再收
   掉落：第一次擊倒保底；之後 普通／困難 依設計；菁英以上：tfpot3 依「難度越高越高」每級 +8%（12→20→28→36→44，菁英以上這三格是推的），其他沿用困難的數字。
   第六／七關道具與食物掉落率：原設計只寫「調高一點」沒有數字，找不到 bal1 原值 → rec5 重新設計（見檔尾）。
   rec5：牽絆紀錄 shiny 改 null＝由蜜糖之家收進來時用現有星彩率擲。 */
(function(){'use strict';
var TFFR=[];['bans','iron'].forEach(function(p){[['idle',4],['walk',4],['atk',6],['hurt',2],['down',4]].forEach(function(a){for(var i=0;i<a[1];i++)TFFR.push('_tf/'+p+'_'+a[0]+i)})});
var DIFN=function(){try{return RUN.d|0}catch(e){return 0}};
function rate(n,h,ext){var d=DIFN();if(d<=0)return n;if(d===1)return h;return ext?ext[Math.min(ext.length-1,d-2)]:h}
var BIGK={death_scythe:1,tomb_captain:1,clawwing:1,metalogre:1,demilich:1,tomb_banshee:1};
function bossy(m){try{return !!m&&(m.kind==='boss'||BIGK[m.kind]||(S0.boss&&S0.boss.m===m))}catch(e){return false}}
function B1(){if(!SAVE.bal1||typeof SAVE.bal1!=='object')SAVE.bal1={first:{}};if(!SAVE.bal1.first)SAVE.bal1.first={};return SAVE.bal1}
function firstOr(key,p){var F=B1().first;if(!F[key]){F[key]=1;return true}return Math.random()<p}
window.__bal1={rate:rate,log:[]};
function blog(k,why){try{window.__bal1.log.push({t:S0&&S0.t,k:k,why:why,d:DIFN()})}catch(e){}}
// ---------------- 物品名、圖 ----------------
ITEMN.tfpot3='報喪魂瓶';ITEMN.tfpot4='沉鐵瓶';
window.m2Assets=(function(o){return function(){return o().concat(['i_tfpot3','i_tfpot3_big','i_tfpot4','i_tfpot4_big','_tf/bans','_tf/iron']).concat(TFFR)}})(window.m2Assets);
Object.assign(SPW,{
 SP24:{n:'墓徑收割鐮',c:'k',r:6,st:[],src:'bal1',d:0,a:'斷魂弧',tx:'斬風變成斷魂弧：射程 +30%、青綠刀光；生命低於 18% 的小怪直接收割。王不會被收割：這一下傷害 +12%，並留下 3 秒魂痕（期間受到的傷害 +8%）。死神鐮掉落'},
 SP25:{n:'歸眠短杖',c:'h',r:6,st:[],src:'bal1',d:0,a:'請回',tx:'幻痛最後一爆留下 4 秒紫焰圈：圈內敵人移速 −20%（王 −10%）；夾夾站在圈內時治療量 +12%。半巫妖掉落'}});
// ---------------- 掉落 ----------------
function hasCls(c){try{return heroCls()===c}catch(e){return false}}
function dropSp(m,id){var st=STGD(),k=(st&&st.tier)?st.tier[1]:8;var it=mkItem('w',k,6);m24MakeSp(it,id);lootPush('gear',m,{it:it,vx:U(-200,200)});blog(id,'drop')}
function dropPot(m,k){lootPush(k,m,{vx:U(-200,200)});blog(k,'drop')}
// 寵物牽絆紀錄（存檔紀錄；不進領養池、不能繁殖）
var BONDQ='pet_bal1_bonds',BONDGOT='pet_bal1_got';
function lsJ(k,d){try{var v=localStorage.getItem(k);return v==null?d:JSON.parse(v)}catch(e){return d}}
function lsS(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}}
var PETS={tomb_captain:{id:'wanjing',nm:'晚旌'},clawwing:{id:'goudeng',nm:'鉤燈小妖玲'}};
function petBond(m){var P0=PETS[m.kind];if(!P0)return;var got=lsJ(BONDGOT,{})||{},first=!got[P0.id],hit=first||Math.random()<rate(0.08,0.14);
  if(!hit)return;got[P0.id]=(got[P0.id]||0)+1;lsS(BONDGOT,got);var q=lsJ(BONDQ,[]);if(!Array.isArray(q))q=[];q.push({sp:P0.id,shiny:null,at:Date.now(),d:DIFN(),first:first?1:0});lsS(BONDQ,q);
  blog('pet:'+P0.id,first?'first':'roll');try{proc('牽絆：'+P0.nm,[255,214,150],'寵');card(P0.nm,'結下了牽絆（帶回蜜糖之家）',1.8)}catch(e){}}
function bal1Loot(m){if(!m||m.__b1)return;m.__b1=1;var k=m.kind;
  if(k==='death_scythe'&&hasCls('k')&&firstOr('SP24',rate(0.10,0.16)))dropSp(m,'SP24');
  if(k==='demilich'&&hasCls('h')&&firstOr('SP25',rate(0.10,0.16)))dropSp(m,'SP25');
  if(k==='tomb_banshee'&&hasCls('k')&&firstOr('tfpot3',rate(0.12,0.20,[0.28,0.36,0.44])))dropPot(m,'tfpot3');
  if(k==='metalogre'&&hasCls('k')&&firstOr('tfpot4',rate(0.10,0.16)))dropPot(m,'tfpot4');
  if(PETS[k])petBond(m)}
window.m2Drop=(function(o){return function(m){var r=o.apply(this,arguments);try{if(m&&BIGK[m.kind])bal1Loot(m)}catch(e){console.warn('[bal1]',e)}return r}})(window.m2Drop);
window.m2BossLoot=(function(o){return function(m){var r=o.apply(this,arguments);try{if(m&&BIGK[m.kind])bal1Loot(m)}catch(e){console.warn('[bal1]',e)}return r}})(window.m2BossLoot);
// ---------------- 變身藥水 3／4 ----------------
var TF3={pre:'bans',dir:'a/_tf/',img:'_tf/bans',nm:'青燈女妖',pot:'報喪魂瓶',ic:'i_tfpot3',key:'pots3',kb:'O',bonus:'受到傷害 −8%、擊倒敵人回復 2% 最大生命',col:[120,235,210],ready:false,names:new Set(),fl:6.5};
var TF4={pre:'iron',dir:'a/_tf/',img:'_tf/iron',nm:'沉鐵巨漢',pot:'沉鐵瓶',ic:'i_tfpot4',key:'pots4',kb:'P',bonus:'跺地 → 沉鐵重踏（110%＋震波 35% 範圍；小怪擊退 50px）',col:[180,190,210],ready:false,names:new Set(),fl:0};
TFS[3]=TF3;TFS[4]=TF4;
function tfPrep(F){if(F.ready)return true;var s=IMG[F.img];if(!s||!s.width||!META)return false;var n=F.pre+'_idle',W=s.width,H=s.height;
  var fc=mk(W,H);fc[1].drawImage(s,0,0);fc[1].globalCompositeOperation='source-atop';fc[1].fillStyle='rgba(255,255,255,0.6)';fc[1].fillRect(0,0,W,H);
  var gc=mk(W,H),gx=gc[1];for(var dy=-2;dy<=2;dy++)for(var dx=-2;dx<=2;dx++)if(Math.abs(dx)+Math.abs(dy)<=2)gx.drawImage(s,dx,dy);
  gx.globalCompositeOperation='source-in';gx.fillStyle='#fff';gx.fillRect(0,0,W,H);gx.globalCompositeOperation='destination-out';gx.drawImage(s,0,0);
  ['idle','down','getup'].forEach(function(p){var k=F.pre+'_'+p;IMG['s_'+k]=s;IMG['f_'+k]=fc[0];IMG['g_'+k]=gc[0];F.names.add(k)});
  META.can[F.pre]=[220,150,100,140];F.ready=true;return true}
(function wait(){if(!(tfPrep(TF3)&tfPrep(TF4))||!TF3.ready||!TF4.ready){setTimeout(wait,150)}})();
// 漂浮（青燈女妖）：畫的時候往上抬 6–7px，慢慢上下飄
// rec5 修正：m21.js 的 spr 包裝直接呼叫內層 spr（不經過後來包的 window.spr），rec4 這行包在 window.spr 上其實抬不到 → 改包 m21Spr（見檔尾 rec5 A）。
window.m21Pot=(function(o){return function(kind){if(kind!=='tfpot3'&&kind!=='tfpot4'&&kind!==3&&kind!==4)return o.apply(this,arguments);
  var k=(kind==='tfpot3'||kind===3)?3:4,F=TFS[k],tgt=SAVE;if(typeof HEROK!=='undefined'&&HEROK!=='kudas'&&SAVE.chars&&SAVE.chars.kudas)tgt=SAVE.chars.kudas;tgt[F.key]=(tgt[F.key]||0)+1;var s=S0;
  if(s){s.log.push([s.t,'tfpot'+k,'獲得 '+F.pot+'！（背包使用，'+F.kb+'）']);proc('稀有掉落',F.col,'變');sfx('crit',0.4)}m2Save()}})(window.m21Pot);
window.m21Transform=(function(o){return function(k,quiet){if(k!==3&&k!==4)return o.apply(this,arguments);var s=S0,F=TFS[k];
  if(SAVE.tf===k)return;if((SAVE[F.key]||0)<1){m21Toast('沒有'+F.pot);return}SAVE[F.key]--;SAVE.tf=k;m2Save();sfx('summon',0.45);
  if(s&&s.P&&(mode==='play'||mode==='dead')){s.fx.push({k:'poof',x:s.P.x,y:s.P.y,t0:s.t,on:true,tk:k});puff(s.P.x,s.P.y-60,14,k===3?[200,250,236]:[214,218,228],60,0.6,4)}
  if(!quiet)m21Toast('變身成'+F.nm+'！（'+F.bonus+'；T 或背包「解除變身」可變回）',2400)}})(window.m21Transform);
window.m21BagKeys=(function(o){return function(inp){o.apply(this,arguments);if(!inp)return;if(press(['KeyO']))m21Transform(SAVE.tf===3?0:3);if(press(['KeyP']))m21Transform(SAVE.tf===4?0:4)}})(window.m21BagKeys);
function potTip(k,x0){var F=TFS[k],x=Math.min(x0,1280-372),y=372;rrect(x,y,x+362,y+104,8,'rgba(16,10,14,0.95)',rgb(F.col),2);
  T(F.pot,x+12,y+18,FS(17),F.col,2,[0,0,0],'lm');T('變身被動：'+F.bonus,x+12,y+44,FN(13),[255,226,120],2,[0,0,0],'lm');
  T('外觀變成'+F.nm+'，招式跟苦達一樣'+(k===4?'（跺地換成沉鐵重踏）':''),x+12,y+66,FN(12),[220,210,200],2,[0,0,0],'lm');T('死亡、手動解除或關掉遊戲就變回苦達　'+F.kb+' 使用',x+12,y+86,FN(12),[200,190,180],2,[0,0,0],'lm')}
window.m21BagBtns=(function(o){return function(it,inp){var act=o.apply(this,arguments);if(typeof HEROK!=='undefined'&&HEROK!=='kudas')return act;var tip=0;
  for(var k=3;k<=4;k++){var F=TFS[k],x0=k===3?632:770,y0=482,n=SAVE[F.key]||0,on=SAVE.tf===k;
    rrect(x0,y0,x0+134,y0+46,8,k===3?'rgba(14,44,40,0.88)':'rgba(34,36,44,0.88)',on?'rgb(255,236,160)':rgb(F.col),2);X.save();X.imageSmoothingEnabled=false;if(IMG[F.ic+'_big'])X.drawImage(IMG[F.ic+'_big'],x0+4,y0+5,36,36);X.restore();
    T('×'+n,x0+42,y0+23,FN(14),[230,245,240],2,[0,0,0],'lm');
    if(on){if(btn(x0+70,y0+6,x0+130,y0+40,'解除',true,[255,150,200])&&inp)m21Transform(false)}else if(btn(x0+70,y0+6,x0+130,y0+40,'使用',n>0,F.col)&&inp)m21Transform(k);
    if(!potTipTouch()&&MOUSE&&MOUSE[0]>=x0&&MOUSE[0]<=x0+134&&MOUSE[1]>=y0&&MOUSE[1]<=y0+46)tip=k}
  if(potTipTouch()&&(POTTIP.k===3||POTTIP.k===4))tip=POTTIP.k;
  if(tip)potTip(tip,tip===3?632:770);return act}})(window.m21BagBtns);
// 青燈女妖：受傷 −8%、擊倒回 2%
window.m2Hurt=(function(o){return function(v,x){var r=o.apply(this,arguments);try{if(SAVE.tf===3&&TF3.ready&&r>0)r=Math.max(0,Math.round(r*0.92))}catch(e){}return r}})(window.m2Hurt);
window.mobDie=(function(o){return function(m){var was=m&&!m.dying&&!m.gone&&!m.__b1k;var r=o.apply(this,arguments);
  try{if(was&&SAVE.tf===3&&TF3.ready&&m.kind!=='pillar'){m.__b1k=1;var P=S0.P;if(P&&!P.dead&&P.hp<HPMAX){var hv=Math.min(HPMAX-P.hp,Math.round(HPMAX*0.02));P.hp+=hv;S0.heals.push({t:S0.t,v:hv})}}}catch(e){}return r}})(window.mobDie);
// ---------------- 傷害掛勾（SP24、沉鐵重踏） ----------------
var WAVE=0;
function sp24On(){try{return typeof HEROK!=='undefined'&&HEROK==='kudas'&&GS.sp==='SP24'}catch(e){return false}}
window.m2Dmg=(function(o){return function(v,m,mv,crit){var r=o.apply(this,arguments);if(typeof r!=='number'||!m)return r;try{var t=S0.t;
  if(mv==='stomp'&&SAVE.tf===4&&TF4.ready)r=Math.round(r*(WAVE?0.35:1.10));
  if(sp24On()){var B=bossy(m);
    if(B&&m.__soul>t)r=Math.round(r*1.08);
    if(mv==='wind'){if(B){r=Math.round(r*1.12);m.__soul=t+3}
      else if(m.hpmax&&m.hp-r<m.hpmax*0.18&&m.hp>0){r=Math.max(r,Math.ceil(m.hp));m.__harv=t}}}}catch(e){}return r}})(window.m2Dmg);
window.startAct=(function(o){return function(type){var r=o.apply(this,arguments);try{if(type==='wind'&&sp24On()){sub('苦達斯','斷魂弧——！',1.1);S0.callout={t0:S0.t,txt:'斷魂弧'}}}catch(e){}return r}})(window.startAct);
window.m21StompImpact=(function(o){return function(){var r=o.apply(this,arguments);try{if(SAVE.tf===4&&TF4.ready){var s=S0,P=s.P,t=s.t,tg=[];
  S0.callout={t0:t,txt:'沉鐵重踏'};
  for(var i=0;i<s.mobs.length;i++){var m=s.mobs[i];if(m.gone||m.dying||m.kind==='pillar')continue;var dx=(m.x-P.x)/(STP.rx*1.5+(m.kind==='boss'?80:0)),dy=(m.y-P.y)/(STP.ry*1.5);if(dx*dx+dy*dy>1||m.h>130)continue;tg.push(m)}
  WAVE=1;try{tg.forEach(function(m){hitMob(m,'stomp',{multi:tg.length>=2});if(!bossy(m)&&!m.dying){var d=Math.sign(m.x-P.x)||P.face;m.x+=50*d}})}finally{WAVE=0}
  (s.b1w||(s.b1w=[])).push({x:P.x,y:P.y,t0:t,rx:STP.rx*1.5,ry:STP.ry*1.5});shake(14,0.35);sfx('clank',0.5)}}catch(e){console.warn('[bal1]',e)}return r}})(window.m21StompImpact);
// ---------------- 每格：斷魂弧刀光、紫焰圈 ----------------
window.stepBlades=(function(o){return function(dt){var s=S0,t=s.t,on=sp24On();
  for(var i=0;i<s.blades.length;i++){var b=s.blades[i];if(b.sp24===undefined)b.sp24=on}
  var r=o.apply(this,arguments);
  for(var j=0;j<s.blades.length;j++){var b2=s.blades[j];if(!b2.sp24)continue;var age=t-b2.t0;if(age<0.62)b2.x+=1150*0.3*dt*b2.dir;   // 速度 ×1.3＝射程 +30%
    if(age<0.62){for(var k=0;k<s.mobs.length;k++){var m=s.mobs[k];if(m.gone||b2.hit[m.id])continue;var bb=m.kind==='boss';
      if(Math.abs(m.x-b2.x)<(bb?110:60)*1.3&&Math.abs(m.y-b2.y)<(bb?70:46)*1.3&&m.h<160){b2.hit[m.id]=1;hitMob(m,'wind',{multi:Object.keys(b2.hit).length>=2})}}}}
  // SP25 紫焰圈
  if(s.b1c){s.b1c=s.b1c.filter(function(c){return t<c.u});for(var q=0;q<s.b1c.length;q++){var c=s.b1c[q];
    for(var n=0;n<s.mobs.length;n++){var mm=s.mobs[n];if(mm.gone||mm.dying||mm.kind==='pillar')continue;var ex=(mm.x-c.x)/c.R,ey=(mm.y-c.y)/(c.R*0.6);if(ex*ex+ey*ey>1)continue;
      var B=bossy(mm),k2=B?0.9:0.8,on2=mm.slowU>t&&mm.slowK;mm.slowU=Math.max(mm.slowU||0,t+0.25);mm.slowK=Math.min(on2?mm.slowK:1,k2);if(B&&s.boss&&s.boss.m===mm)s.boss.slowU=Math.max(s.boss.slowU||0,t+0.25)}}}
  if(s.b1w)s.b1w=s.b1w.filter(function(w){return t-w.t0<0.6});
  return r}})(window.stepBlades);
function inCircle(){var s=S0;if(!s||!s.b1c||!s.b1c.length)return false;var P=s.P,t=s.t;for(var i=0;i<s.b1c.length;i++){var c=s.b1c[i];if(t>=c.u)continue;var ex=(P.x-c.x)/c.R,ey=(P.y-c.y)/(c.R*0.6);if(ex*ex+ey*ey<=1)return true}return false}
if(typeof window.hlPhStep==='function'){window.hlPhStep=(function(o){return function(dt){var s=S0,n0=s.fx.length;var r=o.apply(this,arguments);
  try{if(GS.sp==='SP25'&&HEROK==='heal')for(var i=n0;i<s.fx.length;i++){var e=s.fx[i];if(e.k==='hl_boom2'){var R=(HL.ph.r6||140)*1.1;(s.b1c||(s.b1c=[])).push({x:e.x,y:e.y,R:R,t0:s.t,u:s.t+4})}}}catch(x){}return r}})(window.hlPhStep)}
if(typeof window.hlHeal==='function'){window.hlHeal=(function(o){return function(p,kind){try{if(GS.sp==='SP25'&&inCircle())p*=1.12}catch(e){}return o.call(this,p,kind)}})(window.hlHeal)}
window.__bal1.inCircle=inCircle;
// 畫：斷魂弧（原本刀光上再疊一層青綠＋放大 1.3）、紫焰圈、沉鐵震波
window.drawM2Fx=(function(o){return function(SX,shy){o(SX,shy);var s=S0,t=s.t;try{
  if(s.b1c)for(var i=0;i<s.b1c.length;i++){var c=s.b1c[i],k=(t-c.t0)/4,a=k<0.08?k/0.08:k>0.85?(1-k)/0.15:1,cx=SX(c.x),cy=c.y+shy;
    X.save();X.globalAlpha=0.30*a;X.fillStyle='rgb(110,40,170)';X.beginPath();X.ellipse(cx,cy,c.R,c.R*0.6,0,0,Math.PI*2);X.fill();
    X.globalAlpha=0.85*a;X.strokeStyle='rgb(190,120,255)';X.lineWidth=4;X.stroke();X.globalAlpha=0.5*a;X.strokeStyle='rgb(244,220,255)';X.lineWidth=1.5;X.stroke();
    for(var f=0;f<18;f++){var an=f/18*Math.PI*2+t*0.6,fx=cx+Math.cos(an)*c.R,fy=cy+Math.sin(an)*c.R*0.6,h=10+7*Math.sin(t*9+f*1.7);
      X.globalAlpha=0.9*a;X.fillStyle='rgb(150,80,220)';X.fillRect(Math.round(fx-3),Math.round(fy-h),6,h);X.fillStyle='rgb(220,170,255)';X.fillRect(Math.round(fx-1),Math.round(fy-h*0.7),3,h*0.6)}
    X.restore()}
  for(var j=0;j<s.blades.length;j++){var b=s.blades[j];if(!b.sp24)continue;var age=t-b.t0;if(age>0.62)continue;var al=age<0.45?1:1-(age-0.45)/0.17;
    X.save();X.translate(SX(b.x),b.y-62+shy);if(b.dir<0)X.scale(-1,1);X.globalCompositeOperation='lighter';
    for(var L=0;L<3;L++){X.globalAlpha=(0.42-L*0.12)*al;X.strokeStyle=['rgb(60,255,190)','rgb(120,255,220)','rgb(30,170,140)'][L];X.lineWidth=12-L*3;X.beginPath();X.ellipse(-8-L*10,0,26+L*4,52*1.3,0,-Math.PI/2,Math.PI/2);X.stroke()}
    X.restore()}
  if(s.b1w)for(var w=0;w<s.b1w.length;w++){var W=s.b1w[w],kk=(t-W.t0)/0.6;X.save();X.globalAlpha=0.8*(1-kk);X.strokeStyle='rgb(200,210,230)';X.lineWidth=6*(1-kk)+2;
    X.beginPath();X.ellipse(SX(W.x),W.y+shy,W.rx*(0.3+0.7*kk),W.ry*(0.3+0.7*kk),0,0,Math.PI*2);X.stroke();X.strokeStyle='rgb(110,100,90)';X.lineWidth=3;X.beginPath();X.ellipse(SX(W.x),W.y+shy,W.rx*(0.2+0.6*kk),W.ry*(0.2+0.6*kk),0,0,Math.PI*2);X.stroke();X.restore()}
  }catch(e){}}})(window.drawM2Fx);
// ================= rec5（2026-11-27）=================
// A) 變身 O／P 多姿勢：全部是王本身動畫表的格子（a/_tf/<pre>_<anim><i>.png，縮 2/3、220x150、腳點 (100,140)），不是新畫的。
//    待機：idle 4 格輪播（6fps）；走／跑：walk 4 格；出招：attack 6 格依階段；受傷：hurt 2 格；倒地：down 最後一格、起身：down 第 2 格。
var POSE={idle:'idle0',idle1:'idle1',idle2:'idle2',idle3:'idle3',run0:'walk0',run1:'walk1',run2:'walk2',run3:'walk3',walk0:'walk0',walk1:'walk1',walk2:'walk2',walk3:'walk3',
  windup:'atk1',windup2:'atk1',lowwind:'atk1',charge:'atk1',stomp0:'atk1',skill0:'atk2',skill1:'atk3',swing:'atk3',upswing:'atk3',bash:'atk3',slam:'atk4',stomp1:'atk4',airdive:'atk4',follow:'atk5',jump:'walk1',
  hit:'hurt0',hit2:'hurt1',down:'down3',getup:'down1'};
function glowOf(s){var W=s.width,H=s.height,fc=mk(W,H);fc[1].drawImage(s,0,0);fc[1].globalCompositeOperation='source-atop';fc[1].fillStyle='rgba(255,255,255,0.6)';fc[1].fillRect(0,0,W,H);
  var gc=mk(W,H),gx=gc[1];for(var dy=-2;dy<=2;dy++)for(var dx=-2;dx<=2;dx++)if(Math.abs(dx)+Math.abs(dy)<=2)gx.drawImage(s,dx,dy);
  gx.globalCompositeOperation='source-in';gx.fillStyle='#fff';gx.fillRect(0,0,W,H);gx.globalCompositeOperation='destination-out';gx.drawImage(s,0,0);return [fc[0],gc[0]]}
function poseOK(F){var pre=F.pre;for(var i=0;i<TFFR.length;i++){if(TFFR[i].indexOf('_tf/'+pre+'_')!==0)continue;var im=IMG[TFFR[i]];if(!im||!im.width)return false}return true}
function posePrep(F){if(F.poses)return true;if(!F.ready||!poseOK(F))return false;var cache={};
  Object.keys(POSE).forEach(function(p){var fr=POSE[p],s=IMG['_tf/'+F.pre+'_'+fr];var g=cache[fr]||(cache[fr]=glowOf(s));var k=F.pre+'_'+p;IMG['s_'+k]=s;IMG['f_'+k]=g[0];IMG['g_'+k]=g[1];F.names.add(k)});
  F.poses=Object.keys(POSE).length;return true}
(function wait5(){if(!(posePrep(TF3)&posePrep(TF4)))setTimeout(wait5,200)})();
var IDLES=['idle','idle1','idle2','idle3'];
// 姿勢：包 m21PkName（m21Spr／殘影都用名字呼叫它）。待機 6fps 輪播、受傷前 0.11 秒 hurt0 之後 hurt1。
if(typeof window.m21PkName==='function')window.m21PkName=(function(o){return function(n){var r=o.apply(this,arguments);try{var F=r.indexOf('bans_')===0?TF3:r.indexOf('iron_')===0?TF4:null;if(F&&F.poses){var p=r.slice(5),s=S0,t=s?s.t:0;
    if(p==='idle'||p==='idle1'||p==='idle2'||p==='idle3')r=F.pre+'_'+IDLES[Math.floor(t*6)%4];else if(p==='hit'&&s&&s.P&&t-(s.P.lastHurt||-9)>0.11)r=F.pre+'_hit2'}}catch(e){}return r}})(window.m21PkName);
// 漂浮（青燈女妖）：包 m21Spr，往上抬 6–7px 慢慢上下飄；倒地／起身不抬。
if(typeof window.m21Spr==='function')window.m21Spr=(function(o){return function(f,n,sx,sy,op){try{if(SAVE&&SAVE.tf===3&&TF3.ready&&S0&&S0.P&&typeof n==='string'&&n.indexOf('kudas_')===0&&mode==='play'&&!(op&&op.__g)&&!(S0.P.dead||(typeof m2Down==='function'&&m2Down()))){
    op=Object.assign({},op||{});op.dy=(op.dy||0)-(TF3.fl+0.5*Math.sin(S0.t*3.1))}}catch(e){}return o.call(this,f,n,sx,sy,op)}})(window.m21Spr);
// B) 背包提示列、說明、T 鍵提示：加上 O／P
var HINT=[['U 搗蛋鬼・Y 惡魔貓藥水','U 搗蛋鬼・Y 惡魔貓・O 報喪魂瓶・P 沉鐵瓶'],['藥水 U 搗蛋鬼・Y 惡魔貓','藥水 U 搗蛋鬼・Y 惡魔貓・O 報喪魂瓶・P 沉鐵瓶'],['U 搗蛋鬼／Y 惡魔貓','U 搗蛋鬼／Y 惡魔貓／O 報喪魂瓶／P 沉鐵瓶']];
function hintFix(s){if(typeof s!=='string'||s.indexOf('Y 惡魔貓')<0||s.indexOf('O 報喪魂瓶')>=0)return s;for(var i=0;i<HINT.length;i++)if(s.indexOf(HINT[i][0])>=0)return s.replace(HINT[i][0],HINT[i][1]);return s}
window.w29Rw=(function(o){return function(s){if(o)s=o(s);return hintFix(s)}})(window.w29Rw);
// 提示列變長（632→756px）：中心往左移 62px，右端停在原本的位置（956px），不會比原本更壓到右邊的裝備說明框
var BAGL='方向鍵 選擇　J/Enter 裝備　X 賣掉　C 分解　G 全部賣掉綠色　U 搗蛋鬼・Y 惡魔貓藥水　I/Esc 關閉';
window.T=(function(o){return function(s,x){if(s===BAGL&&x===640){var a=Array.prototype.slice.call(arguments);a[1]=578;return o.apply(this,a)}return o.apply(this,arguments)}})(window.T);
if(typeof window.m21Toast==='function')window.m21Toast=(function(o){return function(s){var a=Array.prototype.slice.call(arguments);a[0]=hintFix(s);return o.apply(this,a)}})(window.m21Toast);
// C) 第六／七關（peaca 貝卡古墳／peacaf2 貝卡古墳・2層）道具與食物掉落：原值找不到 → 新設計（推定）。
//    一到五關＝第六七關現值：材料 45%、烤麵包 50%（召喚怪 75%）、裝備 3%／強化怪 5% ×(1+難度掉寶)。金幣、王掉落、藥水不動。
//    第六關：材料 → 52%、烤麵包 → 56%（召喚怪 80%）、裝備 ×1.15；第七關：材料 → 55%、烤麵包 → 60%（召喚怪 82%）、裝備 ×1.25。
//    做法：原本那一次判定照舊，另加一次「補差」判定（期望值剛好補到新數字）。
var STG67={peaca:{mat:.52,food:.56,foodS:.80,gear:1.15},peacaf2:{mat:.55,food:.60,foodS:.82,gear:1.25}};
function stg67(){try{if(RUN.bonus)return null;var id=STG[RUN.st]&&STG[RUN.st].id;return STG67[id]||null}catch(e){return null}}
window.m2Drop=(function(o){return function(m){var r=o.apply(this,arguments);try{var c=stg67();if(c&&m&&m.kind!=='pillar'){var D=DIF();
  if(Math.random()<c.mat-0.45)lootPush(CH(['clay','stone','herb','clay','pot']),m);
  if(Math.random()<(m.summon?c.foodS-0.75:c.food-0.5))lootPush('food',m);
  if(Math.random()<(m.str?0.05:0.03)*(1+D.drop)*(c.gear-1))lootPush('gear',m,{it:rollDrop()});}}catch(e){console.warn('[bal1 d67]',e)}return r}})(window.m2Drop);
window.__bal1.stg67=STG67;window.__bal1.pose=POSE;
})();
