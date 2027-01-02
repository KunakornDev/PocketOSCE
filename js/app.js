// Book.list(subjects) comes from ch/list.js; Book.add(id, content) comes from each chief complaint's own file, loaded when it is opened.
// A chapter = one chief complaint: that is the unit of the whole site. groups[0] = shared history, examination and the map that separates the diseases;
// every other group = one disease that this complaint can turn out to be (c = its typical story).
// A topic = [id, short name, full name (read aloud), number in the book]
const Book={subs:[],chapters:[],data:{},pics:{},pic(g,d){this.pics[g]=d},list(p){this.subs=p;this.chapters=p.flatMap(x=>x.chapters.map(c=>Object.assign(c,{sub:x})));App.start()},add(id,d){this.data[id]=d}};
const App=(()=>{
const $=s=>document.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)],esc=s=>String(s).replace(/[&<>"']/g,c=>`&#${c.charCodeAt(0)};`);
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches,KEY='pocketosce:v1';
const ICON={exam:'<path d="M8 2h8v3h3v17H5V5h3zM10 4v2h4V4zM8 10v2h8v-2zM8 14v2h8v-2zM8 18v2h5v-2z"/>',play:'<path d="M8 5l11 7-11 7z"/>',pause:'<path d="M7 5h3.500v14H7zM13.500 5H17v14h-3.500z"/>'},tick='<span class="dot"><svg viewBox="0 0 24 24"><path d="M5 13l4 4 10-10"/></svg></span>';
// the mock exam's own mark: a stopwatch inside a ring of ten stations; the hand passes one station a second
const XI=(z=64)=>`<svg class="xi" viewBox="0 0 64 64" width="${z}" height="${z}" aria-hidden="true">${[...Array(10)].map((_,i)=>{const a=(i*36-72)*Math.PI/180;return`<circle class="xd${i}" cx="${(32+27*Math.cos(a)).toFixed(1)}" cy="${(35+27*Math.sin(a)).toFixed(1)}" r="3.5"/>`}).join('')}<rect class="cr" x="28.500" y="8.500" width="7" height="9" rx="2.500"/><circle class="fc" cx="32" cy="35" r="17.500"/><path class="tk" d="M32 22.500v3.500M44.500 35H41M32 47.500V44M19.500 35H23"/><path class="hd" d="M32 35V24.500"/><circle class="pv" cx="32" cy="35" r="2.800"/></svg>`;
// what this reader has done. Saved data can be old or damaged, so every field is checked before it is used
const isObj=x=>!!x&&typeof x==='object'&&!Array.isArray(x),stored=t=>{try{const m=JSON.parse(t||'{}');return isObj(m)?m:{}}catch(e){return{}}};
let mem={done:{},last:'',at:0,rate:1,hide:0,voice:'auto',off:0,two:0};try{mem={...mem,...stored(localStorage.getItem(KEY))}}catch(e){}
if(!isObj(mem.done))mem.done={};if(typeof mem.last!=='string')mem.last='';mem.at=Math.max(0,+mem.at||0);if(![1,1.2,1.4,.8].includes(mem.rate))mem.rate=1;if(!(mem.off>=0))mem.off=0;mem.two=mem.two?1:0;if(!isObj(mem.xo))mem.xo={};if(!Array.isArray(mem.xh)||!mem.xh.every(isObj))delete mem.xh;if(mem.xt!=null&&![0,5,7,10,15].includes(mem.xt))delete mem.xt;
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(mem))}catch(e){}};
// the same site open in another tab: keep what was done there, and the exam paper unless this tab is the one working on it
addEventListener('storage',e=>{if(e.key!==KEY||!e.newValue)return;const m=stored(e.newValue);if(isObj(m.done))Object.assign(mem.done,m.done);if(isObj(m.xo))Object.entries(m.xo).forEach(([k,v])=>{if(k!==xone?.id&&paperOK({items:[v]}))mem.xo[k]=v});if(!/^exam/.test(route))['x','xh','xt'].forEach(k=>{if(k in m)mem[k]=m[k]})});
// leaving a station: the answer typed a moment ago is kept, unless another tab has drawn a new paper since
addEventListener('pagehide',()=>{try{if(xone){const m=stored(localStorage.getItem(KEY));m.xo={...(isObj(m.xo)?m.xo:{}),[xone.id]:xone};localStorage.setItem(KEY,JSON.stringify(m))}else if(xm&&stored(localStorage.getItem(KEY)).x?.d===mem.x.d)save()}catch(e){}});
let opening=null; // a lesson being downloaded; play = the reader already pressed play
let route='',ch=null,sec=null,grp=null,only='',P=[],cur=-1,stopAt=0,want=-1,run=0,tp=0,xm=0,xone=null,xtick=0,state='idle',own=false,sound=true,rate=mem.rate||1,mpc=Voice.MS/rate,heard=0,sub=0,tm=[],query='';
// ---------- routes: #home, #g-med (a subject on the home page), #medchest (a chief complaint), #medchest-hx, #medchest-stemi9, #exam (mock exam), #exam-3 (its station 3), #try-medchest-stemi3 (the same kind of station for one chosen disease) ----------
const secs=c=>c._s||(c._s=c.groups.flatMap(g=>g.s.map(s=>(s.g=g,s)))),key=(c,s)=>`${c.id}-${s[0]}`,isDone=k=>!!mem.done[k];
const find=r=>{const[a,b]=r.split('-'),c=Book.chapters.find(c=>c.id===a);if(!c)return null;return{c,s:secs(c).find(s=>s[0]===b)||secs(c)[0]}};
const flat=()=>Book.chapters.flatMap(c=>secs(c).filter(s=>only!=='must'||s[3]==='9').map(s=>({c,s})));
const near=d=>{const L=flat(),i=L.findIndex(x=>x.c===ch&&x.s===sec);return i<0?null:L[i+d]};
const paint=g=>{g?document.documentElement.dataset.g=g:delete document.documentElement.dataset.g};
// puts the page's own name in the address bar. An address that turned out to be another page is replaced, not added, so the back button never lands on it again
const addr=(asked,to)=>{const h=location.hash.slice(1);if(h===to)return;if(h===asked||!h)history.replaceState(null,'','#'+to);else location.hash=to};
// a page that could not be downloaded: say so and offer another try
const sorry=again=>{$('#bar').hidden=true;$('#main').innerHTML='<p class="msg">เปิดหน้านี้ไม่ได้ เช็กอินเทอร์เน็ตแล้วลองอีกครั้ง<button type="button" class="xb">ลองอีกครั้ง</button></p>';$('.msg button').onclick=again};
async function go(r,o={}){
 r=r||'home';document.querySelectorAll('dialog[open]').forEach(d=>d.close());clearInterval(xtick);xm=0;xone=null;if(r.startsWith('try-')){const it=xtry(r,o.fresh);if(it)return xgo(1,it);r='exam'}if(/^exam(-\d+)?$/.test(r))return xgo(+r.slice(5)||0);
const cc=!r.includes('-')&&Book.chapters.find(c=>c.id===r);if(cc){route=r;addr(r,r);halt();toc(false);ch=cc;sec=grp=null;paint(cc.sub.g);page();return}
 const f=find(r);if(!f){const g=r.startsWith('g-')?r.slice(2):'';route=Book.subs.some(x=>x.g===g||x.parts&&x.parts.some((_,i)=>x.g+(i+1)===g))?r:'home';addr(r,route);halt();toc(false);ch=sec=null;home(g);return}
 route=key(f.c,f.s);addr(r,route);if(f.s[3]!=='9')only='';
 halt();toc(false);ch=f.c;sec=f.s;grp=sec.g;paint(ch.sub.g);
 if(!Book.data[ch.id]){P=[];cur=-1;const w=opening={};$('#main').innerHTML='<p class="msg">กำลังเปิดบทเรียน</p>';try{await load(ch)}catch(e){if(route===key(f.c,f.s))sorry(()=>go(route,o));return}if(route!==key(f.c,f.s))return;opening=null;if(w.play)o={...o,play:true}}
 opening=null;topic(o);
}
const file=(u,ok)=>new Promise((y,n)=>{const s=document.createElement('script');s.src=u;s.onload=()=>ok()?y():n();s.onerror=n;document.body.append(s)});
const fetchFile=(u,ok)=>file(u,ok).catch(()=>new Promise(y=>setTimeout(y,900)).then(()=>file(u+'?again',ok))); // one more try on a weak connection
// text of the chief complaint, and once per subject its pictures (the lesson still opens if they are missing)
const load=c=>Promise.all([fetchFile(`ch/${c.id}.js?v=11`,()=>Book.data[c.id]),Book.pics[c.sub.g]||fetchFile(`gx/${c.sub.g}.js`,()=>Book.pics[c.sub.g]).catch(()=>{})]);
addEventListener('hashchange',()=>{const r=location.hash.slice(1)||'home';if(r!==route)go(r)});
// ---------- contents ----------
const item=c=>s=>{const k=key(c,s);return`<li><a href="#${k}" class="${isDone(k)?'done':''}" ${k===route?'aria-current="page"':''}>${tick}<span>${s[3]&&s[3]!=='+'?`<b>${esc(s[3])}</b> `:''}${esc(s[1])}</span></a></li>`};
const base=c=>c.cc.replace(/ \(.*/,''),names=c=>c.groups.filter(g=>g.t).map(g=>g.t);
const items=c=>c.groups.map(g=>{const li=g.s.map(item(c)).join('');return g.t?`<li class="grp"><details ${g===grp||c.groups.length===1?'open':''}><summary>${esc(g.t)}</summary><ol class="secs">${li}</ol></details></li>`:li}).join('');
const hit=(c,g,q)=>(c.cc+' '+(g?g.t||'':c.groups.map(g=>g.t||'').join(' '))+' '+(c.th||'')).toLowerCase().includes(q);
const pct=c=>Math.round(secs(c).filter(s=>isDone(key(c,s))).length/secs(c).length*100);
// which voice reads, the choice between Claude's voice and the device's own when both can speak Thai, and how the device's voice reads English words:
// in one breath with the Thai (two=0) or in an English voice, with a short silence at each change (two=1)
const drawVoice=()=>{const z=$('#vz');if(!z)return;const i=Voice.info,both=i.claude&&!i.off&&i.device&&i.thai;
 const now=i.kind==='claude'?'เสียง Claude':i.kind==='device'?`เสียงของเครื่อง${i.thai?` (${i.thai})`:''}`:i.kind==='wait'?'กำลังเตรียมเสียง':'เครื่องนี้ไม่มีเสียงอ่าน';
 z.innerHTML=`<p class="tsub">เสียงอ่าน</p><p class="vnow">ตอนนี้ใช้ ${esc(now)}${i.off?' เพราะเสียงอ่านของหน้านี้ถูกปิดไว้ เปิดได้ที่เมนู Permissions ของ artifact':i.kind==='device'&&i.resting?' เพราะเสียง Claude พักชั่วคราว':''}</p>${both?`<div class="vpick"><button data-p="auto" aria-pressed="${i.pref!=='device'}">เสียง Claude</button><button data-p="device" aria-pressed="${i.pref==='device'}">เสียงของเครื่อง</button></div>`:''}${i.kind==='device'&&i.thai&&i.english?`<p class="vnow">คำภาษาอังกฤษในประโยคไทย</p><div class="vpick"><button data-two="0" aria-pressed="${!mem.two}">เสียงเดียว ลื่น</button><button data-two="1" aria-pressed="${!!mem.two}">สลับเสียงอังกฤษ</button></div>`:''}`;
 $$('.vpick button',z).forEach(b=>b.onclick=()=>{if(b.dataset.two){mem.two=+b.dataset.two;DeviceVoice.smooth?.(!mem.two)}else mem.voice=b.dataset.p;save();halt();Voice.prefer(mem.voice);drawVoice();tell()})};
const drawToc=()=>{const s=ch?ch.sub:null;$('#toc').innerHTML=(s?`<p class="tsub">${esc(s.name)}</p>`+s.chapters.map((c,i,l)=>(c.k&&c.k!==l[i-1]?.k?`<p class="tk" data-g="${s.g}">${c.k} ${esc(s.parts[c.k-1])}</p>`:'')+(c===ch?`<div class="tc" data-g="${c.sub.g}"><a class="cur" href="#${c.id}">${esc(c.cc)}</a><ol class="secs">${items(c)}</ol></div>`:`<a class="ccl" data-g="${c.sub.g}" href="#${c.id}">${esc(c.cc)}</a>`)).join(''):'')+`<p class="tsub">หมวด</p>`+Book.subs.map(x=>`<a class="allch" data-g="${x.g}" href="#g-${x.g}"><i></i>${esc(x.name)}</a>`).join('')+'<a class="allch xlink" href="#exam">'+XI(28)+'จำลองสอบ 10 ข้อ</a><a class="allch" href="#home">หน้าแรก</a><div id="vz"></div>';drawVoice();$('#toc [aria-current]')?.scrollIntoView({block:'nearest'})};
const toc=o=>{const t=$('#toc'),was=t.classList.contains('open');t.classList.toggle('open',o);$('#veil').hidden=!o;$('#menu').setAttribute('aria-expanded',o);if(o)(t.querySelector('[aria-current]')||t.querySelector('summary,a'))?.focus();else if(was)$('#menu').focus()};
$('#menu').onclick=()=>toc(!$('#toc').classList.contains('open'));$('#veil').onclick=()=>toc(false);
addEventListener('keydown',e=>{if(e.key==='Escape'&&$('#toc').classList.contains('open')){e.preventDefault();toc(false)}});
document.addEventListener('click',e=>{const a=e.target.closest('a[href^="#"]');if(!a||e.ctrlKey||e.metaKey||e.shiftKey||e.altKey)return;e.preventDefault();e.stopPropagation();if(a.dataset.only!=null)only=a.dataset.only;go(a.getAttribute('href').slice(1),{play:a.dataset.play!=null,fresh:a.dataset.fresh!=null})},true);
// ---------- home ----------
const face=c=>`<span class="face">${Art.ico(c.id)}</span>`;
const row=(c,q)=>{if(q&&!hit(c,null,q))return'';
 return`<a class="cc" href="#${c.id}">${face(c)}<span><b>${esc(c.cc)}</b>${c.th?`<em>${esc(c.th)}</em>`:''}${c.n?(g=>g.map(x=>`<small>${g.length>1?`<i>${x.f}</i>`:''}${esc(x.t)}</small>`).join(''))(c.groups.filter(g=>g.t)):''}</span><span class="end">${c.n?`<span><i>${c.n}</i> ข้อ</span>`:''}<span class="pct" role="img" aria-label="เรียนแล้ว ${pct(c)}%"><i style="width:${pct(c)}%"></i></span></span></a>`};
// Medicine has 4 stations, so its list has 4 parts; c.k = the part of a chief complaint
const parts=(x,q)=>x.parts.map((p,i)=>{const l=x.chapters.filter(c=>c.k===i+1),b=l.map(c=>row(c,q)).join('');return b&&`<div class="part" id="s-${x.g}${i+1}"><h4><b>${i+1}</b>${esc(p)}<span>ออก ${l.reduce((a,c)=>a+c.n,0)} ข้อ</span></h4>${b}</div>`}).join('');
const part=c=>c.k?` ข้อที่ ${c.k} ${c.sub.parts[c.k-1]}`:'';
const subj=(x,q)=>{const b=x.parts?parts(x,q):x.chapters.map(c=>row(c,q)).join('');return b&&`<section class="sub" data-g="${x.g}" id="s-${x.g}"><header><h3>${esc(x.name)}</h3><p>${x.chapters.filter(c=>c.n).length} chief complaint, สอบครั้งละ ${QN(x)} ข้อ</p></header>${b}</section>`};
const list=q=>Book.subs.map(x=>subj(x,q)).join('')||'<p class="msg">ไม่เจอหัวข้อนี้ ลองคำอื่น</p>';
// The exam has 10 stations: 4 Medicine, 1 of every other subject. One door = one station.
const QN=x=>x.parts?x.parts.length:1;
const door=(h,g,n)=>`<a href="#g-${h}" data-g="${g}"><b>${esc(n)}</b><span class="door">${Art.door(h)}</span><small>1 ข้อ</small></a>`;
// the whole book as one PDF, kept in files/. To change the file, replace it there and edit the size here
const BOOK=`<a class="dl" href="files/NL3_OSCE_Master.pdf" download="NL3_OSCE_Master.pdf"><svg class="bk" viewBox="0 0 62 78" aria-hidden="true"><rect x="9" y="6" width="50" height="68" rx="4" fill="#fff"/><path d="M9 70.5h48M9 67.5h48" stroke="#c9c3d6"/><rect x="5" y="3" width="52" height="64" rx="4" fill="#ffd23f"/><path d="M5 7a4 4 0 0 1 4-4h1.5v64H9a4 4 0 0 1-4-4z" fill="#d99f00"/><text x="14" y="23" font-size="16.5" fill="#1d1a26">OSCE</text><rect x="14" y="32" width="11" height="33" rx="1.5" fill="#1b52d1" stroke="#1d1a26" stroke-width="1.4"/><rect x="16.3" y="35.5" width="6.4" height="8" rx="1" fill="#fff"/><circle cx="22.6" cy="50" r="1.2" fill="#ffd23f"/><rect x="27" y="32" width="11" height="33" rx="1.5" fill="#d4216f" stroke="#1d1a26" stroke-width="1.4"/><rect x="29.3" y="35.5" width="6.4" height="8" rx="1" fill="#fff"/><circle cx="35.6" cy="50" r="1.2" fill="#ffd23f"/><rect x="40" y="32" width="11" height="33" rx="1.5" fill="#1f8a3b" stroke="#1d1a26" stroke-width="1.4"/><rect x="42.3" y="35.5" width="6.4" height="8" rx="1" fill="#fff"/><circle cx="48.6" cy="50" r="1.2" fill="#ffd23f"/></svg><span><b>ดาวน์โหลด <span>NL3 OSCE Master</span></b><small>PDF 372 หน้า, 30&nbsp;MB</small></span><i aria-hidden="true"><svg viewBox="0 0 24 24"><g><path d="M12 3.5v11.5M7 10.2l5 5 5-5"/></g><path d="M4.5 20.2h15"/></svg></i></a>`;
function home(g){
 paint('');const f=mem.last&&find(mem.last),c0=Book.chapters.find(c=>c.sub.g==='med');document.title='Pocket OSCE NL3';$('#where').textContent='';P=[];cur=-1;want=-1;
 const m9=flat0()[0];
 $('#main').innerHTML=`<section class="hero"><div class="ht"><h1>Pocket OSCE NL3</h1><p class="gos"><a class="go" data-play data-only="" href="#${f?mem.last:key(c0,secs(c0)[0])}"><svg viewBox="0 0 24 24">${ICON.play}</svg>${f?`เรียนต่อ: ${esc(base(f.c))}, ${f.s.g.t?esc(f.s.g.t)+' ':''}${esc(f.s[1])}`:`เริ่มที่ ${esc(base(c0))}`}</a><a class="go alt" data-play data-only="must" href="#${key(m9.c,m9.s)}"><svg viewBox="0 0 24 24">${ICON.play}</svg>ฟัง Must know ไล่ทีละอาการ</a></p><div class="duo"><a class="xcard" href="#exam">${XI(64)}<span><b>จำลองสอบ OSCE</b><small>สุ่ม 10 ข้อ ข้อละ 10 นาที ตอบก่อนแล้วเปิดเฉลย</small></span><i aria-hidden="true"><svg viewBox="0 0 24 24">${ICON.play}</svg></i></a>${BOOK}</div></div>
 <nav class="doors" aria-label="ข้อสอบ 10 ข้อ"><p>สอบ 10 ข้อ: Medicine 4 ข้อ, อื่นๆ อย่างละ 1 ข้อ</p>${[...Book.subs].sort((a,b)=>QN(b)-QN(a)).map(x=>x.parts?`<div class="n4"><h2><a href="#g-${x.g}">${esc(x.name)}</a></h2>${x.parts.map((p,i)=>door(x.g+(i+1),x.g,p)).join('')}</div>`:door(x.g,x.g,x.name)).join('')}</nav></section>
 <section class="list"><h2>สารบัญ</h2><p class="count">${Book.chapters.length-1} chief complaint เรียงจากออกมากไปน้อย นับรวมปี 2020–2025</p><input type="search" id="find" placeholder="ค้นหาอาการหรือชื่อโรค" aria-label="ค้นหาอาการหรือชื่อโรค">
 <div id="chaps">${list(query)}</div></section>`;
 const i=$('#find');i.value=query;i.oninput=()=>{query=i.value.trim().toLowerCase();$('#chaps').innerHTML=list(query)};
 drawToc();bar();const t=g&&$('#s-'+g);if(t){const go=()=>t.scrollIntoView({behavior:'auto',block:'start'});go();const y=scrollY;document.fonts?.ready.then(()=>{if(t.isConnected&&Math.abs(scrollY-y)<2)go()})}else scrollTo(0,0);
}
// ---------- one chief complaint: the same patient first, then the diseases it can be ----------
function page(){
 const c=ch,g0=c.groups[0].t?null:c.groups[0],ds=c.groups.filter(g=>g.t),k0=key(c,secs(c)[0]),last=mem.last.startsWith(c.id+'-')&&find(mem.last),same=Book.chapters.filter(x=>x!==c&&base(x)===base(c));
 document.title=`${c.cc} | Pocket OSCE NL3`;$('#where').textContent=c.sub.name;P=[];cur=-1;want=-1;bar();
 const chip=s=>`<a href="#${key(c,s)}" class="${isDone(key(c,s))?'done':''}">${s[3]&&s[3]!=='+'?`<b>${esc(s[3])}</b>`:''}${esc(s[4]||s[1])}</a>`;
 $('#main').innerHTML=`<article class="ccp"><header>${face(c)}<div><h1>${esc(c.cc)}</h1><p>${esc(c.th||'')}</p><small>${esc(c.sub.name+part(c))}${c.n?`, ออก ${c.n} ข้อ`:''}${c.groups[0].p?`, หน้า ${c.groups[0].p}`:''}</small></div><a class="go" data-play data-only="" href="#${last?mem.last:k0}"><svg viewBox="0 0 24 24">${ICON.play}</svg>${last?`เรียนต่อ: ${last.s.g.t?esc(last.s.g.t)+' ':''}${esc(last.s[1])}`:'ฟังตั้งแต่ต้น'}</a></header>
 ${g0?`<section><h2>คนไข้คนเดียวกัน ถามและตรวจชุดเดียว</h2><ol class="tri">${g0.s.map((s,i)=>`<li><a href="#${key(c,s)}" class="${isDone(key(c,s))?'done':''}"><b>${esc(s[3])}</b><span>${esc(s[1])}<small>${['ครบทุกโรคในอาการนี้','ลำดับเดียว เก็บทุก finding',ds.length>1?'คำตอบแบบไหน คือโรคไหน':'แผนผังและโรคที่ต้องตัด'][i]}</small></span></a></li>`).join('')}</ol></section>`:''}
 <section><h2>${g0?(ds.length>1?`แล้วเป็นได้ ${ds.length} โรค`:'แล้วเป็นโรคนี้'):'เคสในอาการนี้'}</h2>${ds.map(g=>`<div class="dz"><h3><a href="#${key(c,g.s[0])}">${esc(g.t)}</a>${g.f?`<small>ออก ${g.f} ข้อ ล่าสุด ${g.l}</small>`:''}</h3>${g.c?`<p>${esc(g.c)}</p>`:''}${xbtn(c,g)}<nav aria-label="${esc(g.t)}">${g.s.map(chip).join('')}</nav></div>`).join('')}</section>
 ${same.length?`<section><h2>อาการเดียวกันในหมวดอื่น</h2>${same.map(x=>`<a class="cc one" data-g="${x.sub.g}" href="#${x.id}">${face(x)}<span><b>${esc(x.sub.name)}</b><small>${esc(names(x).join(', '))}</small></span></a>`).join('')}</section>`:''}
 <p class="back"><a href="#g-${c.sub.g}">ดู chief complaint อื่นใน ${esc(c.sub.name)}</a></p></article>`;
 drawToc();scrollTo(0,0);
}
const flat0=()=>Book.chapters.filter(c=>c.sub.g!=='bbn').flatMap(c=>secs(c).filter(s=>s[3]==='9').map(s=>({c,s})));
// ---------- one topic ----------
// line kinds: h heading, 1 2 3 bullets, p paragraph, f picture, t table, r answer table, o order sheet, q question and answer, c points still to verify, v what was verified
// a Must know page that has a lecture: L = sentences to remember, l = their explanation, N = the heading where the book's own short notes start
// history and examination (duo): a bullet is [level, left, right]. Left = what to ask or examine, in <s> so the voice reads it;
// right = which answer or finding points to which disease, without <s>, so it is shown beside the left side but never read aloud
const DUO={hx:['ถาม','เสียงอ่านฝั่งนี้','ตอบแบบนี้ คิดถึงโรค','กดหยุดแล้วอ่านเอง'],pe:['ตรวจ','เสียงอ่านฝั่งนี้','พบแบบนี้ คิดถึงโรค','กดหยุดแล้วอ่านเอง']};
const duoHead=k=>{const h=DUO[k]||DUO.hx;return`<div class="lr dh"><p>${h[0]}<small>${h[1]}</small></p><div class="r">${h[2]}<small>${h[3]}</small></div></div>`};
const line=(l,duo)=>{const[k,a,b,c,d]=l;
 if(k==='h')return`<h2>${a}</h2>`;if(k==='L')return`<p class="lb">${a}</p>`;if(k==='l')return`<p class="ln">${a}</p>`;if(k==='N')return`<h2 class="nh">${a}</h2>`;if(k==='1'||k==='2'||k==='3')return duo?`<div class="lr"><p class="b b${k}">${a}</p><div class="r">${b||''}</div></div>`:`<p class="b b${k}">${a}</p>`;if(k==='p')return`<p class="n">${a}</p>`;if(k==='x')return`<p class="box">${a}</p>`;
 if(k==='f')return`<figure><button class="fz" aria-label="ขยายภาพ"><img src="${a}" width="${c}" height="${d}" alt="${esc(b)}" loading="lazy"></button><figcaption><s>${esc(b)}</s></figcaption></figure>`;
 if(k==='q')return`<details class="qa"><summary>${a}</summary><p>${b}</p></details>`;
 if(k==='o')return`<div class="ord">${a.map((h,i)=>`<section><h3>${h}</h3><ul>${b[i].map(x=>`<li>${x}</li>`).join('')}</ul></section>`).join('')}</div>`;
 if(k==='r')return b.map(r=>`<section class="rv"><h3>${r[0]}</h3>${[1,2,3].map(i=>`<div><small>${['','SP ตอบ','ตรวจพบ','ส่งตรวจ'][i]}</small><p>${r[i]}</p></div>`).join('')}</section>`).join('');
 if(k==='t')return`<div class="tb">${b.map(r=>`<section>${r.map((x,i)=>x?i?`<div>${a[i]?`<small>${a[i]}</small>`:''}<p>${x}</p></div>`:`<h3>${x}</h3>`:'').join('')}</section>`).join('')}</div>`;
 if(k==='c')return`<details class="chk"><summary>ข้อที่ยังต้องเช็ก</summary><ul>${b.map(x=>`<li>${esc(x)}</li>`).join('')}</ul></details>`;
 if(k==='v')return`<details class="chk ok"><summary>ตรวจข้อมูลกับแหล่งอ้างอิงแล้ว ${a}</summary><ul>${b.map(x=>`<li>${x}</li>`).join('')}</ul></details>`;return''};
// the lines the voice can read on this page; a tap on one starts there, a tap on the line being read holds it
function wire(){
 P=[$('.topic h1'),...$$('.lec s').filter(e=>{const d=xm&&e.closest('details');return!d||d.open||e.closest('summary')})];
 P.forEach(p=>{if(p._w)return;p._w=1;p.addEventListener('click',e=>{const i=P.indexOf(p),b=p.closest('.b,.n,li,.rv,.tb section');if(i<0)return;
  if(i&&$('.lec').classList.contains('hide')&&b&&!b.classList.contains('see')){b.classList.add('see');return}
  if(p.closest('summary')||e.target.closest('a'))return;i===cur&&state==='speaking'?Voice.pause():i===cur&&state==='paused'?Voice.resume():play(i)})})}
function topic(o){
 const D=Book.data[ch.id],X=Book.pics[ch.sub.g]?.[route],T=X?{...D[sec[0]],views:X.views,text:[...X.text,...(D[sec[0]]?.text||[])]}:D[sec[0]],n=secs(ch).indexOf(sec),pv=near(-1),nx=near(1),st=!grp.t;
 if(!T||!T.text.length){const r=route;P=[];sorry(()=>go(r,o));return} // its text did not arrive
 document.title=`${base(ch)}: ${grp.t?grp.t+' ':''}${sec[2]} | Pocket OSCE NL3`;$('#where').textContent=grp.t||sec[1];
 const link=(x,w,cl)=>x?`<a href="#${key(x.c,x.s)}" ${only?`data-only="${only}"`:''} class="${cl}" data-g="${x.c.sub.g}"><small>${w}</small>${x.c!==ch?esc(base(x.c))+': ':''}${x.s.g!==grp&&x.s.g.t?esc(x.s.g.t)+' ':''}${esc(x.s[1])}</a>`:'';
 const ni=T.text.findIndex(l=>l[0]==='N'),H=T.text.map(l=>line(l,T.duo)),d0=T.duo?T.text.findIndex(l=>'123'.includes(l[0])):-1;if(d0>=0)H[d0]=duoHead(sec[0])+H[d0];const text=ni<0?H.join(''):H.slice(0,ni).join('')+`<div class="nt">${H.slice(ni).join('')}</div>`;
 $('#main').innerHTML=`<article class="topic"><p class="crumb"><a href="#g-${ch.sub.g}">${esc(ch.sub.name)}</a>${grp.p?`<span>หน้า ${grp.p}</span>`:''}</p>
 <a class="big" href="#${ch.id}">${esc(ch.cc)}</a>
 <nav class="jump cx" aria-label="เรื่องย่อยใน ${esc(ch.cc)}">${ch.groups.flatMap(g=>g.t?[`<a href="#${key(ch,g.s[0])}" ${g===grp?'aria-current="true"':''}>${esc(g.t)}</a>`]:g.s.map(s=>`<a href="#${key(ch,s)}" ${s===sec?'aria-current="page"':''}>${esc(s[1])}</a>`)).join('')}</nav>
 <h1>${sec[3]&&sec[3]!=='+'?`<span class="num" aria-hidden="true">${esc(sec[3])}</span>`:''}<span>${st?esc(sec[1]):`${esc(grp.t)}: ${esc(sec[1])}`}</span></h1>
 ${st?'':`<nav class="jump" aria-label="ข้ออื่นของ ${esc(grp.t)}">${grp.s.map(s=>`<a href="#${key(ch,s)}" ${s===sec?'aria-current="page"':''}>${s[3]&&s[3]!=='+'?`<b>${esc(s[3])}</b>`:''}${esc(s[4]||s[1])}</a>`).join('')}</nav>${xbtn(ch,grp)}`}
 ${T.views?'<div class="pics"><div class="stage"></div>':''}<div class="lec ${T.qa?'':'hideable'}${T.duo?' split':''}">${text}</div>${T.views?'</div>':''}
 <nav class="turn" aria-label="เปลี่ยนหัวข้อ">${link(pv,'ก่อนหน้า','bk')}${link(nx,'ถัดไป','fw')||'<a href="#home" class="fw"><small>จบแล้ว</small>กลับหน้าแรก</a>'}</nav></article>`;
 const tg=document.createElement('button');tg.className='tog';tg.id='tog';const tl=()=>{tg.setAttribute('aria-pressed',!!mem.hide);tg.textContent=mem.hide?'แสดงคำตอบทั้งหมด':'ปิดคำตอบไว้ท่อง';$('.lec').classList.toggle('hide',!!mem.hide&&!T.qa)};
 if(!T.qa&&!(ni<0&&sec[3]==='9')){ni<0?$('.topic h1').parentNode.insertBefore(tg,$('.pics')||$('.lec')):$('.nh').after(tg);tl();tg.onclick=()=>{mem.hide=mem.hide?0:1;save();$$('.lec .see').forEach(e=>e.classList.remove('see'));tl()}}
 if(T.views)Stage.build($('.stage'),T.views);
 wire();stopAt=ni<0?0:P.indexOf($('.nh s'));
 $$('.lec .lr>.r').forEach(r=>r.onclick=()=>{if($('.lec').classList.contains('hide'))r.previousElementSibling.classList.add('see')});
 $$('.fz').forEach(b=>b.onclick=()=>zoom(b.querySelector('img')));
 const at=o.at??(route===mem.last?Math.min(mem.at||0,P.length-1):0);mem.last=route;mem.at=Math.max(0,at);save();
 bar();$('#seek').max=Math.max(1,P.length-1);$('#seek').value=0;cur=-1;$$('.on',$('.topic')).forEach(e=>e.closest('.stage')||e.classList.remove('on'));scrollTo(0,0);drawToc();$$('.jump [aria-current]').forEach(e=>{const j=e.parentElement;j.scrollLeft=e.offsetLeft-j.offsetLeft-(j.clientWidth-e.offsetWidth)/2});scrollTo(0,0);
 if(at>0&&!o.play){cur=at;$('#seek').value=at}tell();if(o.play)play(Math.max(0,at));
}
// ---------- mock exam ----------
// 10 stations as in the real paper: Medicine 4 (one of each of its parts), every other subject 1. Each station's case is drawn afresh,
// every case of that station equally likely, so a case can come up again in the next paper. On a station the reader sees the door, answers,
// then opens the key one part at a time and marks each part: 2 = all, 1 = partly, 0 = not yet. mem.x = the paper in hand, mem.xh = earlier papers,
// mem.xt = minutes allowed for one station (10 unless changed, 0 = no limit). The countdown runs only while a part is waiting for an answer,
// not while its key is open.
const XC=['ซักประวัติ','ตรวจร่างกาย','เลือกส่งตรวจ','แปลผลตรวจ','Diagnosis และ DDx','รักษาและ order','คำแนะนำ','คำถามแทรก'],XR=['ยังไม่ได้','ได้บางส่วน','ทำได้ครบ'],XT=[5,7,10,15,0],xmin=()=>mem.xt==null?10:mem.xt;
const XS=()=>Book.subs.flatMap(x=>x.parts?x.parts.map((p,i)=>({k:x.g+(i+1),g:x.g,n:`${x.name}: ${p}`,f:c=>c.k===i+1})):[{k:x.g,g:x.g,n:x.name,f:()=>true}]);
const xpool=s=>Book.subs.find(x=>x.g===s.g).chapters.filter(s.f).flatMap(c=>c.groups.filter(g=>g.t&&g.f).map(g=>({id:`${c.id}/${g.s[0][0]}`,c,g})));
const xcase=it=>{const[a,b]=it.id.split('/'),c=Book.chapters.find(c=>c.id===a);return{slot:XS().find(s=>s.k===it.s),c,g:c&&c.groups.find(g=>g.s[0][0]===b)}};
// one disease on its own: the same station as in the paper of 10, opened from the button at each disease. mem.xo = those stations, by case id.
// A station left half way is carried on; fresh = start again. The button says which of these it will do, and a finished one also shows its result
const xtid=(c,g)=>`try-${c.id}-${g.s[0][0]}`;
function xtry(r,fresh){
 const[,a,b]=r.split('-'),c=Book.chapters.find(c=>c.id===a),g=c&&c.groups.find(g=>g.t&&g.f&&g.s.some(s=>s[0]===b));if(!g)return null;
 const id=`${a}/${g.s[0][0]}`;if(fresh||!mem.xo[id])mem.xo[id]={s:XS().find(s=>s.g===c.sub.g&&s.f(c)).k,id,a:{},r:{},n:0,o:0,t:0,done:0};
 return mem.xo[id]}
const xbtn=(c,g)=>{if(!g.t||!g.f)return'';const h=xtid(c,g),it=mem.xo[`${c.id}/${g.s[0][0]}`],go=it&&!it.done&&(it.n||it.o||it.t);
 return`<p class="xtry"><a class="xtg" href="#${h}" ${go?'':'data-fresh'} aria-label="${go?'สอบต่อ':it?.done?'สอบอีกครั้ง':'ทดลองสอบ'} ${esc(g.t)}">${XI(30)}${go?'สอบต่อ':it?.done?'สอบอีกครั้ง':'ทดลองสอบ'}</a>${it?.done?`<a class="xts" href="#${h}">ครั้งล่าสุด ${xscore([it]).p}% ดูผล</a>`:''}</p>`};
const xscore=items=>{let g=0,m=0;const by={},per=items.map(it=>{let a=0,b=0;Object.entries(it.r).forEach(([i,v])=>{a+=v;b+=2;const k=(it.c||[])[i],c=k>=0?XC[k]:'Breaking bad news';(by[c]=by[c]||[0,0])[0]+=v;by[c][1]+=2});g+=a;m+=b;return b?Math.round(a/b*100):0});return{p:m?Math.round(g/m*100):0,by,per}};
const mmss=t=>`${Math.floor(t/60)}:${String(t%60).padStart(2,'0')}`;
let xrun=0;
// a whole number below n, every value equally likely (the browser's own random source, with no modulo bias)
const rnd=n=>{try{const a=new Uint32Array(1),lim=Math.floor(4294967296/n)*n;do crypto.getRandomValues(a);while(a[0]>=lim);return a[0]%n}catch(e){return Math.floor(Math.random()*n)}};
const xpick=s=>{const A=xpool(s);return A[rnd(A.length)]};
function xdraw(){
 const old=mem.x;if(old&&old.items.every(i=>i.done)){(mem.xh=mem.xh||[]).unshift({d:old.d,p:xscore(old.items).p,t:old.items.reduce((a,i)=>a+i.t,0)});mem.xh.length=Math.min(mem.xh.length,12)}
 const items=XS().map(s=>({s:s.k,id:xpick(s).id,a:{},r:{},n:0,o:0,t:0,done:0}));
 for(let i=items.length-1;i>0;i--){const j=rnd(i+1);[items[i],items[j]]=[items[j],items[i]]}
 delete mem.xu;mem.x={d:Date.now(),items};save()}
// the results a station hands over: every result that has an impression, without the impression and without the "other patterns" written after it.
// A picture taken from another case stays in the key only. Where the station's own picture is there to be read (an EKG, a film, a growth chart),
// the written reading of it stays in the key too, so the picture is read first
const IMP=/(?:<q>\|<\/q>)?<mark>Impression[\s\S]*?<\/mark>/g,ILL=/คนละเคส|ไม่ใช่ของเคสนี้|จำลอง|ภาพวาด/,PICW=/EKG|CXR|X-ray|film|CT|MRI|Ultrasound|KUB|smear|Picture|KOH|chart|Spiral|Eyeground/i,LABW=/CBC|Lab|UA|culture|Hct|ATK|Troponin/,IXW=/Investigation|ส่งตรวจ|เลือกตรวจ|เลือก lab|เลือกและอ่าน|อ่าน|แปล|plot|film|กราฟ|ส่องไฟ|ดูภาพ/,bare=h=>String(h||'').replace(/<[^>]+>/g,'');
function xgiven(B){
 const out=[];let blk=[];
 const flush=()=>{if(blk.some(l=>/<mark>Impression/.test(l[1]||''))){const hd=bare(blk[0][1]);let seen=blk.some(l=>l[0]==='f'&&!ILL.test(l[2]))&&PICW.test(hd)&&!LABW.test(hd)?1:0;blk.forEach(l=>{
   if(l[0]==='h')return out.push(l);if(l[0]==='f'){if(!ILL.test(l[2]))out.push(['f',l[1],'ภาพผลตรวจที่โจทย์ให้',l[3],l[4]]);return}
   if(seen||typeof l[1]!=='string')return;if(/^\s*Impression/.test(bare(l[1]))){seen=1;return}
   const c=l[1].replace(IMP,'');if(bare(c).trim())out.push([l[0],c])})}blk=[]};
 B.forEach(l=>{if(l[0]==='h')flush();blk.push(l)});flush();return out}
// the parts of one station: the door, then what is opened one by one, in the order the door's own instruction asks for
// (diagnosis before or after the investigations). c = which skill a part counts toward in the result (index of XC, -1 = breaking bad news)
function xsteps(c,g){
 const D=Book.data[c.id],T=k=>D[k].text,first=T(g.s[0][0]);
 if(c.sub.g==='bbn'){const s0=first,i=s0.findIndex(l=>l[0]!=='x');
  return{door:[s0[i]],hint:s0.filter(l=>l[0]==='x'),st:[{c:-1,t:'ก่อนเคาะประตู',q:'อ่านโจทย์แล้วต้องจับประเด็นอะไรบ้าง',key:s0.slice(i+1)},
   ...g.s.slice(1).filter(s=>s[3]!=='9').map(s=>D[s[0]].qa?{c:-1,t:s[2],q:'ลองตอบทีละข้อ แล้วแตะคำถามเพื่อดูคำตอบ',key:T(s[0]),qa:1}:{c:-1,t:s[2],q:'ขั้นนี้จะพูดและทำอะไรบ้าง',key:T(s[0])})]}}
 const s3=first,h=s3.flatMap((l,i)=>l[0]==='h'?[i]:[]),sec=n=>T(g.s.find(s=>s[3]===n)[0]),s4=sec('4'),h4=s4.flatMap((l,i)=>l[0]==='h'?[i]:[]),cut=h4.length>2?h4[2]:s4.length,B=s4.slice(cut);
 const cmd=bare((s3.find(l=>/คำสั่ง:/.test(l[1]||''))||[])[1]),iD=cmd.search(/Dx/),iI=cmd.search(IXW),nb=iI<0?'โจทย์ข้อนี้ไม่ได้สั่งให้ส่งตรวจ ตอบไว้เผื่อกรรมการถาม':'';
 const ix=[{c:2,q:'จะส่งตรวจอะไร เพราะอะไร',key:s4.slice(0,cut),nb},{c:3,q:'อ่านผลที่โจทย์ให้ แล้วสรุป Impression',key:B,give:xgiven(B),nb}],dx={c:4,q:'วินิจฉัยว่าอะไร ต้องแยกจากโรคไหน เพราะอะไร',key:sec('5')};
 const st=[{c:0,q:'จะถามอะไรบ้าง',key:s3.slice(h[0]+1,h[1]),kt:'SP ตอบเมื่อถูกถาม',more:['เช็กลิสต์ซักประวัติเต็มของอาการนี้',T('hx')]},
  {c:1,q:'จะตรวจอะไร และคาดว่าจะพบอะไร',key:s3.slice(h[1]+1),kt:'ผลตรวจร่างกายของเคสนี้',more:['เช็กลิสต์ตรวจร่างกายเต็มของอาการนี้',T('pe')]},
  ...(iD>=0&&(iI<0||iD<iI)?[dx,...ix]:[...ix,dx]),
  {c:5,q:'จะรักษา และเขียน order หรือใบสั่งยาอย่างไร',key:sec('6')},{c:6,q:'จะอธิบายและแนะนำอย่างไร',key:sec('7')},
  {c:7,q:'ลองตอบทีละข้อ แล้วแตะคำถามเพื่อดูคำตอบ',key:sec('8'),qa:1}];
 st.forEach(x=>x.t=XC[x.c]);return{door:s3.slice(0,h[0]).filter(l=>l[0]!=='x'),hint:s3.filter(l=>l[0]==='x'),st}}
async function xgo(n,one){
 halt();toc(false);ch=sec=grp=null;only='';P=[];cur=-1;want=-1;stopAt=0;xrun=0;paint('exam');xone=one||null;const it=one||n&&mem.x&&mem.x.items[n-1],k=it&&xcase(it);
 if(!k||!k.c||!k.g){route='exam';addr(n?'exam-'+n:'exam','exam');xlist();return}
 const me=one?xtid(k.c,k.g):'exam-'+n;route=me;addr(me,me);
 if(!Book.data[k.c.id]){$('#main').innerHTML='<p class="msg">กำลังเปิดข้อสอบ</p>';try{await load(k.c)}catch(e){if(route===me)sorry(()=>go(me));return}if(route!==me)return}
 xm=n;paint(k.slot.g);document.title=`${one?'ทดลองสอบ '+k.g.t:'จำลองสอบ ข้อ '+n} | Pocket OSCE NL3`;$('#where').textContent=one?'ทดลองสอบ':'จำลองสอบ';xst();scrollTo(0,0);drawToc();
 xtick=setInterval(()=>{if(document.hidden||!xrun||route!==me)return;it.t++;xclock(it);if(it.t%10===0)save()},1000)}
// the countdown of a station: a bar that empties, amber in its last fifth, red when the time is up (the station stays open)
const PAUSE='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 5h3.500v14H7zM13.500 5H17v14h-3.500z"/></svg>';
const xclock=it=>{const b=$('#xtb');if(!b)return;const L=xmin()*60,left=L-it.t,c=$('#xclock'),hold=!xrun&&!it.done;
 b.classList.toggle('hold',hold);b.classList.toggle('warn',L>0&&left>0&&left<=L/5);b.classList.toggle('late',L>0&&left<=0);
 if(L)$('#xfill').style.width=Math.max(0,left/L*100).toFixed(2)+'%';
 c.innerHTML=(hold?PAUSE:'')+(!L?mmss(it.t):left>0?mmss(left):left?'เกิน '+mmss(-left):'หมดเวลา');
 if(L&&left===0&&xrun)$('#xsay').textContent=`หมดเวลา ${xmin()} นาทีของข้อนี้`};
// one station. Parts before it.n are marked; part it.n is the one in hand, with its key open (it.o) or still shut
function xst(to){
 const n=xm,one=xone,X=one?{items:[one]}:mem.x,it=X.items[n-1],{slot,c,g}=xcase(it),S=xsteps(c,g),N=S.st.length,end=it.n>=N;if(!it.c)it.c=S.st.map(x=>x.c);if(end&&!it.done){it.done=1;save()}
 xrun=!end&&!it.o&&!S.st[it.n].qa;
 const step=(s,i)=>{const now=i===it.n&&!end,my=it.a[i],hd=`<h2><b>${i+1}</b>${esc(s.t)}</h2>`;
  if(i>it.n)return`<li class="xl">${hd}</li>`;
  if(now&&!it.o&&!s.qa)return`<li class="xd xnow" id="xs${i}">${hd}${s.nb?`<p class="nb">${s.nb}</p>`:''}<p class="ask">${s.q}</p>${s.give?`<div class="give">${s.give.map(l=>line(l)).join('')}</div>`:''}<textarea class="xa" data-i="${i}" rows="4" placeholder="พิมพ์คำตอบ หรือคิดในใจแล้วกดดูเฉลย" aria-label="คำตอบของคุณ ${esc(s.t)}">${esc(my||'')}</textarea><button class="xb" data-i="${i}">ดูเฉลย ${esc(s.t)}</button></li>`;
  return`<li class="xd ${now?'xnow':''}" id="xs${i}">${hd}${my?`<div class="mine"><small>คำตอบของคุณ</small><p>${esc(my)}</p></div>`:''}${s.qa?`<p class="ask">${s.q}</p>`:''}
   <div class="key">${s.kt?`<h3>${s.kt}</h3>`:''}${s.key.map(l=>line(l)).join('')}${s.more?`<details class="xmore"><summary>${s.more[0]}</summary>${duoHead(s.c?'pe':'hx')}${s.more[1].map(l=>line(l,1)).join('')}</details>`:''}</div>
   <div class="xr" role="group" aria-label="ให้คะแนนตัวเอง ${esc(s.t)}"><span>${now?'ให้คะแนนตัวเอง แล้วไปช่วงถัดไป':'คะแนนที่ให้ตัวเอง แตะเพื่อแก้ได้'}</span>${[2,1,0].map(v=>`<button data-i="${i}" data-v="${v}" aria-pressed="${it.r[i]===v}">${XR[v]}</button>`).join('')}</div></li>`};
 $('#main').innerHTML=`<article class="topic xm"><div class="xtb${xmin()?'':' free'}" id="xtb" role="timer" aria-label="${xmin()?'เวลาที่เหลือของข้อนี้':'เวลาตอบของข้อนี้'}">${one?`<a href="#${c.id}" aria-label="กลับไป ${esc(c.cc)}">กลับ</a>`:`<a href="#exam" aria-label="กลับไปชุดข้อสอบ">ข้อ ${n}/${X.items.length}</a>`}<div class="xtr"><i id="xfill" style="width:${xmin()?Math.max(0,100-it.t/xmin()/.6).toFixed(2):0}%"></i></div><b id="xclock"></b><span class="sr" id="xsay" aria-live="polite"></span></div>
 <h1>${one?`<span>ทดลองสอบ: ${esc(g.t)}</span>`:`<span class="num" aria-hidden="true">${n}</span><span>ข้อ ${n} จาก ${X.items.length} ${esc(slot.n)}</span>`}</h1>
 <div class="lec"><div class="door">${S.door.map(l=>line(l)).join('')}</div><ol class="xs">${S.st.map(step).join('')}</ol>
 ${end?`<section class="xe" id="xend"><h2>เฉลยข้อนี้: ${esc(g.t)}</h2><p class="xmeta"><span>${esc(c.cc)}${c.th?` ${esc(c.th)}`:''}</span><span>${esc(c.sub.name)}</span><span>คะแนนตัวเอง ${xscore([it]).p}%</span><span>เวลาตอบ ${mmss(it.t)}</span></p>${S.hint.map(l=>line(l)).join('')}
 <p class="gos"><a class="go" href="${one?'#'+c.id:X.items[n]?`#exam-${n+1}`:'#exam'}">${one?`กลับไป ${esc(base(c))}`:X.items[n]?`ไปข้อ ${n+1}`:'ดูสรุปผล'}</a><a class="go alt" href="#${c.id}-${g.s[0][0]}">เปิดบทเรียนของโรคนี้</a><button class="xn" id="xredo">ทำข้อนี้ใหม่</button></p></section>`:''}</div></article>`;
 const rd=$('#xredo');if(rd)rd.onclick=()=>{if(!rd._ok){rd._ok=1;rd.textContent='ยืนยันทำใหม่ คำตอบและคะแนนข้อนี้จะถูกล้าง';return}Object.assign(it,{a:{},r:{},n:0,o:0,t:0,done:0});save();halt();xst();scrollTo(0,0)};
 $$('.xa').forEach(a=>a.oninput=()=>{it.a[a.dataset.i]=a.value;clearTimeout(a._t);a._t=setTimeout(save,600)});
 $$('.xb').forEach(b=>b.onclick=()=>{const a=$('.xa');if(a)it.a[b.dataset.i]=a.value.trim();it.o=1;save();halt();xst('xs'+b.dataset.i)});
 $$('.xr button').forEach(b=>b.onclick=()=>{const i=+b.dataset.i,nx=i===it.n;it.r[i]=+b.dataset.v;if(nx){it.n++;it.o=0}save();halt();xst(nx?i+1<N?'xs'+(i+1):'xend':'')});
 $$('.fz').forEach(b=>b.onclick=()=>zoom(b.querySelector('img')));$$('.lec details').forEach(d=>d.addEventListener('toggle',()=>{if(state==='idle')wire()}));
 wire();bar();$('#seek').max=Math.max(1,P.length-1);$('#seek').value=0;cur=-1;tell();xclock(it);
 const e=to&&$('#'+to);if(e){e.tabIndex=-1;e.focus({preventScroll:true});scrollTo({top:e.getBoundingClientRect().top+scrollY-112,behavior:calm?'auto':'smooth'})}}
// the paper: its 10 stations, the result when all are done, and earlier papers
function xlist(){
 const X=mem.x,pool=XS().reduce((a,s)=>a+xpool(s).length,0),M=xmin();document.title='จำลองสอบ | Pocket OSCE NL3';$('#where').textContent='จำลองสอบ';
 const head=`<header class="xhd">${XI(76)}<div><h1>จำลองสอบ OSCE</h1><p>10 ข้อ ${M?`ข้อละ ${M} นาที`:'ไม่จับเวลา'}</p></div></header>
 <p class="xin">สุ่มใหม่ทุกครั้งตามโครงสอบจริง คือ Medicine 4 ข้อ และหมวดอื่นอย่างละ 1 ข้อ จากคลัง ${pool} เคส ทุกเคสของข้อเดียวกันมีโอกาสออกเท่ากัน และออกซ้ำได้</p>
 <p class="xin">แต่ละข้อเห็นเฉพาะโจทย์หน้าห้อง ตอบก่อน แล้วเปิดเฉลยทีละช่วง เวลาเดินเฉพาะตอนตอบ และหยุดระหว่างเปิดดูเฉลย</p>`;
 const time=`<div class="xt" role="group" aria-label="เวลาต่อข้อ"><span>เวลาต่อข้อ (นาที)</span>${XT.map(v=>`<button data-v="${v}" aria-pressed="${M===v}">${v||'ไม่จับ'}</button>`).join('')}</div>`;
 const hist=(mem.xh||[]).length?`<section><h2>ผลรอบก่อน</h2><ul class="xhist">${mem.xh.map(h=>`<li><span>${new Date(h.d).toLocaleDateString('th-TH',{day:'numeric',month:'short',year:'2-digit'})}</span><b>${h.p}%</b><span>ตอบ ${mmss(h.t||0)}</span></li>`).join('')}</ul></section>`:'';
 let body;
 if(!X)body=`${time}<button class="xb xgo" id="xnew">สุ่มข้อสอบ 10 ข้อ</button>`;
 else{const sc=xscore(X.items),all=X.items.every(i=>i.done),ip=X.items.findIndex(i=>!i.done&&(i.n||i.o||i.t)),nx=ip>=0?ip:X.items.findIndex(i=>!i.done),tt=X.items.reduce((a,i)=>a+i.t,0),T=M*60*X.items.length;
  const total=M?`<div class="xtb all${tt>=T?' late':''}" role="img" aria-label="เวลารวม ${M*X.items.length} นาที ใช้ไป ${mmss(tt)}"><span>รวม ${M*X.items.length} นาที</span><div class="xseg">${X.items.map(it=>`<i class="${it.t>=M*60?'late':''}"><u style="width:${Math.min(100,it.t/M/.6).toFixed(1)}%"></u></i>`).join('')}</div><b>${tt<T?'เหลือ '+mmss(T-tt):'เกิน '+mmss(tt-T)}</b></div>`:'';
  body=`${all?`<section class="xsum"><h2>สรุปผลชุดนี้</h2><p class="xbig"><b>${sc.p}%</b><span>คะแนนที่ให้ตัวเอง เวลาตอบรวม ${mmss(tt)}${M?` จาก ${M*X.items.length}:00`:''}</span></p>
   ${Object.entries(sc.by).sort((a,b)=>a[1][0]/a[1][1]-b[1][0]/b[1][1]).map(([k,[a,b]])=>`<div class="xsk"><span>${esc(k)}</span><i><u style="width:${Math.round(a/b*100)}%"></u></i><b>${Math.round(a/b*100)}%</b></div>`).join('')}
   <p class="ask">เรียงจากส่วนที่ได้น้อยไปมาก แตะข้อด้านล่างเพื่อกลับไปดูเฉลย หรือเปิดบทเรียนของโรคนั้น</p></section>`:''}
  <section><h2>${all?'ข้อสอบชุดนี้':'ข้อสอบชุดนี้ ทำแล้ว '+X.items.filter(i=>i.done).length+' จาก '+X.items.length+' ข้อ'}</h2>${total}
  ${X.items.map((it,i)=>{const{slot,g}=xcase(it),go=it.n||it.o||it.t;return`<a class="xrow" data-g="${slot.g}" href="#exam-${i+1}"><b>${i+1}</b><span>${esc(slot.n)}${it.done&&g?`<small>${esc(g.t)}</small>`:''}</span><em>${it.done?sc.per[i]+'%':go?'ทำอยู่':'ยังไม่ทำ'}${go?`<small>${mmss(it.t)}</small>`:''}</em></a>`}).join('')}</section>
  <p class="gos">${all?'':`<a class="go xgo" href="#exam-${nx+1}">${X.items.some(i=>i.t||i.n)?'ทำต่อ':'เริ่มทำ'} ข้อ ${nx+1}</a>`}<button class="${all?'xb xgo':'xn'}" id="xnew">สุ่มชุดใหม่</button></p>${time}`}
 $('#main').innerHTML=`<article class="xp">${head}${body}${hist}</article>`;
 const b=$('#xnew');b.onclick=()=>{if(X&&!X.items.every(i=>i.done)&&!b._ok){b._ok=1;b.textContent='ยืนยันสุ่มชุดใหม่ ชุดที่ทำค้างจะหายไป';return}xdraw();xlist();scrollTo(0,0)};
 $$('.xt button').forEach(t=>t.onclick=()=>{mem.xt=+t.dataset.v;save();xlist()});
 drawToc();bar();scrollTo(0,0)}
// ---------- picture viewer ----------
const Z=$('#zoom');function zoom(im){Z.querySelector('div').innerHTML='';const c=im.cloneNode();c.removeAttribute('loading');Z.querySelector('div').append(c);Z.showModal()}
Z.querySelector('button').onclick=()=>Z.close();Z.addEventListener('click',e=>{if(e.target===Z)Z.close();else if(e.target.tagName==='IMG')e.target.classList.toggle('big')});
// ---------- player ----------
const unit=i=>P[i]._u||(P[i]._u=Talk.unit(P[i].innerHTML)),lang=i=>i?unit(i).lang:'th';
const title=()=>{if(!sec)return $('.topic h1 span:last-child')?.textContent||'';const a=grp.t?`${grp.t} ${sec[2]}`:sec[2],n=secs(ch).indexOf(sec);return n&&!only?`ต่อไป ${a}`:`อาการ ${base(ch)} ${ch.th||''} ${a}`};
// say = the words of line i; one = the same when the Thai voice reads the English words too
const say=i=>i?unit(i).t:Talk(title()),one=i=>i?unit(i).one:(Talk.one||Talk)(title());
const cues=i=>(P[i].dataset.c||'').split('|'),stage=()=>$('.stage');
const show=(i,k)=>{sub=k;const s=stage();if(s)Stage.point(s,i?cues(i)[k]:'')};
const tap=()=>own&&!sound&&Voice.kind==='claude';
const where=()=>{const f=mem.last&&find(mem.last),m=f&&(!ch||f.c===ch)?f:null,c=ch||Book.chapters.find(c=>c.sub.g==='med');if(!c)return{k:'home',t:''};return m?{k:mem.last,t:`เรียนต่อ: ${base(m.c)} ${m.s.g.t?m.s.g.t+' ':''}${m.s[1]}`}:{k:key(c,secs(c)[0]),t:`กดเล่นเพื่อฟัง ${base(c)}`}};
const tell=m=>$('#now').textContent=m||(!sec&&!xm?where().t:tap()?'แตะรูปลำโพงเพื่อเปิดเสียง':Voice.kind==='silent'?(Voice.info.off?'เสียงอ่านถูกปิดไว้ เปิดได้ที่เมนู Permissions':'เครื่องนี้ไม่มีเสียงไทย แตะรูปลำโพงเพื่อดูวิธีแก้'):xm?`${xone?'ทดลองสอบ':'จำลองสอบ ข้อ '+xm} แตะบรรทัดเพื่อฟัง`:`${base(ch)}: ${grp.t?grp.t+' ':''}${sec[1]}`);
function mark(i,quiet){
 tm.forEach(clearTimeout);tm=[];P.forEach((p,k)=>p.classList.toggle('on',k===i));cur=i;$('#seek').value=i;if(sec){mem.at=i;mem.last=route;save()}show(i,0);
 const d=P[i].closest('details');if(d&&!d.open&&!P[i].closest('summary'))d.open=true;P[i].closest('.b,.n,li,.rv,.tb section')?.classList.add('see');
 if(quiet)cues(i).forEach((c,k)=>k&&tm.push(setTimeout(()=>show(i,k),k*1300)));
 if(!i){scrollTo({top:0,behavior:calm?'auto':'smooth'});return}
 const s=stage(),side=matchMedia('(min-width:560px) and (max-height:520px)').matches,wide=side||innerWidth>=860,off=(side?14:s&&!wide?52+s.offsetHeight+10:70)+($('.topic .dh')?.offsetHeight||0),r=P[i].getBoundingClientRect(),low=innerHeight-$('#bar').offsetHeight-8;
 const t=side&&s?s.getBoundingClientRect().top-8:0; // held sideways: how far the picture is from its place
 if(r.top<off||r.bottom>low||t>0){let y=r.top-off-10;if(t>0&&r.top-t>=off&&r.bottom-t<=low)y=t;if(s&&wide)y=Math.min(y,s.parentElement.getBoundingClientRect().bottom-s.offsetHeight-(side?8:66));scrollTo({top:scrollY+y,behavior:calm?'auto':'smooth'})}
}
// the player is on every page: on a lesson it reads the lesson, anywhere else it starts or continues one
const bar=()=>{const b=$('#bar');b.hidden=false;b.classList.toggle('lite',!sec&&!xm);b.classList.remove('ask');if(!sec)tell()};
const icon=()=>{const p=state==='speaking';$('#pp svg').innerHTML=p?ICON.pause:ICON.play;$('#pp').setAttribute('aria-label',p?'หยุดชั่วคราว':'เล่น')};
function halt(){run++;tm.forEach(clearTimeout);if(state!=='idle')Voice.stop();state='idle';icon()}
const WHY={rate_limited:'ฟังไปเยอะแล้ว ระบบขอพักเสียงสักครู่ กดถัดไปเพื่ออ่านต่อได้',busy:'ไมค์กำลังใช้งานอยู่ ปิดก่อนแล้วกดเล่นใหม่',no_gesture:'แตะเล่นอีกครั้ง',unavailable:'เสียงไม่ออก แตะรูปลำโพงเพื่อดูวิธีแก้',upstream_error:'เสียงสะดุด กดเล่นต่อได้'};
async function play(i){
 if(!P.length){if(opening){opening.play=true;tell('กำลังเปิดบทเรียน')}return}
 const my=++run,here=route;if(Voice.kind==='wait')tell('กำลังเตรียมเสียง');await Voice.ready;if(my!==run)return;
 if(tap()){want=i;mark(i);$('#bar').classList.add('ask');tell('แตะรูปลำโพง 1 ครั้ง แล้วเสียงจะเริ่มเอง');return}
 // a lecture is read to its end; the notes under it are read only when the reader starts inside them
 const L=P.slice(i,i<stopAt?stopAt:P.length).map((p,k)=>({text:say(i+k)||'ต่อไป',one:one(i+k)||say(i+k)||'ต่อไป',id:String(i+k),lang:lang(i+k),gapBeforeMs:i+k===1?500:i+k&&p.parentElement.tagName==='H2'?450:0}));
 want=-1;mark(i);tell();
 try{for(let j=0;j<L.length;j+=90){await Voice.speak(L.slice(j,j+90),{rate,press:Date.now()-tp<2500});if(my!==run)return}if(!sec){cur=-1;P.forEach(p=>p.classList.remove('on'));tell(xm?'อ่านถึงท้ายหน้าแล้ว':'');return}mem.done[here]=1;mem.at=0;save();const n=near(1);if(n&&(n.c===ch||only))await go(key(n.c,n.s),{play:true,at:0});else{drawToc();cur=-1;P.forEach(p=>p.classList.remove('on'));tell('จบเรื่องนี้แล้ว')}}
 catch(e){if(my!==run)return;state='idle';icon();const c=e?.code;if(c==='not_granted')tell('เสียงอ่านถูกปิดไว้ เปิดได้ที่เมนู Permissions');else if(tap()){want=cur;$('#bar').classList.add('ask');tell()}else{tell(WHY[c]);if(c==='unavailable'&&Voice.kind!=='claude')DeviceVoice.help()}}
}
const step=d=>{if(!P.length)return;const i=Math.min(P.length-1,Math.max(0,cur<0?0:cur+d));state==='idle'?mark(i,true):play(i)};
$('#prev').onclick=()=>step(-1);$('#next').onclick=()=>step(1);
$('#pp').onclick=()=>!sec&&!xm?go(where().k,{play:true}):state==='paused'?Voice.resume():state==='speaking'?Voice.pause():play(Math.max(0,cur));
$('#seek').onchange=e=>{const i=Math.min(P.length-1,+e.target.value);if(i<0)return;state==='idle'?mark(i,true):play(i)};
$('#sp').textContent=rate+'×';$('#sp').onclick=()=>{const r=[1,1.2,1.4,.8],o=rate;rate=r[(r.indexOf(rate)+1)%4];mpc*=o/rate;mem.rate=rate;save();$('#sp').textContent=rate+'×';Voice.setRate(rate)};
Voice.on.state=s=>{state=s;icon()};
Voice.on.line=id=>{const i=+id;if(i>=P.length)return;if(cur>=0&&cur!==i&&heard>800)mpc=(mpc+heard/say(cur).length)/2;heard=0;mark(i)};
// a sentence that names several parts moves the arrow along by the time heard
Voice.on.position=(id,ms,share)=>{if(+id!==cur||!P[cur])return;heard=ms;const c=cues(cur);if(c.length>1){const k=Math.min(c.length-1,Math.floor((share??ms/(say(cur).length*mpc))*c.length));if(k>sub)show(cur,k)}};
Voice.on.sound=v=>{sound=v;$('#bar').classList.remove('ask');tell();if(v&&want>=0&&(sec||xm)){const i=want;want=-1;play(i)}};
Voice.on.change=(k,w)=>{const o=Voice.info.off;if((mem.off||0)!==o){mem.off=o;save()}
 if(k==='device'&&(w==='rate_limited'||w==='unavailable'||w==='upstream_error'))tell('เสียง Claude พักอยู่ ใช้เสียงของเครื่องอ่านต่อ');else if(w==='no_device')tell(WHY.unavailable);else if(state==='idle')tell();drawVoice()};
// a tap or a key: the page may ask for sound again only right after one
['pointerdown','keydown'].forEach(n=>addEventListener(n,()=>tp=Date.now(),true));
const slot=async()=>{const s=$('#slot');s.hidden=false;own=await Voice.button(s);s.hidden=!own;if(own)sound=false;else if(!Voice.info.claude)DeviceVoice.button(s,{halt});if(state==='idle')tell();drawVoice()};
DeviceVoice.smooth?.(!mem.two);Voice.prefer(mem.voice);if(mem.off&&Date.now()-mem.off<6048e5)Voice.deny(mem.off);Voice.ready.then(()=>{if(state==='idle')tell();drawVoice()});Voice.settled.then(slot);
// tapping a part of a picture starts the sentence that talks about it; a tab does the same while the voice is reading
Stage.pick=c=>{const tab=c.endsWith(':');if(tab&&state==='idle')return;const i=P.findIndex((p,k)=>k&&(p.dataset.c||'').split('|').some(x=>tab?x.startsWith(c):x===c));if(i>0&&i!==cur)play(i)};
// an exam paper from an older edition whose cases are gone cannot be opened: start afresh
const paperOK=X=>{try{return Array.isArray(X.items)&&X.items.length>0&&X.items.every(i=>{const k=xcase(i);return isObj(i.a)&&isObj(i.r)&&k.slot&&k.c&&k.g})}catch(e){return false}};
return{start(){if(mem.x&&!paperOK(mem.x))delete mem.x;Object.keys(mem.xo).forEach(k=>{const i=mem.xo[k];if(!paperOK({items:[i]})||i.id!==k)delete mem.xo[k]});go(location.hash.slice(1)||'home')},exam:{slots:XS,pool:xpool,steps:xsteps,load,pick:xpick}}
})();
