/* _tabar.js（第九關「貝卡古墳・決戰」，stage9／2026-11-27）：最終王 塔巴勒塔斯（部位破壞戰）
   ・場地 tbr：圓形石殿（自己畫）；P2 王站上高台；P3 鏡頭上搖露出吊籠與殿頂金環；終局鏡頭拉遠。
   ・血量 480 萬（4 管）×難度；限時 6:00。部位：胸前金徽 30 萬／肩刺 左 15 萬＋右 15 萬（算 1 個部位）／獨角 25 萬／藍晶核心封環 40 萬（前三個斷完才解封，受到 ×1.5）。
   ・本體承傷：斷 0 個 10%、1 個 30%、2 個 50%、3 個 75%、核心斷了 100%；核心沒斷之前打不倒。
   ・部位只在「露出來」的時候吃傷害：P1 重踏後喘息（金徽降到地面高度）；P2 高台橫掃後俯身（肩刺）、角雷低頭瞄準（獨角）；P3 核心解封後一直露出。
   ・風暴每階段一次：全身轉橙金、全場紅格紋兩波、藍雷網、落地爆炸。金徽斷了：風暴時間 −40%、蓄力 +1 秒。
   ・獎勵：擊殺必掉 1 件「煉魔機心」（優先沒有的；困難以上 25% 再多 1 件）；每位英雄首殺必掉自己的專武（SP26–SP29）；
     之後專武 普通 10%／困難 16%／菁英 20%／地獄 22%／深淵 24%，四部位斷完越快越高（2:30 +8%、3:30 +5%、4:30 +2%），上限 35%。時間到依斷掉的部位數給獎勵。
   ・套裝掉落從第八關大巫妖搬到這裡（大巫妖不再掉套裝）。
   所有敵方招式都有紅圈預警；美術全部是使用者定稿原圖（包2修復／3／4／5／6／7），程式只做組合、換色（黃金態）與特效層。 */
'use strict';
(function(){
const D={"frames":{"idle_00":{"shoulder_L":[60,67],"shoulder_R":[344,95],"horn":[264,49],"chest":[272,199],"core":[241,298]},"idle_01":{"shoulder_L":[61,68],"shoulder_R":[340,99],"horn":[266,53],"chest":[274,203],"core":[243,296]},"idle_02":{"shoulder_L":[60,70],"shoulder_R":[341,105],"horn":[265,55],"chest":[273,206],"core":[243,294]},"idle_03":{"shoulder_L":[59,68],"shoulder_R":[342,103],"horn":[264,54],"chest":[272,205],"core":[242,300]},"walk_00":{"shoulder_L":[63,64],"shoulder_R":[346,107],"horn":[273,54],"chest":[281,206],"core":[244,299]},"walk_01":{"shoulder_L":[72,66],"shoulder_R":[355,114],"horn":[285,64],"chest":[293,213],"core":[246,301]},"walk_02":{"shoulder_L":[94,69],"shoulder_R":[367,134],"horn":[303,78],"chest":[303,229],"core":[242,309]},"walk_03":{"shoulder_L":[76,70],"shoulder_R":[356,118],"horn":[287,65],"chest":[295,214],"core":[242,294]},"attack_00":{"shoulder_L":[54,67],"shoulder_R":[340,112],"horn":[267,57],"chest":[275,207],"core":[244,291]},"attack_01":{"shoulder_L":[58,62],"shoulder_R":[335,120],"horn":[255,57],"chest":[263,197],"core":[219,284]},"attack_02":{"shoulder_L":[74,57],"shoulder_R":[340,123],"horn":[282,50],"core":[190,285]},"attack_03":{"shoulder_L":[49,47],"shoulder_R":[385,184],"horn":[252,56],"core":[169,298]},"attack_04":{"shoulder_L":[72,64],"shoulder_R":[283,130],"horn":[285,79],"core":[164,325]},"attack_05":{"shoulder_L":[57,69],"shoulder_R":[343,112],"horn":[270,58],"chest":[278,208],"core":[242,297]},"hurt_00":{"shoulder_L":[20,81],"shoulder_R":[321,90],"horn":[212,37],"core":[254,264]},"hurt_01":{"shoulder_L":[37,82],"shoulder_R":[313,99],"horn":[242,54],"chest":[266,193],"core":[241,294]},"stagger_00":{"shoulder_L":[24,78],"shoulder_R":[395,112],"horn":[224,48],"chest":[232,189],"core":[216,284]},"stagger_01":{"shoulder_L":[50,103],"shoulder_R":[386,158],"horn":[248,105],"chest":[256,257],"core":[206,336]},"stagger_02":{"shoulder_L":[63,132],"shoulder_R":[299,139],"horn":[266,141],"chest":[274,291],"core":[213,358]},"stagger_03":{"shoulder_L":[51,77],"shoulder_R":[338,107],"horn":[268,52],"chest":[276,195],"core":[245,295]},"entrance_00":{},"entrance_01":{},"entrance_02":{},"entrance_03":{},"stomp_00":{"shoulder_L":[63,64],"shoulder_R":[345,107],"horn":[259,61],"chest":[280,205],"core":[243,297]},"stomp_01":{"shoulder_L":[72,66],"shoulder_R":[349,115],"horn":[263,72],"chest":[291,213],"core":[244,301]},"stomp_02":{"shoulder_L":[94,69],"shoulder_R":[363,134],"horn":[254,86],"chest":[301,227],"core":[240,315]},"stomp_03":{"shoulder_L":[70,152],"shoulder_R":[343,211],"horn":[260,180],"core":[207,378]},"stomp_04":{"shoulder_L":[59,136],"shoulder_R":[340,169],"horn":[257,134],"chest":[262,308],"core":[222,377]},"stomp_05":{"shoulder_L":[70,152],"shoulder_R":[343,211],"horn":[260,180],"core":[207,378]},"slam_00":{"shoulder_L":[54,67],"shoulder_R":[333,112],"horn":[255,64],"chest":[274,206],"core":[245,300]},"slam_01":{"shoulder_L":[46,103],"shoulder_R":[386,158],"horn":[255,110],"chest":[254,255],"core":[203,341]},"slam_02":{"shoulder_L":[22,80],"shoulder_R":[395,112],"horn":[222,53],"chest":[230,188],"core":[214,278]},"slam_03":{"shoulder_L":[70,152],"shoulder_R":[343,211],"horn":[260,180],"core":[207,378]},"slam_04":{"shoulder_L":[59,136],"shoulder_R":[340,169],"horn":[257,134],"chest":[262,308],"core":[222,377]},"slam_05":{"shoulder_L":[60,67],"shoulder_R":[344,95],"horn":[256,55],"chest":[271,198],"core":[240,295]},"pant_00":{"shoulder_L":[70,152],"shoulder_R":[343,211],"horn":[260,180],"core":[207,378]},"pant_01":{"shoulder_L":[59,136],"shoulder_R":[340,169],"horn":[257,134],"chest":[262,308],"core":[222,377]},"pant_02":{"shoulder_L":[70,152],"shoulder_R":[343,211],"horn":[260,180],"core":[207,378]},"pant_03":{"shoulder_L":[59,136],"shoulder_R":[340,169],"horn":[257,134],"chest":[262,308],"core":[222,377]},"skyswipe_00":{"shoulder_L":[60,67],"shoulder_R":[344,95],"horn":[256,55],"chest":[271,198],"core":[240,295]},"skyswipe_01":{"shoulder_L":[59,62],"shoulder_R":[331,120],"horn":[254,64],"chest":[262,197],"core":[215,290]},"skyswipe_02":{"shoulder_L":[46,103],"shoulder_R":[386,158],"horn":[255,110],"chest":[254,255],"core":[203,341]},"skyswipe_03":{"shoulder_L":[22,80],"shoulder_R":[395,112],"horn":[222,53],"chest":[230,188],"core":[214,278]},"skyswipe_04":{"shoulder_L":[46,103],"shoulder_R":[386,158],"horn":[255,110],"chest":[254,255],"core":[203,341]},"skyswipe_05":{"shoulder_L":[61,68],"shoulder_R":[340,99],"horn":[256,57],"chest":[272,201],"core":[243,297]},"hornbolt_00":{"shoulder_L":[60,67],"shoulder_R":[344,95],"horn":[256,55],"chest":[271,198],"core":[240,295]},"hornbolt_01":{"shoulder_L":[54,67],"shoulder_R":[333,112],"horn":[255,64],"chest":[274,206],"core":[245,300]},"hornbolt_02":{"shoulder_L":[74,57],"shoulder_R":[340,123],"horn":[234,54],"chest":[242,190],"core":[190,291]},"hornbolt_03":{"shoulder_L":[49,47],"shoulder_R":[385,185],"horn":[249,66],"chest":[268,190],"core":[166,301]},"hornbolt_04":{"shoulder_L":[20,81],"shoulder_R":[321,90],"horn":[238,43],"chest":[250,155],"core":[252,261]},"hornbolt_05":{"shoulder_L":[59,68],"shoulder_R":[342,103],"horn":[256,60],"chest":[270,204],"core":[241,297]},"cagegrab_00":{"shoulder_L":[36,63],"shoulder_R":[356,84],"horn":[247,57],"chest":[270,199],"core":[236,310]},"cagegrab_01":{"shoulder_L":[36,63],"shoulder_R":[356,84],"horn":[247,57],"chest":[270,199],"core":[236,310]},"cagegrab_02":{"shoulder_L":[36,63],"shoulder_R":[353,64],"horn":[247,57],"chest":[270,199],"core":[236,310]},"cagegrab_03":{"shoulder_L":[36,63],"shoulder_R":[354,64],"horn":[247,57],"chest":[270,199],"core":[236,310]},"cagegrab_04":{"shoulder_L":[36,63],"shoulder_R":[353,64],"horn":[247,57],"chest":[270,199],"core":[236,310]},"cagegrab_05":{"shoulder_L":[36,63],"shoulder_R":[356,84],"horn":[247,57],"chest":[270,199],"core":[236,310]},"corepulse_00":{"shoulder_L":[36,63],"shoulder_R":[356,84],"horn":[247,57],"chest":[270,199],"core":[236,310]},"corepulse_01":{"shoulder_L":[36,63],"shoulder_R":[356,84],"horn":[247,57],"chest":[270,199],"core":[236,310]},"corepulse_02":{"shoulder_L":[30,63],"shoulder_R":[356,84],"horn":[247,57],"chest":[270,199],"core":[236,310]},"corepulse_03":{"shoulder_L":[34,63],"shoulder_R":[356,84],"horn":[247,57],"chest":[270,199],"core":[236,310]},"corepulse_04":{"shoulder_L":[36,63],"shoulder_R":[356,84],"horn":[247,57],"chest":[270,199],"core":[236,310]},"corepulse_05":{"shoulder_L":[36,63],"shoulder_R":[356,84],"horn":[247,57],"chest":[270,199],"core":[236,310]},"storm_00":{"shoulder_L":[36,63],"shoulder_R":[356,84],"horn":[247,57],"chest":[270,199],"core":[236,310]},"storm_01":{"shoulder_L":[36,63],"shoulder_R":[356,84],"horn":[247,57],"chest":[270,199],"core":[236,310]},"storm_02":{"shoulder_L":[36,63],"shoulder_R":[356,84],"horn":[247,57],"chest":[270,199],"core":[236,310]},"storm_03":{"shoulder_L":[36,63],"shoulder_R":[356,84],"horn":[247,57],"chest":[270,199],"core":[236,310]},"storm_04":{"shoulder_L":[36,63],"shoulder_R":[356,84],"horn":[247,57],"chest":[270,199],"core":[236,310]},"storm_05":{"shoulder_L":[51,77],"shoulder_R":[338,107],"horn":[268,52],"chest":[276,195],"core":[245,295]}},"rects":{"corepulse_03|shoulder_L|I":[0,0,163,120],"corepulse_03|shoulder_L|B":[164,0,163,120],"stomp_02|shoulder_L|I":[328,0,161,117],"stomp_02|shoulder_L|B":[490,0,161,117],"walk_02|shoulder_L|I":[652,0,166,116],"walk_02|shoulder_L|B":[819,0,166,116],"stomp_04|horn|I":[986,0,40,116],"stomp_04|horn|B":[1027,0,40,116],"slam_04|horn|I":[1068,0,40,116],"slam_04|horn|B":[1109,0,40,116],"pant_01|horn|I":[1150,0,40,116],"pant_01|horn|B":[1191,0,40,116],"pant_03|horn|I":[1232,0,40,116],"pant_03|horn|B":[1273,0,40,116],"corepulse_02|shoulder_L|I":[1314,0,167,116],"corepulse_02|shoulder_L|B":[1482,0,167,116],"attack_01|shoulder_L|I":[1650,0,168,115],"attack_01|shoulder_L|B":[1819,0,168,115],"hurt_01|shoulder_L|I":[0,121,168,115],"hurt_01|shoulder_L|B":[169,121,168,115],"stagger_01|shoulder_L|I":[338,121,165,115],"stagger_01|shoulder_L|B":[504,121,165,115],"stagger_00|shoulder_L|I":[670,121,166,114],"stagger_00|shoulder_L|B":[837,121,166,114],"stagger_03|shoulder_L|I":[1004,121,168,114],"stagger_03|shoulder_L|B":[1173,121,168,114],"slam_01|shoulder_L|I":[1342,121,164,114],"slam_01|shoulder_L|B":[1507,121,164,114],"skyswipe_01|shoulder_L|I":[1672,121,165,114],"skyswipe_01|shoulder_L|B":[1838,121,165,114],"skyswipe_02|shoulder_L|I":[0,237,164,114],"skyswipe_02|shoulder_L|B":[165,237,164,114],"skyswipe_04|shoulder_L|I":[330,237,164,114],"skyswipe_04|shoulder_L|B":[495,237,164,114],"storm_05|shoulder_L|I":[660,237,168,114],"storm_05|shoulder_L|B":[829,237,168,114],"storm_05|shoulder_L|GI":[998,237,168,114],"storm_05|shoulder_L|GB":[1167,237,168,114],"attack_04|shoulder_L|I":[1336,237,166,113],"attack_04|shoulder_L|B":[1503,237,166,113],"stagger_02|shoulder_L|I":[1670,237,166,113],"stagger_02|shoulder_L|B":[1837,237,166,113],"stomp_03|shoulder_L|I":[0,352,166,113],"stomp_03|shoulder_L|B":[167,352,166,113],"stomp_04|shoulder_L|I":[334,352,166,113],"stomp_04|shoulder_L|B":[501,352,166,113],"stomp_05|shoulder_L|I":[668,352,166,113],"stomp_05|shoulder_L|B":[835,352,166,113],"slam_03|shoulder_L|I":[1002,352,166,113],"slam_03|shoulder_L|B":[1169,352,166,113],"slam_04|shoulder_L|I":[1336,352,166,113],"slam_04|shoulder_L|B":[1503,352,166,113],"pant_00|shoulder_L|I":[1670,352,166,113],"pant_00|shoulder_L|B":[1837,352,166,113],"pant_01|shoulder_L|I":[0,466,166,113],"pant_01|shoulder_L|B":[167,466,166,113],"pant_02|shoulder_L|I":[334,466,166,113],"pant_02|shoulder_L|B":[501,466,166,113],"pant_03|shoulder_L|I":[668,466,166,113],"pant_03|shoulder_L|B":[835,466,166,113],"attack_03|shoulder_L|I":[1002,466,162,112],"attack_03|shoulder_L|B":[1165,466,162,112],"slam_02|shoulder_L|I":[1328,466,166,112],"slam_02|shoulder_L|B":[1495,466,166,112],"skyswipe_03|shoulder_L|I":[1662,466,166,112],"skyswipe_03|shoulder_L|B":[1829,466,166,112],"hornbolt_03|shoulder_L|I":[0,580,167,112],"hornbolt_03|shoulder_L|B":[168,580,167,112],"walk_03|shoulder_L|I":[336,580,167,109],"walk_03|shoulder_L|B":[504,580,167,109],"cagegrab_00|shoulder_L|I":[672,580,161,109],"cagegrab_00|shoulder_L|B":[834,580,161,109],"cagegrab_01|shoulder_L|I":[996,580,161,109],"cagegrab_01|shoulder_L|B":[1158,580,161,109],"cagegrab_02|shoulder_L|I":[1320,580,161,109],"cagegrab_02|shoulder_L|B":[1482,580,161,109],"cagegrab_02|shoulder_R|I":[1644,580,118,109],"cagegrab_02|shoulder_R|B":[1763,580,118,109],"cagegrab_03|shoulder_L|I":[1882,580,161,109],"cagegrab_03|shoulder_L|B":[0,693,161,109],"cagegrab_03|shoulder_R|I":[162,693,117,109],"cagegrab_03|shoulder_R|B":[280,693,117,109],"cagegrab_04|shoulder_L|I":[398,693,161,109],"cagegrab_04|shoulder_L|B":[560,693,161,109],"cagegrab_04|shoulder_R|I":[722,693,118,109],"cagegrab_04|shoulder_R|B":[841,693,118,109],"cagegrab_05|shoulder_L|I":[960,693,161,109],"cagegrab_05|shoulder_L|B":[1122,693,161,109],"corepulse_00|shoulder_L|I":[1284,693,161,109],"corepulse_00|shoulder_L|B":[1446,693,161,109],"corepulse_01|shoulder_L|I":[1608,693,161,109],"corepulse_01|shoulder_L|B":[1770,693,161,109],"corepulse_04|shoulder_L|I":[0,803,161,109],"corepulse_04|shoulder_L|B":[162,803,161,109],"corepulse_05|shoulder_L|I":[324,803,161,109],"corepulse_05|shoulder_L|B":[486,803,161,109],"storm_00|shoulder_L|I":[648,803,161,109],"storm_00|shoulder_L|B":[810,803,161,109],"storm_00|shoulder_L|GI":[972,803,161,109],"storm_00|shoulder_L|GB":[1134,803,161,109],"storm_01|shoulder_L|I":[1296,803,161,109],"storm_01|shoulder_L|B":[1458,803,161,109],"storm_01|shoulder_L|GI":[1620,803,161,109],"storm_01|shoulder_L|GB":[1782,803,161,109],"storm_02|shoulder_L|I":[0,913,161,109],"storm_02|shoulder_L|B":[162,913,161,109],"storm_02|shoulder_L|GI":[324,913,161,109],"storm_02|shoulder_L|GB":[486,913,161,109],"storm_03|shoulder_L|I":[648,913,161,109],"storm_03|shoulder_L|B":[810,913,161,109],"storm_03|shoulder_L|GI":[972,913,161,109],"storm_03|shoulder_L|GB":[1134,913,161,109],"storm_04|shoulder_L|I":[1296,913,161,109],"storm_04|shoulder_L|B":[1458,913,161,109],"storm_04|shoulder_L|GI":[1620,913,161,109],"storm_04|shoulder_L|GB":[1782,913,161,109],"idle_03|shoulder_L|I":[0,1023,162,108],"idle_03|shoulder_L|B":[163,1023,162,108],"hornbolt_05|shoulder_L|I":[326,1023,162,108],"hornbolt_05|shoulder_L|B":[489,1023,162,108],"walk_01|shoulder_L|I":[652,1023,166,107],"walk_01|shoulder_L|B":[819,1023,166,107],"stomp_01|shoulder_L|I":[986,1023,156,107],"stomp_01|shoulder_L|B":[1143,1023,156,107],"idle_00|shoulder_L|I":[1300,1023,162,106],"idle_00|shoulder_L|B":[1463,1023,162,106],"idle_01|shoulder_L|I":[1626,1023,161,106],"idle_01|shoulder_L|B":[1788,1023,161,106],"walk_00|shoulder_L|I":[0,1132,162,106],"walk_00|shoulder_L|B":[163,1132,162,106],"attack_00|shoulder_L|I":[326,1132,162,106],"attack_00|shoulder_L|B":[489,1132,162,106],"attack_05|shoulder_L|I":[652,1132,161,106],"attack_05|shoulder_L|B":[814,1132,161,106],"hurt_00|shoulder_L|I":[976,1132,160,106],"hurt_00|shoulder_L|B":[1137,1132,160,106],"stomp_00|shoulder_L|I":[1298,1132,161,106],"stomp_00|shoulder_L|B":[1460,1132,161,106],"slam_00|shoulder_L|I":[1622,1132,161,106],"slam_00|shoulder_L|B":[1784,1132,161,106],"slam_05|shoulder_L|I":[0,1239,161,106],"slam_05|shoulder_L|B":[162,1239,161,106],"skyswipe_00|shoulder_L|I":[324,1239,161,106],"skyswipe_00|shoulder_L|B":[486,1239,161,106],"skyswipe_05|shoulder_L|I":[648,1239,160,106],"skyswipe_05|shoulder_L|B":[809,1239,160,106],"hornbolt_00|shoulder_L|I":[970,1239,161,106],"hornbolt_00|shoulder_L|B":[1132,1239,161,106],"hornbolt_01|shoulder_L|I":[1294,1239,161,106],"hornbolt_01|shoulder_L|B":[1456,1239,161,106],"hornbolt_04|shoulder_L|I":[1618,1239,162,106],"hornbolt_04|shoulder_L|B":[1781,1239,162,106],"idle_02|shoulder_L|I":[0,1346,162,105],"idle_02|shoulder_L|B":[163,1346,162,105],"corepulse_02|shoulder_R|I":[326,1346,119,96],"corepulse_02|shoulder_R|B":[446,1346,119,96],"walk_00|horn|I":[566,1346,48,94],"walk_00|horn|B":[615,1346,48,94],"stagger_01|horn|I":[664,1346,56,94],"stagger_01|horn|B":[721,1346,56,94],"idle_02|horn|I":[778,1346,50,93],"idle_02|horn|B":[829,1346,50,93],"idle_03|horn|I":[880,1346,48,93],"idle_03|horn|B":[929,1346,48,93],"walk_02|horn|I":[978,1346,52,93],"walk_02|horn|B":[1031,1346,52,93],"idle_00|horn|I":[1084,1346,49,92],"idle_00|horn|B":[1134,1346,49,92],"idle_01|horn|I":[1184,1346,47,92],"idle_01|horn|B":[1232,1346,47,92],"attack_00|horn|I":[1280,1346,46,92],"attack_00|horn|B":[1327,1346,46,92],"attack_05|horn|I":[1374,1346,46,92],"attack_05|horn|B":[1421,1346,46,92],"stagger_02|horn|I":[1468,1346,70,92],"stagger_02|horn|B":[1539,1346,70,92],"walk_01|horn|I":[1610,1346,53,91],"walk_01|horn|B":[1664,1346,53,91],"walk_03|horn|I":[1718,1346,47,91],"walk_03|horn|B":[1766,1346,47,91],"stomp_04|shoulder_R|I":[1814,1346,101,91],"stomp_04|shoulder_R|B":[1916,1346,101,91],"slam_04|shoulder_R|I":[0,1452,101,91],"slam_04|shoulder_R|B":[102,1452,101,91],"pant_01|shoulder_R|I":[204,1452,101,91],"pant_01|shoulder_R|B":[306,1452,101,91],"pant_03|shoulder_R|I":[408,1452,101,91],"pant_03|shoulder_R|B":[510,1452,101,91],"attack_04|shoulder_R|I":[612,1452,123,89],"attack_04|shoulder_R|B":[736,1452,123,89],"cagegrab_00|shoulder_R|I":[860,1452,115,89],"cagegrab_00|shoulder_R|B":[976,1452,115,89],"cagegrab_01|shoulder_R|I":[1092,1452,115,89],"cagegrab_01|shoulder_R|B":[1208,1452,115,89],"cagegrab_05|shoulder_R|I":[1324,1452,115,89],"cagegrab_05|shoulder_R|B":[1440,1452,115,89],"corepulse_00|shoulder_R|I":[1556,1452,115,89],"corepulse_00|shoulder_R|B":[1672,1452,115,89],"corepulse_01|shoulder_R|I":[1788,1452,115,89],"corepulse_01|shoulder_R|B":[1904,1452,115,89],"corepulse_03|shoulder_R|I":[0,1544,115,89],"corepulse_03|shoulder_R|B":[116,1544,115,89],"corepulse_04|shoulder_R|I":[232,1544,115,89],"corepulse_04|shoulder_R|B":[348,1544,115,89],"corepulse_05|shoulder_R|I":[464,1544,115,89],"corepulse_05|shoulder_R|B":[580,1544,115,89],"storm_00|shoulder_R|I":[696,1544,115,89],"storm_00|shoulder_R|B":[812,1544,115,89],"storm_00|shoulder_R|GI":[928,1544,115,89],"storm_00|shoulder_R|GB":[1044,1544,115,89],"storm_01|shoulder_R|I":[1160,1544,115,89],"storm_01|shoulder_R|B":[1276,1544,115,89],"storm_01|shoulder_R|GI":[1392,1544,115,89],"storm_01|shoulder_R|GB":[1508,1544,115,89],"storm_02|shoulder_R|I":[1624,1544,115,89],"storm_02|shoulder_R|B":[1740,1544,115,89],"storm_02|shoulder_R|GI":[1856,1544,115,89],"storm_02|shoulder_R|GB":[0,1634,115,89],"storm_03|shoulder_R|I":[116,1634,115,89],"storm_03|shoulder_R|B":[232,1634,115,89],"storm_03|shoulder_R|GI":[348,1634,115,89],"storm_03|shoulder_R|GB":[464,1634,115,89],"storm_04|shoulder_R|I":[580,1634,115,89],"storm_04|shoulder_R|B":[696,1634,115,89],"storm_04|shoulder_R|GI":[812,1634,115,89],"storm_04|shoulder_R|GB":[928,1634,115,89],"stomp_00|horn|I":[1044,1634,40,86],"stomp_00|horn|B":[1085,1634,40,86],"skyswipe_05|horn|I":[1126,1634,40,86],"skyswipe_05|horn|B":[1167,1634,40,86],"stagger_03|horn|I":[1208,1634,40,85],"stagger_03|horn|B":[1249,1634,40,85],"storm_05|horn|I":[1290,1634,40,85],"storm_05|horn|B":[1331,1634,40,85],"storm_05|horn|GI":[1372,1634,40,85],"storm_05|horn|GB":[1413,1634,40,85],"idle_00|shoulder_R|I":[1454,1634,100,84],"idle_00|shoulder_R|B":[1555,1634,100,84],"attack_01|horn|I":[1656,1634,53,84],"attack_01|horn|B":[1710,1634,53,84],"hurt_00|horn|I":[1764,1634,40,84],"hurt_00|horn|B":[1805,1634,40,84],"hurt_01|horn|I":[1846,1634,40,84],"hurt_01|horn|B":[1887,1634,40,84],"stagger_00|horn|I":[1928,1634,40,84],"stagger_00|horn|B":[1969,1634,40,84],"stomp_01|horn|I":[0,1724,40,84],"stomp_01|horn|B":[41,1724,40,84],"stomp_02|horn|I":[82,1724,52,84],"stomp_02|horn|B":[135,1724,52,84],"stomp_03|horn|I":[188,1724,40,84],"stomp_03|horn|B":[229,1724,40,84],"stomp_05|horn|I":[270,1724,40,84],"stomp_05|horn|B":[311,1724,40,84],"slam_00|shoulder_R|I":[352,1724,107,84],"slam_00|shoulder_R|B":[460,1724,107,84],"slam_00|horn|I":[568,1724,40,84],"slam_00|horn|B":[609,1724,40,84],"slam_01|horn|I":[650,1724,40,84],"slam_01|horn|B":[691,1724,40,84],"slam_02|horn|I":[732,1724,61,84],"slam_02|horn|B":[794,1724,61,84],"slam_03|horn|I":[856,1724,40,84],"slam_03|horn|B":[897,1724,40,84],"slam_05|shoulder_R|I":[938,1724,100,84],"slam_05|shoulder_R|B":[1039,1724,100,84],"slam_05|horn|I":[1140,1724,40,84],"slam_05|horn|B":[1181,1724,40,84],"pant_00|horn|I":[1222,1724,40,84],"pant_00|horn|B":[1263,1724,40,84],"pant_02|horn|I":[1304,1724,40,84],"pant_02|horn|B":[1345,1724,40,84],"skyswipe_00|shoulder_R|I":[1386,1724,100,84],"skyswipe_00|shoulder_R|B":[1487,1724,100,84],"skyswipe_00|horn|I":[1588,1724,40,84],"skyswipe_00|horn|B":[1629,1724,40,84],"skyswipe_01|horn|I":[1670,1724,40,84],"skyswipe_01|horn|B":[1711,1724,40,84],"skyswipe_02|horn|I":[1752,1724,40,84],"skyswipe_02|horn|B":[1793,1724,40,84],"skyswipe_03|horn|I":[1834,1724,61,84],"skyswipe_03|horn|B":[1896,1724,61,84],"skyswipe_04|horn|I":[1958,1724,40,84],"skyswipe_04|horn|B":[1999,1724,40,84],"hornbolt_00|shoulder_R|I":[0,1809,100,84],"hornbolt_00|shoulder_R|B":[101,1809,100,84],"hornbolt_00|horn|I":[202,1809,40,84],"hornbolt_00|horn|B":[243,1809,40,84],"hornbolt_01|shoulder_R|I":[284,1809,107,84],"hornbolt_01|shoulder_R|B":[392,1809,107,84],"hornbolt_01|horn|I":[500,1809,40,84],"hornbolt_01|horn|B":[541,1809,40,84],"hornbolt_02|horn|I":[582,1809,64,84],"hornbolt_02|horn|B":[647,1809,64,84],"hornbolt_03|horn|I":[712,1809,40,84],"hornbolt_03|horn|B":[753,1809,40,84],"hornbolt_04|horn|I":[794,1809,40,84],"hornbolt_04|horn|B":[835,1809,40,84],"hornbolt_05|horn|I":[876,1809,40,84],"hornbolt_05|horn|B":[917,1809,40,84],"cagegrab_00|horn|I":[958,1809,40,84],"cagegrab_00|horn|B":[999,1809,40,84],"cagegrab_01|horn|I":[1040,1809,40,84],"cagegrab_01|horn|B":[1081,1809,40,84],"cagegrab_02|horn|I":[1122,1809,40,84],"cagegrab_02|horn|B":[1163,1809,40,84],"cagegrab_03|horn|I":[1204,1809,40,84],"cagegrab_03|horn|B":[1245,1809,40,84],"cagegrab_04|horn|I":[1286,1809,40,84],"cagegrab_04|horn|B":[1327,1809,40,84],"cagegrab_05|horn|I":[1368,1809,40,84],"cagegrab_05|horn|B":[1409,1809,40,84],"corepulse_00|horn|I":[1450,1809,40,84],"corepulse_00|horn|B":[1491,1809,40,84],"corepulse_01|horn|I":[1532,1809,40,84],"corepulse_01|horn|B":[1573,1809,40,84],"corepulse_02|horn|I":[1614,1809,40,84],"corepulse_02|horn|B":[1655,1809,40,84],"corepulse_03|horn|I":[1696,1809,40,84],"corepulse_03|horn|B":[1737,1809,40,84],"corepulse_04|horn|I":[1778,1809,40,84],"corepulse_04|horn|B":[1819,1809,40,84],"corepulse_05|horn|I":[1860,1809,40,84],"corepulse_05|horn|B":[1901,1809,40,84],"storm_00|horn|I":[1942,1809,40,84],"storm_00|horn|B":[1983,1809,40,84],"storm_00|horn|GI":[0,1894,40,84],"storm_00|horn|GB":[41,1894,40,84],"storm_01|horn|I":[82,1894,40,84],"storm_01|horn|B":[123,1894,40,84],"storm_01|horn|GI":[164,1894,40,84],"storm_01|horn|GB":[205,1894,40,84],"storm_02|horn|I":[246,1894,40,84],"storm_02|horn|B":[287,1894,40,84],"storm_02|horn|GI":[328,1894,40,84],"storm_02|horn|GB":[369,1894,40,84],"storm_03|horn|I":[410,1894,40,84],"storm_03|horn|B":[451,1894,40,84],"storm_03|horn|GI":[492,1894,40,84],"storm_03|horn|GB":[533,1894,40,84],"storm_04|horn|I":[574,1894,40,84],"storm_04|horn|B":[615,1894,40,84],"storm_04|horn|GI":[656,1894,40,84],"storm_04|horn|GB":[697,1894,40,84],"idle_01|shoulder_R|I":[738,1894,104,83],"idle_01|shoulder_R|B":[843,1894,104,83],"stomp_00|shoulder_R|I":[948,1894,100,83],"stomp_00|shoulder_R|B":[1049,1894,100,83],"stomp_03|shoulder_R|I":[1150,1894,101,83],"stomp_03|shoulder_R|B":[1252,1894,101,83],"stomp_05|shoulder_R|I":[1354,1894,101,83],"stomp_05|shoulder_R|B":[1456,1894,101,83],"slam_03|shoulder_R|I":[1558,1894,101,83],"slam_03|shoulder_R|B":[1660,1894,101,83],"pant_00|shoulder_R|I":[1762,1894,101,83],"pant_00|shoulder_R|B":[1864,1894,101,83],"pant_02|shoulder_R|I":[0,1979,101,83],"pant_02|shoulder_R|B":[102,1979,101,83],"skyswipe_05|shoulder_R|I":[204,1979,104,83],"skyswipe_05|shoulder_R|B":[309,1979,104,83],"stomp_01|shoulder_R|I":[414,1979,102,82],"stomp_01|shoulder_R|B":[517,1979,102,82],"idle_03|shoulder_R|I":[620,1979,100,81],"idle_03|shoulder_R|B":[721,1979,100,81],"walk_00|shoulder_R|I":[822,1979,99,81],"walk_00|shoulder_R|B":[922,1979,99,81],"stomp_02|shoulder_R|I":[1022,1979,104,81],"stomp_02|shoulder_R|B":[1127,1979,104,81],"idle_02|shoulder_R|I":[1232,1979,103,80],"idle_02|shoulder_R|B":[1336,1979,103,80],"walk_03|shoulder_R|I":[1440,1979,97,80],"walk_03|shoulder_R|B":[1538,1979,97,80],"attack_02|shoulder_R|I":[1636,1979,106,80],"attack_02|shoulder_R|B":[1743,1979,106,80],"attack_02|horn|I":[1850,1979,40,80],"attack_02|horn|B":[1891,1979,40,80],"attack_03|horn|I":[1932,1979,40,80],"attack_03|horn|B":[1973,1979,40,80],"attack_04|horn|I":[0,2063,52,80],"attack_04|horn|B":[53,2063,52,80],"attack_05|shoulder_R|I":[106,2063,97,80],"attack_05|shoulder_R|B":[204,2063,97,80],"hornbolt_02|shoulder_R|I":[302,2063,106,80],"hornbolt_02|shoulder_R|B":[409,2063,106,80],"hornbolt_05|shoulder_R|I":[516,2063,100,80],"hornbolt_05|shoulder_R|B":[617,2063,100,80],"walk_01|shoulder_R|I":[718,2063,96,79],"walk_01|shoulder_R|B":[815,2063,96,79],"attack_00|shoulder_R|I":[912,2063,100,79],"attack_00|shoulder_R|B":[1013,2063,100,79],"skyswipe_01|shoulder_R|I":[1114,2063,95,79],"skyswipe_01|shoulder_R|B":[1210,2063,95,79],"stagger_02|shoulder_R|I":[1306,2063,105,78],"stagger_02|shoulder_R|B":[1412,2063,105,78],"walk_02|shoulder_R|I":[1518,2063,100,77],"walk_02|shoulder_R|B":[1619,2063,100,77],"hurt_01|shoulder_R|I":[1720,2063,96,76],"hurt_01|shoulder_R|B":[1817,2063,96,76],"attack_01|shoulder_R|I":[1914,2063,92,75],"attack_01|shoulder_R|B":[0,2144,92,75],"stagger_03|shoulder_R|I":[93,2144,93,74],"stagger_03|shoulder_R|B":[187,2144,93,74],"storm_05|shoulder_R|I":[281,2144,93,74],"storm_05|shoulder_R|B":[375,2144,93,74],"storm_05|shoulder_R|GI":[469,2144,93,74],"storm_05|shoulder_R|GB":[563,2144,93,74],"hornbolt_04|shoulder_R|I":[657,2144,88,72],"hornbolt_04|shoulder_R|B":[746,2144,88,72],"hurt_00|shoulder_R|I":[835,2144,89,71],"hurt_00|shoulder_R|B":[925,2144,89,71],"idle_00|core|I":[1015,2144,70,63],"idle_00|core|B":[1086,2144,70,63],"idle_01|core|I":[1157,2144,70,63],"idle_01|core|B":[1228,2144,70,63],"idle_02|core|I":[1299,2144,70,63],"idle_02|core|B":[1370,2144,70,63],"idle_03|core|I":[1441,2144,70,63],"idle_03|core|B":[1512,2144,70,63],"walk_00|core|I":[1583,2144,70,63],"walk_00|core|B":[1654,2144,70,63],"walk_01|core|I":[1725,2144,70,63],"walk_01|core|B":[1796,2144,70,63],"walk_02|core|I":[1867,2144,70,63],"walk_02|core|B":[1938,2144,70,63],"walk_03|core|I":[0,2220,70,63],"walk_03|core|B":[71,2220,70,63],"attack_00|core|I":[142,2220,70,63],"attack_00|core|B":[213,2220,70,63],"attack_01|core|I":[284,2220,70,63],"attack_01|core|B":[355,2220,70,63],"attack_02|core|I":[426,2220,70,63],"attack_02|core|B":[497,2220,70,63],"attack_03|core|I":[568,2220,70,63],"attack_03|core|B":[639,2220,70,63],"attack_04|core|I":[710,2220,71,63],"attack_04|core|B":[782,2220,71,63],"attack_05|core|I":[854,2220,70,63],"attack_05|core|B":[925,2220,70,63],"hurt_01|core|I":[996,2220,70,63],"hurt_01|core|B":[1067,2220,70,63],"stagger_00|core|I":[1138,2220,70,63],"stagger_00|core|B":[1209,2220,70,63],"stagger_01|core|I":[1280,2220,70,63],"stagger_01|core|B":[1351,2220,70,63],"stagger_02|core|I":[1422,2220,70,63],"stagger_02|core|B":[1493,2220,70,63],"stagger_03|core|I":[1564,2220,70,63],"stagger_03|core|B":[1635,2220,70,63],"stomp_00|core|I":[1706,2220,70,63],"stomp_00|core|B":[1777,2220,70,63],"stomp_01|core|I":[1848,2220,70,63],"stomp_01|core|B":[1919,2220,70,63],"stomp_02|core|I":[0,2284,70,63],"stomp_02|core|B":[71,2284,70,63],"stomp_03|core|I":[142,2284,70,63],"stomp_03|core|B":[213,2284,70,63],"stomp_04|core|I":[284,2284,70,63],"stomp_04|core|B":[355,2284,70,63],"stomp_05|core|I":[426,2284,70,63],"stomp_05|core|B":[497,2284,70,63],"slam_00|core|I":[568,2284,70,63],"slam_00|core|B":[639,2284,70,63],"slam_01|core|I":[710,2284,70,63],"slam_01|core|B":[781,2284,70,63],"slam_02|core|I":[852,2284,70,63],"slam_02|core|B":[923,2284,70,63],"slam_03|core|I":[994,2284,70,63],"slam_03|core|B":[1065,2284,70,63],"slam_04|core|I":[1136,2284,70,63],"slam_04|core|B":[1207,2284,70,63],"slam_05|core|I":[1278,2284,70,63],"slam_05|core|B":[1349,2284,70,63],"pant_00|core|I":[1420,2284,70,63],"pant_00|core|B":[1491,2284,70,63],"pant_01|core|I":[1562,2284,70,63],"pant_01|core|B":[1633,2284,70,63],"pant_02|core|I":[1704,2284,70,63],"pant_02|core|B":[1775,2284,70,63],"pant_03|core|I":[1846,2284,70,63],"pant_03|core|B":[1917,2284,70,63],"skyswipe_00|core|I":[0,2348,70,63],"skyswipe_00|core|B":[71,2348,70,63],"skyswipe_01|core|I":[142,2348,70,63],"skyswipe_01|core|B":[213,2348,70,63],"skyswipe_02|core|I":[284,2348,70,63],"skyswipe_02|core|B":[355,2348,70,63],"skyswipe_03|core|I":[426,2348,70,63],"skyswipe_03|core|B":[497,2348,70,63],"skyswipe_04|core|I":[568,2348,70,63],"skyswipe_04|core|B":[639,2348,70,63],"skyswipe_05|core|I":[710,2348,70,63],"skyswipe_05|core|B":[781,2348,70,63],"hornbolt_00|core|I":[852,2348,70,63],"hornbolt_00|core|B":[923,2348,70,63],"hornbolt_01|core|I":[994,2348,70,63],"hornbolt_01|core|B":[1065,2348,70,63],"hornbolt_02|core|I":[1136,2348,70,63],"hornbolt_02|core|B":[1207,2348,70,63],"hornbolt_03|core|I":[1278,2348,70,63],"hornbolt_03|core|B":[1349,2348,70,63],"hornbolt_04|core|I":[1420,2348,70,63],"hornbolt_04|core|B":[1491,2348,70,63],"hornbolt_05|core|I":[1562,2348,70,63],"hornbolt_05|core|B":[1633,2348,70,63],"cagegrab_00|core|I":[1704,2348,71,63],"cagegrab_00|core|B":[1776,2348,71,63],"cagegrab_01|core|I":[1848,2348,71,63],"cagegrab_01|core|B":[1920,2348,71,63],"cagegrab_02|core|I":[0,2412,71,63],"cagegrab_02|core|B":[72,2412,71,63],"cagegrab_03|core|I":[144,2412,71,63],"cagegrab_03|core|B":[216,2412,71,63],"cagegrab_04|core|I":[288,2412,71,63],"cagegrab_04|core|B":[360,2412,71,63],"cagegrab_05|core|I":[432,2412,71,63],"cagegrab_05|core|B":[504,2412,71,63],"corepulse_00|core|I":[576,2412,71,63],"corepulse_00|core|B":[648,2412,71,63],"corepulse_01|core|I":[720,2412,71,63],"corepulse_01|core|B":[792,2412,71,63],"corepulse_02|core|I":[864,2412,70,63],"corepulse_02|core|B":[935,2412,70,63],"corepulse_03|core|I":[1006,2412,70,63],"corepulse_03|core|B":[1077,2412,70,63],"corepulse_04|core|I":[1148,2412,71,63],"corepulse_04|core|B":[1220,2412,71,63],"corepulse_05|core|I":[1292,2412,71,63],"corepulse_05|core|B":[1364,2412,71,63],"storm_00|core|I":[1436,2412,71,63],"storm_00|core|B":[1508,2412,71,63],"storm_00|core|GI":[1580,2412,71,63],"storm_00|core|GB":[1652,2412,71,63],"storm_01|core|I":[1724,2412,70,63],"storm_01|core|B":[1795,2412,70,63],"storm_01|core|GI":[1866,2412,70,63],"storm_01|core|GB":[1937,2412,70,63],"storm_02|core|I":[0,2476,70,63],"storm_02|core|B":[71,2476,70,63],"storm_02|core|GI":[142,2476,70,63],"storm_02|core|GB":[213,2476,70,63],"storm_03|core|I":[284,2476,70,63],"storm_03|core|B":[355,2476,70,63],"storm_03|core|GI":[426,2476,70,63],"storm_03|core|GB":[497,2476,70,63],"storm_04|core|I":[568,2476,70,63],"storm_04|core|B":[639,2476,70,63],"storm_04|core|GI":[710,2476,70,63],"storm_04|core|GB":[781,2476,70,63],"storm_05|core|I":[852,2476,70,63],"storm_05|core|B":[923,2476,70,63],"storm_05|core|GI":[994,2476,70,63],"storm_05|core|GB":[1065,2476,70,63],"hurt_00|core|I":[1136,2476,71,61],"hurt_00|core|B":[1208,2476,71,61],"hornbolt_02|shoulder_L|I":[1280,2476,97,61],"hornbolt_02|shoulder_L|B":[1378,2476,97,61],"attack_02|shoulder_L|I":[1476,2476,97,60],"attack_02|shoulder_L|B":[1574,2476,97,60],"attack_03|shoulder_R|I":[1672,2476,111,39],"attack_03|shoulder_R|B":[1784,2476,111,39],"hornbolt_03|shoulder_R|I":[1896,2476,111,39],"hornbolt_03|shoulder_R|B":[0,2540,111,39],"idle_00|chest|I":[112,2540,43,32],"idle_00|chest|B":[156,2540,43,32],"idle_01|chest|I":[200,2540,43,32],"idle_01|chest|B":[244,2540,43,32],"idle_02|chest|I":[288,2540,43,32],"idle_02|chest|B":[332,2540,43,32],"idle_03|chest|I":[376,2540,43,32],"idle_03|chest|B":[420,2540,43,32],"walk_00|chest|I":[464,2540,43,32],"walk_00|chest|B":[508,2540,43,32],"walk_01|chest|I":[552,2540,43,32],"walk_01|chest|B":[596,2540,43,32],"walk_02|chest|I":[640,2540,43,32],"walk_02|chest|B":[684,2540,43,32],"walk_03|chest|I":[728,2540,43,32],"walk_03|chest|B":[772,2540,43,32],"attack_00|chest|I":[816,2540,43,32],"attack_00|chest|B":[860,2540,43,32],"attack_01|chest|I":[904,2540,43,32],"attack_01|chest|B":[948,2540,43,32],"attack_05|chest|I":[992,2540,43,32],"attack_05|chest|B":[1036,2540,43,32],"hurt_01|chest|I":[1080,2540,43,32],"hurt_01|chest|B":[1124,2540,43,32],"stagger_00|chest|I":[1168,2540,43,32],"stagger_00|chest|B":[1212,2540,43,32],"stagger_01|chest|I":[1256,2540,43,32],"stagger_01|chest|B":[1300,2540,43,32],"stagger_02|chest|I":[1344,2540,43,32],"stagger_02|chest|B":[1388,2540,43,32],"stagger_03|chest|I":[1432,2540,43,32],"stagger_03|chest|B":[1476,2540,43,32],"stomp_00|chest|I":[1520,2540,43,32],"stomp_00|chest|B":[1564,2540,43,32],"stomp_01|chest|I":[1608,2540,43,32],"stomp_01|chest|B":[1652,2540,43,32],"stomp_02|chest|I":[1696,2540,43,32],"stomp_02|chest|B":[1740,2540,43,32],"stomp_04|chest|I":[1784,2540,43,32],"stomp_04|chest|B":[1828,2540,43,32],"slam_00|chest|I":[1872,2540,43,32],"slam_00|chest|B":[1916,2540,43,32],"slam_01|chest|I":[1960,2540,43,32],"slam_01|chest|B":[2004,2540,43,32],"slam_02|chest|I":[0,2580,43,32],"slam_02|chest|B":[44,2580,43,32],"slam_04|chest|I":[88,2580,43,32],"slam_04|chest|B":[132,2580,43,32],"slam_05|chest|I":[176,2580,43,32],"slam_05|chest|B":[220,2580,43,32],"pant_01|chest|I":[264,2580,43,32],"pant_01|chest|B":[308,2580,43,32],"pant_03|chest|I":[352,2580,43,32],"pant_03|chest|B":[396,2580,43,32],"skyswipe_00|chest|I":[440,2580,43,32],"skyswipe_00|chest|B":[484,2580,43,32],"skyswipe_01|chest|I":[528,2580,43,32],"skyswipe_01|chest|B":[572,2580,43,32],"skyswipe_02|chest|I":[616,2580,43,32],"skyswipe_02|chest|B":[660,2580,43,32],"skyswipe_03|chest|I":[704,2580,43,32],"skyswipe_03|chest|B":[748,2580,43,32],"skyswipe_04|chest|I":[792,2580,43,32],"skyswipe_04|chest|B":[836,2580,43,32],"skyswipe_05|chest|I":[880,2580,43,32],"skyswipe_05|chest|B":[924,2580,43,32],"hornbolt_00|chest|I":[968,2580,43,32],"hornbolt_00|chest|B":[1012,2580,43,32],"hornbolt_01|chest|I":[1056,2580,43,32],"hornbolt_01|chest|B":[1100,2580,43,32],"hornbolt_02|chest|I":[1144,2580,43,32],"hornbolt_02|chest|B":[1188,2580,43,32],"hornbolt_03|chest|I":[1232,2580,43,32],"hornbolt_03|chest|B":[1276,2580,43,32],"hornbolt_04|chest|I":[1320,2580,43,32],"hornbolt_04|chest|B":[1364,2580,43,32],"hornbolt_05|chest|I":[1408,2580,43,32],"hornbolt_05|chest|B":[1452,2580,43,32],"cagegrab_00|chest|I":[1496,2580,43,32],"cagegrab_00|chest|B":[1540,2580,43,32],"cagegrab_01|chest|I":[1584,2580,43,32],"cagegrab_01|chest|B":[1628,2580,43,32],"cagegrab_02|chest|I":[1672,2580,43,32],"cagegrab_02|chest|B":[1716,2580,43,32],"cagegrab_03|chest|I":[1760,2580,43,32],"cagegrab_03|chest|B":[1804,2580,43,32],"cagegrab_04|chest|I":[1848,2580,43,32],"cagegrab_04|chest|B":[1892,2580,43,32],"cagegrab_05|chest|I":[1936,2580,43,32],"cagegrab_05|chest|B":[1980,2580,43,32],"corepulse_00|chest|I":[0,2613,43,32],"corepulse_00|chest|B":[44,2613,43,32],"corepulse_01|chest|I":[88,2613,43,32],"corepulse_01|chest|B":[132,2613,43,32],"corepulse_02|chest|I":[176,2613,43,32],"corepulse_02|chest|B":[220,2613,43,32],"corepulse_03|chest|I":[264,2613,43,32],"corepulse_03|chest|B":[308,2613,43,32],"corepulse_04|chest|I":[352,2613,43,32],"corepulse_04|chest|B":[396,2613,43,32],"corepulse_05|chest|I":[440,2613,43,32],"corepulse_05|chest|B":[484,2613,43,32],"storm_00|chest|I":[528,2613,43,32],"storm_00|chest|B":[572,2613,43,32],"storm_00|chest|GI":[616,2613,43,32],"storm_00|chest|GB":[660,2613,43,32],"storm_01|chest|I":[704,2613,43,32],"storm_01|chest|B":[748,2613,43,32],"storm_01|chest|GI":[792,2613,43,32],"storm_01|chest|GB":[836,2613,43,32],"storm_02|chest|I":[880,2613,43,32],"storm_02|chest|B":[924,2613,43,32],"storm_02|chest|GI":[968,2613,43,32],"storm_02|chest|GB":[1012,2613,43,32],"storm_03|chest|I":[1056,2613,43,32],"storm_03|chest|B":[1100,2613,43,32],"storm_03|chest|GI":[1144,2613,43,32],"storm_03|chest|GB":[1188,2613,43,32],"storm_04|chest|I":[1232,2613,43,32],"storm_04|chest|B":[1276,2613,43,32],"storm_04|chest|GI":[1320,2613,43,32],"storm_04|chest|GB":[1364,2613,43,32],"storm_05|chest|I":[1408,2613,43,32],"storm_05|chest|B":[1452,2613,43,32],"storm_05|chest|GI":[1496,2613,43,32],"storm_05|chest|GB":[1540,2613,43,32],"stagger_00|shoulder_R|I":[1584,2613,75,30],"stagger_00|shoulder_R|B":[1660,2613,75,30],"slam_02|shoulder_R|I":[1736,2613,75,30],"slam_02|shoulder_R|B":[1812,2613,75,30],"skyswipe_03|shoulder_R|I":[1888,2613,75,30],"skyswipe_03|shoulder_R|B":[1964,2613,75,30],"stagger_01|shoulder_R|I":[0,2646,84,25],"stagger_01|shoulder_R|B":[85,2646,84,25],"slam_01|shoulder_R|I":[170,2646,84,25],"slam_01|shoulder_R|B":[255,2646,84,25],"skyswipe_02|shoulder_R|I":[340,2646,84,25],"skyswipe_02|shoulder_R|B":[425,2646,84,25],"skyswipe_04|shoulder_R|I":[510,2646,84,25],"skyswipe_04|shoulder_R|B":[595,2646,84,25]},"pc":{"idle_00":{"shoulder_L":[141,120],"shoulder_R":[394,137],"horn":[288,95],"chest":[293,215],"core":[276,329]},"idle_01":{"shoulder_L":[141,121],"shoulder_R":[392,140],"horn":[289,99],"chest":[295,219],"core":[278,327]},"idle_02":{"shoulder_L":[141,122],"shoulder_R":[392,145],"horn":[290,101],"chest":[294,222],"core":[278,325]},"idle_03":{"shoulder_L":[140,122],"shoulder_R":[392,143],"horn":[288,100],"chest":[293,221],"core":[277,331]},"walk_00":{"shoulder_L":[144,117],"shoulder_R":[395,147],"horn":[297,101],"chest":[302,222],"core":[279,330]},"walk_01":{"shoulder_L":[155,119],"shoulder_R":[403,153],"horn":[311,109],"chest":[314,229],"core":[281,332]},"walk_02":{"shoulder_L":[177,127],"shoulder_R":[417,172],"horn":[329,124],"chest":[324,245],"core":[277,340]},"walk_03":{"shoulder_L":[159,124],"shoulder_R":[404,158],"horn":[310,110],"chest":[316,230],"core":[277,325]},"attack_00":{"shoulder_L":[135,120],"shoulder_R":[390,151],"horn":[290,103],"chest":[296,223],"core":[279,322]},"attack_01":{"shoulder_L":[142,119],"shoulder_R":[381,157],"horn":[281,99],"chest":[284,213],"core":[254,315]},"attack_02":{"shoulder_L":[122,87],"shoulder_R":[393,163],"horn":[302,90],"core":[225,316]},"attack_03":{"shoulder_L":[130,103],"shoulder_R":[440,203],"horn":[272,96],"core":[204,329]},"attack_04":{"shoulder_L":[155,120],"shoulder_R":[344,174],"horn":[311,119],"core":[199,356]},"attack_05":{"shoulder_L":[137,122],"shoulder_R":[391,152],"horn":[293,104],"chest":[299,224],"core":[277,328]},"hurt_00":{"shoulder_L":[100,134],"shoulder_R":[365,125],"horn":[232,79],"core":[289,294]},"hurt_01":{"shoulder_L":[121,139],"shoulder_R":[361,137],"horn":[262,96],"chest":[287,209],"core":[276,325]},"stagger_00":{"shoulder_L":[107,135],"shoulder_R":[432,127],"horn":[244,90],"chest":[253,205],"core":[251,315]},"stagger_01":{"shoulder_L":[132,160],"shoulder_R":[428,170],"horn":[276,152],"chest":[277,273],"core":[241,367]},"stagger_02":{"shoulder_L":[146,188],"shoulder_R":[351,178],"horn":[301,187],"chest":[295,307],"core":[248,389]},"stagger_03":{"shoulder_L":[135,134],"shoulder_R":[384,144],"horn":[288,94],"chest":[297,211],"core":[280,326]},"entrance_00":{},"entrance_01":{},"entrance_02":{},"entrance_03":{},"stomp_00":{"shoulder_L":[143,117],"shoulder_R":[395,148],"horn":[279,104],"chest":[301,221],"core":[278,328]},"stomp_01":{"shoulder_L":[150,119],"shoulder_R":[400,156],"horn":[283,114],"chest":[312,229],"core":[279,332]},"stomp_02":{"shoulder_L":[174,127],"shoulder_R":[415,174],"horn":[280,128],"chest":[322,243],"core":[275,346]},"stomp_03":{"shoulder_L":[153,208],"shoulder_R":[393,252],"horn":[280,222],"core":[242,409]},"stomp_04":{"shoulder_L":[142,192],"shoulder_R":[390,214],"horn":[277,192],"chest":[283,324],"core":[257,408]},"stomp_05":{"shoulder_L":[153,208],"shoulder_R":[393,252],"horn":[280,222],"core":[242,409]},"slam_00":{"shoulder_L":[134,120],"shoulder_R":[386,154],"horn":[275,106],"chest":[295,222],"core":[280,331]},"slam_01":{"shoulder_L":[128,160],"shoulder_R":[428,170],"horn":[275,152],"chest":[275,271],"core":[238,372]},"slam_02":{"shoulder_L":[105,136],"shoulder_R":[432,127],"horn":[252,95],"chest":[251,204],"core":[249,309]},"slam_03":{"shoulder_L":[153,208],"shoulder_R":[393,252],"horn":[280,222],"core":[242,409]},"slam_04":{"shoulder_L":[142,192],"shoulder_R":[390,214],"horn":[277,192],"chest":[283,324],"core":[257,408]},"slam_05":{"shoulder_L":[140,120],"shoulder_R":[394,137],"horn":[276,97],"chest":[292,214],"core":[275,326]},"pant_00":{"shoulder_L":[153,208],"shoulder_R":[393,252],"horn":[280,222],"core":[242,409]},"pant_01":{"shoulder_L":[142,192],"shoulder_R":[390,214],"horn":[277,192],"chest":[283,324],"core":[257,408]},"pant_02":{"shoulder_L":[153,208],"shoulder_R":[393,252],"horn":[280,222],"core":[242,409]},"pant_03":{"shoulder_L":[142,192],"shoulder_R":[390,214],"horn":[277,192],"chest":[283,324],"core":[257,408]},"skyswipe_00":{"shoulder_L":[140,120],"shoulder_R":[394,137],"horn":[276,97],"chest":[292,214],"core":[275,326]},"skyswipe_01":{"shoulder_L":[141,119],"shoulder_R":[378,159],"horn":[274,106],"chest":[283,213],"core":[250,321]},"skyswipe_02":{"shoulder_L":[128,160],"shoulder_R":[428,170],"horn":[275,152],"chest":[275,271],"core":[238,372]},"skyswipe_03":{"shoulder_L":[105,136],"shoulder_R":[432,127],"horn":[252,95],"chest":[251,204],"core":[249,309]},"skyswipe_04":{"shoulder_L":[128,160],"shoulder_R":[428,170],"horn":[275,152],"chest":[275,271],"core":[238,372]},"skyswipe_05":{"shoulder_L":[141,121],"shoulder_R":[392,140],"horn":[276,100],"chest":[293,217],"core":[278,328]},"hornbolt_00":{"shoulder_L":[140,120],"shoulder_R":[394,137],"horn":[276,97],"chest":[292,214],"core":[275,326]},"hornbolt_01":{"shoulder_L":[134,120],"shoulder_R":[386,154],"horn":[275,106],"chest":[295,222],"core":[280,331]},"hornbolt_02":{"shoulder_L":[122,87],"shoulder_R":[393,163],"horn":[266,96],"chest":[263,206],"core":[225,322]},"hornbolt_03":{"shoulder_L":[132,103],"shoulder_R":[440,204],"horn":[269,108],"chest":[289,206],"core":[201,332]},"hornbolt_04":{"shoulder_L":[101,134],"shoulder_R":[365,126],"horn":[258,85],"chest":[271,171],"core":[287,292]},"hornbolt_05":{"shoulder_L":[140,122],"shoulder_R":[392,143],"horn":[276,102],"chest":[291,220],"core":[276,328]},"cagegrab_00":{"shoulder_L":[116,117],"shoulder_R":[413,128],"horn":[267,99],"chest":[291,215],"core":[271,341]},"cagegrab_01":{"shoulder_L":[116,117],"shoulder_R":[413,128],"horn":[267,99],"chest":[291,215],"core":[271,341]},"cagegrab_02":{"shoulder_L":[116,117],"shoulder_R":[412,118],"horn":[267,99],"chest":[291,215],"core":[271,341]},"cagegrab_03":{"shoulder_L":[116,117],"shoulder_R":[412,118],"horn":[267,99],"chest":[291,215],"core":[271,341]},"cagegrab_04":{"shoulder_L":[116,117],"shoulder_R":[412,118],"horn":[267,99],"chest":[291,215],"core":[271,341]},"cagegrab_05":{"shoulder_L":[116,117],"shoulder_R":[413,128],"horn":[267,99],"chest":[291,215],"core":[271,341]},"corepulse_00":{"shoulder_L":[116,117],"shoulder_R":[413,128],"horn":[267,99],"chest":[291,215],"core":[271,341]},"corepulse_01":{"shoulder_L":[116,117],"shoulder_R":[413,128],"horn":[267,99],"chest":[291,215],"core":[271,341]},"corepulse_02":{"shoulder_L":[113,121],"shoulder_R":[415,132],"horn":[267,99],"chest":[291,215],"core":[271,341]},"corepulse_03":{"shoulder_L":[115,123],"shoulder_R":[413,128],"horn":[267,99],"chest":[291,215],"core":[271,341]},"corepulse_04":{"shoulder_L":[116,117],"shoulder_R":[413,128],"horn":[267,99],"chest":[291,215],"core":[271,341]},"corepulse_05":{"shoulder_L":[116,117],"shoulder_R":[413,128],"horn":[267,99],"chest":[291,215],"core":[271,341]},"storm_00":{"shoulder_L":[116,117],"shoulder_R":[413,128],"horn":[267,99],"chest":[291,215],"core":[271,341]},"storm_01":{"shoulder_L":[116,117],"shoulder_R":[413,128],"horn":[267,99],"chest":[291,215],"core":[271,341]},"storm_02":{"shoulder_L":[116,117],"shoulder_R":[413,128],"horn":[267,99],"chest":[291,215],"core":[271,341]},"storm_03":{"shoulder_L":[116,117],"shoulder_R":[413,128],"horn":[267,99],"chest":[291,215],"core":[271,341]},"storm_04":{"shoulder_L":[116,117],"shoulder_R":[413,128],"horn":[267,99],"chest":[291,215],"core":[271,341]},"storm_05":{"shoulder_L":[135,134],"shoulder_R":[384,144],"horn":[288,94],"chest":[297,211],"core":[280,326]}},"emo":{"surprise_00":[340,52],"surprise_01":[340,28],"nod_00":[254,45],"nod_01":[254,53],"angry_00":[336,81],"angry_01":[343,70],"fear_00":[338,90],"fear_01":[338,138],"shake_00":[253,35],"shake_01":[253,35],"sleep_00":[338,169],"sleep_01":[333,170],"tired_00":[248,50],"tired_01":[241,101],"wave_00":[361,92],"wave_01":[326,97],"smug_00":[338,59],"smug_01":[342,139],"talk_00":[340,56],"talk_01":[340,54]},"up":{"tbU_beam_00":{"horn":[799,296],"hornTop":191,"top":189,"dy":0},"tbU_beam_01":{"horn":[792,301],"hornTop":198,"top":192,"dy":5},"tbU_beam_02":{"horn":[766,301],"hornTop":198,"top":178,"dy":5},"tbU_beam_03":{"horn":[756,299],"hornTop":195,"top":175,"dy":3},"tbU_beam_04":{"horn":[775,297],"hornTop":193,"top":178,"dy":1},"tbU_beam_05":{"horn":[799,296],"hornTop":191,"top":189,"dy":0},"tbU_beam_06":{"horn":[829,294],"hornTop":189,"top":250,"dy":-2},"tbU_beam_07":{"horn":[812,306],"hornTop":204,"top":222,"dy":10},"tbU_hatch_00":{"horn":[799,296],"hornTop":191,"top":189,"dy":0},"tbU_hatch_01":{"horn":[800,297],"hornTop":192,"top":192,"dy":1},"tbU_hatch_02":{"horn":[799,296],"hornTop":191,"top":189,"dy":0},"tbU_hatch_03":{"horn":[797,298],"hornTop":193,"top":191,"dy":2},"tbU_hatch_04":{"horn":[800,297],"hornTop":192,"top":192,"dy":1},"tbU_hatch_05":{"horn":[799,296],"hornTop":191,"top":189,"dy":0},"tbU_hurt_00":{"horn":[780,299],"hornTop":195,"top":184,"dy":3},"tbU_hurt_01":{"horn":[799,296],"hornTop":191,"top":189,"dy":0},"tbU_idle_00":{"horn":[799,296],"hornTop":191,"top":189,"dy":0},"tbU_idle_01":{"horn":[800,292],"hornTop":187,"top":185,"dy":-4},"tbU_idle_02":{"horn":[799,290],"hornTop":183,"top":181,"dy":-6},"tbU_idle_03":{"horn":[798,293],"hornTop":188,"top":186,"dy":-3},"tbU_idle_b_00":{"horn":[792,330],"hornTop":292,"top":289,"dy":34},"tbU_idle_b_01":{"horn":[794,327],"hornTop":288,"top":285,"dy":31},"tbU_idle_b_02":{"horn":[792,325],"hornTop":285,"top":282,"dy":29},"tbU_idle_b_03":{"horn":[791,328],"hornTop":289,"top":286,"dy":32},"tbU_missile_00":{"horn":[799,296],"hornTop":191,"top":189,"dy":0},"tbU_missile_01":{"horn":[801,297],"hornTop":192,"top":193,"dy":1},"tbU_missile_02":{"horn":[793,306],"hornTop":204,"top":198,"dy":10},"tbU_missile_03":{"horn":[790,301],"hornTop":197,"top":191,"dy":5},"tbU_missile_04":{"horn":[787,298],"hornTop":193,"top":185,"dy":2},"tbU_missile_05":{"horn":[797,296],"hornTop":191,"top":189,"dy":0},"tbU_overheat_00":{"horn":[820,351],"hornTop":260,"top":294,"dy":55},"tbU_overheat_01":{"horn":[821,356],"hornTop":266,"top":305,"dy":60},"tbU_overheat_02":{"horn":[818,361],"hornTop":271,"top":301,"dy":65},"tbU_overheat_03":{"horn":[817,355],"hornTop":264,"top":294,"dy":59},"tbU_rage_b_00":{"horn":[780,316],"hornTop":271,"top":271,"dy":20},"tbU_rage_b_01":{"horn":[788,302],"hornTop":257,"top":254,"dy":6},"tbU_rage_b_02":{"horn":[791,284],"hornTop":236,"top":233,"dy":-12},"tbU_rage_b_03":{"horn":[802,369],"hornTop":348,"top":348,"dy":73},"tbU_rage_b_04":{"horn":[795,352],"hornTop":321,"top":321,"dy":56},"tbU_rage_b_05":{"horn":[792,330],"hornTop":292,"top":289,"dy":34},"tbU_stagger_b_00":{"horn":[779,332],"hornTop":291,"top":291,"dy":36},"tbU_stagger_b_01":{"horn":[765,355],"hornTop":323,"top":323,"dy":59},"tbU_stagger_b_02":{"horn":[779,359],"hornTop":331,"top":331,"dy":63},"tbU_stagger_b_03":{"horn":[793,334],"hornTop":296,"top":293,"dy":38}},"mid":{"tbM_grab_00":{},"tbM_grab_01":{"o":[1020,415]},"tbM_grab_02":{"o":[1040,442]},"tbM_grab_03":{"o":[1157,593]},"tbM_grab_04":{"o":[1157,590]},"tbM_grab_05":{"o":[1157,593]},"tbM_grab_06":{"o":[1080,415]},"tbM_grab_07":{"o":[1154,684]},"tbM_grab_b_00":{},"tbM_grab_b_01":{"o":[1020,415]},"tbM_grab_b_02":{"o":[1040,442]},"tbM_grab_b_03":{"o":[1157,593]},"tbM_grab_b_04":{"o":[1157,590]},"tbM_grab_b_05":{"o":[1157,593]},"tbM_grab_b_06":{"o":[1080,415]},"tbM_grab_b_07":{"o":[1154,684]},"tbM_hurt_00":{},"tbM_hurt_01":{},"tbM_hurt_b_00":{},"tbM_hurt_b_01":{},"tbM_idle_00":{"o":[82,709]},"tbM_idle_01":{"o":[82,24]},"tbM_idle_02":{"o":[82,20]},"tbM_idle_03":{"o":[82,25]},"tbM_idle_b_00":{"o":[82,709]},"tbM_idle_b_01":{"o":[82,123]},"tbM_idle_b_02":{"o":[82,120]},"tbM_idle_b_03":{"o":[82,123]},"tbM_slamB_00":{},"tbM_slamB_01":{"o":[46,515]},"tbM_slamB_02":{"o":[61,215]},"tbM_slamB_03":{"o":[51,515]},"tbM_slamB_04":{"o":[56,515]},"tbM_slamB_05":{"o":[41,695]},"tbM_slamB_b_00":{},"tbM_slamB_b_01":{"o":[46,515]},"tbM_slamB_b_02":{"o":[61,215]},"tbM_slamB_b_03":{"o":[51,515]},"tbM_slamB_b_04":{"o":[56,515]},"tbM_slamB_b_05":{"o":[41,695]},"tbM_slamF_00":{},"tbM_slamF_01":{"o":[1119,520]},"tbM_slamF_02":{"o":[1104,220]},"tbM_slamF_03":{"o":[1104,520]},"tbM_slamF_04":{"o":[1104,520]},"tbM_slamF_05":{"o":[1124,694]},"tbM_slamF_b_00":{},"tbM_slamF_b_01":{"o":[1119,520]},"tbM_slamF_b_02":{"o":[1104,220]},"tbM_slamF_b_03":{"o":[1104,520]},"tbM_slamF_b_04":{"o":[1104,520]},"tbM_slamF_b_05":{"o":[1124,694]},"tbM_stagger_b_00":{},"tbM_stagger_b_01":{},"tbM_stagger_b_02":{},"tbM_stagger_b_03":{},"tbM_stuckB_00":{},"tbM_stuckB_01":{"o":[301,429]},"tbM_stuckB_02":{"o":[396,279]},"tbM_stuckB_03":{"o":[287,394]},"tbM_stuckB_04":{"o":[287,394]},"tbM_stuckB_05":{"o":[287,396]},"tbM_stuckB_06":{"o":[287,392]},"tbM_stuckB_07":{"o":[287,394]},"tbM_stuckB_08":{"o":[306,465]},"tbM_stuckB_b_00":{},"tbM_stuckB_b_01":{"o":[301,429]},"tbM_stuckB_b_02":{"o":[396,279]},"tbM_stuckB_b_03":{"o":[287,394]},"tbM_stuckB_b_04":{"o":[287,394]},"tbM_stuckB_b_05":{"o":[287,396]},"tbM_stuckB_b_06":{"o":[287,392]},"tbM_stuckB_b_07":{"o":[287,394]},"tbM_stuckB_b_08":{"o":[306,465]},"tbM_stuckF_00":{},"tbM_stuckF_01":{"o":[899,434]},"tbM_stuckF_02":{"o":[784,284]},"tbM_stuckF_03":{"o":[584,368]},"tbM_stuckF_04":{"o":[584,368]},"tbM_stuckF_05":{"o":[584,370]},"tbM_stuckF_06":{"o":[584,366]},"tbM_stuckF_07":{"o":[584,368]},"tbM_stuckF_08":{"o":[884,470]},"tbM_stuckF_b_00":{},"tbM_stuckF_b_01":{"o":[899,434]},"tbM_stuckF_b_02":{"o":[784,284]},"tbM_stuckF_b_03":{"o":[584,368]},"tbM_stuckF_b_04":{"o":[584,368]},"tbM_stuckF_b_05":{"o":[584,370]},"tbM_stuckF_b_06":{"o":[584,366]},"tbM_stuckF_b_07":{"o":[584,368]},"tbM_stuckF_b_08":{"o":[884,470]},"tbM_offR_00":{},"tbM_offL_00":{},"tbM_offR_b_00":{},"tbM_offL_b_00":{},"tbM_cfistF":{},"tbM_cfistB":{}},"f13":{"tbF_h_L_00":[53,280,406,220],"tbF_h_L_01":[50,240,411,260],"tbF_h_L_02":[48,235,416,265],"tbF_h_L_03":[56,285,401,215],"tbF_h_R_00":[53,272,406,228],"tbF_h_R_01":[50,253,411,247],"tbF_h_R_02":[48,236,416,264],"tbF_h_R_03":[56,291,401,209],"tbF_v_L_00":[131,120,251,380],"tbF_v_L_01":[54,174,404,326],"tbF_v_L_02":[105,193,302,307],"tbF_v_L_03":[105,204,302,296],"tbF_v_L_04":[104,205,304,295],"tbF_v_L_05":[118,161,277,339],"tbF_v_R_00":[131,121,251,379],"tbF_v_R_01":[55,181,402,319],"tbF_v_R_02":[104,198,305,302],"tbF_v_R_03":[106,202,301,298],"tbF_v_R_04":[103,204,307,296],"tbF_v_R_05":[123,145,267,355]},"low":{"fr":{"tbL_corelow_b_00":{"ws":[[400,484],[1131,484]],"fw":[[402,778],[1165,741]]},"tbL_corelow_b_01":{"ws":[[400,489],[1131,489]],"fw":[[405,768],[1186,739]]},"tbL_corelow_b_02":{"ws":[[400,495],[1131,495]],"fw":[[398,772],[1192,723]]},"tbL_corelow_b_03":{"ws":[[400,493],[1131,493]],"fw":[[404,780],[1190,747]]},"tbL_fistcall_00":{"ws":[[400,381],[1131,380]],"fw":[[402,653],[1155,620]]},"tbL_fistcall_01":{"ws":[[400,381],[1170,354]],"fw":[[405,643],[1133,437]]},"tbL_fistcall_02":{"ws":[[400,381],[1131,379]],"fw":[[398,647],[1143,0]]},"tbL_fistcall_03":{"ws":[[400,381],[1131,379]],"fw":[[404,655],[1148,0]]},"tbL_fistcall_04":{"ws":[[400,381],[1131,379]],"fw":[[402,653],[1148,0]]},"tbL_fistcall_05":{"ws":[[400,381],[1131,380]],"fw":[[405,643],[1156,464]]},"tbL_hurt_00":{"ws":[[400,381],[1131,380]],"fw":[[416,655],[1184,633]]},"tbL_hurt_01":{"ws":[[400,381],[1131,380]],"fw":[[418,646],[1191,612]]},"tbL_hurt_b_00":{"ws":[[400,485],[1131,485]],"fw":[[402,778],[1165,741]]},"tbL_hurt_b_01":{"ws":[[400,487],[1131,487]],"fw":[[405,768],[1186,739]]},"tbL_idle_00":{"ws":[[400,381],[1131,381]],"fw":[[402,653],[1165,621]]},"tbL_idle_01":{"ws":[[400,381],[1131,380]],"fw":[[405,643],[1186,619]]},"tbL_idle_02":{"ws":[[400,381],[1131,380]],"fw":[[398,647],[1192,603]]},"tbL_idle_03":{"ws":[[400,381],[1131,380]],"fw":[[404,655],[1190,627]]},"tbL_kick_00":{"ws":[[400,381],[1131,380]],"fw":[[402,653],[1165,621]]},"tbL_kick_01":{"ws":[[400,381],[1131,380]],"fw":[[405,643],[1186,619]]},"tbL_kick_02":{"ws":[[400,381],[1131,380]],"fw":[[398,647],[1192,603]]},"tbL_kick_03":{"ws":[[400,381],[1131,380]],"fw":[[404,655],[1190,627]]},"tbL_kick_04":{"ws":[[400,381],[1131,380]],"fw":[[402,653],[1165,621]]},"tbL_kick_05":{"ws":[[400,381],[1131,380]],"fw":[[405,643],[1186,619]]},"tbL_kneel_00":{"ws":[[400,381],[1131,380]],"fw":[[402,653],[1165,621]]},"tbL_kneel_01":{"ws":[[401,404],[1130,405]],"fw":[[405,671],[1186,643]]},"tbL_kneel_02":{"ws":[[400,437],[1131,437]],"fw":[[398,712],[1192,659]]},"tbL_kneel_03":{"ws":[[400,483],[1131,483]],"fw":[[404,773],[1190,729]]},"tbL_kneel_04":{"ws":[[400,485],[1131,485]],"fw":[[402,773],[1165,725]]},"tbL_kneel_05":{"ws":[[400,484],[1131,484]],"fw":[[405,762],[1186,722]]},"tbL_kneel_b_03":{"ws":[[400,483],[1131,483]],"fw":[[404,773],[1190,729]]},"tbL_kneel_b_04":{"ws":[[400,485],[1131,485]],"fw":[[402,773],[1165,725]]},"tbL_kneel_b_05":{"ws":[[400,484],[1131,484]],"fw":[[405,762],[1186,722]]},"tbL_stagger_b_00":{"ws":[[400,483],[1131,483]],"fw":[[402,778],[1165,741]]},"tbL_stagger_b_01":{"ws":[[400,490],[1131,490]],"fw":[[405,768],[1186,739]]},"tbL_stagger_b_02":{"ws":[[400,480],[1130,480]],"fw":[[398,772],[1192,721]]},"tbL_stagger_b_03":{"ws":[[400,485],[1131,485]],"fw":[[404,780],[1190,747]]},"tbL_step_00":{"ws":[[400,381],[1131,380]],"fw":[[402,653],[1165,621]]},"tbL_step_01":{"ws":[[400,381],[1131,380]],"fw":[[405,643],[1186,619]]},"tbL_step_02":{"ws":[[400,381],[1131,380]],"fw":[[398,647],[1192,603]]},"tbL_step_03":{"ws":[[400,381],[1131,380]],"fw":[[404,655],[1190,627]]},"tbL_step_04":{"ws":[[400,381],[1131,380]],"fw":[[402,653],[1165,621]]},"tbL_step_05":{"ws":[[400,381],[1131,380]],"fw":[[405,643],[1186,619]]},"tbL_step_06":{"ws":[[400,381],[1131,380]],"fw":[[398,647],[1192,603]]},"tbL_step_07":{"ws":[[400,381],[1131,380]],"fw":[[404,655],[1190,627]]},"tbL_stomp_00":{"ws":[[400,381],[1131,380]],"fw":[[402,653],[1165,621]]},"tbL_stomp_01":{"ws":[[400,381],[1131,380]],"fw":[[405,643],[1186,619]]},"tbL_stomp_02":{"ws":[[400,381],[1131,380]],"fw":[[398,647],[1192,603]]},"tbL_stomp_03":{"ws":[[400,381],[1131,380]],"fw":[[404,655],[1190,627]]},"tbL_stomp_04":{"ws":[[400,381],[1131,380]],"fw":[[402,653],[1165,621]]},"tbL_stomp_05":{"ws":[[400,381],[1131,380]],"fw":[[405,643],[1186,619]]},"tbL_stomp_06":{"ws":[[400,381],[1131,380]],"fw":[[398,647],[1192,603]]},"tbL_stomp_07":{"ws":[[400,381],[1131,380]],"fw":[[404,655],[1190,627]]},"tbL_fist_00":{},"tbL_fist_01":{},"tbL_fist_02":{},"tbL_fist_03":{},"tbL_crack_00":{}}}};
const ST='tbr', SID='tabar', WWD=1280, OX=384, OY=360;
const HP0=4800000, BARS=4, TLIM=360;
const PHP={chest:300000,shL:150000,shR:150000,horn:250000,core:400000};
const PNAME={chest:'胸前金徽',sh:'肩刺',horn:'獨角',core:'核心封環'};
const PSPR={chest:'chest',shL:'shoulder_L',shR:'shoulder_R',horn:'horn',core:'core'};
const TAKE=[0.10,0.30,0.50,0.75,1.00];
const K9={DMG:1.30,dmg:[1650,1800,1950],spd:70,LIFT:50,PAN:100,STORM_T:30,WIN:1,HPK:1.1,ZOOM:0.64,EXP:{pant:3.4,low:3.6,horn:3.4,core:3.8}};
const AN={idle:[4,5,1],walk:[4,6,1],attack:[6,10,0],hurt:[2,10,0],stagger:[4,5,0],entrance:[4,5,0],stomp:[6,9,0],slam:[6,9,0],pant:[4,4,1],
  skyswipe:[6,9,0],hornbolt:[6,8,0],cagegrab:[6,6,0],corepulse:[6,8,0],storm:[6,1,0]};
const LIFE=[['smug',1.2],['talk',1.8],['angry',1.0]], LFPS=3;
// 高度層：P1 地面／P2 兩側石台（高 95）＋斷柱（高 185）／P3 吊籠平台（高 112）。玩家的高度＝S0.tbE（站的面）＋P.h（引擎的跳躍高度）
const YB=[490,610];
const LAY={PS:95,PIL:185,CS:112,PL:[[190,470],[810,1090]],PIX:[[200,268],[1012,1080]],PIY:540,CX:[330,500,780,950],CW:58,CY:[522,588],RISE:1.6,LOWER:2.2,CAGEHP:3,RESP:5};
const FXM={bolt:[64,300,4,32,296],burst:[200,150,5,100,128],crack:[260,80,3,130,40],orb:[52,52,4,26,26],dust:[240,110,4,120,100]};
// ---------- 小工具 ----------
const LI={}; const LIMG=n=>{const dead=i=>i&&i.complete&&!i.naturalWidth;if(!LI[n]||dead(LI[n])){if(LI[n]&&(LI[n].__rt||0)>=3)return LI[n];const i=new Image();i.__rt=(LI[n]&&LI[n].__rt||0)+1;i.src='a/'+n+'.png'+(i.__rt>1?('?r='+i.__rt):'');LI[n]=i}return LI[n]};
const ok=i=>i&&i.complete&&i.naturalWidth>0;
const ALIAS={'tbF_v_L_00':'tbF_v_L_02'};// 包13 左拳 00 下半截被切掉 → 一律用 02
const IMN=new WeakMap();
const im0=n=>(typeof IMG!=='undefined'&&IMG[n]&&IMG[n].width)?IMG[n]:LIMG(n);
const im=n=>{n=ALIAS[n]||n;const I=im0(n);try{if(I&&typeof I==='object')IMN.set(I,n)}catch(e){}return I};
// t2：邊緣漸層補丁（<名>_e）：畫完原圖再疊一層，黑邊變帶色深邊、外側補過渡色階
let EP=null;function epHas(n){if(!EP){EP=new Set(window.__tbEP||[])}return EP.has(n)}
function dImg(c,I){const a=Array.prototype.slice.call(arguments,1);c.drawImage.apply(c,a);if(window.__tbNoEdge)return;const n=IMN.get(I);if(n&&epHas(n)){const P=im0(n+'_e');if(P&&P.complete&&P.naturalWidth){a[0]=P;c.drawImage.apply(c,a)}}}
const on=()=>typeof S0!=='undefined'&&S0&&S0.stage===ST;
const tbB=()=>{const b=on()&&S0.boss;return b&&b.tb?b:null};
const DF=()=>DIF();
const BD=()=>Math.round(CH(K9.dmg)*(DF().dmg||1));
const teleT=x=>x*(DF().tele||1);
let SRC=null;
function blit(I,sx,sy,sw,sh,x,y,ax,ay,face,sc){if(!ok(I))return;sc=sc||1;X.save();X.imageSmoothingEnabled=false;const dx=Math.round(x),dy=Math.round(y);
  if(face<0){X.translate(dx,0);X.scale(-1,1);X.drawImage(I,sx,sy,sw,sh,-ax*sc,dy-ay*sc,sw*sc,sh*sc)}else X.drawImage(I,sx,sy,sw,sh,dx-ax*sc,dy-ay*sc,sw*sc,sh*sc);X.restore()}
// ---------- 資料表 ----------
function installTables(){
  STAGES[ST]={img:'tbhall',ww:WWD,name:'決戰・圓形石殿',layers:1};
  WAVESET[ST]=[]; YBAND[ST]=[490,610]; MUSIC[ST]='m_tabar'; MOBHP.tabar=HP0; MOBHP.tbbug=45000;
  try{if(window.__bal1&&window.__bal1.stg67)window.__bal1.stg67[SID]={mat:.6,food:.65,foodS:.86,gear:1.4}}catch(e){}
}
function assetList(){const L=['tbhall','tbhall_big','tb_patch','tb_cage_00','tb_cage_01'];
  for(const k in AN)for(let i=0;i<AN[k][0];i++)L.push('tb_'+k+'_'+String(i).padStart(2,'0'));
  for(let i=0;i<6;i++)L.push('tbg_storm_0'+i);
  for(const a of ['angry','nod','smug','talk'])for(const f of ['00','01'])L.push('tb_life_'+a+'_'+f,'tb_emo_'+a+'_'+f);
  for(let i=0;i<12;i++)L.push('tb_finale_'+String(i).padStart(2,'0'));
  for(let i=0;i<4;i++)L.push('tbC_kneel_0'+i);
  for(const k in FXM)for(let i=0;i<FXM[k][2];i++)L.push('tb_fx_'+k+'_0'+i);
  for(let i=0;i<6;i++)L.push('tb_fx_chip_0'+i);
  for(const p of ['shoulder_L','shoulder_R','horn','chest','core'])L.push('tb_deb_'+p);
  L.push('tb_plat_L','tb_plat_R','tb_pillar','tb_arrow_00','tb_arrow_01');for(const n in ((D&&D.up)||{}))L.push(n);for(const n in ((D&&D.mid)||{})){L.push(n);if(D.mid[n].o&&n.indexOf('idle')<0)L.push('tbMo_'+n.slice(4))}for(let d=0;d<5;d++)for(const f of ['00','01'])L.push('tbU_msl_'+d+'_'+f);
  for(const [a,n] of [['idle',2],['walk',4],['climb',4],['push',4],['hurt',2],['die',4]])for(let i=0;i<n;i++)L.push('tbBug_'+a+'_0'+i);
  for(const n in ((D&&D.f13)||{}))L.push(n);for(const n in ((D&&D.low&&D.low.fr)||{}))L.push(n);for(const q of ['b','f'])for(const f of ['00','01'])L.push('tb_hcage_'+q+'_'+f);
  return L}
function wrapAssets(){const o=window.m2Assets;window.m2Assets=function(){return o().concat(assetList())}}
// ---------- 開場 ----------
function onStage(n){
  if(n!==ST)return;const s=S0,t=s.t; s.npc=null; s.lock=[0,0]; s.st={dmg:0,maxHit:0,hits:0,crits:0,zj:0,t0:t}; s.bossT0=t;
  s.tb={fx:[],rings:[],beams:[],nets:[]};
  const m=mob('tabar',820,520); m.face=-1; m.enter=false; m.r=110; m.tbBoss=1; m.hp=m.hpmax=Math.round(HP0*K9.HPK*(DF().hp||1)); s.mobs.push(m);
  const k=(DF().hp||1)*K9.HPK, parts={};for(const p in PHP)parts[p]={hp:Math.round(PHP[p]*k),max:Math.round(PHP[p]*k),br:0,brT:0};
  const entU=t+AN.entrance[0]/AN.entrance[1]+0.3;
  const b=s.boss={m,tb:1,t0:t,entU,ph:1,phT:t,nextAtk:entU+0.6,atk:null,parts,nb:0,hpL:m.hp,exp:{},q:[],lift:0,liftT:0,pan:0,panT:0,storm:null,stormed:{},
    melee:0,ctrU:0,stagU:0,tl:null,stat:{raw:0,part:{},expT:0,allT:null,breaks:[],st:t,layT:{}},fin:null,to:null,
    lay:{rise:0,riseT:null,cages:LAY.CX.map((x,i)=>({i,x,low:0,lowT:null,sw:0,swV:0,swP:0,hp:LAY.CAGEHP,st:'off',fy:0,fv:0})),warn:[]},prm:null};
  s.tbE=0;s.tbSf=null;s.tbA=0;s.tbPX=null;s.tbPY=null;
  // 生活動作（rec9 的開打前系統：m.life＝{t0,t1,seq}；玩家先出手就由那套 hitMob 掛鉤中斷）
  const tot=LIFE.reduce((a,x)=>a+x[1],0); m.life={t0:entU,t1:entU+tot,seq:LIFE}; m.__life=1; b.nextAtk=entU+tot+0.6;
  s.P.x=300;s.P.y=560;s.P.face=1; s.P.hp=HPMAX; s.P.rh=Math.max(s.P.rh||0,1);
  upInit(b);
  card('塔巴勒塔斯','第一章 最終王・煉魔魔像',2.4);
  setTimeout0(0.3,()=>sub('艾斯拉','……醒來吧，塔巴勒塔斯。把他們全部擋下。',2.4));
  setTimeout0(entU-t+1.3,()=>{if(lifeOn(m))sub('塔巴勒塔斯','侵入者。核心……運轉。',2.0)});
  for(let i=0;i<5;i++)fx('bolt',m.x+U(-60,60),GY(b)-2,0.35,{t0:t+0.1+i*0.16,top:1});
}
function wrapOnStage(){const o=window.m2OnStage;window.m2OnStage=function(n){o(n);try{onStage(n)}catch(e){console.warn('[tabar]',e)}}}
function lifeOn(m){const L=m&&m.life;return !!L&&S0.t>=L.t0&&S0.t<L.t1}
function lifeFrame(m){const e=S0.t-m.life.t0;let acc=0;for(const [a,d] of m.life.seq){if(e<acc+d){return a+'_'+((Math.floor((e-acc)*LFPS)%2)?'01':'00')}acc+=d}const L=m.life.seq;return L[L.length-1][0]+'_01'}
// ---------- 部位 ----------
const nBroken=b=>(b.parts.chest.br?1:0)+(b.parts.shL.br&&b.parts.shR.br?1:0)+(b.parts.horn.br?1:0)+(b.parts.core.br?1:0);
const unsealed=b=>b.parts.chest.br&&b.parts.shL.br&&b.parts.shR.br&&b.parts.horn.br;
function expose(b,ks,dur){const t=S0.t;for(const k of ks)if(!b.parts[k].br)b.exp[k]=Math.max(b.exp[k]||0,t+dur)}
function activePart(b){const t=S0.t,m=b.m,P=S0.P;if(b.storm||b.fin||b.to)return null;const lay=PL();
  if(b.sc==='up')return (!b.parts.horn.br&&(b.exp.horn||0)>t&&!b.U.rage&&hornNear(b,P.x))?'horn':null;
  if(b.sc==='mid')return midPart(b);
  if(b.sc==='low'&&b.L)return lowPart(b);
  if(b.sc==='core')return unsealed(b)&&!b.parts.core.br&&lay==='ground'?'core':null;
  if(unsealed(b)&&!b.parts.core.br&&b.ph===3)return (b.exp.core||0)>t&&lay==='cage'?'core':null;
  const L=[];if(!b.parts.chest.br&&(b.exp.chest||0)>t&&lay==='ground')L.push('chest');
  const hi=lay==='plat'||lay==='pil';
  for(const k of ['horn','shL','shR'])if(hi&&!b.parts[k].br&&(b.exp[k]||0)>t)L.push(k);
  if(!L.length)return null;
  if(L.includes('shL')&&L.includes('shR')){const left=P.x<m.x;const scrL=(m.face>0)?'shL':'shR';const want=left?scrL:(scrL==='shL'?'shR':'shL');L.splice(L.indexOf(want==='shL'?'shR':'shL'),1)}
  return L[0]}
// 露出了但玩家站錯層 → 給提示用
function exposedAny(b){const t=S0.t;const o=[];for(const k of ['chest','horn','shL','shR','core'])if(!b.parts[k].br&&(b.exp[k]||0)>t&&(k!=='core'||unsealed(b)))o.push(k);return o}
function needLay(k){const b=tbB();return k==='chest'?'ground':k==='core'?(b&&b.sc==='core'?'ground':'cage'):'plat'}
function PL(){const k=S0.tbSf;return !k?'ground':k[0]==='c'?'cage':k[0]==='q'?'pil':'plat'}
const PA=()=>(S0.tbE||0)+S0.P.h;

function partXY(b,k){if(b.sc==='up'&&k==='horn')return upKey(b,'horn');if(b.sc==='low'&&b.L&&k==='chest')return lowKey(b,'chest');if(b.sc==='mid'&&(k==='shL'||k==='shR'))return [k==='shL'?72:1202,-60];if((b.sc==='core'||b.shrink||b.fin)&&k==='core'){const sc=coreSc(b),m=b.m;return [m.x+(CB.CORE[0]-CB.FX)*sc,GY(b)-b.lift+(CB.CORE[1]-CB.FY)*sc]}const fr=curFrame(b),pc=D.pc[fr]||D.pc.idle_00,c=pc[PSPR[k]]||D.pc.idle_00[PSPR[k]]||D.pc.idle_00.chest,m=b.m;
  return [m.x+(c[0]-256)*m.face, GY(b)-b.lift+(c[1]-500)]}
const GY=b=>b.gy!=null?b.gy:b.m.y, DEP=55;
function settle(){const b=tbB();if(!b)return;const m=b.m;if(b.fin)return;
  const d=b.hpL-m.hp; if(d<=0){b.hpL=m.hp;return}
  b.stat.raw+=d; const k=activePart(b), n=nBroken(b);
  let hp=b.hpL-d*TAKE[n];
  if(k){const P=b.parts[k];let dv=d*(k==='core'?1.5:1);if(b.sc==='up'&&k==='horn'&&b.U){const cap=(b.U.hcap||P.max*UPK.HCAP)-(b.U.ohD||0);dv=Math.max(0,Math.min(dv,cap));b.U.ohD=(b.U.ohD||0)+dv;if(b.U.ohD>=(b.U.hcap||P.max*UPK.HCAP)-1&&P.hp-dv>1&&(b.exp.horn||0)>S0.t){b.exp.horn=S0.t;sub('','獨角縮回去了——等下一次過熱再打！',1.6)}}if(b.sc==='mid'&&b.M&&(k==='shL'||k==='shR')){const M=b.M,cap=P.max*MDK.VCAP-(M.visD||0);dv=Math.max(0,Math.min(dv,cap));M.visD=(M.visD||0)+dv;if(M.visD>=P.max*MDK.VCAP-1&&P.hp-dv>1&&!M.capT){M.capT=S0.t;if(b.atk)b.atk.capd=1;sub('','肩刺裂了一半——等下一次拳頭再上來打！',1.6);if(M.onSh)M.onSh.until=Math.min(M.onSh.until,S0.t+0.4);if(M.onF)offFist(b)}}P.hp-=dv;b.stat.part[k]=(b.stat.part[k]||0)+dv;if(P.hp<=0)breakPart(b,k)}
  if(!b.parts.core.br)hp=Math.max(hp,Math.round(m.hpmax*0.002));
  if(b.sc==='up')hp=Math.max(hp,Math.round(m.hpmax*UPK.CLAMP));else if(b.sc==='mid'&&b.seg&&b.seg.lost<3)hp=Math.max(hp,b.seg.th[2]);else if(b.sc==='low'&&!b.parts.chest.br)hp=Math.max(hp,Math.round(m.hpmax*0.25));
  if(b.sc==='low'&&b.L){if(!k)lowHitAnk(b,d);if(!(b.L.ank.F.br&&b.L.ank.B.br))hp=Math.max(hp,Math.round(b.L.lowH0-m.hpmax*0.12))}
  m.hp=hp; b.hpL=hp;
}
function breakPart(b,k){const s=S0,t=s.t,m=b.m,P=b.parts[k];if(P.br)return;P.br=1;P.hp=0;P.brT=t;delete b.exp[k];
  const [x,y]=partXY(b,k); b.stat.breaks.push([k,+(t-b.stat.st).toFixed(1)]);
  shake(14,0.5);sfx('crit',0.7);s.hitstop=Math.max(s.hitstop,0.12);
  const sp=PSPR[k];fx('deb',x,y,1.6,{img:'tb_deb_'+sp,vx:(x>m.x?1:-1)*U(120,220),vy:-U(260,360),gy:GY(b)+U(-6,10)});
  for(let i=0;i<9;i++)fx('chip',x+U(-20,20),y+U(-14,14),U(0.8,1.3),{i:i%6,vx:U(-260,260),vy:-U(160,420),gy:GY(b)+U(-12,16)});
  fx('burst',x,y+40,0.5,{sc:0.6});
  const nb=nBroken(b);
  const nm=k==='shL'||k==='shR'?(b.parts.shL.br&&b.parts.shR.br?'肩刺':'肩刺（一邊）'):(k==='chest'&&b.sc==='low'?'金色機械球':PNAME[k]);
  const last=k==='core'&&m.hp<=Math.round(m.hpmax*0.002)+1;
  if(!last)card('部位破壞！',nm+(k==='core'?'　──　核心曝露':'')+'　本體承傷 '+Math.round(TAKE[nb]*100)+'%',2.0);proc('部位破壞',[255,210,90],'破');
  if(k==='chest')sub('',b.sc==='low'?'金色機械球碎了！':'金徽碎了！風暴會變短、蓄力變慢。',2.2);
  if(k==='horn')sub('','獨角斷了！角雷和風暴的藍雷減半。',2.2);
  if((k==='shL'||k==='shR')&&b.parts.shL.br&&b.parts.shR.br)sub('','肩刺全斷！揮臂和高台橫掃的範圍變小。',2.2);
  if(k==='core'&&!last){sub('塔巴勒塔斯','……核……心……',2.0)}
  if(unsealed(b)&&!b.parts.core.br&&k!=='core')setTimeout0(1.4,()=>{if(S0.boss===b)sub('','核心封環解開了！現在核心會一直露出來（受到傷害 ×1.5）。',2.6)});
  if(nb>=4&&b.stat.allT==null)b.stat.allT=t-b.stat.st;
  // 斷部位 → 踉蹌 1.2 秒
  if(!b.storm){b.atk=null;s.tele=s.tele.filter(c=>c.done||!c.tb);b.stagU=t+1.2;b.stagT0=t;b.nextAtk=Math.max(b.nextAtk,t+1.8)}
}
// ---------- 招式 ----------
function tele(x,y,r,dt,dmg,o){const s=S0,t=s.t;const c=Object.assign({x:clamp(x,40,WWD-40),y:clamp(y,YMIN,YMAX),r,t0:t,t1:t+teleT(dt),dmg,big:r>=130,tb:1,mv:CUR},o||{});s.tele.push(c);return c}
let CUR=null;
function atk(b,k,anim,dur,hitAt,o){const t=S0.t,fps=AN[anim][1];b.atk=Object.assign({k,anim,t0:t,animT:t+Math.max(0,hitAt-3/fps),end:t+Math.max(dur,hitAt+0.5),hitAt,done:0},o||{})}
function moveList(b){const P=S0.P,m=b.m,d=Math.abs(P.x-m.x),L=[],lay=PL();if(b.sc==='core')return [['corepulse',2],['slam',lay==='ground'?1.2:0.3]];
  const chest=!b.parts.chest.br,shOK=!b.parts.shL.br||!b.parts.shR.br;
  if(b.ph===1){L.push(['swing',d<330?3:1],['slam',d<420?2:1],['stomp',chest?3:1])}
  if(b.ph===2){L.push(['sweep',shOK?3:(lay!=='ground'?2:0.5)],['hornbolt',!b.parts.horn.br?3:(lay!=='ground'?1.5:0.5)],['swing',lay==='ground'&&d<330?1:0],['stomp',b.sc==='mid'?0:chest?2:(lay==='ground'?0.6:0)])}
  if(b.ph===3){const up=b.lay.cages.some(c=>c.st==='up');L.push(['cagepunch',up?(lay==='cage'?3:1.5):0],['cagegrab',2],['corepulse',2],['slam',lay==='ground'&&d<420?1.5:0.3],['stomp',chest?2:(lay==='ground'?0.5:0)])}
  return L}
function choose(b){if(b.q.length)return b.q.shift();
  // 保底：連續兩招沒有露出部位，下一招一定是會露出部位的招（讓每場的節奏穩定）
  const ex=b.ph===1?(!b.parts.chest.br?'stomp':null):b.ph===2?((!b.parts.shL.br||!b.parts.shR.br)&&(b.parts.horn.br||Math.random()<0.5)?'sweep':!b.parts.horn.br?'hornbolt':null):(unsealed(b)&&!b.parts.core.br?(b.sc==='core'||Math.random()<0.5?'corepulse':'cagegrab'):null);
  if(ex&&(b.noExp||0)>=2){b.noExp=0;return ex}const L=moveList(b).filter(x=>x[1]>0);let tot=L.reduce((a,x)=>a+x[1],0),r=Math.random()*tot;
  for(const [k,w] of L){if((r-=w)<0){if(k===b.last&&L.length>1&&Math.random()<0.6)continue;return k}}return L[0][0]}
function start(b,mv){if(mv!=='counter')b.noExp=(mv==='stomp'&&b.ph===1)||(b.ph===2&&(mv==='sweep'||mv==='hornbolt'))||(b.ph===3&&(mv==='corepulse'||mv==='cagegrab'))?0:(b.noExp||0)+1;CUR='tb:'+mv;try{start0(b,mv)}finally{CUR=null}b.last=mv}
function start0(b,mv){
  const s=S0,P=s.P,T=s.t,m=b.m,D0=BD(),shk=(b.parts.shL.br&&b.parts.shR.br)?0.75:1,hornN=b.parts.horn.br?0.5:1;
  if(!b.ph2Lock)m.face=P.x>=m.x?1:-1;
  const fy=m.y;
  if(mv==='swing'){let c;for(const [dx,dy] of [[150,0],[250,-34],[250,34],[340,0]])c=tele(m.x+m.face*dx*shk,fy+dy,105*shk,0.95,D0,{g:'sw'+T});atk(b,mv,'attack',1.1,c.t1-T)}
  if(mv==='slam'){let c;for(const dx of [170,300])c=tele(m.x+m.face*dx,P.y,125,1.10,Math.round(D0*1.1),{g:'sl'+T+dx});atk(b,mv,'slam',1.2,c.t1-T,{burst:[m.x+m.face*170,m.x+m.face*300]})}
  if(mv==='stomp'){const c=tele(m.x,fy,215,1.0,D0,{big:true});atk(b,mv,'stomp',1.05,c.t1-T,{pant:1})}
  // P2 高台橫掃：手掃過玩家那一側的石台（紅框預警），肩刺在橫掃時升到最高 → 露出
  if(mv==='sweep'){const side=P.x<640?0:1;m.face=side?1:-1;const [a,c]=LAY.PL[side],w=(c-a)*shk,x0=side?a:c-w,x1=side?a+w:c,tt=teleT(1.6);
    warn(b,{k:'p'+side,lay:'p',x0,x1,y0:YB[0],y1:YB[1],s:LAY.PS,t1:T+tt,dmg:D0,src:'tb:sweep',hand:side});
    expose(b,['shL','shR'],tt+K9.EXP.low);prompt('肩刺升到最高了！','站在高台上打肩刺',[255,214,90]);sub('','它的手要掃過高台了——跳下去，或跳上斷柱！',1.6);
    atk(b,mv,'skyswipe',tt+0.7,tt,{low:1})}
  // P2 角雷：低頭瞄準（獨角露出），之後往玩家那一層射；地面另外有落雷
  if(mv==='hornbolt'){const side=P.x<640?0:1;m.face=side?1:-1;const lay=PL(),tt=teleT(3.0);expose(b,['horn'],K9.EXP.horn);
    if(lay==='pil'){const [a,c]=LAY.PIX[side];warn(b,{k:'q'+side,lay:'q',x0:a-6,x1:c+6,y0:YB[0],y1:LAY.PIY,s:LAY.PIL,t1:T+tt,dmg:Math.round(D0*0.95),src:'tb:hornbolt'})}
    else{const [a,c]=LAY.PL[side];warn(b,{k:'p'+side,lay:'p',x0:a,x1:c,y0:YB[0],y1:YB[1],s:LAY.PS,t1:T+tt,dmg:Math.round(D0*0.95),src:'tb:hornbolt'})}
    const nb=Math.round(6*hornN);if(lay==='ground')for(let i=0;i<nb;i++){const tc=tele(P.x+U(-260,260),clamp(P.y+U(-50,50),YMIN,YMAX),62,tt*0.6+i*0.12,Math.round(D0*0.7),{g:'hz'+T+i});fx('bolt',tc.x,tc.y,0.4,{t0:tc.t1-0.12})}
    prompt('它低頭瞄準了！','獨角露出——站高台打獨角，紅框亮了就跳開',[150,210,255]);
    atk(b,mv,'hornbolt',tt+0.9,tt,{beam:[m.x,lay==='pil'?LAY.PIY-25:560,side?1:-1,lay==='pil'?LAY.PIL:LAY.PS]});setTimeout0(Math.max(0,tt-0.8),()=>{if(S0.boss===b)sub('塔巴勒塔斯','角雷——',0.9)})}
  // P3 打吊籠：拳頭打一個吊籠（優先打玩家站的那個）；打 3 下吊籠會掉下去
  if(mv==='cagepunch'){const up=b.lay.cages.filter(c=>c.st==='up');if(!up.length){start0(b,'corepulse');return}
    const my=S0.tbSf&&S0.tbSf[0]==='c'?b.lay.cages[+S0.tbSf.slice(1)]:null;const cg=my&&my.st==='up'?my:up[Math.floor(Math.random()*up.length)];
    m.face=cg.x>=m.x?1:-1;const tt=teleT(1.4);warn(b,{k:'c'+cg.i,lay:'c',cage:cg.i,t1:T+tt,dmg:Math.round(D0*0.6),src:'tb:cagepunch'});
    sub('','它要打吊籠了！換一個籠子，或先跳下去！',1.4);atk(b,mv,'attack',tt+0.6,tt,{cage:cg.i})}
  // P3 仰身抓籠：抓艾斯拉籠裡的藍雷，劈向玩家所在的吊籠和地面
  if(mv==='cagegrab'){const nb=Math.round(8*hornN);b.cageU=T+2.6;const tt=teleT(1.5);
    const up=b.lay.cages.filter(c=>c.st==='up');const my=S0.tbSf&&S0.tbSf[0]==='c'?+S0.tbSf.slice(1):-1;
    const hitC=up.filter(c=>c.i===my||Math.random()<0.35).slice(0,Math.max(1,Math.round(2*hornN)));
    for(const c of hitC)warn(b,{k:'c'+c.i,lay:'c',cage:c.i,t1:T+tt+0.2*c.i,dmg:Math.round(D0*0.6),src:'tb:cagegrab',bolt:1});
    if(PL()==='ground')for(let i=0;i<nb;i++){const tc=tele(i===0?P.x:P.x+U(-320,320),i===0?P.y:clamp(P.y+U(-60,60),YMIN,YMAX),66,1.0+i*0.14,Math.round(D0*0.75),{g:'cg'+T+i});fx('bolt',tc.x,tc.y,0.4,{t0:tc.t1-0.12})}
    for(let i=0;i<4;i++)fx('orb',m.x+U(-300,300),U(60,200),1.6,{t0:T+0.3+i*0.2,fly:1});
    atk(b,mv,'cagegrab',tt+0.9,0.9);sub('','它仰身抓下吊籠裡的藍雷！紅框的籠子快離開！',1.6)}
  if(mv==='corepulse'){const c=tele(m.x,fy,170,0.85,D0,{big:true});atk(b,mv,'corepulse',1.9,c.t1-T,{pulses:[0.0,0.55],pd:Math.round(D0*0.5)})}
  if(mv==='counter'&&PL()==='ground'){atk(b,mv,'stomp',1.2,0.75,{ring:1});s.tb.fx.push({k:'cwarn',x:m.x,y:m.y,t0:T,dur:0.75,r:300});if(Math.random()<0.6)sub('塔巴勒塔斯','……退下。',1.0)}
}
function hit(b){const s=S0,a=b.atk,m=b.m,t=s.t;
  if(a.k==='slam'||a.k==='stomp'||a.k==='counter'){shake(a.k==='stomp'?12:10,0.35);sfx('slam',0.6)}
  if(a.burst)for(const x of a.burst){fx('burst',x,S0.P.y,0.55);fx('crack',x,S0.P.y,1.2)}
  if(a.k==='stomp'){fx('crack',m.x,m.y,1.4,{sc:1.4});if(a.pant){b.q.unshift('__pant')}}
  if(a.k==='counter'){s.tb.rings.push({x:m.x,y:m.y,t0:t,dur:0.45,r:300,dmg:Math.round(BD()*0.55),hit:false,col:[90,170,255],src:'tb:counter'})}
  if(a.beam){s.tb.beams.push({x:a.beam[0],y:a.beam[1],dir:a.beam[2],s:a.beam[3]||0,t0:t,dur:0.45,h:b.lift+Math.round((500-108)*0.15)})}
  if(a.k==='cagepunch'){}
  if((a.k==='corepulse'||a.k==='cagegrab')&&unsealed(b)&&!b.parts.core.br)b.q.unshift('__core');
  if(a.pulses){for(const dt of a.pulses)setTimeout0(dt,()=>{if(S0.boss!==b||b.fin)return;s.tb.rings.push({x:m.x,y:m.y,t0:S0.t,dur:0.6,r:330,dmg:a.pd,hit:false,col:[120,200,255],src:'tb:corepulse'});shake(6,0.2)})}
}
// 喘息／俯身（部位露出）：P1 金徽、P2 肩刺
function special(b,mv){const s=S0,T=s.t;
  if(mv==='__pant'){const d=K9.EXP.pant;b.atk={k:'pant',anim:'pant',t0:T,animT:T,end:T+d,hitAt:99,done:1};expose(b,['chest'],d);prompt('金徽露出！','它喘氣時金徽降到地面——在地面打！',[255,214,90]);return true}
  if(mv==='__core'){const d=K9.EXP.core;b.atk={k:'vent',anim:'pant',t0:T,animT:T,end:T+d,hitAt:99,done:1};expose(b,['core'],d);prompt('核心露出！',(tbB()&&tbB().sc==='core'?'藍晶核心就在地面——打它！':'從吊籠裡打藍晶核心！'),[120,210,255]);return true}
  return false}
// ---------- 風暴 ----------
function stormDur(b){return b.parts.chest.br?{ch:2.6,all:4.6}:{ch:1.6,all:6.4}}
function startStorm(b){const s=S0,T=s.t,m=b.m,P=s.P,sd=stormDur(b),D0=BD();b.atk=null;b.storm={t0:T,ch:sd.ch,end:T+sd.ch+sd.all*0.62+1.0};b.stormed[b.ph]=1;b.exp={};
  card('風暴','全身轉為橙金——快找格子之間的空隙！',1.8);sfx('slam',0.7);
  for(let i=0;i<18;i++)fx('chip',m.x+U(-170,170),GY(b)-b.lift-U(120,380),U(1.0,1.6),{i:i%6,vx:U(-440,440),vy:-U(80,360),gy:clamp(GY(b)+U(-30,90),YMIN,YMAX)});// 石塊散開
  const cw=150,y0=YMIN+12,rows=3,rh=(YMAX-YMIN-24)/(rows-1);
  for(let r=0;r<rows;r++)for(let c=0;c<9;c++){const x=70+c*cw,y=y0+r*rh,par=(r+c)%2;
    tele(x,y,78,sd.ch+par*1.25,Math.round(D0*0.8),{g:'stg'+T+'_'+par+'_'+r+'_'+c,grid:1,stormGrid:par})}
  const nb=Math.round(8*(b.parts.horn.br?0.5:1));
  for(let i=0;i<nb;i++){const tc=tele(P.x+U(-300,300),clamp(P.y+U(-50,50),YMIN,YMAX),58,sd.ch+0.6+i*0.22,Math.round(D0*0.6),{g:'sb'+T+i});fx('bolt',tc.x,tc.y,0.4,{t0:tc.t1-0.12})}
  const land=tele(m.x,m.y,250,sd.ch+sd.all*0.62+0.4,Math.round(D0*1.0),{big:true,g:'sland'+T});b.storm.land=land.t1;
}
function stepStorm(b){const s=S0,T=s.t,st=b.storm;if(!st)return false;const m=b.m;
  if(!st.boom&&T>=st.land){st.boom=1;fx('burst',m.x,m.y,0.7,{sc:1.6});fx('crack',m.x,m.y,1.6,{sc:1.6});shake(16,0.6);sfx('crit',0.6)}
  if(T>=st.end){b.storm=null;b.nextAtk=T+1.4}
  return true}
// ---------- 每格 ----------
function stepBoss(dt){
  const s=S0,b=s.boss,T=s.t,P=s.P,m=b.m; if(!(b.sc==='mid'&&b.M)&&!(b.sc==='low'&&b.L))stepLayers(b,dt); stepTele(); stepRings(); stepWarn(b); settle();
  if(b.fin){stepFin(b,dt);return}
  if(!m||m.gone)return;
  if(b.sc==='up'){stepUp(b,dt);return}
  if(b.sc==='mid'&&b.M){stepMid(b,dt);return}
  if(b.sc==='low'&&b.L){stepLow(b,dt);return}
  m.state='walk';m.h=0;m.vh=0;m.vx=0;m.stun=0;
  if(b.tl==null&&T>=(m.life?m.life.t1:b.entU)){b.tl=T+TLIM;b.stat.st=T;b.stat.layT[1]=T;prompt('第一層：地面','打它的腿、引它重踏——重踏後它會喘氣，金徽降到地面',[255,226,150],3.4)}
  if(b.to){stepTO(b);return}
  if(b.tl!=null&&T>=b.tl&&!P.dead){timeOut(b);return}
  // 階段
  stepScene(b);
  const lt=b.ph===2?K9.LIFT:0;b.lift+=clamp(lt-b.lift,-dt*90,dt*90);
  // 鏡頭：P2 跟著玩家高度略往上；P3 跳進吊籠時往上搖（空中戰）
  const E=PA(),pt=b.sc==='core'||b.sc==='low'?0:b.ph===3?40+clamp(E,0,140)*0.6:b.ph===2?10+clamp(E,0,200)*0.3:0;b.pan+=clamp(pt-b.pan,-dt*110,dt*110);
  if(b.sc==='core')brStep(b,dt,!b.atk&&!(T<b.stagU)&&!b.shrink);
  if(T<b.entU||lifeOn(m)){m.moving=false;return}
  if(stepStorm(b)){m.moving=false;return}
  if(T<b.stagU){m.moving=false;return}
  // 風暴（每階段一次）：血量門檻或該階段 35 秒
  const f=m.hp/m.hpmax,thr={1:0.875,2:0.625,3:0.375}[b.ph];
  if(!b.stormed[b.ph]&&!b.atk&&T-b.phT>=6&&(f<=thr||T-b.phT>=K9.STORM_T)){startStorm(b);return}
  if(b.atk){const a=b.atk;m.moving=false;if(!a.done&&T>=a.t0+a.hitAt){a.done=1;hit(b)}if(T>=a.end){b.atk=null;b.nextAtk=T+U(1.0,1.8)*(DF().cd||1)}return}
  // 近身懲罰（貼著打太久）：不在露出部位的時候才算
  const md=Math.hypot(P.x-m.x,(P.y-m.y)*2.2),openW=activePart(b);
  b.melee=clamp(b.melee+(md<190&&!openW?dt:-dt*0.6),0,9);
  if(b.melee>=3.2&&!P.dead&&T>=b.ctrU){b.melee=0;b.ctrU=T+8;start(b,'counter');return}
  if(b.ph===1){const want=P.x>=m.x?1:-1;if(T-(b.turnT||0)>0.5){m.face=want;b.turnT=T}
    const gx=clamp(P.x-want*320,480,800),gy=clamp(P.y,YMIN,YMAX),dx=gx-m.x,dy=gy-m.y,dd=Math.hypot(dx,dy*1.6);m.moving=dd>16;
    if(m.moving){const sp=K9.spd*(DF().spd||1);m.x+=dx/dd*sp*dt;m.y+=dy/dd*sp*0.5*dt}}
  else{if(!b.atk)m.face=P.x>=m.x?1:-1;const gx=b.kneel?m.x:640,gy=b.kneel?m.y:b.ph===3?YMIN+20:YMIN,dx=gx-m.x,dy=gy-m.y,dd=Math.hypot(dx,dy);m.moving=dd>8;if(m.moving){m.x+=dx/dd*160*dt;m.y+=dy/dd*80*dt}}
  m.x=clamp(m.x,BX0,BX1);m.y=clamp(m.y,YMIN,YMAX);
  if(T>=b.nextAtk&&!P.dead&&!s.trans){const mv=choose(b);if(!special(b,mv))start(b,mv)}
}
const BX0=400,BX1=880;
function setPh(b,n){const s=S0;b.ph=n;b.phT=s.t;b.q=[];b.nextAtk=s.t+1.8;
  if(n===2){b.lay.riseT=s.t;shake(10,1.2);fx('crack',640,YMIN,1.4,{sc:1.4});for(const [a,c] of LAY.PL)for(let i=0;i<4;i++)fx('dust',a+(c-a)*(i+0.5)/4,YB[1]-4,1.6,{t0:s.t+i*0.12});
    prompt('第二層：跳上高台！','兩側石台升起來了——站上去打肩刺和獨角',[255,214,90],3.2);sfx('slam',0.7);b.stat.layT[2]=s.t}
  if(n===3){b.lay.sinkT=s.t+0.4;for(const c of b.lay.cages){c.st='lower';c.lowT=s.t+c.i*0.25}shake(8,0.4);sub('艾斯拉','不……別碰籠子！',2.0);
    setTimeout0(LAY.LOWER+0.6,()=>{if(S0.boss===b)prompt('第三層：跳進吊籠！','吊籠降下來了——跳進去，從空中打藍晶核心',[120,210,255],3.2)});b.stat.layT[3]=s.t}}
function stepTele(){const s=S0,T=s.t,P=s.P;
  for(const c of s.tele){if(!c.tb||c.done||T<c.t1)continue;c.done=true;if(c.dmg===0)continue;
    shake(c.big?10:4,0.25);if(!c.grid)puff(c.x,c.y,c.big?18:8,[200,120,90],c.r,0.5,3);s.fx.push({k:'ring',x:c.x,y:c.y,t0:T,col:c.grid?[250,170,70]:[230,90,110],big:!!c.big});
    if(c.grid&&Math.random()<0.35)fx('bolt',c.x,c.y,0.3);
    const lay=PL(),layOK=c.grid||c.g&&String(c.g).startsWith('sland')||lay==='ground';
    if(!P.dead&&layOK&&teleIn(c,P)&&!(c.g&&s.tg[c.g])){if(c.g)s.tg[c.g]=1;SRC=c.mv||'tb:tele';if(c.grid)SRC='tb:storm';teleHurtP(c,P);SRC=null}}
  s.tele=s.tele.filter(c=>!c.tb||T<c.t1+0.5)}
function stepRings(){const s=S0,P=s.P,G=s.tb;if(!G)return;
  for(const g of G.rings){const u=(s.t-g.t0)/g.dur;if(u<0||u>1)continue;const rr=30+(g.r-30)*u,d=Math.hypot(P.x-g.x,(P.y-g.y)*2.2);
    if(!g.hit&&!P.dead&&PL()==='ground'&&Math.abs(d-rr)<34&&P.h<38){g.hit=true;SRC=g.src;hurtP(g.dmg,P.x,P.y-60);SRC=null}}
  G.rings=G.rings.filter(g=>s.t<g.t0+g.dur+0.15);G.beams=G.beams.filter(g=>s.t<g.t0+g.dur);
  G.fx=G.fx.filter(f=>s.t<f.t0+f.dur+0.05)}
// ---------- 高度層（站立、走出邊緣、側邊擋住、吊籠晃動與掉落）----------
function surfaces(b){const L=[];if(!b||!b.lay)return L;const Y=b.lay;
  if(Y.rise>0){const sh=Math.round(LAY.PS*Y.rise);LAY.PL.forEach(([a,c],i)=>L.push({k:'p'+i,kind:'plat',side:i,x0:a,x1:c,y0:YB[0],y1:YB[1],s:sh}));
    if(Y.rise>=1)LAY.PIX.forEach(([a,c],i)=>(Y.pilGone&&Y.pilGone[i])||L.push({k:'q'+i,kind:'pil',side:i,x0:a,x1:c,y0:YB[0],y1:LAY.PIY,s:LAY.PIL}))}
  for(const c of Y.cages){if(c.st!=='up')continue;const x=c.x+c.sw;L.push({k:'c'+c.i,kind:'cage',cg:c,x0:x-LAY.CW,x1:x+LAY.CW,y0:LAY.CY[0],y1:LAY.CY[1],s:LAY.CS,oneway:1})}
  return L}
function stepLayers(b,dt){const s=S0,P=s.P,T=s.t,Y=b.lay;if(!Y)return;
  if(Y.sinkT!=null)Y.rise=1-clamp((T-Y.sinkT)/LAY.RISE,0,1);else if(Y.riseT!=null)Y.rise=clamp((T-Y.riseT)/LAY.RISE,0,1);
  for(const c of Y.cages){
    if(c.st==='lower'){c.low=clamp((T-c.lowT)/LAY.LOWER,0,1);if(c.low>=1){c.st='up';shake(4,0.2)}}
    c.swV+=(-c.sw*9-c.swV*1.6)*dt;const sw0=c.sw;c.sw+=c.swV*dt;c.swP=c.sw-sw0;c.sw+=Math.sin(T*1.3+c.i*1.7)*0.06;
    if(c.st==='fall'){c.fv+=1400*dt;c.fy+=c.fv*dt;if(c.fy>=LAY.CS&&!c.landed){c.landed=1;c.fy=LAY.CS;shake(10,0.4);sfx('slam',0.5);fx('dust',c.x,LAY.CY[1],1.2);fx('crack',c.x,LAY.CY[1]-10,1.0,{sc:0.7});c.goneT=T}
      if(c.landed&&T>c.goneT+0.8){c.st='gone';c.respT=T+LAY.RESP}}
    if(c.st==='gone'&&T>=c.respT&&b.ph===3&&!b.fin){Object.assign(c,{st:'lower',low:0,lowT:T,hp:LAY.CAGEHP,fy:0,fv:0,landed:0,sw:0,swV:0})}}
  const L=surfaces(b);let E=s.tbE||0;const A=E+P.h,pA=s.tbA==null?A:s.tbA,px=s.tbPX==null?P.x:s.tbPX,py=s.tbPY==null?P.y:s.tbPY;
  const inside=(f,x,y)=>x>=f.x0&&x<=f.x1&&y>=f.y0&&y<=f.y1;
  let cur=s.tbSf?L.find(f=>f.k===s.tbSf):null;
  if(cur&&cur.kind==='cage'){P.x+=cur.cg.swP;cur.x0+=0;}
  if(E>0){
    if(!cur||!inside(cur,P.x,P.y)){const below=L.filter(f=>f!==cur&&inside(f,P.x,P.y)&&f.s<=A+1).sort((a,c)=>c.s-a.s)[0];
      if(below){P.h=Math.max(0,A-below.s);E=below.s;cur=below}else{P.h=A;E=0;cur=null}if(P.h>0&&P.vh>0)P.vh=0}
    else if(cur.s!==E){const d=cur.s-E;E=cur.s;if(P.h<=0)P.h=0;else P.h=Math.max(0,P.h-d)}}
  // 落到某個面上（往下掉的時候，上一格在面之上、這一格穿過面）
  if(P.vh<=0){const A2=E+P.h;for(const f of L.slice().sort((a,c)=>c.s-a.s)){if(f===cur||f.s<=E)continue;if(inside(f,P.x,P.y)&&pA>=f.s-0.5&&A2<=f.s+0.5){E=f.s;P.h=0;P.vh=0;cur=f;puff(P.x,P.y-3,4,[214,170,128],20,0.35,2);break}}}
  // 實心的石台／斷柱：從側邊撞到就擋住（吊籠是單向的，可以從下面跳上去）
  const A3=E+P.h;for(const f of L){if(f===cur||f.oneway)continue;if(inside(f,P.x,P.y)&&A3<f.s-3){
      if(!inside(f,px,py)){P.x=px;P.y=py}else{const dl=P.x-f.x0,dr=f.x1-P.x;P.x=dl<dr?f.x0-6:f.x1+6}}}
  s.tbE=E;s.tbSf=cur?cur.k:null;s.tbA=E+P.h;s.tbPX=P.x;s.tbPY=P.y;
  if(cur){b.stat.onT=b.stat.onT||{};b.stat.onT[cur.kind]=(b.stat.onT[cur.kind]||0)+dt}}
// 高處的預警（石台頂、斷柱頂、吊籠）：紅框閃，時間到時玩家還在那個面上就受傷
function warn(b,o){const w=Object.assign({t0:S0.t,done:0},o);b.lay.warn.push(w);return w}
function warnHit(w){const s=S0,P=s.P,k=s.tbSf;if(P.dead)return false;
  if(w.lay==='c')return k==='c'+w.cage;
  if(w.lay==='q')return k===w.k;
  if(w.lay==='p'){const A=PA(),f={x0:w.x0,x1:w.x1};return (k===w.k&&P.x>=w.x0&&P.x<=w.x1)||(!k&&A>=LAY.PS-10&&A<=LAY.PS+70&&P.x>=w.x0&&P.x<=w.x1)}
  return false}
function stepWarn(b){const s=S0,T=s.t,Y=b.lay;if(!Y)return;
  for(const w of Y.warn){if(w.done||T<w.t1)continue;w.done=1;
    if(w.lay==='c'){const c=Y.cages[w.cage];if(c&&c.st==='up'){c.swV+=(c.x<b.m.x?-1:1)*120;shake(8,0.3);sfx('slam',0.5);fx('burst',c.x,LAY.CY[1]-LAY.CS-40,0.5,{sc:0.6});if(w.bolt)fx('bolt',c.x,LAY.CY[1]-LAY.CS,0.4,{top:1});
        if(!w.bolt){c.hp--;if(c.hp<=0){c.st='fall';c.fy=0;c.fv=-60;sub('','吊籠掉下去了！（一會兒後會再降下來）',1.6)}}}}
    else{shake(8,0.3);sfx('slam',0.45);const y=(w.y0+w.y1)/2-w.s;fx('burst',(w.x0+w.x1)/2,y+40,0.5,{sc:0.8})}
    if(warnHit(w)){SRC=w.src;hurtP(w.dmg,s.P.x,s.P.y-(s.tbE||0)-60);SRC=null}}
  Y.warn=Y.warn.filter(w=>T<w.t1+0.4)}
// AUTO：會跳上石台、跳進吊籠、紅框亮了會離開（只在 AUTO 模式）
function aiLayer(){const s=S0,P=s.P,b=tbB();if(!b||!b.lay||b.fin||b.to||P.dead||s.trans)return;const m=b.m,T=s.t;
  if(T<b.entU||lifeOn(m))return;
  const L=surfaces(b),cur=s.tbSf?L.find(f=>f.k===s.tbSf):null,E=s.tbE||0;
  const quiet=()=>Object.assign(AI,{atk:0,skill:0,stab:0,sum:0,dodge:0,ult:0,jump:0});
  // 要去哪一層
  const ex=exposedAny(b);let want='ground';
  if(b.storm)want='ground';
  else if(b.ph===2)want=ex.includes('chest')&&!ex.some(k=>k!=='chest')?'ground':'plat';
  else if(b.ph===3)want=b.sc==='core'?'ground':ex.includes('chest')&&!ex.includes('core')?'ground':'cage';
  // 我站的面有紅框 → 先離開
  const danger=f=>b.lay.warn.some(w=>!w.done&&w.t1-T<1.6&&(w.lay==='c'?f.k==='c'+w.cage:w.k===f.k));
  if(cur&&danger(cur)){quiet();const out=cur.kind==='cage'?(P.x<cur.cg.x+cur.cg.sw?-1:1):(cur.side===0?1:-1);if(cur.kind==='pil'){AI.mx=cur.side===0?1:-1}else AI.mx=out;AI.my=0;s.tbAI='evade';return}
  if(cur&&(want===cur.kind||want==='plat'&&cur.kind==='pil')){// 站好：不要走出去
    const mg=cur.kind==='cage'?14:18;if(P.x+AI.mx*12<cur.x0+mg||P.x+AI.mx*12>cur.x1-mg)AI.mx=P.x<cur.x0+mg?1:P.x>cur.x1-mg?-1:0;
    if(P.y+AI.my*8<cur.y0+8||P.y+AI.my*8>cur.y1-8)AI.my=P.y<cur.y0+8?1:P.y>cur.y1-8?-1:0;
    AI.jump=0;AI.dodge=0;if(!P.act&&AI.mx===0)P.face=m.x>=P.x?1:-1;if(typeof isArcher==='function'&&isArcher()&&activePart(b)&&(!P.act||P.act.type==='as')){AI.down=0;AI.ult=0;AI.atk=(Math.floor(T*60)%8)<1?1:0;AI.hold=0.04;AI.skill=0;AI.stab=(Math.floor(T*60)%40)<1?1:0}s.tbAI='hold';return}
  if(want==='ground'){if(cur){quiet();AI.mx=cur.kind==='cage'?(P.x<640?1:-1)*(Math.abs(P.x-(cur.x0+cur.x1)/2)>0?1:1):(cur.side===0?1:-1);AI.my=0;if(cur.kind==='pil')AI.mx=cur.side===0?1:-1;s.tbAI='down'}return}
  // 選目標
  let tgt=null;
  if(want==='plat'){const side=P.x<640?0:1;tgt=L.find(f=>f.k==='p'+side&&!danger(f))||L.find(f=>f.kind==='plat'&&!danger(f))}
  else{const cs=L.filter(f=>f.kind==='cage'&&!danger(f)&&!b.lay.warn.some(w=>!w.done&&w.lay==='c'&&f.k==='c'+w.cage));cs.sort((a,c)=>Math.abs((a.x0+a.x1)/2-640)-Math.abs((c.x0+c.x1)/2-640)+(Math.abs((a.x0+a.x1)/2-P.x)-Math.abs((c.x0+c.x1)/2-P.x))*0.6);tgt=cs[0]}
  if(!tgt)return;quiet();s.tbAI='go:'+tgt.k;
  const cx=(tgt.x0+tgt.x1)/2,cy=(tgt.y0+tgt.y1)/2;
  if(tgt.kind==='plat'){const inX=tgt.side===0?tgt.x1:tgt.x0,dir=tgt.side===0?-1:1,ax=inX-dir*44;
    if(P.h>0||P.vh>0){AI.mx=dir;AI.my=0;return}
    const dx=ax-P.x;if(Math.abs(dx)>14||Math.abs(P.y-cy)>40){AI.mx=Math.abs(dx)>14?Math.sign(dx):0;AI.my=Math.abs(P.y-cy)>40?Math.sign(cy-P.y):0;return}
    if(!P.act){AI.jump=1;AI.mx=dir}return}
  // 吊籠：站到正下方再直直跳上去
  if(P.h>0||P.vh>0){AI.mx=Math.abs(cx-P.x)>6?Math.sign(cx-P.x):0;AI.my=0;return}
  const dx=cx-P.x,dy=cy-P.y;if(Math.abs(dx)>16||Math.abs(dy)>14){AI.mx=Math.abs(dx)>16?Math.sign(dx):0;AI.my=Math.abs(dy)>14?Math.sign(dy):0;return}
  if(!P.act){AI.jump=1;AI.mx=0}}
// 大字提示＋閃一下
// t2：圓圈特效改成漸層色階（外暈一階一階、主線三層色、內圈亮邊），不要單條細線
function gMix(c,k){return k>=0?[c[0]+(255-c[0])*k,c[1]+(255-c[1])*k,c[2]+(255-c[2])*k]:[c[0]*(1+k),c[1]*(1+k),c[2]*(1+k)]}
function gCol(c,a){return 'rgba('+Math.round(c[0])+','+Math.round(c[1])+','+Math.round(c[2])+','+(a==null?1:a)+')'}
function gRing(cx,cy,rx,ry,c){if(rx<=0||ry<=0)return;const ga=X.globalAlpha;X.save();X.lineJoin='round';
  const E=(dr,w,st)=>{X.strokeStyle=st;X.lineWidth=w;X.beginPath();X.ellipse(cx,cy,Math.max(1,rx+dr),Math.max(1,ry+dr*ry/rx),0,0,7);X.stroke()};
  E(12,4,gCol(gMix(c,-0.3),0.12*ga));E(8,4,gCol(gMix(c,-0.2),0.22*ga));E(4,4,gCol(gMix(c,-0.1),0.38*ga));
  E(0,10,gCol([26,16,22],ga));E(0,7,gCol(gMix(c,-0.45),ga));E(0,4,gCol(c,ga));E(-1,2,gCol(gMix(c,0.6),ga));
  E(-7,3,gCol(c,0.30*ga));E(-11,3,gCol(c,0.14*ga));X.restore()}
function gFill(cx,cy,rx,ry,c){if(rx<=0||ry<=0)return;X.save();X.fillStyle=gCol(c||[26,16,22],1);const ga=X.globalAlpha;
  for(const [k,a] of [[1,0.35],[0.84,0.3],[0.66,0.25],[0.46,0.2]]){X.globalAlpha=Math.min(1,ga*a*1.4);X.beginPath();X.ellipse(cx,cy,rx*k,ry*k,0,0,7);X.fill()}X.restore()}
// t2：大字標題排隊（card 與 prompt 一次只顯示一個）
function bigBusy(){const s=S0,b=tbB(),now=s.t,cut=now+0.6;let u=now;
  // 新的大字進來：還沒輪到的先丟掉；正在顯示的最多再留 0.6 秒（淡出），然後換新的
  if(s.cards)s.cards=s.cards.filter(c=>c.t0<=now);
  if(b)b.prmQ=[];
  for(const c of s.cards||[]){if(c.t0+c.dur>cut)c.dur=Math.max(0.3,cut-c.t0);u=Math.max(u,c.t0+c.dur)}
  if(b&&b.prm&&b.prm.t0<=now&&b.prm.t0+b.prm.dur>now){if(b.prm.t0+b.prm.dur>cut)b.prm.dur=Math.max(0.3,cut-b.prm.t0);u=Math.max(u,b.prm.t0+b.prm.dur)}
  return u}
function prompt(t1,t2,col,dur){const b=tbB();if(!b)return;const p={t1,t2:t2||'',col:col||[255,226,150],t0:bigBusy(),dur:dur||2.4};
  if(p.t0<=S0.t+0.01){p.t0=S0.t;b.prm=p}else (b.prmQ=b.prmQ||[]).push(p)}
if(typeof card==='function'&&!card.__tbq){const c0=card;card=function(txt,sb,dur){c0(txt,sb,dur);try{if(tbB()&&S0.cards.length){const c=S0.cards[S0.cards.length-1];S0.cards.pop();c.t0=bigBusy();S0.cards.push(c)}}catch(e){}};card.__tbq=1}
function fx(k,x,y,dur,o){const s=S0;if(!s.tb)return;s.tb.fx.push(Object.assign({k,x,y,t0:s.t,dur},o||{}))}
// ---------- 時間到 ----------
function timeOut(b){const s=S0,T=s.t,m=b.m;b.to={t0:T,n:nBroken(b)};b.atk=null;b.storm=null;s.tele=s.tele.filter(c=>!c.tb);
  card('時間到','破壞結算——依破壞的部位數給獎勵',2.6);setTimeout0(0.6,()=>sub('塔巴勒塔斯','……排除，未完成。下次。',2.4));
  m.life={t0:T+0.2,t1:T+3.6,seq:[['smug',1.6],['nod',1.8]]};try{toLoot(b)}catch(e){console.warn('[tabar to]',e)}}
function stepTO(b){const s=S0,T=s.t;b.m.moving=false;if(T>=b.to.t0+3.8&&!b.to.done&&mode==='play'){b.to.done=1;finishTO(b)}}
// 時間到不算通關：先把通關次數暫時墊高（不給首通經驗、不解鎖），結算後還原；也不出隱藏關卡
function finishTO(b){const id=STG[RUN.st]&&STG[RUN.st].id;const had=!!(SAVE.clear&&id in SAVE.clear),prev=(SAVE.clear&&SAVE.clear[id])||0,sel=SAVE.sel;
  try{if(id)SAVE.clear[id]=Math.max(prev,(RUN.d|0)+1)}catch(e){}
  m2Clear();try{if(id){if(had)SAVE.clear[id]=prev;else delete SAVE.clear[id];SAVE.sel=sel}if(RES){RES.unlock=null;RES.unlockSt=false;RES.offer=false;RES.tbTO=b.to.n}m2Save()}catch(e){}}
// ---------- 終局（核心碎了＋血量歸零）----------
function bossDie(m){const s=S0,T=s.t,b=s.boss;if(b.fin)return;settle();if(!b.parts.core.br||m.hp>1){m.dying=false;if(m.hp<=0)m.hp=1;b.hpL=m.hp;return}
  m.dying=true;m.hp=0;b.fin={t0:T};m.dieT=T+9;b.atk=null;b.storm=null;s.tele=s.tele.filter(c=>!c.tb);s.tb.rings=[];s.tb.beams=[];
  for(const o of s.mobs)if(o!==m&&!o.gone&&!o.dying){o.dying=true;o.state='down';o.dieT=T+0.5}
  shake(18,1.0);sfx('crit',0.8);s.hitstop=0.4;card('勝利','VICTORY',3.0);
  try{if(!m.__xp25&&typeof m25Gain==='function'){m.__xp25=1;const g=m25Gain(LV25.mob.boss*lvStF(RUN.st)*(LV25.dx[RUN.d]||1),'boss');s.log.push([T,'exp','首領經驗 +'+g.toLocaleString('en-US')])}}catch(e){}
  b.stat.clearT=+(T-b.stat.st).toFixed(1);
  try{m2BossLoot(m)}catch(e){console.warn('[tabar loot]',e)}
  s.winT=T+1.6;setTimeout0(1.2,()=>sub('艾斯拉','……塔巴勒塔斯！',2.0));
}
function stepFin(b,dt){const s=S0,T=s.t,e=T-b.fin.t0,m=b.m;dt=dt||1/60;
  if(!b.fin.bits)startCollapse(b);
  if(!b.fin.f1&&e>0.15){b.fin.f1=1;fx('flash',0,0,0.4);shake(18,0.8)}
  if(!b.fin.f2&&e>1.6){b.fin.f2=1;for(let i=0;i<5;i++)fx('dust',m.x+(i-2)*90,m.y+6,2.0,{t0:T+i*0.1});shake(14,0.6)}
  if(!b.fin.f3&&e>2.8){b.fin.f3=1;b.cageU=T+3;for(let i=0;i<4;i++)fx('bolt',640+U(-40,40),-12,0.4,{t0:T+i*0.2,top:1,cage:1});shake(10,0.4)}
  if(!b.fin.f4&&e>3.6){b.fin.f4=1;fx('flash',0,0,0.45)}
  // 部位重力（腳底＝m 的地面）。落地後短回彈再靜止。
  const g=2200,gy=0;
  if(b.fin.bits)for(const p of b.fin.bits){if(!p.on||p.land>1)continue;p.vy+=g*(p.mass||1)*0.65*dt;p.x+=p.vx*dt;p.y+=p.vy*dt;p.vx*=(1-1.2*dt);
    const bot=(p.y1-CB.FY)*CB.SC+p.y;if(bot>=gy&&p.vy>0){p.y-=bot-gy;if(!p.land){p.land=1;p.vy*=-0.22;p.vx*=0.4;shake(p.chip?4:8,0.18);fx('dust',m.x+(p.x0+p.x1)/2*CB.SC-CB.FX*CB.SC+p.x,m.y+6,0.9)}else{p.vy=0;p.vx=0;p.land=2}}}}
// ---------- 掉落 ----------
const SPID={k:'SP26',h:'SP27',b:'SP28',a:'SP29'};
function TB(){if(!SAVE.tabar||typeof SAVE.tabar!=='object')SAVE.tabar={first:{}};if(!SAVE.tabar.first)SAVE.tabar.first={};return SAVE.tabar}
function owned(t){let n=0;try{(SAVE.inv||[]).forEach(it=>{if(it&&it.set==='lmj'&&it.t===t)n++})}catch(e){}return n}
function mkLmj(t){const it=mkItem(t,4,4);it.set='lmj';if(it.lines.length)it.lines.pop();return it}
function dropSet(m,log){const ts=['b','p','s','n'],miss=ts.filter(t=>!owned(t)&&!(log.sets||[]).includes(t)),t=(miss.length?miss:ts)[Math.floor(Math.random()*(miss.length||4))];
  lootPush('gear',m,{it:mkLmj(t),vx:U(-220,220)});(log.sets=log.sets||[]).push(t);try{proc('煉魔機心',[150,215,255],'套')}catch(e){}}
function dropWeapon(m,log){let cls='k';try{cls=heroCls()}catch(e){}const id=SPID[cls];if(!id||typeof SPW==='undefined'||!SPW[id])return;
  const st=STGD(),k=(st&&st.tier)?st.tier[1]:8;const it=mkItem('w',k,6);m24MakeSp(it,id);lootPush('gear',m,{it,vx:U(-200,200)});log.sp=id;try{proc('專屬武器！',[255,200,120],'武')}catch(e){}}
function wpRate(b){const d=RUN.d|0,base=[0.10,0.16,0.20,0.22,0.24][Math.min(4,d)],a=b.stat.allT;const bon=a==null?0:a<=150?0.08:a<=210?0.05:a<=270?0.02:0;return Math.min(0.35,base+bon)}
function tbLoot(m){const b=tbB();if(!b||m.__tbL)return;m.__tbL=1;const log=b.stat.loot={why:'kill'};
  dropSet(m,log);if((RUN.d|0)>=1&&Math.random()<0.25)dropSet(m,log);
  let cls='k';try{cls=heroCls()}catch(e){}const F=TB().first;
  if(!F[HEROK]){F[HEROK]=1;log.first=1;dropWeapon(m,log)}else{log.rate=wpRate(b);if(Math.random()<log.rate)dropWeapon(m,log)}}
function toLoot(b){const m=b.m,n=b.to.n,D=DF(),log=b.stat.loot={why:'timeout',n};
  for(let i=0;i<3;i++)lootPush('coin',m,{amt:Math.round(300*(D.gold||1)),vx:U(-260,260)});
  if(n>=1){SAVE.shards=(SAVE.shards||0)+3;log.shards=3;try{S0.log.push([S0.t,'coin','獲得 刻印碎片 x3']);proc('刻印碎片 ×3',[170,210,255],'片')}catch(e){}}
  if(n===2&&Math.random()<0.30)dropSet(m,log);
  if(n===3&&Math.random()<0.60)dropSet(m,log);
  if(n>=4){dropSet(m,log);log.rate=wpRate(b)/2;if(Math.random()<log.rate)dropWeapon(m,log)}}
function wrapLoot(){const o=window.m2BossLoot;window.m2BossLoot=function(m){
  if(m&&m.kind==='pf3_lich')m.__lmjL=1;      // 套裝改由第九關掉：大巫妖不再掉（_lmj.js 的 lmjLoot 會跳過已標記的王）
  const r=o.apply(this,arguments);try{if(m&&m.tbBoss)tbLoot(m)}catch(e){console.warn('[tabar loot]',e)}return r}}
// ---------- 畫：王 ----------
function curFrame(b){const T=S0.t,m=b.m;let a='idle',t0=0,loop=1,i;
  if(b.storm){const st=b.storm,e=T-st.t0,tot=st.end-st.t0;const u=e/tot;i=e<st.ch*0.5?0:e<st.ch?1:T<st.land-0.35?(2+(Math.floor(e*6)%2)):T<st.land?4:5;return 'storm_0'+i}
  if(T<b.entU){a='entrance';t0=b.t0;loop=0}
  else if(T<b.stagU){a='stagger';t0=b.stagT0;loop=0}
  else if(b.atk){a=b.atk.anim;t0=b.atk.animT;loop=AN[a][2]}
  else if(b.kneel&&!(m.hurtUntil&&T<m.hurtUntil)){a='pant';t0=0;loop=1}
  else if(m.hurtUntil&&T<m.hurtUntil){a='hurt';t0=m.hurtT0||T;loop=0}
  else if(m.moving)a='walk';
  const [n,fps]=AN[a],e=Math.max(0,T-t0);i=Math.floor(e*fps);i=loop?i%n:Math.min(n-1,i);return a+'_'+String(i).padStart(2,'0')}
function drawTB(b,sx,sy){if(b.sc==='up'||b.sc==='mid'&&b.M||b.sc==='low'&&b.L)return;const m=b.m,T=S0.t,R=D.rects,at=im('tb_patch'),y=sy-b.lift;
  if(b.fin){drawFinale(b,sx,sy);return}
  if(b.sc==='core'||b.shrink){drawCoreBody(b,sx,sy);return}
  if(lifeOn(m)){const f=lifeFrame(m);blit(im('tb_life_'+f),0,0,512,512,sx,y,256,500,m.face);
    const e=D.emo[f];if(e){const I=im('tb_emo_'+f);if(ok(I)){const ex=m.face>0?sx-256+e[0]:sx+256-e[0]-I.width;X.save();X.imageSmoothingEnabled=false;X.drawImage(I,Math.round(ex),Math.round(y-500+e[1]));X.restore()}}return}
  const fr=curFrame(b),gold=fr.startsWith('storm'),flash=m.hurtT0!=null&&T-m.hurtT0<0.05&&!gold;
  if(flash){X.save();X.filter='brightness(1.3)'}
  blit(im((gold?'tbg_':'tb_')+fr),0,0,512,512,sx,y,256,500,m.face);
  const fm=D.frames[fr];
  if(fm&&ok(at))for(const p in fm){const key=fr+'|'+p+'|'+(gold?'G':'')+(isBr(b,p)?'B':'I'),r=R[key];if(!r)continue;const [x0,y0]=fm[p];
    if(m.face>0)X.drawImage(at,r[0],r[1],r[2],r[3],Math.round(sx-256+x0),Math.round(y-500+y0),r[2],r[3]);
    else{X.save();X.translate(Math.round(sx),0);X.scale(-1,1);X.drawImage(at,r[0],r[1],r[2],r[3],-256+x0,Math.round(y-500+y0),r[2],r[3]);X.restore()}}
  if(flash)X.restore();
  // 風暴：散開時的藍雷網
  if(gold&&(fr==='storm_02'||fr==='storm_03'))drawNet(b,sx,y);
  // 露出部位的鎖定標記
  const k=activePart(b);if(k&&!b.fin){const [px,py]=partXY(b,k);markOn(sx+(px-m.x),py-GY(b)+sy,k)}
}
const isBr=(b,p)=>p==='shoulder_L'?b.parts.shL.br:p==='shoulder_R'?b.parts.shR.br:!!(b.parts[p]&&b.parts[p].br);
function markOn(x,y,k){const t=S0.t,r=18+Math.round(Math.sin(t*8)*2);X.save();X.strokeStyle='#1A1016';X.lineWidth=5;X.beginPath();X.arc(Math.round(x),Math.round(y),r,0,Math.PI*2);X.stroke();
  X.strokeStyle=k==='core'?'rgb(120,210,255)':'rgb(255,214,90)';X.lineWidth=3;X.stroke();
  for(const a of [0,1,2,3]){const ax=Math.cos(a*Math.PI/2),ay=Math.sin(a*Math.PI/2);X.fillStyle='#1A1016';X.fillRect(Math.round(x+ax*(r+4))-3,Math.round(y+ay*(r+4))-3,6,6);X.fillStyle=k==='core'?'rgb(160,225,255)':'rgb(255,230,140)';X.fillRect(Math.round(x+ax*(r+4))-2,Math.round(y+ay*(r+4))-2,4,4)}X.restore()}
function hash(a){a=(a^61)^(a>>>16);a=a+(a<<3);a=a^(a>>>4);a=Math.imul(a,0x27d4eb2d);return (a^(a>>>15))>>>0}
function bolt(x1,y1,x2,y2,seed,w){const n=Math.max(3,Math.round(Math.hypot(x2-x1,y2-y1)/20)),pts=[[x1,y1]];
  for(let i=1;i<n;i++){const u=i/n,h=hash(seed*97+i);pts.push([x1+(x2-x1)*u+((h%23)-11),y1+(y2-y1)*u+(((h>>5)%15)-7)])}pts.push([x2,y2]);
  const seg=(c,r)=>{X.fillStyle=c;for(let i=0;i<pts.length-1;i++){const [ax,ay]=pts[i],[bx,by]=pts[i+1],L=Math.max(1,Math.ceil(Math.max(Math.abs(bx-ax),Math.abs(by-ay))/2));
    for(let j=0;j<=L;j++){const px=Math.round(ax+(bx-ax)*j/L),py=Math.round(ay+(by-ay)*j/L);X.fillRect(px-r,py-r,r*2,r*2)}}};
  seg('#1A1016',(w||2)+1);seg('#4FA2E8',w||2);seg('#E4F8FF',1)}
function drawNet(b,sx,sy){const m=b.m,t=S0.t,sd=Math.floor(t*14);const pts=[[-170,-300],[170,-300],[-200,-150],[200,-150],[-90,-40],[90,-40],[0,-250]];
  const P=pts.map(([dx,dy])=>[sx+dx*m.face,sy+dy]);for(let i=0;i<P.length;i++){const j=(i+2)%P.length;if(hash(sd*7+i)%3===0)continue;bolt(P[i][0],P[i][1],P[j][0],P[j][1],sd*13+i,1)}}
// 核心段全身（1127 rec19）：包10 上段＋包12 核心下降對齊金徽疊成，遊戲內 1/2 最近鄰。縮小＝魔法增幅消失。
const CB={W:1536,H:1306,FX:768,FY:1266,CORE:[830,1040],EMB:[914,662],SC:0.5,SDUR:1.8,
  PARTS:{crown:[714,286,1094,462],shL:[90,188,714,682],shR:[1074,251,1422,682],torso:[634,442,1194,1030],core:[764,950,1064,1250],fistL:[200,875,708,1306],fistR:[828,875,1478,1306],base:[614,1120,1134,1306]},
  DELAY:{core:0.25,crown:0.7,shL:0.95,shR:1.05,torso:1.55,fistL:1.7,fistR:1.8,base:2.15},
  MASS:{core:0.7,crown:0.55,shL:0.9,shR:0.9,torso:1.3,fistL:1.1,fistR:1.1,base:1.5}};
const LDC_GOLD=['#6E2A0E','#B4541A','#E8862A','#FFBE45','#FFE58A'];
function coreSc(b){if(b&&b.shrink){const u=clamp((S0.t-b.shrink.t0)/b.shrink.dur,0,1),e=1-Math.pow(1-u,2.6);return 1+(CB.SC-1)*e}return CB.SC}
function coreFr(b){if(b.fin||(b.shrink&&S0.t-b.shrink.t0<b.shrink.dur*0.85))return 'tbC_kneel_00';return 'tbC_kneel_0'+brFr()}
function drawCoreBody(b,sx,sy){const T=S0.t,m=b.m,sc=coreSc(b),I=im(coreFr(b));if(!ok(I))return;
  const w=Math.round(CB.W*sc),h=Math.round(CB.H*sc),ax=Math.round(CB.FX*sc),ay=Math.round(CB.FY*sc);
  const flash=m.hurtT0!=null&&T-m.hurtT0<0.05;
  X.save();X.imageSmoothingEnabled=false;if(flash)X.filter='brightness(1.3)';
  X.drawImage(I,Math.round(sx-ax),Math.round(sy-ay),w,h);X.restore();
  if(b.shrink)drawShrinkDots(b,sx,sy,sc);
  const k=activePart(b);if(k&&!b.fin){const [px,py]=partXY(b,k);markOn(sx+(px-m.x),py-GY(b)+sy,k)}}
function drawShrinkDots(b,sx,sy,sc){const T=S0.t,u=clamp((T-b.shrink.t0)/b.shrink.dur,0,1);
  // 魔法光點從身上散出（多階硬邊色點，跟 glowDots 同一套藍／金）
  const n=36,cx=sx,cy=sy-Math.round((CB.FY-CB.EMB[1])*sc);
  X.save();
  for(let i=0;i<n;i++){const h=hash((b.shrink.t0*1000|0)+i*19),ang=(h%628)/100,dist=(40+((h>>4)%220)+u*260)*sc,tw=1-u,lv=1+((h>>8)%4);
    if(tw<0.12&&((T*20+i)|0)%2)continue;
    const px=Math.round(cx+Math.cos(ang)*dist*((h&1)?1:-0.4)),py=Math.round(cy+Math.sin(ang)*dist*0.7-u*180*((h>>3)%5));
    const sz=[2,4,4,6,6][lv],gold=i%3===0,C=gold?LDC_GOLD:GLC;
    X.fillStyle='#1A1016';X.fillRect(px-sz/2-1,py-sz/2-1,sz+2,sz+2);
    X.fillStyle=C[lv];X.fillRect(px-sz/2,py-sz/2,sz,sz);
    if(lv>=3){X.fillStyle=C[Math.min(C.length-1,lv+1)]||C[C.length-1];X.fillRect(px-1,py-1,2,2)}}
  X.restore()}
function cutPiece(I,x0,y0,x1,y1){const w=x1-x0,h=y1-y0;if(w<=0||h<=0||!ok(I))return null;
  const c=document.createElement('canvas');c.width=w;c.height=h;const z=c.getContext('2d');z.imageSmoothingEnabled=false;
  z.clearRect(0,0,w,h);z.drawImage(I,x0,y0,w,h,0,0,w,h);return c}
function startCollapse(b){const T=S0.t,I=im('tbC_kneel_00');b.fin.bits=[];b.fin.hull=null;
  if(ok(I)){const c=document.createElement('canvas');c.width=CB.W;c.height=CB.H;const z=c.getContext('2d');z.imageSmoothingEnabled=false;z.drawImage(I,0,0);b.fin.hull=c}
  const order=['core','crown','shL','shR','torso','fistL','fistR','base'];
  for(const k of order){const [x0,y0,x1,y1]=CB.PARTS[k];const img=cutPiece(I,x0,y0,x1,y1);
    const dir=k==='shL'||k==='fistL'?-1:k==='shR'||k==='fistR'?1:(k==='crown'?0:U2(-1,1)>=0?1:-1);
    b.fin.bits.push({k,x0,y0,x1,y1,img,t0:T+(CB.DELAY[k]||1),mass:CB.MASS[k]||1,x:0,y:0,vx:0,vy:0,land:0,on:0,dir})}
  // 從身體切出碎石塊（48×48，只用原圖像素）
  const used=b.fin.bits.map(p=>[p.x0,p.y0,p.x1,p.y1]);
  const CS=48;let n=0;
  for(let y=200;y<CB.H-80&&n<18;y+=CS+8)for(let x=120;x<CB.W-80&&n<18;x+=CS+10){
    if(used.some(([a,c,d,e])=>x+24>a&&x+24<d&&y+24>c&&y+24<e&&(d-a)<700))continue;
    const img=cutPiece(I,x,y,x+CS,y+CS);if(!img)continue;
    // skip nearly empty
    const z=img.getContext('2d'),d=z.getImageData(0,0,CS,CS).data;let o=0;for(let i=3;i<d.length;i+=4)if(d[i]>128)o++;
    if(o<40)continue;
    const dir=x<CB.FX?-1:1;n++;
    b.fin.bits.push({k:'chip'+n,x0:x,y0:y,x1:x+CS,y1:y+CS,img,t0:T+0.8+n*0.07,mass:0.45,x:0,y:0,vx:0,vy:0,land:0,on:0,dir,chip:1})}
  b.fin.cracks=1}
function drawCracks(b,sx,sy,sc){const e=S0.t-b.fin.t0,cx=sx+Math.round((CB.EMB[0]-CB.FX)*sc),cy=sy+Math.round((CB.EMB[1]-CB.FY)*sc);
  const lines=[[[0,-20],[40,80]],[[0,-10],[-50,90]],[[20,0],[10,110]],[[-15,30],[60,70]],[[-30,50],[-10,120]]];
  const n=Math.min(lines.length,1+Math.floor(e*6));
  X.save();X.imageSmoothingEnabled=false;
  for(let i=0;i<n;i++){const [[ax,ay],[bx,by]]=lines[i],x0=Math.round(cx+ax*sc),y0=Math.round(cy+ay*sc),x1=Math.round(cx+bx*sc),y1=Math.round(cy+by*sc);
    const L=Math.max(1,Math.ceil(Math.max(Math.abs(x1-x0),Math.abs(y1-y0))));
    for(let j=0;j<=L;j++){const px=x0+Math.round((x1-x0)*j/L),py=y0+Math.round((y1-y0)*j/L);
      X.fillStyle='#1A1016';X.fillRect(px-2,py-2,5,5);X.fillStyle=LDC_GOLD[3];X.fillRect(px-1,py-1,3,3);if(j%3===0){X.fillStyle=LDC_GOLD[4];X.fillRect(px,py,2,2)}}}
  X.restore()}
function drawLdots(b,sx,sy,sc){const T=S0.t,dots=b.fin.dots||(b.fin.dots=[]);
  if(dots.length<40&&Math.floor(T*20)%1===0){for(let i=0;i<3;i++){const h=hash((T*1000|0)+i*31+dots.length);
    dots.push({x:sx+U2(-200,200)*sc,y:sy+U2(-500,-40)*sc,vx:U2(-50,50),vy:U2(-180,-30),t0:T,dur:0.9+U2(0,0.7),col:(h&1)?0:1,sz:[2,4,4,6][h&3]})}}
  X.save();
  for(const d of dots){const u=(T-d.t0)/d.dur;if(u<0||u>=1)continue;if(u>0.7&&((T*18+d.x)|0)%2)continue;
    const px=Math.round(d.x+d.vx*u*d.dur),py=Math.round(d.y+d.vy*u*d.dur),sz=d.sz,C=d.col?LDC_GOLD:GLC,lv=Math.min(C.length-1,2+((d.sz)&3));
    X.fillStyle='#1A1016';X.fillRect(px-sz/2-1,py-sz/2-1,sz+2,sz+2);X.fillStyle=C[lv];X.fillRect(px-sz/2,py-sz/2,sz,sz)}
  X.restore();b.fin.dots=dots.filter(d=>T-d.t0<d.dur)}
function drawFinale(b,sx,sy){const T=S0.t,e=T-b.fin.t0,sc=CB.SC,gy=sy;
  if(!b.fin.bits)startCollapse(b);
  const bits=b.fin.bits,hull=b.fin.hull;
  X.save();X.imageSmoothingEnabled=false;
  // 還沒掉下來的部位：先畫帶「挖空」的本體
  if(hull){const c=b.fin._frame||(b.fin._frame=document.createElement('canvas'));if(c.width!==CB.W){c.width=CB.W;c.height=CB.H}
    const z=c.getContext('2d');z.imageSmoothingEnabled=false;z.clearRect(0,0,CB.W,CB.H);z.drawImage(hull,0,0);
    z.globalCompositeOperation='destination-out';
    for(const p of bits){if(T>=p.t0){z.fillRect(p.x0,p.y0,p.x1-p.x0,p.y1-p.y0);if(!p.on){p.on=1;p.x=0;p.y=0;p.vx=p.dir*U2(40,130)/p.mass;p.vy=p.chip?-U2(80,220):-U2(20,90);shake(p.chip?6:12,0.25);sfx('slam',p.chip?0.25:0.5);
        const wx=sx+(p.x0+p.x1)/2*sc-CB.FX*sc,wy=sy+(p.y1)*sc-CB.FY*sc;fx('dust',wx,gy,1.1);for(let i=0;i<4;i++)puff(wx+U2(-20,20),wy+U2(-20,20),2,p.k==='core'?[154,216,250]:[200,170,120],16,0.4,3)}}}
    z.globalCompositeOperation='source-over';
    const w=Math.round(CB.W*sc),h=Math.round(CB.H*sc);
    X.drawImage(c,Math.round(sx-CB.FX*sc),Math.round(sy-CB.FY*sc),w,h)}
  if(e>0.1&&e<2.6)drawCracks(b,sx,sy,sc);
  // 掉落的部位：重力、落地回彈、不再旋轉（保持硬像素）
  for(const p of bits){if(!p.on||!p.img)continue;const dt=1/60; // positions are integrated in stepFin; here just draw
    const w=Math.round((p.x1-p.x0)*sc),h=Math.round((p.y1-p.y0)*sc);
    const ox=sx+Math.round((p.x0-CB.FX)*sc+p.x),oy=sy+Math.round((p.y0-CB.FY)*sc+p.y);
    X.drawImage(p.img,ox,oy,w,h)}
  X.restore();
  drawLdots(b,sx,sy,sc);
  const k=activePart(b);if(k&&e<0.3){const [px,py]=partXY(b,k);const m=b.m;markOn(sx+(px-m.x),py-GY(b)+sy,k)}}

// ---------- 畫：背景、吊籠、鏡頭（上搖／拉遠）----------
function cam(b){const t=S0.t;let z=1,pan=b?b.pan:0;if(b&&b.fin){const e=t-b.fin.t0;z=1-(1-K9.ZOOM)*clamp((e-0.2)/1.3,0,1);z=1-(1-z)*(1-0*e)}return {z,pan,fx:640,fy:470}}
function drawBG(shy){const b=tbB(),big=im('tbhall_big');if(b&&b.sc==='up'){drawUpBG(b,shy);return}if(b&&b.sc==='mid'&&b.M){drawMidBG(b,shy);return}if(b&&b.sc==='low'&&b.L){drawLowBG(b,shy);return}if(ok(big))X.drawImage(big,-OX,-OY+shy);else{const i=IMG.tbhall;if(i&&i.width)X.drawImage(i,0,shy)}
  const cf=b&&S0.t<(b.cageU||0)?'tb_cage_01':'tb_cage_00';blit(im(cf),0,0,120,170,640,-140+shy,60,0,1);
  if(b&&b.atk&&b.atk.k==='cagegrab'&&S0.t>b.atk.t0+0.5){const m=b.m,sd=Math.floor(S0.t*16);bolt(640,30+shy,m.x+(m.face*40),GY(b)-470+shy,sd,2)}
  if(b&&b.lay)try{drawLayBG(b,shy)}catch(e){}}
function cageY(c){const e=1-Math.pow(1-c.low,3);return (c.st==='fall'||c.st==='gone')?c.fy:-(1-e)*460}
function warnOn(b,pred){const T=S0.t;return b.lay.warn.find(w=>!w.done&&T<w.t1&&pred(w))}
function drawLayBG(b,shy){const Y=b.lay,T=S0.t;
  if(Y.rise>0){const sh=Math.round(LAY.PS*Y.rise);
    LAY.PL.forEach(([a,c],i)=>{const I=im(i?'tb_plat_R':'tb_plat_L');if(!ok(I))return;X.save();X.beginPath();X.rect(a-10,0,c-a+20,YB[1]+4+shy);X.clip();X.imageSmoothingEnabled=false;X.drawImage(I,a-4,YB[0]-sh-4+shy);X.restore();
      if(Y.rise<1){X.save();X.fillStyle='rgba(214,170,128,0.6)';for(let k=0;k<10;k++){const h=hash(k*31+Math.floor(T*12));X.fillRect(a+(h%(c-a)),YB[1]-2-(h>>8)%10+shy,4,3)}X.restore()}});
    if(Y.rise>=1)LAY.PIX.forEach(([a,c],i)=>{if(Y.pilGone&&Y.pilGone[i])return;const I=im('tb_pillar');if(ok(I)){X.save();X.imageSmoothingEnabled=false;X.drawImage(I,a-4,YB[0]-LAY.PIL-22+shy);X.restore()}})}
  // 高台、斷柱上的紅框
  for(const w of Y.warn){if(w.done||T>=w.t1||w.lay==='c')continue;const u=clamp((T-w.t0)/(w.t1-w.t0),0,1),bl=Math.floor(T*(u>0.6?12:6))%2;
    const x0=Math.round(w.x0),x1=Math.round(w.x1),y0=Math.round(w.y0-w.s+shy),y1=Math.round(w.y1-w.s+shy);X.save();X.globalAlpha=0.22+0.3*u;X.fillStyle='rgb(255,60,40)';X.fillRect(x0,y0,x1-x0,y1-y0);
    X.globalAlpha=1;X.strokeStyle=bl?'rgb(255,240,200)':'rgb(255,70,50)';X.lineWidth=4;X.strokeRect(x0+2,y0+2,x1-x0-4,y1-y0-4);X.fillStyle='rgb(255,70,50)';X.fillRect(x0,y0,Math.round((x1-x0)*u),5);X.restore();
    T2('！',(x0+x1)/2,y0-22,40,[255,90,70],bl)}
  // 吊籠：鍊子＋後半（前面的柵欄畫在角色前面）
  for(const c of Y.cages){if(c.st==='off'||c.st==='gone')continue;const x=Math.round(c.x+c.sw),fy=Math.round(LAY.CY[0]-LAY.CS+cageY(c)+shy);
    if(c.st!=='fall'){X.save();for(let yy=fy-150-6;yy>-260;yy-=12){X.fillStyle='#1A1016';X.fillRect(x-4+Math.round(c.sw*0.0),yy-8,8,11);X.fillStyle=(yy/12|0)%2?'rgb(150,112,60)':'rgb(196,150,80)';X.fillRect(x-3,yy-7,6,9)}X.restore()}
    // 地上的影子：告訴玩家站哪裡往上跳
    if(c.st==='up'){X.save();X.fillStyle='rgba(60,24,10,0.30)';X.beginPath();X.ellipse(x,555+shy,LAY.CW,18,0,0,Math.PI*2);X.fill();X.restore()}
    const wn=warnOn(b,w=>w.lay==='c'&&w.cage===c.i),I=im('tb_hcage_b_'+(wn?'01':'00'));if(ok(I)){X.save();X.imageSmoothingEnabled=false;X.drawImage(I,x-LAY.CW-7,fy-180);X.restore()}}}
function T2(t,x,y,sz,col,bl){T(t,Math.round(x),Math.round(y),FS(sz),bl?[255,240,200]:col,4,[26,16,22],'mm')}
function wrapDrawWorld(){const old=window.drawWorld;
  window.drawWorld=function(){const s=S0;if(!on())return old();
    const b=tbB(),C=cam(b),orig=X.drawImage;let patched=false;
    X.save();X.fillStyle='#000';X.fillRect(0,0,W,H);X.setTransform(C.z,0,0,C.z,C.fx*(1-C.z),(C.pan-C.fy)*C.z+C.fy);
    X.drawImage=function(){if(!patched&&arguments[0]===IMG[STAGES[s.stage].img]){patched=true;const [shx,shy]=shakeOff(s.t);drawBG(shy);return}return orig.apply(this,arguments)};
    let r;try{r=old()}finally{X.drawImage=orig;X.restore()}
    try{drawFlash()}catch(e){}return r}}
function drawFlash(){const G=S0.tb;if(!G)return;for(const f of G.fx){if(f.k!=='flash')continue;const u=(S0.t-f.t0)/f.dur;if(u<0||u>1)continue;X.save();X.globalAlpha=u<0.3?0.9:0.9*(1-(u-0.3)/0.7);X.fillStyle='#FFF6E0';X.fillRect(0,0,W,H);X.restore()}}
// ---------- 畫：特效層 ----------
function wrapEnts(){const om=window.m2Ents;
  window.m2Ents=function(ents,SX,shy){const r=om?om.apply(this,arguments):undefined;if(!on()||!S0.tb)return r;const s=S0,T=s.t,G=s.tb;
    try{const b=tbB();if(b&&b.sc==='up')upEnts(ents,SX,shy);else if(b&&b.sc==='mid'&&b.M)midEnts(ents,SX,shy);else if(b&&b.sc==='low'&&b.L)lowEnts(ents,SX,shy);else layEnts(ents,SX,shy)}catch(e){console.warn('[tabar lay]',e)}
    for(const f of G.fx){const age=T-f.t0;if(age<0||age>f.dur)continue;const u=age/f.dur;
      if(FXM[f.k]){const M=FXM[f.k],i=f.k==='bolt'||f.k==='orb'?Math.floor(age*16)%M[2]:Math.min(M[2]-1,Math.floor(u*M[2]));
        if(f.k==='bolt'&&f.top){ents.push([f.y+1,()=>{const x=SX(f.x),sd=Math.floor(T*20)+(f.x|0);bolt(x,f.cage?40+shy:-200+shy,x+((sd%9)-4),f.y+shy-(f.cage?-60:180),sd,2)}]);continue}
        let x=f.x,y=f.y;if(f.k==='orb'&&f.fly){const b=tbB();if(b){x=f.x+(b.m.x-f.x)*u;y=f.y+((GY(b)-300)-f.y)*u}}
        const sc=f.sc&&f.k!=='bolt'?f.sc:1;
        ents.push([f.k==='crack'?f.y-60:f.y+2,()=>{X.save();X.imageSmoothingEnabled=false;const I=im('tb_fx_'+f.k+'_0'+i);if(ok(I)){X.drawImage(I,Math.round(SX(x)-M[3]*sc),Math.round(y+shy-M[4]*sc),Math.round(M[0]*sc),Math.round(M[1]*sc))}X.restore()}])}
      if(f.k==='chip'||f.k==='deb'){const g=900,yy=f.y+f.vy*age+0.5*g*age*age,land=yy>=f.gy;const py=land?f.gy:yy,px=f.x+f.vx*Math.min(age,land?(f.landT||(f.landT=age)):age);
        const I=im(f.k==='chip'?'tb_fx_chip_0'+f.i:f.img);ents.push([f.gy,()=>{if(!ok(I))return;X.save();X.imageSmoothingEnabled=false;if(u>0.8&&Math.floor(T*16)%2)X.globalAlpha=0.5;
          X.drawImage(I,Math.round(SX(px)-I.width/2),Math.round(py+shy-I.height+2));X.restore()}])}
      if(f.k==='cwarn'){ents.push([f.y-30,()=>{const sx=Math.round(SX(f.x)),sy=Math.round(f.y+shy);X.save();X.globalAlpha=0.2+0.25*u;X.fillStyle='rgb(90,170,255)';X.beginPath();X.ellipse(sx,sy,f.r*u,f.r*u/2.2,0,0,Math.PI*2);X.fill();X.globalAlpha=0.9;X.strokeStyle='rgb(140,200,255)';X.lineWidth=3;X.beginPath();X.ellipse(sx,sy,f.r,f.r/2.2,0,0,Math.PI*2);X.stroke();X.restore()}])}}
    for(const g of G.rings){const u=(T-g.t0)/g.dur;if(u<0||u>1)continue;const rr=30+(g.r-30)*u;ents.push([g.y-30,()=>{const c=g.col,sx=Math.round(SX(g.x)),sy=Math.round(g.y+shy);X.save();gRing(sx,sy,rr,rr/2.2,c);X.restore()}])}
    for(const g of G.beams){const u=(T-g.t0)/g.dur;ents.push([g.y+1,()=>{const x0=SX(g.x)+g.dir*90,x1=g.dir>0?W+40:-40,y=Math.round(g.y+shy-46-(g.s||0)),th=u<0.6?12:7;
      X.save();X.fillStyle='#1A1016';X.fillRect(Math.min(x0,x1),y-th/2-2,Math.abs(x1-x0),th+4);X.fillStyle='#2A6BC4';X.fillRect(Math.min(x0,x1),y-th/2,Math.abs(x1-x0),th);X.fillStyle='#9AD8FA';X.fillRect(Math.min(x0,x1),y-th/2+2,Math.abs(x1-x0),th-5);X.fillStyle='#FFFFFF';X.fillRect(Math.min(x0,x1),y-1,Math.abs(x1-x0),2);X.restore();
      bolt(x0,y,x0+g.dir*Math.abs(x1-x0)*0.5,y+((Math.floor(T*20)%9)-4)*3,Math.floor(T*20),1)}])}
    // 風暴：整個地板的紅色格紋（引擎 UI）
    const b=tbB();if(b&&b.storm&&T<b.storm.land){const st=b.storm;ents.unshift([0,()=>{X.save();X.globalAlpha=0.30+0.2*(Math.floor(T*8)%2);X.strokeStyle='rgb(255,60,40)';X.lineWidth=2;
      for(let c=0;c<=9;c++){const x=Math.round(SX(-5+c*150));X.beginPath();X.moveTo(x,YMIN-24+shy);X.lineTo(x,YMAX+24+shy);X.stroke()}
      for(let r=0;r<=3;r++){const y=Math.round(YMIN-24+r*((YMAX-YMIN+48)/3)+shy);X.beginPath();X.moveTo(0,y);X.lineTo(W,y);X.stroke()}X.restore()}])}
    return r}}
function layEnts(ents,SX,shy){const s=S0,P=s.P,b=tbB(),E=s.tbE||0,T=s.t;if(!b||!b.lay)return;
  if(E>0){const inC=s.tbSf&&s.tbSf[0]==='c';for(const e of ents){const k=e[0];if(k===P.y||k===P.y-0.01||k===P.y+1){const f=e[1];e[1]=()=>{X.save();X.translate(0,-E);try{f()}finally{X.restore()}};if(inC)e[0]=LAY.CY[1]+0.3+(k-P.y)*0.01}}}
  for(const c of b.lay.cages){if(c.st==='off'||c.st==='gone')continue;const x=Math.round(SX(c.x+c.sw)),fy=Math.round(LAY.CY[0]-LAY.CS+cageY(c)+shy),wn=warnOn(b,w=>w.lay==='c'&&w.cage===c.i);
    ents.push([LAY.CY[1]+0.5,()=>{const I=im('tb_hcage_f_'+(wn?'01':'00'));if(ok(I)){X.save();X.imageSmoothingEnabled=false;X.drawImage(I,x-LAY.CW-7,fy-180);X.restore()}
      if(wn){const u=clamp((T-wn.t0)/(wn.t1-wn.t0),0,1),bl=Math.floor(T*(u>0.6?12:6))%2;X.save();const hh=156+LAY.CY[1]-LAY.CY[0]+16;X.globalAlpha=0.18+0.3*u;X.fillStyle='rgb(255,60,40)';X.fillRect(x-LAY.CW-4,fy-156,LAY.CW*2+8,hh);X.globalAlpha=1;X.strokeStyle='#1A1016';X.lineWidth=8;X.strokeRect(x-LAY.CW-4,fy-156,LAY.CW*2+8,hh);X.strokeStyle=bl?'rgb(255,240,200)':'rgb(255,70,50)';X.lineWidth=5;X.strokeRect(x-LAY.CW-4,fy-156,LAY.CW*2+8,hh);X.fillStyle='rgb(255,70,50)';X.fillRect(x-LAY.CW-4,fy-164,Math.round((LAY.CW*2+8)*u),6);X.restore();T2('！',x,fy-176,40,[255,90,70],bl)}}])}
  // 箭頭：指出現在該去的高台／吊籠
  const lay=PL(),ar=[];if(!b.storm&&!b.fin&&!b.to&&T>=b.entU){
    if(b.ph===2&&b.lay.rise>=1&&lay==='ground'&&!exposedAny(b).every(k=>k==='chest')||b.ph===2&&b.lay.rise>=1&&lay==='ground'&&!exposedAny(b).length)LAY.PL.forEach(([a,c],i)=>{if(!warnOn(b,w=>w.k==='p'+i))ar.push([(a+c)/2,YB[0]-LAY.PS-36])});
    if(b.ph===3&&lay!=='cage')for(const c of b.lay.cages)if(c.st==='up'&&!warnOn(b,w=>w.lay==='c'&&w.cage===c.i))ar.push([c.x+c.sw,LAY.CY[0]-LAY.CS-196])}
  for(const [x,y] of ar)ents.push([999,()=>{const I=im('tb_arrow_0'+(Math.floor(T*4)%2));if(!ok(I))return;X.save();X.imageSmoothingEnabled=false;X.drawImage(I,Math.round(SX(x)-24),Math.round(y-60+shy+Math.round(Math.sin(T*6)*8)));X.restore()}])}
// ---------- HUD：4 管血條、部位、計時 ----------
const BCOL=[[214,160,60],[230,110,40],[210,60,60],[150,80,200]];
function drawBar(b){const m=b.m,x0=360,x1=920,y=196,per=m.hpmax/BARS,cur=Math.max(1,Math.ceil(m.hp/per-1e-6)),f=clamp((m.hp-(cur-1)*per)/per,0,1),c=BCOL[(BARS-cur)%4],c2=BCOL[(BARS-cur+1)%4];
  rrect(x0-8,y-16,x1+8,y+16,8,'rgba(16,10,16,0.88)','rgb(120,90,40)',2);// T-116：底色改畫「下一管」原本的顏色（原本是下一管顏色的一半亮度，看起來像空的黑底）。
  // 多管血條每掉完一管就換下一管：本體傷害只有 10%～，血量卡在 75%（第 4 管剛用完、下一管還沒接上）附近時，這一管只剩一點點，
  // 底色又是暗的，整條血條看起來全黑、打了也像沒反應。改成下一管的顏色後，剩幾管就看得到幾管的顏色。
  X.fillStyle=cur>1?`rgb(${c2[0]},${c2[1]},${c2[2]})`:'rgb(26,18,26)';X.fillRect(x0,y-8,x1-x0,16);
  X.fillStyle=`rgb(${c[0]},${c[1]},${c[2]})`;X.fillRect(x0,y-8,Math.round((x1-x0)*f),16);X.fillStyle='rgba(255,255,255,0.25)';X.fillRect(x0,y-8,Math.round((x1-x0)*f),3);
  T('×'+cur,x1+34,y+1,FN(20),[255,236,190],3,[0,0,0],'mm');
  T('第一章 最終王　塔巴勒塔斯',640,y-30,FS(20),[255,236,200],3,[0,0,0],'mm');T(({up:'上段・頭部',mid:'中段・拳肩',low:'下段・腳（暫代）',core:'最後・核心'})[b.sc]||'',x0,y-30,FS(16),[255,214,140],3,[0,0,0],'lm');
  const n=nBroken(b);T('本體承傷 '+Math.round(TAKE[n]*100)+'%',x0,y+30,FN(14),n>=4?[255,140,120]:[230,220,200],2,[0,0,0],'lm');
  if(b.tl!=null&&!b.fin){const left=Math.max(0,b.tl-S0.t),mm=Math.floor(left/60),ss=Math.floor(left%60);T(`${mm}:${String(ss).padStart(2,'0')}`,x1,y+30,FN(18),left<60?(Math.floor(S0.t*4)%2?[255,90,80]:[255,200,160]):[255,240,210],2,[0,0,0],'rm')}
  // 部位
  const L=[['chest',PNAME.chest],['sh',PNAME.sh],['horn',PNAME.horn],['core',PNAME.core]],ak=activePart(b);
  L.forEach(([k,nm],i)=>{const px=x0+70+i*132,py=y+52,w=112;let br,f2,lock=false,exp=false;
    if(k==='sh'){const a=b.parts.shL,c=b.parts.shR;br=a.br&&c.br;f2=(Math.max(0,a.hp)+Math.max(0,c.hp))/(a.max+c.max);exp=ak==='shL'||ak==='shR'}
    else{const P=b.parts[k];br=P.br;f2=Math.max(0,P.hp)/P.max;exp=ak===k;if(k==='core')lock=!unsealed(b)}
    rrect(px-4,py-14,px+w+4,py+10,5,'rgba(16,10,16,0.85)',exp&&Math.floor(S0.t*6)%2?'rgb(255,220,110)':'rgb(80,64,50)',2);
    if(br){T('斷',px+w/2,py-2,FS(16),[255,150,110],2,[0,0,0],'mm')}
    else{X.fillStyle='rgb(30,24,30)';X.fillRect(px,py-4,w,8);X.fillStyle=k==='core'?'rgb(90,180,250)':'rgb(232,190,90)';X.fillRect(px,py-4,Math.round(w*f2),8);
      T(nm+(lock?'（封）':''),px+w/2,py-9,FN(11),lock?[150,150,160]:[240,230,210],2,[0,0,0],'mm')}})}
function wrapHUD(){const oh=window.drawHUD;window.drawHUD=function(){const b=tbB(),m=b&&b.m;let g0;if(m){g0=m.gone;m.gone=true}let r;try{r=oh.apply(this,arguments)}finally{if(m)m.gone=g0}
    if(b&&!b.fin&&!b.to&&S0.t>=b.entU-0.4)try{drawBar(b);drawPrompt(b)}catch(e){}return r}}
function drawPrompt(b){const tt=S0.t;if(b.prmQ&&b.prmQ.length&&(!b.prm||tt>=b.prm.t0+b.prm.dur)&&tt>=b.prmQ[0].t0)b.prm=b.prmQ.shift();const p=b.prm;
  if(p){const e=tt-p.t0;if(e>=0&&e<p.dur){const c=p.col;
    // 畫面邊緣金白光
    if(e<0.6){const a=(1-e/0.6);X.save();X.globalAlpha=0.85*a;X.fillStyle='rgb(255,244,200)';const w=Math.round(18+30*a);X.fillRect(0,0,W,w);X.fillRect(0,H-w,W,w);X.fillRect(0,0,w,H);X.fillRect(W-w,0,w,H);X.globalAlpha=0.25*a;X.fillRect(0,0,W,H);X.restore()}
    const pop=e<0.18?0.6+e/0.18*0.55:e<0.3?1.15-(e-0.18)/0.12*0.15:1,fa=e>p.dur-0.4?(p.dur-e)/0.4:1;
    X.save();X.globalAlpha=clamp(fa,0,1)*(e>1.4?0.7:1);rrect(330,276,950,p.t2?376:344,10,'rgba(20,12,18,0.62)',`rgb(${c[0]},${c[1]},${c[2]})`,3);
    X.save();X.translate(640,308);X.scale(pop,pop);T(p.t1,0,0,FS(42),c,6,[26,16,22],'mm');X.restore();
    if(p.t2)T(p.t2,640,352,FS(20),[255,244,220],3,[0,0,0],'mm');X.restore()}}
  // 露出了但站錯層 → 小提示
  if(!b.storm&&!(p&&tt-p.t0<p.dur)){const ex=exposedAny(b),lay=PL();if(b.sc==='mid'&&b.M||b.sc==='low'&&b.L){}else if(b.sc==='up'){if(ex.includes('horn')&&!activePart(b)&&!b.U.rage)T('獨角在中間——到中間的吊籠打獨角！',640,292,FS(22),Math.floor(tt*4)%2?[255,236,150]:[255,200,110],4,[26,16,22],'mm')}else if(ex.length&&!activePart(b)){const k=ex.find(k=>k!=='chest')||ex[0],nl=needLay(k);
    const msg=k==='chest'?'金徽在地面才打得到——跳下來！':k==='core'?(b.sc==='core'?'核心在地面打得到——跳下來！':'核心要從吊籠裡打——跳進吊籠！'):(k==='horn'?'獨角':'肩刺')+'要站在高台上才打得到——跳上高台！';
    if(nl!==lay&&!(nl==='plat'&&lay==='pil'))T(msg,640,292,FS(22),Math.floor(tt*4)%2?[255,236,150]:[255,200,110],4,[26,16,22],'mm')}}}
// =====================================================================
// 三段式王戰（1127 設計總表第 6 節）：上段（頭部，包10＋包10蟲）→ 中段（暫代：512 圖）→ 下段（暫代：512 圖）→ 跪姿打核心 → 終局拉遠崩塌
//   b.sc：'up' 上段吊籠／'mid' 中段高台（暫代）／'low' 下段地面（暫代）／'core' 跪下打核心
// =====================================================================
const UPC={OX:-128,OY:60,X:[190,490,790,1090],HW:115,Y0:492,Y1:608,H:190,BGY:-60};
// HCAP：每次過熱獨角最多扣 1/5 → 至少要 5 次過熱（上段約 50–90 秒）
const UPK={OH:3.6,TELE:1.3,SWEEP:1.6,MS:4,BUGMAX:3,FALL:0.07,CLAMP:0.75,HCAP:0.2};

const UM=()=>(D&&D.up)||{};
const upB=b=>b&&(b.sc==='up');
function upInit(b){const s=S0,t=s.t;b.sc='up';b.ph=1;b.entU=t+1.4;b.nextAtk=b.entU+1.2;b.m.life=null;b.m.__life=0;
  b.U={cages:UPC.X.map((x,i)=>({i,x,sw:0,swV:0,swP:0,fy:0,fv:0,st:'up',snapT:0})),ms:[],q:['u_missile','u_hatch','u_beam'],noBeam:0,last:null,rage:null,fall:null,pf:null,seen:{},scroll:0,bugN:0,hit:{}};
  b.stat.scT={up:null};s.P.x=490;s.P.y=556;s.P.face=1}
// 每格的關鍵點（螢幕座標）：獨角、眼洞、發射口、艙口
function upFr(b){return b.U.fr||'idle_00'}
function upKey(b,k){const e=UM()['tbU_'+upFr(b)]||UM().tbU_idle_00||{horn:[799,296],dy:0},dx=(e.horn?e.horn[0]:799)-799,dy=e.dy||0,sy=UPC.OY-(b.U.scroll||0)*2;
  if(k==='horn')return [ (e.horn?e.horn[0]:799)+UPC.OX, (e.horn?e.horn[1]:296)+sy];
  if(k==='eye')return [800+dx+UPC.OX,452+dy+sy];
  if(k==='portL')return [655+dx+UPC.OX,410+dy+sy]; if(k==='portR')return [935+dx+UPC.OX,410+dy+sy];
  if(k==='hatchL')return [565+UPC.OX,532+dy+sy]; return [1030+UPC.OX,532+dy+sy]}
function cgX(c){return [c.x+c.sw-UPC.HW,c.x+c.sw+UPC.HW]}
function cageAt(b,x){for(const c of b.U.cages){if(c.st!=='up')continue;const [a,d]=cgX(c);if(x>=a&&x<=d)return c}return null}
function nearCage(b,x){let best=null,bd=1e9;for(const c of b.U.cages){if(c.st!=='up')continue;const d=Math.abs(c.x+c.sw-x);if(d<bd){bd=d;best=c}}return best}
function swayC(c,v){if(c&&c.st==='up')c.swV+=v}
const hornNear=(b,x)=>Math.abs(x-upKey(b,'horn')[0])<300;
// ---------- 上段：每格 ----------
function stepUp(b,dt){const s=S0,T=s.t,P=s.P,m=b.m,U=b.U;
  brStep(b,dt,!b.atk&&!U.rage&&!U.fall&&!(T<b.stagU));
  // 吊籠晃動（彈簧）＋斷鍊掉落
  for(const c of U.cages){const sw0=c.sw;c.swV+=(-c.sw*7-c.swV*1.4)*dt;c.sw+=c.swV*dt;c.sw+=Math.sin(T*1.1+c.i*1.9)*0.05;c.swP=c.sw-sw0;
    if(c.st==='fall'){c.fv+=1500*dt;c.fy+=c.fv*dt;if(c.fy>900)c.st='gone'}}
  // 玩家站的籠子跟著晃
  const onC=P.h<=0?cageAt(b,P.x):null;if(onC&&!U.pf)P.x+=onC.swP;
  if(s.tbPush){P.x+=s.tbPush.v*dt;s.tbPush.v*=Math.exp(-6*dt);if(Math.abs(s.tbPush.v)<30)s.tbPush=null}
  m.state='walk';m.h=0;m.vh=0;m.vx=0;m.stun=0;m.moving=false;
  // 王的「打擊點」：頭部橫跨整個畫面 → 永遠在玩家面前（近戰、遠程都打得到）
  const sg=Math.sign(upKey(b,'horn')[0]-P.x)||1;m.face=-sg;m.x=clamp(P.x+sg*(typeof isArcher==='function'&&isArcher()?300:90),40,WWD-40);b.gy=P.y;
  stepMs(b,dt);
  if(U.fall){stepUpFall(b,dt);return}
  if(U.rage){stepRage(b,dt);U.fr=rageFr(b);return}
  // 掉下吊籠（走出邊緣、被小蟲推出去）
  if(U.pf){const e=T-U.pf.t0;P.x=U.pf.x;P.h=0;P.vh=0;if(e>=0.75){const c=nearCage(b,U.pf.x);P.x=c?c.x+c.sw:490;P.y=556;P.invU=T+1.6;U.pf=null;puff(P.x,P.y-3,10,[214,170,128],40,0.4,3);sub('','掉下吊籠了！（受到傷害，回到最近的吊籠）',1.6)}}
  else if(!P.dead&&P.h<=0&&!cageAt(b,P.x)&&T>=b.entU){U.pf={t0:T,x:P.x};s.tbPush=null;SRC='tb:fall';hurtP(Math.round(HPMAX*UPK.FALL),P.x,P.y-60);SRC=null;b.stat.falls=(b.stat.falls||0)+1}
  if(T<b.entU){U.fr=idleFr(b);return}
  if(b.tl==null){b.tl=T+TLIM;b.stat.st=T;b.stat.scT.up=T;prompt('上段：頭部','站在吊籠裡——它用眼洞光束掃過之後會過熱，獨角低下來時快打獨角！',[255,226,150],3.6)}
  if(b.to){U.fr=idleFr(b);stepTO(b);return}
  if(T>=b.tl&&!P.dead){timeOut(b);return}
  if(T<b.stagU){U.fr=(b.parts.horn.br?'stagger_b_0':'hurt_0')+Math.min(b.parts.horn.br?3:1,Math.floor((T-b.stagT0)*(b.parts.horn.br?3.4:6)));
    if(b.parts.horn.br&&!U.rage&&T>=b.stagU-0.05)startRage(b);return}
  if(b.parts.horn.br&&!U.rage){startRage(b);return}
  const a=b.atk;
  if(a){stepUpAtk(b,a,dt);if(T>=a.end){b.atk=null;b.nextAtk=T+U2(1.0,1.6)*(DF().cd||1);if(a.k==='u_beam')startOH(b)}}
  else if(T>=b.nextAtk&&!P.dead){const mv=chooseUp(b);startUp(b,mv)}
  if(!b.atk)U.fr=(m.hurtUntil&&T<m.hurtUntil)?'hurt_0'+(Math.floor((T-m.hurtT0)*12)%2):idleFr(b)}
const U2=(a,c)=>a+Math.random()*(c-a);
// ---------- 呼吸（1127 使用者：「注意呼吸感」）：上中下三段共用同一個 3 秒週期 → 看得出是同一隻 ----------
// 待機格照週期換（4 格 × 0.75 秒）；上段、中段（沒有腳）整段整數像素起伏 ±2px；下段腳踩地不位移、只換格；
// 吸到最飽時藍晶（核心、眼洞、藍縫）亮一階（預先做好的 27 色換色層，不用濾鏡、不半透明）；出招時起伏慢慢收掉、收招再慢慢回來
const BRK={P:3.0,AMP:2};
const brPh=()=>(((S0.t%BRK.P)+BRK.P)%BRK.P)/BRK.P;
const brFr=()=>Math.floor(brPh()*4)%4;
function brStep(b,dt,idle){if(b.brA==null)b.brA=1;b.brA+=clamp((idle?1:0)-b.brA,-dt*2.5,dt*2.5)}
const brDy=b=>Math.round(-Math.sin(brPh()*6.2832)*BRK.AMP*(b.brA==null?1:b.brA));
const brGlow=b=>(b.brA==null?1:b.brA)>0.7&&Math.sin(brPh()*6.2832)>0.5;
// 魔法光輝（使用者 1127 18:26 t1372u：拳頭和手腕之間不畫線，改成魔法光輝）：多階藍的硬邊光點，繞著腕口／拳頭慢慢轉，跟呼吸一起亮暗
const GLC=['#1C3F86','#2A6BC4','#4FA2E8','#9AD8FA','#E4F8FF'];
function glowDots(x,y,r,n,seed){const T=S0.t,a=0.55+0.45*Math.sin(brPh()*6.2832);n=Math.round(n*1.6);X.save();
  for(let i=0;i<n;i++){const h=hash(seed*131+i*17),dir=(h&1)?1:-1,ang=(h%628)/100+T*(0.25+((h>>9)%5)*0.06)*dir,rr=r*(0.7+((h>>4)%50)/100)+Math.sin(T*2+i)*4;
    const tw=(Math.sin(T*(2+((h>>3)%3))+i*1.7)*0.5+0.5)*a;if(tw<0.18)continue;const lv=1+Math.min(3,Math.floor(tw*4)),sz=[2,4,4,6,6][lv],px=Math.round(x+Math.cos(ang)*rr),py=Math.round(y+Math.sin(ang)*rr*0.8);
    X.fillStyle=GLC[lv-1];X.fillRect(px-sz/2-2,py-sz/2-2,sz+4,sz+4);X.fillStyle=GLC[lv];X.fillRect(px-sz/2,py-sz/2,sz,sz);
    if(lv===4){X.fillStyle=GLC[2];X.fillRect(px-sz/2-4,py-1,2,2);X.fillRect(px+sz/2+2,py-1,2,2);X.fillRect(px-1,py-sz/2-4,2,2);X.fillRect(px-1,py+sz/2+2,2,2)}}
  X.restore()}
function brDraw(n,x,y,flash){const I=im(n);if(!ok(I))return;X.save();X.imageSmoothingEnabled=false;if(flash)X.filter='brightness(1.25)';X.drawImage(I,Math.round(x),Math.round(y));X.restore()}
function idleFr(b){return (b.parts.horn.br?'idle_b_0':'idle_0')+brFr()}
function chooseUp(b){if(b.U.q&&b.U.q.length)return b.U.q.shift();const U=b.U,alive=S0.mobs.filter(o=>o.tbBug&&!o.gone&&!o.dying).length;
  if(U.noBeam>=2)return 'u_beam';
  const L=[['u_beam',1.4],['u_missile',2],['u_hatch',alive<UPK.BUGMAX-1?1.6:0]].filter(x=>x[1]>0&&x[0]!==U.last);
  let r=Math.random()*L.reduce((a,x)=>a+x[1],0);for(const [k,w] of L){if((r-=w)<0)return k}return L[0][0]}
function startUp(b,mv){const s=S0,T=s.t,U=b.U;U.last=mv;U.noBeam=mv==='u_beam'?0:U.noBeam+1;
  if(mv==='u_beam'){const tt=teleT(UPK.TELE);b.atk={k:mv,t0:T,tele:tt,end:T+tt+UPK.SWEEP+0.15,bx:null,hit:0,ch:{}};
    if(!U.seen.beam){U.seen.beam=1;prompt('魔眼滅光！','由左往右掃過所有吊籠——光到腳邊時跳起來躲！',[255,120,90],2.6)}else sub('','魔眼滅光——等光到腳邊再跳！',1.4);sfx('slam',0.4)}
  if(mv==='u_missile'){b.atk={k:mv,t0:T,end:T+1.3,n:0,next:T+0.5};if(!U.seen.ms){U.seen.ms=1;prompt('鐵雨齊發！','從冠兩邊的發射口射出——一直移動、跳起來甩掉它',[255,180,90],2.4)}else sub('','鐵雨齊發——移動甩開！',1.2)}
  if(mv==='u_hatch'){b.atk={k:mv,t0:T,end:T+1.5,done:0};if(!U.seen.bug){U.seen.bug=1;prompt('蟲巢開艙！','機械小蟲會爬上吊籠把你推下去——先打掉牠們',[255,214,90],2.6)}else sub('','蟲巢開艙——小蟲來了！',1.2)}}
function stepUpAtk(b,a,dt){const s=S0,T=s.t,P=s.P,U=b.U,e=T-a.t0,D0=BD();
  if(a.k==='u_beam'){
    if(e<a.tele){U.fr='beam_0'+(Math.floor(e*6)%2);if(Math.random()<0.3){const [ex,ey]=upKey(b,'eye');puff(ex+U2(-14,14),ey+U2(-10,10),1,[154,216,250],10,0.3,2)}return}
    const u=clamp((e-a.tele)/UPK.SWEEP,0,1);U.fr='beam_0'+Math.min(7,2+Math.floor(u*6));a.bx=40+(WWD-80)*u;
    for(const c of U.cages)if(!a.ch[c.i]&&a.bx>=c.x){a.ch[c.i]=1;swayC(c,90);shake(4,0.15)}
    if(!a.hit&&!P.dead&&!U.pf&&Math.abs(P.x-a.bx)<38&&PA()<46){a.hit=1;SRC='tb:beam';hurtP(Math.round(D0*0.9),P.x,P.y-60);SRC=null}
    if(Math.floor(T*30)%2)puff(a.bx,P.y+U2(-40,40),2,[154,216,250],14,0.35,3)}
  if(a.k==='u_oh'){const d=a.end-a.t0;U.fr=e<0.25?'overheat_00':e<0.5?'overheat_01':e>d-0.25?'overheat_00':e>d-0.5?'overheat_01':'overheat_0'+(2+Math.floor(e*3)%2);
    if(Math.random()<0.25){const [hx,hy]=upKey(b,'horn');puff(hx+U2(-120,120),hy+U2(40,120),1,[230,226,214],20,0.6,3)}}
  if(a.k==='u_missile'){U.fr='missile_0'+Math.min(5,Math.floor(e/1.3*6));
    if(a.n<UPK.MS&&T>=a.next){const L=a.n%2===0,[px,py]=upKey(b,L?'portL':'portR');a.n++;a.next=T+0.14;
      U.ms.push({x:px,y:py,vx:(L?-1:1)*U2(90,170),vy:-U2(240,320),t0:T,life:4.6,dmg:Math.round(D0*0.2)});sfx('jump',0.3);puff(px,py,4,[255,230,170],14,0.3,3)}}
  if(a.k==='u_hatch'){U.fr='hatch_0'+Math.min(5,Math.floor(e/1.5*6));
    if(!a.done&&e>=0.75){a.done=1;const alive=s.mobs.filter(o=>o.tbBug&&!o.gone&&!o.dying).length,n=Math.min(2,UPK.BUGMAX-alive);for(let i=0;i<n;i++)spawnBug(b,i?'hatchR':'hatchL')}}}
function startOH(b){const T=S0.t,d=teleT(1)*UPK.OH,U=b.U,hm=b.parts.horn.max,c0=hm*UPK.HCAP;U.hcap=c0+(U.hcap!=null?Math.min(c0,Math.max(0,U.hcap-(U.ohD||0))):0);U.ohD=0;b.atk={k:'u_oh',t0:T,end:T+d+0.5};expose(b,['horn'],d+0.4);
  prompt('過熱了！獨角低下來','到中間的吊籠打獨角！',[150,210,255],2.4);b.nextAtk=T+d+1.4}
// ---------- 追蹤飛彈 ----------
function stepMs(b,dt){const s=S0,T=s.t,P=s.P,U=b.U;
  for(const q of U.ms){if(q.dead)continue;const age=T-q.t0,tx=P.x,ty=P.y-PA()-70,ang=Math.atan2(q.vy,q.vx);
    if(age>0.35&&age<2.6&&!U.rage&&!U.fall){const want=Math.atan2(ty-q.y,tx-q.x);let d=want-ang;while(d>Math.PI)d-=Math.PI*2;while(d<-Math.PI)d+=Math.PI*2;const na=ang+clamp(d,-2.3*dt,2.3*dt),sp=Math.min(330,Math.hypot(q.vx,q.vy)+260*dt);q.vx=Math.cos(na)*sp;q.vy=Math.sin(na)*sp}
    else if(age<=0.35){q.vy+=200*dt}
    q.x+=q.vx*dt;q.y+=q.vy*dt;
    const boom=(hitP)=>{q.dead=1;shake(5,0.18);sfx('slam',0.35);puff(q.x,q.y,12,[255,200,120],30,0.45,4);fx('burst',q.x,q.y+40,0.45,{sc:0.45});const c=cageAt(b,q.x);if(c)swayC(c,(q.vx>0?1:-1)*70);
      if(hitP&&!P.dead){SRC='tb:missile';hurtP(q.dmg,P.x,P.y-60);SRC=null}};
    if(!P.dead&&!U.pf&&Math.hypot(q.x-P.x,q.y-ty)<30&&T>=(P.invU||0))boom(1);
    else if(q.y>UPC.Y1-10&&q.vy>0||age>q.life||q.x<-60||q.x>WWD+60)boom(0)}
  U.ms=U.ms.filter(q=>!q.dead)}
// ---------- 機械小蟲（包10蟲）----------
function spawnBug(b,hk){const s=S0,T=s.t,P=s.P,[hx,hy]=upKey(b,hk);const c=cageAt(b,P.x)||nearCage(b,P.x)||b.U.cages[1];
  const m=mob('tbbug',hx,UPC.Y0+4);m.enter=false;m.tbBug=1;m.r=24;m.face=hx<c.x?1:-1;m.bs='leap';m.bT=T;m.cg=c.i;
  m.l0=[hx,hy];m.l1=[clamp(c.x+U2(-60,60),c.x-80,c.x+80),UPC.Y0+4];m.h=UPC.Y0-hy;s.mobs.push(m);b.U.bugN++;return m}
function bugFr(m){const T=S0.t,e=T-(m.bT||0);
  if(m.bs==='die')return 'die_0'+Math.min(3,Math.floor(e*5));
  if(m.bs==='hurt')return 'hurt_0'+Math.min(1,Math.floor(e*9));
  if(m.bs==='push')return 'push_0'+(e<0.25?0:e<0.6?1:e<0.75?2:3);
  if(m.bs==='climb')return 'climb_0'+(Math.floor(e*8)%4);
  if(m.bs==='walk'&&m.moving)return 'walk_0'+(Math.floor(e*9)%4);
  if(m.bs==='leap'||m.bs==='hop'||m.bs==='fall')return 'walk_01';
  return 'idle_0'+(Math.floor(T*3)%2)}
function stepBug(m,dt){const s=S0,T=s.t,P=s.P,b=tbB();if(!b||!b.U){m.gone=true;return}const U=b.U,e=T-m.bT;
  const c=U.cages[m.cg];if(c&&c.st==='up'&&m.bs!=='leap')m.x+=c.swP;
  if(m.kbv){m.x+=m.kbv*dt;m.kbv*=Math.exp(-8*dt);if(Math.abs(m.kbv)<20)m.kbv=0}
  if(m.hp<=0&&m.bs!=='die'&&m.bs!=='fall'){m.bs='die';m.bT=T;m.dying=true;puff(m.x,m.y-20,10,[150,150,160],24,0.6,3);for(let i=0;i<5;i++)puff(m.x+U2(-16,16),m.y-30,1,[255,230,140],30,0.3,2);return}
  if(m.bs==='die'){m.dying=true;if(e>0.9)m.gone=true;return}
  if(m.bs==='fall'){m.h-=900*e*dt*2;if(e>0.7){m.gone=true}return}
  if(U.fall||U.rage&&c&&c.st!=='up'){m.bs='fall';m.bT=T;return}
  if(m.bs==='leap'){const u=clamp(e/0.75,0,1);m.x=m.l0[0]+(m.l1[0]-m.l0[0])*u;m.y=m.l1[1];m.h=(UPC.Y0-m.l0[1])*(1-u)+UPC.H*u+130*Math.sin(Math.PI*u);if(u>=1){m.bs='climb';m.bT=T;m.h=UPC.H;m.x=clamp(m.x,cgX(c)[0]+12,cgX(c)[1]-12)}return}
  if(m.bs==='climb'){m.h=Math.max(0,UPC.H-170*e);if(m.h<=0){m.bs='walk';m.bT=T;m.h=0}return}
  if(m.bs==='hop'){const u=clamp(e/0.6,0,1);m.x=m.l0[0]+(m.l1[0]-m.l0[0])*u;m.h=90*Math.sin(Math.PI*u);if(u>=1){m.bs='walk';m.bT=T;m.h=0}return}
  if(m.bs==='hurt'){if(e>0.24){m.bs='walk';m.bT=T}}
  // 被打出籠子 → 掉下去
  if(m.h<=0&&(!c||c.st!=='up'||m.x<cgX(c)[0]-4||m.x>cgX(c)[1]+4)){m.bs='fall';m.bT=T;m.dying=true;sub('','小蟲掉下去了！',1.0);return}
  if(m.bs==='hurt')return;
  const pc=cageAt(b,P.x);
  if(m.bs==='push'){if(!m.pushed&&e>=0.62){m.pushed=1;const dx=P.x-m.x;if(Math.abs(dx)<84&&Math.abs(P.y-m.y)<40&&PA()<30&&!P.dead&&!U.pf){s.tbPush={v:Math.sign(dx||m.face)*560};SRC='tb:bug';hurtP(Math.round(BD()*0.12),P.x,P.y-60);SRC=null;sub('','被小蟲頂了一下——小心別被推出吊籠！',1.2)}}
    if(e>1.0){m.bs='walk';m.bT=T;m.cd=T+2.2}return}
  // 換籠子：玩家不在這個籠子 → 跳過去
  if(pc&&pc.i!==m.cg&&e>1.2){m.bs='hop';m.bT=T;m.l0=[m.x,m.y];m.l1=[clamp(P.x-Math.sign(P.x-m.x)*60,cgX(pc)[0]+16,cgX(pc)[1]-16),m.y];m.cg=pc.i;m.face=P.x>m.x?1:-1;return}
  const dx=P.x-m.x,dy=P.y-m.y;m.face=dx>=0?1:-1;
  if(pc&&pc.i===m.cg&&Math.abs(dx)<62&&Math.abs(dy)<34&&T>=(m.cd||0)&&P.h<20){m.bs='push';m.bT=T;m.pushed=0;return}
  const [x0,x1]=c?cgX(c):[m.x-1,m.x+1];m.moving=Math.abs(dx)>50||Math.abs(dy)>10;
  if(m.moving){m.x=clamp(m.x+Math.sign(dx)*(Math.abs(dx)>50?78:0)*dt,x0+14,x1-14);m.y=clamp(m.y+Math.sign(dy)*(Math.abs(dy)>10?50:0)*dt,UPC.Y0+4,UPC.Y1-4)}}
function drawBug(m,sx,sy){const T=S0.t,fr=bugFr(m),I=im('tbBug_'+fr);if(!ok(I))return;const flip=m.bs==='climb';
  X.save();X.imageSmoothingEnabled=false;const wf=m.wf&&T<m.wf;if(wf)X.filter='brightness(0) invert(1)';
  const dx=Math.round(sx),dy=Math.round(sy-(m.h||0));if(m.bs==='fall'&&Math.floor(T*16)%2)X.globalAlpha=0.6;
  X.translate(dx,dy);if(m.face<0)X.scale(-1,1);if(flip){X.scale(1,-1);X.drawImage(I,-48,-8)}else X.drawImage(I,-48,-88);X.restore();
  if(m.bs==='push'&&T-m.bT>0.25&&T-m.bT<0.62)T2('！',dx,dy-84,30,[255,90,70],Math.floor(T*12)%2)}
// ---------- 暴怒 → 砸吊籠 → 斷鍊 → 掉到中段 ----------
function startRage(b){const s=S0,T=s.t,U=b.U;if(U.rage)return;U.rage={t0:T,snap:0};b.atk=null;U.ms=[];s.tbPush=null;b.exp={};
  prompt('獨角斷了！它暴怒了','它要砸爛吊籠——鍊子會斷，抓緊！',[255,120,90],2.6);sub('塔巴勒塔斯','……排除！排除！',1.6);shake(10,0.6);b.stat.scT.horn=T}
function rageFr(b){const e=S0.t-b.U.rage.t0;return 'rage_b_0'+(Math.floor(e*5)%6)}
function stepRage(b,dt){const s=S0,T=s.t,P=s.P,U=b.U,R=U.rage,e=T-R.t0;P.invU=Math.max(P.invU||0,T+0.5);
  if(U.pf){U.pf=null;const c=nearCage(b,P.x);P.x=c.x+c.sw;P.h=0;P.vh=0}
  const my=cageAt(b,P.x)||nearCage(b,P.x);
  const order=U.cages.filter(c=>c!==my&&c.st==='up').sort((a,c)=>Math.abs(c.x-my.x)-Math.abs(a.x-my.x));
  const snap=c=>{c.st='fall';c.fv=-80;c.snapT=T;shake(12,0.4);sfx('crit',0.6);for(let i=0;i<8;i++)puff(c.x+c.sw+U2(-20,20),UPC.Y0-UPC.H-40,1,[255,220,140],40,0.35,3)};
  if(R.snap===0&&e>=0.6&&order[0]){snap(order[0]);R.snap=1}
  if(R.snap===1&&e>=1.8){for(const c of order.slice(1))snap(c);R.snap=2}
  if(R.snap===2&&e>=2.7&&P.h<=0){R.snap=3;U.fall={t0:T,cg:my.i,dx:P.x-(my.x+my.sw)};tbFallHurt(UPK.FALL);b.stat.falls=(b.stat.falls||0)+1;snap(my);my.st='ride';sub('','鍊子斷了——掉下去了！',1.6)}}
function tbFallHurt(f){const s=S0,P=s.P;if(P.dead)return;const iv=P.invU;P.invU=0;SRC='tb:fall';hurtP(Math.round(HPMAX*f),P.x,P.y-60);SRC=null;P.invU=iv;if(P.hp<=0||P.dead){P.hp=1;P.dead=false}}
function stepUpFall(b,dt){const s=S0,T=s.t,P=s.P,U=b.U,F=U.fall,e=T-F.t0,c=U.cages[F.cg];U.fr='rage_b_05';
  P.invU=Math.max(P.invU||0,T+0.5);P.h=0;P.vh=0;s.tbPush=null;c.sw*=0.9;P.x=c.x+c.sw+F.dx;
  U.scroll=Math.min(320,0.5*700*e*e);c.fy=Math.min(40,e*60)+Math.sin(T*30)*2;
  if(e>1.25&&!F.fl){F.fl=1;fx('flash',0,0,0.6)}
  if(e>=1.55)enterMid(b)}
// ---------- 中段 → 見 _mid_scene.part.js ----------
function stepScene(b){const s=S0,T=s.t,m=b.m;
  if(b.sc==='low'&&!b.L&&b.parts.chest.br&&!b.storm&&!b.atk&&T>=b.stagU)enterCore(b)}
// enterLow 移到 _low_scene.part.js（下段 v2）
function enterCore(b){const s=S0,T=s.t;b.sc='core';b.ph=3;b.phT=T;b.q=[];b.kneel=1;b.stormed[3]=1;b.nextAtk=T+2.6;b.lay.cages.forEach(c=>c.st='off');
  b.m.y=530;b.gy=530;b.shrink={t0:T,dur:CB.SDUR};shake(16,0.8);sfx('slam',0.7);fx('flash',0,0,0.45);fx('dust',b.m.x,b.m.y+6,1.6);
  for(let i=0;i<28;i++)fx('ldot',b.m.x+U2(-220,220),GY(b)+U2(-420,-40),1.8+U2(0,0.8),{vx:U2(-80,80),vy:U2(-220,-40),col:Math.random()<0.5?0:1,sz:[2,4,4,6][i&3]});
  prompt('魔法增幅消失了','它從巨大的魔法身軀縮回原形——藍晶核心就在地面，打它（傷害 ×1.5）',[200,230,255],3.6);b.stat.scT.core=T;expose(b,['core'],4.0)}
// ---------- 上段：畫 ----------
const CIR=['#16121A','#2A2430','#3E3644','#5A5060','#7A6E7C','#9A8E9C'],CBR=['#3E2619','#6B4424','#9A6730','#C8923F','#E9C266','#FFE9A8'];
function R0(x,y,w,h,c){X.fillStyle=c;X.fillRect(Math.round(x),Math.round(y),Math.round(w),Math.round(h))}
function RO(x,y,w,h,c){R0(x-1,y-1,w+2,h+2,'#1A1016');R0(x,y,w,h,c)}
function chainLine(x0,y0,x1,y1){const L=Math.hypot(x1-x0,y1-y0),n=Math.max(1,Math.floor(L/12));for(let i=0;i<n;i++){const u=i/n,x=x0+(x1-x0)*u,y=y0+(y1-y0)*u;R0(x-4,y-1,8,11,'#1A1016');R0(x-3,y,6,9,i%2?CBR[2]:CBR[3]);if(!(i%2))R0(x-3,y,2,3,CBR[4])}}
function drawUpBG(b,shy){const U=b.U,T=S0.t,sc=U.scroll||0,big=im('tbhall_big');
  if(ok(big))X.drawImage(big,-OX,Math.round(UPC.BGY-sc+shy));
  // 王的頭部（包10，1536×1024 原尺寸、不縮放）
  const fr=U.fr||'idle_00',I=im('tbU_'+fr),m=b.m,flash=m.hurtT0!=null&&T-m.hurtT0<0.05;
  const by=brDy(b);if(ok(I)){X.save();X.imageSmoothingEnabled=false;if(flash)X.filter='brightness(1.25)';dImg(X,I,UPC.OX,Math.round(UPC.OY-sc*2+shy+by));X.restore()}
  if(brGlow(b)&&fr.indexOf('idle')===0)brDraw('tbUg_'+fr,UPC.OX,UPC.OY-sc*2+shy+by,flash);
  // 眼洞蓄力光、光束
  const a=b.atk;if(a&&a.k==='u_beam'){const [ex,ey]=upKey(b,'eye');const e=T-a.t0;
    if(e<a.tele){const r=8+Math.round((e/a.tele)*14)+(Math.floor(T*12)%2)*3;X.save();X.fillStyle='#1A1016';X.beginPath();X.arc(ex,ey+shy,r+3,0,7);X.fill();X.fillStyle='#4FA2E8';X.beginPath();X.arc(ex,ey+shy,r,0,7);X.fill();X.fillStyle='#E4F8FF';X.beginPath();X.arc(ex,ey+shy,Math.max(2,r-6),0,7);X.fill();X.restore()}}
  if(a&&a.k==='u_oh'){const [hx,hy]=upKey(b,'horn');X.save();X.globalAlpha=0.35+0.2*(Math.floor(T*6)%2);X.strokeStyle='rgb(255,140,60)';X.lineWidth=6;X.beginPath();X.arc(hx,hy+shy,70,0,7);X.stroke();X.restore()}
  // 鍊子＋吊籠（後半：後欄杆、底板）
  for(const c of U.cages){if(c.st==='gone')continue;const cx=Math.round(c.x+c.sw),fy=Math.round(c.fy+shy),top=UPC.Y0-UPC.H+fy;
    if(c.st==='up'||c.st==='ride'&&!U.fall)chainLine(c.x,-20+shy,cx,top-6);
    else{const sl=Math.min(120,(T-c.snapT)*300);chainLine(cx,top-6-sl,cx,top-6)}
    drawCageBack(c,cx,fy)}
  // 光束預警（整排吊籠底板）
  if(a&&a.k==='u_beam'&&T-a.t0<a.tele){const u=(T-a.t0)/a.tele,bl=Math.floor(T*(u>0.6?12:6))%2;X.save();X.globalAlpha=0.18+0.25*u;X.fillStyle='rgb(255,60,40)';X.fillRect(40,UPC.Y0+shy,WWD-80,UPC.Y1-UPC.Y0);X.restore();
    for(let k=0;k<6;k++){const x=40+((T*420+k*210)%(WWD-80));T2('→',x,UPC.Y0+58+shy,34,[255,90,70],bl)}T2('！',60,UPC.Y0-30+shy,44,[255,90,70],bl)}}
// t2：吊籠重畫——粗鐵柱／黃銅框，多色階圓柱光影（光從左上），不用細線
const OL='#1A1016';
// 直柱：寬 w，色階從左（亮）到右（暗）
function vBar(x,y,w,h,P){x=Math.round(x);y=Math.round(y);R0(x-1,y-1,w+2,h+2,OL);const t=w<=5?[4,5,3,2,1]:w<=7?[3,5,4,3,2,1,1]:[3,4,5,5,4,3,2,2,1,1,0];
  for(let i=0;i<w;i++){const k=t[Math.min(t.length-1,Math.floor(i*t.length/w))];R0(x+i,y,1,h,P[k])}}
// 橫樑：高 h，色階從上（亮）到下（暗）
function hBar(x,y,w,h,P){x=Math.round(x);y=Math.round(y);R0(x-1,y-1,w+2,h+2,OL);const t=h<=4?[5,3,2,1]:h<=7?[5,4,3,3,2,1,0]:[5,5,4,4,3,3,3,2,2,1,1,0];
  for(let i=0;i<h;i++){const k=t[Math.min(t.length-1,Math.floor(i*t.length/h))];R0(x,y+i,w,1,P[k])}}
function rivet(x,y){x=Math.round(x);y=Math.round(y);R0(x-3,y-3,6,6,OL);R0(x-2,y-2,4,4,CBR[2]);R0(x-2,y-2,3,3,CBR[3]);R0(x-2,y-2,2,2,CBR[5])}
// 柱帽（黃銅方塊）
function cap(x,y,w,h){hBar(x,y,w,h,CBR);R0(Math.round(x),Math.round(y),1,h,CBR[4]);R0(Math.round(x+w-1),Math.round(y),1,h,CBR[1])}
function drawCageBack(c,cx,fy){const x0=cx-UPC.HW,x1=cx+UPC.HW,Y0=UPC.Y0+fy,Y1=UPC.Y1+fy,H=UPC.H;
  // 後欄杆（在後面，暗一階）
  const DK=[CIR[0],CIR[0],CIR[1],CIR[2],CIR[3],CIR[3]];
  for(let k=1;k<6;k++){const x=x0+Math.round(k*(x1-x0)/6);vBar(x-3,Y0-H+8,6,H-8,DK)}
  hBar(x0+6,Y0-62,x1-x0-12,7,[CBR[0],CBR[1],CBR[1],CBR[2],CBR[2],CBR[3]]);
  // 頂框（俯看）＋掛環
  hBar(x0-6,Y0-H-6,x1-x0+12,12,CBR);for(let k=0;k<5;k++)rivet(x0+10+k*Math.round((x1-x0-20)/4),Y0-H);
  R0(cx-10,Y0-H-20,20,16,OL);R0(cx-8,Y0-H-18,16,12,CBR[2]);R0(cx-8,Y0-H-18,16,4,CBR[4]);R0(cx-8,Y0-H-18,4,12,CBR[3]);R0(cx-4,Y0-H-14,8,6,OL);
  // 底板（俯看）：石板一塊一塊有斜面
  R0(x0-3,Y0-3,x1-x0+6,Y1-Y0+6,OL);
  const rows=4,rh=(Y1-Y0)/rows;
  for(let r=0;r<rows;r++){const y=Math.round(Y0+r*rh),h=Math.round(Y0+(r+1)*rh)-y,base=r<1?4:r<3?3:2,off=(r%2)?28:0;
    for(let k=-1;k<5;k++){let xa=x0+off+k*56,xb=xa+56;xa=Math.max(x0,xa);xb=Math.min(x1,xb);if(xb-xa<4)continue;
      R0(xa,y,xb-xa,h,CIR[base]);R0(xa,y,xb-xa,2,CIR[Math.min(5,base+1)]);R0(xa,y,2,h,CIR[Math.min(5,base+1)]);R0(xa,y+h-2,xb-xa,2,CIR[Math.max(0,base-1)]);R0(xb-2,y,2,h,CIR[Math.max(0,base-1)]);R0(xb-1,y,1,h,OL);
      const hh=hash(r*13+k*7+(c.i||0)*31);if(hh%3===0){R0(xa+8+(hh>>3)%20,y+5,6,3,CIR[Math.min(5,base+1)])}}}
  // 正面黃銅邊（厚 22）
  hBar(x0-6,Y1,x1-x0+12,22,CBR);for(let k=0;k<6;k++)rivet(x0+14+k*Math.round((x1-x0-28)/5),Y1+11);
  // 底下陰影：一階一階淡掉
  for(let k=0;k<4;k++){X.save();X.globalAlpha=0.22-k*0.05;R0(x0-4+k*6,Y1+23+k*3,x1-x0+8-k*12,3,OL);X.restore()}}
function drawCageFront(c,cx,fy,shy){const x0=cx-UPC.HW,x1=cx+UPC.HW,Y1=UPC.Y1+fy+shy,H=UPC.H;
  // 四角主柱（黃銅，粗 10）
  for(const x of [x0,x1]){vBar(x-5,Y1-H,10,H,CBR);cap(x-8,Y1-H-8,16,10);cap(x-8,Y1-8,16,10)}
  hBar(x0-6,Y1-H-6,x1-x0+12,10,CBR);
  // 前護欄：橫樑＋粗鐵柱
  hBar(x0+5,Y1-50,x1-x0-10,9,CBR);for(let k=0;k<4;k++)rivet(x0+24+k*Math.round((x1-x0-48)/3),Y1-46);
  for(let k=1;k<8;k++){const x=x0+Math.round(k*(x1-x0)/8);vBar(x-3,Y1-41,7,41,CIR)}}

// t2：寵物掉落用
function petFloor(b,x){if(b.sc==='up')return !!cageAt(b,x);if(b.sc==='mid'&&b.M){if(b.M.drop||b.M.gone)return false;return platAt(b.M,x)>=0}return true}
function plFalling(b){return b.sc==='up'?!!(b.U&&(b.U.pf||b.U.fall)):b.sc==='mid'?!!(b.M&&(b.M.pf||b.M.drop)):false}
function plScript(b){return b.sc==='up'?!!(b.U&&b.U.fall):b.sc==='mid'?!!(b.M&&b.M.drop):false}
function petLand(b){const s=S0,p=s.pet,P=s.P;let x=null;for(const d of [-90*P.face,90*P.face,-60,60,0]){const xx=clamp(P.x+d,40,1240);if(petFloor(b,xx)){x=xx;break}}if(x==null)x=P.x;
  p.x=x;p.y=P.y+24;p.v=0;p.face=P.face;puff(p.x,p.y-3,8,[214,170,128],30,0.35,2)}
function petDrop(ents){const s=S0,F=s.tbPF;if(!F)return;const p=s.pet,e=s.t-F.t0,dy=Math.min(700,900*e*e);
  for(const en of ents){if(en[0]===p.y){const f=en[1];en[1]=()=>{X.save();X.translate(0,dy);X.globalAlpha=Math.max(0,0.85-e*0.6);try{f()}finally{X.restore()}}}}}
function upEnts(ents,SX,shy){petDrop(ents);const s=S0,P=s.P,b=tbB(),U=b.U,T=s.t;
  // 玩家跟著籠子掉／掉進縫裡
  let pdy=0;if(U.pf){const e=T-U.pf.t0;pdy=Math.min(700,900*e*e)}if(U.fall){const c=U.cages[U.fall.cg];pdy=c.fy}
  if(pdy){for(const e of ents){const k=e[0];if(k===P.y||k===P.y-0.01||k===P.y+1){const f=e[1];e[1]=()=>{X.save();X.translate(0,pdy);if(U.pf)X.globalAlpha=0.7;try{f()}finally{X.restore()}}}}}
  for(const c of U.cages){if(c.st==='gone')continue;const cx=Math.round(c.x+c.sw),fy=Math.round(c.fy);ents.push([UPC.Y1+3,()=>drawCageFront(c,cx,fy,shy)])}
  // 光束
  const a=b.atk;if(a&&a.k==='u_beam'&&a.bx!=null&&T-a.t0>=a.tele){const [ex,ey]=upKey(b,'eye');ents.push([UPC.Y1+2,()=>{const x=Math.round(a.bx),y=Math.round(P.y+shy-20);
    X.save();const L=(w,c)=>{X.strokeStyle=c;X.lineWidth=w;X.beginPath();X.moveTo(ex,ey+shy);X.lineTo(x,y);X.stroke()};L(22,'#1A1016');L(16,'#2A6BC4');L(9,'#9AD8FA');L(3,'#FFFFFF');
    R0(x-40,UPC.Y0+shy,80,UPC.Y1-UPC.Y0,'rgba(154,216,250,0.35)');X.fillStyle='#E4F8FF';X.beginPath();X.arc(x,y,12+(Math.floor(T*20)%2)*4,0,7);X.fill();X.restore()}])}
  // 飛彈＋鎖定標記
  for(const q of U.ms){ents.push([999,()=>{const ang=Math.atan2(q.vy,q.vx),f=q.vx<0?-1:1,deg=Math.atan2(q.vy,Math.abs(q.vx))*180/Math.PI,d=deg<-67?0:deg<-22?1:deg<22?2:deg<67?3:4;
    {const gx=Math.round(SX(q.x)),gy=Math.round(q.y+shy),gr=20+(Math.floor(T*12)%2)*4;X.save();X.fillStyle='rgba(255,90,40,0.28)';X.beginPath();X.arc(gx,gy,gr,0,7);X.fill();X.strokeStyle='rgba(255,70,50,0.9)';X.lineWidth=2;X.beginPath();X.arc(gx,gy,gr,0,7);X.stroke();X.restore()}
    blit(im('tbU_msl_'+d+'_0'+(Math.floor(T*10)%2)),0,0,64,64,SX(q.x),q.y+shy,32,32,f)}])}
  if(U.ms.some(q=>T-q.t0<2.6)){ents.push([999,()=>{const x=Math.round(SX(P.x)),y=Math.round(P.y-PA()-70+shy),r=26+(Math.floor(T*8)%2)*3;X.save();X.strokeStyle='#1A1016';X.lineWidth=6;X.beginPath();X.arc(x,y,r,0,7);X.stroke();X.strokeStyle='rgb(255,70,50)';X.lineWidth=3;X.stroke();
    for(const [dx,dy] of [[1,0],[-1,0],[0,1],[0,-1]])R0(x+dx*(r+2)-3,y+dy*(r+2)-3,6,6,'rgb(255,70,50)');X.restore()}])}
  // 箭頭：獨角露出時指向中間的吊籠
  if(b.exp.horn>T&&!b.parts.horn.br&&!hornNear(b,P.x)){const [hx]=upKey(b,'horn'),c=nearCage(b,hx);if(c)ents.push([999,()=>{const I=im('tb_arrow_0'+(Math.floor(T*4)%2));if(ok(I)){X.save();X.imageSmoothingEnabled=false;X.drawImage(I,Math.round(SX(c.x+c.sw)-24),Math.round(UPC.Y0-UPC.H-80+shy+Math.round(Math.sin(T*6)*8)));X.restore()}}])}}

// ---------- 上段：AUTO ----------
function aiUp(){const s=S0,P=s.P,b=tbB(),U=b.U,T=s.t;
  const quiet=()=>Object.assign(AI,{atk:0,skill:0,stab:0,sum:0,dodge:0,ult:0,jump:0});
  if(U.rage||U.fall||U.pf||T<b.entU){quiet();AI.mx=0;AI.my=0;return}
  AI.dodge=0;AI.ult=0;
  const C=P.h<=0?cageAt(b,P.x):null,hx=upKey(b,'horn')[0],hornOn=b.exp.horn>T&&!b.parts.horn.br;
  let tgt=C||nearCage(b,P.x);if(hornOn&&!hornNear(b,P.x))tgt=U.cages.filter(c=>c.st==='up').sort((a,c)=>Math.abs(a.x-hx)-Math.abs(c.x-hx))[0]||tgt;
  // 光束：光到腳邊就跳
  const a=b.atk;if(a&&a.k==='u_beam'&&a.bx!=null&&P.h<=0){const d=P.x-a.bx;if(d>30&&d<175){quiet();AI.jump=1;AI.mx=0;s.tbAI='beam';return}}
  if(P.h>0||P.vh>0){quiet();const [x0,x1]=cgX(tgt);AI.mx=P.x<x0+30?1:P.x>x1-30?-1:0;AI.my=0;return}
  const [x0,x1]=cgX(tgt),mg=44;
  if(!C||C!==tgt){const dir=Math.sign(tgt.x+tgt.sw-P.x);const [c0,c1]=C?cgX(C):[P.x,P.x];const edge=dir>0?c1-12:c0+12;quiet();AI.my=0;
    if(C&&(edge-P.x)*dir>4){AI.mx=dir;s.tbAI='edge';return}AI.jump=1;AI.mx=dir;s.tbAI='jump';return}
  // 站好：別走出邊緣
  AI.mx=0;if(hornOn){const want=clamp(hx,x0+mg,x1-mg);if(Math.abs(want-P.x)>30)AI.mx=Math.sign(want-P.x)}
  if(P.x<x0+mg)AI.mx=1;else if(P.x>x1-mg)AI.mx=-1;else if(P.x+AI.mx*14<x0+mg||P.x+AI.mx*14>x1-mg)AI.mx=0;
  if(P.y+AI.my*8<UPC.Y0+14||P.y+AI.my*8>UPC.Y1-14)AI.my=P.y<UPC.Y0+14?1:P.y>UPC.Y1-14?-1:0;
  AI.jump=0;AI.down=0;AI.dodge=0;
  const bug=s.mobs.find(o=>o.tbBug&&!o.dying&&!o.gone&&o.cg===tgt.i&&o.h<=0&&Math.abs(o.x-P.x)<160);
  if(!P.act&&AI.mx===0){P.face=bug&&!hornOn?(bug.x>=P.x?1:-1):(hx>=P.x?1:-1)}
  if(bug&&Math.abs(bug.x-P.x)<110&&Math.abs(bug.y-P.y)>10)AI.my=Math.sign(bug.y-P.y);
  // 弓箭手：近身的小蟲／過熱的獨角，原本的 AI 會想後退拉開距離（吊籠裡退不了）→ 直接點射
  if(typeof isArcher==='function'&&isArcher()&&(hornOn||bug&&Math.abs(bug.x-P.x)<220)){AI.dodge=0;AI.down=0;AI.ult=0;AI.snipe=0;if(!P.act||P.act.type==='as'){AI.atk=(Math.floor(T*60)%8)<1?1:0;AI.hold=0.04;AI.skill=0;AI.stab=hornOn&&(Math.floor(T*60)%40)<1?1:0}}
  // 獨角露出、站在打得到的地方 → 一定出手（AUTO 原本可能鎖定別籠的小蟲而不打）
  if(hornOn&&hornNear(b,P.x)&&!(typeof isArcher==='function'&&isArcher())&&!P.act){AI.atk=(Math.floor(T*60)%6)<2?1:0;AI.hold=0.03;if(AI.mx===0)P.face=hx>=P.x?1:-1}
  s.tbAI='hold'}
// =====================================================================
// 中段 v2（1127 17:50 使用者核可 t1367u）：飛拳從不同角度打下來，拳頭方向跟著變
//   45° 斜砸（包11 現成 slamF/slamB）：砸在同側肩膀正下方的高台、卡住 4–5 秒 → 跳上拳頭、在拳頭上跳起來打肩刺
//   90° 直砸（暫代，等包13）：影子預警 → 直直砸下、卡約 2 秒 → 跳上拳頂＝彈簧，彈到同側肩膀上打肩刺
//   橫掃（暫代，等包13）：貼著高台邊從一邊掃到另一邊 → 跳起來躲，拳頭停在另一邊
//   張手抓人（連打掙脫）照舊；血量 3 格每格碎一座高台、最後一格中台塌 → 掉到下段
//   晶橋／樓梯已取消（使用者 t1364u/t1365u）
// =====================================================================
const MDC={OX:-128,OY:-250,Y0:490,Y1:610,PD:92,BY:560,PL:[[20,440],[440,840],[840,1260]]};
// STK：45° 卡住秒數；VST：90° 卡住秒數；EV：90° 拳頂露出高台的高度；ESH：肩膀上站的高度；SHT：肩上可待秒數；SWV：橫掃速度；SWH：橫掃露出高度（低於這個高度會被掃到）
const MDK={SLAMT:1.05,STK:4.5,VST:2.0,EV:110,ESH:470,SHT:5.0,SWV:1700,SWH:80,VCAP:0.5,ARR:480,GRABT:1.0,HOLD:3.0,ESC:8,FALL:0.07,CD:[1.1,1.7]};
const MM=()=>(D&&D.mid)||{};
// 45° 卡住的拳頂（包11 tbMo_slamF_04／slamB_04 量出來的上緣，螢幕座標，鄰近取最高點 → 不會卡在石縫）
const FT={F:{sh:'shR',xa:992,xb:1250,p:[[979,316],[987,302],[995,296],[1003,287],[1011,283],[1019,280],[1027,277],[1035,276],[1043,275],[1051,275],[1059,270],[1067,270],[1075,270],[1083,270],[1091,272],[1099,275],[1107,280],[1115,285],[1123,278],[1131,277],[1139,277],[1147,277],[1155,280],[1163,285],[1171,291],[1179,307],[1187,333],[1195,340],[1203,348],[1211,356],[1219,356],[1227,359],[1235,363],[1243,369],[1251,376],[1259,393],[1267,397]]},
  B:{sh:'shL',xa:30,xb:262,p:[[2,376],[10,370],[18,365],[26,360],[34,360],[42,355],[50,344],[58,335],[66,304],[74,290],[82,284],[90,278],[98,277],[106,277],[114,277],[122,280],[130,278],[138,274],[146,269],[154,266],[162,265],[170,265],[178,265],[186,267],[194,269],[202,269],[210,269],[218,269],[226,272],[234,276],[242,281],[250,289],[258,298],[266,309]]}};
function fistE(sd,x){const p=FT[sd].p;if(x<=p[0][0])return MDC.BY-p[0][1];for(let i=1;i<p.length;i++)if(x<=p[i][0]){const u=(x-p[i-1][0])/(p[i][0]-p[i-1][0]);return MDC.BY-(p[i-1][1]+(p[i][1]-p[i-1][1])*u)}return MDC.BY-p[p.length-1][1]}
// 肩膀上站的地方（包11 肩甲上緣，螢幕座標）
const SHP={R:{x:1100,xa:1010,xb:1190,k:'shR'},L:{x:180,xa:90,xb:270,k:'shL'}};
function platAt(M,x){for(let i=0;i<3;i++){const p=M.pl[i];if(p.st==='ok'&&x>=MDC.PL[i][0]&&x<=MDC.PL[i][1])return i}return -1}
function nearPlat(M,x){let bi=-1,bd=1e9;for(let i=0;i<3;i++){if(M.pl[i].st!=='ok')continue;const [a,c]=MDC.PL[i],d=x<a?a-x:x>c?x-c:0;if(d<bd){bd=d;bi=i}}return bi}
const bothSp=b=>b.parts.shL.br&&b.parts.shR.br;
function midFr(b,a,i){return 'tbM_'+a+(bothSp(b)?'_b':'')+'_0'+i}
function enterMid(b){const s=S0,T=s.t,P=s.P,m=b.m;b.sc='mid';b.ph=2;b.phT=T;b.q=[];b.atk=null;b.nextAtk=T+2.0;b.U.fall=null;b.U.rage=null;b.U.scroll=0;
  for(const o of s.mobs)if(o.tbBug)o.gone=true;
  b.stormed[2]=1;// 中段沒有 3 倍風暴圖 → 不放風暴（同上段）
  b.lay.rise=0;b.lay.riseT=null;b.lay.pilGone=[1,1];b.lay.cages.forEach(c=>c.st='off');b.lift=0;b.pan=0;
  b.M={pl:[0,1,2].map(i=>({st:'ok',ck:0,brT:0})),q:['m_slamF','m_v','m_sweep','m_slamB'],last:null,onF:null,spr:null,onSh:null,hop:null,grab:null,pf:null,drop:null,fr:midFr(b,'idle',0),seen:{},swd:1};
  m.x=640;m.y=MDC.BY;b.gy=MDC.BY;
  P.x=clamp(P.x,80,1200);P.y=MDC.BY;P.h=0;P.vh=0;s.tbE=0;s.tbSf=null;s.tbA=0;s.tbPX=null;s.tbPY=null;P.invU=T+1.2;
  const h0=m.hp/m.hpmax,lo=Math.max(0.5,h0-0.15);b.seg={n:3,lost:0,th:[h0-(h0-lo)/3,h0-(h0-lo)*2/3,lo].map(f=>Math.round(f*m.hpmax))};
  shake(14,0.5);puff(P.x,P.y-3,14,[214,170,128],50,0.5,3);fx('crack',P.x,P.y,1.2,{sc:0.8});
  prompt('中段：拳頭與肩膀','斜砸的拳頭會卡在肩膀下——跳上拳頭再跳起來打肩刺！直砸的拳頭踩上去會把你彈上肩膀',[255,214,90],3.8);b.stat.scT.mid=T}
// 打得到肩刺嗎：在 45° 拳頭上跳起來、或站在肩膀上
function midPart(b){const M=b.M,P=S0.P;if(!M)return null;let k=null;
  if(M.onSh)k=SHP[M.onSh.sd].k;else if(M.onF&&P.h>=30)k=FT[M.onF].sh;
  if(!k){const A=arcSh(b);if(A)k=A[0]}
  return k&&!b.parts[k].br?k:null}
// 弓手：拳頭卡住（45° 或直砸）時，站在地上、面向那一側、距離 ≤MDK.ARR，箭射得到肩刺（每次卡住最多 VCAP）
function arcSh(b){const M=b.M,P=S0.P,a=b.atk,T=S0.t;if(!(typeof isArcher==='function'&&isArcher())||!a||!a.stk||a.capd||M.onF||M.onSh||M.spr||M.hop)return null;
  let k=null;if(a.k==='m_slamF'||a.k==='m_slamB')k=FT[a.sd].sh;else if(a.k==='m_v')k=SHP[a.sd].k;if(!k||b.parts[k].br||T>=a.stkU)return null;
  const sx=k==='shR'?SHP.R.x:SHP.L.x;if(Math.abs(sx-P.x)>MDK.ARR||Math.sign(sx-P.x)!==P.face)return null;return [k,sx]}
// ---------- 每格 ----------
function stepMid(b,dt){const s=S0,T=s.t,P=s.P,m=b.m,M=b.M;
  m.state='walk';m.h=0;m.vh=0;m.vx=0;m.stun=0;m.moving=false;
  brStep(b,dt,!b.atk&&!(T<b.stagU)&&!M.drop);
  if(M.drop){stepDrop(b,dt);return}
  if(b.to){M.fr=midFr(b,'idle',brFr());stepTO(b);return}
  if(T>=b.tl&&!P.dead){timeOut(b);return}
  // 鏡頭：站得越高（拳頭上、肩膀上），畫面越往下移（看得到肩刺）
  const E=s.tbE||0,pt=clamp(E-40,0,420)*0.62;b.pan+=clamp(pt-b.pan,-dt*300,dt*300);
  // 王的打擊點：永遠在玩家面前
  const sg=Math.sign(640-P.x)||1;m.face=-sg;m.x=clamp(P.x+sg*(typeof isArcher==='function'&&isArcher()?300:90),40,WWD-40);b.gy=P.y;{const A=arcSh(b);if(A){m.x=A[1];m.face=-P.face}}
  stepFist(b,dt);stepSpring(b,dt);stepGrab(b,dt);stepMidFall(b,dt);
  stepSeg(b);if(M.drop)return;
  if(T<b.stagU){const e=T-b.stagT0;M.fr=bothSp(b)?'tbM_stagger_b_0'+Math.min(3,Math.floor(e*3.4)):'tbM_hurt_0'+Math.min(1,Math.floor(e*6));return}
  const a=b.atk;
  if(a&&a.k&&a.k.startsWith('m_')){stepMidAtk(b,a,dt);if(T>=a.end){endMidAtk(b,a);b.atk=null;b.nextAtk=T+U2(MDK.CD[0],MDK.CD[1])*(DF().cd||1)}}
  else if(a){b.atk=null}
  else if(T>=b.nextAtk&&!P.dead&&!M.pf&&!M.spr&&!M.onSh&&!M.hop){startMid(b,chooseMid(b))}
  if(!b.atk)M.fr=midFr(b,'idle',brFr())}
function chooseMid(b){const M=b.M;while(M.q.length){const k=M.q.shift();if((k!=='m_slamF'&&k!=='m_grab')||M.pl[2].st==='ok')if(k!=='m_slamB'||M.pl[0].st==='ok')return k}
  const R=!b.parts.shR.br,Lf=!b.parts.shL.br;
  const L=[['m_slamF',M.pl[2].st==='ok'?(R?1.6:0.7):0],['m_slamB',M.pl[0].st==='ok'?(Lf?1.6:0.7):0],['m_v',R||Lf?1.8:0.6],['m_sweep',R||Lf?0.5:1.0],['m_grab',0]].filter(x=>x[1]>0&&x[0]!==M.last);
  let r=Math.random()*L.reduce((q,x)=>q+x[1],0);for(const [k,w] of L){if((r-=w)<0)return k}return L[0]?L[0][0]:'m_sweep'}
function startMid(b,k){const s=S0,T=s.t,M=b.M,P=s.P;M.last=k;if(!M.onF&&!M.onSh){M.visD=0;M.capT=null}
  if(k==='m_slamF'||k==='m_slamB'){const F=k==='m_slamF',tt=teleT(MDK.SLAMT),stk=MDK.STK*(DF().tele||1);const box=F?[977,1260]:[20,268];
    b.atk={k,F,sd:F?'F':'B',t0:T,up:0.45,tele:tt,hitT:T+0.45+tt,stkU:T+0.45+tt+0.12+stk,end:T+0.45+tt+0.12+stk+0.55,box,pi:F?2:0,done:0};
    if(!M.seen.slam){M.seen.slam=1;prompt('崩岳斜擊！','紅框的高台會被砸——離開紅框；拳頭卡住後跳上去，再跳起來打肩刺！',[255,120,90],2.8)}else sub('','崩岳斜擊'+(F?'右':'左')+'邊——離開紅框！',1.3);sfx('slam',0.3)}
  if(k==='m_v'){const tx=clamp(P.x,60,1220),sd=tx>=640?'R':'L',tt=teleT(1.25),vst=MDK.VST*(DF().tele||1);
    b.atk={k,sd,x:tx,t0:T,tele:tt,hitT:T+tt+0.22,stkU:T+tt+0.22+vst,end:T+tt+0.22+vst+0.5,done:0};
    if(!M.seen.v){M.seen.v=1;prompt('天墜鐵拳！','影子底下會被砸——躲開影子；拳頭卡住時跳上拳頂會被彈上肩膀！',[150,210,255],2.8)}else sub('','天墜鐵拳——躲開影子！',1.2)}
  if(k==='m_sweep'){M.swd=-M.swd;const dir=M.swd,tt=teleT(1.1);
    b.atk={k,dir,t0:T,tele:tt,hitT:T+tt,x0:dir>0?-60:1340,x1:dir>0?1230:50,end:T+tt+1.0+1.1,done:0};
    if(!M.seen.sw){M.seen.sw=1;prompt('橫斷千軍！','拳頭貼著高台從'+(dir>0?'左':'右')+'邊掃過來——跳起來躲！',[255,170,90],2.6)}else sub('','橫斷千軍從'+(dir>0?'左':'右')+'邊來——跳！',1.2)}
  if(k==='m_grab'){const tt=teleT(MDK.GRABT);b.atk={k,t0:T,up:0.5,tele:tt,hitT:T+0.5+tt,end:T+0.5+tt+0.6,box:[930,1260],done:0};
    if(!M.seen.grab){M.seen.grab=1;prompt('張手抓人！','右邊高台的藍框裡會被抓——被抓到就連打攻擊鍵掙脫',[150,210,255],2.6)}else sub('','它要抓右邊高台——離開藍框！',1.2)}}
function inBox(b,a){const P=S0.P;return P.x>=a.box[0]-20&&P.x<=a.box[1]+20&&PA()<90&&!b.M.pf}
// 直砸／橫掃的拳頭在哪（螢幕座標）
function vFist(a,T){const by=MDC.BY-MDK.EV;if(T<a.hitT-0.22)return null;if(T<a.hitT){const u=(T-(a.hitT-0.22))/0.22;return {x:a.x,top:-420+(by+420)*u*u}}
  if(T<a.stkU)return {x:a.x,top:by};const u=clamp((T-a.stkU)/0.5,0,1);return {x:a.x,top:by-900*u*u}}
function swX(a,T){if(T<a.hitT)return a.x0;const L=Math.abs(a.x1-a.x0),d=Math.min(L,(T-a.hitT)*MDK.SWV);return a.x0+a.dir*d}
function stepMidAtk(b,a,dt){const s=S0,T=s.t,P=s.P,M=b.M,e=T-a.t0,D0=BD();
  if(a.k==='m_slamF'||a.k==='m_slamB'){const n=a.F?'slamF':'slamB';
    if(T<a.t0+a.up)M.fr=midFr(b,n,1);else if(T<a.hitT)M.fr=midFr(b,n,2);
    else{if(!a.done){a.done=1;const p=M.pl[a.pi];shake(14,0.45);sfx('slam',0.7);for(let i=0;i<5;i++)fx('dust',U2(a.box[0],a.box[1]),MDC.Y1-20,1.2,{t0:T+i*0.06});fx('crack',(a.box[0]+a.box[1])/2,MDC.Y1-30,1.4,{sc:1.1});
        if(p.st==='ok')p.ck=Math.min(3,p.ck+1);
        if(!P.dead&&inBox(b,a)&&T>=(P.invU||0)){SRC='tb:slam';hurtP(Math.round(D0*1.0),P.x,P.y-60);SRC=null;P.vh=Math.max(P.vh||0,0)}
        if(!b.parts[FT[a.sd].sh].br)sub('','拳頭卡在'+(a.F?'右':'左')+'肩下面了——跳上拳頭，再跳起來打肩刺！',2.0)}
      const h=T-a.hitT;M.fr=midFr(b,n,h<0.12?3:T<a.stkU?4:5);a.stk=T>=a.hitT+0.12&&T<a.stkU}}
  if(a.k==='m_v'){M.fr=midFr(b,a.sd==='R'?'offR':'offL',0);
    if(T>=a.hitT&&!a.done){a.done=1;shake(16,0.5);sfx('crit',0.6);fx('crack',a.x,MDC.BY,1.4,{sc:1.0});for(let i=0;i<5;i++)fx('dust',a.x+U2(-110,110),MDC.BY+U2(-30,30),1.2,{t0:T+i*0.05});
      if(!P.dead&&Math.abs(P.x-a.x)<105&&PA()<150&&Math.abs(P.y-MDC.BY)<80&&T>=(P.invU||0)){SRC='tb:vfist';hurtP(Math.round(D0*1.0),P.x,P.y-60);SRC=null}
      const sk=SHP[a.sd].k;if(!b.parts[sk].br)sub('','跳上拳頂——會被彈上'+(a.sd==='R'?'右':'左')+'肩！',1.8)}
    a.stk=T>=a.hitT+0.08&&T<a.stkU}
  if(a.k==='m_sweep'){M.fr=midFr(b,a.dir>0?'offL':'offR',0);
    if(T>=a.hitT){const hx=swX(a,T),moving=Math.abs(hx-a.x1)>1;if(!a.sfx){a.sfx=1;sfx('slam',0.5);shake(6,0.3)}
      if(moving&&!a.done&&!P.dead&&T>=(P.invU||0)){const lo=Math.min(hx,hx-a.dir*400)+18,hi=Math.max(hx,hx-a.dir*400)-18;
        if(P.x>=lo&&P.x<=hi&&PA()<MDK.SWH&&!M.onSh&&!M.spr&&!M.onF){a.done=1;SRC='tb:sweep';hurtP(Math.round(D0*0.9),P.x,P.y-60);SRC=null;b.stat.swHit=(b.stat.swHit||0)+1}}
      if(!moving&&!a.stopT){a.stopT=T;shake(10,0.3);sfx('crit',0.4);for(let i=0;i<4;i++)fx('dust',a.x1,MDC.Y1-20,1.0,{t0:T+i*0.05});if(!a.done)b.stat.swDodge=(b.stat.swDodge||0)+1}}}
  if(a.k==='m_grab'){
    if(T<a.t0+a.up)M.fr=midFr(b,'grab',1);else if(T<a.hitT)M.fr=midFr(b,'grab',2);
    else{if(!a.done){a.done=1;shake(8,0.3);sfx('slam',0.5);if(!P.dead&&inBox(b,a)&&T>=(P.invU||0)&&!M.onF&&!M.onSh){M.grab={t0:T,n:0,last:P.act||null,tick:T+0.5};a.end=T+MDK.HOLD+0.8;sub('','被抓住了！連打攻擊鍵掙脫！',2.0)}}
      if(M.grab)M.fr=midFr(b,'grab',3+(Math.floor((T-a.hitT)*4)%3));else M.fr=midFr(b,'grab',T-a.hitT<0.3?3:6)}}}
function endMidAtk(b,a){if(a.k==='m_grab'&&b.M.grab)relGrab(b,0);if(b.M.onF)offFist(b)}
// ---------- 45° 拳頭：跳上去、站著、跳起來打肩刺 ----------
const stkOn=b=>{const a=b.atk;return a&&(a.k==='m_slamF'||a.k==='m_slamB')&&a.stk?a.sd:null};
function stepFist(b,dt){const s=S0,P=s.P,M=b.M,sd=stkOn(b);
  if(M.onF&&M.onF!==sd){offFist(b);return}
  if(!sd||M.grab||M.pf||M.spr||M.onSh||M.hop)return;const f=FT[sd];
  if(!M.onF){// 跳起來碰到拳頭側面 → 攀上拳頂（拳頭比跳躍高，所以用攀）
    if(b.atk.capd||P.x<f.xa||P.x>f.xb||Math.abs(P.y-MDC.BY)>70)return;const A=PA();if(P.h<=0||A<55)return;
    M.onF=sd;M.visD=0;M.capT=null;s.tbE=fistE(sd,P.x);P.h=0;P.vh=0;P.y=MDC.BY;puff(P.x,P.y-s.tbE-3,8,[214,170,128],30,0.35,2);b.stat.onF=(b.stat.onF||0)+1;
    if(!M.seen.onF){M.seen.onF=1;sub('','站上拳頭了——跳起來打肩刺！',1.6)}return}
  P.y=clamp(P.y,MDC.BY-6,MDC.BY+6);P.x=clamp(P.x,f.xa-2,f.xb+2);
  if(P.x<=f.xa-2||P.x>=f.xb+2){if(P.h<=0){offFist(b);return}}
  const e2=fistE(sd,P.x);if(P.h<=0){s.tbE=e2;P.h=0}else{const A=s.tbE+P.h;if(P.vh<=0&&A<=e2){s.tbE=e2;P.h=0;P.vh=0}}
  b.stat.onT=b.stat.onT||{};b.stat.onT.fist=(b.stat.onT.fist||0)+dt}
function offFist(b){const s=S0,P=s.P;b.M.onF=null;const E=s.tbE||0;s.tbE=0;P.h=Math.max(P.h,0)+E;if(P.vh>0)P.vh=0}
// ---------- 90° 拳頂彈簧 → 肩膀上 → 跳下來 ----------
function stepSpring(b,dt){const s=S0,T=s.t,P=s.P,M=b.M,a=b.atk;
  if(M.spr){const R=M.spr,e=T-R.t0;P.invU=Math.max(P.invU||0,T+0.3);P.h=0;P.vh=0;P.y=MDC.BY;
    if(e<0.16){s.tbE=MDK.EV-12;P.x=R.x0;return}
    const u=clamp((e-0.16)/0.7,0,1),sp=SHP[R.sd];P.x=R.x0+(sp.x-R.x0)*u;s.tbE=MDK.EV+(MDK.ESH-MDK.EV)*u+Math.sin(u*Math.PI)*90;
    if(Math.random()<0.5)puff(P.x+U2(-12,12),P.y-s.tbE+U2(-10,30),1,[154,216,250],20,0.35,3);
    if(u>=1){M.spr=null;M.onSh={sd:R.sd,t0:T,until:T+MDK.SHT*(DF().tele||1),brT:null};M.visD=0;M.capT=null;s.tbE=MDK.ESH;puff(P.x,P.y-s.tbE-3,10,[214,170,128],30,0.4,3);b.stat.onSh=(b.stat.onSh||0)+1;
      sub('',b.parts[sp.k].br?'這邊肩刺已經斷了':'站在肩膀上——打肩刺！',1.6)}return}
  if(M.onSh){const O=M.onSh,sp=SHP[O.sd];b.nextAtk=Math.max(b.nextAtk,T+0.6);P.y=clamp(P.y,MDC.BY-6,MDC.BY+6);P.x=clamp(P.x,sp.xa,sp.xb);
    if(P.h<=0){s.tbE=MDK.ESH;P.h=0}else{const A=s.tbE+P.h;if(P.vh<=0&&A<=MDK.ESH){s.tbE=MDK.ESH;P.h=0;P.vh=0}}
    if(b.parts[sp.k].br&&O.brT==null)O.brT=T;
    if(T>=O.until||(O.brT!=null&&T>=O.brT+0.7)){M.onSh=null;const tgt=O.sd==='R'?(M.pl[2].st==='ok'?1050:M.pl[1].st==='ok'?760:640):(M.pl[0].st==='ok'?230:M.pl[1].st==='ok'?520:640);
      M.hop={t0:T,x0:P.x,x1:tgt,E0:s.tbE+P.h};P.h=0;P.vh=0;sub('',O.brT!=null?'肩刺斷了——跳回高台':'它甩肩——掉回高台',1.2)}
    b.stat.onT=b.stat.onT||{};b.stat.onT.sh=(b.stat.onT.sh||0)+dt;return}
  if(M.hop){const H=M.hop,u=clamp((T-H.t0)/0.6,0,1);P.invU=Math.max(P.invU||0,T+0.3);P.h=0;P.vh=0;P.y=MDC.BY;P.x=H.x0+(H.x1-H.x0)*u;s.tbE=Math.max(0,H.E0*(1-u*u)+Math.sin(u*Math.PI)*40);
    if(u>=1){M.hop=null;s.tbE=0;puff(P.x,P.y-3,10,[214,170,128],40,0.4,3)}return}
  // 彈簧：直砸卡住時從上面落到拳頂
  if(a&&a.k==='m_v'&&a.stk&&!M.grab&&!M.pf&&!P.dead){const A=PA();
    if(Math.abs(P.x-a.x)<75&&Math.abs(P.y-MDC.BY)<70&&P.h>0&&P.vh<=0&&A>=MDK.EV-28&&A<=MDK.EV+70){
      M.spr={t0:T,sd:a.sd,x0:a.x};a.stkU=Math.min(a.stkU,T+0.3);a.end=Math.min(a.end,T+0.8);shake(6,0.2);sfx('crit',0.4);
      for(let i=0;i<16;i++)puff(a.x+U2(-60,60),MDC.BY-MDK.EV+U2(-10,10),1,[154,216,250],60,0.45,3);b.stat.spr=(b.stat.spr||0)+1}}}
// ---------- 抓人：連打掙脫 ----------
function stepGrab(b,dt){const s=S0,T=s.t,P=s.P,M=b.M,G=M.grab;if(!G)return;
  if(!b.atk||b.atk.k!=='m_grab'){relGrab(b,0);return}
  P.x=1154;P.y=MDC.BY;s.tbE=15;P.h=0;P.vh=0;P.invU=Math.max(P.invU||0,T+0.3);
  if(P.act&&P.act!==G.last){G.n++;shake(3,0.08)}G.last=P.act||null;
  if(T>=G.tick){G.tick=T+0.5;if(!P.dead){SRC='tb:grab';const iv=P.invU;P.invU=0;hurtP(Math.round(BD()*0.12),P.x,P.y-80);P.invU=iv;SRC=null}}
  if(G.n>=MDK.ESC){relGrab(b,1);b.atk.end=Math.min(b.atk.end,T+0.4);return}
  if(T-G.t0>=MDK.HOLD){relGrab(b,0);b.atk.end=Math.min(b.atk.end,T+0.4)}}
function relGrab(b,esc){const s=S0,T=s.t,P=s.P,M=b.M;if(!M.grab)return;M.grab=null;s.tbE=0;P.x=980;P.y=MDC.BY;P.h=60;P.vh=0;P.invU=T+1.0;
  if(esc){sub('','掙脫了！',1.2);b.stat.grabEsc=(b.stat.grabEsc||0)+1;puff(P.x,P.y-60,12,[154,216,250],40,0.4,3)}
  else{SRC='tb:throw';hurtP(Math.round(BD()*0.45),P.x,P.y-60);SRC=null;P.x=700;sub('','被甩出去了！',1.2);b.stat.grabFail=(b.stat.grabFail||0)+1}
  b.stat.grabN=(b.stat.grabN||0)+1}
// ---------- 高台：碎、掉下去 ----------
function stepPlats(b,dt){}
function breakPlat(b,i){const s=S0,T=s.t,P=s.P,M=b.M,p=M.pl[i];if(p.st!=='ok')return;p.st='br';p.brT=T;const [a,c]=MDC.PL[i];
  shake(16,0.7);sfx('crit',0.7);for(let k=0;k<7;k++)fx('dust',U2(a,c),MDC.Y1-10,1.3,{t0:T+k*0.07});fx('crack',(a+c)/2,MDC.Y1-30,1.4,{sc:1.3});
  p.ch=[];for(let k=0;k<14;k++)p.ch.push({x:U2(a+10,c-10),y:U2(MDC.Y0,MDC.Y1+MDC.PD-20),w:U2(26,70),h:U2(18,44),vx:U2(-60,60),vy:U2(-160,20),r:U2(-2,2)})}
function stepMidFall(b,dt){const s=S0,T=s.t,P=s.P,M=b.M;
  if(M.pf){const e=T-M.pf.t0;P.x=M.pf.x;P.h=0;P.vh=0;s.tbE=0;if(e>=0.75){const i=nearPlat(M,M.pf.x);const [a,c]=i>=0?MDC.PL[i]:[440,840];P.x=clamp(M.pf.x,a+50,c-50);P.y=MDC.BY;P.invU=T+1.6;M.pf=null;puff(P.x,P.y-3,10,[214,170,128],40,0.4,3);sub('','掉下高台了！（受到傷害，回到最近的高台）',1.6)}return}
  if(M.grab||M.onF||M.onSh||M.spr||M.hop||P.dead||P.h>0||(s.tbE||0)>0)return;
  if(platAt(M,P.x)<0){M.pf={t0:T,x:P.x};SRC='tb:fall';hurtP(Math.round(HPMAX*MDK.FALL),P.x,P.y-60);SRC=null;b.stat.falls=(b.stat.falls||0)+1}}
// ---------- 血量分格：每少一格碎一座高台；最後一格中台塌 → 下段 ----------
function stepSeg(b){const s=S0,T=s.t,m=b.m,g=b.seg,M=b.M;if(!g)return;
  if(bothSp(b)){g.spT=g.spT||T;if(T-g.spT>=8&&!b.atk&&T>=b.stagU){g.spT=T;const i=Math.min(2,g.lost);m.hp=Math.min(m.hp,g.th[i]);b.hpL=m.hp;g.auto=(g.auto||0)+1}}
  while(g.lost<2&&m.hp<=g.th[g.lost]){const i=g.lost;g.lost++;const pi=M.pl[0].st==='ok'&&(M.pl[2].st!=='ok'||M.pl[0].ck>=M.pl[2].ck)?0:2;breakPlat(b,pi);
    prompt((pi?'右':'左')+'邊的高台碎了！','中段血量 '+(3-g.lost)+'/3'+(g.lost===2?'——兩邊肩刺都斷了以後，最後一格打完中間的高台就塌':''),[255,200,120],2.4)}
  if(g.lost===2&&m.hp<=g.th[2]+1&&bothSp(b)&&!b.atk&&T>=b.stagU&&!M.grab&&!M.onSh&&!M.spr&&!M.hop){g.lost=3;startDrop(b)}}
function startDrop(b){const s=S0,T=s.t,P=s.P,M=b.M;if(M.onF)offFist(b);M.onSh=null;M.spr=null;M.hop=null;M.pf=null;s.tbE=0;P.h=0;P.vh=0;M.drop={t0:T,x:P.x};tbFallHurt(MDK.FALL);for(let i=0;i<3;i++)breakPlat(b,i);
  sub('','最後的地板塌了——掉下去了！',1.6);b.stat.scT.drop=T}
function stepDrop(b,dt){const s=S0,T=s.t,P=s.P,M=b.M,e=T-M.drop.t0;P.invU=Math.max(P.invU||0,T+0.5);P.x=M.drop.x;P.h=0;P.vh=0;s.tbE=0;b.pan=Math.max(0,b.pan-dt*400);
  M.fr=midFr(b,'idle',brFr());if(e>1.0&&!M.drop.fl){M.drop.fl=1;fx('flash',0,0,0.6)}
  if(e>=1.3){const m=b.m;b.M.drop=null;b.M.gone=1;m.x=640;m.y=YMIN;b.gy=YMIN;P.y=clamp(P.y,YMIN+30,YMAX-10);b.lay.rise=0;enterLow(b);b.lay.sinkT=T-LAY.RISE*2;b.lay.rise=0}}
// ---------- 畫 ----------
const MS=['#2E2A31','#48434B','#67616A','#8A848A','#ADA7A8','#CFC9C4'];
function drawMidBG(b,shy){const T=S0.t,M=b.M,big=im('tbhall_big');
  if(ok(big))X.drawImage(big,-OX,-OY+shy);
  const fr=M.fr||'tbM_idle_00',I=im(fr),m=b.m,flash=m.hurtT0!=null&&T-m.hurtT0<0.05,by=brDy(b);
  if(ok(I)){X.save();X.imageSmoothingEnabled=false;if(flash)X.filter='brightness(1.25)';dImg(X,I,MDC.OX,MDC.OY+shy+by);X.restore()}
  if(brGlow(b)&&(fr.indexOf('_idle')>0||fr.indexOf('_off')>0))brDraw('tbMg_'+fr.slice(4),MDC.OX,MDC.OY+shy+by,flash);
  midGlow(b,fr,shy+by);
  // 高台
  for(let i=0;i<3;i++)drawPlat(b,i,shy);
  // 前景層：飛拳／張手畫在高台前面（待機的浮拳留在後面）
  const e=MM()[fr];if(e&&e.o&&fr.indexOf('idle')<0&&fr.indexOf('_off')<0){const O=im('tbMo_'+fr.slice(4));if(ok(O)){X.save();X.imageSmoothingEnabled=false;if(flash)X.filter='brightness(1.25)';dImg(X,O,MDC.OX+e.o[0],MDC.OY+e.o[1]+shy+by);X.restore()}}}
// 腕口（包11 幀座標 (203,562)／(1320,562)）＋拳頭（待機兩隻；off 格少一隻；斜砸／張手看前景層）
function midGlow(b,fr,dy){const X0=MDC.OX,Y0=MDC.OY+dy,f=fr.slice(4),bob=[0,-3,-6,-3][brFr()]||0;
  glowDots(X0+203,Y0+562,46,9,1);glowDots(X0+1320,Y0+562,46,9,2);
  if(f.indexOf('idle')===0){glowDots(X0+261,Y0+880+bob,190,14,3);glowDots(X0+1311,Y0+881+bob,190,14,4)}
  else if(f.indexOf('offR')===0)glowDots(X0+261,Y0+880,190,14,3);else if(f.indexOf('offL')===0)glowDots(X0+1311,Y0+881,190,14,4);
  else{const e=MM()[fr];if(e&&e.o){const O=im('tbMo_'+f);if(ok(O))glowDots(X0+e.o[0]+O.width/2,Y0+e.o[1]+O.height/2,Math.max(O.width,O.height)*0.5,14,5)}}}
function stoneChunk(x,y,w,h){x=Math.round(x);y=Math.round(y);w=Math.round(w);h=Math.round(h);R0(x-1,y-1,w+2,h+2,OL);R0(x,y,w,h,MS[2]);R0(x,y,w,3,MS[4]);R0(x,y+3,w,2,MS[3]);R0(x,y,3,h,MS[3]);R0(x,y+h-3,w,3,MS[1]);R0(x+w-3,y,3,h,MS[1]);R0(x+2,y+1,Math.max(1,Math.round(w*0.4)),1,MS[5])}
// t2：中段高台重畫——石板頂面（每塊有斜面）＋黃銅包邊＋鐵板正面（鉚釘）＋一階一階的陰影
function drawPlat(b,i,shy){const T=S0.t,p=b.M.pl[i],[a,c]=MDC.PL[i],y0=MDC.Y0+shy,y1=MDC.Y1+shy,H=MDC.PD;
  if(p.st!=='ok'){const e=T-p.brT;if(e>1.6||!p.ch)return;for(const q of p.ch){const x=q.x+q.vx*e,y=q.y+q.vy*e+500*e*e+shy;stoneChunk(x,y,q.w,q.h)}return}
  // 正面：鐵板
  R0(a,y1,c-a,H,OL);
  const pw=Math.round((c-a)/5);
  for(let k=0;k<5;k++){const xa=a+k*pw+1,xb=(k===4?c:a+(k+1)*pw)-1,w=xb-xa;
    R0(xa,y1+12,w,H-14,MS[1]);R0(xa,y1+12,w,3,MS[2]);R0(xa,y1+12,2,H-14,MS[2]);R0(xa,y1+H-6,w,4,MS[0]);
    for(let r=0;r<2;r++)for(const xx of [xa+10,xb-10])rivet(xx,y1+26+r*42);
    R0(xa+16,y1+20,w-32,1,MS[2])}
  // 頂面和正面之間：黃銅包邊（厚 12）
  hBar(a,y1-2,c-a,13,CBR);for(let k=0;k<8;k++)rivet(a+20+k*Math.round((c-a-40)/7),y1+4);
  // 頂面：石板（列 30 高，錯縫），每塊左上亮、右下暗
  R0(a,y0-1,c-a,y1-y0,OL);const rows=4,rh=(y1-y0-2)/rows;
  for(let r=0;r<rows;r++){const y=Math.round(y0+r*rh),h=Math.round(y0+(r+1)*rh)-y,base=r<1?4:r<2?3:r<3?3:2,off=(r%2)?36:0;
    for(let k=-1;k*72<c-a+72;k++){let xa=a+off+k*72,xb=xa+72;xa=Math.max(a,xa);xb=Math.min(c,xb);if(xb-xa<4)continue;
      R0(xa,y,xb-xa,h,MS[base]);R0(xa,y,xb-xa,2,MS[Math.min(5,base+1)]);R0(xa,y,2,h,MS[Math.min(5,base+1)]);R0(xa,y+h-2,xb-xa,2,MS[Math.max(0,base-1)]);R0(xb-2,y,2,h,MS[Math.max(0,base-1)]);R0(xb-1,y,1,h,OL);R0(xa,y+h-1,xb-xa,1,OL);
      const hh=hash(i*131+r*17+k*7);if(hh%3===0)R0(xa+10+(hh>>4)%30,y+6,8,3,MS[Math.min(5,base+1)]);if(hh%5===1)R0(xa+20+(hh>>6)%24,y+h-8,6,3,MS[Math.max(0,base-1)])}}
  R0(a,y0-1,c-a,3,MS[5]);
  if(i>0){R0(a-1,y0-1,3,y1-y0+H+1,OL)}
  // 底下陰影：一階一階
  for(let k=0;k<4;k++){X.save();X.globalAlpha=0.24-k*0.05;R0(a+k*8,y1+H+k*4,c-a-k*16,4,OL);X.restore()}
  // 裂痕（拳砸過幾次）
  for(let k=0;k<p.ck*3;k++){const h=hash(i*97+k*31),x=a+20+(h%(c-a-40)),y=y0+8+((h>>7)%(y1-y0-16));let px=x,py=y;for(let j=0;j<5;j++){const nx=px+((hash(h+j)%15)-7),ny=py+5;R0(Math.min(px,nx),py,Math.abs(nx-px)+2,6,'#1A1016');px=nx;py=ny}}
  }
// 暫代拳頭（等包13）：包11 魔法機構元件的飛拳轉到要的方向（最近鄰、不模糊）；包13 回來後換成 GPT 重畫的格
const CF={F:{n:'tbM_cfistF',ox:204,oy:190,ax:45.5},B:{n:'tbM_cfistB',ox:218,oy:200,ax:130.5}};
// 包13 拳頭（使用者 1127 18:37 交、核可；512×512、錨點 (256,500)）：F13 是每格不透明範圍 [x,y,w,h]
const F13=()=>(D&&D.f13)||{};
function f13At(n,cx,cy,clipY){const I=im(n),bb=F13()[n];if(!ok(I)||!bb)return null;const ox=Math.round(cx-(bb[0]+bb[2]/2)),oy=Math.round(cy-(bb[1]+bb[3]/2));X.save();X.imageSmoothingEnabled=false;
  if(clipY!=null){X.beginPath();X.rect(-3000,-3000,8000,clipY+3000);X.clip()}dImg(X,I,ox,oy);X.restore();return [ox+bb[0],oy+bb[1],bb[2],bb[3]]}
// 回件 tbF_v_L_00 下半截被切掉（直線切邊 329px）→ 左拳往下掉暫用 tbF_v_L_02（已列入回件問題）
function vName(b,a,T){const s='tbF_v_'+a.sd+'_0',M=b.M;if(T<a.hitT)return s+'0';if(T<a.hitT+0.12)return s+'1';
  if(M.spr){const e=T-M.spr.t0;if(e<0.16)return s+'4';if(e<0.38)return s+'5'}return s+(Math.floor((T-a.hitT)*4)%2?'3':'2')}
function sName(a,T,up){const s='tbF_h_'+(a.dir>0?'R':'L');if(up>0)return s+'_03';if(T<a.hitT)return s+'_00';if(!a.stopT)return s+'_01';return s+(T<a.stopT+0.3?'_02':'_00')}
function drawFist(k,cx,cy,deg,clipY){const c=CF[k],I=im(c.n);if(!ok(I))return;X.save();X.imageSmoothingEnabled=false;if(clipY!=null){X.beginPath();X.rect(-3000,-3000,8000,clipY+3000);X.clip()}
  X.translate(Math.round(cx),Math.round(cy));X.rotate((deg-c.ax)*Math.PI/180);dImg(X,I,-c.ox,-c.oy);X.restore()}
function midEnts(ents,SX,shy){const s=S0,P=s.P,b=tbB(),M=b.M,T=s.t,E=s.tbE||0;if(!M)return;petDrop(ents);
  let pdy=0;if(M.pf){const e=T-M.pf.t0;pdy=Math.min(700,900*e*e)}if(M.drop){const e=T-M.drop.t0;pdy=Math.min(800,700*e*e)}
  for(const en of ents){const k=en[0];if(k===P.y||k===P.y-0.01||k===P.y+1){const f=en[1];en[1]=()=>{X.save();X.translate(0,pdy-E);if(M.pf)X.globalAlpha=0.7;try{f()}finally{X.restore()}}}}
  const a=b.atk;
  // 斜砸：紅框（整座高台被砸到的那一段）
  if(a&&(a.k==='m_slamF'||a.k==='m_slamB')&&T<a.hitT){const u=clamp((T-a.t0)/(a.hitT-a.t0),0,1),bl=Math.floor(T*(u>0.6?12:6))%2;
    ents.push([MDC.Y0-1,()=>{const x0=a.box[0],x1=a.box[1],y0=MDC.Y0+shy,y1=MDC.Y1+shy;X.save();X.globalAlpha=0.2+0.3*u;X.fillStyle='rgb(255,60,40)';X.fillRect(x0,y0,x1-x0,y1-y0);X.globalAlpha=1;X.strokeStyle='#1A1016';X.lineWidth=8;X.strokeRect(x0,y0,x1-x0,y1-y0);X.strokeStyle=bl?'rgb(255,240,200)':'rgb(255,70,50)';X.lineWidth=5;X.strokeRect(x0,y0,x1-x0,y1-y0);X.fillStyle='rgb(255,70,50)';X.fillRect(x0,y0-10,Math.round((x1-x0)*u),6);X.restore();T2('！',(x0+x1)/2,y0-40,44,[255,90,70],bl)}])}
  // 斜砸卡住：箭頭提示「跳上拳頭」
  const sd=stkOn(b);if(sd&&!b.parts[FT[sd].sh].br&&!M.onF&&!b.atk.capd){const x=sd==='F'?1160:110,y=MDC.BY-fistE(sd,x);
    ents.push([999,()=>{const I=im('tb_arrow_0'+(Math.floor(T*4)%2));if(ok(I)){X.save();X.imageSmoothingEnabled=false;X.drawImage(I,Math.round(x-24),Math.round(y-120+shy+Math.round(Math.sin(T*6)*8)));X.restore()}T2('跳上拳頭',x,y-134+shy,24,[255,236,150],Math.floor(T*4)%2)}])}
  // 直砸：影子預警 → 拳頭 → 卡住（拳底插進高台）→ 收回；踩上去＝彈簧（往下壓、光點）
  if(a&&a.k==='m_v'){const vf=vFist(a,T),k=a.sd==='R'?'F':'B',deg=90;
    if(T<a.hitT+0.05){const u=clamp((T-a.t0)/(a.hitT-a.t0),0,1),bl=Math.floor(T*(u>0.6?12:6))%2;
      ents.push([MDC.Y0-1,()=>{const cx=a.x,cy=MDC.BY+shy,rx=40+80*u,ry=14+26*u;X.save();X.globalAlpha=0.35+0.35*u;gFill(cx,cy,rx,ry);X.globalAlpha=1;gRing(cx,cy,120,40,bl?[255,240,200]:[255,70,50]);X.restore();T2('！',cx,cy-70,40,[255,90,70],bl)}])}
    if(vf){let push=0;if(M.spr){const e=T-M.spr.t0;push=e<0.16?12:e<0.3?-8:0}
      const stuck=T>=a.hitT,clipY=stuck?MDC.BY+28+shy:null;
      const n=vName(b,a,T),h2=(F13()['tbF_v_'+a.sd+'_02']||[0,0,0,370])[3],bot=vf.top+h2,bb=F13()[n]||[0,0,300,370];
      ents.push([MDC.BY,()=>{const r=f13At(n,vf.x,bot-bb[3]/2+shy,clipY);if(r){glowDots(r[0]+r[2]/2,r[1]+44,70,12,7);glowDots(r[0]+r[2]/2,r[1]+r[3]*0.55,Math.max(r[2],r[3])*0.55,14,8)}if(stuck&&T<a.stkU&&!b.parts[SHP[a.sd].k].br&&!M.spr)T2('踩上去！',vf.x,vf.top-24+shy,24,[154,216,250],Math.floor(T*4)%2)}])}}
  // 橫掃：高台邊緣紅帶＋箭頭 → 拳頭貼著高台邊掃過去，停在另一邊 → 往上收
  if(a&&a.k==='m_sweep'){const hx=swX(a,T),k=a.dir>0?'B':'F',deg=a.dir>0?0:180;
    if(T<a.hitT){const u=clamp((T-a.t0)/a.tele,0,1),bl=Math.floor(T*(u>0.6?12:6))%2;
      ents.push([MDC.Y0-1,()=>{X.save();X.globalAlpha=0.18+0.3*u;X.fillStyle='rgb(255,60,40)';X.fillRect(20,MDC.BY-30+shy,1240,60);X.restore();for(let i=0;i<5;i++){const x=a.dir>0?60+((T*500+i*250)%1160):1220-((T*500+i*250)%1160);T2(a.dir>0?'→':'←',x,MDC.BY+shy,30,[255,90,70],bl)}T2('跳！',a.dir>0?120:1160,MDC.BY-90+shy,36,[255,236,150],bl)}])}
    let up=0;if(a.stopT&&T>a.stopT+0.5){const u=clamp((T-a.stopT-0.5)/0.6,0,1);up=900*u*u}
    const sn=sName(a,T,up),sb=F13()[sn]||[0,0,400,240],cx=hx-a.dir*sb[2]/2,cy=MDC.BY+16-up;
    if(T>=a.hitT&&!a.stopT&&Math.random()<0.7)puff(hx-a.dir*U2(60,380),MDC.BY-U2(0,90),1,[154,216,250],10,0.3,3);
    ents.push([999,()=>{const r=f13At(sn,cx,cy+shy,null);if(r){glowDots(cx-a.dir*(r[2]/2-46),cy+shy,64,12,9);glowDots(cx,cy+shy,r[2]*0.55,14,10)}}])}
  // 張手：藍框
  if(a&&a.k==='m_grab'&&T<a.hitT){const u=clamp((T-a.t0)/(a.hitT-a.t0),0,1),bl=Math.floor(T*(u>0.6?12:6))%2;
    ents.push([MDC.Y0-1,()=>{const x0=a.box[0],x1=a.box[1],cx=(x0+x1)/2,cy=MDC.BY+shy,rx=(x1-x0)/2+10;X.save();X.globalAlpha=0.18+0.3*u;X.fillStyle='rgb(90,170,255)';X.beginPath();X.ellipse(cx,cy,rx*Math.max(0.3,u),44*Math.max(0.3,u),0,0,7);X.fill();X.globalAlpha=1;gRing(cx,cy,rx,48,bl?[236,248,255]:[79,162,232]);X.restore();T2('！',cx,cy-90,44,[120,190,255],bl)}])}
  // 肩膀上：剩下的時間
  if(M.onSh){const O=M.onSh,v=clamp((O.until-T)/(O.until-O.t0),0,1),x=P.x,y=P.y-E-170+shy;ents.push([999,()=>{X.save();R0(x-50,y,100,8,'#1A1016');R0(x-48,y+2,Math.round(96*v),4,'rgb(255,214,90)');X.restore()}])}
  // 被抓：連打條
  if(M.grab){const G=M.grab,u=G.n/MDK.ESC,v=clamp((T-G.t0)/MDK.HOLD,0,1);ents.push([999,()=>{const x=1154,y=MDC.BY-200+shy;X.save();R0(x-90,y,180,18,'#1A1016');R0(x-87,y+3,Math.round(174*u),12,'rgb(150,220,255)');R0(x-90,y+22,180,6,'#1A1016');R0(x-88,y+23,Math.round(176*(1-v)),4,'rgb(255,90,70)');X.restore();T2('連打攻擊鍵！',x,y-26,28,[255,236,150],Math.floor(T*8)%2)}])}}

// ---------- 中段：AUTO ----------
function aiMid(){const s=S0,P=s.P,b=tbB(),M=b.M,T=s.t;
  const quiet=()=>Object.assign(AI,{atk:0,skill:0,stab:0,sum:0,dodge:0,ult:0,jump:0,down:0});
  const arch=typeof isArcher==='function'&&isArcher();
  const hit=()=>{if(arch&&(!P.act||P.act.type==='as')){AI.atk=(Math.floor(T*60)%8)<1?1:0;AI.hold=0.04;AI.skill=0;AI.stab=(Math.floor(T*60)%40)<1?1:0}else if(!P.act){AI.atk=(Math.floor(T*60)%6)<2?1:0;AI.hold=0.03}};
  if(M.drop||M.pf||b.to||M.spr||M.hop){quiet();AI.mx=0;AI.my=0;return}
  if(M.grab){quiet();AI.mx=0;AI.my=0;AI.atk=(Math.floor(T*60)%6)<2?1:0;AI.hold=0.03;s.tbAI='mash';return}
  const a=b.atk;
  
  // 肩膀上：打肩刺
  if(M.onSh){quiet();AI.mx=0;AI.my=0;if(!P.act)P.face=Math.sign(640-P.x)||1;if(!b.parts[SHP[M.onSh.sd].k].br)hit();s.tbAI='shoulder';return}
  // 45° 拳頭上：跳起來打
  if(M.onF){quiet();AI.my=0;const f=FT[M.onF];AI.mx=P.x<f.xa+30?1:P.x>f.xb-30?-1:0;if(!P.act)P.face=Math.sign(640-P.x)||1;
    if(b.parts[f.sh].br||M.capT){AI.mx=M.onF==='F'?1:-1;s.tbAI='offfist';return}
    if(P.h<=0&&!P.act)AI.jump=1;else if(P.h>=30)hit();s.tbAI='fistjump';return}
  // 45° 卡住、肩刺還在 → 走到拳頭下、跳上去
  if(arch&&a&&a.stk&&!a.capd&&T<a.stkU-0.3&&(a.k==='m_slamF'||a.k==='m_slamB')){const k=FT[a.sd].sh;if(!b.parts[k].br){const sx=k==='shR'?SHP.R.x:SHP.L.x,tx=sx+(sx>640?-400:400);quiet();AI.my=Math.abs(P.y-MDC.BY)>20?Math.sign(MDC.BY-P.y):0;
    if(Math.abs(P.x-tx)>20){AI.mx=Math.sign(tx-P.x);s.tbAI='arcpos';return}AI.mx=0;if(!P.act)P.face=Math.sign(sx-P.x);hit();s.tbAI='arcshoot';return}}
  const sd=stkOn(b);if(sd&&!b.parts[FT[sd].sh].br&&T<a.stkU-0.6&&!a.capd){const tx=sd==='F'?1180:100;quiet();AI.my=Math.abs(P.y-MDC.BY)>20?Math.sign(MDC.BY-P.y):0;
    if(Math.abs(P.x-tx)>18){AI.mx=Math.sign(tx-P.x);s.tbAI='tofist';return}AI.mx=0;if(P.h<=0&&!P.act)AI.jump=1;s.tbAI='mantle';return}
  // 直砸：躲影子；卡住後走到拳頭下跳上去（彈簧）
  if(a&&a.k==='m_v'){
    if(T<a.hitT+0.05){if(Math.abs(P.x-a.x)<150){quiet();let tx=a.x+(P.x<a.x?-190:190);if(platAt(M,tx)<0)tx=a.x+(P.x<a.x?190:-190);AI.mx=Math.sign(tx-P.x);AI.my=0;s.tbAI='evade';return}}
    else if(a.stk&&!b.parts[SHP[a.sd].k].br&&T<a.stkU-0.35){quiet();AI.my=Math.abs(P.y-MDC.BY)>20?Math.sign(MDC.BY-P.y):0;if(Math.abs(P.x-a.x)>14){AI.mx=Math.sign(a.x-P.x);s.tbAI='tospring';return}AI.mx=0;if(P.h<=0&&!P.act)AI.jump=1;s.tbAI='spring';return}}
  // 橫掃：拳頭快到的時候跳
  if(a&&a.k==='m_sweep'&&T>=a.hitT-0.3&&!a.stopT){const hx=swX(a,T),d=(P.x-hx)*a.dir,t=T<a.hitT?(a.hitT-T)+d/MDK.SWV:d/MDK.SWV;quiet();AI.mx=0;AI.my=0;
    if(d>0&&t<=0.115&&P.h<=0)AI.jump=1;s.tbAI='swjump';return}
  // 躲：紅框／藍框
  if(a&&T<a.hitT+0.15&&a.box){const inside=P.x>=a.box[0]-50&&P.x<=a.box[1]+50;if(inside){quiet();let tx=640;
      const ti=platAt(M,tx);if(ti<0){const j=nearPlat(M,tx);tx=j>=0?(MDC.PL[j][0]+MDC.PL[j][1])/2:640}AI.mx=Math.sign(tx-P.x);AI.my=0;s.tbAI='evade';return}}
  // 站在活著的高台上（別走進缺口），打本體
  const i=platAt(M,P.x),pc=M.pl[1].st==='ok'?1:nearPlat(M,P.x),[x0,x1]=pc>=0?MDC.PL[pc]:[440,840],mg=60;
  AI.jump=0;AI.dodge=0;AI.down=0;
  if(P.x<x0+mg)AI.mx=1;else if(P.x>x1-mg)AI.mx=-1;else if(AI.mx&&(P.x+AI.mx*16<x0+mg||P.x+AI.mx*16>x1-mg))AI.mx=0;
  if(i<0)AI.mx=Math.sign((x0+x1)/2-P.x);
  if(Math.abs(P.y-MDC.BY)>30)AI.my=Math.sign(MDC.BY-P.y);else if(AI.my&&Math.abs(P.y-MDC.BY)>40)AI.my=0;
  if(P.y+AI.my*8<MDC.Y0+14||P.y+AI.my*8>MDC.Y1-14)AI.my=P.y<MDC.Y0+14?1:P.y>MDC.Y1-14?-1:0;
  if(!P.act&&AI.mx===0)P.face=b.m.x>=P.x?1:-1;
  if(arch&&(!P.act||P.act.type==='as')){AI.dodge=0;AI.ult=0}
  s.tbAI='hold'}
// =====================================================================
// 下段 v2（包12 暫代美術，1127）：王的腳。站姿 1536×1024 原尺寸不縮放，腳底幀 y=984 → 螢幕 y=530
//   重踏：影子預警 → 前腳踩下、陷進地裡卡 2 秒（前腳踝露出可打）＋地面震波（跳起來躲）
//   左右踏步：後腳、前腳輪流踏 → 每一步一圈震波（跳）；後腳踏完站穩 1.6 秒（後腳踝露出）
//   邊緣踢：前腳往右邊踢一整排（紅帶預警 → 跳起來躲、或待在左邊）
//   天降拳：舉拳 → 兩隻拳從天上砸下（影子預警）→ 裂地
//   兩邊腳踝都打斷 → 跪下（kneel）→ 鏡頭往上移，金徽露出 → 在地面打金徽
//   金徽碎 → 踉蹌 → 核心往下降（corelow）→ 最後・核心（包6／512 圖）
//   拳頭和手腕之間不畫線（t1372u）：腕口／拳腕畫魔法光點，跟呼吸一起亮暗
// =====================================================================
const LDC={OX:-128,OY:-454,FY:530,KPAN:140};
// 腳（幀座標）：前腳 x 836–1057、後腳 501–722；腳踝高度 y≈900
const LFT={F:{x0:836,x1:1057,ax:950,ay:905,lx:871,lx1:1092},B:{x0:501,x1:722,ax:612,ay:905,lx:470,lx1:704}};
const LDK={STK:2.0,BSTK:1.6,WAVE:820,WAVEH:42,KICKH:70,ANK:110000,CD:[1.2,1.8],SKYT:1.0,STL:220,STR:60,KV:2600,KX0:700,SKR:125,RT:[0.3,0.75],KJ:[-0.14,0.1]};
const LM=()=>(D&&D.low&&D.low.fr)||{};
const lsx=x=>x+LDC.OX,lsy=y=>y+LDC.OY;   // 幀 → 螢幕
// rec21 自動產生：下段空拳裁塊偏移（build_low_offarm.py）。勿手改。
const LOFF={
  'tbL_idle_00':{L:{x:1122,y:601,cut:'tbL_cut_idle_00_L'},R:{x:198,y:622,cut:'tbL_cut_idle_00_R',fix:'tbL_fix_idle_00_R',fx:440,fy:633}},
  'tbL_idle_01':{L:{x:1139,y:587,cut:'tbL_cut_idle_01_L'},R:{x:201,y:579,cut:'tbL_cut_idle_01_R',fix:'tbL_fix_idle_01_R',fx:441,fy:621}},
  'tbL_idle_02':{L:{x:1155,y:576,cut:'tbL_cut_idle_02_L'},R:{x:193,y:579,cut:'tbL_cut_idle_02_R',fix:'tbL_fix_idle_02_R',fx:440,fy:625}},
  'tbL_idle_03':{L:{x:1143,y:595,cut:'tbL_cut_idle_03_L'},R:{x:200,y:624,cut:'tbL_cut_idle_03_R',fix:'tbL_fix_idle_03_R',fx:440,fy:632}},
  'tbL_fistcall_00':{L:{x:1109,y:601,cut:'tbL_cut_fistcall_00_L'},R:{x:198,y:622,cut:'tbL_cut_fistcall_00_R',fix:'tbL_fix_fistcall_00_R',fx:440,fy:629}},
  'tbL_fistcall_01':{R:{x:201,y:579,cut:'tbL_cut_fistcall_01_R',fix:'tbL_fix_fistcall_01_R',fx:441,fy:621},L:{x:1110,y:388,cut:'tbL_cut_fistcall_01_L'}},
  'tbL_fistcall_02':{R:{x:193,y:579,cut:'tbL_cut_fistcall_02_R',fix:'tbL_fix_fistcall_02_R',fx:440,fy:625}},
  'tbL_fistcall_03':{R:{x:200,y:624,cut:'tbL_cut_fistcall_03_R',fix:'tbL_fix_fistcall_03_R',fx:440,fy:632}},
  'tbL_fistcall_04':{R:{x:198,y:622,cut:'tbL_cut_fistcall_04_R',fix:'tbL_fix_fistcall_04_R',fx:440,fy:629}},
  'tbL_fistcall_05':{L:{x:1109,y:432,cut:'tbL_cut_fistcall_05_L'},R:{x:201,y:579,cut:'tbL_cut_fistcall_05_R',fix:'tbL_fix_fistcall_05_R',fx:441,fy:621}},
  'tbL_kneel_00':{L:{x:1122,y:601,cut:'tbL_cut_kneel_00_L'},R:{x:198,y:622,cut:'tbL_cut_kneel_00_R',fix:'tbL_fix_kneel_00_R',fx:422,fy:627}},
  'tbL_kneel_01':{L:{x:1139,y:611,cut:'tbL_cut_kneel_01_L'},R:{x:201,y:645,cut:'tbL_cut_kneel_01_R',fix:'tbL_fix_kneel_01_R',fx:417,fy:647}},
  'tbL_kneel_02':{L:{x:1155,y:632,cut:'tbL_cut_kneel_02_L'},R:{x:193,y:684,cut:'tbL_cut_kneel_02_R',fix:'tbL_fix_kneel_02_R',fx:423,fy:687}},
  'tbL_kneel_03':{L:{x:1143,y:697,cut:'tbL_cut_kneel_03_L'},R:{x:200,y:742,cut:'tbL_cut_kneel_03_R',fix:'tbL_fix_kneel_03_R',fx:450,fy:749}},
  'tbL_kneel_04':{L:{x:1122,y:705,cut:'tbL_cut_kneel_04_L'},R:{x:198,y:742,cut:'tbL_cut_kneel_04_R',fix:'tbL_fix_kneel_04_R',fx:450,fy:749}},
  'tbL_kneel_05':{L:{x:1139,y:690,cut:'tbL_cut_kneel_05_L'},R:{x:201,y:731,cut:'tbL_cut_kneel_05_R',fix:'tbL_fix_kneel_05_R',fx:453,fy:738}},
  'tbL_kneel_b_03':{L:{x:1143,y:697,cut:'tbL_cut_kneel_b_03_L'},R:{x:200,y:742,cut:'tbL_cut_kneel_b_03_R',fix:'tbL_fix_kneel_b_03_R',fx:450,fy:749}},
  'tbL_kneel_b_04':{L:{x:1122,y:705,cut:'tbL_cut_kneel_b_04_L'},R:{x:198,y:742,cut:'tbL_cut_kneel_b_04_R',fix:'tbL_fix_kneel_b_04_R',fx:450,fy:749}},
  'tbL_kneel_b_05':{L:{x:1139,y:690,cut:'tbL_cut_kneel_b_05_L'},R:{x:201,y:731,cut:'tbL_cut_kneel_b_05_R',fix:'tbL_fix_kneel_b_05_R',fx:453,fy:738}},
};
// t2：重新對位的拳頭切除遮罩（修法拳滅敵殘拳破圖）
(function(){const N={"tbL_idle_00":{"R":["tbL_cut2_idle_00_R",197,621],"L":["tbL_cut2_idle_00_L",1086,600]},"tbL_idle_01":{"R":["tbL_cut2_idle_01_R",200,611],"L":["tbL_cut2_idle_01_L",1086,586]},"tbL_idle_02":{"R":["tbL_cut2_idle_02_R",192,617],"L":["tbL_cut2_idle_02_L",1086,575]},"tbL_idle_03":{"R":["tbL_cut2_idle_03_R",199,623],"L":["tbL_cut2_idle_03_L",1086,594]},"tbL_fistcall_00":{"R":["tbL_cut2_fistcall_00_R",197,621],"L":["tbL_cut2_fistcall_00_L",1086,600]},"tbL_fistcall_01":{"R":["tbL_cut2_fistcall_01_R",200,611],"L":["tbL_cut2_fistcall_01_L",1086,301]},"tbL_fistcall_02":{"R":["tbL_cut2_fistcall_02_R",192,617]},"tbL_fistcall_03":{"R":["tbL_cut2_fistcall_03_R",199,623]},"tbL_fistcall_04":{"R":["tbL_cut2_fistcall_04_R",197,621]},"tbL_fistcall_05":{"R":["tbL_cut2_fistcall_05_R",200,611],"L":["tbL_cut2_fistcall_05_L",1086,431]},"tbL_kneel_00":{"R":["tbL_cut2_kneel_00_R",197,621],"L":["tbL_cut2_kneel_00_L",1086,600]},"tbL_kneel_01":{"R":["tbL_cut2_kneel_01_R",200,639],"L":["tbL_cut2_kneel_01_L",1086,610]},"tbL_kneel_02":{"R":["tbL_cut2_kneel_02_R",192,683],"L":["tbL_cut2_kneel_02_L",1086,631]},"tbL_kneel_03":{"R":["tbL_cut2_kneel_03_R",199,741],"L":["tbL_cut2_kneel_03_L",1142,696]},"tbL_kneel_04":{"R":["tbL_cut2_kneel_04_R",197,741],"L":["tbL_cut2_kneel_04_L",1121,704]},"tbL_kneel_05":{"R":["tbL_cut2_kneel_05_R",200,730],"L":["tbL_cut2_kneel_05_L",1138,689]},"tbL_kneel_b_03":{"R":["tbL_cut2_kneel_b_03_R",199,741],"L":["tbL_cut2_kneel_b_03_L",1142,696]},"tbL_kneel_b_04":{"R":["tbL_cut2_kneel_b_04_R",197,741],"L":["tbL_cut2_kneel_b_04_L",1121,704]},"tbL_kneel_b_05":{"R":["tbL_cut2_kneel_b_05_R",200,730],"L":["tbL_cut2_kneel_b_05_L",1138,689]}};for(const fr in N)for(const sd in N[fr]){const o=LOFF[fr]&&LOFF[fr][sd];if(!o)continue;const v=N[fr][sd];o.cut=v[0];o.x=v[1];o.y=v[2]}})();
const lowFr=(a,i)=>'tbL_'+a+'_0'+i;
function enterLow(b){if(typeof preloadLowArt==='function')preloadLowArt();const s=S0,T=s.t,P=s.P,m=b.m;b.sc='low';b.ph=3;b.phT=T;b.q=[];b.atk=null;b.nextAtk=T+2.4;b.lift=0;b.pan=0;
  if(s.tbE>0){P.h=Math.max(P.h,0)+s.tbE;s.tbE=0;s.tbSf=null}
  b.lay.rise=0;b.lay.riseT=null;b.lay.cages.forEach(c=>c.st='off');b.stormed[3]=1;
  const k=(DF().hp||1)*K9.HPK,A=Math.round(LDK.ANK*k);
  b.L={ank:{F:{hp:A,max:A,br:0},B:{hp:A,max:A,br:0}},q:['l_stomp','l_step','l_kick','l_fist'],last:null,fr:lowFr('idle',0),waves:[],sky:[],ret:[],cracks:[],kn:null,cl:null,seen:{},lowH0:m.hp};
  m.x=640;m.y=YMIN;b.gy=YMIN;P.y=clamp(P.y,YMIN+20,YMAX-10);P.h=0;P.vh=0;P.invU=T+1.2;
  shake(18,0.9);sfx('crit',0.7);fx('flash',0,0,0.5);for(let i=0;i<8;i++)fx('crack',120+i*150,U2(YMIN,YMAX),1.6,{sc:1.1,t0:T+i*0.05});for(let i=0;i<10;i++)fx('dust',U2(80,1200),U2(YMIN,YMAX),1.4,{t0:T+i*0.06});
  prompt('掉到底了！下段：腳','它重踏時腳會卡進地裡——去打腳踝！震波和踢腿要跳起來躲',[255,226,150],3.6);b.stat.scT.low=T}
// 打得到什麼：腳踝（卡住時）、跪下後的金徽
const ankOpen=(b,sd)=>{const a=b.atk;return a&&a.open===sd&&S0.t>=a.oT0&&S0.t<a.oT1&&!b.L.ank[sd].br};
function lowAnk(b){const L=b.L,P=S0.P;if(!L||L.kn||L.cl)return null;
  for(const sd of ['F','B']){if(!ankOpen(b,sd))continue;const f=LFT[sd],x=lsx(f.ax);if(Math.abs(P.x-x)<150&&PA()<120&&P.y<=YMIN+80)return sd}return null}
function lowPart(b){const L=b.L,P=S0.P;if(!L||!L.kn||L.kn.st!=='ready'||b.parts.chest.br)return null;
  const st=orbSt(b);if(!st||st.air)return null;return Math.abs(P.x-st.x)<ORB.R&&PA()<140?'chest':null}
function lowKey(b,k){if(k==='chest'){const st=b.L&&b.L.kn&&orbSt(b);return st?[st.x,st.y-70]:[lsx(810),lsy(390)]}return [640,300]}
// 腳踝受傷（settle 會呼叫）
function lowHitAnk(b,d){const sd=lowAnk(b);if(!sd)return;const A=b.L.ank[sd];A.hp-=d;b.stat.part['ank'+sd]=(b.stat.part['ank'+sd]||0)+d;
  if(A.hp<=0&&!A.br){A.br=1;A.hp=0;const x=lsx(LFT[sd].ax),y=lsy(LFT[sd].ay);shake(14,0.5);sfx('crit',0.7);S0.hitstop=Math.max(S0.hitstop,0.12);
    for(let i=0;i<9;i++)fx('chip',x+U2(-20,20),y+U2(-14,14),U2(0.8,1.3),{i:i%6,vx:U2(-260,260),vy:-U2(160,420),gy:YMIN+U2(0,40)});fx('burst',x,y,0.5,{sc:0.6});
    card('部位破壞！',(sd==='F'?'前':'後')+'腳踝',1.8);b.stat.breaks.push(['ank'+sd,+(S0.t-b.stat.st).toFixed(1)]);
    if(b.atk){b.atk.oT1=S0.t}
    if(b.L.ank.F.br&&b.L.ank.B.br)startKneel(b);else sub('',(sd==='F'?'前':'後')+'腳踝斷了！再打另一隻——'+(sd==='F'?'等它踏步站穩時打後腳踝':'等它重踏卡住時打前腳踝'),2.4)}}
// t2：魔王戰專屬配樂（m_tabar＝Matthew Pablo《Colossal Boss Battle Theme》Loop，CC-BY 3.0）——AC 建好後載入；載不到就退回 m_b4
(function tbMus(k){try{if(typeof AC!=='undefined'&&AC&&typeof loadMus==='function'){loadMus('m_tabar').then(()=>{try{if(!MUS.m_tabar){MUSIC[ST]='m_b4';if(CURM==='m_tabar'){CURM=null;m2Music('m_b4')}return}if(CURM==='m_tabar'&&!MG.m_tabar)musPlay('m_tabar',BGMV,0.8,true)}catch(e){}});return}}catch(e){}if(k<120)setTimeout(()=>tbMus(k+1),1000)})(0);
// t2：跪下後掉下一顆金色機械球（tb_orb_00，參考圖轉像素）——落地後在球旁邊打
const ORB={X:810,Y0:390,GY:-34,T0:0.35,T1:1.15,R:150};
function orbSt(b){const L=b.L;if(!L||!L.kn)return null;const o=L.orb||(L.orb={t0:L.kn.t0});const e=S0.t-o.t0,x=lsx(ORB.X),y0=lsy(ORB.Y0),gy=YMIN+ORB.GY;
  if(e<ORB.T0)return {x,y:y0,air:1,u:0,o};const u=clamp((e-ORB.T0)/(ORB.T1-ORB.T0),0,1);
  if(u<1)return {x,y:y0+(gy-y0)*u*u,air:1,u,o};if(!o.land){o.land=1;shake(10,0.35);sfx('slam',0.5);sfx('clank',0.4);for(let i=0;i<4;i++)fx('dust',x+U2(-80,80),gy+6,1.0,{t0:S0.t+i*0.05})}
  const bb=e-ORB.T1<0.35?Math.abs(Math.sin((e-ORB.T1)/0.35*Math.PI))*18*(1-(e-ORB.T1)/0.35):0;return {x,y:gy-bb,air:0,u:1,o}}
function drawOrb(b,shy){const st=orbSt(b);if(!st)return;const I=im('tb_orb_00'),T=S0.t,m=b.m,hit=m.hurtT0!=null&&T-m.hurtT0<0.08;
  if(b.parts.chest.br){const o=st.o;if(!o.brT){o.brT=T;for(let i=0;i<14;i++)puff(st.x+U2(-40,40),st.y-50+U2(-30,30),3,i%3?[255,206,90]:[255,244,190],22,0.6,4);fx('burst',st.x,st.y-50,0.6,{sc:0.9})}return}
  const gy=YMIN+ORB.GY+shy;X.save();X.globalAlpha=0.35*(0.4+0.6*st.u);gFill(st.x,gy+4,84*(0.5+0.5*st.u),20*(0.5+0.5*st.u));X.restore();
  if(!ok(I))return;const w=I.width,h=I.height,jx=hit?Math.round(U2(-3,3)):0,x=Math.round(st.x-w/2+jx),y=Math.round(st.y-h+shy+(st.air?0:Math.round(Math.sin(T*3)*2)));
  X.save();X.imageSmoothingEnabled=false;X.drawImage(I,x,y);
  if(hit){X.globalCompositeOperation='lighter';X.globalAlpha=0.55;X.drawImage(I,x,y)}X.restore();
  if(!st.air&&Math.floor(T*5)%7===0)puff(st.x+U2(-50,50),st.y-h*0.6+shy+U2(-20,20),1,[255,236,150],8,0.3,2)}
function startKneel(b){const T=S0.t,L=b.L;b.atk=null;L.sky=[];L.waves=[];L.kn={t0:T,st:'down'};b.nextAtk=T+4.0;shake(20,0.9);sfx('slam',0.8);
  for(let i=0;i<8;i++)fx('dust',U2(300,1100),YMIN+U2(0,60),1.4,{t0:T+0.6+i*0.05});prompt('它跪下了！','金色機械球掉下來了——破壞它！',[255,214,90],3.0);b.stat.scT.kneel=T}
// ---------- 每格 ----------
function stepLow(b,dt){const s=S0,T=s.t,P=s.P,m=b.m,L=b.L;
  m.state='walk';m.h=0;m.vh=0;m.vx=0;m.stun=0;m.moving=false;
  brStep(b,dt,!b.atk&&!(T<b.stagU)&&!L.cl);
  if(b.to){L.fr=L.kn?lowFr('kneel',4+(brFr()>>1)):lowFr('idle',brFr());stepTO(b);return}
  if(T>=b.tl&&!P.dead){timeOut(b);return}
  // 王的打擊點：腳踝露出時在腳踝、跪下時在金徽，不然在玩家面前（面向的那邊）
  const osd=['F','B'].find(k=>ankOpen(b,k)),arch=typeof isArcher==='function'&&isArcher();let tx=osd?lsx(LFT[osd].ax):L.kn?lsx(810):null;
  if(tx==null){const sg=P.face||1;tx=P.x+sg*(arch?300:90)}else if(arch){tx=tx-Math.sign(tx-P.x||1)*0;}
  m.x=clamp(tx,40,WWD-40);m.face=m.x>=P.x?-1:1;b.gy=P.y;m.y=P.y;
  // 跪下時鏡頭往上（金徽看得到），玩家不能走到太前面（不然出畫面）
  const pt=L.kn?LDC.KPAN:0;b.pan+=clamp(pt-b.pan,-dt*160,dt*160);if(L.kn)P.y=Math.min(P.y,YMIN+40);
  stepWaves(b,dt);stepSky(b,dt);
  if(L.cl){stepCoreLow(b);return}
  if(L.kn&&L.kn.st==='down'){const e=T-L.kn.t0;L.fr=lowFr('kneel',Math.min(3,Math.floor(e/0.3)));if(e>=1.3){L.kn.st='ready'}return}
  if(b.parts.chest.br&&!L.cl){L.cl={t0:b.stagT0||T};}
  if(T<b.stagU){const e=T-b.stagT0;L.fr=L.kn?(b.parts.chest.br?'tbL_stagger_b_0'+Math.min(3,Math.floor(e*3.4)):'tbL_hurt_b_0'+Math.min(1,Math.floor(e*6))):'tbL_hurt_0'+Math.min(1,Math.floor(e*6));return}
  const a=b.atk;
  if(a&&a.k&&a.k.startsWith('l_')){stepLowAtk(b,a,dt);if(T>=a.end){b.atk=null;b.nextAtk=T+U2(LDK.CD[0],LDK.CD[1])*(DF().cd||1)}}
  else if(a){b.atk=null}
  else if(T>=b.nextAtk&&!P.dead)startLow(b,chooseLow(b));
  if(!b.atk){const hu=m.hurtT0!=null&&T-m.hurtT0<0.18;
    L.fr=L.kn?(hu?(b.parts.chest.br?'tbL_hurt_b_00':lowFr('kneel',5)):(b.parts.chest.br?'tbL_kneel_b_0'+(4+(brFr()>>1)):lowFr('kneel',4+(brFr()>>1)))):lowFr('idle',brFr())}}
function chooseLow(b){const L=b.L;if(L.kn)return 'l_fist';
  while(L.q.length){const k=L.q.shift();return k}
  const W=[['l_stomp',L.ank.F.br?0.6:1.8],['l_step',L.ank.B.br?0.6:1.6],['l_kick',1.0],['l_fist',0.9]].filter(x=>x[0]!==L.last);
  let r=Math.random()*W.reduce((q,x)=>q+x[1],0);for(const [k,w] of W){if((r-=w)<0)return k}return W[0][0]}
function startLow(b,k){const s=S0,T=s.t,L=b.L,P=s.P,tm=DF().tele||1;L.last=k;
  if(k==='l_stomp'){const tt=teleT(1.2),stk=LDK.STK*tm;b.atk={k,t0:T,rt:U2(LDK.RT[0],LDK.RT[1]),tele:tt,hitT:T+0.3+tt,open:'F',oT0:T+0.3+tt+0.1,oT1:T+0.3+tt+0.1+stk,end:T+0.3+tt+0.1+stk+0.45,done:0};
    if(!L.seen.st){L.seen.st=1;prompt('震地巨蹄！','影子底下會被踩——離開影子、跳過震波；腳卡住時去打前腳踝！',[255,120,90],3.0)}else sub('','震地巨蹄——離開影子！',1.2)}
  if(k==='l_step'){const tt=teleT(0.7),bs=LDK.BSTK*tm;const h1=T+0.25+tt;b.atk={k,t0:T,tele:tt,h1,open:'B',oT0:h1+0.1,oT1:h1+0.1+bs,h2:h1+0.1+bs+0.55,end:h1+0.1+bs+0.55+0.5,d1:0,d2:0};
    if(!L.seen.sp){L.seen.sp=1;prompt('裂地進軍！','每一步都有震波——跳起來躲；後腳踏完站穩時去打後腳踝！',[255,170,90],3.0)}else sub('','裂地進軍——注意震波！',1.2)}
  if(k==='l_kick'){const tt=teleT(1.0);b.atk={k,t0:T,tele:tt,hitT:T+0.35+tt,hitU:T+0.35+tt+0.4,end:T+0.35+tt+0.4+0.8,done:0,x0:lsx(LDK.KX0),x1:1280,jit:U2(LDK.KJ[0],LDK.KJ[1])};
    if(!L.seen.kk){L.seen.kk=1;prompt('巨人煞車！','紅帶裡會被踢——跳起來躲，或站到左邊',[255,120,90],2.8)}else sub('','它要往右邊踢——跳！',1.2)}
  if(k==='l_fist'){const tt=teleT(LDK.SKYT),n=L.kn?3:2;b.atk={k,t0:T,tele:tt,up:0.9,end:T+0.9+tt+1.0,done:0};
    // rec21：sd 是王自己的左右（王面朝玩家，右手＝畫面左＝tbF_v_R，左手＝畫面右＝tbF_v_L）。雙落時左槽一定是右手、右槽一定是左手。
    let h=L.skyH||'R';
    const mk=(x,delay,sd)=>({x,y:clamp(P.y+U2(-30,30),YMIN,YMAX),t0:T+0.9+delay,hitT:T+0.9+tt+delay,done:0,sd,rt:U2(LDK.RT[0],LDK.RT[1])});
    const nxt=s=>s==='L'?'R':'L';
    const dbl=Math.random()<0.32;
    if(dbl&&n>=2){const gap=U2(300,420),mid=clamp(P.x,80+gap/2,1200-gap/2);
      L.sky.push(mk(mid-gap/2,0,'R'));
      L.sky.push(mk(mid+gap/2,0,'L'));
      h=nxt(h);
      for(let i=2;i<n;i++){const x=clamp(P.x+(i%2?1:-1)*U2(240,420),80,1200);L.sky.push(mk(x,0.22,x<640?'R':'L'))}}
    else{const xs=[clamp(P.x,80,1200)];for(let i=1;i<n;i++)xs.push(clamp(P.x+(i%2?1:-1)*U2(240,420),80,1200));
      xs.forEach((x,i)=>{L.sky.push(mk(x,i*0.18,h));h=nxt(h)})}
    L.skyH=h;
    if(!L.seen.sk){L.seen.sk=1;prompt('法拳滅敵！','左右拳都會從天上砸下來——離開影子！',[150,210,255],2.6)}else sub('','法拳滅敵——離開影子！',1.2)}}
function wave(b,sd){const f=LFT[sd];b.L.waves.push({x:lsx((f.lx+f.lx1)/2),t0:S0.t,hit:0,gy:clamp(S0.P.y,YMIN,YMAX)});shake(12,0.4);sfx('slam',0.7);fx('crack',lsx((f.lx+f.lx1)/2),YMIN+20,1.4,{sc:1.1});for(let i=0;i<5;i++)fx('dust',lsx(U2(f.lx,f.lx1)),YMIN+U2(0,30),1.2,{t0:S0.t+i*0.05})}
function stepLowAtk(b,a,dt){const s=S0,T=s.t,P=s.P,L=b.L,D0=BD();
  if(a.k==='l_stomp'){const e=T-a.t0;
    if(T<a.t0+0.3)L.fr=lowFr('stomp',e<0.15?0:1);else if(T<a.hitT-0.15)L.fr=lowFr('stomp',2);else if(T<a.hitT)L.fr=lowFr('stomp',3);
    else{if(!a.done){a.done=1;wave(b,'F');footFX(b,'F');const f=LFT.F;if(!P.dead&&P.x>lsx(f.lx)-LDK.STL&&P.x<lsx(f.lx1)+LDK.STR&&P.y<=YMIN+90&&T>=(P.invU||0)){SRC='tb:stomp';hurtP(Math.round(D0*1.2),P.x,P.y-60);SRC=null;b.stat.stHit=(b.stat.stHit||0)+1}
        if(!L.ank.F.br)sub('','前腳卡進地裡了——打前腳踝！',1.8)}
      L.fr=T<a.hitT+0.12?lowFr('stomp',4):T<a.oT1?lowFr('stomp',5+(Math.floor((T-a.hitT)*3)%2)):lowFr('stomp',7)}}
  if(a.k==='l_step'){
    if(T<a.t0+0.25)L.fr=lowFr('step',0);else if(T<a.h1)L.fr=lowFr('step',1);
    else if(T<a.oT1){if(!a.d1){a.d1=1;wave(b,'B');footFX(b,'B');if(!L.ank.B.br)sub('','後腳站穩了——打後腳踝！',1.6)}L.fr=lowFr('step',T<a.h1+0.15?2:3)}
    else if(T<a.h2)L.fr=lowFr('step',4);
    else{if(!a.d2){a.d2=1;wave(b,'F');footFX(b,'F')}L.fr=lowFr('step',T<a.h2+0.15?5:T<a.h2+0.35?6:7)}}
  if(a.k==='l_kick'){
    if(T<a.t0+0.35)L.fr=lowFr('kick',0);else if(T<a.hitT)L.fr=lowFr('kick',1);
    else if(T<a.hitU){L.fr=lowFr('kick',T<a.hitT+0.15?2:3);if(!a.sfx){a.sfx=1;sfx('slam',0.6);shake(10,0.4);for(let i=0;i<6;i++)fx('dust',lsx(LFT.F.x1)+i*80,YMIN+U2(0,40),1.0,{t0:S0.t+i*0.04})}
      if(!a.done&&!P.dead&&P.x>=lsx(LFT.F.x0)-10&&P.x<=kickFront(a,T)+10&&PA()<LDK.KICKH&&T>=(P.invU||0)){a.done=1;SRC='tb:kick';hurtP(Math.round(D0*1.0),P.x,P.y-60);SRC=null;P.vx=(P.vx||0)+620;shake(14,0.35);fx('burst',P.x,P.y-60,0.4,{sc:0.5});b.stat.kHit=(b.stat.kHit||0)+1}}
    else{L.fr=lowFr('kick',T<a.hitU+0.3?4:5);if(!a.cnt){a.cnt=1;if(!a.done)b.stat.kDodge=(b.stat.kDodge||0)+1}}}
  if(a.k==='l_fist'){const e=T-a.t0;
    if(L.kn){L.fr=b.parts.chest.br?'tbL_kneel_b_0'+(4+(brFr()>>1)):lowFr('kneel',4+(brFr()>>1))}
    else{const g=skyGone(b);L.fr=g.L?lowFr('fistcall',Math.min(5,Math.floor(e/0.18))):lowFr('idle',brFr())}}}
function stepWaves(b,dt){const s=S0,T=s.t,P=s.P,L=b.L;
  L.waves=L.waves.filter(w=>{const r=(T-w.t0)*LDK.WAVE;if(r>1400)return false;
    if(!w.hit&&!P.dead&&Math.abs(Math.abs(P.x-w.x)-r)<30&&PA()<LDK.WAVEH&&T>=(P.invU||0)&&!L.kn){w.hit=1;SRC='tb:wave';hurtP(Math.round(BD()*0.6),P.x,P.y-60);SRC=null;b.stat.wHit=(b.stat.wHit||0)+1}
    if(!w.cnt&&r>Math.abs(P.x-w.x)+40){w.cnt=1;if(!w.hit)b.stat.wDodge=(b.stat.wDodge||0)+1}
    return true})}
function stepSky(b,dt){const s=S0,T=s.t,P=s.P,L=b.L;
  L.sky=L.sky.filter(f=>{if(T>=f.hitT&&!f.done){f.done=1;shake(14,0.45);sfx('slam',0.7);L.cracks.push({x:f.x,y:f.y,t0:T});for(let i=0;i<5;i++)fx('dust',f.x+U2(-90,90),f.y+U2(-20,20),1.2,{t0:T+i*0.05});
      if(!P.dead&&Math.hypot(P.x-f.x,(P.y-f.y)*1.6)<LDK.SKR&&T>=(P.invU||0)){SRC='tb:sky';hurtP(Math.round(BD()*1.0),P.x,P.y-60);SRC=null;b.stat.skHit=(b.stat.skHit||0)+1}}
    if(T>=f.hitT+0.7){(L.ret||(L.ret=[])).push({sd:f.sd||'R',t0:T,until:T+0.5});return false}return true});
  L.ret=(L.ret||[]).filter(r=>T<r.until);L.cracks=L.cracks.filter(c=>T-c.t0<3.0)}
function skyGone(b){const g={R:0,L:0};for(const f of (b.L&&b.L.sky)||[])g[f.sd||'R']=1;return g}
function reformDots(x,y,u){const k=1-Math.max(0,Math.min(1,u));glowDots(x,y,24+50*k,8+Math.round(14*k),70+Math.round(u*9))}
let _loffCV=null;
function lowOffBody(I,fr,gone,noRig){
  if(!_loffCV){_loffCV=document.createElement('canvas');_loffCV.width=1536;_loffCV.height=1024}
  const c=_loffCV,x=c.getContext('2d');x.imageSmoothingEnabled=false;x.clearRect(0,0,1536,1024);
  x.globalCompositeOperation='source-over';dImg(x,I,0,0);
  const rec=typeof LOFF!=='undefined'&&LOFF[fr];
  if(rec){for(const sd of ['R','L']){if(!gone[sd]||!rec[sd])continue;const o=rec[sd],cut=im(o.cut);
    if(ok(cut)){x.save();x.globalCompositeOperation='destination-out';x.drawImage(cut,o.x,o.y);x.restore()}
    if(o.fix){const F=im(o.fix);if(ok(F)){x.globalCompositeOperation='source-over';x.drawImage(F,o.fx,o.fy)}}}}
  if(!window.__tbOldLegs&&!noRig){const recC=(LRG.cuts&&LRG.cuts[fr])||LRG.cut,C=im(recC.n);
    if(ok(C)){x.save();x.globalCompositeOperation='destination-out';x.drawImage(C,recC.x,recC.y);x.restore()}
    const S=im(LRG.seam.n);if(ok(S)){x.globalCompositeOperation='source-over';x.drawImage(S,LRG.seam.x,LRG.seam.y)}}
  x.globalCompositeOperation='source-over';return c}
const LRG={ground:984,hipX:781,gap:5,hipLift:0,
  hip:{n:'tbLp_hip',x:637,y:547,w:289,h:192},
  cut:{n:'tbLp_cutlegs',x:499,y:536},
  seam:{n:'tbLp_seamfix',x:514,y:536},
  sock:{B:687,F:875},
  B:{ax:612,parts:[
    {n:'tbLp_L_foot',x:457,y:852,w:267,h:132,lean:0},
    {n:'tbLp_L_low',x:576,y:800,w:157,h:97,lean:0.45},
    {n:'tbLp_L_mid',x:592,y:750,w:170,h:125,lean:0.72},
    {n:'tbLp_L_top',x:594,y:688,w:213,h:131,lean:1.0},
    {n:'tbLp_L_band',x:549,y:835,w:158,h:69,lean:0.22},
  ]},
  F:{ax:950,parts:[
    {n:'tbLp_R_foot',x:837,y:851,w:268,h:133,lean:0},
    {n:'tbLp_R_low',x:835,y:800,w:154,h:86,lean:0.45},
    {n:'tbLp_R_mid',x:808,y:750,w:192,h:119,lean:0.72},
    {n:'tbLp_R_top',x:796,y:691,w:207,h:122,lean:1.0},
    {n:'tbLp_R_band',x:855,y:836,w:157,h:69,lean:0.22},
  ]},
  cuts:{'tbL_idle_00':{n:'tbLp_cut_tbL_idle_00',x:499,y:536},'tbL_idle_01':{n:'tbLp_cut_tbL_idle_01',x:499,y:536},'tbL_idle_02':{n:'tbLp_cut_tbL_idle_02',x:499,y:536},'tbL_idle_03':{n:'tbLp_cut_tbL_idle_03',x:499,y:536},'tbL_stomp_00':{n:'tbLp_cut_tbL_stomp_00',x:499,y:536},'tbL_stomp_01':{n:'tbLp_cut_tbL_stomp_01',x:499,y:536},'tbL_stomp_02':{n:'tbLp_cut_tbL_stomp_02',x:499,y:536},'tbL_stomp_03':{n:'tbLp_cut_tbL_stomp_03',x:499,y:536},'tbL_stomp_04':{n:'tbLp_cut_tbL_stomp_04',x:499,y:536},'tbL_stomp_05':{n:'tbLp_cut_tbL_stomp_05',x:499,y:536},'tbL_stomp_06':{n:'tbLp_cut_tbL_stomp_06',x:499,y:536},'tbL_stomp_07':{n:'tbLp_cut_tbL_stomp_07',x:499,y:536},'tbL_step_00':{n:'tbLp_cut_tbL_step_00',x:499,y:536},'tbL_step_01':{n:'tbLp_cut_tbL_step_01',x:527,y:536},'tbL_step_02':{n:'tbLp_cut_tbL_step_02',x:499,y:536},'tbL_step_03':{n:'tbLp_cut_tbL_step_03',x:498,y:536},'tbL_step_04':{n:'tbLp_cut_tbL_step_04',x:499,y:536},'tbL_step_05':{n:'tbLp_cut_tbL_step_05',x:499,y:536},'tbL_step_06':{n:'tbLp_cut_tbL_step_06',x:499,y:536},'tbL_step_07':{n:'tbLp_cut_tbL_step_07',x:499,y:536},'tbL_kick_00':{n:'tbLp_cut_tbL_kick_00',x:499,y:536},'tbL_kick_01':{n:'tbLp_cut_tbL_kick_01',x:499,y:536},'tbL_kick_02':{n:'tbLp_cut_tbL_kick_02',x:499,y:536},'tbL_kick_03':{n:'tbLp_cut_tbL_kick_03',x:499,y:536},'tbL_kick_04':{n:'tbLp_cut_tbL_kick_04',x:499,y:536},'tbL_kick_05':{n:'tbLp_cut_tbL_kick_05',x:499,y:536},'tbL_fistcall_00':{n:'tbLp_cut_tbL_fistcall_00',x:499,y:536},'tbL_fistcall_01':{n:'tbLp_cut_tbL_fistcall_01',x:499,y:536},'tbL_fistcall_02':{n:'tbLp_cut_tbL_fistcall_02',x:499,y:536},'tbL_fistcall_03':{n:'tbLp_cut_tbL_fistcall_03',x:499,y:536},'tbL_fistcall_04':{n:'tbLp_cut_tbL_fistcall_04',x:499,y:536},'tbL_fistcall_05':{n:'tbLp_cut_tbL_fistcall_05',x:499,y:536},'tbL_kneel_00':{n:'tbLp_cut_tbL_kneel_00',x:499,y:536},'tbL_kneel_01':{n:'tbLp_cut_tbL_kneel_01',x:499,y:536},'tbL_kneel_02':{n:'tbLp_cut_tbL_kneel_02',x:499,y:536},'tbL_kneel_03':{n:'tbLp_cut_tbL_kneel_03',x:507,y:635},'tbL_kneel_04':{n:'tbLp_cut_tbL_kneel_04',x:504,y:635},'tbL_kneel_05':{n:'tbLp_cut_tbL_kneel_05',x:505,y:635},'tbL_kneel_b_03':{n:'tbLp_cut_tbL_kneel_b_03',x:507,y:635},'tbL_kneel_b_04':{n:'tbLp_cut_tbL_kneel_b_04',x:504,y:635},'tbL_kneel_b_05':{n:'tbLp_cut_tbL_kneel_b_05',x:505,y:635},'tbL_hurt_00':{n:'tbLp_cut_tbL_hurt_00',x:499,y:536},'tbL_hurt_01':{n:'tbLp_cut_tbL_hurt_01',x:499,y:536},'tbL_hurt_b_00':{n:'tbLp_cut_tbL_hurt_b_00',x:504,y:635},'tbL_hurt_b_01':{n:'tbLp_cut_tbL_hurt_b_01',x:502,y:635},'tbL_stagger_b_00':{n:'tbLp_cut_tbL_stagger_b_00',x:507,y:635},'tbL_stagger_b_01':{n:'tbLp_cut_tbL_stagger_b_01',x:499,y:635},'tbL_stagger_b_02':{n:'tbLp_cut_tbL_stagger_b_02',x:510,y:635},'tbL_stagger_b_03':{n:'tbLp_cut_tbL_stagger_b_03',x:504,y:635}}
};
// t2：腿的切除遮罩外擴 3px（蓋住邊緣補丁）
(function(){const N={"tbL_idle_00":["tbLp_cut2_idle_00",498,535],"tbL_idle_01":["tbLp_cut2_idle_01",498,535],"tbL_idle_02":["tbLp_cut2_idle_02",498,535],"tbL_idle_03":["tbLp_cut2_idle_03",498,535],"tbL_stomp_00":["tbLp_cut2_stomp_00",498,535],"tbL_stomp_01":["tbLp_cut2_stomp_01",498,535],"tbL_stomp_02":["tbLp_cut2_stomp_02",498,535],"tbL_stomp_03":["tbLp_cut2_stomp_03",498,535],"tbL_stomp_04":["tbLp_cut2_stomp_04",498,535],"tbL_stomp_05":["tbLp_cut2_stomp_05",498,535],"tbL_stomp_06":["tbLp_cut2_stomp_06",498,535],"tbL_stomp_07":["tbLp_cut2_stomp_07",498,535],"tbL_step_00":["tbLp_cut2_step_00",498,535],"tbL_step_01":["tbLp_cut2_step_01",526,535],"tbL_step_02":["tbLp_cut2_step_02",498,535],"tbL_step_03":["tbLp_cut2_step_03",497,535],"tbL_step_04":["tbLp_cut2_step_04",498,535],"tbL_step_05":["tbLp_cut2_step_05",498,535],"tbL_step_06":["tbLp_cut2_step_06",498,535],"tbL_step_07":["tbLp_cut2_step_07",498,535],"tbL_kick_00":["tbLp_cut2_kick_00",498,535],"tbL_kick_01":["tbLp_cut2_kick_01",498,535],"tbL_kick_02":["tbLp_cut2_kick_02",498,535],"tbL_kick_03":["tbLp_cut2_kick_03",498,535],"tbL_kick_04":["tbLp_cut2_kick_04",498,535],"tbL_kick_05":["tbLp_cut2_kick_05",498,535],"tbL_fistcall_00":["tbLp_cut2_fistcall_00",498,535],"tbL_fistcall_01":["tbLp_cut2_fistcall_01",498,535],"tbL_fistcall_02":["tbLp_cut2_fistcall_02",498,535],"tbL_fistcall_03":["tbLp_cut2_fistcall_03",498,535],"tbL_fistcall_04":["tbLp_cut2_fistcall_04",498,535],"tbL_fistcall_05":["tbLp_cut2_fistcall_05",498,535],"tbL_kneel_00":["tbLp_cut2_kneel_00",498,535],"tbL_kneel_01":["tbLp_cut2_kneel_01",498,535],"tbL_kneel_02":["tbLp_cut2_kneel_02",498,535],"tbL_kneel_03":["tbLp_cut2_kneel_03",506,634],"tbL_kneel_04":["tbLp_cut2_kneel_04",503,634],"tbL_kneel_05":["tbLp_cut2_kneel_05",504,634],"tbL_kneel_b_03":["tbLp_cut2_kneel_b_03",506,634],"tbL_kneel_b_04":["tbLp_cut2_kneel_b_04",503,634],"tbL_kneel_b_05":["tbLp_cut2_kneel_b_05",504,634],"tbL_hurt_00":["tbLp_cut2_hurt_00",498,535],"tbL_hurt_01":["tbLp_cut2_hurt_01",498,535],"tbL_hurt_b_00":["tbLp_cut2_hurt_b_00",503,634],"tbL_hurt_b_01":["tbLp_cut2_hurt_b_01",501,634],"tbL_stagger_b_00":["tbLp_cut2_stagger_b_00",506,634],"tbL_stagger_b_01":["tbLp_cut2_stagger_b_01",498,634],"tbL_stagger_b_02":["tbLp_cut2_stagger_b_02",509,634],"tbL_stagger_b_03":["tbLp_cut2_stagger_b_03",503,634]};for(const fr in N){const v=N[fr];LRG.cuts[fr]={n:v[0],x:v[1],y:v[2]}}})();
window.__tbEP=["tbC_kneel_00","tbC_kneel_01","tbC_kneel_02","tbC_kneel_03","tbF_h_L_00","tbF_h_L_01","tbF_h_L_02","tbF_h_L_03","tbF_h_R_00","tbF_h_R_01","tbF_h_R_02","tbF_h_R_03","tbF_v_L_00","tbF_v_L_01","tbF_v_L_02","tbF_v_L_03","tbF_v_L_04","tbF_v_L_05","tbF_v_R_00","tbF_v_R_01","tbF_v_R_02","tbF_v_R_03","tbF_v_R_04","tbF_v_R_05","tbL_corelow_b_00","tbL_corelow_b_01","tbL_corelow_b_02","tbL_corelow_b_03","tbL_crack_00","tbL_fist_00","tbL_fist_01","tbL_fist_02","tbL_fist_03","tbL_fistcall_00","tbL_fistcall_01","tbL_fistcall_02","tbL_fistcall_03","tbL_fistcall_04","tbL_fistcall_05","tbL_hurt_00","tbL_hurt_01","tbL_hurt_b_00","tbL_hurt_b_01","tbL_idle_00","tbL_idle_01","tbL_idle_02","tbL_idle_03","tbL_kick_00","tbL_kick_01","tbL_kick_02","tbL_kick_03","tbL_kick_04","tbL_kick_05","tbL_kneel_00","tbL_kneel_01","tbL_kneel_02","tbL_kneel_03","tbL_kneel_04","tbL_kneel_05","tbL_kneel_b_03","tbL_kneel_b_04","tbL_kneel_b_05","tbL_stagger_b_00","tbL_stagger_b_01","tbL_stagger_b_02","tbL_stagger_b_03","tbL_step_00","tbL_step_01","tbL_step_02","tbL_step_03","tbL_step_04","tbL_step_05","tbL_step_06","tbL_step_07","tbL_stomp_00","tbL_stomp_01","tbL_stomp_02","tbL_stomp_03","tbL_stomp_04","tbL_stomp_05","tbL_stomp_06","tbL_stomp_07","tbLp_L_band","tbLp_L_foot","tbLp_L_low","tbLp_L_mid","tbLp_L_top","tbLp_R_band","tbLp_R_foot","tbLp_R_low","tbLp_R_mid","tbLp_R_top","tbLp_bandL","tbLp_bandR","tbLp_chip0","tbLp_chip1","tbLp_chip2","tbLp_chip3","tbLp_chip4","tbLp_discF","tbLp_discS","tbLp_dust","tbLp_dusts","tbLp_flare","tbLp_hip","tbLp_kneeL","tbLp_kneeR","tbLp_legL","tbLp_legR","tbLp_pL0","tbLp_pL1","tbLp_pL2","tbLp_pL3","tbLp_pL4","tbLp_pL5","tbLp_pR0","tbLp_pR1","tbLp_pR2","tbLp_pR3","tbLp_pR4","tbLp_pR5","tbLp_pillarL","tbLp_pillarR","tbLp_ring","tbLp_sL0","tbLp_sL1","tbLp_sL2","tbLp_sR0","tbLp_sR1","tbLp_sR2","tbM_cfistB","tbM_cfistF","tbM_grab_00","tbM_grab_01","tbM_grab_02","tbM_grab_03","tbM_grab_04","tbM_grab_05","tbM_grab_06","tbM_grab_07","tbM_grab_b_00","tbM_grab_b_01","tbM_grab_b_02","tbM_grab_b_03","tbM_grab_b_04","tbM_grab_b_05","tbM_grab_b_06","tbM_grab_b_07","tbM_hurt_00","tbM_hurt_01","tbM_hurt_b_00","tbM_hurt_b_01","tbM_idle_00","tbM_idle_01","tbM_idle_02","tbM_idle_03","tbM_idle_b_00","tbM_idle_b_01","tbM_idle_b_02","tbM_idle_b_03","tbM_offL_00","tbM_offL_b_00","tbM_offR_00","tbM_offR_b_00","tbM_slamB_00","tbM_slamB_01","tbM_slamB_02","tbM_slamB_03","tbM_slamB_04","tbM_slamB_05","tbM_slamB_b_00","tbM_slamB_b_01","tbM_slamB_b_02","tbM_slamB_b_03","tbM_slamB_b_04","tbM_slamB_b_05","tbM_slamF_00","tbM_slamF_01","tbM_slamF_02","tbM_slamF_03","tbM_slamF_04","tbM_slamF_05","tbM_slamF_b_00","tbM_slamF_b_01","tbM_slamF_b_02","tbM_slamF_b_03","tbM_slamF_b_04","tbM_slamF_b_05","tbM_stagger_b_00","tbM_stagger_b_01","tbM_stagger_b_02","tbM_stagger_b_03","tbM_stuckB_00","tbM_stuckB_01","tbM_stuckB_02","tbM_stuckB_03","tbM_stuckB_04","tbM_stuckB_05","tbM_stuckB_06","tbM_stuckB_07","tbM_stuckB_08","tbM_stuckB_b_00","tbM_stuckB_b_01","tbM_stuckB_b_02","tbM_stuckB_b_03","tbM_stuckB_b_04","tbM_stuckB_b_05","tbM_stuckB_b_06","tbM_stuckB_b_07","tbM_stuckB_b_08","tbM_stuckF_00","tbM_stuckF_01","tbM_stuckF_02","tbM_stuckF_03","tbM_stuckF_04","tbM_stuckF_05","tbM_stuckF_06","tbM_stuckF_07","tbM_stuckF_08","tbM_stuckF_b_00","tbM_stuckF_b_01","tbM_stuckF_b_02","tbM_stuckF_b_03","tbM_stuckF_b_04","tbM_stuckF_b_05","tbM_stuckF_b_06","tbM_stuckF_b_07","tbM_stuckF_b_08","tbMo_grab_01","tbMo_grab_02","tbMo_grab_03","tbMo_grab_04","tbMo_grab_05","tbMo_grab_06","tbMo_grab_07","tbMo_grab_b_01","tbMo_grab_b_02","tbMo_grab_b_03","tbMo_grab_b_04","tbMo_grab_b_05","tbMo_grab_b_06","tbMo_grab_b_07","tbMo_idle_00","tbMo_idle_01","tbMo_idle_02","tbMo_idle_03","tbMo_idle_b_00","tbMo_idle_b_01","tbMo_idle_b_02","tbMo_idle_b_03","tbMo_slamB_01","tbMo_slamB_02","tbMo_slamB_03","tbMo_slamB_04","tbMo_slamB_05","tbMo_slamB_b_01","tbMo_slamB_b_02","tbMo_slamB_b_03","tbMo_slamB_b_04","tbMo_slamB_b_05","tbMo_slamF_01","tbMo_slamF_02","tbMo_slamF_03","tbMo_slamF_04","tbMo_slamF_05","tbMo_slamF_b_01","tbMo_slamF_b_02","tbMo_slamF_b_03","tbMo_slamF_b_04","tbMo_slamF_b_05","tbMo_stuckB_01","tbMo_stuckB_02","tbMo_stuckB_03","tbMo_stuckB_04","tbMo_stuckB_05","tbMo_stuckB_06","tbMo_stuckB_07","tbMo_stuckB_08","tbMo_stuckB_b_01","tbMo_stuckB_b_02","tbMo_stuckB_b_03","tbMo_stuckB_b_04","tbMo_stuckB_b_05","tbMo_stuckB_b_06","tbMo_stuckB_b_07","tbMo_stuckB_b_08","tbMo_stuckF_01","tbMo_stuckF_02","tbMo_stuckF_03","tbMo_stuckF_04","tbMo_stuckF_05","tbMo_stuckF_06","tbMo_stuckF_07","tbMo_stuckF_08","tbMo_stuckF_b_01","tbMo_stuckF_b_02","tbMo_stuckF_b_03","tbMo_stuckF_b_04","tbMo_stuckF_b_05","tbMo_stuckF_b_06","tbMo_stuckF_b_07","tbMo_stuckF_b_08","tbU_beam_00","tbU_beam_01","tbU_beam_02","tbU_beam_03","tbU_beam_04","tbU_beam_05","tbU_beam_06","tbU_beam_07","tbU_hatch_00","tbU_hatch_01","tbU_hatch_02","tbU_hatch_03","tbU_hatch_04","tbU_hatch_05","tbU_hurt_00","tbU_hurt_01","tbU_idle_00","tbU_idle_01","tbU_idle_02","tbU_idle_03","tbU_idle_b_00","tbU_idle_b_01","tbU_idle_b_02","tbU_idle_b_03","tbU_missile_00","tbU_missile_01","tbU_missile_02","tbU_missile_03","tbU_missile_04","tbU_missile_05","tbU_msl_0_00","tbU_msl_0_01","tbU_msl_1_00","tbU_msl_1_01","tbU_msl_2_00","tbU_msl_2_01","tbU_msl_3_00","tbU_msl_3_01","tbU_msl_4_00","tbU_msl_4_01","tbU_overheat_00","tbU_overheat_01","tbU_overheat_02","tbU_overheat_03","tbU_rage_b_00","tbU_rage_b_01","tbU_rage_b_02","tbU_rage_b_03","tbU_rage_b_04","tbU_rage_b_05","tbU_stagger_b_00","tbU_stagger_b_01","tbU_stagger_b_02","tbU_stagger_b_03","tb_fx_burst_00","tb_fx_burst_01","tb_fx_burst_02","tb_fx_burst_03","tb_fx_burst_04","tb_fx_chip_00","tb_fx_chip_01","tb_fx_chip_02","tb_fx_chip_03","tb_fx_chip_04","tb_fx_chip_05","tb_fx_crack_00","tb_fx_crack_01","tb_fx_crack_02"];
function preloadLowArt(){const n=['tb_orb_00','tbLp_hip','tbLp_cutlegs','tbLp_seamfix','tbLp_glyph0','tbLp_glyph1','tbLp_chip0','tbLp_chip1','tbLp_chip2','tbLp_chip3','tbLp_chip4'];
  for(const sd of ['B','F'])for(const p of LRG[sd].parts)n.push(p.n);
  if(LRG.cuts)for(const k of Object.keys(LRG.cuts))n.push(LRG.cuts[k].n);
  if(typeof LOFF==='object')for(const fr of Object.keys(LOFF))for(const sd of ['L','R']){const o=LOFF[fr]&&LOFF[fr][sd];if(!o)continue;n.push(o.cut);if(o.fix)n.push(o.fix)}
  n.forEach(im)}preloadLowArt();
function legSquash(b){const a=b.atk,T=S0.t;if(!a)return 0;
  let t0=null;if(a.k==='l_stomp'&&T>=a.hitT)t0=a.hitT;else if(a.k==='l_kick'&&T>=a.hitT)t0=a.hitT;else if(a.k==='l_step'){if(T>=(a.h2||0))t0=a.h2;else if(T>=(a.h1||0))t0=a.h1}
  if(t0==null)return 0;const e=T-t0;if(e>0.22)return 0;return e<0.07?e/0.07:Math.max(0,1-(e-0.07)/0.15)}
const KR=560;// 巨人煞車：前腳滑出去的最遠距離
function kickReach(a,T){if(!a||a.k!=='l_kick'||T<a.hitT)return 0;const out=a.hitU-a.hitT;if(T<a.hitU){const u=clamp((T-a.hitT)/out,0,1);return KR*(1-(1-u)*(1-u)*(1-u))}
  const v=clamp((T-a.hitU)/0.55,0,1);return KR*(1-v*v)}
function kickFront(a,T){return lsx(LFT.F.x1+12)+kickReach(a,T)}
const ZPAL=[[[110,50,20],0,12],[[214,120,40],2,9],[[255,196,96],4,6],[[255,248,220],5,3]];
function zCres(sx,sy,age,flip,sc){const a=0.95,Hn=68,Wn=54,cy=(Hn+4)/2;X.save();X.translate(sx,sy);X.scale(sc,sc);X.translate(-sx,-sy);
  nat(Wn,Hn+4,x=>{for(const [col,off,th] of ZPAL){x.globalCompositeOperation='source-over';ell(x,Wn-34-off,cy-Hn/2,Wn-2-off+4,cy+Hn/2);x.fillStyle=rgb(col,235*a/255);x.fill();
      x.globalCompositeOperation='destination-out';ell(x,Wn-34-off-th,cy-Hn/2+2,Wn-2-off+4-th,cy+Hn/2-2);x.fillStyle='#000';x.fill()}
    x.globalCompositeOperation='source-over';let sd=Math.floor(age*30)*9301+49297;const r=()=>{sd=(sd*9301+49297)%233280;return sd/233280};
    for(let i=0;i<10;i++){const y=cy-Hn/2+6+r()*(Hn-12),x0=r()*16,l=8+r()*14;x.fillStyle=rgb([255,230,170],200*a/255);x.fillRect(Math.floor(x0),Math.floor(y),Math.floor(l),1)}},sx,sy-Hn/2,flip);X.restore()}
function drawLegRig(b,ox,oy,FM){if(window.__tbOldLegs)return;const T=S0.t,a=b.atk,L=b.L,sq=legSquash(b),kn=L.kn?96:0;
  X.save();X.imageSmoothingEnabled=false;
  const order=['top','mid','low','foot','band'];
  for(const sd of ['B','F']){let lift=FM.lift[sd]||0,kx=0;
    if(a&&a.k==='l_kick'&&sd==='F'){kx=kickReach(a,T);if(T>=a.hitT)lift=Math.max(0,18-kx*0.02)}
    const parts=LRG[sd].parts;
    for(const key of order){const p=parts.find(q=>q.n.endsWith('_'+key));if(!p)continue;
      const I=im(p.n);if(!ok(I))continue;
      const lag=lift*(key==='foot'||key==='band'?1:key==='low'?0.88:key==='mid'?0.72:0.55);
      const hover=Math.sin(T*2.4+(p.lean||0)*3+(sd==='F'?1.2:0))*(2.2-sq*2);
      const sqy=(sq&&key!=='foot'&&key!=='band')?sq*10*(1-(p.lean||0)):0;
      const kf=key==='foot'||key==='band'?1:key==='low'?0.86:key==='mid'?0.62:0.36;
      const x=Math.round(ox+p.x+kx*kf),y=Math.round(oy+p.y-lag-hover+sqy-kn);
      // 1218：腳掌不再左右鏡射——原本鏡射後左腳趾朝右、右腳趾朝左（內八），改回素材原本朝外的方向
      dImg(X,I,x,y);
      if(key==='foot'&&kx>40&&Math.random()<0.6)puff(x+I.width-20,lsy(980)+U2(-6,6),1,[214,170,128],30,0.35,3);
      if(key==='low'||key==='mid')glowDots(ox+p.x+p.w/2,oy+p.y+p.h*0.55-lag-kn,16,6,40+(sd==='F'?3:0));
    }
  }
  const hip=im(LRG.hip.n);if(ok(hip)){const liftM=Math.min(FM.lift.F||0,FM.lift.B||0)*0.35;
    const hy=LRG.hip.y-kn-liftM+Math.sin(T*1.6)*1.5;
    dImg(X,hip,Math.round(ox+LRG.hip.x),Math.round(oy+hy))}
  X.restore()}
// 金徽碎 → 踉蹌（breakPart 給 1.2 秒）→ 核心往下降 → 最後・核心
function stepCoreLow(b){const T=S0.t,L=b.L,e=T-L.cl.t0;b.atk=null;
  if(e<1.2){L.fr='tbL_stagger_b_0'+Math.min(3,Math.floor(e*3.4));return}
  const u=e-1.2;L.fr='tbL_corelow_b_0'+Math.min(3,Math.floor(u/0.35));
  if(u>=1.5&&!L.done){L.done=1;b.pan=0;b.L=null;b.m.x=640;b.m.y=YMIN;enterCore(b)}}
// ---------- 畫 ----------
// ---------- 腳步動作（程式補間，1127 t1381u「腳步有點簡陋」）----------
// 包12 的踏步每隻腳只有 1 張抬起格、沒有中間格 → 腳會「瞬間跳上跳下」。
// 做法：抬腳期間改用站穩的格，把「腳踝金環＋腳掌」那一塊照緩動曲線抬起：
//   先慢慢抬起（ease-out）→ 懸停微抖 → 多抬一點蓄力 → 加速砸下（ease-in）
// 落地時：整隻往下沉 7px 再回彈、重心左右移、碎石飛濺、地面一圈硬邊塵點，腳下的影子隨高度縮放。
const LFK={KY:824,BOT:994,PAD:16};
function footArc(T,t0,t1,H){if(T<t0||T>=t1)return 0;const D=t1-t0,dn=Math.min(0.16,D*0.3),up=(D-dn)*0.55,e=T-t0;
  if(e<up){const v=e/up;return H*(1-(1-v)*(1-v))}
  if(e<D-dn){const w=(e-up)/Math.max(0.01,D-dn-up);return H*(1+0.07*w+0.025*Math.sin(e*14))}
  const w=(e-(D-dn))/dn;return H*1.07*(1-w*w)}
function lowFoot(b){const T=S0.t,a=b.atk,o={base:null,lift:{F:0,B:0},dx:0,dy:0};if(!a||b.L.kn)return o;
  if(a.k==='l_step'){o.lift.B=footArc(T,a.t0+0.12,a.h1,95);o.lift.F=footArc(T,a.oT1,a.h2,90)}
  else if(a.k==='l_stomp'){o.lift.F=footArc(T,a.t0+0.05,a.hitT,170)}
  else if(a.k==='l_kick'){if(T<a.hitT)o.lift.F=footArc(T,a.t0+0.05,a.hitT,120);else if(T<(a.hitU||a.hitT+0.35))o.lift.F=70;else o.lift.F=Math.max(0,70*(1-(T-(a.hitU||a.hitT+0.35))/0.25))}
  if(o.lift.F>0||o.lift.B>0){o.base=a.k==='l_step'?'tbL_step_00':'tbL_stomp_00';const h=Math.max(o.lift.F,o.lift.B);o.dx=(o.lift.B>0?6:-6)*Math.min(1,h/40)}
  const pl=a.k==='l_step'?[a.h1,a.h2]:a.k==='l_stomp'?[a.hitT]:[];
  for(const tp of pl){const e=T-tp;if(e>=0&&e<0.26)o.dy=Math.round(7*Math.sin(Math.PI*Math.min(1,e/0.13))*(e<0.13?1:Math.max(0,1-(e-0.13)/0.13)))}
  return o}
function footFX(b,sd){const f=LFT[sd],cx=lsx((f.x0+f.x1)/2),gy=lsy(984);b.L.rings=b.L.rings||[];b.L.rings.push({x:cx,y:gy,t0:S0.t});
  b.L.chips=b.L.chips||[];const CN=['tbLp_chip0','tbLp_chip1','tbLp_chip2','tbLp_chip3','tbLp_chip4'];
  for(let i=0;i<14;i++)b.L.chips.push({x:cx+U2(-110,110),y:gy-4,vx:U2(-260,260),vy:U2(-520,-220),t0:S0.t,c:['#8A848A','#67616A','#ADA7A8','#48434B'][i%4],z:2+Math.floor(Math.random()*3)*2,im:i%2?CN[i%CN.length]:null})}
function drawFeet(I,x,y,lift){X.save();X.imageSmoothingEnabled=false;X.beginPath();X.rect(-4000,-4000,9000,9000);
  for(const sd of ['F','B'])if(lift[sd]>0){const f=LFT[sd];X.rect(x+f.x0-LFK.PAD,y+LFK.KY,f.x1-f.x0+2*LFK.PAD,LFK.BOT-LFK.KY)}
  X.clip('evenodd');X.drawImage(I,x,y);X.restore();
  for(const sd of ['F','B'])if(lift[sd]>0){const f=LFT[sd],l=Math.round(lift[sd]);X.save();X.imageSmoothingEnabled=false;X.beginPath();X.rect(x+f.x0-LFK.PAD,y+LFK.KY-l,f.x1-f.x0+2*LFK.PAD,LFK.BOT-LFK.KY);X.clip();X.drawImage(I,x,y-l);X.restore()}}
function drawLowBG(b,shy){const T=S0.t,L=b.L,big=im('tbhall_big');
  if(ok(big))X.drawImage(big,-OX,-OY+shy);
  const fr=L.fr||'tbL_idle_00',I=im(fr),m=b.m,flash=m.hurtT0!=null&&T-m.hurtT0<0.05;
  // 地上的裂痕（天降拳）
  for(const c of L.cracks){const C=im('tbL_crack_00');if(ok(C)){X.save();X.imageSmoothingEnabled=false;X.globalAlpha=1;X.drawImage(C,Math.round(c.x-400),Math.round(c.y-125+shy));X.restore()}}
  const FM=lowFoot(b),I2=FM.base?im(FM.base):null,II=I2&&ok(I2)?I2:I,ox=LDC.OX+Math.round(FM.dx),oy=LDC.OY+shy+FM.dy;
  // 抬起的腳下：影子（越高越小、越淡）
  for(const sd of ['F','B'])if(FM.lift[sd]>0){const f=LFT[sd],k=1-Math.min(0.6,FM.lift[sd]/300);X.save();X.globalAlpha=0.35*k;gFill(lsx((f.x0+f.x1)/2)+FM.dx,lsy(986)+shy,110*k,18*k);X.restore()}
  const gone=skyGone(b);
  if(ok(II)){const noRig=!!(L.kn||/kneel|_b_|corelow/.test(fr));const body=lowOffBody(II,II===I?fr:FM.base,gone,noRig);X.save();if(flash)X.filter='brightness(1.25)';drawFeet(body,ox,oy,window.__tbOldLegs?FM.lift:{F:0,B:0});X.restore();if(!window.__tbOldLegs&&!noRig)drawLegRig(b,ox,oy,FM)}   // 腳踩在地上：整張不上下移；rec21 層疊新腿，抬腳改由骨架負責
  if(brGlow(b)&&fr.indexOf('_idle')>0&&!gone.R&&!gone.L)brDraw('tbLg_'+fr.slice(4),LDC.OX,LDC.OY+shy,flash);
  const e=LM()[fr];if(e){(e.ws||[]).forEach((p,i)=>glowDots(lsx(p[0]),lsy(p[1])+shy,40,9,20+i));(e.fw||[]).forEach((p,i)=>{const sd=i===0?'R':'L';if(p&&p[1]>120&&!gone[sd])glowDots(lsx(p[0]),lsy(p[1])+shy+40,90,12,22+i)});
    for(const r of (L.ret||[])){const p=(e.ws||[])[r.sd==='R'?0:1];if(p)reformDots(lsx(p[0]),lsy(p[1])+shy,(T-r.t0)/Math.max(0.01,r.until-r.t0))}}}
function lowEnts(ents,SX,shy){const s=S0,P=s.P,b=tbB(),L=b.L,T=s.t;if(!L)return;const a=b.atk;
  // 重踏：前腳影子
  if(a&&a.k==='l_stomp'&&T<a.hitT){const u=clamp((T-a.t0)/(a.hitT-a.t0),0,1),bl=Math.floor(T*(u>0.6?12:6))%2,f=LFT.F,x0=lsx(f.lx)-LDK.STL,x1=lsx(f.lx1)+LDK.STR;
    ents.push([YMIN-1,()=>{const cx=(x0+x1)/2,cy=YMIN+40+shy,rx=(x1-x0)/2;X.save();X.globalAlpha=0.3+0.4*u;gFill(cx,cy,rx*(0.5+0.5*u),50*(0.5+0.5*u));X.globalAlpha=1;gRing(cx,cy,rx,52,bl?[255,240,200]:[255,70,50]);X.restore();T2('！',cx,cy-80,44,[255,90,70],bl)}])}
  // 腳踝露出：箭頭＋血條
  for(const sd of ['F','B']){const A=L.ank[sd],x=lsx(LFT[sd].ax),y=lsy(LFT[sd].ay)+shy;
    if(ankOpen(b,sd))ents.push([999,()=>{T2('打腳踝！',x,y-110,26,[255,236,150],Math.floor(T*4)%2);const I=im('tb_arrow_0'+(Math.floor(T*4)%2));if(ok(I)){X.save();X.imageSmoothingEnabled=false;X.drawImage(I,Math.round(x-24),Math.round(y-96+Math.round(Math.sin(T*6)*6)));X.restore()}}]);
    if(!L.kn)ents.push([999,()=>{const w=110;R0(x-w/2-2,y+50,w+4,10,'#1A1016');R0(x-w/2,y+52,Math.round(w*Math.max(0,A.hp)/A.max),6,A.br?'rgb(120,110,110)':'rgb(255,190,90)');if(A.br)T2('斷',x,y+42,18,[255,150,110],0)}])}
  // 落地碎石（硬邊小方塊，拋物線）＋地面塵點圈
  L.chips=(L.chips||[]).filter(c=>T-c.t0<0.7);L.rings=(L.rings||[]).filter(r=>T-r.t0<0.45);
  if(L.chips.length||L.rings.length)ents.push([YMIN,()=>{X.save();X.imageSmoothingEnabled=false;
    for(const c of L.chips){const e=T-c.t0,x=c.x+c.vx*e,y=c.y+c.vy*e+900*e*e;if(y>c.y+6)continue;
      const IM=c.im&&im(c.im);if(ok(IM)){const s=0.35+c.z*0.08;X.drawImage(IM,Math.round(x-IM.width*s/2),Math.round(y+shy-IM.height*s/2),Math.round(IM.width*s),Math.round(IM.height*s))}
      else{X.fillStyle='#1A1016';X.fillRect(Math.round(x)-1,Math.round(y+shy)-1,c.z+2,c.z+2);X.fillStyle=c.c;X.fillRect(Math.round(x),Math.round(y+shy),c.z,c.z)}}
    for(const r of L.rings){const e=clamp((T-r.t0)/0.45,0,1),G=im(e<0.45?'tbLp_glyph0':'tbLp_glyph1');
      if(ok(G)){const sc=0.55+1.7*e;X.globalAlpha=1-e;const w=G.width*sc,h=G.height*sc;X.drawImage(G,r.x-w/2,r.y-h/2+shy,w,h);X.globalAlpha=1}
      else{const rx=60+260*e,ry=14+40*e,n=22,z=e<0.5?4:2;for(let i=0;i<n;i++){const t=i/n*6.283,x=r.x+Math.cos(t)*rx,y=r.y+Math.sin(t)*ry;X.fillStyle=i%3?'#CFC9C4':'#8A848A';X.fillRect(Math.round(x),Math.round(y+shy),z,z)}}}X.restore()}]);
  // 震波：地上一圈往外擴的光環
  for(const w of L.waves){const r=(T-w.t0)*LDK.WAVE;ents.push([YMIN+30,()=>{for(const sgn of [-1,1]){const x=w.x+sgn*r;if(x<-60||x>1340)continue;zCres(x,(w.gy??YMIN+30)+shy+44,(T-w.t0)%0.5,sgn<0,1/3);
      if(Math.random()<0.4)puff(x,YMIN+U2(0,60),1,[255,200,120],12,0.3,3)}}])}
  // 邊緣踢：紅帶
  if(a&&a.k==='l_kick'&&T>=a.hitT&&T<a.hitU){const x0=lsx(LFT.F.x0),fx=kickFront(a,T);ents.push([YMIN-1,()=>{X.save();X.globalAlpha=0.22;X.fillStyle='rgb(255,60,40)';X.fillRect(x0,YMIN+shy,fx-x0,YMAX-YMIN);X.restore()}])}
  if(a&&a.k==='l_kick'&&T<a.hitT){const u=clamp((T-a.t0)/(a.hitT-a.t0),0,1),bl=Math.floor(T*(u>0.6?12:6))%2;
    ents.push([YMIN-1,()=>{X.save();X.globalAlpha=0.18+0.3*u;X.fillStyle='rgb(255,60,40)';X.fillRect(lsx(LFT.F.x0),YMIN+shy,lsx(LFT.F.x1+12)+KR-lsx(LFT.F.x0),YMAX-YMIN);X.restore();T2('跳！',(lsx(LFT.F.x0)+lsx(LFT.F.x1+12)+KR)/2,YMIN-60+shy,36,[255,236,150],bl)}])}
  // 天降拳：影子 → 拳從上面砸下來
  for(const f of L.sky){const u=clamp((T-(f.hitT-1.0))/1.0,0,1),bl=Math.floor(T*(u>0.6?12:6))%2;
    ents.push([f.y-1,()=>{X.save();X.globalAlpha=0.25+0.45*u;gFill(f.x,f.y+shy,40+70*u,14+22*u);X.globalAlpha=1;gRing(f.x,f.y+shy,LDK.SKR,42,bl?[255,240,200]:[255,70,50]);X.restore()}]);
    if(T>=f.hitT-0.35){const v=clamp((T-(f.hitT-0.35))/0.35,0,1),y0=Math.max(f.y-700,320),yb=y0+(f.y-y0)*v*v,sd=f.sd||'R',n=T<f.hitT?'tbF_v_'+sd+'_00':('tbF_v_'+sd+'_0'+(T<f.hitT+0.12?1:(2+(Math.floor((T-f.hitT)*6)%2))));
      ents.push([f.y+0.5,()=>{const I=im(n);if(ok(I)){X.save();X.imageSmoothingEnabled=false;dImg(X,I,Math.round(f.x-256),Math.round(Math.min(yb,f.y)-500+shy));X.restore();glowDots(f.x-60,Math.min(yb,f.y)-360+shy,70,10,40+(sd==='L'?1:3))}}])}}
  // 跪下：金徽位置提示
  if(L.kn){const st=orbSt(b);if(st)ents.push([YMIN+ORB.GY,()=>drawOrb(b,shy)])}
  if(L.kn&&L.kn.st==='ready'&&!b.parts.chest.br&&!lowPart(b)){const st=orbSt(b);if(st&&!st.air)ents.push([999,()=>T2('到球旁邊打！',st.x,st.y-150+shy,26,[255,236,150],Math.floor(T*4)%2)])}}

// ---------- 下段：AUTO ----------
function aiLow(){const s=S0,P=s.P,b=tbB(),L=b.L,T=s.t;
  const quiet=()=>Object.assign(AI,{atk:0,skill:0,stab:0,sum:0,dodge:0,ult:0,jump:0,down:0});
  const arch=typeof isArcher==='function'&&isArcher();
  const hit=()=>{if(arch&&(!P.act||P.act.type==='as')){AI.atk=(Math.floor(T*60)%8)<1?1:0;AI.hold=0.04;AI.skill=0;AI.stab=(Math.floor(T*60)%40)<1?1:0}else if(!P.act){AI.atk=(Math.floor(T*60)%6)<2?1:0;AI.hold=0.03}};
  if(L.cl||b.to||(L.kn&&L.kn.st==='down')){quiet();AI.mx=0;AI.my=0;return}
  const a=b.atk;
  
  // 天降拳的影子：走出去（兩拳同時落下時找都閃得開的空檔）
  {const imminent=L.sky.filter(f=>T>=f.hitT-1.0+f.rt&&T<f.hitT+0.05);
    const danger=imminent.filter(f=>Math.hypot(P.x-f.x,(P.y-f.y)*1.6)<LDK.SKR+40);
    if(danger.length){quiet();const xs=imminent.map(f=>f.x).sort((a,c)=>a-c);
      const safe=x=>x>=60&&x<=1220&&imminent.every(f=>Math.hypot(x-f.x,(P.y-f.y)*1.6)>=LDK.SKR+40);
      const cands=[];if(xs.length){cands.push(xs[0]-200,xs[xs.length-1]+200);for(let i=0;i<xs.length-1;i++)if(xs[i+1]-xs[i]>=LDK.SKR*2+80)cands.push((xs[i]+xs[i+1])/2)}
      const okx=cands.filter(safe),tx=okx.sort((a,c)=>Math.abs(a-P.x)-Math.abs(c-P.x))[0]||(P.x<(xs[0]+xs[xs.length-1])/2?xs[0]-200:xs[xs.length-1]+200);
      AI.mx=Math.sign(tx-P.x)||(tx<P.x?-1:1);AI.my=0;s.tbAI='skyevade';return}}
  // 震波：快到的時候跳
  // 腳快落地：靠近那隻腳的先跳（震波從腳邊出來，來不及看到才跳）
  if(a&&(a.k==='l_stomp'||a.k==='l_step')){const ev=a.k==='l_stomp'?[[a.hitT,'F',a.done]]:[[a.h1,'B',a.d1],[a.h2,'F',a.d2]];
    for(const [te,sd,dn] of ev){if(dn)continue;const f=LFT[sd],d=Math.max(0,Math.abs(P.x-lsx((f.lx+f.lx1)/2))-60),arr=te+d/LDK.WAVE-T;if(arr>-0.02&&arr<0.45&&d<500){quiet();AI.mx=0;AI.my=0;if(arr<0.1&&P.h<=0)AI.jump=1;s.tbAI='prejump';return}}}
  for(const w of L.waves){const r=(T-w.t0)*LDK.WAVE,d=Math.abs(P.x-w.x)-r;if(!w.hit&&d>-20&&d/LDK.WAVE<0.45){quiet();AI.mx=0;AI.my=0;if(d/LDK.WAVE<0.12&&P.h<=0)AI.jump=1;s.tbAI='wavejump';return}}
  // 重踏影子：走出去
  if(a&&a.k==='l_stomp'&&T<a.hitT+0.05){const f=LFT.F,x0=lsx(f.lx)-LDK.STL-40,x1=lsx(f.lx1)+LDK.STR+40;if(T>=a.t0+a.rt&&P.x>x0&&P.x<x1&&P.y<YMIN+130){quiet();AI.mx=P.x<(x0+x1)/2?-1:1;AI.my=0;s.tbAI='stompevade';return}}
  // 邊緣踢：快踢到就跳（站在紅帶裡）
  if(a&&a.k==='l_kick'&&!a.done&&P.x>=lsx(LFT.F.x0)-30&&P.x<=kickFront(a,a.hitU)+30&&T>=a.hitT-0.18+a.jit&&T<a.hitU){quiet();if(P.h<=0)AI.jump=1;s.tbAI='kickjump';return}
  // 腳踝露出：走過去打
  const sd=['F','B'].find(k=>ankOpen(b,k));
  if(sd){const tx=lsx(LFT[sd].ax)+(sd==='F'?-60:60);quiet();AI.my=P.y>YMIN+40?-1:0;if(Math.abs(P.x-tx)>20){AI.mx=Math.sign(tx-P.x);s.tbAI='toank';return}AI.mx=0;if(!P.act)P.face=Math.sign(lsx(LFT[sd].ax)-P.x)||1;hit();s.tbAI='ankle';return}
  // 跪下：打金徽
  if(L.kn&&L.kn.st==='ready'&&!b.parts.chest.br){const tx=lsx(810)-60;quiet();AI.my=P.y>YMIN+30?-1:0;if(Math.abs(P.x-tx)>20){AI.mx=Math.sign(tx-P.x);s.tbAI='toemb';return}AI.mx=0;if(!P.act)P.face=1;hit();s.tbAI='emblem';return}
  // 平常：待在兩腳中間偏左（不在前腳影子下），面對王打本體
  const tx=L.kn?600:lsx(LFT.B.ax)+40;AI.jump=0;AI.dodge=0;AI.down=0;AI.mx=Math.abs(P.x-tx)>40?Math.sign(tx-P.x):0;AI.my=P.y>YMIN+60?-1:P.y<YMIN+10?1:0;
  if(!P.act&&AI.mx===0)P.face=b.m.x>=P.x?1:-1;if(AI.mx===0)hit();if(arch&&(!P.act||P.act.type==='as')){AI.dodge=0;AI.ult=0}s.tbAI='hold'}


// ---------- 掛上引擎 ----------
function wrapHooks(){
  const ob=window.stepBoss;window.stepBoss=function(dt){const b=tbB();if(!b)return ob(dt);const m=b.m;if(b.gy!=null)m.y=b.gy;try{stepBoss(dt)}finally{b.gy=m.y;const P=S0.P;if(!b.fin&&!b.to)m.y=clamp(P.y,b.gy-DEP,b.gy+DEP)}};
  const od=window.bossDie;window.bossDie=function(m){if(tbB()&&m&&m.tbBoss)return bossDie(m);return od(m)};
  const md=window.mobDie;window.mobDie=function(m){if(m&&m.tbBug){m.dying=true;return}if(m&&m.tbBoss&&tbB())return bossDie(m);return md(m)};
  const hm=window.hitMob;window.hitMob=function(m,mv,ctx){const b=tbB();
    if(b&&m&&m.tbBug){if(m.dying||m.gone||m.bs==='die'||m.bs==='fall')return 0;const h0=m.h,x0=m.x;const r=hm(m,mv,ctx);m.h=h0;m.x=x0;m.state='walk';m.vh=0;m.vx=0;m.stun=0;const T=S0.t,dir=Math.sign(m.x-S0.P.x)||S0.P.face;
      m.wf=T+0.09;m.kbv=dir*300;if(m.bs==='walk'||m.bs==='push'||m.bs==='hurt'){m.bs='hurt';m.bT=T}return r}
    if(!b||!m||!m.tbBoss)return hm(m,mv,ctx);
    if(b.fin||b.to)return 0;
    const k=activePart(b);m.part=k||null;const n0=S0.dmg.length;let r;try{r=hm(m,mv,ctx)}finally{m.part=null}
    if(lifeOn(m)){m.life.t1=S0.t;b.nextAtk=Math.min(b.nextAtk,S0.t+0.8)}
    m.hurtUntil=S0.t+0.16;m.hurtT0=S0.t;m.state='walk';m.h=0;m.vx=0;m.stun=0;
    const yy=b.sc==='up'?(k?upKey(b,'horn')[1]-30:400):b.sc==='mid'&&b.M||b.sc==='low'&&b.L?(S0.P.y-PA()-150):k?partXY(b,k)[1]-30:GY(b)-b.lift-300;for(let i=n0;i<S0.dmg.length;i++){const d=S0.dmg[i];d.y=yy;if(k&&!d.label)d.label=k==='core'?'核心':k==='chest'?(b.sc==='low'?'機械球':'金徽'):k==='horn'?'獨角':'肩刺';else if(!k&&!d.label&&b.sc==='low'&&PL()==='ground'){d.label='腿';d.y=GY(b)-120}}
    settle();return r};
  const oa=window.aiThink;if(typeof oa==='function')window.aiThink=function(){const r=oa.apply(this,arguments);try{const b=on()&&tbB();if(b){if(b.sc==='up')aiUp();else if(b.sc==='mid'&&b.M)aiMid();else if(b.sc==='low'&&b.L)aiLow();else aiLayer()}}catch(e){console.warn('[tabar ai]',e)}return r};

  // t2：寵物也會掉下去（腳下沒地板就掉；掉完出現在玩家旁邊）；走路不會自己走出邊緣
  const sp0=window.stepPet;if(typeof sp0==='function')window.stepPet=function(dt){const s=S0,b=on()&&tbB();if(!b||!(b.sc==='up'||b.sc==='mid')){if(s.tbPF&&b){s.tbPF=null;const p=s.pet,P=s.P;p.x=clamp(P.x-90*P.face,40,1240);p.y=P.y+24;p.v=0}else s.tbPF=null;return sp0(dt)}
    try{const p=s.pet,P=s.P,T=s.t;
      if(s.tbPF){const F=s.tbPF;p.x=F.x;p.v=0;p.spit=-9;if(T-F.t0>=0.8&&!plFalling(b)){s.tbPF=null;petLand(b)}return}
      const x0=p.x;sp0(dt);
      if(plScript(b)){s.tbPF={t0:T,x:p.x,y:p.y,sc:1};return}
      if(!petFloor(b,p.x)){if(petFloor(b,x0)&&Math.abs(p.x-x0)<40){p.x=x0;p.v=0}else{s.tbPF={t0:T,x:p.x,y:p.y};sfx&&sfx('clank',0.2)}}
      if(!s.tbPF&&Math.abs(p.x-(P.x-118*P.face))>380&&!plFalling(b)){p.tbFar=(p.tbFar||0)+dt;if(p.tbFar>1.2){p.tbFar=0;s.tbPF={t0:T-0.5,x:p.x,y:p.y}}}else p.tbFar=0
    }catch(e){console.warn('[tabar pet]',e);s.tbPF=null;return sp0(dt)}};
  const os=window.shadowE;if(typeof os==='function')window.shadowE=function(x,y,r){const s=S0,E=s.tbE||0;if(s.tbPF&&r===26&&on()&&tbB()&&arguments.length<4)return;if(on()&&E>0&&tbB()&&s.P&&r===40&&arguments.length>=4){return os.call(this,x,y-E,r,arguments[3])}return os.apply(this,arguments)};
  const bb=window.drawBossBar;window.drawBossBar=function(b){if(b&&b.tb)return;return bb(b)};
  const ps=window.peacaStep;window.peacaStep=function(m,dt){if(m&&m.tbBug){try{stepBug(m,dt)}catch(e){console.warn('[tabar bug]',e);m.gone=true}return true}if(m&&m.tbBoss){if(m.hp<=0&&!m.dying)bossDie(m);return true}return ps?ps(m,dt):false};
  const pd=window.peacaDraw;window.peacaDraw=function(m,ents,SX,shy,t){const b=tbB();if(m&&m.tbBug){if(!m.gone){ents.push([m.y,()=>drawBug(m,SX(m.x),m.y+shy)]);if((m.h||0)<=4&&m.bs!=='fall'&&m.bs!=='die')shadowE(SX(m.x),m.y+shy,26)}return true}if(m&&m.tbBoss&&b&&!m.gone){const gy=GY(b);ents.push([gy,()=>drawTB(b,SX(m.x),gy+shy)]);if(!b.fin&&b.sc!=='up'&&!(b.sc==='mid'&&b.M)&&!(b.sc==='low'&&b.L))shadowE(SX(m.x),gy+shy,150);return true}return pd?pd(m,ents,SX,shy,t):false};
  const oh=window.m2Hurt;window.m2Hurt=function(v,x){if(on()&&tbB())v=v*K9.DMG;const r=oh(Math.round(v),x);return r};
  const dm=window.drawManual;if(dm)window.drawManual=function(){const r=dm.apply(this,arguments);try{T('配樂授權：第 9 關魔王戰〈Colossal Boss Battle Theme〉(Blackmoor Colossus Loop) by Matthew Pablo (OpenGameArt, CC-BY 3.0)',640,702,FN(12),[195,188,172],2,[0,0,0],'mm')}catch(e){}return r};
  const dr=window.drawResult;window.drawResult=function(){const r=dr.apply(this,arguments);try{if(mode==='result'&&RES&&RES.tbTO!=null){rrect(300,118,980,214,10,'rgba(28,18,22,0.97)','rgb(200,120,80)',2);
    T('時間到・破壞結算',640,150,FS(40),[255,190,150],4,[60,20,10],'mm');T(`破壞 ${RES.tbTO} 個部位　依破壞數給獎勵`,640,196,FS(20),[230,220,200],2,[0,0,0],'mm')}}catch(e){}return r};
}
window.__tbDbg={breakPlat:i=>breakPlat(tbB(),i),kneel:()=>startKneel(tbB()),b:()=>tbB()};
window.tabarStart=function(d){const i=STG.findIndex(g=>g&&g.id===SID);if(i<1)return false;m2Begin(i,d|0);return true};
let inst=false;
function install(){if(inst)return;if(typeof STAGES==='undefined'||typeof m2Assets!=='function'||typeof drawWorld!=='function'||typeof m2Hurt!=='function'||typeof SPW==='undefined'||!window.peacaDraw)return;
  inst=true;installTables();wrapAssets();wrapOnStage();wrapLoot();
  setTimeout(()=>{wrapHooks();wrapDrawWorld();wrapEnts();wrapHUD()},1500)}
install();addEventListener('load',install);let tries=0;const iv=setInterval(()=>{install();if(inst||++tries>100)clearInterval(iv)},50);
})();
