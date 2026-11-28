// rules.js - business intelligence layer: domains, module gating, conditional
// applicability engine, advisory consistency checks, answer status semantics,
// dual progress computation and executive-summary derivation rules.
(function(){
window.BANK_VERSION = 2;
window.DOMAINS = {
  A:'Business strategy and commercial foundation',
  B:'Customer and buyer experience',
  C:'Seller ecosystem and catalogue',
  D:'Quality, inspection and refurbishment',
  E:'B2B garage and wholesale operations',
  F:'Transaction and fulfilment lifecycle',
  G:'Marketplace administration and governance',
  H:'Implementation and future roadmap'
};

// Special response options with distinct meanings (blueprint s.10)
window.SPECIAL_TAIL = [
  'Other - please specify',
  'We need your recommendation',
  'To be discussed during our meeting',
  'Not applicable',
  'Yet to be decided'
];
const SPECIAL = {
  'Other - please specify':'answered',
  'We need your recommendation':'recommendation',
  'To be discussed during our meeting':'deferred',
  'Not applicable':'na',
  'Yet to be decided':'deferred'
};
window.SPECIAL_MEANING = SPECIAL;

// Module-level gating (blueprint s.11 rules 1-10).
// active = gate unanswered OR trigger matched (never silently hides content
// before the client has made the controlling decision).
window.MODULE_DEP = {
  // Rule 1: marketplace inventory ownership
  OSO:{all:[{q:'Q002',v:['Own stock','Hybrid']}]},
  // Rule 3/4: refurbished / salvage product scope
  GRD:{all:[{q:'Q011',v:['Certified refurbished','Salvage','Repaired']}]},
  PRV:{all:[{q:'Q011',v:['Certified refurbished','Salvage','Repaired']}]},
  // Rule 2: B2B garage operations in scope
  GRG:{all:[{q:'Q007',v:['Garages','Retailers','Fleet operators','Insurers']}]},
  GAC:{all:[{q:'Q007',v:['Garages','Retailers','Fleet operators','Insurers']}]},
  BLK:{all:[{q:'Q007',v:['Garages','Retailers','Fleet operators','Insurers']}]},
  // Rule 6: garage credit
  // (question-level deps on Q253 in bank files cover PMT credit follow-ups)
  // Rule 9: marketplace-managed logistics (deep logistics governance questions)
  // Rule 10: engineer inspection (question-level deps on Q045/Q211)
};
// Question-level gating for v2-added questions (kept here so bank files stay data-only)
window.EXTRA_DEP = {
  'LOG-102':{all:[{q:'Q066',v:['Marketplace aggregator','Both']}]},
  'LOG-103':{all:[{q:'Q066',v:['Marketplace aggregator','Both']}]},
  'LOG-105':{all:[{q:'Q066',v:['Marketplace aggregator','Both']}]},
  'GRD-104':{all:[{q:'Q045',v:['Our engineer','Approved independent inspector']}]},
  'GRD-105':{all:[{q:'Q045',v:['Our engineer','Approved independent inspector']}]},
  'GRD-106':{all:[{q:'Q045',v:['Our engineer','Approved independent inspector']}]},
  'GRD-107':{all:[{q:'Q045',v:['Our engineer','Approved independent inspector']}]},
  'SUB-101':{all:[{q:'Q079',v:['Free plus pro','Paid only']}]},
  'SUB-102':{all:[{q:'Q079',v:['Free plus pro','Paid only']}]},
  'SUB-103':{all:[{q:'Q079',v:['Free plus pro','Paid only']}]},
  'SUB-104':{all:[{q:'Q079',v:['Free plus pro','Paid only']}]},
  'PMT-101':{all:[{q:'Q248',v:['COD']}]},
  'PMT-102':{all:[{q:'Q248',v:['COD']}]},
  'GAC-102':{all:[{q:'Q253',v:['Approved garages','Third-party credit']}]},
  'MRK-102':{all:[{q:'Q081',v:['Per click','Fixed placement']}]},
  'REV-104':{all:[{q:'REV-101',v:['Fixed rate per category','Seller-specific negotiated rates','Volume-based slabs','Mixed model']}]},
  'STL-103':{all:[{q:'STL-101',v:['Return-window protection before payout','Hybrid: payout with a small retention held']}]},
  'OSO-101':{all:[{q:'Q002',v:['Own stock','Hybrid']}]},
  'OSO-102':{all:[{q:'Q002',v:['Own stock','Hybrid']}]},
  'RET-101':{all:[{q:'Q011',v:['Genuine OEM','OES aftermarket']}]},
  'WAR-101':{all:[{q:'Q041',v:['Grade A certified','Grade B tested salvage','Grade C repaired']}]},
  'COM-101':{all:[{q:'Q011',v:['Salvage']}]},
  'COM-102':{all:[{q:'Q011',v:['Salvage']}]},
  'CAT-101':{all:[{q:'Q011',v:['Certified refurbished','Salvage','Repaired']}]},
};

// ---------- Applicability engine ----------
function condMet(c, answers){
  const a = answers[c.q];
  if(!a || !a.value || !a.value.length) return false;
  return a.value.some(v => c.v.includes(v));
}
function depActive(dep, answers){
  if(!dep) return true;
  if(dep.all && !dep.all.every(c => condMet(c, answers))) return false;
  if(dep.any && !dep.any.some(c => condMet(c, answers))) return false;
  if(dep.none && dep.none.some(c => condMet(c, answers))) return false;
  return true;
}
// A gate is "open" if the controlling question is unanswered (show content)
// or answered with a triggering value.
function gateOpen(dep, answers){
  if(!dep) return true;
  const conds = [...(dep.all||[]), ...(dep.any||[])];
  if(!conds.length) return true;
  const gates = conds.map(c => answers[c.q]);
  const anyUnanswered = gates.some(a => !a || !a.value || !a.value.length);
  if(anyUnanswered) return true;
  return depActive(dep, answers);
}
window.qDep = function(q){
  return q.dep || window.EXTRA_DEP[q.id] || null;
};
window.qActive = function(q, answers){
  const mdep = window.MODULE_DEP[q.mod];
  if(mdep && !gateOpen(mdep, answers)) return false;
  const dep = window.qDep(q);
  if(dep && !gateOpen(dep, answers)) return false;
  return true;
};

// ---------- Answer status semantics ----------
// unanswered | answered | recommendation | deferred | na
window.answerStatus = function(q, answers){
  const a = answers[q.id];
  if(!a) return 'unanswered';
  const vals = (a.value||[]).filter(Boolean);
  const note = (a.note||'').trim();
  if(!vals.length && !note) return 'unanswered';
  if(!vals.length && note) return 'answered';
  const specials = vals.filter(v => SPECIAL[v]);
  if(specials.length === vals.length){
    // all chosen options are special options -> strongest special wins
    const order = ['na','recommendation','deferred'];
    for(const s of order){ if(vals.some(v => SPECIAL[v]===s)) return s; }
  }
  return 'answered';
};
window.isResolved = (st) => st === 'answered';

// ---------- Consistency engine (advisory, never overrides) ----------
window.CONSENSUS_RULES = [
  {id:'CON-1', name:'Pure marketplace vs marketplace-owned stock',
   when:{all:[{q:'Q002',v:['Pure marketplace','Enquiry only']},{q:'Q232',v:['Yes']}]},
   msg:'A pure marketplace model is selected, but holding marketplace-owned emergency stock is confirmed. Please confirm whether a hybrid model is intended.', clarify:'Q002'},
  {id:'CON-2', name:'Seller-managed quality vs marketplace warranty cost',
   when:{all:[{q:'Q045',v:['Seller with audit']},{q:'Q286',v:['Marketplace']}]},
   msg:'Sellers certify quality, but the marketplace bears replacement shipping. Commercial liability should be clarified.', clarify:'Q286'},
  {id:'CON-3', name:'Refurbished products excluded vs grading requested',
   when:{all:[{q:'Q045',v:['Our engineer','Approved independent inspector']}],none:[{q:'Q011',v:['Certified refurbished','Salvage','Repaired']}]},
   msg:'Engineer inspection or grading is requested while refurbished, salvage and repaired products are not selected. Confirm whether this is a future-phase requirement.', clarify:'Q011'},
  {id:'CON-4', name:'Immediate payout vs return-window protection',
   when:{all:[{q:'Q256',v:['After delivery']},{q:'Q074',v:['Always','Before seller acceptance']}]},
   msg:'Payouts release after delivery while customers may cancel or return after that point. Confirm which settlement policy takes precedence.', clarify:'STL-101'},
  {id:'CON-5', name:'Nationwide delivery vs local-only sellers',
   when:{all:[{q:'Q124',v:['Local only']},{q:'Q006',v:['Pan-India']}]},
   msg:'Nationwide launch is selected while sellers are restricted to their own regions. This is an operational dependency requiring resolution.', clarify:'Q124'},
  {id:'CON-6', name:'Model selection vs stock ownership',
   when:{all:[{q:'Q002',v:['Pure marketplace','Enquiry only']},{q:'Q051',v:['Our company']}]},
   msg:'A pure marketplace is selected, but stock ownership is assigned to the marketplace. Confirm the intended operating model.', clarify:'Q051'},
  {id:'CON-7', name:'Rural coverage vs courier serviceability',
   when:{all:[{q:'Q121',v:['All serviceable pin codes']},{q:'Q124',v:['Local only']}]},
   msg:'Rural delivery across all serviceable pin codes is selected while sellers serve locally only. Coverage expectations may not be deliverable.', clarify:'Q121'},
];
window.detectConflicts = function(answers){
  return window.CONSENSUS_RULES.filter(r => depActive(r.when, answers));
};

// ---------- Progress computation (blueprint s.16) ----------
window.computeProgress = function(answers, mode){
  const bank = window.QBANK.filter(q => mode === 'core' ? q.core : true);
  const res = {total:window.QBANK.length, inScope:bank.length, applicable:0, answered:0,
    resolved:0, deferred:0, recommendation:0, na:0, unanswered:0, inactive:0, deferredIds:[], recIds:[], naIds:[], unansweredIds:[]};
  for(const q of bank){
    const active = window.qActive(q, answers);
    if(!active){
      if(answers[q.id] && ((answers[q.id].value||[]).length || (answers[q.id].note||'').trim())) res.inactive++;
      continue;
    }
    res.applicable++;
    const st = window.answerStatus(q, answers);
    if(st==='answered'){ res.answered++; res.resolved++; }
    else if(st==='recommendation'){ res.answered++; res.recommendation++; res.recIds.push(q.id); }
    else if(st==='deferred'){ res.answered++; res.deferred++; res.deferredIds.push(q.id); }
    else if(st==='na'){ res.answered++; res.na++; res.naIds.push(q.id); }
    else { res.unanswered++; res.unansweredIds.push(q.id); }
  }
  res.completionPct = res.applicable ? Math.round(100*res.answered/res.applicable) : 0;
  const resolDenom = res.applicable - res.na;
  res.resolutionPct = resolDenom > 0 ? Math.round(100*res.resolved/resolDenom) : 0;
  return res;
};

// ---------- Executive summary derivation (deterministic) ----------
window.deriveSummary = function(answers, prog){
  const S = [];
  const g = id => { const a = answers[id]; return a && a.value && a.value.length ? a.value.join(', ') : null; };
  const model = g('Q002');
  S.push(model
    ? `Operating model: the client intends to operate a ${model.toLowerCase()} model.`
    : 'Operating model: not yet confirmed (see open decisions).');
  const own = g('Q051');
  if(own) S.push(`Stock ownership: ${own.toLowerCase()}.`);
  const conds = g('Q011');
  S.push(conds
    ? `Product conditions in scope: ${conds}.`
    : 'Product conditions: not yet confirmed.');
  const geo = g('Q006');
  S.push(geo ? `Launch geography: ${geo}.` : 'Launch geography: not yet confirmed.');
  const who = g('Q007');
  S.push(who ? `First customer segment: ${who}.` : 'First customer segment: not yet confirmed.');
  const comm = [g('Q076')||g('Q288'), g('Q077')||g('Q289'), g('Q078')||g('Q290')].filter(Boolean);
  if(comm.length) S.push(`Commission policy decisions captured: ${comm.length} of 3 proposed ranges addressed.`);
  const subs = g('Q079');
  if(subs) S.push(`Seller subscriptions: ${subs}.`);
  const ads = g('Q081');
  if(ads) S.push(`Sponsored listings: ${ads}.`);
  const logi = g('Q066');
  S.push(logi ? `Shipping arrangement: ${logi}.` : 'Shipping arrangement: not yet confirmed.');
  const pay = g('Q248');
  S.push(pay ? `Launch payment methods: ${pay}.` : 'Payment methods: not yet confirmed.');
  const stl = g('Q256') || g('STL-101');
  S.push(stl ? `Settlement basis: ${stl}.` : 'Settlement basis: not yet confirmed.');
  const grades = g('Q041');
  if(grades) S.push(`Refurbished grades offered: ${grades}.`);
  const cert = g('Q045');
  if(cert) S.push(`Certification responsibility: ${cert}.`);
  const budget = g('Q357') || g('Q088');
  S.push(budget ? `Initial platform investment range: ${budget}.` : 'Initial investment range: not yet confirmed.');
  const timeline = g('Q358');
  S.push(timeline ? `Launch timeline expectation: ${timeline}.` : 'Launch timeline: not yet confirmed.');
  const conflicts = window.detectConflicts(answers);
  if(conflicts.length) S.push(`Advisory: ${conflicts.length} potential internal inconsistency${conflicts.length>1?'ies':''} detected - see section 24.`);
  S.push(`Questionnaire completion: ${prog.completionPct}% of applicable questions answered; business decision resolution: ${prog.resolutionPct}%.`);
  return S;
};
})();
