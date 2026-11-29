/* SparesHub core — helpers, state, icons, SVG art. Depends on data.js */
"use strict";

/* ---------- tiny DOM utils ---------- */
const $  = s => document.querySelector(s);
const $$ = s => [...document.querySelectorAll(s)];
const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const inr = n => "₹" + Number(n).toLocaleString("en-IN");
const part = id => DEMO.parts.find(p => p.id === id);
const seller = id => DEMO.sellers.find(s => s.id === id);
const veh = id => DEMO.vehicles.find(v => v.id === id) || (S.garageVeh || []).find(v => v.id === id);
const vehName = v => v ? `${v.make} ${v.model} ${v.year}` : "";

/* ---------- state ---------- */
const KEY = "sh-demo-v1";
const PKG_STATUS = ["Order placed","Seller accepted","Packed at warehouse","Dispatched","In transit","Out for delivery","Delivered"];
let S;
function defaultState(){
  const orders = DEMO.seedOrders.map((o,i) => ({
    id:o.id, date:o.date, placed:o.placed, address:o.address,
    items:o.items.map(it => ({...it, statusIdx: i===0 ? 6 : (it.seller==="s3" ? 4 : 5)})),
    pay:"UPI", newFlag:false,
    totals:{ items:o.items.reduce((a,b)=>a+b.price*b.qty,0) }
  }));
  return { lang:"en", role:"buyer", activeVeh:"v1", saved:["v1"], garageVeh:[], cart:[], orders, checkout:null, ribbon:true, accepted:[], rejected:[], adminDone:[], wishlist:[], compare:[], recent:[], coupon:null };
}
function save(){ try{ localStorage.setItem(KEY, JSON.stringify(S)); }catch(e){} }
function load(){
  try{ const raw = localStorage.getItem(KEY); if(raw){ const s = JSON.parse(raw); return Object.assign(defaultState(), s); } }catch(e){}
  return defaultState();
}

/* ---------- i18n ---------- */
function t(k){ const d = DEMO.i18n[S.lang] || DEMO.i18n.en; return d[k] || DEMO.i18n.en[k] || k; }

/* ---------- toast ---------- */
function toast(msg, err){
  msg = locStr(msg);
  const w = $("#toasts"); if(!w) return;
  const dup = [...w.children].find(c => c.dataset.msg === msg);
  if(dup) dup.remove();
  while(w.children.length >= 3) w.firstElementChild.remove();
  const el = document.createElement("div");
  el.className = "toast" + (err ? " err" : "");
  el.dataset.msg = msg;
  el.innerHTML = `<svg viewBox="0 0 24 24" class="ic ic-18"><path d="${err
    ? "M12 8v5m0 3h.01M10.3 3.9 2.8 17a2 2 0 0 0 1.7 3h15a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0Z"
    : "M20 6.5 9.5 17 4 11.5"}" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg><span>${esc(msg)}</span>`;
  w.appendChild(el);
  setTimeout(() => { el.classList.add("out"); setTimeout(() => el.remove(), 260); }, 2600);
}

/* ---------- icons (24x24, stroke=currentColor) ---------- */
const P = (d,extra) => `<path d="${d}" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"${extra||""}/>`;
const ICONS = {
  search:P("M11 4a7 7 0 1 0 0 14 7 7 0 0 0 0-14Zm5 12 4 4"),
  pin:P("M12 21s-7-5.1-7-11a7 7 0 0 1 14 0c0 5.9-7 11-7 11Z")+`<circle cx="12" cy="10" r="2.5" fill="currentColor"/>`,
  garage:P("M3 13.5 5 6.8A2 2 0 0 1 6.9 5.4h10.2a2 2 0 0 1 1.9 1.4l2 6.7M3 13.5h18M3 13.5V19h3m12 0H3m18-5.5V19")+`<circle cx="7.5" cy="16" r="1" fill="currentColor"/><circle cx="16.5" cy="16" r="1" fill="currentColor"/>`,
  box:P("M4 8.5 12 4l8 4.5m-16 0v7L12 20l8-4.5v-7M4 8.5 12 13m8-4.5L12 13m0 7V13"),
  cart:P("M4 5h2l2.2 10.4a2 2 0 0 0 2 1.6h7.2a2 2 0 0 0 2-1.6L20.6 9H7")+`<circle cx="10" cy="20" r="1.4" fill="currentColor"/><circle cx="17.5" cy="20" r="1.4" fill="currentColor"/>`,
  gauge:P("M4 14a8 8 0 1 1 16 0M12 14l4.5-4.5")+`<circle cx="12" cy="14" r="1.6" fill="currentColor"/>`,
  chevD:P("m6 9 6 6 6-6"), chevR:P("m9 6 6 6-6 6"), chevL:P("m15 6-6 6 6 6"),
  check:P("M20 6.5 9.5 17 4 11.5"),
  x:P("M6 6l12 12M18 6 6 18"),
  plus:P("M12 5v14M5 12h14"), minus:P("M5 12h14"),
  trash:P("M4 7h16M9 7V5a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2m3 0-1 13a2 2 0 0 1-2 1.9H9A2 2 0 0 1 7 20L6 7"),
  star:`<path d="M12 3.6l2.5 5 5.5.8-4 3.9.9 5.5-4.9-2.6-4.9 2.6.9-5.5-4-3.9 5.5-.8 2.5-5Z" fill="currentColor"/>`,
  shield:P("M12 3 5 5.5v6c0 4.4 3 8.4 7 9.5 4-1.1 7-5.1 7-9.5v-6L12 3Z")+P("m9 11.5 2.2 2.2L15.5 9.4"),
  truck:P("M2 6h11v10H2zM13 10h4l3 3v3h-7")+`<circle cx="6" cy="17.5" r="1.7" fill="none" stroke="currentColor" stroke-width="1.7"/><circle cx="16.5" cy="17.5" r="1.7" fill="none" stroke="currentColor" stroke-width="1.7"/>`,
  doc:P("M6 3h8l4 4v14H6zM14 3v4h4M9 12h6M9 16h6"),
  wrench:P("M14.5 6.5a4.5 4.5 0 0 1 6 4.2L13 18.2a3.5 3.5 0 0 1-5-5l7.4-7.4ZM6.5 3.5 3 7l4 4 1.6-1.6"),
  clock:P("M12 4a8 8 0 1 0 0 16 8 8 0 0 0 0-16Zm0 3.5V12l3 2.5"),
  upload:P("M12 16V4m0 0L7.5 8.5M12 4l4.5 4.5M4 16v3a1.5 1.5 0 0 0 1.5 1.5h13A1.5 1.5 0 0 0 20 19v-3"),
  card:P("M3 7h18v11H3zM3 11h18M6.5 15H10"),
  bank:P("M3 9.5 12 4l9 5.5M5 9.5V19h14V9.5M9 19v-6M15 19v-6"),
  bolt:P("M13 3 5 13.5h5L10.5 21l8-10.5h-5L13 3Z"),
  phone:P("M7 3.5h3l1.5 4-2 1.5a11 11 0 0 0 5 5l1.5-2 4 1.5v3a2 2 0 0 1-2 2A15.5 15.5 0 0 1 5 5.5a2 2 0 0 1 2-2Z"),
  user:P("M12 4a4 4 0 1 0 0 8 4 4 0 0 0 0-8ZM4.5 20a7.5 7.5 0 0 1 15 0"),
  spark:P("M12 3v3m0 12v3M3 12h3m12 0h3M5.6 5.6l2.1 2.1m8.6 8.6 2.1 2.1M18.4 5.6l-2.1 2.1M7.7 16.3l-2.1 2.1"),
  tag:P("M3 11.5V4h7.5L21 14.5 14.5 21 3 11.5Zm4-4.5h.01"),
  filter:P("M4 6h16l-6.5 8v5.5l-3 1.5V14L4 6Z"),
  disc:P("M12 4a8 8 0 1 0 0 16 8 8 0 0 0 0-16Zm0 5.5a2.5 2.5 0 1 0 0 5 2.5 2.5 0 0 0 0-5Z")+`<circle cx="12" cy="6.5" r="1" fill="currentColor"/><circle cx="16.5" cy="9" r="1" fill="currentColor"/><circle cx="16.5" cy="15" r="1" fill="currentColor"/><circle cx="12" cy="17.5" r="1" fill="currentColor"/><circle cx="7.5" cy="15" r="1" fill="currentColor"/><circle cx="7.5" cy="9" r="1" fill="currentColor"/>`,
  clutch:P("M12 4a8 8 0 1 0 0 16 8 8 0 0 0 0-16Zm0 3a5 5 0 1 0 0 10 5 5 0 0 0 0-10Zm0 3a2 2 0 1 0 0 4 2 2 0 0 0 0-4Z"),
  belt:P("M7 10a4 4 0 1 0 0 8 4 4 0 0 0 0-8Zm10 0a4 4 0 1 0 0 8 4 4 0 0 0 0-8ZM3.5 14h4M16.5 14h4M9 10.8h6M9 17.2h6"),
  sensor:P("M9 12h6v-2a3 3 0 0 0-6 0v2Zm-3.5-3a6.5 6.5 0 0 1 13 0M6 9.5 4.2 8M18 9.5 19.8 8"),
  battery:P("M4 8h16v11H4zM8 5h3M13 5h3M12 11l-2 3h4l-2 3"),
  lamp:P("M4 7c5.5-2.5 11-1.5 14.5 1.5v5C15.5 16.5 9.5 17.5 4 15V7ZM1.5 9H4M1.5 12H4M1.5 15H4m11-8.5L18 5m3.5 7H22"),
  mirror:P("M9 4a5.5 6.5 0 1 0 0 13 5.5 6.5 0 0 0 0-13Zm5 12.5 5.5 6.5M7 6.5c1.5 0 2.5 1.5 2.5 3.5"),
  shock:P("M12 3v3M12 18v3M9 6h6l-6 3.5h6l-6 3.5h6l-6 3.5h6"),
  body:P("M4 15.5l1.3-4L9 10l3-3.5h6L21 10l1 5.5M4 15.5h18M7 15.5V18m10-2.5V18")+`<circle cx="8" cy="18" r="1.4" fill="currentColor"/><circle cx="16" cy="18" r="1.4" fill="currentColor"/>`,
  speed:P("M5 17a8 8 0 1 1 14 0M12 12l3.5-3.5")+`<circle cx="12" cy="14" r="1.5" fill="currentColor"/>`,
  eye:P("M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12Zm9.5 3a3 3 0 1 0 0-6 3 3 0 0 0 0 6Z"),
  image:P("M4 5.5h16A1.5 1.5 0 0 1 21.5 7v10a1.5 1.5 0 0 1-1.5 1.5H4A1.5 1.5 0 0 1 2.5 17V7A1.5 1.5 0 0 1 4 5.5Z")+P("m3.5 16 4.5-4 3.5 3 4-3.5 5.5 4.5")+`<circle cx="15.5" cy="9.5" r="1.6" fill="currentColor"/>`,
  cash:P("M3 7h18v10H3zm9 2.5a2.5 2.5 0 1 0 0 5 2.5 2.5 0 0 0 0-5ZM6 10h.01M18 14h.01"),
  heart:P("M12 20s-7.5-4.6-9.3-9A5.2 5.2 0 0 1 12 6.5 5.2 5.2 0 0 1 21.3 11c-1.8 4.4-9.3 9-9.3 9Z"),
  heartOn:`<path d="M12 20s-7.5-4.6-9.3-9A5.2 5.2 0 0 1 12 6.5 5.2 5.2 0 0 1 21.3 11c-1.8 4.4-9.3 9-9.3 9Z" fill="currentColor"/>`,
  scale:P("M12 4v16M6 20h12M12 6l-6 3 1.6 4.4A3.4 3.4 0 0 0 12 12M12 6l6 3-1.6 4.4A3.4 3.4 0 0 1 12 12"),
  chat:P("M4 6a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H9l-4 4v-4H6a2 2 0 0 1-2-2Z"),
  send:P("M4 12 20 4l-3.4 16-4.2-5.4L4 12Zm8.4 2.6L20 4"),
  engine:P("M7 8h6l2 3h3v6h-3l-2 2H8l-2-2H4v-7h3Zm9 3h4M5 8V5h3v3m-3 0v9"),
  snow:P("M12 3v18M4.2 7.5l15.6 9M19.8 7.5l-15.6 9M12 7l2.5-2.5M12 7 9.5 4.5M12 17l2.5 2.5M12 17l-2.5 2.5"),
  wiper:P("M4 18a8 8 0 0 1 16 0M12 10a10.5 10.5 0 0 1 8 3.5M12 10a10.5 10.5 0 0 0-8 3.5M12 4.5v3"),
  wheel:P("M12 4a8 8 0 1 0 0 16 8 8 0 0 0 0-16Zm0 5a3 3 0 1 0 0 6 3 3 0 0 0 0-6ZM12 13 6 7m6 6 6-6m-6 6v7"),
  coupon:P("M4 8V6h16v2a2 2 0 0 0 0 4v0a2 2 0 0 0 0 4v2H4v-2a2 2 0 0 0 0-4v0a2 2 0 0 0 0-4Zm5-2v12M9 12h.01"),
  flame:P("M12 3c1 3-2 4-2 7a2.2 2.2 0 0 0 4.4 0c0-1-.6-1.8-.6-1.8S16 10 16 12.6A4.4 4.4 0 0 1 7 13c0-4 4-5.4 5-10Z"),
  top:P("M12 19V5m0 0L6 11m12-6-6 6"),
  redo:P("M20 8a8 8 0 1 0 .6 5M20 3v5h-5"),
  quote:P("M8 6C5.5 7.5 4 9.8 4 13v5h6v-6H7c0-2 1-3.4 3-4.4L8 6Zm10 0c-2.5 1.5-4 3.8-4 7v5h6v-6h-3c0-2 1-3.4 3-4.4L18 6Z")
};
function ic(name, cls){ return `<svg viewBox="0 0 24 24" class="ic ${cls||""}" aria-hidden="true">${ICONS[name]||""}</svg>`; }

/* ---------- product illustrations by category (viewBox 0 0 120 90) ---------- */
const INK = "#33506E", ACC2 = "#E8590C", SOFT = "#F0E4DC", LT = "#8FA5BC";
function prodArt(cat){
  const s = (d,w) => `<path d="${d}" fill="none" stroke="${INK}" stroke-width="${w||2.5}" stroke-linecap="round" stroke-linejoin="round"/>`;
  const c = (cx,cy,r,w) => `<circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="${INK}" stroke-width="${w||2.5}"/>`;
  switch(cat){
    case "filters": return `<svg viewBox="0 0 120 90" aria-hidden="true">
      <rect x="43" y="7" width="34" height="8" rx="3" fill="${SOFT}" stroke="${INK}" stroke-width="2"/>
      <rect x="46" y="15" width="28" height="58" rx="12" fill="#fff" stroke="${INK}" stroke-width="2.5"/>
      ${[26,33,40,47,54,61].map(y=>s("M51 "+y+"h18",1.8)).join("")}
      <rect x="47" y="73" width="26" height="8" rx="2.5" fill="${SOFT}" stroke="${INK}" stroke-width="2"/>
      <path d="M84 20c3 6 3 12 0 18" fill="none" stroke="${ACC2}" stroke-width="2.2" stroke-linecap="round" opacity=".6"/>
      <circle cx="84" cy="45" r="2.4" fill="${ACC2}"/></svg>`;
    case "brakes": return `<svg viewBox="0 0 120 90" aria-hidden="true">
      ${c(56,46,29)}${c(56,46,11,2)}<circle cx="56" cy="46" r="4.5" fill="${SOFT}" stroke="${INK}" stroke-width="2"/>
      ${[[56,21],[76,32],[76,60],[56,71],[36,60],[36,32]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="2.6" fill="none" stroke="${INK}" stroke-width="1.8"/>`).join("")}
      <rect x="80" y="14" width="24" height="22" rx="7" fill="${SOFT}" stroke="${ACC2}" stroke-width="2.4"/>
      ${s("M62 30l8-6M62 62l8 6",1.6)}</svg>`;
    case "clutch": return `<svg viewBox="0 0 120 90" aria-hidden="true">
      ${c(60,45,32)}${c(60,45,21,2)}
      ${Array.from({length:12},(_,i)=>{const a=i*Math.PI/6;return `<line x1="${60+Math.cos(a)*14}" y1="${45+Math.sin(a)*14}" x2="${60+Math.cos(a)*20}" y2="${45+Math.sin(a)*20}" stroke="${INK}" stroke-width="1.8"/>`}).join("")}
      <circle cx="60" cy="45" r="8" fill="${SOFT}" stroke="${INK}" stroke-width="2.2"/>
      ${s("M56 37v16M64 37v16",1.6)}</svg>`;
    case "belts": return `<svg viewBox="0 0 120 90" aria-hidden="true">
      <ellipse cx="60" cy="46" rx="44" ry="20" fill="none" stroke="${INK}" stroke-width="2.5"/>
      ${c(38,46,13,2.2)}<circle cx="38" cy="46" r="4" fill="${SOFT}" stroke="${INK}" stroke-width="1.8"/>
      ${c(82,46,13,2.2)}<circle cx="82" cy="46" r="4" fill="${SOFT}" stroke="${INK}" stroke-width="1.8"/>
      ${[0,1,2,3,4,5,6].map(i=>`<line x1="${34+i*7}" y1="26" x2="${38+i*7}" y2="30" stroke="${ACC2}" stroke-width="1.8" opacity=".55"/>`).join("")}</svg>`;
    case "sensors": return `<svg viewBox="0 0 120 90" aria-hidden="true">
      <rect x="42" y="26" width="32" height="36" rx="6" fill="#fff" stroke="${INK}" stroke-width="2.5"/>
      <rect x="28" y="36" width="14" height="16" rx="3" fill="${SOFT}" stroke="${INK}" stroke-width="2.2"/>
      <rect x="74" y="33" width="18" height="10" rx="3" fill="#fff" stroke="${INK}" stroke-width="2.2"/>
      ${s("M78 38h10",1.6)}${s("M92 38c12 0 12 26-2 30",2.2)}
      ${s("M36 30c-8 4-8 26 0 30",1.8)}${s("M28 26c-12 6-12 38 0 44",1.8)}
      <circle cx="58" cy="36" r="3" fill="${ACC2}"/></svg>`;
    case "electrical": return `<svg viewBox="0 0 120 90" aria-hidden="true">
      <rect x="27" y="24" width="66" height="48" rx="6" fill="#fff" stroke="${INK}" stroke-width="2.5"/>
      <rect x="36" y="18" width="12" height="8" rx="2" fill="${SOFT}" stroke="${INK}" stroke-width="2"/>
      <rect x="72" y="18" width="12" height="8" rx="2" fill="${SOFT}" stroke="${INK}" stroke-width="2"/>
      <rect x="35" y="34" width="50" height="16" rx="3.5" fill="${SOFT}" stroke="${ACC2}" stroke-width="2.2"/>
      <path d="M62 37l-5 6h6l-4 5" fill="none" stroke="${ACC2}" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>
      ${s("M35 58h22M35 64h30",1.8)}</svg>`;
    case "lamps": return `<svg viewBox="0 0 120 90" aria-hidden="true">
      <circle cx="47" cy="45" r="27" fill="#fff" stroke="${INK}" stroke-width="2.5"/>
      <circle cx="47" cy="45" r="15" fill="${SOFT}" stroke="${INK}" stroke-width="2"/>
      <rect x="72" y="34" width="17" height="22" rx="4" fill="${SOFT}" stroke="${INK}" stroke-width="2.2"/>
      ${s("M86 37h20M86 45h24M86 53h20",2.2)}
      ${[[47,21],[68,29],[68,61],[47,69]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="2.4" fill="${ACC2}" opacity=".8"/>`).join("")}</svg>`;
    case "mirrors": return `<svg viewBox="0 0 120 90" aria-hidden="true">
      <ellipse cx="52" cy="38" rx="27" ry="21" fill="#EAF1F9" stroke="${INK}" stroke-width="2.5"/>
      <path d="M40 24c8-3 18-2 24 3" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round" opacity=".9"/>
      <path d="M70 51c6 9 12 15 22 19" fill="none" stroke="${INK}" stroke-width="2.5" stroke-linecap="round"/>
      <circle cx="95" cy="73" r="7" fill="${SOFT}" stroke="${INK}" stroke-width="2.2"/>
      <rect x="66" y="30" width="6" height="12" rx="3" fill="${ACC2}" opacity=".85"/></svg>`;
    case "suspension": return `<svg viewBox="0 0 120 90" aria-hidden="true">
      ${s("M60 6v16M60 66v10",2.5)}
      ${[26,35,44,53,62].map(y=>`<ellipse cx="60" cy="${y}" rx="17" ry="4.5" fill="none" stroke="${INK}" stroke-width="2.2"/>`).join("")}
      <circle cx="60" cy="79" r="7.5" fill="${SOFT}" stroke="${INK}" stroke-width="2.4"/><circle cx="60" cy="79" r="3" fill="${ACC2}"/>
      ${s("M84 20l10-4M36 20l-10-4",1.8)}</svg>`;
    case "body": return `<svg viewBox="0 0 120 90" aria-hidden="true">
      <rect x="20" y="18" width="80" height="56" rx="11" fill="#fff" stroke="${INK}" stroke-width="2.5"/>
      <rect x="27" y="25" width="66" height="42" rx="7" fill="none" stroke="${INK}" stroke-width="1.6" stroke-dasharray="4 4"/>
      ${[0,1,2].map(r=>[0,1,2,3,4].map(cQ=>`<circle cx="${41+cQ*10}" cy="${35+r*11}" r="1.9" fill="${INK}" opacity=".55"/>`).join("")).join("")}
      <path d="M27 60c8 0 12-8 20-8" fill="none" stroke="${ACC2}" stroke-width="2.2" stroke-linecap="round" opacity=".6"/></svg>`;
    case "engine": return `<svg viewBox="0 0 120 90" aria-hidden="true">
      ${s("M34 36h24l8 10h12v22H62l-8 8H40l-8-8H22V46h12z",2.5)}
      ${s("M34 36V28h10v8M86 46h12M86 54h8",2)}
      ${[44,52,60,68].map(x=>s(`M${x} 46v16`,1.6)).join("")}
      <circle cx="102" cy="50" r="6" fill="none" stroke="${ACC2}" stroke-width="2.2"/>
      <rect x="18" y="44" width="8" height="14" rx="2" fill="${SOFT}" stroke="${INK}" stroke-width="2"/></svg>`;
    case "ac": return `<svg viewBox="0 0 120 90" aria-hidden="true">
      <circle cx="52" cy="45" r="26" fill="none" stroke="${INK}" stroke-width="2.5"/>
      <circle cx="52" cy="45" r="8" fill="${SOFT}" stroke="${INK}" stroke-width="2.2"/>
      ${[0,60,120,180,240,300].map(a=>{const r=a*Math.PI/180;return `<line x1="${52+Math.cos(r)*10}" y1="${45+Math.sin(r)*10}" x2="${52+Math.cos(r)*23}" y2="${45+Math.sin(r)*23}" stroke="${INK}" stroke-width="2.2" stroke-linecap="round"/>`}).join("")}
      ${s("M88 28c8 6 8 28 0 34M94 22c12 9 12 37 0 46",2.2)}
      ${s("M30 20c-6 4-6 10 0 14",1.6)}</svg>`;
    case "wipers": return `<svg viewBox="0 0 120 90" aria-hidden="true">
      ${s("M18 68a42 42 0 0 1 84 0",2.5)}
      ${s("M28 68a32 32 0 0 1 40-30",2.5)}
      ${s("M36 68a24 24 0 0 1 30-22",2.5)}
      ${s("M60 68V46l38-16",2)}
      <circle cx="60" cy="68" r="5" fill="${SOFT}" stroke="${INK}" stroke-width="2.2"/>
      <path d="M96 50l4 8" stroke="${ACC2}" stroke-width="2.4" stroke-linecap="round"/></svg>`;
    case "steering": return `<svg viewBox="0 0 120 90" aria-hidden="true">
      ${c(60,45,30)}${c(60,45,10,2.2)}
      ${[90,210,330].map(a=>{const r=a*Math.PI/180;return `<line x1="${60+Math.cos(r)*12}" y1="${45+Math.sin(r)*12}" x2="${60+Math.cos(r)*28}" y2="${45+Math.sin(r)*28}" stroke="${INK}" stroke-width="2.2" stroke-linecap="round"/>`}).join("")}
      ${[0,1,2,3].map(i=>{const r=(i*90+20)*Math.PI/180;return `<circle cx="${60+Math.cos(r)*20}" cy="${45+Math.sin(r)*20}" r="2.2" fill="${ACC2}" opacity=".8"/>`}).join("")}</svg>`;
    default: return `<svg viewBox="0 0 120 90" aria-hidden="true">${c(60,45,26)}${s("M48 45h24M60 33v24",2)}</svg>`;
  }
}
function carArt(cls){
  return `<svg viewBox="0 0 130 66" class="${cls||""}" aria-hidden="true">
    <path d="M8 52c0-6 3-9 9-11l9-16c2-4 6-6 10-6h30c4 0 8 2 10 5l10 15 18 4c7 2 10 5 10 11v4H8z" fill="#fff" stroke="currentColor" stroke-width="2.4" stroke-linejoin="round"/>
    <path d="M32 21l7-3h26l8 12H32zM48 18v12" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/>
    <circle cx="36" cy="54" r="9" fill="currentColor"/><circle cx="94" cy="54" r="9" fill="currentColor"/>
    <circle cx="36" cy="54" r="3.5" fill="#fff"/><circle cx="94" cy="54" r="3.5" fill="#fff"/></svg>`;
}

/* ---------- product photo (web image with SVG line-art fallback) ---------- */
function partPhoto(p, cls){
  return `<span class="phw ${cls||""}"><img src="img/${p.id}.jpg" alt="${esc(p.name)}" loading="lazy" onerror="this.closest('.phw').classList.add('noimg');this.remove()">${prodArt(p.cat)}</span>`;
}

/* ---------- gauge (SVG arc, 0..1) ---------- */
function gauge(pct, color){
  const L = 132.7, off = (L * (1 - Math.max(0, Math.min(1, pct)))).toFixed(1);
  return `<svg viewBox="0 0 100 58" style="width:100%;max-width:190px" aria-hidden="true">
    <path d="M6 50 A44 44 0 0 1 94 50" fill="none" stroke="#E4E7EC" stroke-width="10" stroke-linecap="round"/>
    <path d="M6 50 A44 44 0 0 1 94 50" fill="none" stroke="${color||"var(--acc)"}" stroke-width="10" stroke-linecap="butt" stroke-dasharray="${L}" stroke-dashoffset="${off}" style="transition:stroke-dashoffset .8s ease"/>
    <circle cx="50" cy="50" r="3.5" fill="${color||"var(--acc)"}"/></svg>`;
}

/* ---------- info tip (italic i) ---------- */
function tip(text){ return `<span class="info-tip" tabindex="0" data-tip="${esc(text)}" aria-label="More information">i</span>`; }

/* ---------- freight / price helpers ---------- */
const FREE_SHIP = 999, SHIP_FEE = 79;
function lineFreight(price, qty){ return price * qty >= FREE_SHIP ? 0 : SHIP_FEE; }
function landedPrice(o){ const p = part(o.partId); return (p ? o.price : 0) + lineFreight(o.price, o.qty); }
function discount(pct0, mrp, price){ return Math.round((1 - price / mrp) * 100); }
function stars(r, n){
  return `<span class="stars">${ic("star")} ${r}<small>(${n})</small></span>`;
}
function condBadge(cond, grade){
  if(cond === "OEM")  return `<span class="badge b-blue">${ic("shield")} Genuine OEM</span>`;
  if(cond === "OES")  return `<span class="badge b-gray">${ic("shield")} OES</span>`;
  if(cond === "REFURB") return `<span class="badge b-gold">${ic("wrench")} Refurb · Grade ${grade||"A"}</span>`;
  return "";
}
/* ---------- fitment engine ----------
   Works for pilot vehicles (fit: ["v1"…]) AND any carDB vehicle added by the
   user (fm: ["Make|Model"]). Legacy fit ids are expanded to make|model so old
   parts match newly-added cars of the same model line. Optional p.fuel makes
   a part fuel-specific (e.g. diesel-only filters). */
function fitsVeh(p, v){
  if(!v) return { fit:false, why:"noveh" };
  if(p.universal) return { fit:true, universal:true };
  const mm = v.make + "|" + v.model;
  let ok = false;
  if(Array.isArray(p.fit) && p.fit.includes(v.id)) ok = true;
  if(Array.isArray(p.fm) && p.fm.includes(mm)) ok = true;
  if(Array.isArray(p.fit)) for(const fid of p.fit){
    const fv = DEMO.vehicles.find(x => x.id === fid);
    if(fv && fv.make + "|" + fv.model === mm) ok = true;
  }
  if(ok && p.fuel && v.fuel !== p.fuel) return { fit:false, why:"fuel" };
  return { fit:ok };
}
function fitsActive(p){
  const v = veh(S.activeVeh);
  const r = fitsVeh(p, v);
  if(r.universal) return { fit:true, label:"Universal fit", cls:"b-blue" };
  if(r.fit) return { fit:true, label:`Fits ${v.model} '${String(v.year).slice(2)}`, cls:"b-green" };
  if(r.why === "fuel") return { fit:false, label:`${v.fuel} variant not listed`, cls:"b-gold" };
  return { fit:false, label:"Check fitment", cls:"b-gray" };
}

/* ---------- deterministic reviews ---------- */
function partReviews(p){
  if(p._rev) return p._rev;
  const seed = [...p.id].reduce((a,c) => a + c.charCodeAt(0), 0);
  const names = DEMO.reviewNames, txt = DEMO.reviewTexts;
  const n = 3 + seed % 3;
  const out = [];
  for(let i = 0; i < n; i++){
    const star = i === 0 ? Math.round(p.rating)
      : i === 1 ? Math.max(3, Math.round(p.rating) - 1)
      : 3 + ((seed + i*7) % 3);
    const bank = txt[Math.min(5, Math.max(3, star))] || txt[4];
    const days = 6 + ((seed*3 + i*11) % 160);
    out.push({ name:names[(seed + i*5) % names.length], stars:Math.min(5, star),
      text:bank[(seed + i*3) % bank.length], days, verified:true,
      helpful:2 + ((seed + i*13) % 24) });
  }
  p._rev = out; return out;
}
function ratingDist(p){
  const r5 = Math.round((p.rating >= 4.5 ? .68 : p.rating >= 4 ? .58 : .48) * 100);
  const r4 = Math.round(.22 * (100 - r5)); const r3 = Math.round(.5 * (100 - r5 - r4));
  const r2 = Math.round(.6 * (100 - r5 - r4 - r3)); const r1 = 100 - r5 - r4 - r3 - r2;
  return [r5, r4, r3, r2, r1];
}

/* ---------- coupons ---------- */
function couponCalc(code, totals){
  const c = (DEMO.coupons||[]).find(x => x.code === code);
  if(!c) return { ok:false, msg:"Invalid coupon code" };
  const items = totals.items, freight = totals.freight;
  const base = items;
  if(base < c.min) return { ok:false, msg:`Add ${inr(c.min - base)} more to use ${c.code}` };
  let off = 0, shipOff = 0;
  if(c.pct) off = Math.min(Math.round(base * c.pct / 100), c.cap || Infinity);
  if(c.flat) off = c.flat;
  if(c.ship) shipOff = freight;
  return { ok:true, off, shipOff, code:c.code, label:c.label };
}

/* ---------- SVG chart builders (no libraries) ---------- */
function chartBars(data, opts){
  opts = opts || {};
  const W = opts.w || 560, H = opts.h || 170, pad = 26;
  const max = Math.max(...data.map(d => d.v), 1);
  const bw = (W - pad*2) / data.length;
  const bars = data.map((d,i) => {
    const h = (d.v / max) * (H - pad*1.6);
    const x = pad + i*bw + bw*.18, y = H - pad*.7 - h;
    return `<g class="cbar"><title>${esc(d.l)}: ${esc(String(d.t || d.v))}</title>
      <rect x="${x.toFixed(1)}" y="${y.toFixed(1)}" width="${(bw*.64).toFixed(1)}" height="${Math.max(2,h).toFixed(1)}" rx="3.5" fill="url(#gbar)" style="--i:${i}"></rect>
      ${d.l ? `<text x="${(x + bw*.32).toFixed(1)}" y="${H - pad*.32}" text-anchor="middle">${esc(d.l)}</text>` : ""}</g>`;
  }).join("");
  return `<svg viewBox="0 0 ${W} ${H}" class="chart" role="img" aria-label="${esc(opts.label||"bar chart")}" preserveAspectRatio="xMidYMid meet">
    <defs><linearGradient id="gbar" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#FF6A2B"/><stop offset="1" stop-color="#E8590C"/></linearGradient></defs>
    ${bars}</svg>`;
}
function chartArea(data, opts){
  opts = opts || {};
  const W = opts.w || 560, H = opts.h || 190, pad = 30;
  const max = Math.max(...data.map(d => d.v), 1), min = Math.min(...data.map(d => d.v));
  const X = i => pad + i * ((W - pad*2) / (data.length - 1));
  const Y = v => H - pad*.8 - ((v - min) / (max - min || 1)) * (H - pad*1.7);
  const pts = data.map((d,i) => `${X(i).toFixed(1)},${Y(d.v).toFixed(1)}`).join(" ");
  const dots = data.map((d,i) => `<g><title>${esc(d.l)}: ${esc(String(d.t || d.v))}</title><circle cx="${X(i).toFixed(1)}" cy="${Y(d.v).toFixed(1)}" r="3" fill="#fff" stroke="#E8590C" stroke-width="2"/></g>`).join("");
  return `<svg viewBox="0 0 ${W} ${H}" class="chart chart-area" role="img" aria-label="${esc(opts.label||"trend chart")}" preserveAspectRatio="xMidYMid meet">
    <defs><linearGradient id="garea" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="rgba(232,89,12,.30)"/><stop offset="1" stop-color="rgba(232,89,12,.02)"/></linearGradient></defs>
    <path d="M${pad},${H - pad*.8} L${pts.replaceAll(" ", " L")} L${X(data.length-1).toFixed(1)},${H - pad*.8} Z" fill="url(#garea)"/>
    <polyline points="${pts}" fill="none" stroke="#E8590C" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>
    ${dots}</svg>`;
}
function chartDonut(items, opts){
  opts = opts || {};
  const total = items.reduce((a,b) => a + b.v, 0) || 1;
  const colors = ["#E8590C","#1F6FEB","#0B8457","#DC6803","#7C3AED","#0E7490"];
  let a0 = -Math.PI/2, segs = "";
  items.forEach((it,i) => {
    const a1 = a0 + (it.v / total) * Math.PI * 2;
    const large = (a1 - a0) > Math.PI ? 1 : 0;
    const [x0,y0] = [60 + Math.cos(a0)*44, 60 + Math.sin(a0)*44];
    const [x1,y1] = [60 + Math.cos(a1)*44, 60 + Math.sin(a1)*44];
    segs += `<path d="M${x0.toFixed(1)},${y0.toFixed(1)} A44,44 0 ${large} 1 ${x1.toFixed(1)},${y1.toFixed(1)}" fill="none" stroke="${colors[i % colors.length]}" stroke-width="16"><title>${esc(it.l)}: ${it.v}</title></path>`;
    a0 = a1;
  });
  const legend = items.map((it,i) => `<span class="dleg"><i style="background:${colors[i % colors.length]}"></i>${esc(it.l)} <b>${Math.round(it.v/total*100)}%</b></span>`).join("");
  return `<div class="donut-wrap"><svg viewBox="0 0 120 120" class="donut" role="img" aria-label="${esc(opts.label||"distribution")}">${segs}<text x="60" y="57" text-anchor="middle" class="dt">${opts.center || total}</text><text x="60" y="72" text-anchor="middle" class="dl2">${esc(opts.sub || "")}</text></svg><div class="dleg-wrap">${legend}</div></div>`;
}

/* ================= LOCALIZATION ENGINE (DOM post-render pass) =================
   Translates every visible string via DEMO.loc exact map + regex rules.
   English is a no-op. Runs after each render — see app.js. */
function locStr(str){
  if(!str || S.lang === "en") return str;
  const L = DEMO.loc && DEMO.loc[S.lang]; if(!L) return str;
  const key = String(str).trim().replace(/\s+/g, " ");
  if(!key || key.length > 200) return str;
  if(L.exact && Object.prototype.hasOwnProperty.call(L.exact, key)) return L.exact[key];
  if(L.rx) for(const [rx, rep] of L.rx){ if(rx.test(key)) return key.replace(rx, rep); }
  return str;
}
function localize(root){
  if(S.lang === "en" || !DEMO.loc || !DEMO.loc[S.lang]) return;
  root = root || document.body;
  const walk = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, {
    acceptNode(n){ return n.textContent && n.textContent.trim() ? NodeFilter.FILTER_ACCEPT : NodeFilter.FILTER_REJECT; }
  });
  let n;
  while((n = walk.nextNode())){
    const raw = n.textContent;
    const m = raw.match(/^(\s*)([\s\S]*?)(\s*)$/);
    if(!m || !m[2]) continue;
    const v = locStr(m[2]);
    if(v !== m[2]) n.textContent = m[1] + v + m[3];
  }
  root.querySelectorAll("[placeholder],[title],[aria-label],[data-tip]").forEach(el => {
    ["placeholder","title","aria-label","data-tip"].forEach(a => {
      const val = el.getAttribute(a); if(!val) return;
      const v = locStr(val); if(v !== val) el.setAttribute(a, v);
    });
  });
}

/* ================= MOTION SYSTEM =================
   Scroll reveals, count-ups, ripples, typewriter, confetti, gauges. */
let _revealObs = null, _typeTimer = null;

function _easing(t){ return 1 - Math.pow(1 - t, 3); }

function _countUp(el){
  const raw = el.dataset.count || el.textContent.trim();
  const m = String(raw).match(/^([^\d]*)([\d,.]+)(.*)$/); if(!m) return;
  const [, pre, numStr, post] = m;
  const target = parseFloat(numStr.replace(/,/g, "")); if(isNaN(target)) return;
  const decimals = (numStr.split(".")[1] || "").length;
  const dur = 950, t0 = performance.now();
  const tick = now => {
    const p = Math.min(1, (now - t0) / dur), v = target * _easing(p);
    el.textContent = pre + v.toLocaleString("en-IN", { minimumFractionDigits: decimals, maximumFractionDigits: decimals }) + post;
    if(p < 1) requestAnimationFrame(tick);
  };
  requestAnimationFrame(tick);
}

function _ripple(e){
  const b = e.currentTarget; if(b.disabled) return;
  const r = b.getBoundingClientRect(), d = Math.max(r.width, r.height) * 1.15;
  const s = document.createElement("span");
  s.className = "ripple";
  s.style.cssText = `width:${d}px;height:${d}px;left:${e.clientX - r.left - d/2}px;top:${e.clientY - r.top - d/2}px`;
  b.appendChild(s); setTimeout(() => s.remove(), 650);
}

function _typewriter(input){
  clearInterval(_typeTimer);
  const phrases = (DEMO.typePhrases && DEMO.typePhrases[S.lang]) || DEMO.typePhrases.en;
  let pi = 0, ci = 0, deleting = false;
  const step = () => {
    if(document.activeElement === input){ return; } /* don't fight the user */
    const ph = phrases[pi];
    if(!deleting){
      ci++;
      input.placeholder = "“" + ph.slice(0, ci) + "”" + (ci < ph.length ? "|" : "");
      if(ci >= ph.length){ deleting = true; return; }
    } else {
      ci -= 2; if(ci <= 0){ ci = 0; deleting = false; pi = (pi + 1) % phrases.length; }
      input.placeholder = "“" + ph.slice(0, Math.max(0, ci)) + "”";
    }
  };
  input.placeholder = "“" + phrases[0].slice(0, 1) + "”";
  _typeTimer = setInterval(step, deleting ? 40 : 75);
}

function _confetti(){
  if(matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const colors = ["#FF6A2B","#2BD98B","#3F6EFB","#FFC53D","#ffffff"];
  const wrap = document.createElement("div");
  wrap.className = "confetti-wrap"; wrap.setAttribute("aria-hidden", "true");
  for(let i = 0; i < 90; i++){
    const c = document.createElement("i");
    const x = Math.random() * 100, delay = Math.random() * .35, dur = 1.9 + Math.random() * 1.4;
    const rot = Math.random() * 720 - 360, drift = (Math.random() * 2 - 1) * 160;
    c.style.cssText = `left:${x}vw;background:${colors[i % colors.length]};animation-delay:${delay}s;--dur:${dur}s;--rot:${rot}deg;--drift:${drift}px`;
    wrap.appendChild(c);
  }
  document.body.appendChild(wrap);
  setTimeout(() => wrap.remove(), 3600);
}

/* ---------- motion extras: fly-to-cart, tilt, parallax, back-to-top ---------- */
function _flyToCart(fromEl){
  if(matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const cart = $("#navCart"); if(!cart || !fromEl) return;
  const f = fromEl.getBoundingClientRect(), t = cart.getBoundingClientRect();
  const ghost = document.createElement("div");
  ghost.className = "fly-item";
  ghost.style.left = f.left + f.width/2 - 17 + "px";
  ghost.style.top = f.top + f.height/2 - 17 + "px";
  const dx = t.left + t.width/2 - (f.left + f.width/2), dy = t.top + t.height/2 - (f.top + f.height/2);
  ghost.style.setProperty("--dx", dx + "px");
  ghost.style.setProperty("--dy", dy + "px");
  document.body.appendChild(ghost);
  setTimeout(() => ghost.remove(), 720);
}
function _tilt(el, e){
  if(matchMedia("(prefers-reduced-motion: reduce)").matches || e.pointerType === "touch") return;
  const r = el.getBoundingClientRect();
  const rx = ((e.clientY - r.top) / r.height - .5) * -5;
  const ry = ((e.clientX - r.left) / r.width - .5) * 5;
  el.style.transform = `perspective(900px) rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg) translateY(-3px)`;
}
function _tiltOff(el){ el.style.transform = ""; }

/* called after every render — wires up all motion */
function enhance(){
  const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* page transition */
  const view = $("#view");
  if(view && !reduced){
    view.classList.remove("page-in"); void view.offsetWidth; view.classList.add("page-in");
  }

  /* tag reveal targets + stagger */
  const groups = [".cat-grid > *", ".p-grid > *", ".how-steps > *", ".trust-band > *",
                  ".rail .p-card", ".offer", ".kpi", ".co-card", ".garage-veh", ".dtable tbody tr",
                  ".q-row", ".cart-row", ".sect-head", ".foot-col", ".step"];
  const targets = [];
  groups.forEach(g => $$(g).forEach(el => { if(!el.classList.contains("rv")){ el.classList.add("rv"); targets.push(el); } }));
  /* NOTE: hero elements use their own heroRise keyframes — no .rv needed */
  /* stagger within each parent */
  const byParent = new Map();
  targets.forEach(el => {
    const p = el.parentElement, i = byParent.get(p) || 0;
    byParent.set(p, i + 1);
    el.style.transitionDelay = Math.min(i * 55, 440) + "ms";
  });

  /* observe + fire */
  if(_revealObs) _revealObs.disconnect();
  if(reduced){ $$(".rv").forEach(el => el.classList.add("in")); }
  else {
    _revealObs = new IntersectionObserver(entries => {
      entries.forEach(en => {
        if(!en.isIntersecting) return;
        const el = en.target;
        el.classList.add("in"); _revealObs.unobserve(el);
        setTimeout(() => { el.classList.remove("rv", "in"); el.style.transitionDelay = ""; }, 800);
      });
    }, { threshold: .08, rootMargin: "0px 0px -6% 0px" });
    $$(".rv").forEach(el => _revealObs.observe(el));
  }

  /* count-ups */
  if(!reduced){
    $$("#view .hero-stats b, #view .kpi .val, #view [data-count]").forEach(el => {
      if(el.dataset.countDone) return;
      el.dataset.countDone = "1";
      if(!el.dataset.count && /^[^\d]*[\d,]+/.test(el.textContent)) el.dataset.count = el.textContent.trim();
      _countUp(el);
    });
  }

  /* ripples on buttons */
  $$(".btn:not([data-rip])").forEach(b => { b.dataset.rip = "1"; b.addEventListener("pointerdown", _ripple); });

  /* card tilt + shine (desktop pointers only) */
  $$(".p-card, .cat-tile, .veh-card").forEach(c => {
    if(c.dataset.tilt) return; c.dataset.tilt = "1";
    c.addEventListener("pointermove", e => _tilt(c, e));
    c.addEventListener("pointerleave", () => _tiltOff(c));
  });

  /* parallax orbs in hero */
  const hero = $(".hero");
  if(hero && !reduced){
    const orbs = $(".hero-orbs");
    if(orbs){
      hero.onpointermove = e => {
        const r = hero.getBoundingClientRect();
        const x = (e.clientX - r.left)/r.width - .5, y = (e.clientY - r.top)/r.height - .5;
        orbs.style.transform = `translate(${x*26}px,${y*18}px)`;
      };
    }
  }

  /* back-to-top FAB */
  const fab = $("#toTop");
  if(fab){
    const ring = fab.querySelector(".ring-fg");
    const upd = () => {
      const h = document.documentElement;
      const max = h.scrollHeight - innerHeight;
      const p = max > 0 ? Math.min(1, scrollY/max) : 0;
      fab.classList.toggle("show", scrollY > 520);
      if(ring) ring.style.strokeDashoffset = String(75.4 - p*75.4);
    };
    if(!window._fabWired){ window._fabWired = true; addEventListener("scroll", upd, { passive:true }); }
    upd();
  }

  /* bar chart grow-in when visible */
  $$(".chart rect").forEach(r => { r.classList.add("grow"); });

  /* hero typewriter */
  const hq = $("#heroQ");
  if(hq && !reduced) _typewriter(hq); else clearInterval(_typeTimer);

  /* image fade-in */
  if(!reduced) $$("img.phw-img, .p-art img, .pd-gallery img").forEach(img => {
    if(img.complete) return;
    img.classList.add("img-fade");
    img.addEventListener("load", () => img.classList.add("ld"), { once: true });
    img.addEventListener("error", () => img.classList.add("ld"), { once: true });
  });

  /* gauges + bars animate when visible */
  $$(".gauge circle.val, .bar i").forEach(el => el.classList.add("anim"));

  /* header shadow on scroll */
  const tb = $("#topbar");
  if(tb){ const onScroll = () => tb.classList.toggle("scrolled", scrollY > 8); onScroll(); }
}
