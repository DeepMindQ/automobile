// store.js - persistence layer: localStorage state, v1 migration, version
// tracking, JSON backup export/import with validation, scoped resets.
(function(){
const KEY = 'auto-discovery-v2';
const KEY_V1 = 'auto-discovery-v1';

function makeRef(){
  const y = new Date().getFullYear();
  const rnd = Array.from(crypto.getRandomValues(new Uint8Array(2)))
    .map(b => String(b%36).toString(36)).join('').toUpperCase();
  return 'AMD-' + y + '-' + rnd;
}
function blank(){
  return {v:2, ref:makeRef(), created:new Date().toISOString(), modified:new Date().toISOString(),
    person:{name:'',email:'',phone:'',org:'',designation:'',start:''},
    answers:{}, workflows:{}, pos:0, mode:'core'};
}
function load(){
  let s = null;
  try{ s = JSON.parse(localStorage.getItem(KEY)); }catch(e){}
  if(!s || s.v !== 2 || !s.person || typeof s.answers !== 'object'){
    s = migrateV1() || blank();
    save(s);
  }
  // questionnaire version tracking
  s.bankVersion = window.BANK_VERSION || 2;
  return s;
}
function migrateV1(){
  try{
    const old = JSON.parse(localStorage.getItem(KEY_V1));
    if(!old || !old.person || !old.answers) return null;
    const s = blank();
    s.person.name = old.person.name || '';
    s.person.email = old.person.email || '';
    s.person.phone = old.person.phone || '';
    s.person.org = old.person.company || '';
    s.migratedFrom = 1;
    // all v1 question IDs (Q001-Q422) are preserved in the v2 bank,
    // so answers carry over directly; unknown IDs are retained untouched.
    s.answers = old.answers || {};
    return s;
  }catch(e){ return null; }
}
function save(s){
  s.modified = new Date().toISOString();
  try{ localStorage.setItem(KEY, JSON.stringify(s)); return true; }
  catch(e){ return false; }
}
// backup validation (blueprint s.19)
function validateBackup(x){
  if(!x || typeof x !== 'object') return 'Not a valid backup file.';
  if(x.v !== 2) return 'Unsupported backup version.';
  if(!x.person || typeof x.person !== 'object') return 'Backup has no respondent profile.';
  if(!x.answers || typeof x.answers !== 'object' || Array.isArray(x.answers)) return 'Backup has no answers.';
  for(const [id,a] of Object.entries(x.answers)){
    if(!Array.isArray(a.value) || typeof a.note !== 'string') return 'Corrupt answer for ' + id + '.';
  }
  if(x.workflows && typeof x.workflows !== 'object') return 'Corrupt workflow decisions.';
  return null;
}
window.STORE = {
  KEY, KEY_V1, load, save, blank, validateBackup,
  exportJSON(s){ return JSON.stringify({v:s.v, ref:s.ref, created:s.created, modified:s.modified,
    person:s.person, answers:s.answers, workflows:s.workflows, mode:s.mode, bankVersion:s.bankVersion}, null, 2); }
};
})();
