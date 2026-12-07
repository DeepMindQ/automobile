"use strict";
const FDCatalogue=(()=>{
 const text=v=>String(v??"").trim(),norm=v=>text(v).toLowerCase().replace(/[^\p{L}\p{N}]+/gu,""),num=v=>typeof v==="number"&&Number.isFinite(v)&&v>=0?v:null;
 const inc=(m,k,n=1)=>m.set(k,(m.get(k)||0)+n);
 function analyse(db,images,filters={}){
  const assets=new Set(images),cats=new Map((db.cats||[]).map(c=>[c.id,c.en||c.id])),sellers=new Map((db.sellers||[]).map(s=>[s.id,s.name])),modelKeys=Object.entries(db.carDB||{}).flatMap(([make,models])=>models.map(m=>[make,m.m,make+"|"+m.m])),valid=new Set(modelKeys.map(x=>x[2])),category=new Map(),conditions=new Map(),dealer=new Map(),coverage=new Map(),refs=new Map(),imageUses=new Map(),issues=[],positions=[],universal=new Map();
  let parts=0,offers=0,availableParts=0,inStockOffers=0,stock=0,retailCents=0,zero=0,low=0,unknownStock=0,missingReference=0,missingImage=0,missingFitment=0,unknownFitment=0,universalParts=0,universalAvailable=0;
  for(const p of db.parts||[]){
   if(filters.cat&&p.cat!==filters.cat)continue;const fit=Array.isArray(p.fits)?p.fits:[],all=fit.includes("*"),specific=[...new Set(fit.filter(x=>valid.has(x)))];if(filters.make&&!all&&!specific.some(x=>x.startsWith(filters.make+"|")))continue;if(filters.model&&!all&&!specific.includes(filters.make+"|"+filters.model))continue;
   const os=(Array.isArray(p.offers)?p.offers:[]).filter(o=>(!filters.seller||o.seller===filters.seller)&&(!filters.cond||o.cond===filters.cond)&&(!filters.inStock||num(o.stock)>0));if((filters.seller||filters.cond||filters.inStock)&&!os.length)continue;
   parts++;const cat=cats.get(p.cat)||p.cat||"Unspecified",available=os.some(o=>num(o.stock)>0);availableParts+=Number(available);const row=category.get(cat)||{parts:0,offers:0,available:0,stock:0};row.parts++;row.available+=Number(available);category.set(cat,row);
   const flags=[];if(!text(p.oem)){missingReference++;flags.push("Missing OEM reference");}else{const k=norm(p.brand)+"|"+norm(p.oem);if(!refs.has(k))refs.set(k,[]);refs.get(k).push([p.id,p.name,p.brand,p.oem,cat]);}
   if(!text(p.img)||!assets.has(p.img)){missingImage++;flags.push("Image file missing");}else inc(imageUses,p.img);
   if(!all&&!specific.length){missingFitment++;flags.push("No recognised model link");}
   if(fit.some(x=>x!=="*"&&!valid.has(x))){unknownFitment++;flags.push("Unrecognised model link");}
   if(all){universalParts++;if(available){universalAvailable++;inc(universal,cat);}}
   if(available)for(const k of specific){if(!coverage.has(k))coverage.set(k,new Map());inc(coverage.get(k),cat);}
   if(flags.length)issues.push([p.id,p.name,cat,p.oem||"",flags.join("; ")]);
   const comp=new Map();for(const o of os){offers++;row.offers++;const c=text(o.cond)||"Unspecified",s=text(o.seller)||"Unspecified",q=num(o.stock),pr=num(o.price);const cr=conditions.get(c)||{offers:0,inStock:0,stock:0};cr.offers++;const dr=dealer.get(s)||{offers:0,inStock:0,stock:0,retailCents:0,parts:new Set()};dr.offers++;dr.parts.add(p.id);if(q===null)unknownStock++;else if(q===0)zero++;else{inStockOffers++;cr.inStock++;dr.inStock++;if(q<=5)low++;stock+=q;row.stock+=q;cr.stock+=q;dr.stock+=q;if(pr!==null){const value=Math.round(pr*100)*q;retailCents+=value;dr.retailCents+=value;if(!comp.has(c))comp.set(c,[]);comp.get(c).push(o);}}conditions.set(c,cr);dealer.set(s,dr);}
   for(const [c,group] of comp){const ds=new Set(group.map(o=>o.seller));if(ds.size<2)continue;const min=Math.min(...group.map(o=>o.price));for(const o of group)positions.push([p.id,p.name,c,sellers.get(o.seller)||o.seller,o.price,min,Math.round((o.price-min)*100)/100,min>0?Math.round((o.price-min)/min*10000)/100:null,o.stock]);}
  }
  const duplicateRefs=[...refs.values()].filter(a=>new Set(a.map(r=>r[0])).size>1).flat();const sharedImages=[...imageUses].filter(([k,n])=>n>1).sort((a,b)=>b[1]-a[1]);const catNames=[...cats.values()];const matrix=modelKeys.filter(([make,model])=>(!filters.make||make===filters.make)&&(!filters.model||model===filters.model)).map(([make,model,k])=>{const m=coverage.get(k)||new Map(),a=catNames.map(c=>m.get(c)||0);return [make,model,...a,a.reduce((x,y)=>x+y,0)];});
  return {parts,offers,availableParts,inStockOffers,stock,retailValue:retailCents/100,zero,low,unknownStock,missingReference,missingImage,missingFitment,unknownFitment,universalParts,universalAvailable,category:[...category].map(([k,v])=>[k,v.parts,v.available,v.offers,v.stock]).sort((a,b)=>b[1]-a[1]),conditions:[...conditions].map(([k,v])=>[k,v.offers,v.inStock,v.stock]),dealer:[...dealer].map(([k,v])=>[sellers.get(k)||k,v.parts.size,v.offers,v.inStock,v.stock,v.retailCents/100]).sort((a,b)=>b[2]-a[2]),matrix,catNames,universal:catNames.map(c=>[c,universal.get(c)||0]),duplicateRefs,sharedImages,issues,positions:positions.sort((a,b)=>b[6]-a[6])};
 }
 return {analyse};
})();if(typeof module!=="undefined")module.exports=FDCatalogue;
