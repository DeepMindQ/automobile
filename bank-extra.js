// bank-extra.js - new v2 questions closing coverage gaps in the master blueprint.
// New IDs use module-code prefixes (e.g. GRD-101). Existing Q0xx IDs are never reused.
// Question types: single, multi, text, rank, num, priority
(function(){
const QB = window.QBANK = window.QBANK || [];
const A = q => QB.push(q);

// ---------- Domain A - Business strategy and commercial foundation ----------

// Vision (VIS)
A({id:'VIS-101',mod:'VIS',t:'single',cls:'model',core:1,ph:'launch',pr:'mandatory',
   bg:'Our understanding is that the marketplace will allow multiple sellers to offer the same spare part while the marketplace itself does not hold inventory.',
   text:'Is this understanding of the operating model correct?',
   o:['Yes, completely','Yes, with certain exceptions','No, we intend to maintain our own inventory','We intend to operate a hybrid model']});
A({id:'VIS-102',mod:'VIS',t:'single',cls:'model',core:1,ph:'launch',pr:'mandatory',
   bg:'An asset-light model can apply to all categories, or only some. Category-level exceptions change warehouse, procurement and accounting requirements.',
   text:'Should the asset-light (no marketplace inventory) model apply to all product categories, all sellers and all regions?',
   o:['Yes, uniformly','Yes, except selected categories','Yes, except selected regions','No, category-level exceptions apply']});
A({id:'VIS-103',mod:'VIS',t:'rank',cls:'vision',core:1,ph:'launch',pr:'mandatory',
   bg:'Every marketplace trades off competing objectives. Ranking helps us recommend features and policies when trade-offs arise.',
   text:'Please rank these business objectives in order of importance to you.',
   o:['Most affordable prices','Most reliable fitment','Widest product range','Fastest delivery','Strongest quality assurance','Deepest garage relationships']});

// Business strategy (BST)
A({id:'BST-101',mod:'BST',t:'single',cls:'exception',core:0,ph:'launch',pr:'important',sc:1,
   bg:'In the following business situation, what should happen? A competing platform undercuts your anchor sellers by 15% on the same genuine OEM part, using stock of unverified origin.',
   text:'How should the marketplace respond?',
   o:['Compete on price','Differentiate on trust and verification','Allow market forces to decide','Investigate the competitor stock for policy violations','We need your recommendation']});
A({id:'BST-102',mod:'BST',t:'single',cls:'rule',core:0,ph:'launch',pr:'important',
   text:'Who should hold final authority over commercial policy changes (commissions, refunds policy, category rules) after launch?',
   o:['Founder only','Founder with operations team','Steering committee','Yet to be decided']});
A({id:'BST-103',mod:'BST',t:'num',cls:'open',core:0,ph:'launch',pr:'important',unit:'orders per month',
   text:'What order volume do you realistically expect by the end of month 6?',
   o:[]});
A({id:'BST-104',mod:'BST',t:'single',cls:'risk',core:0,ph:'launch',pr:'important',
   bg:'The client blueprint suggests considering a custom platform after approximately 500 monthly orders. Order-volume expectations affect platform choice and budget.',
   text:'If orders grow faster than expected, what is your preferred response?',
   o:['Expand the platform-based MVP','Accelerate the custom marketplace','Re-evaluate at the time','We need your recommendation']});

// Market (MKT)
A({id:'MKT-101',mod:'MKT',t:'single',cls:'model',core:1,ph:'launch',pr:'mandatory',
   text:'Which single positioning should the marketplace stand for in the customer\'s mind at launch?',
   o:['The most affordable parts source','The most trustworthy parts source','The best platform for garages','The widest range of parts','The fastest delivery']});
A({id:'MKT-102',mod:'MKT',t:'rank',cls:'ux',core:0,ph:'launch',pr:'important',
   text:'Please rank these trust signals in order of importance to your customers.',
   o:['Verified seller badges','Fitment guarantee','Inspection certification','Return protection','Customer reviews and ratings']});

// Customer segments (SEG)
A({id:'SEG-101',mod:'SEG',t:'single',cls:'model',core:1,ph:'launch',pr:'mandatory',
   text:'What share of launch revenue do you expect from business buyers (garages, retailers, fleets) versus individual vehicle owners?',
   o:['Mostly individual customers','Roughly balanced','Mostly business buyers','Too early to estimate']});
A({id:'SEG-102',mod:'SEG',t:'single',cls:'commercial',core:0,ph:'launch',pr:'important',sc:1,
   bg:'In the following business situation, what should happen? A garage and an individual customer request the same part in the same week. The garage expects wholesale pricing; the individual sees the retail price.',
   text:'How should the marketplace handle price visibility between buyer types?',
   o:['Separate login-based price views','Single public price with quantity slabs','Wholesale by negotiation only','We need your recommendation']});

// Geographic rollout (GEO)
A({id:'GEO-101',mod:'GEO',t:'single',cls:'model',core:1,ph:'launch',pr:'mandatory',
   bg:'The client blueprint describes a pan-India marketplace. National availability from day one affects courier contracts, seller distribution and support hours.',
   text:'Should nationwide serviceability be available from day one?',
   o:['Yes, pan-India from launch','Phased: selected regions first, then expand','Launch city or metro first','We need your recommendation']});

// Products (CAT)
A({id:'CAT-101',mod:'CAT',t:'multi',cls:'rule',core:1,ph:'launch',pr:'mandatory',
   bg:'The original blueprint proposes excluding certain safety-critical components from refurbished and salvage sales. This is a proposed safety policy requiring confirmation.',
   text:'Which safety-critical categories should be excluded from refurbished and salvage sales?',
   o:['Brake systems','Airbags and seat belts','Steering components','Fuel and emission systems','None - all categories permitted with inspection']});
A({id:'CAT-102',mod:'CAT',t:'single',cls:'compliance',core:0,ph:'launch',pr:'important',
   text:'Who should own the decision to add or exclude a product category after launch?',
   o:['Founder','Marketplace operations team','Category committee','Yet to be decided']});

// Product assortment (PRD)
A({id:'PRD-101',mod:'PRD',t:'multi',cls:'rule',core:0,ph:'launch',pr:'important',
   bg:'Listing quality standards determine how much verification effort each seller listing requires before going live.',
   text:'Which product data should be mandatory before a listing goes live?',
   o:['Minimum photographs','Product dimensions and weight','OEM part number','Warranty terms','Return policy','Country of origin']});

// Revenue (REV)
A({id:'REV-101',mod:'REV',t:'single',cls:'commercial',core:1,ph:'launch',pr:'mandatory',
   bg:'The client blueprint proposes condition-based commission ranges (OEM 5-8%, OES 8-14%, refurbished and salvage 12-20%). The structure of those ranges needs definition.',
   text:'How should commission rates be structured?',
   o:['Fixed rate per category','Seller-specific negotiated rates','Volume-based slabs','Transaction-value based','Mixed model','Yet to be decided']});
A({id:'REV-102',mod:'REV',t:'rank',cls:'commercial',core:1,ph:'launch',pr:'mandatory',
   bg:'The client blueprint lists several revenue streams. Their priority affects launch scope and effort.',
   text:'Please rank these revenue streams by priority for the first year.',
   o:['Sales commissions','Seller subscriptions','Sponsored listings and advertising','Engineer inspection fees','Garage membership fees']});
A({id:'REV-103',mod:'REV',t:'num',cls:'commercial',core:0,ph:'launch',pr:'important',unit:'% of order value',
   text:'What blended (average across categories) commission rate would you consider commercially sustainable?',
   o:[]});
A({id:'REV-104',mod:'REV',t:'single',cls:'commercial',core:0,ph:'launch',pr:'important',
   text:'Who should own commercial terms (commission rates, subscription prices) in seller agreements?',
   o:['Marketplace standard rates only','Negotiated per anchor seller','Standard rates with documented exceptions','Yet to be decided']});

// Pricing and promotions (PRC)
A({id:'PRC-101',mod:'PRC',t:'single',cls:'exception',core:0,ph:'launch',pr:'important',sc:1,
   bg:'In the following business situation, what should happen? A spreadsheet upload error lists a part at 10% of its intended price. Twelve orders are placed before the error is noticed.',
   text:'How should the marketplace handle the orders?',
   o:['Honour the listed price and absorb the difference','Cancel with apology and full refund','Case-by-case decision by support','Seller bears the loss','We need your recommendation']});

// Subscriptions and ads (SUB)
A({id:'SUB-101',mod:'SUB',t:'single',cls:'commercial',core:0,ph:'growth',pr:'important',
   text:'What billing cycle should seller subscriptions use?',
   o:['Monthly','Quarterly','Annual','Monthly with annual discount','Yet to be decided']});
A({id:'SUB-102',mod:'SUB',t:'single',cls:'exception',core:0,ph:'growth',pr:'important',
   text:'What should happen when a paid subscription payment fails?',
   o:['Grace period then downgrade','Immediate downgrade to free tier','Suspend seller account','We need your recommendation']});
A({id:'SUB-103',mod:'SUB',t:'single',cls:'exception',core:0,ph:'growth',pr:'important',sc:1,
   bg:'In the following business situation, what should happen? A seller disputes an automatic subscription renewal, stating they intended to cancel.',
   text:'What should the renewal refund policy be?',
   o:['Full refund within 7 days','Partial refund based on usage','No refund - renewal is binding','We need your recommendation']});
A({id:'SUB-104',mod:'SUB',t:'priority',cls:'commercial',core:0,ph:'growth',pr:'important',
   text:'At what phase should the seller subscription programme launch?',
   o:[]});

// ---------- Domain B - Customer and buyer experience ----------

// Vehicle coverage (VEH)
A({id:'VEH-101',mod:'VEH',t:'single',cls:'functional',core:0,ph:'launch',pr:'important',
   bg:'Vehicle data accuracy underpins fitment reliability. Data degrades as new models launch and old data becomes incomplete.',
   text:'Who should be responsible for maintaining vehicle data accuracy after launch?',
   o:['Vehicle data provider under contract','Marketplace operations team','Sellers report corrections','Shared: provider plus marketplace review']});
A({id:'VEH-102',mod:'VEH',t:'single',cls:'exception',core:0,ph:'launch',pr:'important',sc:1,
   bg:'In the following business situation, what should happen? The vehicle data provider decodes a VIN to the wrong variant, the customer orders a part using that decode, and the part does not fit.',
   text:'How should the marketplace resolve responsibility?',
   o:['Marketplace refunds and recovers from the provider','Seller absorbs as dispatch error','Buyer informed, no automatic refund','We need your recommendation']});
A({id:'VEH-103',mod:'VEH',t:'single',cls:'functional',core:0,ph:'growth',pr:'desirable',
   text:'How should new vehicle models launched mid-year be added to the catalogue?',
   o:['Automatically from the data provider','Manual review then addition','Quarterly catalogue refresh','Yet to be decided']});

// Fitment (FIT)
A({id:'FIT-101',mod:'FIT',t:'single',cls:'functional',core:1,ph:'launch',pr:'mandatory',
   bg:'Fitment confidence is the marketplace\'s core promise. Blocking incompatible orders prevents returns but may reduce conversion.',
   text:'Should the marketplace prevent checkout when a selected part is confirmed incompatible with the customer\'s registered vehicle?',
   o:['Yes, block with clear explanation','Yes, but allow override with acknowledged responsibility','No, show a warning only','We need your recommendation']});
A({id:'FIT-102',mod:'FIT',t:'single',cls:'exception',core:0,ph:'launch',pr:'important',sc:1,
   bg:'In the following business situation, what should happen? The marketplace\'s own compatibility data wrongly shows a part as fitting a customer\'s vehicle. The customer orders, and the part does not fit.',
   text:'How should this be resolved end to end?',
   o:['Marketplace refunds immediately and fixes data','Marketplace refunds and recovers from seller','Seller handles as a normal return','We need your recommendation']});

// Seller comparison (CMP)
A({id:'CMP-101',mod:'CMP',t:'single',cls:'ux',core:0,ph:'launch',pr:'important',sc:1,
   bg:'In the following business situation, what should happen? Three sellers offer the same OEM part: one is cheapest but slowest, one is mid-priced with the best rating, one is fastest but costliest.',
   text:'Which offer should be selected by default, and may the buyer override it?',
   o:['Cheapest by default, buyer may override','Best overall value by default, buyer may override','Fastest by default, buyer may override','No default - buyer always chooses','We need your recommendation']});
A({id:'CMP-102',mod:'CMP',t:'single',cls:'ux',core:0,ph:'launch',pr:'important',
   text:'How should inspection status appear when buyers compare seller offers?',
   o:['Inspection badge on each offer','Inspection details on the offer page','Hide inspection status from comparison','We need your recommendation']});

// Search experience (SRE) - covered by existing depth

// ---------- Domain C - Seller ecosystem and catalogue ----------

// Sellers (SEL)
A({id:'SEL-101',mod:'SEL',t:'single',cls:'process',core:1,ph:'launch',pr:'mandatory',
   text:'How should sellers accept the marketplace agreement?',
   o:['Online acceptance at registration','Digitally countersigned agreement','Online acceptance with paper copy for anchor sellers','Yet to be decided']});
A({id:'SEL-102',mod:'SEL',t:'single',cls:'commercial',core:0,ph:'launch',pr:'important',
   text:'Should sellers be offered any form of exclusivity?',
   o:['No exclusivity','Category exclusivity for anchor sellers','Regional exclusivity','Yet to be decided']});
A({id:'SEL-103',mod:'SEL',t:'single',cls:'rule',core:0,ph:'launch',pr:'important',
   text:'What notice period should apply when either side ends a seller agreement?',
   o:['Immediate termination for cause only','30 days notice','60 days notice','Yet to be decided']});

// Seller recruitment (SRC)
A({id:'SRC-101',mod:'SRC',t:'single',cls:'process',core:0,ph:'launch',pr:'important',
   text:'What onboarding service-level should the marketplace commit to for seller approval?',
   o:['3 working days','7 working days','14 working days','No commitment at launch']});

// Seller controls (SCT)
A({id:'SCT-101',mod:'SCT',t:'single',cls:'exception',core:0,ph:'launch',pr:'important',sc:1,
   bg:'In the following business situation, what should happen? A seller repeatedly uploads listings with pricing errors that are corrected only after customer complaints.',
   text:'What should the escalation path be?',
   o:['Warning, then listing suspension, then account review','Immediate listing suspension','Financial penalty per incident','We need your recommendation']});
A({id:'SCT-102',mod:'SCT',t:'single',cls:'rule',core:0,ph:'launch',pr:'important',
   text:'Within what period should a suspended seller be able to appeal?',
   o:['7 days','15 days','30 days','No appeal process']});

// Catalogue (CTL)
A({id:'CTL-101',mod:'CTL',t:'multi',cls:'functional',core:1,ph:'launch',pr:'mandatory',
   bg:'The client blueprint proposes one master product page with multiple seller offers. Offer attributes determine comparison quality.',
   text:'Which offer attributes should buyers see when comparing sellers on a product page?',
   o:['Price','Product condition','Availability','Delivery estimate','Seller rating','Warranty period','Seller location','Inspection status']});
A({id:'CTL-102',mod:'CTL',t:'single',cls:'process',core:0,ph:'launch',pr:'important',
   text:'What approval turnaround should new seller listings have?',
   o:['Automatic checks, instant listing','Automatic checks with next-day review','Manual review within 48 hours','We need your recommendation']});

// Catalogue data (CTD)
A({id:'CTD-101',mod:'CTD',t:'single',cls:'exception',core:0,ph:'launch',pr:'important',sc:1,
   bg:'In the following business situation, what should happen? Two master records exist for the same part because two sellers created listings with different part-number spellings. Both have active offers.',
   text:'How should the duplicates be merged?',
   o:['Merge into best record, keep both offers','Merge and notify sellers','Block new duplicate at creation with suggestion','We need your recommendation']});

// Inventory (INV)
A({id:'INV-101',mod:'INV',t:'single',cls:'rule',core:1,ph:'launch',pr:'mandatory',
   text:'Who should be accountable for stock accuracy shown to buyers?',
   o:['Sellers fully responsible','Marketplace audits seller stock','Shared responsibility with accuracy metrics','Yet to be decided']});

// Own-stock operations (OSO) - conditionally active
A({id:'OSO-101',mod:'OSO',t:'single',cls:'model',core:0,ph:'growth',pr:'important',
   text:'Under a hybrid model, when should marketplace-owned stock be activated?',
   o:['Fast-moving parts only','Bulk procurement wins only','Seasonal demand only','Never - remain pure marketplace']});
A({id:'OSO-102',mod:'OSO',t:'single',cls:'process',core:0,ph:'growth',pr:'important',
   text:'Who should manage marketplace-owned inventory accounting?',
   o:['Internal finance team','Operations team','Outsourced accountant','Yet to be decided']});

// ---------- Domain D - Quality, inspection and refurbishment ----------

// Quality (QLT)
A({id:'QLT-101',mod:'QLT',t:'single',cls:'rule',core:1,ph:'launch',pr:'mandatory',
   text:'Who should verify that a graded product actually meets its grade before dispatch?',
   o:['Our engineers','Approved independent inspector','Random sampling audits','Seller declaration with audit trail','Yet to be decided']});
A({id:'QLT-102',mod:'QLT',t:'single',cls:'exception',core:0,ph:'launch',pr:'important',sc:1,
   bg:'In the following business situation, what should happen? A buyer receives a Grade A component but discovers repaired mounting points that should have made it ineligible for Grade A.',
   text:'How should the dispute be handled?',
   o:['Full refund plus penalty to seller, listing suspended pending re-inspection','Replacement from another seller at marketplace cost','Refund of the grade price difference only','We need your recommendation']});
A({id:'QLT-103',mod:'QLT',t:'single',cls:'rule',core:0,ph:'launch',pr:'important',
   text:'Can a previously approved product be downgraded if quality concerns emerge?',
   o:['Yes, with fresh inspection evidence','Yes, at marketplace discretion','No - delist instead of downgrade','Yet to be decided']});
A({id:'QLT-104',mod:'QLT',t:'single',cls:'compliance',core:0,ph:'launch',pr:'important',
   text:'How long should grading and inspection history be retained?',
   o:['Retained permanently','3 years','1 year','Yet to be decided']});

// Refurbished grading (GRD)
A({id:'GRD-101',mod:'GRD',t:'single',cls:'rule',core:1,ph:'launch',pr:'mandatory',
   text:'Who should assign the condition grade to a refurbished or salvage component?',
   o:['Seller self-declares with marketplace audit','Inspector assigns the grade','Seller proposes, inspector confirms','We need your recommendation']});
A({id:'GRD-102',mod:'GRD',t:'single',cls:'exception',core:0,ph:'launch',pr:'important',sc:1,
   bg:'In the following business situation, what should happen? The seller grades a component as Grade A, but the inspector assesses it as Grade B. The seller disputes the assessment.',
   text:'How should the disagreement be resolved?',
   o:['Inspector decision is final','Second senior inspector review','Grade to the lower grade and inform seller','We need your recommendation']});
A({id:'GRD-103',mod:'GRD',t:'single',cls:'rule',core:0,ph:'launch',pr:'important',
   text:'What evidence standard should apply before a grade certificate is issued?',
   o:['Photographs only','Photographs plus test video','Photographs, test video and written test report','Evidence standard by product value','Yet to be decided']});
A({id:'GRD-104',mod:'GRD',t:'multi',cls:'process',core:0,ph:'launch',pr:'important',
   text:'What should inspector onboarding require?',
   o:['Technical certification','Background verification','Marketplace training and assessment','Trial inspections under supervision']});
A({id:'GRD-105',mod:'GRD',t:'single',cls:'process',core:0,ph:'launch',pr:'important',
   text:'What inspection turnaround time should be committed to sellers?',
   o:['24 hours','48 hours','3 working days','Per-location schedule']});
A({id:'GRD-106',mod:'GRD',t:'single',cls:'exception',core:0,ph:'launch',pr:'important',sc:1,
   bg:'In the following business situation, what should happen? No inspector is available in a seller\'s city during a launch week, and the seller has 40 refurbished units ready for listing.',
   text:'How should the marketplace respond?',
   o:['Remote video inspection with photo evidence','Delay listings until inspector available','Permit seller self-declaration temporarily','We need your recommendation']});
A({id:'GRD-107',mod:'GRD',t:'single',cls:'exception',core:0,ph:'launch',pr:'important',
   text:'What should happen when a component fails inspection?',
   o:['Return to seller','Re-inspection once, then return','Block that listing permanently','Seller chooses repair or return']});

// Provenance and fraud (PRV)
A({id:'PRV-101',mod:'PRV',t:'single',cls:'exception',core:0,ph:'launch',pr:'important',sc:1,
   bg:'In the following business situation, what should happen? After regional flooding, a surge of flood-damaged vehicles is dismantled, and their electronic components enter the salvage supply chain.',
   text:'How should the marketplace protect buyers?',
   o:['Flood-history declaration mandatory for salvage electronics','Seasonal sourcing restrictions','Mandatory enhanced testing for flood-risk periods','We need your recommendation']});
A({id:'PRV-102',mod:'PRV',t:'multi',cls:'compliance',core:0,ph:'launch',pr:'important',
   text:'Which checks should apply before a salvage component may be listed?',
   o:['Donor vehicle registration certificate match','Auction or dismantler invoice','Police stolen-vehicle verification','Serial number photograph and registry check']});
A({id:'PRV-103',mod:'PRV',t:'single',cls:'exception',core:0,ph:'launch',pr:'important',sc:1,
   bg:'In the following business situation, what should happen? Two sellers in different cities list the same unique salvage component (same serial number) within the same week.',
   text:'How should the marketplace investigate?',
   o:['Suspend both listings pending provenance review','Suspend the later listing','Request documents from both sellers and verify','We need your recommendation']});

// ---------- Domain E - B2B garage and wholesale operations ----------

// Garage (GRG)
A({id:'GRG-101',mod:'GRG',t:'single',cls:'process',core:1,ph:'launch',pr:'mandatory',
   bg:'The client blueprint proposes GSTIN-based garage registration for wholesale access.',
   text:'How should garage GSTIN verification be performed?',
   o:['Manual document review','Automated government API verification','Third-party verification service','We need your recommendation']});
A({id:'GRG-102',mod:'GRG',t:'single',cls:'commercial',core:1,ph:'launch',pr:'mandatory',
   bg:'The client blueprint illustrates wholesale pricing as INR 1,200 for one unit and INR 980 per unit for five or more. The pricing authority needs definition.',
   text:'Who should define wholesale quantity-slab pricing?',
   o:['Each seller defines slabs','Marketplace defines uniform slabs','Contract-based per garage agreement','Negotiated per bulk enquiry','Yet to be decided']});
A({id:'GRG-103',mod:'GRG',t:'single',cls:'commercial',core:0,ph:'launch',pr:'important',
   bg:'The illustrative example in the client blueprint is INR 1,200 for a single unit and INR 980 per unit for purchases of five or more units.',
   text:'Should this slab example be treated as the working pricing model for estimation?',
   o:['Confirm as working model','Modify - different slabs','Discuss during our meeting']});

// Garage accounts (GAC)
A({id:'GAC-101',mod:'GAC',t:'single',cls:'exception',core:0,ph:'launch',pr:'important',sc:1,
   bg:'In the following business situation, what should happen? A garage with credit facilities is 60 days overdue and places two new urgent orders.',
   text:'How should the marketplace handle the new orders?',
   o:['Block new orders until settlement','Allow orders on prepayment only','Allow orders with reduced credit limit','We need your recommendation']});
A({id:'GAC-102',mod:'GAC',t:'single',cls:'process',core:0,ph:'growth',pr:'important',
   text:'How frequently should garage credit limits be reviewed?',
   o:['Monthly','Quarterly','On request by the garage','After every overdue event']});

// Bulk and enquiries (BLK)
A({id:'BLK-101',mod:'BLK',t:'single',cls:'exception',core:0,ph:'growth',pr:'important',sc:1,
   bg:'In the following business situation, what should happen? A garage requires 50 units of a fast-moving part. No single seller holds more than 20 units.',
   text:'How should the marketplace fulfil the requirement?',
   o:['Split across sellers with combined wholesale pricing','Offer partial fulfilment with backorder','Source externally through bulk procurement','We need your recommendation']});

// ---------- Domain F - Transaction and fulfilment lifecycle ----------

// Orders (ORD)
A({id:'ORD-101',mod:'ORD',t:'single',cls:'exception',core:0,ph:'launch',pr:'important',sc:1,
   bg:'In the following business situation, what should happen? A customer orders five items from three sellers. Four items arrive; one shipment is lost in transit.',
   text:'How should the order, refunds and seller settlements be handled?',
   o:['Item-level refund; lost-item seller settlement withheld pending courier claim','Full order refund and reorder','Replacement dispatched before claim resolution','We need your recommendation']});

// Order processing (ORP)
A({id:'ORP-101',mod:'ORP',t:'single',cls:'exception',core:0,ph:'launch',pr:'important',sc:1,
   bg:'In the following business situation, what should happen? A garage orders a part for a vehicle waiting on its lift. The seller dispatches the wrong part.',
   text:'What should the marketplace prioritise?',
   o:['Immediate replacement dispatch from another seller before return','Full refund and apology','Expedited correct dispatch with return of wrong part','We need your recommendation']});
A({id:'ORP-102',mod:'ORP',t:'single',cls:'rule',core:0,ph:'launch',pr:'important',
   text:'Should buyers be allowed to change the delivery address after dispatch?',
   o:['Not allowed after dispatch','Allowed with support approval','Buyer self-service until delivery','Yet to be decided']});

// Payments (PAY)
A({id:'PAY-101',mod:'PAY',t:'single',cls:'integration',core:1,ph:'launch',pr:'mandatory',
   bg:'The client blueprint references Razorpay Route and Cashfree marketplace payment services. The business requirement should be established before any provider is selected.',
   text:'Do you agree the payment-splitting requirement should be defined by business rules first, with providers evaluated against those rules?',
   o:['Agree - define requirements first','Prefer a specific provider already','Undecided - advise us','Discuss during our meeting']});
A({id:'PAY-102',mod:'PAY',t:'single',cls:'rule',core:0,ph:'launch',pr:'important',
   text:'What refund timeline commitment should the marketplace make to buyers?',
   o:['Immediate on approval','Within 3 working days','Within 7 working days','Yet to be decided']});

// Payment methods (PMT)
A({id:'PMT-101',mod:'PMT',t:'num',cls:'rule',core:0,ph:'launch',pr:'important',unit:'INR',
   text:'If cash on delivery is offered, what maximum order value should it apply to?',
   o:[]});
A({id:'PMT-102',mod:'PMT',t:'single',cls:'exception',core:0,ph:'launch',pr:'important',sc:1,
   bg:'In the following business situation, what should happen? The courier\'s cash-on-delivery remittance is INR 4,200 short of the weekly statement. Two COD orders show delivered but no cash was collected.',
   text:'How should reconciliation work?',
   o:['Courier liable for confirmed-delivery shortfalls','Investigate each order with proof-of-delivery review','Marketplace absorbs up to a monthly threshold','We need your recommendation']});
A({id:'PMT-104',mod:'PMT',t:'priority',cls:'functional',core:0,ph:'launch',pr:'important',
   text:'At what phase should each additional payment capability arrive (answer for UPI autopay, cards EMI, wallet credit)?',
   o:[]});

// Seller settlements (STL)
A({id:'STL-101',mod:'STL',t:'single',cls:'commercial',core:1,ph:'launch',pr:'mandatory',
   bg:'The client blueprint proposes seller settlement after delivery and return-window completion. Immediate payouts would conflict with return protection.',
   text:'Which settlement policy should take precedence?',
   o:['Return-window protection before payout','Immediate payout after delivery','Hybrid: payout with a small retention held','Yet to be decided']});
A({id:'STL-102',mod:'STL',t:'single',cls:'exception',core:0,ph:'launch',pr:'important',sc:1,
   bg:'In the following business situation, what should happen? A public holiday delays batch payouts by two days. Sellers with pending payouts complain about cash flow.',
   text:'How should the marketplace communicate and compensate?',
   o:['Proactive notice with revised date; no compensation','Proactive notice plus goodwill credit for anchor sellers','No action - batch dates are indicative','We need your recommendation']});
A({id:'STL-103',mod:'STL',t:'single',cls:'rule',core:0,ph:'launch',pr:'important',
   text:'How should commission be handled on cancelled or refunded orders?',
   o:['Full commission refund to seller','Pro-rated refund','No refund of commission','Yet to be decided']});

// Logistics (LOG)
A({id:'LOG-101',mod:'LOG',t:'single',cls:'process',core:1,ph:'launch',pr:'mandatory',
   text:'Which shipments should the marketplace manage directly through negotiated courier contracts?',
   o:['All shipments','Bulky and heavy shipments only','None - sellers arrange shipping','Yet to be decided']});
A({id:'LOG-102',mod:'LOG',t:'multi',cls:'rule',core:0,ph:'launch',pr:'important',
   text:'Which criteria should determine courier serviceability for a pin code?',
   o:['Delivery coverage','Cash-on-delivery support','Damage claim record','Freight cost','Heavy-freight capability','Return pickup support']});
A({id:'LOG-103',mod:'LOG',t:'single',cls:'exception',core:0,ph:'launch',pr:'important',
   text:'What should happen to undelivered shipments returned to origin (RTO)?',
   o:['Restock with seller RTO fee','Return to seller, listing suspended until review','Case-by-case review by support','Yet to be decided']});
A({id:'LOG-104',mod:'LOG',t:'single',cls:'exception',core:0,ph:'launch',pr:'important',sc:1,
   bg:'In the following business situation, what should happen? A customer orders an engine requiring specialised freight. The delivery address is a residential building with no unloading facility.',
   text:'How should heavy freight be quoted and delivered?',
   o:['Freight quote at checkout with delivery restrictions shown','Seller confirms freight manually before dispatch','Buyer arranges pickup from transport hub','We need your recommendation']});
A({id:'LOG-105',mod:'LOG',t:'single',cls:'commercial',core:0,ph:'launch',pr:'important',
   text:'Who should own transit insurance for high-value shipments?',
   o:['Marketplace negotiated policy','Seller arranges insurance','Optional buyer-purchased insurance','Yet to be decided']});

// Delivery and freight (DLF)
A({id:'DLF-102',mod:'DLF',t:'single',cls:'ux',core:0,ph:'launch',pr:'important',
   text:'When should buyers be notified about delivery delays?',
   o:['Proactively, as soon as a delay is predicted','On the day of expected delivery','Only on customer complaint','Yet to be decided']});

// Returns (RET)
A({id:'RET-101',mod:'RET',t:'single',cls:'rule',core:1,ph:'launch',pr:'mandatory',
   bg:'The original blueprint proposes 30-day Grade A replacement, 15-day Grade B testing and 7-day Grade C fitment windows. Return windows for genuine parts are not defined.',
   text:'What return window should apply to genuine OEM and OES parts?',
   o:['7 days, unused and in original packaging','15 days for unused parts','No returns once dispatched for genuine parts','Yet to be decided']});
A({id:'RET-102',mod:'RET',t:'single',cls:'exception',core:0,ph:'launch',pr:'important',sc:1,
   bg:'In the following business situation, what should happen? A buyer demands a refund eight days after the return window closed, claiming the part was defective from day one.',
   text:'How should support handle the request?',
   o:['Goodwill review by support supervisor','Reject with clear policy reference','Accept if buyer provides installation evidence','We need your recommendation']});

// Warranty (WAR)
A({id:'WAR-101',mod:'WAR',t:'single',cls:'rule',core:1,ph:'launch',pr:'mandatory',
   bg:'The client blueprint proposes Grade A 30-day replacement, Grade B 15-day testing and Grade C 7-day fitment warranty. These are proposals requiring confirmation.',
   text:'Should these warranty periods be treated as the working assumption for estimation?',
   o:['Confirm as proposed','Modify some periods','Discuss during our meeting']});
A({id:'WAR-102',mod:'WAR',t:'single',cls:'exception',core:0,ph:'launch',pr:'important',sc:1,
   bg:'In the following business situation, what should happen? A garage files a warranty claim for a component that was installed at a different, competing garage.',
   text:'Is the warranty claim still valid?',
   o:['Valid - installation location is irrelevant','Valid only with installation evidence from any garage','Invalid unless installed by the purchasing garage','We need your recommendation']});
A({id:'WAR-103',mod:'WAR',t:'single',cls:'commercial',core:0,ph:'launch',pr:'important',
   text:'Who should bear warranty replacement costs when the seller is at fault but delays or refuses settlement?',
   o:['Marketplace funds replacement and recovers from seller','Seller pays directly with payout withholding','Shared risk pool funded by commission','We need your recommendation']});

// ---------- Domain G - Marketplace administration and governance ----------

// Customer support (SUP)
A({id:'SUP-101',mod:'SUP',t:'single',cls:'rule',core:0,ph:'launch',pr:'important',
   text:'How should unresolved disputes escalate?',
   o:['Time-based auto-escalation','Value-based escalation thresholds','Both time and value based','Yet to be decided']});
A({id:'SUP-102',mod:'SUP',t:'num',cls:'reporting',core:0,ph:'launch',pr:'important',unit:'hours',
   text:'What first-response time should support commit to during business hours?',
   o:[]});

// Administration (ADM)
A({id:'ADM-101',mod:'ADM',t:'single',cls:'rule',core:0,ph:'launch',pr:'important',
   text:'Above what refund value should a second approver be required?',
   o:['INR 2,000','INR 5,000','INR 10,000','No threshold - all dual approved']});
A({id:'ADM-102',mod:'ADM',t:'multi',cls:'rule',core:0,ph:'launch',pr:'important',
   text:'Which administrative actions should require dual approval?',
   o:['Refunds above threshold','Seller approvals','Catalogue master edits','Price overrides','Payout releases']});

// Reports (RPT)
A({id:'RPT-101',mod:'RPT',t:'multi',cls:'reporting',core:0,ph:'growth',pr:'important',
   text:'Which measures should appear in the founder\'s daily business summary?',
   o:['Orders and value','New sellers and buyers','Fitment search failures','Returns and disputes','Payouts and settlements','Catalogue coverage gaps']});

// Legal and privacy (LGL)
A({id:'LGL-101',mod:'LGL',t:'single',cls:'compliance',core:1,ph:'launch',pr:'mandatory',
   bg:'Marketplace tax collection at source (TCS) obligations depend on the operating model and turnover. This requires professional validation.',
   text:'Who is responsible for validating GST and marketplace TCS obligations, and by when?',
   o:['Client chartered accountant before development','Our consulting team will arrange review','Jointly before launch','Yet to be decided']});
A({id:'LGL-102',mod:'LGL',t:'single',cls:'compliance',core:0,ph:'launch',pr:'important',
   text:'Should a grievance officer be appointed before launch as consumer-protection compliance?',
   o:['Yes, appointed before launch','Appointed after launch','Undecided - advise us']});

// Compliance (COM)
A({id:'COM-101',mod:'COM',t:'multi',cls:'compliance',core:0,ph:'launch',pr:'important',
   bg:'The client blueprint references salvage auction invoices and scrap invoice traceability for provenance.',
   text:'Which documents should be mandatory for salvage listings?',
   o:['Auction purchase invoice','Dismantler certificate','Donor vehicle registration copy','Scrap-sale invoice chain']});
A({id:'COM-102',mod:'COM',t:'single',cls:'compliance',core:0,ph:'launch',pr:'important',
   text:'How long should provenance documents be retained for audit?',
   o:['Per statutory requirement (typically 7-8 years)','3 years','1 year','Yet to be decided']});

// Marketing (MRK)
A({id:'MRK-101',mod:'MRK',t:'rank',cls:'commercial',core:0,ph:'growth',pr:'desirable',
   text:'Please rank these launch marketing channels by expected effectiveness.',
   o:['Garage referral programme','Google search of part numbers','WhatsApp business outreach','Direct workshop visits','Paid digital advertising']});
A({id:'MRK-102',mod:'MRK',t:'single',cls:'exception',core:0,ph:'growth',pr:'desirable',sc:1,
   bg:'In the following business situation, what should happen? A sponsored listing continues to be charged per click for two days while the product is out of stock.',
   text:'How should the advertising system behave?',
   o:['Auto-pause sponsored listings when stock is zero','Refund clicks during out-of-stock periods','Seller responsibility to pause manually','We need your recommendation']});

// Application channels (APC)
A({id:'APC-101',mod:'APC',t:'single',cls:'ux',core:0,ph:'launch',pr:'important',
   text:'Who should control notification channel preferences (WhatsApp, SMS, email, push)?',
   o:['Marketplace defaults with user opt-out','Fully user-controlled per event type','Marketplace decides critical, user decides the rest','Yet to be decided']});
A({id:'APC-102',mod:'APC',t:'multi',cls:'functional',core:0,ph:'launch',pr:'important',
   text:'Which order events should trigger buyer notifications?',
   o:['Order placed','Seller accepted','Dispatched','Out for delivery','Delivered','Delay predicted']});

// ---------- Domain H - Implementation and future roadmap ----------

// Application (APP)
A({id:'APP-101',mod:'APP',t:'single',cls:'open',core:1,ph:'launch',pr:'mandatory',
   bg:'The client blueprint proposes an initial Shopify or WooCommerce based MVP (indicative INR 1.5-3 lakh, 4-6 weeks), with a custom marketplace considered later (indicative INR 8-15 lakh, 3-5 months). These are the client\'s initial assumptions, not our commitments.',
   text:'How should the implementation approach be decided?',
   o:['Validate platform feasibility through this discovery','Assume platform MVP is agreed','Assume custom build is required','Discuss during our meeting']});

// Launch (LNC)
A({id:'LNC-101',mod:'LNC',t:'rank',cls:'open',core:1,ph:'launch',pr:'mandatory',
   text:'Please rank these capability areas by launch priority.',
   o:['Master catalogue and search','Vehicle fitment','Garage B2B and wholesale','Refurbished grading','Payments and settlement','Logistics integration']});
A({id:'LNC-102',mod:'LNC',t:'single',cls:'rule',core:0,ph:'launch',pr:'important',
   text:'Who should sign off launch readiness?',
   o:['Founder only','Founder plus our consulting team','Steering committee','Yet to be decided']});
A({id:'LNC-103',mod:'LNC',t:'single',cls:'open',core:1,ph:'launch',pr:'mandatory',
   bg:'The client blueprint proposes: 50 vehicle models by day 15, 500 SKUs initially, 25-40 sellers and 5,000 verified SKUs by day 70, and 100+ workshops by day 90.',
   text:'How realistic is this 90-day operational roadmap?',
   o:['Realistic as proposed','Optimistic - extend timelines','Unrealistic - needs rework','Discuss during our meeting']});

// Launch readiness (LRD)
A({id:'LRD-102',mod:'LRD',t:'multi',cls:'risk',core:1,ph:'launch',pr:'mandatory',
   text:'Which items must be resolved before launch (select all that are blocking)?',
   o:['Seller agreements signed','TCS and GST validation','Courier contracts','Vehicle data licensing','Grading policy finalised','Payment splitting tested','None of these are blocking']});

// Future (FUT)
A({id:'FUT-101',mod:'FUT',t:'priority',cls:'future',core:0,ph:'future',pr:'desirable',
   text:'At what phase should each future capability be planned (predictive demand, garage booking, insurance estimates, seller financing, international sourcing)?',
   o:[]});

// Future roadmap (FRD)
A({id:'FRD-101',mod:'FRD',t:'single',cls:'exception',core:0,ph:'future',pr:'desirable',sc:1,
   bg:'In the following business situation, what should happen? The vehicle data provider suffers a multi-day outage during launch week, blocking new fitment searches.',
   text:'How should the marketplace operate during the outage?',
   o:['Fallback manual fitment confirmation by support','Search without fitment filter with clear notice','Suspend orders for affected categories','We need your recommendation']});
A({id:'FRD-102',mod:'FRD',t:'multi',cls:'future',core:0,ph:'future',pr:'desirable',
   text:'Which metrics should trigger the phase-2 platform investment review?',
   o:['Monthly order volume','Catalogue size','Active seller count','Operational bottleneck frequency','Revenue level']});

// fix a stray non-ascii authoring artifact safeguard
})();
