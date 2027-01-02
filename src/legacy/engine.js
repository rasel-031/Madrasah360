import LOGO from '../assets/logo.js';


document.querySelectorAll('img.lg').forEach(x=>{x.src=LOGO});
const $=s=>document.querySelector(s);
const esc=s=>String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const bn=n=>String(n).replace(/\d/g,d=>'০১২৩৪৫৬৭৮৯'[d]);
const en=s=>String(s).replace(/[০-৯]/g,d=>'০১২৩৪৫৬৭৮৯'.indexOf(d));
function parseSub(x){const N='[\\d০-৯]+(?:\\.[\\d০-৯]+)?',m=String(x).trim().match(new RegExp('^(.*?)\\s*[:ঃ：]\\s*('+N+'(?:\\s*\\+\\s*'+N+'){0,2})(?:\\s*[:ঃ：]\\s*(ঐচ্ছিক|অতিরিক্ত|opt|\\*))?\\s*$'));if(!m)return[String(x).trim(),100,false,null];
  const v=m[2].split('+').map(n=>parseFloat(en(n.trim()))||0),sum=v.reduce((a,b)=>a+b,0);
  const parts=v.filter(n=>n>0).length>1?{cq:v[0]||0,mcq:v[1]||0,pr:v[2]||0}:null;
  return[m[1].trim(),sum||100,!!m[3],parts]}
// ---- সৃজনশীল / বহুনির্বাচনী / ব্যবহারিক: প্রতিটি অংশে আলাদা পাস ----
const PK=['cq','mcq','pr'],PN={cq:'CQ',mcq:'MCQ',pr:'ব্যবহারিক'},PL={cq:'সৃজনশীল (CQ)',mcq:'বহুনির্বাচনী (MCQ)',pr:'ব্যবহারিক (Practical)'};
const partKeys=sb=>sb&&sb.parts?PK.filter(k=>sb.parts[k]>0):[];
const passMark=f=>Math.round(f*33/100);
const partVal=(id,k)=>{const d=S.parts[id];return d&&d[k]!=null?d[k]:null};
const entered=(sid,sb)=>{const id=sid+'_'+sb.id;return S.marks[id]!=null&&partKeys(sb).every(k=>partVal(id,k)!=null)};
const rowParts=(sid,sb)=>{const L=partKeys(sb);if(!L.length){const f={};PK.forEach(k=>{const m=partVal(sid+'_'+sb.id,k);if(m!=null)f[k]={full:0,m,inc:false}});return Object.keys(f).length?f:null}const o={};L.forEach(k=>{const m=partVal(sid+'_'+sb.id,k);o[k]={full:sb.parts[k],m,inc:m==null}});return o};
const addParts=(a,b)=>{if(!a&&!b)return null;const o={};PK.forEach(k=>{const L=[a&&a[k],b&&b[k]].filter(Boolean);if(L.length)o[k]={full:L.reduce((t,x)=>t+x.full,0),m:L.some(x=>x.m!=null)?L.reduce((t,x)=>t+(x.m||0),0):null,inc:L.some(x=>x.inc)}});return o};
const partFail=x=>x.inc||(x.full>0&&(x.m==null||x.m<passMark(x.full)));
function judge(m,full,parts){
  let g=grade(m*100/full);
  if(parts){if(Object.values(parts).some(partFail))return['F',0];if(g[0]==='F'&&Object.values(parts).reduce((t,x)=>t+x.full,0)>=full)g=grade(33)}
  return g;
}
const partSum=l=>{const o={};l.forEach(sb=>partKeys(sb).forEach(k=>o[k]=(o[k]||0)+sb.parts[k]));return Object.keys(o).length?o:null};
const partText=sb=>partKeys(sb).map(k=>PN[k]+' '+bn(sb.parts[k])).join(' + ');
const normC=c=>{c.subjects=(c.subjects||[]).map(sb=>/[:ঃ：]\s*[\d০-৯.]+\s*$/.test(sb.name)?(p=>({id:sb.id,name:p[0],full:p[1]}))(parseSub(sb.name)):sb);return c};
const rid=()=>'x'+Math.random().toString(36).slice(2,10);
const S={classes:[],divisions:[],students:[],marks:{},parts:{},meta:{},tab:'dashboard',academicTab:'',studentTab:'',curriculumFilter:'',curriculumEdit:null,optionalGrp:'',optionalStudent:'',optionalFilter:'',optionalCls:'',extraTab:'',officeTab:'',examTab:'',staffTab:'',committeeTab:'',financeTab:'',rmAtt:0,rmOn:0,cls:'',sub:'',stu:'',edit:null,ask:null,divisionEdit:null,dirty:false,db:null,ready:0,rcCls:'',upoCls:'',upoDiv:'',upoRl:'',upoFl:'yes'};
const TABS=[['dashboard','📊 ড্যাশবোর্ড'],['list','🧑‍🤝‍🧑 শিক্ষার্থী'],['academic','🎓 একাডেমিক'],['extracurricular','⚽ সহ-পাঠক্রমিক'],['office','🏢 অফিস ব্যবস্থাপনা'],['formportal','📄 ফরম পোর্টাল'],['exam','📝 পরীক্ষা ওভারভিউ'],['examactivity','📋 পরীক্ষা কার্যক্রম'],['resultmanagement','🏆 ফলাফল ব্যবস্থাপনা'],['staff','👥 শিক্ষক / কর্মচারী'],['committee','🏛️ পরিচালনা কমিটি'],['finance','💰 অর্থ ও হিসাব'],['profile','👤 আমার প্রোফাইল']];
const EXTRA_G=[{id:'protisthan',ic:'🏛️',t:'প্রতিষ্ঠানের তালিকা',s:'প্রতিষ্ঠান পরিচিতি ও তথ্য'},{id:'grishma',ic:'☀️',t:'গ্রীষ্মকালীন ক্রীড়া',s:'গ্রীষ্মকালীন আন্তঃ স্কুল ক্রীড়া কার্যক্রম'},{id:'shit',ic:'❄️',t:'শীতকালীন ক্রীড়া',s:'শীতকালীন আন্তঃ স্কুল ক্রীড়া কার্যক্রম'},{id:'notun',ic:'🎉',t:'নতুন কুড়ি',s:'নতুন কুড়ি কার্যক্রম'},{id:'onanno',ic:'📌',t:'অন্যান্য',s:'অন্যান্য সহ-পাঠক্রমিক কার্যক্রম'}];
const FP_F=[{id:'admission',ic:'📝',t:'ভর্তি ফরম',s:'নতুন শিক্ষার্থীর ভর্তির তথ্য'},{id:'tc',ic:'📄',t:'ছাড়পত্র (টি.সি.)',s:'শিক্ষার্থীর ছাড়পত্র'},{id:'cert',ic:'🎓',t:'প্রশংসাপত্র',s:'মেধা ও ভালো ফলাফলের সনদ'},{id:'info',ic:'🗂️',t:'শিক্ষার্থীর তথ্য ফরম',s:'শিক্ষার্থীর পূর্ণ তথ্য সংগ্রহ'},{id:'att',ic:'🗓️',t:'উপস্থিতি তালিকা',s:'দৈনিক শ্রেণি উপস্থিতি শীট'},{id:'onanno',ic:'📌',t:'অন্যান্য',s:'অন্যান্য ফরম ও দরকারি কাগজ'}];
const OFF_G=[{id:'beton',ic:'💰',t:'বেতন শীট',s:'শিক্ষক/কর্মচারীদের মাসিক বেতন শীট'},{id:'niyog',ic:'📜',t:'নিয়োগপত্র',s:'নতুন শিক্ষক/কর্মচারীর নিয়োগপত্র'},{id:'joining',ic:'📝',t:'যোগদানপত্র',s:'নতুন শিক্ষক/কর্মচারীর যোগদানপত্র'},{id:'chuti',ic:'🗓️',t:'ছুটির আবেদন',s:'ছুটির আবেদন ফরম'},{id:'onanno',ic:'📌',t:'অন্যান্য',s:'অন্যান্য অফিস কার্যক্রম'}];
const RM_TABS={resultmanagement:'🙋 পরীক্ষার্থী হাজিরা',marks:'✏️ নম্বর ইনপুট',pending:'⏳ নম্বর ইনপুট না দেওয়ার তালিকা',result:'🏆 শ্রেণির ফলাফল',single:'🧾 ব্যক্তিগত রেজাল্ট'};
const EXAM_TABS={routine:'📅 পরীক্ষার রুটিন',hall:'🏫 এক্সাম হল সেটআপ',duty:'🧑‍🏫 কক্ষ পরিদর্শক সেটআপ'};
const navSub=()=>'';
const NAVG=[['🏫 মূল কার্যক্রম',['dashboard','list','academic','extracurricular','students']],['🧮 মূল্যায়ন',['exam','examactivity','resultmanagement']],['🏢 অফিস ব্যবস্থাপনা',['office','formportal']],['🏛️ প্রশাসন ও অর্থ',['staff','committee','finance']]];
const navHead=(t,i,L)=>{const g=k=>NAVG.find(x=>x[1].includes(k)),c=g(t[0]);return c&&(!i||g(L[i-1][0])!==c)?'<div class="navh">'+c[0]+'</div>':''};
function grade(p){return p>=80?['A+',5]:p>=70?['A',4]:p>=60?['A-',3.5]:p>=50?['B',3]:p>=40?['C',2]:p>=33?['D',1]:['F',0]}
function letter(g){return g>=5?'A+':g>=4?'A':g>=3.5?'A-':g>=3?'B':g>=2?'C':g>=1?'D':'F'}
const curCls=()=>S.classes.find(c=>c.id===S.cls);
const rollN=s=>{const n=parseFloat(en(String(s.roll==null?'':s.roll).trim()));return isNaN(n)?1e9:n};
const byRoll=(a,b)=>rollN(a)-rollN(b)||String(a.name||'').localeCompare(String(b.name||''),'bn');
const exOk=s=>!!s.ex;
const clsStuAll=()=>S.students.filter(s=>s.classId===S.cls).sort(byRoll);
const clsStu=()=>clsStuAll().filter(exOk);
// যে বিষয়ের নামে ১ম ও ২য় আছে, দুই পত্র মিলিয়ে একটি বিষয় (যেমন ২০০-তে ৬৬ পেলে পাশ)
const PAPER_RE=new RegExp('(^|[^0-9])(1\\s*ম|1st|প্রথম|2\\s*য়|2nd|দ্বিতীয়)'.normalize('NFC'),'i');
function paperOf(name){
  let v=en(String(name||'').normalize('NFC')).replace(/[\u200c\u200d]/g,''),n=0;
  if(/(কুরআন|কোরআন|কুরান)/.test(v)&&/তাজ/.test(v))return{k:'qh',n:1};
  if(/হাদ[ীি]স/.test(v))return{k:'qh',n:2};
  const m=v.match(PAPER_RE);
  if(m){n=/^(1|প্রথম)/.test(m[2])?1:2;v=v.slice(0,m.index+m[1].length)+' '+v.slice(m.index+m[0].length)}
  else{const d=v.match(/^\s*(বাংলা|bangla|bengali|ইংরেজি|ইংরেজী|english)\s*[\-:]?\s*([12])\s*(পত্র|paper)?\s*$/i);if(!d)return null;n=+d[2];v=d[1]}
  const k=subKey(v.replace(/পত্র|paper/gi,' ').replace(/[(（][^)）]*[)）]/g,' ').replace(/[()（）:\-_.]/g,' '));
  return k?{k,n}:null;
}
function joinPapers(rows){
  const P=rows.map(r=>({r,p:paperOf(r.sb.name)}));
  P.filter(a=>a.p&&a.p.n===1).forEach(a=>{
    const b=P.find(y=>y.p&&y.p.n===2&&y.p.k===a.p.k&&y.r.x===a.r.x&&!y.r.joint);if(!b)return;
    const pr=[a.r,b.r],full=a.r.sb.full+b.r.sb.full,sum=(a.r.has?a.r.m:0)+(b.r.has?b.r.m:0);
    const jp=addParts(a.r.parts,b.r.parts),g=a.r.has&&b.r.has?judge(sum,full,jp):['F',0];
    a.r.jparts=b.r.jparts=jp;
    pr.forEach((r,i)=>{r.g=g[0];r.gp=g[1];r.joint=true;r.dup=i===1});
  });
  return rows;
}
// ৪র্থ বিষয় দুই পত্রের হলে একটি বাছলেই দুটোই ধরা হয়
function chosen4(s,c,sb){
  if(s.opt4===sb.id)return true;
  const o=s.opt4&&sb.opt&&c.subjects.find(x=>x.id===s.opt4);if(!o||!o.opt)return false;
  const a=paperOf(o.name),b=paperOf(sb.name);return !!(a&&b&&a.k===b.k&&a.n!==b.n);
}
const partner=(list,sb,n)=>{const a=paperOf(sb.name);return a&&a.n!==n?list.find(x=>{const b=paperOf(x.name);return b&&b.k===a.k&&b.n===n}):null};
const optPick=(c,g)=>{const L=optList(c,g);return L.filter(sb=>!partner(L,sb,1))};
const optName=(c,g,sb)=>partner(optList(c,g),sb,2)?sb.name+' (+২য় পত্র)':sb.name;
const optCanon=(c,g,id)=>{const L=optList(c,g),sb=L.find(x=>x.id===id),f=sb&&partner(L,sb,1);return f?f.id:id};
// ফলাফলে দুই পত্র একটি ঘরে দেখানো হয়: নাম থেকে ১ম/পত্র বাদ, পূর্ণমান ও নম্বর যোগ
const paperTitle=name=>{const _q=paperOf(name);if(_q&&_q.k==='qh')return'কুরআন মাজীদ ও তাজভীদ এবং হাদীস শরীফ';let v=String(name||'').normalize('NFC');const m=v.match(new RegExp('(1\\s*ম|১\\s*ম|1st|প্রথম|1|১)(?![0-9০-৯])'.normalize('NFC'),'i'));if(m)v=v.slice(0,m.index)+v.slice(m.index+m[0].length);
  return v.replace(/পত্র|paper/gi,'').replace(/[(（]\s*[)）]/g,'').replace(/[\s\-:]+$/,'').replace(/\s{2,}/g,' ').trim()||name};
const pairKey=sb=>{const p=paperOf(sb.name);return p?p.k+'|'+(sb.grp||'')+'|'+(sb.opt?1:0):null};
// পূর্ণমান (পাস নম্বর), পাস = পূর্ণমানের ৩৩%
const fullPass=f=>bn(f)+' ('+bn(Math.round(f*33)/100)+')';
function joinedCols(list){
  const used=new Set(),out=[];
  list.forEach(sb=>{
    if(used.has(sb.id))return;
    const p=paperOf(sb.name),k=pairKey(sb);
    const o=p&&list.find(x=>x!==sb&&!used.has(x.id)&&pairKey(x)===k&&paperOf(x.name).n!==p.n);
    if(!o){out.push(sb);return}
    const a=p.n===1?sb:o,b=a===sb?o:sb;used.add(a.id);used.add(b.id);
    out.push(Object.assign({},a,{name:paperTitle(a.name),full:a.full+b.full,pair:b.id,parts:partSum([a,b])}));
  });
  return out;
}
function joinedRows(rows){
  const out=[];
  rows.forEach(r=>{
    if(r.joint&&r.dup)return;
    if(!r.joint){out.push(r);return}
    const k=paperOf(r.sb.name).k,b=rows.find(y=>y.dup&&y.x===r.x&&paperOf(y.sb.name).k===k);
    out.push(Object.assign({},r,{sb:Object.assign({},r.sb,{name:paperTitle(r.sb.name),full:r.sb.full+b.sb.full}),m:(r.has?r.m:0)+(b.has?b.m:0),has:r.has||b.has,parts:r.jparts}));
  });
  return out;
}
function calc(st,c){
  const noGrp=isG(c)&&!st.grp;
  const rows=stSubs(st,c).filter(sb=>!(isG(c)&&unsetEl(st)&&sb.opt&&S.marks[st.id+'_'+sb.id]==null)).map(sb=>{const m=S.marks[st.id+'_'+sb.id];const has=m!=null;const parts=rowParts(st.id,sb);const g=has?judge(m,sb.full,parts):['F',0];return{sb,m,has,parts,g:g[0],gp:g[1],x:is4th(st,c,sb)}});
  joinPapers(rows);
  const total=rows.reduce((a,r)=>a+(r.has?r.m:0),0),full=rows.reduce((a,r)=>a+r.sb.full,0);
  const main=rows.filter(r=>!r.x&&!r.dup),extra=rows.filter(r=>r.x&&r.has&&!r.dup);
  const fail=noGrp||main.some(r=>r.g==='F');
  const bonus=extra.reduce((a,r)=>a+Math.max(r.gp-2,0),0);
  const gpa=fail||!main.length?0:Math.min(5,(main.reduce((a,r)=>a+r.gp,0)+bonus)/main.length);
  return{rows,total,full,fail,gpa,letter:fail?'F':letter(gpa)};
}
function ranked(c){
  const list=clsStu().map(s=>({s,r:calc(s,c)}));
  const gk=x=>isG(c)?({sci:1,hum:2}[x.s.grp]||3):0;
  list.sort((a,b)=>(gk(a)-gk(b))||(a.r.fail-b.r.fail)||(b.r.gpa-a.r.gpa)||(b.r.total-a.r.total));
  const n={};list.forEach(x=>{const k=gk(x);n[k]=(n[k]||0)+1;x.pos=x.r.fail?'—':n[k]});
  return list;
}
// ফলাফল তালিকার কলাম ও সারি (বিভাগ ফিল্টার সহ)
function resView(c){
  const g=isG(c),rg=g&&(S.rg==='sci'||S.rg==='hum')?S.rg:'';
  const L=ranked(c).filter(x=>!rg||x.s.grp===rg);
  const cols=joinedCols(c.subjects.filter(sb=>(!rg||!sb.grp||sb.grp===rg)&&(!g||!sb.opt||L.some(x=>x.r.rows.some(r=>r.sb.id===sb.id)))));
  return{g,rg,L,cols,showG:g&&!rg,name:c.name+(rg?' — '+divLabel(rg)+' বিভাগ':'')};
}
const rowOf=(x,sb)=>joinedRows(x.r.rows).find(r=>r.sb.id===sb.id);
const cellTot=(c,r)=>!r?'—':(r.has?bn(r.m):'—')+(isG(c)&&r.x?' *':'');
const cellTxt=(c,r)=>cellTot(c,r)+(false&&r&&r.has&&r.parts?PK.filter(k=>r.parts[k]).map(k=>'\n'+PN[k]+' '+(r.parts[k].m==null?'—':bn(r.parts[k].m))).join(''):'');
const cellHtml=(c,r)=>cellTot(c,r)+(false&&r&&r.has&&r.parts?'<div style="font-size:11px;font-weight:400;white-space:nowrap;color:var(--tx)">'+PK.filter(k=>r.parts[k]).map(k=>'<div'+(partFail(r.parts[k])?' class="fail"':'')+'>'+PN[k]+' '+(r.parts[k].m==null?'—':bn(r.parts[k].m))+'</div>').join('')+'</div>':'');
const headParts=sb=>(false?partKeys(sb):[]).map(k=>PN[k]+' '+bn(sb.parts[k])+' ('+bn(passMark(sb.parts[k]))+')');
const PNOTE='CQ (সৃজনশীল), MCQ (বহুনির্বাচনী) ও ব্যবহারিক ভাগ থাকা বিষয়ে প্রতিটি অংশে আলাদাভাবে পাস করতে হবে (বন্ধনীতে পাস নম্বর)।';
const usedParts=L=>PK.filter(k=>L.some(x=>x.parts&&x.parts[k]));
const partCell=x=>!x?'—':(x.m==null?'—':bn(x.m))+(x.full?'/'+bn(x.full)+'\nপাস '+bn(passMark(x.full)):'');
const singleList=r=>{const rows=r.rows,out=[];rows.forEach(x=>{if(x.dup)return;out.push(x);if(x.joint){const k=paperOf(x.sb.name).k,b=rows.find(y=>y.dup&&y.x===x.x&&paperOf(y.sb.name).k===k);if(b)out.push(b)}});return out};
const partFull=(J,k)=>{const f=J.map(x=>x.parts&&x.parts[k]&&x.parts[k].full).filter(Boolean);return f.length&&f.every(v=>v===f[0])?f[0]:0};
const markOnly=q=>!q?'—':(q.m==null?'—':bn(q.m))+(q.full?'/'+bn(q.full):'');
const ownFail=x=>x.joint?!!(x.parts&&Object.values(x.parts).some(partFail)):x.g==='F';
function fix(){
  S.cls=defCls();
  const c=curCls();
  if(!c||!c.subjects.find(x=>x.id===S.sub))S.sub=c&&c.subjects[0]?c.subjects[0].id:'';
  if(!clsStu().find(s=>s.id===S.stu))S.stu=clsStu()[0]?clsStu()[0].id:'';
}
function clsSel(){return`<label>শ্রেণি</label><select data-sel="cls">${S.classes.map(c=>`<option value="${esc(c.id)}"${c.id===S.cls?' selected':''}>${esc(c.name)}</option>`).join('')}</select>`}
let RK='class';
const rEx=k=>S.meta[k==='single'?'stExam':'clExam']||S.meta.exam||'';
const rPb=k=>S.meta[k==='single'?'stPub':'clPub']||S.meta.pubDate||'';
const resMeta=k=>{if(!S.isAdmin)return'';const ek=k==='single'?'stExam':'clExam',pk=k==='single'?'stPub':'clPub';
  return`<div class="card noprint"><h2>${k==='single'?'🧾 ব্যক্তিগত রেজাল্ট':'🏆 শ্রেণির ফলাফল'}-এর পরীক্ষার তথ্য</h2><div class="row"><div><label>পরীক্ষার নাম</label><input data-meta="${ek}" value="${esc(S.meta[ek]||'')}" placeholder="${esc(S.meta.exam||'যেমন: বার্ষিক পরীক্ষা')}" autocomplete="off"></div><div><label>ফলাফল প্রকাশের তারিখ</label><input type="date" data-meta="${pk}" value="${esc(S.meta[pk]||'')}"></div></div><p class="mu">ফাঁকা রাখলে "পরীক্ষার রুটিন" ট্যাবের পরীক্ষার নাম ও "নোটিশ" ট্যাবের ফলাফল প্রকাশের তারিখ ব্যবহার হবে। এই ঘরের বদল শুধু এই ট্যাবের ফলাফল ও PDF-এ কাজ করবে।</p></div>`};
function cvSign(c,x,y,w,t){c.strokeStyle='#000';c.lineWidth=2;c.beginPath();c.moveTo(x,y);c.lineTo(x+w,y);c.stroke();c.font='400 28px '+FBN;c.fillStyle='#000';c.textAlign='center';c.fillText(t,x+w/2,y+10);c.textAlign='left'}
const GN={boy:'বালক',girl:'বালিকা',other:'অন্যান্য'};
function genLine(L,ic){const k=(g)=>L.filter(s=>s.gender===g).length,o=k('other'),a=[(ic?'👦 ':'')+'বালক: '+bn(k('boy'))+' জন',(ic?'👧 ':'')+'বালিকা: '+bn(k('girl'))+' জন'];if(o)a.push('অন্যান্য: '+bn(o)+' জন');return a.join(ic?'  ·  ':'    ')}
function listHead(c,n,x){return`<div class="hd" style="position:relative;padding:10px 82px 12px;margin-top:6px;border-bottom:1.5px solid var(--bd)"><div dir="rtl" lang="ar" style="font-family:'Amiri','Noto Naskh Arabic',serif;font-size:12px;line-height:1.7;margin-bottom:4px">اقْرَأْ بِاسْمِ رَبِّكَ الَّذِي خَلَقَ</div><img src="${LOGO}" alt="" style="position:absolute;left:0;top:0;width:72px;height:72px"><b>দাসপাড়া আলিম মাদ্রাসা, মান্দা, নওগাঁ</b><div style="font-size:15px;margin-top:2px">শ্রেণিঃ ${esc(c.name)}</div><div style="font-size:16px;font-weight:600;margin-top:2px">শিক্ষার্থীর তালিকা (মোট-${bn(n)} জন)</div>${x?`<div style="font-size:14px;margin-top:3px">${x}</div>`:''}</div>`}
function head(c,k){return`<div class="hd" style="position:relative;padding:0 82px"><div dir="rtl" lang="ar" style="font-family:'Amiri','Noto Naskh Arabic',serif;font-size:12px;line-height:1.7;margin-bottom:4px">اقْرَأْ بِاسْمِ رَبِّكَ الَّذِي خَلَقَ</div><img src="${LOGO}" alt="" style="position:absolute;left:0;top:0;width:72px;height:72px"><b>দাসপাড়া আলিম মাদ্রাসা, মান্দা, নওগাঁ</b><div style="font-size:16px;font-weight:600">পরীক্ষার ফলাফল</div>${esc(rEx(k)||'পরীক্ষার নাম')}<div style="font-size:15px;margin-top:2px">শ্রেণিঃ ${esc(c.name)}</div>${rPb(k)?`<div style="font-size:14px;margin-top:6px;text-align:left;border-bottom:1.5px solid var(--tx);padding-bottom:6px">ফলাফল প্রকাশের তারিখঃ ${bn(esc(fmtDate(rPb(k))))}</div>`:''}</div>`}
const fmtDate=d=>{const m=String(d).match(/^(\d{4})-(\d{2})-(\d{2})$/);return m?m[3]+'/'+m[2]+'/'+m[1]:d}
const empty=t=>`<div class="card"><p>${t}</p></div>`;

const V={
dashboard(){
  const staffCount=typeof people==='function'?people().length:((S.users||[]).length);
  const boys=(S.students||[]).filter(x=>x.gender==='boy').length;
  const girls=(S.students||[]).filter(x=>x.gender==='girl').length;
  const others=(S.students||[]).length-boys-girls;
  const stat=(icon,label,value,tab)=>`<button type="button" data-tab="${tab}" class="dash-stat"><span class="dash-ic">${icon}</span><b class="dash-num">${bn(value)}</b><span class="dash-lbl">${esc(label)}</span></button>`;
  const stuStat=`<button type="button" data-tab="list" class="dash-stat dash-stu">
    <span class="dash-top"><span class="dash-ic">🎒</span><span class="dash-lbl">শিক্ষার্থী</span></span>
    <b class="dash-num"><small>মোট-</small>${bn(S.students.length)}</b>
    <span class="dash-split">
      <span class="dash-pill boy">ছাত্র<b>${bn(boys)}</b></span>
      <span class="dash-pill girl">ছাত্রী<b>${bn(girls)}</b></span>${others?`<span class="dash-pill">অন্যান্য<b>${bn(others)}</b></span>`:''}
    </span>
  </button>`;
  const staffList=(typeof people==='function'?people():[]).map(x=>x.u);
  const teachers=staffList.filter(u=>/শিক্ষক|শিক্ষিকা|প্রভাষক|মৌলভী|মাওলানা|হাফেজ|প্রধান|আরবি|ইসলাম/.test(String(u.desig||''))).length;
  const workers=staffCount-teachers;
  const staffStat=`<button type="button" data-tab="staff" class="dash-stat dash-stu dash-staff">
    <span class="dash-top"><span class="dash-ic">👨‍🏫</span><span class="dash-lbl">শিক্ষক / কর্মচারী</span></span>
    <b class="dash-num"><small>মোট-</small>${bn(staffCount)}</b>
    <span class="dash-split">
      <span class="dash-pill boy">শিক্ষক<b>${bn(teachers)}</b></span>
      <span class="dash-pill girl">কর্মচারী<b>${bn(workers)}</b></span>
    </span>
  </button>`;
  const clsStat=`<button type="button" data-tab="academic" class="dash-stat dash-stu dash-cls">
    <span class="dash-top"><span class="dash-ic">🎓</span><span class="dash-lbl">শ্রেণি ও বিভাগ</span></span>
    <b class="dash-num"><small>মোট-</small>${bn(S.classes.length)}</b>
    <span class="dash-split">
      <span class="dash-pill cls"><i>🏫</i>শ্রেণি<b>${bn(S.classes.length)}</b></span>
      <span class="dash-pill div"><i>🧩</i>বিভাগ<b>${bn((S.divisions||[]).length)}</b></span>
    </span>
  </button>`;
  const upoList=S.students.filter(x=>!!x.upobritti);
  const upoStat=`<button type="button" data-student-tab="upobritti" class="dash-stat dash-stu dash-al">
    <span class="dash-top"><span class="dash-ic">🎁</span><span class="dash-lbl">উপবৃত্তিপ্রাপ্ত</span></span>
    <b class="dash-num"><small>মোট-</small>${bn(upoList.length)}</b>
    <span class="dash-split">
      <span class="dash-pill boy">ছাত্র<b>${bn(upoList.filter(x=>x.gender==='boy').length)}</b></span>
      <span class="dash-pill girl">ছাত্রী<b>${bn(upoList.filter(x=>x.gender==='girl').length)}</b></span>
    </span>
  </button>`;
  const statCards=clsStat+stuStat+staffStat+upoStat;

  return`<div class="card fp-page sub-page"><div class="extra-hd noprint"><h2>📊 ড্যাশবোর্ড</h2></div><div class="fp-scroll"><div class="fp-body">
  <div class="card" style="border:0;box-shadow:none;padding:0;background:transparent"><p class="mu" style="margin:-4px 0 6px">মাদ্রাসা ব্যবস্থাপনার সারসংক্ষেপ</p><div class="dash-grid">${statCards}</div></div>
  ${S.classes.length?`<div class="card" style="margin-top:24px">${admStats()}</div>${classStatCard()}`:''}
  <div class="card"><h2>⚡ দ্রুত কার্যক্রম</h2><div class="dash-qa">
    <button class="btn qa-btn" data-tab="students">📝 ভর্তি ও নিবন্ধন</button>
    <button class="btn qa-btn" data-academic-tab="optional">🎯 ৪র্থ বিষয় নির্বাচন</button>
    <button class="btn qa-btn" data-office-tab="beton">💰 বেতন শীট</button>
    <button class="btn qa-btn" data-academic-tab="routine">📅 ক্লাস রুটিন</button>
    <button class="btn qa-btn" data-tab="finance">💰 অর্থ ও হিসাব</button>
  </div></div>
  </div></div></div>`;
},
academic(){
  const T=[{id:'classgroups',ic:'🏫',t:'শ্রেণি ও বিভাগ',s:'শ্রেণি ও বিভাগ যোগ, আপডেট ও তালিকা'},{id:'curriculum',ic:'📚',t:'কারিকুলাম ও বিষয়',s:'শ্রেণিভিত্তিক বিষয় তালিকা ও যোগ'},{id:'optional',ic:'🎯',t:'ঐচ্ছিক ও ৪র্থ বিষয় নির্বাচন',s:'শিক্ষার্থীর ঐচ্ছিক বিষয় নির্বাচন'},{id:'routine',ic:'📅',t:'ক্লাস রুটিন',s:'দৈনন্দিন ক্লাস রুটিন'},{id:'onanno',ic:'📌',t:'অন্যান্য',s:'অন্যান্য একাডেমিক কার্যক্রম'}];
  const cur=T.find(x=>x.id===S.academicTab);
  const cards=`<div class="card fp-list-page"><div class="fp-list-hd"><h2>🎓 একাডেমিক ব্যবস্থাপনা</h2><p class="mu">শ্রেণি, কারিকুলাম, ঐচ্ছিক বিষয় ও ক্লাস রুটিন ব্যবস্থাপনা করুন।</p></div><div class="fp-scroll"><div class="fp-cards" role="tablist">${T.map(t=>`<button type="button" class="fp-card${cur&&cur.id===t.id?' active':''}" data-academic-tab="${t.id}"><span class="fp-icon">${t.ic}</span><b class="fp-title">${t.t}</b><span class="fp-sub">${t.s}</span></button>`).join('')}</div></div></div>`;
  if(!cur)return cards;
  let content;
  if(S.academicTab==='onanno'){
    content=`<div class="card"><h2>📌 অন্যান্য</h2><p class="mu">অন্যান্য এখনো যোগ করা হয়নি।</p></div>`;
  }else if(S.academicTab==='routine'){
    content=`<div class="card"><h2>📅 ক্লাস রুটিন</h2><p class="mu">ক্লাস রুটিন এখনো যোগ করা হয়নি।</p></div>`;
  }else if(S.academicTab==='optional'){
    const c=S.classes.find(x=>x.id===S.optionalCls);
    const opts=c?(c.subjects||[]).filter(s=>s.opt&&(!S.optionalGrp||!s.grp||s.grp===S.optionalGrp)):[];
    const rollStudents=S.students.filter(s=>s.classId===S.optionalCls&&(!S.optionalGrp||s.grp===S.optionalGrp)).sort(byRoll);
    const selected=rollStudents.find(s=>s.id===S.optionalStudent);
    content=`<div class="card"><h2>🎯 ঐচ্ছিক ও ৪র্থ বিষয় নির্বাচন</h2>
      <div class="row">
        <div><label>শ্রেণি</label><select data-sel="optionalCls"><option value="">শ্রেণি বাছাই করুন</option>${S.classes.map(x=>`<option value="${esc(x.id)}"${S.optionalCls===x.id?' selected':''}>${esc(x.name)}</option>`).join('')}</select></div>
        <div><label>বিভাগ</label><select data-sel="optionalGrp">${customDivisionOptions(S.optionalGrp||'',true,'সব বিভাগ')}</select></div>
        <div><label>রোল নম্বর</label><select data-sel="optionalStudent"><option value="">রোল বাছাই করুন</option>${rollStudents.map(s=>`<option value="${esc(s.id)}"${S.optionalStudent===s.id?' selected':''}>${bn(s.roll||'')} - ${esc(s.name)}</option>`).join('')}</select></div>
        <div><label>শিক্ষার্থীর নাম</label><input value="${esc(selected?.name||'')}" readonly placeholder="রোল বাছলে নাম আসবে"></div>
      </div>
      <div class="row"><div><label>ঐচ্ছিক / ৪র্থ বিষয়</label><select id="optionalSubject"${opts.length?'':' disabled'}><option value="">${opts.length?'বিষয় বাছাই করুন':'কারিকুলাম থেকে ঐচ্ছিক বিষয় যোগ করুন'}</option>${opts.map(o=>`<option value="${esc(o.id)}"${selected?.opt4===o.id?' selected':''}>${esc(o.name)}</option>`).join('')}</select></div><div style="align-self:end"><button class="btn" data-a="saveOptionalStudent" data-id="${esc(selected?.id||'')}" ${(opts.length&&selected)?'':'disabled'}>➕ যোগ করুন</button></div></div>
      <div class="card" style="margin:12px 0 0"><div class="curriculum-list-header"><h2 style="margin:0">📋 নির্বাচিত তালিকা</h2><div class="curriculum-filter inline"><label>শ্রেণি ফিল্টার</label><select data-sel="optionalFilter"><option value="">সব শ্রেণি</option>${S.classes.map(x=>`<option value="${esc(x.id)}"${S.optionalFilter===x.id?' selected':''}>${esc(x.name)}</option>`).join('')}</select></div></div><div class="tw"><table><tr><th>ইউনিক আইডি</th><th class="l">শিক্ষার্থীর নাম</th><th>শ্রেণি</th><th>রোল</th><th>বিভাগ</th><th class="l">ঐচ্ছিক / ৪র্থ বিষয়</th><th>ব্যবস্থা</th></tr>${(()=>{const L=S.students.filter(s=>s.classId&&(!S.optionalFilter||s.classId===S.optionalFilter)&&(!S.optionalGrp||s.grp===S.optionalGrp)).sort((a,b)=>{const ia=S.classes.findIndex(x=>x.id===a.classId),ib=S.classes.findIndex(x=>x.id===b.classId);return ia-ib||(Number(a.roll)-Number(b.roll))||0});return L.length?L.map(s=>{const sc=S.classes.find(x=>x.id===s.classId);const os=sc?.subjects.find(o=>o.id===s.opt4);return`<tr><td><b>${esc(s.uid||'—')}</b></td><td class="l">${esc(s.name)}</td><td>${esc(clsNameOf(s.classId))}</td><td>${bn(esc(s.roll||''))}</td><td>${esc(divLabel(s.grp)||'—')}</td><td class="l">${esc(os?.name||'বাছাই করা হয়নি')}</td><td><div class="cacts"><button class="btn s t" data-a="editOptionalStudent" data-id="${esc(s.id)}">✏️ আপডেট</button><button class="btn d" data-a="deleteOptionalStudent" data-id="${esc(s.id)}">🗑️ মুছুন</button></div></td></tr>`}).join(''):'<tr><td colspan="7" class="mu">কোনো শিক্ষার্থী নেই।</td></tr>'})()}</table></div></div>
    </div>`;
  }else if(S.academicTab==='curriculum'){
    const classButtons=S.classes.map(c=>`<button class="btn${S.curriculumFilter===c.id?' on':''}" data-a="selectCurriculumClass" data-id="${esc(c.id)}">${esc(c.name)}</button>`).join(' ');
    const filtered=S.classes.filter(c=>S.curriculumFilter&&c.id===S.curriculumFilter);
    const subjectRows=filtered.map(c=>`<div style="border-top:1px solid var(--bd);padding:10px 0"><b>${esc(c.name)}</b>${(c.subjects||[]).length?c.subjects.map(s=>`<div class="row crow" style="align-items:center;border-top:1px solid var(--bd);padding:8px 0"><div><b>${esc(s.name)}</b><div class="mu">পূর্ণমান ${bn(s.full||0)}${s.grp?' — '+divLabel(s.grp)+' বিভাগ':''}${s.parts?' — সৃজনশীল:'+bn(s.parts.cq||0)+' | বহুনির্বাচনি:'+bn(s.parts.mcq||0)+' | ব্যবহারিক:'+bn(s.parts.pr||0):''}${s.passType?' — '+(s.passType==='separate'?'আলাদা পাস':'সম্মিলিত পাস'):''}${s.opt?' — ঐচ্ছিক':''}</div></div><div class="cacts"><button class="btn s t" data-a="editCurriculum" data-cid="${esc(c.id)}" data-sid="${esc(s.id)}">✏️ আপডেট</button><button class="btn d" data-a="deleteCurriculum" data-cid="${esc(c.id)}" data-sid="${esc(s.id)}">🗑️ মুছুন</button></div></div>`).join(''):'<p class="mu">কোনো বিষয় যোগ করা হয়নি।</p>'}</div>`).join('');
    content=`        <div class="card"><div class="curriculum-list-header"><h2 style="margin:0">📋 কারিকুলাম ও বিষয় তালিকা</h2><div class="curriculum-list-actions"><button class="curriculum-add-btn" data-a="openCurriculumModal">➕ বিষয় যোগ করুন</button></div></div>
      <div class="curriculum-class-btns">${classButtons}</div>
      ${S.curriculumFilter?(subjectRows||'<p class="mu">কোনো বিষয় যোগ করা হয়নি।</p>'):'<p class="mu">শ্রেণি বাটনে ক্লিক করে বিষয় দেখুন।</p>'}
    </div>`;
  }else{
    const c=S.classes.find(x=>x.id===S.edit);
    const de=S.divisions.find(x=>x.id===S.divisionEdit);
    content=`<div class="class-division-grid">
    <div class="card"><h2>${c?'✏️ শ্রেণি আপডেট':'➕ শ্রেণি যোগ করুন'}</h2>
      <div class="row">
        <div><label>শ্রেণির নাম *</label><input id="cn" value="${esc(c?(c.base||c.name):'')}" placeholder="যেমন: ষষ্ঠ শ্রেণি"></div>
      </div>
      <textarea id="cs" style="display:none"></textarea><textarea id="csS" style="display:none"></textarea><textarea id="csH" style="display:none"></textarea>
      <div id="cmsg" role="status" style="min-height:22px;margin-top:6px;font-weight:600"></div>
      <button class="btn" data-a="saveClass">💾 শ্রেণি সংরক্ষণ</button>${c?' <button class="btn s" data-a="cancelEdit">✖️ বাতিল</button>':''}
    </div>
    <div class="card"><h2>${de?'✏️ বিভাগ আপডেট':'➕ বিভাগ যোগ করুন'}</h2>
      <div class="row"><div><label>বিভাগের নাম *</label><input id="divisionName" value="${esc(de?.name||'')}" placeholder="যেমন: বিজ্ঞান"></div></div>
      <div id="divisionMsg" class="fail" style="min-height:22px;margin-top:6px"></div>
      <button class="btn" data-a="${de?'saveDivisionUpdate':'saveDivision'}" ${de?`data-id="${esc(de.id)}"`:''}>💾 বিভাগ সংরক্ষণ</button>${de?' <button class="btn s" data-a="cancelDivisionEdit">✖️ বাতিল</button>':''}
    </div>
    </div>
    <div class="class-division-grid" style="margin-top:12px">
    <div class="card"><h2>📋 শ্রেণি তালিকা</h2>${S.classes.length?S.classes.map(x=>`<div class="row crow" style="align-items:center;border-top:1px solid var(--bd);padding:10px 0"><div><b>${esc(x.name)}</b></div><div class="cacts"><button class="btn s t" data-a="editClass" data-id="${esc(x.id)}">✏️ আপডেট</button><button class="btn d" data-a="delClass" data-id="${esc(x.id)}">🗑️ মুছুন</button></div></div>`).join(''):'<p class="mu">এখনও কোনো শ্রেণি যোগ করা হয়নি।</p>'}</div>
    <div class="card"><h2>📋 বিভাগ তালিকা</h2>${S.divisions.length?S.divisions.map(x=>`<div class="row crow" style="align-items:center;border-top:1px solid var(--bd);padding:10px 0"><div><b>${esc(x.name)}</b></div><div class="cacts"><button class="btn s t" data-a="editDivision" data-id="${esc(x.id)}">✏️ আপডেট</button><button class="btn d" data-a="deleteDivision" data-id="${esc(x.id)}">🗑️ মুছুন</button></div></div>`).join(''):'<p class="mu">এখনও কোনো বিভাগ যোগ করা হয়নি।</p>'}</div>
    </div>`;
  }
  return`<div class="card fp-page acad-page"><div class="extra-hd noprint"><h2>${cur.ic} ${cur.t}</h2><button type="button" class="btn s" data-a="academicBack">⬅️ পিছনে</button></div><div class="fp-scroll"><div class="fp-body">${content}</div></div></div>`;
},
extracurricular(){
  const cur=EXTRA_G.find(g=>g.id===S.extraTab);
  const cards=`<div class="card fp-list-page"><div class="fp-list-hd"><h2>⚽ সহ-পাঠক্রমিক ব্যবস্থাপনা</h2><p class="mu">সহ-পাঠক্রমিক কার্যক্রমের গ্রুপ বাছুন।</p></div><div class="fp-scroll"><div class="fp-cards" role="tablist">${EXTRA_G.map(g=>`<button type="button" class="fp-card${cur&&cur.id===g.id?' active':''}" data-extra-tab="${g.id}"><span class="fp-icon">${g.ic}</span><b class="fp-title">${g.t}</b><span class="fp-sub">${g.s}</span></button>`).join('')}</div></div></div>`;
  if(!cur)return cards;
  return`<div class="card fp-page"><div class="extra-hd noprint"><h2>${cur.ic} ${cur.t}</h2><button type="button" class="btn s" data-a="extraBack">⬅️ পিছনে</button></div><div class="fp-scroll"><div class="fp-body">${cur.id==='onanno'?'<div class="card"><h2>📌 অন্যান্য</h2><p class="mu">অন্যান্য এখনো যোগ করা হয়নি।</p></div>':`<p class="mu">${cur.t} এখনো যোগ করা হয়নি।</p>`}</div></div></div>`;
},
office(){
  const cur=OFF_G.find(g=>g.id===S.officeTab);
  const cards=`<div class="card fp-list-page"><div class="fp-list-hd"><h2>🏢 অফিস ব্যবস্থাপনা</h2><p class="mu">দপ্তর, ডকুমেন্ট, নোটিশ এবং অফিসের দৈনন্দিন কার্যক্রম পরিচালনা করুন।</p></div><div class="fp-scroll"><div class="fp-cards" role="tablist"><button type="button" class="fp-card" data-tab="formportal"><span class="fp-icon">📄</span><b class="fp-title">ফরম পোর্টাল</b><span class="fp-sub">অফিসের দরকারি ফরম</span></button>${OFF_G.map(g=>`<button type="button" class="fp-card${cur&&cur.id===g.id?' active':''}" data-office-tab="${g.id}"><span class="fp-icon">${g.ic}</span><b class="fp-title">${g.t}</b><span class="fp-sub">${g.s}</span></button>`).join('')}</div></div></div>`;
  if(!cur)return cards;
  return`<div class="card fp-page"><div class="extra-hd noprint"><h2>${cur.ic} ${cur.t}</h2><button type="button" class="btn s" data-a="officeBack">⬅️ পিছনে</button></div><div class="fp-scroll"><div class="fp-body">${cur.id==='onanno'?'<div class="card"><h2>📌 অন্যান্য</h2><p class="mu">অন্যান্য এখনো যোগ করা হয়নি।</p></div>':`<p class="mu">${cur.t} এখনো যোগ করা হয়নি।</p>`}</div></div></div>`;
},
formportal(){
  const cur=FP_F.find(f=>f.id===S.fpf);
  const cards=`<div class="card fp-list-page"><div class="fp-list-hd"><h2>📄 ফরম পোর্টাল</h2><p class="mu">অফিসের দরকারি ফরম বাছুন। ফরম খুলে প্রিন্ট বা PDF করে নিতে পারবেন।</p></div><div class="fp-scroll"><div class="fp-cards" role="tablist">${FP_F.map(f=>`<button type="button" class="fp-card${cur&&cur.id===f.id?' active':''}" data-a="fpPick" data-id="${f.id}"><span class="fp-icon">${f.ic}</span><b class="fp-title">${f.t}</b><span class="fp-sub">${f.s}</span></button>`).join('')}</div></div></div>`;
  if(!cur)return cards;
  if(cur.id==='onanno')return`<div class="card fp-page sub-page"><div class="extra-hd noprint"><h2>${cur.ic} ${cur.t}</h2><button type="button" class="btn s" data-a="extraBack">⬅️ পিছনে</button></div><div class="fp-scroll"><div class="fp-body"><div class="card"><h2>📌 অন্যান্য</h2><p class="mu">অন্যান্য এখনো যোগ করা হয়নি।</p></div></div></div></div>`;
  const top=t=>`<div style="text-align:center;margin-bottom:12px"><div style="font-size:20px;font-weight:700">দাসপাড়া আলিম মাদ্রাসা</div><div>মান্দা, নওগাঁ</div><div style="font-size:17px;font-weight:700;margin-top:6px">${t}</div></div>`;
  const row=(l,l2='')=>`<tr><th class="l" style="width:25%">${l}</th><td class="l" style="height:34px">&nbsp;</td>${l2?`<th class="l" style="width:25%">${l2}</th><td class="l">&nbsp;</td>`:''}</tr>`;
  const sign=labels=>`<div style="display:flex;justify-content:space-between;flex-wrap:wrap;gap:30px 16px;margin-top:44px">${labels.map(l=>`<div style="border-top:1px solid var(--tx);padding-top:4px;min-width:160px;text-align:center">${l}</div>`).join('')}</div>`;
  let body='';
  if(cur.id==='admission')body=top('ভর্তি ফরম')+`<div class="tw"><table>${row('শিক্ষার্থীর নাম','রোল নং')}${row('পিতার নাম','মাতার নাম')}${row('জন্ম তারিখ','ধর্ম')}${row('শ্রেণি','বিভাগ')}${row('ঠিকানা','মোবাইল')}${row('অভিভাবকের নাম','অভিভাবকের মোবাইল')}${row('পূর্ববর্তী প্রতিষ্ঠান','পূর্ববর্তী ফলাফল')}</table></div>`+sign(['অভিভাবকের স্বাক্ষর','শ্রেণি শিক্ষকের স্বাক্ষর','অধ্যক্ষের স্বাক্ষর ও সিল']);
  else if(cur.id==='tc')body=top('ছাড়পত্র (টি.সি.)')+`<div class="tw"><table>${row('শিক্ষার্থীর নাম','শ্রেণি')}${row('পিতার নাম','মাতার নাম')}${row('রোল নং','জন্ম তারিখ')}${row('ভর্তির তারিখ','ছাড়পত্রের তারিখ')}${row('শিক্ষাবর্ষ','বিভাগ')}</table></div><p style="margin:14px 0;line-height:1.9">এতদ্বারা প্রত্যয়ন করা যাচ্ছে যে, উপরে উল্লিখিত শিক্ষার্থী এই মাদ্রাসার একজন নিয়মিত শিক্ষার্থী ছিল। তার আচরণ সন্তোষজনক এবং মাদ্রাসার কোনো পাওনা বাকি নেই। এই মর্মে তাকে ছাড়পত্র দেওয়া হলো।</p>`+sign(['শ্রেণি শিক্ষকের স্বাক্ষর','অধ্যক্ষের স্বাক্ষর ও সিল']);
  else if(cur.id==='cert')body=top('প্রশংসাপত্র')+`<div class="tw"><table>${row('শিক্ষার্থীর নাম','শ্রেণি')}${row('পিতার নাম','মাতার নাম')}${row('রোল নং','শিক্ষাবর্ষ')}${row('বিভাগ','ফলাফল')}</table></div><p style="margin:14px 0;line-height:1.9">এতদ্বারা প্রত্যয়ন করা যাচ্ছে যে, উপরে উল্লিখিত শিক্ষার্থী এই মাদ্রাসায় অধ্যায়নকালে মেধা, নিয়মানুবর্তিতা ও সদাচরণে ভালো ফলাফল করেছে। তার ভবিষ্যৎ জীবন উজ্জ্বল হোক।</p>`+sign(['শ্রেণি শিক্ষকের স্বাক্ষর','অধ্যক্ষের স্বাক্ষর ও সিল']);
  else if(cur.id==='info')body=top('শিক্ষার্থীর তথ্য ফরম')+`<div class="tw"><table>${row('শিক্ষার্থীর নাম','রোল নং')}${row('পিতার নাম','মাতার নাম')}${row('জন্ম তারিখ','রক্তের গ্রুপ')}${row('জন্ম নিবন্ধন নং','শ্রেণি')}${row('বিভাগ','ধর্ম')}${row('গ্রাম / ডাকঘর','উপজেলা')}${row('জেলা','মোবাইল')}${row('অভিভাবকের নাম','অভিভাবকের মোবাইল')}</table></div>`+sign(['অভিভাবকের স্বাক্ষর','শ্রেণি শিক্ষকের স্বাক্ষর']);
  else body=top('শ্রেণি উপস্থিতি তালিকা')+`<div class="row"><div><label>শ্রেণি</label><input></div><div><label>তারিখ</label><input></div></div><div class="tw"><table><tr><th>ক্রমিক</th><th>রোল নং</th><th class="l">শিক্ষার্থীর নাম</th><th>উপস্থিত</th><th>মন্তব্য</th></tr>${Array.from({length:20},(_,i)=>`<tr><td>${bn(i+1)}</td><td style="height:26px"></td><td class="l"></td><td></td><td></td></tr>`).join('')}</table></div>`+sign(['শ্রেণি শিক্ষকের স্বাক্ষর','অধ্যক্ষের স্বাক্ষর']);
  return`<div class="card fp-page"><div class="extra-hd noprint"><h2>${cur.ic} ${cur.t}</h2><button type="button" class="btn s" data-a="extraBack">⬅️ পিছনে</button></div><div class="fp-scroll"><div class="fp-tools noprint"><button class="btn" data-a="print" style="margin:0">🖨️ প্রিন্ট / PDF</button></div><div class="fp-body">${body}</div></div></div>`;
},
exam(){
  const recs=S.examAtt||[];
  let total=0,pres=0,abs=0;
  recs.forEach(r=>Object.values(r.p||{}).forEach(v=>{total++;if(v)pres++;else abs++}));
  const totalSubj=(S.classes||[]).reduce((a,c)=>a+(c.subjects||[]).length,0);
  let numTotal=0,numDone=0;
  (S.students||[]).forEach(st=>{const c=S.classes.find(x=>x.id===st.classId);if(!c)return;stSubs(st,c).forEach(sb=>{numTotal++;if(entered(st.id,sb))numDone++})});
  const numLeft=numTotal-numDone;
  return`<div class="card fp-list-page"><div class="fp-list-hd"><h2>📝 পরীক্ষা ওভারভিউ</h2><p class="mu">পরীক্ষা সংক্রান্ত রিপোর্ট দেখুন।</p></div>
  <div class="dash-grid" style="display:grid;grid-template-columns:repeat(4,1fr);gap:14px;padding:0 14px;margin:0;width:100%;box-sizing:border-box">
    <button type="button" class="dash-stat dash-stu">
      <span class="dash-top"><span class="dash-ic">📋</span><span class="dash-lbl">পরীক্ষার্থী উপস্থিতি</span></span>
      <b class="dash-num"><small>মোট-</small>${bn(total)}</b>
      <span class="dash-split">
        <span class="dash-pill boy">উপস্থিত<b>${bn(pres)}</b></span>
        <span class="dash-pill girl">অনুপস্থিত<b>${bn(abs)}</b></span>
      </span>
    </button>
    <button type="button" class="dash-stat dash-stu">
      <span class="dash-top"><span class="dash-ic">❓</span><span class="dash-lbl">প্রশ্ন ট্র্যাকিং</span></span>
      <b class="dash-num"><small>মোট-</small>${bn(totalSubj)}</b>
      <span class="dash-split">
        <span class="dash-pill boy">জমা<b>${bn(0)}</b></span>
        <span class="dash-pill girl">বাকি<b>${bn(totalSubj)}</b></span>
      </span>
    </button>
    <button type="button" class="dash-stat dash-stu">
      <span class="dash-top"><span class="dash-ic">✏️</span><span class="dash-lbl">নম্বর ইনপুট</span></span>
      <b class="dash-num"><small>মোট-</small>${bn(numTotal)}</b>
      <span class="dash-split">
        <span class="dash-pill boy">দেওয়া<b>${bn(numDone)}</b></span>
        <span class="dash-pill girl">বাকি<b>${bn(numLeft)}</b></span>
      </span>
    </button>
    <button type="button" class="dash-stat dash-stu">
      <span class="dash-top"><span class="dash-ic">📄</span><span class="dash-lbl">উত্তরপত্র ট্র্যাকিং</span></span>
      <b class="dash-num"><small>মোট-</small>${bn(totalSubj)}</b>
      <span class="dash-split">
        <span class="dash-pill boy">জমা<b>${bn(0)}</b></span>
        <span class="dash-pill girl">বাকি<b>${bn(totalSubj)}</b></span>
      </span>
    </button>
  </div></div>`;
},
examactivity(){
  return examActivityView();
},
resultmanagement(){
  if(S.rmOn)return`<div class="card fp-page sub-page"><div class="extra-hd noprint"><h2>📌 অন্যান্য</h2><button type="button" class="btn s" data-a="rmBack">⬅️ পিছনে</button></div><div class="fp-scroll"><div class="fp-body"><div class="card"><h2>📌 অন্যান্য</h2><p class="mu">অন্যান্য এখনো যোগ করা হয়নি।</p></div></div></div></div>`;
  if(S.rmAtt)return`<div class="card fp-page sub-page"><div class="extra-hd noprint"><h2>🙋 পরীক্ষার্থী হাজিরা</h2><button type="button" class="btn s" data-a="rmBack">⬅️ পিছনে</button></div><div class="fp-scroll"><div class="fp-body">${examAttView()}</div></div></div>`;
  const T=[{id:'att',ic:'🙋',t:'পরীক্ষার্থী হাজিরা',s:'পরীক্ষার উপস্থিতি তালিকা'},{id:'marks',ic:'✏️',t:'নম্বর ইনপুট',s:'শ্রেণি ও বিষয়ভিত্তিক নম্বর এন্ট্রি'},{id:'pending',ic:'⏳',t:'নম্বর ইনপুট না দেওয়ার তালিকা',s:'কোন বিষয়ের নম্বর বাকি আছে'},{id:'result',ic:'🏆',t:'শ্রেণির ফলাফল',s:'শ্রেণিভিত্তিক ফলাফল ও PDF'},{id:'single',ic:'🧾',t:'ব্যক্তিগত রেজাল্ট',s:'একজন শিক্ষার্থীর ফলাফল'},{id:'onanno',ic:'📌',t:'অন্যান্য',s:'অন্যান্য ফলাফল কার্যক্রম'}];
  const avail=T.filter(t=>S.isAdmin||t.id!=='pending');
  return`<div class="card fp-list-page"><div class="fp-list-hd"><h2>🏆 ফলাফল ব্যবস্থাপনা</h2><p class="mu">পরীক্ষার্থী হাজিরা, নম্বর ইনপুট ও ফলাফল ব্যবস্থাপনা করুন।</p></div><div class="fp-scroll"><div class="fp-cards" role="tablist">${avail.map(t=>`<button type="button" class="fp-card" data-rm-tab="${t.id}"><span class="fp-icon">${t.ic}</span><b class="fp-title">${t.t}</b><span class="fp-sub">${t.s}</span></button>`).join('')}</div></div></div>`;
},
committee(){
  const T=[{id:'members',ic:'🏛️',t:'সদস্য তালিকা',s:'পরিচালনা কমিটির সদস্যদের তথ্য'},{id:'meetings',ic:'📅',t:'সভাসমূহ',s:'কমিটির সভার নোটিশ ও সিদ্ধান্ত'},{id:'regulation',ic:'📜',t:'রেজুলেশন',s:'মাদ্রাসার নিয়মাবলী ও রেজুলেশন'},{id:'onanno',ic:'📌',t:'অন্যান্য',s:'অন্যান্য কমিটি কার্যক্রম'}];
  const cur=T.find(t=>t.id===S.committeeTab);
  const cards=`<div class="card fp-list-page"><div class="fp-list-hd"><h2>🏛️ পরিচালনা কমিটি</h2><p class="mu">পরিচালনা কমিটির সদস্য, পদ, দায়িত্ব ও সভাসমূহ পরিচালনা করুন।</p></div><div class="fp-scroll"><div class="fp-cards" role="tablist">${T.map(t=>`<button type="button" class="fp-card${cur&&cur.id===t.id?' active':''}" data-committee-tab="${t.id}"><span class="fp-icon">${t.ic}</span><b class="fp-title">${t.t}</b><span class="fp-sub">${t.s}</span></button>`).join('')}</div></div></div>`;
  if(!cur)return cards;
  return`<div class="card fp-page sub-page"><div class="extra-hd noprint"><h2>${cur.ic} ${cur.t}</h2><button type="button" class="btn s" data-a="committeeBack">⬅️ পিছনে</button></div><div class="fp-scroll"><div class="fp-body">${cur.id==='onanno'?'<div class="card"><h2>📌 অন্যান্য</h2><p class="mu">অন্যান্য এখনো যোগ করা হয়নি।</p></div>':`<p class="mu">${cur.t} এখনো যোগ করা হয়নি।</p>`}</div></div></div>`;
},
finance(){
  const T=[{id:'income',ic:'🧾',t:'আয়-ব্যয়',s:'মাদ্রাসার দৈনিক আয় ও ব্যয়ের হিসাব'},{id:'due',ic:'⏳',t:'বকেয়া',s:'শিক্ষার্থীর বকেয়া ফি'},{id:'report',ic:'📊',t:'রিপোর্ট',s:'আর্থিক হিসাব রিপোর্ট'},{id:'onanno',ic:'📌',t:'অন্যান্য',s:'অন্যান্য অর্থ ও হিসাব কার্যক্রম'}];
  const cur=T.find(t=>t.id===S.financeTab);
  const cards=`<div class="card fp-list-page"><div class="fp-list-hd"><h2>💰 অর্থ ও হিসাব ব্যবস্থাপনা</h2><p class="mu">মাদ্রাসার আয়-ব্যয়, বকেয়া, বেতন ও হিসাব রিপোর্ট পরিচালনা করুন।</p></div><div class="fp-scroll"><div class="fp-cards" role="tablist">${T.map(t=>`<button type="button" class="fp-card${cur&&cur.id===t.id?' active':''}" data-finance-tab="${t.id}"><span class="fp-icon">${t.ic}</span><b class="fp-title">${t.t}</b><span class="fp-sub">${t.s}</span></button>`).join('')}</div></div></div>`;
  if(!cur)return cards;
  return`<div class="card fp-page sub-page"><div class="extra-hd noprint"><h2>${cur.ic} ${cur.t}</h2><button type="button" class="btn s" data-a="financeBack">⬅️ পিছনে</button></div><div class="fp-scroll"><div class="fp-body">${cur.id==='onanno'?'<div class="card"><h2>📌 অন্যান্য</h2><p class="mu">অন্যান্য এখনো যোগ করা হয়নি।</p></div>':`<p class="mu">${cur.t} এখনো যোগ করা হয়নি।</p>`}</div></div></div>`;
},
classes(){
  const e=S.classes.find(c=>c.id===S.edit);
  const fm=s=>partKeys(s).length?[s.parts.cq,s.parts.mcq].concat(s.parts.pr?[s.parts.pr]:[]).join('+'):s.full;
  const lines=g=>e?e.subjects.filter(s=>(s.grp||'')===g).map(s=>s.name+':'+fm(s)+(s.opt?':ঐচ্ছিক':'')).join('\n'):'';
  const subs=lines(''),gf=e?isG(e):false;
  return`<div class="card"><h2>${e?'✏️ শ্রেণি আপডেট':'➕ নতুন শ্রেণি'}</h2><p class="mu">৯ম–১২শ শ্রেণি একবারই যোগ করুন। বিভাগ ও ৪র্থ বিষয় শিক্ষার্থী যোগ করার সময় বাছবেন।</p>${e&&e.div?'<p class="fail">এটি পুরোনো আলাদা বিভাগের শ্রেণি ('+DIVN[e.div]+')। নিচের "একত্র করুন" ব্যবহার করুন।</p>':''}<label>শ্রেণির নাম</label><input id="cn" value="${esc(e?(e.base||e.name):'')}">
  <p class="mu">বিষয় প্রতি লাইনে একটি, "বিষয়:পূর্ণমান" (না দিলে ১০০)। শুধু ৪র্থ বিষয় হিসেবে যেগুলো নেওয়া হয়, সেগুলোর শেষে :ঐচ্ছিক লিখুন (বাকি সব বিষয় আবশ্যিক), যেমন উচ্চতর গণিত:100:ঐচ্ছিক</p>
  <p class="mu"><b>CQ, MCQ, ব্যবহারিক আলাদা পাস</b> চাইলে পূর্ণমান <b>CQ+MCQ+ব্যবহারিক</b> আকারে লিখুন: বাংলা:70+30 &nbsp; পদার্থবিজ্ঞান:50+25+25 &nbsp; (MCQ না থাকলে) আরবি:75+0+25। শুধু একটি সংখ্যা দিলে আগের মতো মোট নম্বরে পাস।</p>
  <label id="cslab">${gf?'সবার বিষয়':'বিষয়'}</label><textarea id="cs" placeholder="বাংলা:70+30&#10;ইংরেজি:100&#10;গণিত:70+30">${esc(subs)}</textarea>
  <div id="gsubs" class="row" style="display:${gf?'':'none'}"><div><label>শুধু বিজ্ঞান বিভাগ</label><textarea id="csS" placeholder="পদার্থবিজ্ঞান:50+25+25&#10;কৃষি:50+25+25:ঐচ্ছিক">${esc(lines('sci'))}</textarea></div><div><label>শুধু মানবিক বিভাগ</label><textarea id="csH" placeholder="ইতিহাস:70+30&#10;কৃষি:50+25+25:ঐচ্ছিক">${esc(lines('hum'))}</textarea></div></div>
  <button class="btn" data-a="saveClass">💾 সংরক্ষণ</button>${e?' <button class="btn s" data-a="cancelEdit">✖️ বাতিল</button>':''}<div id="cmsg" role="status" style="min-height:22px;margin-top:6px;font-weight:600;color:${S.cmok?'var(--ac)':'var(--bad)'}">${esc(S.cmsg||'')}</div></div>
  ${mergeCard()}<div class="card"><h2>📋 শ্রেণি তালিকা</h2>${S.classes.length?S.classes.map(c=>`<div class="row crow" style="align-items:center;border-top:1px solid var(--bd);padding:8px 0"><div><b>${esc(c.name)}</b>${dupCls(c)?' <span class="fail" style="font-size:13px">⚠️ ডুপ্লিকেট — শিক্ষার্থী '+bn(S.students.filter(s=>s.classId===c.id).length)+' জন</span>':''}<div class="mu">${subSummary(c)}</div></div><div class="cacts"><button class="btn s t" data-a="editClass" data-id="${esc(c.id)}">✏️ আপডেট</button><button class="btn d" data-a="delClass" data-id="${esc(c.id)}">${S.ask===c.id?'⚠️ নিশ্চিত? ছাত্রসহ মুছবে':'🗑️ মুছুন'}</button></div></div>`).join(''):'<p class="mu">এখনও কোনো শ্রেণি নেই।</p>'}</div>`;
},
marks(){
  const c=curCls();if(!c)return empty('আগে শ্রেণি যোগ করুন।');
  const sb=c.subjects.find(x=>x.id===S.sub);if(!sb)return`<div class="card">${clsSel()}</div>`+empty('এই শ্রেণিতে কোনো বিষয় নেই।');
  return`<div class="card"><div class="row"><div>${clsSel()}</div><div><label>বিষয়</label><select data-sel="sub">${c.subjects.map(x=>`<option value="${esc(x.id)}"${x.id===S.sub?' selected':''}>${esc(subLabel(x))}</option>`).join('')}</select></div></div></div>
  <div class="card"><h2>${mkTitle(sb)}</h2><p class="mu noprint">নম্বর লিখে অন্য ঘরে গেলে স্বয়ংক্রিয়ভাবে সংরক্ষিত হবে। ঘর খালি রাখলে নম্বর মুছে যাবে।</p>
  ${mkTable(c,sb)}</div>`;
},
result(){
  const c=curCls();if(!c)return empty('আগে শ্রেণি যোগ করুন।');
  const {g,rg,L,cols,showG,name}=resView(c);
  const gsel=g?`<label>বিভাগ</label><select data-sel="rg">${divOpts(rg,'সব বিভাগ')}</select>`:'';
  const none=g?clsStu().filter(s=>!s.grp).length:0,miss4=g?clsStu().filter(s=>no4(s,c)).length:0;
  return`${resMeta('class')}<div class="card noprint"><div class="row"><div>${clsSel()}</div>${g?`<div>${gsel}</div>`:''}</div>${none?`<p class="fail">⚠️ ${bn(none)} জন শিক্ষার্থীর বিভাগ দেওয়া হয়নি। "শিক্ষার্থীর তালিকা" থেকে আপডেট করুন।</p>`:''}${miss4?`<p class="fail">⚠️ ${bn(miss4)} জন শিক্ষার্থীর ৪র্থ বিষয় দেওয়া হয়নি। "শিক্ষার্থীর তালিকা" থেকে আপডেট করুন।</p>`:''}</div><div class="card"><div class="noprint" style="text-align:right;margin-bottom:6px"><button class="btn" style="margin:0" data-a="resPdf" data-k="class">📄 PDF সেভ করুন</button></div>${head({name},'class')}<div class="tw"><table><tr><th>${g?'বিভাগে মেধা স্থান':'মেধা স্থান'}</th><th>রোল নং</th><th class="l">শিক্ষার্থীর নাম</th>${showG?'<th>বিভাগ</th>':''}${cols.map(s=>`<th>${esc(s.name)}${s.opt?' (ঐচ্ছিক)':''}<div class="mu">${fullPass(s.full)}</div>${headParts(s).map(t=>`<div class="mu" style="font-size:11px;font-weight:400;white-space:nowrap">${t}</div>`).join('')}</th>`).join('')}<th>মোট</th><th>গ্রেড</th><th>GPA</th></tr>
  ${L.map(x=>`<tr><td>${bn(x.pos)}</td><td>${bn(esc(x.s.roll))}</td><td class="l">${esc(x.s.name)}</td>${showG?`<td>${divLabel(x.s.grp)||'—'}</td>`:''}${cols.map(sb=>{const r=rowOf(x,sb);return`<td class="${r&&r.g==='F'?'fail':''}">${cellHtml(c,r)}</td>`}).join('')}<td>${bn(x.r.total)}/${bn(x.r.full)}</td><td class="${x.r.fail?'fail':''}">${x.r.letter}</td><td>${bn(x.r.gpa.toFixed(2))}</td></tr>`).join('')}</table></div>
  ${g?'<p class="mu">* চিহ্নিত নম্বর ওই শিক্ষার্থীর ৪র্থ বিষয়। মেধা স্থান বিভাগ অনুযায়ী।</p>':''}${cols.some(s=>partKeys(s).length)?`<p class="mu">${PNOTE}</p>`:''}<p class="mu">গ্রেডিং: ৮০+ A+(৫), ৭০+ A(৪), ৬০+ A-(৩.৫), ৫০+ B(৩), ৪০+ C(২), ৩৩+ D(১), ৩৩-এর নিচে F। কোনো (আবশ্যিক) বিষয়ে F বা নম্বর না থাকলে ফেল। </p><p class="mu">৪র্থ (ঐচ্ছিক/অতিরিক্ত) বিষয়: A+(+৩), A (+২), A- (+১.৫), B (+১) GPA যোগ হবে; C বা তার নিচে হলে কিছু যোগ হবে না। ঐচ্ছিক বিষয়ে ফেল করলে ফলাফলে প্রভাব পড়ে না। (শুধুমাত্র নবম - দ্বাদশ শ্রেণির ক্ষেত্রে প্রযোজ্য)</p><div style="margin-top:90px;display:flex;justify-content:flex-end"><div style="min-width:240px;border-top:1px solid var(--tx);padding-top:4px;text-align:center">অধ্যক্ষ / উপাধ্যক্ষের স্বাক্ষর ও সিল</div></div></div>`;
},
single(){
  const c=curCls();if(!c)return empty('আগে শ্রেণি যোগ করুন।');
  const st=clsStu().find(s=>s.id===S.stu);
  const sel=`<div class="card noprint"><div class="row"><div>${clsSel()}</div><div><label>শিক্ষার্থী</label><select data-sel="stu">${clsStu().map(s=>`<option value="${esc(s.id)}"${s.id===S.stu?' selected':''}>${bn(esc(s.roll))} - ${esc(s.name)}${esc(grpTxt(s,c))}</option>`).join('')}</select></div></div></div>`;
  if(!st)return resMeta('single')+sel+empty('এই শ্রেণিতে কোনো শিক্ষার্থী নেই।');
  const r=calc(st,c),pos=(ranked(c).find(x=>x.s.id===st.id)||{}).pos;
  return resMeta('single')+sel+`<div class="card"><div class="noprint" style="text-align:right;margin-bottom:6px"><button class="btn" style="margin:0" data-a="resPdf" data-k="single">📄 PDF সেভ করুন</button></div>${head(c,'single')}<div style="line-height:1.9"><div><b>${isG(c)?'বিভাগে মেধা স্থান':'মেধা স্থান'}:</b> ${bn(pos)}</div><div><b>শিক্ষার্থীর নাম:</b> ${esc(st.name)}</div><div><b>রোল:</b> ${bn(esc(st.roll))}</div>${isG(c)?`<div><b>বিভাগ:</b> ${divLabel(st.grp)||'দেওয়া হয়নি'}</div>`:''}<div><b>পিতার নাম:</b> ${esc(st.father)}</div><div><b>মাতার নাম:</b> ${esc(st.mother)}</div><div><b>অভিভাবকের মোবাইল নম্বর:</b> ${bn(esc(st.phone))}</div><div><b>ঠিকানা / গ্রামের নাম:</b> ${esc(st.address)}</div></div>${singleTable(c,r)}
  <p><b>ফলাফল:</b> <span class="${r.fail?'fail':''}">${r.fail?'অনুত্তীর্ণ':'উত্তীর্ণ'}</span> &nbsp; <b>GPA:</b> ${bn(r.gpa.toFixed(2))} &nbsp; <b>${isG(c)?'বিভাগে':'শ্রেণিতে'} অবস্থান:</b> ${bn(pos)}</p><div style="margin-top:90px;display:flex;flex-wrap:wrap;justify-content:space-between;align-items:flex-end;gap:60px 20px"><div style="min-width:200px;border-top:1px solid var(--tx);padding-top:4px;text-align:center">অভিভাবকের স্বাক্ষর</div><div style="min-width:240px;margin-left:auto;border-top:1px solid var(--tx);padding-top:4px;text-align:center">অধ্যক্ষ / উপাধ্যক্ষের স্বাক্ষর ও সিল</div></div></div>`;
}};

S.rl='';
S.auth=false;S.isAdmin=false;S.users=[];S.notices=[];S.routine=[];try{const v=sessionStorage.getItem('rm_ok');S.auth=v==='a';S.isAdmin=v==='a';S.admEmail=sessionStorage.getItem('rm_ae')||''}catch(e){}
const SUPER_ADMIN_EMAIL='raselbishwas997@gmail.com';
async function sha(s){const b=await crypto.subtle.digest('SHA-256',new TextEncoder().encode(s));return[...new Uint8Array(b)].map(x=>x.toString(16).padStart(2,'0')).join('')}
function loginView(){return`<div class="card" style="max-width:380px;margin:40px auto;text-align:center"><img src="${LOGO}" alt="" style="width:110px;height:110px"><div style="font-size:18px;font-weight:700;margin:8px 0 2px">দাসপাড়া আলিম মাদ্রাসা, মান্দা, নওগাঁ</div><div class="mu" style="margin-bottom:10px">মাদ্রাসা ব্যবস্থাপনা — লগইন</div><form id="lf" style="text-align:left"><label>ইমেইল বা মোবাইল নম্বর</label><input id="le" type="text" autocomplete="username" required><label>পাসওয়ার্ড</label><input id="lp" type="password" autocomplete="current-password" required><div id="lerr" class="fail" style="min-height:22px;margin-top:6px"></div><button class="btn" style="width:100%" type="submit">🔐 লগইন</button></form><button type="button" data-a="forgot" style="background:none;border:0;color:var(--bad);font:inherit;cursor:pointer;display:block;padding:0;margin:12px 0 0;text-align:left;text-decoration:underline">পাসওয়ার্ড ভুলে গেছেন?</button><div id="fgt" class="mu" style="display:none;margin-top:10px;text-align:left;line-height:1.8;font-size:14px">অনুগ্রহ করে কম্পিউটার অপারেটরের সাথে যোগাযোগ করুন।</div></div>`}
document.addEventListener('submit',async e=>{
  if(e.target.id!=='lf')return;e.preventDefault();
  const err=$('#lerr');err.textContent='';
  try{const em=normId($('#le').value),pw=$('#lp').value;let role='';
    if(window.fbAuth&&em.toLowerCase()===SUPER_ADMIN_EMAIL){try{const ae=await window.fbAuth.adminLogin(em,pw);if(ae&&ae.toLowerCase()===SUPER_ADMIN_EMAIL){role='a';S.admEmail=ae}else err.textContent='শুধু সুপার অ্যাডমিন লগইন করতে পারবেন।'}catch(x){window.__fbLoginErr=window.fbMsg?window.fbMsg(x):String(x)}}
    if(role){S.auth=true;S.isAdmin=role==='a';if(S.isAdmin)S.meId='';try{sessionStorage.setItem('rm_ok',role);sessionStorage.setItem('rm_uid',S.meId||'');sessionStorage.setItem('rm_ae',S.admEmail||'')}catch(x){}render()}
    else err.textContent=window.__fbErr?('Firebase চালু হয়নি: '+window.__fbErr):(window.__fbLoginErr&&/@/.test(em)?('অ্যাডমিন লগইন হয়নি: '+window.__fbLoginErr):'ইমেইল/মোবাইল বা পাসওয়ার্ড ভুল।');window.__fbLoginErr='';
  }catch(x){err.textContent='লগইন করা যায়নি।'}
});
const ADMIN_EMAIL='raselbishwas997@gmail.com';
const isMob=s=>/^01\d{9}$/.test(s);
const normId=s=>{const v=en(String(s)).trim().toLowerCase();const d=v.replace(/[\s\-]/g,'').replace(/^\+?88(?=01)/,'');return isMob(d)?d:v};
const idOk=s=>isMob(s)||/^\S+@\S+\.\S+$/.test(s);
const sj=v=>String(v||'').split(/[,،;\n]/).map(x=>x.trim()).filter(Boolean).join(', ');
const newSalt=()=>[...crypto.getRandomValues(new Uint8Array(8))].map(x=>x.toString(16).padStart(2,'0')).join('');
const fmtMs=t=>{if(!t)return'—';const d=new Date(t);return bn(d.getDate()+'/'+(d.getMonth()+1)+'/'+d.getFullYear())};
const CLS12=['১ম','২য়','৩য়','৪র্থ','৫ম','৬ষ্ঠ','৭ম','৮ম','৯ম','১০ম','১১শ','১২শ'];
const clsPick=(sel,cls)=>CLS12.length?`<div style="display:flex;flex-wrap:wrap;gap:8px 14px;padding:6px 0">${CLS12.map((n,i)=>({id:String(i+1),name:n})).map(c=>`<label style="display:flex;align-items:center;gap:6px;margin:0;color:var(--tx);font-size:14px"><input type="checkbox" class="${cls}" value="${esc(c.id)}" style="width:auto"${(sel||[]).includes(c.id)?' checked':''}>${esc(c.name)}</label>`).join('')}</div>`:'<p class="mu">আগে "শ্রেণি ও বিষয়" ট্যাবে শ্রেণি যোগ করুন।</p>';
const clsGet=cls=>[...document.querySelectorAll('input.'+cls+':checked')].map(x=>x.value);
const clsNames=ids=>(ids||[]).map(id=>{const k=+id;if(k>=1&&k<=12)return CLS12[k-1];const c=S.classes.find(x=>x.id===id);return c?c.name:''}).filter(Boolean).join(', ');
function pgTable(){
  const A=$('#app');if(!A)return null;let tb=null,items=null;
  if(S.tab==='staff'){tb=A.querySelector('table');if(tb)items=[...tb.querySelectorAll('tbody[data-q]')]}
  else{const k={list:'.exk',marks:'.mk',promo:'.pk'}[pgKey()];if(pgKey()==='result'||pgKey()==='list')tb=A.querySelector('.tw table');else{if(!k)return null;const i=A.querySelector(k);tb=i&&i.closest('table')}if(tb)items=[...tb.querySelectorAll('tr')].filter(r=>r.querySelector('td')&&!r.querySelector('th'))}
  return tb&&items?{tb,items}:null}
function applyPager(){
  document.querySelectorAll('.pgh').forEach(x=>x.classList.remove('pgh'));document.querySelectorAll('.pgr').forEach(x=>x.remove());
  const T=pgTable();if(!T)return;
  const vis=T.items.filter(r=>r.style.display!=='none'),n=+S.pgn||10,tot=vis.length,pages=Math.max(1,Math.ceil(tot/n));
  if(tot<=10)return;
  S.pgm=S.pgm||{};const key=[S.tab,S.cls,S.sub,S.pf,S.pto,S.lg,S.lgn,S.rl,S.stq,S.rg].join('|');
  let pg=Math.min(Math.max(1,S.pgm[key]||1),pages);S.pgm[key]=pg;
  vis.forEach((r,i)=>{if(i<(pg-1)*n||i>=pg*n)r.classList.add('pgh')});
  const nums=[];for(let i=1;i<=pages;i++){if(i===1||i===pages||Math.abs(i-pg)<=1||(pg<=3&&i<=4)||(pg>=pages-2&&i>=pages-3))nums.push(i);else if(nums[nums.length-1]!=='…')nums.push('…')}
  const w=T.tb.closest('.tw')||T.tb,d=document.createElement('div');d.className='pgr noprint';
  d.innerHTML=`<div class="pgs"><span>প্রতি পাতায়</span><select data-sel="pgn">${[10,15,20].map(v=>`<option value="${v}"${v===n?' selected':''}>${bn(v)} জন</option>`).join('')}</select><span class="mu">(${bn((pg-1)*n+1)}–${bn(Math.min(pg*n,tot))} / মোট ${bn(tot)})</span></div><div class="pgb"><button data-a="pgGo" data-p="${pg-1}"${pg<=1?' disabled':''}>‹ আগের পাতা</button>${nums.map(x=>x==='…'?'<span>…</span>':`<button data-a="pgGo" data-p="${x}" class="${x===pg?'on':''}">${bn(x)}</button>`).join('')}<button data-a="pgGo" data-p="${pg+1}"${pg>=pages?' disabled':''}>পরের পাতা ›</button></div>`;
  w.parentNode.insertBefore(d,w.nextSibling)}
function applyUq(){
  const q=en(String((S.tab==='staff'?S.stq:S.uq)||'')).toLowerCase().trim().replace(/^\+?88(?=01)/,'');
  let n=0;document.querySelectorAll('tr[data-q],tbody[data-q]').forEach(r=>{const ok=!q||r.dataset.q.includes(q);r.style.display=ok?'':'none';if(ok)n++});
  const c=$('#ucnt');if(c)c.textContent=bn(n);
  if(S.tab==='staff')applyPager();
  const z=$('#unone');if(z)z.style.display=n?'none':'';
}
document.addEventListener('input',e=>{if(e.target.id==='uq'){S.uq=e.target.value;applyUq()}if(e.target.id==='stq'){S.stq=e.target.value;applyUq()}});
// মোবাইল নম্বর লিখলে শিক্ষক তালিকা থেকে নাম ও পদবি বসে যায়
document.addEventListener('input',e=>{
  if(e.target.id!=='ue')return;
  const n=normId(e.target.value),un=$('#un'),ud=$('#ud'),m=$('#umsg');
  const has=isMob(n)&&S.users.some(u=>u.email===n||mobOf(u)===n),st=isMob(n)&&!has?(S.staff||[]).find(s=>s.mobile===n):null;
  for(const[el,v]of[[un,st&&st.tname],[ud,st&&st.desig]]){
    if(st){el.value=v||'';el.dataset.auto='1'}else if(el.dataset.auto){el.value='';delete el.dataset.auto}}
  S.umsg='';m.style.color=st?'var(--ac)':'var(--bad)';
  m.textContent=!isMob(n)?'':has?'এই নম্বরে আগেই অ্যাকাউন্ট আছে।':st?'✅ তালিকা থেকে তথ্য নেওয়া হয়েছে। বিষয় ও শ্রেণি: '+(assignTxt(st)||'নেই'):'এই নম্বর শিক্ষক তালিকায় নেই। আগে তালিকায় যোগ করুন।';
});
document.addEventListener('input',e=>{if(e.target.id==='un'||e.target.id==='ud')delete e.target.dataset.auto});
function userForm(title){return`<div class="card edc"><h2>${title}</h2><div class="mu" style="margin-bottom:10px"><b>নিয়ম:</b><ol style="margin:4px 0 4px;padding-left:20px"><li>আগে “➕ নতুন শিক্ষক / কর্মচারী যোগ করুন” থেকে নাম, পদবি, মোবাইল নম্বর, শ্রেণি ও বিষয় যোগ করুন।</li><li>তারপর এখানে সেই মোবাইল নম্বর লিখুন। নাম ও পদবি নিজে থেকে বসে যাবে।</li><li>পাসওয়ার্ড দিন (কমপক্ষে ৬ অক্ষর), তারপর “➕ ইউজার তৈরি করুন” চাপুন।</li></ol><span class="fail" style="color:var(--bad);font-weight:600">শিক্ষক / কর্মচারীর তালিকায় নেই এমন নম্বরে অ্যাকাউন্ট খোলা যাবে না। (তালিকায় মোবাইল নম্বর না থাকলে আপডেট করুন)</span></div><div class="row"><div><label>মোবাইল নম্বর *</label><input id="ue" required type="tel" inputmode="tel" placeholder="০১XXXXXXXXX" autocomplete="off"></div><div><label>পাসওয়ার্ড *</label><input id="up" required type="text" autocomplete="off"></div></div><div class="row"><div><label>ব্যবহারকারীর নাম *</label><input id="un" required autocomplete="off"></div><div><label>পদবি *</label><input id="ud" required placeholder="যেমন: প্রভাষক" autocomplete="off"></div></div><div id="umsg" style="min-height:22px;margin-top:6px;font-weight:600;color:${S.umok?'var(--ac)':'var(--bad)'}">${esc(S.umsg||'')}</div><button class="btn" data-a="addUser">➕ ইউজার তৈরি করুন</button></div>`}
V.admin=function(){
  const dark=window.__isDark?window.__isDark():false;
  const head=(ic,t)=>`<div class="set-head"><span class="set-ic">${ic}</span><h2>${t}</h2></div>`;
  return`<div class="card fp-page sub-page"><div class="extra-hd noprint"><h2>⚙️ সেটিংস</h2></div><div class="fp-scroll"><div class="fp-body">
  <div class="card set-card">${head('🎨','থিম')}<p class="mu">লাইট বা ডার্ক মোড বাছুন। এই ডিভাইসে মনে রাখা হবে।</p><div class="seg" role="group">${dark?`<button type="button" data-a="setTheme" data-v="light" aria-pressed="false">☀️ লাইট</button><button type="button" class="on" data-a="setTheme" data-v="dark" aria-pressed="true">🌙 ডার্ক</button>`:`<button type="button" class="on" data-a="setTheme" data-v="light" aria-pressed="true">☀️ লাইট</button><button type="button" data-a="setTheme" data-v="dark" aria-pressed="false">🌙 ডার্ক</button>`}</div></div>
  <div class="card set-card">${head('🪪','অ্যাকাউন্ট')}<p class="mu">এখানে শুধু সুপার অ্যাডমিন অ্যাক্সেস ব্যবহার করতে পারবেন।</p><div class="set-info"><div class="set-kv"><span>অ্যাকাউন্ট</span><b>${esc(S.admEmail||SUPER_ADMIN_EMAIL)}</b></div><div class="set-kv"><span>ভূমিকা</span><b class="set-badge">🔐 সুপার অ্যাডমিন</b></div></div></div>
  <div class="card set-card">${head('🚪','সেশন')}<p class="mu">এই ডিভাইস থেকে লগআউট করুন।</p><button type="button" class="set-btn" data-a="logout">🚪 লগআউট<span aria-hidden="true">→</span></button></div>
  </div></div></div>`;
};
const mobOf=u=>u.mobile||(isMob(u.email)?u.email:'');
// তালিকা = লগইন ইউজার + শুধু তালিকায় যোগ করা শিক্ষক/কর্মচারী (একই মোবাইল/ইমেইল হলে একবারই)
const mailOf=u=>isMob(u.email)?(u.mail||''):(u.email||'');
function people(){
  const U=S.users.map(u=>({u,mob:mobOf(u),mail:mailOf(u),own:false}));
  const T=(S.staff||[]).map(u=>({u,mob:u.mobile||'',mail:u.email||'',own:true})).filter(t=>!U.some(x=>(t.mob&&x.mob===t.mob)||(t.mail&&x.mail===t.mail)));
  return U.concat(T).sort((a,b)=>(a.u.created||0)-(b.u.created||0));
}
function staffForm(){return`<div class="card edc"><h2>➕ নতুন শিক্ষক / কর্মচারী যোগ করুন</h2><div class="row"><div><label>শিক্ষক / কর্মচারীর নাম *</label><input id="stn" autocomplete="off"></div><div><label>পদবি *</label><input id="std" placeholder="যেমন: প্রভাষক" autocomplete="off"></div></div><div class="row"><div><label>মোবাইল নম্বর</label><input id="stm" type="tel" inputmode="tel" placeholder="০১XXXXXXXXX" autocomplete="off"></div><div><label>ইমেইল</label><input id="ste" type="email" autocomplete="off"></div></div>${arows('starows',[]).replace(' *</label>','</label>')}<div id="stmsg" style="min-height:22px;margin-top:6px;font-weight:600;color:${S.stok?'var(--ac)':'var(--bad)'}">${esc(S.stmsg||'')}</div><button class="btn" data-a="addStaff">➕ যোগ করুন</button></div>`}
// তালিকার সদস্যের সাথে মিলে যাওয়া (আড়ালে থাকা) তালিকা-এন্ট্রি
const shadows=u=>(S.staff||[]).filter(s=>(s.mobile&&s.mobile===mobOf(u))||(s.email&&s.email===mailOf(u)));
function staffEdit(){
  const x=people().find(p=>p.u.id===S.es);if(!x)return'';
  const u=x.u,login=!x.own,byMob=login&&isMob(u.email);
  const rows=arows('esrows',assignOf(u));
  return`<div class="card edc" style="border:2px solid var(--ac)"><h2>✏️ শিক্ষক / কর্মচারীর তথ্য আপডেট</h2><div class="row"><div><label>শিক্ষক / কর্মচারীর নাম *</label><input id="esn" value="${esc(u.tname||'')}" autocomplete="off"></div><div><label>পদবি *</label><input id="esd" value="${esc(u.desig||'')}" autocomplete="off"></div></div><div class="row"><div><label>মোবাইল নম্বর</label><input id="esm" type="tel" inputmode="tel" value="${esc(x.mob)}"${byMob?' disabled':''} autocomplete="off"></div><div><label>ইমেইল</label><input id="ese" type="email" value="${esc(x.mail)}"${login?' disabled':''} autocomplete="off"></div></div>${login?`<p class="mu">অ্যাকাউন্ট আছে, তাই লগইনের ${byMob?'মোবাইল নম্বর':'ইমেইল'} ও পাসওয়ার্ড এখান থেকে বদলানো যাবে না।</p>${rows}`:rows.replace(' *</label>','</label>')}<div id="esmsg" class="fail" style="min-height:22px;margin-top:6px"></div><button class="btn" data-a="saveStaff">💾 সংরক্ষণ</button> <button class="btn s" data-a="cancelStaff" style="border:0;background:#f8c9c4;background:color-mix(in srgb,var(--bad) 34%,var(--card))">✖️ বাতিল</button></div>`;
}
V.staffadd=function(){return S.isAdmin?staffForm():''};
V.staff=function(){
  if(!S.isAdmin)return'';
  const T=[{id:'list',ic:'👥',t:'শিক্ষক / কর্মচারী তালিকা',s:'সব শিক্ষক ও কর্মচারীর তথ্য, খোঁজা ও আপডেট'},{id:'add',ic:'➕',t:'নতুন শিক্ষক / কর্মচারী',s:'নতুন শিক্ষক বা কর্মচারী যোগ করুন'},{id:'onanno',ic:'📌',t:'অন্যান্য',s:'অন্যান্য শিক্ষক ও কর্মচারী কার্যক্রম'}];
  const cur=T.find(t=>t.id===S.staffTab);
  const cards=`<div class="card fp-list-page"><div class="fp-list-hd"><h2>👥 শিক্ষক / কর্মচারী ব্যবস্থাপনা</h2><p class="mu">শিক্ষক ও কর্মচারীর তালিকা, নতুন যোগ ও তথ্য আপডেট পরিচালনা করুন।</p></div><div class="fp-scroll"><div class="fp-cards" role="tablist">${T.map(t=>`<button type="button" class="fp-card${cur&&cur.id===t.id?' active':''}" data-staff-tab="${t.id}"><span class="fp-icon">${t.ic}</span><b class="fp-title">${t.t}</b><span class="fp-sub">${t.s}</span></button>`).join('')}</div></div></div>`;
  if(!cur)return cards;
  const pg=b=>`<div class="card fp-page sub-page"><div class="extra-hd noprint"><h2>${cur.ic} ${cur.t}</h2><button type="button" class="btn s" data-a="staffBack">⬅️ পিছনে</button></div><div class="fp-scroll"><div class="fp-body">${b}</div></div></div>`;
  if(cur.id==='onanno')return pg(`<div class="card"><h2>📌 অন্যান্য</h2><p class="mu">অন্যান্য এখনো যোগ করা হয়নি।</p></div>`);
  if(cur.id==='add')return pg(staffForm());
  const P=people();
  const body=P.map((x,i)=>{const u=x.u,R=assignRows(u),n=Math.max(1,R.length),r0=R[0]||{n:'—',cs:'—'},rs=n>1?` rowspan="${n}"`:'';
    return`<tbody data-q="${esc(en([u.tname,x.mob,x.mail].join(' ')).toLowerCase())}"><tr><td${rs}>${bn(i+1)}</td><td class="l"${rs}>${esc(u.tname||'—')}</td><td${rs}>${esc(u.desig||'—')}</td><td class="l">${esc(r0.n)}</td><td class="l">${esc(r0.cs)}</td><td${rs}>${x.mob?bn(esc(x.mob)):'—'}</td><td class="l"${rs}>${esc(x.mail||'—')}</td><td${rs} style="white-space:nowrap;font-weight:600;color:${x.own?'var(--bad)':'var(--ac)'}">${x.own?'❌ অ্যাকাউন্ট নেই':'✅ অ্যাকাউন্ট আছে'}</td><td class="noprint"${rs} style="white-space:nowrap"><button class="btn s t" data-a="editStaff" data-id="${esc(u.id)}">✏️ আপডেট</button></td><td class="noprint"${rs} style="white-space:nowrap"><button class="btn d" data-a="delStaff" data-id="${esc(u.id)}">${S.ask===u.id?(x.own?'⚠️ নিশ্চিত?':'⚠️ অ্যাকাউন্টসহ মুছবেন?'):'🗑️ মুছুন'}</button></td><td class="noprint"${rs}><input type="checkbox" class="sdlk" data-id="${esc(u.id)}"${S.ssel[u.id]?' checked':''}></td></tr>${R.slice(1).map(r=>`<tr><td class="l">${esc(r.n)}</td><td class="l">${esc(r.cs)}</td></tr>`).join('')}</tbody>`}).join('');
  return pg(staffEdit()+`<div class="card edc"><h2>🔍 শিক্ষক খুঁজুন (মোবাইল নম্বর, ইমেইল বা নাম)</h2><input id="stq" type="search" placeholder="নাম, মোবাইল নম্বর বা ইমেইল লিখুন" value="${esc(S.stq||'')}" autocomplete="off"></div><div class="card"><div style="display:flex;justify-content:space-between;align-items:center;gap:8px;margin-bottom:10px"><h2 style="margin:0;min-width:0">👥 শিক্ষক / কর্মচারীর তালিকা <span style="white-space:nowrap">(মোট-${bn(P.length)} জন)</span></h2><div class="noprint" style="display:flex;gap:8px"><button class="btn" style="margin:0" data-tab="staffadd">➕ নতুন শিক্ষক / কর্মচারী যোগ করুন</button>${P.length?'<button class="btn noprint" style="margin:0;flex:0 0 auto;white-space:nowrap" data-a="resPdf" data-k="staff">📄 PDF সেভ করুন</button>':''}</div></div>${P.length?`<div class="noprint" style="display:flex;flex-wrap:wrap;align-items:center;gap:8px;margin:0 0 8px"><span class="sdbar" style="display:inline-flex;flex-wrap:wrap;align-items:center;gap:8px">${sBarInner(P.filter(x=>S.ssel[x.u.id]).length)}</span><span class="mu" style="font-size:13px">শেষ কলামের টিক দিয়ে বাছুন; সবাইকে মুছতে হেডারের "সব মুছুন" টিক দিন।</span></div>`:''}${P.length?`<div class="tw"><table><tr><th>ক্রমিক নং</th><th class="l">শিক্ষক / কর্মচারীর নাম</th><th>পদবি</th><th class="l">বিষয়</th><th class="l">শ্রেণি</th><th>মোবাইল নম্বর</th><th class="l">ইমেইল</th><th>অ্যাকাউন্ট</th><th class="noprint"></th><th class="noprint"></th><th class="noprint" title="সব শিক্ষক / কর্মচারী মুছার জন্য বাছুন"><label style="cursor:pointer;white-space:nowrap;font-weight:600;display:inline-flex;align-items:center;gap:4px"><input type="checkbox" class="sdlall"${P.every(x=>S.ssel[x.u.id])?' checked':''}> সব মুছুন</label></th></tr>${body}</table></div><p id="unone" class="mu" style="display:none">এই নাম/মোবাইল/ইমেইলে কাউকে পাওয়া যায়নি।</p>`:'<p class="mu">এখনও কোনো শিক্ষক / কর্মচারী যোগ করা হয়নি। “নতুন শিক্ষক / কর্মচারী যোগ করুন” বাটন থেকে যোগ করুন।</p>'}</div>`);
};
const clsKey=(name,div)=>{let v=en(String(name||'')).normalize('NFC').toLowerCase().replace(/শ্রেণি|শ্রেণী|class/g,'').replace(/[\s.\-_—–:()（）\u200c\u200d]+/g,'');
  const m=v.match(new RegExp('^0*(\\d{1,2})(ম|য়|র্থ|ষ্ঠ|শ|st|nd|rd|th)?$'.normalize('NFC')));
  const W=['প্রথম','দ্বিতীয়','তৃতীয়','চতুর্থ','পঞ্চম','ষষ্ঠ','সপ্তম','অষ্টম','নবম','দশম','একাদশ','দ্বাদশ'].map(x=>x.normalize('NFC'));
  if(m)v=String(+m[1]);else if(W.includes(v))v=String(W.indexOf(v)+1);
  return v+'|'+(div||'')};
const dupCls=c=>S.classes.filter(x=>clsKey(x.base||x.name,x.div)===clsKey(c.base||c.name,c.div)).length>1;
let savingClass=false;
function clsMsg(t,ok){S.cmsg=t;S.cmok=ok;const m=$('#cmsg');if(m){m.textContent=t;m.style.color=ok?'var(--ac)':'var(--bad)'}}
document.addEventListener('input',e=>{if(e.target.id==='cn'||e.target.id==='cs')clsMsg('',false)});
// ---- বিভাগ (৯ম–১২শ): এক শ্রেণি, শিক্ষার্থী অনুযায়ী বিভাগ ও ৪র্থ বিষয় ----
const isG=c=>!!c&&!c.div&&clsNum(c.base||c.name)>=9;
const unsetEl=s=>s.opt4===undefined;
const stSubs=(s,c)=>!isG(c)?c.subjects:c.subjects.filter(sb=>(!sb.grp||sb.grp===s.grp)&&(!sb.opt||unsetEl(s)||chosen4(s,c,sb)));
const takes=(s,c,sb)=>stSubs(s,c).some(x=>x.id===sb.id);
// নম্বর বাকি গণনায় ধরা হবে কিনা
const need=(s,c,sb)=>takes(s,c,sb)&&!(isG(c)&&sb.opt&&unsetEl(s));
const is4th=(s,c,sb)=>!isG(c)||unsetEl(s)?!!sb.opt:chosen4(s,c,sb);
const no4=(s,c)=>isG(c)&&!!s.grp&&!s.opt4&&optList(c,s.grp).length>0;
const rollKey=v=>en(String(v==null?'':v)).trim().toLowerCase().replace(/^0+(?=\d)/,'');
const rollOwner=(cid,roll,skip)=>S.students.find(s=>s.classId===cid&&s.id!==skip&&rollKey(s.roll)===rollKey(roll));
const rollMsg=(roll,s)=>'রোল '+bn(roll)+' এই শ্রেণিতে আগে থেকেই আছে ('+s.name+')।';
const dupRoll=s=>!!rollKey(s.roll)&&!!rollOwner(s.classId,s.roll,s.id);
let addingStu=false,promoting=false;
const listGrp=c=>S.lg&&divisionName(S.lg)?S.lg:'';
const listGen=()=>'';
const listStu=c=>{const g=listGrp(c),n=listGen();return clsStuAll().filter(s=>(!g||s.grp===g)&&(!n||s.gender===n))};
const grpTag=(s,c)=>isG(c)?' <span class="mu">('+(divLabel(s.grp)||'বিভাগ নেই')+')</span>':'';
function singleTable(c,r){
  const J=singleList(r),U=usedParts(J),PF={};U.forEach(k=>PF[k]=partFull(J,k));
  return`<div class="tw"><table><tr><th class="l">বিষয়</th><th>পূর্ণমান (পাস)</th>${U.map(k=>`<th>${PL[k]}<div class="mu" style="font-size:12px;font-weight:400">প্রাপ্ত নম্বর/মোট নম্বর</div></th>`).join('')}<th>প্রাপ্ত নম্বর</th><th>গ্রেড</th><th>GPA</th></tr>
  ${J.map(x=>{const jf=x.joint&&!x.dup,jd=x.joint&&x.dup,rs=jf?' rowspan="2"':'',bad=ownFail(x)?'fail':'';return`<tr><td class="l">${esc(x.sb.name)}${isG(c)?(x.x?' (৪র্থ বিষয়)':''):(x.sb.opt?' (ঐচ্ছিক)':'')}</td><td>${fullPass(x.sb.full)}</td>${U.map(k=>{const q=x.parts&&x.parts[k];return`<td class="${q&&partFail(q)?'fail':''}" style="white-space:pre-line">${markOnly(q)}</td>`}).join('')}<td class="${bad}">${x.has?bn(x.m):'—'}</td>${jd?'':`<td${rs} class="${x.g==='F'?'fail':''}">${x.g}</td><td${rs}>${bn(x.gp.toFixed(2))}</td>`}</tr>`}).join('')}
  <tr><th class="l">মোট</th><th>${bn(r.full)}</th>${U.map(()=>'<th></th>').join('')}<th>${bn(r.total)}</th><th>${r.letter}</th><th>${bn(r.gpa.toFixed(2))}</th></tr></table></div>${J.some(x=>x.parts&&Object.values(x.parts).some(q=>q.full))?`<p class="mu">${PNOTE}</p>`:''}`;
}
// নম্বর ইনপুট টেবিল (ভাগ থাকলে CQ / MCQ / ব্যবহারিক আলাদা ঘর)
function mkTable(c,sb){
  const cfg=partKeys(sb).length>0,L=mkStu(c,sb),K=cfg?partKeys(sb):PK.filter(k=>k==='cq'||L.some(s=>partVal(s.id+'_'+sb.id,k)!=null));
  const inp=(s,k)=>{const id=s.id+'_'+sb.id,v=k?partVal(id,k):S.marks[id];return`<input class="mk" type="text" inputmode="text" autocomplete="off" aria-label="${k?PL[k]:'প্রাপ্ত নম্বর'}" data-stu="${esc(s.id)}"${k?` data-part="${k}" style="min-width:64px"`:''} value="${v!=null?bn(v):''}">`};
  const tot=s=>{const id=s.id+'_'+sb.id,t=S.marks[id];if(t==null)return'—';if(!K.every(k=>partVal(id,k)==null))return bn(t);return cfg?`<span class="fail" style="font-size:12px">আগের মোট ${bn(t)}<br>ভাগ করে লিখুন</span>`:`${bn(t)}<div class="mu" style="font-size:11px">আগের মোট</div>`};
  return`<div class="tw"><table><tr><th>রোল নং</th><th class="l">শিক্ষার্থীর নাম</th>${isG(c)?'<th>বিভাগ</th>':''}${K.map(k=>`<th>${PL[k]}${cfg?`<div class="mu">${bn(sb.parts[k])} (পাস ${bn(passMark(sb.parts[k]))})</div>`:''}</th>`).join('')}<th>মোট</th></tr>${L.map(s=>`<tr><td>${bn(esc(s.roll))}</td><td class="l">${esc(s.name)}</td>${isG(c)?`<td>${divLabel(s.grp)||'<span class="fail">নেই</span>'}</td>`:''}${K.map(k=>`<td>${inp(s,k)}</td>`).join('')}<td class="mtot">${tot(s)}</td></tr>`).join('')}</table></div>${L.length?'':'<p class="mu">এই বিষয়ে কোনো শিক্ষার্থী নেই।</p>'}`;
}
const mkTitle=sb=>esc(subLabel(sb))+' — পূর্ণমান '+bn(sb.full)+(partKeys(sb).length?' ('+partText(sb)+')':'');
const grpTxt=(s,c)=>isG(c)?' ('+(divLabel(s.grp)||'বিভাগ নেই')+')':'';
const subLabel=sb=>sb.name+(sb.grp?' ('+divLabel(sb.grp)+')':'');
const grpMatch=(a,s,c,sb)=>!isG(c)||!a.d||s.grp===a.d;
const stuOk=(m,c,sb,s)=>{const k=subKey(sb.name);return assignOf(m).some(a=>clsMatch(a,c)&&subKey(a.s)===k&&grpMatch(a,s,c,sb))};
const mkStu=(c,sb)=>{const m=S.isAdmin?null:meUser();return clsStu().filter(s=>takes(s,c,sb)&&(S.isAdmin||(m&&stuOk(m,c,sb,s))))};
const missOf=(c,sb,m)=>S.students.filter(s=>s.classId===c.id&&exOk(s)&&need(s,c,sb)&&(!m||stuOk(m,c,sb,s))&&!entered(s.id,sb)).length;
const legacyDiv=n=>S.classes.filter(c=>c.div&&clsNum(c.base)===n);
const optList=(c,g)=>c.subjects.filter(sb=>sb.opt&&(!sb.grp||sb.grp===g));
// শিক্ষার্থীর ফর্মে বিভাগ + ৪র্থ বিষয়
function grpFields(p,c,st){
  if(!isG(c))return'';
  const g=(st&&st.grp)||'';let o4=(st&&st.opt4)||'';
  if(st&&unsetEl(st)){const w=optList(c,g).filter(sb=>S.marks[st.id+'_'+sb.id]!=null);if(w.length===1)o4=w[0].id}
  const os=v=>'<option value="">— ৪র্থ বিষয় বাছুন —</option>'+optPick(c,g).map(sb=>`<option value="${esc(sb.id)}"${sb.id===optCanon(c,g,v)?' selected':''}>${esc(optName(c,g,sb))}</option>`).join('');
  return`<div class="row"><div><label>বিভাগ *</label><select id="${p}g" class="gsel" data-p="${p}" data-c="${esc(c.id)}">${divOpts(g,'— বিভাগ বাছুন —')}</select></div><div><label>৪র্থ বিষয় (বোনাস GPA) *</label><select id="${p}o">${os(o4)}</select></div></div>`;
}
function readGrp(p,c){
  if(!isG(c))return{};
  const grp=$('#'+p+'g').value,opt4=$('#'+p+'o').value;
  if(!grp)return{err:'বিভাগ বাছাই করুন।'};
  if(!opt4)return{err:optList(c,grp).length?'৪র্থ বিষয় বাছাই করুন।':'এই বিভাগে কোনো ৪র্থ বিষয় নেই। আগে "শ্রেণি ও বিষয়" ট্যাবে বিষয়ের শেষে :ঐচ্ছিক লিখে যোগ করুন।'};
  return{v:{grp,opt4}};
}
document.addEventListener('change',e=>{const t=e.target;
  if(t.classList.contains('gsel')){const c=S.classes.find(x=>x.id===t.dataset.c),p=t.dataset.p;
    const o='<option value="">— ৪র্থ বিষয় বাছুন —</option>'+optPick(c,t.value).map(sb=>`<option value="${esc(sb.id)}">${esc(optName(c,t.value,sb))}</option>`).join('');$('#'+p+'o').innerHTML=o}
  if(t.id==='ec'){const st=S.students.find(s=>s.id===S.es),c=S.classes.find(x=>x.id===t.value);$('#egrp').innerHTML=grpFields('e',c,c.id===st.classId?st:{id:st.id,grp:st.grp})}
});
document.addEventListener('input',e=>{if(e.target.id==='cn'){const g=clsNum(e.target.value)>=9&&!(S.classes.find(c=>c.id===S.edit)||{}).div;const x=$('#gsubs');if(x){x.style.display=g?'':'none';$('#cslab').textContent=g?'সবার বিষয়':'বিষয়'}}});

// ---- আগের আলাদা (বিজ্ঞান/মানবিক) শ্রেণি একত্র করা ----
function mergePlan(n){
  const src=legacyDiv(n).slice().sort((a,b)=>DIVO[a.div]-DIVO[b.div]);
  const target=S.classes.find(c=>isG(c)&&clsNum(c.name)===n);
  const subs=(target?target.subjects:[]).map(x=>Object.assign({},x)),map={};
  const sig=sb=>subKey(sb.name)+'|'+sb.full+'|'+!!sb.opt+'|'+partText(sb);
  const inBoth=sb=>['sci','hum'].every(d=>src.some(c=>c.div===d&&c.subjects.some(x=>sig(x)===sig(sb))));
  src.forEach(c=>c.subjects.forEach(sb=>{
    let t=subs.find(x=>sig(x)===sig(sb)&&(!x.grp||x.grp===c.div));
    if(!t){const grp=inBoth(sb)?'':c.div;t=Object.assign({id:subs.some(x=>x.id===sb.id)?rid():sb.id,name:sb.name,full:sb.full,opt:!!sb.opt,grp},sb.parts?{parts:sb.parts}:{});subs.push(t)}
    map[c.id+'|'+sb.id]=t.id}));
  return{n,src,target,subs,map,students:S.students.filter(s=>src.some(c=>c.id===s.classId))};
}
const subSummary=c=>{const f=l=>l.map(s=>s.name+(s.opt?' [ঐচ্ছিক]':'')+' ('+bn(s.full)+(partKeys(s).length?' = '+partText(s):'')+')').join('، ');
  if(!isG(c))return esc(f(c.subjects));
  return[['','সবার'],['sci','বিজ্ঞান'],['hum','মানবিক']].map(([g,t])=>{const l=c.subjects.filter(s=>(s.grp||'')===g);return l.length?'<b>'+t+':</b> '+esc(f(l)):''}).filter(Boolean).join('<br>')};
function mergeCard(){
  const ns=[...new Set(S.classes.filter(c=>c.div&&clsNum(c.base)>=9).map(c=>clsNum(c.base)))].sort((a,b)=>a-b);
  if(!ns.length)return'';
  return`<div class="card" style="border:2px solid var(--bad)"><h2>🔗 আলাদা বিভাগের শ্রেণি একত্র করুন</h2><p class="mu">শিক্ষার্থী ও নম্বর সহ এক শ্রেণিতে যাবে। নিচের বিষয় ভাগ আগে মিলিয়ে দেখুন; বানান আলাদা হলে একই বিষয় দুইবার দেখাবে, তখন আগে "আপডেট" করে বানান এক করুন। কাজ চলার সময় পেজ বন্ধ করবেন না, আর তখন কেউ যেন নম্বর ইনপুট না দেয়।</p>${ns.map(n=>{const p=mergePlan(n),L=g=>p.subs.filter(x=>(x.grp||'')===g).map(x=>x.name).join(', ')||'—';
    const rolls=p.students.map(s=>en(String(s.roll))),dup=rolls.length-new Set(rolls).size;
    return`<div style="border-top:1px solid var(--bd);padding:8px 0"><b>${CLS12[n-1]}</b> — শিক্ষার্থী ${bn(p.students.length)} জন<div class="mu">সবার: ${esc(L(''))}<br>বিজ্ঞান: ${esc(L('sci'))}<br>মানবিক: ${esc(L('hum'))}</div>${dup?`<div class="fail">⚠️ ${bn(dup)} টি রোল একাধিক শিক্ষার্থীর আছে; একত্র করার পর রোল ঠিক করে নিন।</div>`:''}<button class="btn" data-a="mergeCls" data-id="${n}">${S.mask===n?'⚠️ নিশ্চিত? একত্র করুন':'🔗 '+CLS12[n-1]+' একত্র করুন'}</button></div>`}).join('')}</div>`;
}
let merging=false;
async function doMerge(n){
  if(merging)return;merging=true;
  try{
    const p=mergePlan(n),tid=p.target?p.target.id:rid();
    await S.db.doc('classes/'+tid).set({name:CLS12[n-1],div:'',subjects:p.subs});
    for(const s of p.students){
      const from=p.src.find(c=>c.id===s.classId),moves=[];
      for(const sb of from.subjects){const v=S.marks[s.id+'_'+sb.id];if(v!=null)moves.push({old:sb.id,nw:p.map[from.id+'|'+sb.id],v,d:S.parts[s.id+'_'+sb.id],opt:sb.opt})}
      for(const m of moves)await S.db.doc('marks/'+s.id+'_'+m.nw).set(Object.assign({},m.d||{},{studentId:s.id,classId:tid,subjectId:m.nw,marks:m.v}));
      const rest=Object.assign({},s);delete rest.id;rest.classId=tid;rest.grp=from.div;
      const o=moves.filter(m=>m.opt);if(o.length===1)rest.opt4=o[0].nw;
      await S.db.doc('students/'+s.id).set(rest);
      for(const m of moves)if(m.old!==m.nw)await S.db.doc('marks/'+s.id+'_'+m.old).delete();
    }
    for(const c of p.src)await S.db.doc('classes/'+c.id).delete();
    S.cls=tid;toast('✅ '+CLS12[n-1]+' একত্র হয়েছে।');
  }finally{merging=false}
}
function defCls(){if(S.classes.find(c=>c.id===S.cls))return S.cls;const c=S.classes.find(x=>/৬|ষষ্ঠ|6|six/i.test(x.name));return c?c.id:(S.classes[0]?S.classes[0].id:'')}
function genderField(id,val){return`<label>লিঙ্গ *</label><select id="${id}"><option value=""${val?'':' selected'}>বাছাই করুন</option>${[['boy','বালক'],['girl','বালিকা'],['other','অন্যান্য']].map(g=>`<option value="${g[0]}"${g[0]===val?' selected':''}>${g[1]}</option>`).join('')}</select>`}
function yearField(id,val,req){const now=new Date().getFullYear(),v=val===undefined?String(now):String(val||''),L=[];for(let y=now+1;y>=now-15;y--)L.push(String(y));if(v&&!L.includes(v))L.push(v);
  return`<label>ভর্তির বছর${req?' *':''}</label><select id="${id}"><option value=""${v?'':' selected'}>বাছাই করুন</option>${L.map(y=>`<option value="${esc(y)}"${y===v?' selected':''}>${bn(esc(y))}</option>`).join('')}</select>`}
/* Excel / CSV থেকে শিক্ষার্থী যোগ */
let xlData=null,xlBusy=false;
const XLN=s=>en(String(s||'')).toLowerCase().replace(/[\s‌‍.:*()\/_-]+/g,'');
async function xlInflate(u8){const ds=new DecompressionStream('deflate-raw'),w=ds.writable.getWriter();w.write(u8);w.close();return new Uint8Array(await new Response(ds.readable).arrayBuffer())}
async function xlUnzip(buf){
  const u=new Uint8Array(buf),dv=new DataView(buf);let e=-1;
  for(let i=u.length-22;i>=Math.max(0,u.length-65558);i--){if(dv.getUint32(i,true)===0x06054b50){e=i;break}}
  if(e<0)throw new Error('এটি সঠিক .xlsx ফাইল নয়');
  const n=dv.getUint16(e+10,true);let p=dv.getUint32(e+16,true);const ent={},td=new TextDecoder();
  for(let k=0;k<n;k++){
    if(dv.getUint32(p,true)!==0x02014b50)break;
    const meth=dv.getUint16(p+10,true),csz=dv.getUint32(p+20,true),nl=dv.getUint16(p+28,true),el=dv.getUint16(p+30,true),cl=dv.getUint16(p+32,true),lo=dv.getUint32(p+42,true);
    ent[td.decode(u.subarray(p+46,p+46+nl))]={meth,csz,lo};p+=46+nl+el+cl}
  return async name=>{const f=ent[name];if(!f)return null;const l=f.lo,s=l+30+dv.getUint16(l+26,true)+dv.getUint16(l+28,true),d=u.subarray(s,s+f.csz);return td.decode(f.meth===0?d:await xlInflate(d))}}
const xlXml=s=>new DOMParser().parseFromString(s,'application/xml');
async function xlxRows(buf){
  const get=await xlUnzip(buf);let sst=[];const ss=await get('xl/sharedStrings.xml');
  if(ss)sst=[...xlXml(ss).getElementsByTagName('si')].map(si=>[...si.getElementsByTagName('t')].filter(t=>t.parentNode.nodeName!=='rPh').map(t=>t.textContent).join(''));
  let path='xl/worksheets/sheet1.xml';
  const wb=await get('xl/workbook.xml'),rl=await get('xl/_rels/workbook.xml.rels');
  if(wb&&rl){const sh=xlXml(wb).getElementsByTagName('sheet')[0],rid=sh&&(sh.getAttribute('r:id')||sh.getAttributeNS('http://schemas.openxmlformats.org/officeDocument/2006/relationships','id')),rel=[...xlXml(rl).getElementsByTagName('Relationship')].find(r=>r.getAttribute('Id')===rid);
    if(rel){const t=rel.getAttribute('Target')||'';path=t[0]==='/'?t.slice(1):'xl/'+t.replace(/^\.\//,'')}}
  const sx=await get(path);if(!sx)throw new Error('শিট পাওয়া যায়নি');
  const rows=[];
  for(const r of xlXml(sx).getElementsByTagName('row')){
    const arr=[];
    for(const c of r.getElementsByTagName('c')){
      const m=(c.getAttribute('r')||'').match(/^[A-Z]+/);let col=0;if(m)for(const ch of m[0])col=col*26+ch.charCodeAt(0)-64;col=col?col-1:arr.length;
      const t=c.getAttribute('t'),v=c.getElementsByTagName('v')[0];let val='';
      if(t==='s')val=sst[+(v&&v.textContent)]||'';
      else if(t==='inlineStr')val=[...c.getElementsByTagName('t')].map(x=>x.textContent).join('');
      else if(v)val=v.textContent;
      arr[col]=val}
    rows.push(Array.from(arr,x=>x==null?'':String(x).trim()))}
  return rows}
function xlCsv(t){
  t=t.replace(/^﻿/,'');const rows=[];let r=[],f='',q=false;
  for(let i=0;i<t.length;i++){const ch=t[i];
    if(q){if(ch==='"'){if(t[i+1]==='"'){f+='"';i++}else q=false}else f+=ch}
    else if(ch==='"')q=true;
    else if(ch===','||ch==='\t'){r.push(f);f=''}
    else if(ch==='\n'||ch==='\r'){if(ch==='\r'&&t[i+1]==='\n')i++;r.push(f);rows.push(r);r=[];f=''}
    else f+=ch}
  if(f||r.length){r.push(f);rows.push(r)}
  return rows.map(r=>r.map(x=>x.trim()))}
function xlMap(A,c){
  const out={cid:S.cls,rows:[],skip:[],warn:0};let hi=-1,ix={};
  for(let i=0;i<Math.min(A.length,6)&&hi<0;i++){
    const m={},set=(k,j)=>{if(m[k]===undefined)m[k]=j};
    A[i].forEach((h,j)=>{const k=XLN(h);if(!k)return;
      if(/রোল|roll/.test(k))set('roll',j);
      else if(/পিতা|বাবা|father/.test(k))set('father',j);
      else if(/মাতা|আম্মা|mother/.test(k))set('mother',j);
      else if(/মোবাইল|ফোন|phone|mobile/.test(k))set('phone',j);
      else if(/অভিভাবক|guardian/.test(k))set('guardian',j);
      else if(/ঠিকানা|গ্রাম|address|village/.test(k))set('address',j);
      else if(/৪র্থ|4র্থ|চতুর্থ|4th|fourth|ঐচ্ছিক|optional/.test(k))set('opt',j);
      else if(/বিভাগ|group|division/.test(k))set('grp',j);
      else if(/লিঙ্গ|gender|sex/.test(k))set('gen',j);
      else if(/নিবন্ধন|birthreg|brn/.test(k))set('brn',j);
      else if(/জন্ম|dob|birth/.test(k))set('dob',j);
      else if(/ভর্তি|বছর|সাল|year|admission/.test(k))set('adm',j);
      else if(/নাম|name/.test(k))set('name',j)});
    if(m.roll!==undefined&&m.name!==undefined){hi=i;ix=m}}
  if(hi<0){out.err='প্রথম সারিতে কলামের নাম পাওয়া যায়নি। "রোল" ও "শিক্ষার্থীর নাম" কলাম আবশ্যক — নমুনা ফাইল দেখুন।';return out}
  const G=isG(c),seen=new Set(),cell=(r,k)=>ix[k]===undefined?'':String(r[ix[k]]==null?'':r[ix[k]]).trim();
  for(let i=hi+1;i<A.length;i++){
    const r=A[i];if(!r||!r.some(x=>x))continue;
    const roll=cell(r,'roll').replace(/\.0+$/,''),name=cell(r,'name'),ln=i+1;
    if(!roll||!name){out.skip.push('সারি '+bn(ln)+': '+(!roll?'রোল':'নাম')+' নেই');continue}
    const rk=rollKey(roll);
    if(seen.has(rk)){out.skip.push('সারি '+bn(ln)+': রোল '+bn(roll)+' ফাইলেই দুবার আছে');continue}
    const ow=rollOwner(S.cls,roll);if(ow){out.skip.push('সারি '+bn(ln)+': রোল '+bn(roll)+' আগে থেকেই আছে ('+ow.name+')');continue}
    seen.add(rk);
    let ph=en(cell(r,'phone')).replace(/[\s-]/g,'');if(/^1\d{9}$/.test(ph))ph='0'+ph;
    const v={name,roll,father:cell(r,'father'),mother:cell(r,'mother'),guardian:cell(r,'guardian'),address:cell(r,'address'),phone:ph,dob:parseDob(cell(r,'dob')),birthRegNo:en(cell(r,'brn')).replace(/\.0+$/,'').trim(),admYear:en(cell(r,'adm')).replace(/\.0+$/,'').trim()};
    {const gt=XLN(cell(r,'gen'));v.gender=/বালিকা|মেয়ে|মহিলা|নারী|female|girl|^f$/.test(gt)?'girl':/বালক|ছেলে|পুরুষ|male|boy|^m$/.test(gt)?'boy':/অন্যান্য|অন্য|other/.test(gt)?'other':'';if(!v.gender)out.warnGen=(out.warnGen||0)+1}
    if(G){
      const gt=cell(r,'grp'),grp=/বিজ্ঞান|sci/i.test(gt)?'sci':/মানবিক|hum|arts/i.test(gt)?'hum':'';
      let opt4='';const ot=XLN(cell(r,'opt'));
      if(grp&&ot){const sb=optPick(c,grp).find(s=>{const nm=XLN(optName(c,grp,s));return nm===ot||nm.includes(ot)||ot.includes(nm)});if(sb)opt4=sb.id}
      v.grp=grp;v.opt4=opt4;if(!grp||!opt4)out.warn++}
    out.rows.push(v)}
  return out}
function xlPv(){
  if(!xlData||xlData.cid!==S.cls)return'';const d=xlData,c=curCls();
  if(d.err)return`<p class="fail" style="margin-top:10px">${esc(d.err)}</p>`;
  if(d.state==='run')return`<p style="margin-top:10px">⏳ যোগ হচ্ছে… ${bn(d.n)} / ${bn(d.rows.length)}</p>`;
  if(d.state==='done')return`<p style="margin-top:10px;color:#15803d;font-weight:600">✅ ${bn(d.n)} জন শিক্ষার্থী ${esc(c?c.name:'')} শ্রেণিতে যোগ হয়েছে।${d.skip.length?' ('+bn(d.skip.length)+' সারি বাদ গেছে)':''}</p>`;
  const G=c&&isG(c);
  const tb=d.rows.slice(0,100).map(v=>{const sb=G&&v.opt4?c.subjects.find(s=>s.id===v.opt4):null;return`<tr><td>${bn(esc(v.roll))}</td><td class="l">${esc(v.name)}</td><td class="l">${esc(v.father)}</td><td class="l">${esc(v.mother)}</td><td class="l">${esc(v.address)}</td><td>${bn(esc(v.phone))}</td><td>${v.dob?bn(esc(fmtDate(v.dob))):'—'}</td><td>${({boy:'বালক',girl:'বালিকা',other:'অন্যান্য'})[v.gender]||'<span class="fail">⚠️ নেই</span>'}</td>${G?`<td>${divLabel(v.grp)||'<span class="fail">⚠️ নেই</span>'}</td><td>${sb?esc(optName(c,v.grp,sb)):'<span class="fail">⚠️ নেই</span>'}</td>`:''}</tr>`}).join('');
  return`<div style="margin-top:10px"><p><b>${bn(d.rows.length)} জন</b> নতুন শিক্ষার্থী যোগ হবে${d.skip.length?`, <span class="fail">${bn(d.skip.length)} সারি বাদ যাবে</span>`:''}।${d.warnGen?` <span class="fail">⚠️ ${bn(d.warnGen)} জনের লিঙ্গ পাওয়া যায়নি (পরে আপডেট করে দিতে হবে)।</span>`:''}${d.warn?` <span class="fail">⚠️ ${bn(d.warn)} জনের বিভাগ/৪র্থ বিষয় পাওয়া যায়নি (পরে আপডেট করে দিতে হবে)।</span>`:''}</p>${d.skip.length?`<div class="fail" style="font-size:13px;max-height:110px;overflow:auto;margin-bottom:6px">${d.skip.slice(0,50).map(x=>esc(x)).join('<br>')}</div>`:''}${d.rows.length?`<div class="tw" style="max-height:320px;overflow:auto"><table><tr><th>রোল নং</th><th class="l">শিক্ষার্থীর নাম</th><th class="l">পিতার নাম</th><th class="l">মাতার নাম</th><th class="l">ঠিকানা / গ্রাম</th><th>মোবাইল</th><th>জন্ম তারিখ</th><th>লিঙ্গ</th>${G?'<th>বিভাগ</th><th>৪র্থ বিষয়</th>':''}</tr>${tb}</table></div>${d.rows.length>100?`<p class="mu">প্রথম ১০০ জন দেখানো হয়েছে।</p>`:''}${S.isAdmin?`<button class="btn" data-a="xlGo">✅ ${bn(d.rows.length)} জনকে ${esc(c.name)} শ্রেণিতে যোগ করুন</button>`:'<p class="mu">শুধু অ্যাডমিন যোগ করতে পারবেন।</p>'}`:''}</div>`}
function xlRefresh(){const p=$('#xlpv');if(p)p.innerHTML=xlPv()}
function xlForm(){
  const c=curCls();if(!c)return'';
  return`<p class="mu" id="xlNote" style="margin-top:0">ফাইলের সব শিক্ষার্থী যোগ হবে <b>${esc(c.name)}</b> শ্রেণিতে। যে রোল এই শ্রেণিতে আগে থেকে আছে সেটি বাদ যাবে।</p><div class="row"><div><label>ফাইল বাছাই (.xlsx / .csv)</label><input type="file" id="xlf" accept=".xlsx,.csv"${S.isAdmin?'':' disabled'}></div></div><div style="margin-top:4px"><button class="btn s" data-a="xlTpl">⬇️ নমুনা ফাইল (CSV)</button></div><div id="xlpv">${xlPv()}</div>`}
/* ---- ভর্তি: ইউনিক আইডি, প্রোফাইল % ও সাম্প্রতিক ভর্তিকৃত শিক্ষার্থী ---- */
let openModalName='';
const clsNameOf=id=>{const c=S.classes.find(x=>x.id===id);return c?c.name:'—'};
const uidClsNo=c=>{const n=clsNum(c&&c.name);return String(n||((S.classes.findIndex(x=>x.id===(c&&c.id))+1)%100||1)).padStart(2,'0')};
const uidPfx=(c,yr)=>{const y=en(String(yr==null?'':yr)).replace(/\D/g,'');return(y.length>=4?y.slice(-2):(y||String(new Date().getFullYear()).slice(-2))).padStart(2,'0')+uidClsNo(c)};
function uidNext(c,yr,extra){
  const p=uidPfx(c,yr);
  let mx=0;const scan=u=>{u=String(u||'');if(u.indexOf(p)===0){const n=parseInt(u.slice(p.length),10);if(n>mx)mx=n}};
  S.students.forEach(s=>scan(s.uid));(extra||[]).forEach(scan);
  return p+String(mx+1).padStart(3,'0');
}
function profPct(s){
  const c=S.classes.find(x=>x.id===s.classId),F=[s.name,s.roll,s.father,s.mother,s.address,s.phone,s.dob,s.gender,s.admYear];
  if(isG(c))F.push(s.grp,s.opt4);
  return Math.round(F.filter(v=>String(v==null?'':v).trim()).length/F.length*100);
}
const clsPickModal=()=>`<div><label>শ্রেণি</label><select class="admcl">${S.classes.map(c=>`<option value="${esc(c.id)}"${c.id===S.cls?' selected':''}>${esc(c.name)}</option>`).join('')}</select></div>`;
function recentStu(){
  const fc=S.rcCls&&S.classes.some(c=>c.id===S.rcCls)?S.rcCls:'';
  const L=S.students.filter(s=>!fc||s.classId===fc).sort((a,b)=>(Number(b.createdAt)||0)-(Number(a.createdAt)||0)||String(b.admYear||'').localeCompare(String(a.admYear||''))||String(b.uid||'').localeCompare(String(a.uid||''))||byRoll(a,b));
  const opts='<option value="">সব শ্রেণি</option>'+S.classes.map(c=>`<option value="${esc(c.id)}"${c.id===fc?' selected':''}>${esc(c.name)}</option>`).join('');
  const boys=L.filter(s=>s.gender==='boy').length,girls=L.filter(s=>s.gender==='girl').length;
  return`<div><div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:8px;margin-bottom:8px"><div style="display:flex;flex-wrap:wrap;align-items:center;gap:8px"><h2 style="margin:0">📋 সাম্প্রতিক ভর্তিকৃত শিক্ষার্থী</h2><div style="font-size:13px;white-space:nowrap;border:1px solid var(--bd);border-radius:8px;padding:6px 10px;background:var(--sf,#f8fafc)">শ্রেণি: <b>${esc(fc?clsNameOf(fc):'সব শ্রেণি')}</b> · মোট শিক্ষার্থী: <b>${bn(L.length)}</b> · ছাত্র: <b>${bn(boys)}</b> · ছাত্রী: <b>${bn(girls)}</b></div></div><select data-sel="rcCls" style="max-width:220px;margin:0">${opts}</select></div>${L.length?`<div class="tw" style="max-height:340px;overflow:auto"><table><tr><th>ইউনিক আইডি</th><th class="l">শিক্ষার্থীর নাম</th><th>শ্রেণি</th><th>রোল</th><th>বিভাগ</th><th>ভর্তির বছর</th><th>প্রোফাইল</th><th>ব্যবস্থা</th></tr>${L.map(s=>{const pc=profPct(s),sc=S.classes.find(x=>x.id===s.classId);return`<tr><td><b>${esc(s.uid||'—')}</b></td><td class="l">${esc(s.name)}</td><td>${esc(clsNameOf(s.classId))}</td><td>${bn(esc(s.roll||''))}</td><td>${s.grp?esc(divisionName(s.grp)||DIVN[s.grp]||s.grp):'—'}</td><td>${s.admYear?bn(esc(s.admYear)):'—'}</td><td style="color:${pc>=100?'#15803d':pc>=60?'var(--tx)':'var(--bad)'};font-weight:600">${bn(pc)}%</td><td style="white-space:nowrap"><button type="button" class="btn s t" style="margin:0 4px 0 0" data-a="admEdit" data-id="${esc(s.id)}">✏️ আপডেট</button><button type="button" class="btn d" style="margin:0" data-a="admDel" data-id="${esc(s.id)}">🗑️ মুছুন</button></td></tr>`}).join('')}</table></div>`:'<p class="mu">এই শ্রেণিতে এখনও কোনো শিক্ষার্থী যোগ হয়নি।</p>'}</div>`;
}
function admDelAsk(s){
  document.querySelectorAll('.cfo.adm2').forEach(x=>x.remove());
  const o=document.createElement('div');o.className='cfo noprint adm2';o.setAttribute('role','dialog');o.setAttribute('aria-modal','true');
  o.innerHTML=`<div class="cfb" style="max-width:420px;text-align:center"><div class="pop-hd"><span class="cfi">🗑️</span><h3>শিক্ষার্থী মুছবেন?</h3><button type="button" class="btn s xl-close" data-a="admDelNo">✖️ বন্ধ করুন</button></div><hr class="pop-hr"><p style="margin:6px 0"><b>${esc(s.name)}</b></p><p class="mu" style="margin:0">রোল: ${bn(esc(s.roll||''))} · শ্রেণি: ${esc(clsNameOf(s.classId))}${s.uid?' · ইউনিক আইডি: '+esc(s.uid):''}</p><p class="fail" style="margin:10px 0 0">মুছে ফেললে এই শিক্ষার্থীর সব তথ্য ও নম্বর আর ফিরে আসবে না।</p><div class="cfa" style="margin-top:14px"><button type="button" class="btn d" data-a="admDelYes" data-id="${esc(s.id)}">⚠️ হ্যাঁ, মুছুন</button><button type="button" class="btn s" data-a="admDelNo">✖️ বাতিল</button></div></div>`;
  document.body.appendChild(o);
  o.addEventListener('click',ev=>{if(ev.target===o)o.remove()});
}
function closeModal(){document.querySelectorAll('.cfo.adm,.cfo.xlm').forEach(x=>x.remove());openModalName='';}
document.addEventListener('click',ev=>{const x=ev.target.closest('.cfo .pop-x');if(!x)return;const o=x.closest('.cfo');const b=o&&o.querySelector('[data-cf="0"],#admCancel,#xlClose,#cmCancel,#optionalModalCancel');if(b&&b!==x)b.click();else if(!b)o.remove();});
function reopenModal(){if(openModalName==='adm')openAdmModal();else if(openModalName==='xlm')openXlModal();}
function admShowTab(n){
  const o=document.querySelector('.cfo.adm');if(!o)return;
  const p1=o.querySelector('#admP1'),p2=o.querySelector('#admP2');
  if(p1)p1.style.display=n===1?'':'none';if(p2)p2.style.display=n===2?'':'none';
  o.querySelectorAll('[data-admtab]').forEach(t=>t.classList.toggle('on',+t.dataset.admtab===n));
}
function admP1Check(){
  const sm=$('#smsg1');if(sm)sm.textContent='';
  const back=m=>{if(sm)sm.textContent=m;admShowTab(1);return m};
  if(!S.cls)return back('শ্রেণি বাছাই করুন।');
  const name=(($('#sn')||{}).value||'').trim(),roll=(($('#sr')||{}).value||'').trim(),sg=($('#sg')||{}).value||'',yr=($('#sy')||{}).value||'',gp=($('#sgp')||{}).value||'';
  if(!name)return back('শিক্ষার্থীর নাম দিতে হবে।');
  if(!roll)return back('রোল দিতে হবে।');
  if(!sg)return back('লিঙ্গ (বালক / বালিকা / অন্যান্য) বাছাই করতে হবে।');
  if(!yr)return back('ভর্তির বছর বাছাই করতে হবে।');
  if(!gp)return back('বিভাগ বাছাই করতে হবে। একাডেমিক → শ্রেণি ও বিভাগ থেকে বিভাগ যোগ করুন।');
  const c=curCls();if(!c)return back('শ্রেণি বাছাই করুন।');
  const ow=rollOwner(S.cls,roll,S.ae||undefined);if(ow)return back(rollMsg(roll,ow));
  return '';
}
function admTab(n){
  if(n===2&&admP1Check())return;
  admShowTab(n);
  const o=document.querySelector('.cfo.adm'),f=o&&o.querySelector(n===1?'#sn':'#sf');if(f)f.focus();
}
function openAdmModal(){
  const ed=S.ae?S.students.find(x=>x.id===S.ae):null;if(S.ae&&!ed)S.ae=null;
  const ec=ed&&S.classes.find(x=>x.id===ed.classId),c=ec||curCls()||S.classes[0];if(!c)return;if(S.cls!==c.id)S.cls=c.id;
  document.querySelectorAll('.cfo.adm').forEach(x=>x.remove());openModalName='adm';
  const o=document.createElement('div');
  o.className='cfo noprint adm';o.setAttribute('role','dialog');o.setAttribute('aria-modal','true');
  const sec=t=>`<div style="font-weight:700;font-size:16px;margin:12px 0 2px;padding-bottom:4px;border-bottom:1px solid var(--bd)">${t}</div>`;
  const cb=(id,t,on)=>`<label style="display:flex;align-items:center;gap:6px;margin:0;color:var(--tx);font-size:15px;cursor:pointer;white-space:nowrap"><input type="checkbox" id="${id}"${on?' checked':''} style="width:auto;margin:0"> ${t}</label>`;
  const V=k=>esc(ed&&ed[k]!=null?ed[k]:''),DK=ed&&ed.docs?ed.docs:{};
  o.innerHTML=`<div class="cfb" style="max-width:720px;max-height:92vh;overflow:auto;text-align:left"><div class="pop-hd"><span class="cfi" style="text-align:center">${ed?'✏️':'➕'}</span><h3>${ed?'শিক্ষার্থীর তথ্য আপডেট':'নতুন ভর্তি'}</h3><button type="button" class="btn xl-close" id="admCancel">✖️ বন্ধ করুন</button></div><hr class="pop-hr">
  <div class="admtabs"><span class="admtab on" data-admtab="1"><span class="num">1</span>শিক্ষার্থীর তথ্য</span><span class="admtab" data-admtab="2"><span class="num">2</span>অভিভাবকের তথ্য</span></div>
  <div id="admP1">
    <div class="row">${clsPickModal()}<div><label>বিভাগ *</label><select id="sgp">${customDivisionOptions(ed?(ed.grp||''):'',true,'— বিভাগ বাছুন —')}</select></div></div>
    <div class="row"><div><label>শিক্ষার্থীর নাম *</label><input id="sn" required autocomplete="off" value="${V('name')}"></div><div><label>রোল *</label><input id="sr" required inputmode="numeric" autocomplete="off" value="${V('roll')}"></div></div>
    <div class="row"><div>${genderField('sg',ed?(ed.gender||''):S.sg)}</div><div>${yearField('sy',ed?(ed.admYear||''):S.sy,1)}</div></div>
    <div class="row"><div><label>জন্ম তারিখ</label><input id="sb" type="date" max="${new Date().toISOString().slice(0,10)}" value="${V('dob')}"></div><div><label>জন্ম নিবন্ধন নম্বর</label><input id="sbn" inputmode="numeric" autocomplete="off" value="${V('birthRegNo')}"></div></div>
    <div id="smsg1" class="fail" style="min-height:22px;margin-top:6px"></div>
    <div class="cfa"><button type="button" class="btn" id="admNext">পরবর্তী →</button></div>
  </div>
  <div id="admP2" style="display:none">
    <div class="row"><div><label>পিতার নাম</label><input id="sf" value="${V('father')}"></div><div><label>মাতার নাম</label><input id="sm" value="${V('mother')}"></div></div>
    <div class="row"><div><label>অভিভাবকের নাম</label><input id="sgn" autocomplete="off" value="${V('guardian')}"></div><div><label>মোবাইল নম্বর</label><input id="sp" type="tel" inputmode="tel" value="${V('phone')}"></div></div>
    <label>ঠিকানা / গ্রামের নাম</label><input id="sa" value="${V('address')}">
    ${sec('প্রয়োজনীয় ডকুমেন্ট')}
    <div style="display:flex;flex-wrap:nowrap;gap:16px;margin-top:8px;overflow-x:auto">${cb('sdn','পিতা / মাতার NID',DK.nid)}${cb('sdp','পাসপোর্ট সাইজ ছবি',DK.photo)}${cb('sdb','জন্মনিবন্ধন সার্টিফিকেট',DK.birthCert)}</div>
    <div id="smsg" class="fail" style="min-height:22px;margin-top:6px"></div>
    <div class="cfa"><button type="button" class="btn s" id="admPrev">← পূর্ববর্তী</button>${ed?'<button type="button" class="btn" data-a="admSave">💾 আপডেট করুন</button>':'<button type="button" class="btn" data-a="addStu">➕ যোগ করুন</button>'}</div>
  </div>
  </div>`;
  document.body.appendChild(o);
  const close=()=>{o.remove();if(openModalName==='adm')openModalName='';S.ae=null;render()};
  o.addEventListener('click',ev=>{if(ev.target===o)close()});
  o.querySelector('#admCancel').addEventListener('click',close);
  o.querySelectorAll('[data-admtab]').forEach(t=>t.addEventListener('click',()=>admTab(+t.dataset.admtab)));
  o.querySelector('#admNext').addEventListener('click',()=>admTab(2));
  o.querySelector('#admPrev').addEventListener('click',()=>{admShowTab(1);const f=o.querySelector('#sn');if(f)f.focus()});
  admShowTab(1);
  const f=o.querySelector('#sn');if(f)f.focus();
}
function openXlModal(){
  const c=curCls()||S.classes[0];if(!c)return;if(S.cls!==c.id)S.cls=c.id;
  document.querySelectorAll('.cfo.xlm').forEach(x=>x.remove());openModalName='xlm';
  const o=document.createElement('div');
  o.className='cfo noprint xlm';o.setAttribute('role','dialog');o.setAttribute('aria-modal','true');
  o.innerHTML=`<div class="cfb" style="max-width:820px;max-height:92vh;overflow:auto;text-align:left"><div class="pop-hd"><span class="cfi" style="text-align:center">📥</span><h3>Excel থেকে শিক্ষার্থী যোগ</h3><button type="button" class="btn s xl-close" id="xlClose">✖️ বন্ধ করুন</button></div><hr class="pop-hr"><div class="row">${clsPickModal()}<div></div></div>${xlForm()}</div>`;
  document.body.appendChild(o);
  const close=()=>{o.remove();if(openModalName==='xlm')openModalName='';render()};
  o.addEventListener('click',ev=>{if(ev.target===o)close()});
  o.querySelector('#xlClose').addEventListener('click',close);
}
document.addEventListener('change',e=>{
  const t=e.target;if(!t||!t.classList||!t.classList.contains('admcl'))return;
  const v=t.value;if(!S.classes.some(c=>c.id===v))return;
  S.cls=v;S.sub='';S.stu='';S.rl='';S.lg='';S.es=null;xlData=null;
  const adm=document.querySelector('.cfo.adm'),xlm=document.querySelector('.cfo.xlm');
  if(adm){const sm=adm.querySelector('#smsg1');if(sm)sm.textContent='';return}
  if(xlm){const c=curCls(),n=xlm.querySelector('#xlNote'),p=xlm.querySelector('#xlpv');if(n&&c)n.innerHTML=`ফাইলের সব শিক্ষার্থী যোগ হবে <b>${esc(c.name)}</b> শ্রেণিতে। যে রোল এই শ্রেণিতে আগে থেকে আছে সেটি বাদ যাবে।`;if(p)p.innerHTML=xlPv();return}
  render();
});
document.addEventListener('change',async e=>{
  const t=e.target;if(!t||t.id!=='xlf'||!S.isAdmin)return;const f=t.files&&t.files[0];if(!f)return;const c=curCls();if(!c)return;
  try{
    let A;
    if(/\.csv$/i.test(f.name))A=xlCsv(new TextDecoder('utf-8').decode(await f.arrayBuffer()));
    else if(/\.xlsx$/i.test(f.name))A=await xlxRows(await f.arrayBuffer());
    else{xlData={cid:S.cls,err:'শুধু .xlsx বা .csv ফাইল দিন (পুরোনো .xls হলে Excel-এ "Save As → .xlsx" করুন)।'};xlRefresh();return}
    xlData=xlMap(A,c)}
  catch(err){xlData={cid:S.cls,err:'ফাইল পড়া যায়নি: '+(err&&err.message||'অজানা সমস্যা')}}
  t.value='';xlRefresh()});
const xlCrcT=(()=>{const t=[];for(let n=0;n<256;n++){let c=n;for(let k=0;k<8;k++)c=c&1?0xEDB88320^(c>>>1):c>>>1;t[n]=c>>>0}return t})();
const xlCrc=u=>{let c=-1;for(let i=0;i<u.length;i++)c=xlCrcT[(c^u[i])&255]^(c>>>8);return(c^-1)>>>0};
function xlBuild(H,R){
  const te=new TextEncoder(),X=s=>String(s==null?'':s).replace(/[\u0000-\u0008\u000b\u000c\u000e-\u001f]/g,'').replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');
  const cl=i=>String.fromCharCode(65+i);
  const row=(a,n,s)=>`<row r="${n}">${a.map((v,i)=>`<c r="${cl(i)}${n}" t="inlineStr"${s?' s="1"':''}><is><t xml:space="preserve">${X(v)}</t></is></c>`).join('')}</row>`;
  const sh='<?xml version="1.0" encoding="UTF-8" standalone="yes"?><worksheet xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main"><cols>'+H.map((h,i)=>`<col min="${i+1}" max="${i+1}" width="${i===0?9:i===5?14:22}" customWidth="1"/>`).join('')+'</cols><sheetData>'+row(H,1,true)+R.map((r,i)=>row(r,i+2)).join('')+'</sheetData></worksheet>';
  const F=[
    ['[Content_Types].xml','<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="xml" ContentType="application/xml"/><Override PartName="/xl/workbook.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.sheet.main+xml"/><Override PartName="/xl/worksheets/sheet1.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.worksheet+xml"/><Override PartName="/xl/styles.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.styles+xml"/></Types>'],
    ['_rels/.rels','<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="xl/workbook.xml"/></Relationships>'],
    ['xl/workbook.xml','<?xml version="1.0" encoding="UTF-8" standalone="yes"?><workbook xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main" xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships"><sheets><sheet name="শিক্ষার্থী" sheetId="1" r:id="rId1"/></sheets></workbook>'],
    ['xl/_rels/workbook.xml.rels','<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/worksheet" Target="worksheets/sheet1.xml"/><Relationship Id="rId2" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/styles" Target="styles.xml"/></Relationships>'],
    ['xl/styles.xml','<?xml version="1.0" encoding="UTF-8" standalone="yes"?><styleSheet xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main"><fonts count="2"><font><sz val="11"/><name val="Calibri"/></font><font><b/><sz val="11"/><name val="Calibri"/></font></fonts><fills count="2"><fill><patternFill patternType="none"/></fill><fill><patternFill patternType="gray125"/></fill></fills><borders count="1"><border><left/><right/><top/><bottom/><diagonal/></border></borders><cellStyleXfs count="1"><xf numFmtId="0" fontId="0" fillId="0" borderId="0"/></cellStyleXfs><cellXfs count="2"><xf numFmtId="0" fontId="0" fillId="0" borderId="0" xfId="0"/><xf numFmtId="0" fontId="1" fillId="0" borderId="0" xfId="0" applyFont="1"/></cellXfs><cellStyles count="1"><cellStyle name="Normal" xfId="0" builtinId="0"/></cellStyles></styleSheet>'],
    ['xl/worksheets/sheet1.xml',sh]
  ].map(([n,t])=>({n,d:te.encode(t)}));
  const parts=[],cd=[];let off=0;
  for(const f of F){
    const nm=te.encode(f.n),crc=xlCrc(f.d),L=f.d.length,h=new DataView(new ArrayBuffer(30)),c=new DataView(new ArrayBuffer(46));
    h.setUint32(0,0x04034b50,true);h.setUint16(4,20,true);h.setUint16(6,0x0800,true);h.setUint16(12,0x21,true);h.setUint32(14,crc,true);h.setUint32(18,L,true);h.setUint32(22,L,true);h.setUint16(26,nm.length,true);
    c.setUint32(0,0x02014b50,true);c.setUint16(4,20,true);c.setUint16(6,20,true);c.setUint16(8,0x0800,true);c.setUint16(14,0x21,true);c.setUint32(16,crc,true);c.setUint32(20,L,true);c.setUint32(24,L,true);c.setUint16(28,nm.length,true);c.setUint32(42,off,true);
    parts.push(new Uint8Array(h.buffer),nm,f.d);cd.push(new Uint8Array(c.buffer),nm);off+=30+nm.length+L}
  let cs=0;cd.forEach(x=>cs+=x.length);
  const e=new DataView(new ArrayBuffer(22));e.setUint32(0,0x06054b50,true);e.setUint16(8,F.length,true);e.setUint16(10,F.length,true);e.setUint32(12,cs,true);e.setUint32(16,off,true);
  return new Blob([...parts,...cd,new Uint8Array(e.buffer)],{type:'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet'})}
async function xlSave(blob,name){
  let dl=null;try{dl=await claude.use('downloads')}catch(e){}
  if(dl){try{await dl.save({filename:name,data:blob});return}catch(e){}}
  const u=URL.createObjectURL(blob),an=document.createElement('a');an.href=u;an.download=name;document.body.appendChild(an);an.click();setTimeout(()=>{an.remove();URL.revokeObjectURL(u)},4000)}
const admYearOf=s=>en(String(s.admYear||'')).trim();
function admYears(){
  const ys=[...new Set(S.students.map(admYearOf).filter(Boolean))].sort((a,b)=>Number(b)-Number(a));
  return ys.length?ys:[String(new Date().getFullYear())];
}
function classStatCard(){
  const upob=s=>!!s.upobritti;
  const divCodes=extra=>{const m=new Map();S.divisions.forEach(d=>{const code=({বিজ্ঞান:'sci',মানবিক:'hum','ব্যবসায় শিক্ষা':'bus'})[d.name]||d.id;m.set(code,d.name)});if(!m.size)Object.keys(DIVN).forEach(k=>m.set(k,DIVN[k]));(extra||[]).forEach(code=>{if(!m.has(code))m.set(code,divisionName(code)||divLabel(code)||code)});return[...m].sort((a,b)=>((DIVO[a[0]]??9)-(DIVO[b[0]]??9))||String(a[1]).localeCompare(String(b[1]),'bn'))};
  const cnt=(L,f)=>bn(f?L.filter(f).length:L.length);
  const cells=L=>`<td>${cnt(L,s=>s.gender==='boy')}</td><td>${cnt(L,s=>s.gender==='girl')}</td><td>${cnt(L)}</td><td>${cnt(L,s=>s.gender==='boy'&&upob(s))}</td><td>${cnt(L,s=>s.gender==='girl'&&upob(s))}</td><td>${cnt(L,upob)}</td>`;
  const baseName=c=>String(c.base||c.name||'').replace(/\s*[\(（][^()（）]*[\)）]\s*$/,'').trim();
  const groups=[],gmap=new Map();
  S.classes.forEach(c=>{
    const nm=baseName(c),n=clsNum(nm),k=n?String(n):String(clsKey(nm,''));
    let g=gmap.get(k);if(!g){g={name:nm,classes:[]};gmap.set(k,g);groups.push(g)}
    g.classes.push(c);
  });
  const rows=[];
  groups.forEach(g=>{
    const ids=new Set(g.classes.map(c=>c.id));
    const cs=S.students.filter(s=>ids.has(s.classId));
    const sdiv=s=>{const c=g.classes.find(x=>x.id===s.classId);return s.grp||(c&&c.div)||''};
    const sel=[...new Set([...g.classes.flatMap(c=>[...(c.subjects||[]).map(sb=>sb.grp),c.div]),...cs.map(sdiv)].filter(Boolean))];
    if(sel.length){
      const list=divCodes(sel).filter(([code])=>sel.includes(code));
      list.forEach(([code,label],i)=>rows.push(`<tr>${i===0?`<td class="l"${list.length>1?` rowspan="${list.length}"`:''}>${esc(g.name)}</td>`:''}<td class="l">${esc(label||'—')}</td>${cells(cs.filter(s=>sdiv(s)===code))}</tr>`));
    }else rows.push(`<tr><td class="l">${esc(g.name)}</td><td class="l">—</td>${cells(cs)}</tr>`);
  });
  rows.push(`<tr class="total"><td class="l" colspan="2">মোট</td>${cells(S.students)}</tr>`);
  return`<div class="card" style="margin-top:24px"><h2>📊 শ্রেণিভিত্তিক শিক্ষার্থী পরিসংখ্যান</h2><div class="tw"><table class="cls-stat"><tr><th rowspan="2">শ্রেণি</th><th rowspan="2">বিভাগ</th><th colspan="3">বর্তমান অধ্যয়নরত</th><th colspan="3">উপবৃত্তি</th></tr><tr><th>ছাত্র</th><th>ছাত্রী</th><th>মোট</th><th>ছাত্র</th><th>ছাত্রী</th><th>মোট</th></tr>${rows.join('')}</table></div></div>`;
}
function admStats(){
  const yrs=admYears().slice(0,5);
  const rows=yrs.map(y=>{const L=S.students.filter(s=>admYearOf(s)===y);return{y,n:L.length,b:L.filter(s=>s.gender==='boy').length,g:L.filter(s=>s.gender==='girl').length}});
  const max=Math.max(1,...rows.map(r=>r.n)),bh=v=>Math.round(v/max*130)+(v?6:0);
  const bar=rows.slice().reverse().map(r=>`<div title="মোট ${bn(r.n)} · ছাত্র ${bn(r.b)} · ছাত্রী ${bn(r.g)}" style="flex:1;min-width:56px;display:flex;flex-direction:column;align-items:center;gap:4px;padding:6px 4px;border-radius:8px;background:var(--sf,#f8fafc)"><div style="display:flex;align-items:flex-end;gap:4px;height:140px"><div style="width:18px;height:${bh(r.n)}px;background:#3b82f6;border-radius:4px 4px 0 0"></div><div style="width:18px;height:${bh(r.b)}px;background:#22c55e;border-radius:4px 4px 0 0"></div><div style="width:18px;height:${bh(r.g)}px;background:#ec4899;border-radius:4px 4px 0 0"></div></div><div style="font-size:13px;font-weight:700">${bn(r.y)}</div></div>`).join('');
  return`<div><div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:8px;margin-bottom:8px"><h2 style="margin:0">📊 ভর্তি পরিসংখ্যান (শেষ ৫ বছর)</h2><div class="mu" style="font-size:12px;display:flex;gap:8px;flex-wrap:wrap"><span><span style="display:inline-block;width:10px;height:10px;background:#3b82f6;border-radius:2px"></span> মোট</span><span><span style="display:inline-block;width:10px;height:10px;background:#22c55e;border-radius:2px"></span> ছাত্র</span><span><span style="display:inline-block;width:10px;height:10px;background:#ec4899;border-radius:2px"></span> ছাত্রী</span></div></div><div style="border:1px solid var(--bd);border-radius:10px;padding:10px 8px"><div style="display:flex;align-items:flex-end;gap:4px">${bar}</div></div></div>`;
}
function admBrief(){
  const yrs=admYears(),selYr=yrs.includes(String(S.statYr||''))?String(S.statYr):yrs[0];
  const L=S.students.filter(s=>admYearOf(s)===selYr),b=L.filter(s=>s.gender==='boy').length,g=L.filter(s=>s.gender==='girl').length;
  return`<div class="card"><div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:8px"><div style="display:flex;flex-wrap:wrap;align-items:center;gap:8px"><h2 style="margin:0">📊 ভর্তি পরিসংখ্যান</h2><div style="font-size:13px;white-space:nowrap;border:1px solid var(--bd);border-radius:8px;padding:6px 10px;background:var(--sf,#f8fafc)">মোট শিক্ষার্থী: <b>${bn(L.length)}</b> · ছাত্র: <b>${bn(b)}</b> · ছাত্রী: <b>${bn(g)}</b></div></div><select data-sel="statYr" style="max-width:150px;margin:0">${yrs.map(y=>`<option value="${y}"${String(y)===selYr?' selected':''}>${bn(y)}</option>`).join('')}</select></div><div style="display:flex;flex-wrap:wrap;gap:8px;margin-top:10px"><button class="btn" data-a="openAdm">➕ নতুন শিক্ষার্থী</button><button class="btn s" data-a="openXl">📥 Excel থেকে শিক্ষার্থী যোগ</button></div></div>`;
}
V.students=function(){
  if(!S.classes.length)return empty('আগে "শ্রেণি ও বিষয়" ট্যাবে শ্রেণি যোগ করুন।');
  return`${admBrief()}<div class="card">${recentStu()}</div>`;
};
V.list=function(){
  const T=[{id:'enrollment',ic:'📝',t:'ভর্তি ও নিবন্ধন',s:'নতুন শিক্ষার্থীর ভর্তি ও নিবন্ধন'},{id:'list',ic:'📋',t:'শিক্ষার্থী প্রোফাইল ও তালিকা',s:'সব শিক্ষার্থীর তালিকা, খোঁজা ও আপডেট'},{id:'attendance',ic:'✅',t:'শিক্ষার্থী উপস্থিতি',s:'দৈনিক শিক্ষার্থী উপস্থিতি'},{id:'promo',ic:'⬆️',t:'শ্রেণি উন্নীতকরণ',s:'শিক্ষার্থীকে পরের শ্রেণিতে নেওয়া'},{id:'alumni',ic:'🎓',t:'অ্যালামনাই',s:'পাস করা শিক্ষার্থীর তালিকা'},{id:'upobritti',ic:'🎁',t:'উপবৃত্তিপ্রাপ্ত',s:'উপবৃত্তি পাওয়া শিক্ষার্থীর তালিকা'},{id:'onanno',ic:'📌',t:'অন্যান্য',s:'অন্যান্য শিক্ষার্থী কার্যক্রম'}];
  if(!S.isAdmin&&(S.studentTab==='enrollment'||S.studentTab==='promo'))S.studentTab='';
  const avail=T.filter(t=>S.isAdmin||(t.id!=='enrollment'&&t.id!=='promo'));
  const cur=avail.find(t=>t.id===S.studentTab);
  const cards=`<div class="card fp-list-page"><div class="fp-list-hd"><h2>🧑‍🤝‍🧑 শিক্ষার্থী ব্যবস্থাপনা</h2><p class="mu">শিক্ষার্থীর ভর্তি, তালিকা, উপস্থিতি ও অন্যান্য কাজ পরিচালনা করুন।</p></div><div class="fp-scroll"><div class="fp-cards" role="tablist">${avail.map(t=>`<button type="button" class="fp-card${cur&&cur.id===t.id?' active':''}" data-student-tab="${t.id}"><span class="fp-icon">${t.ic}</span><b class="fp-title">${t.t}${t.id==='promo'&&promoDue()?' 🔔':''}</b><span class="fp-sub">${t.s}</span></button>`).join('')}</div></div></div>`;
  if(!cur)return cards;
  const pg=body=>`<div class="card fp-page stu-page"><div class="extra-hd noprint"><h2>${cur.ic} ${cur.t}</h2><button type="button" class="btn s" data-a="stuBack">⬅️ পিছনে</button></div><div class="fp-scroll"><div class="fp-body">${body}</div></div></div>`;
  if(cur.id==='enrollment')return pg(V.students());
  if(cur.id==='promo')return pg(V.promo());
  if(cur.id==='attendance')return pg(attView());
  if(cur.id==='alumni')return pg(alumniView());
  if(cur.id==='upobritti')return pg(upobView());
  if(cur.id==='onanno')return pg(`<div class="card"><h2>📌 অন্যান্য</h2><p class="mu">অন্যান্য এখনো যোগ করা হয়নি।</p></div>`);
  const c=curCls();if(!c)return pg(empty('আগে শ্রেণি যোগ করুন।'));
  const lg=listGrp(c),all=listStu(c),rl=all.find(s=>s.id===S.rl)?S.rl:'',L=rl?all.filter(s=>s.id===rl):all;
  const sg=L.filter(s=>s.gender==='boy').length,gg=L.filter(s=>s.gender==='girl').length;
  const sc=(ic,lb,n,cl)=>`<div class="stu-stat" style="--sc:${cl}"><span class="ic">${ic}</span><div class="tx"><div class="lb">${lb}</div><div class="vl">${bn(n)}</div></div></div>`;
  return pg(editCard()+`<div class="card noprint" style="display:flex;flex-wrap:wrap;align-items:stretch;gap:8px">${sc('🎓','মোট শিক্ষার্থী',L.length,'#2563eb')}${sc('👦','ছাত্র',sg,'#16a34a')}${sc('👧','ছাত্রী',gg,'#db2777')}</div><div class="card"><h2 style="margin:10px 0 4px">📋 শিক্ষার্থী খুঁজুন ও ফিল্টার</h2><div class="row"><div>${clsSel()}</div><div><label>বিভাগ</label><select data-sel="lg">${customDivisionOptions(lg,true,'সব বিভাগ')}</select></div><div><label>রোল</label><select data-sel="rl"><option value="">সব রোল</option>${all.map(s=>`<option value="${esc(s.id)}"${s.id===rl?' selected':''}>${bn(esc(s.roll))} - ${esc(s.name)}${esc(grpTxt(s,c))}</option>`).join('')}</select></div></div><div style="margin-top:16px;border-top:1.5px solid var(--bd)"></div></div>
  <div class="card"><div class="noprint" style="display:flex;flex-wrap:wrap;justify-content:flex-end;align-items:center;gap:8px;margin-bottom:8px">${S.isAdmin?`<div style="display:flex;flex-wrap:wrap;align-items:center;gap:8px;margin-right:auto;text-align:left"><span class="dlbar" style="display:inline-flex;flex-wrap:wrap;align-items:center;gap:8px">${delBarInner(L.filter(s=>S.dsel[s.id]).length)}</span><span class="mu" style="font-size:13px">শেষ কলামের টিক দিয়ে বাছুন; সবাইকে মুছতে হেডারের "সব মুছুন" টিক দিন।</span></div>`:''}<button class="btn" style="margin:0" data-a="resPdf" data-k="list">📄 PDF সেভ করুন</button><button class="btn" style="margin:0" data-a="xlsList">📊 Excel সেভ করুন</button></div>${listHead(lg?{name:c.name+' — '+(divisionName(lg)||DIVN[lg]||lg)+' বিভাগ'}:c,clsStuAll().filter(s=>!lg||s.grp===lg).length,genLine(all,true))}<div class="tw"><table><tr><th>ইউনিক আইডি</th><th class="l">শিক্ষার্থীর নাম</th><th>শ্রেণি</th><th>রোল</th><th>বিভাগ</th><th>প্রোফাইল</th><th class="l">ঠিকানা / গ্রাম</th><th>মোবাইল নম্বর</th><th>ব্যবস্থা</th>${S.isAdmin?`<th class="noprint" title="সব শিক্ষার্থী মুছার জন্য বাছুন"><label style="cursor:pointer;white-space:nowrap;font-weight:600;display:inline-flex;align-items:center;gap:4px"><input type="checkbox" class="dlall"${L.length&&L.every(s=>S.dsel[s.id])?' checked':''}> সব মুছুন</label></th>`:''}</tr>${L.map(s=>`<tr><td><b>${esc(s.uid||'—')}</b></td><td class="l">${esc(s.name)}</td><td>${esc(clsNameOf(s.classId))}</td><td>${bn(esc(s.roll||''))}</td><td>${s.grp?esc(divisionName(s.grp)||DIVN[s.grp]||s.grp):'—'}</td><td><button type="button" class="btn s t" style="margin:0" data-a="stuView" data-id="${esc(s.id)}" title="শিক্ষার্থীর সব তথ্য দেখুন">👁️</button></td><td class="l">${esc(s.address)}</td><td>${bn(esc(s.phone))}</td><td style="white-space:nowrap"><button type="button" class="btn s t" style="margin:0 4px 0 0" data-a="admEdit" data-id="${esc(s.id)}">✏️ আপডেট</button><button type="button" class="btn d" style="margin:0" data-a="admDel" data-id="${esc(s.id)}">🗑️ মুছুন</button></td>${S.isAdmin?`<td class="noprint"><input type="checkbox" class="dlk" data-id="${esc(s.id)}"${S.dsel[s.id]?' checked':''}></td>`:''}</tr>`).join('')}</table></div>${L.length?'':'<p class="mu">কোনো শিক্ষার্থী নেই।</p>'}</div>`);
};
function editCard(){
  const st=S.students.find(s=>s.id===S.es);if(!st)return'';
  const f=(id,l,v,x)=>`<div><label>${l}</label><input id="${id}" value="${esc(v)}" ${x||''}></div>`;
  return`<div class="card edc"><h2>শিক্ষার্থীর তথ্য আপডেট</h2><div class="row">${f('en','শিক্ষার্থীর নাম',st.name)}${f('er','রোল',st.roll,'inputmode="numeric"')}</div><div id="egrp">${grpFields('e',S.classes.find(c=>c.id===st.classId),st)}</div><div class="row"><div>${genderField('eg',st.gender||'')}</div><div>${yearField('ey',st.admYear||'')}</div></div><div class="row">${f('ef','পিতার নাম',st.father)}${f('em','মাতার নাম',st.mother)}</div><div class="row">${f('ep','অভিভাবকের মোবাইল নম্বর',st.phone,'type="tel"')}<div><label>জন্ম তারিখ</label><input id="eb" type="date" value="${esc(st.dob||'')}" max="${new Date().toISOString().slice(0,10)}"></div></div><div class="row">${f('ea','ঠিকানা / গ্রামের নাম',st.address)}</div><label>শ্রেণি (বদলালে পুরোনো শ্রেণির নম্বর মুছে যাবে)</label><select id="ec">${S.classes.map(c=>`<option value="${esc(c.id)}"${c.id===st.classId?' selected':''}>${esc(c.name)}</option>`).join('')}</select><div id="emsg" class="fail" style="min-height:22px;margin-top:6px"></div><button class="btn" data-a="saveStu">💾 সংরক্ষণ</button> <button class="btn s" data-a="cancelStu">✖️ বাতিল</button></div>`;
}
// পুরোনো ৪র্থ বিষয়ের নামে নতুন শ্রেণিতে বিষয় থাকলে সেটি আগে থেকে বাছা থাকবে
function po4(s,toC,g){const from=S.classes.find(c=>c.id===s.classId),o=from&&s.opt4&&from.subjects.find(x=>x.id===s.opt4);const n=o&&optList(toC,g).find(x=>subKey(x.name)===subKey(o.name));return n?n.id:''}
const po4Opts=(toC,g,v)=>'<option value="">— বাছুন —</option>'+(g?optPick(toC,g):[]).map(sb=>`<option value="${esc(sb.id)}"${sb.id===optCanon(toC,g,v)?' selected':''}>${esc(optName(toC,g,sb))}</option>`).join('');
document.addEventListener('change',async e=>{const t=e.target;if(!t.classList||!(t.classList.contains('exk')||t.classList.contains('exall'))||!S.isAdmin)return;
  const ids=t.classList.contains('exall')?[...document.querySelectorAll('.exk')].map(x=>x.dataset.id):[t.dataset.id];
  try{for(const id of ids){const st=S.students.find(s=>s.id===id);if(!st)continue;const rest=Object.assign({},st);delete rest.id;rest.ex=t.checked;await S.db.doc('students/'+id).set(rest)}}catch(err){alert('সংরক্ষণ হয়নি: '+(err&&err.message||'অনুমতি নেই'));render()}});
document.addEventListener('change',e=>{const t=e.target;if(!t.classList.contains('pg'))return;const id=t.dataset.id,st=S.students.find(s=>s.id===id),toC=S.classes.find(c=>c.id===$('select[data-sel="pto"]').value),o=document.querySelector('.po[data-id="'+id+'"]');if(st&&toC&&o)o.innerHTML=po4Opts(toC,t.value,po4(st,toC,t.value))});
function promoRenum(){const to=($('select[data-sel="pto"]')||{}).value,used=new Set(S.students.filter(s=>s.classId===to).map(s=>rollKey(s.roll)));let n=0;document.querySelectorAll('.pk').forEach(k=>{const r=document.querySelector('.prr[data-id="'+k.dataset.id+'"]');if(!r)return;if(k.checked){r.value=++n}else r.value=r.dataset.old||''})}
document.addEventListener('change',e=>{if(e.target.classList&&e.target.classList.contains('pk'))promoRenum()});
V.promo=function(){
  if(S.classes.length<2)return empty('উন্নীত করতে অন্তত দুটি শ্রেণি দরকার। আগে "শ্রেণি ও বিষয়" ট্যাবে শ্রেণি যোগ করুন।');
  const from=S.classes.find(c=>c.id===S.pf)?S.pf:S.cls,tos=S.classes.filter(c=>c.id!==from),to=tos.find(c=>c.id===S.pto)?S.pto:tos[0].id;
  const fcl=S.classes.find(c=>c.id===from),usedT=new Set(S.students.filter(s=>s.classId===to).map(s=>rollKey(s.roll)));
  const gkf=x=>isG(fcl)?({sci:1,hum:2}[x.s.grp]||3):0,LX=S.students.filter(s=>s.classId===from).map(s=>({s,r:calc(s,fcl)}));
  LX.sort((a,b)=>(b.r.total-a.r.total)||byRoll(a.s,b.s));
  const L=LX.map(x=>x.s),posOf=new Map();LX.forEach((x,i)=>{if(x.r.total>0)posOf.set(x.s.id,i+1)});
  const ord=n=>({1:'১ম',2:'২য়',3:'৩য়',4:'৪র্থ',6:'৬ষ্ঠ'}[n]||bn(n)+(n<=10?'ম':'তম'));
  let nr=0;const nrNext=()=>++nr;
  const toC=S.classes.find(c=>c.id===to),tg=isG(toC);
  const opt=(arr,v)=>arr.map(c=>`<option value="${esc(c.id)}"${c.id===v?' selected':''}>${esc(c.name)}</option>`).join('');
  return`<div class="card"><p style="color:var(--bad);font-weight:600;margin:0 0 8px;padding:10px 12px;border:1.5px solid var(--bad);border-radius:10px">নিয়ম: সবচেয়ে উঁচু শ্রেণি আগে উন্নীত করুন (যেমন ১২শ → আলামনাইতে যোগ করুন, তারপর ১১শ → ১২শ, তারপর ১০ম → আলামনাইতে যোগ করুন, তারপর ১০ম → ১১শ, তারপর ৯ম → ১০ম, তারপর ৮ম → ৯ম, তারপর ৭ম → ৮ম, তারপর ৬ষ্ঠ → ৭ম, তারপর ৫ম → ৬ষ্ঠ, তারপর ৪র্থ → ৫ম, তারপর ৩য় → ৪র্থ, তারপর ২য় → ৩য়, সবশেষে ১ম → ২য়)। ৯ম–১২শ-এ উন্নীত করার সময় প্রতিটি শিক্ষার্থীর বিভাগ ও ৪র্থ বিষয় বাছতে হবে।</p><div class="row"><div><label>পুরাতন শ্রেণি</label><select data-sel="pf">${opt(S.classes,from)}</select></div><div><label>নতুন শ্রেণি</label><select data-sel="pto">${opt(tos,to)}</select></div></div>
  <p class="mu">যাদের উন্নীত করবেন তাদের টিক রাখুন; যারা একই শ্রেণিতে থাকবে তাদের টিক তুলে দিন। নতুন রোল এখানেই দেওয়া যাবে। উপস্থিত ও অনুপস্থিত সব শিক্ষার্থী তালিকায় আছে; মোট নম্বর অনুযায়ী নতুন রোল বসানো আছে — সবচেয়ে বেশি নম্বর যার তার রোল ১, তারপর ২, ৩… (পাস/ফেল ধরা হয়নি; নম্বর না থাকলে শেষে) — চাইলে বদলাতে পারবেন। উন্নীত হলে তাদের পুরোনো শ্রেণির নম্বর মুছে যায়, তাই আগে ফলাফল প্রিন্ট করে রাখুন।</p>
  ${L.length?`<div class="noprint" style="margin:0 0 8px"><button class="btn s" data-a="promoRenum" style="margin:0">🔢 মোট নম্বর অনুযায়ী নতুন রোল ১, ২, ৩… আবার সাজান</button></div><div class="tw"><table><tr><th>উন্নীত</th><th>বর্তমান রোল নং</th><th class="l">শিক্ষার্থীর নাম</th><th>মেধা স্থান</th><th>মোট নম্বর</th><th>ফলাফল</th>${tg?'<th>বিভাগ *</th><th>৪র্থ বিষয় (বোনাস GPA) *</th>':''}<th>নতুন রোল নং</th></tr>${L.map(s=>`<tr><td><input type="checkbox" class="pk" data-id="${esc(s.id)}" style="width:auto" checked></td><td>${bn(esc(s.roll))}</td><td class="l">${esc(s.name)}${s.ex?'':' <span class="mu" style="font-size:12px">(অনুপস্থিত)</span>'}</td>${(r=>`<td>${posOf.has(s.id)?ord(posOf.get(s.id)):'—'}</td><td>${bn(r.total)}</td><td class="${r.fail?'fail':''}">${r.fail?'অনুত্তীর্ণ':'উত্তীর্ণ'}</td>`)(calc(s,S.classes.find(c=>c.id===from)))}${tg?`<td><select class="pg pr" data-id="${esc(s.id)}" style="min-width:110px">${divOpts(s.grp||'','— বাছুন —')}</select></td><td><select class="po pr" data-id="${esc(s.id)}" style="min-width:150px">${po4Opts(toC,s.grp||'',po4(s,toC,s.grp||''))}</select></td>`:''}<td><input class="pr prr" data-id="${esc(s.id)}" inputmode="numeric" value="${nrNext()}" data-old="${esc(s.roll)}"></td></tr>`).join('')}</table></div><button class="btn" data-a="promote">⬆️ টিক দেওয়া শিক্ষার্থীদের উন্নীত করুন</button>`:'<p class="mu">এই শ্রেণিতে কোনো শিক্ষার্থী নেই।</p>'}
  <button class="btn d" data-a="clearMarks" style="margin-top:10px">🗑️ পুরাতন শ্রেণির সব নম্বর মুছুন (নতুন বছরের জন্য)</button></div>`;
};
const meUser=()=>S.users.find(u=>u.id===S.meId);
const sjList=v=>String(v||'').split(/[,،;\n]/).map(x=>x.trim()).filter(Boolean);
function clsNum(name){const s=en(String(name));const m=s.match(/\d+/);if(m){const n=+m[0];if(n>=1&&n<=12)return n}
  const W=[['প্রথম',1],['দ্বিতীয়',2],['তৃতীয়',3],['চতুর্থ',4],['পঞ্চম',5],['ষষ্ঠ',6],['সপ্তম',7],['অষ্টম',8],['নবম',9],['দশম',10],['একাদশ',11],['দ্বাদশ',12]];
  for(const w of W)if(s.includes(w[0]))return w[1];return 0}
const assignOf=u=>{if(Array.isArray(u.assign))return u.assign;const cl=(u.cls||[]).filter(Boolean);return sjList(u.subjects).flatMap(n=>(cl.length?cl:['*']).map(c=>({c:String(c),s:n})))};
const DIVN={sci:'বিজ্ঞান',hum:'মানবিক',bus:'ব্যবসায় শিক্ষা'},DIVO={'':0,sci:1,hum:2,bus:3};
const divOpts=(v,all)=>`<option value=""${!v?' selected':''}>${all}</option><option value="sci"${v==='sci'?' selected':''}>বিজ্ঞান</option><option value="hum"${v==='hum'?' selected':''}>মানবিক</option><option value="bus"${v==='bus'?' selected':''}>ব্যবসায় শিক্ষা</option>`;
const customDivisionOptions=(selected='',includeAll=true,allLabel='বিভাগ নেই')=>{
  const values=new Map();
  S.divisions.forEach(d=>{
    const code=({বিজ্ঞান:'sci',মানবিক:'hum','ব্যবসায় শিক্ষা':'bus'})[d.name]||d.id;
    values.set(code,d.name);
  });
  return(includeAll?`<option value=""${!selected?' selected':''}>${allLabel}</option>`:'')+[...values].map(([value,label])=>`<option value="${esc(value)}"${selected===value?' selected':''}>${esc(label)}</option>`).join('');
};
const divisionName=code=>DIVN[code]||S.divisions.find(d=>{
  const normalized=({বিজ্ঞান:'sci',মানবিক:'hum','ব্যবসায় শিক্ষা':'bus'})[d.name]||d.id;
  return normalized===code;
})?.name||'';
const divLabel=code=>{if(!code)return '';const n=DIVN[code]||divisionName(code);if(n)return n;return /[^\x00-\x7F]/.test(code)?code:'সাধারণ'};
const clsTag=c=>(clsNum(c.name)||'x')+(c.div?'-'+c.div:'');
const normDiv=c=>{c.base=c.name;c.div=DIVN[c.div]?c.div:'';if(c.div)c.name=c.base+' ('+DIVN[c.div]+')';return c};
function rtKeys(rows){const m=new Map();rows.forEach(r=>{const n=+r.cls;if(!(n>=1&&n<=12))return;if(!m.has(n))m.set(n,new Set());if(r.div)m.get(n).add(r.div)});const out=[];[...m.keys()].sort((a,b)=>a-b).forEach(n=>{const ds=[...m.get(n)].sort((x,y)=>DIVO[x]-DIVO[y]);if(!ds.length)out.push({n,d:''});else ds.forEach(d=>out.push({n,d}))});return out}
const rtHit=(r,k)=>+r.cls===k.n&&(!r.div||r.div===k.d);
const rtLab=k=>CLS12[k.n-1]+(k.d?' ('+DIVN[k.d]+')':'');
const clsMatch=(a,c)=>(a.c==='*'||a.c===String(clsNum(c.name)))&&(!a.d||!c.div||a.d===c.div);
const clsOk=(m,c)=>assignOf(m).some(a=>clsMatch(a,c));
const pairOk=(m,c,sb)=>{const k=subKey(sb.name);return assignOf(m).some(a=>clsMatch(a,c)&&subKey(a.s)===k&&(!a.d||!sb.grp||a.d===sb.grp))};
const SUBAL={bangla:'বাংলা',bengali:'বাংলা',english:'ইংরেজি',math:'গণিত',maths:'গণিত',mathematics:'গণিত',arabic:'আরবি',arabi:'আরবি',science:'বিজ্ঞান',islam:'ইসলাম',ict:'আইসিটি'};
const subKey=s=>{let v=String(s||'').trim().toLowerCase().replace(/[\s.\-_]+/g,' ').trim();if(SUBAL[v])v=SUBAL[v];return v.replace(/\s+/g,'').replace(/ী/g,'ি').replace(/ূ/g,'ু').replace(/ণ/g,'ন').replace(/[শষ]/g,'স').replace(/য়/g,'য়')};
const assignRows=u=>{const map=new Map();assignOf(u).forEach(a=>{const k=subKey(a.s);if(!map.has(k))map.set(k,{n:a.s,cs:new Map()});map.get(k).cs.set(a.c+'|'+(a.d||''),a)});return[...map.values()].map(r=>({n:r.n,cs:[...r.cs.values()].sort((x,y)=>((x.c==='*'?0:+x.c)-(y.c==='*'?0:+y.c))||(DIVO[x.d||'']-DIVO[y.d||''])).map(x=>(x.c==='*'?'সব শ্রেণি':CLS12[+x.c-1])+(x.d?' ('+DIVN[x.d]+')':'')).join(', ')}))};
const assignTxt=u=>assignRows(u).map(r=>r.n+' ('+r.cs+')').join('; ')||'—';
let DLN=0;
let CURX='';
const subOpts=(c,d,cur,keep)=>{const tk=new Set();try{people().forEach(p=>{if(p.u.id===CURX)return;assignOf(p.u).forEach(a=>{const ac=String(a.c),nn=String(c);if((ac==='*'||nn==='*'||ac===nn)&&(!a.d||!d||a.d===d))tk.add(subKey(a.s))})})}catch(_){}const n=c==='*'?0:+c;const seen=new Set(),o=[];(S.classes||[]).forEach(k=>{if(n&&clsNum(k.base)!==n)return;if(n>=9&&d&&k.div&&k.div!==d)return;(k.subjects||[]).forEach(s=>{const nm=String(s.name||'').trim();if(nm&&!seen.has(subKey(nm))&&(!tk.has(subKey(nm))||subKey(nm)===subKey(cur||''))){seen.add(subKey(nm));o.push(nm)}})});cur=String(cur||'');const hit=o.find(x=>subKey(x)===subKey(cur));if(cur&&!hit&&keep)o.unshift(cur);return '<option value="">বিষয় বাছাই করুন</option>'+o.map(x=>`<option value="${esc(x)}"${cur&&(x===cur||subKey(x)===subKey(cur))?' selected':''}>${esc(x)}</option>`).join('')};
const refDl=r=>{CURX=r.closest('#starows')?'':(S.es||S.eu||'');const sl=r.querySelector('select.as');if(sl)sl.innerHTML=subOpts(r.querySelector('.ac').value,(r.querySelector('.ad')||{}).value||'',sl.value,false)};
document.addEventListener('change',e=>{const t=e.target;if(t.classList&&(t.classList.contains('ac')||t.classList.contains('ad'))){const r=t.closest('.arow');if(r)refDl(r)}});
const arow=(c,s,d,dlid='dl'+(++DLN))=>`<div class="row arow" style="align-items:flex-end"><div><label>শ্রেণি</label><select class="ac"><option value=""${String(c)===''?' selected':''} disabled>শ্রেণি বাছাই করুন</option><option value="*"${String(c)==='*'?' selected':''}>সব শ্রেণি</option>${CLS12.map((n,i)=>`<option value="${i+1}"${String(c)===String(i+1)?' selected':''}>${n}</option>`).join('')}</select></div><div class="adw" style="display:${+c>=9?'':'none'}"><label>বিভাগ</label><select class="ad">${divOpts(d||'','সব বিভাগ')}</select></div><div style="flex:2"><label>বিষয়</label><select class="as">${subOpts(c,d,s,true)}</select></div><div style="flex:0 0 auto;min-width:0"><button type="button" class="btn d" data-a="delArow" title="এই সারি মুছুন" aria-label="এই সারি মুছুন">🗑️ মুছুন</button></div></div>`;
document.addEventListener('change',e=>{const t=e.target;if(!t.classList.contains('ac'))return;const r=t.closest('.arow'),g=+t.value>=9;r.querySelector('.adw').style.display=g?'':'none';if(!g)r.querySelector('.ad').value=''});
const arows=(id,list)=>`<label>শ্রেণি, বিভাগ ও বিষয় (প্রতিটি বিষয়ের জন্য আলাদা শ্রেণি বাছাই করুন; ৯ম–১২শ বাছলে বিভাগের ঘর আসবে) *</label><div id="${id}">${(list&&list.length?list:[{c:'',s:''}]).map(a=>(CURX=id==='starows'?'':(S.es||S.eu||''),arow(a.c,a.s,a.d))).join('')}</div><button type="button" class="btn s" data-a="addArow" data-id="${id}">➕ আরেকটি শ্রেণি ও বিষয় যোগ করুন</button>`;
const getArows=id=>{const seen=new Set(),out=[];document.querySelectorAll('#'+id+' .arow').forEach(r=>{const s=r.querySelector('.as').value.trim(),c=r.querySelector('.ac').value;if(!s)return;const dv=+c>=9&&r.querySelector('.ad')?r.querySelector('.ad').value:'',k=c+'|'+dv+'|'+subKey(s);if(seen.has(k))return;seen.add(k);out.push(dv?{c,s,d:dv}:{c,s})});return out};
const assignFields=l=>({assign:l,subjects:[...new Set(l.map(a=>a.s))].join(', '),cls:[...new Set(l.map(a=>a.c).filter(c=>c&&c!=='*'))]});
const pastDeadline=()=>{const d=S.meta.inputEnd;if(!d)return false;return Date.now()>new Date(d+'T23:59:59').getTime()};
const canMark=(c,sb)=>{const m=meUser();return !!(m&&c&&sb&&pairOk(m,c,sb)&&!pastDeadline())};
function viewClasses(){return`<div class="card"><h2>📋 শ্রেণি তালিকা</h2>${S.classes.length?S.classes.map(c=>`<div style="border-top:1px solid var(--bd);padding:8px 0"><b>${esc(c.name)}</b><div class="mu">${subSummary(c)}</div></div>`).join(''):'<p class="mu">এখনও কোনো শ্রেণি নেই।</p>'}</div>`}
const _vc=V.classes;V.classes=function(){return S.isAdmin?_vc():viewClasses()};
const _vl=V.list;V.list=function(){const h=_vl();if(S.isAdmin)return h;return h.replace(/<td><button class="btn s t"[^>]*data-a="editStu"[^>]*>[^<]*<\/button><\/td><td><button class="btn d"[^>]*data-a="delStu"[^>]*>[^<]*<\/button><\/td>/g,'').replace(/<td style="white-space:nowrap"><button type="button" class="btn s t" style="margin:0 4px 0 0"[^>]*data-a="admEdit"[^>]*>[^<]*<\/button><button type="button" class="btn d" style="margin:0"[^>]*data-a="admDel"[^>]*>[^<]*<\/button><\/td>/g,'').replace('<th>ব্যবস্থা</th>','')};
const _vm=V.marks;V.marks=function(){
  if(S.isAdmin)return _vm();
  const m=meUser();
  const cs=m?S.classes.filter(c=>clsOk(m,c)&&c.subjects.some(sb=>pairOk(m,c,sb))):[];
  if(!cs.length)return empty('আপনার জন্য কোনো শ্রেণি/বিষয় নির্ধারিত নেই। অ্যাডমিনের সাথে যোগাযোগ করুন।');
  if(!cs.some(c=>c.id===S.cls)){S.cls=cs[0].id;S.sub='';S.stu=''}
  const c=curCls(),subs=c.subjects.filter(sb=>pairOk(m,c,sb));
  if(!subs.some(x=>x.id===S.sub))S.sub=subs[0].id;
  const sb=subs.find(x=>x.id===S.sub);
  return`<div class="card"><div class="row"><div><label>শ্রেণি</label><select data-sel="cls">${cs.map(x=>`<option value="${esc(x.id)}"${x.id===S.cls?' selected':''}>${esc(x.name)}</option>`).join('')}</select></div><div><label>বিষয়</label><select data-sel="sub">${subs.map(x=>`<option value="${esc(x.id)}"${x.id===S.sub?' selected':''}>${esc(subLabel(x))}</option>`).join('')}</select></div></div></div>
  <div class="card"><h2>${mkTitle(sb)}</h2><p class="mu noprint">নম্বর লিখে অন্য ঘরে গেলে স্বয়ংক্রিয়ভাবে সংরক্ষিত হবে। ঘর খালি রাখলে নম্বর মুছে যাবে।</p>
  ${mkTable(c,sb)}</div>`;
};
V.notice=function(){
  const ad=S.isAdmin,dl=S.meta.inputEnd,pd=S.meta.pubDate;
  const info=`<div class="card"><h2>🔔 গুরুত্বপূর্ণ তারিখ</h2>`+(ad?`<div class="row"><div><label>ফলাফল প্রকাশের তারিখ</label><input type="date" data-meta="pubDate" value="${esc(pd)}"></div><div><label>নম্বর ইনপুটের শেষ তারিখ</label><input type="date" data-meta="inputEnd" value="${esc(dl)}"></div></div>`:`<p><b>ফলাফল প্রকাশের তারিখঃ</b> ${pd?bn(esc(fmtDate(pd))):'এখনও নির্ধারিত হয়নি'}</p><p><b>নম্বর ইনপুটের শেষ তারিখঃ</b> ${dl?bn(esc(fmtDate(dl))):'এখনও নির্ধারিত হয়নি'}</p>`)+`</div>`;
  const en_=ad&&S.ne?S.notices.find(n=>n.id===S.ne):null;
  const add=ad?`<div class="card edc"><h2>${en_?'✏️ নোটিশ আপডেট':'➕ নতুন নোটিশ'}</h2><label>শিরোনাম *</label><input id="nt" autocomplete="off" value="${en_?esc(en_.title):''}"><label>বিস্তারিত *</label><textarea id="nb" style="min-height:90px">${en_?esc(en_.text):''}</textarea><div id="nmsg" class="fail" style="min-height:22px;margin-top:6px"></div><button class="btn" data-a="addNotice">${en_?'💾 আপডেট সংরক্ষণ করুন':'📢 নোটিশ প্রকাশ করুন'}</button>${en_?' <button class="btn" data-a="cancelNotice">বাতিল</button>':''}</div>`:'';
  const list=`<div class="card"><h2>📢 নোটিশ বোর্ড</h2>${S.notices.length?S.notices.map(n=>`<div style="border-top:1px solid var(--bd);padding:10px 0"><div style="display:flex;justify-content:space-between;align-items:center;gap:8px"><b>${esc(n.title)}</b>${ad?`<span style="display:inline-flex;gap:6px;flex:0 0 auto"><button class="btn s t" data-a="editNotice" data-id="${esc(n.id)}">✏️ আপডেট</button><button class="btn d" data-a="delNotice" data-id="${esc(n.id)}">${S.ask===n.id?'⚠️ নিশ্চিত?':'🗑️ মুছুন'}</button></span>`:''}</div><div class="mu">${fmtMs(n.created)}</div><div style="white-space:pre-wrap;margin-top:4px">${esc(n.text)}</div></div>`).join(''):'<p class="mu">কোনো নোটিশ নেই।</p>'}</div>`;
  return`<div class="card fp-page sub-page"><div class="extra-hd noprint"><h2>🔔 নোটিশ</h2></div><div class="fp-scroll"><div class="fp-body">${info}${add}${list}</div></div></div>`;
};
const _vm2=V.marks;V.marks=function(){const h=_vm2();if(S.isAdmin)return incBox()+h;const mb=incBox()+missBox();if(!pastDeadline())return mb+h;return mb+'<div class="card"><p class="fail">⛔ নম্বর ইনপুটের শেষ তারিখ ('+bn(esc(fmtDate(S.meta.inputEnd)))+') পার হয়ে গেছে। এখন আর নম্বর দেওয়া যাবে না।</p></div>'+h.replace(/class="mk"/g,'class="mk" disabled')};
const _vm3=V.marks;V.marks=function(){const h=_vm3();const re=/(<div class="card">)(<h2>[^<]*— পূর্ণমান)/;if(!re.test(h))return h;return h.replace(re,'$1<div class="noprint" style="float:right;margin:0 0 6px 10px"><button class="btn" style="margin:0" data-a="resPdf" data-k="marks">📄 PDF সেভ করুন</button></div>$2')};
function missCount(){if(S.isAdmin)return 0;const m=meUser();if(!m)return 0;let n=0;S.classes.forEach(c=>{if(!clsOk(m,c))return;const st=S.students.filter(s=>s.classId===c.id);c.subjects.forEach(sb=>{if(pairOk(m,c,sb))n+=missOf(c,sb,m)})});return n}
function incClasses(){return S.classes.map(c=>{const st=S.students.filter(s=>s.classId===c.id&&exOk(s));const n=st.length?c.subjects.filter(sb=>missOf(c,sb)).length:0;return{c,n}}).filter(x=>x.n).sort((a,b)=>clsNum(a.c.name)-clsNum(b.c.name))}
function allDone(){let any=false;for(const c of S.classes){const st=S.students.filter(s=>s.classId===c.id&&exOk(s));if(!st.length)continue;any=true;for(const sb of c.subjects)if(missOf(c,sb))return false}return any?true:null}
function incBox(){if(!S.isAdmin||allDone()!==false)return'';return'<div style="background:var(--card);border:1px solid var(--bd);border-radius:12px;padding:14px;margin:12px 0;box-sizing:border-box"><span class="fail">❌ নম্বর ইনপুট বাকি আছে: '+incClasses().map(x=>esc(x.c.name)+' — '+bn(x.n)+' টি').join(', ')+' বিষয়ে</span></div>'}
function hasMiss(){if(S.isAdmin)return false;const m=meUser();if(!m)return false;return S.classes.some(c=>clsOk(m,c)&&c.subjects.some(sb=>pairOk(m,c,sb)&&S.students.some(s=>s.classId===c.id&&exOk(s)&&!entered(s.id,sb))))}
function missBox(){
  const h='';if(S.isAdmin)return h;const m=meUser();if(!m)return h;
  const miss=[];
  S.classes.forEach(c=>{if(!clsOk(m,c))return;const st=S.students.filter(s=>s.classId===c.id&&exOk(s));
    c.subjects.forEach(sb=>{if(!pairOk(m,c,sb))return;const n=missOf(c,sb,m);if(n)miss.push(c.name+' — '+subLabel(sb)+': '+bn(n)+' জনের নম্বর বাকি')})});
  if(!miss.length)return h;
  const dl=S.meta.inputEnd;
  return`<div class="card" style="border:2px solid var(--bad)"><p class="fail" style="margin:0 0 6px">⚠️ আপনার বিষয়ের নম্বর যোগ করা হয়নি। অনুগ্রহ করে নির্ধারিত সময়ের মধ্যে নম্বর ইনপুট দিন।${dl?' (শেষ তারিখঃ '+bn(esc(fmtDate(dl)))+')':''}</p><ul class="fail" style="margin:0;padding-left:20px;font-weight:400">${miss.map(x=>'<li>'+esc(x)+'</li>').join('')}</ul></div>`+h;
};
V.pending=function(){
  const rows=[];
  S.classes.forEach(c=>{const st=S.students.filter(s=>s.classId===c.id&&exOk(s));
    c.subjects.forEach(sb=>{const miss=st.filter(s=>S.marks[s.id+'_'+sb.id]==null).length;
      rows.push({c,sb,miss,total:st.length,ts:S.users.filter(u=>clsOk(u,c)&&pairOk(u,c,sb))})})});
  const pc=S.classes.find(c=>c.id===S.pcf)?S.pcf:'',subs=[...new Set(S.classes.filter(c=>!pc||c.id===pc).flatMap(c=>c.subjects.map(s=>s.name)))],ps=subs.includes(S.psf)?S.psf:'',fr=rows.filter(r=>(!pc||r.c.id===pc)&&(!ps||r.sb.name===ps));
  const bad=fr.filter(r=>r.total&&r.miss).sort((a,b)=>clsNum(a.c.name)-clsNum(b.c.name)),done=fr.filter(r=>r.total&&!r.miss).length;
  const dl=S.meta.inputEnd;
  return`<div class="card"><h2>⏳ নম্বর ইনপুট না দেওয়ার তালিকা</h2><div class="row" style="margin-bottom:8px"><div><label>শ্রেণি</label><select data-sel="pcf"><option value="">সব শ্রেণি</option>${S.classes.map(c=>`<option value="${esc(c.id)}"${c.id===pc?' selected':''}>${esc(c.name)}</option>`).join('')}</select></div><div><label>বিষয়</label><select data-sel="psf"><option value="">সব বিষয়</option>${subs.map(n=>`<option value="${esc(n)}"${n===ps?' selected':''}>${esc(n)}</option>`).join('')}</select></div></div><p class="mu" style="margin:0">${dl?'নম্বর ইনপুটের শেষ তারিখঃ '+bn(esc(fmtDate(dl)))+' · ':''}সম্পূর্ণ হয়েছে ${bn(done)} টি বিষয়, বাকি ${bn(bad.length)} টি বিষয়।</p></div>`+(bad.length?`<div class="card"><div class="tw"><table><tr><th>শ্রেণি</th><th class="l">বিষয়</th><th class="l">শিক্ষক (নম্বর দেননি)</th><th>বাকি</th><th>মোট শিক্ষার্থী</th></tr>${bad.map(r=>`<tr><td>${esc(r.c.name)}</td><td class="l">${esc(r.sb.name)}</td><td class="l">${r.ts.length?r.ts.map(u=>esc(u.tname)+(u.desig?' ('+esc(u.desig)+')':'')+' — '+esc(u.email)).join('<br>'):'<span class="fail">কোনো শিক্ষক নির্ধারিত নেই</span>'}</td><td class="fail">${bn(r.miss)}</td><td>${bn(r.total)}</td></tr>`).join('')}</table></div></div>`:'<div class="card"><p style="color:var(--ac);font-weight:600;margin:0">✅ সব বিষয়ের নম্বর ইনপুট সম্পূর্ণ হয়েছে।</p></div>');
};
V.pending=function(){
  if(!S.classes.length)return empty('আগে "শ্রেণি ও বিষয়" ট্যাবে শ্রেণি যোগ করুন।');
  const c=S.classes.find(x=>x.id===S.pcf)||S.classes[0];
  const st=S.students.filter(s=>s.classId===c.id);
  const rows=st.length?c.subjects.map(sb=>({sb,miss:missOf(c,sb),total:st.filter(s=>need(s,c,sb)).length,ts:teachersOf(c,sb)})):[];
  const left=rows.filter(r=>r.miss).length,done=rows.filter(r=>r.total&&!r.miss).length;
  const top=incBox()+`<div class="card"><h2 style="display:flex;flex-wrap:wrap;align-items:center;gap:6px 14px">⏳ নম্বর ইনপুট না দেওয়ার তালিকা${allDone()===null?'':allDone()?'<span style="font-size:14px;font-weight:600;color:#16a34a">✅ সকল শ্রেণির নম্বর ইনপুট হয়েছে</span>':''}</h2><div class="row"><div><label>শ্রেণি</label><select data-sel="pcf">${S.classes.map(x=>`<option value="${esc(x.id)}"${x.id===c.id?' selected':''}>${esc(x.name)}</option>`).join('')}</select></div><div><label>মোট শিক্ষার্থী</label><input value="${bn(st.length)} জন" readonly></div></div>${st.length?`<ul style="margin:10px 0 0;padding-left:22px;font-weight:600"><li>মোট বিষয়: ${bn(c.subjects.length)} টি</li><li>নম্বর দেওয়া সম্পূর্ণ হয়েছে: ${bn(done)} টি বিষয়</li><li class="fail">নম্বর দেওয়া বাকি আছে: ${bn(left)} টি বিষয়</li></ul>`:''}</div>`;
  if(!st.length)return top+'<div class="card"><p class="mu" style="margin:0">এই শ্রেণিতে কোনো শিক্ষার্থী নেই।</p></div>';
  if(!rows.length)return top+'<div class="card"><p class="mu" style="margin:0">এই শ্রেণিতে কোনো বিষয় নেই।</p></div>';
  return top+`<div class="card"><div class="tw"><table><tr><th>ক্রমিক নং</th><th class="l">বিষয়</th><th class="l">শিক্ষক / কর্মচারীর নাম</th><th class="l">পদবি</th><th>মোবাইল নম্বর</th><th>মন্তব্য</th></tr>${rows.map((r,i)=>`<tr><td>${bn(i+1)}</td><td class="l">${esc(subLabel(r.sb))}</td><td class="l" style="white-space:nowrap">${r.ts.length?r.ts.map(t=>esc(t.u.tname||'—')).join('<br>'):'<span class="fail">কোনো শিক্ষক নির্ধারিত নেই</span>'}</td><td class="l" style="white-space:nowrap">${r.ts.length?r.ts.map(t=>esc(t.u.desig||'—')).join('<br>'):'—'}</td><td style="white-space:nowrap">${r.ts.length?r.ts.map(t=>t.mob?bn(esc(t.mob)):'—').join('<br>'):'—'}</td><td style="white-space:nowrap">${r.miss?`<span class="fail">${bn(r.miss)} জন বাকি আছে</span>`:r.total?'<span style="color:#16a34a;font-weight:600">সম্পূর্ণ হয়েছে</span>':'<span class="mu">কোনো শিক্ষার্থী নেই</span>'}</td></tr>`).join('')}</table></div></div>`;
};
// শিক্ষক / কর্মচারীর তালিকা থেকে (অ্যাকাউন্ট থাকুক বা না থাকুক) বিষয়ের দায়িত্বপ্রাপ্ত শিক্ষক
const teachersOf=(c,sb)=>people().filter(t=>clsOk(t.u,c)&&pairOk(t.u,c,sb));
const _vm4=V.marks;V.marks=function(){const h=_vm4();if(!S.isAdmin)return h;const c=curCls(),sb=c&&c.subjects.find(x=>x.id===S.sub);if(!sb)return h;
  const L=teachersOf(c,sb).map(t=>esc(t.u.tname||'—')+(t.u.desig?', '+esc(t.u.desig):'')+(t.mob?' ('+bn(esc(t.mob))+')':'')+(t.own?' <span class="fail">— অ্যাকাউন্ট নেই</span>':''));
  return h.replace(/(— পূর্ণমান [^<]*<\/h2>)/,(m)=>m+'<p class="noprint" style="margin:0 0 8px"><b>দায়িত্বপ্রাপ্ত শিক্ষক:</b> '+(L.join('; ')||'<span class="fail">কোনো শিক্ষক নির্ধারিত নেই</span>')+'</p>')};
const _vm5=V.marks;V.marks=function(){const h=_vm5();const c=curCls(),sb=c&&c.subjects.find(x=>x.id===S.sub);if(!sb||(!S.isAdmin&&!canMark(c,sb)))return h;const i=h.lastIndexOf('</table></div>');if(i<0)return h;return h.slice(0,i+14)+'<div class="noprint" style="margin-top:10px"><button class="btn d" data-a="clearAllMk">🧹 সব ঘর খালি করুন (CQ, MCQ, ব্যবহারিক)</button></div>'+h.slice(i+14)};
const _vpn=V.promo;V.promo=function(){if(!promoDue())return _vpn();
  return`<div class="card noprint" role="alert" style="border:2px solid var(--bad)"><h2 style="color:var(--bad);margin-top:0">🔔 নতুন বছর ${bn(new Date().getFullYear())} শুরু হয়েছে</h2><p style="margin:0">শিক্ষার্থীদের পরের শ্রেণিতে উন্নীত করার সময় হয়েছে। নিচের নিয়ম মেনে উন্নীত করুন। সব শ্রেণি শেষ হলে এই বাটনে চাপুন।</p><button class="btn" data-a="promoDone">${S.ask==='promoDone'?'⚠️ নিশ্চিত? আবার চাপুন':'✅ সব শ্রেণি উন্নীত করা শেষ'}</button></div>`+_vpn()};
const DAYS=['রবিবার','সোমবার','মঙ্গলবার','বুধবার','বৃহস্পতিবার','শুক্রবার','শনিবার'];
function rtTable(lv){
  const ad=S.isAdmin;
  const rows=S.routine.filter(r=>r.level===lv).sort((a,b)=>String(a.date||'').localeCompare(String(b.date||''))||String(a.time||'').localeCompare(String(b.time||'')));
  return`<div class="card"><h2>${lv==='dakhil'?'📘 দাখিল':'📗 আলিম'} পরীক্ষার রুটিন</h2><div class="tw"><table><tr><th>তারিখ</th><th>বার</th><th>সময়</th><th>শ্রেণি</th><th class="l">বিষয়</th>${ad?'<th class="noprint"></th>':''}</tr>${rows.length?rows.map(r=>`<tr><td>${bn(esc(fmtDate(r.date)))}</td><td>${DAYS[new Date(r.date+'T00:00:00').getDay()]||''}</td><td>${esc(r.time)}</td><td>${esc(CLS12[(+r.cls)-1]||r.cls)}</td><td class="l">${esc(r.subject)}</td>${ad?`<td class="noprint"><button class="btn d" data-a="delRoutine" data-id="${esc(r.id)}">${S.ask===r.id?'⚠️ নিশ্চিত?':'🗑️ মুছুন'}</button></td>`:''}</tr>`).join(''):`<tr><td colspan="${ad?6:5}" class="mu">কোনো রুটিন নেই।</td></tr>`}</table></div></div>`;
}
V.routine=function(){
  const ad=S.isAdmin;
  const add=ad?`<div class="card edc noprint"><h2>➕ নতুন রুটিন</h2><div class="row"><div><label>স্তর *</label><select id="rv"><option value="dakhil">দাখিল</option><option value="alim">আলিম</option></select></div><div><label>শ্রেণি *</label><select id="rc"><option value="9">${CLS12[8]}</option><option value="10">${CLS12[9]}</option></select></div></div><div class="row"><div><label>তারিখ *</label><input id="rd" type="date"></div><div><label>সময় *</label><input id="rt" placeholder="যেমন: সকাল ১০:০০ – দুপুর ১:০০" autocomplete="off"></div></div><label>বিষয় *</label><input id="rs" autocomplete="off"><div id="rmsg" class="fail" style="min-height:22px;margin-top:6px"></div><button class="btn" data-a="addRoutine">➕ রুটিনে যোগ করুন</button></div>`:'';
  return`<div class="card"><h2>📅 ${esc(S.meta.exam||'পরীক্ষা')} — পরীক্ষার রুটিন</h2><button class="btn noprint" data-a="print">🖨️ প্রিন্ট</button> <span class="mu noprint">প্রিন্ট মেনু না এলে কীবোর্ডে Ctrl + P চাপুন</span></div>`+add+rtTable('dakhil')+rtTable('alim');
};
const FBN='"Noto Sans Bengali",sans-serif';
let CUTS=[],REP=null;
async function buildPdf(pcs){
  const enc=new TextEncoder(),parts=[],offs=[];let len=0;
  const push=b=>{const u=typeof b==='string'?enc.encode(b):b;parts.push(u);len+=u.length};
  const obj=(n,body)=>{offs[n]=len;push(n+' 0 obj\n'+body+'\nendobj\n')};
  const n=pcs.length,jp=[];
  for(const cv of pcs){const bl=await new Promise(res=>cv.toBlob(res,'image/jpeg',0.92));if(!bl)throw new Error('img');jp.push(new Uint8Array(await bl.arrayBuffer()))}
  push('%PDF-1.4\n');
  obj(1,'<< /Type /Catalog /Pages 2 0 R >>');
  obj(2,'<< /Type /Pages /Kids ['+pcs.map((_,i)=>(3+i*3)+' 0 R').join(' ')+'] /Count '+n+' >>');
  pcs.forEach((cv,i)=>{const p=3+i*3,im=p+1,ct=p+2;
    obj(p,'<< /Type /Page /Parent 2 0 R /MediaBox [0 0 841.89 595.28] /Resources << /XObject << /Im0 '+im+' 0 R >> >> /Contents '+ct+' 0 R >>');
    offs[im]=len;push(im+' 0 obj\n<< /Type /XObject /Subtype /Image /Width '+cv.width+' /Height '+cv.height+' /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length '+jp[i].length+' >>\nstream\n');push(jp[i]);push('\nendstream\nendobj\n');
    const cs='q 841.89 0 0 595.28 0 0 cm /Im0 Do Q';
    obj(ct,'<< /Length '+cs.length+' >>\nstream\n'+cs+'\nendstream')});
  const tot=3+n*3,xo=len;let x='xref\n0 '+tot+'\n0000000000 65535 f \n';for(let i=1;i<tot;i++)x+=String(offs[i]).padStart(10,'0')+' 00000 n \n';
  push(x+'trailer\n<< /Size '+tot+' /Root 1 0 R >>\nstartxref\n'+xo+'\n%%EOF');
  return new Blob(parts,{type:'application/pdf'})}
function toPages(tall,W,H,o){
  const PH=Math.round(W*595.28/841.89);
  const mk=()=>{const p=document.createElement('canvas');p.width=W;p.height=PH;const g=p.getContext('2d');g.fillStyle='#fff';g.fillRect(0,0,W,PH);return[p,g]};
  if(o.fit||H<=PH){const[p,g]=mk();const s=Math.min(1,PH/H),w=W*s;g.drawImage(tall,0,0,W,H,(W-w)/2,0,w,H*s);return[p]}
  const pages=[],cuts=(o.cuts||[]).slice().sort((a,b)=>a-b),BM=50,TM=60,rep=o.rep;
  let start=0,first=true;
  while(start<H-1){
    const hdr=(!first&&rep)?rep.y1-rep.y0:0,top=first?0:TM,cap=PH-BM-top-hdr;
    let end;
    if(H-start<=cap)end=H;else{end=-1;for(const b of cuts)if(b>start&&b-start<=cap)end=b;if(end<0)end=start+cap}
    const[p,g]=mk();let dy=top;
    if(hdr){g.drawImage(tall,0,rep.y0,W,hdr,0,dy,W,hdr);dy+=hdr}
    g.drawImage(tall,0,start,W,end-start,0,dy,W,end-start);
    pages.push(p);start=end;first=false}
  return pages}
async function pdfFonts(){try{await Promise.all([document.fonts.load('700 30px "Noto Sans Bengali"'),document.fonts.load('400 30px "Noto Sans Bengali"'),document.fonts.load('400 50px Amiri')])}catch(e){}}
function logoImg(){return new Promise(res=>{const i=new Image();i.onload=()=>res(i);i.onerror=()=>res(null);i.src=LOGO})}
function cvWrap(c,t,mx){const gs=w=>(window.Intl&&Intl.Segmenter)?[...new Intl.Segmenter(undefined,{granularity:'grapheme'}).segment(w)].map(s=>s.segment):Array.from(w);const out=[];String(t).split('\n').forEach(p=>{let ln='';p.split(' ').forEach(w=>{const ps=[];let cur='';gs(w).forEach(ch=>{if(cur&&c.measureText(cur+ch).width>mx){ps.push(cur);cur=ch}else cur+=ch});ps.push(cur);ps.forEach((pc,k)=>{if(k===0){const x=ln?ln+' '+pc:pc;if(c.measureText(x).width<=mx){ln=x}else{if(ln)out.push(ln);ln=pc}}else{if(ln)out.push(ln);ln=pc}})});out.push(ln)});return out}
function cvRowH(c,cols,rows,LH,PAD){return rows.map(r=>{c.font=(r.head?'700 ':'400 ')+r.fs+'px '+FBN;return Math.max(...r.cells.map((t,i)=>cvWrap(c,t,cols[i].w-20).length))*LH+PAD})}
function cvTable(c,x,y,cols,rows,hs,LH){
  const tw=cols.reduce((a,b)=>a+b.w,0);let yy=y;
  rows.forEach((r,ri)=>{const h=hs[ri];c.font=(r.head?'700 ':'400 ')+r.fs+'px '+FBN;let xx=x;
    r.cells.forEach((t,i)=>{const col=cols[i],ls=cvWrap(c,t,col.w-20),sy=yy+(h-ls.length*LH)/2+3;
      c.fillStyle=(r.fail&&r.fail[i])?'#b00':'#000';c.textAlign=col.al||'center';
      const tx=col.al==='left'?xx+10:xx+col.w/2;
      ls.forEach((l,k)=>c.fillText(l,tx,sy+k*LH));xx+=col.w});
    yy+=h});
  c.strokeStyle='#000';c.lineWidth=2;c.fillStyle='#000';
  CUTS=[];REP={y0:y,y1:y+hs[0]};let ly=y;for(let i=0;i<=rows.length;i++){CUTS.push(ly);c.beginPath();c.moveTo(x,ly);c.lineTo(x+tw,ly);c.stroke();ly+=hs[i]||0}
  let lx=x;for(let i=0;i<=cols.length;i++){c.beginPath();c.moveTo(lx,y);c.lineTo(lx,yy);c.stroke();lx+=(cols[i]||{w:0}).w}
  return yy}
function cvHeadL(c,W,y,img,cname,n,x){
  c.fillStyle='#000';c.textAlign='center';c.textBaseline='top';
  if(img)c.drawImage(img,y,y,130,130);
  c.direction='rtl';c.font='400 20px Amiri,"Noto Naskh Arabic",serif';c.fillText('اقْرَأْ بِاسْمِ رَبِّكَ الَّذِي خَلَقَ',W/2,y);c.direction='ltr';y+=44;
  c.font='700 40px '+FBN;c.fillText('দাসপাড়া আলিম মাদ্রাসা, মান্দা, নওগাঁ',W/2,y);y+=60;
  c.font='400 30px '+FBN;c.fillText('শ্রেণিঃ '+cname,W/2,y);y+=50;
  c.font='700 34px '+FBN;c.fillText('শিক্ষার্থীর তালিকা (মোট-'+bn(n)+' জন)',W/2,y);y+=54;
  if(x){c.font='600 28px '+FBN;c.fillText(x,W/2,y);y+=44}
  return y}
function cvHeadM(c,W,y,img,exam,cname,sname,full){
  c.fillStyle='#000';c.textAlign='center';c.textBaseline='top';
  if(img)c.drawImage(img,y,y,130,130);
  c.direction='rtl';c.font='400 20px Amiri,"Noto Naskh Arabic",serif';c.fillText('اقْرَأْ بِاسْمِ رَبِّكَ الَّذِي خَلَقَ',W/2,y);c.direction='ltr';y+=44;
  c.font='700 40px '+FBN;c.fillText('দাসপাড়া আলিম মাদ্রাসা, মান্দা, নওগাঁ',W/2,y);y+=60;
  c.font='700 34px '+FBN;c.fillText(exam||'পরীক্ষার নাম',W/2,y);y+=54;
  c.font='400 30px '+FBN;c.fillText('শ্রেণিঃ '+cname,W/2,y);y+=48;
  c.fillText('বিষয়ঃ '+sname+' — পূর্ণমানঃ '+bn(full),W/2,y);y+=56;
  return y}
const HEADM=44+60+54+48+56;
const HEADL=44+60+50+54;
const HEADH=44+60+54+48+50;
function cvHead(c,W,y,img,cname){
  c.fillStyle='#000';c.textAlign='center';c.textBaseline='top';
  if(img)c.drawImage(img,y,y,130,130);
  c.direction='rtl';c.font='400 20px Amiri,"Noto Naskh Arabic",serif';c.fillText('اقْرَأْ بِاسْمِ رَبِّكَ الَّذِي خَلَقَ',W/2,y);c.direction='ltr';y+=44;
  c.font='700 40px '+FBN;c.fillText('দাসপাড়া আলিম মাদ্রাসা, মান্দা, নওগাঁ',W/2,y);y+=60;
  c.font='700 34px '+FBN;c.fillText('পরীক্ষার ফলাফল',W/2,y);y+=54;
  c.font='400 30px '+FBN;c.fillText(rEx(RK)||'পরীক্ষার নাম',W/2,y);y+=48;
  c.fillText('শ্রেণিঃ '+cname,W/2,y);y+=50;
  return y}
function cvPub(c,W,M,y){if(!rPb(RK))return y;c.textAlign='left';c.font='400 28px '+FBN;c.fillStyle='#000';c.fillText('ফলাফল প্রকাশের তারিখঃ '+bn(fmtDate(rPb(RK))),M,y);c.strokeStyle='#000';c.lineWidth=2;c.beginPath();c.moveTo(M,y+42);c.lineTo(W-M,y+42);c.stroke();return y+66}
async function cvToPdf(cv,W,H,SC){
  const blob=await new Promise(res=>cv.toBlob(res,'image/jpeg',0.92));if(!blob)throw new Error('img');
  const jpg=new Uint8Array(await blob.arrayBuffer());
  const pw=(W/SC).toFixed(2),ph=(H/SC).toFixed(2),enc=new TextEncoder(),parts=[],offs=[];let len=0;
  const push=b=>{const u=typeof b==='string'?enc.encode(b):b;parts.push(u);len+=u.length};
  const obj=(n,body)=>{offs[n]=len;push(n+' 0 obj\n'+body+'\nendobj\n')};
  push('%PDF-1.4\n');
  obj(1,'<< /Type /Catalog /Pages 2 0 R >>');
  obj(2,'<< /Type /Pages /Kids [3 0 R] /Count 1 >>');
  obj(3,'<< /Type /Page /Parent 2 0 R /MediaBox [0 0 '+pw+' '+ph+'] /Resources << /XObject << /Im0 4 0 R >> >> /Contents 5 0 R >>');
  offs[4]=len;push('4 0 obj\n<< /Type /XObject /Subtype /Image /Width '+W+' /Height '+H+' /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length '+jpg.length+' >>\nstream\n');push(jpg);push('\nendstream\nendobj\n');
  const cs='q '+pw+' 0 0 '+ph+' 0 0 cm /Im0 Do Q';
  obj(5,'<< /Length '+cs.length+' >>\nstream\n'+cs+'\nendstream');
  const xo=len;let x='xref\n0 6\n0000000000 65535 f \n';for(let i=1;i<=5;i++)x+=String(offs[i]).padStart(10,'0')+' 00000 n \n';
  push(x+'trailer\n<< /Size 6 /Root 1 0 R >>\nstartxref\n'+xo+'\n%%EOF');
  return new Blob(parts,{type:'application/pdf'})}
async function resPdf(kind){RK=kind;
  let dl=null;try{dl=await claude.use('downloads')}catch(e){}
  if(!dl){toast('এই ভিউতে PDF সেভ করা যাচ্ছে না।');return}
  const cl=curCls();if(!cl&&kind!=='staff'){toast('আগে শ্রেণি যোগ করুন।');return}
  try{
    await pdfFonts();const img=await logoImg();
    const mc=document.createElement('canvas').getContext('2d');
    const SC=2,LH=36;let W,M,H,draw,fname;
    if(kind==='staff'){
      if(!S.isAdmin)return;const P=people();if(!P.length){toast('তালিকায় কেউ নেই।');return}
      M=60;W=1684;
      const cols=[{w:90},{w:300,al:'left'},{w:170},{w:250,al:'left'},{w:220,al:'left'},{w:200},{w:334,al:'left'}];
      const rows=[{head:1,fs:24,cells:['ক্রমিক নং','শিক্ষক / কর্মচারীর নাম','পদবি','বিষয়','শ্রেণি','মোবাইল নম্বর','ইমেইল']}];
      P.forEach((x,i)=>{const u=x.u,R=assignRows(u);(R.length?R:[{n:'—',cs:'—'}]).forEach((r,k)=>rows.push({fs:24,cells:[k?'':bn(i+1),k?'':String(u.tname||'—'),k?'':String(u.desig||'—'),r.n,r.cs,k?'':(x.mob?bn(x.mob):'—'),k?'':(x.mail||'—')]}))});
      const hs=cvRowH(mc,cols,rows,LH,26);
      H=Math.max(1191,M+44+60+54+10+hs.reduce((a,b)=>a+b,0)+M);
      draw=c=>{let y=M;c.fillStyle='#000';c.textAlign='center';c.textBaseline='top';
        if(img)c.drawImage(img,M,M,130,130);
        c.direction='rtl';c.font='400 20px Amiri,"Noto Naskh Arabic",serif';c.fillText('اقْرَأْ بِاسْمِ رَبِّكَ الَّذِي خَلَقَ',W/2,y);c.direction='ltr';y+=44;
        c.font='700 40px '+FBN;c.fillText('দাসপাড়া আলিম মাদ্রাসা, মান্দা, নওগাঁ',W/2,y);y+=60;
        c.font='700 34px '+FBN;c.fillText('শিক্ষক / কর্মচারীর তালিকা (মোট-'+bn(P.length)+' জন)',W/2,y);y+=54;
        cvTable(c,M,y+10,cols,rows,hs,LH)};
      fname='teacher-staff-list.pdf';
    }else if(kind==='class'){
      const V0=resView(cl),L=V0.L,subs=V0.cols;if(!L.length){toast('এই বিভাগে কোনো শিক্ষার্থী নেই।');return}M=60;
      const fx=[{w:110},{w:110},{w:320,al:'left'}],tl=[{w:190},{w:110},{w:120}];
      const fw=fx.concat(tl).reduce((a,b)=>a+b.w,0);
      const sw=Math.max(130,Math.floor((1684-2*M-fw)/Math.max(subs.length,1)));
      W=Math.max(1684,2*M+fw+sw*subs.length);
      const cols=fx.concat(subs.map(()=>({w:sw})),tl);if(V0.showG){cols.splice(3,0,{w:130});W+=130}
      const rows=[{head:1,fs:26,cells:[V0.g?'বিভাগে মেধা স্থান':'মেধা স্থান','রোল নং','শিক্ষার্থীর নাম'].concat(V0.showG?['বিভাগ']:[],subs.map(s=>s.name+(s.opt?' (ঐচ্ছিক)':'')+'\n'+fullPass(s.full)+headParts(s).map(t=>'\n'+t).join('')),['মোট','গ্রেড','GPA'])}].concat(L.map(x=>({fs:26,cells:[bn(x.pos),bn(x.s.roll),x.s.name].concat(V0.showG?[DIVN[x.s.grp]||'—']:[],subs.map(sb=>cellTxt(cl,rowOf(x,sb))),[bn(x.r.total)+'/'+bn(x.r.full),x.r.letter,bn(x.r.gpa.toFixed(2))]),fail:[false,false,false].concat(V0.showG?[false]:[],subs.map(sb=>{const r=rowOf(x,sb);return !!r&&r.g==='F'}),[false,x.r.fail,false])})));
      mc.font='400 22px '+FBN;
      const notes=['গ্রেডিং: ৮০+ A+(৫), ৭০+ A(৪), ৬০+ A-(৩.৫), ৫০+ B(৩), ৪০+ C(২), ৩৩+ D(১), ৩৩-এর নিচে F। কোনো (আবশ্যিক) বিষয়ে F বা নম্বর না থাকলে ফেল।','৪র্থ (ঐচ্ছিক/অতিরিক্ত) বিষয়: A+(+৩), A (+২), A- (+১.৫), B (+১) GPA যোগ হবে; C বা তার নিচে হলে কিছু যোগ হবে না। ঐচ্ছিক বিষয়ে ফেল করলে ফলাফলে প্রভাব পড়ে না। (শুধুমাত্র নবম - দ্বাদশ শ্রেণির ক্ষেত্রে প্রযোজ্য)'];
      if(subs.some(s=>partKeys(s).length))notes.unshift(PNOTE);
      if(V0.g)notes.unshift('* চিহ্নিত নম্বর ৪র্থ বিষয়। মেধা স্থান বিভাগ অনুযায়ী।');
      const nl=notes.map(t=>cvWrap(mc,t,W-2*M));
      const hs=cvRowH(mc,cols,rows,LH,26);
      const pubH=rPb(RK)?66:0;
      H=Math.max(1191,M+HEADH+pubH+10+hs.reduce((a,b)=>a+b,0)+30+nl.reduce((a,l)=>a+l.length*30+10,0)+220+M);
      draw=c=>{let y=cvHead(c,W,M,img,V0.name);y=cvPub(c,W,M,y);y=cvTable(c,M,y+10,cols,rows,hs,LH);y+=30;c.textAlign='left';c.fillStyle='#333';c.font='400 22px '+FBN;nl.forEach(ls=>{ls.forEach(l=>{c.fillText(l,M,y);y+=30});y+=10});cvSign(c,W-M-460,y+150,460,'অধ্যক্ষ / উপাধ্যক্ষের স্বাক্ষর ও সিল')};
      fname='result-class-'+clsTag(cl)+(V0.rg?'-'+V0.rg:'')+'.pdf';
    }else if(kind==='marks'){
      const sb=cl.subjects.find(x=>x.id===S.sub);if(!sb){toast('আগে বিষয় বাছাই করুন।');return}
      const L=mkStu(cl,sb);if(!L.length){toast('এই শ্রেণিতে কোনো শিক্ষার্থী নেই।');return}
      const exam=S.meta.exam||S.meta.clExam||'';
      M=60;W=1684;
      const G=isG(cl),cfg=partKeys(sb).length>0,K=cfg?partKeys(sb):PK,mw=(K.length+1)*190,gw=G?260:0;
      const cols=[{w:150},{w:1564-150-gw-mw,al:'left'},...(G?[{w:gw}]:[]),...Array.from({length:K.length+1},()=>({w:190}))];
      const val=v=>v!=null?bn(v):'';
      const rows=[{head:1,fs:24,cells:['রোল নং','শিক্ষার্থীর নাম',...(G?['বিভাগ']:[]),...K.map(k=>PN[k]+(cfg?'\n'+bn(sb.parts[k])+' (পাস '+bn(passMark(sb.parts[k]))+')':'')),'মোট']}].concat(L.map(x=>{const id=x.id+'_'+sb.id;return{fs:28,cells:[bn(x.roll==null?'':x.roll),String(x.name||'—'),...(G?[divLabel(x.grp)||'—']:[]),...K.map(k=>val(partVal(id,k))),val(S.marks[id])]}}));
      const hs=cvRowH(mc,cols,rows,LH,28);
      const tchT=teachersOf(cl,sb).map(t=>String(t.u.tname||'')+(t.u.desig?', '+t.u.desig:'')).filter(Boolean).join('; ');mc.font='400 28px '+FBN;const tchL=tchT?cvWrap(mc,'দায়িত্বপ্রাপ্ত শিক্ষকঃ '+tchT,W-2*M):[];const tchH=tchL.length?tchL.length*40+10:0;
      H=Math.max(1191,M+HEADM+10+tchH+hs.reduce((a,b)=>a+b,0)+M);
      draw=c=>{let y=cvHeadM(c,W,M,img,exam,cl.name,subLabel(sb),sb.full);if(tchL.length){c.textAlign='left';c.font='400 28px '+FBN;c.fillStyle='#000';tchL.forEach(l=>{c.fillText(l,M,y);y+=40});y+=10}cvTable(c,M,y+10,cols,rows,hs,LH)};
      fname='marks-class-'+clsTag(cl)+'-s'+(cl.subjects.findIndex(x=>x.id===sb.id)+1)+'.pdf';
    }else if(kind==='list'){
      const lg=listGrp(cl),all=clsStuAll().filter(s=>!lg||s.grp===lg),L=all;
      if(!L.length){toast('এই শ্রেণিতে কোনো শিক্ষার্থী নেই।');return}
      M=60;W=1684;
      const G=isG(cl);
      const defs=[{w:120},{w:60},{w:160,al:'left'},...(G?[{w:90}]:[]),{w:140,al:'left'},{w:140,al:'left'},{w:130,al:'left'},{w:164,al:'left'},{w:110},{w:110},{w:130},{w:80},{w:90}];
      const sumW=defs.reduce((a,b)=>a+b.w,0),tw=W-2*M,cols=defs.map(d=>({w:Math.round(d.w*tw/sumW),al:d.al}));
      cols[G?7:6].w+=tw-cols.reduce((a,b)=>a+b.w,0);
      const LHt=32;
      const rows=[{head:1,fs:22,cells:['ইউনিক আইডি','রোল নং','শিক্ষার্থীর নাম',...(G?['বিভাগ']:[]),'পিতার নাম','মাতার নাম','অভিভাবকের নাম','ঠিকানা / গ্রাম','মোবাইল','জন্ম তারিখ','জন্ম নিবন্ধন নম্বর','লিঙ্গ','ভর্তির বছর']}].concat(L.map(x=>({fs:22,cells:[String(x.uid||'—'),bn(x.roll==null?'':x.roll),String(x.name||'—'),...(G?[divisionName(x.grp)||DIVN[x.grp]||'—']:[]),String(x.father||'—'),String(x.mother||'—'),String(x.guardian||'—'),String(x.address||'—'),x.phone?bn(x.phone):'—',x.dob?bn(fmtDate(x.dob)):'—',x.birthRegNo?bn(x.birthRegNo):'—',GN[x.gender]||'—',x.admYear?bn(x.admYear):'—']})));
      const hs=cvRowH(mc,cols,rows,LHt,20);
      H=Math.max(1191,M+HEADL+44+10+hs.reduce((a,b)=>a+b,0)+M);
      draw=c=>{let y=cvHeadL(c,W,M,img,cl.name+(lg?' — '+(divisionName(lg)||DIVN[lg]||lg)+' বিভাগ':''),all.length,genLine(all,false));cvTable(c,M,y+10,cols,rows,hs,LHt)};
      fname='students-class-'+clsTag(cl)+(lg?'-'+lg:'')+'.pdf';
    }else if(kind==='upo'){
      const F=upoList(),L0=F.L;if(!L0.length){toast('তালিকায় কোনো শিক্ষার্থী নেই।');return}
      M=60;W=1684;
      const cols=[{w:150},{w:430,al:'left'},{w:360,al:'left'},{w:360,al:'left'},{w:130},{w:134}];
      const rows=[{head:1,fs:24,cells:['রোল নং','শিক্ষার্থীর নাম','শ্রেণি','বিভাগ','লিঙ্গ','ভর্তির বছর']}].concat(L0.map(x=>{const c=S.classes.find(z=>z.id===x.classId);return{fs:26,cells:[bn(x.roll==null?'':x.roll),String(x.name||'—'),String(c?c.name:'—'),x.grp?(divisionName(x.grp)||DIVN[x.grp]||String(x.grp)):'—',GN[x.gender]||'—',x.admYear?bn(x.admYear):'—']}}));
      const hs=cvRowH(mc,cols,rows,LH,24);
      H=Math.max(1191,M+HEADL+52+10+hs.reduce((a,b)=>a+b,0)+M);
      const xl=(F.fl==='no'?'উপবৃত্তি পায় না':'উপবৃত্তিপ্রাপ্ত')+' শিক্ষার্থীর তালিকা'+(F.fd?' — '+(divisionName(F.fd)||DIVN[F.fd]||F.fd)+' বিভাগ':'')+(F.rl?' — রোল: '+bn(String((L0[0]||{}).roll||'')):'');
      draw=c=>{const y=cvHeadL(c,W,M,img,F.fc?clsNameOf(F.fc):'সব শ্রেণি',L0.length,genLine(L0,false));c.font='600 28px '+FBN;c.fillStyle='#000';c.textAlign='center';c.fillText(xl,W/2,y+10);cvTable(c,M,y+52,cols,rows,hs,LH)};
      fname='upobritti-students.pdf';
    }else{
      const st=clsStu().find(s=>s.id===S.stu);if(!st){toast('এই শ্রেণিতে কোনো শিক্ষার্থী নেই।');return}
      const r=calc(st,cl),pos=(ranked(cl).find(x=>x.s.id===st.id)||{}).pos;M=70;W=1684;
      const info=[[isG(cl)?'বিভাগে মেধা স্থান:':'মেধা স্থান:',String(bn(pos))],['শিক্ষার্থীর নাম:',st.name],['রোল:',bn(st.roll)],...(isG(cl)?[['বিভাগ:',divLabel(st.grp)||'—']]:[]),['পিতার নাম:',st.father],['মাতার নাম:',st.mother],['অভিভাবকের মোবাইল নম্বর:',st.phone?bn(st.phone):''],['ঠিকানা / গ্রামের নাম:',st.address]];
      const J=singleList(r),U=usedParts(J),n=U.length,PF={};U.forEach(k=>PF[k]=partFull(J,k));
      const fw=200;
      const cols=n?[{w:1544-fw-n*170-170-130-130,al:'left'},{w:fw},...U.map(()=>({w:170})),{w:170},{w:130},{w:130}]:[{w:664,al:'left'},{w:220},{w:260},{w:200},{w:200}];
      const fs=n?26:28;
      const rows=[{head:1,fs,cells:['বিষয়','পূর্ণমান (পাস)',...U.map(k=>PL[k].replace(' (','\n(')+'\nপ্রাপ্ত নম্বর/মোট নম্বর'),'প্রাপ্ত নম্বর','গ্রেড','GPA']}].concat(J.map(x=>{const jd=x.joint&&x.dup;return{fs,cells:[x.sb.name+(isG(cl)?(x.x?' (৪র্থ বিষয়)':''):(x.sb.opt?' (ঐচ্ছিক)':'')),fullPass(x.sb.full),...U.map(k=>markOnly(x.parts&&x.parts[k])),x.has?bn(x.m):'—',jd?'':x.g,jd?'':bn(x.gp.toFixed(2))],fail:[false,false,...U.map(k=>!!(x.parts&&x.parts[k]&&partFail(x.parts[k]))),ownFail(x),!jd&&x.g==='F',false]}}),[{head:1,fs,cells:['মোট',bn(r.full),...U.map(()=>''),bn(r.total),r.letter,bn(r.gpa.toFixed(2))]}]);
      const hs=cvRowH(mc,cols,rows,LH,28);
      const infoL=info.map(i=>{mc.font='700 30px '+FBN;const lw=mc.measureText(i[0]+' ').width;mc.font='400 30px '+FBN;return{lab:i[0],lw,ls:cvWrap(mc,i[1]||'—',W-2*M-lw)}});
      const infoH=infoL.reduce((a,i)=>a+i.ls.length*44,0)+20;
      const pubH=rPb(RK)?66:0;
      H=Math.max(1191,M+HEADH+pubH+infoH+hs.reduce((a,b)=>a+b,0)+50+190+120+M);
      draw=c=>{let y=cvHead(c,W,M,img,cl.name);y=cvPub(c,W,M,y);c.textAlign='left';
        infoL.forEach(i=>{c.font='700 30px '+FBN;c.fillStyle='#000';c.fillText(i.lab,M,y);c.font='400 30px '+FBN;i.ls.forEach((l,k)=>{c.fillText(l,M+i.lw,y+k*44)});y+=i.ls.length*44});
        y+=20;y=cvTable(c,M,y,cols,rows,hs,LH);y+=50;
        c.textAlign='left';let x=M;
        const seg=(t,b,col)=>{c.font=(b?'700 ':'400 ')+'30px '+FBN;c.fillStyle=col||'#000';c.fillText(t,x,y);x+=c.measureText(t).width};
        seg('ফলাফল: ',1);seg(r.fail?'অনুত্তীর্ণ':'উত্তীর্ণ',0,r.fail?'#b00':'#000');seg('     GPA: ',1);seg(bn(r.gpa.toFixed(2)),0);seg('     '+(isG(cl)?'বিভাগে':'শ্রেণিতে')+' অবস্থান: ',1);seg(bn(pos),0);
        y+=190;c.strokeStyle='#000';c.lineWidth=2;c.beginPath();c.moveTo(M,y);c.lineTo(M+440,y);c.stroke();
        c.font='400 28px '+FBN;c.fillStyle='#000';c.textAlign='center';c.fillText('অভিভাবকের স্বাক্ষর',M+220,y+10);cvSign(c,W-M-460,y,460,'অধ্যক্ষ / উপাধ্যক্ষের স্বাক্ষর ও সিল')};
      fname='result-'+clsTag(cl)+'-roll-'+(String(en(st.roll)).replace(/[^\w]/g,'')||'x')+'.pdf';
    }
    const cv=document.createElement('canvas');cv.width=W;cv.height=H;const c=cv.getContext('2d');
    c.fillStyle='#fff';c.fillRect(0,0,W,H);c.textBaseline='top';
    CUTS=[];REP=null;draw(c);
    const blob=await buildPdf(toPages(cv,W,H,{fit:kind==='single',cuts:CUTS,rep:REP}));
    await dl.save({filename:fname,data:blob});
    toast('PDF সেভ হয়েছে।');
  }catch(e){if(e&&e.code==='declined')return;toast('PDF তৈরি বা সেভ করা যায়নি।')}
}
function toast(m){let t=document.getElementById('toast');if(!t){t=document.createElement('div');t.id='toast';t.style.cssText='position:fixed;left:50%;bottom:24px;transform:translateX(-50%);background:var(--tx);color:var(--bg);padding:10px 16px;border-radius:10px;z-index:99;font-size:14px;max-width:90vw;text-align:center';document.body.appendChild(t)}t.textContent=m;t.style.display='block';clearTimeout(t._h);t._h=setTimeout(()=>{t.style.display='none'},3500)}
async function rtPdf(lv){
  let dl=null;try{dl=await claude.use('downloads')}catch(e){}
  if(!dl){toast('এই ভিউতে PDF সেভ করা যাচ্ছে না।');return}
  const rows=S.routine.filter(r=>r.level===lv);
  const dates=[...new Set(rows.map(r=>r.date).filter(Boolean))].sort();
  if(!dates.length){toast('কোনো রুটিন নেই।');return}
  try{
    const cls=rtKeys(rows);
    const FB='"Noto Sans Bengali",sans-serif';
    try{await Promise.all([document.fonts.load('700 30px "Noto Sans Bengali"'),document.fonts.load('400 30px "Noto Sans Bengali"'),document.fonts.load('400 50px Amiri')])}catch(e){}
    const img=await new Promise(res=>{const i=new Image();i.onload=()=>res(i);i.onerror=()=>res(null);i.src=LOGO});
    const W=1684,SC=2,M=60,CW0=190,cw=(W-2*M-CW0)/dates.length,LH=36;
    const mc=document.createElement('canvas').getContext('2d');mc.font='400 26px '+FB;
    const gs=w=>(window.Intl&&Intl.Segmenter)?[...new Intl.Segmenter(undefined,{granularity:'grapheme'}).segment(w)].map(s=>s.segment):Array.from(w);
    const wrap=t=>{const out=[],mx=cw-24;String(t).split('\n').forEach(p=>{let ln='';p.split(' ').forEach(w=>{const ps=[];let cur='';gs(w).forEach(ch=>{if(cur&&mc.measureText(cur+ch).width>mx){ps.push(cur);cur=ch}else cur+=ch});ps.push(cur);ps.forEach((pc,k)=>{if(k===0){const x=ln?ln+' '+pc:pc;if(mc.measureText(x).width<=mx){ln=x}else{if(ln)out.push(ln);ln=pc}}else{if(ln)out.push(ln);ln=pc}})});out.push(ln)});return out};
    const grid=cls.map(n=>dates.map(d=>{const es=rows.filter(r=>rtHit(r,n)&&r.date===d).map(r=>r.subject);return wrap(es.length?es.join('\n'):'—')}));
    const rh=grid.map(r=>Math.max(...r.map(l=>l.length))*LH+30);
    const HH=104,SH=56,top=380,H=Math.max(1191,top+HH+SH+rh.reduce((a,b)=>a+b,0)+M);
    const cv=document.createElement('canvas');cv.width=W;cv.height=H;const c=cv.getContext('2d');
    c.fillStyle='#fff';c.fillRect(0,0,W,H);c.fillStyle='#000';c.textAlign='center';c.textBaseline='top';
    let y=M;
    if(img)c.drawImage(img,M,M,130,130);
    c.direction='rtl';c.font='400 20px Amiri,"Noto Naskh Arabic",serif';c.fillText('اقْرَأْ بِاسْمِ رَبِّكَ الَّذِي خَلَقَ',W/2,y);c.direction='ltr';y+=44;
        c.font='700 40px '+FB;c.fillText('দাসপাড়া আলিম মাদ্রাসা, মান্দা, নওগাঁ',W/2,y);y+=60;
    c.font='700 34px '+FB;c.fillText((lv==='dakhil'?'দাখিল':'আলিম')+' পরীক্ষার রুটিন',W/2,y);y+=54;
    c.font='400 30px '+FB;c.fillText(S.meta.exam||'পরীক্ষার নাম',W/2,y);y+=48;
    c.fillText('সময়ঃ '+(S.meta.rtTime||'এখনও নির্ধারিত হয়নি'),W/2,y);
    y=top;c.lineWidth=2;c.strokeStyle='#333';
    const colX=i=>M+(i===0?0:CW0+(i-1)*cw);
    c.fillStyle='#fff';c.fillRect(M,y,W-2*M,HH);c.fillStyle='#000';
    c.font='700 28px '+FB;c.font='700 26px '+FB;c.textAlign='right';c.fillText('তারিখ',M+CW0-14,y+10);c.textAlign='left';c.fillText('শ্রেণি',M+14,y+HH-42);c.textAlign='center';
    dates.forEach((d,i)=>{const x=colX(i+1)+cw/2;c.font='700 26px '+FB;c.fillText(bn(fmtDate(d)),x,y+22);c.font='400 24px '+FB;c.fillText('('+(DAYS[new Date(d+'T00:00:00').getDay()]||'')+')',x,y+60)});
    const ys=[y,y+HH,y+HH+SH];rh.forEach(h=>ys.push(ys[ys.length-1]+h));
    c.fillStyle='#fff';c.fillRect(M,y+HH,W-2*M,SH);c.fillStyle='#000';c.font='700 26px '+FB;c.fillText('ক্রমিক নং',M+CW0/2,y+HH+12);dates.forEach((d,i)=>c.fillText(bn(i+1),colX(i+1)+cw/2,y+HH+12));
    cls.forEach((n,ri)=>{const ry=ys[ri+2],h=rh[ri];c.font='700 28px '+FB;c.fillText(CLS12[n.n-1],M+CW0/2,ry+h/2-(n.d?32:17));if(n.d){c.font='400 24px '+FB;c.fillText('('+DIVN[n.d]+')',M+CW0/2,ry+h/2+2)}c.font='400 26px '+FB;dates.forEach((d,ci)=>{const ls=grid[ri][ci],sy=ry+(h-ls.length*LH)/2+3;ls.forEach((l,k)=>c.fillText(l,colX(ci+1)+cw/2,sy+k*LH))})});
    ys.forEach(v=>{c.beginPath();c.moveTo(M,v);c.lineTo(W-M,v);c.stroke()});c.beginPath();c.moveTo(M,y);c.lineTo(M+CW0,y+HH);c.stroke();
    for(let i=0;i<=dates.length+1;i++){const x=i===0?M:M+CW0+(i-1)*cw;c.beginPath();c.moveTo(x,y);c.lineTo(x,ys[ys.length-1]);c.stroke()}
    {const pdf=await buildPdf(toPages(cv,W,H,{fit:true}));await dl.save({filename:(lv==='dakhil'?'dakhil':'alim')+'-exam-routine.pdf',data:pdf});toast('PDF সেভ হয়েছে।');return}
    const blob=await new Promise(res=>cv.toBlob(res,'image/jpeg',0.92));
    if(!blob)throw new Error('img');
    const jpg=new Uint8Array(await blob.arrayBuffer());
    const pw=(W/SC).toFixed(2),ph=(H/SC).toFixed(2),enc=new TextEncoder(),parts=[],offs=[];let len=0;
    const push=b=>{const u=typeof b==='string'?enc.encode(b):b;parts.push(u);len+=u.length};
    const obj=(n,body)=>{offs[n]=len;push(n+' 0 obj\n'+body+'\nendobj\n')};
    push('%PDF-1.4\n');
    obj(1,'<< /Type /Catalog /Pages 2 0 R >>');
    obj(2,'<< /Type /Pages /Kids [3 0 R] /Count 1 >>');
    obj(3,'<< /Type /Page /Parent 2 0 R /MediaBox [0 0 '+pw+' '+ph+'] /Resources << /XObject << /Im0 4 0 R >> >> /Contents 5 0 R >>');
    offs[4]=len;push('4 0 obj\n<< /Type /XObject /Subtype /Image /Width '+W+' /Height '+H+' /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length '+jpg.length+' >>\nstream\n');push(jpg);push('\nendstream\nendobj\n');
    const cs='q '+pw+' 0 0 '+ph+' 0 0 cm /Im0 Do Q';
    obj(5,'<< /Length '+cs.length+' >>\nstream\n'+cs+'\nendstream');
    const xo=len;let x='xref\n0 6\n0000000000 65535 f \n';for(let i=1;i<=5;i++)x+=String(offs[i]).padStart(10,'0')+' 00000 n \n';
    push(x+'trailer\n<< /Size 6 /Root 1 0 R >>\nstartxref\n'+xo+'\n%%EOF');
    await dl.save({filename:(lv==='dakhil'?'dakhil':'alim')+'-exam-routine.pdf',data:new Blob(parts,{type:'application/pdf'})});
    toast('PDF সেভ হয়েছে।');
  }catch(e){if(e&&e.code==='declined')return;toast('PDF তৈরি বা সেভ করা যায়নি।')}
}
function routineEdit(){const r=S.routine.find(x=>x.id===S.er);if(!r||!S.isAdmin)return'';
  return`<div class="card edc noprint" style="border:2px solid var(--ac)"><h2>✏️ রুটিন আপডেট</h2><div class="row"><div><label>স্তর *</label><select id="erv"><option value="dakhil"${r.level==='dakhil'?' selected':''}>দাখিল</option><option value="alim"${r.level==='alim'?' selected':''}>আলিম</option></select></div><div><label>শ্রেণি *</label><select id="erc">${CLS12.map((n,i)=>`<option value="${i+1}"${String(r.cls)===String(i+1)?' selected':''}>${n}</option>`).join('')}</select></div><div><label>বিভাগ (৯ম–১২শ; সবার জন্য এক হলে ফাঁকা রাখুন)</label><select id="erdv">${divOpts(r.div||'','সব বিভাগ / প্রযোজ্য নয়')}</select></div></div><div class="row"><div><label>তারিখ *</label><input id="erd" type="date" value="${esc(r.date)}"></div><div><label>বিষয় *</label><input id="ers" value="${esc(r.subject)}" autocomplete="off"></div></div><div id="ermsg" class="fail" style="min-height:22px;margin-top:6px"></div><button class="btn" data-a="saveRoutine">💾 সংরক্ষণ</button> <button class="btn s" data-a="cancelRoutine">✖️ বাতিল</button></div>`}
function rtMatrix(lv){
  const ad=S.isAdmin,cl=[];
  const rows=S.routine.filter(r=>r.level===lv);cl.push(...rtKeys(rows));
  const dates=[...new Set(rows.map(r=>r.date).filter(Boolean))].sort();
  const tm=S.meta.rtTime;
  const head=`<div class="noprint" style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;margin-bottom:6px"><b style="font-size:17px">${lv==='dakhil'?'📘 দাখিল পরীক্ষা':'📗 আলিম পরীক্ষা'}</b><button class="btn" style="margin:0" data-a="rtPdf" data-lv="${lv}">📄 PDF সেভ করুন</button></div><div class="hd" style="position:relative;padding:0 82px"><img src="${LOGO}" alt="" style="position:absolute;left:0;top:0;width:72px;height:72px"><div dir="rtl" lang="ar" style="font-family:'Amiri','Noto Naskh Arabic',serif;font-size:12px;line-height:1.7;margin-bottom:4px">اقْرَأْ بِاسْمِ رَبِّكَ الَّذِي خَلَقَ</div><b>দাসপাড়া আলিম মাদ্রাসা, মান্দা, নওগাঁ</b><div style="font-size:16px;font-weight:600">${lv==='dakhil'?'দাখিল':'আলিম'} পরীক্ষার রুটিন</div>${esc(S.meta.exam||'পরীক্ষার নাম')}<div style="margin-top:4px"><b style="display:inline;font-size:inherit">⏰ সময়ঃ</b> ${esc(tm||'এখনও নির্ধারিত হয়নি')}</div></div>`;
  if(!dates.length)return`<div class="card">${head}<p class="mu" style="margin:0">কোনো রুটিন নেই।</p></div>`;
  return`<div class="card">${head}<div class="tw"><table class="rt"><tr><th style="min-width:120px;padding:4px 10px;background-image:linear-gradient(to bottom right,transparent calc(50% - 1px),var(--tx) 50%,transparent calc(50% + 1px))"><div style="text-align:right">তারিখ</div><div style="text-align:left">শ্রেণি</div></th>${dates.map(d=>`<th>${bn(esc(fmtDate(d)))}<div class="mu" style="font-weight:400">(${DAYS[new Date(d+'T00:00:00').getDay()]||''})</div></th>`).join('')}</tr><tr><th>ক্রমিক নং</th>${dates.map((d,i)=>`<th>${bn(i+1)}</th>`).join('')}</tr>${cl.map(n=>`<tr><th>${rtLab(n)}</th>${dates.map(d=>{const es=rows.filter(r=>rtHit(r,n)&&r.date===d);return`<td style="overflow-wrap:anywhere;word-break:break-word">${es.length?es.map(r=>esc(r.subject)+(ad?` <span class="noprint" style="white-space:nowrap"><button class="btn s t noprint" data-a="editRoutine" data-id="${esc(r.id)}" style="padding:0 6px" title="আপডেট">✏️</button> <button class="btn d noprint" data-a="delRoutine" data-id="${esc(r.id)}" style="padding:0 6px;border:0;background:#fde8e6;background:color-mix(in srgb,var(--bad) 16%,var(--card))" title="মুছুন">${S.ask===r.id?'⚠️ নিশ্চিত?':'🗑️'}</button></span>`:'')).join('<br>'):'—'}</td>`}).join('')}</tr>`).join('')}</table></div></div>`;
}
V.routine=function(){
  const ad=S.isAdmin;
  const tcard=ad?`<div class="card edc noprint"><h2>⏰ পরীক্ষার নাম ও সময়</h2><div class="row"><div><label>পরীক্ষার নাম</label><input data-meta="exam" value="${esc(S.meta.exam)}" placeholder="যেমন: অর্ধ-বার্ষিক - ২০২৬ ইং" autocomplete="off"></div><div><label>পরীক্ষার সময় (দাখিল / আলিম)</label><input data-meta="rtTime" value="${esc(S.meta.rtTime)}" placeholder="যেমন: সকাল ১০:০০ – দুপুর ১:০০" autocomplete="off"></div></div></div>`:'';
  const add=ad?`<div class="card edc noprint"><h2>➕ নতুন রুটিন</h2><div class="row"><div><label>স্তর *</label><select id="rv"><option value="dakhil">দাখিল</option><option value="alim">আলিম</option></select></div><div><label>শ্রেণি *</label><select id="rc">${CLS12.map((n,i)=>`<option value="${i+1}">${n}</option>`).join('')}</select></div><div><label>বিভাগ (৯ম–১২শ; সবার জন্য এক হলে ফাঁকা রাখুন)</label><select id="rdv">${divOpts('','সব বিভাগ / প্রযোজ্য নয়')}</select></div></div><div class="row"><div><label>তারিখ *</label><input id="rd" type="date"></div><div><label>বিষয় *</label><input id="rs" autocomplete="off"></div></div><div id="rmsg" class="fail" style="min-height:22px;margin-top:6px"></div><button class="btn" data-a="addRoutine">➕ রুটিনে যোগ করুন</button></div>`:'';
  return routineEdit()+tcard+add+rtMatrix('dakhil')+rtMatrix('alim');
};
document.addEventListener('change',e=>{if(e.target.id==='rv_off'){const c=$('#rc');if(c)c.innerHTML=(e.target.value==='alim'?[10,11]:[8,9]).map(i=>`<option value="${i+1}">${CLS12[i]}</option>`).join('')}});
document.addEventListener('click',e=>{if(!e.target.closest('#pfw')){const p=$('#pf');if(p)p.style.display='none'}});
V.profile=function(){
  const m=S.isAdmin?null:meUser();
  const row=(l,v)=>`<tr><th class="l" style="width:200px">${l}</th><td class="l">${esc(v||'—')}</td></tr>`;
  const body=`<div class="card"><h2>👤 আমার তথ্য</h2><div class="tw"><table>${S.isAdmin?row('নাম','অ্যাডমিন')+row('ইমেইল',S.admEmail||ADMIN_EMAIL)+row('ভূমিকা','অ্যাডমিন'):(m?row('নাম',m.tname)+row('পদবি',m.desig)+row('বিষয় ও শ্রেণি',assignTxt(m))+row('ইমেইল/মোবাইল',m.email)+row('ভূমিকা','ইউজার'):`<tr><td colspan="2"><span class="sk sk-line"></span><span class="sk sk-line w70"></span><span class="sk sk-line w40"></span></td></tr>`)}</table></div></div>`;
  return`<div class="card fp-page sub-page"><div class="extra-hd noprint"><h2>👤 আমার প্রোফাইল</h2></div><div class="fp-scroll"><div class="fp-body">${body}</div></div></div>`;
};
function fillProfile(){return;
  const m=S.isAdmin?null:meUser();
  const nm=S.isAdmin?'অ্যাডমিন':((m&&m.tname)||'প্রোফাইল');
  {const p=$('#pfb');if(p)p.textContent='👤 '+nm;}
  const row=(l,v)=>`<div style="padding:4px 0"><span class="mu">${l}</span><div><b>${esc(v||'—')}</b></div></div>`;
  $('#pf').innerHTML=S.isAdmin?row('নাম','অ্যাডমিন')+row('ইমেইল',S.admEmail||ADMIN_EMAIL):(m?row('নাম',m.tname)+row('পদবি',m.desig)+row('বিষয় ও শ্রেণি',assignTxt(m))+row('ইমেইল/মোবাইল',m.email):'<div class="sk sk-line"></div><div class="sk sk-line w70"></div>');
}
// নতুন বছর এলে শ্রেণি উন্নীতকরণের নোটিফিকেশন (শেষবার সম্পন্ন করা বছর meta.promoYear-এ থাকে; শুরু ২০২৬)
const promoDue=()=>!!S.isAdmin&&S.ready>=4&&new Date().getFullYear()>(Number(S.meta.promoYear)||2026);
function sklHTML(){
  const f='<div class="skl2-f"><span class="sk skl2-lb"></span><span class="sk skl2-in"></span></div>'.repeat(4);
  const st='<div class="skl2-stat"><span class="sk skl2-ic"></span><div class="skl2-tx"><span class="sk skl2-s"></span><span class="sk skl2-l"></span></div></div>'.repeat(4);
  const row='<div class="skl2-tr">'+'<span class="sk"></span>'.repeat(5)+'</div>';
  return`<div class="ldg skl" role="status" aria-busy="true" aria-label="ডাটা লোড হচ্ছে"><div class="skl2"><div class="skl2-crumb"><span class="sk skl2-cb"></span></div><div class="skl2-panel"><div class="skl2-head"><span class="sk skl2-ic"></span><div class="skl2-tx"><span class="sk skl2-t"></span><span class="sk skl2-s"></span></div><span class="sk skl2-btn"></span></div></div><div class="skl2-panel"><div class="skl2-filters">${f}</div></div><div class="skl2-stats">${st}</div><div class="skl2-panel"><div class="skl2-table">${row.repeat(6)}</div></div></div></div>`;
}
function render(){
  if(S.tab==='routine'){S.examTab='routine';S.tab='examactivity'}
  if(S.tab==='students'||S.tab==='promo'){S.studentTab=S.tab==='promo'?'promo':'enrollment';S.tab='list'}
  if(S.tab==='staffadd'){S.staffTab='add';S.tab='staff'}
  fix();
  const h1=$('#hdr');
  const setHdr=v=>{if(h1)h1.style.display=v};
  const breadcrumb=$('#breadcrumb');
  const setBc=v=>{if(breadcrumb)breadcrumb.style.display=v};
  {const ta=$('.topbar-actions');if(ta)ta.style.display='none'}
  if(!S.auth){setHdr('none');setBc('none');$('#nav').innerHTML='';if(!$('#lf'))$('#app').innerHTML=loginView();return}
  if(S.db&&S.ready<4){setHdr('none');setBc('none');$('#nav').innerHTML='';if(!$('#app .ldg'))$('#app').innerHTML=sklHTML();return}
  setHdr('');setBc('');
  if(breadcrumb){
    const tabNames={academic:'একাডেমিক',list:'শিক্ষার্থী ব্যবস্থাপনা',extracurricular:'সহ-পাঠক্রমিক',office:'অফিস ব্যবস্থাপনা',formportal:'ফরম পোর্টাল',exam:'পরীক্ষা ওভারভিউ',examactivity:'পরীক্ষা কার্যক্রম',resultmanagement:'ফলাফল ব্যবস্থাপনা',staff:'শিক্ষক / কর্মচারী ব্যবস্থাপনা',committee:'পরিচালনা কমিটি',finance:'অর্থ ও হিসাব ব্যবস্থাপনা',notice:'নোটিশ',profile:'প্রোফাইল',admin:'সেটিংস',students:'নতুন শিক্ষার্থী',classes:'শ্রেণি ও বিষয়',promo:'শ্রেণি উন্নীতকরণ',marks:'নম্বর ইনপুট',pending:'নম্বর ইনপুট না দেওয়ার তালিকা',result:'শ্রেণির ফলাফল',single:'ব্যক্তিগত রেজাল্ট'};
    let path;
    if(S.tab==='dashboard'){path=[['dashboard','ড্যাশবোর্ড']]}
    else{
      path=[['dashboard','ড্যাশবোর্ড'],[S.tab,tabNames[S.tab]||'বর্তমান পেজ']];
      if(S.tab==='extracurricular'){const eg=EXTRA_G.find(g=>g.id===S.extraTab);if(eg)path.push(['extracurricular',eg.t])}
      if(S.tab==='formportal'){const ff=FP_F.find(f=>f.id===S.fpf);if(ff)path.push(['formportal',ff.t])}
      if(S.tab==='office'){const og=OFF_G.find(g=>g.id===S.officeTab);if(og)path.push(['office',og.t])}
      if(S.tab==='academic'){const al={classgroups:'শ্রেণি ও বিভাগ',curriculum:'কারিকুলাম ও বিষয়',optional:'ঐচ্ছিক ও ৪র্থ বিষয় নির্বাচন',routine:'ক্লাস রুটিন',onanno:'অন্যান্য'};if(al[S.academicTab])path.push(['academic',al[S.academicTab]])}
      if(S.tab==='list'&&S.studentTab){const sl={enrollment:'ভর্তি ও নিবন্ধন',list:'শিক্ষার্থী প্রোফাইল ও তালিকা',attendance:'শিক্ষার্থী উপস্থিতি',promo:'শ্রেণি উন্নীতকরণ',alumni:'অ্যালামনাই',upobritti:'উপবৃত্তিপ্রাপ্ত',onanno:'অন্যান্য'};if(sl[S.studentTab])path.push(['list',sl[S.studentTab]])}
      if(S.tab==='examactivity'&&S.examTab){const el={routine:'পরীক্ষার রুটিন',hall:'এক্সাম হল সেটআপ',duty:'কক্ষ পরিদর্শক সেটআপ',fee:'পরীক্ষার ফি',onanno:'অন্যান্য'};if(el[S.examTab])path.push(['examactivity',el[S.examTab]])}
      if(S.tab==='resultmanagement'&&S.rmAtt)path.push(['resultmanagement','পরীক্ষার্থী হাজিরা']);
      if(S.tab==='resultmanagement'&&S.rmOn)path.push(['resultmanagement','অন্যান্য']);
      if(S.tab==='staff'){const sl={list:'শিক্ষক / কর্মচারী তালিকা',add:'নতুন শিক্ষক / কর্মচারী',onanno:'অন্যান্য'};if(sl[S.staffTab])path.push(['staff',sl[S.staffTab]])}
      if(S.tab==='committee'){const cl={members:'সদস্য তালিকা',meetings:'সভাসমূহ',regulation:'রেজুলেশন',onanno:'অন্যান্য'};if(cl[S.committeeTab])path.push(['committee',cl[S.committeeTab]])}
      if(S.tab==='finance'){const fl={income:'আয়-ব্যয়',due:'বকেয়া',report:'রিপোর্ট',onanno:'অন্যান্য'};if(fl[S.financeTab])path.push(['finance',fl[S.financeTab]])}
      if(['marks','pending','result','single'].includes(S.tab)){const rnl={marks:'নম্বর ইনপুট',pending:'নম্বর ইনপুট না দেওয়ার তালিকা',result:'শ্রেণির ফলাফল',single:'ব্যক্তিগত রেজাল্ট'};path=[['dashboard','ড্যাশবোর্ড'],['resultmanagement','ফলাফল ব্যবস্থাপনা'],[S.tab,rnl[S.tab]]]}
    }
    breadcrumb.innerHTML=path.map(([tab,label],i)=>{
      const last=i===path.length-1;
      const item=last?'<button type="button" class="bc-current" aria-current="page" data-tab="'+esc(tab)+'">'+esc(label)+'</button>':'<button type="button" data-tab="'+esc(tab)+'">'+esc(label)+'</button>';
      return i?'<span class="bc-sep" aria-hidden="true">›</span>'+item:item;
    }).join('');
  }
  if(!S.isAdmin&&['admin','students','promo','pending','staff','staffadd'].includes(S.tab))S.tab='list';
  {const a=$('#adm');if(a)a.style.display=S.isAdmin?'':'none'}
  {const p=$('#pfb');if(p){p.style.display=S.isAdmin?'none':'';p.classList.toggle('on',S.tab==='profile')}}
  fillProfile();
  const sidebarKeys=new Set(NAVG.flatMap(g=>g[1]));
  var __nsc=$('#nav')&&$('#nav').querySelector('.nav-scroll'),__nst=__nsc?__nsc.scrollTop:0,__nsl=__nsc?__nsc.scrollLeft:0,__nnav=$('#nav')?$('#nav').scrollLeft:0;
  $('#nav').innerHTML=`<div class="nav-brand"><img src="${LOGO}" alt=""><b>দাসপাড়া আলিম মাদ্রাসা</b><span>শিক্ষাবর্ষ ${bn(new Date().getFullYear())}</span></div>`+`<button type="button" class="nav-x" aria-label="মেনু বন্ধ করুন">✕</button>`+`<div class="nav-scroll">`+TABS.filter(t=>sidebarKeys.has(t[0])&&(S.isAdmin||!['profile','staff','staffadd'].includes(t[0]))).map((t,i,L)=>navHead(t,i,L)+`<button data-tab="${t[0]}" class="${S.tab===t[0]||(t[0]==='resultmanagement'&&RM_TABS[S.tab])?'on':''}">${t[1].replace(' ',' ')}${t[0]==='pending'&&allDone()!==null?(allDone()?'<span style="margin-left:8px">✅</span>':'<span title="যতগুলো শ্রেণিতে নম্বর বাকি" style="display:inline-block;margin-left:8px;min-width:20px;height:20px;padding:0 5px;border-radius:10px;background:#e53935;color:#fff;font-size:12px;font-weight:700;line-height:20px;text-align:center;vertical-align:middle">'+bn(incClasses().length)+'</span>'):''}${t[0]==='promo'&&promoDue()?'<span title="নতুন বছর" style="margin-left:8px">🔔</span>':''}${t[0]==='marks'&&missCount()?'<span style="position:absolute;top:-6px;right:-4px;min-width:19px;height:19px;padding:0 5px;border-radius:10px;background:#e53935;color:#fff;font-size:11px;font-weight:700;line-height:19px;text-align:center;box-shadow:0 0 0 2px var(--bg)">'+(missCount()>99?'১০০+':bn(missCount()))+'</span>':''}</button>`+navSub(t[0])).join('')+`</div><div class="nav-foot">${S.isAdmin?`<button type="button" data-tab="admin" class="${S.tab==='admin'?'on':''}">⚙️ সেটিংস</button>`:''}<button type="button" class="nav-lo" data-a="logout">🚪 লগআউট</button></div>`;
  {const __ns2=$('#nav')&&$('#nav').querySelector('.nav-scroll');if(__ns2){__ns2.scrollTop=__nst;__ns2.scrollLeft=__nsl}if($('#nav'))$('#nav').scrollLeft=__nnav}
  {const nv=$('#nav');const on=nv&&nv.querySelector('button.on');if(nv){const all=nv.querySelectorAll('button');const idx=on?Array.prototype.indexOf.call(all,on):-1;const prev=nv.dataset.onidx;if(prev!==undefined&&prev!==String(idx)&&on)on.classList.add('sel-anim');nv.dataset.onidx=String(idx)}}
  if(!S.db){$('#app').innerHTML=empty('ডাটাবেস চালু করা যায়নি। ইন্টারনেট সংযোগ দেখে পেজ রিলোড করুন (Firebase-এ Anonymous সাইন-ইন চালু আছে কিনা দেখুন)।');return}
  if(S.ready<4){$('#app').innerHTML=sklHTML();return}
  let __b=V[S.tab]();
  {const rl={marks:['✏️','নম্বর ইনপুট'],pending:['⏳','নম্বর ইনপুট না দেওয়ার তালিকা'],result:['🏆','শ্রেণির ফলাফল'],single:['🧾','ব্যক্তিগত রেজাল্ট']}[S.tab];
  if(rl)__b=`<div class="card fp-page sub-page"><div class="extra-hd noprint"><h2>${rl[0]} ${rl[1]}</h2><button type="button" class="btn s" data-a="rmBack">⬅️ পিছনে</button></div><div class="fp-scroll"><div class="fp-body">${__b}</div></div></div>`}
  $('#app').innerHTML=__b;
  if(S.tab==='admin'||S.tab==='staff')applyUq();
  applyPager();
}
function safeRender(){if(!S.auth)return;const a=document.activeElement;if(a&&a.classList&&(a.classList.contains('mk')||a.classList.contains('pk')||a.classList.contains('pr')||a.closest('.edc'))){S.dirty=true;return}render()}
const sub=(name,fn)=>{let first=true;S.db.collection(name).onSnapshot(s=>{fn(s);if(first){first=false;S.ready++}safeRender()},()=>{if(first){first=false;S.ready++}safeRender()})};

document.addEventListener('focusout',e=>{if(e.target.classList&&e.target.classList.contains('mk')&&S.dirty){S.dirty=false;setTimeout(()=>{if(!(document.activeElement&&document.activeElement.classList.contains('mk')))render()},50)}});
document.addEventListener('change',async e=>{
  const t=e.target;
  if(t.dataset.optStudent){
    if(!S.isAdmin)return;
    const student=S.students.find(s=>s.id===t.dataset.optStudent);if(!student)return;
    try{const rest=Object.assign({},student);delete rest.id;rest.opt4=t.value;await S.db.doc('students/'+student.id).set(rest);toast('ঐচ্ছিক/৪র্থ বিষয় সংরক্ষণ হয়েছে।')}catch(err){alert('সংরক্ষণ হয়নি: '+(err&&err.message||'অনুমতি নেই'))}
    return}
  if(t.dataset.sel==='pto'){S.pto=t.value;render();return}
  if(t.dataset.sel){S[t.dataset.sel]=t.value;if(t.dataset.sel==='cls'){S.sub='';S.stu='';S.rl='';S.lg='';S.optionalStudent=''}if(t.dataset.sel==='optionalGrp'||t.dataset.sel==='optionalCls')S.optionalStudent='';if(t.dataset.sel==='lg')S.rl='';if(t.dataset.sel==='upoCls'||t.dataset.sel==='upoDiv')S.upoRl='';render();return}
  if(t.dataset.meta){if(!S.isAdmin)return;await S.db.doc('meta/info').set(Object.assign({},S.meta,{[t.dataset.meta]:t.value}));return}
  if(t.classList.contains('mk')){
    const c=curCls(),sb=c.subjects.find(x=>x.id===S.sub),id=t.dataset.stu+'_'+sb.id,v=t.value.trim();
    if(!S.isAdmin){const ms=S.students.find(s=>s.id===t.dataset.stu);if(!canMark(c,sb)||!ms||!stuOk(meUser(),c,sb,ms)){render();return}}
    const part=t.dataset.part;
    try{
      if(part){
        const revert=()=>{const o=partVal(id,part);t.value=o!=null?bn(o):''};
        if(v!==''){const raw=en(v);
          if(!/^(\d+(\.\d*)?|\.\d+)$/.test(raw)){revert();toast('শুধু সংখ্যা লিখুন (বাংলা বা ইংরেজি)।');return}
          let n=parseFloat(raw);
          if(partKeys(sb).length){if(n>sb.parts[part]){n=sb.parts[part];toast(PN[part]+'-এর পূর্ণমান '+bn(sb.parts[part])+'-এর বেশি দেওয়া যাবে না।')}}
          else{let o=0;t.closest('tr').querySelectorAll('input.mk[data-part]').forEach(i=>{if(i!==t)o+=parseFloat(en(i.value.trim()))||0});const room=Math.max(0,Math.round((sb.full-o)*100)/100);if(n>room){n=room;toast('মোট নম্বর পূর্ণমান '+bn(sb.full)+'-এর বেশি হতে পারবে না।')}}
          t.value=bn(n)}
        const tr=t.closest('tr'),d={};
        tr.querySelectorAll('input.mk[data-part]').forEach(i=>{const x=parseFloat(en(i.value.trim()));if(!isNaN(x))d[i.dataset.part]=x});
        const L=Object.values(d),sum=Math.round(L.reduce((a,b)=>a+b,0)*100)/100,cell=tr.querySelector('.mtot');
        if(cell)cell.textContent=L.length?bn(sum):'—';
        if(!L.length)await S.db.doc('marks/'+id).delete();
        else await S.db.doc('marks/'+id).set(Object.assign({studentId:t.dataset.stu,classId:c.id,subjectId:sb.id,marks:sum},d));
        return}
      if(v===''){await S.db.doc('marks/'+id).delete()}
      else{const raw=en(v);
        if(!/^(\d+(\.\d*)?|\.\d+)$/.test(raw)){const o=S.marks[id];t.value=o!=null?bn(o):'';toast('শুধু সংখ্যা লিখুন (বাংলা বা ইংরেজি)।');return}
        let n=parseFloat(raw);if(n>sb.full){n=sb.full;toast('পূর্ণমান '+bn(sb.full)+'-এর বেশি দেওয়া যাবে না।')}t.value=bn(n);await S.db.doc('marks/'+id).set({studentId:t.dataset.stu,classId:c.id,subjectId:sb.id,marks:n})}
    }catch(err){alert('সংরক্ষণ হয়নি: '+(err&&err.message||'অনুমতি নেই'))}
  }
});
const CFM={delStu:'d',delStaff:'d',delNotice:'d',delClass:'d',delRoutine:'d',delUser:'d',deleteCurriculum:'d',deleteDivision:'d',deleteOptionalStudent:'d',delSel:'d',delSelStaff:'d',clearMarks:'d',clearAllMk:'d'};
function cfInfo(a,id,b=null){
  const R=[],nm=(arr,f)=>{const n=arr.length,t=arr.slice(0,5).map(f).join('، ');return t+(n>5?' ও আরও '+bn(n-5)+' জন':'')};
  const cn=cid=>{const c=S.classes.find(x=>x.id===cid);return c?c.name:'—'};
  if(a==='editOptionalStudent'||a==='deleteOptionalStudent'){
    const s=S.students.find(x=>x.id===id),c=s&&S.classes.find(x=>x.id===s.classId),sb=c&&c.subjects.find(x=>x.id===s.opt4);
    if(s)R.push(['শিক্ষার্থী',s.name],['রোল',bn(s.roll||'—')],['বিষয়',sb?.name||'বাছাই করা হয়নি']);
  }
  if(a==='editCurriculum'||a==='saveCurriculumUpdate'||a==='deleteCurriculum'){
    const cid=b?.dataset.cid||id,c=S.classes.find(x=>x.id===cid),sid=b?.dataset.sid,s=c?.subjects.find(x=>x.id===sid);
    if(c)R.push(['শ্রেণি',c.name]);if(s)R.push(['বিষয়',s.name],['পূর্ণমান',bn(s.full||0)+'']);
  }
  else if(a==='editDivision'||a==='saveDivisionUpdate'||a==='deleteDivision'){
    const d=S.divisions.find(x=>x.id===id);if(d)R.push(['বিভাগ',d.name]);
  }
  else if(a==='editStu'||a==='delStu'){const s=S.students.find(x=>x.id===id);if(s){R.push(['নাম',s.name],['শ্রেণি',cn(s.classId)],['রোল',bn(s.roll||'—')])}}
  else if(a==='editStaff'||a==='delStaff'){const x=people().find(p=>p.u.id===id);if(x){R.push(['নাম',x.u.tname||'—'],['পদবি',x.u.desig||'—']);if(x.mob)R.push(['মোবাইল',bn(x.mob)])}}
  else if(a==='editUser'||a==='delUser'){const u=S.users.find(x=>x.id===id);if(u){R.push(['নাম',u.tname||'—']);if(u.mobile)R.push(['মোবাইল',bn(u.mobile)]);if(u.desig)R.push(['পদবি',u.desig])}}
  else if(a==='editNotice'||a==='delNotice'){const n=S.notices.find(x=>x.id===id);if(n)R.push(['শিরোনাম',n.title],['তারিখ',fmtMs(n.created)])}
  else if(a==='editClass'||a==='delClass'){const c=S.classes.find(x=>x.id===id);if(c)R.push(['শ্রেণি',c.name],['বিষয়',bn((c.subjects||[]).length)+' টি'],['শিক্ষার্থী',bn(S.students.filter(s=>s.classId===id).length)+' জন'])}
  else if(a==='editRoutine'||a==='delRoutine'){const r=S.routine.find(x=>x.id===id);if(r)R.push(['বিষয়',r.subject||'—'],['শ্রেণি',bn(r.cls||'—')],['তারিখ',r.date?bn(fmtDate(r.date)):'—'])}
  else if(a==='delSel'){const L=curListIds().filter(x=>S.dsel[x]).map(x=>S.students.find(s=>s.id===x)).filter(Boolean),c=curCls();R.push(['শ্রেণি',c?c.name:'—'],['নির্বাচিত',bn(L.length)+' জন'],['নাম',nm(L,s=>s.name)])}
  else if(a==='delSelStaff'){const L=curStaffIds().filter(x=>S.ssel[x]).map(x=>people().find(p=>p.u.id===x)).filter(Boolean);R.push(['নির্বাচিত',bn(L.length)+' জন'],['নাম',nm(L,x=>x.u.tname||'—')])}
  else if(a==='clearMarks'){const c=S.classes.find(x=>x.id===S.pf)||curCls();if(c)R.push(['শ্রেণি',c.name],['কী মুছবে','এই শ্রেণির সব নম্বর'])}
  else if(a==='clearAllMk'){const c=curCls(),sb=c&&c.subjects.find(x=>x.id===S.sub);if(c)R.push(['শ্রেণি',c.name],['বিষয়',sb?sb.name:'—'])}
  return R.length?'<div class="cfx">'+R.map(r=>'<div><span>'+esc(r[0])+'</span><b>'+esc(String(r[1]))+'</b></div>').join('')+'</div>':''
}
function openCurriculumModal(cid='',sid=''){
  const c=cid?(S.classes.find(x=>x.id===cid)||null):null;
  const s=c&&sid?c.subjects.find(x=>x.id===sid):null;
  const classOptions=S.classes.map(x=>`<option value="${esc(x.id)}"${c&&x.id===c.id?' selected':''}>${esc(x.name)}</option>`).join('');
  const cq=s?.parts?.cq??50,mcq=s?.parts?.mcq??25,pr=s?.parts?.pr??25;
  const o=document.createElement('div');
  o.className='cfo noprint';o.setAttribute('role','dialog');o.setAttribute('aria-modal','true');
  o.innerHTML=`<div class="cfb" style="max-width:620px;text-align:left"><div class="pop-hd"><span class="cfi" style="text-align:center">${s?'✏️':'➕'}</span><h3>${s?'বিষয় আপডেট':'কারিকুলাম ও বিষয় যোগ করুন'}</h3><button type="button" class="btn s xl-close pop-x">✖️ বন্ধ করুন</button></div><hr class="pop-hr">
    <div class="row"><div><label>শ্রেণি *</label><select id="cmClass" required><option value="">শ্রেণি বাছাই করুন</option>${classOptions}</select></div><div><label>বিভাগ *</label><select id="cmDivision" required>${customDivisionOptions(s?.grp||'',true,'বিভাগ বাছাই করুন')}</select></div></div>
    <div class="row"><div><label>বিষয়ের নাম *</label><input id="cmName" value="${esc(s?.name||'')}" placeholder="যেমন: বাংলা"></div><div><label>পূর্ণমান (স্বয়ংক্রিয়)</label><input id="cmFull" type="number" value="${esc((s?.full||(cq+mcq+pr))||100)}" readonly></div></div>
    <div class="row"><div><label>সৃজনশীল (CQ)</label><input id="cmCQ" type="number" min="0" value="${esc(cq)}"></div><div><label>বহুনির্বাচনি (MCQ)</label><input id="cmMCQ" type="number" min="0" value="${esc(mcq)}"></div><div><label>ব্যবহারিক (Practical)</label><input id="cmPR" type="number" min="0" value="${esc(pr)}"></div></div>
    <fieldset style="border:1px solid var(--bd);border-radius:10px;padding:10px;margin:8px 0"><legend style="padding:0 6px;font-size:13px;color:var(--mu);font-weight:700">পাসের ধরন</legend><div style="display:flex;flex-wrap:wrap;gap:14px"><label style="display:flex;align-items:center;gap:6px;margin:0"><input type="radio" name="cmPass" value="combined"${s?.passType!== 'separate'?' checked':''} style="width:auto"> সম্মিলিত পাস (একত্রে)</label><label style="display:flex;align-items:center;gap:6px;margin:0"><input type="radio" name="cmPass" value="separate"${s?.passType==='separate'?' checked':''} style="width:auto"> আলাদা পাস (পৃথক)</label></div></fieldset>
    <label style="display:flex;align-items:center;gap:8px;margin:10px 0"><input id="cmOptional" type="checkbox" style="width:auto"${s?.opt?' checked':''}> ঐচ্ছিক/৪র্থ বিষয়</label>
    <div id="cmMsg" class="fail" style="min-height:22px"></div>
    <div class="cfa"><button type="button" class="btn" id="cmSave">${s?'💾 আপডেট করুন':'💾 যোগ করুন'}</button><button type="button" class="btn s xl-close" id="cmCancel">✖️ বাতিল</button></div></div>`;
  document.body.appendChild(o);
  const close=()=>o.remove();
  o.addEventListener('click',ev=>{if(ev.target===o)close()});
  o.querySelector('#cmCancel').addEventListener('click',close);
  const calc=()=>{const cq=Number(o.querySelector('#cmCQ').value||0),mcq=Number(o.querySelector('#cmMCQ').value||0),pr=Number(o.querySelector('#cmPR').value||0);o.querySelector('#cmFull').value=String(Math.round((cq+mcq+pr)*100)/100)};
  ['cmCQ','cmMCQ','cmPR'].forEach(id=>o.querySelector('#'+id).addEventListener('input',calc));
  o.querySelector('#cmSave').addEventListener('click',async()=>{
    if(!S.isAdmin)return;
    const cid=o.querySelector('#cmClass').value,name=o.querySelector('#cmName').value.trim(),cq=Number(o.querySelector('#cmCQ').value||0),mcq=Number(o.querySelector('#cmMCQ').value||0),pr=Number(o.querySelector('#cmPR').value||0),passType=o.querySelector('input[name="cmPass"]:checked')?.value||'combined',div=o.querySelector('#cmDivision').value,opt=o.querySelector('#cmOptional').checked,msg=o.querySelector('#cmMsg');
    const show=m=>{msg.textContent=m};
    if(!cid){show('শ্রেণি বাছাই করুন।');return}if(!div){show('বিভাগ বাছাই করুন।');return}if(!name){show('বিষয়ের নাম লিখুন।');return}if([cq,mcq,pr].some(n=>!Number.isFinite(n)||n<0)){show('CQ, MCQ ও ব্যবহারিকের মান সঠিক নয়।');return}
    const cl=S.classes.find(x=>x.id===cid);if(!cl){show('শ্রেণি পাওয়া যায়নি।');return}
    if(s&&cid!==c.id){show('বিষয় আপডেট শুধু '+c.name+' শ্রেণিতে করা যাবে।');return}
    if((cl.subjects||[]).some(x=>x.id!==sid&&subKey(x.name)===subKey(name)&&(!div||!x.grp||x.grp===div))){show('এই শ্রেণিতে বিষয়টি আগে থেকেই আছে।');return}
    const full=cq+mcq+pr,subjects=[...(cl.subjects||[])];
    if(s){const i=subjects.findIndex(x=>x.id===sid);if(i>=0)subjects[i]=Object.assign({},subjects[i],{name,full,opt,grp:div,parts:{cq,mcq,pr},passType})}
    else subjects.push({id:rid(),name,full,opt,grp:div,parts:{cq,mcq,pr},passType});
    try{await S.db.doc('classes/'+cid).set({name:cl.name,base:cl.base||cl.name,div:cl.div||'',subjects});close();render();toast(s?'বিষয় আপডেট হয়েছে।':'বিষয় সংরক্ষণ হয়েছে।')}catch(err){show('সংরক্ষণ হয়নি: '+(err&&err.message||'অনুমতি নেই'))}
  });
  o.querySelector(s?'#cmName':'#cmName').focus();
}
function openOptionalModal(studentId){
  const s=S.students.find(x=>x.id===studentId);if(!s)return;
  const c=S.classes.find(x=>x.id===s.classId);if(!c)return;
  const opts=(c.subjects||[]).filter(o=>o.opt&&(!s.grp||!o.grp||o.grp===s.grp));
  const o=document.createElement('div');o.className='cfo noprint';o.setAttribute('role','dialog');o.setAttribute('aria-modal','true');
  o.innerHTML=`<div class="cfb" style="max-width:520px;text-align:left"><div class="pop-hd"><span class="cfi" style="text-align:center">🎯</span><h3>ঐচ্ছিক / ৪র্থ বিষয় আপডেট</h3><button type="button" class="btn s xl-close pop-x">✖️ বন্ধ করুন</button></div><hr class="pop-hr"><div class="row"><div><label>শ্রেণি</label><input value="${esc(c.name)}" readonly></div><div><label>বিভাগ</label><input value="${esc(divLabel(s.grp)||'বিভাগ নেই')}" readonly></div></div><div class="row"><div><label>রোল নম্বর</label><input value="${esc(bn(s.roll||''))}" readonly></div><div><label>শিক্ষার্থীর নাম</label><input value="${esc(s.name)}" readonly></div></div><div><label>ঐচ্ছিক / ৪র্থ বিষয়</label><select id="optionalModalSubject">${opts.map(x=>`<option value="${esc(x.id)}"${s.opt4===x.id?' selected':''}>${esc(x.name)}</option>`).join('')}</select></div><div id="optionalModalMsg" class="fail" style="min-height:22px"></div><div class="cfa"><button type="button" class="btn" id="optionalModalSave">💾 সংরক্ষণ</button><button type="button" class="btn s" id="optionalModalCancel">❌ বাতিল</button></div></div>`;
  document.body.appendChild(o);
  o.querySelector('#optionalModalCancel').addEventListener('click',()=>o.remove());
  o.addEventListener('click',ev=>{if(ev.target===o)return});
  o.querySelector('#optionalModalSave').addEventListener('click',async()=>{
    if(!S.isAdmin)return;
    const opt4=o.querySelector('#optionalModalSubject').value;
    try{const rest=Object.assign({},s);delete rest.id;rest.opt4=opt4;await S.db.doc('students/'+s.id).set(rest);o.remove();render();toast('ঐচ্ছিক/৪র্থ বিষয় আপডেট হয়েছে।')}catch(err){o.querySelector('#optionalModalMsg').textContent='সংরক্ষণ হয়নি: '+(err&&err.message||'অনুমতি নেই')}
  });
}
function askCfm(a,b){
  const ed=CFM[a]==='e';let extra='';const det=cfInfo(a,b.dataset.id||b.dataset.sid,b);
  if(a==='delSel')extra=bn(curListIds().filter(x=>S.dsel[x]).length)+' জন শিক্ষার্থী ও তাদের নম্বর ';
  else if(a==='delSelStaff')extra=bn(curStaffIds().filter(x=>S.ssel[x]).length)+' জন শিক্ষক / কর্মচারী ';
  else if(a==='delClass')extra='এই শ্রেণি ও এর সব শিক্ষার্থী, নম্বর ';
  else if(a==='deleteCurriculum')extra='এই বিষয় ';
  else if(a==='deleteDivision')extra='এই বিভাগ ';
  else if(a==='deleteOptionalStudent')extra='এই শিক্ষার্থীর ঐচ্ছিক বিষয় ';
  else if(a==='clearMarks'||a==='clearAllMk')extra='নম্বরগুলো ';
  const msg=ed?'আপনি কি এটি আপডেট করতে চান?':'আপনি কি '+(extra||'এটি ')+'সত্যিই মুছে ফেলতে চান? এটি আর ফেরত আনা যাবে না।';
  return new Promise(res=>{
    const o=document.createElement('div');o.className='cfo noprint';o.setAttribute('role','dialog');o.setAttribute('aria-modal','true');
    o.innerHTML=`<div class="cfb"><div class="pop-hd"><span class="cfi">${ed?'✏️':'🗑️'}</span><h3>${ed?'আপডেট করবেন?':'মুছে ফেলবেন?'}</h3><button type="button" class="btn s pop-x" data-cf="0">✖️ বন্ধ করুন</button></div><hr class="pop-hr">${det}<p>${msg}</p><div class="cfa"><button type="button" class="btn ${ed?'':'cfd'}" data-cf="1">${ed?'✅ হ্যাঁ, আপডেট করুন':'🗑️ হ্যাঁ, মুছুন'}</button><button type="button" class="btn s" data-cf="0">❌ না, বাতিল</button></div></div>`;
    const done=v=>{document.removeEventListener('keydown',kd,true);o.remove();res(v)};
    const kd=ev=>{if(ev.key==='Escape')ev.preventDefault();};
    o.addEventListener('click',ev=>{ev.stopPropagation();const t=ev.target.closest('[data-cf]');if(t)done(t.dataset.cf==='1')});
    document.addEventListener('keydown',kd,true);document.body.appendChild(o);const f=o.querySelector('[data-cf="0"]');if(f)f.focus()
  }).then(ok=>{
    if(ok&&!ed){const id=b.dataset.id;if(a==='delSel'||a==='delSelStaff')S.ask=a;else if(a==='clearMarks'||a==='clearAllMk')b.dataset.sure=1;else S.ask=id}
    return ok})
}
document.addEventListener('click',async e=>{
  const academicTab=e.target.closest('[data-academic-tab]');
  if(academicTab){S.tab='academic';S.academicTab=academicTab.dataset.academicTab;render();return}
  const staffTab=e.target.closest('[data-staff-tab]');
  if(staffTab){S.tab='staff';S.staffTab=staffTab.dataset.staffTab;S.es=null;render();return}
  const committeeTab=e.target.closest('[data-committee-tab]');
  if(committeeTab){S.tab='committee';S.committeeTab=committeeTab.dataset.committeeTab;render();return}
  const financeTab=e.target.closest('[data-finance-tab]');
  if(financeTab){S.tab='finance';S.financeTab=financeTab.dataset.financeTab;render();return}
  if(e.target.closest('[data-a="staffBack"]')){S.staffTab='';S.es=null;render();return}
  if(e.target.closest('[data-a="committeeBack"]')){S.committeeTab='';render();return}
  if(e.target.closest('[data-a="financeBack"]')){S.financeTab='';render();return}
  const extraTab=e.target.closest('[data-extra-tab]');
  if(extraTab){S.tab='extracurricular';S.extraTab=extraTab.dataset.extraTab;render();return}
  if(e.target.closest('[data-a="extraBack"]')){S.extraTab='';S.fpf='';render();return}
  const officeTab=e.target.closest('[data-office-tab]');
  if(officeTab){S.tab='office';S.officeTab=officeTab.dataset.officeTab;render();return}
  if(e.target.closest('[data-a="academicBack"]')){S.academicTab='';render();return}
  if(e.target.closest('[data-a="stuBack"]')){S.studentTab='';render();return}
  const rmTab=e.target.closest('[data-rm-tab]');
  if(rmTab){const k=rmTab.dataset.rmTab;if(k==='att'){S.tab='resultmanagement';S.rmAtt=1;S.rmOn=0}else if(k==='onanno'){S.tab='resultmanagement';S.rmAtt=0;S.rmOn=1}else{S.tab=k;S.rmAtt=0;S.rmOn=0}S.es=null;render();return}
  if(e.target.closest('[data-a="rmBack"]')){S.tab='resultmanagement';S.rmAtt=0;S.rmOn=0;render();return}
  if(e.target.closest('[data-a="examBack"]')){S.examTab='';render();return}
  if(e.target.closest('[data-a="officeBack"]')){S.officeTab='';render();return}
  const tb=e.target.closest('[data-tab]');if(tb){S.tab=tb.dataset.tab;if(tb.dataset.tab==='extracurricular')S.extraTab='';if(tb.dataset.tab==='formportal')S.fpf='';if(tb.dataset.tab==='office')S.officeTab='';if(tb.dataset.tab==='academic')S.academicTab='';if(tb.dataset.tab==='list')S.studentTab='';if(tb.dataset.tab==='examactivity')S.examTab='';if(tb.dataset.tab==='resultmanagement'){S.rmAtt=0;S.rmOn=0}if(tb.dataset.tab==='staff')S.staffTab='';if(tb.dataset.tab==='committee')S.committeeTab='';if(tb.dataset.tab==='finance')S.financeTab='';S.ask=null;S.stmsg='';S.es=null;S.mask=0;S.cmsg='';S.edit=null;render();return}
  const b=e.target.closest('[data-a]');if(!b)return;
  const a=b.dataset.a,id=b.dataset.id;
  try{
  if(a==='stuView'||a==='alView'){const s=(a==='alView'?S.alumni:S.students).find(x=>x.id===id);if(s)openStuView(s,a==='alView');return}
  if(a==='setTheme'){if(window.__setTheme)window.__setTheme(b.dataset.v==='dark'?'dark':'light');return}
  if(a==='fpPick'){S.fpf=id||'';render();return}
  if(a==='openAdm'){openAdmModal();return}
  if(a==='openXl'){openXlModal();return}
  if(a==='openCurriculumModal'){openCurriculumModal();return}
  if(a==='editCurriculum'){openCurriculumModal(b.dataset.cid,b.dataset.sid);return}
if(a==='selectCurriculumClass'){S.curriculumFilter=b.dataset.id;render();return}
  if(a==='editOptionalStudent'){openOptionalModal(id);return}
  if(a==='saveOptionalStudent'){
    if(!S.isAdmin)return;
    if(!id){toast('শ্রেণি, বিভাগ এবং রোল নম্বর বাছুন।');return}
    const s=S.students.find(x=>x.id===id);const opt=$('#optionalSubject')?.value||'';const c=s&&S.classes.find(x=>x.id===s.classId);
    if(!c){toast('শ্রেণি পাওয়া যায়নি।');return}
    if(!S.optionalGrp){toast('বিভাগ বাছাই করুন।');return}
    if(!s||!opt){toast('ঐচ্ছিক / ৪র্থ বিষয় বাছাই করুন।');return}
    try{const rest=Object.assign({},s);delete rest.id;rest.grp=S.optionalGrp;rest.opt4=opt;await S.db.doc('students/'+id).set(rest);toast('ঐচ্ছিক/৪র্থ বিষয় সংরক্ষণ হয়েছে।');render()}catch(err){alert('সংরক্ষণ হয়নি: '+(err&&err.message||'অনুমতি নেই'))}
    return}
  if(a==='deleteOptionalStudent'){
    if(!S.isAdmin)return;
    const s=S.students.find(x=>x.id===id);if(!s)return;
    try{const rest=Object.assign({},s);delete rest.id;delete rest.opt4;await S.db.doc('students/'+id).set(rest);toast('ঐচ্ছিক/৪র্থ বিষয় মুছে গেছে।');render()}catch(err){alert('মুছে যাওয়া যায়নি: '+(err&&err.message||'অনুমতি নেই'))}
    return}
  if(CFM[a]){if(b.disabled)return;if(!(await askCfm(a,b)))return}
  if(a==='forgot'){const f=$('#fgt');f.style.display=f.style.display==='none'?'block':'none';return}
  if(/^(addUser|editUser|saveUser|cancelUser|delUser)$/.test(a)&&!S.isAdmin)return;
  if(!S.isAdmin&&/^(saveClass|editClass|delClass|cancelEdit|addStu|admSave|editStu|saveStu|cancelStu|delStu|delSel|delSelCancel|promote|clearMarks|mergeCls|promoDone|xlGo|addStaff|delStaff|delSelStaff|delSelStaffCancel|editStaff|saveStaff|cancelStaff)$/.test(a))return;
  if(/^(addNotice|delNotice|editNotice|cancelNotice|addRoutine|delRoutine)$/.test(a)&&!S.isAdmin)return;
  if(a==='admin'){if(!S.isAdmin)return;S.tab='admin';S.ask=null;S.eu=null;S.umsg='';render();return}
  if(a==='addArow'){CURX=id==='starows'?'':(S.es||S.eu||'');$('#'+id).insertAdjacentHTML('beforeend',arow('',''));return}
  if(a==='delArow'){const r=b.closest('.arow'),box=r.parentElement;if(box.querySelectorAll('.arow').length>1)r.remove();else{r.querySelector('.as').value='';r.querySelector('.ac').value='';r.querySelector('.ad').value='';r.querySelector('.adw').style.display='none'}return}
  if(a==='promoDone'){
    if(S.ask!=='promoDone'){S.ask='promoDone';render();return}
    S.ask=null;await S.db.doc('meta/info').set(Object.assign({},S.meta,{promoYear:new Date().getFullYear()}));render();toast('✅ নোটিফিকেশন বন্ধ হয়েছে।');return}
  if(a==='addStaff'){
    const m=$('#stmsg'),tname=$('#stn').value.trim(),desig=$('#std').value.trim(),email=$('#ste').value.trim().toLowerCase(),mobile=normId($('#stm').value),L=getArows('starows');
    const bad=t=>{S.stok=false;S.stmsg='';m.style.color='var(--bad)';m.textContent=t};
    if(!tname||!desig)return bad('নাম ও পদবি দিতে হবে।');
    if(mobile&&!isMob(mobile))return bad('সঠিক মোবাইল নম্বর (০১XXXXXXXXX) দিন।');
    if(email&&!/^\S+@\S+\.\S+$/.test(email))return bad('সঠিক ইমেইল দিন।');
    if(L.some(x=>!x.c))return bad('বিষয়ের পাশে শ্রেণি বাছাই করুন।');
    if(people().some(x=>(mobile&&x.mob===mobile)||(email&&x.mail===email)))return bad('এই মোবাইল/ইমেইল তালিকায় আগেই আছে।');
    if(S.adding)return;S.adding=true;
    try{await S.db.doc('staff/'+rid()).set({tname,desig,email,mobile,created:Date.now(),...assignFields(L)})}finally{S.adding=false}
    S.stmsg='✅ যোগ হয়েছে।';S.stok=true;render();return}
  if(a==='editStaff'){S.es=id;S.ask=null;S.stmsg='';render();window.scrollTo(0,0);return}
  if(a==='cancelStaff'){S.es=null;render();return}
  if(a==='saveStaff'){
    const x=people().find(p=>p.u.id===S.es);if(!x)return;
    const u=x.u,m=$('#esmsg'),login=!x.own,byMob=login&&isMob(u.email),bad=t=>{m.textContent=t};
    const tname=$('#esn').value.trim(),desig=$('#esd').value.trim(),email=login?x.mail:$('#ese').value.trim().toLowerCase(),mobile=byMob?x.mob:normId($('#esm').value),L=getArows('esrows');
    if(!tname||!desig)return bad('নাম ও পদবি দিতে হবে।');
    if(mobile&&!isMob(mobile))return bad('সঠিক মোবাইল নম্বর (০১XXXXXXXXX) দিন।');
    if(!login&&email&&!/^\S+@\S+\.\S+$/.test(email))return bad('সঠিক ইমেইল দিন।');
    if((login&&!L.length)||L.some(r=>!r.c))return bad('শ্রেণি ও বিষয় দিন।');
    if(people().some(p=>p.u.id!==u.id&&((mobile&&p.mob===mobile)||(email&&p.mail===email))))return bad('এই মোবাইল/ইমেইল তালিকায় আগেই আছে।');
    const d=Object.assign({},u,{tname,desig,mobile},assignFields(L));delete d.id;
    if(login){const old=shadows(u);if(window.fbx)d.allow=allowOf(d);await S.db.doc('users/'+u.id).set(d);for(const s of old)await S.db.doc('staff/'+s.id).delete()}
    else{d.email=email;await S.db.doc('staff/'+u.id).set(d)}
    S.es=null;toast('✅ আপডেট হয়েছে।');render();return}
  if(a==='delSelStaffCancel'){S.ask=null;sBarUpd();return}
  if(a==='delSelStaff'){
    const ids=curStaffIds().filter(x=>S.ssel[x]);if(!ids.length)return;
    if(S.ask!=='delSelStaff'){S.ask='delSelStaff';sBarUpd();return}
    S.ask=null;const bar=document.querySelector('.sdbar');let done=0;
    try{for(const id of ids){if(bar)bar.innerHTML='<span class="mu">⏳ মুছছি… '+bn(done)+' / '+bn(ids.length)+'</span>';
      const x=people().find(p=>p.u.id===id);
      if(x){if(x.own)await S.db.doc('staff/'+id).delete();
        else{const old=shadows(x.u);await S.db.doc('users/'+id).delete();for(const s of old)await S.db.doc('staff/'+s.id).delete()}
        if(S.es===id)S.es=null}
      delete S.ssel[id];done++}}
    finally{S.stmsg='';render()}
    toast('🗑️ '+bn(done)+' জন শিক্ষক / কর্মচারী মুছে ফেলা হয়েছে।');return}
  if(a==='delStaff'){
    if(S.ask!==id){S.ask=id;render();return}
    const x=people().find(p=>p.u.id===id);S.ask=null;if(!x)return;
    if(x.own)await S.db.doc('staff/'+id).delete();
    else{const old=shadows(x.u);await S.db.doc('users/'+id).delete();for(const s of old)await S.db.doc('staff/'+s.id).delete()}
    if(S.es===id)S.es=null;S.stmsg='';render();return}
  if(a==='addUser'){
    const em=normId($('#ue').value),pw=$('#up').value,m=$('#umsg');m.style.color='var(--bad)';
    if(!em||!pw||!$('#un').value.trim()||!$('#ud').value.trim()){m.textContent='সব ঘর পূরণ করা বাধ্যতামূলক।';return}
    if(!isMob(em)){m.textContent='সঠিক মোবাইল নম্বর (০১XXXXXXXXX) দিন।';return}
    // একই মোবাইল/ইমেইল শিক্ষক তালিকায় থাকলে সেখান থেকে মোবাইল, শ্রেণি ও বিষয় নেওয়া হয়
    const st=(S.staff||[]).find(s=>s.mobile===em),mob=em,mail=st&&st.email||'',L=st?assignOf(st):[];
    if(S.users.some(u=>u.email===em||mobOf(u)===em)){m.textContent='এই ইমেইল/মোবাইল আগেই আছে।';return}
    if(!st){m.textContent='এই নম্বর শিক্ষক / কর্মচারীর তালিকায় নেই, তাই অ্যাকাউন্ট খোলা যাবে না। আগে তালিকায় যোগ করুন।';return}
    const salt=newSalt();
    await S.db.doc('users/'+rid()).set({email:em,salt,hash:await sha(salt+'|'+pw),created:Date.now(),mobile:mob,tname:$('#un').value.trim(),desig:$('#ud').value.trim(),...assignFields(L),...(mail?{mail}:{})});
    S.umsg='✅ ইউজার তৈরি হয়েছে।';S.umok=true;render();return}
  if(a==='editUser'){S.eu=id;S.ask=null;S.umsg='';render();window.scrollTo(0,0);return}
  if(a==='cancelUser'){S.eu=null;render();return}
  if(a==='saveUser'){
    const u=S.users.find(x=>x.id===S.eu);if(!u)return;
    const em=normId($('#eue').value),pw=$('#eup').value,m=$('#umsg2'),L=getArows('earows');
    if(!em||!$('#eun').value.trim()||!$('#eud').value.trim()||!L.length||L.some(a=>!a.c)){m.textContent='সব ঘর পূরণ করা বাধ্যতামূলক (পাসওয়ার্ড বাদে)।';return}
    if(!idOk(em)){m.textContent='সঠিক ইমেইল বা মোবাইল নম্বর (০১XXXXXXXXX) দিন।';return}
    if(S.users.some(x=>x.id!==u.id&&x.email===em)){m.textContent='এই ইমেইল/মোবাইল আগেই আছে।';return}
    const mob=normId($('#eump').value);if(mob&&!isMob(mob)){m.textContent='সঠিক মোবাইল নম্বর (০১XXXXXXXXX) দিন।';return}
    const d={mobile:mob,email:em,salt:u.salt,hash:u.hash,created:u.created||Date.now(),tname:$('#eun').value.trim(),desig:$('#eud').value.trim(),...assignFields(L)};if(u.mail)d.mail=u.mail;
    if(pw){d.salt=newSalt();d.hash=await sha(d.salt+'|'+pw)}
    await S.db.doc('users/'+u.id).set(d);
    S.eu=null;S.umsg='✅ আপডেট হয়েছে।';S.umok=true;render();return}
  if(a==='delUser'){
    if(S.ask!==id){S.ask=id;render();return}
    await S.db.doc('users/'+id).delete();S.ask=null;return}
  if(a==='profile'){S.tab='profile';S.ask=null;render();return}
  if(a==='resPdf'){await resPdf(b.dataset.k);return}
  if(a==='rtPdf'){await rtPdf(b.dataset.lv);return}
  if(a==='editRoutine'){if(!S.isAdmin)return;S.er=id;S.ask=null;render();window.scrollTo(0,0);return}
  if(a==='cancelRoutine'){S.er=null;render();return}
  if(a==='saveRoutine'){if(!S.isAdmin)return;const r=S.routine.find(x=>x.id===S.er);if(!r)return;const lv=$('#erv').value,d=$('#erd').value,c=$('#erc').value,s=$('#ers').value.trim(),m=$('#ermsg'),dv=(+c>=9?$('#erdv').value:'');if(!d||!c||!s){m.textContent='সব ঘর পূরণ করা বাধ্যতামূলক।';return}
    await S.db.doc('routine/'+r.id).set({level:lv,date:d,time:r.time||'',cls:c,div:dv,subject:s,created:r.created||Date.now()});S.er=null;render();return}
  if(a==='addRoutine'){
    const lv=$('#rv').value,d=$('#rd').value,t='',c=$('#rc').value,s=$('#rs').value.trim(),m=$('#rmsg'),dv=(+c>=9?$('#rdv').value:'');
    if(!d||!c||!s){m.textContent='সব ঘর পূরণ করা বাধ্যতামূলক।';return}
    await S.db.doc('routine/'+rid()).set({level:lv,date:d,time:t,cls:c,div:dv,subject:s,created:Date.now()});render();return}
  if(a==='delRoutine'){
    if(S.ask!==id){S.ask=id;render();return}
    await S.db.doc('routine/'+id).delete();S.ask=null;return}
  if(a==='addNotice'){
    const t=$('#nt').value.trim(),x=$('#nb').value.trim(),m=$('#nmsg');
    if(!t||!x){m.textContent='শিরোনাম ও বিস্তারিত দুটোই দিন।';return}
    if(S.ne){const o=S.notices.find(n=>n.id===S.ne);if(o){await S.db.doc('notices/'+S.ne).set({title:t,text:x,created:o.created||Date.now(),updated:Date.now()});S.ne=null;render();toast('✅ নোটিশ আপডেট হয়েছে।');return}S.ne=null}
    await S.db.doc('notices/'+rid()).set({title:t,text:x,created:Date.now()});render();return}
  if(a==='editNotice'){S.ne=id;S.ask=null;render();window.scrollTo(0,0);return}
  if(a==='cancelNotice'){S.ne=null;render();return}
  if(a==='delNotice'){
    if(S.ask!==id){S.ask=id;render();return}
    await S.db.doc('notices/'+id).delete();S.ask=null;return}
  if(a==='logout'){if(S.isAdmin&&window.fbAuth)window.fbAuth.logout();S.auth=false;S.isAdmin=false;S.meId='';S.tab='list';try{sessionStorage.removeItem('rm_ok');sessionStorage.removeItem('rm_ae')}catch(x){}render();return}
  if(a==='print'){window.print();return}
  if(a==='mergeCls'){const n=+id;if(S.mask!==n){S.mask=n;render();return}S.mask=0;b.disabled=true;b.textContent='একত্র হচ্ছে…';await doMerge(n);render();return}
  if(a==='cancelEdit'){S.edit=null;S.cmsg='';render();return}
  if(a==='editClass'){const c=S.classes.find(x=>x.id===id);if(c&&S.tab==='academic'){openClassPopup(c);return}S.edit=id;S.cmsg='';render();window.scrollTo(0,0);return}
  if(a==='saveDivision'){
    if(!S.isAdmin)return;
    const name=$('#divisionName')?.value.trim()||'';const msg=$('#divisionMsg');
    if(!name){if(msg)msg.textContent='বিভাগের নাম লিখুন।';return}
    if(S.divisions.some(d=>subKey(d.name)===subKey(name))){if(msg)msg.textContent='এই বিভাগ আগে থেকেই আছে।';return}
    try{await S.db.doc('divisions/'+rid()).set({name,created:Date.now()});if(msg)msg.textContent='বিভাগ সংরক্ষণ হয়েছে।';render();toast('✅ বিভাগ সংরক্ষণ হয়েছে।')}catch(err){if(msg)msg.textContent='সংরক্ষণ হয়নি: '+(err&&err.message||'অনুমতি নেই')}
    return}
  if(a==='editDivision'){const d=S.divisions.find(x=>x.id===id);if(d){openDivPopup(d);return}S.divisionEdit=id;render();return}
  if(a==='cancelDivisionEdit'){S.divisionEdit=null;render();return}
  if(a==='saveDivisionUpdate'){
    if(!S.isAdmin)return;
    const name=$('#divisionName')?.value.trim()||'';if(!name)return;
    if(S.divisions.some(d=>d.id!==id&&subKey(d.name)===subKey(name))){const m=$('#divisionMsg');if(m)m.textContent='এই বিভাগ আগে থেকেই আছে।';return}
    try{await S.db.doc('divisions/'+id).set({name,updated:Date.now()},{merge:true});S.divisionEdit=null;render();toast('বিভাগ আপডেট হয়েছে।')}catch(err){alert('আপডেট হয়নি: '+(err&&err.message||'অনুমতি নেই'))}
    return}
  if(a==='deleteDivision'){
    if(!S.isAdmin)return;
    try{await S.db.doc('divisions/'+id).delete();S.ask=null;S.divisionEdit=null;render();toast('বিভাগ মুছে গেছে।')}catch(err){alert('মুছে যাওয়া যায়নি: '+(err&&err.message||'অনুমতি নেই'))}
    return}
  if(a==='editCurriculum'){S.curriculumEdit=b.dataset.cid+'|'+b.dataset.sid;render();return}
  if(a==='cancelCurriculumEdit'){S.curriculumEdit=null;render();return}
  if(a==='deleteCurriculum'){
    if(!S.isAdmin)return;
    const c=S.classes.find(x=>x.id===b.dataset.cid);if(!c)return;
    try{await S.db.doc('classes/'+c.id).set({name:c.name,base:c.base||c.name,div:c.div||'',subjects:(c.subjects||[]).filter(s=>s.id!==b.dataset.sid)});S.ask=null;S.curriculumEdit=null;render();toast('বিষয় মুছে গেছে।')}catch(err){alert('মুছে যাওয়া যায়নি: '+(err&&err.message||'অনুমতি নেই'))}
    return}
  if(a==='saveCurriculumUpdate'){
    if(!S.isAdmin)return;
    const c=S.classes.find(x=>x.id===b.dataset.cid);if(!c)return;
    const sid=b.dataset.sid;
    const name=document.querySelector('[data-cu-name="'+sid+'"]')?.value.trim()||'';
    const cq=Number(document.querySelector('[data-cu-cq="'+sid+'"]')?.value||0);
    const mcq=Number(document.querySelector('[data-cu-mcq="'+sid+'"]')?.value||0);
    const pr=Number(document.querySelector('[data-cu-pr="'+sid+'"]')?.value||0);
    const passType=document.querySelector('[data-cu-pass="'+sid+'"]')?.value||'combined';
    const div=document.querySelector('[data-cu-div="'+sid+'"]')?.value||'';
    const opt=!!document.querySelector('[data-cu-opt="'+sid+'"]')?.checked;
    if(!name){alert('বিষয়ের নাম লিখুন।');return}
    if([cq,mcq,pr].some(n=>!Number.isFinite(n)||n<0)){alert('CQ, MCQ ও ব্যবহারিকের মান সঠিক নয়।');return}
    if((c.subjects||[]).some(s=>s.id!==sid&&subKey(s.name)===subKey(name)&&(!div||!s.grp||s.grp===div))){alert('এই শ্রেণিতে এই বিষয়টি আগে থেকেই আছে।');return}
    const full=cq+mcq+pr;
    const subjects=(c.subjects||[]).map(s=>s.id===sid?Object.assign({},s,{name,full,opt,grp:div,parts:{cq,mcq,pr},passType}):s);
    try{await S.db.doc('classes/'+c.id).set({name:c.name,base:c.base||c.name,div:c.div||'',subjects});S.curriculumEdit=null;render();toast('বিষয় আপডেট হয়েছে।')}catch(err){alert('আপডেট হয়নি: '+(err&&err.message||'অনুমতি নেই'))}
    return}
  if(a==='saveCurriculum'){
    if(!S.isAdmin)return;
    const cid=$('#curriculumClass')?.value||'';
    const name=$('#curriculumName')?.value.trim()||'';
    const cq=Number($('#curriculumCQ')?.value||0);
    const mcq=Number($('#curriculumMCQ')?.value||0);
    const pr=Number($('#curriculumPractical')?.value||0);
    const passType=$('#curriculumPassType')?.value||'combined';
    const div=$('#curriculumDivision')?.value||'';
    const opt=$('#curriculumOptional')?.checked||false;
    const msg=$('#curriculumMsg');
    const show=m=>{if(msg)msg.textContent=m};
    if(!cid){show('শ্রেণি বাছাই করুন।');return}
    if(!name){show('বিষয়ের নাম লিখুন।');return}
    if([cq,mcq,pr].some(n=>!Number.isFinite(n)||n<0)){show('CQ, MCQ ও ব্যবহারিকের মান সঠিক নয়।');return}
    const full=cq+mcq+pr;
    if(full<=0){show('কমপক্ষে একটি পরীক্ষার অংশের পূর্ণমান দিন।');return}
    const c=S.classes.find(x=>x.id===cid);
    if(!c){show('শ্রেণি পাওয়া যায়নি।');return}
    if((c.subjects||[]).some(s=>subKey(s.name)===subKey(name)&&(!div||!s.grp||s.grp===div))){
      show('এই শ্রেণিতে বিষয়টি আগে থেকেই আছে।');return}
    const subject={id:rid(),name,full:Math.round(full*100)/100,opt:opt,grp:div,parts:{cq,mcq,pr},passType};
    const subjects=[...(c.subjects||[]),subject];
    b.disabled=true;show('সংরক্ষণ হচ্ছে…');
    try{
      await S.db.doc('classes/'+cid).set({name:c.name,base:c.base||c.name,div:c.div||'',subjects});
      show('বিষয় সংরক্ষণ হয়েছে।');
      $('#curriculumName').value='';
      $('#curriculumFull').value='';
      $('#curriculumOptional').checked=false;
      render();
      toast('✅ বিষয় সংরক্ষণ হয়েছে।');
    }catch(err){
      show('সংরক্ষণ হয়নি: '+(err&&err.message||'অনুমতি নেই'));
    }finally{b.disabled=false}
    return}
  if(a==='saveClass'){
    if(savingClass)return;
    const name=$('#cn').value.trim().replace(/\s*[\(（]\s*(বিজ্ঞান|মানবিক)\s*[\)）]/g,'').trim();if(!name){clsMsg('শ্রেণির নাম লিখুন।',false);return}
    const old=S.classes.find(c=>c.id===S.edit);
    const divisionSelect=$('#classDivision');
    const dv=divisionSelect?divisionSelect.value:'';
    const grouped=!dv&&clsNum(name)>=9;
    if(grouped&&legacyDiv(clsNum(name)).length&&!(old&&isG(old))){clsMsg('❌ এই শ্রেণির আলাদা বিভাগের পুরোনো শ্রেণি আছে। আগে নিচে "একত্র করুন" চাপুন।',false);return}
    if(old&&isG(old)&&!grouped&&S.students.some(s=>s.classId===old.id)){clsMsg('❌ শিক্ষার্থী থাকা অবস্থায় ৯ম–১২শ শ্রেণিকে অন্য শ্রেণি বানানো যাবে না।',false);return}
    const key=clsKey(name,dv);
    if((!old||clsKey(old.base||old.name,old.div)!==key)&&S.classes.some(c=>c.id!==(old&&old.id)&&clsKey(c.base||c.name,c.div)===key)){clsMsg('❌ এই শ্রেণি আগে থেকেই আছে। একই শ্রেণি দুইবার যোগ করা যাবে না।',false);return}
    const parse=(sel,grp)=>$(sel).value.split('\n').map(x=>x.trim()).filter(Boolean).map(x=>{
      const ps=parseSub(x),nm=ps[0],f=ps[1];
      const o=old&&(old.subjects.find(s=>s.name===nm&&(s.grp||'')===grp)||old.subjects.find(s=>s.name===nm));return Object.assign({id:o?o.id:'',name:nm,full:f,opt:!!ps[2],grp},ps[3]?{parts:ps[3]}:{})});
    const subjects=divisionSelect?(old?old.subjects.map(s=>Object.assign({},s)):[]):parse('#cs','').concat(grouped?parse('#csS','sci').concat(parse('#csH','hum')):[]);
    const bad=subjects.find(x=>/[:ঃ：+]\s*[\d০-৯]/.test(x.name));
    if(bad){clsMsg('❌ "'+bad.name+'" লাইনের পূর্ণমান ঠিকভাবে লেখা হয়নি। যেমন: বাংলা:70+30',false);return}
    const clash=subjects.find((a,i)=>subjects.some((b,j)=>j>i&&subKey(a.name)===subKey(b.name)&&(!a.grp||!b.grp||a.grp===b.grp)));
    if(clash){clsMsg('❌ "'+clash.name+'" বিষয়টি দুইবার লেখা হয়েছে।',false);return}
    const used=new Set();subjects.forEach(s=>{if(!s.id||used.has(s.id))s.id=rid();used.add(s.id)});
    const cid=old?old.id:rid();
    savingClass=true;b.disabled=true;clsMsg('সংরক্ষণ হচ্ছে…',true);
    try{await S.db.doc('classes/'+cid).set({name,div:dv,subjects})}
    catch(err){clsMsg('❌ সংরক্ষণ হয়নি।',false);throw err}
    finally{savingClass=false;b.disabled=false}
    if(!old){S.cls=cid;const i=$('#cn');if(i){i.value='';if(divisionSelect)divisionSelect.value='';$('#cs').value='';$('#csS').value='';$('#csH').value=''}}
    S.edit=null;S.cmsg=old?'✅ আপডেট হয়েছে।':'✅ শ্রেণি যোগ হয়েছে।';S.cmok=true;
    if(S.tab==='classes'||S.tab==='academic')render();return}
  if(a==='delClass'){
    if(S.ask!==id){S.ask=id;render();return}
    for(const s of S.students.filter(s=>s.classId===id)){await delStu(s.id)}
    await S.db.doc('classes/'+id).delete();S.ask=null;return}
  if(a==='promoRenum'){promoRenum();toast('নতুন রোল ১, ২, ৩… ক্রমে সাজানো হয়েছে।');return}
  if(a==='promote'){
    const to=$('select[data-sel="pto"]').value,ids=[...document.querySelectorAll('.pk:checked')].map(x=>x.dataset.id);
    if(!to||!ids.length)return;
    const toC=S.classes.find(c=>c.id===to),pg=id=>document.querySelector('.pg[data-id="'+id+'"]');
    const po=id=>document.querySelector('.po[data-id="'+id+'"]');
    if(isG(toC)){
      if(ids.some(id=>!pg(id).value)){toast('টিক দেওয়া সবার বিভাগ বাছাই করুন।');return}
      const none=ids.find(id=>!optList(toC,pg(id).value).length);if(none){toast(DIVN[pg(none).value]+' বিভাগে কোনো ৪র্থ বিষয় নেই। আগে "শ্রেণি ও বিষয়" ট্যাবে :ঐচ্ছিক বিষয় যোগ করুন।');return}
      if(ids.some(id=>!po(id).value)){toast('টিক দেওয়া সবার ৪র্থ বিষয় বাছাই করুন।');return}
    }
    {const used=new Set(S.students.filter(s=>s.classId===to&&!ids.includes(s.id)).map(s=>rollKey(s.roll)));
      for(const sid of ids){const v=document.querySelector('.prr[data-id="'+sid+'"]').value.trim(),k=rollKey(v);if(!k){toast('টিক দেওয়া সবার নতুন রোল দিন।');return}if(used.has(k)){toast('নতুন রোল '+bn(v)+' একাধিক হচ্ছে। রোল ঠিক করুন।');return}used.add(k)}}
    if(!b.dataset.sure){b.dataset.sure=1;b.textContent='নিশ্চিত? '+bn(ids.length)+' জনকে উন্নীত করুন';return}
    if(promoting)return;promoting=true;
    // সেভ শুরু হলে টেবিল আবার আঁকা হয়, তাই সব বাছাই আগেই পড়ে রাখা হয়
    const plan=ids.map(id=>{const r=document.querySelector('.prr[data-id="'+id+'"]');return{id,roll:r?r.value.trim():null,g:isG(toC)?pg(id).value:'',o4:isG(toC)?po(id).value:''}});
    try{
    for(const {id,roll,g,o4} of plan){
      const st=S.students.find(s=>s.id===id);if(!st)continue;
      for(const k of Object.keys(S.marks)){if(k.indexOf(id+'_')===0)await S.db.doc('marks/'+k).delete()}
      const rest=Object.assign({},st);delete rest.id;rest.roll=roll===null?st.roll:roll;rest.classId=to;delete rest.ex;
      delete rest.grp;delete rest.opt4;delete rest.elec;
      if(g){rest.grp=g;rest.opt4=o4}await S.db.doc('students/'+id).set(rest);
    }
    }finally{promoting=false}
    S.cls=to;S.stu='';render();return}
  if(a==='clearAllMk'){
    const c=curCls(),sb=c&&c.subjects.find(x=>x.id===S.sub);if(!sb)return;
    if(!S.isAdmin&&!canMark(c,sb))return;
    if(!b.dataset.sure){b.dataset.sure=1;b.textContent='নিশ্চিত? সব ঘরের নম্বর মুছে যাবে';return}
    for(const s of mkStu(c,sb)){const id=s.id+'_'+sb.id;if(S.marks[id]!=null||S.parts[id])await S.db.doc('marks/'+id).delete()}
    document.querySelectorAll('input.mk').forEach(i=>{i.value=''});document.querySelectorAll('.mtot').forEach(x=>{x.textContent='—'});
    toast('✅ সব ঘর খালি করা হয়েছে।');return}
  if(a==='clearMarks'){
    if(!b.dataset.sure){b.dataset.sure=1;b.textContent='নিশ্চিত? সব নম্বর মুছে যাবে';return}
    const fc=S.classes.find(c=>c.id===S.pf)?S.pf:S.cls;const ids=new Set(S.students.filter(s=>s.classId===fc).map(s=>s.id));
    for(const k of Object.keys(S.marks)){if(ids.has(k.split('_')[0]))await S.db.doc('marks/'+k).delete()}
    return}
  if(a==='stuView'){const s=S.students.find(x=>x.id===id);if(!s)return;openStuView(s);return}
  if(a==='admEdit'){const s=S.students.find(x=>x.id===id);if(!s)return;closeModal();S.es=null;S.ae=s.id;openAdmModal();return}
  if(a==='admDel'){if(!S.isAdmin)return;const s=S.students.find(x=>x.id===id);if(!s)return;admDelAsk(s);return}
  if(a==='admDelNo'){document.querySelectorAll('.cfo.adm2').forEach(x=>x.remove());return}
  if(a==='admDelYes'){if(!S.isAdmin)return;const s=S.students.find(x=>x.id===id);if(!s)return;document.querySelectorAll('.cfo.adm2').forEach(x=>x.remove());await delStu(id);S.students=S.students.filter(x=>x.id!==id);render();toast('🗑️ '+s.name+' মুছে ফেলা হয়েছে।');return}
  if(a==='editStu'){S.es=id;render();window.scrollTo(0,0);return}
  if(a==='cancelStu'){S.es=null;render();return}
  if(a==='saveStu'){
    const st=S.students.find(s=>s.id===S.es);if(!st)return;
    const n=$('#en').value.trim();if(!n)return;
    const rest=Object.assign({},st);delete rest.id;
    rest.name=n;rest.roll=$('#er').value.trim();rest.father=$('#ef').value.trim();rest.mother=$('#em').value.trim();rest.phone=$('#ep').value.trim();rest.dob=$('#eb').value;rest.address=$('#ea').value.trim();rest.admYear=$('#ey').value;rest.gender=$('#eg').value;
    const nc=$('#ec').value;
    if(!rest.roll){$('#emsg').textContent='রোল দিতে হবে।';return}
    const ow=(nc!==st.classId||rollKey(rest.roll)!==rollKey(st.roll))&&rollOwner(nc,rest.roll,st.id);if(ow){$('#emsg').textContent=rollMsg(rest.roll,ow);return}
    const gc=S.classes.find(c=>c.id===nc),gr=readGrp('e',gc);if(gr.err){$('#emsg').textContent=gr.err;return}
    delete rest.grp;delete rest.opt4;delete rest.elec;Object.assign(rest,gr.v||{});
    if(nc!==st.classId){for(const k of Object.keys(S.marks)){if(k.indexOf(st.id+'_')===0)await S.db.doc('marks/'+k).delete()}rest.classId=nc}
    const pfx=uidPfx(gc,rest.admYear);
    if(!rest.uid||String(rest.uid).indexOf(pfx)!==0)rest.uid=uidNext(gc,rest.admYear);
    await S.db.doc('students/'+st.id).set(rest);S.es=null;render();return}
  if(a==='addStu'){
    if(!$('#sn'))return;
    if(admP1Check())return;
    const sm=$('#smsg');if(sm)sm.textContent='';
    const name=$('#sn').value.trim(),roll=$('#sr').value.trim(),sgv=$('#sg').value,yr=$('#sy').value;
    if(addingStu)return;
    const gp=($('#sgp')||{}).value||'';if(!gp){if(sm)sm.textContent='বিভাগ বাছাই করতে হবে।';return}
    S.sy=yr;S.sg=sgv;addingStu=true;const uid=uidNext(curCls(),yr),sid=rid();
    const rec={grp:gp,name,roll,classId:S.cls,gender:sgv,admYear:yr,birthRegNo:$('#sbn').value.trim(),father:$('#sf').value.trim(),mother:$('#sm').value.trim(),guardian:$('#sgn').value.trim(),phone:$('#sp').value.trim(),dob:$('#sb').value,address:$('#sa').value.trim(),docs:{nid:$('#sdn').checked,photo:$('#sdp').checked,birthCert:$('#sdb').checked},uid,createdAt:Date.now()};
    try{await S.db.doc('students/'+sid).set(rec)}finally{addingStu=false}
    if(!S.students.some(x=>x.id===sid))S.students.push(Object.assign({id:sid},rec));
    closeModal();render();toast('✅ নতুন শিক্ষার্থী যোগ হয়েছে। ইউনিক আইডি: '+uid);return}
  if(a==='admSave'){
    const st=S.students.find(x=>x.id===S.ae);if(!st)return;
    if(admP1Check())return;
    const sm=$('#smsg');if(sm)sm.textContent='';
    const nc=S.cls,name=$('#sn').value.trim(),roll=$('#sr').value.trim(),sgv=$('#sg').value,yr=$('#sy').value,gp=($('#sgp')||{}).value||'';
    const rest=Object.assign({},st);delete rest.id;
    Object.assign(rest,{grp:gp,name,roll,classId:nc,gender:sgv,admYear:yr,birthRegNo:$('#sbn').value.trim(),father:$('#sf').value.trim(),mother:$('#sm').value.trim(),guardian:$('#sgn').value.trim(),phone:$('#sp').value.trim(),dob:$('#sb').value,address:$('#sa').value.trim(),docs:{nid:$('#sdn').checked,photo:$('#sdp').checked,birthCert:$('#sdb').checked}});
    if(nc!==st.classId){for(const k of Object.keys(S.marks)){if(k.indexOf(st.id+'_')===0)await S.db.doc('marks/'+k).delete()}delete rest.opt4;delete rest.elec}
    const gc=curCls(),pfx=uidPfx(gc,yr);if(!rest.uid||String(rest.uid).indexOf(pfx)!==0)rest.uid=uidNext(gc,yr);
    await S.db.doc('students/'+st.id).set(rest);
    const i=S.students.findIndex(x=>x.id===st.id);if(i>=0)S.students[i]=Object.assign({id:st.id},rest);
    S.ae=null;closeModal();render();toast('✅ আপডেট হয়েছে। ইউনিক আইডি: '+rest.uid);return}
  if(a==='xlsList'){
    const c=curCls();if(!c)return;const lg=listGrp(c),L=clsStuAll().filter(s=>!lg||s.grp===lg);if(!L.length){toast('এই শ্রেণিতে কোনো শিক্ষার্থী নেই।');return}
    const G=isG(c),H=['ইউনিক আইডি','রোল নং','শিক্ষার্থীর নাম'].concat(G?['বিভাগ']:[],['পিতার নাম','মাতার নাম','অভিভাবকের নাম','ঠিকানা / গ্রাম','মোবাইল','জন্ম তারিখ','জন্ম নিবন্ধন নম্বর','লিঙ্গ','ভর্তির বছর'],G?['৪র্থ বিষয়']:[]);
    const R=L.map(s=>{const sb=G&&s.opt4?c.subjects.find(x=>x.id===s.opt4):null;return[s.uid||'',s.roll,s.name].concat(G?[divisionName(s.grp)||DIVN[s.grp]||'']:[],[s.father,s.mother,s.guardian,s.address,s.phone,s.dob?fmtDate(s.dob):'',s.birthRegNo||'',GN[s.gender]||'',s.admYear],G?[sb?optName(c,s.grp,sb):'']:[])});
    await xlSave(xlBuild(H,R),'students-class-'+clsTag(c)+(lg?'-'+lg:'')+'.xlsx');toast('Excel ফাইল সেভ হয়েছে।');return}
  if(a==='pgGo'){const T=pgTable();if(!T)return;S.pgm=S.pgm||{};const key=[S.tab,S.cls,S.sub,S.pf,S.pto,S.lg,S.lgn,S.rl,S.stq,S.rg].join('|');S.pgm[key]=Math.max(1,+b.dataset.p||1);applyPager();const w=document.querySelector('.pgr');if(w&&w.getBoundingClientRect().top<0)w.scrollIntoView({block:'center'});return}
  if(a==='xlTpl'){
    const H=['শ্রেণি','বিভাগ','শিক্ষার্থীর নাম','রোল','লিঙ্গ','ভর্তির বছর','জন্ম তারিখ','জন্ম নিবন্ধন নম্বর','পিতার নাম','মাতার নাম','অভিভাবকের নাম','মোবাইল নম্বর','ঠিকানা / গ্রামের নাম'];
    const blob=new Blob(['﻿'+H.join(',')+'\r\n'],{type:'text/csv;charset=utf-8'});
    let dl=null;try{dl=await claude.use('downloads')}catch(e){}
    if(dl){try{await dl.save({filename:'students-template.csv',data:blob});return}catch(e){}}
    const u=URL.createObjectURL(blob),an=document.createElement('a');an.href=u;an.download='students-template.csv';document.body.appendChild(an);an.click();setTimeout(()=>{an.remove();URL.revokeObjectURL(u)},4000);return}
  if(a==='xlGo'){
    const d=xlData;if(!d||d.cid!==S.cls||xlBusy||!d.rows||!d.rows.length)return;
    xlBusy=true;d.state='run';d.n=0;xlRefresh();const yr=S.sy||String(new Date().getFullYear());const mc=S.classes.find(c=>c.id===d.cid),added=[];
    try{for(const v of d.rows){
      if(rollOwner(d.cid,v.roll))continue;
      const ay=v.admYear||yr,uid=uidNext(mc,ay,added),sid=rid(),rec={...v,classId:d.cid,admYear:ay,uid,createdAt:Date.now()};
      await S.db.doc('students/'+sid).set(rec);added.push(uid);
      if(!S.students.some(x=>x.id===sid))S.students.push(Object.assign({id:sid},rec));
      d.n++;xlRefresh()}}
    finally{xlBusy=false;d.state='done';xlRefresh();render();reopenModal()}
    return}
  if(a==='delSelCancel'){S.ask=null;delBarUpd();return}
  if(a==='delSel'){
    const ids=curListIds().filter(x=>S.dsel[x]);if(!ids.length)return;
    if(S.ask!=='delSel'){S.ask='delSel';delBarUpd();return}
    S.ask=null;const bar=document.querySelector('.dlbar');let done=0;
    try{for(const x of ids){if(bar)bar.innerHTML='<span class="mu">⏳ মুছছি… '+bn(done)+' / '+bn(ids.length)+'</span>';await delStu(x);delete S.dsel[x];done++}}
    finally{render()}
    toast('🗑️ '+bn(done)+' জন শিক্ষার্থী মুছে ফেলা হয়েছে।');return}
  if(a==='delStu'){
    if(S.ask!==id){S.ask=id;render();return}
    await delStu(id);S.ask=null;return}
  }catch(err){alert('কাজটি সম্পন্ন হয়নি: '+(err&&err.message||'অনুমতি নেই'))}
});
S.dsel={};
function curListIds(){const c=curCls();if(!c)return[];const all=listStu(c),rl=all.find(s=>s.id===S.rl)?S.rl:'';return(rl?all.filter(s=>s.id===rl):all).map(s=>s.id)}
function delBarInner(n){const ask=S.ask==='delSel';return`<button class="btn d" style="margin:0" data-a="delSel"${n?'':' disabled'}>${ask?'⚠️ '+bn(n)+' জনকে স্থায়ীভাবে মুছবেন? আবার ক্লিক করুন':'🗑️ নির্বাচিত মুছুন'+(n?' ('+bn(n)+' জন)':'')}</button>${ask?'<button class="btn" style="margin:0" data-a="delSelCancel">বাতিল</button>':''}`}
function delBarUpd(){const ids=curListIds(),n=ids.filter(id=>S.dsel[id]).length,b=document.querySelector('.dlbar');if(b)b.innerHTML=delBarInner(n);const h=document.querySelector('.dlall');if(h){h.checked=!!ids.length&&n===ids.length;h.indeterminate=n>0&&n<ids.length}}
document.addEventListener('change',e=>{const t=e.target;if(!S.isAdmin||!t.classList||!(t.classList.contains('dlk')||t.classList.contains('dlall')))return;
  S.ask=null;
  if(t.classList.contains('dlall')){const ids=curListIds();ids.forEach(id=>{if(t.checked)S.dsel[id]=true;else delete S.dsel[id]});document.querySelectorAll('.dlk').forEach(x=>{x.checked=!!S.dsel[x.dataset.id]})}
  else{if(t.checked)S.dsel[t.dataset.id]=true;else delete S.dsel[t.dataset.id]}
  delBarUpd()});
S.ssel={};
function curStaffIds(){const q=en(String(S.stq||'')).toLowerCase().trim().replace(/^\+?88(?=01)/,'');return people().filter(x=>!q||en([x.u.tname,x.mob,x.mail].join(' ')).toLowerCase().includes(q)).map(x=>x.u.id)}
function sBarInner(n){const ask=S.ask==='delSelStaff';return`<button class="btn d" style="margin:0" data-a="delSelStaff"${n?'':' disabled'}>${ask?'⚠️ '+bn(n)+' জনকে স্থায়ীভাবে মুছবেন? আবার ক্লিক করুন':'🗑️ নির্বাচিত মুছুন'+(n?' ('+bn(n)+' জন)':'')}</button>${ask?'<button class="btn" style="margin:0" data-a="delSelStaffCancel">বাতিল</button>':''}`}
function sBarUpd(){const ids=curStaffIds(),n=ids.filter(id=>S.ssel[id]).length,b=document.querySelector('.sdbar');if(b)b.innerHTML=sBarInner(n);const h=document.querySelector('.sdlall');if(h){h.checked=!!ids.length&&n===ids.length;h.indeterminate=n>0&&n<ids.length}}
document.addEventListener('change',e=>{const t=e.target;if(!S.isAdmin||!t.classList||!(t.classList.contains('sdlk')||t.classList.contains('sdlall')))return;
  S.ask=null;
  if(t.classList.contains('sdlall')){const ids=curStaffIds();ids.forEach(id=>{if(t.checked)S.ssel[id]=true;else delete S.ssel[id]});document.querySelectorAll('.sdlk').forEach(x=>{x.checked=!!S.ssel[x.dataset.id]})}
  else{if(t.checked)S.ssel[t.dataset.id]=true;else delete S.ssel[t.dataset.id]}
  sBarUpd()});
function ageText(dob){const m=String(dob||'').match(/^(\d{4})-(\d{2})-(\d{2})$/);if(!m)return'';const n=new Date();let y=n.getFullYear()-m[1],mo=n.getMonth()+1-m[2],d=n.getDate()-m[3];if(d<0){mo--;d+=new Date(n.getFullYear(),n.getMonth(),0).getDate()}if(mo<0){y--;mo+=12}if(y<0)return'';return bn(y)+' বছর '+bn(mo)+' মাস '+bn(d)+' দিন'}
let _tdy=new Date().toDateString();setInterval(()=>{const t=new Date().toDateString();if(t!==_tdy){_tdy=t;if(S.auth&&S.tab==='list'&&!document.querySelector('.cfo')){try{safeRender()}catch(e){}}}},30000);
function parseDob(x){
  let t=en(String(x==null?'':x)).trim();if(!t)return'';
  const iso=(y,m,d)=>{y=+y;m=+m;d=+d;const o=new Date(Date.UTC(y,m-1,d));return o.getUTCFullYear()===y&&o.getUTCMonth()===m-1&&o.getUTCDate()===d&&y>1900&&y<2100?y+'-'+String(m).padStart(2,'0')+'-'+String(d).padStart(2,'0'):''};
  let m;
  if(m=t.match(/^(\d{4})[-\/.](\d{1,2})[-\/.](\d{1,2})/))return iso(m[1],m[2],m[3]);
  if(m=t.match(/^(\d{1,2})[-\/.](\d{1,2})[-\/.](\d{4})/))return iso(m[3],m[2],m[1]);
  if(/^\d{4,6}(\.0+)?$/.test(t)){const n=Math.floor(+t);if(n>1000&&n<80000){const o=new Date(Date.UTC(1899,11,30)+n*864e5);return iso(o.getUTCFullYear(),o.getUTCMonth()+1,o.getUTCDate())}}
  return''}
async function delStu(id){
  for(const k of Object.keys(S.marks)){if(k.indexOf(id+'_')===0)await S.db.doc('marks/'+k).delete()}
  await S.db.doc('students/'+id).delete();
}
(async()=>{
  try{S.db=await claude.use('db')}catch(e){S.db=null}
  if(!S.db){render();return}
  setTimeout(()=>{if(S.ready<4){S.ready=4;render()}},10000);
  sub('classes',s=>{S.classes=s.docs.map(d=>Object.assign({id:d.id},d.data())).map(normC).map(normDiv).sort((a,b)=>(clsNum(a.base)-clsNum(b.base))||(DIVO[a.div]-DIVO[b.div])||a.base.localeCompare(b.base,'bn'))});
  sub('divisions',s=>{S.divisions=s.docs.map(d=>Object.assign({id:d.id},d.data())).sort((a,b)=>String(a.name||'').localeCompare(String(b.name||''),'bn'));});
  sub('students',s=>{S.students=s.docs.map(d=>Object.assign({id:d.id},d.data()))});
  sub('marks',s=>{S.marks={};S.parts={};s.docs.forEach(d=>{const v=d.data();S.marks[d.id]=v.marks;S.parts[d.id]=v})});
  sub('meta',s=>{const d=s.docs.find(x=>x.id==='info');S.meta=d?d.data():{}});
  S.db.collection('users').onSnapshot(s=>{S.users=s.docs.map(d=>Object.assign({id:d.id},d.data())).sort((a,b)=>(a.created||0)-(b.created||0));if(S.auth&&(!S.isAdmin||['admin','staff','pending','marks'].includes(S.tab)))safeRender()},()=>{});
  if(!window.fbx||S.isAdmin)S.db.collection('staff').onSnapshot(s=>{S.staff=s.docs.map(d=>Object.assign({id:d.id},d.data()));if(S.auth&&['staff','pending','marks'].includes(S.tab))safeRender()},()=>{});
  S.db.collection('notices').onSnapshot(s=>{S.notices=s.docs.map(d=>Object.assign({id:d.id},d.data())).sort((a,b)=>(b.created||0)-(a.created||0));if(S.auth&&S.tab==='notice')safeRender()},()=>{});
  S.db.collection('routine').onSnapshot(s=>{S.routine=s.docs.map(d=>Object.assign({id:d.id},d.data()));if(S.auth&&S.tab==='examactivity')safeRender()},()=>{});
})();
const nb=()=>{document.querySelectorAll('button').forEach(b=>{if(b.children.length)return;const m=b.textContent.match(/^(\S+) (.+)$/);if(m&&!/^[ঀ-৿A-Za-z0-9]/.test(m[1]))b.textContent=m[1]+' '+m[2]})};
new MutationObserver(nb).observe(document.body,{childList:true,subtree:true});
nb();
render();

// লাইট / ডার্ক মোড (পছন্দ এই ডিভাইসে মনে রাখা হয়; বাটন সেটিংস পাতায়)
(()=>{const R=document.documentElement,mq=matchMedia('(prefers-color-scheme: dark)');
  const dark=()=>R.dataset.theme?R.dataset.theme==='dark':mq.matches;
  try{const t=localStorage.getItem('theme');if(t==='dark'||t==='light')R.dataset.theme=t}catch(e){}
  window.__isDark=dark;
  window.__setTheme=t=>{R.dataset.theme=t;try{localStorage.setItem('theme',t)}catch(e){}render()};
})();

// আজকের তারিখ (ডিভাইসের সময় অনুযায়ী) — ইংরেজি, বাংলা ও হিজরি
const BM=['বৈশাখ','জ্যৈষ্ঠ','আষাঢ়','শ্রাবণ','ভাদ্র','আশ্বিন','কার্তিক','অগ্রহায়ণ','পৌষ','মাঘ','ফাল্গুন','চৈত্র'];
const HM=['মুহাররম','সফর','রবিউল আউয়াল','রবিউস সানি','জমাদিউল আউয়াল','জমাদিউস সানি','রজব','শা’বান','রমজান','শাওয়াল','জিলকদ','জিলহজ'];
function banglaDate(d){
  const y=d.getFullYear(),t=Date.UTC(y,d.getMonth(),d.getDate());
  let sy=y,by=y-593;if(t<Date.UTC(y,3,14)){sy=y-1;by=y-594}
  let n=Math.round((t-Date.UTC(sy,3,14))/864e5);const g=sy+1,leap=(g%4===0&&g%100!==0)||g%400===0;
  const L=[31,31,31,31,31,30,30,30,30,30,leap?31:30,30];let i=0;while(i<11&&n>=L[i]){n-=L[i];i++}
  return BM[i]+' '+bn(n+1)+', '+bn(by)}
function hijriDate(d){
  try{const p=new Intl.DateTimeFormat('en-u-ca-islamic-umalqura-nu-latn',{day:'numeric',month:'numeric',year:'numeric'}).formatToParts(d),g=k=>+((p.find(x=>x.type===k)||{}).value||0);
    const m=g('month'),dd=g('day'),yy=g('year');if(!m||!dd||!yy)return'';return HM[m-1]+' '+bn(dd)+', '+bn(yy)}catch(e){return''}}

// Firebase bridge (src/firebase/bridge.js) toast ব্যবহার করে
window.toast=toast;


// ---- শিক্ষার্থী ট্যাব: প্রোফাইল, উপস্থিতি, অ্যালামনাই ----
function pgKey(){return S.tab==='list'?(S.studentTab==='promo'?'promo':S.studentTab==='list'?'list':''):S.tab}
S.att=[];S.alumni=[];S.attDate='';
const today_=()=>{const d=new Date();return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0')};
let extraOn=false;
function extraSub(){
  if(extraOn||!S.db)return;extraOn=true;
  const on=(n,k)=>S.db.collection(n).onSnapshot(q=>{S[k]=q.docs.map(d=>Object.assign({id:d.id},d.data()));if(S.auth&&S.tab==='list'&&S.studentTab===n)safeRender()},()=>{});
  on('attendance','att');on('alumni','alumni');
}
function stuInfoRows(s,al){
  const c=S.classes.find(x=>x.id===s.classId),d=s.docs||{};
  const docs=[d.nid?'পিতা / মাতার NID':'',d.photo?'পাসপোর্ট সাইজ ছবি':'',d.birthCert?'জন্মনিবন্ধন সার্টিফিকেট':''].filter(Boolean).join(', ');
  return [['ইউনিক আইডি',s.uid||'—'],['শিক্ষার্থীর নাম',s.name||'—'],['শ্রেণি',al?(s.lastClass||'—'):(c?c.name:'—')],...(al?[['পাশের সাল',s.passYear?bn(s.passYear):'—']]:[]),['রোল নং',bn(s.roll||'')||'—'],['বিভাগ',s.grp?(divisionName(s.grp)||DIVN[s.grp]||s.grp):'—'],['পিতার নাম',s.father||'—'],['মাতার নাম',s.mother||'—'],['অভিভাবকের নাম',s.guardian||'—'],['ঠিকানা / গ্রাম',s.address||'—'],['মোবাইল নম্বর',s.phone?bn(s.phone):'—'],['জন্ম তারিখ',s.dob?bn(fmtDate(s.dob)):'—'],['জন্ম নিবন্ধন নম্বর',s.birthRegNo?bn(s.birthRegNo):'—'],['লিঙ্গ',GN[s.gender]||'—'],['ভর্তির বছর',s.admYear?bn(s.admYear):'—'],['প্রয়োজনীয় ডকুমেন্ট',docs||'জমা হয়নি'],['প্রোফাইল পূর্ণতা',bn(profPct(s))+'%']];
}
function openStuView(s,al){
  document.querySelectorAll('.cfo.stu').forEach(x=>x.remove());
  const o=document.createElement('div');o.className='cfo stu';o.setAttribute('role','dialog');o.setAttribute('aria-modal','true');
  const R=stuInfoRows(s,al),c=S.classes.find(x=>x.id===s.classId),cn=al?(s.lastClass||''):(c?c.name:'');
  o.innerHTML=`<div class="cfb stu-box"><div class="stu-hd"><div class="stu-hl"><div class="stu-ava">👤</div><div><div class="stu-nm">${esc(s.name||'—')}</div><div class="stu-sub">রোল: ${bn(s.roll||'')||'—'} | শ্রেণি: ${esc(cn||'—')}</div></div></div><div class="stu-hb noprint"><button type="button" class="btn s stu-pdf" id="stuViewPdf">📄 PDF সেভ করুন</button><button type="button" class="btn s xl-close" id="stuViewX">✖️ বন্ধ করুন</button></div></div><div class="stu-bd"><div class="tw"><table>${R.map(r=>`<tr><th class="l">${r[0]}</th><td class="l">${esc(r[1])}</td></tr>`). join('')}</table></div></div></div>`;
  document.body.appendChild(o);
  o.querySelector('#stuViewX').addEventListener('click',()=>o.remove());
  o.querySelector('#stuViewPdf').addEventListener('click',()=>stuInfoPdf(s,al));
}
async function stuInfoPdf(s,al){
  let dl=null;try{dl=await claude.use('downloads')}catch(e){}
  if(!dl){toast('এই ভিউতে PDF সেভ করা যাচ্ছে না।');return}
  try{
    await pdfFonts();const img=await logoImg();const mc=document.createElement('canvas').getContext('2d');
    const M=60,W=1100,LH=40;
    const cols=[{w:360,al:'left'},{w:620,al:'left'}];
    const rows=stuInfoRows(s,al).map(r=>({fs:26,cells:[String(r[0]),String(r[1]||'—')]}));
    const hs=cvRowH(mc,cols,rows,LH,24);
    const H=Math.max(1191,M+44+60+34+54+20+10+hs.reduce((a,b)=>a+b,0)+M);
    const cv=document.createElement('canvas');cv.width=W;cv.height=H;const c=cv.getContext('2d');c.fillStyle='#fff';c.fillRect(0,0,W,H);c.textBaseline='top';
    c.fillStyle='#000';c.textAlign='center';let y=M;if(img)c.drawImage(img,M,M,120,120);
    c.direction='rtl';c.font='400 20px Amiri,"Noto Naskh Arabic",serif';c.fillText('اقْرَأْ بِاسْمِ رَبِّكَ الَّذِي خَلَقَ',W/2,y);c.direction='ltr';y+=44;
    c.font='700 34px '+FBN;c.fillText('দাসপাড়া আলিম মাদ্রাসা, মান্দা, নওগাঁ',W/2,y);y+=54;
    c.font='700 30px '+FBN;c.fillText('শিক্ষার্থীর তথ্য',W/2,y);y+=30;
    cvTable(c,M,y+10,cols,rows,hs,LH);
    const blob=await buildPdf(toPages(cv,W,H,{fit:true}));
    await dl.save({filename:'student-info-'+(en(s.uid||s.roll||'x').replace(/[^\w]/g,'')||'x')+'.pdf',data:blob});
    toast('PDF সেভ হয়েছে।');
  }catch(e){if(e&&e.code==='declined')return;toast('PDF তৈরি বা সেভ করা যায়নি।')}
}
function profileCard(s,c){
  const docs=s.docs?[s.docs.nid?'পিতা / মাতার NID':'',s.docs.photo?'পাসপোর্ট সাইজ ছবি':'',s.docs.birthCert?'জন্মনিবন্ধন সার্টিফিকেট':''].filter(Boolean).join(', '):'';
  const R=[['রোল নং',bn(s.roll||'')],['শ্রেণি',c.name],['পিতার নাম',s.father],['মাতার নাম',s.mother],['অভিভাবকের নাম',s.guardian],['ঠিকানা / গ্রাম',s.address],['অভিভাবকের মোবাইল',s.phone],['জন্ম তারিখ',s.dob],...(s.birthRegNo?[['জন্ম নিবন্ধন নম্বর',bn(s.birthRegNo)]]:[]),['লিঙ্গ',{boy:'বালক',girl:'বালিকা',other:'অন্যান্য'}[s.gender]],['ভর্তির বছর',bn(s.admYear||'')],...(s.docs?[['প্রয়োজনীয় ডকুমেন্ট',docs||'জমা হয়নি']]:[])];
  return`<div class="card noprint"><h2>👤 ${esc(s.name)}</h2><div class="tw"><table>${R.map(r=>`<tr><th class="l">${r[0]}</th><td class="l">${esc(r[1]||'—')}</td></tr>`).join('')}</table></div></div>`;
}
function attView(){
  extraSub();
  const c=curCls();if(!c)return empty('আগে শ্রেণি যোগ করুন।');
  const date=S.attDate||today_(),L=S.students.filter(s=>s.classId===c.id).sort(byRoll),rec=S.att.find(a=>a.id===c.id+'_'+date);
  const month=S.att.filter(a=>a.classId===c.id&&a.date.slice(0,7)===date.slice(0,7)),dis=S.isAdmin?'':' disabled';
  const rows=L.map(s=>{const days=month.filter(a=>s.id in a.p),came=days.filter(a=>a.p[s.id]).length;
    return`<tr><td>${bn(esc(s.roll))}</td><td class="l">${esc(s.name)}</td><td><input type="checkbox" class="atk" data-id="${esc(s.id)}" style="width:auto"${!rec||rec.p[s.id]?' checked':''}${dis}></td><td>${bn(came)} / ${bn(days.length)}</td></tr>`}).join('');
  const n=rec?L.filter(s=>rec.p[s.id]).length:0;
  return`<div class="card noprint"><div class="row"><div>${clsSel()}</div><div><label>তারিখ</label><input type="date" id="attDate" value="${date}" max="${today_()}"></div></div></div>
  <div class="card"><h2>✅ উপস্থিতি — ${esc(c.name)}</h2><p class="mu">${rec?`সংরক্ষিত: উপস্থিত ${bn(n)} জন, অনুপস্থিত ${bn(L.length-n)} জন`:'এই তারিখের হাজিরা এখনো সংরক্ষণ হয়নি।'}</p>
  ${L.length?`<div class="tw"><table><tr><th>রোল</th><th class="l">নাম</th><th>উপস্থিত</th><th>এই মাসে</th></tr>${rows}</table></div>${S.isAdmin?'<button class="btn" data-a="attSave">💾 হাজিরা সংরক্ষণ</button>':''}`:'<p class="mu">এই শ্রেণিতে কোনো শিক্ষার্থী নেই।</p>'}</div>`;
}
let alSel=new Set();
function alRows(){
  const o=document.querySelector('.cfo.al');if(!o)return;
  const cid=$('#alCls').value,lg=$('#alDiv').value,tb=$('#alTbody');
  const L=S.students.filter(s=>s.classId===cid&&(!lg||s.grp===lg)).sort(byRoll);
  tb.innerHTML=L.length?L.map(s=>`<tr><td><input type="checkbox" class="alk" data-id="${esc(s.id)}" style="width:auto"${alSel.has(s.id)?' checked':''}></td><td>${bn(esc(s.roll))}</td><td class="l">${esc(s.name)}</td></tr>`).join(''):'<tr><td colspan="3" class="mu">এই শ্রেণিতে কোনো শিক্ষার্থী নেই।</td></tr>';
  alCnt();
}
function alCnt(){const o=document.querySelector('.cfo.al');if(!o)return;const n=o.querySelectorAll('.alk:checked').length,c=$('#alCnt');if(c)c.textContent='বাছাই: '+bn(n)+' জন';}
function openAlumniAdd(){
  document.querySelectorAll('.cfo.al').forEach(x=>x.remove());
  const c=curCls()||S.classes[0];if(!c){toast('আগে শ্রেণি যোগ করুন।');return}
  alSel=new Set();
  const o=document.createElement('div');o.className='cfo stu al';o.setAttribute('role','dialog');o.setAttribute('aria-modal','true');
  o.innerHTML=`<div class="cfb stu-box"><div class="stu-hd"><div class="stu-hl"><div class="stu-ava">🎓</div><div><div class="stu-nm">অ্যালামনাইতে যোগ করুন</div><div class="stu-sub">শিক্ষার্থী বাছাই করুন</div></div></div><div class="stu-hb"><button type="button" class="btn s xl-close" id="alClose">✖️ বন্ধ করুন</button></div></div><div class="al-flt"><div><label>শ্রেণি</label><select id="alCls">${S.classes.map(x=>`<option value="${esc(x.id)}"${x.id===c.id?' selected':''}>${esc(x.name)}</option>`).join('')}</select></div><div><label>বিভাগ</label><select id="alDiv">${customDivisionOptions('',true,'সব বিভাগ')}</select></div><div><label>পাশের সাল</label><input id="alYear" inputmode="numeric" value="${new Date().getFullYear()}"></div></div><div class="al-bd"><div class="tw"><table><thead><tr><th>বাছাই</th><th>রোল</th><th class="l">নাম</th></tr></thead><tbody id="alTbody"></tbody></table></div></div><div class="al-ft"><span class="mu" id="alCnt">বাছাই: ০ জন</span><button type="button" class="btn" id="alAddGo">🎓 বাছাই করা শিক্ষার্থীদের অ্যালামনাই করুন</button></div></div>`;
  document.body.appendChild(o);
  alRows();
  o.addEventListener('change',e=>{
    const t=e.target;
    if(t.classList.contains('alk')){if(t.checked)alSel.add(t.dataset.id);else alSel.delete(t.dataset.id);alCnt();return}
    if(t.id==='alCls'||t.id==='alDiv')alRows();
  });
  o.querySelector('#alClose').addEventListener('click',()=>o.remove());
  o.querySelector('#alAddGo').addEventListener('click',()=>alSave(o));
}
async function alSave(o){
  const ids=[...o.querySelectorAll('.alk:checked')].map(x=>x.dataset.id),year=en((o.querySelector('#alYear')||{}).value.trim());
  if(!ids.length){toast('অন্তত একজনকে বাছাই করুন।');return}
  if(!/^\d{4}$/.test(year)){toast('পাশের সাল ৪ সংখ্যায় লিখুন।');return}
  const gb=o.querySelector('#alAddGo');if(gb.disabled)return;gb.disabled=true;
  try{
    for(const id of ids){const st=S.students.find(s=>s.id===id);if(!st)continue;const d=Object.assign({},st);delete d.id;
      const sc=S.classes.find(x=>x.id===st.classId);
      await S.db.doc('alumni/'+id).set(Object.assign(d,{passYear:year,lastClass:sc?sc.name:''}));await S.db.doc('students/'+id).delete()}
    o.remove();render();toast('🎓 অ্যালামনাইতে যোগ হয়েছে।');
  }catch(x){gb.disabled=false;toast('সংরক্ষণ হয়নি: '+((x&&x.message)||'অনুমতি নেই'))}
}
function openClassPopup(c){
  if(!S.isAdmin)return;
  document.querySelectorAll('.cfo.clspop').forEach(x=>x.remove());
  const o=document.createElement('div');o.className='cfo stu clspop';o.setAttribute('role','dialog');o.setAttribute('aria-modal','true');
  o.innerHTML=`<div class="cfb stu-box"><div class="stu-hd"><div class="stu-hl"><div class="stu-ava">🏫</div><div><div class="stu-nm">✏️ শ্রেণি আপডেট</div><div class="stu-sub">${esc(c.name)}</div></div></div><div class="stu-hb"><button type="button" class="btn s xl-close" id="clspX">✖️ বন্ধ করুন</button></div></div><div class="stu-bd"><div class="row"><div><label>শ্রেণির নাম *</label><input id="clspName" value="${esc(c.base||c.name)}" placeholder="যেমন: ষষ্ঠ শ্রেণি" autocomplete="off"></div></div><div id="clspMsg" class="fail" style="min-height:22px;margin-top:6px"></div></div><div class="al-ft" style="justify-content:flex-end"><button type="button" class="btn" id="clspSave">💾 শ্রেণি আপডেট</button></div></div>`;
  document.body.appendChild(o);
  o.querySelector('#clspX').addEventListener('click',()=>o.remove());
  o.querySelector('#clspSave').addEventListener('click',async function(){
    if(this.disabled)return;
    const msg=o.querySelector('#clspMsg'),name=o.querySelector('#clspName').value.trim().replace(/\s*[\(（]\s*(বিজ্ঞান|মানবিক)\s*[\)）]/g,'').trim();
    msg.textContent='';
    if(!name){msg.textContent='শ্রেণির নাম লিখুন।';return}
    const key=clsKey(name,c.div||'');
    if(S.classes.some(x=>x.id!==c.id&&clsKey(x.base||x.name,x.div)===key)){msg.textContent='❌ এই শ্রেণি আগে থেকেই আছে। একই শ্রেণি দুইবার যোগ করা যাবে না।';return}
    this.disabled=true;
    try{await S.db.doc('classes/'+c.id).set({name,div:c.div||'',subjects:c.subjects||[]});o.remove();render();toast('✅ শ্রেণি আপডেট হয়েছে।')}catch(err){this.disabled=false;msg.textContent='সংরক্ষণ হয়নি: '+((err&&err.message)||'অনুমতি নেই')}
  });
}
function openDivPopup(d){
  if(!S.isAdmin)return;
  document.querySelectorAll('.cfo.divpop').forEach(x=>x.remove());
  const o=document.createElement('div');o.className='cfo stu divpop';o.setAttribute('role','dialog');o.setAttribute('aria-modal','true');
  o.innerHTML=`<div class="cfb stu-box"><div class="stu-hd"><div class="stu-hl"><div class="stu-ava">🏷️</div><div><div class="stu-nm">✏️ বিভাগ আপডেট</div><div class="stu-sub">${esc(d.name||'')}</div></div></div><div class="stu-hb"><button type="button" class="btn s xl-close" id="divpX">✖️ বন্ধ করুন</button></div></div><div class="stu-bd"><div class="row"><div><label>বিভাগের নাম *</label><input id="divpName" value="${esc(d.name||'')}" placeholder="যেমন: বিজ্ঞান" autocomplete="off"></div></div><div id="divpMsg" class="fail" style="min-height:22px;margin-top:6px"></div></div><div class="al-ft" style="justify-content:flex-end"><button type="button" class="btn" id="divpSave">💾 বিভাগ আপডেট</button></div></div>`;
  document.body.appendChild(o);
  o.querySelector('#divpX').addEventListener('click',()=>o.remove());
  o.querySelector('#divpSave').addEventListener('click',async function(){
    if(this.disabled)return;
    const msg=o.querySelector('#divpMsg'),name=o.querySelector('#divpName').value.trim();
    msg.textContent='';
    if(!name){msg.textContent='বিভাগের নাম লিখুন।';return}
    if(S.divisions.some(x=>x.id!==d.id&&subKey(x.name)===subKey(name))){msg.textContent='এই বিভাগ আগে থেকেই আছে।';return}
    this.disabled=true;
    try{await S.db.doc('divisions/'+d.id).set({name,updated:Date.now()},{merge:true});o.remove();render();toast('বিভাগ আপডেট হয়েছে।')}catch(err){this.disabled=false;msg.textContent='সংরক্ষণ হয়নি: '+((err&&err.message)||'অনুমতি নেই')}
  });
}
function alumniView(){
  extraSub();
  const c=curCls(),L=c?S.students.filter(s=>s.classId===c.id).sort(byRoll):[];
  const yrs=[...new Set(S.alumni.map(x=>String(x.passYear||'')))].filter(Boolean).sort().reverse();
  const lcs=[...new Set(S.alumni.map(x=>x.lastClass||''))].filter(Boolean).sort();
  const fy=yrs.includes(S.alYr)?S.alYr:'',fc=lcs.includes(S.alCl)?S.alCl:'';
  const A=S.alumni.filter(x=>(!fy||String(x.passYear||'')===fy)&&(!fc||(x.lastClass||'')===fc)).sort((a,b)=>String(b.passYear).localeCompare(String(a.passYear))||byRoll(a,b));
  const ab=A.filter(x=>x.gender==='boy').length,ag=A.filter(x=>x.gender==='girl').length;
  const sb_=S.alumni.filter(x=>x.gender==='boy').length,sg_=S.alumni.filter(x=>x.gender==='girl').length;
  const stat=`📊 অ্যালামনাই পরিসংখ্যান — মোট শিক্ষার্থী: ${bn(S.alumni.length)} · ছাত্র: ${bn(sb_)} · ছাত্রী: ${bn(sg_)}`;
  const add=S.isAdmin?`<div class="card noprint" style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:8px"><div class="mu" style="font-weight:600">${stat}</div><button class="btn" style="margin:0" data-a="alOpen">➕ অ্যালামনাইতে যোগ করুন</button></div>`:`<div class="card"><div class="mu" style="font-weight:600">${stat}</div></div>`;
  return add+`<div class="card"><div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:8px"><h2 style="margin:0">🎓 অ্যালামনাই শিক্ষার্থী তালিকা</h2><div class="noprint" style="display:flex;flex-wrap:nowrap;align-items:center;gap:8px;overflow-x:auto"><label for="alFY" style="margin:0;white-space:nowrap;font-size:13px">পাশের সাল</label><select id="alFY" style="margin:0;width:auto;min-width:96px"><option value="">সব সাল</option>${yrs.map(y=>`<option value="${esc(y)}"${y===fy?' selected':''}>${bn(esc(y))}</option>`).join('')}</select><label for="alFC" style="margin:0;white-space:nowrap;font-size:13px">শেষ শ্রেণি</label><select id="alFC" style="margin:0;width:auto;min-width:120px"><option value="">সব শ্রেণি</option>${lcs.map(y=>`<option value="${esc(y)}"${y===fc?' selected':''}>${esc(y)}</option>`).join('')}</select></div></div><p class="mu" style="margin:4px 0 8px">শ্রেণি: ${fc?esc(fc):'সব শ্রেণি'} · মোট শিক্ষার্থী: ${bn(A.length)} · ছাত্র: ${bn(ab)} · ছাত্রী: ${bn(ag)}</p>${A.length?`<div class="tw"><table><tr><th>পাশের সাল</th><th class="l">নাম</th><th>শেষ শ্রেণি</th><th>প্রোফাইল</th>${S.isAdmin?'<th>ব্যবস্থা</th>':''}</tr>${A.map(s=>`<tr><td>${bn(esc(s.passYear))}</td><td class="l">${esc(s.name)}</td><td>${esc(s.lastClass)}</td><td><button type="button" class="btn s t" style="margin:0" data-a="alView" data-id="${esc(s.id)}" title="শিক্ষার্থীর সব তথ্য দেখুন">👁️</button></td>${S.isAdmin?`<td><button class="btn s" data-a="alBack" data-id="${esc(s.id)}">↩️ ফেরত</button></td>`:''}</tr>`).join('')}</table></div>`:'<p class="mu">এখনো কেউ নেই।</p>'}</div>`;
}
function upoList(){
  const fl=S.upoFl==='no'?'no':'yes';
  const base=S.students.filter(s=>fl==='no'?!s.upobritti:!!s.upobritti);
  const fc=S.classes.some(c=>c.id===S.upoCls)?S.upoCls:'',fd=S.upoDiv&&divisionName(S.upoDiv)?S.upoDiv:'';
  const U1=base.filter(s=>(!fc||s.classId===fc)&&(!fd||s.grp===fd)).sort((a,b)=>{const ia=S.classes.findIndex(x=>x.id===a.classId),ib=S.classes.findIndex(x=>x.id===b.classId);return ia-ib||byRoll(a,b)});
  const rl=U1.some(s=>s.id===S.upoRl)?S.upoRl:'',L=rl?U1.filter(s=>s.id===rl):U1;
  return{fl,fc,fd,U1,rl,L};
}
function upobView(){
  const U=S.students.filter(s=>!!s.upobritti);
  const total=S.students.length,yes=U.length,no=total-yes,N=S.students.filter(s=>!s.upobritti);
  const bc=L=>L.filter(s=>s.gender==='boy').length,gc=L=>L.filter(s=>s.gender==='girl').length;
  const sc=(ic,lb,n,cl,L)=>`<div class="stu-stat" style="--sc:${cl}"><span class="ic">${ic}</span><div class="tx"><div class="lb">${lb}</div><div class="vl">${bn(n)}</div><div class="sb"><span class="dash-pill boy"><i>👦</i>ছাত্র<b>${bn(bc(L))}</b></span><span class="dash-pill girl"><i>👧</i>ছাত্রী<b>${bn(gc(L))}</b></span></div></div></div>`;
  const {fl,fc,fd,U1,rl,L}=upoList();
  const rows=L.length?L.map(s=>{const c=S.classes.find(x=>x.id===s.classId);return`<tr><td>${bn(esc(s.roll||''))}</td><td class="l">${esc(s.name)}</td><td>${esc(c?c.name:'—')}</td><td>${s.grp?esc(divisionName(s.grp)||DIVN[s.grp]||s.grp):'—'}</td><td><button type="button" class="btn s t" style="margin:0" data-a="stuView" data-id="${esc(s.id)}" title="শিক্ষার্থীর সব তথ্য দেখুন">👁️</button></td>${S.isAdmin?`<td><button type="button" class="btn s t" style="margin:0" data-a="upoOpen" data-id="${esc(s.id)}">✏️ আপডেট</button></td>`:''}</tr>`}).join(''):`<tr><td colspan="${S.isAdmin?6:5}" class="mu">${fl==='no'?'উপবৃত্তি পায় না এমন কোনো শিক্ষার্থী নেই।':'কোনো উপবৃত্তিপ্রাপ্ত শিক্ষার্থী নেই।'}</td></tr>`;
  const rdo=(v,lb)=>`<label style="display:inline-flex;align-items:center;gap:4px;margin:0;font-size:13px;font-weight:600;white-space:nowrap;cursor:pointer"><input type="radio" name="upoFl" data-sel="upoFl" value="${v}" style="width:auto;margin:0"${fl===v?' checked':''}> ${lb}</label>`;
  return`<div class="card noprint" style="display:flex;flex-wrap:wrap;align-items:stretch;gap:8px">${sc('👥','মোট শিক্ষার্থী',total,'#2563eb',S.students)}${sc('🎁','উপবৃত্তি পায়',yes,'#16a34a',U)}${sc('🚫','উপবৃত্তি পায় না',no,'#dc2626',N)}</div><div class="card"><div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:8px"><h2 style="margin:0">📋 শিক্ষার্থী ও শ্রেণি খুঁজুন</h2>${S.isAdmin?'<button type="button" class="btn noprint" style="margin:0" data-a="upoOpen">➕ শিক্ষার্থী যোগ করুন</button>':''}</div><div class="row" style="margin-top:6px"><div><label>শ্রেণি</label><select data-sel="upoCls"><option value="">সব শ্রেণি</option>${S.classes.map(c=>`<option value="${esc(c.id)}"${c.id===fc?' selected':''}>${esc(c.name)}</option>`).join('')}</select></div><div><label>বিভাগ</label><select data-sel="upoDiv">${customDivisionOptions(fd,true,'সব বিভাগ')}</select></div><div><label>রোল</label><select data-sel="upoRl"><option value="">সব রোল</option>${U1.map(s=>`<option value="${esc(s.id)}"${s.id===rl?' selected':''}>${bn(esc(s.roll||''))} - ${esc(s.name)}</option>`).join('')}</select></div></div></div><div class="card"><div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:8px"><h2 style="margin:0">🎁 উপবৃত্তিপ্রাপ্ত শিক্ষার্থী তালিকা</h2><div class="noprint" style="display:flex;flex-wrap:wrap;align-items:center;gap:10px">${rdo('yes','উপবৃত্তিপ্রাপ্ত')}${rdo('no','উপবৃত্তি পায় না')}<button type="button" class="btn" style="margin:0" data-a="resPdf" data-k="upo">📄 PDF সেভ করুন</button></div></div><div class="tw" style="margin-top:10px"><table><tr><th>রোল</th><th class="l">শিক্ষার্থীর নাম</th><th>শ্রেণি</th><th>বিভাগ</th><th>প্রোফাইল</th>${S.isAdmin?'<th>ব্যবস্থা</th>':''}</tr>${rows}</table></div></div>`;
}
function upoOpen(id){
  document.querySelectorAll('.cfo.stu.upo').forEach(x=>x.remove());
  const st=id?S.students.find(s=>s.id===id):null,ed=!!st;
  const c=(st&&S.classes.find(x=>x.id===st.classId))||curCls()||S.classes[0];if(!c){toast('আগে শ্রেণি যোগ করুন।');return}
  const o=document.createElement('div');o.className='cfo stu upo';o.setAttribute('role','dialog');o.setAttribute('aria-modal','true');
  o.innerHTML=`<div class="cfb stu-box"><div class="stu-hd"><div class="stu-hl"><div class="stu-ava">🎁</div><div><div class="stu-nm">উপবৃত্তিপ্রাপ্ত শিক্ষার্থী ${ed?'আপডেট করুন':'যোগ করুন'}</div><div class="stu-sub">যে শিক্ষার্থীরা উপবৃত্তি পায় তাদের টিক দিন</div></div></div><div class="stu-hb"><button type="button" class="btn s xl-close" id="upoClose">✖️ বন্ধ করুন</button></div></div><div class="al-flt"><div><label>শ্রেণি</label><select id="upoClsM">${S.classes.map(x=>`<option value="${esc(x.id)}"${x.id===c.id?' selected':''}>${esc(x.name)}</option>`).join('')}</select></div><div><label>রোল</label><select id="upoRlM"><option value="">সব রোল</option></select></div><div><label>বিভাগ</label><select id="upoDivM">${customDivisionOptions('',true,'সব বিভাগ')}</select></div></div><div class="al-bd"><div class="tw"><table><thead><tr><th>বাছাই</th><th>রোল</th><th class="l">নাম</th><th>বিভাগ</th></tr></thead><tbody id="upoTbody"></tbody></table></div></div><div class="al-ft"><span class="mu" id="upoCnt">বাছাই: ০ জন</span><button type="button" class="btn" id="upoSave">${ed?'✏️ আপডেট':'💾 সংরক্ষণ'}</button></div></div>`;
  document.body.appendChild(o);
  upoRows();
  o.addEventListener('change',e=>{const t=e.target;if(t.classList.contains('upok')){upoCnt();return}if(t.id==='upoClsM'||t.id==='upoDivM')upoRows(true);else if(t.id==='upoRlM')upoRows()});
  o.querySelector('#upoClose').addEventListener('click',()=>o.remove());
  o.querySelector('#upoSave').addEventListener('click',()=>upoSave(o));
}
function upoRows(resetRl){
  const o=document.querySelector('.cfo.upo');if(!o)return;
  const cid=$('#upoClsM').value,lg=$('#upoDivM').value,tb=$('#upoTbody'),rs=$('#upoRlM');
  const A=S.students.filter(s=>s.classId===cid&&(!lg||s.grp===lg)).sort(byRoll);
  const curRl=rs.value;
  if(resetRl||!A.some(s=>s.id===curRl))rs.innerHTML='<option value="">সব রোল</option>'+A.map(s=>`<option value="${esc(s.id)}">${bn(esc(s.roll||''))} - ${esc(s.name)}</option>`).join('');
  const sr=rs.value,L=sr?A.filter(s=>s.id===sr):A;
  tb.innerHTML=L.length?L.map(s=>`<tr><td><input type="checkbox" class="upok" data-id="${esc(s.id)}" style="width:auto"${s.upobritti?' checked':''}></td><td>${bn(esc(s.roll||''))}</td><td class="l">${esc(s.name)}</td><td>${s.grp?esc(divisionName(s.grp)||DIVN[s.grp]||s.grp):'—'}</td></tr>`).join(''):'<tr><td colspan="4" class="mu">এই শ্রেণিতে কোনো শিক্ষার্থী নেই।</td></tr>';
  upoCnt();
}
function upoCnt(){const o=document.querySelector('.cfo.upo');if(!o)return;const n=o.querySelectorAll('.upok:checked').length,c=$('#upoCnt');if(c)c.textContent='বাছাই: '+bn(n)+' জন';}
async function upoSave(o){
  const go=o.querySelector('#upoSave');if(go.disabled)return;go.disabled=true;
  try{
    let n=0;
    for(const x of[...o.querySelectorAll('.upok')]){
      const st=S.students.find(s=>s.id===x.dataset.id);if(!st)continue;
      const want=!!x.checked;if(!!st.upobritti===want)continue;
      const rest=Object.assign({},st);delete rest.id;rest.upobritti=want;
      await S.db.doc('students/'+st.id).set(rest);
      const i=S.students.findIndex(s=>s.id===st.id);if(i>=0)S.students[i]=Object.assign({id:st.id},rest);
      n++;
    }
    o.remove();render();toast(n?'✅ '+bn(n)+' জনের উপবৃত্তির তথ্য সংরক্ষণ হয়েছে।':'কোনো পরিবর্তন হয়নি।');
  }catch(x){go.disabled=false;toast('সংরক্ষণ হয়নি: '+((x&&x.message)||'অনুমতি নেই'))}
}
document.addEventListener('change',e=>{if(e.target.id==='attDate'){S.attDate=e.target.value;render()}else if(e.target.id==='alFY'){S.alYr=e.target.value;render()}else if(e.target.id==='alFC'){S.alCl=e.target.value;render()}});
document.addEventListener('click',async e=>{
  const t=e.target.closest('[data-student-tab]');
  if(t){S.tab='list';S.studentTab=t.dataset.studentTab;S.rl='';S.es=null;render();return}
  const b=e.target.closest('[data-a]');if(!b||!S.isAdmin)return;
  const a=b.dataset.a;
  try{
    if(a==='alOpen'){openAlumniAdd();return}
    if(a==='upoOpen'){upoOpen(b.dataset.id);return}
    if(a==='upoRm'){
      const st=S.students.find(s=>s.id===b.dataset.id);if(!st||!st.upobritti)return;
      const rest=Object.assign({},st);delete rest.id;rest.upobritti=false;
      await S.db.doc('students/'+st.id).set(rest);
      const i=S.students.findIndex(s=>s.id===st.id);if(i>=0)S.students[i]=Object.assign({id:st.id},rest);
      render();toast('🎁 '+st.name+' উপবৃত্তিপ্রাপ্ত তালিকা থেকে সরানো হয়েছে।');return}
    if(a==='attSave'){
      const date=S.attDate||today_(),p={};document.querySelectorAll('.atk').forEach(x=>{p[x.dataset.id]=x.checked?1:0});
      await S.db.doc('attendance/'+S.cls+'_'+date).set({classId:S.cls,date,p});toast('হাজিরা সংরক্ষণ হয়েছে।');render();
    }else if(a==='alAdd'){
      const ids=[...document.querySelectorAll('.alk:checked')].map(x=>x.dataset.id),year=en($('#alYear').value.trim()),c=curCls();
      if(!ids.length){toast('অন্তত একজনকে বাছাই করুন।');return}
      if(!/^\d{4}$/.test(year)){toast('পাশের সাল ৪ সংখ্যায় লিখুন।');return}
      b.disabled=true;
      for(const id of ids){const st=S.students.find(s=>s.id===id);if(!st)continue;const d=Object.assign({},st);delete d.id;
        await S.db.doc('alumni/'+id).set(Object.assign(d,{passYear:year,lastClass:c.name}));await S.db.doc('students/'+id).delete()}
      render();
    }else if(a==='alBack'){
      const st=S.alumni.find(s=>s.id===b.dataset.id);if(!st)return;
      if(!S.classes.some(c=>c.id===st.classId)){toast('আগের শ্রেণিটি আর নেই।');return}
      if(rollOwner(st.classId,st.roll)){toast('ওই শ্রেণিতে এই রোল অন্য কারও আছে।');return}
      const d=Object.assign({},st);delete d.id;delete d.passYear;delete d.lastClass;
      await S.db.doc('students/'+st.id).set(d);await S.db.doc('alumni/'+st.id).delete();render();
    }
  }catch(x){toast('সংরক্ষণ হয়নি: '+((x&&x.message)||'অনুমতি নেই'))}
});


// ---- পরীক্ষা কার্যক্রম: রুটিন, হল সেটআপ, কক্ষ পরিদর্শক ----
S.halls=[];S.duties=[];
let examOn=false;
function examSub(){
  if(examOn||!S.db)return;examOn=true;
  const on=(n,k)=>S.db.collection(n).onSnapshot(q=>{S[k]=q.docs.map(d=>Object.assign({id:d.id},d.data()));if(S.auth&&S.tab==='examactivity')safeRender()},()=>{});
  on('halls','halls');on('duties','duties');
}
const hallSort=()=>S.halls.slice().sort((a,b)=>String(a.name).localeCompare(String(b.name),'bn',{numeric:true}));
const inRange=a=>S.students.filter(s=>s.classId===a.classId&&rollN(s)>=a.from&&rollN(s)<=a.to);
const seated=h=>(h.alloc||[]).reduce((n,a)=>n+inRange(a).length,0);
const clsName=id=>(S.classes.find(c=>c.id===id)||{}).name||'—';
const dmy=d=>bn(String(d).split('-').reverse().join('/'));
const PBTN='<button class="btn noprint" data-a="print">🖨️ প্রিন্ট</button>';
function examActivityView(){
  examSub();
  const T=[{id:'routine',ic:'📅',t:'পরীক্ষার রুটিন',s:'দাখিল ও আলিম পরীক্ষার রুটিন'},{id:'hall',ic:'🏫',t:'এক্সাম হল সেটআপ',s:'কক্ষ যোগ ও আসন বণ্টন'},{id:'duty',ic:'🧑‍🏫',t:'কক্ষ পরিদর্শক সেটআপ',s:'পরীক্ষার দিনের পরিদর্শক নির্ধারণ'},{id:'fee',ic:'💵',t:'পরীক্ষার ফি',s:'পরীক্ষার ফি আদায় ও হিসাব'},{id:'question',ic:'❓',t:'প্রশ্ন ট্র্যাকিং',s:'প্রশ্নপত্র ট্র্যাকিং ও ব্যবস্থাপনা'},{id:'answer',ic:'📄',t:'উত্তরপত্র ট্র্যাকিং',s:'উত্তরপত্র ট্র্যাকিং ও ব্যবস্থাপনা'},{id:'onanno',ic:'📌',t:'অন্যান্য',s:'অন্যান্য পরীক্ষা কার্যক্রম'}];
  const cur=T.find(x=>x.id===S.examTab);
  if(!cur)return`<div class="card fp-list-page"><div class="fp-list-hd"><h2>📋 পরীক্ষা কার্যক্রম</h2><p class="mu">পরীক্ষার রুটিন, হল সেটআপ ও কক্ষ পরিদর্শক ব্যবস্থাপনা করুন।</p></div><div class="fp-scroll"><div class="fp-cards" role="tablist">${T.map(t=>`<button type="button" class="fp-card" data-exam-tab="${t.id}"><span class="fp-icon">${t.ic}</span><b class="fp-title">${t.t}</b><span class="fp-sub">${t.s}</span></button>`).join('')}</div></div></div>`;
  const body=cur.id==='onanno'?`<div class="card"><h2>📌 অন্যান্য</h2><p class="mu">অন্যান্য এখনো যোগ করা হয়নি।</p></div>`:cur.id==='fee'?`<div class="card"><h2>💵 পরীক্ষার ফি</h2><p class="mu">পরীক্ষার ফি এখনো যোগ করা হয়নি।</p></div>`:cur.id==='question'?`<div class="card"><h2>❓ প্রশ্ন ট্র্যাকিং</h2><p class="mu">প্রশ্ন ট্র্যাকিং এখনো যোগ করা হয়নি।</p></div>`:cur.id==='answer'?`<div class="card"><h2>📄 উত্তরপত্র ট্র্যাকিং</h2><p class="mu">উত্তরপত্র ট্র্যাকিং এখনো যোগ করা হয়নি।</p></div>`:cur.id==='hall'?hallView():cur.id==='duty'?dutyView():V.routine();
  return`<div class="card fp-page sub-page"><div class="extra-hd noprint"><h2>${cur.ic} ${cur.t}</h2><button type="button" class="btn s" data-a="examBack">⬅️ পিছনে</button></div><div class="fp-scroll"><div class="fp-body">${body}</div></div></div>`;
}
function hallView(){
  const ad=S.isAdmin,H=hallSort();
  const add=ad?`<div class="card noprint"><h2>➕ নতুন কক্ষ</h2><div class="row"><div><label>কক্ষের নাম / নম্বর *</label><input id="hn" autocomplete="off"></div><div><label>আসন সংখ্যা *</label><input id="hc" inputmode="numeric"></div></div><button class="btn" data-a="hallAdd">➕ কক্ষ যোগ করুন</button></div>
  ${H.length&&S.classes.length?`<div class="card noprint"><h2>🪑 আসন বণ্টন</h2><div class="row"><div><label>কক্ষ</label><select id="ah">${H.map(h=>`<option value="${esc(h.id)}">${esc(h.name)}</option>`).join('')}</select></div><div><label>শ্রেণি</label><select id="ac">${S.classes.map(c=>`<option value="${esc(c.id)}">${esc(c.name)}</option>`).join('')}</select></div></div><div class="row"><div><label>রোল থেকে *</label><input id="af" inputmode="numeric"></div><div><label>রোল পর্যন্ত *</label><input id="at" inputmode="numeric"></div></div><button class="btn" data-a="allocAdd">➕ বণ্টন করুন</button></div>`:''}`:'';
  const list=H.map(h=>`<div class="card"><h2>🚪 কক্ষ: ${esc(h.name)}</h2><p class="mu">আসন ${bn(h.cap)} · বসবে ${bn(seated(h))} জন</p>${(h.alloc||[]).length?`<div class="tw"><table><tr><th>শ্রেণি</th><th>রোল</th><th>পরীক্ষার্থী</th>${ad?'<th class="noprint"></th>':''}</tr>${h.alloc.map((a,i)=>`<tr><td>${esc(clsName(a.classId))}</td><td>${bn(a.from)} – ${bn(a.to)}</td><td>${bn(inRange(a).length)}</td>${ad?`<td class="noprint"><button class="btn d" data-a="allocDel" data-id="${esc(h.id)}" data-i="${i}">সরান</button></td>`:''}</tr>`).join('')}</table></div>`:'<p class="mu">এখনো আসন বণ্টন হয়নি।</p>'}${ad?`<button class="btn d noprint" data-a="hallDel" data-id="${esc(h.id)}">🗑️ কক্ষ মুছুন</button>`:''}</div>`).join('');
  return add+(H.length?`<div class="card noprint">${PBTN}</div>`+list:'<div class="card"><p class="mu">এখনো কোনো কক্ষ যোগ হয়নি।</p></div>');
}
function dutyView(){
  const ad=S.isAdmin,H=hallSort(),names=[...new Set(people().map(p=>p.u.name).filter(Boolean))];
  const opts=first=>`<option value="">${first}</option>`+names.map(n=>`<option>${esc(n)}</option>`).join('');
  const hn=id=>(S.halls.find(h=>h.id===id)||{}).name||'—';
  const add=!ad?'':!H.length?'<div class="card"><p class="mu">আগে "এক্সাম হল সেটআপ" থেকে কক্ষ যোগ করুন।</p></div>':!names.length?'<div class="card"><p class="mu">আগে "শিক্ষক / কর্মচারী" ট্যাব থেকে শিক্ষক যোগ করুন।</p></div>':
  `<div class="card noprint"><h2>➕ পরিদর্শক নির্ধারণ</h2><div class="row"><div><label>পরীক্ষার তারিখ *</label><input id="dd" type="date"></div><div><label>কক্ষ *</label><select id="dh">${H.map(h=>`<option value="${esc(h.id)}">${esc(h.name)}</option>`).join('')}</select></div></div><div class="row"><div><label>পরিদর্শক ১ *</label><select id="d1">${opts('— বাছুন —')}</select></div><div><label>পরিদর্শক ২</label><select id="d2">${opts('— নেই —')}</select></div></div><button class="btn" data-a="dutyAdd">💾 সংরক্ষণ</button></div>`;
  const dates=[...new Set(S.duties.map(d=>d.date))].sort();
  const list=dates.map(dt=>`<div class="card"><h2>📅 ${dmy(dt)}</h2><div class="tw"><table><tr><th>কক্ষ</th><th class="l">পরিদর্শক</th>${ad?'<th class="noprint"></th>':''}</tr>${S.duties.filter(d=>d.date===dt).map(d=>`<tr><td>${esc(hn(d.hallId))}</td><td class="l">${d.names.map(esc).join(', ')}</td>${ad?`<td class="noprint"><button class="btn d" data-a="dutyDel" data-id="${esc(d.id)}">মুছুন</button></td>`:''}</tr>`).join('')}</table></div></div>`).join('');
  return add+(dates.length?`<div class="card noprint">${PBTN}</div>`+list:'<div class="card"><p class="mu">এখনো কোনো দায়িত্ব নির্ধারণ হয়নি।</p></div>');
}
document.addEventListener('click',async e=>{
  const t=e.target.closest('[data-exam-tab]');
  if(t){S.tab='examactivity';S.examTab=t.dataset.examTab;render();return}
  const b=e.target.closest('[data-a]');if(!b||!S.isAdmin)return;
  const a=b.dataset.a,id=b.dataset.id,num=i=>parseFloat(en($('#'+i).value.trim()));
  const put=h=>{const d=Object.assign({},h);delete d.id;return S.db.doc('halls/'+h.id).set(d)};
  const sure=()=>{if(b.dataset.sure)return true;b.dataset.sure=1;b.textContent='নিশ্চিত?';return false};
  try{
    if(a==='hallAdd'){
      const name=$('#hn').value.trim(),cap=num('hc');
      if(!name||!(cap>0)){toast('কক্ষের নাম ও আসন সংখ্যা দিন।');return}
      if(S.halls.some(h=>h.name===name)){toast('এই নামে কক্ষ আগেই আছে।');return}
      await S.db.doc('halls/'+rid()).set({name,cap,alloc:[]});render();
    }else if(a==='allocAdd'){
      const h=S.halls.find(x=>x.id===$('#ah').value),n={classId:$('#ac').value,from:num('af'),to:num('at')};
      if(!h||!(n.from>0)||!(n.to>=n.from)){toast('রোলের সীমা ঠিকভাবে দিন।');return}
      const k=inRange(n).length;
      if(!k){toast('এই রোল সীমায় কোনো শিক্ষার্থী নেই।');return}
      if(S.halls.some(x=>(x.alloc||[]).some(y=>y.classId===n.classId&&y.from<=n.to&&n.from<=y.to))){toast('এই রোলের কিছু অংশ আগেই কোনো কক্ষে দেওয়া আছে।');return}
      if(seated(h)+k>h.cap){toast('আসন কম: খালি আছে '+bn(Math.max(0,h.cap-seated(h)))+'টি।');return}
      await put(Object.assign({},h,{alloc:(h.alloc||[]).concat(n)}));render();
    }else if(a==='allocDel'){
      const h=S.halls.find(x=>x.id===id);if(!h)return;
      await put(Object.assign({},h,{alloc:h.alloc.filter((_,i)=>i!==+b.dataset.i)}));render();
    }else if(a==='hallDel'){
      if(!sure())return;
      for(const d of S.duties.filter(d=>d.hallId===id))await S.db.doc('duties/'+d.id).delete();
      await S.db.doc('halls/'+id).delete();render();
    }else if(a==='dutyAdd'){
      const date=$('#dd').value,hallId=$('#dh').value,names=[$('#d1').value,$('#d2').value].filter(Boolean);
      if(!date||!$('#d1').value){toast('তারিখ ও পরিদর্শক ১ দিন।');return}
      if(new Set(names).size<names.length){toast('একই শিক্ষক দুইবার বাছা হয়েছে।');return}
      const key=date+'_'+hallId,busy=names.find(n=>S.duties.some(d=>d.id!==key&&d.date===date&&d.names.includes(n)));
      if(busy){toast(busy+' এই তারিখে অন্য কক্ষে আছেন।');return}
      await S.db.doc('duties/'+key).set({date,hallId,names});render();
    }else if(a==='dutyDel'){
      if(!sure())return;await S.db.doc('duties/'+id).delete();render();
    }
  }catch(x){toast('সংরক্ষণ হয়নি: '+((x&&x.message)||'অনুমতি নেই'))}
});


// ---- ফলাফল ব্যবস্থাপনা: সাব-ট্যাব ও পরীক্ষার্থী হাজিরা ----
function resultTabsBar(){
  if(!RM_TABS[S.tab])return'';
  const keys=Object.keys(RM_TABS).filter(k=>S.isAdmin||k!=='pending');
  return`<div class="card noprint"><h2>🏆 ফলাফল ব্যবস্থাপনা</h2><div class="academic-tabs" role="tablist">${keys.map(k=>`<button type="button" class="${S.tab===k?'active ':''}" data-tab="${k}">${RM_TABS[k]}</button>`).join('')}</div></div>`;
}
S.examAtt=[];S.exDate='';S.exDraft={};
let exAttOn=false;
function exAttSub(){
  if(exAttOn||!S.db)return;exAttOn=true;
  S.db.collection('examatt').onSnapshot(q=>{S.examAtt=q.docs.map(d=>Object.assign({id:d.id},d.data()));if(S.auth&&S.tab==='resultmanagement')safeRender()},()=>{});
}
const exAttId=()=>S.cls+'_'+(S.exDate||today_())+'_'+S.sub;
function examAttView(){
  exAttSub();
  const c=curCls();if(!c)return empty('আগে শ্রেণি যোগ করুন।');
  const sb=c.subjects.find(x=>x.id===S.sub);if(!sb)return`<div class="card noprint">${clsSel()}</div>`+empty('এই শ্রেণিতে কোনো বিষয় নেই।');
  const date=S.exDate||today_(),key=exAttId(),rec=S.examAtt.find(a=>a.id===key),draft=S.exDraft[key]||{};
  const L=clsStu().filter(s=>takes(s,c,sb));
  const saved=s=>rec&&s.id in rec.p?!!rec.p[s.id]:null;
  const on=s=>s.id in draft?draft[s.id]:saved(s)!==false;
  const n=rec?L.filter(s=>saved(s)===true).length:0,ab=rec?L.filter(s=>saved(s)===false).length:0;
  const rows=L.map(s=>`<tr><td>${bn(esc(s.roll))}</td><td class="l">${esc(s.name)}</td>${isG(c)?`<td>${DIVN[s.grp]||'—'}</td>`:''}<td><input type="checkbox" class="eatt noprint" data-id="${esc(s.id)}" aria-label="${esc(s.name)} উপস্থিত" style="width:auto"${on(s)?' checked':''}${S.isAdmin?'':' disabled'}><span class="ponly">${saved(s)===null?'':saved(s)?'উপস্থিত':'অনুপস্থিত'}</span></td><td style="min-width:140px"></td></tr>`).join('');
  return`<div class="card noprint"><div class="row"><div>${clsSel()}</div><div><label>বিষয়</label><select data-sel="sub">${c.subjects.map(x=>`<option value="${esc(x.id)}"${x.id===S.sub?' selected':''}>${esc(subLabel(x))}</option>`).join('')}</select></div><div><label>পরীক্ষার তারিখ</label><input type="date" id="exDate" value="${date}" max="${today_()}"></div></div></div>
  <div class="dash-grid" style="margin:12px auto;max-width:520px;padding:0 24px">
    <button type="button" class="dash-stat"><span class="dash-ic">✅</span><b class="dash-num">${bn(L.length)}</b><span class="dash-lbl">মোট পরীক্ষার্থী</span></button>
    <button type="button" class="dash-stat"><span class="dash-ic">🟢</span><b class="dash-num">${bn(n)}</b><span class="dash-lbl">উপস্থিত</span></button>
    <button type="button" class="dash-stat"><span class="dash-ic">🔴</span><b class="dash-num">${bn(ab)}</b><span class="dash-lbl">অনুপস্থিত</span></button>
  </div>
  <div class="card"><div class="noprint" style="text-align:right">${PBTN}</div><div style="text-align:center"><b>দাসপাড়া আলিম মাদ্রাসা, মান্দা, নওগাঁ</b><h2>পরীক্ষার্থী হাজিরা${S.meta.exam?' — '+esc(S.meta.exam):''}</h2><p>শ্রেণি: ${esc(c.name)} · বিষয়: ${esc(subLabel(sb))} · তারিখ: ${dmy(date)}</p></div>
  ${L.length?`<div class="tw"><table><tr><th>রোল</th><th class="l">পরীক্ষার্থীর নাম</th>${isG(c)?'<th>বিভাগ</th>':''}<th>উপস্থিত</th><th>স্বাক্ষর</th></tr>${rows}</table></div>${S.isAdmin?'<button class="btn" data-a="exAttSave">💾 হাজিরা সংরক্ষণ</button>':''}`:'<p class="mu">এই বিষয়ে কোনো পরীক্ষার্থী নেই। "শিক্ষার্থী" ট্যাব থেকে পরীক্ষার্থী বাছাই করুন।</p>'}</div>`;
}
document.addEventListener('change',e=>{
  if(e.target.id==='exDate'){S.exDate=e.target.value;render()}
  else if(e.target.classList.contains('eatt')){const k=exAttId();(S.exDraft[k]=S.exDraft[k]||{})[e.target.dataset.id]=e.target.checked}
});
document.addEventListener('click',async e=>{
  const b=e.target.closest('[data-a="exAttSave"]');if(!b||!S.isAdmin)return;
  const key=exAttId(),date=S.exDate||today_(),p={};
  document.querySelectorAll('.eatt').forEach(x=>{p[x.dataset.id]=x.checked?1:0});
  try{
    b.disabled=true;
    await S.db.doc('examatt/'+key).set({classId:S.cls,subjectId:S.sub,date,p});
    delete S.exDraft[key];toast('পরীক্ষার্থী হাজিরা সংরক্ষণ হয়েছে।');render();
  }catch(x){b.disabled=false;toast('সংরক্ষণ হয়নি: '+((x&&x.message)||'অনুমতি নেই'))}
});

/* ===== Ant Design style dropdown for all selects ===== */
(function(){
  if(window.__antdd)return;window.__antdd=1;
  var menu=null,curSel=null,curBtn=null,act=-1;
  function labelOf(sel){var o=sel.options[sel.selectedIndex];return o?o.textContent:''}
  function sync(sel){var w=sel.__antw;if(!w)return;var b=w.querySelector('.antdd-btn');if(!b)return;var v=b.querySelector('.antdd-val');var t=labelOf(sel);if(v&&v.textContent!==t)v.textContent=t;b.title=t;b.disabled=!!sel.disabled;w.classList.toggle('dis',!!sel.disabled)}
  function ensureMenu(){if(menu)return menu;menu=document.createElement('div');menu.className='antdd-menu';menu.setAttribute('role','listbox');['pointerdown','mousedown','touchstart','contextmenu','click'].forEach(function(ev){menu.addEventListener(ev,function(e){e.stopPropagation()})});document.body.appendChild(menu);return menu}
  function items(){return menu?Array.prototype.slice.call(menu.querySelectorAll('.antdd-item')):[]}
  function close(){if(curSel&&curSel.__antw)curSel.__antw.classList.remove('open');if(menu)menu.classList.remove('on');curSel=null;curBtn=null;act=-1}
  function setAct(n,noScroll){var its=items();if(!its.length)return;act=(n+its.length)%its.length;its.forEach(function(x,i){x.classList.toggle('act',i===act)});if(!noScroll&&its[act])its[act].scrollIntoView({block:'nearest'})}
  function choose(sel,i){var o=sel.options[i];if(!o||o.disabled)return;var ch=sel.selectedIndex!==i;sel.selectedIndex=i;sync(sel);close();if(curBtn)curBtn.focus();if(ch)sel.dispatchEvent(new Event('change',{bubbles:true}))}
  function open(sel,btn){
    var m=ensureMenu();close();curSel=sel;curBtn=btn;if(sel.__antw)sel.__antw.classList.add('open');
    m.innerHTML='';m.style.visibility='hidden';m.style.top='auto';m.style.bottom='auto';m.style.left='0px';m.style.maxHeight='none';
    m.classList.add('on');
    var selIdx=-1,n=0;
    for(var i=0;i<sel.options.length;i++){
      (function(idx){
        var o=sel.options[idx];var it=document.createElement('div');
        it.className='antdd-item'+(idx===sel.selectedIndex?' sel':'')+(o.disabled?' dis':'');
        it.setAttribute('role','option');it.setAttribute('aria-selected',idx===sel.selectedIndex?'true':'false');
        var s=document.createElement('span');s.className='antdd-tx';s.textContent=o.textContent;it.appendChild(s);
        var ck=document.createElement('span');ck.className='antdd-ck';ck.textContent='✓';it.appendChild(ck);
        if(idx===sel.selectedIndex)selIdx=n;
        it.addEventListener('click',function(e){e.preventDefault();e.stopPropagation();choose(sel,idx)});
        it.addEventListener('mousemove',function(){var its=items();var k=its.indexOf(it);if(k>=0)setAct(k,true)});
        m.appendChild(it);n++;
      })(i);
    }
    var r=btn.getBoundingClientRect(),vw=window.innerWidth,vh=window.innerHeight;
    m.style.minWidth=Math.max(140,Math.round(r.width))+'px';
    m.style.maxWidth='min(380px,calc(100vw - 16px))';
    var mw=m.offsetWidth;
    var left=Math.min(r.left,vw-mw-8);if(left<8)left=8;
    var spaceB=vh-r.bottom-10,spaceA=r.top-10,full=Math.min(m.scrollHeight,300);
    if(spaceB>=Math.min(full,240)||spaceB>=spaceA){m.style.maxHeight=Math.max(120,Math.min(300,spaceB))+'px';m.style.top=(r.bottom+6)+'px'}
    else{m.style.maxHeight=Math.max(120,Math.min(300,spaceA))+'px';m.style.bottom=(vh-r.top+6)+'px'}
    m.style.left=left+'px';m.style.visibility='';
    act=selIdx;if(act>=0){var its=items();if(its[act]){its[act].classList.add('act');its[act].scrollIntoView({block:'nearest'})}}
  }
  function toggle(sel,btn){if(curSel===sel&&menu&&menu.classList.contains('on')){close();return}open(sel,btn)}
  function enh(sel){
    if(sel.__antw||!sel.parentNode||sel.closest('.antdd'))return;
    var w=document.createElement('span');w.className='antdd';
    sel.parentNode.insertBefore(w,sel);w.appendChild(sel);sel.tabIndex=-1;sel.setAttribute('aria-hidden','true');
    var b=document.createElement('button');b.type='button';b.className='antdd-btn';b.setAttribute('aria-haspopup','listbox');
    b.innerHTML='<span class="antdd-val"></span><svg class="antdd-arrow" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 9l6 6 6-6"/></svg>';
    w.appendChild(b);sel.__antw=w;sync(sel);
    b.addEventListener('click',function(e){e.preventDefault();e.stopPropagation();if(sel.disabled)return;toggle(sel,b)});
    var buf='',bt=0;
    b.addEventListener('keydown',function(e){
      var isOpen=curSel===sel&&menu&&menu.classList.contains('on');
      if(e.key==='ArrowDown'||e.key==='ArrowUp'||e.key==='Enter'||e.key===' '){
        e.preventDefault();if(!isOpen){open(sel,b);if(e.key==='ArrowUp')setAct(Math.max(0,act-1))}
        else if(e.key==='Enter'||e.key===' '){if(act>=0)choose(sel,act)}
        else setAct(act+(e.key==='ArrowDown'?1:-1));
      }else if(e.key==='Escape'){if(isOpen){e.preventDefault();close()}}
      else if(e.key==='Tab'){close()}
      else if(e.key.length===1&&!e.ctrlKey&&!e.metaKey&&!e.altKey){
        var now=Date.now();buf=(now-bt<700?buf:'')+e.key.toLowerCase();bt=now;
        if(!isOpen)open(sel,b);
        var its=items(),st=act>=0?act:0;
        for(var k=1;k<=its.length;k++){var j=(st+k)%its.length;var tx=(its[j].querySelector('.antdd-tx')||{}).textContent||'';if(tx.toLowerCase().indexOf(buf)===0){setAct(j);break}}
      }
    });
    b.addEventListener('focus',function(){sync(sel)});
  }
  function scan(root){if(!root||root.nodeType!==1)return;if(root.matches&&root.matches('select'))enh(root);if(root.querySelectorAll)root.querySelectorAll('select').forEach(enh)}
  document.addEventListener('change',function(e){if(e.target&&e.target.tagName==='SELECT')sync(e.target)},true);
  try{var d=Object.getOwnPropertyDescriptor(HTMLSelectElement.prototype,'value');if(d&&d.set){Object.defineProperty(HTMLSelectElement.prototype,'value',{configurable:true,get:d.get,set:function(v){d.set.call(this,v);if(this.__antw)sync(this)}})}}catch(_){}
  document.addEventListener('pointerdown',function(e){if(!curSel)return;if(e.target.closest&&(e.target.closest('.antdd-btn')||e.target.closest('.antdd-menu')))return;close()},true);
  window.addEventListener('resize',close);
  window.addEventListener('scroll',function(e){if(curSel&&!(menu&&menu.contains(e.target)))close()},true);
  window.addEventListener('blur',close);
  new MutationObserver(function(ms){if(curSel&&!document.contains(curSel))close();for(var i=0;i<ms.length;i++){var m=ms[i];for(var j=0;j<m.addedNodes.length;j++){var n=m.addedNodes[j];if(n.nodeType===1)scan(n)}}}).observe(document.documentElement,{childList:true,subtree:true});
  scan(document);
})();

/* ===== Smooth close animation for popups (Ant modal zoom out) ===== */
(function(){
  if(window.__cfoClose)return;window.__cfoClose=1;
  try{
    var _rm=Element.prototype.remove;
    Element.prototype.remove=function(){
      if(this&&this.classList&&this.classList.contains('cfo')&&!this.classList.contains('closing')){
        var el=this;el.classList.add('closing');
        if(window.matchMedia&&window.matchMedia('(prefers-reduced-motion: reduce)').matches){setTimeout(function(){_rm.call(el)},0)}
        else{setTimeout(function(){_rm.call(el)},230)}
        return;
      }
      return _rm.call(this);
    };
  }catch(_){}
})();

/* ===== Mobile drawer menu (under 768px) ===== */
(function(){
  var b=document.getElementById('navBurger'),bd=document.getElementById('navBd'),nv=document.getElementById('nav');
  function setOpen(v){document.body.classList.toggle('nav-open',v);if(b)b.setAttribute('aria-expanded',v?'true':'false')}
  function close(){setOpen(false)}
  if(b)b.addEventListener('click',function(e){e.preventDefault();e.stopPropagation();setOpen(!document.body.classList.contains('nav-open'))});
  if(bd)bd.addEventListener('click',close);
  document.addEventListener('keydown',function(e){if(e.key==='Escape')close()});
  if(nv)nv.addEventListener('click',function(e){if(e.target.closest&&e.target.closest('button')&&window.innerWidth<=767)setTimeout(close,120)});
  window.addEventListener('resize',function(){if(window.innerWidth>767)close()});
})();

/* ===== Ant Design style date picker for all date inputs ===== */
(function(){
  if(window.__antdp)return;window.__antdp=1;
  var panel=null,curIn=null,curBtn=null,view=null;
  var BN='০১২৩৪৫৬৭৮৯';
  var MN=['জানুয়ারি','ফেব্রুয়ারি','মার্চ','এপ্রিল','মে','জুন','জুলাই','আগস্ট','সেপ্টেম্বর','অক্টোবর','নভেম্বর','ডিসেম্বর'];
  var WD=['রবি','সোম','মঙ্গল','বুধ','বৃহঃ','শুক্র','শনি'];
  function bd(s){return String(s).replace(/[0-9]/g,function(d){return BN[+d]})}
  function p2(n){return (n<10?'0':'')+n}
  function iso(d){return d.getFullYear()+'-'+p2(d.getMonth()+1)+'-'+p2(d.getDate())}
  function parse(v){if(!v)return null;var p=String(v).split('-');if(p.length!==3)return null;var d=new Date(+p[0],+p[1]-1,+p[2]);return isNaN(d.getTime())?null:d}
  function disp(v){var d=parse(v);if(!d)return '';return bd(p2(d.getDate())).replace(/[০-৯]/g,function(c){return c})+'/'+bd(p2(d.getMonth()+1))+'/'+bd(d.getFullYear())}
  function sync(inp){var w=inp.__antdp;if(!w)return;var b=w.querySelector('.antdp-btn');if(!b)return;var v=b.querySelector('.antdp-val');var t=disp(inp.value);v.textContent=t||'তারিখ বাছুন';b.classList.toggle('ph',!t);b.title=t||'';b.disabled=!!inp.disabled;w.classList.toggle('dis',!!inp.disabled)}
  function ensurePanel(){
    if(panel)return panel;
    panel=document.createElement('div');panel.className='antdp-panel';panel.setAttribute('role','dialog');
    ['pointerdown','mousedown','touchstart','contextmenu','click'].forEach(function(ev){panel.addEventListener(ev,function(e){e.stopPropagation()})});
    panel.addEventListener('click',function(e){
      var b=e.target.closest('button');if(!b||!curIn)return;e.preventDefault();
      if(b.dataset.nav){var n=b.dataset.nav;if(n==='-1')view=new Date(view.getFullYear(),view.getMonth()-1,1);else if(n==='1')view=new Date(view.getFullYear(),view.getMonth()+1,1);else if(n==='-1y')view=new Date(view.getFullYear()-1,view.getMonth(),1);else view=new Date(view.getFullYear()+1,view.getMonth(),1);render();return}
      if(b.dataset.day!==undefined){choose(b.dataset.day);return}
      if(b.dataset.t==='today'){var t=new Date();choose(iso(t))}
      else if(b.dataset.t==='clear'){choose('')}
    });
    document.body.appendChild(panel);return panel;
  }
  function close(){if(curIn&&curIn.__antdp)curIn.__antdp.classList.remove('open');if(panel)panel.classList.remove('on');curIn=null;curBtn=null}
  function choose(val){
    var inp=curIn,btn=curBtn;if(!inp)return;
    inp.value=val;sync(inp);close();
    try{inp.dispatchEvent(new Event('input',{bubbles:true}))}catch(_){}
    inp.dispatchEvent(new Event('change',{bubbles:true}));
    if(btn&&document.contains(btn))btn.focus();
  }
  function render(){
    var m=ensurePanel();var y=view.getFullYear(),mo=view.getMonth();
    var now=new Date(),today=iso(now),val=curIn?String(curIn.value||''):'';
    var min=curIn?parse(curIn.getAttribute('min')):null,max=curIn?parse(curIn.getAttribute('max')):null;
    var first=new Date(y,mo,1).getDay(),days=new Date(y,mo+1,0).getDate();
    var h='<div class="antdp-hd"><button type="button" data-nav="-1y" aria-label="আগের বছর">«</button><button type="button" data-nav="-1" aria-label="আগের মাস">‹</button><span class="antdp-title">'+MN[mo]+' '+bd(y)+'</span><button type="button" data-nav="1" aria-label="পরের মাস">›</button><button type="button" data-nav="1y" aria-label="পরের বছর">»</button></div>';
    h+='<div class="antdp-wd">'+WD.map(function(w){return '<span>'+w+'</span>'}).join('')+'</div>';
    h+='<div class="antdp-grid">';
    for(var i=0;i<first;i++)h+='<button type="button" class="antdp-d empty" tabindex="-1"></button>';
    for(var dd=1;dd<=days;dd++){
      var dt=new Date(y,mo,dd),ds=iso(dt);
      var dis=(max&&dt>max)||(min&&dt<min);
      h+='<button type="button" class="antdp-d'+(ds===today?' today':'')+(ds===val?' sel':'')+'" data-day="'+ds+'"'+(dis?' disabled':'')+'>'+bd(dd)+'</button>';
    }
    h+='</div><div class="antdp-ft"><button type="button" data-t="today">আজ</button><button type="button" class="clr" data-t="clear">মুছুন</button></div>';
    m.innerHTML=h;
  }
  function place(){
    var r=curBtn.getBoundingClientRect(),vw=window.innerWidth,vh=window.innerHeight;
    panel.style.minWidth=Math.max(140,Math.round(r.width))+'px';
    var mw=panel.offsetWidth,mh=panel.offsetHeight;
    var left=Math.min(r.left,vw-mw-8);if(left<8)left=8;
    var top=r.bottom+6;if(top+mh>vh-8&&r.top-mh-6>=8)top=r.top-mh-6;else if(top+mh>vh-8)top=Math.max(8,vh-mh-8);
    panel.style.left=left+'px';panel.style.top=top+'px';panel.style.maxHeight=(vh-16)+'px';
  }
  function open(inp,btn){
    var m=ensurePanel();close();curIn=inp;curBtn=btn;if(inp.__antdp)inp.__antdp.classList.add('open');
    var d=parse(inp.value)||new Date();view=new Date(d.getFullYear(),d.getMonth(),1);
    render();m.style.visibility='hidden';m.classList.add('on');place();m.style.visibility='';
  }
  function toggle(inp,btn){if(curIn===inp&&panel&&panel.classList.contains('on')){close();return}open(inp,btn)}
  function enh(inp){
    if(inp.__antdp||!inp.parentNode||inp.closest('.antdp'))return;
    var w=document.createElement('span');w.className='antdp';
    inp.parentNode.insertBefore(w,inp);w.appendChild(inp);inp.tabIndex=-1;inp.setAttribute('aria-hidden','true');
    var b=document.createElement('button');b.type='button';b.className='antdp-btn';b.setAttribute('aria-haspopup','dialog');
    b.innerHTML='<span class="antdp-val"></span><svg class="antdp-ic" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="4" width="18" height="18" rx="3"/><path d="M16 2v4M8 2v4M3 10h18"/></svg>';
    w.appendChild(b);inp.__antdp=w;sync(inp);
    b.addEventListener('click',function(e){e.preventDefault();e.stopPropagation();if(inp.disabled)return;toggle(inp,b)});
    b.addEventListener('keydown',function(e){
      var on=curIn===inp&&panel&&panel.classList.contains('on');
      if(e.key==='Enter'||e.key===' '||e.key==='ArrowDown'){e.preventDefault();if(!on)open(inp,b)}
      else if(e.key==='Escape'){if(on){e.preventDefault();close()}}
      else if(e.key==='Tab'){close()}
    });
  }
  function scan(root){if(!root||root.nodeType!==1)return;if(root.matches&&root.matches('input[type="date"]'))enh(root);if(root.querySelectorAll)root.querySelectorAll('input[type="date"]').forEach(enh)}
  document.addEventListener('change',function(e){if(e.target&&e.target.type==='date')sync(e.target)},true);
  try{var d=Object.getOwnPropertyDescriptor(HTMLInputElement.prototype,'value');if(d&&d.set){Object.defineProperty(HTMLInputElement.prototype,'value',{configurable:true,get:d.get,set:function(v){d.set.call(this,v);if(this.__antdp)sync(this)}})}}catch(_){}
  document.addEventListener('pointerdown',function(e){if(!curIn)return;if(e.target.closest&&(e.target.closest('.antdp-btn')||e.target.closest('.antdp-panel')))return;close()},true);
  window.addEventListener('resize',close);
  window.addEventListener('scroll',function(e){if(curIn&&!(panel&&panel.contains(e.target)))close()},true);
  new MutationObserver(function(ms){if(curIn&&!document.contains(curIn))close();for(var i=0;i<ms.length;i++){var m=ms[i];for(var j=0;j<m.addedNodes.length;j++){var n=m.addedNodes[j];if(n.nodeType===1)scan(n)}}}).observe(document.documentElement,{childList:true,subtree:true});
  scan(document);
})();
