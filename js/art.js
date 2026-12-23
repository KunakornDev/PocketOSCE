// Drawings. Art.door(id) = station door on the home page (its icon is in icons.js),
// Art.<name>() = a drawing for a Must know topic; data-k marks the parts the arrow can point at.
const Art={};
{
const O='#26130f',sv=(s,vb='0 0 600 400')=>`<svg viewBox="${vb}" role="img">${s}</svg>`;
const p=(d,f='none',c=O,w=4,x='')=>`<path d="${d}" fill="${f}" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" ${x}/>`;
const e=(x,y,a,b,f,c=O,w=4,o='')=>`<ellipse cx="${x}" cy="${y}" rx="${a}" ry="${b}" fill="${f}" stroke="${c}" stroke-width="${w}" ${o}/>`;
const r=(x,y,w,h,f,rx=8,c=O,s=4)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" fill="${f}" stroke="${c}" stroke-width="${s}"/>`;
const t=(x,y,s,a='middle',o='')=>`<text x="${x}" y="${y}" text-anchor="${a}" ${o}>${s}</text>`;
const k=(n,s)=>`<g data-k="${n}">${s}</g>`,kg=(n,s)=>`<g data-k="${n}" class="g">${s}</g>`,at=(x,y,s,sc=1,ro=0)=>`<g transform="translate(${x} ${y}) scale(${sc}) rotate(${ro})">${s}</g>`;
const L=(x,y,X,Y,c=O,w=3)=>p(`M${x} ${y}L${X} ${Y}`,'none',c,w);
const arr=(x,y,X,Y,c='#c91d33',w=7)=>{const q=Math.atan2(Y-y,X-x),h=w*2.4,f=s=>`${(X-h*Math.cos(q+s)).toFixed(1)} ${(Y-h*Math.sin(q+s)).toFixed(1)}`;return p(`M${x} ${y}L${X} ${Y}M${f(.6)}L${X} ${Y}L${f(-.6)}`,'none',c,w)};
const tube=(d,w,c,o=O)=>p(d,'none',o,w+7)+p(d,'none',c,w);
const SK='#f3cdae',SH='#e3ad88',BN='#f7eed9',RD='#e2574f',LV='#a8432f',PK='#f0a59b',BL='#4a7fd6',YL='#ffd23f',GR='#5fb573',WH='#fff';
Object.assign(Art,{_:{O,sv,p,e,r,t,k,kg,at,L,arr,tube,SK,SH,BN,RD,LV,PK,BL,YL,GR,WH}});
// ---------- station doors ----------
Art.door=n=>`<svg viewBox="0 0 120 150" aria-hidden="true"><rect x="6" y="6" width="108" height="144" rx="6" fill="#26130f"/><rect x="12" y="12" width="96" height="138" fill="#1d1a26"/><g class="leaf"><rect x="13" y="13" width="94" height="137" rx="3" fill="var(--band)"/><rect x="20" y="20" width="80" height="66" rx="8" fill="#fff" stroke="#26130f" stroke-width="4"/><g transform="translate(33 26) scale(1.13)" fill="currentColor" color="#16131c">${Art.ICO[n]}</g><rect x="24" y="98" width="72" height="42" rx="5" fill="#fff" fill-opacity=".14"/><circle cx="96" cy="104" r="6" fill="#ffd23f" stroke="#26130f" stroke-width="3"/></g></svg>`;
}
