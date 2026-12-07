"use strict";
const FDCommerce = (function model(){
 const aliases={"headlight":"headlamp","headlights":"headlamp","headlamps":"headlamp","shock absorber":"shock","shockers":"shock","wing mirror":"mirror","side mirror":"mirror","brake rotor":"brake disc","brake rotors":"brake disc","air cleaner":"air filter","spark plugs":"spark plug","wiper blades":"wiper blade","alternators":"alternator","starter motor":"starter"};
 const normalize=s=>String(s||"").toLowerCase().replace(/[^a-z0-9]+/g,"");
 function match(p,q,cat){const text=String(q||"").trim().toLowerCase(),n=normalize(text);if(!n)return true;const fields=[p.name,p.brand,p.oem,...(p.oes||[]),cat];if(fields.some(x=>normalize(x).includes(n)))return true;const alias=aliases[text];if(alias&&fields.some(x=>normalize(x).includes(normalize(alias))))return true;const words=text.split(/\s+/).map(normalize).filter(Boolean);return words.length>1&&words.every(w=>fields.some(f=>normalize(f).includes(w)));}
 function score(p,q,cat){const n=normalize(q);if(!n)return 0;if(normalize(p.oem)===n)return 100;if((p.oes||[]).some(x=>normalize(x)===n))return 95;if(normalize(p.name)===n)return 90;if(normalize(p.oem).startsWith(n))return 80;if(normalize(p.name).startsWith(n))return 70;if(normalize(p.name).includes(n))return 60;return match(p,q,cat)?40:0;}
 function vehicleKey(v){return [v.make,v.model,String(v.year||""),v.fuel||"",v.variant||""].map(x=>String(x||"").trim()).join("|");}
 function validateVehicle(v,carDB){const m=(carDB[v.make]||[]).find(x=>x.m===v.model);return !!m&&Number.isInteger(+v.year)&&+v.year>=m.y[0]&&+v.year<=m.y[1]&&m.f.includes(v.fuel)&&(!v.variant||m.v.includes(v.variant));}
 function offer(p,condition,seller){const options=(p?.offers||[]).map((o,i)=>({o,i})).filter(x=>(!condition||x.o.cond===condition)&&(!seller||x.o.seller===seller));return options.sort((a,b)=>Number(b.o.stock>0)-Number(a.o.stock>0)||a.o.price-b.o.price)[0]||null;}
 function warrantyMonths(w){const m=String(w||"").match(/(\d+)\s*(year|month|day)/i);return m?Number(m[1])*(/year/i.test(m[2])?12:/day/i.test(m[2])?1/30:1):null;}
 function eligibleOffers(p,filters={}){return (p?.offers||[]).map((o,i)=>({o,i})).filter(({o})=>{const w=warrantyMonths(o.wty);return (!filters.cond||o.cond===filters.cond)&&(!filters.seller||o.seller===filters.seller)&&(!(filters.stock==="1"||filters.eta)||o.stock>0)&&(!filters.eta||o.eta<=Number(filters.eta))&&(!filters.min||o.price>=Number(filters.min))&&(!filters.max||o.price<=Number(filters.max))&&(!(filters.wty==="1"||filters.wty==="0")||(w!==null&&(filters.wty==="1"?w>=12:w<12)));});}
 function searchOffer(p,filters={},remote=false){const rows=eligibleOffers(p,filters);return rows.sort((a,b)=>Number(b.o.stock>0)-Number(a.o.stock>0)||(filters.sort==="fast"?a.o.eta-b.o.eta:filters.sort==="delivered"?delivered(p,a.o,remote)-delivered(p,b.o,remote):0)||a.o.price-b.o.price||a.i-b.i)[0]||null;}
 function pageInfo(total,page,size=24){const pages=Math.max(1,Math.ceil(total/size)),current=Math.min(pages,Math.max(1,Number.parseInt(page,10)||1)),start=(current-1)*size;return {pages,current,start,end:Math.min(start+size,total)};}
 function delivered(p,o,remote){return o.price+(p.opts.bulky?499:o.price<499?79:0)+(remote?150:0);}
 function refurbished(parts){const ids=new Set();return parts.filter(p=>{if(ids.has(p.id)||!p.offers.some(o=>o.cond==="REFA"&&o.stock>0))return false;ids.add(p.id);return true;}).slice(0,10);}
 function recent(list,id){return [id,...(Array.isArray(list)?list:[]).filter(x=>x!==id)].slice(0,12);}
 function vehicleMatch(p,v){return !!v&&(p.fits.includes("*")||p.fits.includes(v.make+"|"+v.model));}
 function selectCategory(parts,v,cat){return parts.filter(p=>p.cat===cat&&(!v||vehicleMatch(p,v))&&p.offers.some(o=>o.stock>0));}
 function watchKey(pid,seller,cond){return JSON.stringify([String(pid),String(seller),String(cond)]);}
 function watchOffer(p,w){return p?.offers.find(o=>o.seller===w.seller&&o.cond===w.cond)||null;}
 function bulkReferences(raw){const lines=String(raw||"").replace(/^\uFEFF/,"").split(/\r?\n/).map(x=>x.trim().replace(/^"|"$/g,"")).filter(x=>x&&!/^(reference|oem)$/i.test(x));if(!lines.length||lines.length>100||lines.some(x=>x.length>150||x.includes(",")||!normalize(x)))return {error:"Provide 1–100 valid references, one per line, with no extra CSV columns.",refs:[],duplicates:0};const seen=new Set(),refs=lines.filter(x=>{const k=normalize(x);if(seen.has(k))return false;seen.add(k);return true;});return {error:"",refs,duplicates:lines.length-refs.length};}
 return {match,score,vehicleKey,validateVehicle,offer,warrantyMonths,eligibleOffers,searchOffer,pageInfo,delivered,refurbished,recent,vehicleMatch,selectCategory,watchKey,watchOffer,bulkReferences};
})();
if(typeof module!=="undefined")module.exports=FDCommerce;
