"use strict";
const M=FixitOperations,key="fixit-operations-v1",$=id=>document.getElementById(id);
let state=M.initial(),queue="dispatch",storageOK=true;
const esc=v=>String(v).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const money=n=>new Intl.NumberFormat("en-IN",{style:"currency",currency:"INR",maximumFractionDigits:0}).format(n/100);
const showError=message=>{$("error").textContent=message;$("error").hidden=!message;};
function load(){try{const raw=localStorage.getItem(key);if(raw){const parsed=JSON.parse(raw);if(parsed.version!==1||!Object.hasOwn(parsed,"order"))throw Error("Invalid saved sample");state=parsed;}}catch(e){storageOK=false;showError("Browser storage unavailable or invalid; reset to start a new sample.");}}
load();
const params=new URLSearchParams(location.search);if(M.roles.includes(params.get("role")))$("role").value=params.get("role");
const labels={dispatch:"Awaiting dispatch",overdue:"Overdue dispatch (>24h)",returns:"Returns awaiting action",payout:"Dealer payouts due"};
const roleNames={buyer:"Buyer","dealer-a":"Dealer A","dealer-b":"Dealer B",finance:"Finance",admin:"Admin"};
function action(name,data={}){try{if(!storageOK)throw Error("Reset the workspace before proceeding");const raw=localStorage.getItem(key);if(raw)state=JSON.parse(raw);const next=M.transition(state,$("role").value,name,data);localStorage.setItem(key,JSON.stringify(next));state=next;showError("");render();}catch(e){showError(e.message);}}
function button(name,label,disabled=false){return '<button type="button" class="primary" data-action="'+name+'" '+(disabled?"disabled":"")+'>'+label+'</button>';}
function render(){
 const role=$("role").value,o=state.order,m=M.metrics(o,Date.now());$("metrics").hidden=role!=="admin";$("case").hidden=role!=="admin";
 $("metrics").innerHTML=Object.entries(labels).map(([k,l])=>'<button data-queue="'+k+'" aria-pressed="'+(queue===k)+'"><b>'+(k==="payout"?money(m[k]):m[k])+'</b>'+l+'</button>').join("");
 if(role==="admin"){
 const cases=!o?[]:queue==="dispatch"||queue==="overdue"?["a","b"].filter(d=>o.paid&&o.ship[d].status==="awaiting"&&(queue!=="overdue"||m.overdue)).map(d=>'<p>'+esc(o.id)+' · Dealer '+d.toUpperCase()+' · Awaiting dispatch <a href="?role=dealer-'+d+'">Open dealer workspace</a></p>'):queue==="returns"&&m.returns?['<p>'+esc(o.id)+' · Mirror return <a href="?role=finance">Open finance</a></p>']:queue==="payout"&&m.payout?['<p>'+esc(o.id)+' · '+money(m.payout)+' <a href="?role=finance">Open finance</a></p>']:[];
 $("case").innerHTML='<h2>'+labels[queue]+'</h2>'+(cases.length?cases.join(""): '<p>No cases in this queue.</p>')+(cases.length?button("review","Record operations review"):"");
 }
 $("orderTitle").textContent=o?o.id:"Sample order";$("state").textContent=!o?"Not placed":o.payout?"Sample settled":o.paid?"Sample paid":"Payment pending";$("state").className="status "+(o?.paid?"ok":"warn");
 let html='<div class="cols"><article class="tile"><h2>Dealer A</h2><p>Sample part · '+money(1000000)+'</p><p>Shipment: '+esc(o?.ship.a.status||"not created")+'</p><small>Tracking: '+esc(o?.ship.a.tracking||"—")+'</small></article><article class="tile"><h2>Dealer B</h2><p>Headlamp · '+money(400000)+'<br>Mirror · '+money(200000)+'</p><p>Shipment: '+esc(o?.ship.b.status||"not created")+'</p><small>Tracking: '+esc(o?.ship.b.tracking||"—")+'</small></article></div>';
 if(!o){html+='<p>Total: <b>'+money(1600000)+'</b></p>'+(role==="buyer"?button("place","Place sample order"):'<p>Switch to Buyer to create the order.</p>');}
 else if(role==="buyer"){html+='<p class="money">Paid: '+money(o.paid?1600000:0)+' · Refunded: '+money(o.refund)+' · Net paid: '+money((o.paid?1600000:0)-o.refund)+'</p><p>Mirror return: '+esc(o.returnStatus)+' · Headlamp: '+(o.ship.b.status==="delivered"?"retained / delivered":esc(o.ship.b.status))+'</p>'+button("return","Request mirror return",o.ship.b.status!=="delivered"||o.returnStatus!=="none"||!!o.payout);}
 else if(role.startsWith("dealer-")){const d=role.slice(-1),sh=o.ship[d];html+='<h2>Dealer '+d.toUpperCase()+' shipment actions</h2><p>Sample net earnings: '+money(M.earnings(o,d))+'</p>'+(sh.status==="awaiting"?'<form id="dispatch"><label>Sample tracking reference<input name="tracking" required minlength="4" maxlength="40" pattern="[A-Za-z0-9-]{4,40}" placeholder="DEMO-'+d.toUpperCase()+'-001"></label><button class="primary" '+(!o.paid?"disabled":"")+'>Record dispatch</button></form>':button("deliver","Mark delivered",sh.status!=="dispatched"));}
 else if(role==="finance"){html+='<h2>Sample financial reconciliation</h2><p>Customer payment: '+money(o.paid?1600000:0)+' · Refund: '+money(o.refund)+'</p><p>Dealer A net: '+money(M.earnings(o,"a"))+' · Dealer B net: '+money(M.earnings(o,"b"))+'</p><p>Recorded payout: '+money(o.payout?o.payout.a+o.payout.b:0)+'</p><form>'+button("pay","Confirm sample payment",o.paid)+button("refund","Confirm sample ₹2,000 refund",o.returnStatus!=="requested")+button("payout","Record sample payout",o.ship.a.status!=="delivered"||o.ship.b.status!=="delivered"||o.returnStatus!=="refunded"||!!o.payout)+'</form>';}
 $("content").innerHTML=html;
 $("timeline").innerHTML=o?o.events.map(e=>'<li><b>'+esc(roleNames[e.role])+':</b> '+esc(e.message)+'<br><small>'+esc(new Date(e.at).toLocaleString("en-IN"))+'</small></li>').join(""):'<li>No order events yet.</li>';
}
document.addEventListener("click",e=>{const q=e.target.closest("[data-queue]");if(q){queue=q.dataset.queue;render();return;}const b=e.target.closest("[data-action]");if(!b)return;e.preventDefault();const a=b.dataset.action;action(a,a==="place"?{id:"FDX-"+crypto.randomUUID().toUpperCase()}:a==="review"?{queue}:{});});
document.addEventListener("submit",e=>{e.preventDefault();if(e.target.id==="dispatch")action("dispatch",{tracking:new FormData(e.target).get("tracking")});});
$("role").addEventListener("change",()=>{const u=new URL(location.href);u.searchParams.set("role",$("role").value);history.replaceState(null,"",u);render();});
$("reset").addEventListener("click",()=>{if(!confirm("Delete this device’s sample order and timeline?"))return;try{localStorage.removeItem(key);state=M.initial();storageOK=true;showError("");render();}catch(e){showError(e.message);}});
window.addEventListener("storage",e=>{if(e.key===key){state=M.initial();load();render();}});
render();
