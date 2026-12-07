"use strict";
const FixitOperations = (function operationsModel(){
  const roles=["buyer","dealer-a","dealer-b","finance","admin"];
  const initial=()=>({version:1,order:null});
  const need=(condition,message)=>{if(!condition)throw new Error(message)};
  const earnings=(o,d)=>{
    if(!o||o.ship[d].status!=="delivered")return 0;
    const gross=d==="a"?1000000:600000-(o.refund||0);
    return gross*(d==="a"?90:88)/100;
  };
  const metrics=(o,now)=>{if(!o)return {dispatch:0,overdue:0,returns:0,payout:0};
    const awaiting=o.paid?["a","b"].filter(d=>o.ship[d].status==="awaiting"):[]; 
    return {dispatch:awaiting.length,overdue:awaiting.filter(()=>now-o.paidAt>=86400000).length,returns:o.returnStatus==="requested"?1:0,payout:o.ship.a.status==="delivered"&&o.ship.b.status==="delivered"&&o.returnStatus==="refunded"&&!o.payout?earnings(o,"a")+earnings(o,"b"):0};
  };
  function transition(state,role,action,data={},now=Date.now()){
    need(roles.includes(role),"Unknown role");
    const next=JSON.parse(JSON.stringify(state));let o=next.order;let message;
    if(action==="place"){
      need(role==="buyer"&&!o,"Buyer can create one sample order");
      need(typeof data.id==="string"&&/^FDX-[A-Z0-9-]{6,40}$/.test(data.id),"Invalid order ID");
      o=next.order={id:data.id,created:now,paid:false,paidAt:null,ship:{a:{status:"awaiting",tracking:""},b:{status:"awaiting",tracking:""}},returnStatus:"none",refund:0,payout:null,events:[]};
      message="Sample order placed · ₹16,000";
    }else{
      need(o,"Place the sample order first");
      if(action==="pay"){
        need(role==="finance"&&!o.paid,"Finance can confirm sample payment only once");o.paid=true;o.paidAt=now;message="Sample payment confirmed";
      }else if(action==="dispatch"||action==="deliver"){
        need(role==="dealer-a"||role==="dealer-b","Only the assigned sample dealer may update a shipment");
        const d=role.slice(-1),s=o.ship[d];
        need(o.paid,"Payment confirmation required");
        if(action==="dispatch"){
          need(s.status==="awaiting","Shipment already dispatched");
          const tracking=String(data.tracking||"").trim().toUpperCase();
          need(/^[A-Z0-9-]{4,40}$/.test(tracking),"Enter a 4–40 character tracking reference");
          need(tracking!==o.ship[d==="a"?"b":"a"].tracking,"Each shipment needs a separate tracking reference");
          s.tracking=tracking;s.status="dispatched";message="Dealer "+d.toUpperCase()+" dispatched · "+tracking;
        }else{
          need(s.status==="dispatched","Dispatch the shipment first");s.status="delivered";message="Dealer "+d.toUpperCase()+" marked delivered";
        }
      }else if(action==="return"){
        need(role==="buyer"&&o.ship.b.status==="delivered"&&o.returnStatus==="none"&&!o.payout,"Only the delivered mirror can be returned once");
        o.returnStatus="requested";message="Buyer requested mirror return · headlamp retained";
      }else if(action==="refund"){
        need(role==="finance"&&o.returnStatus==="requested"&&o.refund===0&&!o.payout,"Refund requires a pending return");
        o.returnStatus="refunded";o.refund=200000;message="Sample partial refund recorded · ₹2,000";
      }else if(action==="payout"){
        need(role==="finance"&&o.ship.a.status==="delivered"&&o.ship.b.status==="delivered"&&o.returnStatus==="refunded"&&!o.payout,"Both shipments and partial refund must be complete before demo settlement");
        o.payout={a:earnings(o,"a"),b:earnings(o,"b")};message="Sample dealer settlement recorded";
      }else if(action==="review"){
        need(role==="admin","Only admin may record an operations review");
        need(["dispatch","overdue","returns","payout"].includes(data.queue),"Unknown queue");message="Operations reviewed "+data.queue+" queue";
      }else throw new Error("Unknown action");
    }
    o.events.push({at:now,role,message});
    return next;
  }
  return {initial,transition,earnings,metrics,roles};
})();
if(typeof module!=="undefined")module.exports=FixitOperations;
