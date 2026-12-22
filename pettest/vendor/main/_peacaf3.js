/* 貝卡遺跡・亡者大反攻（主線第八關）rec7 本地接入。4 區 4 王；第九關（塔巴勒塔斯）保留。紅圈是引擎 UI。
   區：8-1 pv1→pvb1 復活的護衛騎士｜8-2 pv2→pvb2 指揮官空洞騎士｜8-3 pv3→pvb3 復活的巨魔｜8-4 pv4→pvb4 大巫妖
   機關：8-1 聖水感染條（滿了受到傷害 +30%，撿聖水清空）；8-1／8-2 小怪路上的橙色光柱。 */
'use strict';
(function(){
const PATH={pv1:'peaca1',pv2:'peaca4',pv3:'peaca5',pv4:'peaca6'};
const ROOM={pvb1:'pf3hex',pvb2:'pf3oct',pvb3:'pf3hex',pvb4:'pf3hall'};
const BG=Object.assign({},PATH,ROOM);
const WWD={pv1:2560,pv2:2560,pv3:2560,pv4:2560,pvb1:1280,pvb2:1280,pvb3:1280,pvb4:1280};
const NAMES={pv1:['亡者大反攻・石像墓道','OATH DEPTHS 8-1'],pvb1:['亡者大反攻・六芒星石台','VENGEFUL BLADE'],
  pv2:['亡者大反攻・翼像長廊','OATH DEPTHS 8-2'],pvb2:['亡者大反攻・八角火盆台','FADED OATH'],
  pv3:['亡者大反攻・暗廳圓台','OATH DEPTHS 8-3'],pvb3:['亡者大反攻・六芒星石台（雷）','THE TROLL'],
  pv4:['亡者大反攻・魂泉長廊','OATH DEPTHS 8-4'],pvb4:['亡者大反攻・長條石板大廳','ARCHLICH']};
const NEXT={pv1:'pvb1',pvb1:'pv2',pv2:'pvb2',pvb2:'pv3',pv3:'pvb3',pvb3:'pv4',pv4:'pvb4'};
const isPF3=n=>!!WWD[n||(typeof S0!=='undefined'&&S0&&S0.stage)];
// ---- 數值（平衡：見 rec7 報告；K_HP／K_DMG 是第八關小怪對第七關的倍率） ----
const T8={K_HP:1.7,K_DMG:1.25,INF_MUL:1.30};
const TRASH={pv1:[['king_infantry',2],['king_archer',1],['tomb_hound',2]],pv2:[['tomb_hound',2],['king_infantry',1],['ghost_caster',1]],
  pv3:[['king_infantry',2],['tomb_hound',1],['ghost_executor',1]],pv4:[['ghost',2],['ghost_caster',1],['ghost_chaser',1]],
  pvb1:[['king_infantry',1]],pvb2:[['tomb_hound',1]],pvb3:[['king_infantry',1]],pvb4:[['ghost_caster',1]]};
const pick=st=>{const f=[];for(const [k,n] of (TRASH[st]||TRASH.pv1))for(let i=0;i<n;i++)f.push(k);return f[Math.floor(Math.random()*f.length)]};
// ---- 四王 ----
const ROWS=['idle','walk','attack','hurt','down','entrance','skill1','skill2'];
const NF={idle:4,walk:4,attack:6,hurt:2,down:4,entrance:4,skill1:6,skill2:6};
const FPS={idle:6,walk:8,attack:12,hurt:10,down:6,entrance:6,skill1:10,skill2:10};
const BOSS={
  pf3_knight:{nm:'復活的護衛騎士',ttl:'復仇之刃',img:'g7_knight',over:'g7_knight_red',ent:'g7_knight_pillar',ax:140,ay:237,hp:3700000,dmg:[1300,1450,1650],spd:120,keep:120,col:[220,70,90],
    say:['……守了這麼久，終於有人來了。','復仇之刃，不會再收回鞘裡。'],sum:['king_infantry','king_infantry'],sp:{k:'SP08',b:'SP11',a:'SP16',h:'SP21'},slot:['w','b']},
  pf3_hollow:{nm:'指揮官空洞騎士',ttl:'褪色誓約的',img:'g7_hollow',ax:129,ay:238,hp:4100000,dmg:[1700,1850,2050],spd:120,keep:120,col:[230,60,60],
    say:['……','（鐵甲裡沒有聲音，只有紅光在燒。）'],sum:['tomb_hound','tomb_hound'],sp:{k:'SP04',b:'SP09',a:'SP15',h:'SP19'},slot:['b','p']},
  pf3_troll:{nm:'復活的巨魔',ttl:'',img:'g7_troll',ax:130,ay:219,hp:3900000,dmg:[1750,1900,2100],spd:135,keep:120,col:[170,90,230],
    say:['嘎啊啊啊——！','必然的雷譴！'],sum:['king_infantry','king_infantry'],sp:{k:'SP05',b:'SP12',a:'SP14',h:'SP18'},slot:['w','s']},
  pf3_lich:{nm:'大巫妖',ttl:'',img:'g7_lich',ax:118,ay:214,hp:4500000,dmg:[1350,1500,1700],spd:95,keep:380,col:[190,90,240],
    say:['羊角下的火，比你的燈更久。','黑暗火焰風暴。'],sum:['ghost_caster','ghost_caster'],sp:{k:'SP06',b:'SP13',a:'SP17',h:'SP22'},slot:['r','n']}
};
const CTR={   // 近身懲罰（貼身太久就反擊）：need＝貼身累積秒數、wind＝蓄力、r＝震波半徑、mul＝傷害倍率
  pf3_hollow:{need:2.8,wind:0.70,r:250,mul:0.9,anim:'skill2',say:'紅光震退！'},
  pf3_troll:{need:2.6,wind:0.75,r:270,mul:1.0,anim:'skill1',say:'怒踏！'},
  pf3_lich:{need:2.2,wind:0.65,r:240,mul:0.9,anim:'skill1',say:'別靠近我。'}};
// ---- 生活動作（登場後、開打前的一小段：王看到玩家的反應）；玩家先出手就立刻中斷 ----
const LACTS=[['surprised'],['nod'],['angry'],['scared'],['shake'],['sleep'],['tired'],['wave'],['proud'],['talk']];
const LIFE={
  clawwing:{img:'g8_clawwing',ax:128,ay:236,seq:[['surprised',0.8],['angry',1.0]]},
  metalogre:{img:'g8_metalogre',ax:128,ay:236,seq:[['sleep',1.4],['surprised',0.6],['angry',0.8]],say:['復活的金屬食人魔','（被腳步聲吵醒了。）']},
  tomb_banshee:{img:'g8_banshee',ax:128,ay:236,seq:[['talk',1.6],['shake',0.8],['angry',0.8]]},
  death_scythe:{img:'g8_scythe',ax:128,ay:236,seq:[['proud',1.2],['nod',0.7]]},
  tomb_captain:{img:'g8_captain',ax:128,ay:236,seq:[['talk',1.0],['wave',0.9]],say:['復活的步兵隊長','近衛——上！']},
  pf3_hollow:{img:'g6_hollow',ax:129,ay:238,seq:[['tired',1.0],['shake',0.8],['angry',0.8]],say:['','（鐵甲垂下頭，又慢慢抬起來。）']},
  pf3_knight:{img:'g6_knight',ax:140,ay:237,seq:[['nod',0.8],['proud',1.0]],say:['','（護衛騎士舉劍行禮，赤紅的刀光亮了起來。）']},
  pf3_troll:{img:'g6_troll',ax:130,ay:219,seq:[['sleep',1.2],['surprised',0.6],['angry',0.9]],say:['復活的巨魔','（打呼聲停了……）']},
  pf3_lich:{img:'g6_lich',ax:118,ay:214,seq:[['talk',1.4],['shake',0.7],['angry',0.8]]}};
const LFPS=3;
function lifeOn(m){const L=m&&m.life;return !!L&&S0.t>=L.t0&&S0.t<L.t1}
function lifeName(L,m){const e=S0.t-m.life.t0;let acc=0;for(const [a,d] of m.life.seq){if(e<acc+d){const f=Math.floor((e-acc)*LFPS)%2;return L.img+'_life_'+a+'_'+(f?'02':'01')}acc+=d}const a=m.life.seq[m.life.seq.length-1][0];return L.img+'_life_'+a+'_02'}
function lifeStart(m,t0){const L=LIFE[m.kind],tot=L.seq.reduce((a,b)=>a+b[1],0);m.life={t0,t1:t0+tot,seq:L.seq};m.__life=1;m.frz=Math.max(m.frz||0,t0+tot);
  if(L.say)setTimeout0(Math.max(0,t0-S0.t)+0.1,()=>sub(L.say[0],L.say[1],1.8));(window.__pf3life=window.__pf3life||[]).push({k:m.kind,st:S0.stage,t0:+t0.toFixed(2),t1:+(t0+tot).toFixed(2)})}
function lifeCut(m){const t=S0.t;m.life.t1=t;m.frz=Math.min(m.frz||0,t+0.15);const b=S0.boss;if(b&&b.m===m){if(b.pf3)b.entU=Math.min(b.entU,t);if(b.nextAtk>t+0.8)b.nextAtk=t+0.8}}
function lifeScan(){const s=S0;if(!s||!s.mobs)return;
  for(const m of s.mobs){if(m.__life||!LIFE[m.kind]||BOSS[m.kind]||m.dying||!m.enterUntil)continue;
    lifeStart(m,Math.max(s.t,m.enterUntil));const b=s.boss;if(b&&b.m===m&&b.peacaf2)b.nextAtk=Math.max(b.nextAtk,m.life.t1+0.6)}}
const ROOMBOSS={pvb1:'pf3_knight',pvb2:'pf3_hollow',pvb3:'pf3_troll',pvb4:'pf3_lich'};
const LI={}; const LIMG=n=>{if(!LI[n]){const i=new Image();i.src='a/'+n+'.png';LI[n]=i}return LI[n]};
const ok=i=>i&&i.complete&&i.naturalWidth>0;
const seq=(p,n)=>Array.from({length:n},(_,i)=>p+String(i).padStart(2,'0'));
const FXN={redwave:seq('g7_fx_redwave_',4),bolt:seq('g7_fx_bolt_',4),op:seq('g7_fx_opillar_',6),hw:seq('g7_holywater_',2),
  lbolt:seq('g6_lich_fx_bolt_',4),vortex:seq('g6_lich_fx_vortex_',6),claw:seq('g6_lich_fx_claw_',6)};
const im=n=>(typeof IMG!=='undefined'&&IMG[n]&&IMG[n].width)?IMG[n]:LIMG(n);

function installTables(){
  for(const k in WWD) STAGES[k]={img:BG[k],ww:WWD[k],name:NAMES[k][0],layers:1};
  Object.assign(ENDT,NEXT);
  for(const k in BOSS) MOBHP[k]=BOSS[k].hp;
  const H=(trig,lock,spawn,extra)=>({trig,lock,spawn,extra});
  WAVESET.pv1=[H(0,[0,0],[['king_infantry',1],['king_infantry',-1],['king_archer',1],['tomb_hound',1],['tomb_hound',-1]],1),
    H(1000,[740,740],[['tomb_mimic',1],['king_infantry',-1],['king_archer',1],['king_archer',-1],['tomb_hound',1]],1),
    H(1700,[-1,-1],[['clawwing',-1],['king_infantry',1]],0)];
  WAVESET.pv2=[H(0,[0,0],[['tomb_hound',1],['tomb_hound',1],['tomb_hound',-1],['king_infantry',1],['king_infantry',-1]],1),
    H(1000,[740,740],[['ghost_caster',1],['king_archer',-1],['king_archer',1],['ghost_executor',-1],['tomb_hound',1]],1),
    H(1700,[-1,-1],[['ghost_executor',1],['ghost_executor',-1],['ghost_chaser',1]],0)];
  WAVESET.pv3=[H(0,[0,0],[['king_infantry',1],['king_infantry',-1],['tomb_hound',1],['tomb_hound',-1]],1),
    H(1100,[740,740],[['ghost_executor',1],['king_archer',-1],['king_infantry',1],['ghost_caster',-1]],1),
    H(1800,[-1,-1],[['tomb_captain',-1],['tomb_hound',1]],0)];
  WAVESET.pv4=[H(0,[0,0],[['ghost',1],['ghost',-1],['ghost_caster',1],['ghost_caster',-1]],1),
    H(900,[640,640],[['wrath_soul',1],['ghost_chaser',-1],['ghost',1],['ghost',-1]],1),
    H(1700,[-1,-1],[['wrath_soul',-1],['ghost_caster',1],['ghost_executor',1],['ghost_chaser',-1]],1)];
  for(const k in ROOM) WAVESET[k]=[];
  for(const k in WWD){YBAND[k]=[480,640];MUSIC[k]=k.indexOf('pvb')===0?'m_b4':'m_b4'}
}
function wrapAssets(){
  const old=window.m2Assets;
  window.m2Assets=function(){
    const L=old();
    for(const n of ['pf3hex','pf3oct','pf3hall']) L.push(n,n+'_sky',n+'_far',n+'_mid',n+'_ground',n+'_fg');
    for(const k in BOSS){L.push(BOSS[k].img);if(BOSS[k].over)L.push(BOSS[k].over);if(BOSS[k].ent)L.push(BOSS[k].ent)}
    for(const k in FXN) L.push(...FXN[k]);
    for(const k in LIFE)for(const [a] of LACTS)L.push(LIFE[k].img+'_life_'+a+'_01',LIFE[k].img+'_life_'+a+'_02');
    return L;
  };
}
// ---- 背景（M2 分層視差） ----
function drawBG(cx0,shy){
  const n=BG[S0.stage]; const sky=IMG[n+'_sky'],far=IMG[n+'_far'],mid=IMG[n+'_mid'],gr=IMG[n+'_ground'];
  X.fillStyle='#000';X.fillRect(0,0,W,H);
  const tile=(i,off)=>{if(!i||!i.width)return;const tw=i.width;let x=-(off%tw);if(x>0)x-=tw;while(x<W){X.drawImage(i,0,0,tw,i.height,x,shy,tw,i.height);x+=tw}};
  tile(sky,Math.floor(cx0*0.20)); tile(far,Math.floor(cx0*0.40));
  if(mid&&mid.width)X.drawImage(mid,cx0,0,W,H,0,shy,W,H);
  if(gr&&gr.width)X.drawImage(gr,cx0,0,W,Math.min(320,gr.height),0,400+shy,W,Math.min(320,gr.height));
  if(S0.stage==='pvb3'){X.save();X.globalAlpha=0.10;X.fillStyle='rgb(120,60,200)';X.fillRect(0,shy,W,H);X.restore()} // 巨魔場：紫雷色調
}
function drawFG(cx0,shy){const fg=IMG[BG[S0.stage]+'_fg'];if(fg&&fg.width)X.drawImage(fg,cx0,0,W,H,0,shy,W,H)}
function wrapDrawWorld(){
  const old=window.drawWorld;
  window.drawWorld=function(){
    const s=S0;let patched=false;const orig=X.drawImage;
    if(s&&isPF3(s.stage)){
      X.drawImage=function(){
        if(!patched&&arguments[0]===IMG[STAGES[s.stage].img]){patched=true;const [shx,shy]=shakeOff(s.t);drawBG(clamp(Math.round(s.cam)+shx,0,CAMMAX),shy);return}
        return orig.apply(this,arguments);
      };
    }
    let r;try{r=old()}finally{X.drawImage=orig}
    if(s&&isPF3(s.stage)&&r)drawFG(r[0],r[1]);
    return r;
  };
}
// ---- 出怪 ----
function buff(m){
  if(!m||m.__pf3||!S0||!isPF3(S0.stage)||BOSS[m.kind])return m;
  m.__pf3=1; let k=T8.K_HP;
  if(m.kind==='clawwing'||m.kind==='tomb_captain'){k=0.5;m.pf3elite=1}   // 精英：中王血量減半
  m.hp=m.hpmax=Math.round(m.hpmax*k); return m;
}
function wrapSpawn(){
  const old=window.spawnMob;
  window.spawnMob=function(kind,side){
    if(S0&&isPF3(S0.stage)&&(kind==='sword'||kind==='bow'))kind=pick(S0.stage);
    return buff(old(kind,side));
  };
}
// ---- 區域開場 ----
function onStage(n){
  if(!isPF3(n))return;
  const s=S0; s.P.y=clamp(s.P.y,YMIN,YMAX); s.pf3={inf:0,infMax:0,hw:[],hwT:s.t+6,op:[],opT:s.t+4,fx:[],proj:[],rings:[],warn:0};
  if(!ROOMBOSS[n])card(NAMES[n][0],NAMES[n][1],1.8);else s.npc=null;   // 王場不出商人、只出王名卡
  if(n==='pv1')setTimeout0(1.0,()=>sub('','石像後面傳來咳嗽聲。這一層的屍氣會傳染。',2.8));
  if(n==='pv2')setTimeout0(0.8,()=>sub('','地縫裡的橙光，一陣一陣往上衝。',2.4));
  if(ROOMBOSS[n])setupBoss(ROOMBOSS[n]);
}
function wrapOnStage(){const old=window.m2OnStage;window.m2OnStage=function(n){old(n);onStage(n)}}
// ---- 王 ----
function setupBoss(kind){
  const s=S0,t=s.t,B=BOSS[kind];
  s.lock=[0,0]; s.st={dmg:0,maxHit:0,hits:0,crits:0,zj:0,t0:t}; s.bossT0=t;
  const m=mob(kind,880,560); m.face=-1; m.enter=false; m.pf3boss=1; m.r=96;
  m.hp=m.hpmax=Math.round(B.hp*(DIF().hp||1));
  s.mobs.push(m);
  s.boss={m,pf3:1,kind,nextAtk:t+2.6,atk:null,ph:{},enr:0,buffU:0,entU:t+NF.entrance/FPS.entrance+0.2,t0:t};
  if(LIFE[kind]){lifeStart(m,s.boss.entU);s.boss.entU=m.life.t1;s.boss.nextAtk=Math.max(s.boss.nextAtk,m.life.t1+0.6)}
  s.P.hp=HPMAX; s.P.rh=Math.max(s.P.rh||0,1);
  card(B.nm,B.ttl||'BOSS',2.0);
  setTimeout0(0.5,()=>sub(B.nm,B.say[0],2.6));
}
const BD=k=>Math.round(CH(BOSS[k].dmg)*(DIF().dmg||1));
const teleT=x=>x*(DIF().tele||1);
let CURMV=null,SRC=null;
function tele(x,y,r,dt,dmg,o){const s=S0,t=s.t;const c=Object.assign({x:clamp(x,40,WW-40),y:clamp(y,YMIN,YMAX),r,t0:t,t1:t+teleT(dt),dmg,big:r>=130,mv:CURMV},o||{});s.tele.push(c);return c}
function atk(b,k,anim,dur,hitAt){const t=S0.t;b.atk={k,anim,t0:t,animT:t+Math.max(0,hitAt-3/FPS[anim]),end:t+Math.max(dur,hitAt+0.45),hitAt,done:0}}
function chooseMove(b,m){
  const P=S0.P,d=Math.abs(P.x-m.x),k=b.kind,f=m.hp/m.hpmax,r=Math.random();
  if(k==='pf3_knight'){if(d<190&&r<0.5)return 'slash';return r<0.55?'dash':'wave'}
  if(k==='pf3_hollow'){if(t()<(b.lockU||0))return r<0.5?'burst':'empower';if(t()<b.buffU)return d<200?'punch':(r<0.5?'burst':'punch');return r<0.3?'empower':(d<210?(r<0.7?'punch':'burst'):'burst')}
  if(k==='pf3_troll'){if(t()<(b.lockU||0))return r<0.5?'slam':'thunder';if(d<180&&r<0.45)return 'chop';return r<0.6?'slam':'thunder'}
  if(k==='pf3_lich'){if(d<220&&r<0.5)return 'nova';return r<0.45?'mbolt':(r<0.75?'storm':'claw')}
}
const t=()=>S0.t;
function startMove(b,m,mv){CURMV=b.kind.slice(4)+':'+mv;try{startMove0(b,m,mv)}finally{CURMV=null}}
function startMove0(b,m,mv){
  const s=S0,P=s.P,T=s.t,k=b.kind,D=BD(k),f=m.hp/m.hpmax,low=f<=0.4;
  m.face=P.x>=m.x?1:-1;
  if(mv==='slash'){const c=tele(m.x+m.face*110,m.y,150,0.80,D);atk(b,mv,'attack',0.9,c.t1-T)}
  if(mv==='dash'){const tx=clamp(P.x-m.face*60,120,WW-120),ty=clamp(P.y,YMIN+6,YMAX-6),n=4,T1=0.95;
    for(let i=1;i<=n;i++)tele(m.x+(tx-m.x)*i/n,m.y+(ty-m.y)*i/n,95,T1,i===n?D:Math.round(D*0.7),{g:'dash'+T});
    atk(b,mv,'skill1',1.25,T1*(DIF().tele||1)); b.atk.from=[m.x,m.y]; b.atk.to=[tx,ty]}
  if(mv==='wave'){atk(b,mv,'skill2',1.0,0.55); b.atk.n=low?3:(f<=0.7?2:1)}
  if(mv==='punch'){const c=tele(m.x+m.face*85,m.y,105,1.15,D);if(T<b.buffU)tele(m.x+m.face*85,m.y,105,1.35,Math.round(D*0.8),{g:'pu'+T});atk(b,mv,'attack',1.1,c.t1-T)}
  if(mv==='empower'){atk(b,mv,'skill1',0.7,0.4)}
  if(mv==='burst'){const c=tele(m.x,m.y,low?300:260,1.20,Math.round(D*0.95));atk(b,mv,'skill2',1.4,c.t1-T)}
  if(mv==='chop'){const c=tele(m.x+m.face*100,m.y,115,0.85,D);tele(m.x+m.face*100,m.y,105,1.30,Math.round(D*0.7),{g:'ch'+T});atk(b,mv,'attack',1.3,c.t1-T)}
  if(mv==='slam'){let c;for(const [dx,dy] of [[45,0],[130,0],[200,-34],[200,34],[280,0]])c=tele(m.x+m.face*dx,m.y+dy,100,1.0,Math.round(D*0.9),{g:'slam'+T});atk(b,mv,'skill1',1.1,c.t1-T)}
  if(mv==='thunder'){const n=low?7:5,cs=[];for(let i=0;i<n;i++){const a=(i/(n-1)-0.5)*1.2;cs.push(tele(m.x+m.face*(160+120*Math.cos(a)),m.y+130*Math.sin(a)*0.6,105,1.10,D,{g:'th'+T+'_'+i,bolt:1}))}
    cs.push(tele(P.x,P.y,105,1.10,D,{g:'th'+T+'_p',bolt:1}));for(const c of cs)s.pf3.fx.push({k:'bolt',x:c.x,y:c.y,t0:c.t1-0.12,dur:0.5});
    atk(b,mv,'skill2',1.35,1.10*(DIF().tele||1)); sub(BOSS[k].nm,'必然的雷譴！',1.4)}
  if(mv==='mbolt'){atk(b,mv,'attack',0.85,0.42); b.atk.n=low?3:1}
  if(mv==='storm'){const n=low?5:3;for(let i=0;i<n;i++){const c=tele(P.x+(i===0?0:U(-240,240)),P.y+(i===0?0:U(-40,40)),110,1.25,D,{g:'st'+T+'_'+i});s.pf3.fx.push({k:'vortex',x:c.x,y:c.y,t0:T,dur:c.t1-T+0.35})}
    atk(b,mv,'skill1',1.4,1.25*(DIF().tele||1)); if(Math.random()<0.5)sub(BOSS[k].nm,'黑暗火焰風暴。',1.3)}
  if(mv==='counter'){const C=CTR[k];atk(b,mv,C.anim,C.wind+0.6,C.wind);b.atk.warn=1;s.pf3.fx.push({k:'cwarn',x:m.x,y:m.y,t0:T,dur:C.wind,col:BOSS[k].col,r:C.r});if(Math.random()<0.6)sub(BOSS[k].nm,C.say,1.2)}
  if(mv==='nova'){const c=tele(m.x,m.y,230,0.95,D,{big:true});s.pf3.fx.push({k:'vortex',x:m.x,y:m.y,t0:T,dur:c.t1-T+0.35});atk(b,mv,'skill1',1.2,c.t1-T)}
  if(mv==='claw'){for(let j=-1;j<=1;j++)for(let i=0;i<4;i++)tele(P.x-150+i*100+j*30,P.y+j*34,72,1.05,Math.round(D*0.85),{g:'cl'+T+'_'+j});
    atk(b,mv,'skill2',1.3,1.05*(DIF().tele||1))}
}
function hit(b,m){
  const s=S0,P=s.P,a=b.atk,k=b.kind,D=BD(k);
  if(a.k==='counter'){const C=CTR[k];s.pf3.rings.push({x:m.x,y:m.y,t0:s.t,dur:0.42,r:C.r,dmg:Math.round(D*C.mul),col:BOSS[k].col,hit:false,src:k.slice(4)+':counter'});shake(9,0.3);sfx('slam',0.5);
    if(k==='pf3_lich'){const nx=clamp(P.x+(P.x<m.x?1:-1)*-380,140,WW-140);puff(m.x,m.y-90,16,[190,90,240],60,0.5,3);m.x=(Math.abs(nx-P.x)<300)?clamp(P.x+(P.x<640?380:-380),140,WW-140):nx;puff(m.x,m.y-90,16,[190,90,240],60,0.5,3)}}
  if(a.k==='wave'){for(let i=0;i<a.n;i++){const dy=(i-(a.n-1)/2)*38;s.pf3.proj.push({src:'knight:wave',k:'redwave',x:m.x+m.face*80,y:clamp(m.y+dy,YMIN,YMAX),h:90,dir:m.face,v:600,dmg:D,t0:s.t,hit:false})}shake(6,0.2)}
  if(a.k==='empower'){b.buffU=s.t+8;puff(m.x,m.y-120,18,[230,60,60],70,0.6,4);sub('','紅光附體——它變快了。',1.4)}
  if(a.k==='mbolt'){for(let i=0;i<a.n;i++){const dy=(i-(a.n-1)/2)*40;s.pf3.proj.push({src:'lich:mbolt',k:'lbolt',x:m.x+m.face*70,y:clamp(P.y+dy,YMIN,YMAX),h:110,dir:m.face,v:560,dmg:D,t0:s.t,hit:false})}}
}
function stepBoss(dt){
  const s=S0,b=s.boss,T=s.t,P=s.P,m=b.m; stepTele();
  if(!m||m.gone)return;
  if(m.dying){if(T>=m.dieT){m.gone=true}return}
  m.state='walk';m.h=0;m.vh=0;
  if(b.slide&&T<b.slide.until){m.x=clamp(m.x+b.slide.vx*dt,120,WW-120)}
  if(T<b.entU){m.moving=false;return}
  if(T<m.frz)return;
  const B=BOSS[b.kind],f=m.hp/m.hpmax;
  if(f<=0.70&&!b.ph.p70){b.ph.p70=1;summon(b,m,B.sum)}
  if(f<=0.40&&!b.ph.p40){b.ph.p40=1;b.enr=1;summon(b,m,[B.sum[0]]);sub(B.nm,B.say[1],2.2);if(b.kind==='pf3_hollow')b.buffU=T+30}
  const cdk=(b.enr?0.78:1)*(T<b.buffU?0.6:1)*(DIF().cd||1);
  if(b.atk){
    const a=b.atk;m.moving=false;
    if(a.k==='dash'&&T>=a.t0+a.hitAt-0.05){const u=clamp((T-(a.t0+a.hitAt-0.05))/0.22,0,1);m.x=a.from[0]+(a.to[0]-a.from[0])*u;m.y=a.from[1]+(a.to[1]-a.from[1])*u}
    if(!a.done&&T>=a.t0+a.hitAt){a.done=1;hit(b,m)}
    if(T>=a.end){b.atk=null;b.nextAtk=T+U(1.3,2.2)*cdk}
    return;
  }
  const md=Math.hypot(P.x-m.x,(P.y-m.y)*2.2);b.melee=clamp((b.melee||0)+(md<175?dt:-dt*0.5),0,9);
  if(CTR[b.kind]&&b.melee>=CTR[b.kind].need&&!P.dead&&!s.trans&&T>=(b.ctrU||0)){b.melee=0;b.ctrU=T+6;startMove(b,m,'counter');return}
  const want=P.x>=m.x?1:-1; if(T-(m.turnT||0)>0.3){m.face=want;m.turnT=T}
  const keep=B.keep, gx=P.x-want*keep, gy=P.y, dx=gx-m.x, dy=gy-m.y, d=Math.hypot(dx,dy*1.6);
  const spd=B.spd*(T<b.buffU?1.5:1)*(DIF().spd||1);
  m.moving=d>14; if(m.moving){m.x+=dx/d*spd*dt;m.y+=dy/d*spd*0.6*dt}
  m.x=clamp(m.x,120,WW-120); m.y=clamp(m.y,YMIN,YMAX);
  if(T>=b.nextAtk&&!P.dead&&!s.trans)startMove(b,m,chooseMove(b,m));
}
function summon(b,m,list){const s=S0;list.forEach((k,i)=>setTimeout0(0.4+i*0.25,()=>{if(!s.boss||s.boss.m!==m||m.dying)return;const mm=buff(mob(k,clamp(m.x+U(-300,300),80,WW-80),U(YMIN+8,YMAX-8)));mm.enter=false;mm.summon=1;mm.awake=1;mm.face=s.P.x>mm.x?1:-1;s.mobs.push(mm);puff(mm.x,mm.y-40,14,BOSS[b.kind].col,40,0.5,3)}))}
function bossDie(m){
  const s=S0,T=s.t,b=s.boss; if(m.dying)return;
  m.dying=true;m.hp=Math.min(m.hp,0);m.dieT=T+2.0;b.atk=null;s.tele=[];s.pf3.proj=[];s.pf3.rings=[];
  shake(16,0.9);sfx('crit',0.7);
  try{m2BossLoot(m)}catch(e){console.warn('[pf3 loot]',e)}
  for(const o of s.mobs)if(o!==m&&!o.gone&&!o.dying){o.dying=true;o.state='down';o.dieT=T+0.5}
  const B=BOSS[b.kind];
  if(s.stage==='pvb4'){s.winT=T;card('勝利','VICTORY',3.0);setTimeout0(0.8,()=>sub(B.nm,'……火，熄了。',2.6))}
  else{card('擊破',B.nm,2.4);setTimeout0(2.6,()=>{s.mineDone=true;s.lock=null;sub('','石台後面的門開了……往右走 →',3.0)})}
  s.pf3.kills=(s.pf3.kills||0)+1; (window.__pf3log=window.__pf3log||[]).push({k:b.kind,t:+(T-b.t0).toFixed(2),d:RUN.d,hero:HEROK});
}
function stepTele(){
  const s=S0,T=s.t,P=s.P;
  for(const c of s.tele){if(!c.done&&T>=c.t1){c.done=true;if(c.nohurt||c.dmg===0)continue;
    shake(c.big?12:6,0.3);puff(c.x,c.y,c.big?22:9,c.op?[250,150,60]:[200,90,110],c.r,0.6,3);s.fx.push({k:'ring',x:c.x,y:c.y,t0:T,col:c.op?[250,170,70]:[230,90,110],big:!!c.big});
    if(!P.dead&&teleIn(c,P)&&!(c.g&&s.tg[c.g])){if(c.g)s.tg[c.g]=1;SRC=c.op?'pillar':(c.mv||'tele');teleHurtP(c,P);SRC=null}}}
  s.tele=s.tele.filter(c=>T<c.t1+0.5);
}
// ---- 飛行物（刀氣、法彈） ----
function stepRings(){
  const s=S0,P=s.P,G=s.pf3;if(!G||!G.rings)return;
  for(const g of G.rings){const u=(s.t-g.t0)/g.dur;if(u<0||u>1)continue;const rr=30+(g.r-30)*u,d=Math.hypot(P.x-g.x,(P.y-g.y)*2.2);
    if(!g.hit&&!P.dead&&Math.abs(d-rr)<34&&P.h<38){g.hit=true;SRC=g.src;hurtP(g.dmg,P.x,P.y-60);SRC=null}}
  G.rings=G.rings.filter(g=>s.t<g.t0+g.dur+0.15);
}
function stepProj(dt){stepRings();
  const s=S0,P=s.P,L=s.pf3&&s.pf3.proj; if(!L)return;
  for(const p of L){p.x+=p.v*p.dir*dt;if(!p.hit&&Math.abs(p.x-P.x)<40&&Math.abs(p.y-P.y)<30&&P.h<90){p.hit=true;SRC=p.src||p.k;hurtP(p.dmg,P.x,P.y-p.h);SRC=null}}
  s.pf3.proj=L.filter(p=>!p.hit&&p.x>s.cam-160&&p.x<s.cam+W+160);
}
// ---- 聖水感染條（8-1） ----
function stepInf(dt){
  const s=S0,P=s.P,T=s.t,G=s.pf3; if(!(s.stage==='pv1'||s.stage==='pvb1'))return;
  let near=0;for(const m of s.mobs)if(!m.gone&&!m.dying&&Math.abs(m.x-P.x)<220&&Math.abs(m.y-P.y)<60)near++;
  near=Math.min(3,near);
  G.inf=clamp(G.inf+(near?near*2.6:-1.2)*dt,0,100);
  if(G.inf>=70&&!G.warn){G.warn=1;sub('','感染體太多了，需要聖水！',2.4)}
  if(G.inf<40)G.warn=0;
  G.infMax=Math.max(G.infMax,G.inf);
  if(T>=G.hwT&&G.hw.length<2){G.hwT=T+U(10,14);G.hw.push({x:clamp(P.x+U(-420,420),s.cam+90,s.cam+W-90),y:U(YMIN+10,YMAX-10),t0:T})}
  for(const h of G.hw){if(!h.got&&Math.abs(h.x-P.x)<38&&Math.abs(h.y-P.y)<30&&P.h<40){h.got=1;G.inf=0;G.used=(G.used||0)+1;const hv=Math.round(HPMAX*0.06);P.hp=Math.min(HPMAX,P.hp+hv);
    puff(h.x,h.y-20,16,[170,220,255],50,0.6,3);sfx('ready',0.4);s.log&&s.log.push([T,'coin','聖水：感染清除']);if(s.heals)s.heals.push({t:T,v:hv})}}
  G.hw=G.hw.filter(h=>!h.got);
}
function drawInfUI(){
  const s=S0;if(!s||!s.pf3||!(s.stage==='pv1'||s.stage==='pvb1'))return;
  const G=s.pf3,x0=18,y0=162,w=240,f=G.inf/100,full=G.inf>=100;
  X.fillStyle='rgba(10,8,14,0.78)';X.fillRect(x0-4,y0-4,w+8,20);
  X.fillStyle='rgb(30,40,30)';X.fillRect(x0,y0,w,12);
  X.fillStyle=full?((Math.floor(s.t*6)%2)?'rgb(170,220,90)':'rgb(120,170,60)'):'rgb(110,160,70)';X.fillRect(x0,y0,Math.round(w*f),12);
  for(let i=1;i<10;i++){X.fillStyle='rgba(0,0,0,0.35)';X.fillRect(x0+i*w/10,y0,1,12)}
  T(full?'感染！受到傷害 +30%（撿聖水）':'感染度',x0+w+12,y0+6,FN(13),full?[200,255,140]:[220,230,200],2,[0,0,0],'lm');
}
// ---- 橙色光柱（8-1／8-2 小怪路） ----
function stepOP(){
  const s=S0,T=s.t,P=s.P,G=s.pf3;if(!(s.stage==='pv1'||s.stage==='pv2'))return;
  if(s.mineDone||s.trans||P.dead)return;
  if(T>=G.opT){G.opT=T+U(4.2,6.0)*(DIF().cd||1);const dmg=Math.round(CH([700,780,860])*(DIF().dmg||1));
    for(const dx of [-230,0,230]){const c=tele(clamp(P.x+dx+U(-40,40),s.cam+60,s.cam+W-60),U(YMIN+6,YMAX-6),72,1.10,dmg,{op:1,g:'op'+T+'_'+dx});G.fx.push({k:'op',x:c.x,y:c.y,t0:c.t1-0.30,dur:0.95})}}
}
function m2StepHook(){const old=window.m2Step;window.m2Step=function(dt){old(dt);const s=S0;try{lifeScan()}catch(e){}if(s&&isPF3(s.stage)&&s.pf3&&!s.paused){stepInf(dt);stepOP();stepProj(dt);s.pf3.fx=s.pf3.fx.filter(f=>s.t<f.t0+f.dur+0.1)}}}
// ---- 受傷倍率：第八關 K_DMG，感染滿 +30% ----
function wrapHurt(){const old=window.m2Hurt;window.m2Hurt=function(v,x){const s=S0;if(s&&isPF3(s.stage)){v=v*T8.K_DMG;if(s.pf3&&s.pf3.inf>=100)v*=T8.INF_MUL;if(s.pf3&&(s.stage==='pv1'||s.stage==='pvb1'))s.pf3.inf=Math.min(100,s.pf3.inf+9)}
  const r=old(Math.round(v),x);if(s&&isPF3(s.stage)&&s.pf3){s.pf3.taken=(s.pf3.taken||0)+(r>0?r:0);const D=(window.__pf3dmg=window.__pf3dmg||{}),k=s.stage+':'+(SRC||'mob');D[k]=(D[k]||0)+(r>0?r:0);window.__pf3last=k;if(r>0&&s.boss&&s.boss.pf3&&s.boss.kind==='pf3_troll'&&SRC&&SRC.indexOf('troll:')===0&&SRC!=='troll:chop'){s.boss.ctrU=Math.max(s.boss.ctrU||0,s.t+2.5)}
  if(r>0&&s.boss&&s.boss.pf3&&SRC==='troll:chop'){const b=s.boss,m=b.m,P=s.P;b.ctrU=Math.max(b.ctrU||0,s.t+3);b.melee=0;s.tele=s.tele.filter(c=>c.done||c.mv!=='troll:chop');P.invU=Math.max(P.invU||0,s.t+0.6);b.slide={vx:(m.x>=P.x?1:-1)*400,until:s.t+0.3}}
  if(r>0&&s.boss&&s.boss.pf3&&(SRC==='hollow:punch'||SRC==='troll:chop')){s.boss.lockU=s.t+3.2;s.boss.nextAtk=Math.max(s.boss.nextAtk,s.t+1.6)}}try{if(s)s.__taken=(s.__taken||0)+(r>0?r:0)}catch(e){}return r}}
// ---- 畫：王、特效、飛行物 ----
function frameOf(b,m){
  const T=S0.t;let a='idle',t0=0,loop=true;
  if(m.dying){a='down';t0=m.dieT-2.0;loop=false}
  else if(T<b.entU){a='entrance';t0=b.t0;loop=false}
  else if(b.atk){a=b.atk.anim;t0=b.atk.animT;loop=false}
  else if(m.hurtUntil&&T<m.hurtUntil){a='hurt';t0=m.hurtT0||T;loop=false}
  else if(m.moving)a='walk';
  const n=NF[a],e=Math.max(0,T-t0);let i=Math.floor(e*FPS[a]);i=loop?i%n:Math.min(n-1,i);return [a,i];
}
function blit(I,sx,sy,sw,sh,x,y,ax,ay,face,alpha){
  if(!ok(I))return;X.save();if(alpha!=null&&alpha<1)X.globalAlpha=Math.max(0,alpha);
  const dx=Math.round(x),dy=Math.round(y);
  if(face<0){X.translate(dx,0);X.scale(-1,1);X.drawImage(I,sx,sy,sw,sh,-ax,dy-ay,sw,sh)}else X.drawImage(I,sx,sy,sw,sh,dx-ax,dy-ay,sw,sh);X.restore();
}
function drawBoss(m,sx,sy){
  const b=S0.boss,B=BOSS[m.kind];if(!b)return;
  if(lifeOn(m)){blit(im(lifeName(LIFE[m.kind],m)),0,0,256,256,sx,sy,B.ax,B.ay,m.face,1);return}const [a,i]=frameOf(b,m),r=ROWS.indexOf(a);
  const al=m.dying?Math.max(0,1-(S0.t-(m.dieT-1.4))/1.4):1;
  if(S0.t<m.flash){X.save();X.filter='brightness(1.8)'}
  blit(im(B.img),i*256,r*256,256,256,sx,sy,B.ax,B.ay,m.face,al);
  if(B.over)blit(im(B.over),i*256,r*256,256,256,sx,sy,B.ax,B.ay,m.face,al);
  if(B.ent&&a==='entrance')blit(im(B.ent),i*256,r*256,256,256,sx,sy,B.ax,B.ay,m.face,al);
  if(m.kind==='pf3_lich'&&a==='skill2')blit(im(FXN.claw[i]),0,0,256,256,sx,sy,B.ax,B.ay,m.face,al);
  if(S0.t<m.flash)X.restore();
  if(m.kind==='pf3_hollow'&&S0.t<b.buffU&&Math.floor(S0.t*8)%2){X.save();X.globalAlpha=0.25;blit(im(B.img),i*256,r*256,256,256,sx+2*m.face,sy,B.ax,B.ay,m.face,0.25);X.restore()}
}
function wrapPeaca(){
  if(window.peacaDraw&&window.peacaDraw.__pf3)return;
  const od=window.peacaDraw;
  window.peacaDraw=function(m,ents,SX,shy,t){
    if(m&&!BOSS[m.kind]&&LIFE[m.kind]&&!m.gone&&lifeOn(m)){const L=LIFE[m.kind],hv=m.hover||0;ents.push([m.y,()=>{const k=(window.__miniSc&&window.__miniSc[m.kind])||1;if(k===1){blit(im(lifeName(L,m)),0,0,256,256,SX(m.x),m.y+shy-hv,L.ax,L.ay,m.face||1,1);return}
      const I=im(lifeName(L,m)); if(!ok(I))return; const dx=Math.round(SX(m.x)), dy=Math.round(m.y+shy-hv), fl=(m.face||1)<0;
      X.save(); X.translate(dx,dy); X.scale(fl?-k:k,k); X.drawImage(I,0,0,256,256,-L.ax,-L.ay,256,256); X.restore();}]);shadowE(SX(m.x),m.y+shy,Math.round((m.r?60:40)*((window.__miniSc&&window.__miniSc[m.kind])||1)));return true}
    if(m&&BOSS[m.kind]&&!m.gone){ents.push([m.y,()=>drawBoss(m,SX(m.x),m.y+shy)]);shadowE(SX(m.x),m.y+shy,90);return true}
    return od?od(m,ents,SX,shy,t):false};
  window.peacaDraw.__pf3=1;
  const os=window.peacaStep;
  window.peacaStep=function(m,dt){
    if(m&&BOSS[m.kind]){if(m.hp<=0&&!m.dying)bossDie(m);return true}
    return os?os(m,dt):false};
}
function wrapEnts(){
  const om=window.m2Ents;
  window.m2Ents=function(ents,SX,shy){
    const r=om?om.apply(this,arguments):undefined; const s=S0; if(!s||!isPF3(s.stage)||!s.pf3)return r; const T=s.t,G=s.pf3;
    for(const f of G.fx){const age=T-f.t0;if(age<0||age>f.dur)continue;
      if(f.k==='op'){const i=Math.min(5,Math.floor(age/f.dur*6));ents.push([f.y+2,()=>blit(im(FXN.op[i]),0,0,192,192,SX(f.x),f.y+shy,96,185,1)])}
      if(f.k==='bolt'){const i=Math.floor(age*16)%4;ents.push([f.y+2,()=>blit(im(FXN.bolt[i]),0,0,72,208,SX(f.x),f.y+shy+4,36,204,1)])}
      if(f.k==='vortex'){const i=Math.floor(age*10)%6;ents.push([f.y+1,()=>blit(im(FXN.vortex[i]),0,0,128,128,SX(f.x),f.y+shy+4,64,124,1)])}}
    for(const h of G.hw){const i=Math.floor((T-h.t0)*3)%2,bob=Math.round(Math.sin((T-h.t0)*4)*2);ents.push([h.y,()=>{X.fillStyle='rgba(60,24,10,0.3)';X.beginPath();X.ellipse(SX(h.x),h.y+shy,12,4,0,0,Math.PI*2);X.fill();blit(im(FXN.hw[i]),0,0,24,32,SX(h.x),h.y+shy-4-bob,12,32,1)}])}
    for(const f of G.fx)if(f.k==='cwarn'){const u=(T-f.t0)/f.dur;if(u<0||u>1)continue;ents.push([f.y-30,()=>{const c=f.col,sx=Math.round(SX(f.x)),sy=Math.round(f.y+shy);X.save();X.globalAlpha=0.20+0.25*u;X.fillStyle=`rgb(${c[0]},${c[1]},${c[2]})`;X.beginPath();X.ellipse(sx,sy,f.r*u,f.r*u/2.2,0,0,Math.PI*2);X.fill();X.globalAlpha=0.85;X.strokeStyle=`rgb(${c[0]},${c[1]},${c[2]})`;X.lineWidth=3;X.beginPath();X.ellipse(sx,sy,f.r,f.r/2.2,0,0,Math.PI*2);X.stroke();X.restore()}])}
    for(const g of (G.rings||[])){const u=(T-g.t0)/g.dur;if(u<0||u>1)continue;const rr=30+(g.r-30)*u;ents.push([g.y-30,()=>{const c=g.col,sx=Math.round(SX(g.x)),sy=Math.round(g.y+shy);X.save();X.globalAlpha=1-u*0.6;X.strokeStyle='#1A1016';X.lineWidth=10;X.beginPath();X.ellipse(sx,sy,rr,rr/2.2,0,0,Math.PI*2);X.stroke();X.strokeStyle=`rgb(${c[0]},${c[1]},${c[2]})`;X.lineWidth=6;X.stroke();X.strokeStyle='rgb(255,240,230)';X.lineWidth=2;X.beginPath();X.ellipse(sx,sy-1,rr,rr/2.2,0,Math.PI,Math.PI*2);X.stroke();X.restore()}])}
    for(const p of G.proj){const i=Math.floor((T-p.t0)*14)%4;
      if(p.k==='redwave')ents.push([p.y,()=>blit(im(FXN.redwave[i]),0,0,120,96,SX(p.x),p.y-p.h+shy,60,48,p.dir)]);
      else ents.push([p.y,()=>blit(im(FXN.lbolt[i]),0,0,48,32,SX(p.x),p.y-p.h+shy,34,16,p.dir)])}
    return r};
}
function wrapHUD(){
  const oh=window.drawHUD;
  window.drawHUD=function(){const s=S0,m=s&&s.boss&&s.boss.pf3&&s.boss.m;let g0;if(m){g0=m.gone;m.gone=true}
    let r;try{r=oh.apply(this,arguments)}finally{if(m)m.gone=g0}
    if(s&&isPF3(s.stage))try{drawInfUI()}catch(e){}return r};
}
function wrapBossHooks(){
  const ob=window.stepBoss;
  window.stepBoss=function(dt){if(S0&&S0.boss&&S0.boss.pf3){stepBoss(dt);return}if(S0&&isPF3(S0.stage)&&!S0.boss){stepTele();return}return ob(dt)};
  const od=window.bossDie;
  window.bossDie=function(m){if(S0&&S0.boss&&S0.boss.pf3){bossDie(m);return}return od(m)};
  const md=window.mobDie;
  window.mobDie=function(m){if(m&&BOSS[m.kind]&&S0&&S0.boss&&S0.boss.pf3){bossDie(m);return}return md(m)};
  const hm=window.hitMob;
  window.hitMob=function(m,mv,ctx){const r=hm(m,mv,ctx);if(m&&lifeOn(m)){lifeCut(m)}if(m&&BOSS[m.kind]&&!m.dying){m.hurtUntil=S0.t+0.16;m.hurtT0=S0.t;m.state='walk';m.h=0;if(m.hp<=0)bossDie(m)}return r};
  const bb=window.drawBossBar;
  window.drawBossBar=function(b){
    if(b&&b.pf3){const m=b.m,x0=360,x1=920,y=170,f=clamp(m.hp/m.hpmax,0,1),B=BOSS[b.kind],c=B.col;
      rrect(x0-8,y-18,x1+8,y+18,8,'rgba(16,10,16,0.85)',`rgb(${c[0]>>1},${c[1]>>1},${c[2]>>1})`,2);
      X.fillStyle='rgb(26,18,26)';X.fillRect(x0,y-8,x1-x0,16);X.fillStyle=`rgb(${c[0]},${c[1]},${c[2]})`;X.fillRect(x0,y-8,Math.round((x1-x0)*f),16);
      T((B.ttl?B.ttl+'　':'')+B.nm,640,y+34,FS(20),[255,236,236],2,[0,0,0],'mm');return}
    return bb(b)};
}
// ---- 掉落（照第六／七關：普通／困難／菁英／地獄／深淵 一級一級往上；每王第一次擊倒保底 1 件稀有） ----
const DIFN=()=>{try{return RUN.d|0}catch(e){return 0}};
const rate=(n,h,ext)=>{const d=DIFN();if(d<=0)return n;if(d===1)return h;return ext[Math.min(ext.length-1,d-2)]};
function F3(){if(!SAVE.pf3||typeof SAVE.pf3!=='object')SAVE.pf3={first:{}};if(!SAVE.pf3.first)SAVE.pf3.first={};return SAVE.pf3}
function gearOf(slot,r){const st=STGD(),tr=(st&&st.tier)||[7,8];let k=RRI(tr[0],tr[1]);if(slot!=='w')k=Math.min(4,Math.floor(k*4/8+0.5));return mkItem(slot,k,r)}
function pf3Loot(m){
  if(!m||m.__pf3l||!BOSS[m.kind])return; m.__pf3l=1; const B=BOSS[m.kind],F=F3().first,log=(window.__pf3drop=window.__pf3drop||[]);
  const slot=()=>B.slot[Math.floor(Math.random()*B.slot.length)];
  if(!F[m.kind]){F[m.kind]=1;const it=gearOf(slot(),3);lootPush('gear',m,{it,vx:U(-200,200)});log.push({k:m.kind,why:'first',r:3,t:it.t})}
  else if(Math.random()<rate(0.25,0.35,[0.45,0.55,0.65])){const it=gearOf(slot(),Math.random()<0.4?3:2);lootPush('gear',m,{it,vx:U(-200,200)});log.push({k:m.kind,why:'roll',r:it.r,t:it.t})}
  let cls='k';try{cls=heroCls()}catch(e){}
  const id=B.sp[cls];
  if(id&&typeof SPW!=='undefined'&&SPW[id]&&Math.random()<rate(0.05,0.08,[0.12,0.16,0.20])){const st=STGD(),k=(st&&st.tier)?st.tier[1]:8;const it=mkItem('w',k,6);m24MakeSp(it,id);lootPush('gear',m,{it,vx:U(-200,200)});log.push({k:m.kind,why:'sp',id})}
}
function wrapLoot(){const o=window.m2BossLoot;window.m2BossLoot=function(m){const r=o.apply(this,arguments);try{pf3Loot(m)}catch(e){console.warn('[pf3 loot]',e)}return r}}
// ---- 測試入口 ----
window.peacaf3Start=function(d,area){const i=STG.findIndex(g=>g&&g.id==='peacaf3');if(i<1)return false;m2Begin(i,d|0);if(area&&area!=='pv1')setTimeout0(0.3,()=>setStage(area));return true};
try{if(window.__bal1&&window.__bal1.stg67)window.__bal1.stg67.peacaf3={mat:.58,food:.62,foodS:.84,gear:1.35}}catch(e){}
window.__pf3={T8,BOSS,TRASH,NEXT,isPF3,force:mv=>{const b=S0.boss;if(!b||!b.pf3)return false;b.atk=null;startMove(b,b.m,mv);b.nextAtk=S0.t+99;return true}};
let inst=false;
function install(){
  if(inst)return; if(typeof STAGES==='undefined'||typeof m2Assets!=='function'||typeof drawWorld!=='function'||typeof m2Hurt!=='function'||!window.peacaf2Draw)return;
  inst=true; installTables(); wrapAssets(); wrapDrawWorld(); wrapSpawn(); wrapOnStage(); m2StepHook(); wrapHurt(); wrapEnts(); wrapLoot();
  setTimeout(()=>{wrapPeaca();wrapBossHooks();wrapHUD()},1200);
}
install(); addEventListener('load',install);
let tries=0;const iv=setInterval(()=>{install();if(inst||++tries>80)clearInterval(iv)},50);
})();
