// app.js - application interface: welcome, dashboard with dual progress,
// module view with workflow confirmation, question flow for all question
// types, review with filters and conflict advisories.
// v2.1 cockpit patch (Automotive Discovery): automobile-themed HUD, per-question
// italic-i info notes from hints.js, keyboard navigation. Core v2 logic unchanged.
(function(){
const $ = id => document.getElementById(id);
const esc = x => String(x ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const SPECIALS = window.SPECIAL_TAIL;
const PRIORITY_OPTS = ['Mandatory for launch','Important for launch','Desirable','Subsequent phase','Not required','Yet to be decided'];
const HINTS = (typeof hints !== 'undefined') ? hints : {};
const SECINFO = (typeof sectionInfo !== 'undefined') ? sectionInfo : {};

// cockpit HUD: LCD odometer + progress fill in the sticky header
function updateHud(){
  try{
    const pr = prog();
    const o = $('hudOdo');
    if(o) o.innerHTML = String(pr.answered).padStart(3,'0') + '<em>/' + pr.applicable + '</em>';
    const f = $('hudFill');
    if(f) f.style.width = (pr.completionPct || 0) + '%';
  }catch(e){}
}
window.updateHud = updateHud;

// speedometer gauge (SVG): green/amber/red zones, animated needle
function gaugeSVG(p){
  const cx=100, cy=95, r=62;
  const pt=(deg,rr)=>{const a=deg*Math.PI/180;return[cx+rr*Math.sin(a),cy-rr*Math.cos(a)]};
  const arc=(f1,f2)=>{const[x1,y1]=pt(-120+240*f1,r),[x2,y2]=pt(-120+240*f2,r);return`M ${x1.toFixed(1)} ${y1.toFixed(1)} A ${r} ${r} 0 ${(f2-f1)*240>180?1:0} 1 ${x2.toFixed(1)} ${y2.toFixed(1)}`};
  let ticks='';
  for(let i=0;i<=10;i++){
    const deg=-120+24*i, lg=i%5===0, [x1,y1]=pt(deg,r-3), [x2,y2]=pt(deg,r-(lg?14:9));
    ticks+=`<line x1="${x1.toFixed(1)}" y1="${y1.toFixed(1)}" x2="${x2.toFixed(1)}" y2="${y2.toFixed(1)}" stroke="${i>=8?'#e10600':'#4a5464'}" stroke-width="${lg?2.6:1.5}" stroke-linecap="round"/>`;
    if(lg){const[lx,ly]=pt(deg,r-25);ticks+=`<text x="${lx.toFixed(1)}" y="${(ly+3).toFixed(1)}" text-anchor="middle" style="font:600 9px ui-monospace,Menlo,monospace;fill:#7c8798">${i*10}</text>`}
  }
  const p2=Math.max(0,Math.min(100,p));
  return `<div class="gaugebox"><svg class="gauge" viewBox="0 0 200 160" role="img" aria-label="${p2} percent complete">
    <path d="${arc(0,1)}" fill="none" stroke="#e6eaef" stroke-width="7" stroke-linecap="round"/>
    <path d="${arc(0,.6)}" fill="none" stroke="#12b76a" stroke-width="7" stroke-linecap="round"/>
    <path d="${arc(.6,.85)}" fill="none" stroke="#ffb400" stroke-width="7"/>
    <path d="${arc(.85,1)}" fill="none" stroke="#e10600" stroke-width="7" stroke-linecap="round"/>
    ${ticks}
    <g class="needle" style="transform-origin:${cx}px ${cy}px;transform:rotate(-120deg)"><line x1="${cx}" y1="${cy+8}" x2="${cx}" y2="${cy-r+17}" stroke="#e10600" stroke-width="4.5" stroke-linecap="round"/></g>
    <circle cx="${cx}" cy="${cy}" r="7.5" fill="#14181f"/><circle cx="${cx}" cy="${cy}" r="3.2" fill="#ffb400"/>
    <text x="${cx}" y="${cy+40}" text-anchor="middle" class="lcd">${p2}%</text>
    <text x="${cx}" y="${cy+54}" text-anchor="middle" class="lcdsub">COMPLETION</text>
  </svg></div>`;
}
function animateGauge(){
  setTimeout(()=>{
    const n=document.querySelector('.gauge .needle');
    const t=document.querySelector('.gauge .lcd');
    if(!n||!t) return;
    const p=parseInt(t.textContent,10)||0;
    n.style.transform=`rotate(${-120+2.4*Math.max(0,Math.min(100,p))}deg)`;
  },80);
}

// italic-i info popover toggle (current question)
window.toggleInfo = function(){
  const p = $('qinfo'), b = $('ibtn');
  if(!p) return;
  p.hidden = !p.hidden;
  if(b) b.setAttribute('aria-expanded', String(!p.hidden));
  if(!p.hidden && p.scrollIntoView) p.scrollIntoView({block:'nearest', behavior:'smooth'});
};

// keyboard: Alt+Left/Right navigate, Alt+I toggles the mechanic's note
window.addEventListener('keydown', function(e){
  const tag = (e.target && e.target.tagName || '').toLowerCase();
  if(!e.altKey || ['input','textarea','select'].includes(tag)) return;
  if(e.key === 'ArrowRight'){ e.preventDefault(); show(state.pos + 1); }
  else if(e.key === 'ArrowLeft'){ e.preventDefault(); show(Math.max(0, state.pos - 1)); }
  else if(e.key === 'i' || e.key === 'I'){ e.preventDefault(); window.toggleInfo(); }
});

let state = window.state = window.STORE.load();
let view = {name:'welcome'};
let lastSave = true;

function replaceState(x){
  // never swap the object identity: report.js and others hold references
  Object.keys(state).forEach(k => delete state[k]);
  Object.assign(state, x);
  window.state = state;
}

function persist(){
  lastSave = window.STORE.save(state);
  const el = $('status'); if(el) el.textContent = lastSave ? 'Saved on this device' : 'Local saving unavailable - download a backup';
  updateHud();
}

// ---------- bank helpers ----------
const bank = () => window.QBANK;
const modules = () => Object.entries(window.MODULES);
function inScope(q){ return state.mode === 'core' ? q.core : true; }
function scopeList(){ return bank().filter(q => inScope(q) && window.qActive(q, state.answers)); }
function modQuestions(code){ return bank().filter(q => q.mod === code); }
function modScope(code){ return modQuestions(code).filter(q => inScope(q) && window.qActive(q, state.answers)); }
function modFlows(code){ return window.FLOWS.filter(f => f.mod === code); }
function qIndex(id){ return scopeList().findIndex(q => q.id === id); }
function prog(){ return window.computeProgress(state.answers, state.mode); }

// ---------- header ----------
function renderHeader(){
  // cockpit branding (inner <b> keeps the red accent from the theme)
  const b = $('brand'); if(b) b.innerHTML = 'Auto<b>Discovery</b>';
  const sb = $('subbrand'); if(sb) sb.textContent = 'Client discovery · India · Spare parts marketplace';
  $('refchip').textContent = state.ref;
}

// ---------- welcome ----------
function welcome(){
  view = {name:'welcome'};
  const p = state.person;
  $('app').innerHTML = `
  <article>
    <div class="eyebrow">Discovery engagement</div>
    <h1>Let's understand your business vision.</h1>
    <p>This structured discovery helps our consulting and engineering teams understand the marketplace you intend to build - how it will operate, serve customers, generate revenue and handle real-world situations - so we can prepare a focused requirements workshop and a commercially defensible proposal.</p>
    <p class="note">Your details and answers stay in this browser - nothing is transmitted to any server. You can complete this across multiple sessions; progress is saved automatically on this device. Uncertain questions can be deferred for discussion using the options provided. When ready, download your report and share it with our team.</p>
    <form id="intro">
      <label>Full name<input name="name" required value="${esc(p.name)}"></label>
      <label>Email<input name="email" type="email" required value="${esc(p.email)}"></label>
      <label>Phone (including country code)<input name="phone" type="tel" required value="${esc(p.phone)}"></label>
      <label>Organisation name<input name="org" value="${esc(p.org)}"></label>
      <label>Designation<input name="designation" value="${esc(p.designation)}"></label>
      <label>Discovery start date<input name="start" type="date" value="${esc(p.start)}"></label>
      <label class="option"><input type="checkbox" required> I agree to use these details for this discovery exercise.</label>
      <button>Begin discovery →</button>
    </form>
    <nav><button class="secondary" onclick="restoreBackup()">Restore backup</button></nav>
  </article>`;
  $('intro').onsubmit = e => {
    e.preventDefault();
    state.person = Object.fromEntries(new FormData(e.target));
    persist();
    dashboard();
  };
}

// ---------- dashboard ----------
function dashboard(){
  view = {name:'dashboard'};
  if(!state.person.name) return welcome();
  const pr = prog();
  const domains = modules().reduce((acc,[code,m]) => { (acc[m.domain] = acc[m.domain] || []).push([code,m]); return acc; }, {});
  $('app').innerHTML = `
  <article>
    <div class="eyebrow">Your discovery journey</div>
    <h1>Welcome, ${esc(state.person.name)}</h1>
    <div class="dashgrid">
      ${gaugeSVG(pr.completionPct)}
      <div class="dashside">
      <div class="statgrid">
      <div class="stat"><b>${pr.completionPct}%</b><small>Questionnaire completion</small></div>
      <div class="stat"><b>${pr.resolutionPct}%</b><small>Business decision resolution</small></div>
      <div class="stat"><b>${pr.resolved}</b><small>Decisions confirmed of ${pr.applicable} applicable</small></div>
      <div class="stat"><b>${pr.deferred + pr.recommendation}</b><small>Deferred or need recommendation</small></div>
      </div>
      </div>
    </div>
    <div class="bar"><div style="width:${pr.completionPct}%"></div></div>
    <p class="muted">Scope: ${state.mode === 'core' ? 'Core business discovery' : 'Detailed operational discovery'} - ${pr.inScope} of ${pr.total} questions. A question marked "to be discussed" is captured but remains an unresolved business decision.</p>
    <nav>
      <button onclick="show(${state.pos})">Resume discovery →</button>
      <button class="secondary" onclick="review()">Review & export</button>
    </nav>
    ${Object.entries(domains).map(([d,codes]) => `
      <h2>${window.DOMAINS[d]}</h2>
      <div class="grid">${codes.map(([code,m]) => {
        const list = modScope(code);
        if(!list.length && modQuestions(code).length) return '';
        const ansd = list.filter(q => window.answerStatus(q, state.answers) !== 'unanswered').length;
        return `<button onclick="moduleView('${code}')" title="${esc(SECINFO[m.name] || ('Open the ' + m.name + ' module'))}"><b>${esc(m.name)}</b><br><small>${ansd} / ${list.length} answered</small></button>`;
      }).join('')}</div>`).join('')}
    <nav>
      <button class="secondary" onclick="backup()">Download backup</button>
      <button class="secondary" onclick="restoreBackup()">Restore backup</button>
      <button class="secondary" onclick="resetAll()">Reset all</button>
      <button class="secondary" onclick="welcome()">Edit contact details</button>
    </nav>
  </article>`;
  updateHud();
  animateGauge();
  window.scrollTo(0,0);
}
window.welcome = welcome;
window.dashboard = dashboard;

// ---------- module view ----------
function moduleView(code){
  view = {name:'module', code};
  const m = window.MODULES[code];
  const list = modScope(code);
  const all = modQuestions(code);
  const ansd = list.filter(q => window.answerStatus(q, state.answers) !== 'unanswered').length;
  const flows = modFlows(code);
  $('app').innerHTML = `
  <article>
    <div class="eyebrow">${esc(window.DOMAINS[m.domain])} · ${esc(m.name)}</div>
    <div class="qhead"><h1>${esc(m.name)}</h1>${SECINFO[m.name] ? `<details class="minfo"><summary class="ibtn" aria-label="About this module" title="About this module"><i>i</i></summary><span class="ipop mopop"><small>MODULE BRIEF</small><p>${esc(SECINFO[m.name])}</p></span></details>` : ''}</div>
    <p>${ansd} of ${list.length} applicable questions answered in this module${all.length !== list.length ? ` (${all.length - list.length} hidden as not applicable under current selections)` : ''}.</p>
    <div class="bar"><div style="width:${list.length ? 100*ansd/list.length : 0}%"></div></div>
    <nav>
      <button onclick="show(${scopeList().findIndex(q => q.mod === code)})">${ansd ? 'Continue module →' : 'Begin module →'}</button>
      <button class="secondary" onclick="dashboard()">Back to overview</button>
    </nav>
    ${flows.map(flowCard).join('')}
  </article>`;
  updateHud();
  window.scrollTo(0,0);
}
window.moduleView = moduleView;

function flowCard(f){
  const st = state.workflows[f.mod + '|' + f.name] || {};
  const status = st.status || '';
  const badge = status === 'confirmed' ? ' <span class="tag ok">Confirmed</span>'
    : status === 'modified' ? ' <span class="tag mod">Changes requested</span>'
    : status === 'deferred' ? ' <span class="tag def">Deferred</span>' : '';
  const rows = f.lanes.map((lane, li) => {
    const chips = f.steps.filter(s => s[0] === li).map((s, i, arr) => {
      const dec = s[2] === 1;
      const exc = s[3] ? `<div class="excn">${esc(s[3])}</div>` : '';
      return `<span class="chip${dec ? ' dec' : ''}" title="${dec ? 'Decision point' : ''}">${dec ? '◆ ' : ''}${esc(s[1])}${exc}</span><span class="arrow">→</span>`;
    }).join('').replace(/<span class="arrow">→<\/span>$/, '');
    return `<div class="lrow"><div class="lname">${esc(lane)}</div><div class="lsteps">${chips || '<span class="muted">-</span>'}</div></div>`;
  }).join('');
  return `
  <section class="flowcard">
    <h2>Proposed workflow: ${esc(f.name)}${badge}</h2>
    <p class="muted">Our proposed business process for this module - for discussion. Confirm as proposed, request changes, or defer.</p>
    <div class="lanes">${rows}</div>
    ${st.note ? `<p class="note">Your note: ${esc(st.note)}</p>` : ''}
    <nav>
      <button class="secondary ${status==='confirmed'?'sel':''}" onclick="flowSet('${f.mod}','${esc(f.name)}','confirmed')">Confirm as proposed</button>
      <button class="secondary ${status==='modified'?'sel':''}" onclick="flowSet('${f.mod}','${esc(f.name)}','modified')">Request changes</button>
      <button class="secondary ${status==='deferred'?'sel':''}" onclick="flowSet('${f.mod}','${esc(f.name)}','deferred')">Defer decision</button>
    </nav>
  </section>`;
}
window.flowSet = function(mod, name, status){
  const key = mod + '|' + name;
  let note = '';
  if(status === 'modified'){
    note = prompt('Describe the changes you would like to this workflow:', (state.workflows[key]||{}).note || '') || '';
    if(!note.trim()) return;
  }
  state.workflows[key] = {status, note, when:new Date().toISOString()};
  persist();
  moduleView(mod);
};

// ---------- question view ----------
function show(i){
  const l = scopeList();
  if(i >= l.length) return review();
  i = Math.max(0, i);
  state.pos = i;
  const q = l[i];
  const a = state.answers[q.id] || {value:[], note:''};
  const m = window.MODULES[q.mod];
  const group = l.filter(x => x.mod === q.mod);
  const gIdx = group.indexOf(q);
  const opts = [...(q.o || []), ...(q.t === 'single' || q.t === 'multi' ? SPECIALS : [])];
  const typeLabel = {single:'Select one option', multi:'Select all that apply', rank:'Click options in order of importance (click again to remove)', num:'Enter a number', priority:'Select the phase for each capability', text:'Share your thoughts'};
  let body = '';
  if(q.t === 'single' || q.t === 'multi' || q.t === 'priority'){
    const po = q.t === 'priority' ? PRIORITY_OPTS : opts;
    body = `<p class="muted">${q.t === 'priority' ? 'Choose the delivery phase.' : typeLabel[q.t] + '.'}</p>` +
      po.map(o => `<label class="option"><input name="answer" type="${q.t==='multi'?'checkbox':'radio'}" value="${esc(o)}" ${a.value.includes(o)?'checked':''} ${isSpecial(o)?'data-sp="1"':''}><span>${esc(o)}</span></label>`).join('');
  } else if(q.t === 'multi'){
    body = '';
  } else if(q.t === 'rank'){
    body = `<p class="muted">${typeLabel[q.t]}.</p>` + (q.o||[]).map(o => {
      const idx = a.value.indexOf(o);
      return `<label class="option rank${idx >= 0 ? ' picked' : ''}" data-v="${esc(o)}"><span class="rbadge">${idx >= 0 ? idx+1 : ''}</span><span>${esc(o)}</span></label>`;
    }).join('');
  } else if(q.t === 'num'){
    body = `<label>${q.unit ? 'Value (' + esc(q.unit) + ')' : 'Value'}<input id="numval" type="number" step="any" inputmode="decimal" value="${esc(a.value[0] ?? '')}"></label>`;
  } else {
    body = '';
  }
  const noteLabel = q.o && q.o.length ? 'Anything else you have in mind? (Optional)' : 'Your thoughts';
  $('app').innerHTML = `
  <article>
    <div class="eyebrow">${esc(window.DOMAINS[m.domain])} · ${esc(m.name)} · ${q.id}${q.core ? ' · CORE' : ''}${q.sc ? ' · SCENARIO' : ''}</div>
    <div class="bar"><div style="width:${100*group.filter(x => window.answerStatus(x, state.answers) !== 'unanswered').length/group.length}%"></div></div>
    <div class="flowctx"><small>${gIdx+1} of ${group.length} in this module</small><span class="lamp${window.answerStatus(q, state.answers) !== 'unanswered' ? ' on' : ''}">${window.answerStatus(q, state.answers) !== 'unanswered' ? 'ANSWERED' : 'PENDING'}</span>
    <select onchange="jumpTo(this.value)" aria-label="Jump to module question">
      <option value="">Jump to question…</option>
      ${group.map((x,xi) => `<option value="${x.id}">${xi+1}. ${esc(x.text.slice(0,60))}${window.answerStatus(x,state.answers)!=='unanswered'?' ✓':''}</option>`).join('')}
    </select></div>
    ${q.bg ? `<div class="note"><small>OUR UNDERSTANDING / CONTEXT</small><div>${esc(q.bg)}</div></div>` : ''}
    ${q.sc ? `<div class="scenario"><small>BUSINESS SCENARIO</small></div>` : ''}
    <div class="qhead">
      <h1>${esc(q.text)}</h1>
      ${HINTS[q.id] ? `<button class="ibtn" id="ibtn" type="button" onclick="toggleInfo()" aria-expanded="false" aria-controls="qinfo" aria-label="More information about this question" title="More information"><i>i</i></button>` : ''}
    </div>
    ${HINTS[q.id] ? `<div class="ipop" id="qinfo" hidden><small>MECHANIC&rsquo;S NOTE</small><p>${esc(HINTS[q.id])}</p><button class="btn-close" type="button" onclick="toggleInfo()">Got it &mdash; close</button></div>` : ''}
    ${body}
    <label>${noteLabel}<textarea id="note" rows="4" placeholder="Share your ideas in your own words…">${esc(a.note)}</textarea></label>
    <small id="status"></small>
    <nav>
      <button class="secondary" onclick="show(${i-1})" ${i===0?'disabled':''}>← Previous</button>
      <span class="spacer"></span>
      <button class="secondary" onclick="show(${i+1})">Skip</button>
      <button onclick="show(${i+1})">${i === l.length-1 ? 'Review' : 'Next question →'}</button>
    </nav>
    <nav>
      <button class="secondary" onclick="dashboard()">Save & exit</button>
      <button class="secondary" onclick="moduleView('${q.mod}')">Module overview</button>
      <button class="secondary" onclick="resetAnswer()">Reset answer</button>
      <button class="secondary" onclick="resetSection('${q.mod}')">Reset module</button>
    </nav>
    <span class="keys">Keys &middot; Alt+&larr; / Alt+&rarr; navigate &middot; Alt+I mechanic&rsquo;s note</span>
  </article>`;
  // wire inputs
  const upd = () => {
    let value;
    if(q.t === 'num'){
      value = [$('numval').value].filter(Boolean);
    } else if(q.t === 'rank'){
      const picked = [...document.querySelectorAll('.option.rank')].filter(el => el.classList.contains('picked'));
      value = picked.length ? picked.map(el => el.dataset.v) : ((state.answers[q.id]||{}).value || []);
    } else {
      value = [...document.querySelectorAll('input[name=answer]:checked')].map(x => x.value);
    }
    state.answers[q.id] = {value, note: $('note').value};
    persist();
    // live cockpit feedback: indicator lamp + tachometer bar
    const ok = window.answerStatus(q, state.answers) !== 'unanswered';
    const lamp = document.querySelector('.flowctx .lamp');
    if(lamp){ lamp.classList.toggle('on', ok); lamp.textContent = ok ? 'ANSWERED' : 'PENDING'; }
    const fill = document.querySelector('article .bar div');
    if(fill){ const done = group.filter(x => window.answerStatus(x, state.answers) !== 'unanswered').length;
      fill.style.width = (group.length ? 100*done/group.length : 0) + '%'; }
  };
  document.querySelectorAll('input[name=answer]').forEach(x => {
    x.onchange = () => {
      if(x.dataset.sp && x.checked){
        document.querySelectorAll('input[name=answer]').forEach(y => { if(y !== x) y.checked = false; });
      } else if(x.checked){
        document.querySelectorAll('input[name=answer][data-sp]').forEach(y => { y.checked = false; });
      }
      upd();
    };
  });
  if(q.t === 'rank'){
    document.querySelectorAll('.option.rank').forEach(el => {
      el.onclick = (e) => {
        e.preventDefault();
        const v = el.dataset.v;
        const cur = (state.answers[q.id] || {value:[]}).value;
        const next = cur.includes(v) ? cur.filter(x => x !== v) : [...cur, v];
        state.answers[q.id] = {value: next, note: $('note').value};
        persist();
        show(i);
      };
    });
  }
  if(q.t === 'num'){ $('numval').oninput = upd; }
  $('note').oninput = upd;
  const sEl = $('status'); if(sEl) sEl.textContent = lastSave ? 'Saved on this device' : 'Local saving unavailable - download a backup';
  updateHud();
  window.scrollTo(0,0);
}
window.show = show;
window.jumpTo = id => { if(id) show(qIndex(id)); };
function isSpecial(o){ return SPECIALS.includes(o); }

// ---------- resets ----------
window.resetAnswer = function(){
  const q = scopeList()[state.pos];
  if(!q) return;
  if(!confirm('Clear the response to this question? This cannot be undone without a backup.')) return;
  delete state.answers[q.id];
  persist(); show(state.pos);
};
window.resetSection = function(mod){
  if(!confirm('Clear all responses in this module? This cannot be undone without a backup.')) return;
  modQuestions(mod).forEach(q => delete state.answers[q.id]);
  persist(); show(state.pos);
};
window.resetAll = function(){
  if(!confirm('Clear ALL responses and contact details? This cannot be undone without a backup.')) return;
  replaceState(window.STORE.blank());
  persist(); welcome();
};

// ---------- review ----------
let reviewFilter = 'all';
function review(){
  view = {name:'review'};
  const l = bank().filter(q => window.qActive(q, state.answers));
  const all = bank();
  const pr = prog();
  const conflicts = window.detectConflicts(state.answers);
  const filters = [
    ['all','All'],['unanswered','Unanswered'],['deferred','Deferred'],['recommendation','Needs our recommendation'],
    ['na','Not applicable'],['inactive','Inactive under selections'],['conflict','Conflict-related']
  ];
  const statusChip = {unanswered:'<span class="tag">Unanswered</span>',answered:'<span class="tag ok">Answered</span>',
    recommendation:'<span class="tag rec">Recommendation needed</span>',deferred:'<span class="tag def">Deferred</span>',
    na:'<span class="tag na">Not applicable</span>'};
  const conflictIds = new Set(conflicts.flatMap(c => [c.clarify]));
  const rows = l.filter(q => {
    const st = window.answerStatus(q, state.answers);
    if(reviewFilter === 'all') return true;
    if(reviewFilter === 'unanswered') return st === 'unanswered';
    if(reviewFilter === 'deferred') return st === 'deferred';
    if(reviewFilter === 'recommendation') return st === 'recommendation';
    if(reviewFilter === 'na') return st === 'na';
    if(reviewFilter === 'inactive') return false;
    if(reviewFilter === 'conflict') return conflictIds.has(q.id);
    return true;
  });
  const inactiveRows = reviewFilter === 'inactive'
    ? all.filter(q => !window.qActive(q, state.answers) && state.answers[q.id] && ((state.answers[q.id].value||[]).length || (state.answers[q.id].note||'').trim()))
    : [];
  $('app').innerHTML = `
  <article>
    <div class="eyebrow">Response review</div>
    <h1>Your business discovery report</h1>
    <div class="statgrid">
      <div class="stat"><b>${pr.completionPct}%</b><small>Completion</small></div>
      <div class="stat"><b>${pr.resolutionPct}%</b><small>Decision resolution</small></div>
      <div class="stat"><b>${pr.unanswered}</b><small>Unanswered</small></div>
      <div class="stat"><b>${pr.inactive}</b><small>Inactive answers</small></div>
    </div>
    ${conflicts.length ? `<div class="conflicts"><h2>Advisory - possible inconsistencies</h2>${conflicts.map(c => `
      <div class="note warn"><b>${esc(c.name)}</b><br>${esc(c.msg)}<br><button class="secondary" onclick="jumpTo('${c.clarify}')">Review question ${esc(c.clarify)}</button></div>`).join('')}
      <p class="muted">These checks are advisory only; your answers are never overridden.</p></div>` : ''}
    <nav class="chips">${filters.map(([k,lab]) => `<button class="chipbtn ${reviewFilter===k?'sel':''}" onclick="setFilter('${k}')">${lab}</button>`).join('')}</nav>
    <nav>
      <button onclick="directPDF()">Download PDF report</button>
      <button class="secondary" onclick="sharePDF()">Share PDF</button>
      <button class="secondary" onclick="printReport()">Print / Unicode PDF</button>
      <a class="button secondary" href="mailto:shanker001@gmail.com?subject=${encodeURIComponent('Automotive Marketplace - Business Discovery Response - ' + state.ref)}&body=${encodeURIComponent('Please find attached my discovery report.')}">Email responses</a>
      <button class="secondary" onclick="backup()">Backup</button>
    </nav>
    <p class="note">Download the PDF and attach it to your email, or use Share PDF on supported devices. For non-English text use Print / Unicode PDF. No email is sent automatically.</p>
    <h2>Workflows</h2>
    <p class="muted">${Object.values(state.workflows).filter(w => w.status === 'confirmed').length} confirmed, ${Object.values(state.workflows).filter(w => w.status === 'modified').length} change requests, ${Object.values(state.workflows).filter(w => w.status === 'deferred').length} deferred, ${window.FLOWS.length - Object.keys(state.workflows).length} not yet reviewed.</p>
    <h2>Responses</h2>
    ${rows.map(q => {
      const st = window.answerStatus(q, state.answers);
      const a = state.answers[q.id];
      const resp = st === 'unanswered' ? '<span class="muted">Not answered</span>'
        : esc([(a.value||[]).join('; '), a.note].filter(Boolean).join(' — '));
      return `<div class="review"><small>${esc(window.MODULES[q.mod].name)} · ${q.id}${q.sc ? ' · scenario' : ''}</small>${statusChip[st] || ''}<br><b>${esc(q.text)}</b><p>${resp}</p><button class="secondary" onclick="jumpTo('${q.id}')">Edit</button></div>`;
    }).join('')}
    ${inactiveRows.map(q => `<div class="review inactive"><small>${esc(window.MODULES[q.mod].name)} · ${q.id} · INACTIVE UNDER CURRENT SELECTIONS</small><br><b>${esc(q.text)}</b><p>${esc((state.answers[q.id].value||[]).join('; '))}</p><p class="muted">Retained and reactivates automatically if earlier answers change.</p></div>`).join('')}
    ${!rows.length && !inactiveRows.length ? '<p class="muted">No questions in this filter.</p>' : ''}
  </article>`;
  updateHud();
  window.scrollTo(0,0);
}
window.review = review;
window.setFilter = f => { reviewFilter = f; review(); };

// ---------- backup / restore ----------
function download(blob, name){
  const u = URL.createObjectURL(blob), a = document.createElement('a');
  a.href = u; a.download = name; a.click();
  setTimeout(() => URL.revokeObjectURL(u), 10000);
}
window.backup = () => download(new Blob([window.STORE.exportJSON(state)], {type:'application/json'}), 'automotive-discovery-backup-' + state.ref + '.json');
window.restoreBackup = function(){
  const f = document.createElement('input');
  f.type = 'file'; f.accept = '.json';
  f.onchange = async () => {
    try{
      const x = JSON.parse(await f.files[0].text());
      const err = window.STORE.validateBackup(x);
      if(err) throw Error(err);
      if(confirm('Replace current responses with this backup?')){
        replaceState(x);
        state.pos = Number.isInteger(x.pos) ? x.pos : 0;
        persist(); dashboard();
      }
    }catch(e){ alert('Invalid backup file: ' + e.message); }
  };
  f.click();
};

// ---------- mode toggle ----------
window.setMode = function(m){
  state.mode = m;
  persist();
  syncModeButtons();
  dashboard();
};
function syncModeButtons(){
  const c = $('modecore'), d = $('modedet');
  if(c && d){ c.classList.toggle('sel', state.mode === 'core'); d.classList.toggle('sel', state.mode === 'detailed'); }
}

// ---------- boot ----------
renderHeader();
syncModeButtons();
updateHud();
if(state.person.name){ dashboard(); } else { welcome(); }
})();
