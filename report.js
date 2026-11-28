// report.js - professional discovery report generation.
// 27 sections per the master blueprint, derived deterministically from
// responses. Direct PDF (ASCII-transliterated), Unicode print path, share, email.
(function(){
const esc = x => String(x ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const state = window.state; // shared mutable reference maintained by app.js

// ---------- shared derivation helpers ----------
function answered(q){ const a = state.answers[q.id]; return !!(a && ((a.value||[]).length || (a.note||'').trim())); }
function resp(q){
  const a = state.answers[q.id];
  if(!a) return null;
  const v = (a.value||[]).join('; ');
  const parts = [v, (a.note||'').trim()].filter(Boolean);
  return parts.length ? parts.join(' - ') : null;
}
function byMod(codes){ return window.QBANK.filter(q => codes.includes(q.mod) && answered(q)); }
function activeQ(q){ return window.qActive(q, state.answers); }
function statusOf(q){ return window.answerStatus(q, state.answers); }

function sectionData(){
  const pr = window.computeProgress(state.answers, 'detailed');
  const conflicts = window.detectConflicts(state.answers);
  const wf = state.workflows;
  const wfConfirmed = Object.entries(wf).filter(([,w]) => w.status === 'confirmed').map(([k]) => k.split('|')[1]);
  const wfModified = Object.entries(wf).filter(([,w]) => w.status === 'modified');
  const wfDeferred = Object.entries(wf).filter(([,w]) => w.status === 'deferred');
  const legacy = (()=>{ try{ const v1 = JSON.parse(localStorage.getItem(window.STORE.KEY_V1)); return v1 && v1.answers && Object.keys(v1.answers).length ? v1 : null; }catch(e){ return null; } })();
  return {pr, conflicts, wfConfirmed, wfModified, wfDeferred, legacy};
}

// ---------- section 8-21 groupings ----------
const GROUPS = {
  13:['REV','PRC','SUB'],
  14:['CAT','PRD','CTL','CTD','VEH','FIT','FTV','SEA','SRE','CMP','INV','STM','OSO'],
  15:['SEL','SRC','SCT','GRG','GAC','BLK'],
  16:['ORD','ORP','PAY','PMT','STL','LOG','DLF','RET','RCN'],
  17:['QLT','GRD','PRV','WAR'],
  18:['ADM','RPT','SUP','APC'],
  19:['LGL','COM']
};

// ---------- Direct PDF writer (ASCII transliteration, no dependencies) ----------
function makePDF(){
  const {pr, conflicts, wfConfirmed, wfModified, wfDeferred, legacy} = sectionData();
  const pages = [];
  let lines = [], y = 0;
  const clean = s => String(s ?? '').normalize('NFKD').replace(/[\u0300-\u036f]/g,'').replace(/₹/g,'INR ').replace(/[–—]/g,'-').replace(/[‘’]/g,"'").replace(/[“”]/g,'"').replace(/[◆→✓·]/g, c => ({'◆':'*','→':'->','✓':'[x]','·':'-'})[c]).replace(/[^\x20-\x7e\n]/g,'?');
  const lit = s => clean(s).replace(/[\\()]/g, '\\$&');

  function newPage(){
    if(lines.length) pages.push(lines.join('\n'));
    lines = [];
    y = 790;
    // header (not on cover; cover starts pages[0] flag via y===0 handled by caller)
    line('AUTOMOTIVE MARKETPLACE  /  BUSINESS DISCOVERY', 8.5, true, 0.08);
    line('Ref: ' + state.ref, 8.5, false, 0.08);
    y -= 8;
  }
  function line(s, size = 10, bold = false, gray = 0.16){
    if(y < 55) newPage();
    const g = gray.toFixed(2);
    lines.push(`BT /${bold?'F2':'F1'} ${size} Tf 0.08 ${g} 0.25 rg 48 ${y} Td (${lit(s)}) Tj ET`);
    y -= size + 5.5;
  }
  function wrap(s, size = 10, bold = false, indent = 0, gray = 0.16){
    const max = Math.floor((495 - indent) / (size * 0.55));
    for(const part of clean(s).split('\n')){
      let cur = '';
      for(const w of part.split(/\s+/)){
        while(w.length > max){ if(cur){ line(cur, size, bold, gray); cur = ''; } line(w.slice(0, max), size, bold, gray); w = w.slice(max); }
        if(cur.length + w.length + 1 > max){ line(cur, size, bold, gray); cur = w; }
        else cur += (cur ? ' ' : '') + w;
      }
      if(cur) line(cur, size, bold, gray);
    }
  }
  function h1(n, t){ y -= 10; if(y < 140) newPage(); line(`${n}. ${t}`, 14, true); y -= 4; }
  function h2(t){ if(y < 90) newPage(); line(t, 11.5, true); y -= 2; }
  function kv(k, v){ wrap(`${k}: ${v}`, 10); }
  function qa(q){
    const st = statusOf(q);
    const mark = st === 'unanswered' ? '[UNANSWERED] ' : st === 'deferred' ? '[DEFERRED] ' : st === 'recommendation' ? '[RECOMMENDATION NEEDED] ' : st === 'na' ? '[NOT APPLICABLE] ' : '';
    const act = activeQ(q) ? '' : '[INACTIVE UNDER CURRENT SELECTIONS] ';
    line(`${act}${mark}${q.id} | ${q.text}`, 9.5, true);
    const r = resp(q);
    wrap(r ? 'Response: ' + r : 'Response: not answered', 9.5, false, 12, 0.28);
    y -= 3;
  }
  function groupSection(n, codes, title){
    h1(n, title);
    const qs = byMod(codes);
    if(!qs.length){ wrap('No responses captured in this area yet.', 10, false, 0, 0.4); return; }
    for(const code of codes){
      const list = qs.filter(q => q.mod === code);
      if(!list.length) continue;
      h2(window.MODULES[code].name);
      list.forEach(qa);
    }
  }

  // ---- 1. cover ----
  pages.push('COVER');
  lines = [];
  y = 640;
  line('CONFIDENTIAL - CLIENT DISCOVERY', 10, true, 0.4);
  y -= 18;
  line('Business & Application Discovery', 24, true);
  line('India Automobile Spare Parts Marketplace', 15, true);
  y -= 20;
  line('Client Response and Requirements Report', 12);
  y -= 16;
  kv('Discovery reference', state.ref);
  kv('Report version', '2.0');
  kv('Generated', new Date().toLocaleString());
  kv('Respondent', state.person.name || '-');
  kv('Organisation', state.person.org || '-');
  y -= 12;
  line(`${pr.resolved} of ${pr.applicable} applicable business decisions confirmed`, 11, true);
  line(`Questionnaire completion ${pr.completionPct}% - Decision resolution ${pr.resolutionPct}%`, 10);
  y -= 20;
  line('For requirements discovery only; not an agreed development scope.', 9, false, 0.4);
  newPage();

  // ---- 2. document reference ----
  h1(2, 'Document reference and version');
  kv('Document', 'Automotive Marketplace Business Discovery Report');
  kv('Discovery reference', state.ref);
  kv('Report version', '2.0 (enhanced discovery)');
  kv('Question bank version', String(window.BANK_VERSION || 2));
  kv('Discovery started', state.person.start || state.created ? String(state.person.start || state.created.slice(0,10)) : '-');
  kv('Report generated', new Date().toLocaleString());
  kv('Total questions in bank', String(pr.total));
  kv('Questions in detailed scope', String(pr.inScope));
  kv('Core discovery scope', window.QBANK.filter(q => q.core).length + ' questions');

  // ---- 3. respondent ----
  h1(3, 'Respondent details');
  kv('Full name', state.person.name || '-');
  kv('Email', state.person.email || '-');
  kv('Phone', state.person.phone || '-');
  kv('Organisation', state.person.org || '-');
  kv('Designation', state.person.designation || '-');
  kv('Discovery start date', state.person.start || '-');

  // ---- 4. purpose ----
  h1(4, 'Discovery purpose');
  wrap('This report consolidates the client business responses collected through the Automotive Marketplace Business Discovery application. Its purpose is to establish what business the client intends to build, how each participant will interact with the marketplace, how the marketplace will generate revenue, and which requirements are confirmed, undecided or deferred.');
  wrap('The findings are intended to enable a focused requirements workshop, a realistic application scope, identification of operational and regulatory dependencies, and a commercially defensible proposal. This document is not a contractual commitment and does not represent an agreed development scope.');

  // ---- 5. executive summary ----
  h1(5, 'Executive summary');
  window.deriveSummary(state.answers, pr).forEach(s => { wrap(s); y -= 2; });

  // ---- 6. completion summary ----
  h1(6, 'Questionnaire completion summary');
  kv('Total questions available', String(pr.total));
  kv('Questions in current scope', String(pr.inScope));
  kv('Applicable questions (after conditional rules)', String(pr.applicable));
  kv('Answered questions', String(pr.answered));
  kv('Unanswered questions', String(pr.unanswered));
  kv('Deferred decisions (discuss / yet to be decided)', String(pr.deferred));
  kv('Questions needing our recommendation', String(pr.recommendation));
  kv('Marked not applicable', String(pr.na));
  kv('Inactive answers (preserved, excluded from active scope)', String(pr.inactive));
  kv('Questionnaire completion', pr.completionPct + '%');

  // ---- 7. resolution summary ----
  h1(7, 'Business decision resolution summary');
  kv('Confirmed business decisions', String(pr.resolved));
  kv('Resolution rate (of applicable excluding not applicable)', pr.resolutionPct + '%');
  wrap('A questionnaire can be fully completed while still containing unresolved business decisions. Deferred and recommendation-needed items are listed in sections 22 and 23.');

  // ---- 8. confirmed business model ----
  h1(8, 'Confirmed business model');
  const modelQ = ['Q002','VIS-101','VIS-102','Q051','Q011','Q006','GEO-101','Q007','SEG-101','MKT-101'];
  modelQ.forEach(id => { const q = window.QBANK.find(x => x.id === id); if(q) qa(q); });

  // ---- 9. requirements by domain ----
  h1(9, 'Business requirements by domain');
  for(const [d, name] of Object.entries(window.DOMAINS)){
    const mods = Object.entries(window.MODULES).filter(([,m]) => m.domain === d).map(([c]) => c);
    const qs = window.QBANK.filter(q => mods.includes(q.mod));
    const act = qs.filter(activeQ);
    const res = act.filter(q => statusOf(q) === 'answered');
    h2(name);
    kv('Modules', String(mods.length));
    kv('Questions', `${qs.length} total, ${act.length} applicable, ${res.length} confirmed`);
    const mand = act.filter(q => q.pr === 'mandatory');
    const mandRes = mand.filter(q => statusOf(q) === 'answered');
    kv('Mandatory-for-launch decisions', `${mandRes.length} of ${mand.length} addressed`);
  }

  // ---- 10. full register ----
  h1(10, 'Detailed question-and-answer register');
  for(const [d, name] of Object.entries(window.DOMAINS)){
    const mods = Object.entries(window.MODULES).filter(([,m]) => m.domain === d).map(([c]) => c);
    h2(name);
    for(const code of mods){
      const list = window.QBANK.filter(q => q.mod === code);
      const anyShow = list.some(q => answered(q) || activeQ(q));
      if(!anyShow) continue;
      line(window.MODULES[code].name, 10, true);
      list.forEach(q => { if(answered(q) || activeQ(q)) qa(q); });
    }
  }

  // ---- 11. confirmed workflows ----
  h1(11, 'Confirmed business workflows');
  if(!wfConfirmed.length) wrap('No workflows confirmed yet.', 10, false, 0, 0.4);
  wfConfirmed.forEach((n,i) => { wrap(`${i+1}. ${n} - confirmed as proposed`); });
  wrap(`Workflows awaiting review: ${window.FLOWS.length - Object.keys(state.workflows).length} of ${window.FLOWS.length}.`);

  // ---- 12. workflow modification requests ----
  h1(12, 'Workflow modification requests');
  if(!wfModified.length && !wfDeferred.length) wrap('No workflow change requests or deferrals recorded.', 10, false, 0, 0.4);
  wfModified.forEach(([k,w]) => { line(k.split('|')[1] + ' - changes requested', 10, true); wrap('Requested changes: ' + (w.note || '-')); });
  wfDeferred.forEach(([k]) => { line(k.split('|')[1] + ' - deferred', 10, true); });

  // ---- 13-19 grouped requirement sections ----
  groupSection(13, GROUPS[13], 'Commercial and revenue model decisions');
  groupSection(14, GROUPS[14], 'Product and catalogue requirements');
  groupSection(15, GROUPS[15], 'Seller and garage requirements');
  groupSection(16, GROUPS[16], 'Order and fulfilment requirements');
  groupSection(17, GROUPS[17], 'Quality and warranty requirements');
  groupSection(18, GROUPS[18], 'Administration and reporting requirements');
  groupSection(19, GROUPS[19], 'Compliance-related decisions');

  // ---- 20. launch priorities ----
  h1(20, 'Launch priorities');
  const priQs = window.QBANK.filter(q => (q.t === 'priority') && answered(q));
  const lncQs = byMod(['LNC','LRD','APP']);
  if(priQs.length) priQs.forEach(qa);
  if(lncQs.length) lncQs.forEach(qa);
  if(!priQs.length && !lncQs.length) wrap('No launch priority decisions captured yet.', 10, false, 0, 0.4);
  const mandOpen = window.QBANK.filter(q => q.core && q.pr === 'mandatory' && activeQ(q) && statusOf(q) === 'unanswered');
  wrap(`Core mandatory questions still unanswered: ${mandOpen.length}.`);

  // ---- 21. future phase ----
  h1(21, 'Future-phase requirements');
  const fut = byMod(['FUT','FRD']);
  const futureCls = window.QBANK.filter(q => q.cls === 'future' && answered(q));
  if(fut.length) fut.forEach(qa);
  if(futureCls.length){ h2('Other future-classified responses'); futureCls.forEach(qa); }
  if(!fut.length && !futureCls.length) wrap('No future-phase requirements captured yet.', 10, false, 0, 0.4);

  // ---- 22. open decisions ----
  h1(22, 'Open business decisions');
  const deferred = window.QBANK.filter(q => activeQ(q) && statusOf(q) === 'deferred');
  const unans = window.QBANK.filter(q => activeQ(q) && statusOf(q) === 'unanswered');
  kv('Deferred decisions', String(deferred.length));
  kv('Unanswered questions', String(unans.length));
  if(deferred.length){ h2('Deferred for discussion'); deferred.slice(0, 40).forEach(q => line(q.id + ' | ' + q.text, 9.5, false)); if(deferred.length > 40) line(`... and ${deferred.length - 40} more`, 9.5, false); }
  if(unans.length){ h2('Highest-priority unanswered'); unans.filter(q => q.pr === 'mandatory').slice(0, 25).forEach(q => line(q.id + ' | ' + q.text, 9.5, false)); }

  // ---- 23. recommendations needed ----
  h1(23, 'Requirements requiring our recommendation');
  const recs = window.QBANK.filter(q => activeQ(q) && statusOf(q) === 'recommendation');
  kv('Count', String(recs.length));
  if(recs.length) recs.slice(0, 40).forEach(q => line(q.id + ' | ' + q.text, 9.5, false));

  // ---- 24. inconsistencies ----
  h1(24, 'Identified inconsistencies (advisory)');
  if(!conflicts.length) wrap('No potential inconsistencies detected under current responses.', 10, false, 0, 0.4);
  conflicts.forEach((c,i) => { line(`${i+1}. ${c.name}`, 10, true); wrap(c.msg); kv('Review question', c.clarify); y -= 3; });

  // ---- 25. risks ----
  h1(25, 'Risks, assumptions and dependencies');
  const risks = [];
  if(conflicts.length) risks.push(`${conflicts.length} advisory inconsistency(ies) require resolution before scope freeze (section 24).`);
  if(mandOpen.length) risks.push(`${mandOpen.length} core mandatory launch decisions remain unanswered; estimation accuracy depends on these.`);
  const tcs = state.answers['Q084'] || state.answers['LGL-101'];
  if(!tcs) risks.push('Marketplace TCS and GST validation ownership is not yet assigned - regulatory dependency.');
  if(!answered(window.QBANK.find(q => q.id === 'STL-101') || {id:'_'})) risks.push('Settlement policy precedence (return-window vs immediate payout) is not yet confirmed.');
  if(!state.answers['Q357'] && !state.answers['Q088']) risks.push('Initial investment range is not confirmed - budget assumption pending.');
  if(pr.resolutionPct < 50) risks.push('Business decision resolution is below 50%; a requirements workshop should precede estimation.');
  risks.forEach((r,i) => wrap(`${i+1}. ${r}`));
  wrap('Assumption: responses stored in the client browser are the authoritative record; no backend synchronisation exists. Data loss risk is mitigated by JSON backup export.');
  wrap('Dependency: platform selection (Shopify/WooCommerce MVP vs custom build) is contingent on the launch scope confirmed through this discovery.');

  // ---- 26. agenda ----
  h1(26, 'Recommended discussion agenda');
  const agenda = [];
  conflicts.forEach(c => agenda.push('Resolve: ' + c.name));
  if(pr.deferred) agenda.push(`Review ${pr.deferred} deferred business decisions (section 22)`);
  if(recs.length) agenda.push(`Present recommendations for ${recs.length} questions (section 23)`);
  if(mandOpen.length) agenda.push(`Close ${mandOpen.length} unanswered core mandatory decisions`);
  agenda.push('Confirm launch scope and 90-day operational roadmap realism');
  agenda.push('Confirm commercial model: commissions, subscriptions, inspection fees');
  agenda.push('Confirm quality grading governance and warranty cost bearing');
  agenda.push('Agree implementation approach validation (platform MVP vs custom)');
  agenda.forEach((a,i) => wrap(`${i+1}. ${a}`));

  // ---- 27. acknowledgement ----
  h1(27, 'Respondent acknowledgement');
  wrap('I confirm that the responses in this report represent my current business intentions for the proposed marketplace, and I understand that this document supports requirements discovery and does not constitute an agreed development scope or commercial commitment.');
  y -= 14;
  kv('Name', state.person.name || '________________________');
  kv('Role', state.person.designation || '________________________');
  kv('Date', '________________________');
  kv('Signature', '________________________');
  kv('Discovery reference', state.ref);

  // ---- appendix: legacy v1 responses ----
  if(legacy){
    y -= 10; if(y < 150) newPage();
    line('Appendix A - Responses from previous questionnaire version (v1)', 13, true);
    wrap('The following responses were captured in the earlier version of this discovery and are preserved for traceability. Where question IDs carried over, they are already reflected above.');
    const ids = Object.keys(legacy.answers);
    kv('Legacy responses retained', String(ids.length));
    ids.slice(0, 60).forEach(id => {
      const a = legacy.answers[id];
      const q = window.QBANK.find(x => x.id === id);
      const txt = q ? q.text : '(previous-version question)';
      line(id + ' | ' + txt, 9, true);
      wrap('Response: ' + ((a.value||[]).join('; ') || a.note || '-'), 9, false, 10, 0.28);
    });
  }

  if(lines.length) pages.push(lines.join('\n'));

  // ---- assemble PDF objects ----
  const objects = [
    '<< /Type /Catalog /Pages 2 0 R >>', '',
    '<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>',
    '<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold >>'
  ];
  const kids = [];
  pages.forEach((p, i) => {
    const n = objects.length + 1;
    kids.push(n + ' 0 R');
    let stream = p === 'COVER' ? '' : p;
    stream += `\nBT /F1 8.5 Tf 0.45 0.5 0.55 rg 48 28 Td (Confidential | Page ${i+1} of ${pages.length} | ${lit(state.ref)}) Tj ET`;
    objects.push(
      `<< /Type /Page /Parent 2 0 R /MediaBox [0 0 595 842] /Resources << /Font << /F1 3 0 R /F2 4 0 R >> >> /Contents ${n+1} 0 R >>`,
      `<< /Length ${stream.length} >>\nstream\n${stream}\nendstream`
    );
  });
  objects[1] = `<< /Type /Pages /Count ${pages.length} /Kids [${kids.join(' ')}] >>`;
  let out = '%PDF-1.4\n';
  const offset = [0];
  objects.forEach((o, i) => { offset.push(out.length); out += `${i+1} 0 obj\n${o}\nendobj\n`; });
  const start = out.length;
  out += `xref\n0 ${offset.length}\n0000000000 65535 f \n` + offset.slice(1).map(n => String(n).padStart(10,'0') + ' 00000 n \n').join('');
  out += `trailer\n<< /Size ${offset.length} /Root 1 0 R >>\nstartxref\n${start}\n%%EOF`;
  return new Blob([out], {type:'application/pdf'});
}

function download(blob, name){
  const u = URL.createObjectURL(blob), a = document.createElement('a');
  a.href = u; a.download = name; a.click();
  setTimeout(() => URL.revokeObjectURL(u), 10000);
}
window.directPDF = () => download(makePDF(), 'Automotive-Discovery-Report-' + state.ref + '.pdf');
window.sharePDF = async function(){
  const file = new File([makePDF()], 'Automotive-Discovery-Report-' + state.ref + '.pdf', {type:'application/pdf'});
  if(navigator.canShare && navigator.canShare({files:[file]})){
    try{ await navigator.share({files:[file], title:'Automotive discovery responses'}); return; }
    catch(e){ if(e.name === 'AbortError') return; }
  }
  download(file, file.name);
  location.href = 'mailto:shanker001@gmail.com?subject=' + encodeURIComponent('Automotive Marketplace - Business Discovery Response - ' + state.ref) + '&body=' + encodeURIComponent('Please attach the downloaded PDF report.');
};

// ---------- Unicode print path ----------
window.printReport = function(){
  const {pr, conflicts, wfConfirmed, wfModified, wfDeferred} = sectionData();
  const R = document.getElementById('report');
  const qa = q => {
    const st = statusOf(q);
    const cls = st === 'unanswered' ? 'un' : st === 'deferred' ? 'df' : st === 'recommendation' ? 'rc' : st === 'na' ? 'na' : '';
    const act = activeQ(q) ? '' : '<em>(inactive under current selections)</em>';
    return `<div class="review ${cls}"><small>${esc(window.MODULES[q.mod].name)} · ${q.id}</small>${act}<br><b>${esc(q.text)}</b><p>${esc(resp(q) || 'Not answered')}</p></div>`;
  };
  const group = (n, codes, title) => {
    const qs = byMod(codes);
    return `<h2>${n}. ${title}</h2>` + (qs.length ? codes.map(c => { const l = qs.filter(q => q.mod === c); return l.length ? `<h3>${esc(window.MODULES[c].name)}</h3>` + l.map(qa).join('') : ''; }).join('') : '<p>Not yet captured.</p>');
  };
  R.innerHTML = `
  <div class="cover">
    <p>CONFIDENTIAL · CLIENT DISCOVERY</p>
    <h1>Business & Application Discovery</h1>
    <h2>India Automobile Spare Parts Marketplace</h2>
    <p>Client response and requirements report</p><hr>
    <p><b>Reference:</b> ${esc(state.ref)} &nbsp; <b>Version:</b> 2.0 &nbsp; <b>Generated:</b> ${esc(new Date().toLocaleString())}</p>
    <p><b>Respondent:</b> ${esc(state.person.name || '-')} · ${esc(state.person.org || '')}</p>
    <p>${pr.resolved} of ${pr.applicable} applicable decisions confirmed · completion ${pr.completionPct}% · resolution ${pr.resolutionPct}%</p>
    <p>For requirements discovery only; not an agreed development scope.</p>
  </div>
  <h2>3. Respondent details</h2>
  <p>${esc(state.person.name || '-')} · ${esc(state.person.designation || '')} · ${esc(state.person.org || '')}<br>${esc(state.person.email || '')} · ${esc(state.person.phone || '')} · started ${esc(state.person.start || '-')}</p>
  <h2>4. Discovery purpose</h2>
  <p>This report consolidates client business responses to establish the intended marketplace operating model, participant journeys, revenue model, and requirement priorities, enabling a focused requirements workshop and a commercially defensible proposal. It is not a contractual commitment.</p>
  <h2>5. Executive summary</h2>
  ${window.deriveSummary(state.answers, pr).map(s => `<p>${esc(s)}</p>`).join('')}
  <h2>6. Completion summary</h2>
  <p>Applicable ${pr.applicable} · answered ${pr.answered} · unanswered ${pr.unanswered} · deferred ${pr.deferred} · recommendations ${pr.recommendation} · not applicable ${pr.na} · inactive preserved ${pr.inactive} · completion ${pr.completionPct}%</p>
  <h2>7. Decision resolution summary</h2>
  <p>Confirmed ${pr.resolved} (${pr.resolutionPct}% of applicable excluding not applicable). Deferred and recommendation items appear in sections 22-23.</p>
  <h2>8. Confirmed business model</h2>
  ${['Q002','VIS-101','VIS-102','Q051','Q011','Q006','GEO-101','Q007','SEG-101','MKT-101'].map(id => { const q = window.QBANK.find(x => x.id === id); return q ? qa(q) : ''; }).join('')}
  <h2>11. Confirmed workflows</h2>
  <p>${wfConfirmed.length ? wfConfirmed.map(esc).join('; ') : 'None confirmed yet.'} (${window.FLOWS.length - Object.keys(state.workflows).length} of ${window.FLOWS.length} awaiting review)</p>
  <h2>12. Workflow modification requests</h2>
  ${wfModified.length ? wfModified.map(([k,w]) => `<p><b>${esc(k.split('|')[1])}</b> - ${esc(w.note || '')}</p>`).join('') : '<p>None.</p>'}
  ${wfDeferred.length ? '<p>Deferred: ' + wfDeferred.map(([k]) => esc(k.split('|')[1])).join('; ') + '</p>' : ''}
  ${group(13, GROUPS[13], 'Commercial and revenue model decisions')}
  ${group(14, GROUPS[14], 'Product and catalogue requirements')}
  ${group(15, GROUPS[15], 'Seller and garage requirements')}
  ${group(16, GROUPS[16], 'Order and fulfilment requirements')}
  ${group(17, GROUPS[17], 'Quality and warranty requirements')}
  ${group(18, GROUPS[18], 'Administration and reporting requirements')}
  ${group(19, GROUPS[19], 'Compliance-related decisions')}
  <h2>20. Launch priorities</h2>
  ${byMod(['LNC','LRD','APP']).map(qa).join('') || '<p>Not yet captured.</p>'}
  <h2>21. Future-phase requirements</h2>
  ${byMod(['FUT','FRD']).map(qa).join('') || '<p>Not yet captured.</p>'}
  <h2>22. Open business decisions</h2>
  <p>Deferred ${pr.deferred} · unanswered ${pr.unanswered}. Deferred: ${window.QBANK.filter(q => activeQ(q) && statusOf(q) === 'deferred').slice(0, 30).map(q => q.id).join(', ') || 'none'}.</p>
  <h2>23. Requirements requiring our recommendation</h2>
  <p>${window.QBANK.filter(q => activeQ(q) && statusOf(q) === 'recommendation').map(q => q.id).join(', ') || 'None.'}</p>
  <h2>24. Identified inconsistencies (advisory)</h2>
  ${conflicts.length ? conflicts.map(c => `<p><b>${esc(c.name)}</b> - ${esc(c.msg)} (review ${esc(c.clarify)})</p>`).join('') : '<p>None detected.</p>'}
  <h2>25. Risks, assumptions and dependencies</h2>
  <p>Browser-local storage is the authoritative record; use JSON backups. Platform selection depends on confirmed launch scope. See PDF report for the full derived risk list.</p>
  <h2>26. Recommended discussion agenda</h2>
  <p>1. Resolve inconsistencies 2. Review deferred decisions 3. Recommendations for flagged questions 4. Launch scope and roadmap realism 5. Commercial model 6. Grading governance and warranty costs 7. Implementation approach.</p>
  <h2>27. Respondent acknowledgement</h2>
  <p>I confirm these responses represent my current business intentions and understand this is not an agreed development scope.</p>
  <p>Name: ${esc(state.person.name || '__________')} · Role: ${esc(state.person.designation || '__________')} · Date: __________ · Signature: __________</p>`;
  window.print();
};
})();
