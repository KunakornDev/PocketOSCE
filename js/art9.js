// Drawings for the Must know lectures of Medicine station 3 (Chest pain)
{
const{sv,p,e,r,t,k,at,L,arr,tube,O,SK,SH,RD,LV,PK,BL,YL,GR,WH}=Art._;
const tw=(s,f=20)=>[...s].reduce((a,c)=>a+(/[\u0E31\u0E34-\u0E3A\u0E47-\u0E4E]/.test(c)?0:c===' '?.3:/[A-Za-z0-9]/.test(c)?.58:.6),0)*f;
const LL=(x,y,s,X,Y,c)=>t(x,y,s,'start',c?'class="s"':'')+L(x+tw(s,c?17:20)+7,y-7,X,Y,O,2.5),LR=(x,y,s,X,Y,c)=>t(x,y,s,'end',c?'class="s"':'')+L(x-tw(s,c?17:20)-7,y-7,X,Y,O,2.5);
Object.assign(Art._,{tw,LL,LR});
// one heartbeat: st = height of the ST segment, T = height of the T wave, pr = depth of the PR segment
const beat=(x,y,{st=0,T=22,pr=0,q=0,R=70}={},c=O,w=4.5)=>p(`M${x} ${y}h14q9 -18 18 0${pr?`v${pr}h12v${-pr}`:'h12'}l5 ${q||6}l9 ${-R}l10 ${R+16}l6 ${-22-st+(q?-q+6:0)}h26q15 ${-T} 32 ${st}h16`.replace(/v-?\d+h12v-?\d+/,m=>m),'none',c,w);
const grid=(x,y,w,h)=>{let g=r(x,y,w,h,'#fff5f3',6,'#f0b9b0',2);for(let i=x+20;i<x+w;i+=20)g+=p(`M${i} ${y}v${h}`,'none','#f6d3cc',1.5);for(let j=y+20;j<y+h;j+=20)g+=p(`M${x} ${j}h${w}`,'none','#f6d3cc',1.5);return g};
Art.stej=()=>sv(`${grid(14,34,238,140)}${grid(268,34,238,140)}${grid(14,220,238,140)}${grid(268,220,238,140)}
 ${k('ok',beat(56,132)+t(133,202,'ปกติ','middle'))}
 ${k('ste',beat(310,140,{st:42,T:20},'#c4122f',5.5)+p('M282 140H500','none','#5d596b',2.5,'stroke-dasharray="6 6"')+p('M402 140V100','none','#1b6fd0',4)+t(387,202,'ST elevation','middle'))}
 ${k('j',e(388,98,8,8,'none','#1b6fd0',4)+LL(278,60,'J point',384,92,1))}
 ${k('std',beat(56,298,{st:-26,T:-8},'#c4122f',5.5)+p('M24 298H244','none','#5d596b',2.5,'stroke-dasharray="6 6"')+t(133,388,'ST depression','middle'))}
 ${k('tw',beat(310,306,{st:0,T:-44},'#c4122f',5.5)+t(387,388,'T กลับหัว','middle'))}`,'0 0 520 400');
// where the extra leads go: chest from the front and from the back
const torso=(x,b)=>at(x,0,`${p('M0 40C28 44 30 60 44 70C92 76 108 96 112 140L116 330H-116L-112 140C-108 96 -92 76 -44 70C-30 60 -28 44 0 40Z',SK)}${b?p('M0 74V322','none',SH,5,'stroke-dasharray="3 14"')+p('M-74 126C-40 128 -24 170 -40 214C-66 206 -80 170 -74 126ZM74 126C40 128 24 170 40 214C66 206 80 170 74 126Z','#ecbf9a',SH,3):p('M-8 88V206M8 88V206','none',SH,4)+p('M-40 92C-60 88 -84 96 -96 104M40 92C60 88 84 96 96 104','none',SH,4)+e(-52,178,6,5,'#c98a6c','none',0)+e(52,178,6,5,'#c98a6c','none',0)}`);
const pt=(x,y,s,f)=>e(x,y,14,14,f,O,3)+t(x,y+6,s,'middle','class="w" style="font-size:15px"');
Art.leadpos=()=>sv(`${torso(130)}${torso(390,1)}
 ${k('ant',pt(116,150,'V1','#1b6fd0')+pt(146,150,'V2','#1b6fd0')+pt(164,176,'V3','#1b6fd0')+pt(184,204,'V4','#1b6fd0'))}
 ${k('lat',pt(212,206,'V5','#1f7a44')+pt(238,208,'V6','#1f7a44'))}
 ${k('rv',pt(76,204,'4R','#7b34d8')+LL(8,380,'V4R: ดู RV',76,222))}
 ${k('post',pt(296,206,'V7','#c4122f')+pt(326,208,'V8','#c4122f')+pt(362,210,'V9','#c4122f')+LR(512,380,'V7–V9: ดูด้านหลัง',330,226))}
 ${t(130,24,'ด้านหน้า','middle','class="s"')}${t(390,24,'ด้านหลัง','middle','class="s"')}`,'0 0 520 392');
// troponin over time
const sm=P=>{let d=`M${P[0][0]} ${P[0][1]}`;for(let i=0;i<P.length-1;i++){const a=P[i-1]||P[i],b=P[i],c=P[i+1],f=P[i+2]||c;d+=`C${(b[0]+(c[0]-a[0])/6).toFixed(1)} ${(b[1]+(c[1]-a[1])/6).toFixed(1)} ${(c[0]-(f[0]-b[0])/6).toFixed(1)} ${(c[1]-(f[1]-b[1])/6).toFixed(1)} ${c[0]} ${c[1]}`}return d};Art._.sm=sm;
Art.tropc=()=>sv(`${r(66,30,430,280,'#fff',6,'#d8d2e6',2)}${p('M66 30V310H500','none',O,3.5)}${p('M66 270H496','none','#1f7a44',3,'stroke-dasharray="8 7"')}${t(490,262,'ค่าปกติ','end','class="s" style="fill:#1f7a44"')}
 ${k('t0',p('M120 310V40','none','#5d596b',3,'stroke-dasharray="4 8"')+e(120,243,9,9,'#1b6fd0',O,3)+t(120,340,'0 ชม.','middle'))}
 ${k('t3',p('M300 310V40','none','#5d596b',3,'stroke-dasharray="4 8"')+e(300,118,9,9,'#c4122f',O,3)+t(300,340,'3 ชม.','middle'))}
 ${k('mi',p(sm([[66,284],[120,243],[210,180],[300,118],[400,72],[494,58]]),'none','#c4122f',6)+t(390,52,'NSTEMI','end','style="fill:#c4122f"'))}
 ${k('flat',p(sm([[66,222],[180,218],[300,221],[494,217]]),'none','#8a5200',5,'stroke-dasharray="12 8"')+t(490,208,'CKD: สูงแต่นิ่ง','end','class="s" style="fill:#8a5200"'))}
 ${k('ua',p(sm([[66,294],[200,292],[494,293]]),'none','#1b6fd0',5)+t(180,304,'UA','middle','class="s" style="fill:#1b6fd0"'))}
 ${t(14,24,'Troponin','start','class="s"')}`,'0 0 520 354');
// a night with reflux: bed raised at the head
Art.reflbed=()=>sv(`${p('M20 372H500','none','#b9b3c4',3)}
 ${at(0,0,`<g transform="rotate(-11 430 330)">${r(60,262,400,26,'#c9b08e',6)}${r(66,228,388,36,'#dbe7ff',10)}${k('body',p('M190 226C196 176 420 186 440 226Z','#9db7ea')+e(132,186,36,34,SK)+p('M160 200C186 178 250 176 300 186L300 226H180Z','#8f7ad9')+e(120,180,3.5,4,'#1c1226','#1c1226',1)+p('M100 168C110 144 154 146 164 172C146 158 118 158 100 168Z','#3a2a22'))}
 ${k('acid',p('M232 192C262 186 282 196 280 214C262 226 238 220 232 208Z','#ffd23f',O,3)+p('M232 200C206 196 184 196 164 200','none','#c4122f',6,'stroke-dasharray="2 11"'))}${r(446,290,14,70,'#8d8799',3)}</g>`)}
 ${k('head',r(58,336,30,34,'#8d8799',4)+arr(38,330,38,262,'#1b6fd0',6)+t(12,392,'','start')+t(8,60,'ยกหัวเตียง','start')+t(8,84,'ไม่ใช่หนุนหมอนสูง','start','class="s"'))}
 ${k('time',e(446,82,44,44,WH,O,5)+p('M446 82V52M446 82L468 96','none',O,5)+t(446,154,'กินเสร็จรอ 3 ชม.','middle','class="s"'))}
 ${k('wt',r(258,34,84,52,'#c9c3d6',10,O,4)+e(300,52,20,14,WH,O,3)+L(300,58,309,44,'#c4122f',3)+t(300,112,'ลดน้ำหนัก','middle','class="s"'))}`,'0 0 520 396');
// stimulants and the heart
Art.stimul=()=>sv(`${p('M262 150C226 118 174 142 176 194C178 250 232 290 268 330C306 292 356 250 356 194C356 144 298 118 262 150Z','#e8776f')}${p('M262 150C250 120 262 92 290 86M292 140C300 116 322 108 340 112','none',O,18)}${p('M262 150C250 120 262 92 290 86M292 140C300 116 322 108 340 112','none','#e2574f',11)}
 ${k('sa',e(214,176,16,14,YL,O,3.5)+p('M214 192C228 216 250 224 262 244M262 244L236 286M262 244L296 282','none','#ffd23f',5)+LL(8,250,'SA node',200,184)+t(8,274,'β1: เต้นเร็ว แรง','start','class="s"'))}
 ${k('ves',tube('M402 250C420 280 420 320 402 350',20,'#c4122f')+tube('M462 250C450 280 450 320 462 350',8,'#c4122f')+arr(422,300,440,300,O,4)+t(432,378,'α1: BP สูง','middle','class="s"'))}
 ${k('drug',[[70,70,'#fff'],[104,92,'#9fd0ff'],[58,108,'#ffd0dc']].map(([x,y,c])=>`<g transform="translate(${x} ${y}) rotate(-24)"><rect x="-22" y="-10" width="44" height="20" rx="10" fill="${c}" stroke="${O}" stroke-width="3.5"/><path d="M0 -10v20" stroke="${O}" stroke-width="3"/></g>`).join('')+arr(128,110,186,154)+t(8,34,'ยาลดอ้วน ยาแก้หวัด','start','class="s"'))}
 ${k('caf',p('M404 62H466V98C466 122 404 122 404 98Z',WH)+p('M466 70C490 70 490 100 464 100','none',O,5)+p('M418 50q6 -10 0 -20M436 50q6 -10 0 -20M454 50q6 -10 0 -20','none','#8d8799',3.5)+arr(396,104,346,142,'#8a5200')+t(438,146,'คาเฟอีน','middle','class="s"'))}`,'0 0 520 392');
}
