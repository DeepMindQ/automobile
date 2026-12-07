/* Fixit Drive v3 — views part 2: cart, checkout, order, orders, garage, wishlist, compare, rfq */
"use strict";

/* ---------------- CART ---------------- */
VIEWS.cart = function () {
  const groups = cartGroups();
  const totals = cartTotals();
  if (!S.cart.length) return `<div class="wrap empty-state rv">${fdCartTools()}
    <div class="es-ic">🛒</div><h2>${t("cart_empty")}</h2><p>${t("cart_empty_d")}</p>
    <a class="btn btn-acc" href="#/search">${t("keep_shopping")}</a></div>`;
  return `<div class="wrap cart-page">
    ${fdCartTools()}
    <h1 class="pg-title rv">${t("my_cart")} <span class="pg-note">${t("multi_seller_note")} · ${t("price_note")}</span></h1>
    <div class="cart-grid">
      <div class="cart-l">
        ${groups.map((g, gi) => `
        <div class="cart-group rv" style="--d:${gi * 70}ms">
          <div class="cg-head">
            <span class="cg-seller">${esc(g.sl?.name||g.seller)}</span>
            <span class="cg-city">📍 ${esc(g.sl?.city||"Location not recorded")} · ${etaLabel(Math.min(...g.items.map(x => x.of.eta)))}</span>
          </div>
          ${g.items.map(({ c, p, of }) => `
          <div class="cart-item">
            <a href="#/product/${p.id}?cond=${encodeURIComponent(of.cond)}&amp;seller=${encodeURIComponent(of.seller)}"><img src="img/${esc(p.img)}.jpg" alt="" loading="lazy" onerror="this.hidden=true"></a>
            <div class="ci-mid">
              <a href="#/product/${p.id}" class="ci-name">${esc(p.name)}</a>
              <div class="ci-meta"><span class="chip ${condCls(of.cond)}">${esc(condLabel(of.cond))}</span><span>${esc(p.brand)}</span><span>${esc(of.wty)}</span></div>
              <div class="ci-meta sm"><span>${etaLabel(of.eta)} ${t("delivery_est")}</span>${p.opts.bulky ? `<span class="txt-warn">🚚 ${t("freight_note")}</span>` : ""}</div>
            </div>
            <div class="ci-right">
              <div class="pb-qty"><button data-action="qty" data-pid="${p.id}" data-oi="${c.oi}" data-d="-1">−</button><b>${c.q}</b><button data-action="qty" data-pid="${p.id}" data-oi="${c.oi}" data-d="1">+</button></div>
              <b class="ci-price">${fmt(of.price * c.q)}</b>${FDCommerce.priceChanged(c,of)?`<small class="fd-price-change">${Number.isFinite(c.acceptedPrice)?fmt(c.acceptedPrice)+" → "+fmt(of.price)+" per unit":"Confirm current price"}</small>`:""}
              <button class="ci-rm" data-action="fd-save-for-later" data-pid="${p.id}" data-oi="${c.oi}">Save for later</button><button class="ci-rm" data-action="rm" data-pid="${p.id}" data-oi="${c.oi}">${t("remove")}</button>
            </div>
          </div>`).join("")}
        </div>`).join("")}
      </div>
      <aside class="cart-r">
        <div class="coupon-box rv">
          <b>🎟 ${t("discount")}</b>
          ${S.coupon ? `<div class="cb-applied"><span>${S.coupon}</span><button data-action="coupon-rm">✕</button></div>` :
          `<div class="cb-in"><input id="couponIn" placeholder="${t("coupon_ph")}"><button class="btn btn-acc btn-sm" data-action="coupon-apply">${t("apply")}</button></div>`}
          <div class="cb-list">${DB.coupons.map(c => `<button data-action="coupon-hint" data-code="${c.code}"><b>${c.code}</b><span>${esc(S.lang === "hi" ? c.l_hi : S.lang === "mr" ? c.l_mr : c.l_en)}</span></button>`).join("")}</div>
        </div>
        <div class="sum-box rv" style="--d:80ms">
          <h4>${t("total")}</h4>
          <div class="sum-row"><span>${t("subtotal")}</span><b>${fmt(totals.sub)}</b></div>
          ${totals.disc ? `<div class="sum-row ok"><span>${t("discount")} (${S.coupon})</span><b>−${fmt(totals.disc)}</b></div>` : ""}
          <div class="sum-row"><span>${t("delivery_fee")}</span><b>${totals.fee === 0 ? t("free_word") : fmt(totals.fee)}${totals.bulky ? ` <small class="txt-warn">(${t("bulky_warn")})</small>` : ""}</b></div>
          ${totals.remoteFee ? `<div class="sum-row"><span>${t("remote_fee")}</span><b>${fmt(totals.remoteFee)}</b></div>` : ""}
          <div class="sum-row total"><span>${t("total")}</span><b>${fmt(totals.total)}</b></div>
          <em class="sum-gst">${t("gst_inc")}</em>
          <button class="btn btn-acc btn-block btn-lg" data-action="go-checkout" ${cartIssues().length?"disabled":""}>${t("proceed")} →</button>
          <span class="sum-note">${t("guest_note")} · ${t("secure_note")}</span>
        </div>
      </aside>
    </div>
  </div>`;
};

/* ---------------- CHECKOUT ---------------- */
VIEWS.checkout = function () {
  if (!S.cart.length) return VIEWS.cart();
  const totals = cartTotals();
  const co = S.co;
  const step = co.step;
  const z = co.addr ? pinZone(co.addr.pin) : pinZone(S.pin);
  const highValue = totals.total >= 20000;
  const stepCls = n => `cstep ${step === n ? "on" : ""} ${step > n ? "done" : ""}`;
  return `<div class="wrap co-page">
    <h1 class="pg-title rv">${t("co_title")} <span class="pg-note">${t("guest_note")}</span></h1><p class="fd-checkout-notice" role="note">Local checkout only. No payment, SMS, or shipment is initiated. Use test contact and address information.</p>${cartIssues().length?`<div class="fd-cart-warning" role="alert">${cartIssues().map(x=>`<p>${esc(x)}</p>`).join("")}<a href="#/cart">Review cart →</a></div>`:""}
    <div class="co-steps rv">
      <div class="${stepCls(1)}"><i>1</i><span>${t("step1")}</span></div><em></em>
      <div class="${stepCls(2)}"><i>2</i><span>${t("step2")}</span></div><em></em>
      <div class="${stepCls(3)}"><i>3</i><span>${t("step3")}</span></div>
    </div>
    <div class="co-grid">
      <div class="co-l">
      ${step === 1 ? `
        <div class="co-card rv">
          <h3>${t("mobile_lbl")}</h3>
          <p class="co-sub">${t("notif_note")}</p>
          <div class="co-phone">
            <span>+91</span>
            <input id="coPhone" aria-label="Test mobile number" type="tel" maxlength="10" value="${esc(co.phone)}" placeholder="98220 30002">
          </div>
          ${co.otpSent ? `
            <div class="co-otp">
              <p>Local code for +91 ${esc(co.phone)} · <b>${t("otp_demo_hint")}</b></p>
              <input id="coOtp" class="otp-in" maxlength="4" inputmode="numeric" placeholder="••••" autocomplete="one-time-code">
              <div class="co-otp-acts">
                <button class="btn btn-acc" data-action="otp-verify">${t("verify")}</button>
                <button class="btn btn-ghost btn-sm" data-action="otp-auto">${t("otp_demo_hint")}</button>
              </div>
            </div>` : ""}
          <button class="btn btn-acc btn-block" data-action="otp-send" ${/^\d{10}$/.test(co.phone) ? "" : "disabled"}>${t("next")}</button>
        </div>` : ""}
      ${step === 2 ? `
        <div class="co-card rv">
          <h3>${t("step2")}</h3>
          ${fdLocalAddressPicker()}<div class="co-addr">
            <label><span>${t("name_lbl")}</span><input id="adName" value="${esc(co.addr ? co.addr.name : "")}" placeholder="Test customer"></label>
            <label><span>${t("pin_lbl")}</span><input id="adPin" value="${esc(co.addr ? co.addr.pin : S.pin)}" maxlength="6" inputmode="numeric"></label>
            <label class="w2"><span>${t("addr_lbl")}</span><input id="adAddr" value="${esc(co.addr ? co.addr.addr : "")}" placeholder="Shop 4, Baner Road"></label>
            <label><span>${t("city_lbl")}</span><input id="adCity" value="${esc(co.addr ? co.addr.city : (z ? z.city : ""))}"></label>
            <label><span>${t("state_lbl")}</span><input id="adState" value="${esc(co.addr ? co.addr.state : "Maharashtra")}"></label>
            <label><span>${t("landmark_lbl")}</span><input id="adLandmark" value="${esc(co.addr ? co.addr.landmark : "")}"></label>
          </div>
          <div id="pinMsg" class="pin-msg ${z && z.remote ? "warn" : "ok"}">${z ? (z.remote ? `⚠️ ${t("remote_fee")}: ${fmt(z.fee)} — ${t("delivery_est")} +1 ${t("days")}` : `✓ ${esc(z.city)} — ${etaLabel(2)}`) : ""}</div>
          <label class="co-check"><input type="checkbox" id="coWa" ${co.wa ? "checked" : ""}><span>${t("wa_note")}</span></label>
          ${activeVeh() ? `<div class="co-veh">🚗 ${t("fits_your")} <b>${esc(vehLabel(activeVeh()))}</b> — <a href="#/garage">${t("change")}</a> <small></small></div>` : ""}
          <div class="co-nav">
            <button class="btn btn-ghost" data-action="co-back">${t("back")}</button>
            <button class="btn btn-acc" data-action="co-next">${t("next")}</button>
          </div>
        </div>` : ""}
      ${step === 3 ? `
        <div class="co-card rv">
          <h3>${t("pay_method")}</h3>
          ${highValue ? `<div class="high-note">⚠️ ${t("high_value")}</div>` : ""}
          <div class="pay-opts">
            <label class="pay-opt ${co.pay === "upi" ? "on" : ""}"><input type="radio" name="pay" data-action="pay-sel" data-v="upi" ${co.pay === "upi" ? "checked" : ""}>
              <b>${t("pm_upi")}</b><span>GPay · PhonePe · Paytm · BHIM</span></label>
            <label class="pay-opt ${co.pay === "card" ? "on" : ""}"><input type="radio" name="pay" data-action="pay-sel" data-v="card" ${co.pay === "card" ? "checked" : ""}>
              <b>${t("pm_card")}</b><span>VISA · Mastercard · RuPay</span></label>
            <label class="pay-opt ${co.pay === "nb" ? "on" : ""}"><input type="radio" name="pay" data-action="pay-sel" data-v="nb" ${co.pay === "nb" ? "checked" : ""}>
              <b>${t("pm_nb")}</b><span>${t("bank_pick")}</span></label>
          </div>
          <p class="pay-note">Payment method selection is recorded locally only. A connected payment provider is required for payment collection and settlement.</p>
          <div class="co-nav">
            <button class="btn btn-ghost" data-action="co-back">${t("back")}</button>
            ${!(window.SH_API && window.SH_API.on) ? `<p class="fd-offer-note" role="note">Test checkout only. No payment will be collected or shipment created. Do not enter real payment details.</p>` : ""}<button class="btn btn-acc btn-lg" data-action="place-order" ${cartIssues().length?"disabled":""}>Record local order · ${fmt(totals.total)}</button>
          </div>
        </div>` : ""}
      </div>
      <aside class="co-r">
        <div class="sum-box rv" style="--d:80ms">
          <h4>${t("order_total")}</h4>
          ${cartGroups().map(g => g.items.map(({ c, p, of }) => `
            <div class="mini-item"><img src="img/${p.img}.jpg" alt="" loading="lazy"><div><span>${esc(p.name.slice(0, 34))}${p.name.length > 34 ? "…" : ""}</span><em>×${c.q} · ${esc(condLabel(of.cond))}</em></div><b>${fmt(of.price * c.q)}</b></div>`).join("")).join("")}
          <div class="sum-row"><span>${t("subtotal")}</span><b>${fmt(totals.sub)}</b></div>
          ${totals.disc ? `<div class="sum-row ok"><span>${t("discount")}</span><b>−${fmt(totals.disc)}</b></div>` : ""}
          <div class="sum-row"><span>${t("delivery_fee")}</span><b>${totals.fee === 0 ? t("free_word") : fmt(totals.fee)}</b></div>
          ${totals.remoteFee ? `<div class="sum-row"><span>${t("remote_fee")}</span><b>${fmt(totals.remoteFee)}</b></div>` : ""}
          <div class="sum-row total"><span>${t("total")}</span><b>${fmt(totals.total)}</b></div>
        </div>
      </aside>
    </div>
  </div>`;
};

/* ---------------- ORDER (success + tracking) ---------------- */
VIEWS.order = function (r) {
  const o = S.orders.find(x => x.id === r.id);
  if (!o) return VIEWS.orders();
  const stage = orderStage(o);
  const stages = [
    ["st1", "st1d"], ["st2", "st2d"], ["st3", "st3d"], ["st4", "st4d"], ["st5", "st5d"],
  ];
  const confetti = stage >= 1 && r.params.new ? `<div class="confetti">${Array.from({ length: 26 }, (_, i) => `<i style="--x:${Math.random() * 100}%;--d:${i * 60}ms;--c:${["#FF6B1A", "#0E7CFF", "#12A150", "#F5B301", "#E23D28"][i % 5]}"></i>`).join("")}</div>` : "";
  return `<div class="wrap order-page">
    ${confetti}
    <div class="ord-hero rv">
      <div class="oh-check">✓</div>
      <div><h1>${o.localOnly?"Local order recorded":stage >= 5 ? t("st5") : t("order_ok_t")}</h1>
      <p>${o.localOnly?"Saved on this device. No payment or shipment initiated.":t("order_ok_d")}</p></div>
      <div class="oh-id"><span>${t("order_no")}</span><b>${o.id}</b><em>${o.date}</em></div>
    </div>
    <div class="ord-grid">
      <div class="ord-l">
        <div class="tl-card rv">
          <h3>${o.localOnly?"Local status timeline":t("timeline")}</h3>${o.localOnly?`<p class="fd-offer-note">Status stages are local simulations, not courier updates.</p>`:""}
          <ol class="tl">
            ${stages.map(([k, d], i) => `
            <li class="tl-step ${stage > i ? "done" : ""} ${stage === i + 1 ? "now" : ""}">
              <span class="tl-dot"></span>
              <div><b>${t(k)}</b><p>${t(d)}</p>${stage === i + 1 && i === 3 ? `<span class="tl-otp">OTP: <b>${o.otp}</b></span>` : ""}</div>
            </li>`).join("")}
          </ol>
          ${stage < 5 ? `<button class="btn btn-ghost btn-sm" data-action="sim-next" data-id="${o.id}">▶ ${t("demo_adv")}</button>` : ""}
          ${o.wa ? `<div class="tl-wa">🟢 ${t("wa_note")}</div>` : ""}
        </div>
        <div class="tl-card rv" style="--d:90ms">
          <h3>${t("order_total")} — ${fmt(o.total)}</h3>
          ${o.items.map(it => { const p = partById(it.p); const sl = sellerById(it.seller); return `
          <div class="mini-item"><img src="img/${p.img}.jpg" alt="" loading="lazy"><div><span>${esc(p.name)}</span><em>×${it.q} · ${esc(condLabel(it.cond))} · ${esc(sl.name)}</em></div><b>${fmt(it.price * it.q)}</b></div>`; }).join("")}
          <div class="ord-acts">
            <button class="btn btn-ghost btn-sm" data-action="invoice" data-id="${o.id}">🧾 ${o.localOnly?"Save order summary":t("invoice_dl")}</button>
            <button class="btn btn-ghost btn-sm" data-action="reorder" data-id="${o.id}">↺ ${t("reorder")}</button>
            ${stage < 3 ? `<button class="btn btn-ghost btn-sm" data-action="cancel-item" data-id="${o.id}">${t("cancel_ord")}</button>` : ""}
            ${stage === 5 ? `<button class="btn btn-ghost btn-sm" data-action="return-req" data-id="${o.id}">${t("ret_req")}</button>` : ""}
          </div>
          <p class="ord-note">${t("addr_change_note")}</p>
        </div>
      </div>
      <aside class="ord-r">
        <div class="tl-card rv" style="--d:60ms">
          <h4>${t("step2")}</h4>
          ${o.addr ? `<p class="ord-addr">${esc(o.addr.name)}<br>${esc(o.addr.addr)}<br>${esc(o.addr.city)} — ${esc(o.addr.pin)}<br>${esc(o.addr.state)}</p>` : `<p class="ord-addr">—</p>`}
          ${o.veh ? `<p class="ord-veh">🚗 ${esc(o.veh)} <small>(packing slip reference)</small></p>` : ""}
        </div>
        <div class="tl-card rv" style="--d:120ms">
          <h4>${t("pay_method")}</h4>
          <p class="ord-pay">${{ upi: t("pm_upi"), card: t("pm_card"), nb: t("pm_nb") }[o.pay] || o.pay} · ${fmt(o.total)} ${o.localOnly?" · Not collected":""}</p>
          <p class="ord-note">${t("ret_window", "") || ""}${t("pol_lbl_window")}: ${o.items.some(it => it.cond === "OEM" || it.cond === "OES") ? t("pol_none") : "30 / 15 / 7 " + t("days")}</p>
        </div>
        <div class="tl-card help-card rv" style="--d:160ms">
          <h4>${t("need_help") || t("sp_title")}</h4>
          <a class="btn btn-ghost btn-sm" href="#/support">${t("sp_ticket")}</a>
        </div>
      </aside>
    </div>
  </div>`;
};

/* ---------------- ORDERS ---------------- */
VIEWS.orders = function (r={params:{}}) {
  if (!S.orders.length) return `<div class="wrap empty-state rv"><div class="es-ic">📦</div><h2>${t("no_orders")}</h2><p>${t("cart_empty_d")}</p><a class="btn btn-acc" href="#/search">${t("keep_shopping")}</a></div>`;
  const q=r.params.q||"",scope=r.params.scope||"",rows=FDBuyer.filter(S.orders,q,scope,partById),page=FDCommerce.pageInfo(rows.length,r.params.pg,10);
  return `<div class="wrap orders-page">
    <h1 class="pg-title rv">${t("my_orders")}</h1><form id="fd-order-search" class="fd-order-filter"><label>Search order or part<input name="q" value="${esc(q)}" placeholder="Order number or part"></label><label>Record type<select name="scope">${[["","All records"],["local","Local orders"],["cancelled","Cancelled local orders"],["sample","Sample / external records"]].map(([v,l])=>`<option value="${v}" ${scope===v?"selected":""}>${l}</option>`).join("")}</select></label><button class="btn btn-acc" type="submit">Search</button></form><p class="fd-offer-note">${rows.length} matching records · local orders are not paid or dispatched.</p>
    <div class="ord-list">
    ${rows.slice(page.start,page.end).map((o, i) => {
      const stage = orderStage(o);
      const stageLbl = o.localOnly?FDBuyer.status(o):t(["st1", "st2", "st3", "st4", "st5"][stage - 1]);
      return `<a class="ord-row rv" href="#/order/${o.id}" style="--d:${i * 60}ms">
        <div class="or-l">
          <span class="or-id">${o.id}</span><em>${o.date}</em>
          <div class="or-thumbs">${o.items.slice(0, 4).map(it => { const p = partById(it.p); return p ? `<img src="img/${p.img}.jpg" alt="" loading="lazy">` : ""; }).join("")}</div>
        </div>
        <div class="or-mid"><b>${esc(o.items[0] ? (partById(o.items[0].p)?.name||o.items[0].p).slice(0, 40) : "")}${o.items.length > 1 ? ` +${o.items.length - 1}` : ""}</b>
          <div class="or-prog"><i style="width:${stage / 5 * 100}%"></i></div><small>${stageLbl}</small></div>
        <div class="or-r"><b>${fmt(o.total)}</b><span class="chip ${stage === 5 ? "c-oem" : "c-oes"}">${stageLbl}</span></div>
      </a>`;
    }).join("")||"<p>No matching orders.</p>"}
    </div><nav class="fd-order-pages" aria-label="Order pagination">${page.current>1?`<a href="#/orders?q=${encodeURIComponent(q)}&amp;scope=${encodeURIComponent(scope)}&amp;pg=${page.current-1}">Previous</a>`:""}<span>Page ${page.current} of ${page.pages}</span>${page.current<page.pages?`<a href="#/orders?q=${encodeURIComponent(q)}&amp;scope=${encodeURIComponent(scope)}&amp;pg=${page.current+1}">Next</a>`:""}</nav>
  </div>`;
};

/* ---------------- GARAGE ---------------- */
VIEWS.garage = function () {
  const v=activeVeh();
  return `<div class="wrap garage-page">
    <div class="fd-garage-showroom"><div><span class="sec-kick">YOUR VEHICLES / YOUR PARTS</span><h2>${v?esc(FDVehicle.identity(v)):"Your personal garage."}</h2><p>${esc(fdProfileNote(v))}</p><a href="#/search?fit=1" class="btn btn-acc">Explore matching parts</a></div><img src="${fdVehicleImage(v)}" alt="${esc(FDVehicle.resolve(v).label+" reference visual")}" width="1000" height="440" data-vehicle-profile="${FDVehicle.resolve(v).type}"></div>
    ${fdReminderPanel()}
    <div class="gg-head rv">
      <div><h1>${t("my_vehicles")}</h1><p>${t("vehicles_note")}</p><p class="gg-rc">🔒 ${t("no_rc")}</p></div>
      <div class="gg-acts">
        <button class="btn btn-ghost" data-action="vin-modal">🔍 ${t("vin_lookup")}</button>
      </div>
    </div>
    <div class="veh-grid">
      ${S.vehicles.length === 0 ? `<div class="empty-mini rv"><p>${t("cart_empty_d")}</p></div>` : ""}
      ${S.vehicles.map((v, i) => `
      <div class="veh-card rv ${fdSameVehicle(S.veh,v) ? "active" : ""}" style="--d:${i * 70}ms">
        <div class="vc-top"><span class="vc-ava fd-vc-symbol" aria-hidden="true"><svg viewBox="0 0 32 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M4 15 7 7h18l3 8v6h-4v-3H8v3H4z M4 15h24 M8 15v1 M24 15v1"/></svg></span>
          <div><b>${esc(v.nickname||v.make+" "+v.model)}</b><span>${esc(v.make+" "+v.model)} · ${esc(v.year)} · ${esc(v.fuel)}${v.variant ? " · " + esc(v.variant) : ""}</span></div>
          ${fdSameVehicle(S.veh,v) ? `<span class="chip c-oem">${t("active_v")}</span>` : `<button class="btn btn-ghost btn-xs" data-action="veh-active" data-i="${i}">${t("set_active")}</button>`}
        </div>
        <div class="fd-garage-car"><img src="${fdVehicleImage(v)}" alt="" width="1000" height="440" loading="lazy"><small>${esc(FDVehicle.resolve(v).label)} · ${esc(v.fuel)}</small></div><div class="vc-plate">${v.mileage!=null?esc(Number(v.mileage).toLocaleString("en-IN"))+" km":"Mileage not entered"}${v.engineCode?" · Engine "+esc(v.engineCode):""}${v.transmission?" · "+esc(v.transmission):""}</div>
        <div class="vc-acts">
          <a class="btn btn-cart btn-sm" href="#/search?fit=1" data-action="veh-shop" data-i="${i}">${t("shop_this")}</a>
          <button class="btn btn-ghost btn-xs" data-action="fd-vehicle-edit" data-i="${i}">Edit details</button><button class="btn btn-ghost btn-xs" data-action="veh-rm" data-i="${i}">${t("remove_v")}</button>
        </div>
      </div>`).join("")}
    </div>
    ${fdWatchPanel()}
    ${fdSavedSearchPanel()}
    ${fdSearchHistory()}
    <div class="gg-add rv">
      <h3>＋ ${t("add_vehicle")}</h3>
      ${vehSelector("ggSel")}
    </div>
  </div>`;
};

/* ---------------- WISHLIST ---------------- */
VIEWS.wishlist = function () {
  const list = S.wish.map(partById).filter(Boolean);
  if (!list.length) return `<div class="wrap empty-state rv"><div class="es-ic">❤️</div><h2>${t("wish_empty")}</h2><p>${t("cart_empty_d")}</p><a class="btn btn-acc" href="#/search">${t("keep_shopping")}</a></div>`;
  return `<div class="wrap">
    <h1 class="pg-title rv">${t("nav_wishlist")} <span class="pg-note">${list.length} ${t("results_found")}</span></h1>
    <div class="pgrid">${list.map((p, i) => card(p, { i })).join("")}</div>
  </div>`;
};

/* ---------------- COMPARE ---------------- */
VIEWS.compare = function () {
  const list = S.cmp.map(partById).filter(Boolean);
  const rows = [
    ["", p => `<img class="cp-img" src="img/${p.img}.jpg" alt="">`],
    ["", p => `<a class="cp-name" href="#/product/${p.id}">${esc(p.name)}</a>`],
    [t("f_price"), p => `<b class="cp-price">${fmt(FDCommerce.offer(p,"")?.o.price||p.from)}</b>`],
    ["Estimated delivered price", p => {const o=FDCommerce.offer(p,"");return o?fmt(FDCommerce.delivered(p,o.o,!!pinZone(S.pin)?.remote)):"—";}],
    ["Catalogue fitment", p => activeVeh()?(fitsPart(p,activeVeh())?"Model match · verify exact fit":"Not matched"):"Select vehicle"],
    ["Installation position", p=>esc(p.side||"Not specified")],
    ["Cross references", p=>esc((p.oes||[]).join(" · ")||"Not listed")],
    ["Weight", p=>esc(p.weight||"Not listed")],["Material",p=>esc(p.material||"Not listed")],["Dimensions",p=>esc(p.dimensions||"Not listed")],["System",p=>esc(catName(p.cat))],["Selected seller",p=>esc(sellerById(FDCommerce.offer(p,"")?.o.seller)?.name||"Not listed")],["Selected condition",p=>esc(condLabel(FDCommerce.offer(p,"")?.o.cond||""))],
    [t("f_cond"), p => p.conds.map(c => `<span class="chip ${condCls(c)}">${esc(condLabel(c))}</span>`).join(" ")],
    [t("f_warranty"), p => esc(FDCommerce.offer(p,"")?.o.wty||"Not listed")],
    [t("f_delivery"), p => {const o=FDCommerce.offer(p,"");return o&&o.o.stock>0?etaLabel(o.o.eta):"Unavailable";}],
    [t("all_offers"), p => `${p.nOffers}`],
    [t("f_brand"), p => esc(p.brand)],
    [t("oem_no"), p => `<span class="cp-oem">${esc(p.oem)}</span>`],
    [t("origin"), p => esc(p.origin)],
    ["", p => `<button class="btn btn-cart btn-sm" data-action="add-cart" data-id="${p.id}" data-oi="${FDCommerce.offer(p,"")?.i??-1}" ${FDCommerce.offer(p,"")?.o.stock>0?"":"disabled"}>${t("add_cart")}</button>`],
  ];
  return `<div class="wrap cmp-page">
    <h1 class="pg-title rv">${t("cmp_title")}</h1><p class="fd-offer-note">Compare catalogue specifications, vehicle model match and estimated single-unit delivery totals. Verify exact fit and dealer terms before purchase.</p>
    ${list.length === 0 ? `<div class="empty-state rv"><div class="es-ic">⇄</div><h2>${t("nav_compare")}</h2><p>${t("cmp_empty")}</p><a class="btn btn-acc" href="#/search">${t("keep_shopping")}</a></div>` : `
    <div class="fd-compare-toolbar"><button class="btn btn-ghost btn-sm" data-action="fd-compare-differences" aria-pressed="false">Show differences only</button><button class="btn btn-ghost btn-sm" data-action="fd-print">Print comparison</button></div><div class="cmp-tbl-wrap rv"><table class="cmp-tbl">
      ${rows.map(([lbl, fn]) => `<tr><th>${lbl}</th>${list.map(p => `<td>${fn(p)}</td>`).join("")}</tr>`).join("")}
      <tr><th></th>${list.map(p => `<td><button class="btn btn-ghost btn-xs" data-action="cmp" data-id="${p.id}">✕ ${t("remove")}</button></td>`).join("")}</tr>
    </table></div>`}
  </div>`;
};

/* ---------------- RFQ ---------------- */
VIEWS.rfq = function () {
  const prefill = S.rfqPre || {};
  return `<div class="wrap rfq-page">
    <div class="rfq-grid">
      <div class="rfq-l rv">
        <span class="sec-kick">REQUEST ANY PART</span>
        <h1>${t("rfq_t")}</h1>
        <p>${t("rfq_d")}</p>
        <div class="rfq-illus"><img src="img/W3.jpg" alt="" loading="lazy"></div>
        <div class="rfq-steps">
          <div><b>1</b><span>${t("rfq_name")}</span></div>
          <div><b>2</b><span>${t("rfq_veh")}</span></div>
          <div><b>3</b><span>${t("rfq_sent_d")}</span></div>
        </div>
      </div>
      <div class="rfq-r rv" style="--d:100ms"><p class="fd-offer-note">You can also <a href="#/part-assistant">prepare a photo-assisted part request</a>.</p>
        <label><span>${t("rfq_name")} *</span><input id="rqName" value="${esc(prefill.q || "")}" placeholder="Rear brake caliper, i20 2019"></label>
        <label><span>${t("rfq_oem")}</span><input id="rqOem" value="${esc(prefill.oem || "")}" placeholder="58520-BX0"></label>
        <label><span>${t("rfq_veh")} *</span><input id="rqVeh" value="${esc(activeVeh() ? vehLabel(activeVeh()) : "")}" placeholder="Hyundai i20 2019 Petrol"></label>
        <label><span>${t("rfq_note")}</span><textarea id="rqNote" rows="3" placeholder="${t("rfq_photo")} / ${t("rfq_urgency") || "urgency"}"></textarea></label>
        <button class="btn btn-acc btn-block" data-action="rq-send">${t("rfq_send")}</button>
      </div>
    </div>
    ${S.rfqs.length ? `<div class="rfq-list rv">
      <h3>${t("my_rfqs")}</h3>
      ${S.rfqs.map((x, i) => `<div class="rfq-row"><div><b>${esc(x.name)}</b><span>${esc(x.veh || "")}${x.oem ? " · " + esc(x.oem) : ""}</span></div>
        <span class="chip ${x.st === "sourcing" ? "c-oes" : x.st === "notified" ? "c-oem" : "c-sal"}">${x.st === "sourcing" ? "🔍 Sourcing from 42 sellers" : x.st === "notified" ? "🔔 Notified" : esc(x.st)}</span></div>`).join("")}
    </div>` : ""}
  </div>`;
};
