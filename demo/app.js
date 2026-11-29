/* SparesHub app — router, actions, init. Depends on data.js, core.js, views.js */
"use strict";

/* ---------- router ---------- */
const VIEWS = { home:vHome, search:vSearch, product:vProduct, garage:vGarage, cart:vCart,
                checkout:vCheckout, orders:vOrders, order:vOrder, rfq:vRfq, seller:vSeller, admin:vAdmin,
                wishlist:vWishlist, compare:vCompare };

let _slaTimer = null, _dealTimer = null, _chatTimers = [];
function parseHash(){
  const h = location.hash.replace(/^#\/?/, "");
  const [pathStr, qStr] = h.split("?");
  const seg = pathStr.split("/").filter(Boolean);
  return { view: (seg[0] || "home"), arg: seg[1] || null, anchor: (pathStr.match(/#(\w+)$/)||[])[1] || null, prm: new URLSearchParams(qStr||"") };
}
function render(){
  if(_slaTimer){ clearInterval(_slaTimer); _slaTimer = null; }
  if(_dealTimer){ clearInterval(_dealTimer); _dealTimer = null; }
  const { view, arg, anchor, prm } = parseHash();
  const fn = VIEWS[view] || vHome;
  /* track recently viewed (product pages) */
  if(view === "product" && arg){
    S.recent = [arg, ...(S.recent||[]).filter(id => id !== arg)].slice(0, 8);
    save();
  }
  $("#view").innerHTML = fn(arg, prm);
  document.title = ({home:"SparesHub — Car Spare Parts Marketplace | Pune, India", search:"Catalogue — SparesHub", garage:"My Garage — SparesHub", cart:"Cart — SparesHub", checkout:"Checkout — SparesHub", orders:"Your orders — SparesHub", rfq:"Request a part — SparesHub", seller:"Seller portal — SparesHub", admin:"Admin console — SparesHub", wishlist:"Wishlist — SparesHub", compare:"Compare — SparesHub"})[view] || "SparesHub";
  if(anchor){ const el = document.getElementById(anchor); if(el){ el.scrollIntoView({behavior:"smooth"}); return; } }
  window.scrollTo({top:0});
  if(view === "seller") startSla();
  startDealTimer();
  updateChrome();
  localize(document.body);   /* after updateChrome so role label & nav also localize */
  enhance();
}
function startDealTimer(){
  const el = $("#dealTimer"); if(!el) return;
  const cells = el.querySelectorAll("b");
  const tick = () => {
    const now = new Date();
    const mid = new Date(now); mid.setHours(24,0,0,0);
    let s = Math.max(0, Math.floor((mid - now)/1000));
    const h = Math.floor(s/3600); s -= h*3600;
    const m = Math.floor(s/60); s -= m*60;
    if(cells[0]) cells[0].textContent = String(h).padStart(2,"0");
    if(cells[1]) cells[1].textContent = String(m).padStart(2,"0");
    if(cells[2]) cells[2].textContent = String(s).padStart(2,"0");
  };
  tick(); _dealTimer = setInterval(tick, 1000);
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
  const wc = $("#wishCount");
  if(wc){ const n = (S.wishlist||[]).length; wc.hidden = n===0; wc.textContent = n; }
  const tray = $("#cmpTray");
  if(tray){
    const vw = parseHash().view;
    const onComparePage = !(["home","search","product","wishlist"].includes(vw));
    const items = (S.compare||[]).map(part).filter(Boolean);
    tray.hidden = !items.length || onComparePage;
    document.body.classList.toggle("has-cmp", !tray.hidden);
    tray.innerHTML = items.length ? `
      <div class="ct-in">
        <span class="ct-lbl">${ic("scale","ic-14")} ${locStr("Compare")} (${items.length}/3)</span>
        ${items.map(p=>`<button class="ct-chip" data-action="cmp" data-pid="${p.id}" title="Remove">${esc(p.name.slice(0,26))}${p.name.length>26?"…":""} ${ic("x","ic-12")}</button>`).join("")}
        <a class="btn btn-acc btn-sm" href="#/compare">${ic("scale","ic-14")} Compare now</a>
      </div>` : "";
  } else { document.body.classList.remove("has-cmp"); }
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
    _flyToCart(el);
    toast(`Added: ${p.name} — ${seller(sid).name}`);
  },
  "bundle-add": el => {
    el.dataset.pids.split(",").forEach(pid => {
      const p = part(pid); if(!p) return;
      const best = [...p.offers].sort((a,b) => (b.stock>0)-(a.stock>0) || (a.price+a.eta)-(b.price+b.eta))[0];
      const line = (S.cart||[]).find(c => c.pid===pid && c.seller===best.seller);
      if(line) line.qty += 1; else (S.cart = S.cart||[]).push({pid, seller:best.seller, qty:1});
    });
    save(); updateChrome(); _flyToCart(el);
    toast("Bundle added — all 3 items");
  },
  "wish": el => {
    const pid = el.dataset.pid;
    S.wishlist = S.wishlist||[];
    const on = S.wishlist.includes(pid);
    S.wishlist = on ? S.wishlist.filter(x => x !== pid) : [...S.wishlist, pid];
    save();
    /* in-place UI update (no re-render → keeps scroll) */
    $$(`[data-action="wish"][data-pid="${pid}"]`).forEach(b => {
      const heart = b.classList.contains("p-heart");
      b.classList.toggle("on", !on);
      if(heart) b.innerHTML = ic(!on ? "heartOn" : "heart", "ic-16");
      else b.innerHTML = ic(!on ? "heartOn" : "heart", "ic-14") + " " + (!on ? "Saved" : "Wishlist");
      b.classList.toggle("wish-on", !on);
    });
    const wc = $("#wishCount"); if(wc){ const n = S.wishlist.length; wc.hidden = n===0; wc.textContent = n; }
    toast(on ? "Removed from wishlist" : "Saved to wishlist");
  },
  "wish-all-cart": () => {
    (S.wishlist||[]).forEach(pid => {
      const p = part(pid); if(!p) return;
      const best = [...p.offers].sort((a,b) => (b.stock>0)-(a.stock>0) || (a.price+a.eta)-(b.price+b.eta))[0];
      const line = S.cart.find(c => c.pid===pid && c.seller===best.seller);
      if(line) line.qty += 1; else S.cart.push({pid, seller:best.seller, qty:1});
    });
    save(); updateChrome();
    toast("Wishlist items added to cart");
    location.hash = "#/cart";
  },
  "cmp": el => {
    const pid = el.dataset.pid;
    S.compare = S.compare||[];
    if(S.compare.includes(pid)){ S.compare = S.compare.filter(x => x !== pid); }
    else {
      if(S.compare.length >= 3){ toast("Compare holds up to 3 parts — remove one first", true); return; }
      S.compare = [...S.compare, pid];
    }
    save();
    $$(`[data-action="cmp"][data-pid="${pid}"]`).forEach(b => b.classList.toggle("on", S.compare.includes(pid)));
    updateChrome();
    toast(S.compare.includes(pid) ? "Added to compare" : "Removed from compare");
  },
  "cmp-clear": () => { S.compare = []; save(); render(); toast("Compare cleared"); },
  "write-review": () => toast("Demo: review editor opens in the production build"),
  "rv-help": el => { el.disabled = true; el.innerHTML = ic("check","ic-12") + " Marked helpful"; toast("Thanks for the feedback"); },
  "stage": el => {
    const st = el.dataset.stage; const p = part(parseHash().arg);
    const stages = { photo: p?partPhoto(p):"", fit: carArt("pd-car"), box: `<svg viewBox="0 0 120 90" style="width:60%"><rect x="24" y="30" width="72" height="44" rx="5" fill="#fff" stroke="#33506E" stroke-width="2.5"/><path d="M24 44h72M60 30v14" stroke="#33506E" stroke-width="1.8"/><rect x="32" y="36" width="26" height="4" rx="2" fill="#E8590C" opacity=".7"/><path d="M24 30c8-8 64-8 72 0" fill="none" stroke="#33506E" stroke-width="2.2"/></svg>` };
    const stage = $("#stage"); if(stage){ stage.innerHTML = stages[st] || stages.photo; stage.classList.toggle("pad", st!=="photo"); }
    $$(".pd-thumbs button").forEach(b => b.classList.toggle("on", b===el));
  },

  /* garage */
  "veh-add": () => { S._addVeh = !S._addVeh; save(); render(); },
  "veh-save": () => {
    const mk = $("#vMake") ? $("#vMake").value : "", md = $("#vModel") ? $("#vModel").value : "";
    const yr = parseInt($("#vYear") ? $("#vYear").value : "", 10);
    if(!mk || !md || !yr){ toast("Select make, model and year", true); return; }
    const id = "u" + Date.now();
    const fuel = $("#vFuel") ? $("#vFuel").value : "Petrol";
    const rec = { id, make:mk, model:md, year:yr, fuel, variant:$("#vVar").value || "—", plate:$("#vPlate").value.trim() };
    (S.garageVeh = S.garageVeh||[]).push(rec);
    S.activeVeh = id; S._addVeh = false; save();
    toast(`${mk} ${md} ${yr} added — set active`);
    const fitted = DEMO.parts.filter(p => fitsVeh(p, rec).fit).length;
    render();
    setTimeout(() => toast(`${fitted} of ${DEMO.parts.length} catalogue parts fit this car`), 500);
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

  /* cart coupons */
  "coupon-apply": () => {
    const val = ($("#couponIn") ? $("#couponIn").value : "").trim().toUpperCase();
    if(!val){ toast("Enter a coupon code", true); return; }
    const r = couponCalc(val, cartTotals());
    if(!r.ok){ toast(r.msg, true); return; }
    S.coupon = val; save(); render(); toast(`Coupon ${val} applied — ${r.off || r.shipOff ? "you saved " + inr(r.off + r.shipOff) : ""}`);
  },
  "coupon-hint": el => {
    const val = el.dataset.code;
    const r = couponCalc(val, cartTotals());
    if(!r.ok){ toast(r.msg, true); return; }
    S.coupon = val; save(); render(); toast(`Coupon ${val} applied — you saved ${inr(r.off + r.shipOff)}`);
  },
  "coupon-rm": () => { S.coupon = null; save(); render(); toast("Coupon removed"); },

  /* search chips */
  "chip-off": el => {
    const k = el.dataset.k; const p = parseHash().prm;
    const [key, val] = k.includes(":") ? k.split(":") : [k, ""];
    if(key === "cat" || key === "brand"){
      const all = p.getAll(key).filter(x => x !== val);
      p.delete(key); all.forEach(x => p.append(key, x));
    } else p.delete(key);
    location.hash = "#/search" + (p.toString() ? "?" + p.toString() : "");
  },

  /* orders */
  "reorder": el => {
    const o = (S.orders||[]).find(x => x.id === el.dataset.id); if(!o) return;
    o.items.forEach(it => {
      const p = part(it.partId); if(!p) return;
      const best = p.offers.find(x => x.seller === it.seller) || p.offers[0];
      const line = S.cart.find(c => c.pid === p.id && c.seller === best.seller);
      if(line) line.qty += it.qty; else S.cart.push({pid:p.id, seller:best.seller, qty:it.qty});
    });
    save(); updateChrome(); _flyToCart(el);
    toast("Previous order added to cart");
    location.hash = "#/cart";
  },

  /* chat widget */
  "chat-toggle": () => {
    const p = $("#chatPanel"); if(!p) return;
    p.hidden = !p.hidden;
    document.body.classList.toggle("chat-open", !p.hidden);
    $("#chatFab").classList.toggle("open", !p.hidden);
    if(!p.hidden){
      if(!p.dataset.greeted){ p.dataset.greeted = "1"; _chatPush("bot", "Hi! I'm the SparesHub assistant. Ask me about fitment, orders, coupons or returns.", 350); }
      const inp = $("#chatIn"); if(inp) setTimeout(() => inp.focus(), 150);
    }
  },
  "chat-quick": el => { _chatSend(el.dataset.q); },
  "chat-send": () => {
    const inp = $("#chatIn"); const txt = inp ? inp.value.trim() : "";
    if(!txt) return; inp.value = ""; _chatSend(txt);
  },

  /* misc */
  "go-top": () => window.scrollTo({top:0, behavior:"smooth"}),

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
  if(e.target.name==="fPrice"){ const p = parseHash().prm; if(e.target.value) p.set("price", e.target.value); else p.delete("price"); location.hash = "#/search?" + p.toString(); }
  if(e.target.name==="fRate"){ const p = parseHash().prm; if(e.target.value) p.set("rating", e.target.value); else p.delete("rating"); location.hash = "#/search?" + p.toString(); }
  if(e.target.id==="fStock"){ const p = parseHash().prm; if(e.target.checked) p.set("stock","1"); else p.delete("stock"); location.hash = "#/search?" + p.toString(); }
  if(e.target.id==="fOff"){ const p = parseHash().prm; if(e.target.checked) p.set("off","1"); else p.delete("off"); location.hash = "#/search?" + p.toString(); }
  /* ---- cascading Add-Vehicle selects ---- */
  if(e.target.id==="vMake") vehCascade("model");
  if(e.target.id==="vModel") vehCascade("year");
  if(e.target.id==="vYear") vehCascade("fuel");
  if(e.target.id==="vFuel") vehCascade("var");
});
document.addEventListener("keydown", e => {
  if(e.key==="Enter" && e.target.id==="chatIn") ACTIONS["chat-send"]();
});

/* cascading dropdowns for Add Vehicle (make → model → year → fuel → variant) */
function vehCascade(stage){
  const mk = $("#vMake") ? $("#vMake").value : "";
  const models = mk ? DEMO.carDB[mk] || [] : [];
  const setOpts = (sel, opts, ph) => {
    if(!sel) return; sel.innerHTML = `<option value="">${ph}</option>` + opts.map(o => `<option>${esc(o)}</option>`).join("");
    sel.disabled = opts.length === 0;
  };
  if(stage === "model"){
    setOpts($("#vModel"), models.map(m => m.m), "Select model…");
    setOpts($("#vYear"), [], "Select model first…");
    setOpts($("#vFuel"), [], "Select year first…");
    setOpts($("#vVar"), [], "Select fuel first…");
  }
  if(stage === "year"){
    const md = $("#vModel") ? $("#vModel").value : "";
    const rec = models.find(m => m.m === md);
    if(rec){
      const ys = []; for(let y = rec.y[1]; y >= rec.y[0]; y--) ys.push(String(y));
      setOpts($("#vYear"), ys, "Select year…");
    } else setOpts($("#vYear"), [], "Select model first…");
    setOpts($("#vFuel"), [], "Select year first…");
    setOpts($("#vVar"), [], "Select fuel first…");
  }
  if(stage === "fuel"){
    const md = $("#vModel") ? $("#vModel").value : "";
    const rec = models.find(m => m.m === md);
    if(rec){ setOpts($("#vFuel"), rec.f, "Select fuel…"); }
    setOpts($("#vVar"), [], "Select fuel first…");
  }
  if(stage === "var"){
    const md = $("#vModel") ? $("#vModel").value : "";
    const rec = models.find(m => m.m === md);
    if(rec){ setOpts($("#vVar"), rec.v, "Select variant (optional)…"); }
  }
  vehPreviewUpd();
}
function vehPreviewUpd(){
  const pv = $("#vehPreview"); if(!pv) return;
  const mk = $("#vMake").value, md = $("#vModel").value, yr = $("#vYear").value, fl = $("#vFuel").value, vr = $("#vVar").value;
  if(!(mk && md && yr && fl)){ pv.hidden = true; pv.innerHTML = ""; return; }
  pv.hidden = false;
  pv.innerHTML = `${ic("garage","ic-16")} <b>${esc(mk + " " + md + " " + yr)}</b> · ${esc(fl)}${vr?" · "+esc(vr):""} — ${esc(locStr("fitment will be checked against this variant"))}`;
}

/* ---------- chat bot ---------- */
function _chatPush(who, txt, delay){
  txt = locStr(txt);
  const body = $("#chatBody"); if(!body) return;
  const add = () => {
    const typing = $("#chatTyping"); if(typing) typing.remove();
    const el = document.createElement("div");
    el.className = "ch-msg " + who;
    el.innerHTML = `${who==="bot"?ic("spark","ic-14"):ic("user","ic-14")}<span>${esc(txt)}</span>`;
    body.appendChild(el); body.scrollTop = body.scrollHeight;
  };
  if(delay){
    const ty = document.createElement("div");
    ty.className = "ch-msg bot typing"; ty.id = "chatTyping";
    ty.innerHTML = ic("spark","ic-14") + "<span><i></i><i></i><i></i></span>";
    body.appendChild(ty); body.scrollTop = body.scrollHeight;
    _chatTimers.push(setTimeout(add, delay));
  } else add();
}
function _chatBotReply(q){
  const s = q.toLowerCase();
  if(/track|order|deliver|shipment|awb/.test(s)) return "You can track every package on the Orders page — each seller shipment has its own timeline and AWB. Demo tip: open an order and press 'Simulate next status'.";
  if(/fit|fitment|compat|match|suitable/.test(s)) return "Save your car in My Garage first — we match parts to your exact year, fuel and variant. If our fitment data is ever wrong, pickup is free and you get a full refund.";
  if(/coupon|discount|offer|promo|code/.test(s)) return "Try WELCOME10 (10% off up to ₹300 above ₹999), SPARE200 (₹200 off above ₹1,499) or FREESHIP (free freight above ₹499). Apply them in the cart.";
  if(/refund|return|cancel|money back/.test(s)) return "Uninstalled parts in original packaging: 7-day returns. Wrong-fit caused by our fitment data: always free pickup + full refund, marketplace-coordinated.";
  if(/seller|sell|list|payout|gst invoice/.test(s)) return "Sellers get KYC onboarding, daily stock sync and T+3 settlements — open the Seller portal from the role switch in the header. Garage accounts get B2B GST invoicing with input credit.";
  if(/price|cheap|cost|mrp/.test(s)) return "Every listing shows the total landed price (item + freight). Sort the catalogue by 'Price: low to high' and compare up to 3 parts side by side.";
  if(/hi|hello|hey|namaste|hey/.test(s)) return "Hello! Ask me about fitment, tracking an order, coupons or returns — or type 'human' and I'll loop in the team.";
  if(/human|agent|call|phone|support/.test(s)) return "Our Pune team is available 9am–7pm IST on support@spareshub.in. In this demo, the FAQ section at the bottom of the home page answers the common questions.";
  return "I can help with fitment checks, order tracking, coupons, returns and seller onboarding. Try asking 'Will this fit my Swift?' or 'Track my order'.";
}
function _chatSend(txt){
  _chatPush("me", txt, 0);
  _chatPush("bot", _chatBotReply(txt), 650 + Math.random()*450);
}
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
