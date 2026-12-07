"use strict";
const fs=require("node:fs"),path=require("node:path"),zlib=require("node:zlib"),assert=require("node:assert/strict"),M=require("../vehicle-profiles.js");
const root=path.join(__dirname,".."),catalogue=JSON.parse(zlib.gunzipSync(fs.readFileSync(path.join(root,"catalog-v9.gz"))).toString("utf8"));const missing=[],counts={};
for(const [make,models] of Object.entries(catalogue.carDB)){for(const m of models){const p=M.resolve({make,model:m.m});counts[p.type]=(counts[p.type]||0)+1;if(!p.known)missing.push([make,m.m]);for(const view of ["side","front","rear","chassis"])assert.ok(fs.existsSync(path.join(root,"img",p.asset(view))),"missing asset "+p.asset(view));}}
console.log("FULL CATALOGUE PROFILE COVERAGE "+JSON.stringify(counts));console.log("UNMAPPED MODELS "+JSON.stringify(missing));console.log("All resolved asset paths exist; unmapped models use the explicit general reference fallback.");
