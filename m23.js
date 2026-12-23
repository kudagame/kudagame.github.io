// M2.3 — 由 src23/*.js 合併（職業武器、像素 NPC、封面、MP4 錄影）
// ==== a_wpn.js
// ---------- M2.3 職業武器：苦達斯＝大劍、尋歡作樂＝樂器 ----------
// 數值表共用 WPN（同一階同攻擊力），只有名字、圖示、可裝備的人不同。it.wc：'k' 大劍、'b' 樂器
// 名字修正：舊「雙手剩刀」是錯字（改成 斬馬大刀）；「S／SS」英文字尾改成中文階級「精鍛／名匠」
const WPN_K=['雙手巨劍','巨刃','斬馬大刀','灰岩重劍','精鍛雙手巨劍','精鍛巨刃','精鍛斬馬大刀','精鍛灰岩重劍','名匠雙手巨劍'];
const WPN_H=['見習祈禱杖','橡木牧杖','銀鈴短杖','日輪短杖','朝聖者之杖','精鍛銀鈴短杖','精鍛日輪短杖','白金聖杖','鼠王權杖'];  // W3 夾夾（設計稿 7 名，精鍛 2 名補齊）
const WPN_A=['練習長弓','樺木長弓','紫杉長弓','灰岩長弓','精鍛長弓','精鍛紫杉長弓','精鍛龍骨長弓','精鍛灰岩長弓','名匠長弓'];  // M2.7 三杯兔子
const WPN_B=['旅人魯特琴','楓木豎琴','曼陀林','灰岩七弦琴','精製魯特琴','精製豎琴','精製曼陀林','精製七弦琴','名匠魯特琴'];
WPN_K.forEach((n,k)=>{if(WPN[k])WPN[k][0]=n});
const WCLS={k:{n:'大劍',who:'苦達斯',hero:'kudas',col:[255,190,140]},b:{n:'樂器',who:'尋歡作樂',hero:'bard',col:[150,220,255]},a:{n:'長弓',who:'三杯兔子',hero:'archer',col:[170,240,150]},h:{n:'短杖',who:'夾夾',hero:'heal',col:[255,226,140]}};
const M23={to:null};
const heroCls=h=>{h=h||HEROK;return h==='bard'?'b':h==='archer'?'a':h==='heal'?'h':'k'};
const wcOf=it=>it&&it.t==='w'?(it.wc==='b'?'b':it.wc==='a'?'a':it.wc==='h'?'h':'k'):null;
window.mkItem=(o=>(t,k,r,sv)=>{const it=o(t,k,r,sv);if(t==='w')it.wc=M23.to||heroCls();return it})(window.mkItem);
window.m22Blank=(o=>(S,k)=>{const p=M23.to;M23.to=heroCls(k);try{return o(S,k)}finally{M23.to=p}})(window.m22Blank);
window.itName=(o=>it=>it&&it.t==='w'?((wcOf(it)==='b'?WPN_B:wcOf(it)==='a'?WPN_A:wcOf(it)==='h'?WPN_H:WPN_K)[it.k]||o(it)):o(it))(window.itName);
// 舊存檔：沒有 wc 的武器跟著持有人（詩人身上的大劍＝轉成同階樂器，稀有度、數值、強化、詞條、符文、屬性全部不動）；倉庫裡的舊武器算苦達斯的
function m23Mig(S){let n=0,nb=0;const fix=(L,c)=>{for(const it of L||[]){if(it&&it.rune&&it.rune.n==='火炬+')it.rune.n='火炬';if(it&&it.t==='w'&&it.wc!=='k'&&it.wc!=='b'&&it.wc!=='a'&&it.wc!=='h'){it.wc=c;n++;if(c==='b')nb++}}};
  fix(S.inv,heroCls(S.hero));if(S.chars)for(const k in S.chars)if(S.chars[k])fix(S.chars[k].inv,heroCls(k));fix(S.wh,'k');
  if(n&&!S.m23mig)S.m23mig={t:Date.now(),weapons:n,toInstrument:nb};return S}
window.m21Migrate=(o=>S=>{o(S);m23Mig(S);return S})(window.m21Migrate);
window.bagEquip=(o=>it=>{if(it&&it.t==='w'&&wcOf(it)!==heroCls()){const C=WCLS[wcOf(it)];UI.msg=[`這是${C.who}專用的${C.n}，${HERO[HEROK].n}不能裝備`,performance.now()];sfx('clank',0.3);return}return o(it)})(window.bagEquip);
window.itemLines=(o=>it=>{const out=o(it);if(it&&it.t==='w'){const C=WCLS[wcOf(it)];out.unshift(['類別',`${C.n}（${C.who}專用）`,C.col])}return out})(window.itemLines);
// 圖示：樂器四種外型（魯特琴／豎琴／曼陀林／七弦琴），層次色帶
window.gearIconC=(o=>it=>{if(!(it&&it.t==='w'&&wcOf(it)==='b'))return o(it);const key='wb'+it.k+'_'+it.r;if(GIC[key])return GIC[key];
  const [c,x]=mk(20,20);const R=RAR[it.r];const px=(xx,yy,col)=>{x.fillStyle=rgb(col);x.fillRect(xx,yy,1,1)};
  x.fillStyle=rgb(R.bg);x.fillRect(1,1,18,18);for(let i=0;i<18;i++){x.fillStyle=rgb(R.bg.map(v=>Math.min(255,v+Math.round(i*1.6))));x.fillRect(1,1+i,18,1)}
  x.fillStyle=rgb(R.fr);x.fillRect(1,0,18,1);x.fillRect(1,19,18,1);x.fillRect(0,1,1,18);x.fillRect(19,1,1,18);x.fillStyle=rgb(R.fr.map(v=>Math.min(255,v+70)));x.fillRect(2,1,16,1);
  const WD=[[[70,38,22],[124,72,38],[176,112,58],[222,164,96]],[[64,40,24],[112,70,40],[160,108,62],[206,156,100]],[[80,30,26],[134,58,44],[184,94,64],[226,146,104]],[[60,56,64],[104,98,110],[150,144,156],[204,198,210]]][it.k%4];
  const G=[[120,80,20],[200,150,40],[250,210,90],[255,245,190]],OL=[24,14,14],shp=it.k%4;
  const body=(cx,cy,rx,ry)=>{for(let yy=0;yy<20;yy++)for(let xx=0;xx<20;xx++){const u=(xx+0.5-cx)/rx,v=(yy+0.5-cy)/ry,d=u*u+v*v;if(d>1.0)continue;
      const e=d>0.62,l=u+v;px(xx,yy,e?WD[0]:l<-0.55?WD[3]:l<0.15?WD[2]:WD[1])}};
  if(shp===0||shp===2){// 琴身＋響孔＋琴頸＋弦栓
    const [cx,cy,rx,ry]=shp===0?[8,12.5,5.6,5.2]:[8.2,12.6,4.8,4.6];
    for(let i=0;i<8;i++){const nx=10+i,ny=9-i;px(nx,ny,WD[1]);px(nx,ny+1,WD[0]);px(nx-1,ny,WD[2])}px(17,1,OL);px(18,2,G[2]);px(16,1,G[2]);px(18,1,G[1]);
    body(cx,cy,rx,ry);px(Math.round(cx),Math.round(cy)-1,OL);px(Math.round(cx)-1,Math.round(cy)-1,OL);px(Math.round(cx),Math.round(cy),OL);px(Math.round(cx)-1,Math.round(cy),[60,30,20]);
    for(let i=0;i<5;i++){px(5+i,16-i,G[3])}px(5,16,G[1]);px(6,16,G[1])}
  else if(shp===1){// 豎琴：左邊直柱、上面彎頸、斜的共鳴板，弦長短成三角形
    for(let y=3;y<=17;y++){px(3,y,WD[0]);px(4,y,y<8?WD[3]:WD[2])}px(3,18,G[1]);px(4,18,G[2]);
    for(let i=0;i<=12;i++){const xx=4+i,yy=Math.round(3+Math.sin(i/12*Math.PI)*-1.6+i*0.25);px(xx,yy,WD[3]);px(xx,yy+1,WD[1])}
    for(let i=0;i<=11;i++){const xx=5+i,yy=Math.round(17-i*0.95);px(xx,yy,WD[2]);px(xx,yy+1,WD[0])}
    for(let xs=6;xs<=14;xs+=2){const top=Math.round(3+Math.sin((xs-4)/12*Math.PI)*-1.6+(xs-4)*0.25)+2,bot=Math.round(17-(xs-5)*0.95)-1;for(let y=top;y<=bot;y++)px(xs,y,G[3])}}
  else{// 七弦琴：兩支往外彎的角、上橫樑、下面小共鳴箱
    for(let y=2;y<=14;y++){const u=(y-2)/12,o2=Math.round(Math.sin(u*Math.PI)*2.6);px(5-o2,y,WD[3]);px(6-o2,y,WD[1]);px(14+o2,y,WD[2]);px(15+o2,y,WD[0])}
    px(5,1,G[2]);px(15,1,G[2]);for(let xx=5;xx<=15;xx++){px(xx,4,WD[3]);px(xx,5,WD[0])}body(10,15.2,6.2,3.2);
    for(let xs=8;xs<=12;xs+=2)for(let y=6;y<14;y++)px(xs,y,G[3])}
  GIC[key]=c;return c})(window.gearIconC);
// 卡片角落標「劍」「琴」，倉庫裡一眼看得出是誰的
window.gearCard=(o=>(it,x,y,z,sel)=>{o(it,x,y,z,sel);if(it&&it.t==='w'&&z>=40){const c=wcOf(it),b=c==='b';rrect(x+2,y+z-17,x+18,y+z-2,4,b?'rgba(40,110,170,0.95)':c==='a'?'rgba(50,130,60,0.95)':c==='h'?'rgba(170,130,30,0.95)':'rgba(150,70,40,0.95)');T(b?'琴':c==='a'?'弓':c==='h'?'杖':'劍',x+10,y+z-9,FN(11),[255,255,255],0,[0,0,0],'mm')}})(window.gearCard);
// M2.7 長弓圖示：弓臂弧線（木色依階級）、弦、握把、箭
window.gearIconC=(o=>it=>{if(!(it&&it.t==='w'&&wcOf(it)==='a'))return o(it);const key='wa'+it.k+'_'+it.r;if(GIC[key])return GIC[key];
  const [c,x]=mk(20,20);const R=RAR[it.r];const px=(xx,yy,col)=>{x.fillStyle=rgb(col);x.fillRect(xx,yy,1,1)};
  x.fillStyle=rgb(R.bg);x.fillRect(1,1,18,18);for(let i=0;i<18;i++){x.fillStyle=rgb(R.bg.map(v=>Math.min(255,v+Math.round(i*1.6))));x.fillRect(1,1+i,18,1)}
  x.fillStyle=rgb(R.fr);x.fillRect(1,0,18,1);x.fillRect(1,19,18,1);x.fillRect(0,1,1,18);x.fillRect(19,1,1,18);x.fillStyle=rgb(R.fr.map(v=>Math.min(255,v+70)));x.fillRect(2,1,16,1);
  const WD=[[[90,54,28],[150,96,50],[206,150,86]],[[96,70,40],[170,130,80],[230,196,130]],[[80,30,30],[140,60,50],[200,110,80]],[[70,70,80],[130,130,146],[200,200,214]]][it.k%4],OL=[26,16,22],G=it.k>=8?[255,220,90]:it.k>=4?[220,230,240]:[200,180,150];
  for(let y=2;y<=17;y++){const u=(y-9.5)/7.5,xx=Math.round(12-5*(1-u*u));px(xx-1,y,OL);px(xx,y,WD[1]);px(xx+1,y,y<6||y>13?WD[0]:WD[2])}
  px(12,1,G);px(12,18,G);for(let y=2;y<=17;y++)px(13,y,[240,236,220]);for(let y=8;y<=11;y++){px(6,y,OL);px(7,y,[60,40,30])}
  for(let xx=3;xx<=16;xx++)px(xx,10,[220,214,200]);px(17,10,[230,230,240]);px(18,10,OL);px(17,9,[180,180,190]);px(17,11,[180,180,190]);px(3,9,[220,60,60]);px(3,11,[220,60,60]);px(4,9,[255,120,120]);
  GIC[key]=c;return c})(window.gearIconC);
window.gearIconC=(o=>it=>{if(!(it&&it.t==='w'&&wcOf(it)==='h'))return o(it);const key='wh'+it.k+'_'+it.r;if(GIC[key])return GIC[key];
  const [c,x]=mk(20,20);const R=RAR[it.r];const px=(xx,yy,col)=>{x.fillStyle=rgb(col);x.fillRect(xx,yy,1,1)};
  x.fillStyle=rgb(R.bg);x.fillRect(1,1,18,18);for(let i=0;i<18;i++){x.fillStyle=rgb(R.bg.map(v=>Math.min(255,v+Math.round(i*1.6))));x.fillRect(1,1+i,18,1)}
  x.fillStyle=rgb(R.fr);x.fillRect(1,0,18,1);x.fillRect(1,19,18,1);x.fillRect(0,1,1,18);x.fillRect(19,1,1,18);x.fillStyle=rgb(R.fr.map(v=>Math.min(255,v+70)));x.fillRect(2,1,16,1);
  const OL=[26,16,22],WD=it.k>=7?[[150,120,60],[230,200,120],[255,240,190]]:it.k>=4?[[110,110,126],[190,190,206],[240,240,250]]:[[90,54,28],[150,96,50],[206,150,86]],G=it.k>=8?[255,220,90]:[255,236,170];
  for(let i=0;i<12;i++){const xx=5+i,yy=17-i;px(xx-1,yy,OL);px(xx,yy,WD[1]);px(xx,yy-1,WD[2]);px(xx+1,yy,OL)}
  for(const [dx,dy] of [[0,-2],[-1,-1],[0,-1],[1,-1],[-2,0],[-1,0],[0,0],[1,0],[2,0],[-1,1],[0,1],[1,1],[0,2]])px(15+dx,4+dy,(dx||dy)?G:[255,255,240]);
  px(15,1,OL);px(18,4,OL);px(12,4,OL);px(15,7,OL);
  GIC[key]=c;return c})(window.gearIconC);
window.__m23={wcOf,heroCls,names:()=>({k:WPN_K,b:WPN_B,a:WPN_A,h:WPN_H})};
// ==== b_npc.js
// ---------- M2.3 NPC：貓商人＝像素惡魔貓、搗蛋鬼＝像素搗蛋鬼（idle／walk 動畫、無底框、會在附近閒晃） ----------
const NPCSP={cat:{pre:'dcat',idle:1.4,col:'rgba(120,40,140,0.9)'},prank:{pre:'prank',idle:1.2,col:'rgba(40,90,60,0.9)'}};
function npcFrame(k,mode,t){const N=NPCSP[k],p=N.pre+'_';
  if(mode==='walk'){const L=[0,1,2,3].map(i=>p+'walk'+i).filter(m21Has);if(L.length)return L[Math.floor(t/0.14)%L.length]}
  const L=[p+'idle',p+'idle1',p+'idle2',p+'idle3'].filter(m21Has);return L.length?L[Math.floor(t/(N.idle/L.length))%L.length]:null}
// 閒晃：玩家不在旁邊時，在出生點左右 ±110 走走停停；玩家靠近就停下來面向玩家
function npcWander(n,t,P){if(n.hx==null){n.hx=n.x;n.lt=t;n.st='idle';n.st0=t;n.dur=1.5+Math.random()*1.5;n.face=P&&P.x<n.x?-1:1}
  const dt=Math.min(0.05,Math.max(0,t-n.lt));n.lt=t;
  if(n.near||(P&&Math.abs(P.x-n.x)<180&&Math.abs(P.y-n.y)<110)){n.st='idle';n.st0=t;n.dur=1;if(P)n.face=P.x<n.x?-1:1;return}
  if(t-n.st0>n.dur){if(n.st==='idle'){let tx=n.hx+(Math.random()*2-1)*110;tx=clamp(tx,120,WW-120);if(Math.abs(tx-n.x)<30)tx=n.x+(tx<n.x?-40:40);n.tx=tx;n.st='walk';n.face=tx<n.x?-1:1;n.dur=6}else{n.st='idle';n.dur=1.6+Math.random()*2.2}n.st0=t}
  if(n.st==='walk'){const v=58*dt,d=n.tx-n.x;if(Math.abs(d)<=v){n.x=n.tx;n.st='idle';n.st0=t;n.dur=1.6+Math.random()*2.2}else n.x+=Math.sign(d)*v}}
window.m2Ents=(o=>(ents,SX,shy)=>{const s=S0,n=s&&s.npc;if(!n||!NPCSP[n.k]||!npcFrame(n.k,'idle',0))return o(ents,SX,shy);
  const k=n.k;s.npc=null;try{o(ents,SX,shy)}finally{s.npc=n}
  const t=s.t;npcWander(n,t,s.P);
  ents.push([m21NpcKey(n),()=>{const sx=SX(n.x),sy=n.y+shy;if(sx<-200||sx>W+200)return;const fr=npcFrame(k,n.st==='walk'?'walk':'idle',t);
    shadowE(sx,sy,k==='cat'?40:34);spr(fr,sx,sy,{flip:n.face<0});
    const ny=Math.round(sy-150);const nm=NPCS[k].name;rrect(sx-tw(nm,FN(14))/2-10,ny-12,sx+tw(nm,FN(14))/2+10,ny+12,8,NPCSP[k].col,'rgb(255,236,190)',1);T(nm,sx,ny+1,FN(14),[255,250,230],2,[0,0,0],'mm');
    if(n.bub!=null&&t-n.bub<5)npcBubble(n,sx,ny-40)}])})(window.m2Ents);
window.npcPortrait=(o=>(npc,x,y)=>{const fr=NPCSP[npc]&&npcFrame(npc,'idle',performance.now()/1000);if(!fr)return o(npc,x,y);
  X.save();X.imageSmoothingEnabled=false;spr(fr,x+8,y+16,{sc:1.45});X.restore()})(window.npcPortrait);
// ==== c_title.js
// ---------- M2.3 封面：尋歡作樂正式登場（拿掉剪影／即將登場／？），搗蛋鬼、惡魔貓不上封面 ----------
window.m21TitleBack=function(){};
window.m21TitleBard=function(S,ly,t){S('bard_play'+(Math.floor(t/0.22)%2),786,ly-6,{flip:true})};
// ==== d_rec.js
// ---------- M2.3 錄影：最後一律存成 .mp4（H.264＋AAC、yuv420p、faststart），LINE 手機／電腦拖進去就能播 ----------
// exe 裡：MediaRecorder 能錄 mp4/avc1 就錄 mp4，不能就錄 webm；停止後交給 exe 內建的 ffmpeg 轉成標準 mp4，轉好刪掉暫存檔
const M23REC={mp4:['video/mp4;codecs=avc1.640028,mp4a.40.2','video/mp4;codecs=avc1,opus','video/mp4;codecs=avc1.42E01F,mp4a.40.2','video/mp4;codecs=avc1,mp4a.40.2','video/mp4'],webm:['video/webm;codecs=vp9,opus','video/webm;codecs=vp8,opus','video/webm']};
// T-116（2026-12-22）：瀏覽器內建錄影存下來的檔案沒有寫「總長度」：MP4 是分段式（fragmented），moov 裡 mvhd／tkhd／mdhd 的 duration 都是 0，也沒有 mvex/mehd；
// webm 的 Segment 長度未知、Info 裡沒有 Duration。電腦播放器會自己掃到最後算出長度，但手機相簿／LINE 等常常只看開頭，
// 就顯示成第一、二段的長度（例：錄了十幾秒卻顯示 3 秒）。這裡在下載前把實際長度寫回檔頭，內容本身不動。
async function m23FixDuration(blob,ext,wallSec){
  try{const buf=await blob.arrayBuffer();const out=ext==='mp4'?m23FixMp4(buf):m23FixWebm(buf,wallSec);return out?new Blob([out],{type:blob.type}):blob}catch(e){try{console.warn('[rec duration]',e)}catch(_){}return blob}}
function m23FixMp4(buf){
  const d=new Uint8Array(buf),v=new DataView(buf),n=d.length;
  const type=(p)=>String.fromCharCode(d[p+4],d[p+5],d[p+6],d[p+7]);
  const boxes=(s,e)=>{const L=[];let p=s;while(p+8<=e){let sz=v.getUint32(p),h=8;if(sz===1){if(p+16>e)break;sz=Number(v.getBigUint64(p+8));h=16}else if(sz===0)sz=e-p;if(sz<h||p+sz>e)break;L.push({p,sz,h,t:type(p)});p+=sz}return L};
  const top=boxes(0,n),moov=top.find(b=>b.t==='moov');if(!moov)return null;
  const kids=(b)=>boxes(b.p+b.h,b.p+b.sz),kid=(b,t)=>b&&kids(b).find(x=>x.t===t);
  const inner=kids(moov),mvhd=inner.find(b=>b.t==='mvhd');if(!mvhd)return null;
  const movieTs=v.getUint32(mvhd.p+mvhd.h+(d[mvhd.p+mvhd.h]===1?20:12));
  // 每個 track：時間刻度、trex 預設長度
  const tracks={};for(const tr of inner.filter(b=>b.t==='trak')){const tkhd=kid(tr,'tkhd'),mdhd=kid(kid(tr,'mdia'),'mdhd');if(!tkhd||!mdhd)continue;
    const tv=d[tkhd.p+tkhd.h],id=v.getUint32(tkhd.p+tkhd.h+(tv===1?20:12));const mv=d[mdhd.p+mdhd.h];
    tracks[id]={tkhd,mdhd,ts:v.getUint32(mdhd.p+mdhd.h+(mv===1?20:12)),def:0,end:0,any:false}}
  const mvex=inner.find(b=>b.t==='mvex');if(mvex)for(const tx of kids(mvex).filter(b=>b.t==='trex')){const id=v.getUint32(tx.p+tx.h+4);if(tracks[id])tracks[id].def=v.getUint32(tx.p+tx.h+12)}
  let frags=0;
  for(const mf of top.filter(b=>b.t==='moof'))for(const tf of kids(mf).filter(b=>b.t==='traf')){
    const tk=kids(tf),tfhd=tk.find(b=>b.t==='tfhd');if(!tfhd)continue;const q0=tfhd.p+tfhd.h,fl=(d[q0+1]<<16)|(d[q0+2]<<8)|d[q0+3],id=v.getUint32(q0+4),T=tracks[id];if(!T)continue;
    let q=q0+8;if(fl&0x000001)q+=8;if(fl&0x000002)q+=4;let def=(fl&0x000008)?v.getUint32(q):T.def;if(fl&0x000008)q+=4;if(fl&0x000010)q+=4;if(fl&0x000020)q+=4;
    const tfdt=tk.find(b=>b.t==='tfdt');let base=null;if(tfdt){const r0=tfdt.p+tfdt.h;base=d[r0]===1?Number(v.getBigUint64(r0+4)):v.getUint32(r0+4)}
    let cur=base==null?(T.any?T.end:0):base;
    for(const tr of tk.filter(b=>b.t==='trun')){const r0=tr.p+tr.h,rf=(d[r0+1]<<16)|(d[r0+2]<<8)|d[r0+3],cnt=v.getUint32(r0+4);let r=r0+8;if(rf&0x000001)r+=4;if(rf&0x000004)r+=4;
      for(let i=0;i<cnt;i++){let du=def;if(rf&0x000100){du=v.getUint32(r);r+=4}if(rf&0x000200)r+=4;if(rf&0x000400)r+=4;if(rf&0x000800)r+=4;cur+=du}
      frags++}
    T.end=Math.max(T.end,cur);T.any=true}
  if(!frags)return null;
  const o=d.slice();const ov=new DataView(o.buffer);let movieDur=0;
  for(const id in tracks){const T=tracks[id];if(!T.any||!T.ts)continue;const mv=d[T.mdhd.p+T.mdhd.h];
    if(mv===1)ov.setBigUint64(T.mdhd.p+T.mdhd.h+24,BigInt(Math.round(T.end)));else ov.setUint32(T.mdhd.p+T.mdhd.h+16,Math.round(T.end));
    const inMovie=Math.round(T.end/T.ts*movieTs);movieDur=Math.max(movieDur,inMovie);
    const tv=d[T.tkhd.p+T.tkhd.h];if(tv===1)ov.setBigUint64(T.tkhd.p+T.tkhd.h+28,BigInt(inMovie));else ov.setUint32(T.tkhd.p+T.tkhd.h+20,inMovie)}
  if(!movieDur)return null;
  const wv=d[mvhd.p+mvhd.h];if(wv===1)ov.setBigUint64(mvhd.p+mvhd.h+24,BigInt(movieDur));else ov.setUint32(mvhd.p+mvhd.h+16,movieDur);
  // 加上 mehd（fragment duration），有些手機播放器只看這裡
  if(mvex&&!kids(mvex).some(b=>b.t==='mehd')){const mehd=new Uint8Array(16);const mw=new DataView(mehd.buffer);mw.setUint32(0,16);mehd.set([0x6d,0x65,0x68,0x64],4);mw.setUint32(12,movieDur);
    const at=mvex.p+mvex.h,res=new Uint8Array(o.length+16);res.set(o.subarray(0,at),0);res.set(mehd,at);res.set(o.subarray(at),at+16);
    const rv=new DataView(res.buffer);rv.setUint32(mvex.p,mvex.sz+16);rv.setUint32(moov.p,moov.sz+16);return res}
  return o}
function m23FixWebm(buf,wallSec){
  const d=new Uint8Array(buf),n=d.length;
  const vint=(p)=>{const b=d[p];if(!b)return null;let len=1;while(len<=8&&!((b>>(8-len))&1))len++;if(len>8||p+len>n)return null;let val=b&(0xff>>len),unknown=(b&(0xff>>len))===(0xff>>len);
    for(let i=1;i<len;i++){val=val*256+d[p+i];if(d[p+i]!==0xff)unknown=false}return {len,val,unknown}};
  const idAt=(p)=>{const b=d[p];let len=1;while(len<=4&&!((b>>(8-len))&1))len++;if(len>4||p+len>n)return null;let id=0;for(let i=0;i<len;i++)id=id*256+d[p+i];return {len,id}};
  // 找 Segment → Info、最後一個 Cluster
  let p=0,seg=null;while(p<n){const id=idAt(p);if(!id)return null;const sz=vint(p+id.len);if(!sz)return null;const body=p+id.len+sz.len;
    if(id.id===0x18538067){seg={body,end:sz.unknown?n:Math.min(n,body+sz.val)};break}p=body+sz.val}
  if(!seg)return null;
  let info=null,lastCluster=-1;p=seg.body;
  while(p<seg.end){const id=idAt(p);if(!id)break;const sz=vint(p+id.len);if(!sz)break;const body=p+id.len+sz.len;
    if(id.id===0x1f43b675){lastCluster=p;if(sz.unknown)break}
    if(id.id===0x1549a966&&!info)info={p,body,end:body+sz.val,szLen:sz.len,szUnknown:sz.unknown};
    if(sz.unknown)break;p=body+sz.val}
  if(!info||info.szUnknown)return null;
  // Info 內：TimecodeScale、是否已有 Duration、最後一個 block 的時間
  let tcs=1e6,hasDur=false,q=info.body;const blocks=[];
  while(q<info.end){const id=idAt(q);if(!id)break;const sz=vint(q+id.len);if(!sz)break;const body=q+id.len+sz.len;
    if(id.id===0x2ad7b1){tcs=0;for(let i=0;i<sz.val;i++)tcs=tcs*256+d[body+i]}
    if(id.id===0x4489)hasDur=true;q=body+sz.val}
  if(hasDur)return null;
  // 掃所有 Cluster，取最後的時間（cluster timecode＋block timecode）＋一格估計
  let maxT=0,prevT=0,maxStep=0;const scan=(s,e,clusterT)=>{let r=s;while(r<e){const id=idAt(r);if(!id)return;const sz=vint(r+id.len);if(!sz)return;const body=r+id.len+sz.len,end=sz.unknown?e:Math.min(e,body+sz.val);
    if(id.id===0xe7){let t=0;for(let i=0;i<sz.val;i++)t=t*256+d[body+i];clusterT.v=t}
    else if(id.id===0xa3||id.id===0xa1){const rel=(((d[body+1]<<8)|d[body+2])<<16)>>16;const t=clusterT.v+rel;if(t>maxT){maxStep=Math.max(maxStep,t-prevT);prevT=t;maxT=t}}
    else if(id.id===0xa0){scan(body,end,clusterT)}
    r=end;if(sz.unknown)return}};
  p=seg.body;while(p<seg.end){const id=idAt(p);if(!id)break;const sz=vint(p+id.len);if(!sz)break;const body=p+id.len+sz.len;
    if(id.id===0x1f43b675){const ct={v:0};scan(body,sz.unknown?seg.end:Math.min(seg.end,body+sz.val),ct)}
    if(sz.unknown&&id.id!==0x1f43b675)break;
    if(sz.unknown){ // 長度未知的 Cluster：往後找下一個 Cluster
      let nx=body;while(nx<seg.end-4&&!(d[nx]===0x1f&&d[nx+1]===0x43&&d[nx+2]===0xb6&&d[nx+3]===0x75))nx++;p=nx;continue}
    p=body+sz.val}
  let durMs=maxT+(maxStep>0?Math.min(maxStep,100):33);
  if(!(durMs>0)&&wallSec>0)durMs=wallSec*1000;
  if(!(durMs>0))return null;
  const val=durMs*1e6/tcs;const el=new Uint8Array(11);el[0]=0x44;el[1]=0x89;el[2]=0x88;new DataView(el.buffer).setFloat64(3,val);
  const infoLen=info.end-info.p,newInfoLen=infoLen+11; // Info 本身的長度欄位也要加大
  const idLen=idAt(info.p).len;const oldSzLen=info.szLen;let newSzLen=oldSzLen;
  const fits=(len,x)=>x<=Math.pow(2,7*len)-2;
  while(!fits(newSzLen,newInfoLen-idLen-newSzLen))newSzLen++;
  const hdr=new Uint8Array(idLen+newSzLen);hdr.set(d.subarray(info.p,info.p+idLen),0);
  let sv=newInfoLen-idLen-newSzLen;for(let i=newSzLen-1;i>=0;i--){hdr[idLen+i]=sv&0xff;sv=Math.floor(sv/256)}hdr[idLen]|=1<<(8-newSzLen);
  const bodyStart=info.p+idLen+oldSzLen;
  const res=new Uint8Array(n+11+(newSzLen-oldSzLen));let w=0;
  res.set(d.subarray(0,info.p),w);w+=info.p;res.set(hdr,w);w+=hdr.length;
  res.set(d.subarray(bodyStart,info.end),w);w+=info.end-bodyStart;res.set(el,w);w+=11;
  res.set(d.subarray(info.end),w);return res}
window.m21RecStart=function(){if(REC.on)return;const cv=document.querySelector('canvas');if(!cv||!cv.captureStream||!window.MediaRecorder){m21Toast('這個瀏覽器不支援內建錄影，請改用 Win+Alt+R');return}
  let st;try{st=window.__recX?window.__recX.open():null}catch(e){st=null}if(!st){st=cv.captureStream(60);if(AB.rec)for(const tr of AB.rec.stream.getAudioTracks())st.addTrack(tr)}
  const ok=m=>{try{return MediaRecorder.isTypeSupported(m)}catch(e){return false}};
  let mt=M23REC.mp4.find(ok),ext='mp4';if(!mt||window.__m23forceWebm){mt=M23REC.webm.find(ok)||'';ext='webm'}
  let mr;try{mr=new MediaRecorder(st,{mimeType:mt,videoBitsPerSecond:8e6,audioBitsPerSecond:160000})}catch(e){window.__recX&&window.__recX.close();m21Toast('無法開始錄影：'+e);return}
  Object.assign(REC,{on:true,mr,mt,ext,name:m21RecName(),seq:0,q:Promise.resolve(),srv:true,chunks:[],t0:performance.now(),res:null});
  mr.ondataavailable=e=>{if(!e.data||!e.data.size)return;const blob=e.data,seq=REC.seq++,name=REC.name;REC.chunks.push(blob);
    REC.q=REC.q.then(async()=>{if(!REC.srv)return;try{const r=await fetch(`rec?name=${encodeURIComponent(name)}&seq=${seq}&ext=${ext}`,{method:'POST',body:blob});if(!r.ok)throw 0}catch(_){REC.srv=false}})};
  mr.onerror=()=>{m21Toast('錄影發生錯誤，已停止並保存');m21RecStop()};
  mr.onstop=()=>{window.__recX&&window.__recX.close();const name=REC.name,chunks=REC.chunks;if(REC.on){REC.on=false;m21D.r.style.display='none'}REC.q=REC.q.then(async()=>{let job=null;
      if(REC.srv){try{const r=await fetch(`rec?name=${encodeURIComponent(name)}&end=1&ext=${ext}`,{method:'POST'});if(r.ok)job=await r.json()}catch(_){}}
      if(job&&job.job){m21Toast('錄影轉成 MP4 中…（可以繼續玩）',60000);const t0=performance.now();let j=null;
        while(performance.now()-t0<15*60e3){await new Promise(z=>setTimeout(z,700));try{const r=await fetch(`recstat?name=${encodeURIComponent(name)}`,{cache:'no-store'});if(r.ok){j=await r.json();if(j.done)break}}catch(_){}}
        REC.res=j;if(j&&j.ok)m21Toast('錄影已存到：'+j.path,7000);else m21Toast('MP4 轉檔失敗，原始檔留在：'+(j&&j.path||'錄影資料夾'),8000)}
      else{const a=document.createElement('a');a.download=name+'.'+ext;const raw=new Blob(chunks,{type:ext==='mp4'?'video/mp4':'video/webm'});a.href=URL.createObjectURL(await m23FixDuration(raw,ext,(performance.now()-(REC.t0||performance.now()))/1000));document.body.appendChild(a);a.click();setTimeout(()=>a.remove(),3000);
        REC.res={ok:true,dl:a.download};m21Toast(ext==='mp4'?'錄影已下載 MP4（瀏覽器「下載」資料夾）':'錄影已下載（這個瀏覽器只能錄 webm；用 exe 版會自動轉成 MP4）',6000)}
      REC.chunks=[]})};
  mr.start(2000);sfx('ready',0.4);m21D.r.style.display='block';m21Toast('開始錄影（再按 F9 停止）',1600)};
window.__rec=()=>({on:REC.on,seq:REC.seq||0,srv:REC.srv,mt:REC.mt,ext:REC.ext,res:REC.res});
// ==== e_slide.js
// ---------- M2.3 詩人跪地滑行：距離與段數跟著武器強化成長，和詩人專用符文「長滑步」疊加 ----------
// 強化 +e：距離 +8% × floor(e/3)（+15 時 +40%）；段數 1 + floor(e/5)（+5 兩段、+10 三段、+15 四段）
// 符文「長滑步」（只出現在樂器上）：距離 +30%／+20%／+12%（紫／藍／綠）。兩者相加，總距離上限 ×1.70
const SLIDE={per3:0.08,per5hit:1,maxHits:4,cap:1.70};
RUNES['長滑步']=['w',v=>`跪地滑行距離 +${v}%（詩人專用）`,[30,20,12],'',{bard:1}];
function slideFor(e,rv){const ed=SLIDE.per3*Math.floor(e/3),m=Math.min(SLIDE.cap,1+ed+(rv||0)/100);return{m,h:Math.min(SLIDE.maxHits,1+Math.floor(e/5)),ed,rv:rv||0}}
function slideRuneV(it){return it&&it.rune&&it.rune.n==='長滑步'?RUNES['長滑步'][2][it.rune.g]:0}
window.bSlideStat=function(){const it=eqItem('w');return slideFor(SAVE.slot?SAVE.slot.e||0:0,slideRuneV(it))};
// 「長滑步」只給詩人：苦達斯抽到就重抽
window.rollRune=(o=>t=>{let n=o(t);for(let i=0;i<12&&RUNES[n]&&RUNES[n][4]&&RUNES[n][4].bard&&heroCls()!=='b';i++)n=o(t);return n})(window.rollRune);
// 說明欄：樂器顯示目前的滑行成長
window.itemLines=(o=>it=>{const out=o(it);if(it&&it.t==='w'&&wcOf(it)==='b'){const e=effE(it),S=slideFor(e,slideRuneV(it));
  out.push(['跪地滑行',`距離 ×${S.m.toFixed(2)}（強化 +${Math.round(S.ed*100)}%${S.rv?`、長滑步 +${S.rv}%`:''}）、每個敵人 ${S.h} 段${e<15?`（下一階 +${Math.min(Math.ceil((e+1)/3)*3,Math.ceil((e+1)/5)*5)}）`:''}`,[180,230,255]])}return out})(window.itemLines);
window.__slide={slideFor,SLIDE,table:()=>Array.from({length:16},(_,e)=>[e,slideFor(e,0).m,slideFor(e,0).h])};
// 滑行當下的提示字：有成長時顯示倍率與段數
window.bStartSlide=(o=>dir=>{o(dir);const S=bSlideStat();if(S0&&S0.callout&&(S.m>1||S.h>1))S0.callout.txt=`跪地滑行 ×${S.m.toFixed(2)}・${S.h} 段`})(window.bStartSlide);
// 追加段數：滑行打中後，每 0.06 秒再打 1 段（0.45 倍、不再重複絆倒）
window.bStep=(o=>dt=>{o(dt);const s=S0;if(!s||!s.slq||!s.slq.length)return;const t=s.t;
  s.slq=s.slq.filter(q=>{const m=s.mobs.find(x=>x.id===q.id);if(!m||m.gone||m.dying)return false;
    while(q.n>0&&t>=q.next){bHit(m,'n','chg',0.45,false);s.fx.push({k:'b_trip',x:m.x,y:m.y,t0:t});s.hitstop=Math.max(s.hitstop,0.02);sfx('hit',0.2);q.n--;q.next+=0.06}return q.n>0})})(window.bStep);
