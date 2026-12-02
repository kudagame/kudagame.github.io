// 寵物日記：依當天紀錄自動寫成一頁（寵物的口吻）
'use strict';
window.Diary = (function () {
  let viewKey = null;
  const END = { cat: '喵', bear: '，嗯～', fox: '！' }; // 只用在最後一句
  function write(c, k) {
    const d = c.days[k]; if (!d || !c.pet) return null;
    const p = c.pet, sp = p.species, e = '。', nm = c.name;
    const L = []; const has = ty => d.log.filter(x => x.type === ty);
    const adopt = has('adopt')[0]; if (adopt) L.push(`今天${nm}選了我當夥伴，還幫我取名叫「${p.name}」。我會好好長大的${e}`);
    const okT = d.tasks.filter(t => t.status === 'ok');
    if (okT.length) L.push(`${nm}今天完成了${okT.map(t => '「' + t.title + '」').join('、')}，大人都說做得很好。我在旁邊看，覺得${nm}好認真${e}`);
    else if (d.tasks.some(t => t.status === 'done')) L.push(`${nm}把功課做完了，麵包放在籃子裡等大人看。等待也是一種期待${e}`);
    else if (!d.tasks.length) L.push(`今天沒有功課，我們慢慢過了一天${e}`);
    if (has('redo').length) L.push(`有一項大人說再改改。沒關係，改一改就會更好，我陪著${nm}${e}`);
    if (has('alldone').length) L.push(`而且今天的功課全部完成了！${nm}閃閃發亮${e}`);
    const bonus = has('bonus'); if (bonus.length) L.push(`大人還說「${bonus[bonus.length - 1].label}」，加碼送了好多麵包，我開心得轉了三圈${e}`);
    if (d.fed) L.push(`我吃了 ${d.fed} 個熱熱的麵包，${sp === 'bear' ? '如果再抹一點蜂蜜就更完美了' : sp === 'cat' ? '麵包軟軟的，好好吃' : '吃完我跳得比昨天還高'}${e}`);
    const sn = has('snack'); if (sn.length) L.push(`${nm}還用撿到的寶物做了「${sn[sn.length - 1].food}」給我吃${e}`);
    const grow = has('grow'); grow.forEach(g => L.push(g.to === 1 ? `今天我從蛋裡出來了！第一眼看到的就是${nm}${e}` : `今天我長大了，變成「${T.stages[g.to]}」！謝謝${nm}一直照顧我${e}`));
    if (d.touches > 0) L.push(`${nm}摸了我 ${d.touches} 次${has('fav').length ? '，還找到我最喜歡被摸的地方' : ''}${has('hug').length ? '，抱抱好溫暖' : ''}${e}`);
    if (d.games.length) {
      const best = d.games.reduce((a, b) => (b.kills > a.kills ? b : a));
      L.push(`我們玩了 ${d.games.length} 次大掃除，最多一次掃掉 ${best.kills} 個搗蛋鬼${best.clear ? '，還把大作業怪打跑了' : ''}${e}`);
      if (d.games.some(g => g.egg)) L.push(`在院子裡撿到一顆蛋！要好好保管${e}`);
    }
    const ans = d.answers || []; if (ans.length) L.push(`${nm}告訴我：${ans.map(a => '「' + a.a + '」').join('、')}。我都記住了${e}`);
    const deco = has('deco'); if (deco.length) L.push(`小屋裡多了${deco.map(x => (Pet.DECO.find(y => y.id === x.id) || {}).name).join('、')}，變得更溫馨了${e}`);
    has('golden').forEach(() => L.push('我還吃到一個金光閃閃的麵包！咬下去整個身體都暖起來了。'));
    has('meteor').forEach(() => L.push(`小屋上面有流星飛過去，我偷偷許願，希望${nm}每天都開開心心。`));
    has('hatchEgg').forEach(x => L.push(`家裡多了一個新夥伴「${x.name}」！${x.variant ? '牠的毛色好特別，閃閃發亮的！' : '我要當牠的好哥哥／好姊姊。'}`));
    has('nest').forEach(x => L.push(`${x.names.join('和')}一起住進蛋蛋屋，好期待會出現什麼樣的蛋。`));
    has('release').forEach(x => L.push(`${x.name}出發去大自然旅行了。牠說會寄明信片回來，我們一起等。`));
    has('postcard').forEach(x => L.push(`收到${x.from}寄來的明信片！牠在外面過得很開心。`));
    has('anniv').forEach(x => L.push(`今天是我們認識第 ${x.days} 天的紀念日！`));
    if (L.length <= 1 && !adopt) L.push('今天也是平平安安的一天。');
    const tail = sp === 'cat' ? '喵～' : sp === 'bear' ? '，嗯～' : '！';
    L.push(Pet.isNight() && k === Store.dayKey() ? `現在我要睡了，晚安，${nm}，明天見${tail}` : `明天也要一起加油喔${tail}`);
    return L;
  }
  function render() {
    const c = Store.child(); const root = document.getElementById('scr-diary'); if (!c) return;
    const keys = Object.keys(c.days).sort().reverse(); if (!keys.includes(Store.dayKey())) keys.unshift(Store.dayKey());
    if (!viewKey || !keys.includes(viewKey)) viewKey = keys[0];
    const lines = c.pet ? write(c, viewKey) || ['今天還沒有發生什麼事。'] : null;
    const [y, m, dd] = viewKey.split('-');
    root.innerHTML = `<div class="diary">
      <div class="dtabs">${keys.slice(0, 14).map(k => `<button class="chip ${k === viewKey ? 'on' : ''}" data-k="${k}">${+k.split('-')[1]}/${+k.split('-')[2]}</button>`).join('')}</div>
      <div class="paper">
        <div class="phead"><b>${+m} 月 ${+dd} 日</b>${c.pet ? `<span>${UI.esc(c.pet.name)} 的日記</span>` : ''}</div>
        ${lines ? lines.map(l => `<p>${UI.esc(l)}</p>`).join('') : '<p>先到「小屋」選一個夥伴，牠就會開始寫日記喔！</p>'}
        <div class="stamp">${c.pet ? (c.pet.species === 'cat' ? '🐾' : c.pet.species === 'bear' ? '🍯' : '🦊') : '📔'}</div>
      </div>
      <p class="muted small center">日記會依照當天做的事自動寫好；晚上再來看，會寫得更完整。</p></div>`;
    root.querySelectorAll('[data-k]').forEach(b => b.onclick = () => { viewKey = b.dataset.k; render() });
  }
  return { render, write };
})();
