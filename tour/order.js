const steps = [
  ["Payment pending","Dispatch waits for confirmation of the online payment."],
  ["Payment confirmed","The order has two separately tracked dealer shipments."],
  ["Dealer A dispatched","Dealer A records its courier and tracking number."],
  ["Dealer B dispatched","Dealer B adds its tracking number to its own parcel."],
  ["Both parcels delivered","Earnings accrue on delivery at the sample commission rates of 10% and 12%."],
  ["Mirror return requested","The customer keeps the headlamp. Support follows the mirror return."],
  ["Finance confirms the refund","The customer sees a ₹2,000 refund. Dealer B retains the earnings on the headlamp."],
  ["Payout recorded","The sample payout is ₹9,000 to Dealer A and ₹3,520 to Dealer B."],
  ["Payout event replayed","The recorded payout and customer refund totals stay unchanged."]
];
let step=0;
function showStep(){
  const set=(id,text)=>document.getElementById(id).textContent=text;
  set("progress","Step "+(step+1)+" of "+steps.length);
  set("event",steps[step][0]);set("caption",steps[step][1]);
  set("a",step<2?"Awaiting dispatch":(step>=4?"Delivered":"Dispatched")+" · Delhivery · DEMO-A-001");
  set("b",step<3?"Awaiting dispatch":(step>=4?"Delivered":"Dispatched")+" · Xpressbees · DEMO-B-002");
  set("netA",step<4?"Accrued ₹0":step<7?"Accrued ₹9,000":"Paid ₹9,000");
  set("netB",step<4?"Accrued ₹0":step<6?"Accrued ₹5,280":step<7?"Accrued ₹3,520":"Paid ₹3,520");
  set("buyer",step<1?"Payment due ₹16,000":step<5?"Paid ₹16,000":step===5?"Paid ₹16,000 · Mirror return pending":"Paid ₹16,000 · Refunded ₹2,000 · Net ₹14,000");
  document.getElementById("prev").disabled=step===0;
  document.getElementById("next").textContent=step===steps.length-1?"Restart walkthrough":"Next step";
}
document.getElementById("prev").onclick=()=>{step=Math.max(0,step-1);showStep()};
document.getElementById("next").onclick=()=>{step=(step+1)%steps.length;showStep()};
showStep();
