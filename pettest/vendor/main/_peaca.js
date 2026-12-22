/* 貝卡古墳（主線第六關・1層）本地接入。正式測試包用。紅圈是引擎 UI。 */
'use strict';
(function(){
const PEACA_SHEETS = {"sheets":{"tomb_rat":{"id":"tomb_rat","name":"復活的古墳老鼠","face":"R","fw":104,"fh":80,"anchor":[52,74],"anims":{"idle":{"fps":8,"loop":true,"frames":[{"x":0,"y":0,"w":104,"h":80},{"x":104,"y":0,"w":104,"h":80},{"x":208,"y":0,"w":104,"h":80},{"x":312,"y":0,"w":104,"h":80}]},"walk":{"fps":10,"loop":true,"frames":[{"x":0,"y":80,"w":104,"h":80},{"x":104,"y":80,"w":104,"h":80},{"x":208,"y":80,"w":104,"h":80},{"x":312,"y":80,"w":104,"h":80}]},"attack":{"fps":12,"loop":false,"frames":[{"x":0,"y":160,"w":104,"h":80},{"x":104,"y":160,"w":104,"h":80},{"x":208,"y":160,"w":104,"h":80},{"x":312,"y":160,"w":104,"h":80},{"x":416,"y":160,"w":104,"h":80},{"x":520,"y":160,"w":104,"h":80}]},"hurt":{"fps":12,"loop":false,"frames":[{"x":0,"y":240,"w":104,"h":80},{"x":104,"y":240,"w":104,"h":80}]},"down":{"fps":8,"loop":false,"frames":[{"x":0,"y":320,"w":104,"h":80},{"x":104,"y":320,"w":104,"h":80},{"x":208,"y":320,"w":104,"h":80},{"x":312,"y":320,"w":104,"h":80}]}}},"tomb_bat":{"id":"tomb_bat","name":"復活的古墳蝙蝠","face":"R","fw":104,"fh":80,"anchor":[52,74],"anims":{"idle":{"fps":8,"loop":true,"frames":[{"x":0,"y":0,"w":104,"h":80},{"x":104,"y":0,"w":104,"h":80},{"x":208,"y":0,"w":104,"h":80},{"x":312,"y":0,"w":104,"h":80}]},"fly":{"fps":10,"loop":true,"frames":[{"x":0,"y":80,"w":104,"h":80},{"x":104,"y":80,"w":104,"h":80},{"x":208,"y":80,"w":104,"h":80},{"x":312,"y":80,"w":104,"h":80}]},"attack":{"fps":12,"loop":false,"frames":[{"x":0,"y":160,"w":104,"h":80},{"x":104,"y":160,"w":104,"h":80},{"x":208,"y":160,"w":104,"h":80},{"x":312,"y":160,"w":104,"h":80},{"x":416,"y":160,"w":104,"h":80},{"x":520,"y":160,"w":104,"h":80}]},"hurt":{"fps":12,"loop":false,"frames":[{"x":0,"y":240,"w":104,"h":80},{"x":104,"y":240,"w":104,"h":80}]},"down":{"fps":8,"loop":false,"frames":[{"x":0,"y":320,"w":104,"h":80},{"x":104,"y":320,"w":104,"h":80},{"x":208,"y":320,"w":104,"h":80},{"x":312,"y":320,"w":104,"h":80}]}}},"king_infantry":{"id":"forgotten_king_soldier","name":"被遺忘之王的步兵","face":"R","fw":104,"fh":96,"anchor":[44,90],"anims":{"idle":{"fps":8,"loop":true,"frames":[{"x":0,"y":0,"w":104,"h":96},{"x":104,"y":0,"w":104,"h":96},{"x":208,"y":0,"w":104,"h":96},{"x":312,"y":0,"w":104,"h":96}]},"walk":{"fps":10,"loop":true,"frames":[{"x":0,"y":96,"w":104,"h":96},{"x":104,"y":96,"w":104,"h":96},{"x":208,"y":96,"w":104,"h":96},{"x":312,"y":96,"w":104,"h":96}]},"attack":{"fps":12,"loop":false,"frames":[{"x":0,"y":192,"w":104,"h":96},{"x":104,"y":192,"w":104,"h":96},{"x":208,"y":192,"w":104,"h":96},{"x":312,"y":192,"w":104,"h":96},{"x":416,"y":192,"w":104,"h":96},{"x":520,"y":192,"w":104,"h":96}]},"hurt":{"fps":12,"loop":false,"frames":[{"x":0,"y":288,"w":104,"h":96},{"x":104,"y":288,"w":104,"h":96}]},"down":{"fps":8,"loop":false,"frames":[{"x":0,"y":384,"w":104,"h":96},{"x":104,"y":384,"w":104,"h":96},{"x":208,"y":384,"w":104,"h":96},{"x":312,"y":384,"w":104,"h":96}]}}},"king_archer":{"id":"forgotten_king_archer","name":"被遺忘之王的射擊兵","face":"R","fw":104,"fh":96,"anchor":[44,90],"anims":{"idle":{"fps":8,"loop":true,"frames":[{"x":0,"y":0,"w":104,"h":96},{"x":104,"y":0,"w":104,"h":96},{"x":208,"y":0,"w":104,"h":96},{"x":312,"y":0,"w":104,"h":96}]},"walk":{"fps":10,"loop":true,"frames":[{"x":0,"y":96,"w":104,"h":96},{"x":104,"y":96,"w":104,"h":96},{"x":208,"y":96,"w":104,"h":96},{"x":312,"y":96,"w":104,"h":96}]},"attack":{"fps":12,"loop":false,"frames":[{"x":0,"y":192,"w":104,"h":96},{"x":104,"y":192,"w":104,"h":96},{"x":208,"y":192,"w":104,"h":96},{"x":312,"y":192,"w":104,"h":96},{"x":416,"y":192,"w":104,"h":96},{"x":520,"y":192,"w":104,"h":96}]},"hurt":{"fps":12,"loop":false,"frames":[{"x":0,"y":288,"w":104,"h":96},{"x":104,"y":288,"w":104,"h":96}]},"down":{"fps":8,"loop":false,"frames":[{"x":0,"y":384,"w":104,"h":96},{"x":104,"y":384,"w":104,"h":96},{"x":208,"y":384,"w":104,"h":96},{"x":312,"y":384,"w":104,"h":96}]}},"projectile":{"sprite":"arrow.png","canvas":[34,7],"anchor":[1,4],"releaseFrame":3,"releaseAnim":"attack","spawn":[11,-28],"speed":820,"face":"R","note":"spawn is a pixel offset from the character anchor, right-facing; +x is facing direction, +y is down (canvas). world x = mob.x + spawn[0]*face; height above foot = -spawn[1]. speed is px/s, matching existing enemy arrows in game.js (820). Draw arrow.png so its anchor (the nock, left end) sits on the spawn point. On attack frames >= releaseFrame the nocked arrow has been removed from the bow. Hero archer uses arShoot({x,y,vx,life}); this block is the data that hook needs."}},"king_supply":{"id":"forgotten_king_supplier","name":"被遺忘之王的補給兵","face":"R","fw":104,"fh":96,"anchor":[52,90],"anims":{"idle":{"fps":8,"loop":true,"frames":[{"x":0,"y":0,"w":104,"h":96},{"x":104,"y":0,"w":104,"h":96},{"x":208,"y":0,"w":104,"h":96},{"x":312,"y":0,"w":104,"h":96}]},"walk":{"fps":10,"loop":true,"frames":[{"x":0,"y":96,"w":104,"h":96},{"x":104,"y":96,"w":104,"h":96},{"x":208,"y":96,"w":104,"h":96},{"x":312,"y":96,"w":104,"h":96}]},"attack":{"fps":12,"loop":false,"frames":[{"x":0,"y":192,"w":104,"h":96},{"x":104,"y":192,"w":104,"h":96},{"x":208,"y":192,"w":104,"h":96},{"x":312,"y":192,"w":104,"h":96},{"x":416,"y":192,"w":104,"h":96},{"x":520,"y":192,"w":104,"h":96}]},"hurt":{"fps":12,"loop":false,"frames":[{"x":0,"y":288,"w":104,"h":96},{"x":104,"y":288,"w":104,"h":96}]},"down":{"fps":8,"loop":false,"frames":[{"x":0,"y":384,"w":104,"h":96},{"x":104,"y":384,"w":104,"h":96},{"x":208,"y":384,"w":104,"h":96},{"x":312,"y":384,"w":104,"h":96}]}}},"tomb_mimic":{"id":"tomb_chest","name":"古墳寶箱怪","face":"R","fw":128,"fh":96,"anchor":[56,90],"anims":{"idle":{"fps":8,"loop":true,"frames":[{"x":0,"y":0,"w":128,"h":96},{"x":128,"y":0,"w":128,"h":96},{"x":256,"y":0,"w":128,"h":96},{"x":384,"y":0,"w":128,"h":96}]},"walk":{"fps":10,"loop":true,"frames":[{"x":0,"y":96,"w":128,"h":96},{"x":128,"y":96,"w":128,"h":96},{"x":256,"y":96,"w":128,"h":96},{"x":384,"y":96,"w":128,"h":96}]},"attack":{"fps":12,"loop":false,"frames":[{"x":0,"y":192,"w":128,"h":96},{"x":128,"y":192,"w":128,"h":96},{"x":256,"y":192,"w":128,"h":96},{"x":384,"y":192,"w":128,"h":96},{"x":512,"y":192,"w":128,"h":96},{"x":640,"y":192,"w":128,"h":96}]},"hurt":{"fps":12,"loop":false,"frames":[{"x":0,"y":288,"w":128,"h":96},{"x":128,"y":288,"w":128,"h":96}]},"down":{"fps":8,"loop":false,"frames":[{"x":0,"y":384,"w":128,"h":96},{"x":128,"y":384,"w":128,"h":96},{"x":256,"y":384,"w":128,"h":96},{"x":384,"y":384,"w":128,"h":96}]}}},"ghost":{"id":"tomb_ghost","name":"鬼魂","face":"R","fw":104,"fh":104,"anchor":[56,98],"anims":{"idle":{"fps":8,"loop":true,"frames":[{"x":0,"y":0,"w":104,"h":104},{"x":104,"y":0,"w":104,"h":104},{"x":208,"y":0,"w":104,"h":104},{"x":312,"y":0,"w":104,"h":104}]},"walk":{"fps":10,"loop":true,"frames":[{"x":0,"y":104,"w":104,"h":104},{"x":104,"y":104,"w":104,"h":104},{"x":208,"y":104,"w":104,"h":104},{"x":312,"y":104,"w":104,"h":104}]},"attack":{"fps":12,"loop":false,"frames":[{"x":0,"y":208,"w":104,"h":104},{"x":104,"y":208,"w":104,"h":104},{"x":208,"y":208,"w":104,"h":104},{"x":312,"y":208,"w":104,"h":104},{"x":416,"y":208,"w":104,"h":104},{"x":520,"y":208,"w":104,"h":104}]},"hurt":{"fps":12,"loop":false,"frames":[{"x":0,"y":312,"w":104,"h":104},{"x":104,"y":312,"w":104,"h":104}]},"down":{"fps":8,"loop":false,"frames":[{"x":0,"y":416,"w":104,"h":104},{"x":104,"y":416,"w":104,"h":104},{"x":208,"y":416,"w":104,"h":104},{"x":312,"y":416,"w":104,"h":104}]}}},"ghost_chaser":{"id":"tomb_ghost_chaser","name":"鬼魂追擊者","face":"R","fw":184,"fh":128,"anchor":[96,122],"anims":{"idle":{"fps":8,"loop":true,"frames":[{"x":0,"y":0,"w":184,"h":128},{"x":184,"y":0,"w":184,"h":128},{"x":368,"y":0,"w":184,"h":128},{"x":552,"y":0,"w":184,"h":128}]},"walk":{"fps":10,"loop":true,"frames":[{"x":0,"y":128,"w":184,"h":128},{"x":184,"y":128,"w":184,"h":128},{"x":368,"y":128,"w":184,"h":128},{"x":552,"y":128,"w":184,"h":128}]},"attack":{"fps":12,"loop":false,"frames":[{"x":0,"y":256,"w":184,"h":128},{"x":184,"y":256,"w":184,"h":128},{"x":368,"y":256,"w":184,"h":128},{"x":552,"y":256,"w":184,"h":128},{"x":736,"y":256,"w":184,"h":128},{"x":920,"y":256,"w":184,"h":128}]},"hurt":{"fps":12,"loop":false,"frames":[{"x":0,"y":384,"w":184,"h":128},{"x":184,"y":384,"w":184,"h":128}]},"down":{"fps":8,"loop":false,"frames":[{"x":0,"y":512,"w":184,"h":128},{"x":184,"y":512,"w":184,"h":128},{"x":368,"y":512,"w":184,"h":128},{"x":552,"y":512,"w":184,"h":128}]}}},"ghoul":{"id":"tomb_walker","name":"行屍","face":"R","fw":104,"fh":96,"anchor":[52,90],"anims":{"idle":{"fps":8,"loop":true,"frames":[{"x":0,"y":0,"w":104,"h":96},{"x":104,"y":0,"w":104,"h":96},{"x":208,"y":0,"w":104,"h":96},{"x":312,"y":0,"w":104,"h":96}]},"walk":{"fps":10,"loop":true,"frames":[{"x":0,"y":96,"w":104,"h":96},{"x":104,"y":96,"w":104,"h":96},{"x":208,"y":96,"w":104,"h":96},{"x":312,"y":96,"w":104,"h":96}]},"attack":{"fps":12,"loop":false,"frames":[{"x":0,"y":192,"w":104,"h":96},{"x":104,"y":192,"w":104,"h":96},{"x":208,"y":192,"w":104,"h":96},{"x":312,"y":192,"w":104,"h":96},{"x":416,"y":192,"w":104,"h":96},{"x":520,"y":192,"w":104,"h":96}]},"hurt":{"fps":12,"loop":false,"frames":[{"x":0,"y":288,"w":104,"h":96},{"x":104,"y":288,"w":104,"h":96}]},"down":{"fps":8,"loop":false,"frames":[{"x":0,"y":384,"w":104,"h":96},{"x":104,"y":384,"w":104,"h":96},{"x":208,"y":384,"w":104,"h":96},{"x":312,"y":384,"w":104,"h":96}]}}},"clawwing":{"id":"hook_wing","name":"鉤爪之翼","face":"R","fw":224,"fh":224,"anchor":[109,215],"anims":{"idle":{"fps":8,"loop":true,"frames":[{"x":0,"y":0,"w":224,"h":224},{"x":224,"y":0,"w":224,"h":224},{"x":448,"y":0,"w":224,"h":224},{"x":672,"y":0,"w":224,"h":224}]},"walk":{"fps":10,"loop":true,"frames":[{"x":0,"y":224,"w":224,"h":224},{"x":224,"y":224,"w":224,"h":224},{"x":448,"y":224,"w":224,"h":224},{"x":672,"y":224,"w":224,"h":224}]},"attack":{"fps":12,"loop":false,"frames":[{"x":0,"y":448,"w":224,"h":224},{"x":224,"y":448,"w":224,"h":224},{"x":448,"y":448,"w":224,"h":224},{"x":672,"y":448,"w":224,"h":224},{"x":896,"y":448,"w":224,"h":224},{"x":1120,"y":448,"w":224,"h":224}]},"hurt":{"fps":12,"loop":false,"frames":[{"x":0,"y":672,"w":224,"h":224},{"x":224,"y":672,"w":224,"h":224}]},"down":{"fps":8,"loop":false,"frames":[{"x":0,"y":896,"w":224,"h":224},{"x":224,"y":896,"w":224,"h":224},{"x":448,"y":896,"w":224,"h":224},{"x":672,"y":896,"w":224,"h":224}]},"entrance":{"fps":8,"loop":false,"frames":[{"x":0,"y":1120,"w":224,"h":224},{"x":224,"y":1120,"w":224,"h":224},{"x":448,"y":1120,"w":224,"h":224},{"x":672,"y":1120,"w":224,"h":224}]},"skill1":{"fps":12,"loop":false,"frames":[{"x":0,"y":1344,"w":224,"h":224},{"x":224,"y":1344,"w":224,"h":224},{"x":448,"y":1344,"w":224,"h":224},{"x":672,"y":1344,"w":224,"h":224},{"x":896,"y":1344,"w":224,"h":224},{"x":1120,"y":1344,"w":224,"h":224}]},"skill2":{"fps":12,"loop":false,"frames":[{"x":0,"y":1568,"w":224,"h":224},{"x":224,"y":1568,"w":224,"h":224},{"x":448,"y":1568,"w":224,"h":224},{"x":672,"y":1568,"w":224,"h":224},{"x":896,"y":1568,"w":224,"h":224},{"x":1120,"y":1568,"w":224,"h":224}]}},"projectile":{"status":"not extracted","note":"俯衝風刃：角色圖裡沒有可分離的風刃精靈，只有爪邊淡刮痕。未抽取。光刃／風刃須由特效層另做，或請 GPT 另交獨立精靈。"}},"metalogre":{"id":"metal_ogre","name":"復活的金屬食人魔","face":"R","fw":224,"fh":224,"anchor":[112,209],"anims":{"idle":{"fps":8,"loop":true,"frames":[{"x":0,"y":0,"w":224,"h":224},{"x":224,"y":0,"w":224,"h":224},{"x":448,"y":0,"w":224,"h":224},{"x":672,"y":0,"w":224,"h":224}]},"walk":{"fps":10,"loop":true,"frames":[{"x":0,"y":224,"w":224,"h":224},{"x":224,"y":224,"w":224,"h":224},{"x":448,"y":224,"w":224,"h":224},{"x":672,"y":224,"w":224,"h":224}]},"attack":{"fps":12,"loop":false,"frames":[{"x":0,"y":448,"w":224,"h":224},{"x":224,"y":448,"w":224,"h":224},{"x":448,"y":448,"w":224,"h":224},{"x":672,"y":448,"w":224,"h":224},{"x":896,"y":448,"w":224,"h":224},{"x":1120,"y":448,"w":224,"h":224}]},"hurt":{"fps":12,"loop":false,"frames":[{"x":0,"y":672,"w":224,"h":224},{"x":224,"y":672,"w":224,"h":224}]},"down":{"fps":8,"loop":false,"frames":[{"x":448,"y":672,"w":224,"h":224},{"x":672,"y":672,"w":224,"h":224},{"x":896,"y":672,"w":224,"h":224},{"x":1120,"y":672,"w":224,"h":224}]},"entrance":{"fps":8,"loop":false,"frames":[{"x":0,"y":896,"w":224,"h":224},{"x":224,"y":896,"w":224,"h":224},{"x":448,"y":896,"w":224,"h":224},{"x":672,"y":896,"w":224,"h":224}]},"skill1_重踏":{"fps":12,"loop":false,"frames":[{"x":0,"y":1120,"w":224,"h":224},{"x":224,"y":1120,"w":224,"h":224},{"x":448,"y":1120,"w":224,"h":224},{"x":672,"y":1120,"w":224,"h":224},{"x":896,"y":1120,"w":224,"h":224},{"x":1120,"y":1120,"w":224,"h":224}]},"skill2_長臂橫掃":{"fps":12,"loop":false,"frames":[{"x":0,"y":1344,"w":224,"h":224},{"x":224,"y":1344,"w":224,"h":224},{"x":448,"y":1344,"w":224,"h":224},{"x":672,"y":1344,"w":224,"h":224},{"x":896,"y":1344,"w":224,"h":224},{"x":1120,"y":1344,"w":224,"h":224}]}},"fx":{"entrance":[{"file":"fx/entrance_00.png","x":20,"y":110,"w":181,"h":98,"from_v1":"entrance_00","treatment":"translate_dy-9"},{"file":"fx/entrance_01.png","x":14,"y":129,"w":180,"h":82,"from_v1":"entrance_01","treatment":"translate_dy-9"},{"file":"fx/entrance_02.png","x":11,"y":130,"w":173,"h":80,"from_v1":"entrance_03","treatment":"translate_dy-9"},null],"skill1_重踏":[null,null,null,null,{"file":"fx/skill1_04.png","x":25,"y":161,"w":180,"h":45,"from_v1":"skill1_重踏_03","treatment":"translate_dy-9"},{"file":"fx/skill1_05.png","x":18,"y":161,"w":191,"h":54,"from_v1":"skill1_重踏_04","treatment":"translate_dy-9"}],"skill2_長臂橫掃":[null,null,{"file":"fx/skill2_02.png","x":158,"y":120,"w":48,"h":70,"from_v1":"skill2_長臂橫掃_02","treatment":"translate_dy-9"},{"file":"fx/skill2_03.png","x":23,"y":98,"w":179,"h":113,"from_v1":"skill2_長臂橫掃_03","treatment":"translate_dy-9"},{"file":"fx/skill2_04.png","x":4,"y":109,"w":191,"h":101,"from_v1":"skill2_長臂橫掃_04","treatment":"translate_dy-9 + 50pct_checker_fade of tail sprite"},null]}},"demilich":{"id":"demi_lich","name":"半巫妖","face":"R","fw":256,"fh":256,"anchor":[118,214],"anims":{"idle":{"fps":8,"loop":true,"frames":[{"x":0,"y":0,"w":256,"h":256},{"x":256,"y":0,"w":256,"h":256},{"x":512,"y":0,"w":256,"h":256},{"x":768,"y":0,"w":256,"h":256}]},"walk":{"fps":10,"loop":true,"frames":[{"x":0,"y":256,"w":256,"h":256},{"x":256,"y":256,"w":256,"h":256},{"x":512,"y":256,"w":256,"h":256},{"x":768,"y":256,"w":256,"h":256}]},"attack":{"fps":12,"loop":false,"frames":[{"x":0,"y":512,"w":256,"h":256},{"x":256,"y":512,"w":256,"h":256},{"x":512,"y":512,"w":256,"h":256},{"x":768,"y":512,"w":256,"h":256},{"x":1024,"y":512,"w":256,"h":256},{"x":1280,"y":512,"w":256,"h":256}]},"hurt":{"fps":12,"loop":false,"frames":[{"x":0,"y":768,"w":256,"h":256},{"x":256,"y":768,"w":256,"h":256}]},"down":{"fps":8,"loop":false,"frames":[{"x":0,"y":1024,"w":256,"h":256},{"x":256,"y":1024,"w":256,"h":256},{"x":512,"y":1024,"w":256,"h":256},{"x":768,"y":1024,"w":256,"h":256}]},"entrance":{"fps":8,"loop":false,"frames":[{"x":0,"y":1280,"w":256,"h":256},{"x":256,"y":1280,"w":256,"h":256},{"x":512,"y":1280,"w":256,"h":256},{"x":768,"y":1280,"w":256,"h":256}]},"skill1":{"fps":12,"loop":false,"frames":[{"x":0,"y":1536,"w":256,"h":256},{"x":256,"y":1536,"w":256,"h":256},{"x":512,"y":1536,"w":256,"h":256},{"x":768,"y":1536,"w":256,"h":256},{"x":1024,"y":1536,"w":256,"h":256},{"x":1280,"y":1536,"w":256,"h":256}]},"skill2":{"fps":12,"loop":false,"frames":[{"x":0,"y":1792,"w":256,"h":256},{"x":256,"y":1792,"w":256,"h":256},{"x":512,"y":1792,"w":256,"h":256},{"x":768,"y":1792,"w":256,"h":256},{"x":1024,"y":1792,"w":256,"h":256},{"x":1280,"y":1792,"w":256,"h":256}]}},"projectile":{"status":"not extracted","note":"紫光柱：角色圖只有杖邊幾顆紫星，沒有光柱本體，未抽取。光柱須由特效層另做。召喚行屍：六格與紫光柱逐像素相同，沒有行屍出現，未抽取召喚物。"}}},"ogre_fx":["entrance_00.png","entrance_01.png","entrance_02.png","skill1_04.png","skill1_05.png","skill2_02.png","skill2_03.png","skill2_04.png"]};
const PEACA_STAGES = {peaca1:2560,peaca2:2560,peaca3:2560,peacab:1280};
const isPeaca = n => !!PEACA_STAGES[n|| (S0&&S0.stage)];
const FLOAT = {tomb_bat:7, ghost:6, ghost_chaser:7, clawwing:7};
const MELEE = {tomb_rat:1, tomb_bat:1, king_infantry:1, king_supply:1, tomb_mimic:1, ghost:1, ghost_chaser:1, ghoul:1};
const MINI = {clawwing:1, metalogre:1};
// T-109：中王體型放大（原本和玩家差不多高），腳底錨點不動
const MINI_SC = {clawwing:1.45, metalogre:1.55};
const MINI_NAME = {clawwing:'鉤爪之翼', metalogre:'復活的金屬食人魔'};
const miniSc = kind => MINI_SC[kind] || 1;
window.__miniSc = Object.assign(window.__miniSc||{}, MINI_SC);
// T-115：貝卡遺跡（第六～八關）一般小怪體型校準，對齊第一～五關小怪與主角身高；以腳底錨點為中心放大
const REG_SC = {tomb_rat:1.4, tomb_bat:1.35, king_infantry:1.7, king_archer:1.45, king_supply:1.45, tomb_mimic:1.3, ghost:1.2, ghoul:1.35};
const regSc = kind => REG_SC[kind] || 1;
window.__regSc = Object.assign(window.__regSc||{}, REG_SC);
const HP = {
  tomb_rat:14000, tomb_bat:14000, king_infantry:28000, king_supply:26000,
  king_archer:34000, ghost:22000, ghost_chaser:42000, tomb_mimic:30000, ghoul:20000,
  clawwing:1050000, metalogre:1250000, demilich:2400000
};
const DMG = {
  tomb_rat:[360,400,440], tomb_bat:[340,380,420], king_infantry:[500,540,580],
  king_supply:[460,500,540], king_archer:[380,410,450], ghost:[420,460,500],
  ghost_chaser:[620,680,740], tomb_mimic:[520,580,640], ghoul:[400,440,480],
  clawwing:[900,1000,1100], metalogre:[1100,1250,1400], demilich:[800,950,1100]
};
const TRASH = {
  peaca1:[['tomb_rat',3],['tomb_bat',2],['king_infantry',2],['ghost',1]],
  peaca2:[['tomb_mimic',1],['king_supply',2],['king_archer',1],['ghost',1]],
  peaca3:[['ghost',2],['king_infantry',1],['tomb_mimic',1],['king_supply',1]],
  peacab:[['ghoul',1]]
};

function pickTrash(stage){
  const pool = TRASH[stage] || TRASH.peaca1;
  const flat = [];
  for (const [k,n] of pool) for (let i=0;i<n;i++) flat.push(k);
  return flat[Math.floor(Math.random()*flat.length)];
}
function sheetOf(kind){ return (PEACA_SHEETS.sheets||PEACA_SHEETS)[kind]; }
function animOf(kind, name){
  const sh = sheetOf(kind); if (!sh) return null;
  return sh.anims[name] || sh.anims.idle || null;
}
function hitIndex(anim){
  if (!anim) return 0;
  if (anim.hit != null) return anim.hit|0;
  if (anim.releaseFrame != null) return anim.releaseFrame|0;
  if (anim.hit_frames && anim.hit_frames.length) return anim.hit_frames[0]|0;
  const n = (anim.frames||[]).length;
  return Math.max(0, Math.floor(n * 0.55)); // 6 格時為第 3 格（0-based）
}
function animDur(anim){
  if (!anim) return 0.5;
  const n = (anim.frames||[]).length, fps = anim.fps||12;
  return Math.max(0.2, n / fps);
}

// ---------- tables ----------
function installTables(){
  if (typeof STAGES !== 'undefined'){
    STAGES.peaca1 = {img:'peaca1', ww:2560, name:'貝卡古墳・石階墓道', layers:1};
    STAGES.peaca2 = {img:'peaca2', ww:2560, name:'貝卡古墳・庫房石板', layers:1};
    STAGES.peaca3 = {img:'peaca3', ww:2560, name:'貝卡古墳・噴泉庭', layers:1};
    STAGES.peacab = {img:'peacab', ww:1280, name:'貝卡古墳・半巫妖祭壇', layers:1};
  }
  if (typeof ENDT !== 'undefined'){
    ENDT.peaca1 = 'peaca2'; ENDT.peaca2 = 'peaca3'; ENDT.peaca3 = 'peacab';
  }
  if (typeof MOBHP !== 'undefined'){
    for (const k in HP) MOBHP[k] = HP[k];
  }
  if (typeof WAVESET !== 'undefined'){
    WAVESET.peaca1 = [
      {trig:0, lock:[0,0], spawn:[['tomb_rat',1],['tomb_rat',1],['tomb_rat',-1],['tomb_bat',1],['tomb_bat',-1]], extra:0},
      {trig:1100, lock:[740,740], spawn:[['king_infantry',1],['king_infantry',-1],['king_archer',1],['king_archer',-1],['ghost',1],['ghost',-1]], extra:1},
      {trig:1900, lock:[-1,-1], spawn:[['clawwing',-1]], extra:0}
    ];
    WAVESET.peaca2 = [
      {trig:0, lock:[0,0], spawn:[['tomb_mimic',1],['tomb_mimic',-1],['king_supply',1],['king_supply',-1],['king_supply',1]], extra:1},
      {trig:1100, lock:[740,740], spawn:[['king_archer',1],['king_archer',-1],['ghost_chaser',1],['ghost',1],['ghost',-1]], extra:1},
      {trig:1900, lock:[-1,-1], spawn:[['metalogre',-1]], extra:0}
    ];
    WAVESET.peaca3 = [
      {trig:0, lock:[0,0], spawn:[['ghost',1],['ghost',-1],['king_archer',1],['tomb_mimic',-1]], extra:1},
      {trig:1100, lock:[-1,-1], spawn:[['ghost_chaser',1],['king_infantry',1],['king_infantry',-1],['king_supply',1],['king_supply',-1]], extra:2}
    ];
    WAVESET.peacab = [];
  }
  if (typeof YBAND !== 'undefined'){
    YBAND.peaca1 = YBAND.peaca2 = YBAND.peaca3 = YBAND.peacab = [480, 640];
  }
  if (typeof MUSIC !== 'undefined'){
    MUSIC.peaca1 = MUSIC.peaca2 = MUSIC.peaca3 = 'm_b4';
    MUSIC.peacab = 'm_b4';
  }
}

function wrapAssets(){
  if (typeof m2Assets !== 'function') return;
  const old = m2Assets;
  window.m2Assets = function(){
    const L = old();
    const segs = ['peaca1','peaca2','peaca3','peacab'];
    const parts = ['',' _sky','_far','_mid','_ground','_fg'];
    // names without space
    for (const s of segs){
      L.push(s, s+'_sky', s+'_far', s+'_mid', s+'_ground', s+'_fg');
    }
    for (const k of Object.keys(HP)) L.push('peaca_'+k);
    L.push('peaca_king_archer_arrow');
    const fx = (PEACA_SHEETS.ogre_fx||[]);
    for (const f of fx) L.push('peaca_ogre_fx_'+f.replace(/\.png$/,''));
    return L;
  };
}

function wrapOnStage(){
  if (typeof m2OnStage !== 'function') return;
  const old = m2OnStage;
  window.m2OnStage = function(n){
    old(n);
    if (!isPeaca(n)) return;
    const s = S0, P = s.P;
    P.y = clamp(P.y, YMIN, YMAX);
    if (n==='peaca1'){ card(STAGES.peaca1.name,'PEACA TOMB',1.8); setTimeout0(1.0,()=>sub('','封了很久的古墳……把不該醒的人請回墳裡。',2.8)); }
    if (n==='peaca2'){ card(STAGES.peaca2.name,'PEACA TOMB B2',1.6); setTimeout0(0.8,()=>sub('','庫房石板廳裡有東西在動。',2.4)); }
    if (n==='peaca3'){ card(STAGES.peaca3.name,'PEACA TOMB B3',1.6); setTimeout0(0.8,()=>sub('','噴泉庭的另一頭，祭壇的燈亮了。',2.4)); }
    if (n==='peacab'){ setupPeacaBoss(); }
  };
}

function wrapSetStage(){
  if (typeof setStage !== 'function') return;
  const old = setStage;
  window.setStage = function(n, opt){
    old(n, opt||{});
    if(S0) S0.miniBeaten=null;
    if (n==='peacab' && !(S0.boss && S0.boss.peaca)) setupPeacaBoss();
  };
}

function wrapSpawn(){
  if (typeof spawnMob !== 'function') return;
  const old = spawnMob;
  window.spawnMob = function(kind, side){
    if (S0 && isPeaca(S0.stage) && (kind==='sword'||kind==='bow')) kind = pickTrash(S0.stage);
    const m = old(kind, side);
    if (m && HP[kind]) decorateMob(m);
    return m;
  };
}

function decorateMob(m){
  const kind = m.kind, sh = sheetOf(kind);
  const str = true; // 本關略強於第一關雜兵（對齊第五關再略上）
  m.str = 1;
  const base = HP[kind]||26000;
  m.hp = m.hpmax = Math.round(base * (typeof DIF==='function'?DIF().hp:1));
  m.peaca = 1;
  m.anim = MINI[kind] || kind==='demilich' ? 'entrance' : (kind==='tomb_mimic' ? 'idle' : 'idle');
  m.animT = S0?S0.t:0;
  m.frm = 0;
  m.didHit = 0;
  m.awake = kind!=='tomb_mimic';
  m.hover = FLOAT[kind]||0;
  m.r = MINI[kind] ? Math.round(90*miniSc(kind)) : (kind==='demilich'?80:0);
  m.enter = !MINI[kind] && kind!=='demilich' ? m.enter : false;
  if (MINI[kind]){
    m.anim = 'entrance';
    m.animT = S0.t;
    m.cd = 1.2;
    const a = animOf(kind,'entrance');
    m.enterUntil = S0.t + animDur(a);
    if (kind==='clawwing') setTimeout0(0.3,()=>sub('鉤爪之翼','撕裂之風——！',2.2));
    if (kind==='metalogre') setTimeout0(0.3,()=>sub('復活的金屬食人魔','……石板在震。',2.2));
    miniBossEnter(m);
  }
  if (sh) m.face = m.want || m.face;
  return m;
}

function wrapMob(){
  if (typeof mob !== 'function') return;
  const old = mob;
  window.mob = function(kind,x,y){
    const m = old(kind,x,y);
    if (HP[kind]) decorateMob(m);
    return m;
  };
}

// ---------- draw layers ----------
function blitLayer(img, dx, dy){
  if (!img || !img.width) return;
  try { X.drawImage(img, dx, dy); } catch(e){}
}
function blitLayerCrop(img, sx, sy, sw, sh, dx, dy, dw, dh){
  if (!img || !img.width) return;
  try { X.drawImage(img, sx, sy, sw, sh, dx, dy, dw, dh); } catch(e){}
}
function peacaDrawBG(cx0, shy){
  const s=S0, n=s.stage, ww=PEACA_STAGES[n];
  if (!ww) return false;
  const sky=IMG[n+'_sky'], far=IMG[n+'_far'], mid=IMG[n+'_mid'], ground=IMG[n+'_ground'];
  const Wd=W, Hd=H;
  X.fillStyle='#000'; X.fillRect(0,0,Wd,Hd);
  const sx = Math.floor(cx0 * 0.20);
  const fx = Math.floor(cx0 * 0.40);
  const tile = (im, off)=>{
    if (!im||!im.width) return;
    const tw=im.width, th=im.height;
    let x = - (off % tw);
    if (x>0) x-=tw;
    while (x < Wd){
      X.drawImage(im, 0, 0, tw, th, x, shy, tw, th);
      x += tw;
    }
  };
  tile(sky, sx);
  tile(far, fx);
  if (mid && mid.width) X.drawImage(mid, cx0, 0, Wd, Hd, 0, shy, Wd, Hd);
  if (ground && ground.width) X.drawImage(ground, cx0, 0, Wd, Math.min(320, ground.height), 0, 400+shy, Wd, Math.min(320, ground.height));
  return true;
}
function peacaDrawFG(cx0, shy){
  const s=S0, n=s.stage, fg=IMG[n+'_fg'];
  if (!fg || !fg.width) return;
  X.drawImage(fg, cx0, 0, W, H, 0, shy, W, H);
}

function wrapDrawWorld(){
  if (typeof drawWorld !== 'function') return;
  const old = drawWorld;
  window.drawWorld = function(){
    const s=S0;
    let patched=false;
    const orig = X.drawImage;
    if (s && isPeaca(s.stage)){
      X.drawImage = function(){
        if (!patched && arguments[0] === IMG[STAGES[s.stage].img]){
          patched = true;
          const [shx,shy]=shakeOff(s.t);
          const cx0=clamp(Math.round(s.cam)+shx,0,CAMMAX);
          peacaDrawBG(cx0, shy);
          return;
        }
        return orig.apply(this, arguments);
      };
    }
    let ret;
    try { ret = old(); }
    finally { X.drawImage = orig; }
    if (s && isPeaca(s.stage) && ret) peacaDrawFG(ret[0], ret[1]);
    return ret;
  };
}

// ---------- sprite blit ----------
function peacaFrame(kind, animName, t0, looping){
  const anim = animOf(kind, animName);
  if (!anim) return {anim:null, i:0, t:0};
  const n = anim.frames.length, fps = anim.fps||8;
  const elapsed = Math.max(0, (S0.t - t0));
  let i;
  if (anim.loop || looping) i = Math.floor(elapsed * fps) % n;
  else i = Math.min(n-1, Math.floor(elapsed * fps));
  return {anim, i, t:elapsed, n, fps};
}

function drawSheet(kind, animName, t0, sx, sy, face, opt){
  opt = opt||{};
  const sh = sheetOf(kind); if (!sh) return false;
  const ev = peacaFrame(kind, animName, t0, opt.loop);
  const anim = ev.anim; if (!anim) return false;
  const fr = anim.frames[ev.i];
  const im = IMG['peaca_'+kind]; if (!im||!im.width) return false;
  const ax = sh.anchor[0], ay = sh.anchor[1];
  const hover = (opt.hover!=null?opt.hover:(FLOAT[kind]||0));
  const flip = (face||1) < 0;
  // sheet faces right (face:'R'). game face 1 = right.
  const dw = fr.w, dh = fr.h;
  X.save();
  if (opt.alpha!=null) X.globalAlpha = opt.alpha;
  if (opt.flash) { X.filter = 'brightness(1.8)'; }
  const dx = Math.round(sx), dy = Math.round(sy - hover);
  const sc = miniSc(kind) * regSc(kind);
  if (flip || sc!==1){
    X.translate(dx, dy); X.scale(flip?-sc:sc, sc);
    X.drawImage(im, fr.x, fr.y, fr.w, fr.h, -ax, -ay, dw, dh);
  } else {
    X.drawImage(im, fr.x, fr.y, fr.w, fr.h, dx - ax, dy - ay, dw, dh);
  }
  X.restore();
  // ogre fx
  if (kind==='metalogre') blitOgreFx(animName, ev.i, dx, dy, face, hover, sh, opt.alpha);
  return ev;
}

function blitOgreFx(animName, fi, dx, dy, face, hover, sh, alpha){
  // fx files named after frame keys in sheet.fx
  const fx = sheetOf('metalogre') && sheetOf('metalogre');
  const pack = (PEACA_SHEETS.sheets||PEACA_SHEETS).metalogre;
  const list = pack && pack.fx && pack.fx[animName];
  if (!list) return;
  const rec = list[fi]; if (!rec || !rec.file) return;
  const name = 'peaca_ogre_fx_'+String(rec.file).replace(/^fx\//,'').replace(/\.png$/,'');
  const im = IMG[name]; if (!im||!im.width) return;
  const ax = sh.anchor[0], ay = sh.anchor[1];
  const ox = rec.x||0, oy = rec.y||0;
  X.save();
  if (alpha!=null) X.globalAlpha = alpha;
  const flip = (face||1)<0;
  const px = dx, py = dy - hover;
  const sc = miniSc('metalogre');
  if (flip || sc!==1){
    X.translate(px,py); X.scale(flip?-sc:sc, sc);
    X.drawImage(im, -ax + ox, -ay + oy, im.width*1, im.height*1);
  } else {
    X.drawImage(im, px - ax + ox, py - ay + oy);
  }
  X.restore();
}

window.peacaDraw = function(m, ents, SX, shy, t){
  if (!m || !HP[m.kind] || m.gone) return false;
  if (m.kind==='demilich' && S0.boss && S0.boss.peaca){
    ents.push([m.y, ()=>drawPeacaBoss(m, SX(m.x), m.y+shy)]);
    shadowE(SX(m.x), m.y+shy, 84);
    return true;
  }
  ents.push([m.y, ()=>drawPeacaMob(m, SX(m.x), m.y+shy, t)]);
  shadowE(SX(m.x), m.y+shy, MINI[m.kind]?Math.round(64*miniSc(m.kind)):Math.round(36*regSc(m.kind)), m.h||0);
  return true;
};

function currentAnim(m){
  const kind=m.kind;
  if (m.dying || m.state==='down') return 'down';
  if (m.hurtUntil && S0.t < m.hurtUntil && !m.wind) return 'hurt';
  if (m.anim && m.anim!=='idle' && m.anim!=='walk' && m.anim!=='fly') return m.anim;
  if (m.wind>0) return m.skill||'attack';
  if (kind==='tomb_mimic' && !m.awake) return 'idle';
  if (m.moving) return animOf(kind,'fly') ? 'fly' : 'walk';
  return 'idle';
}

function drawPeacaMob(m, sx, sy, t){
  let a=1;
  if (m.dying && Math.floor(t*20)%2) a=0.45;
  const name = currentAnim(m);
  const t0 = (name==='attack'||name==='hurt'||name==='down'||name==='entrance'||(name&&name.indexOf('skill')===0))
    ? (m.animT||t) : (m.moveT||0);
  const loop = name==='idle'||name==='walk'||name==='fly';
  const rx = (t-m.recoil>=0 && t-m.recoil<0.16) ? Math.round(10*Math.sin(Math.PI*Math.min(1,(t-m.recoil)/0.16)))*m.face : 0;
  drawSheet(m.kind, name, loop?0:t0, sx+rx, sy-(m.h||0), m.face, {loop:loop, flash:t<m.flash, alpha:a, hover:m.hover||0});
}

function drawPeacaBoss(m, sx, sy){
  const t=S0.t, b=S0.boss;
  let name='idle', t0=m.animT||t, loop=true;
  if (m.dying) { name='down'; loop=false; t0=m.animT||m.dieT-1.0; }
  else if (b && b.atk) { name=b.atk.anim||b.atk.k||'attack'; loop=false; t0=b.atk.t0; }
  else if (m.anim==='entrance' && t < (m.enterUntil||0)) { name='entrance'; loop=false; t0=m.animT; }
  else if (m.hurtUntil && t<m.hurtUntil) { name='hurt'; loop=false; t0=m.hurtT0||t; }
  else if (m.moving) { name='walk'; loop=true; t0=0; }
  const a = m.dying ? Math.max(0, 1-(t-(m.dieT-1.6))/1.6) : 1;
  drawSheet('demilich', name, t0, sx, sy, m.face, {loop:loop, flash:t<m.flash, alpha:a, hover:0});
}

// ---------- AI ----------
window.peacaStep = function(m, dt){
  if (!m || !HP[m.kind]) return false;
  const s=S0, P=s.P, t=s.t, kind=m.kind;
  if (m.dying && m.state==='down' && t>=m.dieT){ afterPeacaKill(m); return true; }
  if (t<m.frz) return true;
  if (kind==='demilich') return true; // handled in stepPeacaBoss

  // entrance for mid-boss
  if (m.enterUntil && t < m.enterUntil){
    m.anim='entrance'; m.moving=false; m.wind=0;
    return true;
  }

  const want = P.x>=m.x?1:-1;
  if (m.state==='walk' && m.wind<=0){
    if (want!==m.face){ if(m.turnT<=0) m.turnT=TURN_DELAY; m.turnT-=dt; if(m.turnT<=0){m.face=want;m.turnT=0;} }
    else m.turnT=0;
  }
  if (m.state==='air'){
    m.x+=m.vx*dt; m.vh-=1900*dt; m.h+=m.vh*dt; m.rot=(Math.floor((t-m.flash)/0.06)*90)%360;
    if (m.h<=0){ m.h=0; puff(m.x,m.y-3,5,[214,170,128],40,0.4,3);
      if(!m.bounced){m.bounced=true;m.vh=200;m.vx*=0.4;} else {m.state='down';m.rot=0;m.getup=t+U(0.8,1.2); if(m.dying)m.dieT=t+0.55;} }
    return true;
  }
  if (m.state==='down'){
    if (!m.dying && t>=m.getup){ m.state='walk'; m.cd=Math.max(m.cd,0.8); }
    return true;
  }
  if (m.state==='stun'){
    m.x+=m.vx*dt; m.vx*=Math.exp(-9*dt); if (t>=m.stun) m.state='walk';
    return true;
  }

  // mimic stays shut until close or damaged
  if (kind==='tomb_mimic' && !m.awake){
    // 睡著時仍要走進場（否則會卡在畫面外永遠打不到）
    if (m.enter){
      const gx = m.x < s.cam+640 ? s.cam+180 : s.cam+W-180;
      const ddx = gx-m.x;
      if (Math.abs(ddx)>8){ m.x += Math.sign(ddx)*220*dt; m.moving=true; }
      else m.moving=false;
      if (Math.abs(m.x-s.cam-640)<580) m.enter=false;
    } else {
      m.moving=false; m.anim='idle';
    }
    if (Math.abs(P.x-m.x)<130 && Math.abs(P.y-m.y)<40){ m.awake=1; m.cd=0.2; puff(m.x,m.y-20,8,[200,180,160],30,0.3,2); }
    return true;
  }

  if (m.state!=='walk') return true;

  // mid-boss skills
  if (MINI[kind]){ stepMini(m, dt); return true; }

  m.cd -= dt * (m.slowU>t && m.slowK ? 0.6 : 1) * (DIF().spd||1);

  if (m.wind>0){
    m.wind -= dt; m.moving=false;
    const anim = animOf(kind, m.skill||'attack');
    const hi = hitIndex(anim);
    const fps = (anim&&anim.fps)||12;
    const hitAt = hi / fps;
    const elapsed = t - (m.animT||t);
    if (!m.didHit && elapsed >= hitAt){
      m.didHit = 1;
      peacaStrike(m);
    }
    if (m.wind<=0){ m.cd = U(2.2, 3.8) * DIF().cd; m.skill=null; m.anim='idle'; }
    return true;
  }

  // chase / range
  const dx=P.x-m.x, dy=P.y-m.y;
  let gx, gy, spd;
  if (kind==='king_archer'){
    const side = m.x<P.x?-1:1; gx=P.x+side*380; gy=P.y; spd=120;
  } else if (kind==='ghost_chaser'){
    gx=P.x; gy=P.y; spd=165;
  } else if (kind==='tomb_bat' || kind==='ghost'){
    const side = m.x<P.x?-1:1; gx=P.x+side*80; gy=P.y; spd= kind==='ghost'?110:150;
  } else {
    const side = m.x<P.x?-1:1;
    const rank = s.mobs.filter(o=>!o.gone&&MELEE[o.kind]&&(o.x<P.x?-1:1)===side&&o.id<m.id).length;
    gx=P.x+side*(86+rank*70); gy=P.y+(rank%2?1:-1)*(rank?18:0)+m.strafe*6; spd= kind==='tomb_rat'?170:145;
  }
  spd *= (m.str?STR_SPD:1);
  if (m.slowU>t) spd*=(m.slowK||0.7);
  spd *= (DIF().spd||1);
  if (s.lock){
    const lo=s.lock[0]+70, hi=s.lock[1]+W-70;
    gx = clamp(gx, lo, hi);
  }
  if (m.enter && Math.abs(m.x-s.cam-640)<580) m.enter=false;
  if (m.enter) spd=220;
  const ddx=gx-m.x, ddy=gy-m.y, d=Math.hypot(ddx, ddy*1.6);
  m.moving = d>6;
  if (d>6){ m.x+=ddx/d*spd*dt; m.y+=ddy/d*spd*0.6*dt; }
  m.y=clamp(m.y,YMIN,YMAX);

  const meleeR = kind==='ghost_chaser'?120: (kind==='tomb_bat'?90:100);
  const inMelee = Math.abs(dx)<meleeR && Math.abs(dy)<22;
  const inBow = kind==='king_archer' && Math.abs(dy)<16 && Math.abs(dx)<620 && Math.abs(dx)>140;
  const inR = kind==='king_archer' ? inBow : inMelee;
  if (inR && m.cd<=0 && m.face===want && !P.dead && !s.ritual && !s.trans){
    startPeacaAtk(m, kind==='ghost_chaser' ? 'chase' : 'attack');
  }
  if (s.lock && !m.enter) m.x=clamp(m.x, s.cam+24, s.cam+W-24);
  return true;
};

function startPeacaAtk(m, typ){
  const kind=m.kind;
  let skill='attack';
  m.didHit=0; m.skill=skill; m.anim=skill; m.animT=S0.t;
  const anim=animOf(kind, skill);
  m.wind = animDur(anim);
  if (typ==='chase'){
    // 紅圈預警（引擎 UI），再出手
    const P=S0.P, t=S0.t;
    const teleT = 0.55 * (DIF().tele||1);
    S0.tele.push({x:P.x, y:P.y, r:92, t0:t, t1:t+teleT, dmg:Math.round(CH(DMG.ghost_chaser)*(DIF().dmg||1)), big:false});
    m.wind = teleT + animDur(anim);
    m.animT = t + teleT; // attack frames after tele
    m.skill='attack';
    m.pendingChase=1;
  }
}

function peacaStrike(m){
  const s=S0, P=s.P, kind=m.kind;
  const dmg = Math.round(CH(DMG[kind]||[400,450,500]) * (m.str?STR_DMG:1) * (typeof DIF==='function'?1:1));
  if (kind==='king_archer'){
    const sh=sheetOf(kind), pr=sh&&sh.projectile||{};
    const spawn = pr.spawn||[50,-8];
    const h = Math.max(40, -(spawn[1]||0)+40);
    s.arrows.push({x:m.x+spawn[0]*m.face, y:m.y, h:h, dir:m.face, hit:false, str:m.str, peaca:1, spd:pr.speed||820});
    return;
  }
  const reach = MINI[kind]?170:105;
  if (Math.abs(P.x-m.x)<reach && Math.abs(P.y-m.y)<30 && (P.x-m.x)*m.face>0 && P.h<70){
    m.recoil=S0.t;
    hurtP(dmg, P.x-30*m.face, P.y-78);
  }
}

function stepMini(m, dt){
  const s=S0, P=s.P, t=s.t, kind=m.kind;
  if (m.wind>0){
    m.wind-=dt; m.moving=false;
    if (kind==='clawwing' && m.skill==='skill1' && m.dashTo && m.dashFrom){
      const u=clamp((t-m.animT-0.15)/0.35,0,1);
      const e=u*u*(3-2*u);
      m.x=m.dashFrom[0]+(m.dashTo[0]-m.dashFrom[0])*e;
      m.y=m.dashFrom[1]+(m.dashTo[1]-m.dashFrom[1])*e;
    }
    const anim=animOf(kind, m.skill||'attack');
    const hi=hitIndex(anim), fps=(anim&&anim.fps)||12;
    const hitAt=hi/fps, elapsed=t-(m.animT||t);
    if (!m.didHit && elapsed>=hitAt){ m.didHit=1; miniHit(m); }
    if (m.wind<=0){ m.cd=U(1.6,2.6)*DIF().cd; m.skill=null; m.anim='idle'; m.dashTo=null; }
    return;
  }
  m.cd-=dt*(DIF().spd||1);
  const want=P.x>=m.x?1:-1;
  if (t-(m.turnT||0)>0.35){ m.face=want; m.turnT=t; }
  const spd=90*(DIF().spd||1);
  const gx=P.x-want*140, gy=P.y;
  const ddx=gx-m.x, ddy=gy-m.y, d=Math.hypot(ddx,ddy*1.6);
  m.moving=d>10;
  if (d>10){ m.x+=ddx/d*spd*dt; m.y+=ddy/d*spd*0.5*dt; }
  m.y=clamp(m.y,YMIN,YMAX);
  m.x=clamp(m.x, s.cam+80, s.cam+W-80);
  if (m.cd<=0 && !P.dead){
    // cycle: attack / skill1 / skill2
    m.atkSeq = (m.atkSeq||0)+1;
    let skill='attack';
    if (kind==='clawwing'){
      skill = m.atkSeq%3===1 ? 'skill1' : (m.atkSeq%3===2 ? 'skill2' : 'attack');
    } else {
      skill = m.atkSeq%3===1 ? 'skill1_重踏' : (m.atkSeq%3===2 ? 'skill2_長臂橫掃' : 'attack');
    }
    if (!animOf(kind, skill)) skill='attack';
    m.skill=skill; m.anim=skill; m.animT=t; m.didHit=0;
    m.wind=animDur(animOf(kind,skill));
    // 紅圈（引擎 UI）打在玩家或身前
    const teleT = Math.min(0.7, m.wind*0.45) * (DIF().tele||1);
    let tx=P.x, ty=P.y, r=130;
    if (skill.indexOf('重踏')>=0 || skill==='skill1' && kind==='clawwing'){ tx=clamp(P.x, s.cam+80, s.cam+W-80); r=150; }
    else { tx=clamp(m.x+m.face*120, 80, WW-80); r=140; }
    s.tele.push({x:tx,y:ty,r:r,t0:t,t1:t+teleT,dmg:Math.round(CH(DMG[kind])*(DIF().dmg||1)),big:true});
    if (kind==='clawwing' && skill==='skill1'){
      // 俯衝換位
      m.dashFrom=[m.x,m.y]; m.dashTo=[clamp(P.x-m.face*40,150,WW-150), clamp(P.y,YMIN+6,YMAX-6)];
    }
  }
  if (m.skill==='skill1' && kind==='clawwing' && m.dashTo){
    const u=clamp((t-m.animT-0.15)/0.35,0,1);
    const e=u*u*(3-2*u);
    m.x=m.dashFrom[0]+(m.dashTo[0]-m.dashFrom[0])*e;
    m.y=m.dashFrom[1]+(m.dashTo[1]-m.dashFrom[1])*e;
  }
}

function miniHit(m){
  const P=S0.P, kind=m.kind;
  const dmg=Math.round(CH(DMG[kind])*(DIF().dmg||1));
  const reach = kind==='metalogre'?210:180;
  if (Math.abs(P.x-m.x)<reach && Math.abs(P.y-m.y)<40 && P.h<80){
    hurtP(dmg, P.x, P.y-80);
    m.recoil=S0.t;
  }
}

function afterPeacaKill(m){
  if (MINI[m.kind]){
    // mid-boss: extra coins, then normal kill (wave can clear)
    if (typeof m2Drop==='function') m2Drop(m);
    for (let i=0;i<4;i++) if (typeof lootPush==='function') lootPush('coin', m, {amt:Math.round(200*(DIF().gold||1)), vx:U(-240,240)});
  }
  kill(m);
}


// ---------- T-109：中王進入王戰模式（大血條＋王名），擊倒顯示「擊破」而不是一般的「勝利」 ----------
function miniBossEnter(m){
  const s=S0; if(!s||!m||s.boss) return;
  s.miniBeaten=null;
  s.boss={m:m, mini:1, pmini:1, name:MINI_NAME[m.kind]||m.kind, kneelUntil:-9, nextAtk:s.t+2, atk:null};
  s.bossT0=s.t;
  card(MINI_NAME[m.kind]||'中王','BOSS',1.6);
}
function miniBossTick(){
  const s=S0, b=s&&s.boss;
  if(!b||!b.pmini) return;
  const m=b.m;
  if(!m || m.gone || !s.mobs.includes(m)){ if(b.beaten) s.miniBeaten=s; s.boss=null; return; }
  if(m.dying && !b.beaten){ b.beaten=1; card('擊破', b.name, 2.4); shake(12,0.6); }
}
function wrapMiniCard(){
  if(window.card.__t109p) return;
  const oc=window.card;
  const f=function(txt,sb,dur){ const b=S0&&S0.boss; if(txt==='勝利'&&((b&&b.pmini&&b.beaten)||(S0&&S0.miniBeaten===S0))) return; return oc(txt,sb,dur); };
  f.__t109p=1; window.card=f;
}
function wrapMiniHUD(){
  if(window.drawHUD.__t109p) return;
  const oh=window.drawHUD;
  const f=function(){ const b=S0&&S0.boss, m=b&&b.pmini&&b.m; let g0;
    if(m){ g0=m.gone; m.gone=true; }
    try{ return oh.apply(this,arguments); } finally { if(m) m.gone=g0; } };
  f.__t109p=1; window.drawHUD=f;
}

// ---------- final boss ----------
function setupPeacaBoss(){
  const s=S0, t=s.t;
  s.lock=[0,0];
  s.st={dmg:0,maxHit:0,hits:0,crits:0,zj:0,t0:t};
  s.bossT0=t;
  const m=mob('demilich', 900, 560);
  m.face=-1; m.enter=false; m.anim='entrance'; m.animT=t;
  m.enterUntil=t+animDur(animOf('demilich','entrance'));
  s.mobs.push(m);
  s.boss={m:m, peaca:1, nextAtk:t+2.6, summonT:-1, atk:null, summoned:{}};
  s.P.hp=HPMAX; s.P.rh=Math.max(s.P.rh,1);
  card(STAGES.peacab.name,'THE DEMI-LICH',2.0);
  setTimeout0(0.4,()=>sub('半巫妖','不該進來的人……就留下吧。',2.8));
}

function stepPeacaBoss(dt){
  const s=S0, b=s.boss, t=s.t, P=s.P;
  if (!b || !b.peaca) return;
  // resolve tele (stepBoss already does this if we call through; we run standalone)
  for (const c of s.tele){
    if (!c.done && t>=c.t1){
      c.done=true; shake(c.big?12:6,0.3);
      puff(c.x,c.y,c.big?22:9,[150,80,160],c.r,0.6,3);
      s.fx.push({k:'ring',x:c.x,y:c.y,t0:t,col:[180,80,255],big:true});
      if (!P.dead && teleIn(c,P) && !(c.g&&s.tg[c.g])){ if(c.g)s.tg[c.g]=1; teleHurtP(c,P); }
    }
  }
  s.tele=s.tele.filter(c=>t<c.t1+0.5);
  const m=b.m;
  if (!m || m.gone) return;
  if (m.dying){
    if (t>=m.dieT) m.gone=true;
    return;
  }
  if (t<m.frz) return;
  if (m.enterUntil && t<m.enterUntil){ m.moving=false; return; }

  // summons at 75% / 50%
  const frac=m.hp/m.hpmax;
  if (frac<=0.75 && !b.summoned.p75){ b.summoned.p75=1; peacaSummon(m, 2); }
  if (frac<=0.50 && !b.summoned.p50){ b.summoned.p50=1; peacaSummon(m, 3); }

  if (b.atk){
    m.moving=false;
    const a=b.atk;
    if (a.k==='blink' && t>=a.t0+0.25 && !a.done){
      a.done=1; puff(m.x,m.y-40,16,[40,20,60],50,0.5,3);
      m.x=clamp(a.toX, 140, WW-140); m.y=clamp(a.toY, YMIN+6, YMAX-6);
      puff(m.x,m.y-40,16,[80,40,120],50,0.5,3);
    }
    if (a.k==='bolt' && !a.fired && t>=a.hitAt){
      a.fired=1;
      // 紫焰飛彈（引擎特效，sheet 沒有可抽的光柱）
      s.arrows.push({x:m.x+40*m.face, y:m.y, h:90, dir:m.face, hit:false, str:1, peaca:1, lich:1, spd:700, dmg:Math.round(CH(DMG.demilich)*(DIF().dmg||1))});
    }
    if (t>=a.end){ b.atk=null; b.nextAtk=t+U(1.6,2.6)*DIF().cd; }
    return;
  }
  const want=P.x>=m.x?1:-1;
  if (t-(m.turnT||0)>0.35){ m.face=want; m.turnT=t; }
  // walk slowly
  const gx=P.x-want*200, d=Math.abs(gx-m.x);
  m.moving=d>16;
  if (d>16) m.x+=Math.sign(gx-m.x)*55*dt;
  m.x=clamp(m.x, 140, WW-140);
  if (t>=b.nextAtk && !P.dead){
    const r=Math.random();
    if (r<0.34) lichBolt(m);
    else if (r<0.7) lichCircle(m);
    else lichBlink(m);
  }
}

function lichBolt(m){
  const t=S0.t, b=S0.boss;
  const anim=animOf('demilich','attack');
  const dur=animDur(anim);
  const hi=hitIndex(anim), fps=(anim&&anim.fps)||12;
  b.atk={k:'bolt', anim:'attack', t0:t, end:t+dur+0.1, hitAt:t+hi/fps, fired:0};
  m.anim='attack'; m.animT=t;
}
function lichCircle(m){
  const t=S0.t, P=S0.P, b=S0.boss, s=S0;
  const anim=animOf('demilich','skill1');
  const dur=animDur(anim);
  b.atk={k:'circle', anim:'skill1', t0:t, end:t+dur+0.15};
  m.anim='skill1'; m.animT=t;
  const teleT=0.7*(DIF().tele||1);
  s.tele.push({x:P.x,y:P.y,r:120,t0:t,t1:t+teleT,dmg:Math.round(CH(DMG.demilich)*(DIF().dmg||1)),big:true});
  // 額外兩圈
  s.tele.push({x:clamp(P.x+CH([-1,1])*160,80,WW-80),y:clamp(P.y+U(-20,20),YMIN,YMAX),r:90,t0:t+0.12,t1:t+teleT+0.12,dmg:Math.round(700*(DIF().dmg||1))});
}
function lichBlink(m){
  const t=S0.t, P=S0.P, b=S0.boss;
  const anim=animOf('demilich','walk');
  b.atk={k:'blink', anim:'idle', t0:t, end:t+0.7, toX:clamp(P.x+CH([-1,1])*280,140,WW-140), toY:clamp(P.y+U(-30,30),YMIN+6,YMAX-6), done:0};
  m.anim='idle'; m.animT=t;
  puff(m.x,m.y-50,10,[30,10,40],40,0.4,3);
}
function peacaSummon(m, n){
  const s=S0, t=s.t, P=s.P;
  const anim=animOf('demilich','skill2');
  if (s.boss){ s.boss.atk={k:'summon', anim:'skill2', t0:t, end:t+animDur(anim)+0.2}; m.anim='skill2'; m.animT=t; }
  sub('半巫妖','起來……',1.6);
  s.tele.push({x:m.x,y:m.y,r:160,t0:t,t1:t+0.55*(DIF().tele||1),dmg:Math.round(500*(DIF().dmg||1)),big:true});
  for (let i=0;i<n;i++){
    setTimeout0(0.55+i*0.2, ()=>{
      if (!s.boss || !s.boss.m || s.boss.m.dying) return;
      const mm=mob('ghoul', clamp(m.x+U(-260,260),80,WW-80), U(YMIN+8,YMAX-8));
      mm.enter=false; mm.summon=1; mm.face=P.x>mm.x?1:-1; mm.awake=1;
      s.mobs.push(mm);
      puff(mm.x,mm.y-40,14,[80,40,100],40,0.5,3);
    });
  }
}

function stepPeacaTele(){
  const s=S0, t=s.t, P=s.P;
  if (!s) return;
  for (const c of s.tele){
    if (!c.done && t>=c.t1){
      c.done=true; shake(c.big?12:6,0.3);
      puff(c.x,c.y,c.big?22:9,[150,80,160],c.r,0.6,3);
      s.fx.push({k:'ring',x:c.x,y:c.y,t0:t,col:[180,80,255],big:!!c.big});
      if (!P.dead && teleIn(c,P) && !(c.g&&s.tg[c.g])){ if(c.g)s.tg[c.g]=1; teleHurtP(c,P); }
    }
  }
  s.tele=s.tele.filter(c=>t<c.t1+0.5);
}

function wrapStepBoss(){
  if (typeof stepBoss!=='function') return;
  const old=stepBoss;
  window.stepBoss=function(dt){
    if (S0 && S0.boss && S0.boss.peaca){ stepPeacaBoss(dt); return; }
    if (S0 && S0.boss && S0.boss.pmini){ miniBossTick(); stepPeacaTele(); return; }
    if (S0 && isPeaca(S0.stage) && !S0.boss){ stepPeacaTele(); return; }
    old(dt);
  };
}

function wrapBossDie(){
  if (typeof bossDie!=='function') return;
  const old=bossDie;
  window.bossDie=function(m){
    if (S0 && S0.boss && S0.boss.peaca){ peacaBossDie(m); return; }
    old(m);
  };
  if (typeof drawBoss==='function'){
    const od=drawBoss;
    window.drawBoss=function(m,sx,sy){
      if (S0 && S0.boss && S0.boss.peaca){ drawPeacaBoss(m,sx,sy); return; }
      od(m,sx,sy);
    };
  }
  if (typeof drawBossBar==='function'){
    const ob=drawBossBar;
    window.drawBossBar=function(b){
      if (b && b.pmini){
        const m=b.m,x0=360,x1=920,y=170;
        const f=clamp(m.hp/m.hpmax,0,1);
        const c=m.kind==='clawwing'?[190,90,240]:[170,150,210];
        rrect(x0-8,y-18,x1+8,y+18,8,'rgba(16,10,20,0.85)',`rgb(${c[0]>>1},${c[1]>>1},${c[2]>>1})`,2);
        X.fillStyle='rgb(26,18,28)'; X.fillRect(x0,y-8,x1-x0,16);
        X.fillStyle=`rgb(${c[0]},${c[1]},${c[2]})`; X.fillRect(x0,y-8,Math.round((x1-x0)*f),16);
        X.fillStyle='rgba(255,255,255,0.35)'; X.fillRect(x0+Math.round((x1-x0)/2),y-8,2,16);
        T(`${Math.max(0,Math.round(m.hp)).toLocaleString('en-US')} / ${m.hpmax.toLocaleString('en-US')}`,640,y,FN(11),[255,255,255],2,[0,0,0],'mm');
        T(b.name,640,y+34,FS(20),[240,220,255],2,[0,0,0],'mm');
        return;
      }
      if (b && b.peaca){
        const s=S0,t=s.t,m=b.m,x0=360,x1=920,y=170;
        const f=clamp(m.hp/m.hpmax,0,1);
        rrect(x0-8,y-18,x1+8,y+18,8,'rgba(20,8,16,0.85)','rgb(80,40,90)',2);
        X.fillStyle='rgb(40,16,28)'; X.fillRect(x0,y-8,x1-x0,16);
        X.fillStyle='rgb(160,60,200)'; X.fillRect(x0,y-8,Math.round((x1-x0)*f),16);
        T('半巫妖',640,y-28,FS(20),[230,200,255],2,[0,0,0],'mm');
        return;
      }
      ob(b);
    };
  }
}

function peacaBossDie(m){
  if (m.dying) return;
  const s=S0,t=s.t;
  m.dying=true; m.hp=Math.min(m.hp,0);
  m2BossLoot(m);
  m.dieT=t+2.0; m.anim='down'; m.animT=t; m.state='down';
  s.winT=t; s.boss.atk=null; s.tele=[]; shake(16,0.9); sfx('crit',0.7);
  for (const o of s.mobs) if (o!==m && !o.gone && !o.dying){ o.dying=true; o.state='down'; o.dieT=t+0.5; }
  card('勝利','VICTORY',3.0);
  setTimeout0(0.8,()=>sub('半巫妖','……燈，滅了……',2.8));
}

// ---------- arrows / hitboxes ----------
function wrapArrows(){
  // step: faster/custom dmg for lich bolts; already 820 default
  if (typeof stepMobs!=='function') return;
  // hook arrow move by wrapping after — we patch arrow update via periodic? 
  // instead wrap the arrow loop by intercepting s.arrows each m2Step
}

function wrapM2Step(){
  if (typeof m2Step!=='function') return;
  const old=m2Step;
  window.m2Step=function(dt){
    old(dt);
    const s=S0; if(!s) return;
    // lich bolts custom damage (if marked)
    if (s.arrows){
      for (const a of s.arrows){
        if (a.lich && a.hit && !a._lichApplied){ /* hurt already in default? default uses bow dmg */ }
      }
    }
  };
}

// patch arrow hit dmg for peaca / lich by wrapping hurtP is too broad.
// Instead wrap the arrow step: I'll patch game.js arrow loop lightly in integrate,
// or replace s.arrows dmg by setting a.str and accepting sword/bow numbers.
// For lich, hook after default: if a.lich && a.hit, we can't add dmg easily.
// I'll handle lich missiles as tele circles + parts, not arrows, to keep dmg exact.
// (lichBolt already pushes arrows — I'll change lich missiles to custom projectiles in s.fire or s.fly)

function wrapDrawArrow(){
  // called from drawWorld loop — hook via spBolt-like
  const prev = window.spBolt;
  window.spBolt = function(ar, x, y){
    if (ar && ar.peaca){
      const im = ar.lich ? null : IMG['peaca_king_archer_arrow'];
      if (ar.lich){
        nat(16,16, q=>{
          ell(q,2,2,14,14); q.fillStyle='rgb(120,60,200)'; q.fill();
          ell(q,5,5,11,11); q.fillStyle='rgb(210,160,255)'; q.fill();
        }, x, y, ar.dir>0);
        return true;
      }
      if (im && im.width){
        X.save();
        const ax = 1, ay = 4;
        if (ar.dir<0){ X.translate(x,0); X.scale(-1,1); X.drawImage(im, -ax, y-ay); }
        else X.drawImage(im, x-ax, y-ay);
        X.restore();
        return true;
      }
    }
    return prev ? prev(ar,x,y) : false;
  };
}

function wrapHitboxes(){
  // enlarge reach for mini / lich via wrapping hitMob's callers is hard.
  // Patch two unique snippets in game.js from integrate script.
}

function wrapMobDie(){
  if (typeof mobDie!=='function') return;
  const old=mobDie;
  window.mobDie=function(m){
    if (m && m.kind==='demilich' && S0 && S0.boss && S0.boss.peaca){
      peacaBossDie(m);
      return;
    }
    if (m && HP[m.kind] && m.kind!=='demilich'){
      m.dying=true; m.state='down'; m.anim='down'; m.animT=S0.t;
      const a=animOf(m.kind,'down');
      m.dieT=S0.t + Math.max(0.45, animDur(a)+0.05);
      if (MINI[m.kind]) setTimeout0(0.2,()=>sub('', m.kind==='clawwing'?'鉤爪之翼倒下了。':'金屬食人魔倒下了。',1.8));
      return;
    }
    old(m);
  };
}

function wrapFirstDisc(){
  try{
    // _first_disc.js uses STAGES array of ids
    if (typeof STAGES!=='undefined' && Array.isArray(window.STAGES)===false){
      // the first_disc IIFE has a local STAGES — we can't reach it.
    }
  }catch(e){}
}

// first-discovery list is inside _first_disc.js; patched by integrate script.

function wrapState(){
  const os = window.__state;
  if (typeof os==='function'){
    window.__state=function(){
      const r=os();
      if (r && S0 && isPeaca(S0.stage)){
        r.peaca=1;
        r.kinds=(S0.mobs||[]).filter(m=>!m.gone).map(m=>m.kind+':'+(m.dying?'d':'')+Math.round(m.hp));
        r.arrows=(S0.arrows||[]).length;
        r.tele=(S0.tele||[]).length;
        if (S0.boss&&S0.boss.peaca) r.peacaBoss={hp:S0.boss.m&&S0.boss.m.hp, atk:S0.boss.atk&&S0.boss.atk.k, p75:!!(S0.boss.summoned&&S0.boss.summoned.p75), p50:!!(S0.boss.summoned&&S0.boss.summoned.p50)};
      }
      return r;
    };
  }
}

window.peacaStart = function(){
  if (typeof m2Begin!=='function' || typeof STG==='undefined') return false;
  const i = STG.findIndex(g=>g&&g.id==='peaca');
  if (i<1) return false;
  if (typeof setCL==='function' && typeof CL==='function'){
    // 解鎖前一關以便地圖可選；測試用
    if (CL(i-1)<=0) setCL(i-1, 1);
  }
  m2Begin(i, 0);
  return true;
};

function hookQuery(){
  try{
    const q=new URLSearchParams(location.search);
    if (q.get('stage')==='peaca' || q.get('peaca')==='1'){
      const go=()=>{
        if (typeof m2Begin!=='function' || !SAVE){ setTimeout(go, 200); return; }
        peacaStart();
      };
      setTimeout(go, 700);
    }
  }catch(e){}
}

function patchStrStages(){
  // mob() uses a hard-coded list for STR_HP; peaca uses decorateMob instead.
}

function wrapHitMob(){
  if (typeof hitMob!=='function') return;
  const old=hitMob;
  window.hitMob=function(m,mv,ctx){
    const r=old(m,mv,ctx);
    if (m && m.peaca && !m.dying){
      m.hurtUntil=S0.t+0.18; m.hurtT0=S0.t;
      if (m.kind==='tomb_mimic') m.awake=1;
    }
    return r;
  };
}

let _installed=false;
function install(){
  if (_installed) return;
  if (typeof STAGES==='undefined' || typeof m2Assets!=='function' || typeof drawWorld!=='function') return;
  _installed=true;
  installTables();
  wrapAssets();
  wrapOnStage();
  wrapSetStage();
  wrapMob();
  wrapSpawn();
  wrapDrawWorld();
  wrapStepBoss();
  wrapBossDie();
  wrapDrawArrow();
  wrapMobDie();
  wrapHitMob();
  wrapM2Step();
  wrapState();
  wrapMiniCard();
  wrapMiniHUD();
  hookQuery();
}

if (document.readyState==='loading') document.addEventListener('DOMContentLoaded', install);
else install();
addEventListener('load', install);
let _tries=0;
const _iv=setInterval(function(){ install(); if(_installed||++_tries>80) clearInterval(_iv); }, 50);
})();
