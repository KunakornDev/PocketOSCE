// Drawings for the Must know lectures of Medicine station 2 (Headache): sinusitis, tension headache, migraine
{
const{sv,p,e,r,t,k,kg,at,L,arr,tube,O,SK,SH,BN,RD,LV,PK,BL,YL,GR,WH}=Art._;
const lab=(x,y,s,a,X,Y)=>L(x+(a==='end'?5:a==='middle'?0:-5),y-6,X,Y,O,2.5)+t(x,y,s,a,'class="s"');
const big=(x,y,s,a,X,Y)=>L(x+(a==='end'?6:a==='middle'?0:-6),y-7,X,Y,O,2.5)+t(x,y,s,a);
// width of words in the drawing font, good enough to start a leader line at the end of a label
const tw=(s,f=20)=>[...s].reduce((a,c)=>a+(/[\u0E31\u0E34-\u0E3A\u0E47-\u0E4E]/.test(c)?0:c===' '?.3:/[A-Za-z0-9]/.test(c)?.58:.6),0)*f;
// LL: words start at x (left edge), leader runs from their right end to X,Y. LR: words end at x (right edge), leader runs from their left end
const LL=(x,y,s,X,Y,c)=>t(x,y,s,'start',c?'class="s"':'')+L(x+tw(s,c?17:20)+7,y-7,X,Y,O,2.5),LR=(x,y,s,X,Y,c)=>t(x,y,s,'end',c?'class="s"':'')+L(x-tw(s,c?17:20)-7,y-7,X,Y,O,2.5);
const tag=(x,y,w,s,f='#1d1a26')=>`<rect x="${x-w/2}" y="${y-20}" width="${w}" height="30" rx="15" fill="${f}"/>`+t(x,y+1,s,'middle','class="w" style="font-size:18px"');
// a smooth line through points
const smooth=P=>{let d=`M${P[0][0]} ${P[0][1]}`;for(let i=0;i<P.length-1;i++){const a=P[i-1]||P[i],b=P[i],c=P[i+1],f=P[i+2]||c;d+=`C${(b[0]+(c[0]-a[0])/6).toFixed(1)} ${(b[1]+(c[1]-a[1])/6).toFixed(1)} ${(c[0]-(f[0]-b[0])/6).toFixed(1)} ${(c[1]-(f[1]-b[1])/6).toFixed(1)} ${c[0]} ${c[1]}`}return d};
// ---------- sinusitis: how the illness runs day by day tells virus from bacteria ----------
const dx=d=>62+d*30.4,sy=s=>312-s*27,crv=(P,c)=>p(smooth(P.map(([d,s])=>[+dx(d).toFixed(1),+sy(s).toFixed(1)])),'none',c,6);
Art.sincourse=()=>sv(`${r(62,40,426,272,'#fff',6,'#d8d2e6',2)}
 ${k('peak',r(dx(3),41,dx(6)-dx(3),270,'#e6f5ec',0,'none',0)+t(dx(4.5),30,'วัน 3–6','middle','class="s" style="fill:#1f7a44"'))}
 ${k('d10',r(dx(10),41,dx(14)-dx(10),270,'#fdebed',0,'none',0)+p(`M${dx(10)} 40V312`,'none','#c4122f',3,'stroke-dasharray="7 7"')+t(dx(10),30,'วันที่ 10','middle','style="fill:#c4122f"'))}
 ${p('M62 40V312H490','none',O,3.5)}${[0,5,10,14].map(d=>p(`M${dx(d)} 312v8`,'none',O,3)+t(dx(d),342,d,'middle','class="s"')).join('')}${t(276,374,'วันที่ป่วย','middle','class="s"')}${t(70,62,'อาการมาก','start','class="s"')}
 ${k('viral',crv([[0,.5],[2,5.2],[4.5,7],[7,4.6],[10,1.7],[14,.5]],'#1f7a44')+t(dx(12),sy(2.2),'ไวรัส','middle','style="fill:#1f7a44"'))}
 ${k('pers',crv([[0,.5],[2,5.8],[4.5,7.9],[8,7.7],[11,8],[14,8.2]],'#c4122f')+t(dx(12),sy(9),'ไม่ดีขึ้นเลย','middle','style="fill:#c4122f"'))}
 ${k('dbl',crv([[0,.5],[2,4.6],[4,5.6],[6,3.3],[7,3],[8.6,5.2],[10.6,6.5],[14,6.2]],'#7b34d8')+t(dx(12),sy(4.9),'ดีแล้วแย่ลง','middle','style="fill:#7b34d8"'))}`,'0 0 520 390');
// ---------- sinusitis: washing the nose (the head seen from the front, tilted over a basin) ----------
Art.sinwash=()=>sv(`${p('M150 352C150 398 372 398 372 352Z','#dbe7ff')}${p('M132 352H390','none',O,5)}
 ${at(262,168,`${e(0,0,84,100,SK)}${p('M-84 -6A84 100 0 0 1 84 -6C58 -58 -58 -58 -84 -6Z','#5a3a2c')}
  ${e(-32,-18,8,9,'#1c1226','#1c1226',1)}${e(32,-18,8,9,'#1c1226','#1c1226',1)}${p('M0 -14V24M-17 30C-10 41 10 41 17 30','none',O,4)}
  ${e(-10,33,4.5,3.5,'#5a2d22','#5a2d22',1)}${e(10,33,4.5,3.5,'#5a2d22','#5a2d22',1)}`,1,40)}
 ${k('pos',p('M338 44C372 56 392 84 396 118','none','#5d596b',4)+p('M384 106L396 120L404 102','none','#5d596b',4)+t(250,30,'ก้มหน้า เอียงศีรษะ','middle'))}
 ${k('mouth',at(262,168,e(0,64,16,11,'#7a2f2a'),1,40)+LL(8,306,'อ้าปาก',206,226)+t(8,332,'กลั้นหายใจ','start'))}
 ${k('syr',at(229,186,`${r(-92,-11,76,22,'#fff',4,O,3.5)}${r(-92,-11,44,22,'#9fd0ff',4,O,3.5)}${p('M-16 0H0M-92 0H-120M-120 -13V13','none',O,5)}`,1,6)+t(8,120,'ฉีดเข้ารูบน','start')+LL(8,146,'ช้าๆ',112,166))}
 ${k('out',p('M246 206C250 240 254 290 256 338','none','#2f7fe0',7,'stroke-dasharray="1 15"')+e(256,346,7,5,'#2f7fe0','#2f7fe0',1)+p('M204 362H318','none','#2f7fe0',5)+LR(512,212,'ไหลออกรูล่าง',262,252))}
 ${k('nacl',r(416,262,74,90,'#eaf4ff',10)+r(438,246,30,18,'#fff',4,O,3.5)+t(453,302,'0.9%','middle','class="s"')+t(453,326,'NaCl','middle','class="s"'))}`,'0 0 520 400');
// ---------- sinusitis: where the infection can spread (the face from the front, the skull opened above the brow) ----------
Art.sincomp=()=>sv(`${p('M260 26C166 26 112 96 114 190C116 290 182 376 260 376C338 376 404 290 406 190C408 96 354 26 260 26Z',SK)}
 ${k('brain',p('M260 42C192 42 146 82 142 138C186 150 334 150 378 138C374 82 328 42 260 42Z','#f6c9c0','#dc9a8f',3)+p('M176 96C206 80 236 84 256 100M268 100C292 82 326 84 346 100M190 126C216 114 240 116 256 128','none','#dc9a8f',3)+p('M142 138C186 151 334 151 378 138','none','#c4122f',6)+e(214,96,15,13,'#c4122f','#7a0f1f',3))}
 ${p('M196 156C220 150 244 154 252 162V184C232 190 210 186 196 178ZM324 156C300 150 276 154 268 162V184C288 190 310 186 324 178Z','#8fd0ff')}
 ${k('bone',e(312,160,30,15,'#f08a84','#c4122f',3))}
 ${e(210,214,24,13,WH)}${e(210,214,7,8,'#1c1226','#1c1226',1)}
 ${k('eye',e(314,214,40,28,'#f08a84','#c4122f',3)+e(320,216,22,12,WH)+e(326,216,7,8,'#1c1226','#1c1226',1))}
 ${p('M260 176V262M240 270C248 282 272 282 280 270','none',O,4)}
 ${k('cav',p('M260 196L274 214L260 232L246 214Z','#7b34d8',O,3))}
 ${p('M182 250C200 242 226 246 232 262C234 286 212 300 192 294C178 284 176 264 182 250ZM338 250C320 242 294 246 288 262C286 286 308 300 328 294C342 284 344 264 338 250Z','#8fd0ff')}${p('M186 276C200 270 222 272 230 280C226 294 206 300 192 294Z','#c7dd5c')}
 ${p('M226 326C246 318 274 318 294 326','none',O,4)}
 ${LL(8,60,'สมอง',198,92)}${t(8,84,'เยื่อหุ้มสมอง','start','class="s"')}${LR(512,96,'กระดูกหน้าผาก',336,154,1)}
 ${LR(512,216,'เบ้าตา',356,214)}${LL(8,330,'cavernous',250,222)}${t(8,354,'sinus','start')}`,'0 0 520 400');
// ---------- sinusitis: the ear drum and the tuning fork ----------
const fork=(x,y,ro)=>at(x,y,p('M-7 -36V-10C-7 2 7 2 7 -10V-36M0 -1V28','none','#5d596b',5),1,ro);
const face=(x,y)=>e(x,y,40,46,SK)+e(x-14,y-6,4,5,'#1c1226','#1c1226',1)+e(x+14,y-6,4,5,'#1c1226','#1c1226',1)+p(`M${x-9} ${y+20}q9 7 18 0`,'none',O,3.5)+e(x-42,y+2,6,11,SK,O,3.5)+e(x+42,y+2,6,11,SK,O,3.5);
Art.earfork=()=>sv(`${e(122,170,94,100,'#ece6da',O,5)}${e(122,170,84,90,'#f6f1e7','#d9cfbd',3)}${p('M96 92C112 80 138 80 152 94','none','#d9b8a4',6)}
 ${k('tm',e(122,170,101,107,'none','#1b6fd0',4,'stroke-dasharray="3 9"')+t(122,318,'เยื่อแก้วหูขวา','middle'))}
 ${k('mal',p('M152 96L120 174','none','#c9b08e',11)+e(152,96,8,8,'#c9b08e','#9c8566',2)+e(120,174,6,6,'#c9b08e','#9c8566',2)+LR(300,66,'malleus',160,94,1))}
 ${k('cone',p('M122 178L150 252L182 228Z','#fff3b0','#e2c44d',3)+t(236,300,'cone of light','start','class="s"')+L(232,292,168,244,O,2.5))}
 ${k('weber',face(398,118)+fork(398,44,0)+p('M342 94q-10 10 0 22M454 94q10 10 0 22','none','#2f7fe0',4)+t(398,196,'Weber: ดังเท่ากัน','middle','class="s"'))}
 ${k('rinne',face(398,268)+fork(322,270,-90)+fork(488,270,-90)+t(318,244,'BC','middle','class="s"')+t(478,244,'AC','middle','class="s"')+t(398,346,'Rinne: AC ดังกว่า BC','middle','class="s"'))}`,'0 0 520 360');
// ---------- tension headache: the muscles to press, head seen from the side (face to the left) ----------
Art.ttmus=()=>sv(`${p('M236 400L232 330C220 324 196 322 186 306L184 286L176 280L184 272L180 258L158 246L182 206C176 160 196 90 270 64C330 44 410 70 426 140C434 190 414 228 392 244C388 290 396 350 410 400Z',SK)}
 ${e(206,202,7,5,'#1c1226','#1c1226',1)}${p('M194 186q13 -9 26 0','none',O,4)}${e(310,190,14,22,SH,O,3.5)}
 ${k('trap',p('M366 252C360 300 366 350 372 400H412C398 350 390 292 394 246Z','#f6a8a0','#c4122f',3)+LR(512,330,'ต้นคอ บ่า',404,326))}
 ${k('scm',p('M322 216C306 270 282 336 254 392','none','#c4122f',20)+p('M322 216C306 270 282 336 254 392','none','#f6a8a0',14)+LL(8,372,'ข้างคอ',262,352))}
 ${k('temp',p('M236 148C246 100 318 96 332 146Z','#f6a8a0','#c4122f',3)+LR(512,36,'ขมับ',304,108))}
 ${k('sub',e(386,244,21,13,'#e2574f','#c4122f',3)+LR(512,236,'ท้ายทอย',410,242))}
 ${k('band',p('M182 176C240 156 360 154 428 196','none','#e2574f',16,'stroke-opacity=".78"')+LL(8,36,'รัดรอบศีรษะ',214,160))}`,'0 0 520 400');
// ---------- the direct ophthalmoscope, seen from above: patient on the left looking far ahead, examiner coming in from the temple side ----------
const head=(x,y,ro,o)=>at(x,y,e(0,0,60,52,o?'none':SK,o?'#8d8799':O,o?3:4,o?'stroke-dasharray="7 7"':'')+p('M56 -8L75 0L56 8',o?'none':SK,o?'#8d8799':O,o?3:4,o?'stroke-dasharray="7 7"':'')+(o?'':r(56,13,28,16,'#1d1a26',4,O,2)),1,ro);
Art.ophth=()=>sv(`${e(110,170,60,52,SK)}${p('M166 162L185 170L166 178',SK)}${e(160,192,7,7,WH,O,3)}${e(160,148,7,7,WH,O,3)}${t(110,256,'ผู้ป่วย','middle')}
 ${k('far',p('M172 192H486','none','#5d596b',3,'stroke-dasharray="3 9"')+e(494,192,8,8,'#1d1a26')+t(506,170,'มองจุดไกล','end'))}
 ${k('rr',p('M368 240L166 187L166 197L364 254Z','#ffd23f','none',0,'fill-opacity=".55"')+e(161,192,5,5,'#ff4a2a','#7a0f1f',2)+LL(150,112,'red reflex',166,184,1))}
 ${k('ang',p('M252 192A92 92 0 0 1 249 216','none',O,3.5)+t(264,150,'เยื้องขมับเล็กน้อย','start','class="s"')+L(292,156,256,202,O,2.5))}
 ${k('in',head(262,242,195,1)+arr(342,286,300,276,'#1f7a44',5)+LL(120,334,'แล้วเลื่อนเข้าใกล้',238,290,1))}
 ${head(410,282,195)}${k('same',e(410,282,68,60,'none','#1b6fd0',4,'stroke-dasharray="3 9"')+t(410,372,'ตาขวา มือขวา ดูตาขวา','middle','class="s"'))}`,'0 0 520 386');
// ---------- what the ophthalmoscope shows: a normal disc and a swollen one (right eye: the disc is on the nose side, to the right) ----------
const vsl=(cx,cy,a,v,wob)=>{const D=[cx+44,cy],q=(dy,w,c,o)=>p(`M${D[0]} ${D[1]+o}C${D[0]-12} ${cy+dy*62+o} ${cx-58} ${cy+dy*(wob?92:84)+o} ${cx-104} ${cy+dy*40}`,'none',c,w)+p(`M${D[0]} ${D[1]+o}C${D[0]+12} ${cy+dy*44+o} ${D[0]+34} ${cy+dy*(wob?70:62)} ${D[0]+62} ${cy+dy*72}`,'none',c,w);
 return q(-1,v,'#7a1414',-3)+q(1,v,'#7a1414',3)+q(-1,a,'#e8463c',5)+q(1,a,'#e8463c',-5)};
Art.fundus=()=>sv(`<defs><radialGradient id="fnA"><stop offset="0" stop-color="#f6a650"/><stop offset="1" stop-color="#d4602a"/></radialGradient><radialGradient id="fnB"><stop offset="0" stop-color="#ffc9a8"/><stop offset=".55" stop-color="#ffb890" stop-opacity=".95"/><stop offset="1" stop-color="#f08a5a" stop-opacity="0"/></radialGradient><clipPath id="fnL"><circle cx="132" cy="164" r="106"/></clipPath><clipPath id="fnR"><circle cx="388" cy="164" r="106"/></clipPath></defs>
 ${e(132,164,108,108,'url(#fnA)',O,5)}${e(388,164,108,108,'url(#fnA)',O,5)}
 ${k('av',`<g clip-path="url(#fnL)">${vsl(132,164,3,4.6)}</g>`+t(52,34,'A:V 2:3','middle','class="s"')+L(58,42,86,96,O,2.5))}
 ${k('disc',e(176,164,25,28,'#ffe2a8','#e09a3e',3)+e(178,164,9,10,'#fff7e6','none',0)+t(188,34,'disc ขอบชัด','middle','class="s"')+L(184,42,178,134,O,2.5))}
 ${k('mac',e(92,164,14,12,'#b8481c','none',0)+e(92,164,3,3,'#ffd9a0','none',0)+t(52,304,'macula','middle','class="s"')+L(58,286,88,178,O,2.5))}
 ${k('vein',`<g clip-path="url(#fnR)">${vsl(388,164,3,8,1)}</g>`+t(330,304,'vein โป่ง','middle','class="s"')+L(336,286,356,236,O,2.5))}
 ${k('pap',e(432,164,50,52,'url(#fnB)','none',0)+e(432,164,24,26,'#ffc4a0','none',0)+t(412,34,'ขอบเบลอ บวมนูน','middle','class="s"')+L(424,42,430,112,O,2.5))}
 ${k('hem',p('M396 118l-12 -16M470 122l10 -18M386 206l-16 12M474 210l14 12M432 226l2 20','none','#a3122a',7)+t(462,304,'เลือดออก','middle','class="s"')+L(462,286,478,226,O,2.5))}
 ${tag(132,348,96,'ปกติ','#1f7a44')}${tag(388,348,150,'Papilledema','#c4122f')}`,'0 0 520 376');
// ---------- headache days and drug days in one month ----------
const day=d=>38+d*14.8,bar3=(y,segs)=>segs.map(([a,b,f])=>r(day(a),y,day(b)-day(a),34,f,0,'none',0)).join('')+r(38,y,444,34,'none',9,O,3)+[0,10,20,30].map(d=>t(day(d),y+56,d,'middle','class="s"')).join('');
const mark=(d,y,c)=>p(`M${day(d)} ${y-6}V${y+40}`,'none',c,4);
Art.hacal=()=>sv(`${t(38,30,'วันที่ปวดหัวใน 1 เดือน','start')}${bar3(42,[[0,4,'#cfeedd'],[4,15,'#ffe9a8'],[15,30,'#f8b9bf']])}
 ${k('d4',mark(4,42,'#8a5200')+t(day(4)+6,66,'≥ 4 ยาป้องกัน','start','class="s"'))}${k('d15',mark(15,42,'#c4122f')+t(day(15)+6,66,'≥ 15 chronic','start','class="s"'))}
 ${t(38,158,'วันที่กินยาแก้ปวดธรรมดา','start')}${bar3(170,[[0,15,'#cfeedd'],[15,30,'#f8b9bf']])}
 ${k('s15',mark(15,170,'#c4122f')+t(day(15)+6,194,'≥ 15 ใช้ยาเกิน','start','class="s"'))}${k('safe',r(day(0)+3,173,day(10)-day(0)-3,28,'#7fd3a2',7,'none',0)+t(day(5),194,'สัปดาห์ละ 2–3 วัน','middle','class="s"'))}
 ${t(38,286,'วันที่กิน triptan, ergotamine','start')}${bar3(298,[[0,10,'#cfeedd'],[10,30,'#f8b9bf']])}
 ${k('t10',mark(10,298,'#c4122f')+t(day(10)+6,322,'≥ 10 ใช้ยาเกิน','start','class="s"'))}`,'0 0 520 372');
// ---------- migraine: one attack from start to end ----------
Art.migphase=()=>sv(`${t(28,36,'ความปวด','start','class="s"')}${p('M24 20V290','none','#b9b3c4',3)}
 ${k('pro',r(24,300,112,42,'#d9d3f3',8,O,3)+t(80,327,'อาการเตือน','middle','class="s"'))}
 ${k('aura',r(136,300,74,42,'#ffe27a',8,O,3)+t(173,327,'Aura','middle','class="s"')+p('M146 262l9 -14l9 14l9 -14l9 14l9 -14','none','#e0a100',4.5)+t(173,372,'5–60 นาที','middle','class="s"'))}
 ${k('ha',r(210,300,196,42,'#f6a8a0',8,O,3)+t(308,327,'ปวดหัว','middle','class="s"')+t(308,372,'4–72 ชม.','middle','class="s"')+t(330,44,'ตุ๊บๆ คลื่นไส้ กลัวแสง','middle','class="s"'))}
 ${k('post',r(406,300,90,42,'#cfd8f5',8,O,3)+t(451,327,'หลังปวด','middle','class="s"'))}
 ${p(smooth([[24,282],[136,280],[200,270],[238,160],[284,76],[340,64],[384,96],[420,222],[452,272],[496,282]]),'none','#c4122f',6)}
 ${k('take',p(smooth([[224,204],[250,182],[284,226],[330,272],[372,280]]),'none','#1f7a44',5,'stroke-dasharray="9 7"')+`<g transform="translate(222 204) rotate(-30)"><rect x="-15" y="-7" width="30" height="14" rx="7" fill="#fff" stroke="${O}" stroke-width="3"/><path d="M0 -7v14" stroke="${O}" stroke-width="3"/></g>`+LL(34,110,'กินยาตอนเริ่มปวด',214,192))}`,'0 0 520 384');
// ---------- migraine: what happens in the head (seen from the side, face to the left) ----------
Art.migmech=()=>sv(`${p('M236 400L232 330C220 324 196 322 186 306L184 286L176 280L184 272L180 258L158 246L182 206C176 160 196 90 270 64C330 44 410 70 426 140C434 190 414 228 392 244C388 290 396 350 410 400Z',SK)}${e(206,202,7,5,'#1c1226','#1c1226',1)}
 ${p('M216 112C252 68 372 64 408 134C424 178 404 216 372 226C330 236 270 232 234 214C198 194 196 142 216 112Z','#f6c9c0','#dc9a8f',3)}${e(374,232,30,17,'#f0b5aa','#dc9a8f',3)}
 ${k('stem',p('M318 228C322 258 330 292 338 322','none','#dc9a8f',24)+p('M318 228C322 258 330 292 338 322','none','#f3c3b8',18)+LR(512,322,'ก้านสมอง',350,300)+t(512,346,'คลื่นไส้ กลัวแสง','end','class="s"'))}
 ${k('trig',e(302,170,17,13,'#ffd23f',O,3)+p('M298 176l6 -14l-2 10l6 -2l-8 14','#fff','#8a5200',2)+t(512,28,'สมองไวต่อสิ่งกระตุ้น','end','class="s"')+L(420,34,312,160,O,2.5))}
 ${k('ves',p('M228 118C252 90 302 78 342 80','none','#f8b5b0',24)+p('M228 118C252 90 302 78 342 80','none','#c4122f',9)+LL(8,40,'หลอดเลือดขยาย',246,96)+t(8,64,'และอักเสบ','start'))}
 ${k('tg',p('M298 256C274 232 248 184 242 124M310 262L324 262','none','#e0a100',5.5)+e(300,262,13,10,'#ffd23f',O,3)+LL(8,372,'trigeminal',290,266)+t(8,394,'nerve','start'))}
 ${k('cgrp',[[230,134],[246,118],[236,150],[254,134],[222,122],[250,150]].map(([x,y])=>e(x,y,4.5,4.5,'#7b34d8','#3d1a80',1.5)).join('')+LL(8,150,'CGRP',218,128))}
 ${k('csd',p('M398 140q-18 26 0 58M380 134q-20 31 0 70M362 132q-20 35 0 76','none','#e0a100',5)+arr(354,170,322,170,'#e0a100',5)+LR(512,150,'aura',406,162))}`,'0 0 520 404');
// ---------- measuring blood pressure by hand ----------
Art.bparm=()=>sv(`${p('M40 388H520','none','#b9b3c4',3)}${p('M112 112V330M112 270H226M124 270V386M216 270V386','none','#8d8799',8)}
 ${tube('M150 264H268',30,'#3d4a7a')}${tube('M268 264V356',28,'#3d4a7a')}${p('M256 378H306','none',O,16)}
 ${p('M130 128C122 180 124 232 132 264H198C204 212 200 164 188 128Z','#8f7ad9')}${r(147,112,20,20,SK,4)}${e(157,84,30,34,SK)}${e(146,80,3.5,4,'#1c1226','#1c1226',1)}
 ${r(292,214,232,14,'#c9b08e',4)}${tube('M182 146L272 200',24,SK)}${tube('M272 200H404',22,SK)}${e(418,198,15,11,SK)}
 ${k('rest',t(8,34,'นั่งพัก 5 นาที','start')+t(8,58,'พิงพนัก','start','class="s"')+t(8,80,'เท้าวางพื้น','start','class="s"'))}
 ${k('heart',p('M161 186C147 174 149 162 157 162C161 162 161 166 161 168C161 166 161 162 165 162C173 162 175 174 161 186Z','#e2574f','#c4122f',2)+p('M172 174H310','none','#c4122f',3.5,'stroke-dasharray="6 6"')+t(512,100,'cuff ระดับหัวใจ','end')+L(374,106,300,170,O,2.5))}
 ${k('cuff',p('M204.500 180.100L221.700 150.700L264 175.600L246.800 205Z','#2f4fa8')+p('M250 204C290 240 420 244 452 206','none','#1d1a26',4)+e(458,186,22,22,WH,O,4)+p('M458 186l10 -12','none','#c4122f',3.5)+LR(512,306,'เหนือข้อพับ 2–3 cm',258,208,1))}
 ${k('pal',e(384,186,7,11,'#f0c2a0',O,3)+e(398,186,7,11,'#f0c2a0',O,3)+LR(512,146,'คลำ radial pulse',402,176,1))}
 ${k('steth',e(272,214,9,9,'#5d596b',O,3)+p('M272 223C278 262 332 280 376 276','none','#5d596b',4.5)+LR(512,346,'หูฟังที่ brachial artery',330,274,1))}
 ${k('twice',t(512,378,'วัดซ้ำหลัง 1–2 นาที','end','class="s"'))}`,'0 0 520 400');
}
