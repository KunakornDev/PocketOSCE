// One interface over three voices: Claude's voice inside Claude, the device's own Thai and English voices, or silent timing.
// Voice.speak(lines,{rate,press}) resolves when the lines end. A line = {text, id, lang:'th'|'en', gapBeforeMs}; press = the call comes from a tap.
// Events: state(name), line(id), position(id, ms), sound(on), change(kind, why).
// The device's voice carries on from the same line when Claude's voice is not offered here, has reached its limit for now, or keeps failing.
// It never takes over when reading aloud was turned off for this page (not_granted): then the page stays silent.
const Voice=(()=>{
const on={state(){},line(){},position(){},sound(){},change(){}},MS=78; // MS = spoken milliseconds per Thai character, a first guess
const SS=self.speechSynthesis||null,U=self.SpeechSynthesisUtterance;
let cl=null,dev=null,sil=null,kind='wait',pref='auto',off=0,rest=0,langs=null,why='',last='',seq=0,act='',done,late;
const ready=new Promise(r=>done=r),settled=new Promise(r=>late=r);
const vs=()=>{try{return SS?SS.getVoices()||[]:[]}catch(e){return[]}};
const pick=l=>{const m=vs().filter(v=>(v.lang||'').replace('_','-').toLowerCase().startsWith(l));if(!m.length)return null;
 const sc=v=>(/natural|neural|premium|enhanced|siri/i.test(v.name)?4:0)+(/google|microsoft/i.test(v.name)?2:0)+(l==='en'&&/en.US/i.test(v.lang)?1:0)+(v.default?1:0);
 return m.sort((a,b)=>sc(b)-sc(a))[0]};
// some phones list no voices and still speak: with an empty list the device is tried, and dropped if no sound starts
const devOK=()=>!!dev&&(!!pick('th')||!vs().length);
const line=id=>{last=id;on.line(id)};
// the device's voice (say = true), or no sound at all: the same timing either way
const local=say=>{let job=null,rate=1,tk=0,wd=0,cut=0;
 const hush=()=>{try{SS.cancel()}catch(e){}cut=Date.now()};
 const end=w=>{const j=job;job=null;clearInterval(tk);clearTimeout(wd);if(say)hush();on.state('idle');if(j)w?j.no({code:w==='unavailable'||w==='upstream_error'?w:'stopped',reason:w}):j.ok()};
 const utter=(j,again)=>{const l=j.L[j.i-1],en=l.lang==='en',u=new U(l.text),v=pick(en?'en':'th');u.lang=v?v.lang:en?'en-US':'th-TH';if(v)u.voice=v;u.rate=rate;
  const live=()=>job===j&&j.u===u;
  u.onstart=()=>{if(live()){j.started=true;clearTimeout(wd)}};u.onend=()=>{if(live()&&!j.held){j.started=true;clearTimeout(wd);next()}};
  u.onerror=e=>{if(!live()||e.error==='interrupted'||e.error==='canceled')return;end(j.started?'upstream_error':'unavailable')};
  j.u=u;const go=()=>{if(!live()||j.held)return;try{SS.speak(u)}catch(e){return end('unavailable')}
   // no sound yet: clear the queue and say the line once more, then give the device up
   if(!j.started){clearTimeout(wd);wd=setTimeout(()=>{if(!live()||j.started||j.held)return;if(SS.speaking&&!again){j.started=true;return}if(again)return end('unavailable');hush();utter(j,true)},(again?5000:4000)*(vs().length?1:.6))}};
  // a line said straight after a cancel is dropped by some browsers
  const w=120-(Date.now()-cut);w>0?setTimeout(go,w):go()};
 const next=()=>{const j=job;if(!j)return;const l=j.L[j.i++];if(!l)return end();j.ms=0;j.id=l.id;j.need=Math.max(900,l.text.length*MS*(l.lang==='en'?.8:1));line(l.id);on.state(j.held?'paused':'speaking');if(say)utter(j)};
 return{speak(L,o){if(job)end('replaced');rate=o?.rate||rate;return new Promise((ok,no)=>{const j=job={L,i:0,ok,no,held:false,started:false};
   tk=setInterval(()=>{if(j.held||job!==j)return;j.ms+=100*rate;on.position(j.id,j.ms/rate);
    // silent timing moves on by the clock; a spoken line that never reports its end is left behind
    if(!say?j.ms>=j.need:j.ms>j.need*3+6000*rate){if(say){j.u=null;hush()}next()}},100);next()})},
  // a held line starts again from its first word: pausing in the middle is not the same on every phone
  pause(){if(job&&!job.held){job.held=true;if(say){job.u=null;clearTimeout(wd);hush()}on.state('paused')}},
  resume(){if(job&&job.held){job.held=false;on.state('speaking');if(say){job.ms=0;utter(job)}}},
  stop(){if(job)end('stopped')},setRate(r){rate=r}}};
const claudeVoice=t=>{const mine=()=>act==='claude';t.onState(e=>mine()&&on.state(e.state==='starting'?'speaking':e.state));
 t.onLine(e=>{if(!mine())return;if(off){off=0;on.change(kind,why)}line(e.id)});t.onPosition?.(e=>mine()&&on.position(e.id,e.ms));
 const q=p=>p?.catch?.(()=>{});
 return{speak:(L,o)=>t.speak(L.map(l=>({text:l.text,id:l.id,language:l.lang==='en'?'en':'th',...(l.gapBeforeMs?{gapBeforeMs:l.gapBeforeMs}:{})})),{rate:o?.rate}),pause:()=>q(t.pause()),resume:()=>q(t.resume()),stop:()=>q(t.stop()),setRate:r=>q(t.setRate?.(r)),raw:t}};
// Which voice the next reading uses. After not_granted the page is silent: a tap may ask Claude's voice again, once a minute, and never the device's.
const best=press=>{if(off)return cl&&press&&Date.now()-off>6e4?'claude':'silent';const c=cl&&pref!=='device',d=devOK();return c&&Date.now()>rest?'claude':d?'device':cl?'claude':'silent'};
const impl=k=>k==='claude'?cl:k==='device'?dev:sil;
const to=(k,w='')=>{const ch=k!==kind||w!==why;kind=k;why=w;if(ch)on.change(k,w)};
async function speak(L,o){
 const my=++seq;let from=0,w='',slips=0;
 for(let n=0;n<6;n++){const k=best(o?.press);if(act&&act!==k)impl(act)?.stop();to(k,k==='claude'?'':w||why);act=k;last='';
  try{const r=await impl(k).speak(L.slice(from),o);if(my===seq){act='';on.state('idle')}return r}
  catch(e){if(my!==seq)throw e;const c=e?.code,i=L.findIndex(l=>l.id===last),at=i<0?from:Math.max(from,i);act='';on.state('idle');
   if(k==='claude'&&c==='not_granted'){off=Date.now();to('silent',c);throw e}
   // the sound failed while Claude's voice was reading: it gets the same line again, twice at most
   if(k==='claude'&&c==='upstream_error'&&i>=0&&slips<2){slips++;from=at;continue}
   if(k==='claude'&&devOK()&&(c==='rate_limited'||c==='unavailable'||c==='upstream_error')){rest=Date.now()+(c==='upstream_error'?9e4:Math.max(e.retryAfterMs||0,3e5));w=c;from=at;continue}
   if(k==='device'&&c==='unavailable'){dev=null;w='no_device';from=at;continue}
   throw e}}
 throw{code:'upstream_error'}}
(async()=>{
 sil=local(false);if(SS&&U){dev=local(true);SS.addEventListener?.('voiceschanged',()=>{if(kind!=='wait'&&!act)to(best(),why)});
  // phones let a page speak only after a touch: the first touch says nothing, and opens the way
  const open=()=>{removeEventListener('pointerup',open,true);removeEventListener('keydown',open,true);try{if(!SS.speaking&&!SS.pending){const u=new U(' ');u.volume=0;SS.speak(u)}}catch(e){}};addEventListener('pointerup',open,true);addEventListener('keydown',open,true)}
 const got=(async()=>{let t=null;try{t=self.claude?.use?await claude.use('tts'):null}catch(e){}if(!t)return;cl=claudeVoice(t);try{const g=await t.languages?.();if(Array.isArray(g))langs=g}catch(e){}})();
 await Promise.race([got,new Promise(r=>setTimeout(r,self.claude?.use?4000:300))]);kind=best();done();on.change(kind,why);got.then(()=>{if(!act)to(best(),why);late()})})();
return{on,ready,settled,MS,get kind(){return kind==='wait'?kind:act||best()},
 get info(){const t=pick('th'),e=pick('en');return{kind:this.kind,claude:!!cl,off,resting:Date.now()<rest,langs,why,device:!!dev,voices:vs().length,thai:t?t.name:'',english:e?e.name:'',pref}},
 prefer(p){pref=p==='device'?'device':'auto';if(kind!=='wait'&&!act)to(best(),'')},
 // reading aloud was turned off for this page at an earlier visit (t = when)
 deny(t){off=t||0;why=off?'not_granted':'';if(kind!=='wait'&&!act)to(best(),why)},
 speak,pause:()=>impl(act)?.pause(),resume:()=>impl(act)?.resume(),stop:()=>{seq++;const i=impl(act);act='';return i?.stop()},setRate:r=>{cl?.setRate(r);dev?.setRate(r);sil?.setRate(r)},
 async button(slot){const t=cl?.raw;if(!t?.soundButton)return false;try{const own=!!(await t.soundButton(slot,{tone:'dark'}));if(own)t.onSound?.(e=>on.sound(e.on));return own}catch(e){return false}}}})();
