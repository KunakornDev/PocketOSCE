// Pictures for the Must know topics, and the arrow that follows the voice. Stage.pick(cue) is called when the reader taps a part or a tab.
// view = {k:kind, n:tab name, t:title, d:data}. Every part has a key; a sentence points at "view index:key".
// kinds: art (drawing by name, d:{key:[caption,x,y]}), flow (questions with exits), time (steps in time), cards, cmp (side by side), scale (number line)
const Stage=(()=>{
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches,E=s=>String(s??'').replace(/[&<>"]/g,c=>`&#${c.charCodeAt(0)};`);
const R={
 art:v=>`<div class="art">${Art[v.a]()}</div>`,
 // [key, question, note, exit label, exit, exit note, label down]  |  [key, step, note] (s)  |  last row = where this case ends
 flow:v=>`<div class="flow">${v.d.map((r,i)=>{const end=i===v.d.length-1;return r.length>4?`<div class="fq"><div class="nd q" data-k="${r[0]}"><b>${E(r[1])}</b>${r[2]?`<span>${E(r[2])}</span>`:''}</div><i class="ar">${E(r[3])}</i><div class="nd x" data-k="${r[0]}x"><b>${E(r[4])}</b>${r[5]?`<span>${E(r[5])}</span>`:''}</div></div>${end?'':`<i class="dn">${E(r[6]||'ไม่')}</i>`}`:`<div class="nd ${end?'e':'s'}" data-k="${r[0]}"><b>${E(r[1])}</b>${r[2]?`<span>${E(r[2])}</span>`:''}</div>${end?'':`<i class="dn">${E(r[3]||'')}</i>`}`}).join('')}</div>`,
 time:v=>`<ol class="time">${v.d.map(r=>`<li data-k="${r[0]}" class="${r[4]||''}"><b>${E(r[1])}</b><div><strong>${E(r[2])}</strong>${r[3]?`<span>${E(r[3])}</span>`:''}</div></li>`).join('')}</ol>`,
 cards:v=>`<div class="cards c${v.c||2}">${v.d.map(r=>`<div data-k="${r[0]}" class="${r[4]||''}"><b>${E(r[1])}</b><strong>${E(r[2])}</strong>${r[3]?`<span>${E(r[3])}</span>`:''}</div>`).join('')}</div>`,
 cmp:v=>`<table class="cmp"><thead><tr><th></th>${v.h.map(([k,t])=>`<th data-k="${k}">${E(t)}</th>`).join('')}</tr></thead><tbody>${v.d.map(r=>`<tr data-k="${r[0]}"><th>${E(r[1])}</th>${r.slice(2).map((x,i)=>`<td data-k="${v.h[i][0]}">${E(x)}</td>`).join('')}</tr>`).join('')}</tbody></table>`,
 // zones: [key, from, to, label, tone, note]; marks: [key, value, label]
 scale:v=>{const w=x=>(x-v.lo)/(v.hi-v.lo)*100;return`<div class="scale"><div class="sb">${v.d.map(z=>`<div data-k="${z[0]}" class="z ${z[4]}" style="width:${(w(z[2])-w(z[1])).toFixed(1)}%"><b>${E(z[3])}</b></div>`).join('')}${(v.m||[]).map(m=>`<u data-k="${m[0]}" style="left:${w(m[1]).toFixed(1)}%"><i>${E(m[2])}</i></u>`).join('')}</div><div class="tk">${v.d.slice(1).map(z=>`<span style="left:${w(z[1]).toFixed(1)}%">${E(z[1])}</span>`).join('')}</div>${v.u?`<p class="un">${E(v.u)}</p>`:''}<ul>${v.d.map(z=>`<li data-k="${z[0]}" class="${z[4]}"><b>${E(z[3])}</b><span>${E(z[5]||'')}</span></li>`).join('')}</ul></div>`}};
function build(st,V){st._v=V;
 st.innerHTML=`<div class="vs">${V.map((v,i)=>`<div class="view v-${v.k}" data-n="${i}">${R[v.k](v)}</div>`).join('')}<div class="ptr" aria-hidden="true"><span class="ring"></span><svg viewBox="0 0 34 42"><path d="M3 2L30 25L18 26L25 39L18 41L12 28L3 36Z" fill="#ffd23f" stroke="#26130f" stroke-width="2.500" stroke-linejoin="round"/></svg></div></div><div class="cap"><b></b>${V.length>1?`<div class="tabs">${V.map((v,i)=>`<button data-v="${i}">${E(v.n)}</button>`).join('')}</div>`:''}</div>`;
 st.querySelectorAll('.tabs button').forEach(b=>b.onclick=()=>{point(st,b.dataset.v+':');api.pick?.(b.dataset.v+':')});
 st.querySelectorAll('[data-k]').forEach(e=>e.addEventListener('click',x=>{x.stopPropagation();const c=e.closest('.view').dataset.n+':'+e.dataset.k.split(' ')[0];point(st,c);api.pick?.(c)}));
 point(st,'0:')}
function point(st,cue){
 const p=st.querySelector('.ptr');if(!cue){p.style.opacity=0;st.querySelectorAll('.view.f').forEach(e=>e.classList.remove('f'));return}
 const[n,k]=cue.split(':'),v=st._v[n];let w;st.querySelectorAll('.view').forEach(e=>{const m=e.dataset.n===n;e.classList.toggle('show',m);e.classList.remove('f');if(m)w=e});if(!w)return;
 st.querySelectorAll('.tabs button').forEach(b=>{const m=b.dataset.v===n;b.setAttribute('aria-pressed',m);if(m){const t=b.parentElement;t.scrollTo({left:b.offsetLeft-t.offsetLeft-(t.clientWidth-b.offsetWidth)/2,behavior:calm?'auto':'smooth'})}});
 const on=[];w.querySelectorAll('[data-k]').forEach(e=>{const m=k&&e.dataset.k.split(' ').includes(k);e.classList.toggle('on',m);if(m)on.push(e)});
 const L=v.k==='art'&&v.d[k];const cb=st.querySelector('.cap b');cb.textContent=L?L[0]:v.t;cb.style.fontSize='';const cw=cb.clientWidth/cb.scrollWidth;if(cw<1)cb.style.fontSize=Math.max(12,15.5*cw-.1).toFixed(1)+'px';if(!on.length){p.style.opacity=0;if(!k)w.scrollTop=0;return}
 w.classList.add('f');const t=on[0],wb=w.getBoundingClientRect();let r=t.getBoundingClientRect();
 if(w.scrollHeight>w.clientHeight+4){const to=Math.max(0,Math.min(w.scrollHeight-w.clientHeight,w.scrollTop+r.top-wb.top-(w.clientHeight-r.height)/2)),d=to-w.scrollTop;w.scrollTo({top:to,behavior:calm?'auto':'smooth'});r=new DOMRect(r.x,r.y-d,r.width,r.height)}
 const box=st.querySelector('.vs').getBoundingClientRect();let x,y;
 if(L&&L[1]!=null){const s=w.querySelector('svg'),q=new DOMPoint(L[1],L[2]).matrixTransform(s.getScreenCTM());x=q.x-box.left;y=q.y-box.top}
 else{x=r.left-box.left+(v.k==='art'?r.width*.6:Math.max(r.width-34,r.width*.55));y=r.top-box.top+r.height*.62}
 p.style.opacity=1;p.style.transform=`translate(${Math.min(x,box.width-30).toFixed(1)}px,${Math.min(y,box.height-30).toFixed(1)}px)`}
const api={build,point,pick:null};return api})();
