// 錄影檔補上正確長度（與 m23.js 相同，給蜜糖之家單獨開啟時用）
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
