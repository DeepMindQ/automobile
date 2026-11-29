/* SparesHub demo — sample data only. No backend; everything is inline. */
"use strict";

const DEMO = {

/* Pilot vehicles (My Garage) */
vehicles: [
  {id:"v1", make:"Maruti Suzuki", model:"Swift", year:2018, fuel:"Petrol", variant:"VXi", plate:"MH 12 AB 4521"},
  {id:"v2", make:"Hyundai",       model:"i20",   year:2017, fuel:"Petrol", variant:"Sportz", plate:"MH 14 CD 8834"},
  {id:"v3", make:"Tata",          model:"Nexon", year:2019, fuel:"Diesel", variant:"XZ+",   plate:"MH 15 EF 2210"},
  {id:"v4", make:"Mahindra",      model:"XUV300",year:2020, fuel:"Petrol", variant:"W8",    plate:"MH 12 GH 7745"},
  {id:"v5", make:"Honda",         model:"City",  year:2016, fuel:"Petrol", variant:"SV",    plate:"MH 04 IJ 1190"},
  {id:"v6", make:"Toyota",        model:"Glanza",year:2021, fuel:"Petrol", variant:"V",     plate:"MH 12 KL 3306"}
],

/* Day-one launch categories (from discovery answers) */
categories: [
  {id:"filters",  name:"Filters",          sub:"Oil, air, cabin, fuel",  icon:"filter",   n:412},
  {id:"brakes",   name:"Brake System",     sub:"Pads, discs, calipers",  icon:"disc",     n:356},
  {id:"clutch",   name:"Clutch",           sub:"Plates, bearings, flywheels", icon:"clutch", n:148},
  {id:"belts",    name:"Belts & Hoses",    sub:"Timing, serpentine, coolant", icon:"belt", n:203},
  {id:"sensors",  name:"Sensors",          sub:"O2, crank, ABS, MAF",    icon:"sensor",   n:187},
  {id:"electrical",name:"Electrical",      sub:"Batteries, alternators, starters", icon:"battery", n:164},
  {id:"lamps",    name:"Lamps",            sub:"Headlamps, tail lamps, fog", icon:"lamp",  n:142},
  {id:"mirrors",  name:"Mirrors",          sub:"ORVM, IRVM, glass",      icon:"mirror",   n:96},
  {id:"suspension",name:"Suspension",      sub:"Shocks, arms, bearings",  icon:"shock",   n:224},
  {id:"body",     name:"Body & Exterior",  sub:"Bumpers, trims, mats",   icon:"body",     n:118}
],

/* Verified sellers (pilot: Pune region anchor sellers + neighbouring cities) */
sellers: [
  {id:"s1", name:"AutoCare Pune",          city:"Pune, MH",         rating:4.8, orders:"12.4k", gst:true,  verified:true,  since:2019, refurb:false},
  {id:"s2", name:"Deccan Motors Spares",   city:"Pune, MH",         rating:4.7, orders:"8.1k",  gst:true,  verified:true,  since:2018, refurb:true},
  {id:"s3", name:"Motospares India",       city:"Mumbai, MH",       rating:4.6, orders:"21.7k", gst:true,  verified:true,  since:2016, refurb:false},
  {id:"s4", name:"Shree Ram Traders",      city:"Pimpri-Chinchwad", rating:4.5, orders:"5.3k",  gst:true,  verified:true,  since:2020, refurb:false},
  {id:"s5", name:"Kirti Auto Parts",       city:"Nashik, MH",       rating:4.4, orders:"3.9k",  gst:true,  verified:true,  since:2021, refurb:false},
  {id:"s6", name:"NationalAuto Distributors", city:"Aurangabad, MH", rating:4.6, orders:"16.2k", gst:true,  verified:true,  since:2015, refurb:false},
  {id:"s7", name:"Vishwa Auto Zone",       city:"Pune, MH",         rating:4.2, orders:"412",   gst:true,  verified:true,  since:2025, refurb:false, newSeller:true},
  {id:"s8", name:"CarPlus India",          city:"Thane, MH",        rating:4.3, orders:"9.6k",  gst:true,  verified:true,  since:2019, refurb:true}
],

/* Catalogue — sample of the 2,860 live SKUs */
parts: [
  {id:"P01", name:"Engine Oil Filter — Spin On", brand:"Maruti Genuine", oem:"16510-M79J00", cat:"filters", price:345, mrp:420, rating:4.6, reviews:312,
   fit:["v1","v6"], hsn:"8421", warranty:"6 months", weight:"180 g",
   desc:"Genuine Maruti Suzuki spin-on oil filter for K-series petrol engines. Pleated synthetic media traps particles down to 20 microns; bypass valve ensures oil flow even if the media clogs.",
   offers:[
     {seller:"s1", price:345, stock:38, eta:1, cond:"OEM"},
     {seller:"s4", price:329, stock:12, eta:2, cond:"OEM"},
     {seller:"s7", price:339, stock:26, eta:3, cond:"OEM", sponsored:true}
   ]},
  {id:"P02", name:"Cabin Air Filter — Activated Carbon", brand:"Bosch", oem:"2740K-020P6", cat:"filters", price:649, mrp:799, rating:4.5, reviews:198,
   fit:["v1","v2","v6"], hsn:"8421", warranty:"6 months", weight:"240 g",
   desc:"Bosch activated-carbon cabin filter blocks dust, pollen and diesel soot, plus absorbs odours. Recommended replacement every 15,000 km or 1 year in Indian driving conditions.",
   offers:[
     {seller:"s3", price:649, stock:54, eta:2, cond:"OES"},
     {seller:"s6", price:615, stock:31, eta:3, cond:"OES"}
   ]},
  {id:"P03", name:"Air Filter Element", brand:"Uno Minda", oem:"A172-0110MC", cat:"filters", price:499, mrp:640, rating:4.4, reviews:167,
   fit:["v2","v5"], hsn:"8421", warranty:"6 months", weight:"310 g",
   desc:"High-flow air filter element with deep-pleat media for up to 30% more dust-holding capacity than standard elements.",
   offers:[
     {seller:"s1", price:499, stock:22, eta:1, cond:"OES"},
     {seller:"s5", price:478, stock:9,  eta:4, cond:"OES"}
   ]},
  {id:"P04", name:"Front Brake Pad Set (4 Pcs)", brand:"Bosch", oem:"0986494007", cat:"brakes", price:1189, mrp:1490, rating:4.7, reviews:544,
   fit:["v1","v6"], hsn:"8708", warranty:"2 years / 40,000 km", weight:"1.4 kg",
   desc:"Low-dust ceramic-composite front pad set engineered for Indian city stop-and-go traffic. Chamfered and shimmed for quiet braking; includes wear sensor clip.",
   offers:[
     {seller:"s1", price:1189, stock:41, eta:1, cond:"OES"},
     {seller:"s3", price:1129, stock:18, eta:2, cond:"OES"},
     {seller:"s4", price:1215, stock:7,  eta:2, cond:"OEM"}
   ]},
  {id:"P05", name:"Front Brake Disc Rotor — Vented", brand:"Uno Minda", oem:"55112-0130", cat:"brakes", price:2450, mrp:2999, rating:4.6, reviews:231,
   fit:["v1"], hsn:"8708", warranty:"1 year", weight:"5.2 kg",
   desc:"GTF-coated vented rotor with precision balancing under 5 g/cm. Anti-rust coating keeps mating surfaces clean during storage and fitting.",
   offers:[
     {seller:"s6", price:2450, stock:15, eta:3, cond:"OES"},
     {seller:"s2", price:2389, stock:6,  eta:2, cond:"OES"}
   ]},
  {id:"P06", name:"Rear Brake Pad Set", brand:"TRW", oem:"GDB3335", cat:"brakes", price:949, mrp:1180, rating:4.5, reviews:120,
   fit:["v2","v5"], hsn:"8708", warranty:"2 years", weight:"900 g",
   desc:"TRW rear pad set with corrosion-resistant backing plates and pre-attached shims. Consistent friction coefficient across 0–350°C.",
   offers:[
     {seller:"s3", price:949, stock:27, eta:2, cond:"OES"}
   ]},
  {id:"P25", name:"Brake Fluid DOT 4 (500 ml)", brand:"Bosch", oem:"1987479206", cat:"brakes", price:399, mrp:480, rating:4.5, reviews:214, universal:true,
   hsn:"3819", warranty:"2 years (sealed)", weight:"560 g",
   desc:"Bosch DOT 4 brake fluid with wet boiling point of 165°C — exceeds FMVSS 116 DOT 4 specs. Replace every 2 years or 40,000 km; always use a sealed bottle.",
   offers:[
     {seller:"s1", price:399, stock:52, eta:1, cond:"OES"},
     {seller:"s4", price:385, stock:24, eta:2, cond:"OES"},
     {seller:"s3", price:379, stock:61, eta:2, cond:"OES"}
   ]},
  {id:"P26", name:"Rear Brake Disc Rotor — Pair", brand:"Brembo", oem:"09.B523.11", cat:"brakes", price:4760, mrp:5890, rating:4.7, reviews:88,
   fit:["v2","v3"], hsn:"8708", warranty:"2 years", weight:"11.8 kg",
   desc:"Matched pair of Brembo rear discs, UV-coated hub faces and precision-balanced under 5 g/cm. Replace discs in pairs to keep braking balanced.",
   offers:[
     {seller:"s6", price:4760, stock:7, eta:3, cond:"OES"},
     {seller:"s2", price:4599, stock:4, eta:2, cond:"OES"}
   ]},
  {id:"P27", name:"Brake & Parts Cleaner Spray (450 ml)", brand:"Würth", oem:"0890112014", cat:"brakes", price:449, mrp:540, rating:4.4, reviews:156, universal:true,
   hsn:"3808", warranty:"—", weight:"460 g",
   desc:"Fast-drying degreaser for brake discs, pads, drums and calipers. Dissolves oil, grease and brake dust without leaving residue; safe on rubber and plastics.",
   offers:[
     {seller:"s1", price:449, stock:38, eta:1, cond:"OES"},
     {seller:"s5", price:425, stock:19, eta:4, cond:"OES", sponsored:true}
   ]},
  {id:"P07", name:"Clutch Plate Set (3-Piece, with Bearing)", brand:"Valeo", oem:"3256066", cat:"clutch", price:5490, mrp:6800, rating:4.8, reviews:189,
   fit:["v2"], hsn:"8708", warranty:"1 year / 20,000 km", weight:"3.8 kg",
   desc:"Complete Valeo 3-piece kit — clutch plate, cover assembly and release bearing — matched and balanced as a set. Avoid mixing brands within a kit.",
   offers:[
     {seller:"s6", price:5490, stock:9,  eta:3, cond:"OES"},
     {seller:"s2", price:5290, stock:4,  eta:2, cond:"OES"}
   ]},
  {id:"P08", name:"Timing Belt Kit with Tensioner", brand:"Gates", oem:"K015521XS", cat:"belts", price:3899, mrp:4650, rating:4.7, reviews:96,
   fit:["v3"], hsn:"4010", warranty:"2 years", weight:"1.9 kg",
   desc:"Gates power grip kit: aramid-reinforced belt, mechanical tensioner and idler pulley. Sold as a matched kit — replace all components together.",
   offers:[
     {seller:"s3", price:3899, stock:11, eta:2, cond:"OES"},
     {seller:"s5", price:3749, stock:5,  eta:4, cond:"OES"}
   ]},
  {id:"P09", name:"Serpentine / AC Drive Belt", brand:"Bosch", oem:"1987948262", cat:"belts", price:899, mrp:1050, rating:4.5, reviews:143,
   fit:["v1","v4","v6"], hsn:"4010", warranty:"1 year", weight:"320 g",
   desc:"Epdm elastomer ribbed belt with Aramid cord. Quieter than standard belts and rated for 100,000 km service life.",
   offers:[
     {seller:"s1", price:899, stock:33, eta:1, cond:"OES"},
     {seller:"s4", price:865, stock:14, eta:2, cond:"OES"}
   ]},
  {id:"P10", name:"Radiator Coolant Hose — Upper", brand:"Maruti Genuine", oem:"16100-84A50", cat:"belts", price:749, mrp:890, rating:4.3, reviews:64,
   fit:["v1"], hsn:"4009", warranty:"6 months", weight:"410 g",
   desc:"EPDM rubber upper radiator hose with textile reinforcement. Resists ozone, heat and coolant additives; pre-shaped for exact fitment.",
   offers:[
     {seller:"s1", price:749, stock:17, eta:1, cond:"OEM"}
   ]},
  {id:"P11", name:"Crankshaft Position Sensor", brand:"Bosch", oem:"0261210304", cat:"sensors", price:1899, mrp:2299, rating:4.6, reviews:87,
   fit:["v2","v5"], hsn:"9031", warranty:"1 year", weight:"110 g",
   desc:"OEM-grade inductive crank sensor with sealed housing and anti-vibration locking connector. Common cause of no-start / stalling when it fails.",
   offers:[
     {seller:"s3", price:1899, stock:19, eta:2, cond:"OES"},
     {seller:"s7", price:1849, stock:8,  eta:3, cond:"OES", sponsored:true}
   ]},
  {id:"P12", name:"ABS Wheel Speed Sensor — Front LH", brand:"Denso", oem:"499000-7940", cat:"sensors", price:2149, mrp:2599, rating:4.4, reviews:58,
   fit:["v3","v4"], hsn:"9031", warranty:"1 year", weight:"150 g",
   desc:"Denso active ABS sensor with integrated magnet and sealed harness. Pre-greased mounting bore; torque to 8 Nm.",
   offers:[
     {seller:"s6", price:2149, stock:12, eta:3, cond:"OES"}
   ]},
  {id:"P13", name:"Mass Air Flow (MAF) Sensor", brand:"Denso", oem:"197400-2070", cat:"sensors", price:3299, mrp:3899, rating:4.5, reviews:73,
   fit:["v2"], hsn:"9031", warranty:"1 year", weight:"130 g",
   desc:"Hot-wire MAF sensor calibrated for the i20's 1.2 Kappa engine. Cleaning the old unit with MAF cleaner is worth trying before replacing.",
   offers:[
     {seller:"s3", price:3299, stock:7, eta:2, cond:"OES"}
   ]},
  {id:"P14", name:"Battery 12V 35Ah — Zero Maintenance", brand:"Exide", oem:"FE0-35B20R", cat:"electrical", price:4650, mrp:5299, rating:4.6, reviews:421,
   fit:["v1","v2","v6"], hsn:"8507", warranty:"48 months", weight:"9.8 kg",
   desc:"Exide zero-maintenance calcium grid battery with 48-month warranty and free installation at 250+ partner garages in Pune. Old battery buyback available.",
   offers:[
     {seller:"s1", price:4650, stock:21, eta:1, cond:"OES"},
     {seller:"s4", price:4599, stock:9,  eta:2, cond:"OES", sponsored:true}
   ]},
  {id:"P15", name:"Alternator 90A — Remanufactured, Grade A", brand:"Lucas TVS", oem:"334200-0610", cat:"electrical", price:4299, mrp:8999, rating:4.3, reviews:112,
   fit:["v5"], hsn:"8511", warranty:"12 months", weight:"5.6 kg", refurb:"A",
   desc:"Factory-remanufactured Lucas TVS 90A alternator: new bearings, new regulator, rewound stator, 100% bench-tested. Certified Grade A after 27-point inspection with serialised security seal.",
   offers:[
     {seller:"s2", price:4299, stock:6, eta:2, cond:"REFURB", grade:"A"},
     {seller:"s8", price:4099, stock:3, eta:4, cond:"REFURB", grade:"A"}
   ]},
  {id:"P16", name:"Self Starter Motor — Remanufactured, Grade B", brand:"Valeo", oem:"D6RA-137", cat:"electrical", price:3399, mrp:7499, rating:4.1, reviews:76,
   fit:["v2","v5"], hsn:"8511", warranty:"6 months", weight:"3.1 kg", refurb:"B",
   desc:"Remanufactured Valeo starter with new solenoid and pinion gear, tested armature and cosmetic wear on housing. Certified Grade B — fully functional, minor cosmetic marks, serialised seal.",
   offers:[
     {seller:"s8", price:3399, stock:4, eta:4, cond:"REFURB", grade:"B"}
   ]},
  {id:"P17", name:"LED Headlamp Assembly — Left", brand:"Uno Minda", oem:"35101-64A20", cat:"lamps", price:6490, mrp:7899, rating:4.5, reviews:89,
   fit:["v3"], hsn:"8512", warranty:"1 year", weight:"2.7 kg",
   desc:"Complete LH LED projector headlamp with DRL strip and levelling motor. Plug-and-play with stock harness; aims pre-set but final adjustment after fitting is recommended.",
   offers:[
     {seller:"s6", price:6490, stock:5, eta:3, cond:"OES"},
     {seller:"s2", price:6290, stock:2, eta:2, cond:"OES"}
   ]},
  {id:"P18", name:"Tail Lamp Assembly — Right", brand:"Honda Genuine", oem:"33500-S5A-921", cat:"lamps", price:3150, mrp:3699, rating:4.6, reviews:134,
   fit:["v5"], hsn:"8512", warranty:"6 months", weight:"1.4 kg",
   desc:"Genuine Honda City right tail lamp with bulb holders. Lens is UV-stabilised to resist yellowing in Indian sun.",
   offers:[
     {seller:"s1", price:3150, stock:8, eta:1, cond:"OEM"},
     {seller:"s3", price:3049, stock:5,  eta:2, cond:"OEM"}
   ]},
  {id:"P19", name:"Fog Lamp Kit — LED, Pair", brand:"Autopal", oem:"FL-NX-22", cat:"lamps", price:1899, mrp:2400, rating:4.2, reviews:167,
   fit:["v3","v4"], hsn:"8512", warranty:"1 year", weight:"780 g",
   desc:"6000K LED fog lamp pair with IP67 housings, wiring harness, relay and switch. 30° wide beam for monsoon visibility.",
   offers:[
     {seller:"s5", price:1899, stock:13, eta:4, cond:"OES"},
     {seller:"s7", price:1799, stock:21, eta:3, cond:"OES"}
   ]},
  {id:"P20", name:"ORVM — Electric, Left, with Indicator", brand:"Mahindra Genuine", oem:"17315N-6620", cat:"mirrors", price:2780, mrp:3350, rating:4.4, reviews:98,
   fit:["v4"], hsn:"7009", warranty:"6 months", weight:"640 g",
   desc:"Genuine Mahindra XUV300 left outside mirror — electric adjust, integrated LED indicator, body-colour painted housing (select colour at seller note).",
   offers:[
     {seller:"s4", price:2780, stock:6, eta:2, cond:"OEM"}
   ]},
  {id:"P21", name:"Front Shock Absorber — Gas Filled, Pair", brand:"Gabriel", oem:"G5645-2", cat:"suspension", price:3290, mrp:3990, rating:4.5, reviews:210,
   fit:["v1","v6"], hsn:"8708", warranty:"1 year / 30,000 km", weight:"4.2 kg",
   desc:"Twin-tube gas-charged front strut pair tuned for Indian road profiles. Always replace in pairs to keep left/right damping symmetric.",
   offers:[
     {seller:"s1", price:3290, stock:16, eta:1, cond:"OES"},
     {seller:"s6", price:3149, stock:8,  eta:3, cond:"OES"},
     {seller:"s3", price:3199, stock:11, eta:2, cond:"OES", sponsored:true}
   ]},
  {id:"P22", name:"Front Wheel Hub Bearing", brand:"FAG", oem:"7136901100", cat:"suspension", price:2150, mrp:2599, rating:4.7, reviews:154,
   fit:["v1","v6"], hsn:"8482", warranty:"2 years", weight:"1.6 kg",
   desc:"FAG Generation-3 sealed hub bearing unit with integrated magnetic ABS encoder ring. Pre-greased and maintenance-free.",
   offers:[
     {seller:"s3", price:2150, stock:23, eta:2, cond:"OES"},
     {seller:"s2", price:2099, stock:10, eta:2, cond:"OES"}
   ]},
  {id:"P23", name:"Lower Control Arm — Ball Joint Assembly", brand:"Moog", oem:"RK642586", cat:"suspension", price:2890, mrp:3450, rating:4.6, reviews:77,
   fit:["v2"], hsn:"8708", warranty:"2 years", weight:"2.9 kg",
   desc:"MOOG lower control arm with pre-fitted ball joint and bushings. Powder-coated for corrosion resistance; torque spec sheet included.",
   offers:[
     {seller:"s3", price:2890, stock:9,  eta:2, cond:"OES"},
     {seller:"s6", price:2799, stock:4,  eta:3, cond:"OES"}
   ]},
  {id:"P24", name:"Universal Rubber Floor Mat Set — 5 Pc", brand:"AutoForge", oem:"UFM-05", cat:"body", price:1199, mrp:1499, rating:4.1, reviews:302, universal:true,
   hsn:"4016", warranty:"6 months", weight:"3.4 kg",
   desc:"Universal-fit textured rubber mat set — trim-to-fit lines for most hatchbacks and sedans. Anti-skid nibs and raised lip to trap water and mud.",
   offers:[
     {seller:"s4", price:1199, stock:44, eta:2, cond:"OES"},
     {seller:"s5", price:1099, stock:18, eta:4, cond:"OES", sponsored:true}
   ]}
],

/* Seed orders so the tracking view works out of the box */
seedOrders: [
  {id:"SH-24178", date:"26 Nov 2026", placed:1732588200000,
   items:[{partId:"P18", seller:"s1", qty:1, price:3150}],
   address:{name:"Rahul Kulkarni", line:"Flat 402, Sneh Residency, Kothrud", city:"Pune", pin:"411038", phone:"+91 98••• ••210"}},
  {id:"SH-24204", date:"28 Nov 2026", placed:1732761000000,
   items:[{partId:"P04", seller:"s3", qty:1, price:1129},{partId:"P01", seller:"s1", qty:2, price:345}],
   address:{name:"Rahul Kulkarni", line:"Flat 402, Sneh Residency, Kothrud", city:"Pune", pin:"411038", phone:"+91 98••• ••210"}}
],

/* UI strings — EN / हिंदी / मराठी (chrome strings; catalogue stays English in demo) */
i18n: {
  en: {
    nav_garage:"My Garage", nav_orders:"Orders", nav_cart:"Cart",
    hero_kicker:"Maharashtra pilot — now live in Pune & PCMC",
    hero_title_1:"The right part.", hero_title_2:"Guaranteed to fit.",
    hero_sub:"Genuine, OES and certified refurbished spares for Maruti, Hyundai, Tata, Mahindra, Honda and Toyota — from verified sellers, delivered to your doorstep.",
    hero_search_ph:"Try “brake pad Swift”…",
    browse:"Browse catalogue", how_it_works:"How it works",
    shop_by:"Shop by category", featured:"Popular this week", view_all:"View all",
    stats_sellers:"verified sellers", stats_skus:"live SKUs", stats_fit:"fitment-verified listings",
    add_to_cart:"Add to cart", best_offer:"Best offer", in_stock:"In stock",
    fits:"Fits your vehicle", check_fit:"Check fitment", wholesale:"Wholesale price",
    subtotal:"Subtotal", freight:"Freight (est.)", total:"Total", checkout:"Proceed to checkout",
    place_order:"Place order", empty_cart:"Your cart is empty", keep_shopping:"Keep shopping"
  },
  hi: {
    nav_garage:"मेरी गैराज", nav_orders:"ऑर्डर", nav_cart:"कार्ट",
    hero_kicker:"महाराष्ट्र पायलट — अब पुणे और पीसीएमसी में सक्रिय",
    hero_title_1:"सही पार्ट.", hero_title_2:"फिटमेंट की गारंटी.",
    hero_sub:"मारुति, हुंडई, टाटा, महिंद्रा, होंडा और टोयोटा के लिए जेनुइन, OES और प्रमाणित रिफर्बिश्ड स्पेयर पार्ट्स — सत्यापित विक्रेताओं से, सीधे आपके घर तक।",
    hero_search_ph:"“ब्रेक पैड स्विफ्ट” आज़माएँ…",
    browse:"सूची देखें", how_it_works:"यह कैसे काम करता है",
    shop_by:"श्रेणी से खरीदें", featured:"इस हफ्ते लोकप्रिय", view_all:"सभी देखें",
    stats_sellers:"सत्यापित विक्रेता", stats_skus:"लाइव SKU", stats_fit:"फिटमेंट-सत्यापित लिस्टिंग",
    add_to_cart:"कार्ट में डालें", best_offer:"सर्वोत्तम ऑफर", in_stock:"स्टॉक में",
    fits:"आपकी गाड़ी पर फिट", check_fit:"फिटमेंट जाँचें", wholesale:"थोक मूल्य",
    subtotal:"उप-योग", freight:"शिपिंग (अनुमानित)", total:"कुल", checkout:"चेकआउट करें",
    place_order:"ऑर्डर करें", empty_cart:"आपकी कार्ट खाली है", keep_shopping:"खरीदना जारी रखें"
  },
  mr: {
    nav_garage:"माझे गॅरेज", nav_orders:"ऑर्डर", nav_cart:"कार्ट",
    hero_kicker:"महाराष्ट्र पायलट — आता पुणे आणि पीसीएमसी मध्ये कार्यरत",
    hero_title_1:"योग्य भाग.", hero_title_2:"फिटमेंटची हमी.",
    hero_sub:"मारुती, हुंदई, टाटा, महिंद्रा, होंडा आणि टोयोटासाठी जेन्युइन, OES आणि प्रमाणित रिफर्बिश्ड स्पेअर्स — सत्यापित विक्रेत्यांकडून, थेट तुमच्या घरी.",
    hero_search_ph:"“ब्रेक पॅड स्विफ्ट” शोधा…",
    browse:"सूची पहा", how_it_works:"हे कसे कार्य करते",
    shop_by:"श्रेणीनुसार खरेदी करा", featured:"या आठवड्यात लोकप्रिय", view_all:"सर्व पहा",
    stats_sellers:"सत्यापित विक्रेता", stats_skus:"लाइव SKU", stats_fit:"फिटमेंट-सत्यापित याद्या",
    add_to_cart:"कार्टमध्ये टाका", best_offer:"सर्वोत्तम ऑफर", in_stock:"स्टॉकमध्ये",
    fits:"तुमच्या गाडीवर फिट", check_fit:"फिटमेंट तपासा", wholesale:"घाऊक किंमत",
    subtotal:"उपएकूण", freight:"वाहतूक (अंदाजे)", total:"एकूण", checkout:"चेकआउट करा",
    place_order:"ऑर्डर करा", empty_cart:"तुमचे कार्ट रिकामे आहे", keep_shopping:"खरेदी सुरू ठेवा"
  }
}
};
