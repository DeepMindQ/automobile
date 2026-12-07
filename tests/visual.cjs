"use strict";
const { chromium }=require("playwright");
const fs=require("node:fs"),assert=require("node:assert/strict");
fs.mkdirSync("visual-evidence",{recursive:true});
const base="http://127.0.0.1:8080",before="http://127.0.0.1:8081";
(async()=>{
 const browser=await chromium.launch({headless:true});const results=[];
 async function run(name,fn){try{await fn();results.push({name,pass:true});}catch(e){results.push({name,pass:false,error:String(e)});}}
 async function open(page,url,selector){await page.goto(url,{waitUntil:"domcontentloaded"});await page.locator(selector).first().waitFor({state:"visible",timeout:20000});await page.evaluate(()=>document.fonts.ready);await page.waitForTimeout(1200);}
 async function capture(page,name,selector){if(selector){const target=page.locator(selector).first();await target.scrollIntoViewIfNeeded();await page.waitForTimeout(350);await target.screenshot({path:"visual-evidence/"+name+".png",animations:"disabled"});}else await page.screenshot({path:"visual-evidence/"+name+".png",animations:"disabled"});}
 for(const [name,width,height] of [["desktop",1440,1000],["mobile",390,844]]){
  const ctx=await browser.newContext({viewport:{width,height},deviceScaleFactor:1,reducedMotion:"reduce"});const page=await ctx.newPage();
  const errors=[];page.on("pageerror",e=>errors.push(String(e)));
  await run(name+" prior homepage screenshot",async()=>{await open(page,before+"/","#view .fd-hero");await capture(page,name+"-before-home");await capture(page,name+"-before-refurb",".fd-refurb-grid");});
  await run(name+" new homepage screenshot",async()=>{await open(page,base+"/","#view .fd-signature-hero");await capture(page,name+"-after-home");await capture(page,name+"-after-refurb",".fd-refurb-grid");await capture(page,name+"-after-categories",".fd-category-section");});
  await run(name+" interactive vehicle hero",async()=>{assert.equal(await page.locator(".fd-vehicle-pin").count(),6);assert.ok(await page.locator(".fd-vehicle-art img").evaluate(img=>img.complete&&img.naturalWidth>0));await capture(page,name+"-vehicle-stage",".fd-vehicle-stage");const target=page.locator(".fd-vehicle-pin[aria-label=\"Shop Brakes\"]");assert.ok((await target.getAttribute("href")).includes("cat=brakes"));});
  await run(name+" multi-view anatomy",async()=>{for(const view of ["front","rear","chassis","side"]){await page.locator(".fd-anatomy-tabs [data-view="+view+"]").click();assert.equal(await page.locator(".fd-anatomy-tabs [aria-pressed=true]").count(),1);await page.locator(".fd-anatomy-map img").evaluate(img=>img.decode());assert.ok(await page.locator(".fd-anatomy-directory a").count()>=6);await capture(page,name+"-anatomy-"+view,".fd-anatomy-map");}await page.locator(".fd-anatomy-tabs [data-view=front]").click();await page.locator(".fd-anatomy-directory a").first().click();await page.waitForURL("**/\#/search?cat=lamps&fit=0");await open(page,base+"/","#view .fd-signature-hero");});
  await run(name+" Grade A responsive grid",async()=>{const grid=page.locator(".fd-refurb-grid");assert.equal(await grid.locator(".pcard").count(),10);const columns=await grid.evaluate(e=>getComputedStyle(e).gridTemplateColumns.split(" ").length);assert.equal(columns,name==="desktop"?5:2);const ids=await grid.locator(".pcard").evaluateAll(a=>a.map(x=>x.dataset.pid));assert.equal(new Set(ids).size,10);});
  await run(name+" no page horizontal overflow",async()=>{const dim=await page.evaluate(()=>({client:document.documentElement.clientWidth,scroll:document.documentElement.scrollWidth}));assert.ok(dim.scroll<=dim.client+2,JSON.stringify(dim));});
  await run(name+" product route and screenshot",async()=>{await page.locator(".fd-refurb-grid .pc-name").first().click();await page.locator(".fd-price-breakdown").waitFor({state:"visible"});await capture(page,name+"-product");assert.equal(await page.locator(".fd-vehicle-context").count(),1);assert.equal(await page.locator(".fd-spec-tiles>div").count(),6);await capture(page,name+"-technical-showroom",".fd-technical-showroom");assert.ok(await page.locator(".fd-price-breakdown").innerText().then(s=>s.includes("Estimated shipping")));});
  await run(name+" catalogue route and screenshot",async()=>{await open(page,base+"/#/search?cat=brakes&stock=1",".search-page .pcard");await capture(page,name+"-catalogue");assert.equal(await page.locator(".fd-vehicle-context").count(),1);});
  await run(name+" Garage showroom screenshot",async()=>{await open(page,base+"/#/garage",".fd-garage-showroom");await capture(page,name+"-garage");});
  await run(name+" Admin workspace screenshot",async()=>{await open(page,base+"/tour/?role=admin#bi-executive",".fd-bi-report");await capture(page,name+"-admin");assert.ok(await page.locator("#screen-nav [data-screen='bi-executive']").count());});
  await run(name+" Dealer workspace screenshot",async()=>{await open(page,base+"/tour/?role=dealer#bi-inventory",".fd-bi-report");await capture(page,name+"-dealer");assert.ok(await page.locator("#screen-nav [data-screen='bi-inventory']").count());});
  await run(name+" no uncaught browser errors",async()=>assert.deepEqual(errors,[]));
  await ctx.close();
 }
 await browser.close();fs.writeFileSync("visual-evidence/results.json",JSON.stringify(results,null,2));for(const r of results)console.log((r.pass?"PASS ":"FAIL ")+r.name+(r.error?" "+r.error:""));if(results.some(r=>!r.pass))process.exitCode=1;
})().catch(e=>{console.error(e);process.exitCode=1;});
