/* Fixit Drive v3 — views part 1: home, search, product */
"use strict";
const VIEWS = {};

/* ---------------- shared components ---------------- */
function condChips(p, max) {
  return p.conds.slice(0, max || 3).map(c => `<span class="chip ${condCls(c)}">${esc(condLabel(c))}</span>`).join("");
}
function card(p, o) {
  o = o || {};
  const veh = activeVeh();
  const fit = veh ? fitsPart(p, veh) : null;
  const picked = o.pick || FDCommerce.offer(p,o.condition,o.seller);
  if(!picked)return "";
  const best = picked.o, oi = picked.i, displayPrice = best.price;
  const productUrl = "#/product/" + encodeURIComponent(p.id) + "?" + new URLSearchParams({cond:best.cond,seller:best.seller}).toString();
  const deal = p.opts.deal || 0;
  const wished = S.wish.includes(p.id);
  const cmpd = S.cmp.includes(p.id);
  return `<article class="pcard rv ${o.cls || ""}" data-pid="${p.id}" style="--d:${(o.i % 8) * 60}ms">
    <a class="pc-img" href="${productUrl}" aria-label="${esc(p.name)}">
      <img src="img/${esc(p.img)}.jpg" alt="Representative catalogue image: ${esc(p.name)}" loading="lazy" onerror="this.hidden=true;this.nextElementSibling.hidden=false"><span class="fd-card-no-image" hidden>Image unavailable</span>
      ${deal ? `<span class="pc-deal">-${deal}%</span>` : ""}
      ${p.opts.sponsored ? `<span class="pc-spn">${t("sponsored")}</span>` : ""}
      ${p.opts.new ? `<span class="pc-new">${t("new_badge")}</span>` : ""}
    </a>
    <div class="pc-acts">
      <button class="pc-ic ${wished ? "on" : ""}" data-action="wish" data-id="${p.id}" aria-label="Wishlist" title="${t("nav_wishlist")}">
        <svg viewBox="0 0 24 24" class="ic ic-16"><path d="M12 20s-7.5-4.6-9.3-9A5.2 5.2 0 0 1 12 6.5 5.2 5.2 0 0 1 21.3 11c-1.8 4.4-9.3 9-9.3 9Z" fill="${wished ? "currentColor" : "none"}" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round"/></svg>
      </button>
      <button class="pc-ic ${cmpd ? "on" : ""}" data-action="cmp" data-id="${p.id}" aria-label="Compare" title="${t("nav_compare")}">
        <svg viewBox="0 0 24 24" class="ic ic-16"><path d="M4 7h7M4 17h7m2-10h7m-7 10h7M4 7l2.5-2.5M4 7l2.5 2.5M4 17l2.5-2.5M4 17l2.5 2.5m8.5-13L17.5 4M15 7l2.5 2.5M15 17l2.5-2.5M15 17l2.5 2.5" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg>
      </button>
    </div>
    <div class="pc-body">
      <div class="pc-cats">${`<span class="chip ${condCls(best.cond)}">${esc(condLabel(best.cond))}</span>`}${p.opts.expert ? `<span class="chip c-exp">${t("expert_ok")}</span>` : ""}</div>
      <a class="pc-name" href="${productUrl}">${esc(p.name)}</a>
      <div class="pc-brand">${esc(p.brand)}<span class="pc-oem">REF / ${esc(p.oem)}</span></div>
      <div class="pc-rate"><span class="fd-part-ref">${p.offers.length} ${p.offers.length===1?"dealer offer":"dealer offers"} available in catalogue</span></div>
      <div class="pc-price">
        <b>${fmt(displayPrice)}</b>${p.mrp > displayPrice && !o.condition ? `<s>${fmt(p.mrp)}</s><em>${t("you_save")} ${fmt(p.mrp - displayPrice)}</em>` : ""}
      </div>
      <div class="pc-meta">
        <span class="pc-eta"><svg viewBox="0 0 24 24" class="ic ic-12"><path d="M13 2 4 14h6l-1 8 9-12h-6l1-8Z" fill="currentColor"/></svg>${etaLabel(best.eta)}</span>
        <span class="pc-stock ${best.stock <= 5 ? "low" : ""}">${best.stock<=0?"Out of stock":best.stock <= 5 ? t("low_stock") : t("in_stock")}</span>
        ${fit === true ? `<span class="pc-fit ok">Model match · ${esc(veh.model)}</span>` : fit === false ? `<span class="pc-fit no">✕ ${t("not_fit")}</span>` : ""}
      </div>
      <div class="fd-card-tools"><button type="button" data-action="fd-quick" data-id="${esc(p.id)}" data-oi="${oi}">Quick view</button><button type="button" data-action="fd-watch" data-id="${esc(p.id)}" aria-pressed="${!!(S.priceWatch||{})[p.id]}">${(S.priceWatch||{})[p.id]?"Watching":"Watch price"}</button></div>
      <div class="pc-row">
        <span class="pc-offers">${esc(best.wty||"Warranty not specified")}</span>
        <button class="btn btn-cart" data-action="add-cart" data-id="${p.id}" data-oi="${oi}" ${best.stock<=0||fit===false?"disabled":""}>${t("add_cart")}</button>
      </div>
    </div>
  </article>`;
}
function sectionHead(kicker, title, link, linkTxt) {
  return `<div class="sec-head rv">
    <div><span class="sec-kick">${kicker}</span><h2>${title}</h2></div>
    ${link ? `<a class="sec-link" href="${link}">${linkTxt || t("view_all")} <svg viewBox="0 0 24 24" class="ic ic-14"><path d="M5 12h14m-6-6 6 6-6 6" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg></a>` : ""}
  </div>`;
}

/* ---------------- vehicle selector ---------------- */
/* Devanagari aliases: Marathi/Hindi users type टाटा / मारुती — map to Latin brand names */
const CBX_ALIAS = {
  "Maruti Suzuki": "मारुती सुजुकी मारुती",
  "Hyundai": "हुंडई ह्युंडई हुंडे",
  "Tata": "टाटा",
  "Mahindra": "महिंद्रा",
  "Honda": "होंडा",
  "Toyota": "टोयोटा",
  "Kia": "किआ",
  "MG": "एमजी मॉरिस गैरेज",
  "Volkswagen": "वोक्सवैगन फोक्सवैगन",
  "Skoda": "स्कोडा",
  "Renault": "रेनो",
  "Nissan": "निसान",
  "Datsun": "डैटसन",
  "Ford": "फोर्ड",
  "Fiat": "फिएट",
  "Jeep": "जीप",
  "Citroen": "सिट्रोएन",
  "Chevrolet": "शेवरले",
  "Mercedes-Benz": "मर्सिडीज बेंज",
  "BMW": "बीएमडब्ल्यू बीएम",
  "Audi": "ऑडी"
};
/* lightweight Devanagari → Latin transliteration (fallback for models etc.) */
function dev2lat(s) {
  const M = { "अ":"a","आ":"a","इ":"i","ई":"i","उ":"u","ऊ":"u","ए":"e","ऐ":"ai","ओ":"o","औ":"au","क":"k","ख":"k","ग":"g","घ":"g","च":"c","छ":"ch","ज":"j","झ":"j","ट":"t","ठ":"t","ड":"d","ढ":"d","ण":"n","त":"t","थ":"t","द":"d","ध":"d","न":"n","प":"p","फ":"ph","ब":"b","भ":"b","म":"m","य":"y","र":"r","ल":"l","व":"v","श":"sh","ष":"sh","स":"s","ह":"h","क्ष":"ksh","ज्ञ":"gy","ा":"a","ि":"i","ी":"i","ु":"u","ू":"u","े":"e","ै":"ai","ो":"o","ौ":"au","ं":"n","ँ":"n","ॅ":"e","ॉ":"o","ृ":"ri","्":"" };
  let out = "";
  for (const ch of String(s || "")) out += (M[ch] !== undefined ? M[ch] : ch);
  return out;
}
/* searchable combobox (brand + model): native <select> is unusable with 21 brands /
   100+ models — replaced with a type-ahead filterable dropdown (boodmo/Amazon pattern) */
function cbxBox(key, val, opts, disabled) {
  const lbl = t("sel_" + key);
  const ph = key === "brand" ? t("srch_brand") : t("srch_model");
  const cur = val ? esc(val) : `<span class="cbx-ph">${esc(lbl)}</span>`;
  return `<div class="cbx${disabled ? " cbx-off" : ""}" data-cbx="${key}">
    <button type="button" class="cbx-btn${val ? " has-val" : ""}" data-action="cbx-open" data-k="${key}"${disabled ? " disabled" : ""} aria-haspopup="listbox" aria-expanded="false">
      <span class="cbx-val">${cur}</span>
      <svg viewBox="0 0 24 24" class="ic ic-14"><path d="m6 9 6 6 6-6" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>
    </button>
    <div class="cbx-pop" hidden>
      <div class="cbx-head"><span>${esc(lbl)}</span><button type="button" class="cbx-x" data-action="cbx-close" aria-label="Close">✕</button></div>
      <div class="cbx-srch">
        <svg viewBox="0 0 24 24" class="ic ic-14"><circle cx="11" cy="11" r="7" fill="none" stroke="currentColor" stroke-width="2"/><path d="m20 20-3.5-3.5" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>
        <input type="text" data-cbx-in="${key}" placeholder="${esc(ph)}" autocomplete="off" spellcheck="false">
      </div>
      <div class="cbx-list" role="listbox">${opts.map(v => `<button type="button" class="cbx-opt${val === v ? " sel" : ""}" data-action="cbx-pick" data-k="${key}" data-v="${esc(v)}" data-alias="${esc(CBX_ALIAS[v] || "")}" role="option">${esc(v)}</button>`).join("")}</div>
      <div class="cbx-none" hidden>${esc(t("cbx_none"))}</div>
    </div>
  </div>`;
}
function vehSelector(id) {
  const d = S.fitDraft || {};
  const makes = Object.keys(DB.carDB);
  const models = d.brand ? (DB.carDB[d.brand] || []) : [];
  const mdl = models.find(m => m.m === d.model);
  const years = [];
  if (mdl) for (let y = mdl.y[1]; y >= mdl.y[0]; y--) years.push(y);
  return `<div class="vsel" id="${id}">
    <div class="vsel-grid">
      <label><span>${t("sel_brand")}</span>
        ${cbxBox("brand", d.brand || "", makes, false)}
      </label>
      <label><span>${t("sel_model")}</span>
        ${cbxBox("model", d.model || "", models.map(m => m.m), !d.brand)}
      </label>
      <label><span>${t("sel_year")}</span>
        <select data-action="fit-year" ${d.model ? "" : "disabled"}><option value="">${t("sel_year")}</option>${years.map(y => `<option ${+d.year === y ? "selected" : ""}>${y}</option>`).join("")}</select>
        <svg viewBox="0 0 24 24" class="ic ic-14"><path d="m6 9 6 6 6-6" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>
      </label>
      <label><span>${t("sel_fuel")}</span>
        <select data-action="fit-fuel" ${d.model ? "" : "disabled"}><option value="">${t("sel_fuel")}</option>${(mdl ? mdl.f : []).map(f => `<option ${d.fuel === f ? "selected" : ""}>${esc(f)}</option>`).join("")}</select>
        <svg viewBox="0 0 24 24" class="ic ic-14"><path d="m6 9 6 6 6-6" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>
      </label>
    </div>
    <div class="vsel-foot">
      <button class="btn btn-acc btn-block" data-action="fit-find" ${d.brand && d.model && d.year && d.fuel ? "" : "disabled"}>${t("hero_find")}</button>
      <button class="vsel-vin" data-action="vin-modal">${t("vin_beta")}</button>
    </div>
  </div>`;
}

/* ---------------- HOME ---------------- */
VIEWS.home = function () {
  const deals = DB.parts.filter(p => p.opts.deal).slice(0, 10);
  const dealIds = new Set(DB.parts.filter(p => p.opts.deal).map(p => p.id));
  const featured = DB.parts.filter(p => p.opts.sponsored && !dealIds.has(p.id)).slice(0, 4)
    .concat(DB.parts.filter(p => !p.opts.sponsored && !dealIds.has(p.id) && p.rating >= 4.7).slice(0, 6));
  const refurbs = FDCommerce.refurbished(DB.parts);
  const brands = Object.keys(DB.carDB);
  return `
  <section class="hero fd-hero fd-signature-hero" id="fd-home-top">
    <div class="hero-bg" aria-hidden="true"></div><div class="fd-road-grid" aria-hidden="true"></div>
    <div class="hero-in">
      <div class="hero-l">
        <span class="fd-kicker"><i></i> AUTOMOTIVE PARTS MARKETPLACE</span>
        <h1>${S.lang === "hi" ? "अपनी कार के लिए सही पार्ट खोजें।" : S.lang === "mr" ? "आपल्या कारसाठी योग्य भाग शोधा." : "Find the right part for your car."}</h1>
        <p class="hero-sub">${S.lang === "hi" ? "वाहन चुनें, पार्ट नंबर खोजें और डीलर के ऑफर की तुलना करें।" : S.lang === "mr" ? "वाहन निवडा, भाग क्रमांक शोधा आणि विक्रेत्यांच्या ऑफरची तुलना करा." : "Choose your vehicle, search by part number and compare dealer offers in one place."}</p>
        <div class="fd-finder">
          <div class="fd-finder-label">Select your vehicle</div>${activeVeh()?`<a class="fd-hero-active" href="#/search?fit=1">Shop ${esc(vehLabel(activeVeh()))} →</a>`:""}
          <div class="hero-sel">${vehSelector("heroSel")}</div>
          <form id="heroSearch" class="fd-search" role="search">
            <label for="heroQuery">Part name or OEM number</label>
            <div><input type="search" id="heroQuery" placeholder="e.g. headlamp, brake pads or OEM number" autocomplete="off"><button type="submit" class="btn btn-acc">Search parts</button></div>
          </form>
          <small class="fd-finder-note">Select your car to filter catalogue matches, or search by reference number.</small>
        </div>
        <div class="hero-chips"><span>Compare dealer offers</span><span>Condition &amp; warranty</span><span>Model-level fitment</span></div>
      </div>
      <aside class="fd-signature-side" aria-label="Explore automotive systems">
        ${fdVehicleHero()}
        <div class="fd-hero-system-panel"><div class="fd-hero-system-title"><b>Start with a system</b><a href="#/search">All parts →</a></div><div class="fd-hero-system-grid">${["engine","brakes","suspension","electrical"].map(key=>DB.cats.find(c=>c.id===key)).filter(Boolean).map(c=>`<a href="#/search?cat=${esc(c.id)}"><img src="img/${esc(c.img)}.jpg" alt="" loading="lazy"><span>${esc(catName(c.id))}</span><span aria-hidden="true">↗</span></a>`).join("")}</div></div>
      </aside>
    </div>
  </section>

  <section class="fd-service-strip wrap" aria-label="Shopping tools">
    <a href="#/garage"><span class="fd-service-icon" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M3 14 5 7h14l2 7v5h-3v-2H6v2H3z M3 14h18 M7 14v1 M17 14v1"/></svg></span><div><b>My Garage</b><small>Save and manage your vehicles</small></div><span>↗</span></a>
    <a href="#/compare"><span class="fd-service-icon" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M4 7h16 M15 3l5 4-5 4 M20 17H4 M9 13l-5 4 5 4"/></svg></span><div><b>Compare parts</b><small>Find the right offer for your car</small></div><span>↗</span></a>
    <a href="#/orders"><span class="fd-service-icon" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M3 5h12v12H3z M15 9h4l3 4v4h-7 M6 19h1 M18 19h1"/></svg></span><div><b>Order tracking</b><small>View orders and shipment updates</small></div><span>↗</span></a>
    <a href="#/rfq"><span class="fd-service-icon" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M4 4h16v16H4z M8 9h8 M8 13h5 M8 17h8"/></svg></span><div><b>Request a part</b><small>Search for hard-to-find replacements</small></div><span>↗</span></a>
  </section>

  ${fdCarExplorer()}
  ${fdGarageHome()}
  <section class="wrap fd-category-section" id="fd-home-systems">
    ${sectionHead(t("h_cat_sub"), t("h_cat"), "#/search")}
    <div class="cat-grid fd-system-grid">
      ${DB.cats.map((c, i) => `<a class="cat-tile rv" href="#/search?cat=${c.id}" style="--d:${i * 40}ms">
        <img src="img/${c.img}.jpg" alt="" loading="lazy" onerror="this.onerror=null;this.src='img/P03.jpg'">
        <b>${esc(catName(c.id))}</b><span>${esc(c.note)}</span><i class="ct-go"></i>
      </a>`).join("")}
    </div>
  </section>

  <section class="wrap fd-feature-band" id="fd-home-collections">
    <div class="fd-editorial-grid">
      <a class="fd-editorial fd-editorial-main" href="#/search?cond=OEM" style="--fd-photo:url('img/W2.jpg')"><div><small>REPLACEMENT PARTS</small><h2>Explore OEM parts</h2><p>Search by manufacturer reference and vehicle.</p><span>Explore collection →</span></div></a>
      <a class="fd-editorial" href="#/search?cond=OES" style="--fd-photo:url('img/W4.jpg')"><div><small>ALTERNATIVE OPTIONS</small><h2>Explore OES parts</h2><span>Browse parts →</span></div></a>
      <a class="fd-editorial" href="#/search?cond=REFA" style="--fd-photo:url('img/W5.jpg')"><div><small>CONDITION &amp; VALUE</small><h2>Refurbished parts</h2><span>Browse parts →</span></div></a>
    </div>
  </section>

  <section class="wrap fd-home-products" id="fd-home-offers">
    ${sectionHead(t("gst_inc"), t("h_deals"), "#/search?sort=deal")}
    <div class="rail" id="dealsRail">
      ${deals.map((p, i) => card(p, { i })).join("")}
    </div>
  </section>

  <section class="wrap">
    ${sectionHead("Sponsored + top rated · " + t("sort_feat"), t("h_feat"), "#/search")}
    <div class="pgrid">
      ${featured.slice(0, 10).map((p, i) => card(p, { i })).join("")}
    </div>
  </section>

  <section class="refurb-band fd-refurb-signature" id="fd-home-refurb">
    <div class="wrap">
      <div class="sec-head rv"><div><span class="sec-kick">${t("trust_chip_insp")}</span><h2>${t("h_refurb")}</h2></div>
        <a class="sec-link" href="#/search?cond=REFA">${t("view_all")}</a></div>
      <p class="refurb-sub rv">${t("h_refurb_sub")}</p><div class="fd-refurb-intro"><span><b>Grade A</b> · Compare condition, warranty and inspection evidence</span><a href="#/search?cond=REFA&amp;stock=1">Browse available offers →</a></div>
      <div class="grade-grid">
        <div class="grade-card gA rv" style="--d:0ms"><span class="gbadge">A</span><b>${t("h_gradea")}</b><p>${t("h_gradea_d")}</p></div>
        <div class="grade-card gB rv" style="--d:90ms"><span class="gbadge">B</span><b>${t("h_gradeb")}</b><p>${t("h_gradeb_d")}</p></div>
        <div class="grade-card gC rv" style="--d:180ms"><span class="gbadge">C</span><b>${t("h_gradec")}</b><p>${t("h_gradec_d")}</p></div>
      </div>
      <div class="pgrid fd-refurb-grid">
        ${refurbs.map((p, i) => card(p, { i, condition:"REFA" })).join("")}
      </div>
    </div>
  </section>

  ${fdMaintenanceHome()}
  ${fdBuyingTools()}
  ${fdSystemDirectory()}
  <section class="wrap">
    ${sectionHead(t("footer_shop"), t("h_shopbrand"))}
    <div class="fd-brand-grid">${brands.map(b => `<button type="button" data-action="home-make" data-make="${esc(b)}">${esc(b)}<span aria-hidden="true">↗</span></button>`).join("")}</div>
  </section>

  <section class="how-band">
    <div class="wrap">
      ${sectionHead("Fixit Drive", t("h_how"), "#/trust", t("view_all"))}
      <div class="how-grid">
        <div class="how-step rv"><span class="hs-n">1</span><img src="img/W2.jpg" alt="" loading="lazy"><b>${t("h_how1_t")}</b><p>${t("h_how1_d")}</p></div>
        <div class="how-step rv" style="--d:100ms"><span class="hs-n">2</span><img src="img/W4.jpg" alt="" loading="lazy"><b>${t("h_how2_t")}</b><p>${t("h_how2_d")}</p></div>
        <div class="how-step rv" style="--d:200ms"><span class="hs-n">3</span><img src="img/W5.jpg" alt="" loading="lazy"><b>${t("h_how3_t")}</b><p>${t("h_how3_d")}</p></div>
      </div>
    </div>
  </section>

  <section class="support-band">
    <div class="wrap sb-in">
      <div class="rv">
        <h2>${t("h_support_t")}</h2>
        <p>${t("h_support_d")}</p>
        <a class="btn btn-ghost" href="#/support">${t("sp_title")}</a>
      </div>
      <div class="sb-cards rv" style="--d:120ms">
        <a href="#/support"><b>${t("sp_phone")}</b><span>+91 98220 30002</span><small>Mon–Sat · 10:00–19:00</small></a>
        <a href="#/support"><b>${t("sp_wa")}</b><span>+91 98220 30002</span><small>${t("wa_note")}</small></a>
        <a href="#/support"><b>${t("sp_email")}</b><span>support@fixitdrive.in</span><small>${t("sp_sla")}</small></a>
        <a href="#/support"><b>${t("sp_ticket")}</b><span>${t("sp_hours_v")}</span><small>${t("tk_sent")}</small></a>
      </div>
    </div>
  </section>

  ${fdRecentHome()}
  <section class="wrap fd-help-band">
    <div><h2>Can't find your part?</h2><p>Share your vehicle and part reference to explore replacement options.</p></div>
    <a class="btn btn-acc" href="#/rfq">${t("request_part")}</a>
  </section>`;
};

/* ---------------- SEARCH ---------------- */
VIEWS.search = function (r) {
  const p = r.params;
  const veh = activeVeh();
  const o = {
    q: p.q || "", cat: p.cat || "", cond: p.cond || "", brand: p.brand || "",
    min: p.min || "", max: p.max || "", rating: p.rating || "", wty: p.wty || "",
    eta: p.eta || "", deal: p.deal || "", stock:p.stock||"", sort: p.sort || "feat", fitOnly: p.fit !== "0",
  };
  const res = searchParts(o.q, Object.assign({ veh: veh || undefined }, o));
  /* smart fitment fallback (Q-fix): if fitment filter silently removes everything,
     relax it and explain instead of showing a blank/"no results" page */
  let relaxed = false, resAll = null;
  if (o.fitOnly && veh && res.list.length === 0) {
    resAll = searchParts(o.q, Object.assign({}, o, { veh: undefined, fitOnly: false }));
    if (resAll.list.length > 0) relaxed = true;
  }
  const resEff = relaxed ? resAll : res;
  const perPage = 24;
  const page=FDCommerce.pageInfo(resEff.list.length,p.pg,perPage);
  const list=resEff.list.slice(page.start,page.end);
  const facetBase=searchParts(o.q,{...o,cat:"",cond:"",brand:"",stock:"",min:"",max:"",veh,fitOnly:o.fitOnly}).list;const partBrands=Array.from(new Set(facetBase.map(x=>x.brand))).sort();const catCounts=new Map(),condCounts=new Map();for(const x of facetBase){catCounts.set(x.cat,(catCounts.get(x.cat)||0)+1);for(const c of new Set(x.offers.filter(o=>o.stock>0).map(o=>o.cond)))condCounts.set(c,(condCounts.get(c)||0)+1);}
  const anyFilter = o.cat || o.cond || o.brand || o.min || o.max || o.rating || o.wty || o.eta || o.deal || o.stock;
  function setParam(k, v) {
    const np = Object.assign({}, p); if(k!=="pg")delete np.pg;
    if (v === "" || v == null) delete np[k]; else np[k] = v;
    const qs = Object.entries(np).map(([a, b]) => `${a}=${encodeURIComponent(b)}`).join("&");
    go("#/search" + (qs ? "?" + qs : ""));
  }
  window.__setParam = setParam;
  const chip = (k, v, label) => `<button class="fchip" data-action="filter-rm" data-k="${k}" data-v="${esc(v)}">${esc(label)} ✕</button>`;
  return `
  <div class="wrap search-page">
    <nav class="crumbs rv"><a href="#/home">Home</a> / <a href="#/search">${t("h_cat")}</a>${o.cat ? ` / <b>${esc(catName(o.cat))}</b>` : ""}${o.q ? ` / <b>${esc(o.q)}</b>` : ""}</nav>
    ${fdVehicleContext(veh,o.cat,"catalogue")}
    ${fdCategoryIntro(o.cat,veh)}
    <div class="search-head">
      <h1 class="sh-title">${o.cat ? esc(catName(o.cat)) : (o.q ? `“${esc(o.q)}”` : t("h_cat"))}
        <span class="sh-count">${resEff.list.length.toLocaleString("en-IN")} ${t("results_found")}</span></h1>
      <div class="sh-tools">
        <label class="sh-sort"><span>${t("sort_by")}:</span>
          <select data-action="sort">${[["feat", t("sort_feat")], ["price_l", t("sort_price_l")], ["price_h", t("sort_price_h")], ["rating", t("sort_rating")], ["new", t("sort_new")], ["fast", t("sort_fast")], ["delivered","Estimated delivered price"], ["deal", t("h_deals")]].map(([v, l]) => `<option value="${v}" ${o.sort === v ? "selected" : ""}>${esc(l)}</option>`).join("")}</select>
        </label>
      </div>
    </div>

    ${res.corrected ? `<div class="dym rv">${t("did_you_mean")} <a href="#/search?q=${encodeURIComponent(res.corrected)}">“${esc(res.corrected)}”</a>?</div>` : ""}

    ${relaxed ? `<div class="fitbar relax-bar rv"><span class="fb-car warn-ic">⚠️</span><span class="fb-t"><b>${t("relax_t")}</b> — ${t("relax_d")} <b>${esc(vehLabel(veh))}</b>. ${t("relax_d2")}</span>
      <div class="fb-acts"><a href="#/garage" class="btn btn-acc btn-xs">${t("change")}</a></div></div>
      ${veh ? `<div class="fitbar rv"><span class="fb-car"><svg viewBox="0 0 24 24" class="ic ic-16"><path d="M3 13.5 5 6.8A2 2 0 0 1 6.9 5.4h10.2a2 2 0 0 1 1.9 1.4l2 6.7M3 13.5h18M3 13.5V19h3m12 0H3m18-5.5V19" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"/></svg><span class="fb-t"><b>${esc(vehLabel(veh))}</b> — ${o.fitOnly ? t("only_fit") : t("all_fit")}</span></span>
      <div class="fb-acts"><a href="#/garage" class="btn btn-ghost btn-xs">${t("change")}</a><button class="btn btn-ghost btn-xs" data-action="fit-toggle">${o.fitOnly ? t("h_cat") : t("only_fit")}</button></div></div>` : ""}` : `${veh ? `<div class="fitbar rv"><span class="fb-car"><svg viewBox="0 0 24 24" class="ic ic-16"><path d="M3 13.5 5 6.8A2 2 0 0 1 6.9 5.4h10.2a2 2 0 0 1 1.9 1.4l2 6.7M3 13.5h18M3 13.5V19h3m12 0H3m18-5.5V19" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"/></svg><span class="fb-t"><b>${esc(vehLabel(veh))}</b> — ${o.fitOnly ? t("only_fit") : t("all_fit")}</span></span>
      <div class="fb-acts"><a href="#/garage" class="btn btn-ghost btn-xs">${t("change")}</a><button class="btn btn-ghost btn-xs" data-action="fit-toggle">${o.fitOnly ? t("h_cat") : t("only_fit")}</button></div></div>` : ""}`}

    <p class="fd-offer-note">Sample catalogue · model matches are not engine-level or dealer-confirmed fitment.</p>
    <div class="fd-results-tools fd-results-advanced"><span>${veh ? esc(vehLabel(veh)) : "All vehicles"}</span><div><button class="btn btn-ghost btn-sm" data-action="fd-save-search">Save search</button><button class="btn btn-ghost btn-sm" data-action="fd-filter-panel" aria-expanded="false" aria-controls="fd-search-filters">Filters</button><button class="btn btn-ghost btn-sm" data-action="fd-result-layout" data-layout="${p.layout==="list"?"grid":"list"}">${p.layout==="list"?"Grid view":"List view"}</button><a href="#/garage">Manage vehicle →</a></div></div>
    <div class="search-body">
      <aside class="sfil" id="fd-search-filters">
        <div class="sfil-head"><b>${t("filters")}</b>${anyFilter ? `<button data-action="filter-clear">${t("clear_all")}</button>` : ""}</div>
        ${anyFilter ? `<div class="sfil-chips">${o.cat ? chip("cat", o.cat, catName(o.cat)) : ""}${o.cond ? chip("cond", o.cond, condLabel(o.cond)) : ""}${o.brand ? chip("brand", o.brand, o.brand) : ""}${o.rating ? chip("rating", o.rating, o.rating + "★+") : ""}${o.eta ? chip("eta", o.eta, "≤ " + o.eta + " " + t("days")) : ""}${o.wty ? chip("wty", o.wty, t("f_warranty")) : ""}${o.deal ? chip("deal", o.deal, t("h_deals")) : ""}</div>` : ""}
        <div class="sf-group"><h4>${t("f_cat")}</h4>
          ${DB.cats.map(c => `<label class="sf-row"><input type="radio" name="f-cat" data-action="filter" data-k="cat" data-v="${c.id}" ${o.cat === c.id ? "checked" : ""}> <span>${esc(catName(c.id))}</span> <em>${catCounts.get(c.id)||0}</em></label>`).join("")}
        </div>
        <div class="sf-group"><h4>${t("f_cond")}</h4>
          ${[["OEM", t("cond_oem")], ["OES", t("cond_oes")], ["REFA", t("cond_refa")], ["REFB", t("cond_refb")], ["SAL", t("cond_sal")], ["RPR", t("cond_rpr")]].map(([v, l]) => `<label class="sf-row"><input type="radio" name="f-cond" data-action="filter" data-k="cond" data-v="${v}" ${o.cond === v ? "checked" : ""}> <span>${esc(l)}</span> <em>${condCounts.get(v)||0}</em></label>`).join("")}
        </div>
        <div class="sf-group"><h4>Availability</h4><button class="btn btn-ghost btn-xs" data-action="fd-stock-filter" aria-pressed="${o.stock==="1"}">${o.stock==="1"?"✓ In-stock only":"Show in-stock only"}</button></div>
        <div class="sf-group"><h4>${t("f_price")}</h4>
          <div class="sf-price">
            <input type="number" placeholder="0" value="${esc(o.min)}" data-action="price-min" min="0">
            <span>—</span>
            <input type="number" placeholder="90,000" value="${esc(o.max)}" data-action="price-max">
          </div>
          <button class="btn btn-ghost btn-xs" data-action="price-go">${t("apply")}</button>
        </div>
        <div class="sf-group"><h4>${t("f_rating")}</h4>
          ${[4.8, 4.5, 4.0].map(v => `<label class="sf-row"><input type="radio" name="f-rating" data-action="filter" data-k="rating" data-v="${v}" ${+o.rating === v ? "checked" : ""}> <span>${stars(v, 1)} ${v}+</span></label>`).join("")}
        </div>
        <div class="sf-group"><h4>${t("f_delivery")}</h4>
          ${[1, 2, 4].map(v => `<label class="sf-row"><input type="radio" name="f-eta" data-action="filter" data-k="eta" data-v="${v}" ${+o.eta === v ? "checked" : ""}> <span>≤ ${v} ${t("days")}</span></label>`).join("")}
        </div>
        <div class="sf-group"><h4>Warranty duration</h4><label class="sf-row"><input type="radio" name="f-wty" data-action="filter" data-k="wty" data-v="1" ${o.wty==="1"?"checked":""}>12 months or longer</label><label class="sf-row"><input type="radio" name="f-wty" data-action="filter" data-k="wty" data-v="0" ${o.wty==="0"?"checked":""}>Below 12 months</label></div>
        <div class="sf-group"><h4>${t("f_brand")}</h4><input type="search" id="fd-brand-filter" placeholder="Find manufacturer" aria-label="Filter manufacturer list">
          <div class="sf-brands">${partBrands.map(b => `<button class="sf-brand ${o.brand === b ? "on" : ""}" data-action="filter" data-k="brand" data-v="${esc(b)}">${esc(b)}</button>`).join("")}</div>
        </div>
      </aside>

      <div class="sres">
        ${list.length === 0 ? `
          <div class="nores rv">
            <img src="img/W3.jpg" alt="">
            <h3>${t("no_results_t")}</h3>
            <p>${t("no_results_d")}${veh && o.fitOnly ? ` ${t("nores_veh_hint")}` : ""}</p>
            <div class="fd-nores-categories">${DB.cats.slice(0,6).map(c=>`<a href="#/search?cat=${esc(c.id)}">${esc(catName(c.id))}</a>`).join("")}</div><div class="nores-acts">
              <button class="btn btn-acc" data-action="rfq-quick" data-q="${esc(o.q)}">${t("request_part")}</button>
              ${veh && o.fitOnly ? `<button class="btn btn-ghost" data-action="fit-toggle">${t("only_fit_off")}</button>` : `<button class="btn btn-ghost" data-action="filter-clear">${t("clear_all")}</button>`}
            </div>
          </div>` : `
          <div class="fd-result-count">Showing ${(page.start+1).toLocaleString("en-IN")}–${page.end.toLocaleString("en-IN")} of ${resEff.list.length.toLocaleString("en-IN")} matches</div><div class="pgrid pg-list ${p.layout==="list"?"fd-list-view":""}">
            ${list.map((x, i) => card(x, { i, condition:o.cond,pick:resEff.picks.get(x.id) })).join("")}
          </div>
          ${page.pages>1?`<nav class="fd-pagination" aria-label="Catalogue pages"><button class="btn btn-ghost" data-action="fd-page" data-page="${page.current-1}" ${page.current===1?"disabled":""}>← Previous</button><label>Page <input type="number" id="fd-page-number" min="1" max="${page.pages}" value="${page.current}" aria-label="Catalogue page number"> of ${page.pages}</label><button class="btn btn-ghost" data-action="fd-page-go">Go</button><button class="btn btn-acc" data-action="fd-page" data-page="${page.current+1}" ${page.current===page.pages?"disabled":""}>Next →</button></nav>`:""}`}
      </div>
    </div>
  </div>`;
};

/* ---------------- PRODUCT ---------------- */
VIEWS.product = function (r) {
  const p = partById(r.id);
  if (!p) return VIEWS.home();
  const veh = activeVeh();
  const fit = fitsPart(p, veh);
  // selected offer (persisted per product)
  const requested = (r.params?.cond||r.params?.seller) ? FDCommerce.offer(p,r.params.cond,r.params.seller) : null;
  const sel = (S.pdSel && S.pdSel.pid === p.id && (!requested||((!r.params.cond||p.offers[S.pdSel.oi]?.cond===r.params.cond)&&(!r.params.seller||p.offers[S.pdSel.oi]?.seller===r.params.seller)))) ? S.pdSel.oi : (requested?.i ?? 0);
  const of = p.offers[Math.max(0,Math.min(sel, p.offers.length - 1))];
  const sl = sellerById(of.seller);
  const condOffers = p.conds.map(c => p.offers.filter(x => x.cond === c));
  const save = p.mrp > of.price ? Math.round((1 - of.price / p.mrp) * 100) : 0;
  // reviews
  const myRevs = (S.reviews[p.id] || []);
  const nSeed = Math.min(4, Math.max(2, Math.round(p.rc / 80)));
  const revs = [];
  for (let i = 0; i < nSeed; i++) {
    const bucket = p.rating >= 4.5 ? (i % 4 === 3 ? "4" : "5") : p.rating >= 4 ? (i % 3 === 2 ? "3" : i % 3 === 1 ? "4" : "5") : "3";
    const pool = DB.seeds.reviews[bucket];
    revs.push({ n: DB.seeds.reviewers[(hashInt(p.id + i)) % DB.seeds.reviewers.length], r: +bucket, t: pool[hashInt(p.id + bucket + i) % pool.length] });
  }
  myRevs.forEach(x => revs.unshift(x));
  const bars = [72, 20, 5, 2, 1];
  const related = DB.parts.filter(x => x.cat === p.cat && x.id !== p.id && (!veh||fitsPart(x,veh))&&x.offers.some(o=>o.stock>0)).slice(0, 4);
  const fbt = related.slice(0, 2);
  const fbtTotal = of.price + fbt.reduce((a, x) => a + FDCommerce.offer(x,"").o.price, 0);
  const descLoc = DB.descLoc[p.id] && DB.descLoc[p.id][S.lang];
  const gallery = [p.img]; // one representative catalogue image, not three separate photos
  const delivered = x => x.price + (p.opts.bulky ? 499 : x.price < 499 ? 79 : 0) + (pinZone(S.pin)?.remote ? 150 : 0);
  const ranked = p.offers.map((x,i) => ({x,i})).sort((a,b) => Number(b.x.stock>0)-Number(a.x.stock>0)||delivered(a.x)-delivered(b.x));
  return `
  <div class="wrap pd-page">
    <nav class="crumbs rv"><a href="#/home">Home</a> / <a href="#/search?cat=${p.cat}">${esc(catName(p.cat))}</a> / <b>${esc(p.name)}</b></nav>
    ${fdVehicleContext(veh,p.cat,"product",fit)}
    <div class="pd-grid">
      <div class="pd-l">
        <div class="pd-gal rv fd-technical-showroom"><header><span>COMPONENT SHOWROOM</span><small>Reference ${esc(p.oem)}</small></header>
          <div class="pd-main"><img id="pdMain" src="img/${gallery[0]}.jpg" alt="Representative catalogue image: ${esc(p.name)}" onerror="this.hidden=true;this.nextElementSibling.hidden=false"><span class="fd-no-photo" hidden>Representative photo unavailable</span>
            ${p.opts.deal ? `<span class="pc-deal big">-${p.opts.deal}%</span>` : ""}</div>
          <div class="fd-showroom-tools"><small>Representative catalogue image · actual dealer photos not supplied</small><button type="button" class="btn btn-ghost btn-sm" data-action="fd-zoom" data-id="${esc(p.id)}">Enlarge image</button></div>${fdSpecificationTiles(p,of)}
        </div>
        <div class="pd-tabs rv">
          <div class="pdt-nav">
            <button class="pdt on" data-action="pd-tab" data-tab="specs">${t("specs")}</button>
            <button class="pdt" data-action="pd-tab" data-tab="fit">${t("check_fit")}</button>
            <button class="pdt" data-action="pd-tab" data-tab="reviews">${t("reviews_t")} (${p.rc})</button>
          </div>
          <div class="pdt-panel" id="pdPanel">
            ${pdSpecs(p)}
            ${pdFit(p, fit, veh)}
            ${pdReviews(p, revs, bars)}
          </div>
        </div>
      </div>

      <div class="pd-r">
        <div class="pd-head rv">
          <div class="pc-cats">${condChips(p, 6)}${p.opts.expert ? `<span class="chip c-exp">${t("expert_ok")}</span>` : ""}${p.opts.verifiedOnly ? `<span class="chip c-oem">${t("verified_only_note")}</span>` : ""}</div>
          <h1>${esc(p.name)}</h1>
          <div class="fd-product-utility"><button type="button" data-action="fd-copy-link">Copy product link</button><button type="button" data-action="fd-copy-reference" data-id="${esc(p.id)}">Copy OEM reference</button><button type="button" data-action="fd-print">Print specifications</button><button type="button" data-action="fd-zoom" data-id="${esc(p.id)}">View larger image</button><button type="button" data-action="fd-spec-download" data-id="${esc(p.id)}">Save specifications</button><button type="button" data-action="fd-watch" data-id="${esc(p.id)}" aria-pressed="${!!(S.priceWatch||{})[p.id]}">${(S.priceWatch||{})[p.id]?"Watching":"Watch price"}</button></div>
          <div class="fd-fit-summary"><b>OEM / manufacturer reference: ${esc(p.oem)}</b><span>${veh ? (fit ? "Catalogue model match: " + esc(vehLabel(veh)) : "Not matched to " + esc(vehLabel(veh))) : "Select a vehicle to check model compatibility."}</span><small>Sample listing and representative image. Exact engine, year, part number and dealer confirmation are required before purchase.</small></div>
          <div class="pd-sub">
            <span class="pd-brand">${esc(p.brand)}</span> ${stars(p.rating)}<b>${p.rating}</b><a href="#/product/${p.id}" onclick="return false" class="pd-revlink">${p.rc} ${t("reviews_t").toLowerCase()}</a>
            ${p.opts.sponsored ? `<span class="pc-spn">${t("sponsored")}</span>` : ""}
          </div>
        </div>

        <div class="pd-buybox rv" style="--d:80ms">
          <div class="pb-cond">
            ${p.conds.map(c => {
              const co = p.offers.find(x => x.cond === c);
              const on = of.cond === c;
              return `<button class="pbc ${on ? "on" : ""} ${condCls(c)}" data-action="offer-cond" data-id="${p.id}" data-cond="${c}">
                <b>${esc(condLabel(c))}</b><span>${fmt(Math.min(...p.offers.filter(x => x.cond === c).map(x => x.price)))}</span></button>`;
            }).join("")}
          </div>
          <div class="pb-price">
            <b>${fmt(of.price)}</b>
            ${save > 0 ? `<s>${fmt(p.mrp)}</s><span class="pb-save">-${save}%</span>` : ""}
            <em class="pb-gst">${t("gst_inc")}</em>
          </div>
          ${p.side ? `<div class="pb-side">${t("side_lbl")}: <b>${esc(p.side)}</b> · ${t("colour_lbl")}: <b>${esc(p.colour || "—")}</b></div>` : p.colour ? `<div class="pb-side">${t("colour_lbl")}: <b>${esc(p.colour)}</b></div>` : ""}

          <div class="fd-delivered fd-price-breakdown"><span>Estimated delivered price · 1 unit</span><b>${fmt(delivered(of))}</b><div><span>Part price</span><strong>${fmt(of.price)}</strong></div><div><span>Estimated shipping</span><strong>${fmt(delivered(of)-of.price)}</strong></div><small>At ${esc(S.pin)} · before coupon · catalogue checkout rules</small></div>
          <div class="pb-rows">
            <div><span>${t("sold_by")}</span><a href="#/shop/${esc(of.seller)}" class="pb-seller">${esc(sl.name)}${sl.verified ? `<i class="vbadge" title="Verified">✓</i>` : ""} · ${stars(sl.rating, 1)} ${sl.rating}</a></div>
            <div><span>${t("delivered_by")}</span><b>${etaLabel(of.eta)} ${t("delivery_est")}</b></div>
            <div><span>${t("warranty_lbl")}</span><b>${esc(of.wty)}</b></div>
            <div><span>${t("returns_lbl")}</span><b>${of.cond === "OEM" || of.cond === "OES" ? t("ret_oem") : of.cond === "SAL" ? t("ret_sal") : t("ret_ref")}</b></div>
            <div><span>${t("in_stock")}</span><b class="${of.stock <= 5 ? "txt-warn" : "txt-ok"}">${of.stock<=0?"Out of stock":of.stock <= 5 ? t("low_stock") + " · " + of.stock : t("in_stock")}</b></div>
          </div>

          ${fit === false ? `<div class="pb-block">${t("block_fit")}</div>` : ""}
          ${of.insp ? `<div class="pb-insp"><svg viewBox="0 0 24 24" class="ic ic-14"><path d="M9 12.5 11.5 15 16 9.5M12 3l7 3v5c0 4.4-3 8.4-7 9.9C8 19.4 5 15.4 5 11V6l7-3Z" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/></svg><span>${esc(of.insp.by)} · ${esc(of.insp.id)} · ${esc(of.insp.on)}</span></div>` : ""}

          <div class="pb-cta">
            <div class="pb-qty"><button data-action="qty-local" data-d="-1">−</button><b id="pdQty">1</b><button data-action="qty-local" data-d="1">+</button></div>
            <button class="btn btn-cart btn-lg" data-action="add-cart" data-id="${p.id}" data-oi="${Math.min(sel, p.offers.length - 1)}" ${fit === false || of.stock === 0 ? "disabled" : ""}>${t("add_cart")}</button>
            <button class="btn btn-acc btn-lg" data-action="buy-now" data-id="${p.id}" data-oi="${Math.min(sel, p.offers.length - 1)}" ${fit === false || of.stock === 0 ? "disabled" : ""}>${t("buy_now")}</button>
          </div>
          <div class="pb-notes">
            ${p.opts.bulky ? `<span>🚚 ${t("freight_note")}</span>` : ""}
            ${p.opts.hazmat ? `<span>⚠️ ${t("hazmat_note")}</span>` : ""}
            ${p.opts.expert ? `<span>🛡 ${t("safe_note")}</span>` : ""}
            ${p.opts.tamper ? `<span>🔒 ${t("tamper_note")}</span>` : ""}
            ${p.opts.serial ? `<span>📷 ${t("serial_note")}</span>` : ""}
          </div>
        </div>

      </div>
    </div>

    <div class="pd-offers rv" style="--d:140ms">
      <h3>Compare dealer offers <span>(${p.offers.length})</span></h3>
      <p class="fd-offer-note">Available offers first, sorted by estimated delivered price. Catalogue estimates require dealer confirmation.</p><div class="fd-offer-filters"><label>Condition <select id="fd-offer-filter"><option value="">All conditions</option>${p.conds.map(c=>`<option value="${esc(c)}">${esc(condLabel(c))}</option>`).join("")}</select></label><label><input id="fd-offer-stock" type="checkbox"> In stock only</label><span id="fd-offer-count" role="status">${ranked.length} offers</span></div>
      <div class="po-scroll">
      <table class="po-tbl">
        <thead><tr><th></th><th>${t("cond")}</th><th>Part price</th><th>Est. delivered</th><th>${t("in_stock")}</th><th>${t("f_delivery")}</th><th>${t("f_warranty")}</th><th>${t("sold_by")}</th></tr></thead>
        <tbody>
        ${ranked.map(({x,i}, rank) => {
          const s2 = sellerById(x.seller);
          return `<tr class="${i === Math.min(sel, p.offers.length - 1) ? "on" : ""}" data-offer-cond="${esc(x.cond)}" data-offer-stock="${x.stock}" data-action="offer-sel" data-i="${i}">
            <td>${rank === 0 && x.stock>0 ? `<span class="po-best">Lowest available estimate</span>` : x.sponsored ? `<span class="pc-spn">${t("sponsored")}</span>` : ""}</td>
            <td><span class="chip ${condCls(x.cond)}">${esc(condLabel(x.cond))}</span></td>
            <td>${fmt(x.price)}</td><td><b>${fmt(delivered(x))}</b></td>
            <td>${x.stock<=0?"Out of stock":x.stock <= 5 ? `<span class="txt-warn">${t("low_stock")}</span>` : t("in_stock")}</td>
            <td>${etaLabel(x.eta)}</td>
            <td><small>${esc(x.wty)}</small></td>
            <td class="po-seller"><small><b class="po-sn"><a href="#/shop/${esc(x.seller)}">${esc(s2.name)}</a></b> ${stars(s2.rating, 1)} <span class="po-src">${s2.rating} · ${esc(s2.city)}${x.insp ? ` · <span class="po-insp">✓ ${t("trust_chip_insp")}</span>` : ""}</span></small></td>
          </tr>`;
        }).join("")}
        </tbody>
      </table>
      </div>
    </div>

    ${pdEvidence(p, of)}
    <section class="fd-pdp-assurance"><div><b>Confirm the reference</b><p>Compare manufacturer number and cross references before ordering.</p></div><div><b>Review the condition</b><p>Check the selected dealer’s warranty, evidence and return terms.</p></div><div><b>Need help with fitment?</b><p><a href="#/part-assistant">Prepare a part identification request →</a></p></div></section>

    ${fbt.length ? `<div class="pd-fbt rv">
      <h3>Related component selection</h3><p class="fd-offer-note">Individually priced catalogue suggestions, not a verified installation kit.</p>
      <div class="fbt-row">
        <div class="fbt-items">
          <div class="fbt-it"><img src="img/${p.img}.jpg" alt=""><b>${esc(p.name)}</b><span>${fmt(of.price)}</span></div>
          <span class="fbt-plus">+</span>
          ${fbt.map(x => `<div class="fbt-it"><img src="img/${x.img}.jpg" alt="" loading="lazy"><b>${esc(x.name)}</b><span>${fmt(FDCommerce.offer(x,"").o.price)}</span></div>`).join("")}
        </div>
        <div class="fbt-cta"><b>${fmt(fbtTotal)}</b>
          <button class="btn btn-cart" data-action="fbt-add" data-id="${p.id}" data-oi="${sel}" data-others="${fbt.map(x => x.id).join(",")}" ${fit===false||of.stock<=0?"disabled":""}>${t("add_all")}</button>
        </div>
      </div>
    </div>` : ""}

    ${related.length ? `<div class="wrap" style="padding:0">
      ${sectionHead(catName(p.cat), t("related"), "#/search?cat=" + p.cat)}
      <div class="pgrid">${related.map((x, i) => card(x, { i })).join("")}</div>
    </div>` : ""}
  </div>`;
};

function pdSpecs(p) {
  const row = (k, v) => v ? `<div class="spec-row"><span>${k}</span><b>${esc(v)}</b></div>` : "";
  return `<div class="pdt-pane" data-pane="specs">
    ${row(t("oem_no"), p.oem)}
    ${p.oes.length ? `<div class="spec-row"><span>${t("oes_equiv")}</span><b>${esc(p.oes.join(" · "))}</b></div>` : ""}
    ${row(t("f_brand"), p.brand)}
    ${row(t("f_cat"), catName(p.cat))}
    ${row(t("origin"), p.origin)}
    ${row(t("weight"), p.weight||"Not supplied")}
    ${row("Material",p.material||"Not supplied")}
    ${row(t("dims"),p.dimensions||"Not supplied")}
    ${p.colour ? row(t("colour_lbl"), p.colour) : ""}
    ${p.side ? row(t("side_lbl"), p.side) : ""}
    ${row(t("f_warranty"), p.warranty||"Check selected offer")}
    ${row("HSN",p.hsn||"Not supplied")}
    <div class="spec-desc"><h4>Description</h4><p>${esc(DB.descLoc[p.id] && DB.descLoc[p.id][S.lang] ? DB.descLoc[p.id][S.lang] : p.desc)}</p></div>
  </div>`;
}
function pdFit(p, fit, veh) {
  const models = vehMatchesForFit(p.fits);
  const modelRows = p.fits.includes("*") ? [] : p.fits.slice(0, 12).map(key => { const [make, model] = key.split("|"); const found = (DB.carDB[make] || []).find(m => m.m === model); return found ? {make, model, years: found.y.join("–"), fuels: found.f.join(", ")} : null; }).filter(Boolean);
  return `<div class="pdt-pane" data-pane="fit">
    ${veh ? (fit ? `<div class="fit-ok"><b>✓ ${t("fits_your")} ${esc(vehLabel(veh))}</b><span>Catalogue model match only · ${p.fits.includes("*") ? t("all_fit") : p.fits.length + " model(s)"}</span></div>`
        : `<div class="fit-no"><b>✕ ${esc(vehLabel(veh))} — ${t("not_fit")}</b><span>${t("block_fit")}</span></div>`)
      : `<div class="fit-ask"><p>${t("h_how1_d")}</p>${vehSelector("pdSel")}</div>`}
    ${models ? `<div class="fit-models"><span>${t("h_shopbrand")}:</span>${models.map(m => `<em>${esc(m)}</em>`).join("")}${p.fits.length > 4 ? `<em>+${p.fits.length - 4}</em>` : ""}</div>` : `<div class="fit-models"><span>${t("all_fit")}</span></div>`}
    ${modelRows.length ? `<div class="fd-fit-matrix"><h4>Catalogue vehicle ranges</h4><p>Model production years and fuel options, not verified part-specific compatibility. Exact engine and variant require dealer evidence.</p><table><thead><tr><th>Vehicle</th><th>Model years</th><th>Fuel options</th></tr></thead><tbody>${modelRows.map(m=>`<tr><td>${esc(m.make+" "+m.model)}</td><td>${esc(m.years)}</td><td>${esc(m.fuels)}</td></tr>`).join("")}</tbody></table></div>` : ""}
  </div>`;
}
function pdReviews(p, revs, bars) {
  if (window.SH_API && window.SH_API.on) return `<div class="pdt-pane" data-pane="reviews"><div id="pdSocial" class="pd-social"><div class="hint">${t("loading") || "Loading…"}</div></div></div>`;
  return `<div class="pdt-pane" data-pane="reviews">
    <div class="rev-sum">
      <div class="rev-big"><b>${p.rating}</b>${stars(p.rating)}<span>${p.rc} ${t("reviews_t").toLowerCase()}</span></div>
      <div class="rev-bars">${bars.map((v, i) => `<div class="rb-row"><span>${5 - i}★</span><div class="rb-bar"><i style="width:${v}%"></i></div><em>${v}%</em></div>`).join("")}</div>
    </div>
    <div class="rev-list">
      ${revs.map(x => `<div class="rev"><div class="rev-h"><span class="t-ava sm">${esc(x.n.split(" ").map(w => w[0]).slice(0, 2).join(""))}</span><b>${esc(x.n)}</b>${stars(x.r, 1)}<em>Verified purchase</em></div><p>${esc(x.t)}</p></div>`).join("")}
    </div>
    <div class="rev-form">
      <b>${t("write_review")}</b>
      <div class="rf-stars" id="rfStars">${[1, 2, 3, 4, 5].map(i => `<button data-action="rf-star" data-v="${i}">★</button>`).join("")}</div>
      <textarea id="rfText" rows="2" placeholder="${t("rfq_note")}"></textarea>
      <button class="btn btn-acc btn-sm" data-action="review-add" data-id="${p.id}">${t("rfq_send")}</button>
    </div>
  </div>`;
}
function pdEvidence(p, of) {
  if (!p.conds.some(c => c !== "OEM" && c !== "OES")) return "";
  const items = [
    ["evid_360", "360° photos + seal number"],
    ["evid_bench", p.opts.evidence === "A" ? "Bench-test video" : "Function test report"],
    ["evid_serial", "Serial number photograph and provenance check"],
    ["evid_replaced", "Replaced component list / repair disclosure"],
    ["evid_invoice", "Source / scrap invoice — provenance"],
  ];
  return `<div class="pd-evidence rv" style="--d:180ms">
    <h3>🔒 ${t("evidence")}</h3>
    <p class="pe-sub">Evidence checklist for dealer confirmation. The sample catalogue does not provide authenticated inspection documents.</p>
    <div class="pe-grid">${items.map(([k, note]) => `<div class="pe-item"><b>${t(k)}</b><span>${note}</span><small>Required</small></div>`).join("")}</div>
  </div>`;
}
