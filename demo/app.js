/* SparesHub app — router, actions, init. Depends on data.js, core.js, views.js */
"use strict";

/* ---------- router ---------- */
const VIEWS = { home:vHome, search:vSearch, product:vProduct, garage:vGarage, cart:vCart,
                checkout:vCheckout, orders:vOrders, order:vOrder, rfq:vRfq, seller:vSeller, admin:vAdmin };

let _slaTimer = null;
function parseHash(){
  const h = location.hash.replace(/^#\/?/, "");
  const [pathStr, qStr] = h.split("?");
  const seg = pathStr.split("/").filter(Boolean);
  return { view: (seg[0] || "home"), arg: seg[1] || null, anchor: (pathStr.match(/#(\w+)$/)||[])[1] || null, prm: new URLSearchParams(qStr||"") };
}
function render(){
  if(_slaTimer){ clearInterval(_slaTimer); _slaTimer = null; }
  const { view, arg, anchor, prm } = parseHash();
  const fn = VIEWS[view] || vHome;
  $("#view").innerHTML = fn(arg, prm);
  document.title = ({home:"SparesHub — Car Spare Parts Marketplace | Pune, India", search:"Catalogue — SparesHub", garage:"My Garage — SparesHub", cart:"Cart — SparesHub", checkout:"Checkout — SparesHub", orders:"Your orders — SparesHub", rfq:"Request a part — SparesHub", seller:"Seller portal — SparesHub", admin:"Admin console — SparesHub"})[view] || "SparesHub";
  if(anchor){ const el = document.getElementById(anchor); if(el){ el.scrollIntoView({behavior:"smooth"}); return; } }
  window.scrollTo({top:0});
  if(view==="seller") startSla();
  updateChrome();
  localize(document.body);   /* after updateChrome so role label & nav also localize */
  enhance();
}
function startSla(){
  const tick = () => $$(".sla[data-sla]").forEach(el => {
    let m = parseInt(el.dataset.sla,10); if(isNaN(m)) return;
    const end = Date.now() + m*60000;
    const upd = () => { const left = Math.max(0, Math.round((end-Date.now())/60000));
      el.textContent = locStr(left<=0 ? "SLA at risk" : `Accept within ${Math.floor(left/60)}h ${String(left%60).padStart(2,"0")}m`);
      el.classList.toggle("ok", false); };
    upd(); _slaTimer = setInterval(upd, 30000);
  });
  tick();
}

/* ---------- chrome (header state) ---------- */
function updateChrome(){
  const n = (S.cart||[]).reduce((a,c)=>a+c.qty,0);
  const cc = $("#cartCount");
  if(cc){ cc.hidden = n===0; cc.textContent = n; if(n>0){ cc.classList.remove("bump"); void cc.offsetWidth; cc.classList.add("bump"); } }
  document.documentElement.lang = S.lang==="hi"?"hi":S.lang==="mr"?"mr":"en";
  const set=(id,txt)=>{ const el=$(id); if(el) el.textContent=txt; };
  set("#navGarageLbl", t("nav_garage")); set("#navOrdersLbl", t("nav_orders")); set("#navCartLbl", t("nav_cart"));
  set("#roleLbl", ({buyer:"Buyer view",garage:"Garage view",seller:"Seller portal",admin:"Admin console"})[S.role]||"Buyer view");
  $$("#langSwitch button").forEach(b => b.classList.toggle("on", b.dataset.lang===S.lang));
  const rb = $("#roleBtn"); if(rb) rb.setAttribute("aria-expanded","false");
  const rm = $("#roleMenu"); if(rm) rm.hidden = true;
}

/* ---------- actions ---------- */
const ACTIONS = {
  /* search */
  "search": () => { const q = $("#q").value.trim(); goSearch({q}); },
  "hero-search": () => { const q = $("#heroQ") ? $("#heroQ").value.trim() : ""; goSearch({q}); },
  "fit-off": () => { const p = parseHash().prm; p.delete("fit"); p.delete("veh"); location.hash = "#/search?" + p.toString(); },
  "rail-prev": el => { const r = el.parentElement.querySelector(".hscroll"); if(r) r.scrollBy({left:-Math.max(360, r.clientWidth*.7), behavior:"smooth"}); },
  "rail-next": el => { const r = el.parentElement.querySelector(".hscroll"); if(r) r.scrollBy({left:Math.max(360, r.clientWidth*.7), behavior:"smooth"}); },

  /* product */
  "add-cart": el => {
    const pid = el.dataset.pid, sid = el.dataset.seller;
    const line = (S.cart||[]).find(c => c.pid===pid && c.seller===sid);
    if(line) line.qty += 1; else (S.cart = S.cart||[]).push({pid, seller:sid, qty:1});
    save(); updateChrome();
    const p = part(pid);
    toast(`Added: ${p.name} — ${seller(sid).name}`);
  },
  "stage": el => {
    const st = el.dataset.stage; const p = part(parseHash().arg);
    const stages = { photo: p?partPhoto(p):"", fit: carArt("pd-car"), box: `<svg viewBox="0 0 120 90" style="width:60%"><rect x="24" y="30" width="72" height="44" rx="5" fill="#fff" stroke="#33506E" stroke-width="2.5"/><path d="M24 44h72M60 30v14" stroke="#33506E" stroke-width="1.8"/><rect x="32" y="36" width="26" height="4" rx="2" fill="#E8590C" opacity=".7"/><path d="M24 30c8-8 64-8 72 0" fill="none" stroke="#33506E" stroke-width="2.2"/></svg>` };
    const stage = $("#stage"); if(stage){ stage.innerHTML = stages[st] || stages.photo; stage.classList.toggle("pad", st!=="photo"); }
    $$(".pd-thumbs button").forEach(b => b.classList.toggle("on", b===el));
  },

  /* garage */
  "veh-add": () => { S._addVeh = !S._addVeh; save(); render(); },
  "veh-save": () => {
    const mk=$("#vMake").value.trim(), md=$("#vModel").value.trim(), yr=parseInt($("#vYear").value,10);
    if(!mk || !md || !yr){ toast("Please fill make, model and year", true); return; }
    const id = "u" + Date.now();
    (S.garageVeh = S.garageVeh||[]).push({id, make:mk, model:md, year:yr, fuel:$("#vFuel").value, variant:$("#vVar").value.trim()||"—", plate:$("#vPlate").value.trim()});
    S.activeVeh = id; S._addVeh = false; save(); render();
    toast(`${mk} ${md} ${yr} added and set active`);
  },
  "veh-active": el => { S.activeVeh = el.dataset.id; save(); render(); toast(`Active vehicle: ${vehName(veh(S.activeVeh))}`); },
  "veh-rm": el => {
    const id = el.dataset.id;
    S.garageVeh = (S.garageVeh||[]).filter(v=>v.id!==id);
    S.saved = (S.saved||[]).filter(v=>v!==id);
    if(S.activeVeh===id) S.activeVeh = (S.saved[0] && S.saved[0]) || (S.garageVeh[0]||{}).id || null;
    save(); render(); toast("Vehicle removed from garage");
  },

  /* cart */
  "qty+": el => { const c=S.cart[+el.dataset.i]; if(c){ c.qty++; save(); updateChrome(); render(); } },
  "qty-": el => { const c=S.cart[+el.dataset.i]; if(c){ c.qty--; if(c.qty<=0) S.cart.splice(+el.dataset.i,1); save(); updateChrome(); render(); } },
  "rm": el => { S.cart.splice(+el.dataset.i,1); save(); updateChrome(); render(); toast("Removed from cart"); },
  "go-checkout": () => { S.checkout = null; save(); location.hash = "#/checkout"; },

  /* checkout */
  "otp-send": () => {
    const ph = $("#coPhone").value.replace(/\D/g,"");
    if(ph.length!==10){ toast("Enter a 10-digit mobile number", true); return; }
    S.checkout.phone = ph; S.checkout.otp = ""; save(); render();
    toast("Demo OTP sent: 4 8 2 1");
  },
  "otp-auto": () => { const d="4821"; $$(".otpC").forEach((b,i)=>b.value=d[i]); },
  "otp-verify": () => {
    const code = $$(".otpC").map(b=>b.value).join("");
    if(code==="4821"){ S.checkout.otpOk = true; S.checkout.step = 2; save(); render(); window.scrollTo({top:0}); toast("Mobile verified"); }
    else toast("Demo hint: the OTP is 4821", true);
  },
  "co-next": el => {
    const c = S.checkout; const st = +el.dataset.step;
    if(st===2){ c.addr.name = $("#adName").value.trim()||c.addr.name; c.addr.line = $("#adLine").value.trim()||c.addr.line; c.addr.pin = $("#adPin").value.trim()||c.addr.pin; }
    c.step = st+1; save(); render(); window.scrollTo({top:0});
  },
  "co-back": () => { S.checkout.step--; save(); render(); window.scrollTo({top:0}); },
  "place-order": () => {
    const c = S.checkout;
    const { items, freight, whsl, total } = cartTotals();
    const id = "SH-" + (24300 + (S.orders||[]).length + 1);
    const d = new Date();
    const o = { id, date: d.toLocaleDateString("en-IN",{day:"2-digit",month:"short",year:"numeric"}), placed:Date.now(),
      address:{...c.addr, phone:"+91 "+c.phone.replace(/(\d{2})\d{5}(\d{3})/,"$1•••••$2")},
      pay:c.pay, totals:{items:items+whsl, freight, total},
      items:(S.cart||[]).map(x => { const p=part(x.pid), o2=p?p.offers.find(os=>os.seller===x.seller):{};
        return {partId:x.pid, seller:x.seller, qty:x.qty, price:o2.price||0, statusIdx:0}; }) };
    S.orders = [o, ...(S.orders||[])];
    S.cart = []; S.checkout = null; save(); updateChrome();
    location.hash = "#/order/" + id + "?new=1";
    _confetti();
    toast("Order placed — " + id);
  },

  /* orders */
  "sim-next": el => {
    const o = (S.orders||[]).find(x=>x.id===el.dataset.id); if(!o) return;
    o.items.forEach(it => { if((it.statusIdx||0)<6) it.statusIdx++; });
    save(); render(); toast("Status advanced — buyer SMS / WhatsApp queued (demo)");
  },
  "invoice": el => { toast("Demo: GST invoice PDF is generated in the production build"); },

  /* rfq */
  "rq-photo": () => toast("Demo: photo upload is mocked — no file stored"),
  "rq-send": () => {
    const ph = ($("#rqPhone").value||"").replace(/\D/g,"");
    if(ph.length!==10){ toast("Enter a 10-digit mobile number", true); return; }
    if(!$("#rqDesc").value.trim()){ toast("Please describe the part you need", true); return; }
    S._rfqDone = "SH-RFQ-" + (1040 + Math.floor(Math.random()*40)); save(); render();
  },

  /* seller */
  "sl-accept": el => { S.accepted = [...(S.accepted||[]), el.dataset.id]; save(); render(); toast("Order accepted — buyer notified, dispatch SLA started"); },
  "sl-reject": el => { S.accepted = [...(S.accepted||[]), el.dataset.id]; save(); render(); toast("Order rejected — line auto-cancelled, refund initiated"); },
  "stmt": () => toast("Demo: settlement statement opens in production build"),

  /* admin */
  "adm-approve": el => { S.adminDone = [...(S.adminDone||[]), el.dataset.id]; save(); render(); toast("Seller approved — onboarding invite sent"); },
  "adm-reject": el => { S.adminDone = [...(S.adminDone||[]), el.dataset.id]; save(); render(); toast("Escalated to compliance review"); },
  "toast": el => toast(el.dataset.msg || "Demo action"),

  /* global */
  "role-menu": () => { const rm=$("#roleMenu"); rm.hidden=!rm.hidden; $("#roleBtn").setAttribute("aria-expanded", String(!rm.hidden)); },
  "set-role": el => {
    const r = el.dataset.role; S.role = r; save();
    const target = r==="seller" ? "#/seller" : r==="admin" ? "#/admin" : "#/home";
    const rm = $("#roleMenu"); if(rm){ rm.hidden = true; $("#roleBtn").setAttribute("aria-expanded","false"); }
    if(location.hash === target) render(); else location.hash = target;
    toast(({buyer:"Buyer view",garage:"Garage / B2B view — wholesale slabs ON",seller:"Seller portal view",admin:"Admin console view"})[r]);
  },
  "role-garage": () => { S.role="garage"; save(); if(parseHash().view==="product" || location.hash==="#/home"){ render(); } else location.hash="#/home"; toast("Garage / B2B view — wholesale slabs ON"); },
  "role-seller": () => { S.role="seller"; save(); if(location.hash==="#/seller"){ render(); } else location.hash="#/seller"; },
  "set-lang": el => { S.lang = el.dataset.lang; save(); render(); },
  "ribbon-off": () => { const r=$("#demoRibbon"); if(r) r.remove(); }
};

function goSearch(extra){
  const p = Object.assign({}, extra||{});
  location.hash = "#/search" + (Object.keys(p).length ? "?" + new URLSearchParams(p).toString() : "");
}

/* ---------- global listeners ---------- */
document.addEventListener("click", e => {
  const el = e.target.closest("[data-action]");
  if(!el) return;
  const fn = ACTIONS[el.dataset.action];
  if(fn){ e.preventDefault(); fn(el, e); }
  if(!el.closest("#roleMenu") && el.dataset.action!=="role-menu"){
    const rm = $("#roleMenu"); if(rm && !rm.hidden){ rm.hidden = true; $("#roleBtn").setAttribute("aria-expanded","false"); }
  }
});
document.addEventListener("keydown", e => {
  if(e.key==="Enter"){
    if(e.target.id==="q"){ ACTIONS.search(); }
    if(e.target.id==="heroQ"){ ACTIONS["hero-search"](); }
  }
});
document.addEventListener("input", e => {
  if(e.target.classList.contains("otpC")){
    const boxes = $$(".otpC"); const i = boxes.indexOf(e.target);
    e.target.value = e.target.value.replace(/\D/g,"").slice(0,1);
    if(e.target.value && i<3) boxes[i+1].focus();
  }
  if(e.target.name==="pay" && S.checkout){ S.checkout.pay = e.target.value; save(); render(); }
  if(e.target.id==="sortSel"){ const p = parseHash().prm; p.set("sort", e.target.value); location.hash = "#/search?" + p.toString(); }
  if(e.target.id==="fFit"){ const p = parseHash().prm; if(e.target.checked) p.set("fit","1"); else p.delete("fit"); location.hash = "#/search?" + p.toString(); }
  if(e.target.classList.contains("fCat")){ rebuildFilterHash("cat", ".fCat"); }
  if(e.target.classList.contains("fBrand")){ rebuildFilterHash("brand", ".fBrand"); }
  if(e.target.name==="fCond"){ const p = parseHash().prm; if(e.target.value) p.set("cond", e.target.value); else p.delete("cond"); location.hash = "#/search?" + p.toString(); }
});
function rebuildFilterHash(key, sel){
  const p = parseHash().prm; p.delete(key);
  $$(sel).filter(b=>b.checked).forEach(b => p.append(key, b.value));
  const cur = parseHash().prm.get("q"); if(cur) p.set("q", cur);
  location.hash = "#/search?" + p.toString();
}
document.addEventListener("click", e => {  /* close role menu on outside click */
  if(!e.target.closest("#roleSwitch")){ const rm=$("#roleMenu"); if(rm && !rm.hidden){ rm.hidden=true; $("#roleBtn").setAttribute("aria-expanded","false"); } }
});

/* ---------- init ---------- */
S = load();
window.addEventListener("hashchange", render);

/* splash: once per session, skippable, respects reduced motion */
(() => {
  const sp = $("#splash"); if(!sp) return;
  let seen = false; try{ seen = sessionStorage.getItem("sh-splash") === "1"; }catch(e){}
  if(seen){ sp.remove(); return; }
  try{ sessionStorage.setItem("sh-splash", "1"); }catch(e){}
  const kill = () => { sp.remove(); };
  if(matchMedia("(prefers-reduced-motion: reduce)").matches){ kill(); return; }
  addEventListener("pointerdown", kill, { once: true, passive: true });
  requestAnimationFrame(() => sp.classList.add("out"));
  setTimeout(kill, 1400);
})();

/* header shadow on scroll */
addEventListener("scroll", () => { const tb = $("#topbar"); if(tb) tb.classList.toggle("scrolled", scrollY > 8); }, { passive: true });

if(!location.hash) location.hash = "#/home";
render();
