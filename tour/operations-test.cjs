const assert=require("node:assert/strict");
const M=require("./operations-model.js");let s=M.initial(),now=1000000;
const step=(role,action,data)=>{s=M.transition(s,role,action,data,now)};
assert.throws(()=>M.transition(s,"admin","place",{id:"FDX-ABC123"},now));
step("buyer","place",{id:"FDX-ABC123"});assert.equal(s.order.id,"FDX-ABC123");
assert.throws(()=>M.transition(s,"dealer-a","dispatch",{tracking:"A-123"},now));
step("finance","pay");assert.equal(M.metrics(s.order,now).dispatch,2);assert.equal(M.metrics(s.order,now+86400000).overdue,2);
step("dealer-a","dispatch",{tracking:"A-123"});assert.throws(()=>M.transition(s,"dealer-b","dispatch",{tracking:"A-123"},now));
step("dealer-b","dispatch",{tracking:"B-123"});step("dealer-a","deliver");step("dealer-b","deliver");
assert.equal(M.earnings(s.order,"b"),528000);step("buyer","return");assert.equal(M.metrics(s.order,now).returns,1);
assert.throws(()=>M.transition(s,"admin","refund",{},now));step("finance","refund");assert.equal(s.order.refund,200000);
assert.equal(M.earnings(s.order,"b"),352000);assert.equal(M.metrics(s.order,now).payout,1252000);
assert.throws(()=>M.transition(s,"finance","refund",{},now));step("finance","payout");
assert.deepEqual(s.order.payout,{a:900000,b:352000});assert.equal(M.metrics(s.order,now).payout,0);assert.throws(()=>M.transition(s,"finance","payout",{},now));
assert.equal(s.order.events.length,9);assert.equal(s.order.id,"FDX-ABC123");console.log("Operations model checks passed");

let early=M.initial();for(const [role,action,data] of [["buyer","place",{id:"FDX-ABC124"}],["finance","pay"],["dealer-b","dispatch",{tracking:"B-123"}],["dealer-b","deliver"],["buyer","return"],["finance","refund"]])early=M.transition(early,role,action,data,now);assert.equal(M.metrics(early.order,now).payout,0);assert.throws(()=>M.transition(early,"finance","payout",{},now));
