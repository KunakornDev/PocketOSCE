// Drawings for the Must know lectures of Medicine station 1 (Neuro): tremor, ataxia, weakness
{
const{sv,p,e,r,t,k,kg,at,L,arr,tube,O,SK,SH,BN,RD,LV,PK,BL,YL,GR,WH}=Art._;
// a label with a thin line to the part it names; a = 'start' (text to the right of x) or 'end'
const lab=(x,y,s,a,X,Y)=>L(x+(a==='end'?5:-5),y-6,X,Y,O,2.5)+t(x,y,s,a,'class="s"');
const tag=(x,y,w,s,f='#1d1a26')=>`<rect x="${x-w/2}" y="${y-20}" width="${w}" height="30" rx="15" fill="${f}"/>`+t(x,y+1,s,'middle','class="w" style="font-size:18px"');
const zig=(x,y,c='#c91d33',w=4)=>p(`M${x} ${y}q5 -11 10 0t10 0t10 0`,'none',c,w);
const dot=(x,y,f='#1c1226',c='#1c1226')=>e(x,y,2.8,2.8,f,c,1.5);
// ---------- Parkinson: the left half of the brain is healthy, the right half has the disease ----------
Art.pdbrain=()=>sv(`${p('M300 26C176 18 84 98 86 196C88 258 146 296 212 292C236 296 252 318 258 372H342C348 318 364 296 388 292C454 296 512 258 514 196C516 98 424 18 300 26Z','#f6c9c0')}
 ${p('M300 30V170','none','#dc9a8f',4)}${p('M270 152C284 138 316 138 330 152C318 163 282 163 270 152Z','#fff4f1','#dc9a8f',3)}
 ${k('st',p('M196 150C226 126 262 150 256 196C246 226 206 222 190 196C184 178 186 162 196 150Z','#a98df0')+p('M404 150C374 126 338 150 344 196C354 226 394 222 410 196C416 178 414 162 404 150Z','#ddd4f6'))}
 ${k('da',p('M270 298C252 272 232 244 228 218','none','#e0a100',8)+[0,1,2,3,4].map(i=>e(266-i*8.6,292-i*16.5,6.5,6.5,YL,O,2)).join(''))}
 ${k('dax',p('M328 300C348 272 368 244 372 218','none','#b9b3c4',3,'stroke-dasharray="5 8"')+e(354,262,6.5,6.5,YL,O,2))}
 ${k('sn',p('M250 326C252 298 292 294 297 322C294 350 254 354 250 326Z','#4a3560')+[0,1,2,3,4,5,6].map(i=>e(259+i*5.4,316+(i%2)*14+(i%3)*2,3.4,3.4,'#120b1a','#120b1a',1)).join(''))}
 ${k('snx',p('M350 326C348 298 308 294 303 322C306 350 346 354 350 326Z','#ece6f4')+e(320,316,3.4,3.4,'#120b1a','#120b1a',1)+e(336,332,3.4,3.4,'#120b1a','#120b1a',1)+[0,1,2,3,4].map(i=>e(311+i*7.5,334-(i%2)*16,3.4,3.4,'none','#9b90ad',1.6)).join(''))}
 ${tag(150,50,104,'ปกติ','#1f7a44')}${tag(452,50,132,'Parkinson','#c4122f')}
 ${lab(118,132,'striatum','start',204,152)}${t(220,262,'dopamine','end','class="s"')}${t(382,262,'dopamine น้อย','start','class="s"')}
 ${t(300,396,'substantia nigra','middle','class="s"')}
 ${k('ok',t(150,96,'ขยับลื่น','middle','style="fill:#1f7a44"'))}${k('res',t(452,96,'ช้า แข็ง สั่น','middle','style="fill:#c4122f"'))}`);
// ---------- Parkinson: the patient seen from the side (drawn narrow, so that the words stay large on a phone) ----------
const big=(x,y,s,a,X,Y)=>L(x+(a==='end'?6:-6),y-7,X,Y,O,2.5)+t(x,y,s,a);
Art.pdman=()=>sv(`${at(-116,-2,`${p('M176 374H438','none','#8d8799',4)}${[0,1,2,3].map(i=>p(`M${184+i*20} 384h9`,'none','#8d8799',4)).join('')}
 ${k('gait',tube('M268 238C262 268 258 290 262 306C258 330 252 350 250 362',25,'#4b4458')+p('M240 368H276','none',O,13)+tube('M272 238C284 266 292 288 294 304C298 326 300 346 302 360',25,'#5a5368')+p('M296 368H332','none',O,13))}
 ${k('post',tube('M302 120C298 162 284 204 270 238',56,'#5a8de0'))}
 ${k('arm',tube('M300 130C304 152 310 172 318 190',25,'#4a7fd6')+tube('M318 190C330 200 342 208 354 214',17,SK))}
 ${k('hand',e(360,217,11,11,SK,O,3.5)+zig(374,203)+zig(376,233))}
 ${k('face',e(318,78,31,33,SK)+p('M290 70C292 44 328 36 346 58','none','#6b6475',9)+e(332,74,3,3,O,O,1)+p('M326 62h13','none',O,3))}
 ${k('voice',p('M334 93h11','none',O,3.5)+p('M356 86q5 7 0 14M365 81q8 12 0 24','none','#8d8799',3))}
 ${k('bal',arr(238,186,206,186,'#c91d33',6)+p('M254 148C240 170 240 204 254 226','none','#c91d33',4,'stroke-dasharray="3 8"'))}`,1.15)}
 ${big(150,60,'หน้านิ่ง','end',220,76)}${big(338,60,'พูดเบา','start',290,100)}
 ${big(130,140,'ตัวงอ','end',204,176)}${big(338,150,'แขนไม่แกว่ง','start',256,186)}
 ${t(106,222,'ทรงตัวไม่ดี','end')}${big(350,262,'มือสั่นตอนพัก','start',322,248)}
 ${big(326,384,'ก้าวสั้น ซอยเท้า','start',250,392)}`,'0 0 480 452');
// ---------- three spirals and two lines of writing ----------
const spiral=(cx,cy,R,turns,f)=>{let d='';for(let i=0;i<=turns*48;i++){const a=i/48*2*Math.PI,q=i/(turns*48),[x,y]=f(q*R,a,i);d+=(i?'L':'M')+(cx+x).toFixed(1)+' '+(cy+y).toFixed(1)}return d};
const loops=(x,y,n,sz,wob)=>{let d=`M${x} ${y}`;for(let i=0;i<n;i++){const s=sz(i),w=wob?Math.sin(i*2.3)*3:0;d+=`c${(s*.5).toFixed(1)} ${(-s*1.6+w).toFixed(1)} ${(-s*.5).toFixed(1)} ${(-s*1.6-w).toFixed(1)} ${(s*.2).toFixed(1)} ${(-s*.2).toFixed(1)}s${(s*.5).toFixed(1)} ${(s*.4+w).toFixed(1)} ${(s*.9).toFixed(1)} ${(s*.2).toFixed(1)}`}return d};
Art.spirals=()=>sv(`${[110,300,490].map(x=>r(x-88,14,176,300,'#fff',14,'#d8d2e6',2)).join('')}
 ${k('pd',p(spiral(110,112,30,4,(q,a)=>[q*Math.cos(a),q*Math.sin(a)]),'none','#26130f',3)+p(loops(48,248,7,i=>15-i*1.7),'none','#26130f',3)+t(110,290,'Parkinson','middle','class="s"')+t(110,340,'เล็ก แน่น วาดช้า')+t(110,366,'ตัวหนังสือเล็กลงเรื่อยๆ','middle','class="s"'))}
 ${k('et',p(spiral(300,112,74,3,(q,a,i)=>{const w=q+Math.sin(i*.9)*4.5;return[w*Math.cos(a),w*Math.sin(a)]}),'none','#26130f',3)+p(loops(232,250,5,i=>17,1),'none','#26130f',3)+t(300,290,'Essential tremor','middle','class="s"')+t(300,340,'ใหญ่ หยักสม่ำเสมอ')+t(300,366,'ตัวหนังสือใหญ่และหยัก','middle','class="s"'))}
 ${k('cb',p(spiral(490,112,74,3,(q,a,i)=>{const w=q+[0,9,-7,14,-11,6,-13,10][Math.floor(i/11)%8]*(q/60);return[w*Math.cos(a),w*Math.sin(a)]}),'none','#26130f',3)+t(490,290,'Cerebellum','middle','class="s"')+t(490,340,'เกินแนว ไม่ต่อเนื่อง')+p('M424 240l22 -14l14 20l26 -22l18 18l30 -12','none','#26130f',3))}`,'0 0 600 380');
// ---------- levodopa: early years the good range is wide, later it is narrow ----------
const wave=(x0,x1,y0,amp,n)=>{let d='';for(let x=x0;x<=x1;x+=4){const q=(x-x0)/(x1-x0)*n,ph=q-Math.floor(q),v=ph<.22?ph/.22:1-(ph-.22)/.78;d+=(x===x0?'M':'L')+x+' '+(y0-amp*(v-.45)).toFixed(1)}return d};
const pill=(x,y)=>`<g transform="translate(${x} ${y}) rotate(-30)"><rect x="-13" y="-6" width="26" height="12" rx="6" fill="#fff" stroke="${O}" stroke-width="3"/><path d="M0 -6v12" stroke="${O}" stroke-width="3"/></g>`;
Art.ldopa=()=>sv(`${k('early',r(64,40,516,138,'#fff',12,'#d8d2e6',2)+r(66,66,512,84,'#bfe8cb',0,'none',0)+p(wave(80,566,110,34,3),'none','#1b4fd0',5)+t(72,30,'ปีแรกๆ ช่วงที่ขยับได้ดียังกว้าง','start')
  +k('on',p('M82 158V166H116V158','none','#26130f',2.5)+t(124,170,'เริ่มออกฤทธิ์ใน 30 นาที','start','class="s"')))}
 ${k('dose',[80,242,404].map(x=>pill(x,198)).join('')+t(426,204,'กินยา','start','class="s"'))}
 ${k('dur',p('M100 198H222M108 192l-8 6l8 6M214 192l8 6l-8 6','none','#26130f',2.5)+t(161,222,'ราว 4 ชม.','middle','class="s"'))}
 ${k('late',r(64,256,516,138,'#fff',12,'#d8d2e6',2)+r(66,306,512,36,'#bfe8cb',0,'none',0)+p(wave(80,566,326,96,3),'none','#1b4fd0',5)+t(72,246,'หลายปีต่อมา ช่วงที่ขยับได้ดีแคบลง','start')
  +k('dys',[116,278,440].map(x=>e(x,279,16,12,'none','#c4122f',4)).join('')+t(142,274,'ตัวขยับเอง','start','class="s" style="fill:#c4122f"'))
  +k('off',[232,394,556].map(x=>e(x,369,15,11,'none','#b06a00',4)).join('')+t(254,384,'ยาหมดฤทธิ์','start','class="s" style="fill:#8a5200"')))}`);
// ---------- essential tremor: the patient seen from the front ----------
Art.etman=()=>sv(`${at(-60,10,`${p('M246 148C246 132 354 132 354 148L346 262H254Z','#8f7ad9')}
 ${k('hands',tube('M252 152C226 168 204 186 182 204',24,'#7b66c8')+tube('M348 152C374 168 396 186 418 204',24,'#7b66c8')+e(172,212,13,13,SK,O,3.5)+e(428,212,13,13,SK,O,3.5)+p('M420 170h30l-4 36h-22Z','#cfe9ff',O,3)+zig(126,196)+zig(128,228)+zig(446,150)+zig(452,228)+p('M428 162l-6 -12M440 160l2 -13M452 164l9 -10','none','#4a7fd6',3))}
 ${k('head',e(300,84,34,37,SK)+p('M268 76C270 44 330 44 332 76','none','#6b6475',10)+e(288,84,3,3,O,O,1)+e(312,84,3,3,O,O,1)+p('M250 66q-9 18 0 36M350 66q9 18 0 36','none','#c91d33',4))}
 ${k('voice',p('M291 102q9 6 18 0','none',O,3.5)+p('M330 110q12 4 20 -4M334 122q14 4 26 -6','none','#c91d33',3.5))}`)}
 ${big(170,58,'ศีรษะสั่น','end',192,82)}${big(322,134,'เสียงสั่น','start',296,128)}
 ${t(240,310,'มือสองข้างสั่นเท่ากัน','middle')}
 ${k('worse',r(8,330,226,100,'#fde3e3',14,'#c4122f',2.5)+t(121,362,'แย่ลง','middle','style="fill:#8f0f22"')+t(121,390,'กาแฟ เครียด','middle','class="s" style="fill:#8f0f22"')+t(121,414,'อดนอน','middle','class="s" style="fill:#8f0f22"'))}
 ${k('better',r(246,330,226,100,'#dff3e4',14,'#1f7a44',2.5)+t(359,362,'ดีขึ้นชั่วคราว','middle','style="fill:#14592f"')+t(359,390,'เหล้า','middle','class="s" style="fill:#14592f"')+t(359,414,'ห้ามใช้เป็นยา','middle','class="s" style="fill:#14592f"'))}`,'0 0 480 440');
// ---------- cerebellar stroke: the back of the skull seen from the side, front of the head to the left ----------
Art.postfossa=()=>sv(`${p('M150 16H506V84C420 104 300 110 244 98C200 90 170 60 150 16Z','#f9ddd7','#e6b3aa',3)}
 ${k('box',p('M508 92C524 220 474 362 352 428','none','#8a7a57',20)+p('M508 92C524 220 474 362 352 428','none','#e9dcbd',13)+p('M250 112C330 116 420 110 500 96','none','#8d8799',6))}
 ${k('stem',p('M200 100H246C254 140 256 190 250 240C246 290 240 340 238 436H198C198 380 198 350 194 322C150 310 140 220 170 178C186 160 196 136 200 100Z','#f6d7b0'))}
 ${k('cer',p('M262 150C300 112 420 110 462 160C500 210 492 300 440 340C390 372 300 360 268 310C262 290 290 250 292 226C290 200 262 180 262 150Z','#e88f86')+p('M300 160C350 138 420 144 452 178M306 196C360 176 430 186 464 220M312 262C360 240 420 250 462 262','none','#b9544d',4))}
 ${k('inf',p('M318 300C356 262 450 266 464 298C456 340 400 360 346 352C326 342 310 322 318 300Z','#5d3557',O,3)+t(392,322,'ขาดเลือด','middle','class="w s"'))}
 ${k('v4',p('M254 186L292 226L250 268Z','#8fd0ff',O,3))}
 ${k('hydro',p('M250 184C248 150 246 124 242 100','none','#3d95dc',6)+arr(236,92,224,52,'#3d95dc',5)+t(214,40,'น้ำไขสันหลังคั่ง','middle','class="s" style="fill:#1b5fa3"'))}
 ${k('art',p('M184 436C178 384 168 344 152 318C130 282 130 222 158 180C172 160 184 136 190 104','none','#e2333f',7)
  +k('sca',p('M176 152C230 126 300 108 368 124','none','#e2333f',6))+k('aica',p('M134 262C190 262 250 296 298 322','none','#e2333f',6))+k('pica',p('M166 344C214 392 300 404 372 372C404 358 428 338 446 316','none','#e2333f',6)+p('M204 370l16 18M220 370l-16 18','none',O,5)))}
 ${k('swell',arr(332,262,298,238,'#c91d33',7)+arr(306,300,258,292,'#c91d33',7))}
 ${t(388,212,'Cerebellum')}${t(202,236,'ก้านสมอง','middle','class="s"')}
 ${lab(120,140,'SCA','end',176,152)}${lab(112,206,'ventricle 4','end',258,226)}${lab(112,270,'AICA','end',136,262)}${lab(118,356,'PICA','end',168,346)}
 ${t(404,90,'tentorium','middle','class="s"')}${t(512,430,'กระดูกท้ายทอย','end','class="s"')}`,'0 0 520 440');
// ---------- why a cerebellar lesion shows on the same side: the path crosses twice (seen from behind) ----------
Art.dblcross=()=>sv(`${p('M260 20V430','none','#b9b3c4',3,'stroke-dasharray="6 8"')}${tag(70,36,96,'ซ้าย','#5d596b')}${tag(450,36,96,'ขวา','#5d596b')}
 ${r(84,58,150,74,'#f6c9c0',30)}${r(286,58,150,74,'#f6c9c0',30)}${t(159,102,'สมองใหญ่ซ้าย','middle','class="s"')}${t(361,102,'สมองใหญ่ขวา','middle','class="s"')}
 ${e(170,238,62,42,'#e88f86')}${k('les',e(350,238,62,42,'#5d3557')+t(350,244,'รอยโรค','middle','class="w s"'))}${t(170,244,'cerebellum','middle','class="s"')}
 ${k('x1',p('M330 200C300 170 230 160 196 134','none','#1b6fd0',7)+arr(210,144,190,130,'#1b6fd0',7)+t(318,168,'ไขว้ครั้งที่ 1','start','style="fill:#1b6fd0"'))}
 ${k('x2',p('M118 132C56 176 44 262 104 304C190 352 320 346 392 372','none','#d97800',7)+arr(378,366,398,376,'#d97800',7)+t(252,384,'ไขว้ครั้งที่ 2','middle','style="fill:#b06000"'))}
 ${k('limb',e(410,398,15,15,SK,O,3.5)+tube('M424 392C448 380 470 372 492 370',16,SK)+zig(430,356)+zig(446,418)+t(404,430,'แขนขาขวาเสีย','end'))}
 ${e(104,410,13,13,SK,O,3.5)+tube('M92 406C72 398 50 394 28 394',14,SK)}`,'0 0 520 440');
// ---------- the cerebellum from behind: the middle part steers the trunk, each side steers its own limbs ----------
Art.cbmap=()=>sv(`${k('hl',p('M236 74C150 40 36 100 30 196C26 280 110 334 236 316Z','#f0a59b')+p('M70 150C120 120 180 120 226 140M52 204C110 176 176 178 226 196M70 258C120 238 180 240 226 254','none','#c46a61',4))}
 ${k('hr',p('M284 74C370 40 484 100 490 196C494 280 410 334 284 316Z','#e2776d')+p('M450 150C400 120 340 120 294 140M468 204C410 176 344 178 294 196M450 258C400 238 340 240 294 254','none','#a8443c',4))}
 ${k('ver',p('M260 58C290 70 296 130 292 196C296 262 290 322 260 336C230 322 224 262 228 196C224 130 230 70 260 58Z','#a98df0')+p('M236 120H284M232 170H288M232 222H288M236 274H284','none','#6a4fc0',4))}
 ${t(260,34,'Vermis')}${t(114,204,'ซ้าย','middle','class="s"')}${t(408,204,'Hemisphere ขวา','middle','class="s"')}
 ${k('ver',r(6,350,250,84,'#efe9ff',14,'#6a4fc0',2.5)+t(131,380,'Vermis: ลำตัว','middle','style="fill:#4a34a0"')+t(131,410,'นั่งเซ เดินขากว้าง','middle','class="s" style="fill:#4a34a0"'))}
 ${k('hr',r(264,350,250,84,'#fde3e3',14,'#a8443c',2.5)+t(389,380,'Hemisphere: แขนขา','middle','style="fill:#8f0f22"')+t(389,410,'ข้างเดียวกับรอยโรค','middle','class="s" style="fill:#8f0f22"'))}`,'0 0 520 440');
// ---------- periodic paralysis: potassium leaves the blood and goes into the muscle cell ----------
const K1=(x,y,f='#7b34d8')=>e(x,y,17,17,f,O,3)+t(x,y+7,'K','middle','class="w"');
const chip=(x,y,w,s,f,c)=>`<rect x="${x-w/2}" y="${y-22}" width="${w}" height="34" rx="17" fill="${f}" stroke="${O}" stroke-width="3"/>`+t(x,y+2,s,'middle',`class="s" style="fill:${c||'#1d1a26'}"`);
Art.kshift=()=>sv(`${k('blood',r(14,150,150,196,'#f8c9c4',20,'#c4122f',4)+t(89,140,'ในเลือด','middle')+K1(60,200,'#b69cf0')+K1(112,290,'#b69cf0')+t(89,372,'K ต่ำ','middle','style="fill:#c4122f"'))}
 ${k('cell',r(262,120,246,226,'#f3a59b',26)+[176,228,280].map(y=>p(`M284 ${y}H486`,'none','#e88f86',5)).join('')+t(385,110,'ในเซลล์กล้ามเนื้อ','middle')+[[300,160],[352,204],[420,156],[470,208],[310,258],[376,300],[440,262],[480,310]].map(q=>K1(q[0],q[1])).join(''))}
 ${k('pump',r(232,196,60,74,GR,14)+t(262,228,'Na-K','middle','class="w s"')+t(262,250,'pump','middle','class="w s"')+arr(168,232,228,232,'#7b34d8',9))}
 ${k('ins',chip(100,38,188,'แป้ง ของหวาน insulin',YL)+arr(150,58,238,192,'#d98a00',5))}
 ${k('thy',chip(288,38,144,'ไทรอยด์เป็นพิษ','#ffb27a')+arr(284,56,268,190,'#c25a00',5))}
 ${k('rest',chip(442,38,144,'พักหลังออกแรง','#bfe3ff')+arr(420,56,292,196,'#2a78c4',5))}
 ${k('weak',r(180,362,328,70,'#fff',14,'#26130f',3)+t(344,390,'กล้ามเนื้อกระตุ้นไม่ติด','middle')+t(344,418,'อ่อนแรงสองข้าง ไม่ชา','middle','class="s"'))}
 ${k('back',p('M262 300C240 340 200 352 168 320','none','#7b34d8',5,'stroke-dasharray="7 8"')+arr(180,332,164,314,'#7b34d8',5)+t(84,412,'หายแล้ว K','middle','class="s" style="fill:#5a22a8"')+t(84,434,'ไหลกลับออกมา','middle','class="s" style="fill:#5a22a8"'))}`,'0 0 520 440');
// ---------- EKG: normal beat against the beat of low potassium ----------
const beat=(x,y,o)=>{const{st=0,tt=22,u=0}=o;return`M${x} ${y}h14q9 -13 18 0h12l5 5l9 -62l9 74l6 -${17-st}h${st?18:14}q${st?10:14} -${tt*2} ${st?24:28} ${st?-st+2:0}${u?`q10 6 16 ${0}q12 -${u*2} 24 0`:'h20'}h${u?10:24}`};
Art.ekgk=()=>sv(`${[60,250].map(y=>r(10,y,500,150,'#fff8f2',14,'#f0c9b0',2)+[0,1,2,3,4,5,6,7,8,9,10,11].map(i=>p(`M${40+i*40} ${y+6}v138`,'none','#f6ddca',1.5)).join('')+[0,1,2].map(i=>p(`M16 ${y+38+i*38}h488`,'none','#f6ddca',1.5)).join('')).join('')}
 ${k('nl',p([0,1,2].map(i=>beat(24+i*160,168,{}).replace(/^M/,i?'L':'M')).join(''),'none','#1d1a26',3.5)+t(20,50,'ปกติ','start'))}
 ${k('low',p([0,1,2].map(i=>beat(24+i*160,350,{st:10,tt:4,u:19}).replace(/^M/,i?'L':'M')).join(''),'none','#1d1a26',3.5)+t(20,240,'K ต่ำ','start','style="fill:#c4122f"')
  +k('t',e(118,352,17,15,'none','#1b6fd0',3.5)+t(110,300,'T แบน','middle','class="s" style="fill:#1b6fd0"'))
  +k('st',p('M252 374h34','none','#d97800',5)+t(270,396,'ST ต่ำลง','middle','class="s" style="fill:#b06000"'))
  +k('u',e(484,336,22,24,'none','#c4122f',4)+t(440,286,'U wave','middle','style="fill:#c4122f"')))}`,'0 0 520 410');
// ---------- weak on both sides: where the weakness is tells the disease ----------
const man=(cx,hi)=>{const B='#e3def0',H='#e2574f',c=n=>hi.includes(n)?H:B;return e(cx,36,17,18,hi.includes('face')?'#f3b0aa':SK,O,3)
 +tube(`M${cx-24} 68L${cx-38} 112`,15,c('ua'))+tube(`M${cx-38} 112L${cx-48} 158`,13,c('fa'))+tube(`M${cx+24} 68L${cx+38} 112`,15,c('uar'))+tube(`M${cx+38} 112L${cx+48} 158`,13,c('far'))
 +tube(`M${cx-12} 162L${cx-14} 214`,18,c('th'))+tube(`M${cx-14} 214L${cx-16} 268`,15,c('lg'))+tube(`M${cx+12} 162L${cx+14} 214`,18,c('thr'))+tube(`M${cx+14} 214L${cx+16} 268`,15,c('lgr'))
 +`<rect x="${cx-25}" y="58" width="50" height="108" rx="14" fill="${B}" stroke="${O}" stroke-width="3.5"/>`+(hi.includes('low')?`<path d="M${cx-23} 112H${cx+23}V152Q${cx+23} 164 ${cx+11} 164H${cx-11}Q${cx-23} 164 ${cx-23} 152Z" fill="${H}"/>`+p(`M${cx-46} 110H${cx+46}`,'none',O,3.5,'stroke-dasharray="5 5"'):'')};
const cap=(cx,col,a,b,c,d)=>t(cx,306,a,'middle',`style="fill:${col}"`)+t(cx,330,b,'middle',`style="fill:${col}"`)+t(cx,360,c,'middle','class="s"')+t(cx,384,d,'middle','class="s"');
Art.weakmap=()=>sv(`${k('pp',man(68,['ua','uar','th','thr'])+cap(68,'#5a22a8','Periodic','paralysis','ต้นแขนต้นขา','ไม่ชา'))}
 ${k('gbs',man(196,['fa','far','lg','lgr'])+arr(172,262,172,206,'#1b6fd0',5)+arr(220,262,220,206,'#1b6fd0',5)+cap(196,'#1b5fa3','Guillain-','Barré','ปลายก่อน ไล่ขึ้น','ชา'))}
 ${k('cord',man(324,['th','thr','lg','lgr','low'])+cap(324,'#a3122a','Spinal','cord','ต่ำกว่าระดับ','ปัสสาวะไม่ออก'))}
 ${k('cva',man(452,['uar','far','thr','lgr','face'])+cap(452,'#8a5200','Stroke','','ครึ่งซีก','หน้าเบี้ยว'))}`,'0 0 520 400');
}
