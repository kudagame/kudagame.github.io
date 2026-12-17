// rec17：夾夾 SP23 鼠王的乳酪權杖（誘餌之香＋鼠王的子民）。無 DEV。
// rec20：不再畫「咬」字徽章（t1390u：這個字不行不如不放）。每口仍有傷害數字與 m.flash。
(function(){
if(typeof SPW==='undefined')return;
Object.assign(SPW,{
  SP23:{n:'鼠王的乳酪權杖',c:'h',r:5,st:['mine'],src:'any',d:2,a:'誘餌之香＋鼠王的子民',
    tx:'每 12 秒，乳酪香氣把 220px 內的小怪往自己吸 40px。每 10 秒從權杖下竄出小老鼠（場上每 2 隻帶夾夾負面狀態的敵人多 1 隻；帶她負面狀態的敵人倒下時 30% 再叫 1 隻；同時最多 3 隻）。小老鼠 0.4 秒跑到「有痛楚的敵人」（沒有就最近的），咬 3 口（間隔 0.8 秒，每口 1,150×wm，吃角色數值、各自擲暴擊、不算連擊、不觸發追擊），每口把痛楚延長 1 秒（不加層數、不超過原本長度）；首領：傷害 ×0.5、延長 0.5 秒。咬完鑽回地下。走寵物路徑（不觸發慈悲之觸、不能被打）。撿到食物時乳酪被啃一角，3 秒移速 +15%。'}
});
if(typeof window.m2Assets==='function'){
  window.m2Assets=(function(o){return function(){
    var a=o();
    ['fx_sp23_mouse_3f','fx_sp23_mouse_out_3f','fx_sp23_mouse_in_3f',
     'fx_sp23_bite','fx_sp23_crumb_a','fx_sp23_crumb_b','fx_sp23_dirt_a','fx_sp23_dirt_b','fx_sp23_dirt_c'].forEach(function(n){if(a.indexOf(n)<0)a.push(n);});
    return a;
  };})(window.m2Assets);
}

var LURE_CD=12, LURE_R=220, LURE_PULL=40, MICE_CD=10, MICE_MAX=3, RUN_T=0.4, BITE_GAP=0.8, BITES=3, BITE_V=1150, DEATH_P=0.30, FOOD_MS=0.15, FOOD_T=3;

function on(){try{return typeof HEROK!=='undefined'&&HEROK==='heal'&&typeof GS!=='undefined'&&GS.sp==='SP23';}catch(e){return false;}}
function H(){try{return (typeof hlS==='function')?hlS():(S0&&S0.P&&S0.P.hl);}catch(e){return null;}}
function trash(m){return m&&!m.gone&&!m.dying&&m.kind!=='boss'&&m.kind!=='pillar';}
function live(m){return m&&!m.gone&&!m.dying;}
function dist(m,x,y){return Math.hypot((m.x-x),(m.y-y));}

function lure(s){
  var P=s.P,t=s.t,h=H(); if(!h)return;
  if(h.sp23LureT==null)h.sp23LureT=t+1.2;
  if(t<h.sp23LureT)return;
  h.sp23LureT=t+LURE_CD;
  var n=0;
  for(var i=0;i<(s.mobs||[]).length;i++){
    var m=s.mobs[i]; if(!trash(m))continue;
    var d=dist(m,P.x,P.y); if(d>LURE_R||d<4)continue;
    var k=LURE_PULL/d; m.x+= (P.x-m.x)*k; m.y+=(P.y-m.y)*k; n++;
  }
  if(n) scent(s,P.x,P.y);
}

function scent(s,x,y){
  var t=s.t;
  for(var i=0;i<18;i++){
    var an=i/18*Math.PI*2+(t%7), r=16+i%5*6;
    (s.parts=s.parts||[]).push({x:x+Math.cos(an)*r,y:y-30+Math.sin(an)*r*0.45,vx:Math.cos(an)*40,vy:-20-i%3*12,g:40,life:0.55,t0:t,c:i%2?[255,236,150]:[250,206,76],sz:1,drag:2});
  }
}

function nMice(s){
  return (s.hlMice||[]).filter(function(m){return !m.dead;}).length;
}
function spawn(s,fromDeath){
  if(!on())return;
  if(nMice(s)>=MICE_MAX)return;
  var P=s.P,t=s.t, tip=null;
  try{if(typeof hlTip==='function')tip=hlTip('idle0');}catch(e){}
  var x=P.x+(P.face||1)*16, y=P.y;
  if(tip){x=tip.x; y=P.y;}
  (s.hlMice=s.hlMice||[]).push({x:x,y:y,sx:x,sy:y,t0:t,st:'out',bites:0,next:t+0.16,tg:null,face:P.face||1,dead:0,fromDeath:!!fromDeath});
  dirt(s,x,y);
}

function dirt(s,x,y){
  var t=s.t, names=['fx_sp23_dirt_a','fx_sp23_dirt_b','fx_sp23_dirt_c'];
  for(var i=0;i<3;i++){
    (s.hlfx=s.hlfx||[]).push({k:'sp23_spr',t0:t,x:x+(i-1)*6,y:y-4,h:8,im:names[i],life:0.35});
  }
}
function biteHead(m){
  if(!m)return {x:0,y:0};
  var side=1;
  try{if(typeof S0!=='undefined'&&S0.P&&m.x<S0.P.x)side=-1;}catch(e){}
  var x=m.x+46*side;
  if(m.kind==='boss')return {x:x,y:m.y-(m.h||0)-180};
  if(m.kind==='pillar')return {x:x,y:m.y-100};
  return {x:x,y:m.y-88};
}
function crumbs(s,m){
  var t=s.t, p=biteHead(m);
  // 不再畫「咬」字徽章（t1390u：這個字不行不如不放）；傷害數字與 m.flash 仍由 biteDmg 處理
  ['fx_sp23_crumb_a','fx_sp23_crumb_b'].forEach(function(n,i){
    (s.hlfx=s.hlfx||[]).push({k:'sp23_spr',t0:t,x:p.x+(i?10:-10),y:p.y+8,h:16,im:n,life:0.35});
  });
}

function pickTg(s,mx,my){
  var t=s.t, bestP=null,bdP=1e9,best=null,bd=1e9;
  for(var i=0;i<(s.mobs||[]).length;i++){
    var m=s.mobs[i]; if(!live(m)||m.kind==='pillar')continue;
    var d=dist(m,mx,my);
    if(m.hlPainU>t && d<bdP){bdP=d;bestP=m;}
    if(d<bd){bd=d;best=m;}
  }
  return bestP||best;
}

function biteDmg(m){
  var s=S0,t=s.t,crit=false;
  try{
    var cr=(typeof m2Crit==='function'?m2Crit(m): (GS&&GS.crit)||0);
    if(typeof buffed==='function'&&buffed())cr+=(0.55-0.32);
    crit=Math.random()<cr;
  }catch(e){}
  var v=BITE_V;
  try{v=m2Dmg(BITE_V,m,'sp23',crit);}catch(e){v=Math.round(BITE_V*((GS&&GS.wm)||(typeof HL!=='undefined'&&HL.wm)||1)*(crit?1.5:1));}
  if(m.kind==='boss')v=Math.round(v*0.5);
  if(v<1)v=1;
  m.hp-=v;
  m.flash=t+0.07;
  var hy=m.kind==='boss'?m.y-m.h-330:m.y-(m.h||0)-150;
  (s.dmg=s.dmg||[]).push({t:t,x:m.x,y:hy,v:v,crit:crit,label:crit?'暴擊':'',zj:false,pet:true});
  try{if(typeof statHit==='function')statHit(v,crit,false);}catch(e){}
  if(m.hp<=0&&!m.dying&&typeof mobDie==='function')mobDie(m);
  extendPain(m, t, m.kind==='boss');
  return v;
}

function extendPain(m,t,boss){
  if(!m.hlPain||!m.hlPain.length)return;
  var add=boss?0.5:1;
  var cap=4;
  try{if(typeof HL!=='undefined'&&HL.pu&&HL.pu.painT)cap=HL.pu.painT;}catch(e){}
  for(var i=0;i<m.hlPain.length;i++){
    var p=m.hlPain[i];
    p.until=Math.min(p.until+add, t+cap);
  }
  var mx=0;
  for(var j=0;j<m.hlPain.length;j++)if(m.hlPain[j].until>mx)mx=m.hlPain[j].until;
  m.hlPainU=mx;
}

function stepMice(s,dt){
  var t=s.t, L=s.hlMice||[];
  for(var i=0;i<L.length;i++){
    var r=L[i]; if(r.dead)continue;
    var age=t-r.t0;
    if(r.st==='out'){
      if(age>=0.18){r.st='run'; r.tg=pickTg(s,r.x,r.y); r.tRun=t; r.tx=r.tg?r.tg.x:r.x+(r.face||1)*40; r.ty=r.tg?r.tg.y:r.y;}
    }else if(r.st==='run'){
      if(r.tg&&live(r.tg)){r.tx=r.tg.x; r.ty=r.tg.y;}
      var u=Math.min(1,(t-(r.tRun||r.t0))/RUN_T);
      r.x=r.sx+(r.tx-r.sx)*u; r.y=r.sy+(r.ty-r.sy)*u;
      r.face=(r.tx>=r.x)?1:-1;
      if(u>=1){r.st='bite'; r.bites=0; r.next=t; r.x=r.tx; r.y=r.ty;}
    }else if(r.st==='bite'){
      if(t>=r.next){
        if(r.tg&&live(r.tg)){biteDmg(r.tg); crumbs(s,r.tg); r.bites++;}
        else {r.bites=BITES;}
        r.next=t+BITE_GAP;
        if(r.bites>=BITES){r.st='in'; r.tIn=t; dirt(s,r.x,r.y);}
      }
    }else if(r.st==='in'){
      if(t-(r.tIn||t)>=0.2)r.dead=1;
    }
  }
  s.hlMice=L.filter(function(m){return !m.dead;});
}

function maybeSpawn(s){
  var h=H(),t=s.t; if(!h)return;
  if(h.sp23MiceT==null)h.sp23MiceT=t+2.0;
  if(t<h.sp23MiceT)return;
  h.sp23MiceT=t+MICE_CD;
  var deb=0;
  try{
    for(var i=0;i<(s.mobs||[]).length;i++){
      var m=s.mobs[i];
      if(live(m)&&typeof hlDebuffed==='function'&&hlDebuffed(m,t))deb++;
    }
  }catch(e){}
  var n=1+Math.floor(deb/2);
  for(var k=0;k<n;k++)spawn(s,false);
}

function deathSpawn(s){
  var t=s.t;
  for(var i=0;i<(s.mobs||[]).length;i++){
    var m=s.mobs[i];
    if(!m||m.sp23Die)continue;
    if((m.dying||m.gone)&&m.kind!=='pillar'){
      m.sp23Die=1;
      var deb=false;
      try{deb=typeof hlDebuffed==='function'&&hlDebuffed(m,t-0.6);}catch(e){}
      if(deb&&Math.random()<DEATH_P)spawn(s,true);
    }
  }
}

function foodBuff(s,dt){
  var h=H(); if(!h)return;
  if(h.sp23FoodSeen==null)h.sp23FoodSeen=s.food||0;
  if((s.food||0)>h.sp23FoodSeen){
    h.sp23FoodU=s.t+FOOD_T;
    h.sp23Nibble=s.t;
  }
  h.sp23FoodSeen=s.food||0;
  if(h._msOn&&s.t>=(h.sp23FoodU||0)){
    try{GS.ms=Math.max(0,(GS.ms||0)-FOOD_MS);}catch(e){}
    h._msOn=0;
  }
  if(!h._msOn&&s.t<(h.sp23FoodU||0)){
    try{GS.ms=(GS.ms||0)+FOOD_MS;}catch(e){}
    h._msOn=1;
  }
}

if(typeof window.m2Step==='function'){
  window.m2Step=(function(o){return function(dt){
    o.apply(this,arguments);
    try{
      var s=typeof S0!=='undefined'?S0:null;
      if(!s||!s.P||!on())return;
      lure(s); maybeSpawn(s); deathSpawn(s); stepMice(s,dt); foodBuff(s,dt);
    }catch(e){}
  };})(window.m2Step);
}

function blitCell(im, cell, n, dx, dy, face){
  if(!im||!im.complete||!im.naturalWidth)return;
  var cw=Math.round(im.naturalWidth/n), ch=im.naturalHeight;
  var sx=cell*cw;
  var Xg=typeof X!=='undefined'?X:null; if(!Xg)return;
  Xg.save();
  if(face<0){Xg.translate(dx,dy); Xg.scale(-1,1); Xg.drawImage(im,sx,0,cw,ch,-Math.floor(cw/2),-ch+4,cw,ch);}
  else Xg.drawImage(im,sx,0,cw,ch,dx-Math.floor(cw/2),dy-ch+4,cw,ch);
  Xg.restore();
}

function img(n){try{return (typeof IMG!=='undefined')&&IMG[n];}catch(e){return null;}}

if(typeof window.hlTop==='function'){
  window.hlTop=(function(o){return function(SX,shy){
    o.apply(this,arguments);
    try{
      var s=S0; if(!s)return;
      var t=s.t, mice=s.hlMice||[];
      for(var i=0;i<mice.length;i++){
        var r=mice[i], fr=0, im=null, n=3;
        if(r.st==='out'){im=img('fx_sp23_mouse_out_3f'); fr=Math.min(2,Math.floor((t-r.t0)/0.06));}
        else if(r.st==='in'){im=img('fx_sp23_mouse_in_3f'); fr=Math.min(2,Math.floor((t-(r.tIn||t))/0.06));}
        else if(r.st==='bite'){im=img('fx_sp23_mouse_3f'); fr=2;}
        else {im=img('fx_sp23_mouse_3f'); fr=((Math.floor(t*12)%2)); n=3;}
        if(im)blitCell(im,fr,n,Math.round(SX(r.x)),Math.round(r.y+shy),r.face||1);
      }
      // one-shot sprites
      var fx=s.hlfx||[];
      for(var j=0;j<fx.length;j++){
        var e=fx[j];
        if(e.k==='sp23_bite'){e.dead=1;continue;}
        if(e.k!=='sp23_spr')continue;
        var age=t-e.t0; if(age>(e.life||0.35)){e.dead=1;continue;}
        var im2=img(e.im); if(!im2||!im2.complete)continue;
        var a=1-age/(e.life||0.35);
        if(typeof X!=='undefined'){X.save();X.globalAlpha=Math.max(0,a);X.drawImage(im2,Math.round(SX(e.x)-im2.naturalWidth/2),Math.round(e.y-(e.h||0)+shy-im2.naturalHeight/2));X.restore();}
      }
      // nibble mark at tip during food buff
      var h=H();
      if(h&&s.t<(h.sp23FoodU||0)&&typeof hlTip==='function'){
        var tp=hlTip('idle0');
        if(tp&&typeof X!=='undefined'){
          X.fillStyle='rgba(26,16,22,0.9)';
          X.fillRect(Math.round(SX(tp.x)+4),Math.round(tp.y-tp.h+shy-2),3,3);
        }
      }
    }catch(e){}
  };})(window.hlTop);
}
})();
