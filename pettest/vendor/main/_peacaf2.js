/* 貝卡古墳・下層（主線第七關・2層）本地接入。正式測試包用。紅圈是引擎 UI。 */
'use strict';
(function(){
const PEACAF2_SHEETS = {"sheets":{"tomb_hound":{"id":"tomb_hound","name":"復活的古墳獵犬","face":"R","fw":80,"fh":64,"anchor":[40,60],"anims":{"idle":{"fps":8,"loop":true,"frames":[{"x":0,"y":0,"w":80,"h":64},{"x":80,"y":0,"w":80,"h":64},{"x":160,"y":0,"w":80,"h":64},{"x":240,"y":0,"w":80,"h":64}]},"walk":{"fps":10,"loop":true,"frames":[{"x":0,"y":64,"w":80,"h":64},{"x":80,"y":64,"w":80,"h":64},{"x":160,"y":64,"w":80,"h":64},{"x":240,"y":64,"w":80,"h":64}]},"attack":{"fps":12,"loop":false,"frames":[{"x":0,"y":128,"w":80,"h":64},{"x":80,"y":128,"w":80,"h":64},{"x":160,"y":128,"w":80,"h":64},{"x":240,"y":128,"w":80,"h":64},{"x":320,"y":128,"w":80,"h":64},{"x":400,"y":128,"w":80,"h":64}]},"hurt":{"fps":12,"loop":false,"frames":[{"x":0,"y":192,"w":80,"h":64},{"x":80,"y":192,"w":80,"h":64}]},"down":{"fps":8,"loop":false,"frames":[{"x":0,"y":256,"w":80,"h":64},{"x":80,"y":256,"w":80,"h":64},{"x":160,"y":256,"w":80,"h":64},{"x":240,"y":256,"w":80,"h":64}]}},"telegraph":null,"hit_frames":null,"hover_px":null,"fx":{}},"ghost_caster":{"id":"ghost_caster","name":"鬼魂咒術師","face":"R","fw":104,"fh":110,"anchor":[52,109],"anims":{"idle":{"fps":8,"loop":true,"frames":[{"x":0,"y":0,"w":104,"h":110},{"x":104,"y":0,"w":104,"h":110},{"x":208,"y":0,"w":104,"h":110},{"x":312,"y":0,"w":104,"h":110}]},"walk":{"fps":10,"loop":true,"frames":[{"x":0,"y":110,"w":104,"h":110},{"x":104,"y":110,"w":104,"h":110},{"x":208,"y":110,"w":104,"h":110},{"x":312,"y":110,"w":104,"h":110}]},"attack":{"fps":12,"loop":false,"frames":[{"x":0,"y":220,"w":104,"h":110},{"x":104,"y":220,"w":104,"h":110},{"x":208,"y":220,"w":104,"h":110},{"x":312,"y":220,"w":104,"h":110},{"x":416,"y":220,"w":104,"h":110},{"x":520,"y":220,"w":104,"h":110}]},"hurt":{"fps":12,"loop":false,"frames":[{"x":0,"y":330,"w":104,"h":110},{"x":104,"y":330,"w":104,"h":110}]},"down":{"fps":8,"loop":false,"frames":[{"x":0,"y":440,"w":104,"h":110},{"x":104,"y":440,"w":104,"h":110},{"x":208,"y":440,"w":104,"h":110},{"x":312,"y":440,"w":104,"h":110}]}},"telegraph":null,"hit_frames":null,"hover_px":6,"fx":{"attack":[null,null,{"x":83,"y":61,"w":12,"h":10,"note":"source curse wisps near the hand, split off the body","img":"peacaf2_ghost_caster_fx_attack_02","file":"fx/attack_02.png"},{"x":71,"y":39,"w":29,"h":50,"note":"source curse wisps near the hand, split off the body","img":"peacaf2_ghost_caster_fx_attack_03","file":"fx/attack_03.png"},{"x":82,"y":37,"w":17,"h":21,"note":"source curse wisps near the hand, split off the body","img":"peacaf2_ghost_caster_fx_attack_04","file":"fx/attack_04.png"},{"x":87,"y":41,"w":6,"h":7,"note":"source curse wisps near the hand, split off the body","img":"peacaf2_ghost_caster_fx_attack_05","file":"fx/attack_05.png"}]},"projectile":{"img":"peacaf2_ghost_caster_fx_attack_03","spawn_offset":[34,-45],"spawn_on":"attack_03"}},"ghost_executor":{"id":"ghost_executor","name":"鬼魂執行者","face":"R","fw":192,"fh":160,"anchor":[96,144],"anims":{"idle":{"fps":8,"loop":true,"frames":[{"x":0,"y":0,"w":192,"h":160},{"x":192,"y":0,"w":192,"h":160},{"x":384,"y":0,"w":192,"h":160},{"x":576,"y":0,"w":192,"h":160}]},"walk":{"fps":10,"loop":true,"frames":[{"x":0,"y":160,"w":192,"h":160},{"x":192,"y":160,"w":192,"h":160},{"x":384,"y":160,"w":192,"h":160},{"x":576,"y":160,"w":192,"h":160}]},"attack":{"fps":12,"loop":false,"frames":[{"x":0,"y":320,"w":192,"h":160},{"x":192,"y":320,"w":192,"h":160},{"x":384,"y":320,"w":192,"h":160},{"x":576,"y":320,"w":192,"h":160},{"x":768,"y":320,"w":192,"h":160},{"x":960,"y":320,"w":192,"h":160}]},"hurt":{"fps":12,"loop":false,"frames":[{"x":0,"y":480,"w":192,"h":160},{"x":192,"y":480,"w":192,"h":160}]},"down":{"fps":8,"loop":false,"frames":[{"x":0,"y":640,"w":192,"h":160},{"x":192,"y":640,"w":192,"h":160},{"x":384,"y":640,"w":192,"h":160},{"x":576,"y":640,"w":192,"h":160}]}},"telegraph":{"suggested_frame":"attack_02","also":["attack_01"],"note":"Red warning circle and ! are engine UI, not baked into the sprite. Suggested overlay on attack_02 (scythe raised high behind the hood, peak windup); attack_01 is the earlier raise."},"hit_frames":{"primary":["attack_03"],"secondary":["attack_04"],"note":"attack_03 is the main downward/forward slash (blade cutting in front of the body). attack_04 is the low follow-through with the blade still extended to the right."},"hover_px":null,"fx":{}},"wrath_soul":{"id":"wrath_soul","name":"憤怒的靈魂","face":"R","fw":192,"fh":192,"anchor":[96,185],"anims":{"idle":{"fps":8,"loop":true,"frames":[{"x":0,"y":0,"w":192,"h":192},{"x":192,"y":0,"w":192,"h":192},{"x":384,"y":0,"w":192,"h":192},{"x":576,"y":0,"w":192,"h":192}]},"walk":{"fps":10,"loop":true,"frames":[{"x":0,"y":192,"w":192,"h":192},{"x":192,"y":192,"w":192,"h":192},{"x":384,"y":192,"w":192,"h":192},{"x":576,"y":192,"w":192,"h":192}]},"attack":{"fps":12,"loop":false,"frames":[{"x":0,"y":384,"w":192,"h":192},{"x":192,"y":384,"w":192,"h":192},{"x":384,"y":384,"w":192,"h":192},{"x":576,"y":384,"w":192,"h":192},{"x":768,"y":384,"w":192,"h":192},{"x":960,"y":384,"w":192,"h":192}]},"hurt":{"fps":12,"loop":false,"frames":[{"x":0,"y":576,"w":192,"h":192},{"x":192,"y":576,"w":192,"h":192}]},"down":{"fps":8,"loop":false,"frames":[{"x":0,"y":768,"w":192,"h":192},{"x":192,"y":768,"w":192,"h":192},{"x":384,"y":768,"w":192,"h":192},{"x":576,"y":768,"w":192,"h":192}]}},"telegraph":{"suggested_frame":"attack_02","also":["attack_01"],"note":"Red warning circle / grid and the purple smoke column are engine UI / independent skill VFX, not baked into these sprites. Suggested telegraph on attack_02 (wrath orb charged on the hand); attack_01 is the earlier arm-raise with no energy yet."},"hit_frames":{"primary":["attack_03"],"secondary":["attack_04"],"note":"attack_03 is the main energy burst (large swirl around the hand). attack_04 is the crescent follow-through still extended to the right."},"hover_px":null,"fx":{"attack_02":{"file":"fx/attack_02.png","bbox":{"x":99,"y":79,"w":43,"h":47},"pixels":1099,"img":"peacaf2_wrath_soul_fx_attack_02"},"attack_03":{"file":"fx/attack_03.png","bbox":{"x":83,"y":88,"w":66,"h":64},"pixels":1822,"img":"peacaf2_wrath_soul_fx_attack_03"},"attack_04":{"file":"fx/attack_04.png","bbox":{"x":105,"y":86,"w":49,"h":56},"pixels":1164,"img":"peacaf2_wrath_soul_fx_attack_04"},"attack_05":{"file":"fx/attack_05.png","bbox":{"x":120,"y":115,"w":18,"h":22},"pixels":105,"img":"peacaf2_wrath_soul_fx_attack_05"}}},"death_scythe":{"id":"death_scythe","name":"死神鐮","face":"R","fw":256,"fh":256,"anchor":[128,226],"anims":{"idle":{"fps":8,"loop":true,"frames":[{"x":0,"y":0,"w":256,"h":256},{"x":256,"y":0,"w":256,"h":256},{"x":512,"y":0,"w":256,"h":256},{"x":768,"y":0,"w":256,"h":256}]},"walk":{"fps":10,"loop":true,"frames":[{"x":0,"y":256,"w":256,"h":256},{"x":256,"y":256,"w":256,"h":256},{"x":512,"y":256,"w":256,"h":256},{"x":768,"y":256,"w":256,"h":256}]},"attack":{"fps":12,"loop":false,"frames":[{"x":0,"y":512,"w":256,"h":256},{"x":256,"y":512,"w":256,"h":256},{"x":512,"y":512,"w":256,"h":256},{"x":768,"y":512,"w":256,"h":256},{"x":1024,"y":512,"w":256,"h":256},{"x":1280,"y":512,"w":256,"h":256}]},"hurt":{"fps":12,"loop":false,"frames":[{"x":0,"y":768,"w":256,"h":256},{"x":256,"y":768,"w":256,"h":256}]},"down":{"fps":8,"loop":false,"frames":[{"x":0,"y":1024,"w":256,"h":256},{"x":256,"y":1024,"w":256,"h":256},{"x":512,"y":1024,"w":256,"h":256},{"x":768,"y":1024,"w":256,"h":256}]},"entrance":{"fps":8,"loop":false,"frames":[{"x":0,"y":1280,"w":256,"h":256},{"x":256,"y":1280,"w":256,"h":256},{"x":512,"y":1280,"w":256,"h":256},{"x":768,"y":1280,"w":256,"h":256}]},"skill1_紅圈蓄勢":{"fps":12,"loop":false,"frames":[{"x":0,"y":1536,"w":256,"h":256},{"x":256,"y":1536,"w":256,"h":256},{"x":512,"y":1536,"w":256,"h":256},{"x":768,"y":1536,"w":256,"h":256},{"x":1024,"y":1536,"w":256,"h":256},{"x":1280,"y":1536,"w":256,"h":256}]},"skill2_青刃橫斬":{"fps":12,"loop":false,"frames":[{"x":0,"y":1792,"w":256,"h":256},{"x":256,"y":1792,"w":256,"h":256},{"x":512,"y":1792,"w":256,"h":256},{"x":768,"y":1792,"w":256,"h":256},{"x":1024,"y":1792,"w":256,"h":256},{"x":1280,"y":1792,"w":256,"h":256}]}},"telegraph":{"attack":{"suggested_frame":"attack_01","also":["attack_00"],"note":"Scythe raised high in attack_01 (peak windup); attack_00 is the earlier raise. Engine UI, not baked."},"skill2_青刃橫斬":{"suggested_frame":"skill2_青刃橫斬_01","also":["skill2_青刃橫斬_02"],"note":"skill2_01 is the high raise; skill2_02 starts the cut."},"skill1_紅圈蓄勢":{"suggested_frame":"skill1_紅圈蓄勢_02","also":["skill1_紅圈蓄勢_03"],"overlay":"fx/skill1_紅圈示意_00.png … _05.png","note":"The 384×160 red oval is an engine telegraph layer, not baked into the body, and is not a verified hit radius. Peak charge poses are skill1_02/03 (largest soul flames). Place overlay with offset (-64, 90) so oval bottom-center (192, 136) sits on anchor (128, 226)."}},"hit_frames":{"attack":{"primary":["attack_03"],"secondary":[],"note":"attack_03 carries the green crescent slash on the scythe. attack_04/05 are recover with residual wisps."},"skill2_青刃橫斬":{"primary":["skill2_青刃橫斬_03"],"secondary":["skill2_青刃橫斬_04"],"note":"skill2_03 is the main cyan-green crescent (full arc). skill2_04 is the follow-through with the arc still extended; its hem is at y=227 (1px past the baseline)."}},"hover_px":null,"fx":{"idle_00":{"file":"fx/idle_00.png","bbox":{"x":42,"y":70,"w":151,"h":103},"pixels":569,"img":"peacaf2_death_scythe_fx_idle_00"},"idle_01":{"file":"fx/idle_01.png","bbox":{"x":40,"y":66,"w":152,"h":103},"pixels":560,"img":"peacaf2_death_scythe_fx_idle_01"},"idle_02":{"file":"fx/idle_02.png","bbox":{"x":41,"y":62,"w":152,"h":101},"pixels":544,"img":"peacaf2_death_scythe_fx_idle_02"},"idle_03":{"file":"fx/idle_03.png","bbox":{"x":40,"y":70,"w":154,"h":103},"pixels":581,"img":"peacaf2_death_scythe_fx_idle_03"},"walk_00":{"file":"fx/walk_00.png","bbox":{"x":38,"y":71,"w":162,"h":103},"pixels":580,"img":"peacaf2_death_scythe_fx_walk_00"},"walk_01":{"file":"fx/walk_01.png","bbox":{"x":38,"y":70,"w":162,"h":105},"pixels":600,"img":"peacaf2_death_scythe_fx_walk_01"},"walk_02":{"file":"fx/walk_02.png","bbox":{"x":37,"y":68,"w":164,"h":109},"pixels":604,"img":"peacaf2_death_scythe_fx_walk_02"},"walk_03":{"file":"fx/walk_03.png","bbox":{"x":44,"y":71,"w":154,"h":102},"pixels":642,"img":"peacaf2_death_scythe_fx_walk_03"},"attack_00":{"file":"fx/attack_00.png","bbox":{"x":37,"y":52,"w":149,"h":95},"pixels":461,"img":"peacaf2_death_scythe_fx_attack_00"},"attack_01":{"file":"fx/attack_01.png","bbox":{"x":41,"y":52,"w":86,"h":112},"pixels":486,"img":"peacaf2_death_scythe_fx_attack_01"},"attack_02":{"file":"fx/attack_02.png","bbox":{"x":23,"y":67,"w":173,"h":61},"pixels":193,"img":"peacaf2_death_scythe_fx_attack_02"},"attack_03":{"file":"fx/attack_03.png","bbox":{"x":35,"y":58,"w":192,"h":162},"pixels":3089,"img":"peacaf2_death_scythe_fx_attack_03"},"attack_04":{"file":"fx/attack_04.png","bbox":{"x":38,"y":73,"w":160,"h":102},"pixels":642,"img":"peacaf2_death_scythe_fx_attack_04"},"attack_05":{"file":"fx/attack_05.png","bbox":{"x":23,"y":60,"w":177,"h":85},"pixels":434,"img":"peacaf2_death_scythe_fx_attack_05"},"hurt_00":{"file":"fx/hurt_00.png","bbox":{"x":38,"y":122,"w":166,"h":18},"pixels":192,"img":"peacaf2_death_scythe_fx_hurt_00"},"hurt_01":{"file":"fx/hurt_01.png","bbox":{"x":39,"y":122,"w":167,"h":46},"pixels":257,"img":"peacaf2_death_scythe_fx_hurt_01"},"down_00":{"file":"fx/down_00.png","bbox":{"x":23,"y":67,"w":173,"h":61},"pixels":193,"img":"peacaf2_death_scythe_fx_down_00"},"down_01":{"file":"fx/down_01.png","bbox":{"x":39,"y":122,"w":167,"h":46},"pixels":257,"img":"peacaf2_death_scythe_fx_down_01"},"down_02":{"file":"fx/down_02.png","bbox":{"x":43,"y":123,"w":110,"h":67},"pixels":349,"img":"peacaf2_death_scythe_fx_down_02"},"down_03":{"file":"fx/down_03.png","bbox":{"x":51,"y":141,"w":17,"h":31},"pixels":197,"img":"peacaf2_death_scythe_fx_down_03"},"entrance_00":{"file":"fx/entrance_00.png","bbox":{"x":37,"y":68,"w":165,"h":126},"pixels":1293,"img":"peacaf2_death_scythe_fx_entrance_00"},"entrance_01":{"file":"fx/entrance_01.png","bbox":{"x":25,"y":77,"w":199,"h":139},"pixels":5542,"img":"peacaf2_death_scythe_fx_entrance_01"},"entrance_02":{"file":"fx/entrance_02.png","bbox":{"x":40,"y":75,"w":167,"h":141},"pixels":3299,"img":"peacaf2_death_scythe_fx_entrance_02"},"entrance_03":{"file":"fx/entrance_03.png","bbox":{"x":38,"y":68,"w":154,"h":96},"pixels":588,"img":"peacaf2_death_scythe_fx_entrance_03"},"skill1_紅圈蓄勢_00":{"file":"fx/skill1_紅圈蓄勢_00.png","bbox":{"x":37,"y":74,"w":157,"h":119},"pixels":603,"img":"peacaf2_death_scythe_fx_skill1_charge_00"},"skill1_紅圈蓄勢_01":{"file":"fx/skill1_紅圈蓄勢_01.png","bbox":{"x":34,"y":51,"w":162,"h":158},"pixels":2029,"img":"peacaf2_death_scythe_fx_skill1_charge_01"},"skill1_紅圈蓄勢_02":{"file":"fx/skill1_紅圈蓄勢_02.png","bbox":{"x":29,"y":50,"w":183,"h":167},"pixels":4083,"img":"peacaf2_death_scythe_fx_skill1_charge_02"},"skill1_紅圈蓄勢_03":{"file":"fx/skill1_紅圈蓄勢_03.png","bbox":{"x":27,"y":51,"w":178,"h":156},"pixels":3335,"img":"peacaf2_death_scythe_fx_skill1_charge_03"},"skill1_紅圈蓄勢_04":{"file":"fx/skill1_紅圈蓄勢_04.png","bbox":{"x":32,"y":57,"w":172,"h":135},"pixels":1457,"img":"peacaf2_death_scythe_fx_skill1_charge_04"},"skill1_紅圈蓄勢_05":{"file":"fx/skill1_紅圈蓄勢_05.png","bbox":{"x":35,"y":64,"w":160,"h":123},"pixels":721,"img":"peacaf2_death_scythe_fx_skill1_charge_05"},"skill2_青刃橫斬_00":{"file":"fx/skill2_青刃橫斬_00.png","bbox":{"x":38,"y":74,"w":155,"h":100},"pixels":584,"img":"peacaf2_death_scythe_fx_skill2_slash_00"},"skill2_青刃橫斬_01":{"file":"fx/skill2_青刃橫斬_01.png","bbox":{"x":43,"y":58,"w":138,"h":84},"pixels":384,"img":"peacaf2_death_scythe_fx_skill2_slash_01"},"skill2_青刃橫斬_02":{"file":"fx/skill2_青刃橫斬_02.png","bbox":{"x":29,"y":37,"w":162,"h":112},"pixels":493,"img":"peacaf2_death_scythe_fx_skill2_slash_02"},"skill2_青刃橫斬_03":{"file":"fx/skill2_青刃橫斬_03.png","bbox":{"x":28,"y":37,"w":200,"h":109},"pixels":3794,"img":"peacaf2_death_scythe_fx_skill2_slash_03"},"skill2_青刃橫斬_04":{"file":"fx/skill2_青刃橫斬_04.png","bbox":{"x":33,"y":60,"w":198,"h":145},"pixels":3449,"img":"peacaf2_death_scythe_fx_skill2_slash_04"},"skill2_青刃橫斬_05":{"file":"fx/skill2_青刃橫斬_05.png","bbox":{"x":36,"y":73,"w":154,"h":108},"pixels":683,"img":"peacaf2_death_scythe_fx_skill2_slash_05"},"skill1_紅圈示意":{"files":["fx/skill1_紅圈示意_00.png","fx/skill1_紅圈示意_01.png","fx/skill1_紅圈示意_02.png","fx/skill1_紅圈示意_03.png","fx/skill1_紅圈示意_04.png","fx/skill1_紅圈示意_05.png"],"canvas":[384,160],"overlay_anchor":[192,136],"paste_offset":[-64,90],"note":"Engine telegraph only; not a verified hit radius; not baked into body frames."}}},"tomb_captain":{"id":"tomb_captain","name":"復活的步兵隊長","face":"R","fw":256,"fh":256,"anchor":[128,218],"anims":{"idle":{"fps":8,"loop":true,"frames":[{"x":0,"y":0,"w":256,"h":256},{"x":256,"y":0,"w":256,"h":256},{"x":512,"y":0,"w":256,"h":256},{"x":768,"y":0,"w":256,"h":256}]},"walk":{"fps":10,"loop":true,"frames":[{"x":0,"y":256,"w":256,"h":256},{"x":256,"y":256,"w":256,"h":256},{"x":512,"y":256,"w":256,"h":256},{"x":768,"y":256,"w":256,"h":256}]},"attack":{"fps":12,"loop":false,"frames":[{"x":0,"y":512,"w":256,"h":256},{"x":256,"y":512,"w":256,"h":256},{"x":512,"y":512,"w":256,"h":256},{"x":768,"y":512,"w":256,"h":256},{"x":1024,"y":512,"w":256,"h":256},{"x":1280,"y":512,"w":256,"h":256}]},"hurt":{"fps":12,"loop":false,"frames":[{"x":0,"y":768,"w":256,"h":256},{"x":256,"y":768,"w":256,"h":256}]},"down":{"fps":8,"loop":false,"frames":[{"x":0,"y":1024,"w":256,"h":256},{"x":256,"y":1024,"w":256,"h":256},{"x":512,"y":1024,"w":256,"h":256},{"x":768,"y":1024,"w":256,"h":256}]},"entrance":{"fps":8,"loop":false,"frames":[{"x":0,"y":1280,"w":256,"h":256},{"x":256,"y":1280,"w":256,"h":256},{"x":512,"y":1280,"w":256,"h":256},{"x":768,"y":1280,"w":256,"h":256}]},"skill1_旋轉斬":{"fps":12,"loop":false,"frames":[{"x":0,"y":1536,"w":256,"h":256},{"x":256,"y":1536,"w":256,"h":256},{"x":512,"y":1536,"w":256,"h":256},{"x":768,"y":1536,"w":256,"h":256},{"x":1024,"y":1536,"w":256,"h":256},{"x":1280,"y":1536,"w":256,"h":256}]},"skill2_地面劍氣":{"fps":12,"loop":false,"frames":[{"x":0,"y":1792,"w":256,"h":256},{"x":256,"y":1792,"w":256,"h":256},{"x":512,"y":1792,"w":256,"h":256},{"x":768,"y":1792,"w":256,"h":256},{"x":1024,"y":1792,"w":256,"h":256},{"x":1280,"y":1792,"w":256,"h":256}]}},"telegraph":{"attack":{"suggested_frame":"attack_02","also":["attack_01"],"note":"Sword raised high in attack_02 (peak windup, 攻擊_03); attack_01 is the earlier raise. Engine UI, not baked."},"skill1_旋轉斬":{"suggested_frame":"skill1_旋轉斬_01","also":["skill1_旋轉斬_00"],"note":"skill1_01 is the high raise (same source as attack_02). skill1_02 starts the first crescent. The true spin arc is on 03–04."},"skill2_地面劍氣":{"suggested_frame":"skill2_地面劍氣_00","also":["skill2_地面劍氣_01"],"note":"skill2_00 is the ready pose (same source as entrance_03). skill2_01 plants the sword and the first ground burst appears. Red warning range is engine UI, not baked."}},"hit_frames":{"attack":{"primary":["attack_03"],"secondary":["attack_04"],"note":"attack_03 is the first downward crescent (攻擊_04). attack_04 is the wide follow-through slash (攻擊_05). Both arcs are in fx/."},"skill1_旋轉斬":{"primary":["skill1_旋轉斬_03"],"secondary":["skill1_旋轉斬_04","skill1_旋轉斬_02"],"note":"skill1_03 is the full surrounding spin arc (main hit). skill1_04 continues the arc (clipped at the original tile edge). skill1_02 is the first crescent, same source as skill2_05."},"skill2_地面劍氣":{"primary":["skill2_地面劍氣_02"],"secondary":["skill2_地面劍氣_01","skill2_地面劍氣_03"],"note":"skill2_02 carries the largest forward ground wave. skill2_01 is the plant burst; skill2_03 is the follow-through wave."}},"hover_px":null,"fx":{"attack_03":{"file":"fx/attack_03.png","bbox":{"x":188,"y":142,"w":40,"h":57},"pixels":892,"img":"peacaf2_tomb_captain_fx_attack_03"},"attack_04":{"file":"fx/attack_04.png","bbox":{"x":37,"y":137,"w":179,"h":53},"pixels":3500,"img":"peacaf2_tomb_captain_fx_attack_04"},"entrance_00":{"file":"fx/entrance_00.png","bbox":{"x":36,"y":120,"w":179,"h":90},"pixels":3867,"img":"peacaf2_tomb_captain_fx_entrance_00"},"entrance_01":{"file":"fx/entrance_01.png","bbox":{"x":41,"y":130,"w":171,"h":80},"pixels":3087,"img":"peacaf2_tomb_captain_fx_entrance_01"},"entrance_02":{"file":"fx/entrance_02.png","bbox":{"x":46,"y":171,"w":167,"h":45},"pixels":1307,"img":"peacaf2_tomb_captain_fx_entrance_02"},"entrance_03":{"file":"fx/entrance_03.png","bbox":{"x":66,"y":201,"w":137,"h":15},"pixels":739,"img":"peacaf2_tomb_captain_fx_entrance_03"},"skill1_旋轉斬_02":{"file":"fx/skill1_旋轉斬_02.png","bbox":{"x":100,"y":162,"w":126,"h":50},"pixels":1613,"img":"peacaf2_tomb_captain_fx_skill1_spin_02"},"skill1_旋轉斬_03":{"file":"fx/skill1_旋轉斬_03.png","bbox":{"x":33,"y":32,"w":173,"h":184},"pixels":3830,"img":"peacaf2_tomb_captain_fx_skill1_spin_03"},"skill1_旋轉斬_04":{"file":"fx/skill1_旋轉斬_04.png","bbox":{"x":23,"y":37,"w":203,"h":173},"pixels":6884,"img":"peacaf2_tomb_captain_fx_skill1_spin_04"},"skill2_地面劍氣_00":{"file":"fx/skill2_地面劍氣_00.png","bbox":{"x":66,"y":201,"w":137,"h":15},"pixels":739,"img":"peacaf2_tomb_captain_fx_skill2_wave_00"},"skill2_地面劍氣_01":{"file":"fx/skill2_地面劍氣_01.png","bbox":{"x":136,"y":178,"w":73,"h":32},"pixels":970,"img":"peacaf2_tomb_captain_fx_skill2_wave_01"},"skill2_地面劍氣_02":{"file":"fx/skill2_地面劍氣_02.png","bbox":{"x":98,"y":154,"w":123,"h":56},"pixels":2817,"img":"peacaf2_tomb_captain_fx_skill2_wave_02"},"skill2_地面劍氣_03":{"file":"fx/skill2_地面劍氣_03.png","bbox":{"x":99,"y":156,"w":126,"h":56},"pixels":2965,"img":"peacaf2_tomb_captain_fx_skill2_wave_03"},"skill2_地面劍氣_04":{"file":"fx/skill2_地面劍氣_04.png","bbox":{"x":106,"y":152,"w":112,"h":59},"pixels":2113,"img":"peacaf2_tomb_captain_fx_skill2_wave_04"},"skill2_地面劍氣_05":{"file":"fx/skill2_地面劍氣_05.png","bbox":{"x":100,"y":162,"w":126,"h":50},"pixels":1613,"img":"peacaf2_tomb_captain_fx_skill2_wave_05"}}},"tomb_banshee":{"id":"tomb_banshee","name":"報喪女妖","face":"R","fw":256,"fh":256,"anchor":[128,223],"anims":{"idle":{"fps":8,"loop":true,"frames":[{"x":0,"y":0,"w":256,"h":256},{"x":256,"y":0,"w":256,"h":256},{"x":512,"y":0,"w":256,"h":256},{"x":768,"y":0,"w":256,"h":256}]},"walk":{"fps":10,"loop":true,"frames":[{"x":0,"y":256,"w":256,"h":256},{"x":256,"y":256,"w":256,"h":256},{"x":512,"y":256,"w":256,"h":256},{"x":768,"y":256,"w":256,"h":256}]},"attack":{"fps":12,"loop":false,"frames":[{"x":0,"y":512,"w":256,"h":256},{"x":256,"y":512,"w":256,"h":256},{"x":512,"y":512,"w":256,"h":256},{"x":768,"y":512,"w":256,"h":256},{"x":1024,"y":512,"w":256,"h":256},{"x":1280,"y":512,"w":256,"h":256}]},"hurt":{"fps":12,"loop":false,"frames":[{"x":0,"y":768,"w":256,"h":256},{"x":256,"y":768,"w":256,"h":256}]},"down":{"fps":8,"loop":false,"frames":[{"x":0,"y":1024,"w":256,"h":256},{"x":256,"y":1024,"w":256,"h":256},{"x":512,"y":1024,"w":256,"h":256},{"x":768,"y":1024,"w":256,"h":256}]},"entrance":{"fps":8,"loop":false,"frames":[{"x":0,"y":1280,"w":256,"h":256},{"x":256,"y":1280,"w":256,"h":256},{"x":512,"y":1280,"w":256,"h":256},{"x":768,"y":1280,"w":256,"h":256}]},"skill1_青綠魂彈":{"fps":12,"loop":false,"frames":[{"x":0,"y":1536,"w":256,"h":256},{"x":256,"y":1536,"w":256,"h":256},{"x":512,"y":1536,"w":256,"h":256},{"x":768,"y":1536,"w":256,"h":256},{"x":1024,"y":1536,"w":256,"h":256},{"x":1280,"y":1536,"w":256,"h":256}]},"skill2_青藍魂爆":{"fps":12,"loop":false,"frames":[{"x":0,"y":1792,"w":256,"h":256},{"x":256,"y":1792,"w":256,"h":256},{"x":512,"y":1792,"w":256,"h":256},{"x":768,"y":1792,"w":256,"h":256},{"x":1024,"y":1792,"w":256,"h":256},{"x":1280,"y":1792,"w":256,"h":256}]}},"telegraph":{"attack":{"suggested_frame":"attack_01","also":["attack_02"],"note":"Hands rise in attack_01. Green slash appears on attack_02. Engine UI, not baked."},"skill1_青綠魂彈":{"suggested_frame":"skill1_青綠魂彈_01","also":["skill1_青綠魂彈_00"],"note":"Charge orb in the hands on 00–01. Release (spawn the projectile) is skill1_02."},"skill2_青藍魂爆":{"suggested_frame":"skill2_青藍魂爆_01","also":["skill2_青藍魂爆_00"],"note":"Charge orb on 00–01. Burst ignites on 02. Red warning range is engine UI, not baked."}},"hit_frames":{"attack":{"primary":["attack_03"],"secondary":["attack_04"],"note":"attack_03 is the first flying green crescent; attack_04 is the larger follow-through. Both in fx/. attack_05 is a fading trail."},"skill1_青綠魂彈":{"primary":["skill1_青綠魂彈_02"],"secondary":["skill1_青綠魂彈_03","skill1_青綠魂彈_04"],"note":"Release is skill1_02: spawn fx/projectile_青綠魂彈.png and let the engine fly it. The baked 3-bolt spread on 02–04 is also in fx/ (already removed from the body). Actual hit is when the projectile reaches the target."},"skill2_青藍魂爆":{"primary":["skill2_青藍魂爆_03"],"secondary":["skill2_青藍魂爆_02"],"note":"skill2_03 is the peak cyan-blue burst around her. skill2_02 is the first eruption. Flames are in fx/; the dress stays on the body."}},"hover_px":[4,7,6,7],"fx":{"attack_02":{"file":"fx/attack_02.png","bbox":{"x":165,"y":57,"w":44,"h":69},"pixels":919,"img":"peacaf2_tomb_banshee_fx_attack_02"},"attack_03":{"file":"fx/attack_03.png","bbox":{"x":176,"y":65,"w":47,"h":59},"pixels":809,"img":"peacaf2_tomb_banshee_fx_attack_03"},"attack_04":{"file":"fx/attack_04.png","bbox":{"x":177,"y":62,"w":54,"h":69},"pixels":1392,"img":"peacaf2_tomb_banshee_fx_attack_04"},"attack_05":{"file":"fx/attack_05.png","bbox":{"x":178,"y":58,"w":48,"h":63},"pixels":354,"img":"peacaf2_tomb_banshee_fx_attack_05"},"skill1_青綠魂彈_00":{"file":"fx/skill1_青綠魂彈_00.png","bbox":{"x":134,"y":70,"w":54,"h":57},"pixels":1198,"img":"peacaf2_tomb_banshee_fx_skill1_orb_00"},"skill1_青綠魂彈_01":{"file":"fx/skill1_青綠魂彈_01.png","bbox":{"x":108,"y":79,"w":124,"h":74},"pixels":2135,"img":"peacaf2_tomb_banshee_fx_skill1_orb_01"},"skill1_青綠魂彈_02":{"file":"fx/skill1_青綠魂彈_02.png","bbox":{"x":144,"y":52,"w":80,"h":92},"pixels":1068,"img":"peacaf2_tomb_banshee_fx_skill1_orb_02"},"skill1_青綠魂彈_03":{"file":"fx/skill1_青綠魂彈_03.png","bbox":{"x":167,"y":63,"w":58,"h":136},"pixels":1540,"img":"peacaf2_tomb_banshee_fx_skill1_orb_03"},"skill1_青綠魂彈_04":{"file":"fx/skill1_青綠魂彈_04.png","bbox":{"x":158,"y":69,"w":62,"h":102},"pixels":934,"img":"peacaf2_tomb_banshee_fx_skill1_orb_04"},"skill2_青藍魂爆_00":{"file":"fx/skill2_青藍魂爆_00.png","bbox":{"x":133,"y":79,"w":46,"h":66},"pixels":1027,"img":"peacaf2_tomb_banshee_fx_skill2_burst_00"},"skill2_青藍魂爆_01":{"file":"fx/skill2_青藍魂爆_01.png","bbox":{"x":124,"y":84,"w":50,"h":72},"pixels":1994,"img":"peacaf2_tomb_banshee_fx_skill2_burst_01"},"skill2_青藍魂爆_02":{"file":"fx/skill2_青藍魂爆_02.png","bbox":{"x":29,"y":127,"w":186,"h":90},"pixels":994,"img":"peacaf2_tomb_banshee_fx_skill2_burst_02"},"skill2_青藍魂爆_03":{"file":"fx/skill2_青藍魂爆_03.png","bbox":{"x":28,"y":106,"w":200,"h":113},"pixels":2720,"img":"peacaf2_tomb_banshee_fx_skill2_burst_03"},"projectile_青綠魂彈":{"file":"fx/projectile_青綠魂彈.png","anim_frames":["fx/projectile_青綠魂彈_00.png","fx/projectile_青綠魂彈_01.png","fx/projectile_青綠魂彈_02.png"],"canvas":[70,40],"anchor":[4,15],"spawn_on":"skill1_青綠魂彈_02","spawn_offset":[18,-117],"source_pixels":597,"note":"One flying bolt cut from the source 青綠魂彈_04 (upper-right isolated CC). Nothing invented. The baked skill shows a 3-bolt vertical spread; use this sprite and spawn three if the engine wants the same pattern, or one. Spawn on skill1_02 (release). spawn_offset is from the character anchor (128,223) to the charge-orb centroid on skill1_01. Place the projectile so its tail anchor sits on character_anchor + spawn_offset. Per-frame 3-bolt overlays remain in fx/skill1_青綠魂彈_02..04 and are already removed from the body.","img":"peacaf2_tomb_banshee_fx_proj","anim_imgs":["peacaf2_tomb_banshee_fx_proj_00","peacaf2_tomb_banshee_fx_proj_01","peacaf2_tomb_banshee_fx_proj_02"]}},"projectile":{"img":"peacaf2_tomb_banshee_fx_proj","anim_imgs":["peacaf2_tomb_banshee_fx_proj_00","peacaf2_tomb_banshee_fx_proj_01","peacaf2_tomb_banshee_fx_proj_02"],"canvas":[70,40],"anchor":[4,15],"spawn_on":"skill1_青綠魂彈_02","spawn_offset":[18,-117]}}}};
const F2STAGES = {peaca4:2560, peaca5:2560, peaca6:2560, peaca2b:1280};
const isF2 = n => !!F2STAGES[n || (typeof S0!=='undefined'&&S0&&S0.stage)];
const FLOAT = {ghost_caster:6, ghost_executor:7, tomb_banshee:6, ghost:6, ghost_chaser:7, tomb_bat:7};
const MELEE = {tomb_hound:1, ghost_executor:1, tomb_rat:1, tomb_bat:1, king_infantry:1, tomb_mimic:1, ghost:1, ghost_chaser:1, wrath_soul:1};
const MINI = {death_scythe:1, tomb_captain:1};
// T-109：中王體型放大（原本和玩家差不多高），腳底錨點不動
const MINI_SC = {death_scythe:1.35, tomb_captain:1.3};
const MINI_NAME = {death_scythe:'死神鐮', tomb_captain:'復活的步兵隊長'};
const miniSc = kind => MINI_SC[kind] || 1;
window.__miniSc = Object.assign(window.__miniSc||{}, MINI_SC);
// T-115：第七、八關一般小怪體型校準（腳底錨點不動）
const REG_SC = {tomb_hound:1.35, ghost_caster:1.2};
const regSc = kind => REG_SC[kind] || 1;
window.__regSc = Object.assign(window.__regSc||{}, REG_SC);
const F2HP = {
  tomb_hound:20000, ghost_caster:38000, ghost_executor:52000, wrath_soul:320000,
  death_scythe:1800000, tomb_captain:1450000, tomb_banshee:2900000
};
const F2DMG = {
  tomb_hound:[400,440,480], ghost_caster:[420,460,500], ghost_executor:[700,760,820],
  wrath_soul:[1100,1200,1350], death_scythe:[1250,1400,1600],
  tomb_captain:[1350,1500,1700], tomb_banshee:[1100,1250,1450]
};
const TRASH = {
  peaca4:[['tomb_hound',3],['tomb_rat',2],['ghost',1]],
  peaca5:[['king_infantry',2],['tomb_hound',2],['ghost_caster',1],['ghost',1]],
  peaca6:[['tomb_bat',2],['ghost',2],['tomb_hound',1],['king_infantry',1]],
  peaca2b:[['ghost',1]]
};
const FOUNTAIN = {x:1200, r:130}; // peaca6 方盆魂泉中心
function pickTrash(stage){
  const pool=TRASH[stage]||TRASH.peaca4;
  const flat=[];
  for(const [k,n] of pool) for(let i=0;i<n;i++) flat.push(k);
  return flat[Math.floor(Math.random()*flat.length)];
}
function sheetOf(kind){ return (PEACAF2_SHEETS.sheets||PEACAF2_SHEETS)[kind]; }
function animOf(kind,name){
  const sh=sheetOf(kind); if(!sh) return null;
  return (sh.anims&&sh.anims[name]) || null;
}
function frameIdxFromName(name){
  const m=String(name||'').match(/_(\d+)$/);
  return m?+m[1]:0;
}
function hitIndex(kind, animName, anim){
  if(anim&&anim.hit!=null) return anim.hit|0;
  if(anim&&anim.releaseFrame!=null) return anim.releaseFrame|0;
  const sh=sheetOf(kind);
  let rec=sh&&sh.hit_frames;
  if(rec&&rec[animName]) rec=rec[animName];
  const prim=rec&&rec.primary;
  if(Array.isArray(prim)&&prim[0]) return frameIdxFromName(prim[0]);
  const n=(anim&&anim.frames&&anim.frames.length)||6;
  return Math.min(n-1, Math.floor(n*0.55));
}
function animDur(anim){
  if(!anim||!anim.frames) return 0.4;
  return (anim.frames.length)/((anim.fps||8));
}

function installTables(){
  if(typeof STAGES!=='undefined'){
    STAGES.peaca4={img:'peaca4', ww:2560, name:'貝卡古墳・翼像墓道', layers:1};
    STAGES.peaca5={img:'peaca5', ww:2560, name:'貝卡古墳・暗廳圓台', layers:1};
    STAGES.peaca6={img:'peaca6', ww:2560, name:'貝卡古墳・魂泉庭', layers:1};
    STAGES.peaca2b={img:'peaca2b', ww:1280, name:'貝卡古墳・報喪祭殿', layers:1};
  }
  if(typeof ENDT!=='undefined'){
    ENDT.peaca4='peaca5'; ENDT.peaca5='peaca6'; ENDT.peaca6='peaca2b';
  }
  if(typeof MOBHP!=='undefined'){
    for(const k in F2HP) MOBHP[k]=F2HP[k];
  }
  if(typeof WAVESET!=='undefined'){
    WAVESET.peaca4=[
      {trig:0, lock:[0,0], spawn:[['tomb_hound',1],['tomb_hound',1],['tomb_hound',-1],['tomb_rat',1],['tomb_rat',-1],['ghost',1]], extra:0},
      {trig:1000, lock:[740,740], spawn:[['ghost_caster',1],['ghost_executor',-1],['ghost_chaser',1],['king_archer',-1],['ghost',1]], extra:1},
      {trig:1600, lock:[1100,1100], spawn:[['tomb_hound',1],['tomb_hound',-1],['tomb_mimic',1],['king_infantry',-1]], extra:0},
      {trig:1900, lock:[-1,-1], spawn:[['death_scythe',-1]], extra:0}
    ];
    WAVESET.peaca5=[
      {trig:0, lock:[0,0], spawn:[['king_infantry',1],['king_infantry',-1],['ghost_executor',1],['king_archer',1],['king_archer',-1]], extra:1},
      {trig:1100, lock:[740,740], spawn:[['ghost_caster',1],['ghost_caster',-1],['ghost_chaser',1],['tomb_hound',1],['tomb_hound',-1],['king_infantry',1]], extra:1},
      {trig:1900, lock:[-1,-1], spawn:[['tomb_captain',-1]], extra:0}
    ];
    WAVESET.peaca6=[
      {trig:0, lock:[0,0], spawn:[['tomb_bat',1],['tomb_bat',-1],['ghost',1],['ghost',-1],['ghost_executor',1]], extra:1},
      {trig:800, lock:[640,640], spawn:[['wrath_soul',1],['ghost_caster',-1],['king_infantry',1],['king_infantry',-1]], extra:0},
      {trig:1700, lock:[-1,-1], spawn:[['wrath_soul',1],['tomb_hound',1],['tomb_hound',-1],['king_archer',1],['ghost_chaser',-1]], extra:1}
    ];
    WAVESET.peaca2b=[];
  }
  if(typeof YBAND!=='undefined'){
    YBAND.peaca4=YBAND.peaca5=YBAND.peaca6=YBAND.peaca2b=[480,640];
  }
  if(typeof MUSIC!=='undefined'){
    MUSIC.peaca4=MUSIC.peaca5=MUSIC.peaca6=MUSIC.peaca2b='m_b4';
  }
}

function wrapAssets(){
  if(typeof m2Assets!=='function') return;
  const old=m2Assets;
  window.m2Assets=function(){
    const L=old();
    for(const s of Object.keys(F2STAGES)){
      L.push(s, s+'_sky', s+'_far', s+'_mid', s+'_ground', s+'_fg');
    }
    for(const k of Object.keys(F2HP)) L.push('peacaf2_'+k);
    L.push('peacaf2_banner','peacaf2_fountain');
    // fx images already named peacaf2_*_fx_*
    const seen={};
    for(const kind of Object.keys(PEACAF2_SHEETS.sheets||{})){
      const sh=sheetOf(kind);
      const fx=sh&&sh.fx||{};
      const add=nm=>{ if(nm&&!seen[nm]){ seen[nm]=1; L.push(nm); } };
      for(const rec of Object.values(fx)){
        if(!rec) continue;
        if(Array.isArray(rec)) rec.forEach(r=>r&&add(r.img));
        else { add(rec.img); (rec.anim_imgs||[]).forEach(add); }
      }
      if(sh&&sh.projectile){ add(sh.projectile.img); (sh.projectile.anim_imgs||[]).forEach(add); }
    }
    return L;
  };
}

function wrapOnStage(){
  if(typeof m2OnStage!=='function') return;
  const old=m2OnStage;
  window.m2OnStage=function(n){
    old(n);
    if(!isF2(n)) return;
    const s=S0,P=s.P;
    P.y=clamp(P.y,YMIN,YMAX);
    if(n==='peaca4'){ card(STAGES.peaca4.name,'PEACA TOMB II',1.8); setTimeout0(1.0,()=>sub('','階梯裂了。底下的魂火是青色的。',2.8)); }
    if(n==='peaca5'){ card(STAGES.peaca5.name,'PEACA TOMB II B2',1.6); setTimeout0(0.8,()=>sub('','近衛的旗還在暗廳裡。',2.4)); }
    if(n==='peaca6'){ card(STAGES.peaca6.name,'PEACA TOMB II B3',1.6); setTimeout0(0.8,()=>sub('','魂泉還活著。靠近一點，也許能緩一口氣。',2.4)); }
    if(n==='peaca2b'){ setupBanshee(); }
  };
}
function wrapSetStage(){
  if(typeof setStage!=='function') return;
  const old=setStage;
  window.setStage=function(n,opt){
    old(n,opt||{});
    if(S0) S0.miniBeaten=null;
    if(n==='peaca2b' && !(S0.boss&&S0.boss.peacaf2)) setupBanshee();
  };
}

function wrapSpawn(){
  if(typeof spawnMob!=='function') return;
  const old=spawnMob;
  window.spawnMob=function(kind,side){
    if(S0&&isF2(S0.stage)&&(kind==='sword'||kind==='bow')) kind=pickTrash(S0.stage);
    const m=old(kind,side);
    if(m&&(F2HP[kind]||(isF2(S0.stage)&&sheetOf(kind)))) decorateF2(m);
    return m;
  };
}
function wrapMob(){
  if(typeof mob!=='function') return;
  const old=mob;
  window.mob=function(kind,x,y){
    const m=old(kind,x,y);
    if(F2HP[kind]||(S0&&isF2(S0.stage)&&sheetOf(kind))) decorateF2(m);
    return m;
  };
}

function decorateF2(m){
  const kind=m.kind, sh=sheetOf(kind);
  if(!F2HP[kind] && !sh) return m;
  if(F2HP[kind]){
    const base=F2HP[kind];
    m.hp=m.hpmax=Math.round(base*(typeof DIF==='function'?DIF().hp:1));
  }
  m.peacaf2=1;
  m.anim=MINI[kind]||kind==='tomb_banshee'?'entrance':'idle';
  m.animT=S0?S0.t:0;
  m.frm=0; m.didHit=0;
  m.awake=kind!=='tomb_mimic';
  m.hover=typeof FLOAT[kind]==='number'?FLOAT[kind]:0;
  if(kind==='tomb_banshee' && Array.isArray((sh||{}).hover_px)) m.hover=6;
  m.r=MINI[kind]?Math.round(100*miniSc(kind)):(kind==='tomb_banshee'?88:(kind==='wrath_soul'?70:(kind==='ghost_executor'?50:0)));
  m.enter=!MINI[kind]&&kind!=='tomb_banshee'?m.enter:false;
  if(MINI[kind]){
    const cam=S0.cam||0;
    if(m.x>cam+W-120) m.x=cam+W-280;
    if(m.x<cam+120) m.x=cam+280;
    m.y=clamp(m.y||560, YMIN+8, YMAX-8);
    m.anim='entrance'; m.animT=S0.t; m.cd=1.2;
    const a=animOf(kind,'entrance');
    m.enterUntil=S0.t+animDur(a);
    if(kind==='death_scythe') setTimeout0(0.3,()=>sub('死神鐮','十字台上的影子，先落到你腳下。',2.2));
    if(kind==='tomb_captain') setTimeout0(0.3,()=>sub('復活的步兵隊長','近衛還在。旗，還在。',2.2));
    miniBossEnter(m);
  }
  if(kind==='tomb_hound' && m.enter){
    // 鑽地登場：先落到場內再冒出
    const cam=S0.cam||0;
    m.x=clamp(m.x<cam+640?cam+U(160,420):cam+W-U(160,420), cam+80, cam+W-80);
    m.enter=false; m.burrow=1; m.awake=0;
    m.burrowT=S0.t+0.7*(typeof DIF==='function'?(DIF().tele||1):1);
    S0.tele.push({x:m.x,y:m.y,r:70,t0:S0.t,t1:m.burrowT,dmg:0,big:false,nohurt:1});
    puff(m.x,m.y-4,10,[30,30,36],40,0.45,3);
  }
  return m;
}

function f2DrawBG(cx0,shy){
  const s=S0,n=s.stage,ww=F2STAGES[n];
  if(!ww) return false;
  const sky=IMG[n+'_sky'], far=IMG[n+'_far'], mid=IMG[n+'_mid'], ground=IMG[n+'_ground'];
  X.fillStyle='#000'; X.fillRect(0,0,W,H);
  const tile=(im,off)=>{
    if(!im||!im.width) return;
    const tw=im.width;
    let x=-(off%tw); if(x>0)x-=tw;
    while(x<W){ X.drawImage(im,0,0,tw,im.height,x,shy,tw,im.height); x+=tw; }
  };
  tile(sky, Math.floor(cx0*0.20));
  tile(far, Math.floor(cx0*0.40));
  if(mid&&mid.width) X.drawImage(mid,cx0,0,W,H,0,shy,W,H);
  if(ground&&ground.width) X.drawImage(ground,cx0,0,W,Math.min(320,ground.height),0,400+shy,W,Math.min(320,ground.height));
  return true;
}
function f2DrawFG(cx0,shy){
  const fg=IMG[S0.stage+'_fg'];
  if(!fg||!fg.width) return;
  X.drawImage(fg,cx0,0,W,H,0,shy,W,H);
  // planted banners
  if(S0.f2Banners){
    const im=IMG.peacaf2_banner;
    if(im&&im.width){
      for(const b of S0.f2Banners){
        if(S0.t>b.until) continue;
        X.drawImage(im, Math.round(b.x-cx0-im.width/2), Math.round(b.y-im.height+shy));
      }
    }
  }
}
function wrapDrawWorld(){
  if(typeof drawWorld!=='function') return;
  const old=drawWorld;
  window.drawWorld=function(){
    const s=S0;
    let patched=false;
    const orig=X.drawImage;
    if(s&&isF2(s.stage)){
      X.drawImage=function(){
        if(!patched && arguments[0]===IMG[STAGES[s.stage].img]){
          patched=true;
          const [shx,shy]=shakeOff(s.t);
          const cx0=clamp(Math.round(s.cam)+shx,0,CAMMAX);
          f2DrawBG(cx0, shy);
          return;
        }
        return orig.apply(this, arguments);
      };
    }
    let ret;
    try{ ret=old(); }
    finally{ X.drawImage=orig; }
    if(s&&isF2(s.stage)&&ret) f2DrawFG(ret[0], ret[1]);
    return ret;
  };
}

function f2Frame(kind, animName, t0, looping){
  const anim=animOf(kind,animName);
  if(!anim) return {anim:null,i:0};
  const n=anim.frames.length, fps=anim.fps||8;
  const elapsed=Math.max(0,(S0.t-t0));
  let i;
  if(anim.loop||looping) i=Math.floor(elapsed*fps)%n;
  else i=Math.min(n-1, Math.floor(elapsed*fps));
  return {anim,i,t:elapsed,n,fps};
}
function drawSheet(kind, animName, t0, sx, sy, face, opt){
  opt=opt||{};
  const sh=sheetOf(kind); if(!sh) return false;
  const ev=f2Frame(kind, animName, t0, opt.loop);
  const anim=ev.anim; if(!anim) return false;
  const fr=anim.frames[ev.i];
  const im=IMG['peacaf2_'+kind]; if(!im||!im.width) return false;
  const ax=sh.anchor[0], ay=sh.anchor[1];
  const hover=(opt.hover!=null?opt.hover:(FLOAT[kind]||0));
  const dw=fr.w, dh=fr.h;
  X.save();
  if(opt.alpha!=null) X.globalAlpha=opt.alpha;
  if(opt.flash) X.filter='brightness(1.8)';
  const dx=Math.round(sx), dy=Math.round(sy-hover);
  const sc=miniSc(kind)*regSc(kind), flip=(face||1)<0;
  if(flip || sc!==1){
    X.translate(dx,dy); X.scale(flip?-sc:sc, sc);
    X.drawImage(im, fr.x,fr.y,fr.w,fr.h, -ax, -ay, dw,dh);
  } else {
    X.drawImage(im, fr.x,fr.y,fr.w,fr.h, dx-ax, dy-ay, dw,dh);
  }
  X.restore();
  blitFx(kind, animName, ev.i, dx, dy, face, hover, sh, opt.alpha);
  return ev;
}
function blitFx(kind, animName, fi, dx, dy, face, hover, sh, alpha){
  const pack=sheetOf(kind); if(!pack||!pack.fx) return;
  let rec=null;
  const lst=pack.fx[animName];
  if(Array.isArray(lst)) rec=lst[fi];
  else {
    const key=animName+'_'+String(fi).padStart(2,'0');
    rec=pack.fx[key] || pack.fx[animName+'_'+fi];
  }
  if(!rec||!rec.img) return;
  const im=IMG[rec.img]; if(!im||!im.width) return;
  const ax=sh.anchor[0], ay=sh.anchor[1];
  // bbox-style: x,y is top-left on the canvas
  const ox=rec.x!=null?rec.x: (rec.bbox?rec.bbox.x:0);
  const oy=rec.y!=null?rec.y: (rec.bbox?rec.bbox.y:0);
  X.save();
  if(alpha!=null) X.globalAlpha=alpha;
  const py=dy-hover;
  const sc=miniSc(kind)*regSc(kind), flip=(face||1)<0;
  if(flip || sc!==1){
    X.translate(dx,py); X.scale(flip?-sc:sc, sc);
    X.drawImage(im, -ax+ox, -ay+oy);
  } else {
    X.drawImage(im, dx-ax+ox, py-ay+oy);
  }
  X.restore();
}

window.peacaf2Draw=function(m,ents,SX,shy,t){
  if(!m||m.gone) return false;
  if(!(F2HP[m.kind]||m.peacaf2)) return false;
  if(m.burrow && t<m.burrowT){
    // only a dark pit / smoke; no body yet
    ents.push([m.y, ()=>{
      X.save(); X.globalAlpha=0.7; X.fillStyle='rgb(20,24,28)';
      X.beginPath(); X.ellipse(SX(m.x), m.y+shy-2, 22, 8, 0, 0, Math.PI*2); X.fill(); X.restore();
    }]);
    return true;
  }
  if(m.kind==='tomb_banshee' && S0.boss && S0.boss.peacaf2){
    ents.push([m.y, ()=>drawF2Boss(m, SX(m.x), m.y+shy)]);
    shadowE(SX(m.x), m.y+shy, 84);
    return true;
  }
  ents.push([m.y, ()=>drawF2Mob(m, SX(m.x), m.y+shy, t)]);
  shadowE(SX(m.x), m.y+shy, MINI[m.kind]?Math.round(70*miniSc(m.kind)):(m.kind==='wrath_soul'?56:36), m.h||0);
  return true;
};
function currentAnim(m){
  if(m.dying||m.state==='down') return 'down';
  if(m.hurtUntil && S0.t<m.hurtUntil && !m.wind) return 'hurt';
  if(m.anim && m.anim!=='idle' && m.anim!=='walk' && m.anim!=='fly') return m.anim;
  if(m.wind>0) return m.skill||'attack';
  if(m.kind==='tomb_mimic'&&!m.awake) return 'idle';
  if(m.moving) return animOf(m.kind,'walk')?'walk':(animOf(m.kind,'fly')?'fly':'idle');
  return 'idle';
}
function drawF2Mob(m,sx,sy,t){
  let a=1;
  if(m.dying && Math.floor(t*20)%2) a=0.45;
  const name=currentAnim(m);
  const t0=(name==='attack'||name==='hurt'||name==='down'||name==='entrance'||(name&&name.indexOf('skill')===0))
    ?(m.animT||t):(m.moveT||0);
  const loop=name==='idle'||name==='walk'||name==='fly';
  drawSheet(m.kind,name,loop?0:t0,sx,sy-(m.h||0),m.face,{loop:loop,flash:t<m.flash,alpha:a,hover:m.hover||0});
}
function drawF2Boss(m,sx,sy){
  const t=S0.t,b=S0.boss;
  let name='idle',t0=m.animT||t,loop=true;
  if(m.dying){ name='down'; loop=false; t0=m.animT||m.dieT-1.0; }
  else if(b&&b.atk){ name=b.atk.anim||'attack'; loop=false; t0=b.atk.t0; }
  else if(m.anim==='entrance' && t<(m.enterUntil||0)){ name='entrance'; loop=false; t0=m.animT; }
  else if(m.hurtUntil && t<m.hurtUntil){ name='hurt'; loop=false; t0=m.hurtT0||t; }
  else if(m.moving){ name='walk'; loop=true; t0=0; }
  const a=m.dying?Math.max(0,1-(t-(m.dieT-1.6))/1.6):1;
  drawSheet('tomb_banshee',name,t0,sx,sy,m.face,{loop:loop,flash:t<m.flash,alpha:a,hover:m.hover||6});
}

// hook into existing peacaDraw/Step
function wrapPeacaHooks(){
  const od=window.peacaDraw;
  window.peacaDraw=function(m,ents,SX,shy,t){
    if(window.peacaf2Draw&&peacaf2Draw(m,ents,SX,shy,t)) return true;
    return od?od(m,ents,SX,shy,t):false;
  };
  const os=window.peacaStep;
  window.peacaStep=function(m,dt){
    if(window.peacaf2Step&&peacaf2Step(m,dt)) return true;
    return os?os(m,dt):false;
  };
}

window.peacaf2Step=function(m,dt){
  if(!m||!(F2HP[m.kind]||m.peacaf2)) return false;
  const s=S0,P=s.P,t=s.t,kind=m.kind;
  if(m.hp<=0 && !m.dying && kind!=='tomb_banshee' && typeof mobDie==='function') mobDie(m);
  if(m.dying && kind!=='tomb_banshee'){
    m.burrow=0;
    if(!m.dieT) m.dieT=t+0.5;
    if(m.state==='air'){
      m.vh=(m.vh||0)-1900*dt; m.h=(m.h||0)+m.vh*dt;
      if(m.h<=0){ m.h=0; m.state='down'; }
    } else m.state='down';
    if(t>=m.dieT) afterF2Kill(m);
    return true;
  }
  if(t<m.frz) return true;
  if(kind==='tomb_banshee') return true;
  if(m.burrow){
    if(t>=m.burrowT){ m.burrow=0; m.awake=1; m.state='walk'; m.cd=0.25; puff(m.x,m.y-8,12,[40,44,50],50,0.4,3); }
    return true;
  }
  if(m.enterUntil && t<m.enterUntil){ m.anim='entrance'; m.moving=false; m.wind=0; return true; }

  const want=P.x>=m.x?1:-1;
  if(m.state==='walk' && m.wind<=0){
    if(want!==m.face){ if(m.turnT<=0) m.turnT=TURN_DELAY; m.turnT-=dt; if(m.turnT<=0){m.face=want;m.turnT=0;} }
    else m.turnT=0;
  }
  if(m.state==='air'){
    m.x+=m.vx*dt; m.vh-=1900*dt; m.h+=m.vh*dt;
    if(m.h<=0){ m.h=0; puff(m.x,m.y-3,5,[180,200,200],40,0.4,3);
      if(!m.bounced){m.bounced=true;m.vh=200;m.vx*=0.4;} else {m.state='down';m.getup=t+U(0.8,1.2); if(m.dying)m.dieT=t+0.55;} }
    return true;
  }
  if(m.state==='down'){
    if(!m.dying && t>=m.getup){ m.state='walk'; m.cd=Math.max(m.cd,0.8); }
    return true;
  }
  if(m.state==='stun'){
    m.x+=m.vx*dt; m.vx*=Math.exp(-9*dt); if(t>=m.stun) m.state='walk';
    return true;
  }
  if(kind==='tomb_mimic' && !m.awake){
    if(m.enter){
      const gx=m.x<s.cam+640?s.cam+180:s.cam+W-180;
      if(Math.abs(gx-m.x)>8){ m.x+=Math.sign(gx-m.x)*220*dt; m.moving=true; }
      if(Math.abs(m.x-s.cam-640)<580) m.enter=false;
    } else m.moving=false;
    if(Math.abs(P.x-m.x)<130 && Math.abs(P.y-m.y)<40){ m.awake=1; m.cd=0.2; }
    return true;
  }
  if(m.state!=='walk') return true;
  if(MINI[kind]){ stepMini(m,dt); return true; }

  m.cd-=dt*(m.slowU>t&&m.slowK?0.6:1)*(DIF().spd||1);
  if(m.wind>0){
    m.wind-=dt; m.moving=false;
    const anim=animOf(kind,m.skill||'attack');
    const hi=hitIndex(kind,m.skill||'attack',anim);
    const fps=(anim&&anim.fps)||12;
    const elapsed=t-(m.animT||t);
    if(!m.didHit && elapsed>=hi/fps){ m.didHit=1; f2Strike(m); }
    if(m.wind<=0){ m.cd=U(2.0,3.6)*DIF().cd; m.skill=null; m.anim='idle'; }
    return true;
  }

  const dx=P.x-m.x, dy=P.y-m.y;
  let gx,gy,spd;
  if(kind==='ghost_caster' || kind==='king_archer'){
    const side=m.x<P.x?-1:1; gx=P.x+side*400; gy=P.y; spd=kind==='ghost_caster'?100:120;
  } else if(kind==='ghost_chaser'){
    gx=P.x; gy=P.y; spd=165;
  } else if(kind==='wrath_soul'){
    const side=m.x<P.x?-1:1; gx=P.x+side*140; gy=P.y; spd=90;
  } else if(kind==='ghost'||kind==='tomb_bat'){
    const side=m.x<P.x?-1:1; gx=P.x+side*80; gy=P.y; spd=kind==='ghost'?110:150;
  } else if(kind==='tomb_hound'){
    const side=m.x<P.x?-1:1; gx=P.x+side*70; gy=P.y; spd=190;
  } else {
    const side=m.x<P.x?-1:1;
    gx=P.x+side*90; gy=P.y; spd=145;
  }
  spd*=(DIF().spd||1);
  if(m.slowU>t) spd*=(m.slowK||0.7);
  if(s.lock){ const lo=s.lock[0]+70, hi=s.lock[1]+W-70; gx=clamp(gx,lo,hi); }
  if(m.enter && Math.abs(m.x-s.cam-640)<580) m.enter=false;
  if(m.enter) spd=220;
  const ddx=gx-m.x, ddy=gy-m.y, d=Math.hypot(ddx, ddy*1.6);
  m.moving=d>6;
  if(d>6){ m.x+=ddx/d*spd*dt; m.y+=ddy/d*spd*0.6*dt; }
  m.y=clamp(m.y,YMIN,YMAX);

  const meleeR=kind==='wrath_soul'?150:(kind==='ghost_executor'?130:(kind==='tomb_hound'?80:100));
  const inMelee=Math.abs(dx)<meleeR && Math.abs(dy)<24;
  const inBow=(kind==='ghost_caster'||kind==='king_archer') && Math.abs(dy)<18 && Math.abs(dx)<640 && Math.abs(dx)>150;
  const inR=(kind==='ghost_caster'||kind==='king_archer')?inBow:inMelee;
  if(inR && m.cd<=0 && m.face===want && !P.dead && !s.ritual && !s.trans){
    startF2Atk(m, kind==='ghost_chaser'?'chase':'attack');
  }
  if(s.lock && !m.enter) m.x=clamp(m.x, s.cam+24, s.cam+W-24);
  return true;
};

function startF2Atk(m, typ){
  const kind=m.kind;
  let skill='attack';
  m.didHit=0; m.skill=skill; m.anim=skill; m.animT=S0.t;
  const anim=animOf(kind,skill);
  m.wind=animDur(anim);
  if(typ==='chase'){
    const P=S0.P,t=S0.t;
    const teleT=0.75*(DIF().tele||1);
    S0.tele.push({x:P.x,y:P.y,r:92,t0:t,t1:t+teleT,dmg:Math.round(CH(F2DMG[kind]||[620,680])*(DIF().dmg||1))});
    m.wind=teleT+animDur(anim);
    m.animT=t+teleT;
  }
  if(kind==='wrath_soul'){
    const t=S0.t,P=S0.P;
    const teleT=1.00*(DIF().tele||1);
    S0.tele.push({x:P.x,y:P.y,r:140,t0:t,t1:t+teleT,dmg:Math.round(CH(F2DMG.wrath_soul)*(DIF().dmg||1)),big:true});
    // 紫柱（引擎特效，不烤進精靈）
    S0.fx.push({k:'ring',x:P.x,y:P.y,t0:t,col:[140,80,200],big:true});
  }
  if(kind==='ghost_executor'){
    const t=S0.t,P=S0.P;
    const teleT=0.75*(DIF().tele||1);
    S0.tele.push({x:P.x,y:P.y,r:110,t0:t,t1:t+teleT,dmg:Math.round(CH(F2DMG.ghost_executor)*(DIF().dmg||1))});
  }
}
function f2Strike(m){
  const s=S0,P=s.P,kind=m.kind;
  const dmg=Math.round(CH(F2DMG[kind]||[400,450,500])*(DIF().dmg||1)*(m.str?STR_DMG:1));
  if(kind==='ghost_caster' || kind==='king_archer'){
    if(kind==='king_archer' && typeof IMG!=='undefined' && IMG.peaca_king_archer_arrow){
      const sh=null;
      s.arrows.push({x:m.x+50*m.face,y:m.y,h:68,dir:m.face,hit:false,str:m.str,peaca:1,spd:820,dmg:dmg});
      return;
    }
    const pr=(sheetOf(kind)&&sheetOf(kind).projectile)||{};
    const off=pr.spawn_offset||[20,-45];
    s.arrows.push({x:m.x+off[0]*m.face, y:m.y, h:Math.max(40,-off[1]), dir:m.face, hit:false, peacaf2:1, caster:1, spd:700, dmg:dmg, img:pr.img});
    return;
  }
  const reach=kind==='wrath_soul'?180:(kind==='ghost_executor'?160:105);
  if(Math.abs(P.x-m.x)<reach && Math.abs(P.y-m.y)<36 && (P.x-m.x)*m.face>0 && P.h<70){
    m.recoil=S0.t;
    hurtP(dmg, P.x-30*m.face, P.y-78);
  }
}

function stepMini(m,dt){
  const s=S0,P=s.P,t=s.t,kind=m.kind;
  if(m.wind>0){
    m.wind-=dt; m.moving=false;
    // captain / reaper dash
    if(m.dashTo&&m.dashFrom){
      const u=clamp((t-m.animT-0.12)/0.35,0,1);
      const e=u*u*(3-2*u);
      m.x=m.dashFrom[0]+(m.dashTo[0]-m.dashFrom[0])*e;
      m.y=m.dashFrom[1]+(m.dashTo[1]-m.dashFrom[1])*e;
    }
    const anim=animOf(kind,m.skill||'attack');
    const hi=hitIndex(kind,m.skill||'attack',anim), fps=(anim&&anim.fps)||12;
    if(!m.didHit && (t-(m.animT||t))>=hi/fps){ m.didHit=1; miniHit(m); }
    if(m.wind<=0){
      // reaper: skill1 charge then auto skill2
      if(kind==='death_scythe' && m.skill==='skill1_紅圈蓄勢' && !m._chained){
        m._chained=1;
        startMiniSkill(m,'skill2_青刃橫斬');
        return;
      }
      m.cd=U(1.6,2.6)*DIF().cd; m.skill=null; m.anim='idle'; m.dashTo=null; m._chained=0;
    }
    return;
  }
  m.cd-=dt*(DIF().spd||1);
  const want=P.x>=m.x?1:-1;
  if(t-(m.turnT||0)>0.35){ m.face=want; m.turnT=t; }
  const spd=85*(DIF().spd||1);
  const gx=P.x-want*150, gy=P.y;
  const ddx=gx-m.x, ddy=gy-m.y, d=Math.hypot(ddx,ddy*1.6);
  m.moving=d>10;
  if(d>10){ m.x+=ddx/d*spd*dt; m.y+=ddy/d*spd*0.5*dt; }
  m.y=clamp(m.y,YMIN,YMAX);
  m.x=clamp(m.x,s.cam+80,s.cam+W-80);
  if(m.cd<=0 && !P.dead){
    m.atkSeq=(m.atkSeq||0)+1;
    let skill='attack';
    if(kind==='death_scythe'){
      skill = m.atkSeq%2===0 ? 'skill1_紅圈蓄勢' : 'attack';
    } else {
      skill = m.atkSeq%3===1 ? 'skill1_旋轉斬' : (m.atkSeq%3===2 ? 'skill2_地面劍氣' : 'attack');
    }
    if(!animOf(kind,skill)) skill='attack';
    startMiniSkill(m,skill);
  }
}
function startMiniSkill(m,skill){
  const t=S0.t,s=S0,P=s.P,kind=m.kind;
  m.skill=skill; m.anim=skill; m.animT=t; m.didHit=0; m.dashTo=null;
  m.wind=animDur(animOf(kind,skill));
  let teleT=Math.max(0.75, Math.min(0.85, m.wind*0.5))*(DIF().tele||1);
  if(kind==='death_scythe'||kind==='tomb_captain'){
    if((m.skill||'').indexOf('旋轉')>=0||(m.skill||'').indexOf('橫斬')>=0||(m.skill||'').indexOf('skill')>=0) teleT=1.15*(DIF().tele||1);
  }
  let tx=P.x, ty=P.y, r=130, big=true;
  if(kind==='death_scythe' && skill.indexOf('skill1')===0){
    tx=clamp((s.cam+W/2), s.cam+80, s.cam+W-80); r=260; // 幾乎覆滿十字台
    m.wind=teleT+0.05;
  } else if(kind==='death_scythe' && skill.indexOf('skill2')===0){
    tx=m.x+m.face*80; r=200;
  } else if(kind==='tomb_captain' && skill.indexOf('skill1')===0){
    tx=m.x; r=210;
    // 插旗
    s.f2Banners=s.f2Banners||[];
    s.f2Banners.push({x:m.x+m.face*40, y:m.y, until:t+3.2});
  } else if(kind==='tomb_captain' && skill.indexOf('skill2')===0){
    tx=m.x+m.face*160; r=150;
  } else if(kind==='tomb_captain' && skill==='attack' && m.atkSeq%2===0){
    // 衝刺帶劍弧
    m.dashFrom=[m.x,m.y];
    m.dashTo=[clamp(P.x-m.face*40,150,WW-150), clamp(P.y,YMIN+6,YMAX-6)];
    r=120;
  }
  s.tele.push({x:tx,y:ty,r:r,t0:t,t1:t+teleT,dmg:Math.round(CH(F2DMG[kind])*(DIF().dmg||1)),big:big});
}
function miniHit(m){
  const P=S0.P,kind=m.kind;
  if(kind==='death_scythe' && (m.skill||'').indexOf('skill1')===0) return; // 蓄勢不傷，等 skill2
  const dmg=Math.round(CH(F2DMG[kind])*(DIF().dmg||1));
  const reach=kind==='death_scythe'?240:200;
  if(Math.abs(P.x-m.x)<reach && Math.abs(P.y-m.y)<50 && P.h<80){
    hurtP(dmg,P.x,P.y-80); m.recoil=S0.t;
  }
}

function afterF2Kill(m){
  if(MINI[m.kind]){
    if(typeof m2Drop==='function') m2Drop(m);
    for(let i=0;i<4;i++) if(typeof lootPush==='function') lootPush('coin',m,{amt:Math.round(220*(DIF().gold||1)),vx:U(-240,240)});
  }
  kill(m);
}

// ---------- banshee ----------
function setupBanshee(){
  const s=S0,t=s.t;
  s.lock=[0,0];
  s.st={dmg:0,maxHit:0,hits:0,crits:0,zj:0,t0:t};
  s.bossT0=t;
  const m=mob('tomb_banshee', 900, 560);
  m.face=-1; m.enter=false; m.anim='entrance'; m.animT=t;
  m.enterUntil=t+animDur(animOf('tomb_banshee','entrance'));
  s.mobs.push(m);
  s.boss={m:m, peacaf2:1, nextAtk:t+2.8, atk:null, summoned:{}};
  s.P.hp=HPMAX; s.P.rh=Math.max(s.P.rh,1);
  card(STAGES.peaca2b.name,'THE BANSHEE',2.0);
  setTimeout0(0.4,()=>sub('報喪女妖','……是誰，把燈又點上了。',2.8));
}
function stepBanshee(dt){
  const s=S0,b=s.boss,t=s.t,P=s.P;
  if(!b||!b.peacaf2) return;
  stepF2Tele();
  const m=b.m;
  if(!m||m.gone) return;
  if(m.dying){ if(t>=m.dieT) m.gone=true; return; }
  if(t<m.frz) return;
  if(m.enterUntil && t<m.enterUntil){ m.moving=false; return; }
  const frac=m.hp/m.hpmax;
  if(frac<=0.70 && !b.summoned.p70){ b.summoned.p70=1; bansheeBurst(m,2,'ghost'); }
  if(frac<=0.40 && !b.summoned.p40){ b.summoned.p40=1; bansheeBurst(m,1,'ghost_chaser'); }
  if(b.atk){
    m.moving=false;
    const a=b.atk;
    if(a.k==='blink' && t>=a.t0+0.2 && !a.done){
      a.done=1; puff(m.x,m.y-50,16,[80,200,180],50,0.5,3);
      m.x=clamp(a.toX,140,WW-140); m.y=clamp(a.toY,YMIN+6,YMAX-6);
      puff(m.x,m.y-50,16,[80,200,180],50,0.5,3);
    }
    if(a.k==='bolt' && !a.fired && t>=a.hitAt){
      a.fired=1;
      bansheeBolt(m);
    }
    if(a.k==='burst' && !a.fired && t>=a.hitAt){
      a.fired=1;
      // 傷害已由紅圈結算；這裡補魂爆特效
      puff(a.tx||P.x,(a.ty||P.y)-20,20,[80,200,220],80,0.6,4);
    }
    if(t>=a.end){ b.atk=null; b.nextAtk=t+U(1.5,2.5)*DIF().cd; }
    return;
  }
  const want=P.x>=m.x?1:-1;
  if(t-(m.turnT||0)>0.35){ m.face=want; m.turnT=t; }
  const gx=P.x-want*220, d=Math.abs(gx-m.x);
  m.moving=d>18;
  if(d>18) m.x+=Math.sign(gx-m.x)*60*dt;
  m.x=clamp(m.x,140,WW-140);
  if(t>=b.nextAtk && !P.dead){
    const r=Math.random();
    if(r<0.38) bansheeStartBolt(m);
    else if(r<0.62) bansheeMelee(m);
    else bansheeBlink(m);
  }
}
function bansheeStartBolt(m){
  const t=S0.t,b=S0.boss;
  const anim=animOf('tomb_banshee','skill1_青綠魂彈');
  const dur=animDur(anim);
  const hi=hitIndex('tomb_banshee','skill1_青綠魂彈',anim), fps=(anim&&anim.fps)||12;
  b.atk={k:'bolt', anim:'skill1_青綠魂彈', t0:t, end:t+dur+0.1, hitAt:t+hi/fps, fired:0};
  m.anim='skill1_青綠魂彈'; m.animT=t;
}
function bansheeBolt(m){
  const s=S0,P=s.P;
  const pr=(sheetOf('tomb_banshee')&&sheetOf('tomb_banshee').projectile)||{};
  const off=pr.spawn_offset||[18,-117];
  const dmg=Math.round(CH(F2DMG.tomb_banshee)*(DIF().dmg||1));
  // 一發正式飛彈（設計允許 1 或 3；先出 1 發對準玩家）
  s.arrows.push({
    x:m.x+off[0]*m.face, y:m.y, h:Math.max(50,-off[1]),
    dir: Math.sign(P.x-m.x)||m.face,
    hit:false, peacaf2:1, banshee:1, spd:640, dmg:dmg,
    img: pr.img||'peacaf2_tomb_banshee_fx_projectile_orb'
  });
}
function bansheeMelee(m){
  const t=S0.t,P=S0.P,b=S0.boss,s=S0;
  const anim=animOf('tomb_banshee','attack');
  const dur=animDur(anim);
  b.atk={k:'melee', anim:'attack', t0:t, end:t+dur+0.1};
  m.anim='attack'; m.animT=t;
  const teleT=0.80*(DIF().tele||1);
  s.tele.push({x:P.x,y:P.y,r:110,t0:t,t1:t+teleT,dmg:Math.round(CH(F2DMG.tomb_banshee)*(DIF().dmg||1))});
}
function bansheeBlink(m){
  const t=S0.t,P=S0.P,b=S0.boss;
  b.atk={k:'blink', anim:'idle', t0:t, end:t+0.65,
    toX:clamp(P.x+CH([-1,1])*280,140,WW-140),
    toY:clamp(P.y+U(-30,30),YMIN+6,YMAX-6), done:0};
  m.anim='idle'; m.animT=t;
}
function bansheeBurst(m, n, kind){
  const s=S0,t=s.t,P=s.P;
  const anim=animOf('tomb_banshee','skill2_青藍魂爆');
  if(s.boss){
    const hi=hitIndex('tomb_banshee','skill2_青藍魂爆',anim), fps=(anim&&anim.fps)||12;
    s.boss.atk={k:'burst', anim:'skill2_青藍魂爆', t0:t, end:t+animDur(anim)+0.2, hitAt:t+hi/fps, fired:0, tx:P.x, ty:P.y};
    m.anim='skill2_青藍魂爆'; m.animT=t;
  }
  sub('報喪女妖','……哭出來。',1.6);
  const teleT=1.15*(DIF().tele||1);
  s.tele.push({x:P.x,y:P.y,r:160,t0:t,t1:t+teleT,dmg:Math.round(CH(F2DMG.tomb_banshee)*(DIF().dmg||1)),big:true});
  for(let i=0;i<n;i++){
    setTimeout0(0.55+i*0.2,()=>{
      if(!s.boss||!s.boss.m||s.boss.m.dying) return;
      const mm=mob(kind||'ghost', clamp(m.x+U(-260,260),80,WW-80), U(YMIN+8,YMAX-8));
      mm.enter=false; mm.summon=1; mm.face=P.x>mm.x?1:-1; mm.awake=1;
      s.mobs.push(mm);
      puff(mm.x,mm.y-40,14,[80,180,170],40,0.5,3);
    });
  }
}

function peacaf2BossDie(m){
  if(m.dying) return;
  const s=S0,t=s.t;
  m.dying=true; m.hp=Math.min(m.hp,0);
  m2BossLoot(m);
  m.dieT=t+2.0; m.anim='down'; m.animT=t; m.state='down';
  s.winT=t; s.boss.atk=null; s.tele=[]; shake(16,0.9); sfx('crit',0.7);
  for(const o of s.mobs) if(o!==m && !o.gone && !o.dying){ o.dying=true; o.state='down'; o.dieT=t+0.5; }
  card('勝利','VICTORY',3.0);
  setTimeout0(0.8,()=>sub('報喪女妖','……燈，可以滅了。',2.8));
}

function stepF2Tele(){
  const s=S0,t=s.t,P=s.P;
  if(!s) return;
  for(const c of s.tele){
    if(!c.done && t>=c.t1){
      c.done=true;
      if(c.nohurt || c.dmg===0){ continue; }
      shake(c.big?12:6,0.3);
      puff(c.x,c.y,c.big?22:9,[80,180,180],c.r,0.6,3);
      s.fx.push({k:'ring',x:c.x,y:c.y,t0:t,col:[80,200,200],big:!!c.big});
      if(!P.dead && teleIn(c,P) && !(c.g&&s.tg[c.g])){ if(c.g)s.tg[c.g]=1; teleHurtP(c,P); }
    }
  }
  s.tele=s.tele.filter(c=>t<c.t1+0.5);
}


// ---------- T-109：中王進入王戰模式（大血條＋王名），擊倒顯示「擊破」而不是一般的「勝利」 ----------
function miniBossEnter(m){
  const s=S0; if(!s||!m||s.boss) return;
  s.miniBeaten=null;
  s.boss={m:m, mini:1, fmini:1, name:MINI_NAME[m.kind]||m.kind, kneelUntil:-9, nextAtk:s.t+2, atk:null};
  s.bossT0=s.t;
  card(MINI_NAME[m.kind]||'中王','BOSS',1.6);
}
function miniBossTick(){
  const s=S0, b=s&&s.boss;
  if(!b||!b.fmini) return;
  const m=b.m;
  if(!m || m.gone || !s.mobs.includes(m)){ if(b.beaten) s.miniBeaten=s; s.boss=null; return; }
  if(m.dying && !b.beaten){ b.beaten=1; card('擊破', b.name, 2.4); shake(12,0.6); }
}
function wrapMiniCard(){
  if(window.card.__t109f) return;
  const oc=window.card;
  const f=function(txt,sb,dur){ const b=S0&&S0.boss; if(txt==='勝利'&&((b&&b.fmini&&b.beaten)||(S0&&S0.miniBeaten===S0))) return; return oc(txt,sb,dur); };
  f.__t109f=1; window.card=f;
}
function wrapMiniHUD(){
  if(window.drawHUD.__t109f) return;
  const oh=window.drawHUD;
  const f=function(){ const b=S0&&S0.boss, m=b&&b.fmini&&b.m; let g0;
    if(m){ g0=m.gone; m.gone=true; }
    try{ return oh.apply(this,arguments); } finally { if(m) m.gone=g0; } };
  f.__t109f=1; window.drawHUD=f;
}

function wrapStepBoss(){
  if(typeof stepBoss!=='function') return;
  const old=stepBoss;
  window.stepBoss=function(dt){
    if(S0&&S0.boss&&S0.boss.peacaf2){ stepBanshee(dt); return; }
    if(S0&&S0.boss&&S0.boss.fmini){ miniBossTick(); stepF2Tele(); return; }
    if(S0&&isF2(S0.stage)&&!S0.boss){ stepF2Tele(); return; }
    old(dt);
  };
}
function wrapBossDie(){
  if(typeof bossDie!=='function') return;
  const old=bossDie;
  window.bossDie=function(m){
    if(S0&&S0.boss&&S0.boss.peacaf2){ peacaf2BossDie(m); return; }
    old(m);
  };
  if(typeof drawBossBar==='function'){
    const ob=drawBossBar;
    window.drawBossBar=function(b){
      if(b&&b.fmini){
        const m=b.m,x0=360,x1=920,y=170;
        const f=clamp(m.hp/m.hpmax,0,1);
        const c=m.kind==='death_scythe'?[220,70,90]:[120,170,230];
        rrect(x0-8,y-18,x1+8,y+18,8,'rgba(12,12,20,0.85)',`rgb(${c[0]>>1},${c[1]>>1},${c[2]>>1})`,2);
        X.fillStyle='rgb(20,18,28)'; X.fillRect(x0,y-8,x1-x0,16);
        X.fillStyle=`rgb(${c[0]},${c[1]},${c[2]})`; X.fillRect(x0,y-8,Math.round((x1-x0)*f),16);
        X.fillStyle='rgba(255,255,255,0.35)'; X.fillRect(x0+Math.round((x1-x0)/2),y-8,2,16);
        T(`${Math.max(0,Math.round(m.hp)).toLocaleString('en-US')} / ${m.hpmax.toLocaleString('en-US')}`,640,y,FN(11),[255,255,255],2,[0,0,0],'mm');
        T(b.name,640,y+34,FS(20),[236,236,255],2,[0,0,0],'mm');
        return;
      }
      if(b&&b.peacaf2){
        const s=S0,m=b.m,x0=360,x1=920,y=170;
        const f=clamp(m.hp/m.hpmax,0,1);
        rrect(x0-8,y-18,x1+8,y+18,8,'rgba(8,20,20,0.85)','rgb(40,90,90)',2);
        X.fillStyle='rgb(16,28,28)'; X.fillRect(x0,y-8,x1-x0,16);
        X.fillStyle='rgb(70,200,180)'; X.fillRect(x0,y-8,Math.round((x1-x0)*f),16);
        T('報喪女妖',640,y-28,FS(20),[200,255,240],2,[0,0,0],'mm');
        return;
      }
      ob(b);
    };
  }
}
function wrapMobDie(){
  if(typeof mobDie!=='function') return;
  const old=mobDie;
  window.mobDie=function(m){
    if(m&&m.kind==='tomb_banshee' && S0&&S0.boss&&S0.boss.peacaf2){ peacaf2BossDie(m); return; }
    if(m&&F2HP[m.kind] && m.kind!=='tomb_banshee'){
      m.dying=true; m.state='down'; m.anim='down'; m.animT=S0.t; m.burrow=0;
      const a=animOf(m.kind,'down');
      m.dieT=S0.t+Math.max(0.45,animDur(a)+0.05);
      if(MINI[m.kind]) setTimeout0(0.2,()=>sub('', m.kind==='death_scythe'?'死神鐮倒下了。':'步兵隊長倒下了。',1.8));
      return;
    }
    old(m);
  };
}
function wrapHitMob(){
  if(typeof hitMob!=='function') return;
  const old=hitMob;
  window.hitMob=function(m,mv,ctx){
    const r=old(m,mv,ctx);
    if(m && m.peacaf2 && !m.dying){
      m.hurtUntil=S0.t+0.18; m.hurtT0=S0.t;
      if(m.kind==='tomb_mimic') m.awake=1;
      if(m.burrow) { m.burrow=0; m.awake=1; }
    }
    return r;
  };
}
function wrapDrawArrow(){
  const prev=window.spBolt;
  window.spBolt=function(ar,x,y){
    if(ar&&ar.peacaf2){
      const im=ar.img&&IMG[ar.img];
      if(im&&im.width){
        X.save();
        const ax=(ar.banshee?4:im.width/2), ay=(ar.banshee?15:im.height/2);
        if(ar.dir<0){ X.translate(x,0); X.scale(-1,1); X.drawImage(im, -ax, y-ay); }
        else X.drawImage(im, x-ax, y-ay);
        X.restore();
        return true;
      }
      // fallback orb
      nat(14,14,q=>{
        ell(q,1,1,13,13); q.fillStyle=ar.banshee?'rgb(80,220,190)':'rgb(120,60,160)'; q.fill();
        ell(q,4,4,10,10); q.fillStyle=ar.banshee?'rgb(200,255,230)':'rgb(200,160,230)'; q.fill();
      }, x, y, ar.dir>0);
      return true;
    }
    return prev?prev(ar,x,y):false;
  };
}

function stepFountain(dt){
  const s=S0; if(!s||s.stage!=='peaca6') return;
  const P=s.P,t=s.t;
  const near=!P.dead && Math.abs(P.x-FOUNTAIN.x)<FOUNTAIN.r;
  if(near && (!s.fountainCD || t>=s.fountainCD)){
    s.fountainUntil=t+4;
    s.fountainCD=t+16;
    s.fountainTick=t;
    sub('','魂泉的水聲近了。傷在慢慢退。',2.0);
    if(P.slowU) P.slowU=0;
    if(s.P) { /* cleanse mob slow on player if any */ }
  }
  if(s.fountainUntil && t<s.fountainUntil){
    if(t>=(s.fountainTick||0)){
      s.fountainTick=t+0.5;
      const hv=Math.round(HPMAX*0.025);
      P.hp=Math.min(HPMAX, P.hp+hv);
      if(hv) s.heals&&s.heals.push({t,v:hv});
    }
  }
}

function wrapM2Step(){
  if(typeof m2Step!=='function') return;
  const old=m2Step;
  window.m2Step=function(dt){
    old(dt);
    if(S0&&isF2(S0.stage)) stepFountain(dt);
  };
}

function wrapState(){
  const os=window.__state;
  if(typeof os==='function'){
    window.__state=function(){
      const r=os();
      if(r&&S0&&isF2(S0.stage)){
        r.peacaf2=1;
        r.kinds=(S0.mobs||[]).filter(m=>!m.gone).map(m=>m.kind+':'+(m.dying?'d':'')+Math.round(m.hp));
        r.arrows=(S0.arrows||[]).length;
        r.tele=(S0.tele||[]).length;
        if(S0.boss&&S0.boss.peacaf2) r.f2Boss={hp:S0.boss.m&&S0.boss.m.hp, atk:S0.boss.atk&&S0.boss.atk.k, p70:!!(S0.boss.summoned&&S0.boss.summoned.p70), p40:!!(S0.boss.summoned&&S0.boss.summoned.p40)};
        r.fountain=!!(S0.fountainUntil&&S0.t<S0.fountainUntil);
      }
      return r;
    };
  }
}

window.peacaf2Start=function(){
  if(typeof m2Begin!=='function'||typeof STG==='undefined') return false;
  const i=STG.findIndex(g=>g&&g.id==='peacaf2');
  if(i<1) return false;
  if(typeof setCL==='function'&&typeof CL==='function'){
    // 解鎖本關與前一關（貝卡古墳 1層）以便地圖可選；測試用
    if(CL(i-1)<=0) setCL(i-1,1);
    if(i>=2 && CL(i-2)<=0) setCL(i-2,1);
  }
  m2Begin(i,0);
  return true;
};
function hookQuery(){
  try{
    const q=new URLSearchParams(location.search);
    if(q.get('stage')==='peacaf2'||q.get('peacaf2')==='1'){
      const go=()=>{
        if(typeof m2Begin!=='function'||!SAVE){ setTimeout(go,200); return; }
        peacaf2Start();
      };
      setTimeout(go,800);
    }
  }catch(e){}
}

let _installed=false;
function install(){
  if(_installed) return;
  if(typeof STAGES==='undefined'||typeof m2Assets!=='function'||typeof drawWorld!=='function') return;
  _installed=true;
  installTables();
  wrapAssets();
  wrapOnStage();
  wrapSetStage();
  wrapMob();
  wrapSpawn();
  wrapDrawWorld();
  wrapPeacaHooks();
  wrapStepBoss();
  wrapBossDie();
  wrapMobDie();
  wrapHitMob();
  wrapDrawArrow();
  wrapM2Step();
  wrapState();
  wrapMiniCard();
  wrapMiniHUD();
  hookQuery();
  setTimeout(function(){ wrapMobDie(); wrapHitMob(); wrapStepBoss(); wrapBossDie(); wrapPeacaHooks(); }, 800);
}
if(document.readyState==='loading') document.addEventListener('DOMContentLoaded', install);
else install();
addEventListener('load', install);
let _tries=0;
const _iv=setInterval(function(){ install(); if(_installed||++_tries>80) clearInterval(_iv); }, 50);
})();
