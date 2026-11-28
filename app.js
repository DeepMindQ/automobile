/* Automotive Business Discovery — app logic v2
   Same data model & localStorage key as v1 (auto-discovery-v1).
   Adds: cockpit HUD, speedometer gauge, tachometer module progress,
   per-question italic-i info notes (hints.js), module jump navigation,
   keyboard shortcuts, animated transitions. */
const $=id=>document.getElementById(id),esc=x=>String(x??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const HINTS=(typeof hints!=='undefined')?hints:{},SECINFO=(typeof sectionInfo!=='undefined')?sectionInfo:{};
const key='auto-discovery-v1';
let state={person:{},answers:{},pos:0};
try{state=JSON.parse(localStorage.getItem(key))||state}catch{}
let saved=true;
function save(){try{localStorage.setItem(key,JSON.stringify(state));saved=true}catch{saved=false}if($('status'))$('status').textContent=saved?'Saved on this device':'Local saving unavailable — download a backup'}
const sections=[...new Set(questions.map(q=>q.section))];
function active(q){const a=state.answers.Q002?.value||[],b=state.answers.Q011?.value||[];if(q.section==='Own-stock operations'&&a.length&&a.every(x=>x==='Pure marketplace'||x==='Enquiry only'))return false;if(['Quality','Refurbished grading','Provenance and fraud'].includes(q.section)&&b.length&&b.every(x=>x==='Genuine OEM'||x==='OES aftermarket'))return false;return true}
function list(){return questions.filter(active)}
function answered(q){let a=state.answers[q.id];return !!(a&&(a.value?.length||a.note?.trim()))}
function updateHud(){let l=list(),n=l.filter(answered).length,p=l.length?Math.round(100*n/l.length):0;const o=$('hudOdo');if(o)o.innerHTML=String(n).padStart(3,'0')+'<em>/'+l.length+'</em>';const f=$('hudFill');if(f)f.style.width=p+'%'}

/* ---------- gauge & ring SVGs ---------- */
function gauge(p){
 const cx=100,cy=95,r=62;
 const pt=(deg,rr)=>{const a=deg*Math.PI/180;return[cx+rr*Math.sin(a),cy-rr*Math.cos(a)]};
 const arc=(f1,f2)=>{const[x1,y1]=pt(-120+240*f1,r),[x2,y2]=pt(-120+240*f2,r);return`M ${x1.toFixed(1)} ${y1.toFixed(1)} A ${r} ${r} 0 ${(f2-f1)*240>180?1:0} 1 ${x2.toFixed(1)} ${y2.toFixed(1)}`};
 let ticks='';
 for(let i=0;i<=10;i++){const deg=-120+24*i,lg=i%5===0,[x1,y1]=pt(deg,r-3),[x2,y2]=pt(deg,r-(lg?14:9));
  ticks+=`<line x1="${x1.toFixed(1)}" y1="${y1.toFixed(1)}" x2="${x2.toFixed(1)}" y2="${y2.toFixed(1)}" stroke="${i>=8?'#e10600':'#4a5464'}" stroke-width="${lg?2.6:1.5}" stroke-linecap="round"/>`;
  if(lg){const[lx,ly]=pt(deg,r-25);ticks+=`<text x="${lx.toFixed(1)}" y="${(ly+3).toFixed(1)}" text-anchor="middle" style="font:600 9px ui-monospace,Menlo,monospace;fill:#7c8798">${i*10}</text>`}}
 const ang=-120+2.4*Math.max(0,Math.min(100,p));
 return`<svg class="gauge" viewBox="0 0 200 160" role="img" aria-label="${p} percent answered">
  <path d="${arc(0,1)}" fill="none" stroke="#e6eaef" stroke-width="7" stroke-linecap="round"/>
  <path d="${arc(0,.6)}" fill="none" stroke="#12b76a" stroke-width="7" stroke-linecap="round"/>
  <path d="${arc(.6,.85)}" fill="none" stroke="#ffb400" stroke-width="7"/>
  <path d="${arc(.85,1)}" fill="none" stroke="#e10600" stroke-width="7" stroke-linecap="round"/>
  ${ticks}
  <g id="needle" class="needle" style="transform-origin:${cx}px ${cy}px;transform:rotate(-120deg)">
    <line x1="${cx}" y1="${cy+8}" x2="${cx}" y2="${cy-r+17}" stroke="#e10600" stroke-width="4.5" stroke-linecap="round"/>
  </g>
  <circle cx="${cx}" cy="${cy}" r="7.5" fill="#14181f"/><circle cx="${cx}" cy="${cy}" r="3.2" fill="#ffb400"/>
  <text x="${cx}" y="${cy+40}" text-anchor="middle" class="lcd">${p}%</text>
  <text x="${cx}" y="${cy+54}" text-anchor="middle" class="lcdsub">QUESTIONS ANSWERED</text>
 </svg>`}
function animateGauge(p){setTimeout(()=>{const n=$('needle');if(n)n.style.transform=`rotate(${-120+2.4*Math.max(0,Math.min(100,p))}deg)`},80)}
function donut(n,t){const p=t?n/t:0,r=17.5,c=2*Math.PI*r;
 return`<svg class="donut ${t&&n>=t?'done':''}" viewBox="0 0 44 44" aria-hidden="true">
  <circle class="bg" cx="22" cy="22" r="${r}" fill="none" stroke-width="5.5"/>
  <circle class="fg" cx="22" cy="22" r="${r}" fill="none" stroke-width="5.5" stroke-linecap="round" stroke-dasharray="${c.toFixed(1)}" stroke-dashoffset="${(c*(1-p)).toFixed(1)}" transform="rotate(-90 22 22)"/>
  <text x="22" y="26" text-anchor="middle">${Math.round(p*100)}</text></svg>`}

/* ---------- screens ---------- */
function welcome(){$('app').innerHTML=`<div class="panel"><div class="pad">
 <div class="eyebrow">Discovery engagement</div>
 <h1>Let&rsquo;s put your business in the driver&rsquo;s seat.</h1>
 <p>A guided tour of ${questions.length} questions about your marketplace vision — one at a time, no right or wrong answers. Skip anything, ask for our recommendation, and return whenever you like. Progress saves automatically on this device.</p>
 <div class="note"><b>Private by design.</b> Your details and answers never leave this browser. Download a backup when you change devices, and download your report only when you are ready to share it.</div>
 <form id="intro">
  <label>Full name<input name="name" required value="${esc(state.person.name)}"></label>
  <label>Email<input name="email" type="email" required value="${esc(state.person.email)}"></label>
  <label>Phone (including country code)<input name="phone" type="tel" required value="${esc(state.person.phone)}"></label>
  <label>Company (optional)<input name="company" value="${esc(state.person.company)}"></label>
  <label class="option"><input type="checkbox" required> I agree to use these details for this discovery exercise.</label>
  <button class="btn-primary">Start the discovery →</button>
 </form>
 <nav><button class="btn-steel" onclick="restore()">Restore backup</button></nav>
</div></div>`;updateHud();
 $('intro').onsubmit=e=>{e.preventDefault();state.person=Object.fromEntries(new FormData(e.target));save();dashboard()}}

function dashboard(){
 if(!state.person.name)return welcome();
 let l=list(),n=l.filter(answered).length,p=l.length?Math.round(100*n/l.length):0;
 const mods=sections.map((s,si)=>{const qs=l.filter(q=>q.section===s);if(!qs.length)return'';
  const an=qs.filter(answered).length,idx=l.indexOf(qs[0]);
  return`<div class="modcard ${an>=qs.length?'done':''}" role="button" tabindex="0" onclick="show(${idx})" onkeydown="if(event.key==='Enter'||event.key===' '){event.preventDefault();show(${idx})}">
   ${donut(an,qs.length)}
   <span class="mc-body"><b>${esc(s)}</b><small>${an}/${qs.length} answered</small></span>
   <span class="tag">DONE</span>
   <details onclick="event.stopPropagation()" onkeydown="event.stopPropagation()"><summary class="ibtn" aria-label="About this module" title="About this module"><i>i</i></summary><span class="mcdesc"><b>${esc(s)}.</b> ${esc(SECINFO[s]||'')}</span></details>
  </div>`}).join('');
 $('app').innerHTML=`<div class="panel"><div class="pad">
  <div class="eyebrow">Mission control</div>
  <h1>Welcome back, ${esc(state.person.name)}</h1>
  <p class="muted">Your discovery journey so far. Complete the route at your own pace — every answer saves automatically.</p>
  <div class="dashgrid">
   <div class="gaugebox">${gauge(p)}</div>
   <div>
    <div class="lcdbox">
     <div><span class="lbl">ODOMETER</span><span class="val">${String(n).padStart(3,'0')} <em>/ ${l.length}</em></span></div>
     <div><span class="lbl">CHECKPOINTS</span><span class="val">${sections.filter(s=>l.some(q=>q.section===s)).length} <em>modules</em></span></div>
    </div>
    <nav>
     <button class="btn-primary" onclick="show(state.pos)">Resume discovery →</button>
     <button class="btn-steel" onclick="review()">Review &amp; export</button>
    </nav>
    <div class="legend"><span><i style="background:#12b76a"></i>Complete</span><span><i style="background:#ffb400"></i>In progress</span><span><i style="background:#dfe4ea"></i>Not started</span></div>
   </div>
  </div>
  <h2>Route map</h2>
  <p class="muted">Jump straight to any business area. Tap the italic <b><i>i</i></b> on a card for a quick summary of what it covers.</p>
  <div class="grid">${mods}</div>
  <nav>
   <button class="btn-steel" onclick="backup()">Download backup</button>
   <button class="btn-steel" onclick="restore()">Restore backup</button>
   <button class="btn-ghost" onclick="reset('all')">Reset all</button>
   <button class="btn-ghost" onclick="welcome()">Edit contact details</button>
  </nav>
 </div></div>`;
 animateGauge(p);updateHud();window.scrollTo(0,0)}

function show(i){
 let l=list();
 if(i>=l.length)return review();
 i=Math.max(0,i);state.pos=i;
 let q=l[i],a=state.answers[q.id]||{value:[],note:''},group=l.filter(x=>x.section===q.section),gi=group.indexOf(q);
 let opts=[...q.options,'Other — please specify','I would like your recommendation','Discuss during our meeting'];
 let secIdx=sections.indexOf(q.section),gdone=group.filter(answered).length,gpct=Math.round(100*gdone/group.length);
 const jump=sections.map((s,si)=>{const first=l.findIndex(x=>x.section===s);if(first<0)return'';
  const qs=l.filter(x=>x.section===s),an=qs.filter(answered).length;
  return`<option value="${first}"${s===q.section?' selected':''}>${String(si+1).padStart(2,'0')} · ${esc(s)} — ${an}/${qs.length}</option>`}).join('');
 $('app').innerHTML=`<div class="panel qpanel"><div class="pad">
  <div class="qmeta">
   <span class="plate">MODULE <b>${String(secIdx+1).padStart(2,'0')}</b>/${sections.length}</span>
   <span class="plate">${q.id}</span>
   <span class="lamp${answered(q)?' on':''}">${answered(q)?'ANSWERED':'PENDING'}</span>
   <span class="pos">${esc(q.section)} · ${gi+1} of ${group.length}</span>
  </div>
  <div class="tach" role="progressbar" aria-valuenow="${gpct}" aria-valuemin="0" aria-valuemax="100" aria-label="Module progress"><div class="fill" id="tachFill"></div><span class="readout">${gpct}%</span></div>
  ${flows[q.section]&&gi===0?`<div class="note routenote"><small>OUR PROPOSED WORKFLOW · FOR DISCUSSION</small><div class="flow">${flows[q.section].map((x,k)=>`<span class="step"><b>${k+1}</b>${esc(x)}</span>`).join('<span class="arrow">→</span>')}</div></div>`:''}
  <div class="qhead">
   <h1>${esc(q.text)}</h1>
   <button class="ibtn" id="ibtn" type="button" onclick="toggleInfo()" aria-expanded="false" aria-controls="qinfo" aria-label="More information about this question" title="More information"><i>i</i></button>
  </div>
  <div class="ipop" id="qinfo" hidden><small>MECHANIC&rsquo;S NOTE</small><p>${esc(HINTS[q.id]||'')}</p><button class="btn-ghost" type="button" onclick="toggleInfo()">Got it — close</button></div>
  ${q.options.length?`<p class="muted">${q.multi?'Select all that apply.':'Select one option.'} Unsure what this means? Tap the italic <b><i>i</i></b> beside the question.</p>${opts.map(o=>`<label class="option"><input name="answer" type="${q.multi?'checkbox':'radio'}" value="${esc(o)}"${a.value.includes(o)?' checked':''}>${esc(o)}</label>`).join('')}`:''}
  <label>${q.options.length?'Anything else on your mind? (optional)':'Your thoughts'}<textarea id="note" rows="4" placeholder="Share your ideas in your own words…">${esc(a.note)}</textarea></label>
  <small id="status" class="muted"></small>
  <div class="pedals">
   <button class="btn-steel" onclick="show(${i-1})"${i===0?' disabled':''}>← Previous</button>
   <button class="btn-ghost" onclick="show(${i+1})">Skip</button>
   <span class="spacer"></span>
   <button class="btn-primary" onclick="show(${i+1})">${i===l.length-1?'Finish · review →':'Next →'}</button>
  </div>
  <div class="tools">
   <select class="jump" onchange="if(this.value!=='')show(+this.value)" aria-label="Jump to module">
    <option value="">Jump to module…</option>${jump}
   </select>
   <button class="btn-ghost" onclick="dashboard()">Save &amp; exit</button>
   <button class="btn-ghost" onclick="reset('question')">Reset answer</button>
   <button class="btn-ghost" onclick="reset('section')">Reset module</button>
   <button class="btn-ghost" onclick="review()">Review &amp; export</button>
  </div>
  <span class="keys">Keys · Alt+← / Alt+→ navigate · Alt+I mechanic&rsquo;s note</span>
 </div></div>`;
 function update(){state.answers[q.id]={value:[...document.querySelectorAll('input[name=answer]:checked')].map(x=>x.value),note:$('note').value};save();
  const s=document.querySelector('.qmeta .lamp');if(s){const ok=answered(q);s.classList.toggle('on',ok);s.textContent=ok?'ANSWERED':'PENDING'}}
 document.querySelectorAll('input[name=answer]').forEach(x=>x.onchange=update);
 $('note').oninput=update;
 save();updateHud();
 requestAnimationFrame(()=>requestAnimationFrame(()=>{const t=$('tachFill');if(t)t.style.width=gpct+'%'}));
 window.scrollTo(0,0)}

function toggleInfo(){const p=$('qinfo'),b=$('ibtn');if(!p)return;p.hidden=!p.hidden;if(b)b.setAttribute('aria-expanded',String(!p.hidden));if(!p.hidden)p.scrollIntoView({block:'nearest',behavior:'smooth'})}
document.addEventListener('keydown',e=>{const tag=(e.target.tagName||'').toLowerCase();
 if(e.altKey&&!['input','textarea','select'].includes(tag)){
  if(e.key==='ArrowRight'){e.preventDefault();show(state.pos+1)}
  else if(e.key==='ArrowLeft'){e.preventDefault();show(Math.max(0,state.pos-1))}
  else if(e.key==='i'||e.key==='I'){e.preventDefault();toggleInfo()}}});

function reset(scope){if(!confirm('Clear '+scope+' responses? This cannot be undone without a backup.'))return;
 if(scope==='all'){state={person:{},answers:{},pos:0};save();welcome();return}
 let q=list()[state.pos];if(!q)return dashboard();
 if(scope==='question')delete state.answers[q.id];else questions.filter(x=>x.section===q.section).forEach(x=>delete state.answers[x.id]);
 save();show(state.pos)}
function download(blob,name){let u=URL.createObjectURL(blob),a=document.createElement('a');a.href=u;a.download=name;a.click();setTimeout(()=>URL.revokeObjectURL(u),10000)}
function backup(){download(new Blob([JSON.stringify(state,null,2)],{type:'application/json'}),'automotive-discovery-backup.json')}
function restore(){let f=document.createElement('input');f.type='file';f.accept='.json';f.onchange=async()=>{try{let x=JSON.parse(await f.files[0].text());if(!x.person||!x.answers||!Object.values(x.answers).every(a=>Array.isArray(a.value)&&typeof a.note==='string'))throw Error();if(confirm('Replace current responses with this backup?')){state=x;state.pos=Number.isInteger(x.pos)?x.pos:0;save();dashboard()}}catch{alert('Invalid backup file')}};f.click()}
function response(q){let a=state.answers[q.id];return[a?.value?.join('; '),a?.note].filter(Boolean).join(' — ')||'Not answered'}

function review(){let l=list(),n=l.filter(answered).length;
 $('app').innerHTML=`<div class="panel"><div class="pad">
  <div class="eyebrow">Diagnostics</div>
  <h1>Your business discovery report</h1>
  <p class="muted">${n} of ${l.length} relevant questions answered — a partial report is perfectly fine.</p>
  <nav class="exports">
   <button class="btn-primary" onclick="directPDF()">Download PDF</button>
   <button class="btn-steel" onclick="sharePDF()">Share PDF</button>
   <button class="btn-steel" onclick="pdf()">Print / Unicode PDF</button>
   <a class="button btn-steel" href="mailto:shanker001@gmail.com?subject=Automotive%20Marketplace%20Discovery%20Responses&amp;body=Please%20find%20attached%20my%20discovery%20report.">Email responses</a>
   <button class="btn-ghost" onclick="backup()">Backup</button>
  </nav>
  <p class="note">Download the PDF and attach it to your email, or use Share PDF on supported devices. For non-English text use Print / Unicode PDF. No email is sent automatically.</p>
  ${sections.map(s=>{const qs=l.filter(x=>x.section===s);if(!qs.length)return'';
   const an=qs.filter(answered).length;
   return`<section class="rsec"><header><h2>${esc(s)}</h2><span class="chip${an===qs.length?' ok':''}">${an}/${qs.length}</span></header>
   ${qs.map(q=>`<div class="rrow${answered(q)?' ok':''}"><small>${q.id}</small><b>${esc(q.text)}</b><p>${esc(response(q))}</p><button class="btn-ghost" onclick="show(${l.indexOf(q)})">Edit</button></div>`).join('')}</section>`}).join('')}
  <nav><button class="btn-primary" onclick="show(state.pos)">Back to questions →</button><button class="btn-steel" onclick="dashboard()">Mission control</button></nav>
 </div></div>`;updateHud();window.scrollTo(0,0)}

function pdf(){let l=list();
 $('report').innerHTML=`<div class="cover"><p>CONFIDENTIAL · CLIENT DISCOVERY</p><h1>Business &amp; Application Discovery</h1><h2>India Automobile Spare Parts Marketplace</h2><p>Client response report</p><hr>${Object.entries(state.person).map(([k,v])=>`<p><b>${esc(k)}:</b> ${esc(v)}</p>`).join('')}<p>Generated: ${esc(new Date().toLocaleString())}</p><p>${l.filter(answered).length} of ${l.length} relevant questions answered.</p><p>For requirements discovery only; not an agreed development scope.</p></div>${sections.map(s=>`<h2>${esc(s)}</h2>${questions.filter(q=>q.section===s).map(q=>`<div class="review"><b>${q.id} · ${esc(q.text)}</b><p>${esc(active(q)?response(q):'Not applicable under current selections'+(answered(q)?' — earlier response: '+response(q):''))}</p></div>`).join('')}`).join('')}`;
 window.print()}

dashboard();
