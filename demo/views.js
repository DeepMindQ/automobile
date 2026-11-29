/* SparesHub views — all screens. Depends on data.js, core.js */
"use strict";

/* ---------- shared partials ---------- */
function card(p){
  const f = fitsActive(p);
  const lo = Math.min(...p.offers.map(o => o.price));
  const d = discount(0, p.mrp, lo);
  const cat = DEMO.categories.find(c => c.id === p.cat);
  const wished = (S.wishlist||[]).includes(p.id);
  const cmp = (S.compare||[]).includes(p.id);
  return `<div class="p-card-w">
  <a class="p-card" href="#/product/${p.id}">
    <div class="p-art">${partPhoto(p)}
      <span class="p-fit badge ${f.cls}">${f.fit ? ic("check") + " " + f.label : ic("eye") + " " + f.label}</span>
      ${d >= 8 ? `<span class="p-off badge b-green">${d}% OFF</span>` : ""}
    </div>
    <div class="p-body">
      <div class="p-brand-line"><span>${esc(p.brand)}</span><span>${esc(p.oem)}</span></div>
      <div class="p-name">${esc(p.name)}</div>
      <div class="p-meta">${stars(p.rating, p.reviews)}<span>·</span><span>${esc(cat ? cat.name : "")}</span></div>
      <div class="p-price-row"><span class="p-price">${inr(lo)}</span><span class="p-mrp">${inr(p.mrp)}</span><span class="p-off2">−${d}%</span></div>
      <div class="p-meta"><span>from</span> <b>${p.offers.length} verified seller${p.offers.length>1?"s":""}</b></div>
    </div>
  </a>
  <button class="p-heart ${wished?"on":""}" data-action="wish" data-pid="${p.id}" aria-label="Add to wishlist" title="Wishlist">${ic(wished?"heartOn":"heart","ic-16")}</button>
  <button class="p-cmp ${cmp?"on":""}" data-action="cmp" data-pid="${p.id}" aria-label="Add to compare" title="Compare">${ic("scale","ic-14")}</button>
  </div>`;
}

/* recently-viewed rail */
function recentRail(){
  const ids = (S.recent||[]).filter(id => id !== (parseHash().arg||""));
  if(!ids.length) return "";
  const items = ids.map(part).filter(Boolean);
  if(!items.length) return "";
  return `<section class="sect" style="padding-top:0"><div class="wrap">
    <div class="sect-head"><div><h2>${ic("clock","ic-20")} Recently viewed</h2><p class="sub">Pick up where you left off</p></div></div>
    <div class="rail"><div class="hscroll">${items.map(card).join("")}</div>
      <button class="rail-btn prev" data-action="rail-prev" aria-label="Scroll left">${ic("chevL","ic-18")}</button>
      <button class="rail-btn next" data-action="rail-next" aria-label="Scroll right">${ic("chevR","ic-18")}</button></div>
  </div></section>`;
}

/* deal of the day section (top discounts + countdown) */
function dealSection(){
  const deals = [...DEMO.parts].map(p => ({p, d:discount(0, p.mrp, Math.min(...p.offers.map(o=>o.price)))}))
    .sort((a,b) => b.d - a.d).slice(0,4);
  if(!deals.length) return "";
  return `<section class="sect deal-sect" style="padding-top:0"><div class="wrap">
    <div class="deal-head">
      <h2>${ic("flame","ic-20")} Deal of the day</h2>
      <div class="deal-timer" id="dealTimer" aria-label="Deal ends in">
        <span class="dt-lbl">Ends in</span>
        <span class="dt-cell"><b>00</b><small>hrs</small></span><span class="dt-sep">:</span>
        <span class="dt-cell"><b>00</b><small>min</small></span><span class="dt-sep">:</span>
        <span class="dt-cell"><b>00</b><small>sec</small></span>
      </div>
    </div>
    <div class="deal-grid">
      ${deals.map(({p,d}) => { const lo = Math.min(...p.offers.map(o=>o.price));
        const seed = [...p.id].reduce((a,c)=>a+c.charCodeAt(0),0);
        const claimed = 34 + (seed % 55);
        return `<a class="deal-card" href="#/product/${p.id}">
        <div class="p-art">${partPhoto(p)}<span class="p-off badge b-green">${d}% OFF</span></div>
        <div class="d-body">
          <div class="p-name" style="font-size:13.5px">${esc(p.name)}</div>
          <div class="p-price-row"><span class="p-price">${inr(lo)}</span><span class="p-mrp">${inr(p.mrp)}</span></div>
          <div class="claim"><i style="width:${claimed}%"></i></div>
          <div class="claim-txt">${claimed}% claimed <span>· ${p.offers[0].stock} left at this price</span></div>
        </div></a>`; }).join("")}
    </div>
  </div></section>`;
}

/* brand marquee band */
function brandMarquee(){
  const brands = ["Maruti Genuine","Bosch","Uno Minda","Denso","SKF","NGK","TRW","Valeo","Gates","Moog","FAG","Mahle","Subros","Amaron","Philips","Brembo","Würth","Gabriel","Autopal","Motul","Shell Spirax","Roots","Saint-Gobain","Corteco"];
  const strip = brands.map(b => `<span class="mq-item">${esc(b)}</span>`).join("");
  return `<div class="marquee" aria-hidden="true"><div class="mq-track"><span>${strip}</span><span>${strip}</span></div></div>`;
}

/* FAQ accordion */
function faqSection(){
  return `<section class="sect" style="padding-top:0" id="faq"><div class="wrap wrap-n">
    <div class="sect-head"><div><h2>Frequently asked questions</h2><p class="sub">Everything about fitment, returns, refurbished parts and GST invoicing</p></div></div>
    <div class="faq-list">
      ${(DEMO.faq||[]).map((f,i) => `<details class="accord faq-item" ${i===0?"open":""}>
        <summary>${esc(f.q)}<svg class="chev ic ic-16" viewBox="0 0 24 24">${ICONS.chevD}</svg></summary>
        <div class="inner"><p style="font-size:13.5px;color:var(--ink-2);line-height:1.7">${esc(f.a)}</p></div>
      </details>`).join("")}
    </div>
  </div></section>`;
}

function blueprintCar(){
  const lbl = (x,y,w,txt) => `<rect x="${x}" y="${y}" width="${w}" height="22" rx="6" fill="rgba(12,33,56,.85)" stroke="rgba(255,106,43,.45)"/><text x="${x+10}" y="${y+15}" class="bp-lbl">${txt}</text>`;
  const dot = (x,y,cls) => `<circle cx="${x}" cy="${y}" r="5" fill="#FF6A2B" class="bp-dot ${cls||""}"/><circle cx="${x}" cy="${y}" r="1.8" fill="#0B1D33"/>`;
  const line = d => `<path d="${d}" fill="none" stroke="rgba(255,106,43,.55)" stroke-width="1.6" stroke-dasharray="4 3"/>`;
  const wheel = cx => `<g class="wheel"><circle cx="${cx}" cy="200" r="36" fill="rgba(255,255,255,.03)" stroke="#AFC2D8" stroke-width="3"/><circle cx="${cx}" cy="200" r="15" fill="none" stroke="#AFC2D8" stroke-width="2"/><circle cx="${cx}" cy="200" r="4" fill="#AFC2D8"/>${[0,72,144,216,288].map(a=>{const r=a*Math.PI/180;return `<line x1="${cx+Math.cos(r)*4}" y1="${200+Math.sin(r)*4}" x2="${cx+Math.cos(r)*14}" y2="${200+Math.sin(r)*14}" stroke="#AFC2D8" stroke-width="1.7"/>`}).join("")}</g>`;
  return `<svg class="car" viewBox="0 0 560 274" role="img" aria-label="Blueprint of a car showing part locations">
    <path d="M20 230h520" stroke="#3A5573" stroke-width="2" stroke-dasharray="12 10" opacity=".55"/>
    ${wheel(150)}${wheel(430)}
    <path d="M44 200 C44 178 54 168 78 163 L148 150 L196 112 C204 98 220 90 238 88 L326 86 C356 86 384 95 404 111 L438 142 L488 152 C514 157 528 168 529 184 L529 198 L472 200 A42 42 0 0 0 388 200 L192 200 A42 42 0 0 0 108 200 L44 200 Z" fill="rgba(175,194,216,.05)" stroke="#AFC2D8" stroke-width="2.6" stroke-linejoin="round"/>
    <path d="M210 114 C216 102 228 94 242 92 L320 90 C346 90 370 98 388 112 L388 114 Z" fill="rgba(143,180,222,.1)" stroke="#AFC2D8" stroke-width="1.8"/>
    <path d="M300 92 L300 114" stroke="#AFC2D8" stroke-width="1.6" opacity=".7"/>
    <path d="M296 118 C296 150 294 178 296 194" stroke="#AFC2D8" stroke-width="1.6" opacity=".5"/>
    <path d="M262 146 h18" stroke="#AFC2D8" stroke-width="3" stroke-linecap="round" opacity=".8"/>
    <path d="M50 158 q4 -9 14 -11 l18 -3" stroke="#AFC2D8" stroke-width="2.2" fill="none"/>
    <path d="M516 162 l11 2" stroke="#AFC2D8" stroke-width="2.4" stroke-linecap="round"/>
    <circle cx="462" cy="158" r="4" stroke="#AFC2D8" stroke-width="1.5" fill="none" opacity=".6"/>
    ${line("M56 106 L56 148")}${lbl(18,84,102,"LED headlamp")}${dot(56,152)}
    ${line("M238 59 L214 100")}${lbl(238,48,104,"ORVM mirror")}${dot(208,102,"b2")}
    ${line("M490 70 L516 156")}${lbl(430,48,90,"Tail lamp")}${dot(521,162,"b3")}
    ${line("M215 246 L180 200 L140 162")}${lbl(170,248,112,"Oil / air filters")}${dot(134,158,"b4")}
    ${line("M75 246 L108 230 L138 214")}${lbl(20,248,130,"Brake disc · pads")}${dot(142,210,"b5")}
    ${line("M434 246 L434 178")}${lbl(372,248,124,"Shock absorber")}${dot(434,172)}
  </svg>`;
}

/* ---------- HOME ---------- */
function vHome(){
  const feat = [...DEMO.parts].sort((a,b) => b.rating*Math.log(b.reviews+2) - a.rating*Math.log(a.reviews+2)).slice(0,8);
  const vehs = [ ...DEMO.vehicles.filter(v => (S.saved||[]).includes(v.id)), ...(S.garageVeh||[]) ];
  return `
  <section class="hero"><div class="wrap hero-in">
    <div>
      <span class="hero-kicker"><span class="dot"></span>${t("hero_kicker")}</span>
      <h1>${t("hero_title_1")}<br><em>${t("hero_title_2")}<svg viewBox="0 0 200 9" preserveAspectRatio="none"><path d="M2 7 C60 1 140 1 198 6" fill="none" stroke="#FF6A2B" stroke-width="3.4" stroke-linecap="round"/></svg></em></h1>
      <p class="lead">${t("hero_sub")}</p>
      <div class="hero-search">
        <input id="heroQ" type="text" placeholder="${t("hero_search_ph")}" aria-label="Search parts">
        <button class="btn btn-acc btn-md" data-action="hero-search">${ic("search")} Search</button>
      </div>
      <div class="hero-veh">
        <span style="display:inline-flex;align-items:center;gap:6px">${ic("garage","ic-16")} Select your car:</span>
        ${vehs.map(v => `<a class="veh-chip ${v.id===S.activeVeh?"on":""}" href="#/search?fit=1&veh=${v.id}" title="${esc(vehName(v))}">${esc(v.model)} '${String(v.year).slice(2)}</a>`).join("")}
        <a class="veh-chip" href="#/garage">+ Add vehicle</a>
      </div>
      <div class="hero-stats">
        <div><b data-count="34">34</b><span>${t("stats_sellers")}</span></div>
        <div><b data-count="2,860">2,860</b><span>${t("stats_skus")}</span></div>
        <div><b data-count="100%">100%</b><span>${t("stats_fit")}</span></div>
      </div>
    </div>
    <div class="blueprint"><div class="hero-orbs" aria-hidden="true"><i></i><i></i><i></i></div>${blueprintCar()}</div>
  </div></section>
  ${brandMarquee()}

  <section class="sect" id="cats"><div class="wrap">
    <div class="sect-head"><div><h2>${t("shop_by")}</h2><p class="sub">Day-one catalogue: fast-moving service parts. Engines, gearboxes and bulky parts join after freight and inspection processes are proven.</p></div>
    <a class="btn btn-line btn-sm" href="#/search">${t("view_all")} ${ic("chevR","ic-14")}</a></div>
    <div class="cat-grid">
      ${DEMO.categories.map(c => `<a class="cat-tile" href="#/search?cat=${c.id}">
        <span class="cat-ico">${ic(c.icon)}</span>
        <span><b>${esc(c.name)}</b><span>${esc(c.sub)} · ${c.n} SKUs</span></span>
      </a>`).join("")}
    </div>
  </div></section>

  ${dealSection()}

  <section class="sect" style="padding-top:0"><div class="wrap">
    <div class="sect-head"><div><h2>${t("featured")}</h2><p class="sub">Ranked by fitment verification, landed price, delivery and seller performance.</p></div></div>
    <div class="rail">
      <div class="hscroll">${feat.map(card).join("")}</div>
      <button class="rail-btn prev" data-action="rail-prev" aria-label="Scroll left">${ic("chevL","ic-18")}</button>
      <button class="rail-btn next" data-action="rail-next" aria-label="Scroll right">${ic("chevR","ic-18")}</button>
    </div>
  </div></section>

  ${recentRail()}

  <section class="sect" style="padding-top:0" id="how"><div class="wrap">
    <div class="sect-head"><div><h2>${t("how_it_works")}</h2></div></div>
    <div class="how-steps">
      <div class="how-card"><span class="num">1</span><b>Save your car in My Garage</b><p>Year, fuel and variant matter — a Swift VXi petrol filter is not a Swift DDiS filter. Fitment is checked against your exact variant.</p></div>
      <div class="how-card"><span class="num">2</span><b>Compare verified seller offers</b><p>Every listing shows total landed price, delivery estimate and seller rating. Sponsored offers are always labelled — money never changes fitment ranking.</p></div>
      <div class="how-card"><span class="num">3</span><b>Track doorstep delivery</b><p>Per-seller packages, live status timeline and SMS / WhatsApp updates. Wrong-fit part because of our data? Free pickup and full refund.</p></div>
    </div>
  </div></section>

  <section class="sect" style="padding-top:0" id="trust"><div class="wrap">
    <div class="trust-band">
      <div class="t">${ic("shield","ic")}<div><b>Fitment guarantee</b><span>Wrong part due to our fitment data — free return pickup, full refund, marketplace-coordinated.</span></div></div>
      <div class="t">${ic("check","ic")}<div><b>Verified sellers only</b><span>PAN, GST and address verified before the first listing. Bank details re-verified for payouts.</span></div></div>
      <div class="t">${ic("wrench","ic")}<div><b>Certified refurbished</b><span>27-point inspection, Grade A/B, serialised tamper-evident seals. Safety-critical parts excluded.</span></div></div>
      <div class="t">${ic("doc","ic")}<div><b>GST invoice, always</b><span>HSN-wise GST invoice on every order. Garage accounts get input-credit-ready B2B billing.</span></div></div>
    </div>
  </div></section>

  ${faqSection()}

  <section class="sect" style="padding-top:0"><div class="wrap">
    <div class="cta-band tint">
      <div><h3>Run a garage or workshop?</h3><p>Wholesale slabs, multi-buyer accounts, RFQ sourcing for hard-to-find parts — with GST invoicing.</p></div>
      <button class="btn btn-acc btn-md" data-action="role-garage">Explore Garage account</button>
    </div>
  </div></section>

  <section class="sect" style="padding-top:0;padding-bottom:52px"><div class="wrap">
    <div class="cta-band light">
      <div><h3>Sell on SparesHub</h3><p>Reach 100+ registered workshops in the Pune pilot. KYC onboarding, daily stock sync, T+3 settlements.</p></div>
      <button class="btn btn-acc btn-md" data-action="role-seller">${ic("chevR","ic-14")} Open seller portal</button>
    </div>
  </div></section>`;
}

/* ---------- SEARCH ---------- */
function vSearch(_arg, prm){
  const q = (prm.get("q")||"").toLowerCase().trim();
  const cats = prm.getAll("cat"); const brands = prm.getAll("brand");
  const cond = prm.get("cond")||""; const sort = prm.get("sort")||"rel";
  const fit = prm.get("fit")==="1"; const vehSel = prm.get("veh");
  const price = prm.get("price")||""; const rating = prm.get("rating")||"";
  const stock = prm.get("stock")==="1"; const off15 = prm.get("off")==="1";
  if(vehSel){ S.activeVeh = vehSel; save(); }
  const v = veh(S.activeVeh);
  const [pMin, pMax] = price ? price.split("-").map(Number) : [0, Infinity];

  let list = DEMO.parts.filter(p => {
    if(q && !(p.name+" "+p.brand+" "+p.oem+" "+p.cat+" "+(DEMO.categories.find(c=>c.id===p.cat)||{}).name).toLowerCase().includes(q)) return false;
    if(cats.length && !cats.includes(p.cat)) return false;
    if(brands.length && !brands.includes(p.brand)) return false;
    if(cond && !p.offers.some(o => cond==="REFURB" ? o.cond==="REFURB" : o.cond===cond)) return false;
    if(fit && v && !fitsVeh(p, v).fit) return false;
    const lo = Math.min(...p.offers.map(o=>o.price));
    if(price && (lo < pMin || lo > pMax)) return false;
    if(rating && p.rating < parseFloat(rating)) return false;
    if(stock && !p.offers.some(o=>o.stock>0)) return false;
    if(off15 && discount(0, p.mrp, lo) < 15) return false;
    return true;
  });
  const by = { rel:(a,b)=>b.rating*Math.log(b.reviews+2)-a.rating*Math.log(a.reviews+2),
    lo:(a,b)=>Math.min(...a.offers.map(o=>o.price))-Math.min(...b.offers.map(o=>o.price)),
    hi:(a,b)=>Math.min(...b.offers.map(o=>o.price))-Math.min(...a.offers.map(o=>o.price)),
    pop:(a,b)=>b.reviews-a.reviews, rating:(a,b)=>b.rating-a.rating };
  list.sort(by[sort]||by.rel);

  const catCounts = {}; DEMO.parts.forEach(p => catCounts[p.cat]=(catCounts[p.cat]||0)+1);
  const allBrands = [...new Set(DEMO.parts.map(p => p.brand))].sort();
  const ck = (type,val) => { const cur = type==="cat"?cats:type==="brand"?brands:[]; return cur.includes(val)?"checked":""; };
  const PRICE_OPTS = [["","Any price"],["0-500","Under ₹500"],["500-1000","₹500 – ₹1,000"],["1000-3000","₹1,000 – ₹3,000"],["3000-7000","₹3,000 – ₹7,000"],["7000-999999","₹7,000 & above"]];

  /* active filter chips */
  const chips = [];
  if(q) chips.push(["q", `“${prm.get("q")}”`]);
  cats.forEach(c => chips.push(["cat:"+c, (DEMO.categories.find(x=>x.id===c)||{}).name||c]));
  brands.forEach(b => chips.push(["brand:"+b, b]));
  if(cond) chips.push(["cond", ({OEM:"Genuine OEM",OES:"OES",REFURB:"Refurbished"})[cond]]);
  if(price) chips.push(["price", (PRICE_OPTS.find(o=>o[0]===price)||[,""])[1]]);
  if(rating) chips.push(["rating", rating+"★ & up"]);
  if(stock) chips.push(["stock", "In stock"]);
  if(off15) chips.push(["off", "15%+ off"]);
  if(fit && v) chips.push(["fit", `Fits ${v.model}`]);

  return `<div class="wrap">
  <div class="crumbs"><a href="#/home">Home</a> ${ic("chevR","ic-12")} <b>${q ? `Results for “${esc(prm.get("q"))}”` : "Catalogue"}</b></div>
  <div class="search-layout">
    <aside class="filters" aria-label="Filters">
      <h4>Filters</h4>
      <div class="fgrp" style="padding-top:4px">
        ${v ? `<label class="frow"><input type="checkbox" id="fFit" ${fit?"checked":""}><span style="display:flex;align-items:center;gap:6px">${ic("check","ic-14")} Fits my ${esc(v.model)} ${esc(v.year)}</span></label>`
            : `<label class="frow" style="color:var(--ink-3)">${ic("garage","ic-14")} Add a vehicle to filter by fitment</label>`}
      </div>
      <div class="fgrp"><h4 style="padding:0 0 8px">Category</h4>
        ${DEMO.categories.map(c => `<label class="frow"><input type="checkbox" class="fCat" value="${c.id}" ${ck("cat",c.id)}>${esc(c.name)}<span class="cnt">${catCounts[c.id]||0}</span></label>`).join("")}
      </div>
      <div class="fgrp"><h4 style="padding:0 0 8px">Price</h4>
        ${PRICE_OPTS.map(([val,lab]) => `<label class="frow"><input type="radio" name="fPrice" value="${val}" ${price===val?"checked":""}>${lab}</label>`).join("")}
      </div>
      <div class="fgrp"><h4 style="padding:0 0 8px">Customer rating</h4>
        <label class="frow"><input type="radio" name="fRate" value="" ${!rating?"checked":""}>Any rating</label>
        <label class="frow"><input type="radio" name="fRate" value="4.5" ${rating==="4.5"?"checked":""}>${ic("star","ic-14")} 4.5 & up</label>
        <label class="frow"><input type="radio" name="fRate" value="4" ${rating==="4"?"checked":""}>${ic("star","ic-14")} 4.0 & up</label>
        <label class="frow"><input type="radio" name="fRate" value="3" ${rating==="3"?"checked":""}>${ic("star","ic-14")} 3.0 & up</label>
      </div>
      <div class="fgrp"><h4 style="padding:0 0 8px">Brand</h4>
        ${allBrands.map(b => `<label class="frow"><input type="checkbox" class="fBrand" value="${esc(b)}" ${ck("brand",b)}>${esc(b)}</label>`).join("")}
      </div>
      <div class="fgrp"><h4 style="padding:0 0 8px">Condition</h4>
        <label class="frow"><input type="radio" name="fCond" value="" ${!cond?"checked":""}>All conditions</label>
        <label class="frow"><input type="radio" name="fCond" value="OEM" ${cond==="OEM"?"checked":""}>Genuine OEM</label>
        <label class="frow"><input type="radio" name="fCond" value="OES" ${cond==="OES"?"checked":""}>OES aftermarket</label>
        <label class="frow"><input type="radio" name="fCond" value="REFURB" ${cond==="REFURB"?"checked":""}>Certified refurbished</label>
      </div>
      <div class="fgrp"><h4 style="padding:0 0 8px">More</h4>
        <label class="frow"><input type="checkbox" id="fStock" ${stock?"checked":""}>In stock only</label>
        <label class="frow"><input type="checkbox" id="fOff" ${off15?"checked":""}>15% off or more</label>
      </div>
      <button class="btn btn-line btn-sm btn-block" data-action="fit-off" style="margin-top:4px">Clear all filters</button>
    </aside>
    <div>
      ${fit && v ? `<div class="fit-banner">${ic("shield","ic-18")}<span class="fb-t">Showing parts that fit your <b>&nbsp;${esc(vehName(v))}</b>&nbsp;. Universal-fit parts are included with clear labels.</span> <button data-action="fit-off">Clear fitment filter</button></div>`:""}
      ${chips.length ? `<div class="chip-row">${chips.map(([k,lab]) => `<button class="fchip" data-action="chip-off" data-k="${esc(k)}">${esc(lab)} ${ic("x","ic-12")}</button>`).join("")}</div>`:""}
      <div class="tool-row">
        <div class="left"><b style="font-size:14.5px">${list.length} part${list.length!==1?"s":""}</b>
        </div>
        <select class="sort-sel" id="sortSel" aria-label="Sort">
          <option value="rel" ${sort==="rel"?"selected":""}>Sort: Relevance</option>
          <option value="pop" ${sort==="pop"?"selected":""}>Sort: Popularity</option>
          <option value="lo" ${sort==="lo"?"selected":""}>Price: low to high</option>
          <option value="hi" ${sort==="hi"?"selected":""}>Price: high to low</option>
          <option value="rating" ${sort==="rating"?"selected":""}>Sort: Rating</option>
        </select>
      </div>
      ${list.length ? `<div class="p-grid">${list.map(card).join("")}</div>`
        : `<div class="empty"><svg viewBox="0 0 24 24" class="ic" style="width:56px;height:56px">${ICONS.search}</svg><b>No parts matched</b><p>Try fewer filters, or raise a part request — our sourcing team and verified sellers respond within one business day.</p><a class="btn btn-acc btn-sm" href="#/rfq">Request this part</a></div>`}
    </div>
  </div></div>`;
}

/* ---------- PRODUCT ---------- */
function vProduct(id, prm){
  const p = part(id); if(!p) return `<div class="wrap"><div class="empty"><b>Part not found</b><a class="btn btn-acc btn-sm" href="#/search">Back to catalogue</a></div></div>`;
  const v = veh(S.activeVeh);
  const fitsV = fitsVeh(p, v).fit;
  const lo = Math.min(...p.offers.map(o=>o.price));
  const org = p.offers.filter(o=>!o.sponsored).map(o => ({...o, s:seller(o.seller)}))
    .sort((a,b) => (b.stock>0)-(a.stock>0) || (a.price+lineFreight(a.price,1))-(b.price+lineFreight(b.price,1)) || a.eta-b.eta || b.s.rating-a.s.rating);
  const spn = p.offers.filter(o=>o.sponsored).map(o => ({...o, s:seller(o.seller)}));
  const isGarage = S.role==="garage";

  const offerHTML = (o,i) => `
    <div class="offer ${o.sponsored?"sp":""} ${(!o.sponsored && i===0 && org.length>1)?"best":""}">
      <div class="offer-top">
        <b class="seller">${esc(o.s.name)}</b>
        <span class="badge b-blue">${ic("shield")} GST verified</span>
        ${o.s.rating>=4.6?`<span class="badge b-green">${ic("star")} ${o.s.rating} rated</span>`:`<span class="badge b-gray">${ic("star")} ${o.s.rating}</span>`}
        ${o.s.newSeller?`<span class="badge b-navy">New seller</span>`:""}
        ${o.sponsored?`<span class="badge b-acc" style="margin-left:auto">Sponsored</span>`:""}
      </div>
      <div class="offer-price-row">
        <span class="p">${inr(isGarage?Math.round(o.price*0.88):o.price)}</span>
        <span class="m">${inr(o.mrp||p.mrp)}</span>
        <span class="d">${discount(0,p.mrp,isGarage?Math.round(o.price*0.88):o.price)}% off</span>
        ${isGarage?`<span class="badge b-blue">${t("wholesale")}</span>`:""}
      </div>
      <div class="offer-land">${ic("truck","ic-14")} Landed: <b>&nbsp;${inr((isGarage?Math.round(o.price*0.88):o.price)+lineFreight(o.price,1))}</b>&nbsp;(incl. est. freight) ${tip("Landed price = item price + estimated freight, confirmed at checkout. Offers are ranked by verified fitment & stock first, then landed price, delivery estimate and seller performance.")}</div>
      <div class="offer-facts">
        <span>${condBadge(o.cond,o.grade)}</span>
        <span>${ic("box","ic-14")} ${o.stock>0?`${o.stock} in stock`:"Out of stock"}</span>
        <span>${ic("truck","ic-14")} ${o.eta<=1?"Tomorrow":`In ${o.eta} days`} · ${esc(o.s.city)}</span>
        <span>${ic("shield","ic-14")} ${esc(p.warranty)} warranty</span>
      </div>
      ${isGarage?`<div class="whsl"><b>Garage wholesale slabs:</b> qty 2–4 → −8% · qty 5+ → −14% &nbsp;${tip("Sellers propose wholesale slabs; the marketplace approves the displayed structure. Applied automatically in cart for verified garage accounts.")}</div>`:""}
      <div style="display:flex;gap:10px;align-items:center">
        <button class="btn btn-acc btn-md" style="flex:1" data-action="add-cart" data-pid="${p.id}" data-seller="${o.seller}" ${o.stock<=0?"disabled":""}>${ic("cart","ic-18")} ${t("add_to_cart")}</button>
        <a class="btn btn-line btn-md" href="#/rfq" title="Request / enquiry">RFQ</a>
      </div>
    </div>`;

  return `<div class="wrap">
    <div class="crumbs"><a href="#/home">Home</a> ${ic("chevR","ic-12")} <a href="#/search?cat=${p.cat}">${esc((DEMO.categories.find(c=>c.id===p.cat)||{}).name)}</a> ${ic("chevR","ic-12")} <b>${esc(p.name)}</b></div>
    <div class="pd-grid">
      <div class="pd-card pd-gallery">
        <div class="stage" id="stage">${partPhoto(p)}</div>
        <div class="pd-thumbs">
          <button class="on" data-action="stage" data-stage="photo" title="Product photo">${ic("image")}</button>
          <button data-action="stage" data-stage="fit" title="Fitment">${ic("garage")}</button>
          <button data-action="stage" data-stage="box" title="Packaging">${ic("box")}</button>
        </div>
        <div class="bb-note" style="margin-top:14px">${ic("shield","ic-14")} <b>Fitment-verified listing</b> — reviewed against OEM catalogue data. ${tip("Fitment data is verified by an automotive engineer against OEM catalogues before listing. Unverified variants are never shown as confirmed.")}</div>
      </div>

      <div class="pd-card pd-info">
        <div style="display:flex;gap:8px;flex-wrap:wrap">
          ${condBadge("OEM")} ${p.offers.some(o=>o.cond==="OES")?condBadge("OES"):""} ${p.offers.some(o=>o.cond==="REFURB")?condBadge("REFURB",(p.refurb||"A")):""}
        </div>
        <h1>${esc(p.name)}</h1>
        <div class="pd-oem">by <b>${esc(p.brand)}</b> &nbsp;·&nbsp; OEM <b>${esc(p.oem)}</b> &nbsp;·&nbsp; HSN ${esc(p.hsn)}</div>
        <div>${stars(p.rating,p.reviews)} &nbsp; <span style="font-size:13px;color:var(--ink-3)">${p.reviews} verified purchases</span></div>
        ${fitsV
          ? `<div class="fit-banner" style="margin:4px 0">${ic("check","ic-18")}<span class="fb-t"><b style="white-space:nowrap">Fits your ${esc(vehName(v))}</b> — verified for this variant ${tip("Fitment is checked against your saved vehicle's year, fuel and variant.")}</span></div>`
          : `<div class="fit-banner" style="margin:4px 0;background:var(--red-soft);border-color:#F1C7C0;color:#8A3324">${ic("x","ic-18")}<span class="fb-t">${v?`Not listed for your ${esc(vehName(v))}`:"Add your vehicle to check fitment"} — <a href="#/garage" style="font-weight:700;text-decoration:underline">My Garage</a></span></div>`}
        <p style="font-size:14px;color:var(--ink-2);line-height:1.65">${esc(p.desc)}</p>
        <details class="accord" open><summary>${ic("garage","ic-16")} Compatible vehicles <svg class="chev ic ic-16" viewBox="0 0 24 24">${ICONS.chevD}</svg></summary>
          <div class="inner">
            ${p.universal
              ? `<p><b>Universal fit</b> — trim-to-fit; verify dimensions before ordering. ${tip("Universal parts are permitted only where the manufacturer specifies universal fitment, with dimensions and limitations clearly stated.")}</p>`
              : `<table class="fit-table"><tr><th>Make & model</th><th>Years</th><th>Fuel</th><th>Variant</th></tr>
                 ${(p.fit||[]).map(fid => { const fv=veh(fid); return fv?`<tr><td><b>${esc(fv.make)} ${esc(fv.model)}</b></td><td>${fv.year}${fv.yearEnd?"–"+fv.yearEnd:""}</td><td>${esc(fv.fuel)}</td><td>${esc(fv.variant)}</td></tr>`:""; }).join("")}
                 ${(p.fm||[]).map(mm => { const [mk,mo]=mm.split("|");
                    const rec=(DEMO.carDB[mk]||[]).find(x=>x.m===mo);
                    return `<tr><td><b>${esc(mk)} ${esc(mo)}</b></td><td>${rec?rec.y[0]+"–"+rec.y[1]:"All"}</td><td>${esc(p.fuel||"Petrol & Diesel")}</td><td>All variants</td></tr>`; }).join("")}
                 </table>
                 ${(p.fit||[]).length + (p.fm||[]).length === 0 ? `<p style="color:var(--ink-3);font-size:13px">Variant mapping in progress — raise an RFQ and our sourcing team will confirm fitment for your car.</p>`:""}`}
          </div>
        </details>
        <details class="accord"><summary>${ic("doc","ic-16")} Specifications <svg class="chev ic ic-16" viewBox="0 0 24 24">${ICONS.chevD}</svg></summary>
          <div class="inner"><div class="spec-table">
            <div><span>Brand</span><b>${esc(p.brand)}</b></div>
            <div><span>OEM / part number</span><b>${esc(p.oem)}</b></div>
            <div><span>HSN code</span><b>${esc(p.hsn)}</b></div>
            <div><span>Warranty</span><b>${esc(p.warranty)}</b></div>
            <div><span>Weight</span><b>${esc(p.weight)}</b></div>
            <div><span>Condition options</span><b>${[...new Set(p.offers.map(o=>o.cond==="REFURB"?"Refurbished":o.cond))].join(", ")}</b></div>
          </div></div>
        </details>
        <details class="accord"><summary>${ic("wrench","ic-16")} Returns, warranty & install notes <svg class="chev ic ic-16" viewBox="0 0 24 24">${ICONS.chevD}</svg></summary>
          <div class="inner">
            <p style="margin-bottom:8px">• Warranty starts on confirmed delivery date (carrier proof of delivery).</p>
            <p style="margin-bottom:8px">• Uninstalled parts in original packaging: 7-day return. Electrical items must be unopened / uncoded.</p>
            <p>• Fitment error on our side — free reverse pickup and full refund. Wrong vehicle details shared by buyer — published policy applies.</p>
          </div>
        </details>
      </div>

      <div class="buybox">
        <div style="display:flex;align-items:baseline;gap:10px;flex-wrap:wrap">
          <span style="font-family:var(--disp);font-size:26px;font-weight:700">${inr(lo)}</span>
          <span style="font-size:13px;color:var(--ink-3)">lowest of ${p.offers.length} offer${p.offers.length>1?"s":""}</span>
          <span style="margin-left:auto;display:flex;gap:8px">
            <button class="btn btn-line btn-sm ${ (S.wishlist||[]).includes(p.id)?"wish-on":""}" data-action="wish" data-pid="${p.id}" title="Wishlist">${ic((S.wishlist||[]).includes(p.id)?"heartOn":"heart","ic-14")} ${(S.wishlist||[]).includes(p.id)?"Saved":"Wishlist"}</button>
            <button class="btn btn-line btn-sm ${(S.compare||[]).includes(p.id)?"wish-on":""}" data-action="cmp" data-pid="${p.id}" title="Compare">${ic("scale","ic-14")} Compare</button>
          </span>
        </div>
        ${org.map(offerHTML).join("")}
        ${spn.map(o=>offerHTML(o,-1)).join("")}
        <div class="bb-note">${ic("spark","ic-14")} <b>Buy Box ranking:</b> verified fitment & stock first, then landed price, delivery estimate, seller performance. Sponsored offers are labelled and never outrank organic eligibility. ${tip("Ranking follows the marketplace policy: compatibility and serviceability cannot be bypassed by paid placement.")}</div>
        <a class="btn btn-line btn-md btn-block" href="#/rfq">${ic("phone","ic-16")} Can't find your variant? Request it</a>
      </div>
    </div>

    <section class="pd-reviews">
      <div class="rv-summary">
        <div class="rv-big"><b>${p.rating}</b><span>${ic("star","ic-16")}</span><small>(${p.reviews} verified purchases)</small></div>
        <div class="rv-bars">
          ${ratingDist(p).map((pct,i) => `<div class="rv-bar"><span>${5-i}★</span><div class="rv-track"><i style="width:${pct}%"></i></div><em>${pct}%</em></div>`).join("")}
        </div>
        <button class="btn btn-line btn-sm" data-action="write-review">${ic("quote","ic-14")} Write a review</button>
      </div>
      <div class="rv-list">
        <h3 style="font-size:15.5px;margin-bottom:12px">${ic("chat","ic-16")} Customer reviews</h3>
        ${partReviews(p).map(r => `<div class="rv-card">
          <div class="rv-head"><b>${esc(r.name)}</b>${r.verified?`<span class="badge b-green">${ic("check","ic-12")} Verified purchase</span>`:""}<span style="margin-left:auto;font-size:11.5px;color:var(--ink-3)">${r.days}d ago</span></div>
          <div class="rv-stars">${[1,2,3,4,5].map(i => ic(i<=r.stars?"star":"star","ic-14")).join("")}</div>
          <p>${esc(r.text)}</p>
          <button class="rv-help" data-action="rv-help">${ic("check","ic-12")} Helpful (${r.helpful})</button>
        </div>`).join("")}
      </div>
    </section>

    ${(function(){
      const buddies = DEMO.parts.filter(x => x.id!==p.id && x.cat===p.cat).sort((a,b)=>b.rating-a.rating).slice(0,2);
      if(buddies.length<2) return "";
      const lo1 = Math.min(...buddies[0].offers.map(o=>o.price));
      const lo2 = Math.min(...buddies[1].offers.map(o=>o.price));
      const tot = lo+lo1+lo2;
      return `<section class="pd-bundle">
        <h3 style="font-size:15.5px;margin-bottom:14px">${ic("cart","ic-16")} Frequently bought together</h3>
        <div class="bundle-row">
          <div class="b-item on">${partPhoto(p)}<span>${esc(p.name)}</span><b>${inr(lo)}</b></div>
          <span class="b-plus">+</span>
          <div class="b-item">${partPhoto(buddies[0])}<span>${esc(buddies[0].name)}</span><b>${inr(lo1)}</b></div>
          <span class="b-plus">+</span>
          <div class="b-item">${partPhoto(buddies[1])}<span>${esc(buddies[1].name)}</span><b>${inr(lo2)}</b></div>
          <div class="b-buy">
            <span>Bundle total <b>${inr(tot)}</b></span>
            <button class="btn btn-acc btn-md" data-action="bundle-add" data-pids="${p.id},${buddies[0].id},${buddies[1].id}">${ic("cart","ic-16")} Add all 3 to cart</button>
          </div>
        </div>
      </section>`; })()}

    ${recentRail()}
  </div>`;
}
function catio(cat){ return (DEMO.categories.find(c=>c.id===cat)||{}).icon || "filter"; }

/* ---------- GARAGE ---------- */
function vGarage(){
  const savedIds = S.saved || ["v1"];
  const all = [ ...DEMO.vehicles.filter(v=>savedIds.includes(v.id)), ...(S.garageVeh||[]) ];
  const addOpen = S._addVeh;
  return `<div class="wrap-n">
    <div class="crumbs"><a href="#/home">Home</a> ${ic("chevR","ic-12")} <b>My Garage</b></div>
    <div class="sect-head" style="margin-top:6px"><div><h2 style="font-family:var(--disp);font-size:26px">My Garage</h2>
      <p class="sub">Fitment-checked shopping for your exact variant. Your active vehicle is used across the catalogue.</p></div></div>
    <div class="veh-grid">
      ${all.map(v => { const act = v.id===S.activeVeh; return `
      <div class="veh-card ${act?"active":""}">
        ${act?`<span class="badge b-green" style="position:absolute;top:14px;right:14px">${ic("check")} Active</span>`:""}
        <div class="art">${carArt()}</div>
        <div><h3>${esc(v.make)} ${esc(v.model)}</h3><div class="sub">${esc(v.year)} · ${esc(v.fuel)} · ${esc(v.variant)}${v.plate?` · ${esc(v.plate)}`:""}</div></div>
        <div class="acts">
          <a class="btn ${act?"btn-green":"btn-acc"} btn-sm" style="flex:1" href="#/search?fit=1&veh=${v.id}">${ic("search","ic-14")} Shop parts</a>
          ${act?"":`<button class="btn btn-line btn-sm" data-action="veh-active" data-id="${v.id}">Set active</button>`}
          <button class="rm" data-action="veh-rm" data-id="${v.id}" title="Remove">${ic("trash","ic-16")}</button>
        </div>
      </div>`; }).join("")}
      <button class="add-veh" data-action="veh-add">${addOpen?ic("x","ic-16")+" Close":ic("plus","ic-16")+" Add a vehicle"}</button>
    </div>
    ${addOpen?`
    <div class="pd-card veh-add-card" style="margin-top:18px;padding:24px;max-width:760px">
      <h3 style="margin-bottom:4px;font-size:16.5px">Add a vehicle</h3>
      <p style="font-size:12.5px;color:var(--ink-3);margin-bottom:16px">${ic("spark","ic-14")} Pick from <b>${Object.keys(DEMO.carDB).length} makes · ${Object.values(DEMO.carDB).reduce((a,b)=>a+b.length,0)} models</b> — fitment is matched to your exact model, year, fuel and variant.</p>
      <div class="form-grid">
        <div class="field"><label>Make *</label>
          <select id="vMake"><option value="">Select make…</option>${Object.keys(DEMO.carDB).map(m=>`<option>${esc(m)}</option>`).join("")}</select></div>
        <div class="field"><label>Model *</label>
          <select id="vModel" disabled><option value="">Select make first…</option></select></div>
        <div class="field"><label>Year *</label>
          <select id="vYear" disabled><option value="">Select model first…</option></select></div>
        <div class="field"><label>Fuel *</label>
          <select id="vFuel" disabled><option value="">Select year first…</option></select></div>
        <div class="field"><label>Variant</label>
          <select id="vVar" disabled><option value="">Select fuel first…</option></select></div>
        <div class="field"><label>Registration (optional)</label><input id="vPlate" placeholder="MH 12 AB 1234"></div>
      </div>
      <div class="veh-preview" id="vehPreview" hidden></div>
      <div style="display:flex;gap:10px;margin-top:16px">
        <button class="btn btn-acc btn-md" data-action="veh-save">${ic("check","ic-16")} Save vehicle</button>
        <button class="btn btn-ghost btn-md" data-action="veh-add">Cancel</button>
      </div>
    </div>`:""}
    <div class="cta-band" style="margin-top:34px">
      <div><h3>Garage / workshop account</h3><p>Wholesale slabs, GST invoicing, branch & buyer management, and RFQ sourcing — separate from your personal garage.</p></div>
      <button class="btn btn-acc btn-md" data-action="role-garage" style="position:relative">Switch to Garage view</button>
    </div>
  </div>`;
}

/* ---------- CART ---------- */
function cartLines(){
  return (S.cart||[]).map((c,i) => { const p=part(c.pid), o=p?p.offers.find(x=>x.seller===c.seller):null;
    return {i, p, s:seller(c.seller), price:o?o.price:0, qty:c.qty}; });
}
function cartTotals(){
  const lines = cartLines();
  const groups = {};
  lines.forEach(l => { (groups[l.s.id] = groups[l.s.id]||[]).push(l); });
  let items=0, freight=0, whsl=0;
  Object.values(groups).forEach(g => {
    let sub=0;
    g.forEach(l => { let unit=l.price; if(S.role==="garage"){ if(l.qty>=5){unit=Math.round(l.price*0.86);} else if(l.qty>=2){unit=Math.round(l.price*0.92);} }
      sub += unit*l.qty; items += unit*l.qty; whsl += (l.price-unit)*l.qty; });
    const gsub = g.reduce((a,l)=>a+l.price*l.qty,0);
    freight += lineFreight(gsub,1) || (gsub>=FREE_SHIP?0:SHIP_FEE);
  });
  const cpn = S.coupon ? couponCalc(S.coupon, {items, freight}) : null;
  const couponOff = cpn && cpn.ok ? cpn.off : 0;
  const shipOff  = cpn && cpn.ok ? cpn.shipOff : 0;
  return { lines, groups, items, freight, whsl, cpn, couponOff, shipOff, total: items+freight-couponOff-shipOff };
}
function couponBox(){
  const { cpn, items, freight } = cartTotals();
  if(cpn && cpn.ok) return `<div class="coupon-applied">${ic("coupon","ic-16")}
    <div><b>${cpn.code}</b><small>${esc(cpn.label)}</small></div>
    <button class="rm" data-action="coupon-rm" title="Remove coupon">${ic("x","ic-14")}</button></div>`;
  return `<div class="cpn-lbl">${ic("coupon","ic-14")} Have a coupon?</div>
  <div class="coupon-box">
    <input id="couponIn" placeholder="Coupon code — try WELCOME10" autocomplete="off">
    <button class="btn btn-navy btn-sm" data-action="coupon-apply">${ic("coupon","ic-14")} Apply</button>
  </div>
  <div class="coupon-hints">${(DEMO.coupons||[]).map(c => `<button class="cpn-hint" data-action="coupon-hint" data-code="${c.code}">${ic("tag","ic-12")} <b>${c.code}</b> · ${esc(c.label)}</button>`).join("")}</div>`;
}
function vCart(){
  const { lines, groups, items, freight, whsl, total, couponOff, shipOff } = cartTotals();
  if(!lines.length) return `<div class="wrap"><div class="empty" style="padding-top:90px">
    <svg viewBox="0 0 24 24" class="ic" style="width:60px;height:60px">${ICONS.cart}</svg>
    <b>${t("empty_cart")}</b><p>${t("keep_shopping")} — save your car in My Garage for exact fitment.</p>
    <div style="display:flex;gap:10px"><a class="btn btn-acc btn-md" href="#/search">Browse catalogue</a><a class="btn btn-line btn-md" href="#/garage">My Garage</a></div>
  </div></div>`;
  return `<div class="wrap">
    <div class="crumbs"><a href="#/home">Home</a> ${ic("chevR","ic-12")} <b>Cart</b></div>
    <div class="sect-head" style="margin-top:4px"><div><h2 style="font-family:var(--disp);font-size:26px">Your cart</h2>
      <p class="sub">Multi-seller cart — each seller ships and invoices separately. ${tip("Phase-1 launch may restrict checkout to one seller per order; this prototype shows the target split-fulfilment flow.")}</p></div></div>
    <div class="cart-layout">
      <div>
        ${Object.entries(groups).map(([sid,g]) => { const s=seller(sid); const gsub=g.reduce((a,l)=>a+l.price*l.qty,0); return `
        <div class="seller-group" style="margin-bottom:16px">
          <div class="sg-head">${ic("box","ic-16")} ${esc(s.name)} <span style="font-weight:400;color:var(--ink-3)">· ${esc(s.city)}</span>
            <span class="badge ${gsub>=FREE_SHIP?"b-green":"b-gray"}">${gsub>=FREE_SHIP?"Free freight":`Freight ${inr(SHIP_FEE)}`}</span></div>
          ${g.map(l => `
          <div class="cart-row">
            <a class="art" href="#/product/${l.p.id}">${partPhoto(l.p)}</a>
            <div>
              <a class="nm" href="#/product/${l.p.id}">${esc(l.p.name)}</a>
              <div class="mt"><span>${esc(l.p.brand)}</span><span>OEM ${esc(l.p.oem)}</span><span>${esc(l.p.warranty)} warranty</span></div>
              <div class="mt">
                <span class="qty"><button data-action="qty-" data-i="${l.i}">${ic("minus","ic-14")}</button><b>${l.qty}</b><button data-action="qty+" data-i="${l.i}">${ic("plus","ic-14")}</button></span>
                <button class="rm" data-action="rm" data-i="${l.i}">${ic("trash","ic-14")} Remove</button>
              </div>
            </div>
            <div class="pr"><b>${inr(l.price*l.qty)}</b><span style="font-size:11.5px;color:var(--ink-3)">${inr(l.price)} each</span></div>
          </div>`).join("")}
        </div>`; }).join("")}
      </div>
      <div class="summary">
        <h3>Order summary</h3>
        <div class="sumrow"><span>${t("subtotal")}</span><b>${inr(items+whsl)}</b></div>
        ${whsl>0?`<div class="sumrow"><span>Garage wholesale discount</span><b style="color:var(--green)">−${inr(whsl)}</b></div>`:""}
        <div class="sumrow"><span>${t("freight")} ${tip("Estimated per seller package; free above ₹999 per seller. Final freight shown at checkout.")}</span><b class="${freight===0?"free":""}">${freight===0?"FREE":inr(freight)}</b></div>
        ${couponOff>0?`<div class="sumrow"><span>Coupon (${S.coupon})</span><b style="color:var(--green)">−${inr(couponOff)}</b></div>`:""}
        ${shipOff>0?`<div class="sumrow"><span>Coupon freight waiver</span><b style="color:var(--green)">−${inr(shipOff)}</b></div>`:""}
        ${couponOff+shipOff>0?`<div class="sumrow saved-row"><span>${ic("spark","ic-14")} You save</span><b style="color:var(--green)">${inr(couponOff+shipOff+whsl)}</b></div>`:""}
        ${couponBox()}
        <div class="gst-note">${ic("doc","ic-14")} Prices are <b>inclusive of GST</b>. Tax breakup (CGST + SGST) appears on your GST invoice with HSN codes.</div>
        <div class="sumrow total"><span>${t("total")}</span><b>${inr(total)}</b></div>
        <button class="btn btn-acc btn-lg btn-block" style="margin-top:14px" data-action="go-checkout">${t("checkout")} ${ic("chevR","ic-18")}</button>
        <div class="bb-note" style="margin-top:14px">${ic("shield","ic-14")} <b>Fitment re-checked at checkout</b> against your active vehicle. Sellers accept within 4 business hours or the line auto-cancels with full refund.</div>
      </div>
    </div>
    <div style="margin-top:38px">
      <div class="sect-head" style="margin-bottom:14px"><div><h2 style="font-family:var(--disp);font-size:21px">Complete the job</h2><p class="sub" style="font-size:13px">Frequently bought with items in your cart</p></div></div>
      <div class="hscroll">${DEMO.parts.filter(p2 => !S.cart.some(c2=>c2.pid===p2.id) && (p2.cat===lines[0].p.cat || p2.rating>=4.6)).slice(0,6).map(card).join("")}</div>
    </div>
  </div>`;
}

/* ---------- CHECKOUT ---------- */
function vCheckout(){
  if(!(S.cart||[]).length) return `<div class="wrap"><div class="empty"><b>Cart is empty</b><a class="btn btn-acc btn-sm" href="#/search">Browse catalogue</a></div></div>`;
  if(!S.checkout) S.checkout = { step:1, phone:"", otpOk:false, addr:{name:"Rahul Kulkarni",line:"Flat 402, Sneh Residency, Kothrud",city:"Pune",pin:"411038"}, pay:"upi", otp:null };
  const c = S.checkout;
  const { items, freight, whsl, total } = cartTotals();
  const steps = ["Contact","Delivery","Payment","Review"];
  const stepBar = `<div class="steps">${steps.map((s,i)=>`
    <div class="step ${c.step>i+1?"done":""} ${c.step===i+1?"now":""}"><span class="n">${c.step>i+1?"✓":i+1}</span><span class="lbl">${s}</span></div>`).join("")}</div>`;

  let body = "";
  if(c.step===1){
    body = `<div class="co-card"><h3><span class="stepno">1</span> Contact — guest checkout</h3>
      <p style="font-size:13.5px;color:var(--ink-2);margin-bottom:16px">No account needed. We verify your mobile with an OTP — order updates arrive on SMS / WhatsApp.</p>
      <div class="form-grid">
        <div class="field full"><label>Mobile number *</label>
          <div style="display:flex;gap:10px">
            <input id="coPhone" type="tel" maxlength="10" placeholder="10-digit mobile" value="${esc(c.phone)}" style="flex:1;height:44px;border:1.5px solid var(--line);border-radius:10px;padding:0 13px">
            <button class="btn btn-navy btn-md" data-action="otp-send" id="otpBtn">Get OTP</button>
          </div>
          <span class="hint">Demo tip: any number works — the demo OTP is <b>4 8 2 1</b>.</span>
        </div>
      </div>
      ${c.otp===null ? "" : c.otpOk ? `<div class="fit-banner" style="margin-top:14px">${ic("check","ic-18")}<span class="fb-t">Mobile verified — continuing as guest.</span></div>` : `
      <div class="otp-box">
        <div class="otp-in">${[0,1,2,3].map(i=>`<input class="otpC" maxlength="1" inputmode="numeric" data-i="${i}">`).join("")}</div>
        <button class="btn btn-acc btn-md" data-action="otp-verify">Verify</button>
        <button class="btn btn-ghost btn-md" data-action="otp-auto">Autofill demo OTP</button>
      </div>`}
      <div style="margin-top:18px"><button class="btn btn-acc btn-md" data-action="co-next" data-step="1" ${c.otpOk?"":"disabled"}>Continue ${ic("chevR","ic-16")}</button></div>
    </div>`;
  } else if(c.step===2){
    body = `<div class="co-card"><h3><span class="stepno">2</span> Delivery address</h3>
      <div class="form-grid">
        <div class="field full"><label>Full name *</label><input id="adName" value="${esc(c.addr.name)}"></div>
        <div class="field full"><label>Address line *</label><input id="adLine" value="${esc(c.addr.line)}"></div>
        <div class="field"><label>City</label><input value="Pune (pilot region)" disabled></div>
        <div class="field"><label>PIN code *</label><input id="adPin" maxlength="6" value="${esc(c.addr.pin)}"></div>
      </div>
      <div class="fit-banner" style="margin-top:14px">${ic("truck","ic-18")}<span class="fb-t">Delivery to Pune & PCMC pincodes: <b>&nbsp;1–3 days&nbsp;</b> from local sellers. Heavy parts (engines, gearboxes) ship via surface cargo with manual freight quote.</span></div>
      <div style="display:flex;gap:10px;margin-top:18px">
        <button class="btn btn-line btn-md" data-action="co-back">Back</button>
        <button class="btn btn-acc btn-md" data-action="co-next" data-step="2">Continue ${ic("chevR","ic-16")}</button>
      </div></div>`;
  } else if(c.step===3){
    body = `<div class="co-card"><h3><span class="stepno">3</span> Payment method</h3>
      ${[["upi","bolt","UPI","GPay, PhonePe, Paytm — instant confirmation"],["card","card","Credit / Debit card","Visa, Mastercard, RuPay"],["nb","bank","Net banking","All major Indian banks"]].map(([k,icn,tt,ds])=>`
        <label class="pay-opt ${c.pay===k?"on":""}"><input type="radio" name="pay" value="${k}" ${c.pay===k?"checked":""}>
        <span class="pi">${ic(icn)}</span><span><b>${tt}</b><small>${ds}</small></span></label>`).join("")}
      <label class="pay-opt off"><input type="radio" disabled><span class="pi" style="background:var(--surface-2);color:var(--ink-3)">${ic("cash")}</span>
        <span><b>Cash on delivery</b><small>Coming after the pilot — enabled for eligible sellers, categories and pin codes based on fraud / RTO analysis.</small></span>
        <span class="tag badge b-gray" style="margin-left:auto">Post-pilot</span></label>
      <div style="display:flex;gap:10px;margin-top:16px">
        <button class="btn btn-line btn-md" data-action="co-back">Back</button>
        <button class="btn btn-acc btn-md" data-action="co-next" data-step="3">Review order ${ic("chevR","ic-16")}</button>
      </div></div>`;
  } else {
    const { groups } = cartTotals();
    body = `<div class="co-card"><h3><span class="stepno">4</span> Review & place order</h3>
      <div style="font-size:13.5px;color:var(--ink-2);margin-bottom:10px">${ic("phone","ic-14")} ${esc(c.phone)} (guest) &nbsp;·&nbsp; ${ic("pin","ic-14")} ${esc(c.addr.name)}, ${esc(c.addr.line)}, ${esc(c.addr.city)} ${esc(c.addr.pin)} &nbsp;·&nbsp; ${ic("card","ic-14")} ${({upi:"UPI",card:"Card",nb:"Net banking"})[c.pay]}</div>
      ${Object.entries(groups).map(([sid,g])=>{const s=seller(sid);return `
      <div class="seller-group" style="margin:10px 0">
        <div class="sg-head">${ic("box","ic-16")} ${esc(s.name)}<span class="badge b-gray">ships separately</span></div>
        ${g.map(l=>`<div class="cart-row" style="grid-template-columns:64px 1fr auto">
          <span class="art">${partPhoto(l.p)}</span>
          <div><div class="nm">${esc(l.p.name)}</div><div class="mt">Qty ${l.qty} · ${esc(l.p.brand)}</div></div>
          <b>${inr(l.price*l.qty)}</b></div>`).join("")}
      </div>`;}).join("")}
      <div style="display:flex;gap:10px;margin-top:16px">
        <button class="btn btn-line btn-md" data-action="co-back">Back</button>
        <button class="btn btn-acc btn-lg" data-action="place-order">${ic("check","ic-18")} ${t("place_order")} · ${inr(total)}</button>
      </div>
      <div class="bb-note" style="margin-top:12px">${ic("shield","ic-14")} Payment is captured only after sellers confirm stock. Sellers must accept within 4 business hours or the line auto-cancels with a full refund.</div>
    </div>`;
  }

  return `<div class="wrap-n" style="padding-top:26px">
    <h2 style="font-family:var(--disp);font-size:26px;margin-bottom:20px">Checkout</h2>
    ${stepBar}
    <div class="co-grid">
      <div>${body}</div>
      <div class="summary">
        <h3>Order summary</h3>
        <div class="sumrow"><span>${t("subtotal")}</span><b>${inr(items+whsl)}</b></div>
        ${whsl>0?`<div class="sumrow"><span>Garage wholesale</span><b style="color:var(--green)">−${inr(whsl)}</b></div>`:""}
        <div class="sumrow"><span>${t("freight")}</span><b class="${freight===0?"free":""}">${freight===0?"FREE":inr(freight)}</b></div>
        <div class="gst-note">GST included. Invoice with HSN codes is issued by each seller; the marketplace issues its own service invoice.</div>
        <div class="sumrow total"><span>${t("total")}</span><b>${inr(total)}</b></div>
        <div class="bb-note" style="margin-top:12px">${ic("shield","ic-14")} Wrong-fit part because of our fitment data? Free return pickup, full refund.</div>
      </div>
    </div>
  </div>`;
}

/* ---------- ORDERS ---------- */
function orderStatus(o){
  const idx = Math.max(...o.items.map(it=>it.statusIdx||0));
  const all6 = o.items.every(it=>it.statusIdx>=6);
  return { idx, all6, label: PKG_STATUS[idx] };
}
function vOrders(){
  const ords = S.orders||[];
  if(!ords.length) return `<div class="wrap"><div class="empty"><b>No orders yet</b><p>Orders you place in this demo appear here with live tracking.</p><a class="btn btn-acc btn-sm" href="#/search">Start shopping</a></div></div>`;
  return `<div class="wrap-n" style="padding-top:26px">
    <h2 style="font-family:var(--disp);font-size:26px;margin-bottom:20px">Your orders</h2>
    ${ords.map(o=>{ const st=orderStatus(o); const first=part(o.items[0].partId); const tot=(o.totals&&o.totals.total)||o.totals.items||o.items.reduce((a,b)=>a+b.price*b.qty,0); return `
    <div class="order-card">
      <div class="oc-head">
        <span class="oid">${o.id}</span><span class="odt">${esc(o.date)} · Guest</span>
        <span class="badge ${st.all6?"b-green":st.idx>=3?"b-blue":"b-gold"}" style="margin-left:auto">${st.all6?ic("check")+" ":""}${st.label}</span>
      </div>
      <div class="oc-body">
        ${first?`<span class="art">${partPhoto(first)}</span>`:""}
        <div style="flex:1;min-width:200px">
          <b style="font-size:14px">${esc(first?first.name:"Order")}</b>
          ${o.items.length>1?`<span style="color:var(--ink-3);font-size:13px"> &nbsp;+ ${o.items.length-1} more item${o.items.length>2?"s":""}</span>`:""}
          <div style="font-size:12.5px;color:var(--ink-3);margin-top:4px">${o.items.length} seller package${o.items.length>1?"s":""} · ${inr(tot)}</div>
        </div>
        <a class="btn btn-line btn-sm" href="#/order/${o.id}">${ic("truck","ic-14")} Track order</a>
        <button class="btn btn-ghost btn-sm" data-action="reorder" data-id="${o.id}">${ic("redo","ic-14")} Reorder</button>
        <button class="btn btn-ghost btn-sm" data-action="invoice" data-id="${o.id}">${ic("doc","ic-14")} Invoice</button>
      </div>
    </div>`; }).join("")}
  </div>`;
}

function vOrder(id, prm){
  const o = (S.orders||[]).find(x=>x.id===id);
  if(!o) return `<div class="wrap"><div class="empty"><b>Order not found</b><a class="btn btn-acc btn-sm" href="#/orders">All orders</a></div></div>`;
  const isNew = prm.get("new")==="1";
  const st = orderStatus(o);
  const total = (o.totals&&o.totals.total)||o.totals.items;
  const pkgMap = {};
  o.items.forEach(it => { (pkgMap[it.seller] = pkgMap[it.seller]||[]).push(it); });
  const etaDays = Math.max(0, 6-st.idx);
  return `<div class="wrap-n" style="padding-top:26px">
    ${isNew?`<div class="co-card" style="border:1.5px solid var(--green-line);background:linear-gradient(180deg,#F4FBF8,#fff);display:flex;gap:18px;align-items:center">
      <div class="success-check" style="margin:0"><svg viewBox="0 0 24 24"><path d="M20 6.5 9.5 17 4 11.5" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/></svg></div>
      <div style="flex:1"><h3 style="font-size:18px">Order placed — ${o.id}</h3>
      <p style="font-size:13.5px;color:var(--ink-2);margin-top:4px">Sellers have 4 business hours to accept. You'll get SMS / WhatsApp updates at every step.</p></div>
      <button class="btn btn-line btn-sm" data-action="invoice" data-id="${o.id}">${ic("doc","ic-14")} Invoice</button>
    </div>`:""}
    <div style="display:flex;align-items:center;gap:12px;margin:22px 0 18px;flex-wrap:wrap">
      <a class="btn btn-ghost btn-sm" href="#/orders">${ic("chevR","ic-14")} All orders</a>
      <h2 style="font-family:var(--disp);font-size:24px">${o.id}</h2>
      <span class="badge b-gray">${esc(o.date)}</span>
      <span class="badge ${st.all6?"b-green":st.idx>=3?"b-blue":"b-gold"}">${st.label}</span>
    </div>
    <div class="track-wrap">
      <div>
        <div class="pd-card" style="padding:22px 24px">
          <h3 style="font-size:15.5px;margin-bottom:18px;display:flex;align-items:center;gap:8px">${ic("truck","ic-18")} Shipment timeline</h3>
          <div class="tl">
            ${PKG_STATUS.map((sName,i)=>{
              const ts = i<st.idx ? new Date(o.placed + i*0.75*86400000).toLocaleString("en-IN",{day:"2-digit",month:"short",hour:"2-digit",minute:"2-digit"}) : "";
              return `
            <div class="tl-step ${i<st.idx?"":"pend"}">
              <span class="tl-dot ${i<st.idx?"done":i===st.idx?"now":""}">${i<st.idx?`<svg viewBox="0 0 24 24" class="ic">${ICONS.check}</svg>`:""}</span>
              <div style="display:flex;justify-content:space-between;gap:12px;align-items:baseline"><b>${sName}</b>${ts?`<span style="font-size:11.5px;color:var(--ink-3);white-space:nowrap">${ts}</span>`:""}</div>
              <span>${i<st.idx?"Completed":i===st.idx?"Current status":"Pending"}</span>
            </div>`;}).join("")}
          </div>
        </div>
        ${Object.entries(pkgMap).map(([sid,items])=>{ const s=seller(sid); const si=Math.max(...items.map(x=>x.statusIdx||0)); return `
        <div class="pkg-card">
          <div class="ph">${ic("box","ic-16")} Package from ${esc(s.name)}
            <span class="badge ${si>=6?"b-green":"b-blue"}" style="margin-left:auto">${PKG_STATUS[si]}</span></div>
          <div class="pkg-items">${items.map(it=>{const p=part(it.partId);return `<span class="pi">${esc(p?p.name:it.partId)} × ${it.qty} · ${inr(it.price*it.qty)}</span>`;}).join("")}</div>
          <div style="font-size:11.5px;color:var(--ink-3);margin-top:9px">${ic("truck","ic-12")} Courier: Delhivery Surface · AWB 4192-XXXX-${o.id.slice(-3)} · tracks per package</div>
        </div>`; }).join("")}
        <div class="bb-note" style="margin-top:14px">${ic("clock","ic-14")} Cancellations free until dispatch; after dispatch the published return-to-origin process applies, with freight liability per the order policy.</div>
      </div>
      <div>
        <div class="gauge-card">
          ${gauge(st.idx/6, st.idx>=6?"var(--green)":"var(--acc)")}
          <div class="gv">${st.idx>=6?"Delivered":etaDays===0?"Today":etaDays===1?"1 day":etaDays+" days"}</div>
          <div class="gl">Estimated delivery</div>
          <button class="sim-btn" data-action="sim-next" data-id="${o.id}">${ic("speed","ic-14")} Simulate next status (demo)</button>
        </div>
        <div class="pd-card" style="padding:18px 20px;margin-top:14px">
          <h3 style="font-size:14px;margin-bottom:10px">${ic("pin","ic-16")} Delivering to</h3>
          <p style="font-size:13.5px;color:var(--ink-2);line-height:1.6"><b>${esc(o.address.name)}</b><br>${esc(o.address.line)}<br>${esc(o.address.city)} ${esc(o.address.pin)}<br>${esc(o.address.phone)}</p>
          <h3 style="font-size:14px;margin:14px 0 8px">${ic("card","ic-16")} Payment</h3>
          <p style="font-size:13.5px;color:var(--ink-2)">${({upi:"UPI",card:"Card",nb:"Net banking"})[o.pay]||"UPI"} · ${inr(total)} · GST invoice issued</p>
          <button class="btn btn-line btn-sm btn-block" style="margin-top:14px" data-action="invoice" data-id="${o.id}">${ic("doc","ic-14")} Download invoice</button>
        </div>
      </div>
    </div>
  </div>`;
}

/* ---------- RFQ ---------- */
function vRfq(){
  if(S._rfqDone){ const rid = S._rfqDone; S._rfqDone=null;
    return `<div class="wrap-n"><div class="pd-card" style="max-width:560px;margin:60px auto;padding:36px;text-align:center">
      <div class="success-check"><svg viewBox="0 0 24 24"><path d="M20 6.5 9.5 17 4 11.5" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/></svg></div>
      <h2 style="font-family:var(--disp);font-size:22px">Request ${rid} received</h2>
      <p style="color:var(--ink-2);font-size:14px;margin:10px 0 18px">Our sourcing team and approved sellers respond within <b>one business day</b> with part numbers, prices and availability.</p>
      <div style="display:flex;gap:10px;justify-content:center"><a class="btn btn-acc btn-md" href="#/search">Browse catalogue</a><a class="btn btn-line btn-md" href="#/orders">My orders</a></div>
    </div></div>`;
  }
  const vehs = [ ...DEMO.vehicles.filter(v=>(S.saved||[]).includes(v.id)), ...(S.garageVeh||[]) ];
  return `<div class="wrap-n" style="padding-top:26px">
    <div class="crumbs"><a href="#/home">Home</a> ${ic("chevR","ic-12")} <b>Request a part</b></div>
    <div class="sect-head"><div><h2 style="font-family:var(--disp);font-size:26px">Request a hard-to-find part</h2>
      <p class="sub">For parts not in the catalogue — vintage models, slow-moving variants, bulk garage requirements. Routed to our sourcing team and approved sellers.</p></div></div>
    <div class="rfq-grid">
      <div class="pd-card" style="padding:24px">
        <div class="form-grid">
          <div class="field full"><label>Vehicle *</label>
            <select id="rqVeh">${vehs.map(v=>`<option value="${v.id}">${esc(vehName(v))} ${esc(v.variant)} ${esc(v.fuel)}</option>`).join("")}<option value="other">Other / not listed — I'll describe it</option></select></div>
          <div class="field"><label>Part name / number</label><input id="rqPart" placeholder="e.g. AC compressor 8000-XXXX"></div>
          <div class="field"><label>Quantity</label><input id="rqQty" type="number" min="1" value="1"></div>
          <div class="field full"><label>Details *</label><textarea id="rqDesc" placeholder="Symptoms, photos you have, new or refurbished acceptable, urgency…"></textarea></div>
          <div class="field full"><label>Photos (optional)</label>
            <button class="upload-box" data-action="rq-photo" style="width:100%">${ic("upload","ic-20")}<br><b>Upload photos</b><br>Old part photo + VIN plate helps us match exactly</button></div>
          <div class="field full"><label>Mobile *</label><input id="rqPhone" maxlength="10" placeholder="10-digit mobile"></div>
        </div>
        <button class="btn btn-acc btn-lg" style="margin-top:18px" data-action="rq-send">${ic("spark","ic-18")} Send request to sourcing team</button>
      </div>
      <div>
        <div class="pd-card" style="padding:22px">
          <h3 style="font-size:15.5px;margin-bottom:14px">What happens next</h3>
          <div class="tl">
            <div class="tl-step"><span class="tl-dot done">${`<svg viewBox="0 0 24 24" class="ic">${ICONS.check}</svg>`}</span><b>Request routed</b><span>Sourcing team + approved sellers for your vehicle's brand</span></div>
            <div class="tl-step"><span class="tl-dot now"></span><b>Quotes within 1 business day</b><span>Part numbers, condition, price, delivery estimate</span></div>
            <div class="tl-step"><span class="tl-dot"></span><b>You accept a quote</b><span>Order with GST invoice, fitment double-checked before dispatch</span></div>
          </div>
        </div>
        <div class="bb-note" style="margin-top:14px">${ic("shield","ic-14")} Safety-critical parts (airbag modules, brake master cylinders and other prohibited categories) are not sourced as used / refurbished, per the prohibited-parts list.</div>
      </div>
    </div>
  </div>`;
}

/* ---------- SELLER PORTAL ---------- */
const SELLER_ROWS = [
  {id:"SH-24331", part:"Front Brake Pad Set (Bosch)", qty:2, amt:2378, mins:192, buyer:"Kothrud Motors (Garage)"},
  {id:"SH-24334", part:"Battery 12V 35Ah (Exide)",     qty:1, amt:4650, mins:65,  buyer:"Guest · Pune 411038"}
];
const SELLER_LISTINGS = [
  {name:"Engine Oil Filter — Spin On", sku:"OF-16510M79", price:345, stock:38, sync:"5 min ago", bb:true},
  {name:"Front Brake Pad Set (4 Pcs)", sku:"BP-0986494", price:1189, stock:41, sync:"5 min ago", bb:true},
  {name:"Front Shock Absorber — Pair", sku:"SA-G5645",   price:3290, stock:16, sync:"12 min ago", bb:false},
  {name:"Radiator Coolant Hose — Upper", sku:"CH-16100", price:749,  stock:6,  sync:"12 min ago", bb:false},
  {name:"Tail Lamp Assembly — Right",   sku:"TL-33500",  price:3150, stock:2,  sync:"1 hr ago",   bb:true},
  {name:"Cabin Air Filter — Carbon",    sku:"CF-2740K",  price:649,  stock:0,  sync:"1 hr ago",   bb:false}
];
/* deterministic demo series */
function demoSeries(days, seed, base, spread){
  const out = [];
  let x = seed;
  for(let i = 0; i < days; i++){
    x = (x * 9301 + 49297) % 233280;
    const wave = Math.sin(i / 4.2) * spread * .4;
    out.push(Math.round(base + wave + (x / 233280) * spread));
  }
  return out;
}
function vSeller(){
  const done = S.accepted||[];
  const rows = SELLER_ROWS.filter(r => !done.includes(r.id));
  return `<div class="wrap dash">
    <div class="dash-head">
      <div><h1>Seller portal</h1>
      <p style="color:var(--ink-2);font-size:14px;margin-top:4px">${ic("gauge","ic-16")} AutoCare Pune · Anchor seller · GST verified · since 2019</p></div>
      <span class="badge b-gold" style="margin-left:auto">${ic("star")} Top seller — pilot cohort</span>
    </div>
    <div class="kpis">
      <div class="kpi"><span class="lbl">Today's orders</span><span class="val">14</span><span class="chg up">▲ 18% vs yesterday</span></div>
      <div class="kpi g2"><span class="lbl">GMV this month</span><span class="val">₹4.2L</span><span class="chg up">▲ 12% MTD</span></div>
      <div class="kpi g3"><span class="lbl">Acceptance rate</span><span class="val">96%</span><span class="chg up">SLA: 4 business hrs</span></div>
      <div class="kpi g4"><span class="lbl">Avg. dispatch time</span><span class="val">1.2d</span><span class="chg up">Target ≤ 2 days</span></div>
    </div>
    <div class="dash-grid">
      <div class="panel">
        <div class="ph">${ic("clock","ic-16")} Orders waiting acceptance <span class="right">${rows.length} pending</span></div>
        ${rows.length ? rows.map(r=>`
          <div class="q-row">
            <div class="q-main"><b>${r.id} · ${esc(r.part)} × ${r.qty}</b><small>${esc(r.buyer)} · ${inr(r.amt)}</small></div>
            <span class="sla" data-sla="${r.mins}">Accept within ${Math.floor(r.mins/60)}h ${String(r.mins%60).padStart(2,"0")}m</span>
            <div class="q-acts">
              <button class="btn btn-green btn-sm" data-action="sl-accept" data-id="${r.id}">Accept</button>
              <button class="btn btn-line btn-sm" data-action="sl-reject" data-id="${r.id}">Reject</button>
            </div>
          </div>`).join("")
        : `<div class="pb" style="color:var(--ink-3);font-size:13.5px">${ic("check","ic-16")} All caught up — no orders waiting.</div>`}
        <div class="pb" style="border-top:1px solid var(--line-2)">${ic("clock","ic-14")} <b>SLA:</b> accept or reject within 4 business hours on working days, or by next business morning for after-hours orders. Auto-cancel + refund on expiry.</div>
      </div>
      <div class="panel">
        <div class="ph">${ic("gauge","ic-16")} Performance</div>
        <div class="pb"><div class="gauges">
          <div class="mini-gauge">${gauge(.96,"var(--green)")}<div class="gv">96%</div><div class="gl">SLA compliance</div></div>
          <div class="mini-gauge">${gauge(.92,"var(--blue)")}<div class="gv">92%</div><div class="gl">On-time dispatch</div></div>
          <div class="mini-gauge">${gauge(.41,"var(--acc)")}<div class="gv">41%</div><div class="gl">Buy Box win rate</div></div>
        </div></div>
        <div class="pb" style="border-top:1px solid var(--line-2)">${ic("tag","ic-16")} <b>Category mix — units sold (30d)</b>
        ${chartDonut([ {l:"Filters",v:38},{l:"Brakes",v:26},{l:"Electrical",v:14},{l:"Suspension",v:9},{l:"Lamps",v:7} ], {label:"Category mix", center:"94", sub:"units"})}</div>
      </div>
    </div>
    <div class="dash-grid" style="margin-top:16px">
      <div class="panel" style="grid-column:1/-1">
        <div class="ph">${ic("speed","ic-16")} Revenue — last 14 days <span class="right" style="color:var(--green)">₹1.84L total · ▲ 12%</span></div>
        <div class="pb" style="padding-bottom:6px">${chartBars(demoSeries(14, 77, 11500, 7200).map((v,i) => ({l: i%2===0 ? String(i+1) : "", v, t:"₹"+(v/1000).toFixed(1)+"k"})), {label:"Revenue last 14 days", h:180})}</div>
      </div>
    </div>
    <div class="dash-grid" style="margin-top:16px">
      <div class="panel" style="grid-column:1/-1">
        <div class="ph">${ic("box","ic-16")} Listings & stock <span class="right">${ic("check","ic-14")} Stock synced from seller CSV / API</span></div>
        <div style="overflow-x:auto"><table class="dtable">
          <tr><th>Listing</th><th>SKU</th><th>Price</th><th>Stock</th><th>Last sync</th><th>Buy Box</th></tr>
          ${SELLER_LISTINGS.map(l=>`<tr>
            <td><b>${esc(l.name)}</b></td><td>${esc(l.sku)}</td><td>${inr(l.price)}</td>
            <td><span class="stock-pill ${l.stock===0?"out":l.stock<8?"low":""}"><i></i>${l.stock===0?"Out of stock":l.stock+" units"}</span></td>
            <td style="color:var(--ink-3)">${esc(l.sync)}</td>
            <td>${l.bb?`<span class="badge b-green">${ic("check")} Won</span>`:`<span class="badge b-gray">—</span>`}</td>
          </tr>`).join("")}
        </table></div>
        <div class="pb" style="border-top:1px solid var(--line-2);color:var(--ink-3);font-size:12.5px">Daily stock sync minimum for standard sellers; high-volume sellers use hourly API sync. Stock is re-checked at checkout to prevent oversells.</div>
      </div>
    </div>
    <div class="dash-grid">
      <div class="panel">
        <div class="ph">${ic("cash","ic-16")} Payouts</div>
        <div class="pb">
          <div class="sumrow"><span>Next payout <small style="color:var(--ink-3)">(Fri, 27 Nov)</small></span><b style="font-family:var(--disp);font-size:18px">₹84,320</b></div>
          <div class="sumrow"><span>Settlement cycle</span><b>T+3 after delivery</b></div>
          <div class="sumrow"><span>On hold — open warranty claim</span><b style="color:var(--gold)">₹3,150 (1 line only)</b></div>
          <div class="gst-note" style="margin:12px 0">${ic("doc","ic-14")} GST TCS <b>0.5% (indicative)</b> — final rate pending tax adviser sign-off before go-live. ${tip("The draft 0.5% TCS figure from the blueprint is not confirmed. Written GST/tax advice is a go-live dependency.")}</div>
          <button class="btn btn-line btn-sm btn-block" data-action="stmt">${ic("doc","ic-14")} View settlement statement</button>
        </div>
      </div>
      <div class="panel">
        <div class="ph">${ic("spark","ic-16")} Growth</div>
        <div class="pb" style="display:flex;flex-direction:column;gap:12px">
          <div class="bb-note">${ic("star","ic-14")} <b>Buy Box tips:</b> verify fitment for 12 more SKUs to raise eligibility; keep stock > 5 units on fast movers.</div>
          <div class="bb-note">${ic("wrench","ic-14")} <b>Refurbished pilot:</b> apply for the certified-refurbished programme (27-point inspection, Grade A/B) — opens for alternators and starters.</div>
          <div class="bb-note">${ic("user","ic-14")} <b>Staff accounts:</b> add inventory and dispatch staff with role-based permissions (owner approval required).</div>
        </div>
      </div>
    </div>
  </div>`;
}

/* ---------- ADMIN ---------- */
const KYC_ROWS = [
  {id:"k1", name:"Bhagyalaxmi Auto Spares", type:"Distributor · Pune", docs:"PAN, GST, bank proof, dealership letter"},
  {id:"k2", name:"Servo Refurb Works",     type:"Refurbisher · Pimpri", docs:"PAN, GST, testing capability details"},
  {id:"k3", name:"Krishna Salvage Traders",type:"Recycler · Nashik",    docs:"PAN, GST, authorisation + auction invoices"}
];
const FIT_ROWS = [
  {id:"f1", part:"P04 · Front Brake Pad Set", issue:"Compatibility for Swift DDiS disputed by 2 garages", action:"Review mapping"},
  {id:"f2", part:"P12 · ABS Wheel Speed Sensor", issue:"Nexon petrol variant range needs split (2019–2020 vs 2021+)", action:"Approve correction"}
];
const ZERO_ROWS = [ ["wiper blade Nexon",34], ["turbo hose Ertiga",21], ["i20 fog lamp bezel",17] ];
const OPS_ROWS = [ ["Orders today",96],["Payment failures",6],["Seller acceptance (SLA)",94],["Dispatch delays",3],["Cancellations",5],["Returns raised",8],["Support backlog",21] ];
function vAdmin(){
  const done = S.adminDone||[];
  const gmvSeries = demoSeries(30, 41, 52000, 26000);
  const topSellers = [...DEMO.sellers].map((s,i) => ({...s, gmv: Math.round(920000/(i+1.4))})).slice(0,6);
  const maxG = topSellers[0].gmv;
  return `<div class="wrap dash">
    <div class="dash-head">
      <div><h1>Admin console</h1>
      <p style="color:var(--ink-2);font-size:14px;margin-top:4px">${ic("pin","ic-16")} Maharashtra pilot · Pune & PCMC · ops snapshot</p></div>
      <span class="badge b-navy" style="margin-left:auto">${ic("shield")} Role: super admin</span>
    </div>
    <div class="kpis">
      <div class="kpi"><span class="lbl">GMV this month ${tip("GMV = value of confirmed merchandise orders before marketplace commission. Excludes taxes, shipping, discounts, cancellations and refunds. One consistent formula across all reports.")}</span><span class="val">₹18.4L</span><span class="chg up">▲ 12% vs Oct</span></div>
      <div class="kpi g2"><span class="lbl">Orders</span><span class="val">1,240</span><span class="chg up">▲ 9% MTD</span></div>
      <div class="kpi g3"><span class="lbl">Active sellers</span><span class="val">34</span><span class="chg up">Target 25–40 by day 90</span></div>
      <div class="kpi g4"><span class="lbl">Live SKUs</span><span class="val">2,860</span><span class="chg up">Path to 5,000+</span></div>
    </div>
    <div class="dash-grid" style="margin-top:16px">
      <div class="panel" style="grid-column:1/-1">
        <div class="ph">${ic("speed","ic-16")} GMV trend — last 30 days <span class="right">${ic("doc","ic-14")} ₹ thousands / day</span></div>
        <div class="pb">${chartArea(gmvSeries.map((v,i) => ({l:"Day "+(i+1), v, t:"₹"+(v/1000).toFixed(1)+"k"})), {label:"GMV trend 30 days", h:200})}</div>
      </div>
    </div>
    <div class="dash-grid">
      <div class="panel">
        <div class="ph">${ic("user","ic-16")} Seller KYC approvals <span class="right">${KYC_ROWS.length-done.filter(d=>d.startsWith("k")).length} pending</span></div>
        ${KYC_ROWS.filter(r=>!done.includes(r.id)).map(r=>`
        <div class="q-row">
          <div class="q-main"><b>${esc(r.name)}</b><small>${esc(r.type)} · ${esc(r.docs)}</small></div>
          <div class="q-acts">
            <button class="btn btn-green btn-sm" data-action="adm-approve" data-id="${r.id}">Approve</button>
            <button class="btn btn-line btn-sm" data-action="adm-reject" data-id="${r.id}">Escalate</button>
          </div>
        </div>`).join("") || `<div class="pb" style="color:var(--ink-3);font-size:13.5px">${ic("check","ic-16")} Queue clear.</div>`}
        <div class="pb" style="border-top:1px solid var(--line-2);font-size:12px;color:var(--ink-3)">${ic("shield","ic-14")} Salvage/recycler approvals escalate to compliance; gateway KYC is a separate payment-provider process.</div>
      </div>
      <div class="panel">
        <div class="ph">${ic("wrench","ic-16")} Fitment corrections <span class="right">Engineering review</span></div>
        ${FIT_ROWS.map(r=>`
        <div class="q-row">
          <div class="q-main"><b>${esc(r.part)}</b><small>${esc(r.issue)}</small></div>
          <div class="q-acts"><button class="btn btn-navy btn-sm" data-action="toast" data-msg="Correction routed to automotive engineering review (demo)">${esc(r.action)}</button></div>
        </div>`).join("")}
        <div class="pb" style="border-top:1px solid var(--line-2);font-size:12px;color:var(--ink-3)">${ic("shield","ic-14")} Safety-critical fitment changes block checkout until verified.</div>
      </div>
    </div>
    <div class="dash-grid" style="margin-top:16px">
      <div class="panel">
        <div class="ph">${ic("search","ic-16")} Zero-result searches <span class="right">Catalogue gaps</span></div>
        <table class="dtable"><tr><th>Search term</th><th>Zero-result events (30d)</th><th>Action</th></tr>
          ${ZERO_ROWS.map(([term,n])=>`<tr><td><b>${esc(term)}</b></td><td>${n}</td><td><span class="badge b-gold">Gap flagged to catalogue team</span></td></tr>`).join("")}
        </table>
      </div>
      <div class="panel">
        <div class="ph">${ic("gauge","ic-16")} Daily ops snapshot</div>
        <table class="dtable"><tr><th>Metric</th><th>Today</th></tr>
          ${OPS_ROWS.map(([k,v])=>`<tr><td>${esc(k)}</td><td><b>${v}</b></td></tr>`).join("")}
        </table>
      </div>
    </div>
    <div class="dash-grid" style="margin-top:16px">
      <div class="panel" style="grid-column:1/-1">
        <div class="ph">${ic("star","ic-16")} Top sellers — GMV leaderboard <span class="right">Last 30 days</span></div>
        <div class="pb" style="display:flex;flex-direction:column;gap:11px">
          ${topSellers.map((s,i) => `<div class="lb-row">
            <span class="lb-rank r${i+1}">${i+1}</span>
            <div style="flex:1;min-width:0"><b>${esc(s.name)}</b><small style="color:var(--ink-3)"> · ${esc(s.city)} · ★ ${s.rating}</small>
              <div class="lb-track"><i style="width:${Math.round(s.gmv/maxG*100)}%"></i></div></div>
            <b style="font-family:var(--disp)">₹${(s.gmv/100000).toFixed(2)}L</b>
          </div>`).join("")}
        </div>
      </div>
    </div>
    <div class="bb-note" style="margin-top:16px">${ic("doc","ic-14")} <b>Compliance notes:</b> GST TCS 0.5% shown anywhere in console is <b>indicative only</b> pending tax-adviser sign-off. Prohibited-parts list enforced on all refurbished listings: airbag modules, seat-belt pretensioners, used brake hydraulics. High-value refunds, bank changes and seller reinstatements require dual approval.</div>
  </div>`;
}

/* ---------- WISHLIST ---------- */
function vWishlist(){
  const items = (S.wishlist||[]).map(part).filter(Boolean);
  return `<div class="wrap">
    <div class="crumbs"><a href="#/home">Home</a> ${ic("chevR","ic-12")} <b>Wishlist</b></div>
    <div class="sect-head" style="margin-top:4px"><div><h2 style="font-family:var(--disp);font-size:26px">${ic("heartOn","ic-22")} Wishlist</h2>
      <p class="sub">${items.length} saved part${items.length!==1?"s":""} — price drops and stock alerts would appear here in production.</p></div>
      ${items.length?`<button class="btn btn-acc btn-sm" data-action="wish-all-cart">${ic("cart","ic-14")} Add all to cart</button>`:""}</div>
    ${items.length ? `<div class="p-grid">${items.map(card).join("")}</div>`
      : `<div class="empty">${ic("heart","ic-22")}<b>Your wishlist is empty</b><p>Tap the heart on any part to save it here for later.</p><a class="btn btn-acc btn-sm" href="#/search">Browse catalogue</a></div>`}
  </div>`;
}

/* ---------- COMPARE ---------- */
function vCompare(){
  const items = (S.compare||[]).map(part).filter(Boolean);
  const v = veh(S.activeVeh);
  const row = (label, cells) => `<tr><th>${label}</th>${cells.map(c=>`<td>${c}</td>`).join("")}</tr>`;
  return `<div class="wrap-n">
    <div class="crumbs"><a href="#/home">Home</a> ${ic("chevR","ic-12")} <b>Compare</b></div>
    <div class="sect-head" style="margin-top:4px"><div><h2 style="font-family:var(--disp);font-size:26px">${ic("scale","ic-22")} Compare parts</h2>
      <p class="sub">Up to 3 parts side by side — fitment for your <b>${esc(v ? vehName(v) : "—")}</b> is highlighted.</p></div>
      ${items.length?`<button class="btn btn-line btn-sm" data-action="cmp-clear">${ic("trash","ic-14")} Clear all</button>`:""}</div>
    ${items.length ? `<div style="overflow-x:auto"><table class="cmp-table">
      ${row("Part", items.map(p=>`<div class="cmp-art">${partPhoto(p)}</div><b style="font-size:13.5px">${esc(p.name)}</b><div><button class="rm" data-action="cmp" data-pid="${p.id}">${ic("x","ic-12")} Remove</button></div>`))}
      ${row("Best price", items.map(p=>`<b style="font-family:var(--disp);font-size:17px;color:var(--acc)">${inr(Math.min(...p.offers.map(o=>o.price)))}</b> <small style="color:var(--ink-3)">MRP ${inr(p.mrp)}</small>`))}
      ${row("Rating", items.map(p=>stars(p.rating,p.reviews)))}
      ${row("Brand", items.map(p=>esc(p.brand)))}
      ${row("OEM number", items.map(p=>esc(p.oem)))}
      ${row("Category", items.map(p=>esc((DEMO.categories.find(c=>c.id===p.cat)||{}).name||"")))}
      ${row("Fits your car", items.map(p=>{ const f=fitsVeh(p,v); return f.fit?`<span class="badge b-green">${ic("check","ic-14")} Fits</span>`:f.why==="fuel"?`<span class="badge b-gold">${ic("x","ic-14")} ${esc(p.fuel)} only</span>`:`<span class="badge b-gray">${ic("x","ic-14")} Not listed</span>`; }))}
      ${row("Offers", items.map(p=>`${p.offers.length} sellers`))}
      ${row("Fastest delivery", items.map(p=>`${Math.min(...p.offers.map(o=>o.eta))} day${Math.min(...p.offers.map(o=>o.eta))>1?"s":""}`))}
      ${row("Warranty", items.map(p=>esc(p.warranty)))}
      ${row("Conditions", items.map(p=>[...new Set(p.offers.map(o=>o.cond))].join(" + ")))}
      ${row("Buy", items.map(p=>`<a class="btn btn-acc btn-sm" href="#/product/${p.id}" style="width:100%">View offers</a>`))}
    </table></div>`
    : `<div class="empty">${ic("scale","ic-22")}<b>Nothing to compare yet</b><p>Tap the balance icon on any part card to add it here (up to 3).</p><a class="btn btn-acc btn-sm" href="#/search">Browse catalogue</a></div>`}
  </div>`;
}
