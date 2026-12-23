// iPhones older than iOS 16.4 cannot run talk.js and device-voice.js (they do not know one kind of search pattern used there).
// The lessons must still open on them, so here is a plain stand-in without sound. On every other device this file does nothing.
// The same file is used by Pocket MEQ, Pocket Sx and Pocket OSCE.
(()=>{
const has=n=>{try{return Function('return typeof '+n)()!=='undefined'}catch(e){return true}};
if(!has('Talk')){const f=t=>String(t||'').replace(/<[^>]+>/g,'').trim();f.unit=h=>({t:f(h)||'-',lang:'th'});self.Talk=f}
if(!has('DeviceVoice')){const no=()=>false;
 const help=()=>alert('เสียงอ่านใช้ได้ตั้งแต่ iOS 16.4 ขึ้นไป อัปเดตเครื่องหรือเบราว์เซอร์แล้วจะมีเสียง ส่วนเนื้อหาอ่านได้ตามปกติ');
 const button=after=>{if(document.getElementById('dv'))return;const b=document.createElement('button');b.id='dv';b.type='button';b.className='ic';b.setAttribute('aria-label','ทำไมไม่มีเสียง');b.innerHTML='<svg viewBox="0 0 24 24"><path d="M4 9.5v5h3.5L12 18V6L7.5 9.5zM16 9.5l5 5M21 9.5l-5 5"/></svg>';b.onclick=help;after.after(b)};
 self.DeviceVoice={can:false,usable:no,listed:()=>Promise.resolve(),pick:()=>null,all:()=>[],make:()=>null,help,button,parts:(t,l)=>[{l:l||'th',t}],wt:t=>t.length,watch(){},fails:0}}
})();
