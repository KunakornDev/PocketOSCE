// Turns one spoken unit of the book into words for the voice. The text on screen is not changed.
// Talk.unit(innerHTML) -> {t: words, lang: 'th' | 'en', one: the words when the Thai voice reads all of it}.  A unit with no Thai letter is read by the English voice in English words;
// any other unit is read in Thai: symbols, units, prescription short forms and letter abbreviations become Thai words.
// The markup carries meaning: <i>(disease)</i> = "think of", <b>label:</b> = a label, <q>|</q> = the next item, <small> = a source (not read).
const Talk=(()=>{
const N='\\d+(?:,\\d{3})*(?:\\.\\d+)?';
// ---------- units ----------
const U={mg:'มิลลิกรัม',mcg:'ไมโครกรัม','µg':'ไมโครกรัม','μg':'ไมโครกรัม',kg:'กิโลกรัม',g:'กรัม',gm:'กรัม',mL:'มิลลิลิตร',ml:'มิลลิลิตร',cc:'ซีซี',dL:'เดซิลิตร',L:'ลิตร',mEq:'มิลลิอิควิวาเลนต์',mmol:'มิลลิโมล',mmHg:'มิลลิเมตรปรอท',cm:'เซนติเมตร',mm:'มิลลิเมตร',kcal:'กิโลแคลอรี',oz:'ออนซ์',IU:'ยูนิต',units:'ยูนิต',unit:'ยูนิต',U:'ยูนิต',mU:'มิลลิยูนิต',ng:'นาโนกรัม',ms:'มิลลิวินาที',min:'นาที',mins:'นาที',s:'วินาที',sec:'วินาที',h:'ชั่วโมง',hr:'ชั่วโมง',hrs:'ชั่วโมง',hours:'ชั่วโมง',hour:'ชั่วโมง',day:'วัน',days:'วัน',d:'วัน',wk:'สัปดาห์',wks:'สัปดาห์',week:'สัปดาห์',weeks:'สัปดาห์',mo:'เดือน',month:'เดือน',months:'เดือน',yr:'ปี',yrs:'ปี',year:'ปี',years:'ปี',dose:'โดส',doses:'โดส',tab:'เม็ด',tabs:'เม็ด',cap:'แคปซูล',caps:'แคปซูล',fL:'เฟมโตลิตร',HPF:'เอชพีเอฟ',hpf:'เอชพีเอฟ',LPF:'แอลพีเอฟ',m:'เมตร',pg:'พิโกกรัม',mIU:'มิลลิยูนิต','µIU':'ไมโครยูนิต',mOsm:'มิลลิออสโมล',mV:'มิลลิโวลต์',nmol:'นาโนโมล','µmol':'ไมโครโมล','m2':'ตารางเมตร','m²':'ตารางเมตร','mm3':'ลูกบาศก์มิลลิเมตร','mm³':'ลูกบาศก์มิลลิเมตร','cu.mm':'ลูกบาศก์มิลลิเมตร','µL':'ไมโครลิตร','μL':'ไมโครลิตร',cmH2O:'เซนติเมตรน้ำ',Hz:'เฮิรตซ์',bpm:'ครั้งต่อนาที',J:'จูล'};
const UE={mg:'milligrams',mcg:'micrograms','µg':'micrograms','μg':'micrograms',kg:'kilograms',g:'grams',gm:'grams',mL:'milliliters',ml:'milliliters',cc:'cc',dL:'deciliters',L:'liters',mEq:'milliequivalents',mmol:'millimoles',mmHg:'millimeters of mercury',cm:'centimeters',mm:'millimeters',kcal:'kilocalories',oz:'ounces',IU:'units',units:'units',unit:'unit',U:'units',mU:'milliunits',ng:'nanograms',ms:'milliseconds',min:'minutes',mins:'minutes',s:'seconds',sec:'seconds',h:'hours',hr:'hours',hrs:'hours',d:'days',wk:'weeks',wks:'weeks',mo:'months',yr:'years',yrs:'years',tab:'tablets',tabs:'tablets',cap:'capsules',caps:'capsules',fL:'femtoliters',HPF:'high power field',hpf:'high power field',LPF:'low power field',m:'meters',pg:'picograms',mIU:'milli international units','µIU':'micro international units',mOsm:'milliosmoles',mV:'millivolts',nmol:'nanomoles','µmol':'micromoles','m2':'square meter','m²':'square meter','mm3':'cubic millimeter','mm³':'cubic millimeter','µL':'microliter','μL':'microliter',cmH2O:'centimeters of water',Hz:'hertz',bpm:'beats per minute',J:'joules'};
// one of a unit: 1 tablet, per milliliter
const one={};Object.values(UE).forEach(v=>{if(/s$/.test(v)&&!/ of |hertz$/.test(v))one[v]=v.slice(0,-1)});
const key=o=>Object.keys(o).sort((a,b)=>b.length-a.length).map(k=>k.replace(/[.]/g,'\\.')).join('|');
const ks=key(U),ke=key(UE);
// ---------- Thai short forms written with a full stop ----------
const TH={'ชม.':'ชั่วโมง','รพ.':'โรงพยาบาล ','กก.':'กิโลกรัม','ซม.':'เซนติเมตร','มม.':'มิลลิเมตร','มล.':'มิลลิลิตร','มก.':'มิลลิกรัม','ออนซ์.':'ออนซ์','พ.ศ.':'พอศอ','น.ส.':'นางสาว','สธ.':'กระทรวงสาธารณสุข','ม.ค.':'มกราคม','ก.พ.':'กุมภาพันธ์','มี.ค.':'มีนาคม','เม.ย.':'เมษายน','พ.ค.':'พฤษภาคม','มิ.ย.':'มิถุนายน','ก.ค.':'กรกฎาคม','ส.ค.':'สิงหาคม','ก.ย.':'กันยายน','ต.ค.':'ตุลาคม','พ.ย.':'พฤศจิกายน','ธ.ค.':'ธันวาคม'};
const thr=new RegExp(Object.keys(TH).sort((a,b)=>b.length-a.length).map(k=>k.replace(/\./g,'\\.')).join('|'),'g');
// ---------- sources in brackets are not read ----------
const ORG='โพย|เฉลยในโพย|ใบประเมินในโพย|AAFP|ACG|ACG-CAG|AGA|BSG|IDSA|ESC|AHA|ACC|ADA|GINA|GOLD|KDIGO|NICE|WHO|CDC|ACOG|RCOG|RTCOG|SOGC|ESHRE|ASCCP|AAOS|AAO-HNS|AAP|AAPMR|WSES|ASCRS|AASLD|EASL|NTP|JAMA|NEJM|BMJ|BJSM|Lancet|Dtsch Arztebl|Delphi|Halabchi|GLOBOCAN|UNICEF|CPG|ไทย|แนวทางไทย|กรมอนามัย|กรมควบคุมโรค|ศิริราช|จุฬา|รามาธิบดี|คู่มือ RDU ร้านยา|Thai J Rheumatol|PMC\\d+';
const srcP=new RegExp(`\\(\\s*(?:${ORG})(?:[ ,]+(?:${ORG}|\\d{2,4}(?:/\\d{2,4})?))*\\s*\\)`,'g');
const ROM={I:1,II:2,III:3,IV:4,V:5,VI:6,VII:7,VIII:8,IX:9,X:10,XI:11,XII:12},rom='(X{0,1}(?:IX|IV|V?I{1,3}|V|X))';
const romW='grade|stage|class|type|phase|degree|Grade|Stage|Class|Type|Phase|Tanner|Goligher|NYHA|Killip|ASA|Hinchey|Forrest|Mallampati|CN|ระยะ|ระดับ|ชนิด|เกรด';
const romR=new RegExp(`\\b(${romW})(\\s+)${rom}(?:(\\s*[–-]\\s*|\\s*,\\s*|\\s+(?:และ|หรือ|or|and|to)\\s+)${rom})?(?![A-Za-z])`,'g');
// a run of roman numerals ("III, IV และ VI", "III, IV, V, VI") is a list of numbers when at least one of them can only be a numeral
const romSeq=new RegExp(`(?<![A-Za-z0-9])${rom}(?:(?:\\s*,\\s*|\\s*[–-]\\s*|\\s+(?:และ|หรือ|or|and|to)\\s+)${rom})+(?![A-Za-z0-9])`,'g'),romTok=new RegExp(`(?<![A-Za-z0-9])${rom}(?![A-Za-z0-9])`,'g');
const deRom=s=>s.replace(romSeq,m=>/(?<![A-Za-z0-9])(VIII|VII|VI|III|II|IX|XII|XI)(?![A-Za-z0-9])/.test(m)?m.replace(romTok,x=>ROM[x]):m).replace(romR,(m,w,sp,a,j,b)=>`${w}${sp}${ROM[a]}${b?`${j}${ROM[b]}`:''}`).replace(/\bleads? II, III(,? (?:and |และ )?)aVF/g,'lead 2, 3$1aVF').replace(/\bII, III(,? (?:and |และ )?)aVF/g,'2, 3$1aVF').replace(/\bI, aVL\b/g,'1, aVL');
const sup={'⁰':0,'¹':1,'²':2,'³':3,'⁴':4,'⁵':5,'⁶':6,'⁷':7,'⁸':8,'⁹':9};
// ---------- letter abbreviations, said the way Thai doctors say them ----------
const LN={A:'เอ',B:'บี',C:'ซี',D:'ดี',E:'อี',F:'เอฟ',G:'จี',H:'เอช',I:'ไอ',J:'เจ',K:'เค',L:'แอล',M:'เอ็ม',N:'เอ็น',O:'โอ',P:'พี',Q:'คิว',R:'อาร์',S:'เอส',T:'ที',U:'ยู',V:'วี',W:'ดับเบิลยู',X:'เอกซ์',Y:'วาย',Z:'แซด'};
// said as a word, or better known by a Thai name
const W={GERD:'เกิร์ด',STEMI:'สเตมี',NSTEMI:'เอ็นสเตมี',NSAIDs:'เอ็นเสด',NSAID:'เอ็นเสด',AIDS:'เอดส์',COVID:'โควิด',SPIKES:'สไปก์ส',GATHER:'แกเธอร์',LEEP:'ลีพ',PALM:'ปาล์ม',COEIN:'โคอีน',LODCRAFTS:'ลอดคราฟต์ส',LODCRAFT:'ลอดคราฟต์',HELLP:'เฮลพ์',BISAP:'ไบแซป',SIRS:'เซิร์ส',DOT:'ดอท',PEP:'เป็ป',PrEP:'เพร็พ',US:'อัลตราซาวด์',CXR:'เอกซเรย์ปอด',UNICEF:'ยูนิเซฟ',ARIA:'อาเรีย',GINA:'จีน่า',FIGO:'ฟีโก้',TORCH:'ทอร์ช',NURSE:'เนิร์ส',SNOOP:'สนูป',MANTRELS:'แมนเทรลส์',FAST:'ฟาสต์',RICE:'ไรซ์',CAGE:'เคจ',SOAP:'โซป',OSCE:'ออสกี้',LASIK:'เลสิก',MART:'มาร์ต',DASH:'แดช',GRACE:'เกรซ',TIMI:'ทิมี',FABER:'เฟเบอร์',HSIL:'เอชซิล',LSIL:'แอลซิล',ASCUS:'แอสคัส',HEADSS:'เฮดส์',CHOCOLATE:'ช็อกโกแลต',FIFE:'ไฟฟ์',CHAT:'แชต',GLOBOCAN:'โกลโบแคน',BRCA:'บราก้า',DMARDs:'ดีมาร์ด',DMARD:'ดีมาร์ด',RIF:'ริฟ',COX:'ค็อกซ์',IGRA:'อิกร้า',ANCA:'แองก้า',NAAT:'แนต',CABG:'แค็บเบจ',HOCM:'ฮอคั่ม',TACE:'เทซ',ATRA:'แอทร้า',CIWA:'ซีว่า',PICA:'ไพก้า',AICA:'ไอก้า',
 'OB-GYN':'สูตินรีเวช','BI-RADS':'ไบแรดส์','rt-PA':'อาร์ทีพีเอ',tPA:'ทีพีเอ',aPTT:'เอพีทีที',hCG:'เอชซีจี',eGFR:'อีจีเอฟอาร์',dT:'ดีที',aP:'เอพี',Tdap:'ทีแด็ป',Xpert:'เอกซ์เปิร์ต',
 SpO2:'ออกซิเจนปลายนิ้ว',HbA1c:'ฮีโมโกลบินเอวันซี',Hb:'ฮีโมโกลบิน',Hct:'ฮีมาโทคริต',Plt:'เกล็ดเลือด',Cr:'ครีเอตินีน',CrCl:'ครีเอตินีนเคลียแรนซ์',Na:'โซเดียม',Cl:'คลอไรด์',HCO3:'ไบคาร์บอเนต',Ca:'แคลเซียม',Mg:'แมกนีเซียม',PO4:'ฟอสเฟต',NaCl:'โซเดียมคลอไรด์',KCl:'เคซีแอล',MgSO4:'แมกนีเซียมซัลเฟต',O2:'ออกซิเจน',CO2:'คาร์บอนไดออกไซด์',PaO2:'พีเอโอทู',PaCO2:'พีเอซีโอทู',FiO2:'เอฟไอโอทู',pH:'พีเอช',
 IgM:'ไอจีเอ็ม',IgG:'ไอจีจี',IgA:'ไอจีเอ',IgE:'ไอจีอี',HBsAg:'เอชบีเอสแอนติเจน',HBeAg:'เอชบีอีแอนติเจน',HBs:'เอชบีเอส',HBc:'เอชบีซี',TRAb:'ทีแร็บ',LCx:'แอลซีเอกซ์',GnRH:'จีเอ็นอาร์เอช',TnT:'โทรโปนินที',TnI:'โทรโปนินไอ',HbH:'ฮีโมโกลบินเอช',HbE:'ฮีโมโกลบินอี',DTaP:'ดีแทป',QTc:'คิวทีซี',FT4:'ฟรีทีโฟร์',FT3:'ฟรีทีทรี',T4:'ทีโฟร์',T3:'ทีทรี',B12:'บีสิบสอง',B6:'บีหก',B1:'บีหนึ่ง',CD4:'ซีดีโฟร์',G6PD:'จีซิกซ์พีดี',HER2:'เฮอร์ทู',FEV1:'เอฟอีวีวัน',aVF:'เอวีเอฟ',aVL:'เอวีแอล',aVR:'เอวีอาร์',EV71:'อีวีเจ็ดสิบเอ็ด',H1N1:'เอชวันเอ็นวัน',H3N2:'เอชสามเอ็นสอง',N95:'เอ็นเก้าสิบห้า',TG18:'โตเกียวไกด์ไลน์สิบแปด',ABCD2:'เอบีซีดีทู',mRS:'เอ็มอาร์เอส'};
// Outside Claude two voices can read one line (js/device-voice.js), so abbreviations stay in English letters for the English voice there. WE = said as English words.
// When one voice reads the whole line (Claude's, or the device's Thai voice without breaks) they are written the way Thai doctors say them.
const MIX=!(typeof self!=='undefined'&&self.claude?.use),WE={US:'ultrasound',CXR:'chest X-ray',Plt:'platelet',Hb:'hemoglobin',Hct:'hematocrit',Cr:'creatinine',CrCl:'creatinine clearance',Na:'sodium',Cl:'chloride',HCO3:'bicarbonate',Ca:'calcium',Mg:'magnesium',PO4:'phosphate',NaCl:'sodium chloride',MgSO4:'magnesium sulfate',O2:'oxygen',SpO2:'oxygen saturation',TnT:'troponin T',TnI:'troponin I',HbH:'hemoglobin H',HbE:'hemoglobin E',FT4:'free T4',FT3:'free T3',TG18:'Tokyo guidelines 18','OB-GYN':'O B G Y N',NURSE:'NURSE'};
const wr=new RegExp(`(?<![A-Za-z0-9])(${Object.keys(W).sort((a,b)=>b.length-a.length).join('|')})(?![A-Za-z0-9])`,'g');
const spell=w=>w.replace(/[A-Z]/g,c=>LN[c]).replace(/([ก-๙])(\d)/g,'$1 $2').replace(/(\d)([ก-๙])/g,'$1 $2');
// ---------- the markup ----------
const ent=s=>s.replace(/&lt;/g,'<').replace(/&gt;/g,'>').replace(/&amp;/g,'&').replace(/&quot;/g,'"').replace(/&#39;/g,"'").replace(/&nbsp;/g,' ');
const pre=h=>ent(String(h||'')
 .replace(/<small>[\s\S]*?<\/small>/g,' ')
 .replace(/<em class="st">\s*(★+)\s*<\/em>/g,(m,x)=>x.length>2?' ✪ ':' ')
 .replace(/<q>\|<\/q>/g,' ¦ ')
 .replace(/<i>\(([\s\S]*?)\)<\/i>/g,(m,x)=>` ⟦${x}⟧ `)
 .replace(/<b>([\s\S]*?)<\/b>/g,(m,x)=>{const t=x.replace(/<[^>]+>/g,'').trim();return/:$/.test(t)?`${t.slice(0,-1).trim()} ⁞ `:x})
 .replace(/<[^>]+>/g,''))
 .replace(srcP,' ').replace(/\(\s*(?:19|20)\d\d\/\d\s*\)/g,' ').replace(/\(โพย:\s*/g,'(ในโพย ').replace(/\(โพย\s+/g,'(')
 .replace(/★{3,}/g,' ✪ ').replace(/★+/g,' ').replace(/[①-⑨]/g,c=>' '+(c.charCodeAt(0)-0x245f)+' ').replace(/[“”"]/g,' ').replace(/[\[\]{}*_]/g,' ');
// ---------- Thai ----------
const rules=MIX=>{const mx=(en,th)=>MIX?en:th;return[
 [/✪/g,' อันดับแรก ⁞ '],[/\.{3,}|…/g,' '],[/[‘]/g,' '],[/^\s*([A-Z]) (?=[ก-๙])/,'$1 ⁞ '],
 [/\bU\s*=\s*U\b/g,mx('U equals U','ยูเท่ากับยู')],[/\bNa[-\/]K ATPase/g,mx('sodium potassium A T P ace','โซเดียมโพแทสเซียมเอทีพีเอส')],[/\bNa[-\/]K(?= pump)/g,mx('sodium potassium','โซเดียมโพแทสเซียม')],[/\bsp\.\s?gr\.?/g,'specific gravity'],[/\bhs-(?=troponin|cTn|Tn|CRP)/g,'high sensitivity '],[/\bG\/M\b/g,mx('group and match','กรุ๊ปแมตช์เลือด')],[/\bH\/C\b/g,mx('hemoculture','ฮีโมคัลเจอร์')],[/\bC\/D\b/g,'cup to disc'],[/\bAg\/Ab\b/g,mx('antigen antibody','แอนติเจนแอนติบอดี')],
 [/\b1st\b/g,'first'],[/\b2nd\b/g,'second'],[/\b3rd\b/g,'third'],[/\b4th\b/g,'fourth'],[/\b5th\b/g,'fifth'],
 // sizes: 7 x 4 x 4 cm
 [new RegExp(`(${N})\\s*[x×]\\s*(${N})(?:\\s*[x×]\\s*(${N}))?(?=\\s*(?:cm|mm|ซม|มม|เซนติเมตร|มิลลิเมตร))`,'g'),(m,a,b,c)=>`${a} คูณ ${b}${c?` คูณ ${c}`:''}`],
 [/(\d)-(?=(?:g|mg|mL|cm|mm|kg)(?![A-Za-z]))/g,'$1 '],
 [/(\d)\s*[×x]\s*10\s*\^?\s*([⁰¹²³⁴⁵⁶⁷⁸⁹]|\d)/g,(m,a,b)=>`${a} คูณสิบกำลัง ${sup[b]??b} `],[/\b10\s*\^?\s*([⁰¹²³⁴⁵⁶⁷⁸⁹])/g,(m,b)=>`สิบกำลัง ${sup[b]} `],
 [/⟦([^⟧]*)⟧/g,(m,x)=>` นึกถึง ${x.replace(/\s*:\s*/g,' จาก ').replace(/\s*;\s*/g,' , ')} `],
 [thr,m=>TH[m]],[/(^|[^ก-๙])ม\.\s*(?=\d)/g,'$1มาตรา '],[/(^|\s)น\.\s*(?=\d)/g,'$1หน้า '],
 [/\bNLE\s+(\d)\/(20\d\d)/g,'NLE รอบ $1 ปี $2'],[/รอบ\s*(\d)\/(20\d\d)/g,'รอบ $1 ปี $2'],[/\b(20\d\d)\/(\d)\b/g,'ปี $1 รอบ $2'],
 // orders
 [/\bq\s*(\d+)\s*[–-]\s*(\d+)\s*(?:h|hr|hrs)\b/gi,'ทุก $1 ถึง $2 ชั่วโมง'],[/\bq\s*(\d+)\s*(?:h|hr|hrs)\b/gi,'ทุก $1 ชั่วโมง'],[/\bq\s*(\d+(?:[–-]\d+)?)\s*min\b/gi,'ทุก $1 นาที'],[/\bq\s*(\d+)\s*(?:wk|weeks?)\b/gi,'ทุก $1 สัปดาห์'],
 [/[x×]\s*(\d+)\s*(วัน|สัปดาห์|เดือน|ชั่วโมง|โดส)/g,' นาน $1 $2'],[/(ชั่วโมง|นาที|min)\s*x\s*(\d+)\s*(h|hr|days?|doses?|min)\b/g,'$1 นาน $2 $3'],[/\bx\s*(\d+)\s*(days?|doses?|weeks?|wk|h)\b/g,' นาน $1 $2'],[/\bx\s*(\d+)\b/g,' $1 ครั้ง'],
 [/\bPO\b/g,'กิน'],[/\bSL\b/g,'อมใต้ลิ้น'],[/\bSC\b/g,'ฉีดใต้ผิวหนัง'],[/\bIM\b/g,'ฉีดเข้ากล้าม'],[/\b(?:od|OD)\b/g,'วันละครั้ง'],[/\bdaily\b/g,'วันละครั้ง'],[/\bbid\b/gi,'วันละ 2 ครั้ง'],[/\btid\b/gi,'วันละ 3 ครั้ง'],[/\bqid\b/gi,'วันละ 4 ครั้ง'],[/\bhs\b/g,'ก่อนนอน'],[/\bac\b/g,'ก่อนอาหาร'],[/\bpc\b/g,'หลังอาหาร'],[/\bprn\b/gi,'เมื่อมีอาการ'],[/\bstat\b/gi,'ทันที'],[/#\s*(\d+)/g,'จำนวน $1'],
 [/\bDDx\b/g,'วินิจฉัยแยกโรค'],[/\bDx\b/g,'วินิจฉัย'],[/\bHx\b/g,'ซักประวัติ'],[/\bIx\b/g,'ส่งตรวจ'],[/\bMx\b/g,'การรักษา'],[/\bV\/S\b/g,'vital signs'],[/\bRx\b/g,'ใบสั่งยา'],[/\bw\/o\b/g,'without'],[/\bU\/S\b/g,mx('ultrasound','อัลตราซาวด์')],[/\bX-?rays?\b/gi,mx('X-ray','เอกซเรย์')],[/\bCOVID-19\b/g,mx('COVID 19','โควิด 19')],[/\banti-(?=[A-Z])/g,mx('anti ','แอนติ ')],[/\bbeta-(?=hCG)/g,mx('beta ','เบต้า ')],[/\bI\/O\b/g,'intake output'],
 // numbers written small or with signs
 [/½\s*[–-]\s*/g,'ครึ่งถึง '],[/(\d)\s*½/g,'$1 ครึ่ง'],[/½/g,'ครึ่ง'],
 [/(\d)\s*÷\s*(?=\d)/g,'$1 หาร '],[/(\d)\s*−\s*(?=\d)/g,'$1 ลบ '],[/[−](?=\s*\d)/g,' ลบ '],[/(^|[\s(,])-(?=\d+(?:\.\d+)?\s*SD)/g,'$1ลบ '],[/\+(?=\d+(?:\.\d+)?\s*SD)/g,' บวก '],
 // comparisons
 [new RegExp(`≥\\s*(${N}(?:\\s*[–/-]\\s*${N})?)(\\s*(?:%|°C|/\\s?(?:${ks})(?![A-Za-z])|(?:${ks})(?![A-Za-z])|ครั้ง|วัน|เดือน|ปี|สัปดาห์|นาที|ชั่วโมง|ข้อ|คะแนน|เท่า|โรค|คน|เม็ด|ต่อม))?`,'g'),(m,a,b)=>`${a}${b||''} ขึ้นไป `],
 [/≥/g,' ตั้งแต่ '],[/≤\s*/g,' ไม่เกิน '],[/<\s*/g,' น้อยกว่า '],[/>\s*/g,' มากกว่า '],[/±\s*(?=\d)/g,' บวกลบ '],[/\s*±\s*/g,' อาจให้ร่วมกับ '],[/~|≈/g,' ประมาณ '],
 // blood pressure, fractions, ratios, ranges
 [new RegExp(`(${N})\\/(${N})(?=\\s*(?:mg|mcg|g)(?![A-Za-z]))`,'g'),'$1 ทับ $2'],
 [/\b(\d{2,3})\/(\d{2,3})(?!\d|\/)/g,(m,a,b)=>+a>=50?`${a} ทับ ${b}`:`${a} ใน ${b}`],[/\b1\/2\b/g,'ครึ่ง'],[/\b(\d+)\/(\d+)\b(?!\/)/g,'$1 ใน $2'],
 [/\b(\d+)\s*:\s*(\d[\d,]*)\b/g,'$1 ต่อ $2'],
 [/(\d|[A-Za-zก-๙)%])\s*–\s*(?=[\dA-Zก-๙])/g,'$1 ถึง '],[/(\d)\s*-\s*(?=\d+\s*(?:%|mg|mL|นาที|วัน|ชั่วโมง|เดือน|ปี|สัปดาห์|ครั้ง|min|h\b))/g,'$1 ถึง '],[/[–—]/g,', '],
 // units, then "per"
 [new RegExp(`(${N}|ต่อ|x10\\^?\\d)\\s?(${ks})(?![A-Za-z0-9²³])`,'g'),(m,a,b)=>`${a} ${U[b]}`],
 [new RegExp(`/\\s?(${ks})(?![A-Za-z²])`,'g'),(m,b)=>` ต่อ ${U[b]}`],[/\/\s?(วัน|นาที|ชั่วโมง|สัปดาห์|เดือน|ปี|ครั้ง|มื้อ|คน|กิโลกรัม|โดส|kg)/g,' ต่อ $1'],
 [/(กรัม|ลิตร|ยูนิต|อิควิวาเลนต์)\s*\/\s*(?=\d)/g,'$1 ต่อ '],[/(?<![A-Za-z0-9])(kg|cm|mm|mg|mcg|mL|dL|mmHg)(?![A-Za-z0-9])/g,m=>U[m]],[/(ครึ่ง|[¼¾])\s*tabs?\b/g,'$1เม็ด'],
 [new RegExp(`(มิลลิกรัม|กรัม|มิลลิลิตร|ยูนิต|ไมโครกรัม|มิลลิอิควิวาเลนต์|กิโลแคลอรี) ต่อ (${ks})(?![A-Za-z²])`,'g'),(m,a,b)=>`${a} ต่อ ${U[b]}`],
 [/\bHz\b/g,'เฮิรตซ์'],[/\bbpm\b/g,'ครั้งต่อนาที'],
 [/°\s*C\b/g,' องศา '],[/°/g,' องศา '],[/%/g,' เปอร์เซ็นต์ '],[/β/g,'beta '],[/α/g,'alpha '],[/γ/g,'gamma '],[/²/g,' กำลังสอง'],[/³/g,' กำลังสาม'],[/×\s*10\^?/g,' คูณสิบกำลัง '],
 [/([A-Za-z0-9ก-๙])\+(?=[\s,)|/]|$)/g,'$1 บวก '],[/\s\+\s/g,' ร่วมกับ '],[/\+(?=\d)/g,' บวก '],[/\+/g,' กับ '],[/\s*→\s*/g,' แล้ว '],[/←/g,' '],[/↑/g,' เพิ่มขึ้น '],[/↓/g,' ลดลง '],[/\s*=\s*(?=[\d~≈])/g,' เท่ากับ '],[/\s*=\s*/g,' คือ '],[/×/g,' คูณ '],[/÷/g,' หาร '],[/&/g,' และ '],
 [/\(\s*/g,', '],[/\s*\)/g,', '],[/\s*[¦⁞]\s*/g,', '],[/\s*\|\s*/g,', '],[/([ก-๙])\/([ก-๙])/g,'$1 หรือ $2'],[/\//g,' '],[/:(?!\d)/g,', '],[/;/g,', '],[/·/g,' '],[/\?/g,' '],
 // letters
 [/(?<![A-Za-z0-9])(\d)(HRZE|HRE|HR|HP|H|R)(?![A-Za-z0-9])/g,(m,n,x)=>`${mx(x,spell(x))} ${n} เดือน `],[/(?<![A-Za-z0-9])3TC(?![A-Za-z0-9])/g,mx('3TC','สามทีซี')],[/(?<![A-Za-z0-9])II([abc])(?![A-Za-z0-9])/g,(m,x)=>mx(` 2${x} `,` 2 ${LN[x.toUpperCase()]} `)],[/(?<![A-Za-z0-9])I([ab])(?![A-Za-z0-9])/g,(m,x)=>mx(` 1${x} `,` 1 ${LN[x.toUpperCase()]} `)],[/(\d)Q(?![A-Za-z0-9])/g,mx('$1Q','$1 คิว')],[/(\d)G(?![A-Za-z0-9])/g,'$1 เกจ'],[/(\d)\s*−(?!\s*\d)/g,'$1 ลบ '],
 [wr,m=>mx(WE[m]||m,W[m])],[/(?<![A-Za-z0-9])(VIII|VII|VI|III|II|IX|XII|XI)(?![A-Za-z0-9])/g,m=>` ${ROM[m]} `],...(MIX?[]:[[/(?<![A-Za-z0-9])[A-Z]+\d+[A-Z0-9]*(?![A-Za-z])/g,spell],[/(?<![A-Za-z0-9])[A-Z]{2,6}s?(?![A-Za-z])/g,m=>spell(m.replace(/s$/,''))],[/(?<![A-Za-z0-9’'.-])[A-Z](?![A-Za-z0-9’'-])(?!\.[a-z])/g,m=>LN[m]]]),
 [/([ก-๙])\.\s(?=[a-z])/g,'$1 '],[/\s+/g,' '],[/\s+,/g,','],[/(,\s*){2,}/g,', '],[/^[\s,.]+|[\s,]+$/g,'']]};
const RT=rules(MIX),R1=MIX?rules(false):RT;
const thai=(s,R=RT)=>R.reduce((x,[a,b])=>x.replace(a,b),deRom(s).replace(/กลไก\s*[⁞:]\s*([^¦]*)/,(m,x)=>'กลไก ⁞ '+x.replace(/\s*→\s*/g,' ทำให้ ')));
// ---------- English ----------
const pl=(n,w)=>+String(n).replace(/,/g,'')===1&&one[w]?one[w]:w;
const RE=[
 [/✪/g,' first choice: '],[/\.{3,}|…/g,' '],[/(?<![A-Za-z0-9])(VIII|VII|VI|III|II|IX|XII|XI)(?![A-Za-z0-9])/g,m=>` ${ROM[m]} `],
 [/\bU\s*=\s*U\b/g,'U equals U'],[/\bsp\.\s?gr\.?/g,'specific gravity'],[/\bhs-(?=troponin|cTn|Tn|CRP)/g,'high sensitivity '],[/\bG\/M\b/g,'group and match'],[/\bH\/C\b/g,'hemoculture'],[/\bC\/D\b/g,'cup to disc'],[/\bAg\/Ab\b/g,'antigen antibody'],[/\bTG18\b/g,'Tokyo guidelines 2018'],
 [/\bE(\d)V(\d|T)M(\d)\b/g,'E $1, V $2, M $3'],[/(?<![A-Za-z0-9])I([ab])(?![A-Za-z0-9])/g,' 1 $1 '],[/(?<![A-Za-z0-9])II([abc])(?![A-Za-z0-9])/g,' 2 $1 '],
 [new RegExp(`(${N})\\s*[x×]\\s*(${N})(?:\\s*[x×]\\s*(${N}))?(?=\\s*(?:cm|mm))`,'g'),(m,a,b,c)=>`${a} by ${b}${c?` by ${c}`:''}`],
 [/(\d)-(?=(?:g|mg|mL|kg)(?![A-Za-z]))/g,'$1 '],
 [/(\d)\s*[×x]\s*10\s*\^?\s*([⁰¹²³⁴⁵⁶⁷⁸⁹]|\d)/g,(m,a,b)=>`${a} times ten to the ${sup[b]??b} `],[/\b10\s*\^?\s*([⁰¹²³⁴⁵⁶⁷⁸⁹])/g,(m,b)=>`ten to the ${sup[b]} `],
 [/⟦([^⟧]*)⟧/g,(m,x)=>/:/.test(x)?`, ${x.replace(/\s*:\s*/g,' suggests ')}, `:`, think of ${x}, `],
 [/\bq\s*(\d+)\s*[–-]\s*(\d+)\s*(?:h|hr|hrs)\b/gi,'every $1 to $2 hours'],[/\bq\s*1\s*(?:h|hr)\b/gi,'every hour'],[/\bq\s*(\d+)\s*(?:h|hr|hrs)\b/gi,'every $1 hours'],[/\bx\s*(\d+)\s*(?:h|hr|hrs)\b/g,' for $1 hours'],[/\bq\s*(\d+(?:[–-]\d+)?)\s*min\b/gi,'every $1 minutes'],[/\bq\s*(\d+)\s*(?:wk|weeks?)\b/gi,'every $1 weeks'],
 [/\bx\s*(\d+)\s*(days?|doses?|weeks?|months?)\b/g,' for $1 $2'],[/\bx\s*(\d+)\s*(?:wk|wks)\b/g,' for $1 weeks'],[/\bx\s*(\d+)\b/g,' $1 times'],
 [/\bPO\b/g,'by mouth'],[/\bSL\b/g,'sublingual'],[/\bSC\b/g,'subcutaneous'],[/\b(?:od|OD)\b/g,'once daily'],[/\bbid\b/gi,'twice a day'],[/\btid\b/gi,'three times a day'],[/\bqid\b/gi,'four times a day'],[/\bhs\b/g,'at bedtime'],[/\bac\b/g,'before meals'],[/\bpc\b/g,'after meals'],[/\bprn\b/gi,'as needed'],[/\bstat\b/gi,'immediately'],[/#\s*(\d+)/g,'dispense $1'],
 [/\bDDx\b/g,'differential diagnosis'],[/\bDx\b/g,'diagnosis'],[/\bHx\b/g,'history'],[/\bIx\b/g,'investigation'],[/\bMx\b/g,'management'],[/\bV\/S\b/g,'vital signs'],[/\bRx\b/g,'prescription'],[/\bw\/o\b/g,'without'],[/\bU\/S\b/g,'ultrasound'],
 [/\bSpO2\b/g,'oxygen saturation'],[/(percent|%)\s*RA\b/g,'$1 on room air'],[/\bHbA1c\b/g,'hemoglobin A1c'],[/\bHb\b/g,'hemoglobin'],[/\bHct\b/g,'hematocrit'],[/\bCr\b/g,'creatinine'],[/\bHCO3\b/g,'bicarbonate'],[/\bI\/O\b/g,'intake and output'],
 [/½/g,' half '],
 [/(\d)\s*÷\s*(?=\d)/g,'$1 divided by '],[/(\d)\s*−\s*(?=\d)/g,'$1 minus '],[/[−](?=\s*\d)/g,' minus '],
 [/≥\s*/g,' at least '],[/≤\s*/g,' at most '],[/<\s*/g,' less than '],[/>\s*/g,' more than '],[/±\s*(?=\d)/g,' plus or minus '],[/\s*±\s*/g,' with or without '],[/~|≈/g,' about '],
 [new RegExp(`(${N})\\/(${N})(?=\\s*(?:mg|mcg|g)(?![A-Za-z]))`,'g'),'$1 slash $2'],
 [/\b(\d{2,3})\/(\d{2,3})(?!\d|\/)/g,(m,a,b)=>+a>=50?`${a} over ${b}`:`${a} out of ${b}`],[/\b1\/2\b/g,'half'],[/\b(\d+)\/(\d+)\b(?!\/)/g,'$1 out of $2'],
 [/\b(\d+)\s*:\s*(\d[\d,]*)\b/g,'$1 to $2'],
 [/(\d)\s*–\s*(?=\d)/g,'$1 to '],[/(\d)\s*-\s*(?=\d+\s*(?:%|mg|mL|min|h\b|hours?|days?|weeks?|months?|years?|times|cm|mm|s\b|sec))/g,'$1 to '],[/\s[–—]\s/g,', '],[/[–—]/g,' to '],
 [new RegExp(`(${N})\\s?(${ke})(?![A-Za-z0-9²³])`,'g'),(m,a,b)=>`${a} ${pl(a,UE[b])}`],
 [new RegExp(`/\\s?(${ke})(?![A-Za-z²])`,'g'),(m,b)=>` per ${one[UE[b]]||UE[b]}`],[/\/\s?(day|dose|week|month|year|kg|min|hour)\b/g,' per $1'],[/(grams?|liters?|units?|equivalents?)\s*\/\s*(?=\d)/g,'$1 per '],[/(?<![A-Za-z0-9])(mg|mcg|mL|kg|cm|mm|dL)(?![A-Za-z0-9])/g,m=>UE[m]],
 [/°\s*C\b/g,' degrees Celsius'],[/°/g,' degrees '],[/%/g,' percent '],[/β/g,'beta '],[/α/g,'alpha '],[/γ/g,'gamma '],[/²/g,' squared'],[/³/g,' cubed'],
 [/\s\+\s/g,' plus '],[/\+(?=\d)/g,' plus '],[/([A-Za-z]\d?)\+/g,'$1 positive '],[/(\d)\+/g,'$1 plus '],[/\s*→\s*/g,', then '],[/↑/g,' increased '],[/↓/g,' decreased '],[/\s*=\s*(?=[\d~≈])/g,' equals '],[/\s*=\s*/g,' means '],[/×/g,' times '],[/&/g,' and '],
 [/\(\s*/g,', '],[/\s*\)/g,', '],[/\s*⁞\s*/g,': '],[/\s*¦\s*/g,'; '],[/\s*\|\s*/g,'; '],[/\band\/or\b/g,'and or'],[/\//g,' '],
 [/\s+/g,' '],[/\s+([,;:.])/g,'$1'],[/([,;:]\s*){2,}/g,(m)=>m.includes(';')?'; ':m.includes(':')?': ':', '],[/^[\s,;:.]+|[\s,;:]+$/g,'']];
const eng=s=>RE.reduce((x,[a,b])=>x.replace(a,b),deRom(s));
const isThai=s=>/[ก-๙]/.test(s);
const unit=h=>{const s=pre(h),th=isThai(s);return{t:th?thai(s):eng(s),lang:th?'th':'en',get one(){const t=thai(s,R1);Object.defineProperty(this,'one',{value:t});return t}}};
const plain=t=>pre(String(t||'').replace(/[<>&]/g,c=>({'<':'&lt;','>':'&gt;','&':'&amp;'}[c]))),f=t=>thai(plain(t));
f.one=t=>thai(plain(t),R1);f.unit=unit;return f})();
if(typeof module!=='undefined')module.exports=Talk;
