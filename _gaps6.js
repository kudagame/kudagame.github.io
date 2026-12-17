// rec6：第六／七關補特效（報喪女妖彎曲魂彈＋瞬移殘影、鉤爪之翼風刃、憤怒的靈魂紫柱）
// 只加畫面，不改傷害判定：魂彈命中線、紅圈、近戰距離都維持原本數值。
(function(){
  const L=n=>{const i=new Image();i.src='a/'+n+'.png';return i};
  const rng=(n,f)=>Array.from({length:n},(_,i)=>L(f(String(i).padStart(2,'0'))));
  const G={
    bolt:rng(4,i=>'g6_banshee_curve_bolt_'+i),
    aft:rng(3,i=>'g6_banshee_afterimage_'+i),
    wind:rng(4,i=>'g6_clawwing_wind_blade_'+i),
    pil:rng(6,i=>'g6_wrath_purple_pillar_'+i)
  };
  const ok=i=>i&&i.complete&&i.naturalWidth>0;
  const FX=[];           // {k,x,y,h,t0,dur,face,...}
  let lastBan=null;      // 上一幀女妖位置（瞬移殘影用）
  window.__g6={G,FX,ver:'rec6'};

  // 畫一張圖：錨點 (ax,ay)；face<0 左右翻
  function blit(im,x,y,ax,ay,face,alpha){
    if(!ok(im))return;
    X.save(); if(alpha!=null&&alpha<1)X.globalAlpha=Math.max(0,alpha);
    const dx=Math.round(x),dy=Math.round(y);
    if(face<0){X.translate(dx,0);X.scale(-1,1);X.drawImage(im,-ax,dy-ay)}
    else X.drawImage(im,dx-ax,dy-ay);
    X.restore();
  }

  // ---- 每幀掃描：產生特效（在 m2Ents 裡做，保證每幀一次）
  function scan(){
    const s=S0; if(!s||!s.mobs)return; const t=s.t;
    // 憤怒的靈魂：紫柱跟著它自己的大紅圈（引擎 ring 顏色 140,80,200 的那個）
    for(const e of s.tele){
      if(e._g6||!e.big||e.r!==140)continue; e._g6=1;
      const ring=s.fx.find(f=>f.k==='ring'&&f.col&&f.col[0]===140&&f.col[1]===80&&f.x===e.x&&f.y===e.y);
      if(ring)FX.push({k:'pil',x:e.x,y:e.y,t0:e.t1-0.30,dur:0.95});
    }
    for(const m of s.mobs){
      if(!m||m.gone)continue;
      // 鉤爪之翼：普通攻擊／技能二出手那一刻放風刃
      if(m.kind==='clawwing'&&m.didHit&&m._g6w!==m.animT&&(m.skill==='attack'||m.skill==='skill1'||m.skill==='skill2')){
        m._g6w=m.animT;
        FX.push({k:'wind',x:m.x+m.face*70,y:m.y,h:92,t0:t,dur:0.42,face:m.face,v:620});
        if(m.skill==='skill2')FX.push({k:'wind',x:m.x+m.face*40,y:m.y+1,h:58,t0:t+0.08,dur:0.42,face:m.face,v:560});
      }
      // 報喪女妖：瞬移時在舊位置留 3 個殘影（沿路徑排開）
      if(m.kind==='tomb_banshee'){
        const b=s.boss,a=b&&b.atk;
        if(a&&a.k==='blink'&&a.done&&!a._g6&&lastBan){
          a._g6=1; const fx=lastBan.x,fy=lastBan.y;
          for(let i=0;i<3;i++){const u=i/3;FX.push({k:'aft',i,x:fx+(m.x-fx)*u,y:fy+(m.y-fy)*u,h:(m.hover||6),t0:t+i*0.05,dur:0.65,face:lastBan.face})}
        }
        lastBan={x:m.x,y:m.y,face:m.face};
      }
    }
    // 女妖魂彈：記錄軌跡（畫殘光用），不動命中
    for(const ar of s.arrows){
      if(!ar.banshee)continue;
      if(!ar._g6)ar._g6={x0:ar.x,ph:Math.random()*6.28,tr:[]};
      const g=ar._g6,d=Math.abs(ar.x-g.x0),off=Math.sin(d/62+g.ph)*14*Math.min(1,d/60);
      g.off=off; g.tr.unshift([ar.x,off]); if(g.tr.length>10)g.tr.length=10;
    }
    for(let i=FX.length-1;i>=0;i--)if(t>FX[i].t0+FX[i].dur+0.05)FX.splice(i,1);
  }

  function drawFx(ents,SX,shy){
    const t=S0.t;
    for(const f of FX){
      const age=t-f.t0; if(age<0||age>f.dur)continue;
      if(f.k==='pil'){
        const u=age/f.dur, i=Math.min(5,Math.floor(u*6));
        ents.push([f.y+2,()=>blit(G.pil[i],SX(f.x),f.y+shy,96,185,1)]);
      }else if(f.k==='wind'){
        const i=Math.floor(age*14)%4, x=f.x+f.face*f.v*age, a=age>f.dur-0.12?(f.dur-age)/0.12:1;
        ents.push([f.y+1,()=>blit(G.wind[i],SX(x),f.y-f.h+shy,48,32,f.face,a)]);
      }else if(f.k==='aft'){
        const a=0.55*(1-age/f.dur);
        ents.push([f.y-1,()=>blit(G.aft[f.i%3],SX(f.x),f.y-f.h+shy,128,223,f.face,a)]);
      }
    }
  }

  const om=window.m2Ents;
  window.m2Ents=function(ents,SX,shy){
    const r=om?om.apply(this,arguments):undefined;
    try{scan();drawFx(ents,SX,shy)}catch(e){if(!window.__g6err){window.__g6err=1;console.warn('g6',e)}}
    return r;
  };

  // 女妖魂彈：彎曲飛行＋拖尾殘光（畫面偏移 ±14px，判定線不變）
  const ob=window.spBolt;
  window.spBolt=function(ar,x,y){
    if(ar&&ar.banshee&&ar._g6&&ok(G.bolt[0])){
      const g=ar._g6, f=Math.floor(S0.t*12)%4, dir=ar.dir<0?-1:1;
      for(let k=g.tr.length-1;k>=3;k-=3){const p=g.tr[k];blit(G.bolt[(f+k)%4],x+(p[0]-ar.x),y+p[1],46,20,dir,0.35*(1-k/10))}
      blit(G.bolt[f],x,y+(g.off||0),46,20,dir);
      return true;
    }
    return ob?ob(ar,x,y):false;
  };
})();
