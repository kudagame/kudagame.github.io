// ===== 手機版：觸控操作＋Android 平台橋接（只在 APK、觸控裝置或 ?mob=1 時啟用） =====
(()=>{
const QM=new URLSearchParams(location.search);const BR=window.AndroidBridge||null;
// 觸控裝置（含 iPad、觸控筆電）都載入；鍵盤＋滑鼠時隱藏觸控按鍵，碰螢幕再出現
const COARSE=matchMedia('(pointer:coarse)').matches;
const ON=QM.get('mob')!=='0'&&(!!BR||QM.get('mob')==='1'||navigator.maxTouchPoints>0||COARSE);
if(!ON)return;
let IM=(BR||QM.get('mob')==='1'||COARSE)?'touch':'kb';// touch：觸控按鍵；kb：鍵盤滑鼠
window.__mob={on:true,android:!!BR,get im(){return IM},relayout:()=>{try{layout()}catch(e){}}};
const IOS=/iP(hone|ad|od)/.test(navigator.userAgent)||(navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1);
const CANREC=!!BR||!!(window.MediaRecorder&&HTMLCanvasElement.prototype.captureStream);
// ---------- Android 平台橋接：存檔、錄影、離開 ----------
if(BR){const of=window.fetch.bind(window);
  const R=(st,body,ct)=>new Response(st===204?null:body,{status:st,headers:ct?{'Content-Type':ct}:{}});
  const b64=async blob=>{const u=new Uint8Array(await blob.arrayBuffer());let s='';for(let i=0;i<u.length;i+=0x8000)s+=String.fromCharCode.apply(null,u.subarray(i,i+0x8000));return btoa(s)};
  window.fetch=async(u,o={})=>{const url=typeof u==='string'?u:(u&&u.url)||'';const a=new URL(url,location.href);const p=a.pathname.replace(/^\//,''),q=a.searchParams,m=(o.method||'GET').toUpperCase();
    try{
      if(p==='save'&&m==='POST'){const b=typeof o.body==='string'?o.body:await new Response(o.body).text();return R(BR.save(b)?204:500)}
      if(p==='load'){const s=BR.load();return s?R(200,s,'application/json'):R(404,'')}
      if(p==='ping')return R(204);
      if(p==='quit'){setTimeout(()=>BR.quit(),300);return R(204)}
      if(p==='savepath')return R(200,BR.savePath(),'text/plain; charset=utf-8');
      if(p==='rec'&&m==='POST'){const nm=q.get('name')||'rec',ext=q.get('ext')||'webm';
        if(q.get('end')==='1')return R(200,BR.recEnd(nm,ext),'application/json');
        BR.recChunk(nm,+(q.get('seq')||0),ext,await b64(o.body));return R(204)}
      if(p==='recstat')return R(200,BR.recStat(q.get('name')||''),'application/json');
    }catch(e){return R(500,String(e))}
    return of(u,o)};
  const sb=navigator.sendBeacon&&navigator.sendBeacon.bind(navigator);
  navigator.sendBeacon=(u,d)=>{try{if(String(u).replace(/^.*\//,'')==='save'){if(typeof d==='string')BR.save(d);else if(d&&d.text)d.text().then(t=>BR.save(t));return true}}catch(e){}return sb?sb(u,d):false};
}

// ---------- Android：存檔匯出／匯入改用系統的「儲存／開啟檔案」 ----------
if(BR){const nm=()=>{const d=new Date(),p=n=>String(n).padStart(2,'0');return `存檔備份_${d.getFullYear()}${p(d.getMonth()+1)}${p(d.getDate())}_${p(d.getHours())}${p(d.getMinutes())}.json`};
  window.m21Export=()=>{try{G('m2Save')();BR.exportSave(JSON.stringify(G('SAVE'),null,1),nm())}catch(e){G('m21Toast')('匯出失敗：'+e)}};
  window.m21Import=()=>{try{BR.importSave()}catch(e){G('m21Toast')('匯入失敗：'+e)}};
  window.__sioCb=(kind,ok,data)=>{const toast=G('m21Toast');
    if(kind==='export'){toast(ok?('已匯出存檔：'+data):('沒有匯出'+(data?'（'+data+'）':'')),7000);return}
    if(kind!=='import')return;if(!ok){if(data)toast('沒有匯入（'+data+'）',5000);return}
    try{const o=JSON.parse(String(data).replace(/^\uFEFF/,''));if(!G('m21Valid')(o)){toast('這不是有效的存檔檔案');return}
      if(!confirm('要用匯入的存檔取代目前進度嗎？（目前進度會先自動備份成 .bak）'))return;
      G('migrate')(o);G('m21Migrate')(o);o.ts=Date.now();SAVE=o;G('m2Save')();G('calcGS')();G('buildTints')();G('m21AudioApply')();
      try{G('m22ApplyHero')();G('calcGS')()}catch(e){}toast('匯入完成')}catch(e){toast('匯入失敗：'+e)}}}
// ---------- 鍵盤模擬（多個來源可以同時按住同一個鍵） ----------
const HOLD={};// code -> Set(src)
const KEYN={Space:' ',Enter:'Enter',Escape:'Escape',Tab:'Tab',ArrowLeft:'ArrowLeft',ArrowRight:'ArrowRight',ArrowUp:'ArrowUp',ArrowDown:'ArrowDown',ShiftLeft:'Shift',Semicolon:';',Quote:"'",BracketLeft:'[',BracketRight:']',Backspace:'Backspace',F9:'F9'};
const kev=(t,code)=>{const key=KEYN[code]||(code.startsWith('Key')?code.slice(3).toLowerCase():code);window.dispatchEvent(new KeyboardEvent(t,{code,key,bubbles:true,cancelable:true}))};
function kDown(src,code){const s=HOLD[code]||(HOLD[code]=new Set());const was=s.size>0;s.add(src);if(!was)kev('keydown',code)}
function kUp(src,code){const s=HOLD[code];if(!s||!s.has(src))return;s.delete(src);if(!s.size)kev('keyup',code)}
function kForceUp(code){if(HOLD[code]&&HOLD[code].size)kev('keyup',code)}
const raf=()=>new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r)));
function tapKey(code){kDown('tap',code);setTimeout(()=>kUp('tap',code),90)}
window.__mobKey=tapKey;
// 連按兩下（肩撞／踱地／滑行／跪彈）：按→放→按，第二下按住直到手指放開
const stepWait=()=>new Promise(r=>{const n0=window.__fn||0;let k=0;const f=()=>{if((window.__fn||0)!==n0||++k>10)r();else requestAnimationFrame(f)};requestAnimationFrame(f)});
async function dbl(code,src){kev('keyup',code);kev('keydown',code);await stepWait();kev('keyup',code);kev('keydown',code);(HOLD[code]||(HOLD[code]=new Set())).add(src)}
// ---------- 狀態 ----------
const G=n=>{try{return eval(n)}catch(e){return undefined}};
function ctx(){const md=G('mode'),ui=G('UI'),pa=G('paused'),pw=G('pauseWhy');if(md===undefined||!G('SAVE'))return 'load';if(window.__w29ui)return 'menu';
  if(md==='play'&&!pa&&!(ui&&ui.kind))return 'play';
  if(md==='play'&&pa&&pw==='esc')return 'pause';
  if(ui&&ui.kind==='bag')return 'bag';if(ui&&ui.kind==='char')return 'char';if(ui&&/^(rr|inh|up)$/.test(ui.kind))return 'smith';if(ui&&ui.kind)return 'ui';
  if(md==='map')return 'map';return 'menu'}
const hero=()=>{const S=G('SAVE');return S&&(S.hero==='bard'||S.hero==='archer'||S.hero==='heal')?S.hero:'kudas'};
const face=()=>{const s=G('S0');return s&&s.P&&s.P.face<0?'ArrowLeft':'ArrowRight'};
// ---------- 樣式 ----------
const css=`
html,body{touch-action:none;-webkit-user-select:none;user-select:none;-webkit-touch-callout:none;-webkit-tap-highlight-color:transparent;overscroll-behavior:none}
html.mobt #wrap{display:block!important}html.mobt #m21rec,html.mobt #m21toast{pointer-events:none}html.mobt #m21rec{left:50%!important;top:48px!important;transform:translateX(-50%)}html.mobt #c{position:absolute}
html:not(.mobt) #mob{display:none!important}
#mobrot{position:fixed;inset:0;z-index:50;display:none;flex-direction:column;align-items:center;justify-content:center;gap:18px;background:#0d0906;color:#f3dfb0;font:bold 22px NSans,sans-serif;text-align:center}
#mobrot .ph{width:70px;height:120px;border:4px solid #d6ac54;border-radius:12px;animation:mrot 2.2s ease-in-out infinite}
@keyframes mrot{0%,25%{transform:rotate(0)}55%,100%{transform:rotate(-90deg)}}
html.mobt.rot #mobrot{display:flex}
#sa{position:fixed;left:0;top:0;width:0;height:0;visibility:hidden;pointer-events:none;padding:env(safe-area-inset-top) env(safe-area-inset-right) env(safe-area-inset-bottom) env(safe-area-inset-left)}
#mob{position:fixed;inset:0;pointer-events:none;z-index:20;font-family:NSans,sans-serif;font-weight:bold}
#mob .b{position:absolute;pointer-events:auto;box-sizing:border-box;border-radius:7px;color:#fff4d6;text-align:center;display:flex;flex-direction:column;align-items:center;justify-content:center;line-height:1.05;
  background:rgba(40,26,14,.78);border:2px solid #d6ac54;box-shadow:inset 0 0 0 2px rgba(92,62,28,.9),inset 0 0 0 4px rgba(60,40,18,.7),inset 0 -6px 0 3px rgba(0,0,0,.25),0 2px 0 rgba(0,0,0,.5);text-shadow:0 1px 0 #000,1px 0 0 #000,-1px 0 0 #000,0 -1px 0 #000}
#mob .b small{font-size:.62em;color:#e8d2a0;opacity:.9;margin-top:1px}
#mob .b.dn{background:rgba(150,104,40,.92);border-color:#ffe08a;transform:translateY(1px);box-shadow:inset 0 0 0 2px rgba(255,220,140,.6),inset 0 0 0 5px rgba(120,82,36,.8),0 0 10px rgba(255,210,120,.6)}
#mob .b.big{border-radius:50%;border-width:3px;background:rgba(120,30,20,.8);border-color:#ffcf6a}
#mob .b.big.dn{background:rgba(200,70,40,.95)}
#mob .b.sys{background:rgba(20,14,10,.72);border-color:#9c7a3c}
#mob .b.hot{border-color:#ff6a5a;color:#ffd0c8}
#mob .b.on{border-color:#8fe08f}
#mob .b .cd{position:absolute;left:0;right:0;bottom:0;background:rgba(0,0,0,.55);border-radius:0 0 5px 5px;pointer-events:none}
#mob.side .b{background:rgba(40,26,14,.5)}#mob.side .b.big{background:rgba(120,30,20,.55)}#mob.side .b.sys{background:rgba(20,14,10,.6)}
#mob .pad{position:absolute;pointer-events:auto;border-radius:50%;background:radial-gradient(circle,rgba(60,40,20,.55) 0 30%,rgba(30,20,10,.45) 31% 62%,rgba(20,14,8,.35) 63%);border:2px solid rgba(214,172,84,.8);box-shadow:inset 0 0 0 3px rgba(92,62,28,.6),inset 0 0 0 7px rgba(40,26,14,.4)}
#mob .pad i{position:absolute;width:0;height:0;border:solid transparent;opacity:.75}
#mob .pad .nub{position:absolute;border-radius:50%;background:rgba(214,172,84,.55);border:2px solid #ffe08a;pointer-events:none;box-shadow:inset 0 0 0 3px rgba(120,82,36,.6)}
#mob .panel{position:absolute;pointer-events:none;background:linear-gradient(#1a120b,#0d0906);border-top:2px solid #6b5026;box-shadow:inset 0 3px 0 #2c1f12,inset 0 6px 0 #1f160d}
`;
const st=document.createElement('style');st.textContent=css;document.head.appendChild(st);
let vm=document.querySelector('meta[name=viewport]');if(!vm){vm=document.createElement('meta');vm.name='viewport';document.head.appendChild(vm)}
vm.content='width=device-width,initial-scale=1,maximum-scale=1,user-scalable=no,viewport-fit=cover';
const root=document.createElement('div');root.id='mob';document.body.appendChild(root);
const rot=document.createElement('div');rot.id='mobrot';rot.innerHTML='<div class="ph"></div><div>請把手機轉成橫向</div><div style="font-size:15px;opacity:.7">艾爾琳之旅用橫向畫面遊玩</div>';document.body.appendChild(rot);
const saP=document.createElement('div');saP.id='sa';document.body.appendChild(saP);
// 安全區（iPhone 瀏海、Home 條）。測試可用 ?sa=上,右,下,左
let SA={t:0,r:0,b:0,l:0};
function readSA(){const q=QM.get('sa');if(q){const v=q.split(',').map(Number);SA={t:v[0]||0,r:v[1]||0,b:v[2]||0,l:v[3]||0};return}
  const c=getComputedStyle(saP);SA={t:parseFloat(c.paddingTop)||0,r:parseFloat(c.paddingRight)||0,b:parseFloat(c.paddingBottom)||0,l:parseFloat(c.paddingLeft)||0}}
document.documentElement.classList.toggle('mobt',IM==='touch');
const panel=document.createElement('div');panel.className='panel';root.appendChild(panel);
const cv=document.getElementById('c');
// ---------- 按鈕定義 ----------
// k：按住的鍵（可以多個），dbl：連按兩下的方向（'face' 或鍵名），fn：自訂
const BT={
 atkK:{t:'連斬',s:'J',k:['KeyJ'],big:1},atkB:{t:'連擊',s:'J',k:['KeyJ'],big:1},
 jump:{t:'跳躍',s:'Space',k:['Space']},
 stabK:{t:'刺擊',s:'K',k:['KeyK']},swordK:{t:'大劍',s:'L',k:['KeyL']},
 triB:{t:'三連音',s:'K',k:['KeyK']},melB:{t:'旋律',s:'L',k:['KeyL']},
 dodgeB:{t:'後跳',s:'Shift',k:['ShiftLeft']},ultB:{t:'大招',s:'K+L',k:['KeyK','KeyL']},emoteB:{t:'演奏',s:'H',k:['KeyH']},
 chgK:{t:'肩撞',s:'→→',dbl:'face',cd:'chg'},stpK:{t:'踱地',s:'↓↓',dbl:'ArrowDown',cd:'stp'},
 slideB:{t:'滑行',s:'→→',dbl:'face'},kneelB:{t:'跪彈',s:'↓↓',dbl:'ArrowDown'},
 sumK:{t:'召喚',s:'V',k:['KeyV']},sumB:{t:'召喚',s:'V',k:['KeyV']},
 atkA:{t:'射擊',s:'J',k:['KeyJ'],big:1},wingA:{t:'翼矛',s:'K',k:['KeyK']},fireA:{t:'烈焰箭',s:'L',k:['KeyL']},rainA:{t:'箭雨',s:'↓K',k:['ArrowDown','KeyK']},flipA:{t:'扇射',s:'↓L',k:['ArrowDown','KeyL']},
 rollA:{t:'翻滾',s:'Shift',k:['ShiftLeft']},snipeA:{t:'狙擊',s:'K+L',k:['KeyK','KeyL']},ultA:{t:'絕招',s:'J+K',k:['KeyJ','KeyK']},sumA:{t:'援助',s:'V',k:['KeyV']},
 atkH:{t:'普攻',s:'J',k:['KeyJ'],big:1},linkH:{t:'生命連結',s:'K',k:['KeyK']},phH:{t:'幻痛',s:'L',k:['KeyL']},puH:{t:'生命脈動',s:'↓K',k:['ArrowDown','KeyK']},prH:{t:'防護',s:'↓L',k:['ArrowDown','KeyL']},
 dashH:{t:'衝刺',s:'Shift',k:['ShiftLeft']},glH:{t:'召喚輝光',s:'K+L',k:['KeyK','KeyL']},ultH:{t:'天使之翼',s:'J+K',k:['KeyJ','KeyK']},sumH:{t:'援助',s:'V',k:['KeyV']},
 use:{t:'互動',s:'E',k:['KeyE'],sys:1},pause:{t:'暫停',s:'Esc',k:['Escape'],sys:1},bagO:{t:'背包',s:'I',k:['KeyI'],sys:1},
 charO:{t:'角色',s:'C',k:['KeyC'],sys:1},untf:{t:'解變身',s:'T',k:['KeyT'],sys:1,hot:1},
 rec:{t:'錄影',s:'F9',k:['F9'],sys:1},mute:{t:'靜音',s:'M',k:['KeyM'],sys:1},
 ok:{t:'確定',s:'Enter',k:['Enter'],big:1},j:{t:'J',s:'選擇',k:['KeyJ']},back:{t:'返回',s:'Esc',k:['Escape']},tab:{t:'切換',s:'Tab',k:['Tab']},
 toMap:{t:'回地圖',s:'Q',k:['KeyQ'],hot:1},musD:{t:'音樂－',s:'[',k:['BracketLeft']},musU:{t:'音樂＋',s:']',k:['BracketRight']},sfxD:{t:'音效－',s:';',k:['Semicolon']},sfxU:{t:'音效＋',s:"'",k:['Quote']},
 sell:{t:'賣掉',s:'X',k:['KeyX']},dis:{t:'分解',s:'C',k:['KeyC']},sellG:{t:'賣綠色',s:'G',k:['KeyG']},sellW:{t:'清白裝',s:'H',k:['KeyH']},tfU:{t:'搗蛋鬼',s:'U',k:['KeyU']},tfY:{t:'惡魔貓',s:'Y',k:['KeyY']},bagC:{t:'關閉',s:'I',k:['KeyI']},
 clr:{t:'清除',s:'X',k:['KeyX']},uiSz:{t:'按鍵大小',s:'中',fn:()=>uiSet('sz')},uiOp:{t:'按鍵濃淡',s:'中',fn:()=>uiSet('op')},mpos:{t:'按鍵位置',s:'拖曳調整',fn:()=>edOpen()},ndsMode:{get t(){return (innerWidth<480&&innerHeight>innerWidth)?'GB模式':'NDS模式'},s:'開/關',fn:()=>{if(window.__nds)window.__nds.toggle()}},recMode:{t:'錄影畫面',get s(){return window.__recX&&window.__recX.mode()==='battle'?'僅戰鬥':'雙螢幕'},fn:()=>{if(window.__recX)window.__recX.flip()}},fupd:{t:'強制更新',get s(){return window.__APP_VER_LABEL||''},fn:()=>{if(window.__forceUpdate)window.__forceUpdate()}},juke:{t:'換曲',s:'B',k:['KeyB']},mapBag:{t:'背包',s:'I',k:['KeyI']},mapChar:{t:'角色',s:'C',k:['KeyC']},sfGo:{t:'精靈鍛造',s:'F',fn:()=>{if(window.__sf){const L=typeof UI!=='undefined'&&UI.kind==='bag'&&SAVE.inv[UI.sel];window.__sf.open(L&&L.t==='w'?L.id:0)}}},
};
const EL={};
function mkBtn(id){const d=BT[id];const e=document.createElement('div');e.className='b'+(d.big?' big':'')+(d.sys?' sys':'')+(d.hot?' hot':'');e.dataset.id=id;
  e.innerHTML=`<span>${d.t}</span><small>${d.s}</small>`+(d.cd?'<div class="cd"></div>':'');root.appendChild(e);
  const ptrs=new Set();const src='b:'+id;
  const down=ev=>{ev.preventDefault();ev.stopPropagation();try{e.setPointerCapture(ev.pointerId)}catch(_){}if(ptrs.has(ev.pointerId))return;ptrs.add(ev.pointerId);if(ptrs.size>1)return;e.classList.add('dn');buzz();if(d.fn){d.fn();return}
    if(d.dbl)dbl(d.dbl==='face'?(PAD.dir.h||face()):d.dbl,src);else for(const k of d.k)kDown(src,k)};
  const up=ev=>{if(!ptrs.delete(ev.pointerId)||ptrs.size)return;e.classList.remove('dn');if(d.fn)return;const rel=()=>{if(d.dbl){const c=d.dbl==='face'?null:d.dbl;for(const k of c?[c]:['ArrowLeft','ArrowRight'])kUp(src,k)}else for(const k of d.k)kUp(src,k)};setTimeout(rel,d.dbl?140:40)};
  e.addEventListener('pointerdown',down);e.addEventListener('pointerup',up);e.addEventListener('pointercancel',up);e.addEventListener('lostpointercapture',up);
  EL[id]=e;return e}
for(const id in BT)mkBtn(id);
// ---------- 方向盤（8 方向，放開再按＝連按） ----------
const PAD={el:document.createElement('div'),nub:document.createElement('div'),id:null,cx:0,cy:0,r:60,dir:{h:null,v:null}};
PAD.el.className='pad';PAD.nub.className='nub';PAD.el.appendChild(PAD.nub);root.appendChild(PAD.el);
for(const a of ['u','d','l','r']){const i=document.createElement('i');i.dataset.a=a;PAD.el.appendChild(i)}
function padSet(h,v){const D=PAD.dir;if(D.h!==h){if(D.h)kUp('pad',D.h);if(h)kDown('pad',h);D.h=h}if(D.v!==v){if(D.v)kUp('pad',D.v);if(v)kDown('pad',v);D.v=v}}
function padMove(x,y){const dx=x-PAD.cx,dy=y-PAD.cy,r=PAD.r,d=Math.hypot(dx,dy);let h=null,v=null;
  if(d>r*0.28){const a=Math.atan2(dy,dx);const s=Math.PI/8;// 8 等分
    if(Math.abs(a)<3*s)h='ArrowRight';else if(Math.abs(a)>5*s)h='ArrowLeft';if(a>s&&a<7*s)v='ArrowDown';else if(a<-s&&a>-7*s)v='ArrowUp'}
  padSet(h,v);const k=Math.min(1,d/r)*r*0.55;const nb=PAD.nub,ns=PAD.ns;nb.style.left=(PAD.lx+(d?dx/d*k:0)-ns/2)+'px';nb.style.top=(PAD.ly+(d?dy/d*k:0)-ns/2)+'px'}
function padCenter(){const nb=PAD.nub,ns=PAD.ns;nb.style.left=(PAD.lx-ns/2)+'px';nb.style.top=(PAD.ly-ns/2)+'px'}
PAD.el.addEventListener('pointerdown',e=>{e.preventDefault();if(PAD.id!==null)return;PAD.id=e.pointerId;try{PAD.el.setPointerCapture(e.pointerId)}catch(_){}padMove(e.clientX,e.clientY)});
PAD.el.addEventListener('pointermove',e=>{if(e.pointerId===PAD.id)padMove(e.clientX,e.clientY)});
const padEnd=e=>{if(e.pointerId!==PAD.id)return;PAD.id=null;padSet(null,null);padCenter()};
PAD.el.addEventListener('pointerup',padEnd);PAD.el.addEventListener('pointercancel',padEnd);PAD.el.addEventListener('lostpointercapture',padEnd);
let vib=true;function buzz(){if(!vib)return;try{if(BR&&BR.vibrate)BR.vibrate(12);else if(navigator.vibrate)navigator.vibrate(12)}catch(e){}}
// ---------- M2.5e 戰鬥操作層：左半邊浮動搖桿＋右下扇形技能 ----------
// 整層是一張預先畫好的畫布，只在按下／放開、冷卻或能量變化時重畫；搖桿只用 transform 移動，不觸發版面重排
const UIO=(()=>{let o={};try{o=JSON.parse(localStorage.getItem('erinn_mobui')||'{}')}catch(e){}const r={sz:[0,1,2].includes(o.sz)?o.sz:1,op:[0,1,2].includes(o.op)?o.op:1};if(typeof o.ov==='number'&&o.ov>=0.25&&o.ov<=1)r.ov=o.ov;return r})();
const SZK=[0.86,1,1.14],OPK=[0.5,0.74,0.94];
const opA=()=>UIO.ov!=null?UIO.ov:OPK[UIO.op];
function uiSet(k){UIO[k]=(UIO[k]+1)%3;if(k==='op')delete UIO.ov;try{localStorage.setItem('erinn_mobui',JSON.stringify(UIO))}catch(e){}G('m21Toast')((k==='sz'?'按鍵大小：':'按鍵濃淡：')+(k==='sz'?['小','中','大']:['淡','中','濃'])[UIO[k]]);PL=null}
const hc=document.createElement('canvas');hc.id='mobc';root.appendChild(hc);const hx=hc.getContext('2d');
const JB=document.createElement('canvas'),JK=document.createElement('canvas');JB.className=JK.className='mj';root.appendChild(JB);root.appendChild(JK);
st.textContent+=`#mobc{position:absolute;left:0;top:0;pointer-events:none;display:none}#mob .mj{position:absolute;left:0;top:0;pointer-events:none;display:none;will-change:transform}
#mob.play #mobc,#mob.play .mj{display:block}`;
// 每個英雄的配置：大攻擊鍵＋內圈 4 顆（180°→264°，左→上）＋外圈（角度、種類）＋小按鈕
const PDEF={
 kudas:{atk:'atkK',r1:['jump','stabK','swordK'],r2:[['chgK',178],['stpK',204],['sumK',236,'sum']],small:[]},
 bard:{atk:'atkB',r1:['dodgeB','triB','melB'],r2:[['jump',175],['slideB',199],['kneelB',223],['ultB',249,'ult'],['sumB',277,'sum']],small:[]},
 archer:{atk:'atkA',r1:['rollA','wingA','fireA'],r2:[['rainA',176],['flipA',200],['snipeA',226,'ult'],['ultA',254,'ult'],['sumA',280,'sum']],small:['jump']},
 heal:{atk:'atkH',r1:['dashH','linkH','phH'],r2:[['puH',176],['prH',200],['glH',226,'ult'],['ultH',254,'ult'],['sumH',280,'sum']],small:['jump']}};
const TOPI=['pause','bagO','charO','rec','mute'];
const LBL={atkK:'連斬',atkB:'連擊',jump:'跳躍',stabK:'刺擊',swordK:'大劍',chgK:'肩撞',stpK:'踱地',sumK:'召喚',triB:'三連音',melB:'旋律',dodgeB:'後跳',ultB:'大招',slideB:'滑行',kneelB:'跪彈',sumB:'召喚',emoteB:'演奏',atkA:'射擊',wingA:'翼矛',fireA:'烈焰',rainA:'箭雨',flipA:'扇射',rollA:'翻滾',snipeA:'狙擊',ultA:'絕招',sumA:'援助',atkH:'普攻',linkH:'連結',phH:'幻痛',puH:'脈動',prH:'防護',dashH:'衝刺',glH:'輝光',ultH:'絕招',sumH:'援助',use:'互動',untf:'解變身'};
const SUBL={chgK:'→→',stpK:'↓↓',slideB:'→→',kneelB:'↓↓',sumK:'詩人',sumB:'苦達',rainA:'↓K',flipA:'↓L',snipeA:'K+L',ultA:'J+K',puH:'↓K',prH:'↓L',glH:'K+L',ultH:'J+K'};
const BUFOK={jump:1,stabK:1,swordK:1,triB:1,melB:1,dodgeB:1,ultB:1,sumK:1,sumB:1,wingA:1,fireA:1,rainA:1,flipA:1,rollA:1,snipeA:1,ultA:1,sumA:1,linkH:1,phH:1,puH:1,prH:1,dashH:1,glH:1,ultH:1,sumH:1};
let PL=null,hudSig='',hudDirty=true,hudRaf=0;const PRESS=new Map();// id -> 指頭數
function playLayout(){const vw=L.vw,vh=L.vh,hr=hero(),D=PDEF[hr],S=G('SAVE');
  const base=L.uFix?L.uFix:L.mode==='panel'?Math.min((vh-L.gh)*0.2,vw*0.075,vh*0.13):Math.min(vh*0.125,vw*0.07);
  const u=Math.min(62,Math.max(34,base))*SZK[UIO.sz],m=Math.max(8,u*0.16),gap=u*0.16;
  const Ra=u*0.98,Rs=u*0.56,Ox=vw-SA.r-m-Ra,Oy=vh-SA.b-m-Ra,B=[];
  const add=(id,x,y,r,kind)=>B.push({id,x,y,r,w:2*r,h:2*r,kind,vis:true});
  add(D.atk,Ox,Oy,Ra,'atk');const R1=Ra+gap+Rs;
  D.r1.forEach((id,i)=>{const a=(180+i*45)*Math.PI/180;add(id,Ox+R1*Math.cos(a),Oy+R1*Math.sin(a),Rs,'sk')});
  for(const [id,deg,kind] of D.r2){const r=kind==='ult'?u*0.68:kind==='sum'?u*0.6:Rs,R2=R1+Rs+gap+r,a=deg*Math.PI/180;add(id,Ox+R2*Math.cos(a),Oy+R2*Math.sin(a),r,kind||'sk')}
  // 上方小圖示（暫停、背包、角色、錄影、靜音）：右上角一排
  // 摺疊（左右有黑邊）放左側黑邊頂端；展開（下方控制區）放控制區頂端中央；都不行才放右上角，不蓋住遊戲畫面
  const is=Math.max(30,u*0.6),ig=Math.max(6,gap);let iBot;const icon=(id,x,y)=>B.push({id,x,y,r:is/2,w:is,h:is,kind:'icon',vis:true});
  const TI=TOPI.filter(id=>id!=='rec'||CANREC);
  // 左黑邊（扣掉瀏海）放得下就放左邊；放不下改右黑邊；再不行放上方黑邊或右上角
  const side=L.mode==='side',gutL=side?(L.gx||0)-SA.l:0,gutR=side?vw-(L.gx||0)-L.gw-SA.r:0,colsL=Math.floor((gutL-ig)/(is+ig)),colsR=Math.floor((gutR-ig)/(is+ig));
  let cols=0,iconsR=false;const ty=Math.max(SA.t,L.top0||0)+ig;
  const grid=(x0g,gut,c)=>{const x0=x0g+(gut-(c*is+(c-1)*ig))/2+is/2;TI.forEach((id,k)=>icon(id,x0+(k%c)*(is+ig),ty+is/2+Math.floor(k/c)*(is+ig)));return ty+Math.ceil(TI.length/c)*(is+ig)};
  if(colsL>=1&&(colsL>=2||TI.length*(is+ig)<vh*0.5)){cols=Math.min(colsL,3);iBot=grid(SA.l,gutL,cols)}
  else if(colsR>=2){cols=Math.min(colsR,3);iconsR=true;iBot=grid(L.gx+L.gw,gutR,cols)}
  else if(L.mode==='panel'&&vh-L.gh-L.top0>is*3){const y=L.top0+L.gh+m+is/2,w=TI.length*is+(TI.length-1)*ig;let x=(vw-w)/2+is/2;for(const id of TI){icon(id,x,y);x+=is+ig}iBot=0}
  else if(L.mode==='side'&&vh-SA.b-(L.gy+L.gh)>is*1.3){const y=(L.gy+L.gh+vh-SA.b)/2,w=TI.length*is+(TI.length-1)*ig;let x=(vw-w)/2+is/2;for(const id of TI){icon(id,x,y);x+=is+ig}iBot=0}
  else{let ix=vw-SA.r-m-is/2;for(const id of TI){icon(id,ix,ty+is/2);ix-=is+ig}iBot=ty+is+ig;iconsR=true}
  const iy=0;
  // 小按鈕（演奏、互動、解變身）：扇形上方靠右
  const top=Math.min(...B.filter(b=>b.kind!=='icon').map(b=>b.y-b.r)),rs=u*0.42;const sm=D.small.filter(id=>id!=='untf'||(S&&S.tf)||ED);
  if(L.mode==='panel'&&hhOn()){/* T-122：掌機面板的小鍵先放右側，稍後 hhArrange 移到搖桿上方 */
    const rb=B.filter(b=>b.kind!=='icon');const lx=Math.min(...rb.map(b=>b.x-b.r));sm.forEach((id,k)=>add(id,lx-gap*2-rs-k*(2*rs+gap),vh-SA.b-m-rs,rs,'small'))}
  else if(L.mode==='panel'){const lx=Math.min(...B.filter(b=>b.kind!=='icon').map(b=>b.x-b.r));sm.forEach((id,k)=>add(id,lx-gap*2-rs-k*(2*rs+gap),vh-SA.b-m-rs,rs,'small'))}
  else sm.forEach((id,k)=>{let x=vw-SA.r-m-rs-Math.floor(k/2)*(2*rs+gap),y=top-gap-rs-(k%2)*(2*rs+gap);if(y-rs<(iconsR?iBot:0)){y=top-gap-rs;x=vw-SA.r-m-rs-k*(2*rs+gap)}add(id,x,y,rs,'small')});
  let Rj=u*1.18,jx=SA.l+m+Rj+u*0.3,jy=vh-SA.b-m-Rj-u*0.15;
  // W2.9：玩家自訂的位置／大小（以畫面比例存，沒調過就是原本的位置）
  const ov=posGet(ED?ED.d:POS);
  for(const b of B){const o=ov[b.id];if(!o)continue;const k=Math.max(0.6,Math.min(1.6,o.s||1));b.r*=k;b.w*=k;b.h*=k;if(o.x!=null){b.x=o.x*vw;b.y=o.y*vh}posClamp(b,vw,vh)}
  {const o=ov.joy;if(o){Rj*=Math.max(0.6,Math.min(1.6,o.s||1));if(o.x!=null){jx=o.x*vw;jy=o.y*vh}}const mj=8;jx=Math.max(SA.l+Rj+mj,Math.min(vw*0.5,jx));jy=Math.max(SA.t+Rj+mj,(iconsR?0:iBot)+Rj,vh*0.35,Math.min(vh-SA.b-Rj-mj,jy));jy=Math.min(vh-SA.b-Rj-mj,jy)}
  try{if(document.documentElement.classList.contains('nds-deck-on'))for(const b of B)if(b.kind==='icon')b.vis=false}catch(e){}
  PL={u,B,Rj,jx,jy,rx:jx,ry:jy,zx:vw*0.5,zy:iconsR?0:iBot,hr,tf:!!(S&&S.tf),key:pkey()};
  const d=Math.min(devicePixelRatio||1,2);hc.width=Math.round(vw*d);hc.height=Math.round(vh*d);hc.style.width=vw+'px';hc.style.height=vh+'px';PL.d=d;
  // 搖桿底座與握把：先畫好兩張小圖，之後只移動
  const bw=Math.ceil(Rj*2+8);JB.width=JB.height=Math.round(bw*d);JB.style.width=JB.style.height=bw+'px';const bx=JB.getContext('2d');bx.setTransform(d,0,0,d,0,0);
  const c=bw/2;let g=bx.createRadialGradient(c,c,Rj*0.2,c,c,Rj);g.addColorStop(0,'rgba(60,40,20,.35)');g.addColorStop(1,'rgba(20,14,8,.55)');bx.fillStyle=g;bx.beginPath();bx.arc(c,c,Rj,0,7);bx.fill();
  ring(bx,c,c,Rj-1,2.5,'rgba(214,172,84,.9)');ring(bx,c,c,Rj-5,1.5,'rgba(92,62,28,.9)');ring(bx,c,c,Rj*0.62,1,'rgba(214,172,84,.35)');
  for(let i=0;i<4;i++){const a=i*Math.PI/2;bx.save();bx.translate(c+Math.cos(a)*Rj*0.8,c+Math.sin(a)*Rj*0.8);bx.rotate(a);bx.fillStyle='rgba(255,224,138,.85)';bx.beginPath();bx.moveTo(Rj*0.1,0);bx.lineTo(-Rj*0.06,-Rj*0.09);bx.lineTo(-Rj*0.06,Rj*0.09);bx.fill();bx.restore()}
  for(let i=0;i<4;i++){const a=Math.PI/4+i*Math.PI/2;knot(bx,c+Math.cos(a)*(Rj-1),c+Math.sin(a)*(Rj-1),3.5)}
  const kr=Rj*0.42,kw=Math.ceil(kr*2+6);JK.width=JK.height=Math.round(kw*d);JK.style.width=JK.style.height=kw+'px';const kx=JK.getContext('2d');kx.setTransform(d,0,0,d,0,0);const k2=kw/2;
  if(hhOn()){
    bx.clearRect(0,0,bw,bw);drawGBCross(bx,c,c,Rj);
    kx.clearRect(0,0,kw,kw);
  }
  if(!hhOn()){  g=kx.createRadialGradient(k2-kr*0.3,k2-kr*0.3,kr*0.1,k2,k2,kr);g.addColorStop(0,'rgba(255,230,160,.95)');g.addColorStop(1,'rgba(170,120,50,.9)');kx.fillStyle=g;kx.beginPath();kx.arc(k2,k2,kr,0,7);kx.fill();
  ring(kx,k2,k2,kr-1,2,'#ffe08a');ring(kx,k2,k2,kr*0.6,1.5,'rgba(110,70,30,.7)');}
  PL.bw=bw;PL.kw=kw;
  // 直式手機 GB模式（兩段式）：搖桿與技能鍵放進下螢幕本體，在快捷鍵小排下方、底邊上方的範圍內垂直置中
  try{if(document.documentElement.classList.contains('nds-deck-on')){const cs=getComputedStyle(document.documentElement);const ct=parseFloat(cs.getPropertyValue('--gb-ctrl-top')),cb=parseFloat(cs.getPropertyValue('--gb-ctrl-bot'));if(ct>0&&cb>ct+40){const ys=[],ye=[];for(const b of PL.B){if(b.kind!=='icon'){ys.push(b.y-b.r);ye.push(b.y+b.r)}}ys.push(PL.jy-PL.Rj);ye.push(PL.jy+PL.Rj);const top=Math.min(...ys),bot=Math.max(...ye);let shift=bot-cb;if(isPortraitHH())shift=Math.max(shift,bot-(vh-42));for(const b of PL.B){if(b.kind!=='icon')b.y-=shift}PL.jy-=shift;PL.ry=PL.jy;
    // 左右內縮：搖桿整個在左側內框右邊、右側技能鍵整個在右側內框左邊
    const cL=parseFloat(cs.getPropertyValue('--gb-ctrl-left')),cR=parseFloat(cs.getPropertyValue('--gb-ctrl-right'));
    if(cL>0){const dl=cL-(PL.jx-PL.Rj);if(dl>0){PL.jx+=dl;PL.rx=PL.jx}}
    if(cR>0){let mr=-1e9;for(const b of PL.B){if(b.kind!=='icon'&&b.x>=vw*0.5)mr=Math.max(mr,b.x+b.r)}const dr=mr-cR;if(dr>0)for(const b of PL.B){if(b.kind!=='icon'&&b.x>=vw*0.5)b.x-=dr}}
    // T-122：寬螢幕觸控遊戲中，左右按鍵往外靠，讓中間空出放 NDS 功能的區域
    if(!isPortraitHH()&&PL&&root.classList.contains('play')){const k=Math.round(Math.min(44,vw*0.055));PL.jx-=k;PL.rx=PL.jx;for(const b of PL.B){if(b.kind!=='icon'&&b.kind!=='small'&&b.x>=vw*0.5)b.x+=k}}
  }}}catch(e){}
  try{if(hhOn())hhArrange()}catch(e){}
  // T-122b：經典 Game Boy 斜向 B／A：A（主攻）往上提，B（跳躍）留在左下，形成約 25° 斜線
  try{if(hhOn()&&PL){const A=PL.B.find(b=>b.kind==='atk'),Bj=PL.B.find(b=>b.id==='jump');if(A&&Bj){const dx=A.x-Bj.x;A.y=Math.min(A.y,Bj.y-Math.max(0,dx)*0.42)}}else if(A){A.y-=A.r*0.45}}catch(e){}
  // T-122b：A 上提後，周圍技能鍵若壓到 A／B，沿 A 往外推開，保持斜向 B／A 輪廓乾淨
  try{if(hhOn()&&PL&&root.classList.contains('play')){const A=PL.B.find(b=>b.kind==='atk'),Bj=PL.B.find(b=>b.id==='jump');if(A){
    const cs2=getComputedStyle(document.documentElement);const cR=parseFloat(cs2.getPropertyValue('--gb-ctrl-right'))||vw-8,cT=parseFloat(cs2.getPropertyValue('--gb-ctrl-top'))||0;
    const sk=PL.B.filter(b=>b!==A&&b!==Bj&&b.kind!=='icon'&&b.kind!=='small'&&b.vis!==false&&b.x>=vw*0.4);
    const mains=[A,Bj].filter(Boolean);
    for(let it=0;it<12;it++){let moved=false;
      for(const q of sk){for(const m of mains){let dx=q.x-m.x,dy=q.y-m.y,d=Math.hypot(dx,dy);const need=q.r+m.r+5;if(d<need){if(d<0.01){dx=0;dy=-1;d=1}q.x+=dx/d*(need-d);q.y+=dy/d*(need-d);moved=true}}}
      for(let i=0;i<sk.length;i++)for(let j=i+1;j<sk.length;j++){const a=sk[i],b=sk[j];let dx=b.x-a.x,dy=b.y-a.y,d=Math.hypot(dx,dy);const need=a.r+b.r+4;if(d<need){if(d<0.01){dx=1;dy=0;d=1}const p=(need-d)/2;a.x-=dx/d*p;a.y-=dy/d*p;b.x+=dx/d*p;b.y+=dy/d*p;moved=true}}
      for(const q of sk){if(q.x+q.r>cR)q.x=cR-q.r;if(cT>0&&q.y-q.r<cT+2)q.y=cT+2+q.r;if(q.x<vw*0.4+q.r)q.x=vw*0.4+q.r}
      if(!moved)break}}}}catch(e){}
  try{if(hhOn()&&root.classList.contains('play')&&(!isPortraitHH()||D.small.includes('jump')))hhWide(D,ov)}catch(e){}// 直式手機：弓手／夾夾的跳躍原本孤伶伶放在十字鍵上方，也收進右手的按鍵區
  try{if(hhOn()){for(const b of PL.B)if(b.kind==='icon'&&(b.id==='rec'||b.id==='mute'))b.vis=false;hhUtils(true)}else{EL.rec.classList.remove('hh-pill');EL.mute.classList.remove('hh-pill');EL.pause.classList.remove('hh-pill','pz-on');EL.mute.classList.remove('hh-vol','voff');if(root.classList.contains('play')){EL.rec.style.display='none';EL.mute.style.display='none';EL.pause.style.display='none'}}}catch(e){}
  joyPaint();hudDirty=true}
function ring(c,x,y,r,w,col){c.strokeStyle=col;c.lineWidth=w;c.beginPath();c.arc(x,y,r,0,Math.PI*2);c.stroke()}
function knot(c,x,y,s){c.fillStyle='#ffe08a';c.beginPath();c.moveTo(x,y-s);c.lineTo(x+s,y);c.lineTo(x,y+s);c.lineTo(x-s,y);c.closePath();c.fill();c.fillStyle='#5c3e1c';c.fillRect(x-s*0.3,y-s*0.3,s*0.6,s*0.6)}
// ---------- 各按鈕狀態：冷卻（灰色扇形）、能量環（金色）、能不能用 ----------
function bState(id){const s=G('S0'),P=s&&s.P;const o={cd:0,ring:-1,ok:true,ready:false};if(!P)return o;const t=s.t,GSx=G('GS')||{},mv=1-(GSx.mvcd||0);
  const RH=G('RHMAX')||5,FM=G('FOOD_MAX')||3;
  try{if(id==='chgK')o.cd=Math.min(1,Math.max(0,(P.chgCD||0)/(G('CHG').cd*mv)));
    else if(id==='stpK')o.cd=Math.min(1,Math.max(0,(P.stpCD||0)/(G('STP').cd*mv)));
    else if(id==='stabK'){const c=G('STAB_COST')||2;o.ring=Math.min(1,P.rh/c);o.ok=P.rh>=c}
    else if(id==='triB'){o.ring=Math.min(1,P.rh/2);o.ok=P.rh>=2}
    else if(id==='swordK'||id==='melB'){o.ring=Math.min(1,P.rh/3);if(id==='swordK'&&P.rh<3)o.cd=Math.max(0,P.slamCD||0)/2.2}
    else if(id==='ultB'){const UC=(G('BD')||{ult:20}).ult;o.ring=Math.min(1,P.rh/RH);o.cd=Math.max(0,Math.min(1,(P.ultCD||0)/UC));o.ok=P.rh>=RH&&!(P.ultCD>0);o.ready=o.ok}   // W2.3：改回節奏 5
    else if(id==='wingA'||id==='fireA'||id==='rainA'||id==='flipA'||id==='rollA'){const A=G('__ar').AR,M={wingA:['wgCD',A.wing.cd*mv],fireA:['fiCD',A.fire.cd*mv],rainA:['rnCD',A.rain.cd*mv],flipA:['flCD',A.flip.cd*mv],rollA:['rlCD',A.roll.cd]}[id];o.cd=Math.min(1,Math.max(0,(P[M[0]]||0)/M[1]));o.ok=o.cd<=0}
    else if(id==='snipeA'){const A=G('__ar').AR;o.ring=Math.min(1,P.rh/A.snipe.cost);o.cd=Math.min(1,Math.max(0,(P.snCD||0)/(A.snipe.cd*mv)));o.ok=P.rh>=A.snipe.cost&&o.cd<=0;o.ready=o.ok}
    else if(id==='linkH'||id==='phH'||id==='puH'||id==='prH'||id==='dashH'||id==='glH'){const H=P.hl||{},X=G('HL'),M={linkH:['lkCD',X.link.cd*mv],phH:['phCD',X.ph.cd*mv],puH:['puCD',X.pu.cd*mv],prH:['prCD',X.pr.cd*mv],dashH:['dCD',X.dash.cd],glH:['glCD',X.gl.cd*mv]}[id];o.cd=Math.min(1,Math.max(0,(H[M[0]]||0)/M[1]));o.ok=o.cd<=0;if(id==='glH')o.ready=o.ok}
    else if(id==='ultH'){o.ring=Math.min(1,((P.hl||{}).ug||0)/100);o.ok=o.ring>=1;o.ready=o.ok}
    else if(id==='ultA'){const D=G('__ar').DRG;o.ring=Math.min(1,(P.dragon||0)/D.max);o.ok=o.ring>=1;o.ready=o.ok}
    else if(id==='sumA'||id==='sumH'){o.ring=Math.min(1,s.food/FM);const busy=!!(s.bard||s.ally||s.arA)||t<=(s.allyCD||0);o.ok=s.food>=FM&&!busy;o.ready=o.ok}
    else if(id==='sumK'||id==='sumB'){o.ring=Math.min(1,s.food/FM);const busy=id==='sumK'?!!(s.bard||s.arA):(!!(s.ally||s.arA)||t<=(s.allyCD||0));o.ok=s.food>=FM&&!busy;o.ready=o.ok}
    // T-105：寬螢幕上下分割時，上螢幕的電腦版技能格會隱藏，原本只寫在技能格上的狀態文字改寫在下螢幕按鍵上
    if(splitPad()){
      if(id==='ultA'){const u=Math.min(1,(P.dragon||0)/G('__ar').DRG.max);o.tag=u>=1?'龍矢滿':'龍矢'+Math.floor(u*100)+'%'}
      else if(id==='snipeA'){if(P.act&&P.act.type==='as'){o.tag='狙擊中';o.act=true}else if((P.snCD||0)>0)o.tag=P.snCD.toFixed(1)+'s'}
      else if(id==='ultH'){const H=P.hl||{},u=Math.min(1,(H.ug||0)/100),ult=P.act&&P.act.type==='hu';o.tag=ult?'發動中':u>=1?'滿':Math.floor(u*100)+'%';if(ult)o.act=true}
      else if(id==='glH'){if(s.hlgl){o.tag='輝光中';o.act=true}else if(((P.hl||{}).glCD||0)>0)o.tag=P.hl.glCD.toFixed(1)+'s'}
      else if(id==='ultB'){if((P.ultCD||0)>0)o.tag=P.ultCD.toFixed(1)+'s'}
      else if(id==='wingA'||id==='fireA'||id==='rainA'||id==='flipA'||id==='rollA'){const M={wingA:'wgCD',fireA:'fiCD',rainA:'rnCD',flipA:'flCD',rollA:'rlCD'}[id];if((P[M]||0)>0)o.tag=P[M].toFixed(1)+'s'}
      else if(id==='linkH'||id==='phH'||id==='puH'||id==='prH'||id==='dashH'){const M={linkH:'lkCD',phH:'phCD',puH:'puCD',prH:'prCD',dashH:'dCD'}[id],v=(P.hl||{})[M]||0;if(v>0)o.tag=v.toFixed(1)+'s'}
      else if(id==='swordK'){if(P.rh<3&&(P.slamCD||0)>0)o.tag=(P.slamCD).toFixed(1)+'s'}
      else if(id==='chgK'){if((P.chgCD||0)>0)o.tag=P.chgCD.toFixed(1)+'s'}
      else if(id==='stpK'){if((P.stpCD||0)>0)o.tag=P.stpCD.toFixed(1)+'s'}
    }}catch(e){}
  return o}
// T-105：寬螢幕（上下分割，下方是觸控按鍵區）且正在遊戲中
function splitPad(){return ((window.__nds&&window.__nds.isOn())||(IM==='touch'&&L.mode==='panel'&&root.classList.contains('play')))&&ctx()==='play'}
const q=v=>Math.round(v*24);
function pkey(){const S=G('SAVE');return L.vw+'x'+L.vh+'|'+hero()+'|'+(S&&S.tf?1:0)+'|'+UIO.sz+'|'+POSV+'|'+(ED?1:0)}
// T-132：遊戲中 refresh() 會提早走 hudRefresh() 返回，原本只有選單才會更新錄影鈕文字；
// 錄影中開過暫停選單後，「停止錄影」會一直留在下螢幕膠囊鍵上。改成每次 HUD 更新都同步錄影鈕的文字與 hot 樣式
function recFace(){const R=G('REC'),on=!!(R&&R.on),e=EL.rec;if(!e||!e.firstChild)return;e.classList.toggle('hot',on);const t=on?'停止錄影':'錄影';if(e.firstChild.textContent!==t)e.firstChild.textContent=t}
function hudRefresh(force){const key=pkey();if(!PL||PL.key!==key||force){hudReleaseAll();playLayout()}
  try{if(hhOn()&&PL&&root.classList.contains('play')&&(EL.rec.style.display==='none'||EL.mute.style.display==='none'))playLayout()}catch(e){}// T-124：從暫停選單回到遊戲時，被選單流程藏起來的錄影／暫停／右側靜音要重新擺回
  try{recFace()}catch(e){}const R=G('REC');let sig=(R&&R.on?1:0)+'|'+(S&&S.opt&&(S.opt.mus||S.opt.sfx)?1:0)+'|'+opA();for(const b of PL.B)if(b.kind!=='icon'){const o=bState(b.id);sig+='|'+q(o.cd)+','+q(Math.max(0,o.ring))+','+(o.ok?1:0)+(o.tag?'#'+o.tag:'')}
  try{if(EL.mute.classList.contains('hh-vol')){const S2=G('SAVE'),off=!!(S2&&S2.opt&&!S2.opt.mus&&!S2.opt.sfx);EL.mute.classList.toggle('voff',off);EL.mute.classList.toggle('on',!off)}}catch(e){}
  if(sig!==hudSig){hudSig=sig;hudDirty=true}if(hudDirty)hudPaint()}
function hudPaintSoon(){hudDirty=true;if(!hudRaf)hudRaf=requestAnimationFrame(()=>{hudRaf=0;if(hudDirty&&PL)hudPaint()})}

// T-122：掌機面板立體鍵帽（A＝連斬 緋紅金邊主鍵、B＝跳躍 暗紅次主鍵、技能鍵古銅、召喚青綠、小鍵深色）
function hhKey(c,b,dn,o,r){const kind=b.kind;
  const K={atk:['#f0704c','#b8331e','#6e170c','#3a0a05','#ffd98a'],
    jump:['#c9553a','#8e2a1a','#56140b','#2e0804','#f0c46c'],
    ult:['#a874e0','#6a34a0','#3a1860','#1c0a30','#e6c8ff'],
    sum:['#4cc0a4','#227a68','#0f4438','#06241e','#bff5e0'],
    sk:['#d8a85a','#9a6a2c','#5e3c16','#2e1c0a','#ffe2a0'],
    small:['#8a6a44','#5a4226','#342414','#1a1008','#e8cf9a']}[kind==='sk'&&b.id==='jump'?'jump':kind]||['#d8a85a','#9a6a2c','#5e3c16','#2e1c0a','#ffe2a0'];
  // 鍵帽底部厚度（實體下緣）
  const lip=Math.max(3,r*0.12);
  c.fillStyle='rgba(0,0,0,.45)';c.beginPath();c.ellipse(0,lip+2,r*1.02,r*0.98,0,0,7);c.fill();
  c.fillStyle=K[3];c.beginPath();c.arc(0,lip,r,0,7);c.fill();
  if(dn)c.translate(0,lip*0.7);
  // 側面
  c.fillStyle=K[2];c.beginPath();c.arc(0,lip*0.45,r,0,7);c.fill();
  // 頂面圓頂漸層
  const g=c.createRadialGradient(-r*0.32,-r*0.4,r*0.08,0,-r*0.05,r*1.05);g.addColorStop(0,dn?K[1]:K[0]);g.addColorStop(0.55,K[1]);g.addColorStop(1,K[2]);
  c.fillStyle=g;c.beginPath();c.arc(0,0,r,0,7);c.fill();
  // 外圈金屬邊
  ring(c,0,0,r-1.2,kind==='atk'?3:2.2,dn?'#fff2c0':K[4]);
  ring(c,0,0,r-(kind==='atk'?4.5:3.6),1.2,'rgba(30,16,6,.75)');
  // 上緣高光弧
  c.strokeStyle='rgba(255,245,220,.55)';c.lineWidth=Math.max(1.5,r*0.07);c.lineCap='round';c.beginPath();c.arc(-r*0.04,-r*0.04,r*0.74,Math.PI*1.12,Math.PI*1.62);c.stroke();
  if(kind==='atk')for(let i=0;i<4;i++){const a=i*Math.PI/2+Math.PI/4;knot(c,Math.cos(a)*(r-1.5),Math.sin(a)*(r-1.5),Math.max(2.5,r*0.08))}
  if(o.cd>0){c.fillStyle='rgba(0,0,0,.6)';c.beginPath();c.moveTo(0,0);c.arc(0,0,r-2,-Math.PI/2,-Math.PI/2+o.cd*Math.PI*2);c.closePath();c.fill()}
  if(!o.ok){c.fillStyle='rgba(0,0,0,.42)';c.beginPath();c.arc(0,0,r-2,0,7);c.fill()}
  if(o.ring>=0){c.lineWidth=Math.max(2.5,r*0.09);c.strokeStyle='rgba(0,0,0,.55)';c.beginPath();c.arc(0,0,r+c.lineWidth*0.6,0,7);c.stroke();
    c.strokeStyle=o.ring>=1?(kind==='ult'?'#e9a0ff':kind==='sum'?'#8fffd0':'#ffd76a'):'#c9963c';c.beginPath();c.arc(0,0,r+c.lineWidth*0.6,-Math.PI/2,-Math.PI/2+o.ring*Math.PI*2);c.stroke()}
  if(o.ready){c.globalAlpha=0.35*(dn?1:A0());ring(c,0,0,r+Math.max(5,r*0.18),3,kind==='ult'?'#e9a0ff':'#8fffd0');c.globalAlpha=dn?1:A0()}
  const lb=LBL[b.id]||b.id,fs=kind==='atk'?r*0.5:kind==='small'?r*0.52:Math.min(r*0.58,r*1.5/Math.max(2,lb.length));
  c.font=`bold ${Math.round(fs)}px NSans,sans-serif`;c.textAlign='center';c.textBaseline='middle';c.lineJoin='round';c.lineWidth=3;c.strokeStyle='rgba(20,6,2,.95)';
  const sub=SUBL[b.id],ty=sub?-fs*0.25:0;c.strokeText(lb,0,ty+1.2);c.fillStyle=o.ok?'#fff6e0':'#b8a888';c.fillText(lb,0,ty);
  if(sub){c.font=`bold ${Math.round(fs*0.62)}px NSans,sans-serif`;c.lineWidth=2.5;c.strokeText(sub,0,fs*0.62);c.fillStyle='#f4e0b0';c.fillText(sub,0,fs*0.62)}
  if(o.tag&&!ED){const tf=Math.max(10,Math.round(r*0.36)),ty2=r*0.74;c.font=`bold ${tf}px NSans,sans-serif`;const tw2=c.measureText(o.tag).width;
    c.fillStyle='rgba(10,6,4,.82)';c.beginPath();c.roundRect(-tw2/2-5,ty2-tf*0.62,tw2+10,tf*1.24,tf*0.6);c.fill();c.strokeStyle=o.act?'#9fe8ff':'rgba(214,172,84,.9)';c.lineWidth=1.5;c.stroke();
    c.lineWidth=2.5;c.strokeStyle='#000';c.strokeText(o.tag,0,ty2);c.fillStyle=o.act?'#bff0ff':o.cd>0?'#ffd0a0':'#ffe9a0';c.fillText(o.tag,0,ty2)}
}
const A0=()=>opA();
function hudPaint(){hudDirty=false;const c=hx,d=PL.d,A=opA();c.setTransform(d,0,0,d,0,0);c.clearRect(0,0,L.vw,L.vh);
  const R=G('REC'),S=G('SAVE');
  for(const b of PL.B){if(!b.vis)continue;const dn=PRESS.has(b.id);c.save();c.translate(b.x,b.y);if(dn)c.scale(0.92,0.92);
    if(b.kind==='icon'){drawIcon(c,b,dn,A,R,S);c.restore();continue}
    const o=ED?{cd:0,ring:-1,ok:true,ready:false}:bState(b.id),r=b.r;c.globalAlpha=dn?1:A;
    if(hhOn()){hhKey(c,b,dn,o,r);c.restore();continue}
    const col={atk:['#8c2416','#3c0c06'],ult:['#5a2a8c','#1e0c34'],sum:['#1f6a5c','#082420'],sk:['#6a4520','#24160a'],small:['#3c2c1c','#140e08']}[b.kind];
    const g=c.createRadialGradient(-r*0.3,-r*0.35,r*0.1,0,0,r);g.addColorStop(0,dn?'#ffd27a':col[0]);g.addColorStop(1,col[1]);c.fillStyle=g;c.beginPath();c.arc(0,0,r,0,7);c.fill();
    if(o.cd>0){c.fillStyle='rgba(0,0,0,.6)';c.beginPath();c.moveTo(0,0);c.arc(0,0,r,-Math.PI/2,-Math.PI/2+o.cd*Math.PI*2);c.closePath();c.fill()}
    if(!o.ok){c.fillStyle='rgba(0,0,0,.42)';c.beginPath();c.arc(0,0,r,0,7);c.fill()}
    // 雙層金邊＋凱爾特結飾
    ring(c,0,0,r-1,b.kind==='atk'?3:2,dn?'#fff2c0':(o.ready?'#ffe9a0':'#d6ac54'));ring(c,0,0,r-(b.kind==='atk'?5:4),1.5,'rgba(60,40,18,.9)');
    if(b.kind==='atk'||b.kind==='ult'||b.kind==='sum')for(let i=0;i<4;i++){const a=i*Math.PI/2+Math.PI/4;knot(c,Math.cos(a)*(r-1),Math.sin(a)*(r-1),Math.max(2.5,r*0.08))}
    if(o.ring>=0){c.lineWidth=Math.max(2.5,r*0.09);c.strokeStyle='rgba(0,0,0,.55)';c.beginPath();c.arc(0,0,r+c.lineWidth*0.6,0,7);c.stroke();
      c.strokeStyle=o.ring>=1?(b.kind==='ult'?'#e9a0ff':b.kind==='sum'?'#8fffd0':'#ffd76a'):'#c9963c';c.beginPath();c.arc(0,0,r+c.lineWidth*0.6,-Math.PI/2,-Math.PI/2+o.ring*Math.PI*2);c.stroke()}
    if(o.ready){c.globalAlpha=0.35*(dn?1:A);ring(c,0,0,r+Math.max(5,r*0.18),3,b.kind==='ult'?'#e9a0ff':'#8fffd0');c.globalAlpha=dn?1:A}
    const lb=LBL[b.id]||b.id,fs=b.kind==='atk'?r*0.5:b.kind==='small'?r*0.52:Math.min(r*0.58,r*1.5/Math.max(2,lb.length));
    c.font=`bold ${Math.round(fs)}px NSans,sans-serif`;c.textAlign='center';c.textBaseline='middle';c.lineJoin='round';c.lineWidth=3;c.strokeStyle='#000';
    const sub=SUBL[b.id],ty=sub?-fs*0.25:0;c.strokeText(lb,0,ty);c.fillStyle=o.ok?'#fff4d6':'#b8a888';c.fillText(lb,0,ty);
    if(sub){c.font=`bold ${Math.round(fs*0.62)}px NSans,sans-serif`;c.lineWidth=2.5;c.strokeText(sub,0,fs*0.62);c.fillStyle='#e8d2a0';c.fillText(sub,0,fs*0.62)}
    if(o.tag&&!ED){const tf=Math.max(10,Math.round(r*0.36)),ty2=r*0.74;c.font=`bold ${tf}px NSans,sans-serif`;const tw2=c.measureText(o.tag).width;
      c.fillStyle='rgba(10,6,4,.82)';c.beginPath();c.roundRect(-tw2/2-5,ty2-tf*0.62,tw2+10,tf*1.24,tf*0.6);c.fill();c.strokeStyle=o.act?'#9fe8ff':'rgba(214,172,84,.9)';c.lineWidth=1.5;c.stroke();
      c.lineWidth=2.5;c.strokeStyle='#000';c.strokeText(o.tag,0,ty2);c.fillStyle=o.act?'#bff0ff':o.cd>0?'#ffd0a0':'#ffe9a0';c.fillText(o.tag,0,ty2)}
    c.restore()}
  if(ED)edPaint(c)}
function drawIcon(c,b,dn,A,R,S){const s=b.w/2;c.globalAlpha=dn?1:Math.min(1,A+0.08);c.fillStyle=dn?'rgba(150,104,40,.95)':'rgba(24,16,10,.78)';
  c.beginPath();c.moveTo(-s+5,-s);c.lineTo(s-5,-s);c.lineTo(s,-s+5);c.lineTo(s,s-5);c.lineTo(s-5,s);c.lineTo(-s+5,s);c.lineTo(-s,s-5);c.lineTo(-s,-s+5);c.closePath();c.fill();
  c.strokeStyle=dn?'#fff2c0':'#d6ac54';c.lineWidth=2;c.stroke();c.strokeStyle='rgba(92,62,28,.9)';c.lineWidth=1;c.strokeRect(-s+4,-s+4,2*s-8,2*s-8);
  const k=s*0.5,gold='#ffe08a';c.fillStyle=gold;c.strokeStyle=gold;c.lineWidth=Math.max(2,s*0.16);c.lineCap='round';
  if(b.id==='pause'){c.fillRect(-k*0.6,-k*0.75,k*0.42,k*1.5);c.fillRect(k*0.18,-k*0.75,k*0.42,k*1.5)}
  else if(b.id==='bagO'){c.beginPath();c.arc(0,k*0.25,k*0.72,0,7);c.fill();c.fillRect(-k*0.35,-k*0.85,k*0.7,k*0.5);c.fillStyle='#5c3e1c';c.fillRect(-k*0.45,-k*0.22,k*0.9,k*0.18)}
  else if(b.id==='charO'){c.beginPath();c.arc(0,-k*0.38,k*0.42,0,7);c.fill();c.beginPath();c.arc(0,k*0.95,k*0.85,Math.PI,0);c.fill()}
  else if(b.id==='rec'){const on=R&&R.on;c.fillStyle=on?'#ff5040':'#e04030';if(on)c.fillRect(-k*0.5,-k*0.5,k,k);else{c.beginPath();c.arc(0,0,k*0.6,0,7);c.fill()}}
  else if(b.id==='mute'){const off=S&&S.opt&&!S.opt.mus&&!S.opt.sfx;c.beginPath();c.moveTo(-k*0.8,-k*0.3);c.lineTo(-k*0.35,-k*0.3);c.lineTo(k*0.15,-k*0.8);c.lineTo(k*0.15,k*0.8);c.lineTo(-k*0.35,k*0.3);c.lineTo(-k*0.8,k*0.3);c.closePath();c.fill();
    c.beginPath();if(off){c.moveTo(k*0.4,-k*0.35);c.lineTo(k*0.9,k*0.35);c.moveTo(k*0.9,-k*0.35);c.lineTo(k*0.4,k*0.35)}else c.arc(k*0.2,0,k*0.55,-0.8,0.8);c.stroke()}}
// ---------- 觸控：視窗層攔截（不經過遊戲畫布，避免誤點到畫面上的背包熱區） ----------
const PT=new Map();const JOY={id:null,bx:0,by:0,h:null,v:null};let audioOK=false;
// ---------- W2.9：觸控按鍵位置編輯（拖曳換位置、調大小、濃淡；每個角色、橫／直向分開存） ----------
const POSK='erinn_mobpos';let POSV=0,ED=null;
let POS=(()=>{try{const o=JSON.parse(localStorage.getItem(POSK)||'null');if(o&&o.v===1&&o.L&&typeof o.L==='object')return o}catch(e){}return {v:1,L:{}}})();
const posCls=()=>(L.mode==='panel'?'panel':'side')+(L.vw>=L.vh?'L':'P');
function posGet(src){return ((src.L||{})[posCls()]||{})[hero()]||{}}
function posSet(id,o){const c=posCls(),h=hero(),D=ED.d.L;const a=D[c]||(D[c]={}),b=a[h]||(a[h]={});b[id]=Object.assign(b[id]||{},o);POSV++}
function posClamp(b,vw,vh){const hw=b.kind==='icon'?b.w/2:b.r*1.08,hh=b.kind==='icon'?b.h/2:b.r*1.08;
  b.x=Math.max(SA.l+hw+2,Math.min(vw-SA.r-hw-2,b.x));b.y=Math.max(SA.t+hh+2,Math.min(vh-SA.b-hh-2,b.y))}
const ET=document.createElement('div');ET.id='mobed';root.appendChild(ET);
ET.innerHTML='<div class="t">拖曳按鍵換位置</div><div class="r"><span>大小</span><div class="sl" data-k="s"><i></i></div><b data-v="s">—</b></div>'+
 '<div class="r"><span>濃淡</span><div class="sl" data-k="o"><i></i></div><b data-v="o">—</b></div>'+
 '<div class="r"><div class="eb" data-a="def">恢復預設</div><div class="eb" data-a="no">取消</div><div class="eb ok" data-a="ok">儲存</div></div><div class="m"></div>';
st.textContent+=`#mobed{position:absolute;display:none;pointer-events:auto;z-index:3;box-sizing:border-box;padding:8px 10px;border-radius:10px;background:rgba(16,10,8,.9);border:2px solid #d6ac54;color:#fff4d6;font-size:15px;text-align:center;touch-action:none}
#mobed .t{font-size:16px;margin-bottom:4px}#mobed .r{display:flex;align-items:center;gap:8px;margin:5px 0}#mobed .r span{width:3em;text-align:right}#mobed .r b{width:3.4em;text-align:left;color:#ffe08a}
#mobed .sl{flex:1;height:28px;position:relative;border-radius:14px;background:rgba(0,0,0,.5);border:1px solid #9c7a3c;touch-action:none}#mobed .sl i{position:absolute;top:3px;width:22px;height:22px;margin-left:-11px;border-radius:50%;background:#ffe08a;border:2px solid #5c3e1c;box-sizing:border-box}
#mobed .sl.off{opacity:.35}#mobed .eb{flex:1;padding:9px 4px;border-radius:7px;background:rgba(40,26,14,.9);border:2px solid #d6ac54}#mobed .eb.ok{background:rgba(40,90,40,.9);border-color:#8fe08f}#mobed .eb.dn{background:rgba(150,104,40,.95)}
#mobed .m{font-size:13px;min-height:1.2em;color:#e8d2a0}#mobed .m.bad{color:#ff9a8a}`;
const SLR={s:[0.6,1.6],o:[0.3,1]};
function edVal(k){if(k==='o')return opA();if(!ED.sel)return 1;const o=posGet(ED.d)[ED.sel];return o&&o.s||1}
function edSync(){if(!ED)return;for(const k of ['s','o']){const v=edVal(k),[a,b]=SLR[k],el=ET.querySelector(`.sl[data-k="${k}"]`);el.firstChild.style.left=((v-a)/(b-a)*100)+'%';
    el.classList.toggle('off',k==='s'&&!ED.sel);ET.querySelector(`b[data-v="${k}"]`).textContent=k==='s'&&!ED.sel?'—':Math.round(v*100)+'%'}
  const ov=edOverlaps(),m=ET.querySelector('.m');ED.bad=ov;m.classList.toggle('bad',ov.size>0);
  m.textContent=ED.msg||(ov.size?'紅框的按鍵疊在一起了，可能會按錯':ED.sel?'已選「'+edName(ED.sel)+'」：可以拖曳或調大小':'先點一下要調整的按鍵');
  edPlace()}
function edName(id){return id==='joy'?'搖桿':(LBL[id]||(BT[id]&&BT[id].t)||id)}
function edItems(){if(!PL)return [];const a=PL.B.filter(b=>b.vis).map(b=>({id:b.id,x:b.x,y:b.y,r:b.kind==='icon'?b.w/2:b.r}));a.push({id:'joy',x:PL.jx,y:PL.jy,r:PL.Rj});return a}
function edOverlaps(){const it=edItems(),S=new Set();for(let i=0;i<it.length;i++)for(let j=i+1;j<it.length;j++){const a=it[i],b=it[j];if(Math.hypot(a.x-b.x,a.y-b.y)<(a.r+b.r)*0.9){S.add(a.id);S.add(b.id)}}return S}
function edPlace(){const w=Math.min(380,L.vw-SA.l-SA.r-16);ET.style.width=w+'px';const x=(L.vw-w)/2;ET.style.left=x+'px';
  const h=ET.offsetHeight||170;const top=SA.t+8,mid=Math.max(top,(L.vh-h)/2-L.vh*0.12);
  const hitAt=y=>edItems().some(b=>b.x+b.r>x&&b.x-b.r<x+w&&b.y+b.r>y&&b.y-b.r<y+h);
  let y=ED.ty!=null?ED.ty:top;if(!ED.drag&&hitAt(y)){const alt=y===top?mid:top;if(!hitAt(alt))y=alt}ED.ty=y;ET.style.top=y+'px'}
function edPaint(c){const ov=ED.bad||new Set();for(const b of edItems()){const sel=ED.sel===b.id;if(!sel&&!ov.has(b.id))continue;
    c.save();c.globalAlpha=1;c.setLineDash(sel?[6,4]:[]);ring(c,b.x,b.y,b.r+4,3,ov.has(b.id)?'#ff5a4a':'#7fd8ff');c.restore()}
  if(ED.sel==='joy'||ED.drag&&ED.drag.id==='joy'){}}
function edHit(x,y){const b=hit(x,y);if(b)return b.id;if(Math.hypot(x-PL.jx,y-PL.jy)<PL.Rj)return 'joy';return null}
function edDown(ev){if(ev.target&&ev.target.closest&&ev.target.closest('#mobed'))return;ev.preventDefault();ev.stopImmediatePropagation();if(!PL||ED.drag)return;
  const x=ev.clientX,y=ev.clientY,id=edHit(x,y);ED.msg='';if(!id){ED.sel=null;edSync();hudPaint();return}
  const it=edItems().find(b=>b.id===id);ED.sel=id;ED.drag={pid:ev.pointerId,id,ox:x-it.x,oy:y-it.y,moved:false};buzz();edSync();hudPaint()}
function edMove(ev){const D=ED.drag;if(!D||ev.pointerId!==D.pid)return;ev.preventDefault();ev.stopImmediatePropagation();
  const x=ev.clientX-D.ox,y=ev.clientY-D.oy;posSet(D.id,{x:x/L.vw,y:y/L.vh,s:edVal('s')});D.moved=true;edApply()}
function edUp(ev){const D=ED.drag;if(!D||ev.pointerId!==D.pid)return;ev.preventDefault();ev.stopImmediatePropagation();ED.drag=null;
  // 存成夾過邊界之後的位置（不會存到畫面外）
  const it=edItems().find(b=>b.id===D.id);if(it&&D.moved)posSet(D.id,{x:it.x/L.vw,y:it.y/L.vh});edApply()}
function edApply(){PL=null;hudRefresh(true);joyPaint();edSync();hudPaint()}
function edSlide(k,f){const [a,b]=SLR[k],v=Math.round((a+(b-a)*Math.max(0,Math.min(1,f)))*20)/20;
  if(k==='o'){UIO.ov=v;hudPaint();joyPaint();edSync();return}if(!ED.sel)return;posSet(ED.sel,{s:v});edApply()}
for(const el of ET.querySelectorAll('.sl')){const k=el.dataset.k;let pid=null;const f=e=>{const r=el.getBoundingClientRect();edSlide(k,(e.clientX-r.left)/r.width)};
  el.addEventListener('pointerdown',e=>{e.preventDefault();e.stopPropagation();pid=e.pointerId;try{el.setPointerCapture(pid)}catch(_){}f(e)});
  el.addEventListener('pointermove',e=>{if(e.pointerId===pid){e.preventDefault();f(e)}});
  for(const t of ['pointerup','pointercancel','lostpointercapture'])el.addEventListener(t,e=>{if(e.pointerId===pid)pid=null})}
for(const el of ET.querySelectorAll('.eb')){el.addEventListener('pointerdown',e=>{e.preventDefault();e.stopPropagation();el.classList.add('dn')});
  el.addEventListener('pointerup',e=>{e.preventDefault();e.stopPropagation();el.classList.remove('dn');const a=el.dataset.a;buzz();
    if(a==='ok')edClose(true);else if(a==='no')edClose(false);else{const c=posCls(),h=hero();if(ED.d.L[c])delete ED.d.L[c][h];delete UIO.ov;ED.sel=null;POSV++;ED.msg='已恢復預設（按「儲存」才會生效）';edApply()}});
  el.addEventListener('pointercancel',()=>el.classList.remove('dn'))}
function edOpen(cb){if(IM!=='touch'||ED)return false;const md=G('mode'),s=G('S0');if(md!=='play'||!s||!s.P){G('m21Toast')('進入關卡後，在暫停選單裡調整按鍵位置');return false}
  hudReleaseAll();for(const c in HOLD){if(HOLD[c].size){HOLD[c].clear();kev('keyup',c)}}
  ED={d:JSON.parse(JSON.stringify(POS)),sel:null,drag:null,cb,ov0:UIO.ov,ty:null,msg:''};ET.style.display='block';POSV++;curKey='';refresh(true);edApply();return true}
function edClose(save){if(!ED)return;const cb=ED.cb;if(save){POS=ED.d;try{localStorage.setItem(POSK,JSON.stringify(POS));localStorage.setItem('erinn_mobui',JSON.stringify(UIO))}catch(e){}}
  else{if(ED.ov0==null)delete UIO.ov;else UIO.ov=ED.ov0}
  ED=null;ET.style.display='none';POSV++;PL=null;curKey='';hudReleaseAll();refresh(true);try{G('m21Toast')(save?'已儲存按鍵位置':'已取消，按鍵位置沒有改變')}catch(e){}if(cb)try{cb(save)}catch(e){}}
window.__mobEdit={open:edOpen,close:edClose,get on(){return !!ED},state:()=>ED?{sel:ED.sel,bad:[...(ED.bad||[])],cls:posCls(),items:edItems().map(b=>[b.id,Math.round(b.x),Math.round(b.y),Math.round(b.r)]),bar:(()=>{const r=ET.getBoundingClientRect();return [r.left,r.top,r.width,r.height].map(Math.round)})()}:null,saved:()=>JSON.parse(JSON.stringify(POS))};
function hit(x,y){let best=null,bd=9;for(const b of PL.B){if(!b.vis)continue;let dd;if(b.kind==='icon'){if(Math.abs(x-b.x)>b.w*0.6||Math.abs(y-b.y)>b.h*0.6)continue;dd=0.5}else{dd=Math.hypot(x-b.x,y-b.y)/b.r;if(dd>(b.kind==='atk'?1.18:1.12))continue}if(dd<bd){bd=dd;best=b}}return best}
function hudOn(){return IM==='touch'&&root.classList.contains('play')&&PL}
function bDown(b,pid){const n=(PRESS.get(b.id)||0)+1;PRESS.set(b.id,n);if(n>1)return;buzz();hudPaintSoon();const d=BT[b.id],src='h:'+b.id;
  if(d.dbl){dbl(d.dbl==='face'?(JOY.h||PAD.dir.h||face()):d.dbl,src);return}
  const s=G('S0'),busy=s&&s.P&&s.P.act;for(const k of d.k)kDown(src,k);if(BUFOK[b.id]&&busy)bufArm(b)}
function bUp(b){const n=(PRESS.get(b.id)||1)-1;if(n>0){PRESS.set(b.id,n);return}PRESS.delete(b.id);hudPaintSoon();const d=BT[b.id],src='h:'+b.id;
  setTimeout(()=>{if(d.dbl){const c=d.dbl==='face'?null:d.dbl;for(const k of c?[c]:['ArrowLeft','ArrowRight'])kUp(src,k)}else for(const k of d.k)kUp(src,k)},d.dbl?140:40)}
// 輸入緩衝：出招中按的技能，若這一招結束時還沒接上，就在 0.35 秒內自動補按一次
let BUF=null;
function bufArm(b){const s=G('S0');BUF={b,t:performance.now(),act:s.P.act};requestAnimationFrame(bufTick)}
function bufTick(){if(!BUF)return;const s=G('S0'),P=s&&s.P;if(!P||performance.now()-BUF.t>350||ctx()!=='play'){BUF=null;return}
  if(P.act&&P.act!==BUF.act){BUF=null;return}
  if(!P.act){const d=BT[BUF.b.id];BUF=null;for(const k of d.k){if(HOLD[k]&&HOLD[k].size){kev('keyup',k);kev('keydown',k)}else{kDown('buf',k);setTimeout(()=>kUp('buf',k),60)}}window.__mobBuf=(window.__mobBuf||0)+1;return}
  requestAnimationFrame(bufTick)}
// T-122b：經典 Game Boy 十字鍵（凹槽圓井＋立體十字＋四向箭頭刻痕＋中央凹點）
function drawGBCross(g,cx,cy,R){g.save();g.translate(cx,cy);
  // 凹槽圓井
  let rg=g.createRadialGradient(0,R*0.25,R*0.2,0,0,R);rg.addColorStop(0,'#241810');rg.addColorStop(1,'#120b06');g.fillStyle=rg;g.beginPath();g.arc(0,0,R,0,7);g.fill();
  g.lineWidth=Math.max(2,R*0.05);g.strokeStyle='rgba(0,0,0,.7)';g.beginPath();g.arc(0,0,R-g.lineWidth/2,Math.PI*1.05,Math.PI*1.95);g.stroke();
  g.strokeStyle='rgba(255,220,150,.28)';g.beginPath();g.arc(0,0,R-g.lineWidth/2,Math.PI*0.05,Math.PI*0.95);g.stroke();
  const aw=R*0.33,al=R*0.84,rd=aw*0.22,t=Math.max(2.5,R*0.07);
  const path=(ox,oy,k)=>{g.beginPath();g.roundRect(-aw*k+ox,-al*k+oy,aw*2*k,al*2*k,rd);g.roundRect(-al*k+ox,-aw*k+oy,al*2*k,aw*2*k,rd)};
  // 落影
  path(0,t*1.4,1);g.fillStyle='rgba(0,0,0,.55)';g.fill();
  // 側面厚度
  path(0,t*0.7,1);g.fillStyle='#0b0b0d';g.fill();
  // 外緣
  path(0,0,1);g.fillStyle='#050506';g.fill();
  // 頂面
  g.save();path(0,0,0.9);g.clip();
  const lg=g.createLinearGradient(-al,-al,al,al);lg.addColorStop(0,'#5a5a60');lg.addColorStop(0.45,'#3a3a40');lg.addColorStop(1,'#1e1e22');g.fillStyle=lg;g.fillRect(-al,-al,al*2,al*2);
  // 四臂凸起稜線（每臂中央較亮的長條）
  for(let i=0;i<4;i++){g.save();g.rotate(i*Math.PI/2);const ag=g.createLinearGradient(-aw*0.5,0,aw*0.5,0);ag.addColorStop(0,'rgba(255,255,255,.02)');ag.addColorStop(0.5,'rgba(255,255,255,.16)');ag.addColorStop(1,'rgba(0,0,0,.25)');g.fillStyle=ag;g.fillRect(-aw*0.55,-al*0.86,aw*1.1,al*0.86-aw*0.7);g.restore()}
  g.restore();
  // 頂面左上高光邊
  g.save();path(0,0,0.9);g.clip();g.strokeStyle='rgba(255,255,255,.28)';g.lineWidth=Math.max(1.2,R*0.025);g.beginPath();g.moveTo(-aw*0.9,-al*0.9+rd);g.lineTo(-aw*0.9,-aw*0.9);g.lineTo(-al*0.9+rd,-aw*0.9);g.stroke();g.restore();
  // 方向箭頭刻痕
  for(let i=0;i<4;i++){g.save();g.rotate(i*Math.PI/2);const y=-al*0.66,w=aw*0.36;
    g.fillStyle='rgba(0,0,0,.55)';g.beginPath();g.moveTo(0,y-w*0.8+1.2);g.lineTo(w,y+w*0.55+1.2);g.lineTo(-w,y+w*0.55+1.2);g.closePath();g.fill();
    g.fillStyle='#b9b4aa';g.beginPath();g.moveTo(0,y-w*0.8);g.lineTo(w,y+w*0.55);g.lineTo(-w,y+w*0.55);g.closePath();g.fill();g.restore()}
  // 中央凹點
  const dr=aw*0.58;let dg=g.createRadialGradient(0,dr*0.35,dr*0.1,0,0,dr);dg.addColorStop(0,'#141416');dg.addColorStop(0.8,'#26262a');dg.addColorStop(1,'#3c3c42');g.fillStyle=dg;g.beginPath();g.arc(0,0,dr,0,7);g.fill();
  g.lineWidth=Math.max(1,R*0.02);g.strokeStyle='rgba(0,0,0,.7)';g.beginPath();g.arc(0,0,dr,Math.PI*1.05,Math.PI*1.95);g.stroke();g.strokeStyle='rgba(255,255,255,.18)';g.beginPath();g.arc(0,0,dr,Math.PI*0.1,Math.PI*0.9);g.stroke();
  g.restore()}
const PADCV=document.createElement('canvas');PADCV.className='gbcross';PADCV.style.cssText='position:absolute;inset:0;width:100%;height:100%;pointer-events:none';PAD.el.appendChild(PADCV);
function padCrossPaint(){const P=PAD.el.offsetWidth||0;if(!P)return;const d=Math.min(devicePixelRatio||1,2),pad=6;PADCV.width=Math.round((P+pad*2)*d);PADCV.height=Math.round((P+pad*2)*d);PADCV.style.cssText=`position:absolute;left:${-pad}px;top:${-pad}px;width:${P+pad*2}px;height:${P+pad*2}px;pointer-events:none`;const g=PADCV.getContext('2d');g.setTransform(d,0,0,d,0,0);g.clearRect(0,0,P+pad*2,P+pad*2);if(hhOn())drawGBCross(g,P/2+pad,P/2+pad,P/2+pad-1)}
function joyPaint(){const a=opA(),on=JOY.id!==null;const hh=hhOn();JB.style.opacity=hh?(on?1:0.96):(on?Math.min(1,a+0.15):a*0.55);JK.style.opacity=hh?(on?0.9:0):(on?1:a*0.7);
  JB.style.filter=hh&&on?'brightness(1.28)':'';const bx=hh?PL.rx:PL.jx,by=hh?PL.ry:PL.jy;// 掌機面板：十字鍵畫面固定不跟著手指跑，才不會壓到中間的功能文字
  JB.style.transform=`translate3d(${bx-PL.bw/2}px,${by-PL.bw/2}px,0)`;const kx=on?JOY.kx:PL.jx,ky=on?JOY.ky:PL.jy;JK.style.transform=`translate3d(${kx-PL.kw/2}px,${ky-PL.kw/2}px,0)`}
function joySet(h,v){if(JOY.h!==h){if(JOY.h)kUp('joy',JOY.h);if(h)kDown('joy',h);JOY.h=h}if(JOY.v!==v){if(JOY.v)kUp('joy',JOY.v);if(v)kDown('joy',v);JOY.v=v}}
function joyMove(x,y){const R=PL.Rj;let dx=x-PL.jx,dy=y-PL.jy,dd=Math.hypot(dx,dy);
  if(dd>R*1.15){const k=(dd-R*1.15)/dd;PL.jx+=dx*k;PL.jy+=dy*k;dx=x-PL.jx;dy=y-PL.jy;dd=Math.hypot(dx,dy)}// 手指拉太遠時底座跟著走
  const kd=Math.min(dd,R*0.78);JOY.kx=PL.jx+(dd?dx/dd*kd:0);JOY.ky=PL.jy+(dd?dy/dd*kd:0);
  let h=null,v=null;if(dd>R*0.22){const a=Math.atan2(dy,dx),s=Math.PI/8,hy=JOY.h||JOY.v?0.09:0;// 8 方向，邊界加一點遲滯免得抖
    if(Math.abs(a)<3*s+hy*(JOY.h==='ArrowRight'?1:-1))h='ArrowRight';else if(Math.abs(a)>5*s-hy*(JOY.h==='ArrowLeft'?1:-1))h='ArrowLeft';
    if(a>s-hy*(JOY.v==='ArrowDown'?1:-1)&&a<7*s+hy*(JOY.v==='ArrowDown'?1:-1))v='ArrowDown';else if(a<-s+hy*(JOY.v==='ArrowUp'?1:-1)&&a>-7*s-hy*(JOY.v==='ArrowUp'?1:-1))v='ArrowUp'}
  joySet(h,v);joyPaint()}
function joyStart(id,x,y){JOY.id=id;const R=PL.Rj,m=8;
  if(hhOn()&&Math.hypot(x-PL.rx,y-PL.ry)<=R*1.12){PL.jx=PL.rx;PL.jy=PL.ry;joyMove(x,y);return}// 直接按在十字鍵上：以十字鍵中心判斷方向
  PL.jx=Math.max(SA.l+R+m,Math.min(L.vw*0.5,x));PL.jy=Math.max(PL.zy+R,Math.min(L.vh-SA.b-R-m,y));JOY.kx=PL.jx;JOY.ky=PL.jy;joyMove(x,y)}
function joyEnd(){JOY.id=null;joySet(null,null);if(PL){PL.jx=PL.rx;PL.jy=PL.ry;joyPaint()}}
function hudReleaseAll(){for(const [id,p] of PT){if(p.b)bUp(p.b)}PT.clear();PRESS.clear();if(JOY.id!==null)joyEnd();BUF=null}
function hudOff(){hudReleaseAll()}
const opt={capture:true,passive:false};
addEventListener('pointerdown',ev=>{if(ED){edDown(ev);return}if(IM!=='touch'||!hudOn())return;if(ev.target&&ev.target.closest&&ev.target.closest('#nds-console,#nds-upper,#nds-pbag,#nds-ann-bubble,#nds-pet-pop,#mob .b'))return;ev.preventDefault();ev.stopImmediatePropagation();
  if(!audioOK){audioOK=true;try{const f=G('unlockAudio');if(f)f()}catch(e){}}
  const x=ev.clientX,y=ev.clientY,b=hit(x,y);
  if(b){PT.set(ev.pointerId,{b});bDown(b);return}
  if(x<PL.zx&&y>PL.zy&&JOY.id===null){PT.set(ev.pointerId,{joy:1});joyStart(ev.pointerId,x,y);return}
  PT.set(ev.pointerId,{})},opt);
addEventListener('pointermove',ev=>{if(ED){edMove(ev);return}if(!PT.has(ev.pointerId))return;ev.preventDefault();ev.stopImmediatePropagation();if(ev.pointerId===JOY.id){const es=ev.getCoalescedEvents?ev.getCoalescedEvents():[];const e2=es.length?es[es.length-1]:ev;joyMove(e2.clientX,e2.clientY)}},opt);
const pEnd=ev=>{if(ED){edUp(ev);return}const p=PT.get(ev.pointerId);if(!p)return;ev.preventDefault();ev.stopImmediatePropagation();PT.delete(ev.pointerId);if(p.b)bUp(p.b);if(p.joy&&JOY.id===ev.pointerId)joyEnd()};
addEventListener('pointerup',pEnd,opt);addEventListener('pointercancel',pEnd,opt);
for(const t of ['touchstart','touchmove','touchend'])addEventListener(t,ev=>{if(IM==='touch'&&hudOn()&&ev.cancelable&&!(ev.target&&ev.target.closest&&ev.target.closest('#nds-console,#nds-upper,#nds-pbag,#nds-ann-bubble,#nds-pet-pop'))&&!(ED&&ev.target&&ev.target.closest&&ev.target.closest('#mobed')))ev.preventDefault()},opt);
// iOS：聲音要在觸控「放開」時才解鎖；靜音鍵開著也照樣出聲（audioSession）
let auOK=false;const auUnlock=()=>{try{if(navigator.audioSession)navigator.audioSession.type='playback'}catch(e){}
  try{const AC=G('AC');if(!AC)return;if(AC.state!=='running')AC.resume().catch(()=>{});const b=AC.createBuffer(1,1,22050),sN=AC.createBufferSource();sN.buffer=b;sN.connect(AC.destination);sN.start(0);
    if(AC.state==='running'&&!auOK){auOK=true}}catch(e){}};
for(const t of ['touchend','pointerup','click','keydown'])addEventListener(t,auUnlock,{capture:true,passive:true});
// 防止 iOS 兩指縮放、連點放大、整頁回彈
addEventListener('gesturestart',e=>e.preventDefault(),{passive:false});addEventListener('gesturechange',e=>e.preventDefault(),{passive:false});
addEventListener('dblclick',e=>e.preventDefault(),{passive:false});
// 鍵盤／觸控自動切換（iPad 接鍵盤、觸控筆電）
function setIM(m){if(m===IM)return;IM=m;document.documentElement.classList.toggle('mobt',m==='touch');
  if(m==='kb'){hudReleaseAll();for(const k in HOLD){if(HOLD[k].size){HOLD[k].clear();kev('keyup',k)}}}
  curKey='';layout()}
addEventListener('keydown',e=>{if(e.isTrusted&&IM==='touch'&&!BR&&!/^(AudioVolume|Unidentified)/.test(e.key||''))setIM('kb')},true);
addEventListener('pointerdown',e=>{if(e.isTrusted&&(e.pointerType==='touch'||e.pointerType==='pen')&&IM!=='touch')setIM('touch')},true);
addEventListener('contextmenu',ev=>ev.preventDefault(),opt);
// 觸控版提示列：不顯示鍵盤按鍵
{const KH='方向鍵/WASD 移動　J 攻擊　K 心臟刺擊　L 大劍術　Space 跳躍　V 召喚詩人　E 互動　I 背包（暫停）　Esc 暫停';
 const TK='左半邊拖曳移動　連斬　刺擊／大劍　連點兩下方向＝肩撞／踱地　召喚詩人（食物 3/3）　上方暫停鈕',TB='左半邊拖曳移動　連擊　三連音／旋律　後跳　大招（節奏滿）　滑行／跪彈　召喚苦達　演奏',TA='左半邊拖曳移動　射擊（按住蓄力）　翼矛／烈焰箭　箭雨／扇射　翻滾　狙擊（集中 5）　絕招（龍矢滿）　援助',TH='左半邊拖曳移動　普攻　生命連結／幻痛　生命脈動／防護　衝刺　召喚輝光　天使之翼（量表滿）　援助';
 const oT=window.T;window.T=function(s,...r){if(IM==='touch'&&typeof s==='string'){if(s===KH&&UB.use.info)return;// 互動鍵出現時，讓出底邊位置
   if(s.length<60&&s.includes('E'))s=s.replace(/^E　/,'').replace(/按 E(（或 ↑）)?/,'按「互動」').replace(/^E \/ ↑$/,'按「互動」前往')}
  if(s===KH&&IM==='touch')s=hero()==='bard'?TB:hero()==='archer'?TA:hero()==='heal'?TH:TK;return oT.call(this,s,...r)}}


// ---------- T-122：掌機面板的 SELECT／START（錄影／靜音）小膠囊鍵，放在下半部底邊中央，不跟分頁列或按鍵重疊 ----------
const hhOn=()=>document.documentElement.classList.contains('nds-deck-on');
const isPortraitHH=()=>L.vw<480&&L.vh>L.vw;
function hhUtils(play){if(!hhOn()||!L.vw)return;const vw=L.vw,vh=L.vh;
  const cs=getComputedStyle(document.documentElement);const cb=parseFloat(cs.getPropertyValue('--gb-ctrl-bot'))||vh-12;
  const w=Math.round(Math.max(46,Math.min(62,vw*0.15))),h=20,gap=8;
  let cx=vw/2;
  if(play&&PL){const jl=PL.rx+PL.Rj;let rl=vw;for(const b of PL.B){if(b.vis&&b.kind!=='icon'&&b.x>vw*0.4)rl=Math.min(rl,b.x-b.r)}if(rl>jl+2*w+3*gap)cx=(jl+rl)/2}
  else{const P=L.pad||0;const jl=(L.px||0)+P/2;const rl=(L.ax||vw)-3*(L.u+6);if(rl>jl+2*w+3*gap)cx=(jl+rl)/2}
  let y=Math.min(vh-h-8,cb+6);
  if(play&&root.classList.contains('play'))y=Math.min(y,vh-h-34);
  if(play&&PL&&PL.wide){let bt=0;for(const b of PL.B)if(b.vis!==false&&b.kind!=='icon')bt=Math.max(bt,b.y+b.r);y=Math.max(y,Math.min(vh-h-14,bt+w*0.22+4))} // 斜放的膠囊整顆落在戰鬥鍵下方
  // T-122b：寬螢幕遊戲中膠囊也放在外框底邊上方
  if(!play&&!isPortraitHH()){ // T-122c：寬螢幕（摺疊展開）選單：錄影／靜音改放底邊中央，遠離左方向盤的圓盤與觸控範圍
    EL.rec.classList.remove('hh-up');EL.mute.classList.remove('hh-up');
    const P=L.pad||0;const jl=(L.px||0)+P/2;let rl=(L.ax||vw)-3*(L.u+6);
    try{const tb=EL.tab;if(tb&&tb.style.display!=='none')rl=Math.min(rl,tb.getBoundingClientRect().left)}catch(e){}
    const cx3=rl>jl+2*w+3*gap?(jl+rl)/2:vw/2;
    // T-122d：抬到底邊木框上方，與方向盤、右側按鍵同一排的高度，落在兩者之間的空位中央
    let yy=vh-h-80;try{const pr=PAD.el.getBoundingClientRect();if(pr.height>0)yy=pr.top+pr.height*0.62}catch(e){}
    yy=Math.min(yy,vh-h-80);
    [[EL.rec,cx3-gap/2-w],[EL.pause,cx3+gap/2]].forEach(([e,x])=>{e.classList.add('hh-pill');e.style.zIndex='6';place(e,x,yy,w,h,11)});hhPauseFace();hhVolPlace(play);return}
  if(isPortraitHH()){
    // 直式：兩顆小膠囊橫排放在底邊中央（按鍵區已整體上移 26px 讓出位置）
    EL.rec.classList.remove('hh-up');EL.mute.classList.remove('hh-up');
    const pw=Math.min(w,58);let yy=vh-h-(play?14:9),cx2=vw/2; // T-122b：膠囊放在外框底邊木框上方
    if(!play){ // T-122d 直式選單：不再放在左方向盤上方（太靠近方向盤），改放方向盤與右側 切換／J 之間的空位
      let pr=null;try{pr=PAD.el.getBoundingClientRect()}catch(e){}
      const padR=pr&&pr.width>0?pr.right:(L.px||0)+(L.pad||0)/2;
      let rl=vw;for(const id of ['tab','j','ok','back']){const e=EL[id];if(e&&e.style.display!=='none'){const q=e.getBoundingClientRect();if(q.width>0&&q.left>padR)rl=Math.min(rl,q.left)}}
      const need=2*pw+gap+12;
      if(rl-padR>=need){cx2=(padR+rl)/2;yy=pr&&pr.height>0?pr.top+pr.height*0.5-h/2:yy}
      else{ // 空位不夠寬：改放方向盤正上方，並保持 40px 以上距離
        cx2=vw/2;yy=(pr&&pr.height>0?pr.top:L.py)-h-44} // 放到畫面中央、方向盤上方 44px
      }
    else if(play&&PL){ // T-122d 直式遊戲中：確保膠囊左緣在搖桿圓盤右緣之外
      const jr=PL.rx+PL.Rj;const left=cx2-gap/2-pw;if(left<jr+10)cx2=Math.min(jr+10+gap/2+pw,vw-6-gap/2-pw)}
    [[EL.rec,cx2-gap/2-pw],[EL.pause,cx2+gap/2]].forEach(([e,x])=>{e.classList.add('hh-pill');e.style.zIndex='6';place(e,x,yy,pw,h,10)});hhPauseFace();hhVolPlace(play);return}
  EL.rec.classList.remove('hh-up');EL.mute.classList.remove('hh-up');
  [[EL.rec,cx-gap/2-w],[EL.pause,cx+gap/2]].forEach(([e,x])=>{e.classList.add('hh-pill');place(e,x,y,w,h,11)});
  hhPauseFace();hhVolPlace(play)}
// T-124：右側 START 膠囊＝暫停／繼續
function hhPauseFace(){const e=EL.pause;e.classList.add('hh-pill');e.style.zIndex='6';const pa=G('mode')==='play'&&!!G('paused')&&G('pauseWhy')==='esc';
  e.firstChild.textContent=pa?'繼續':'暫停';e.lastChild.textContent=pa?'▶':'Esc';e.classList.toggle('pz-on',pa)}
// T-124：靜音＝原版 GB 右側邊框的音量滾輪
function hhVolPlace(play){const e=EL.mute,vw=L.vw,vh=L.vh;e.classList.remove('hh-pill','hh-up');e.classList.add('hh-vol');
  if(!e.querySelector('.vw')){e.innerHTML='<span class="vl">VOL</span><span class="vi"></span><i class="vw"></i>'}
  const S=G('SAVE'),off=!!(S&&S.opt&&!S.opt.mus&&!S.opt.sfx);e.classList.toggle('voff',off);e.classList.toggle('on',!off);
  const port=isPortraitHH();const W=port?40:46,Hh=port?84:86;
  const cs=getComputedStyle(document.documentElement);const ct=parseFloat(cs.getPropertyValue('--gb-ctrl-top'))||vh*0.5;
  let dkB=ct;try{const dk=document.getElementById('nds-deck');if(dk){const r=dk.getBoundingClientRect();if(r.height>0)dkB=r.bottom}}catch(_){}
  const top=dkB+8;
  const obs=[];
  for(const id in EL){if(id==='mute'||id==='rec'||id==='pause')continue;const q=EL[id];if(q.style.display==='none')continue;const r=q.getBoundingClientRect();if(r.width>0&&r.right>vw-W-14)obs.push([r.left,r.top,r.right,r.bottom])}
  if(play&&PL&&root.classList.contains('play'))for(const b of PL.B){if(b.vis===false||b.kind==='icon')continue;if(b.x+b.w/2>vw-W-14)obs.push([b.x-b.w/2,b.y-b.h/2,b.x+b.w/2,b.y+b.h/2])}
  const hit=(x,y,w,h)=>obs.some(o=>x<o[2]+4&&x+w>o[0]-4&&y<o[3]+4&&y+h>o[1]-4);
  let x=vw-W,y=null;const cands=[top,top+Hh*0.3,ct+2,ct+Hh*0.35];
  outer:for(const xx of [x,x-5,x-10]){for(const yy of cands){if(yy+Hh>vh-6)continue;if(!hit(xx,yy,W,Hh)){x=xx;y=yy;break outer}}}
  if(y==null){for(let yy=top;yy+Hh<=vh-4;yy+=4){if(!hit(x,yy,W,Hh)){y=yy;break}}if(y==null)y=top}
  place(e,x,y,W,Hh,port?9:10);e.style.zIndex='9'}

// T-122c：選單額外鍵（背包 I／角色 C／換曲 B、背包內賣出等）改成在下螢幕功能區中央橫排，與上方分頁列保持 24px 以上距離，並避開下方按鍵
function hhMenuExtras(){if(!hhOn()||!L.vw)return;const vw=L.vw,vh=L.vh;
  const vis=e=>e&&e.style.display!=='none';
  const extras=['mapBag','mapChar','juke','sfGo','sell','dis','sellG','sellW','tfU','tfY','clr','toMap','musD','musU','sfxD','sfxU','uiSz','uiOp','mpos','ndsMode','recMode','fupd'].map(id=>EL[id]).filter(vis);
  if(!extras.length)return;
  const cs=getComputedStyle(document.documentElement);const ct=parseFloat(cs.getPropertyValue('--gb-ctrl-top'))||0;
  let top=0;const deck=document.getElementById('nds-deck');
  if(deck&&getComputedStyle(deck).display!=='none'&&deck.getBoundingClientRect().height>0)top=deck.getBoundingClientRect().bottom+24;
  else{const con=document.getElementById('nds-console');const cbn=con?con.getBoundingClientRect():null;top=(cbn&&cbn.height>0?cbn.top:ct)+44}
  let bot=vh-40;for(const id of ['ok','back','j','tab','bagC','rec','pause','mute']){const e=EL[id];if(vis(e)&&!e.classList.contains('hh-vol'))bot=Math.min(bot,e.getBoundingClientRect().top)}
  if(PAD.el&&vis(PAD.el))bot=Math.min(bot,PAD.el.getBoundingClientRect().top);
  bot-=14;
  const r0=extras[0].getBoundingClientRect();let bw=Math.max(52,r0.width),bh=Math.max(32,r0.height);const gap=10;
  const availW=vw-72;let per=Math.max(1,Math.min(extras.length,Math.floor((availW+gap)/(bw+gap))));
  if(extras.length<=4&&per<extras.length&&extras.length*(bw*0.85)+(extras.length-1)*gap<=availW){per=extras.length;bw*=0.85}
  const rows=Math.ceil(extras.length/per);const totH=rows*bh+(rows-1)*gap;
  let y0=top;if(y0+totH>bot)y0=Math.max(top-12,bot-totH);
  extras.forEach((e,i)=>{const r=Math.floor(i/per),q=i%per;const n=Math.min(per,extras.length-r*per);const rowW=n*bw+(n-1)*gap;const x=(vw-rowW)/2+q*(bw+gap);
    const fs=parseFloat(e.style.fontSize)||12;place(e,x,y0+r*(bh+gap),bw,bh,fs)});}

st.textContent+=`
/* T-122：掌機面板選單按鍵（確定＝A、返回＝B）立體鍵帽＋SELECT/START 膠囊 */
html.nds-deck-on #mob .b{border-radius:10px;color:#fff3d2;border:2px solid #e2bb66;
 background:radial-gradient(circle at 35% 28%,#7a5428 0%,#553819 45%,#33200e 100%);
 box-shadow:inset 0 2px 0 rgba(255,236,180,.55),inset 0 -5px 0 rgba(0,0,0,.38),inset 0 0 0 1px rgba(40,24,10,.8),0 4px 0 #1a0f06,0 6px 8px rgba(0,0,0,.55);
 text-shadow:0 1px 0 #000,1px 0 0 #000,-1px 0 0 #000,0 -1px 0 #000}
html.nds-deck-on #mob .b.big{border-radius:50%;border:3px solid #ffd98a;color:#fff6e0;
 background:radial-gradient(circle at 36% 28%,#e0583a 0%,#b0301c 38%,#7a1a0e 72%,#4a0c06 100%);
 box-shadow:inset 0 3px 0 rgba(255,200,160,.55),inset 0 -8px 0 rgba(40,4,2,.55),inset 0 0 0 2px rgba(90,20,10,.7),0 6px 0 #2a0804,0 9px 12px rgba(0,0,0,.6)}
html.nds-deck-on #mob .b.dn{transform:translateY(3px);box-shadow:inset 0 2px 4px rgba(0,0,0,.5),inset 0 -2px 0 rgba(0,0,0,.3),0 1px 0 #1a0f06}
html.nds-deck-on #mob .b.big.dn{background:radial-gradient(circle at 36% 30%,#ff7a55 0%,#c83a22 45%,#8a1e10 100%)}
html.nds-deck-on #mob .b.sys{background:radial-gradient(circle at 35% 28%,#5a4024 0%,#3c2a16 50%,#22160b 100%)}
html.nds-deck-on #mob .pad{border:3px solid #2a1c10;
 background:radial-gradient(circle at 50% 45%,#3a2a1c 0 34%,#2a1d12 35% 70%,#1c130b 71%);
 box-shadow:inset 0 4px 8px rgba(0,0,0,.65),inset 0 -2px 0 rgba(255,220,150,.18),0 0 0 3px rgba(214,172,84,.55),0 3px 6px rgba(0,0,0,.5)}
html.nds-deck-on #mob .pad .nub{background:radial-gradient(circle at 38% 32%,#8a7a66 0%,#5a4a38 45%,#34281c 100%);border:2px solid #1a1008;box-shadow:inset 0 2px 0 rgba(255,240,210,.35),inset 0 -3px 0 rgba(0,0,0,.45),0 2px 3px rgba(0,0,0,.5)}
html.nds-deck-on #mob .pad{background:none!important;border-color:transparent!important;box-shadow:none!important}
html.nds-deck-on #mob .pad .nub,html.nds-deck-on #mob .pad i{opacity:0!important}
#mob .pad .gbcross{display:none}
html.nds-deck-on #mob .pad .gbcross{display:block}
#mob .b.hh-pill{padding:0!important;min-height:0!important;border-radius:12px!important;flex-direction:row;gap:3px;transform:rotate(-25deg);border:1.5px solid #b9975a!important;
 background:linear-gradient(180deg,#6a5436 0%,#4a3822 55%,#2e2214 100%)!important;
 box-shadow:inset 0 1px 0 rgba(255,235,190,.45),inset 0 -2px 0 rgba(0,0,0,.45),0 2px 0 #120b05,0 0 0 3px rgba(0,0,0,.28)!important}
#mob .b.hh-pill.hh-up{transform:none!important}
#mob .b.hh-pill small{margin-top:0;font-size:.7em}
#mob .b.hh-pill.dn{transform:rotate(-25deg) translateY(1px)}
#mob .b.hh-pill.pz-on{border-color:#ffe08a!important;color:#fff6cf;background:linear-gradient(180deg,#9a7438 0%,#6e4e22 55%,#46300f 100%)!important;
 box-shadow:inset 0 1px 0 rgba(255,245,210,.7),inset 0 -2px 0 rgba(0,0,0,.45),0 2px 0 #120b05,0 0 0 3px rgba(0,0,0,.28),0 0 10px rgba(255,214,110,.85)!important}
#mob .b.hh-vol{padding:0!important;transform:none!important;border-radius:9px 0 0 9px!important;border:2px solid #2a1d12!important;border-right:none!important;overflow:visible;
 background:linear-gradient(90deg,#4a3826 0%,#2e2216 55%,#1a120b 100%)!important;
 box-shadow:inset 3px 0 5px rgba(0,0,0,.65),inset 0 3px 4px rgba(0,0,0,.55),inset 0 -3px 4px rgba(0,0,0,.55),inset 1px 0 0 rgba(226,187,102,.45),-2px 1px 4px rgba(0,0,0,.5)!important}
#mob .b.hh-vol.dn{transform:none!important;filter:brightness(1.15)}
#mob .b.hh-vol .vl{position:absolute;left:3px;top:6px;font-size:.95em;letter-spacing:1px;color:#d9b878;text-shadow:0 1px 0 rgba(0,0,0,.8);writing-mode:vertical-rl;pointer-events:none}
#mob .b.hh-vol .vi{position:absolute;left:2px;bottom:6px;width:17px;height:15px;pointer-events:none;background:url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 16 14'><path d='M1 5h3l4-3.5v11L4 9H1z' fill='%23ffd98a'/><path d='M10 4q2 3 0 6' stroke='%23ffd98a' stroke-width='1.6' fill='none'/><path d='M12 2q3.5 5 0 10' stroke='%23ffe9b0' stroke-width='1.4' fill='none'/></svg>") no-repeat center/contain;filter:drop-shadow(0 0 3px rgba(255,210,110,.8))}
#mob .b.hh-vol.voff .vi{background-image:url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 16 14'><path d='M1 5h3l4-3.5v11L4 9H1z' fill='%23807060'/><path d='M10 4l5 6M15 4l-5 6' stroke='%23e0503a' stroke-width='1.8'/></svg>");filter:none}
#mob .b.hh-vol.voff .vw{filter:brightness(.55) saturate(.3)}
#mob .b.hh-vol.voff .vl{color:#8a7458}
#mob .b.hh-vol.voff{border-color:#1a120c!important}
#mob .b.hh-vol .vw{position:absolute;right:0;top:22%;bottom:14%;width:46%;border-radius:5px 0 0 5px;pointer-events:none;
 background:repeating-linear-gradient(180deg,#0b0b0b 0 2px,#3d3d3d 2px 3px,#1a1a1a 3px 4px,#050505 4px 6px);
 box-shadow:-2px 0 3px rgba(0,0,0,.75),inset 2px 0 0 rgba(255,255,255,.14),inset 0 2px 0 rgba(255,255,255,.08),0 0 0 1px #000}
`;

// T-122：互動等小鍵放到左搖桿正上方（功能區下方、搖桿上方的空位）
function hhArrange(){if(!PL)return;const sm=PL.B.filter(b=>b.kind==='small');if(!sm.length)return;
  const cs=getComputedStyle(document.documentElement);const ct=parseFloat(cs.getPropertyValue('--gb-ctrl-top'))||0;
  const joyTop=PL.ry-PL.Rj;let x=PL.rx;
  if(!isPortraitHH()){sm.forEach((b,k)=>{b.x=x+(k-(sm.length-1)/2)*(b.r*2+6);b.y=joyTop-6-b.r;if(ct&&b.y-b.r<ct)b.y=ct+b.r});return}
  // 直式：功能區佔滿寬度，小鍵改放搖桿右側、左下技能鍵左側的空位
  sm.forEach((b,k)=>{b.x=PL.rx+(k-(sm.length-1)/2)*(b.r*2+6);b.y=joyTop-5-b.r;if(ct&&b.y-b.r<ct)b.y=ct+b.r});}

// 寬螢幕（摺疊機展開、平板）下螢幕分區：按鍵收成整齊的 2 列或 3 列，把空間讓給功能分頁
//  - 高度夠：功能內容在上、十字鍵與戰鬥鍵在下（上下分開）
//  - 高度不夠：十字鍵在左、功能內容在中、戰鬥鍵在右（左右分開）
// 玩家自己拖過位置的按鍵不動；功能區範圍由 _nds.js 依實際按鍵位置計算
function hhWide(D,ov){const cs=getComputedStyle(document.documentElement),v=n=>parseFloat(cs.getPropertyValue(n))||0,vw=L.vw,vh=L.vh;
  const port=isPortraitHH(),T=v('--gb-ctrl-top'),Bm=port?Math.min(v('--gb-ctrl-bot')||vh,vh-48):v('--gb-ctrl-bot')||vh-40;if(!T||Bm-T<90)return;const H=Bm-T;
  const k=Math.round(Math.min(44,vw*0.055)),xl=Math.max(SA.l+10,v('--gb-ctrl-left')-k),xr=port?v('--gb-ctrl-right')||vw-20:Math.min(vw-SA.r-58,(v('--gb-ctrl-right')||vw)+k);// 右邊留給音量滾輪
  const A=PL.B.find(b=>b.id===D.atk),ids=['jump',...D.r1,...D.r2.map(a=>a[0])].filter((id,i,a)=>a.indexOf(id)===i);
  const sk=ids.map(id=>PL.B.find(b=>b.id===id)).filter(Boolean),gap=port?6:8,szk=SZK[UIO.sz];
  let rows=2,r=Math.min(32,Math.max(24,vw*0.0365*szk)),h=rows*2*r+gap;const stack=!port&&H-h-16>=92;
  if(port){rows=3;const c3=Math.ceil(sk.length/3);r=Math.max(15,Math.min(20,(xr-(PL.rx+PL.Rj+10)-(c3+1)*gap)/(2*c3+4)));h=rows*2*r+(rows-1)*gap}
  else if(!stack){rows=3;r=Math.min(30,Math.max(22,vw*0.034*szk),(H-2*gap-4)/6);h=rows*2*r+(rows-1)*gap}
  const cols=Math.ceil(sk.length/rows),Ra=Math.min(h/2,r*(port?1.8:1.95)),setR=(b,q)=>{b.r=q;b.w=b.h=2*q},own=b=>ov[b.id]&&ov[b.id].x!=null;
  const cy=Bm-h/2-2,ax=xr-Ra;if(A&&!own(A)){setR(A,Ra);A.x=ax;A.y=cy}
  sk.forEach((b,i)=>{if(own(b))return;setR(b,r);if(b.kind==='small')b.kind='sk';const c=Math.floor(i/rows),q=i%rows;b.x=ax-Ra-gap-r-c*(2*r+gap);b.y=cy+h/2-r-q*(2*r+gap)});
  if(!port&&!(ov.joy&&ov.joy.x!=null)){const R2=Math.min(PL.Rj,h/2,Math.max(54,vw*0.088)),f=R2/PL.Rj;PL.Rj=R2;PL.bw*=f;JB.style.width=JB.style.height=PL.bw+'px';PL.jx=PL.rx=xl+R2;PL.jy=PL.ry=cy}
  PL.wide={rows,cols,stack}}

// ---------- 不是隨時要按的鍵（互動、演奏、解變身）：放在上螢幕底邊，下螢幕只留移動與戰鬥鍵 ----------
// 互動鍵只在走近可互動的東西時出現：女神像、貓商人、搗蛋鬼、礦坑口、下一區傳送點；旅店則顯示目前站的位置（任務板、旅店小舖、蜜糖之家…）
st.textContent+=`
#mob .b.ub{z-index:8;display:none;flex-direction:row;align-items:center;gap:4px;padding:0 7px 0 6px!important;border:1px solid rgba(222,182,106,.85)!important;border-radius:5px;white-space:nowrap;color:#ffd97d;background:linear-gradient(180deg,rgba(44,30,16,.90),rgba(20,13,7,.92))!important;box-shadow:inset 0 1px 0 rgba(255,232,176,.25),inset 0 -1px 0 rgba(0,0,0,.45),0 1px 2px rgba(0,0,0,.55);text-shadow:0 1px 0 rgba(0,0,0,.8);touch-action:none}
#mob .b.ub::after{content:"";position:absolute;inset:-6px}
#mob .b.ub::before{content:"";flex:none;width:4px;height:4px;transform:rotate(45deg);background:#f6c453;box-shadow:0 0 3px rgba(246,196,83,.8)}
#mob .b.ub>span{color:#ffd97d;letter-spacing:.5px}
#mob .b.ub small{margin:0;font-size:1em;font-weight:normal;opacity:1;color:#f5ebd6;border-left:1px solid rgba(222,182,106,.4);padding-left:4px}
#mob .b.ub.emo{border-color:rgba(110,196,170,.8)!important}#mob .b.ub.emo::before{background:#5fd3ad;box-shadow:0 0 3px rgba(95,211,173,.8)}#mob .b.ub.emo>span{color:#8fe0c4}
#mob .b.ub.untf{border-color:rgba(206,120,120,.8)!important}#mob .b.ub.untf::before{background:#e07a7a;box-shadow:0 0 3px rgba(224,122,122,.8)}#mob .b.ub.untf>span{color:#f0a8a8}
#mob .b.ub.dn{filter:brightness(1.35);transform:translateY(1px)}
`;
const UB={};for(const id of ['use','emo','untf']){const e=document.createElement('div');e.className='b ub '+id;e.dataset.ub=id;e.innerHTML='<span></span><small></small>';root.appendChild(e);const u=UB[id]={e,info:null,w:0,sig:''};let pid=null,key=null;
  e.addEventListener('pointerdown',ev=>{ev.preventDefault();ev.stopPropagation();if(pid!==null||!u.info)return;pid=ev.pointerId;key=u.info.k;try{e.setPointerCapture(pid)}catch(_){}e.classList.add('dn');buzz();kDown('ub:'+id,key)});
  const up=ev=>{if(ev.pointerId!==pid)return;ev.preventDefault();pid=null;const kk=key;e.classList.remove('dn');setTimeout(()=>kUp('ub:'+id,kk),50)};for(const t of ['pointerup','pointercancel','lostpointercapture'])e.addEventListener(t,up)}
function useInfo(c){try{
  if(c==='map'){const s=G('SPOTS')[G('INN').spot];return s?{k:'Enter',t:'互動',s:s.n}:null}
  if(c!=='play')return null;const s=G('S0');if(!s||!s.P||s.P.dead||s.trans||s.ritual)return null;
  const a=window.__stand?window.__stand.cands():[];if(a.length){const n=a[0].k;return {k:'KeyE',t:'互動',s:n==='statue'?'女神像祈禱':n==='cave'?'進入礦坑':s.npc&&s.npc.k==='cat'?'貓商人':'搗蛋鬼'}}
  if(s.stage==='ms1'&&s.msDoor)return {k:'KeyE',t:'互動',s:'前往下一區'}}catch(e){}return null}
function ubSync(c){const S=G('SAVE'),on=IM==='touch'&&!ED&&L.vw&&L.gw,play=on&&c==='play';
  UB.use.info=on?useInfo(c):null;UB.emo.info=play&&hero()==='bard'?{k:'KeyH',t:'演奏',s:''}:null;UB.untf.info=play&&S&&S.tf?{k:'KeyT',t:'解變身',s:''}:null;
  const map=c==='map',side=L.mode==='side',h=on?(L.gh<300?19:Math.round(Math.max(20,Math.min(22,L.gh*0.05)))):0,fs=on?(L.gh<300?10:Math.max(10.5,Math.min(11,L.gh*0.026))):0;// 迷你 RPG 小標籤，大小接近底邊的「暫停」膠囊
  const sm=false;// 直式手機也用單行橫向膠囊
  // 上螢幕底邊的黑色長條（遊戲畫面 y 622～720）；旅店底邊是說明列，放在說明列上方
  const bot=on?L.gy+L.gh*(map?0.9:0.986)-(map?5:0):0;let ax=on?L.gx+L.gw*0.87:0;
  for(const id in UB){const u=UB[id],e=u.e,i=u.info;if(!i){if(u.sig){u.sig='';e.style.display='none'}continue}
    const sig=[i.t,i.s,L.vw,L.vh,L.gw,L.gx,h,side,map,id==='use'?0:Math.round(ax)].join('|');
    if(sig!==u.sig){u.sig=sig;e.firstChild.textContent=i.t;e.lastChild.textContent=i.s;e.lastChild.style.display=i.s?'':'none';e.classList.toggle('sm',sm);Object.assign(e.style,{display:'flex',width:'auto',height:h+'px',fontSize:fs+'px',top:Math.round(bot-h)+'px',left:'0px'});u.w=e.offsetWidth;
      const x=id==='use'?(side?(map?L.gx+L.gw*0.62:L.gx+L.gw*0.5-u.w/2):L.gx+Math.max(6,L.gw*0.012)):ax-u.w;e.style.left=Math.round(x)+'px'}
    if(id!=='use')ax-=u.w+8}}

// ---------- 版面 ----------
const SETS={
 play:{kudas:['atkK','jump','stabK','swordK','chgK','stpK','sumK'],bard:['atkB','jump','triB','melB','dodgeB','ultB','slideB','kneelB','sumB','emoteB'],archer:['atkA','jump','wingA','fireA','rainA','flipA','rollA','snipeA','ultA','sumA'],heal:['atkH','jump','linkH','phH','puH','prH','dashH','glH','ultH','sumH'],sys:['pause','bagO','charO','use','untf','rec','mute']},
 pause:{a:['ok','back','j','tab'],x:['toMap','musD','musU','sfxD','sfxU','mute','uiSz','uiOp','mpos','ndsMode','recMode','fupd'],sys:['rec']},
 bag:{a:['ok','bagC','j','tab'],x:['sfGo','sell','dis','sellG','sellW','tfU','tfY'],sys:['rec','mute']},
 char:{a:['ok','back','j','tab'],x:[],sys:['rec','mute']},
 smith:{a:['ok','back','j','tab'],x:['clr'],sys:['rec','mute']},
 ui:{a:['ok','back','j','tab'],x:[],sys:['rec','mute']},
 map:{a:['ok','back','j','tab'],x:['mapBag','mapChar','juke','sfGo'],sys:['rec','mute']},
 menu:{a:['ok','back','j','tab'],x:[],sys:['rec','mute']},
 load:{a:[],x:[],sys:[]}};
// 動作鍵：以右下角為原點的格子（c 從右數、r 從下數）；大按鈕佔 2×2
const GRID={atkK:[0,0,2],jump:[2,0],stabK:[2,1],swordK:[3,0],chgK:[3,1],stpK:[1,2],sumK:[2,2],
  atkB:[0,0,2],triB:[2,1],melB:[3,1],dodgeB:[3,0],ultB:[3,2],slideB:[0,2],kneelB:[1,2],sumB:[2,2],emoteB:[0,3],atkA:[0,0,2],wingA:[2,1],fireA:[3,1],rollA:[3,0],rainA:[0,2],flipA:[1,2],snipeA:[3,2],ultA:[1,3],sumA:[2,2],atkH:[0,0,2],linkH:[2,1],phH:[3,1],dashH:[3,0],puH:[0,2],prH:[1,2],glH:[3,2],ultH:[1,3],sumH:[2,2],/* M2.6 預留：詩人表演動作鈕 */
  ok:[0,0,2],back:[2,0],bagC:[2,0],j:[2,1],tab:[3,1]};
let L={},curKey='',AUTOGB=false;
function layout(){const vw=innerWidth,vh0=innerHeight;if(!vw||!vh0)return;readSA();
  const portraitPhone=vh0>vw&&Math.min(vw,vh0)<600;
  const portraitTouch=IM==='touch'&&vh0>vw;
  // T-122：直式觸控一律直接進 GB（掌機）模式，永遠不顯示「請把手機轉成橫向」
  if(portraitTouch&&window.__nds&&!window.__nds.isOn()&&!AUTOGB){AUTOGB=true;try{window.__nds.setOn(true,true)}catch(e){}AUTOGB=false}
  const ndsOn=!!(window.__nds&&window.__nds.isOn());document.documentElement.classList.toggle('rot',false);
  if(IM!=='touch'){Object.assign(cv.style,{left:'',top:''});try{G('fit')()}catch(e){}L={vw,vh:vh0,mode:'kb'};return}
  const top0=SA.t,vh=vh0-top0;
  let gw=vw,gh=vw*9/16,mode2;const need=Math.max(150,Math.min(260,vh*0.3));
  if(ndsOn||vh-gh>=need*0.85){mode2='panel';if(vh-gh<need){gh=vh-need;gw=gh*16/9}}else{mode2='side';gh=vh;gw=vh*16/9;if(gw>vw){gw=vw;gh=vw*9/16}}
  // 手機橫向：左右黑邊太窄放不下小圖示時，把畫面縮一點（最多 7.5%）讓出左黑邊一欄，小圖示不再蓋住右上角的經驗值／撿到物品文字
  if(mode2==='side'){const uE=Math.min(62,Math.max(34,Math.min(vh0*0.125,vw*0.07)))*SZK[UIO.sz],isE=Math.max(30,uE*0.6),igE=Math.max(6,uE*0.16),needG=SA.l+isE+2*igE+1;
    if((vw-gw)/2<needG&&vw-2*needG>=gw*0.925){gw=vw-2*needG;gh=gw*9/16}}
  // 橫向平板：改成下方控制區，畫面縮小到技能扇形只會壓到遊戲最下面的按鍵提示列（約 9%），不蓋住遊戲角落
  let uFix=0;if(vw>vh0&&Math.min(vw,vh0)>=600){const uT=Math.min(54,vh*0.065),H=4.9*uT,gT=(vh-H)/0.91;if(gT<vw*9/16){mode2='panel';gh=gT;gw=gh*16/9;uFix=uT}}
  const gx=Math.round((vw-gw)/2),gy=top0;// 橫向平板：畫面靠上，下方空白放搖桿與按鍵
  Object.assign(cv.style,{width:Math.round(gw)+'px',height:Math.round(gh)+'px',left:gx+'px',top:gy+'px'});
  root.className=mode2;L={vw,vh:vh0,gw,gh,gx,gy,mode:mode2,top0,uFix};
  if(mode2==='panel'){const py=Math.round(gh)+top0,ph=vh0-py;Object.assign(panel.style,{display:'block',left:'0px',top:py+'px',width:vw+'px',height:ph+'px'});
    const u=Math.max(44,Math.min(74,ph/3.35,vw/12));L.u=u;L.pad=Math.min(ph*0.92,u*3.4,vw*0.3);L.ax=vw-10;L.ay=vh-8;L.px=10+L.pad/2;L.py=py+ph/2+2;L.sysY=py+8;L.sysX0=L.px+L.pad/2+12;L.sysX1=vw-4*u-24}
  else{panel.style.display='none';const gut=gx;const u=Math.max(42,Math.min(58,vh/8));L.u=u;L.pad=Math.min(vh*0.44,190);L.px=Math.max(L.pad/2+8,gut*0.5);L.py=vh-L.pad/2-10;L.ax=vw-6;L.ay=vh-6;L.gut=gut}
  curKey='';refresh(true);if(window.__nds&&window.__nds.syncLayout)window.__nds.syncLayout(L)}
function place(e,x,y,w,h,fs){Object.assign(e.style,{display:'flex',left:Math.round(x)+'px',top:Math.round(y)+'px',width:Math.round(w)+'px',height:Math.round(h)+'px',fontSize:Math.round(fs)+'px'})}
function refresh(force){if(IM!=='touch')return;const c=ctx();ubSync(c);const hr=hero(),S=G('SAVE'),R=G('REC');let set=SETS[c]||SETS.menu;
  if((c==='play'||ED)&&L.vw){if(!root.classList.contains('play')||force){root.classList.add('play');for(const id in EL)EL[id].style.display='none';PAD.el.style.display='none';curKey='HUD'}
    hudRefresh(force);return}
  if(root.classList.contains('play')){root.classList.remove('play');hudOff();curKey=''}
  EL.recMode.lastChild.textContent=BT.recMode.s;if(EL.fupd.lastChild.textContent!==BT.fupd.s)EL.fupd.lastChild.textContent=BT.fupd.s;EL.uiSz.lastChild.textContent=['小','中','大'][UIO.sz];EL.uiOp.lastChild.textContent=['淡','中','濃'][UIO.op];
  let act=c==='play'?set[hr]:set.a,extra=c==='play'?[]:set.x,sys=set.sys.filter(id=>id!=='untf'||(S&&S.tf));
  const key=c+'|'+hr+'|'+sys.join(',')+'|'+L.vw+'x'+L.vh;
  recFace();
  EL.mute.classList.toggle('on',!!(S&&S.opt&&(S.opt.mus||S.opt.sfx)));if(EL.mute.classList.contains('hh-vol')){const off=!!(S&&S.opt&&!S.opt.mus&&!S.opt.sfx);EL.mute.classList.toggle('voff',off);EL.mute.classList.toggle('on',!off)}else EL.mute.firstChild.textContent=S&&S.opt&&!S.opt.mus&&!S.opt.sfx?'取消靜音':'靜音';
  cdUpdate();if(key===curKey&&!force)return;curKey=key;
  for(const id in EL)EL[id].style.display='none';
  const u=L.u,show=c!=='load';PAD.el.style.display=show?'block':'none';
  // 方向盤
  const P=L.pad;let padY=L.py;try{if(hhOn()&&L.mode==='panel'){const cb=parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--gb-ctrl-bot'));if(cb>0)padY=Math.min(L.vh-P/2-6,cb-P/2)}}catch(e){}
  Object.assign(PAD.el.style,{left:(L.px-P/2)+'px',top:(padY-P/2)+'px',width:P+'px',height:P+'px'});PAD.r=P/2;PAD.cx=L.px;PAD.cy=padY;PAD.lx=P/2;PAD.ly=P/2;PAD.ns=P*0.36;
  Object.assign(PAD.nub.style,{width:PAD.ns+'px',height:PAD.ns+'px'});padCenter();try{padCrossPaint()}catch(e){}
  for(const i of PAD.el.querySelectorAll('i')){const a=i.dataset.a,s=P*0.07,m=P*0.08;i.style.borderWidth=s+'px';const col='rgba(255,224,138,.85)';
    if(a==='u'){i.style.left=(P/2-s)+'px';i.style.top=m+'px';i.style.borderBottomColor=col;i.style.borderTopWidth='0'}
    if(a==='d'){i.style.left=(P/2-s)+'px';i.style.top=(P-m-s)+'px';i.style.borderTopColor=col;i.style.borderBottomWidth='0'}
    if(a==='l'){i.style.top=(P/2-s)+'px';i.style.left=m+'px';i.style.borderRightColor=col;i.style.borderLeftWidth='0'}
    if(a==='r'){i.style.top=(P/2-s)+'px';i.style.left=(P-m-s)+'px';i.style.borderLeftColor=col;i.style.borderRightWidth='0'}}
  // 動作鍵格子
  const gap=6,cell=u+gap;for(const id of act){const g=GRID[id];if(!g)continue;const n=g[2]||1;const w=n*u+(n-1)*gap;
    place(EL[id],L.ax-(g[0]+n)*cell+gap,L.ay-(g[1]+n)*cell+gap,w,w,n>1?u*0.36:u*0.27)}
  // 選單額外鍵 & 系統鍵
  const sw=u*1.18,sh=u*0.72;
  if(L.mode==='panel'){let x=L.sysX0,y=L.sysY;const x1=L.ax-4*cell-6;const per=Math.max(1,Math.floor((x1-x+gap)/(sw+gap)));
    const all=[...sys,...extra];all.forEach((id,i)=>{const r=Math.floor(i/per),q=i%per;place(EL[id],x+q*(sw+gap),y+r*(sh+gap),sw,sh,u*0.25)})}
  else{const gut=Math.max(L.gut,sw+12);const colW=Math.min(sw,gut-12);// 左邊縫：系統鍵；右邊縫：選單額外鍵
    const padTop=L.py-L.pad/2-4;const nL=Math.max(1,Math.floor((padTop-6+gap)/(sh+gap)));const left=sys.slice(0,nL),right=[...sys.slice(nL),...extra];
    let y=6;left.forEach(id=>{place(EL[id],6,y,colW,sh,u*0.24);y+=sh+gap});
    const maxY=L.ay-3*cell-4;let y2=6,x2=L.vw-colW-6;right.forEach(id=>{if(y2+sh>maxY){y2=6;x2-=colW+gap}place(EL[id],x2,y2,colW,sh,u*0.24);y2+=sh+gap})}
  try{if(hhOn()&&show){hhUtils(false);hhMenuExtras()}else{EL.rec.classList.remove('hh-pill');EL.mute.classList.remove('hh-pill');EL.pause.classList.remove('hh-pill','pz-on');EL.mute.classList.remove('hh-vol','voff')}}catch(e){}
  if(!show)for(const id in EL)EL[id].style.display='none'}
function cdUpdate(){const s=G('S0');if(!s||!s.P)return;const P=s.P,GSx=G('GS')||{};const m=1-(GSx.mvcd||0);
  const f=(cur,max)=>max>0&&cur>0?Math.min(1,cur/max):0;let a=0,b=0;try{a=f(P.chgCD||0,G('CHG').cd*m);b=f(P.stpCD||0,G('STP').cd*m)}catch(e){}
  const q=EL.chgK.querySelector('.cd'),r=EL.stpK.querySelector('.cd');if(q)q.style.height=(a*100)+'%';if(r)r.style.height=(b*100)+'%'}
addEventListener('resize',()=>{layout();setTimeout(layout,250)});
if(window.visualViewport)visualViewport.addEventListener('resize',layout);
setInterval(()=>refresh(false),100);layout();setTimeout(layout,600);
// 切到背景：遊戲中自動暫停並存檔
document.addEventListener('visibilitychange',()=>{if(document.hidden){hudReleaseAll();for(const c in HOLD){if(HOLD[c].size){HOLD[c].clear();kev('keyup',c)}}PAD.id=null;PAD.dir={h:null,v:null};
  try{if(ctx()==='play'){paused=true;pauseWhy='esc'}const m=G('m2Save');if(m)m()}catch(e){}}});
// Android 返回鍵＝Esc
window.__mobBack=()=>{if(ED){edClose(false);return true}tapKey('Escape');return true};
window.__mobLayout=()=>root.classList.contains('play')&&PL?({...L,ctx:ctx(),hud:1,u:PL.u,btn:PL.B.filter(b=>b.vis).map(b=>[b.id,Math.round(b.x-b.w/2),Math.round(b.y-b.h/2),Math.round(b.w),Math.round(b.h)]),pad:[Math.round(PL.rx-PL.Rj),Math.round(PL.ry-PL.Rj),Math.round(PL.Rj*2)],padC:[PL.rx,PL.ry]}):({...L,ctx:ctx(),btn:Object.keys(EL).filter(k=>EL[k].style.display!=='none').map(k=>{const r=EL[k].getBoundingClientRect();return [k,Math.round(r.left),Math.round(r.top),Math.round(r.width),Math.round(r.height)]}),pad:(()=>{const r=PAD.el.getBoundingClientRect();return [Math.round(r.left),Math.round(r.top),Math.round(r.width)]})()});
window.__mobHold=()=>Object.keys(HOLD).filter(k=>HOLD[k].size);
// ---------- T-105：寬螢幕上下分割時，隱藏上螢幕（遊戲畫面）右下角的電腦版技能格／背包圖示 ----------
// 這些格子在觸控時本來就不能按；狀態（冷卻、龍矢％、狙擊中…）改顯示在下螢幕的觸控按鍵上（見 bState 的 tag）
// 做法：技能格都經由 hudTB→w29Tile 開始畫；沒經過 w29Tile 的（背包圖示、部分職業的下方技能格）用「圓心落在技能格位置」辨識。
// 從技能格開始畫到遇到不屬於右下角技能區的繪製為止，把畫布輸出設成全透明。電腦版、手機橫向（左右黑邊）完全不受影響。
(function hideUpperTiles(){
  const P2=CanvasRenderingContext2D.prototype;let inHUD=false,H=null,pend=false;
  const dsc=Object.getOwnPropertyDescriptor(P2,'globalAlpha');
  const gpos=(x,y)=>{const m=X.getTransform();return [m.a*x+m.c*y+m.e,m.b*x+m.d*y+m.f]};
  const inZone=(x,y)=>{if(x==null)return true;const [a,b]=gpos(x,y);return a>=600&&b>=440&&b<=700};
  const begin=()=>{H={sv:dsc.get.call(X)};dsc.set.call(X,0)};
  const end=()=>{if(!H)return;dsc.set.call(X,H.sv);H=null};
  // 不經 w29Tile 的技能格圓心（遊戲座標）
  const SPOTS=[[1218,574],[810,604],[748,604],[686,604],[872,604],[934,604]];
  const spot=(x,y)=>{if(x==null)return false;const [a,b]=gpos(x,y);return SPOTS.some(p=>Math.abs(p[0]-a)<3&&Math.abs(p[1]-b)<3)};
  const touch=(x,y,isArc)=>{if(!inHUD)return;
    if(pend){pend=false;end();begin()}
    else if(isArc&&!H&&spot(x,y)&&splitPad())begin();
    if(H&&!inZone(x,y))end()};
  for(const f of ['arc','moveTo','lineTo','rect','roundRect','ellipse','arcTo','quadraticCurveTo','bezierCurveTo']){const o=P2[f];if(!o)continue;
    P2[f]=function(){if(this===X&&inHUD){const a=arguments;let px=a[0],py=a[1];if(f==='arcTo'||f==='quadraticCurveTo'){px=a[2];py=a[3]}else if(f==='bezierCurveTo'){px=a[4];py=a[5]}this.__t105p=[px,py,f==='arc']}
      return o.apply(this,arguments)}}
  for(const f of ['fill','stroke','clip']){const o=P2[f];P2[f]=function(){if(this===X&&inHUD){const p=this.__t105p;touch(p?p[0]:null,p?p[1]:null,!!(p&&p[2]))}return o.apply(this,arguments)}}
  for(const f of ['fillRect','strokeRect','clearRect']){const o=P2[f];P2[f]=function(x,y){if(this===X&&inHUD)touch(x,y,false);return o.apply(this,arguments)}}
  for(const f of ['fillText','strokeText']){const o=P2[f];P2[f]=function(t,x,y){if(this===X&&inHUD)touch(x,y,false);return o.apply(this,arguments)}}
  {const o=P2.drawImage;P2.drawImage=function(){if(this===X&&inHUD){const g=arguments.length>=9?[arguments[5],arguments[6]]:[arguments[1],arguments[2]];touch(g[0],g[1],false)}return o.apply(this,arguments)}}
  if(dsc&&dsc.set){Object.defineProperty(P2,'globalAlpha',{configurable:true,enumerable:dsc.enumerable,get:function(){return dsc.get.call(this)},
    set:function(v){if(this===X&&H&&inHUD){H.sv=v;return dsc.set.call(this,0)}return dsc.set.call(this,v)}})}
  // save／restore 要一起記住「原本的透明度」，否則技能格的 0.42 會殘留，害後面的互動提示變成半透明看不清楚
  {const o=P2.save;P2.save=function(){if(this===X&&H)(H.st||(H.st=[])).push(H.sv);return o.apply(this,arguments)}}
  {const o=P2.restore;P2.restore=function(){const r=o.apply(this,arguments);if(this===X&&H&&inHUD){H.sv=H.st&&H.st.length?H.st.pop():dsc.get.call(this);dsc.set.call(this,0)}return r}}
  const hookTile=()=>{const o=window.w29Tile;if(typeof o!=='function'||o.__t105)return;const f=function(){const r=o.apply(this,arguments);
      if(inHUD&&splitPad()){pend=false;end();pend=true}return r};f.__t105=1;window.w29Tile=f};
  const wrapHUD=()=>{const o=window.drawHUD;if(typeof o!=='function'||o.__t105)return;const f=function(){hookTile();const was=inHUD;inHUD=true;pend=false;
      try{return o.apply(this,arguments)}finally{pend=false;end();inHUD=was}};f.__t105=1;window.drawHUD=f};
  wrapHUD();hookTile();setTimeout(()=>{wrapHUD();hookTile()},0);addEventListener('load',()=>{wrapHUD();hookTile()});
  window.__t105={on:()=>splitPad()};
})();
})();
