// 本地測試：用已交的 48×48 道具圖取代背包裡程式畫的 20×20 簡圖。
// 稀有度外框仍由遊戲畫。不改數值與玩法。129 件皆有 48 圖（122–129：煉魔機心四件、SP26–SP29，m9）。
(function(){
  const BASE='itemicons48/';
  const MAP={
    'sf:b':'131_神匠鍛鐵圍裙.png','sf:n':'132_星火護目鏡.png','sf:r':'133_百煉神匠鐵槌飾.png',
    'c:001':'001_金幣.png','c:002':'002_剩食麵包.png','c:003':'003_零食材料.png',
    'c:004':'004_藍寶石.png','c:005':'005_綠寶石.png','c:006':'006_紅寶石.png','c:007':'007_刻印碎片.png',
    'c:008':'008_多比的變身藥水.png','c:009':'009_惡魔貓變身藥水.png',
    'sp:SP01':'010_黃鰭鮪魚大劍.png','sp:SP02':'011_三日法棍.png','sp:SP03':'012_大掃除巨帚.png',
    'sp:SP04':'013_「慢」字路標.png','sp:SP05':'014_巨人湯匙.png','sp:SP06':'015_午後雷陣雨傘.png',
    'sp:SP07':'016_全熟大雞腿.png','sp:SP08':'017_搖滾電吉他斧.png','sp:SP09':'018_平底鍋魯特琴.png',
    'sp:SP10':'019_尖叫雞.png','sp:SP11':'020_廣場大聲公.png','sp:SP12':'021_吹笛人的魔笛.png',
    'sp:SP13':'022_流浪者吉他盒.png','sp:SP14':'023_胡蘿蔔長弓.png','sp:SP15':'024_晒衣竿長弓.png',
    'sp:SP16':'025_風向雞弓.png','sp:SP17':'026_龍骨狙擊長弓.png','sp:SP18':'027_預言者的彎匙.png',
    'sp:SP19':'028_蜜環祝禱糖.png','sp:SP20':'029_聖歌傳聲晶石.png','sp:SP21':'030_晨禱小手鈴.png',
    'sp:SP22':'031_停滯的朝聖懷錶.png',
    'sp:SP23':'130_鼠王的乳酪權杖.png',
    'w:k:0':'032_雙手巨劍.png','w:k:1':'033_巨刃.png','w:k:2':'034_斬馬大刀.png','w:k:3':'035_灰岩重劍.png',
    'w:k:4':'036_精鍛雙手巨劍.png','w:k:5':'037_精鍛巨刃.png','w:k:6':'038_精鍛斬馬大刀.png','w:k:7':'039_精鍛灰岩重劍.png',
    'w:k:8':'040_名匠雙手巨劍.png',
    'w:b:0':'041_旅人魯特琴.png','w:b:1':'042_楓木豎琴.png','w:b:2':'043_曼陀林.png','w:b:3':'044_灰岩七弦琴.png',
    'w:b:4':'045_精製魯特琴.png','w:b:5':'046_精製豎琴.png','w:b:6':'047_精製曼陀林.png','w:b:7':'048_精製七弦琴.png','w:b:8':'049_名匠魯特琴.png',
    'w:a:0':'050_練習長弓.png','w:a:1':'051_樺木長弓.png','w:a:2':'052_紫杉長弓.png','w:a:3':'053_灰岩長弓.png',
    'w:a:4':'054_精鍛長弓.png','w:a:5':'055_精鍛紫杉長弓.png','w:a:6':'056_精鍛龍骨長弓.png','w:a:7':'057_精鍛灰岩長弓.png','w:a:8':'058_名匠長弓.png',
    'w:h:0':'059_見習祈禱杖.png','w:h:1':'060_橡木牧杖.png','w:h:2':'061_銀鈴短杖.png','w:h:3':'062_日輪短杖.png','w:h:4':'063_朝聖者之杖.png',
    'w:h:5':'064_精鍛銀鈴短杖.png','w:h:6':'065_精鍛日輪短杖.png','w:h:7':'066_白金聖杖.png','w:h:8':'067_鼠王權杖.png',
    'b:0':'068_旅人布衣.png','b:1':'069_礦工皮衣.png','b:2':'070_赤岩鎖衣.png','b:3':'071_水晶胸甲.png','b:4':'072_監視者重鎧.png',
    'p:0':'073_旅人長褲.png','p:1':'074_礦工護腿.png','p:2':'075_赤岩鎖褲.png','p:3':'076_水晶腿甲.png','p:4':'077_監視者腿鎧.png',
    's:0':'078_旅人短靴.png','s:1':'079_礦工釘靴.png','s:2':'080_赤岩戰靴.png','s:3':'081_水晶輕靴.png','s:4':'082_監視者疾靴.png',
    'r:0':'083_銅戒指.png','r:1':'084_銀戒指.png','r:2':'085_赤晶戒指.png','r:3':'086_水晶戒指.png','r:4':'087_監視者之戒.png',
    'n:0':'088_皮繩墜飾.png','n:1':'089_銀項鍊.png','n:2':'090_赤晶項鍊.png','n:3':'091_水晶護符.png','n:4':'092_監視者之眼.png',
    'set:pil:b':'093_朝聖者的粗麻斗篷.png','set:pil:p':'094_朝聖者的補丁長褲.png','set:pil:s':'095_磨破的朝聖草鞋.png','set:pil:n':'096_乳酪念珠.png',
    'pet:097':'097_幸運石.png','pet:098':'098_灰燼刺蠍蛋.png','pet:099':'099_暮色刺蠍蛋.png',
    'pet:100':'100_金色項圈.png','pet:101':'101_藍幸福信.png','pet:102':'102_紫幸福信.png','pet:103':'103_粉幸福信.png',
    'pet:104':'104_星光碎片.png','pet:105':'105_暮光碎片.png','pet:106':'106_技能磁片.png','pet:107':'107_風向羽毛.png',
    'pet:108':'108_洗練露水.png','pet:109':'109_成長果實.png','pet:110':'110_心願星砂.png','pet:111':'111_月光露.png',
    'pet:112':'112_彩虹月光露.png','pet:113':'113_傳說之證.png','pet:114':'114_王國勳果.png',
    'pet:115':'115_赤焰魔晶碎屑.png','pet:116':'116_蒼冰魔晶碎屑.png','pet:117':'117_紫雷魔晶碎屑.png',
    'pet:118':'118_緋血魔晶碎屑.png','pet:119':'119_翠毒魔晶碎屑.png','pet:120':'120_幽影魔晶碎屑.png','pet:121':'121_聖輝魔晶碎屑.png',
    'set:lmj:b':'122_黑煉符殼甲.png','set:lmj:p':'123_齒輪導管腿甲.png','set:lmj:s':'124_沉雷踏靴.png','set:lmj:n':'125_賢者藍晶爐心.png',
    'sp:SP26':'126_煉魔符機大劍.png','sp:SP27':'127_藍晶煉爐杖.png','sp:SP28':'128_雷弦煉魔琴.png','sp:SP29':'129_金石符導弓.png'
  };
  const IM={};
  const FRAME={};
  function keyOf(it){if(it&&it.sfSet)return 'sf:'+it.t;
    if(!it)return null;
    if(it._icon48)return it._icon48;
    if(it.set&&it.set!=='pil'&&it.t&&MAP['set:'+it.set+':'+it.t])return 'set:'+it.set+':'+it.t;   // T-106：朝聖者套裝已移除，殘留的套裝件改用一般裝備圖示
    if(it.sp)return 'sp:'+it.sp;
    if(it.t==='w')return 'w:'+(it.wc||'k')+':'+it.k;
    if(it.t)return it.t+':'+it.k;
    return null;
  }
  function loadAll(){
    return Promise.all(Object.keys(MAP).map(k=>new Promise(res=>{
      const i=new Image();
      i.onload=()=>{IM[k]=i;res()};
      i.onerror=()=>res();
      i.src=BASE+MAP[k];
    })));
  }
  function framed(it,im){
    const r=(it&&it.r)|0;
    const cacheKey=keyOf(it)+'|'+r;
    if(FRAME[cacheKey])return FRAME[cacheKey];
    const R=(typeof RAR!=='undefined'&&RAR[r])?RAR[r]:{bg:[60,60,66],fr:[130,130,130]};
    const [c,x]=mk(48,48);
    x.imageSmoothingEnabled=false;
    x.fillStyle=rgb(R.bg);
    x.fillRect(1,1,46,46);
    for(let i=0;i<46;i++){
      x.fillStyle=rgb(R.bg.map(v=>Math.min(255,v+Math.round(i*0.7))));
      x.fillRect(1,1+i,46,1);
    }
    x.drawImage(im,0,0,48,48);
    x.fillStyle=rgb(R.fr);
    x.fillRect(1,0,46,1);x.fillRect(1,47,46,1);x.fillRect(0,1,1,46);x.fillRect(47,1,1,46);
    x.fillStyle=rgb(R.fr.map(v=>Math.min(255,v+70)));
    x.fillRect(2,1,44,1);
    FRAME[cacheKey]=c;
    return c;
  }
  function swapConsumables(){
    if(typeof IMG==='undefined'||!IMG)return false;
    const pairs=[['i_coin','c:001'],['i_food','c:002'],['i_herb','c:003'],
      ['i_gem0','c:004'],['i_gem1','c:005'],['i_gem2','c:006'],
      ['i_tfpot','c:008'],['i_tfpot_big','c:008'],
      ['i_tfpot2','c:009'],['i_tfpot2_big','c:009']];
    let n=0;
    for(const [dst,src] of pairs){
      const im=IM[src];
      if(im&&im.naturalWidth){IMG[dst]=im;n++}
    }
    return n>=9;
  }
  function hookItemDraw(){
    if(typeof window.itemDraw!=='function'||window.__itemDraw48)return;
    window.__itemDraw48=true;
    window.itemDraw=(o=>(k,x,y,z,alpha=1)=>{
      if(typeof k!=='object'){
        const im=typeof IMG!=='undefined'&&IMG['i_'+k];
        if(im&&im.naturalWidth){
          X.save();X.globalAlpha=alpha==null?1:alpha;X.imageSmoothingEnabled=false;
          X.drawImage(im,Math.round(x),Math.round(y),z,z);X.restore();
          return;
        }
      }
      return o(k,x,y,z,alpha);
    })(window.itemDraw);
  }
  function hook(){
    if(typeof window.gearIcon!=='function'||typeof mk!=='function')return false;
    window.gearIcon=(o=>(it,x,y,z,alpha=1)=>{
      const k=keyOf(it);const im=k&&IM[k];
      if(!im||!im.naturalWidth)return o(it,x,y,z,alpha);
      const c=framed(it,im);
      X.save();X.globalAlpha=alpha==null?1:alpha;X.imageSmoothingEnabled=false;
      const d=(z>=48)?48:Math.max(1,Math.round(z));
      const ox=Math.round(x+(z-d)/2),oy=Math.round(y+(z-d)/2);
      X.drawImage(c,ox,oy,d,d);
      X.restore();
    })(window.gearIcon);
    if(typeof window.itName==='function'){
      window.itName=(o=>it=>it&&it._icon48Name?it._icon48Name:o(it))(window.itName);
    }
    if(typeof window.itemLines==='function'){
      window.itemLines=(o=>it=>{
        if(it&&it._icon48&&String(it._icon48).indexOf('pet:')===0)
          return [['說明','寵物系統的道具圖示預覽，不是本傳裝備。',[220,210,190]]];
        if(it&&it._icon48&&String(it._icon48).indexOf('c:')===0)
          return [['說明','消耗與貨幣／變身藥水圖示預覽（本傳這些不進背包格，金幣與碎片在抬頭以數字顯示）。',[220,210,190]]];
        return o(it);
      })(window.itemLines);
    }
    hookItemDraw();
    swapConsumables();
    return true;
  }
  function armNoSave(){
    if(window.__iconPreviewArmed)return;
    window.__iconPreviewArmed=true;
    window.m2Save=function(){};
  }
  function enterMap(){
    try{
      if(typeof CHS!=='undefined'&&CHS&&!CHS.ok&&typeof m22Pick==='function')m22Pick('kudas');
      else if(typeof m2OpenMap==='function')m2OpenMap();
    }catch(e){}
  }
  function rarityForWeapon(k){return k<=1?0:k===2?1:k===3?2:k===4?3:k===5?4:k===6?5:6}
  function addW(L,wc,k,r){const p=M23.to;M23.to=wc;const it=mkItem('w',k,r);M23.to=p;it.wc=wc;L.push(it)}
  function makeSp(id){
    const D=(typeof SPW!=='undefined'&&SPW[id])?SPW[id]:{c:'k',r:0};
    const it=mkItem('w',0,D.r|0);
    it.sp=id;it.wc=D.c||'k';it.r=D.r|0;
    return it;
  }
  function fillWeapons(){
    const L=[];
    for(let k=0;k<=8;k++)addW(L,'k',k,rarityForWeapon(k));
    for(let k=0;k<=8;k++)addW(L,'b',k,rarityForWeapon(k));
    for(let k=0;k<=8;k++)addW(L,'a',k,rarityForWeapon(k));
    for(let k=0;k<=8;k++)addW(L,'h',k,rarityForWeapon(k));
    return L;
  }
  function fillSpecials(){
    const L=[];
    for(let i=1;i<=22;i++){const id='SP'+String(i).padStart(2,'0');/*bd5skip*/if(typeof SPW!=='undefined'&&!SPW[id])continue;L.push(makeSp(id))}
    return L;
  }
  function fillArmor(){
    const L=[];
    const rar=[0,1,2,4,5];
    [['b',0,4],['p',0,4],['s',0,4],['r',0,4],['n',0,4]].forEach(([t,a,b])=>{
      for(let k=a;k<=b;k++)L.push(mkItem(t,k,rar[k]||0));
    });
    // T-106：朝聖者套裝已移除，圖示預覽不再列出
    return L;
  }
  function fillPets(){
    const names={
      97:'幸運石',98:'灰燼刺蠍蛋',99:'暮色刺蠍蛋',100:'金色項圈',
      101:'藍幸福信',102:'紫幸福信',103:'粉幸福信',104:'星光碎片',105:'暮光碎片',
      106:'技能磁片',107:'風向羽毛',108:'洗練露水',109:'成長果實',110:'心願星砂',
      111:'月光露',112:'彩虹月光露',113:'傳說之證',114:'王國勳果',
      115:'赤焰魔晶碎屑',116:'蒼冰魔晶碎屑',117:'紫雷魔晶碎屑',118:'緋血魔晶碎屑',
      119:'翠毒魔晶碎屑',120:'幽影魔晶碎屑',121:'聖輝魔晶碎屑'
    };
    const L=[];
    for(const n of [97,98,99,100,101,102,103,104,105,106,107,108,109,110,111,112,113,114,115,116,117,118,119,120,121]){
      L.push({id:90000+n,t:'pet',k:0,r:0,e:0,lines:[],_icon48:'pet:'+String(n).padStart(3,'0'),_icon48Name:names[n]});
    }
    return L;
  }
  function fillNew42(){
    const L=[];
    const cons=[[1,'金幣'],[2,'剩食麵包'],[3,'零食材料'],[4,'藍寶石'],[5,'綠寶石'],[6,'紅寶石'],[7,'刻印碎片'],[8,'多比的變身藥水'],[9,'惡魔貓變身藥水']];
    for(const [n,name] of cons){
      L.push({id:80000+n,t:'c',k:0,r:0,e:0,lines:[],_icon48:'c:'+String(n).padStart(3,'0'),_icon48Name:name});
    }
    for(let i=1;i<=22;i++){const id='SP'+String(i).padStart(2,'0');/*bd5skip*/if(typeof SPW!=='undefined'&&!SPW[id])continue;L.push(makeSp(id))}
    [0,1,2,3,4,5,8].forEach(k=>addW(L,'k',k,rarityForWeapon(k)));
    [0,2,6].forEach(k=>addW(L,'a',k,rarityForWeapon(k)));
    L.push(mkItem('b',0,0));
    return L;
  }
  window.__iconPreview=function(cat){
    armNoSave();
    enterMap();
    swapConsumables();
    const fill=cat==='armor'||cat==='armour'?fillArmor()
      :cat==='pets'||cat==='pet'?fillPets()
      :cat==='new42'||cat==='sheet43'||cat==='added'?fillNew42()
      :cat==='specials'||cat==='sp'?fillSpecials()
      :fillWeapons();
    SAVE.inv=fill;
    SAVE.eq={w:0,b:0,p:0,s:0,r:0,n:0};
    SAVE.pots=Math.max(SAVE.pots|0,3);
    SAVE.pots2=Math.max(SAVE.pots2|0,3);
    SAVE.gold=Math.max(SAVE.gold|0,12345);
    SAVE.shards=Math.max(SAVE.shards|0,37);
    if(fill[0]&&fill[0].t!=='pet'&&fill[0].t!=='c'){
      const first=fill[0];
      SAVE.eq[first.t]=first.id;
    }
    try{calcGS()}catch(e){}
    if(typeof UI!=='undefined'){UI.sel=0;UI.conf=null;UI.msg=null}
    if(typeof m2UI==='function')m2UI('bag');
    return fill.length;
  };
  window.__icon48={MAP:MAP,IM:IM,keyOf:keyOf,ready:()=>Object.keys(IM).length};
  function bootPreview(){
    let q='';
    try{q=new URLSearchParams(location.search).get('iconpreview')||''}catch(e){}
    if(!q)return;
    const tryOpen=()=>{
      if(typeof SAVE==='undefined'||!SAVE||typeof mkItem!=='function'||typeof m2UI!=='function')return void setTimeout(tryOpen,100);
      if(document.getElementById('boot'))return void setTimeout(tryOpen,100);
      window.__iconPreview(q);
    };
    setTimeout(tryOpen,200);
  }
  function start(){
    const go=()=>{
      if(!hook())return void setTimeout(go,50);
      if(!swapConsumables())setTimeout(swapConsumables,200);
      bootPreview();
    };
    loadAll().then(go);
  }
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',start);
  else start();
})();
