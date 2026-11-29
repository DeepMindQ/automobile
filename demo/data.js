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

/* Cascading vehicle database — powers Add Vehicle dropdowns and model-level fitment */
carDB: {
  "Maruti Suzuki":[{m:"Alto K10",y:[2010,2026],f:["Petrol", "CNG"],v:["LX", "VXi", "VXi AGS", "ZXI+"]},{m:"WagonR",y:[2005,2026],f:["Petrol", "CNG"],v:["LXi", "VXi", "ZXi", "ZXI+ AGS"]},{m:"Celerio",y:[2014,2026],f:["Petrol", "CNG"],v:["LXi", "VXi", "ZXi", "ZXi (O)"]},{m:"Swift",y:[2005,2026],f:["Petrol", "Diesel", "CNG"],v:["LXi", "VXi", "ZXi", "ZXi+", "ZXi+ AGS"]},{m:"Dzire",y:[2008,2026],f:["Petrol", "Diesel", "CNG"],v:["LXi", "VXi", "ZXi", "ZXi+"]},{m:"Baleno",y:[2015,2026],f:["Petrol", "Diesel", "CNG"],v:["Sigma", "Delta", "Zeta", "Alpha"]},{m:"Ignis",y:[2017,2026],f:["Petrol"],v:["Sigma", "Delta", "Zeta", "Alpha"]},{m:"S-Presso",y:[2019,2026],f:["Petrol", "CNG"],v:["STD", "LXI", "VXI", "VXI+"]},{m:"Fronx",y:[2023,2026],f:["Petrol", "CNG"],v:["Sigma", "Delta", "Delta+", "Zeta", "Alpha"]},{m:"Ertiga",y:[2012,2026],f:["Petrol", "Diesel", "CNG"],v:["LXi", "VXi", "ZXi", "ZXi+"]},{m:"XL6",y:[2019,2026],f:["Petrol", "CNG"],v:["Zeta", "Alpha"]},{m:"Brezza",y:[2016,2026],f:["Petrol", "Diesel"],v:["LXi", "VXi", "ZXi", "ZXi+"]},{m:"Ciaz",y:[2014,2026],f:["Petrol", "Diesel"],v:["Sigma", "Delta", "Zeta", "Alpha"]},{m:"Eeco",y:[2010,2026],f:["Petrol", "CNG"],v:["5-STR", "7-STR", "Cargo"]},{m:"Grand Vitara",y:[2022,2026],f:["Petrol", "Hybrid"],v:["Smart", "Delta", "Zeta", "Alpha"]},{m:"Jimny",y:[2023,2026],f:["Petrol"],v:["Zeta", "Alpha"]}],
  "Hyundai":[{m:"Santro",y:[2018,2026],f:["Petrol", "CNG"],v:["Dlite", "Magna", "Sportz", "Asta"]},{m:"Grand i10 Nios",y:[2019,2026],f:["Petrol", "Diesel", "CNG"],v:["Era", "Magna", "Sportz", "Asta"]},{m:"i20",y:[2010,2026],f:["Petrol", "Diesel"],v:["Magna", "Sportz", "Asta", "Asta (O)"]},{m:"Aura",y:[2020,2026],f:["Petrol", "Diesel", "CNG"],v:["E", "S", "SX", "SX (O)"]},{m:"Verna",y:[2007,2026],f:["Petrol", "Diesel"],v:["S", "SX", "SX (O)", "Turbo SX"]},{m:"Venue",y:[2019,2026],f:["Petrol", "Diesel"],v:["E", "S", "SX", "SX (O)"]},{m:"Creta",y:[2015,2026],f:["Petrol", "Diesel"],v:["E", "S", "SX", "SX (O)"]},{m:"Alcazar",y:[2021,2026],f:["Petrol", "Diesel"],v:["Prestige", "Platinum", "Signature"]},{m:"Tucson",y:[2016,2026],f:["Petrol", "Diesel"],v:["GL", "GL (O)", "GLS"]},{m:"Exter",y:[2023,2026],f:["Petrol", "CNG"],v:["EX", "S", "SX", "SX (O)"]},{m:"Elantra",y:[2012,2022],f:["Petrol", "Diesel"],v:["S", "SX", "SX (O)"]}],
  "Tata":[{m:"Tiago",y:[2016,2026],f:["Petrol", "Diesel", "CNG", "Electric"],v:["XE", "XM", "XZ", "XZ+"]},{m:"Tigor",y:[2017,2026],f:["Petrol", "Diesel", "CNG", "Electric"],v:["XE", "XM", "XZ", "XZ+"]},{m:"Altroz",y:[2020,2026],f:["Petrol", "Diesel", "CNG"],v:["XE", "XM", "XZ", "XZ+"]},{m:"Punch",y:[2021,2026],f:["Petrol", "CNG", "Electric"],v:["Pure", "Adventure", "Accomplished"]},{m:"Nexon",y:[2017,2026],f:["Petrol", "Diesel", "Electric"],v:["XE", "XM", "XZ", "XZ+", "XZ+ LUX"]},{m:"Harrier",y:[2019,2026],f:["Diesel"],v:["XZ", "XZ+", "XZA+", "Dark Edition"]},{m:"Safari",y:[2021,2026],f:["Diesel"],v:["XE", "XM", "XZ", "XZ+"]},{m:"Zest",y:[2014,2023],f:["Petrol", "Diesel"],v:["XE", "XM", "XMS", "XZ"]},{m:"Bolt",y:[2014,2020],f:["Petrol", "Diesel"],v:["XE", "XM", "XZ"]}],
  "Mahindra":[{m:"Bolero",y:[2005,2026],f:["Diesel"],v:["B4", "B6", "Neo"]},{m:"Bolero Neo",y:[2021,2026],f:["Diesel"],v:["N4", "N8", "N10"]},{m:"XUV300",y:[2019,2026],f:["Petrol", "Diesel"],v:["W4", "W6", "W8", "W8 (O)"]},{m:"XUV700",y:[2021,2026],f:["Petrol", "Diesel"],v:["MX", "AX3", "AX5", "AX7"]},{m:"Scorpio Classic",y:[2005,2026],f:["Diesel"],v:["S", "S11", "S11 AT"]},{m:"Scorpio-N",y:[2022,2026],f:["Petrol", "Diesel"],v:["Z2", "Z4", "Z6", "Z8"]},{m:"Thar",y:[2010,2026],f:["Petrol", "Diesel"],v:["AX", "LX", "4x4"]},{m:"KUV100",y:[2016,2023],f:["Petrol", "Diesel"],v:["K2", "K4", "K6", "K8"]},{m:"Marazzo",y:[2018,2026],f:["Diesel"],v:["M2", "M4", "M6", "M8"]},{m:"XUV400",y:[2023,2026],f:["Electric"],v:["EC", "EL", "EL Pro"]}],
  "Honda":[{m:"Brio",y:[2011,2020],f:["Petrol"],v:["E", "S", "V", "VX"]},{m:"Amaze",y:[2013,2026],f:["Petrol", "Diesel"],v:["E", "S", "V", "VX"]},{m:"Jazz",y:[2009,2023],f:["Petrol"],v:["E", "S", "V", "VX"]},{m:"City",y:[1998,2026],f:["Petrol", "Diesel"],v:["SV", "V", "VX", "ZX"]},{m:"WR-V",y:[2017,2024],f:["Petrol", "Diesel"],v:["S", "V", "VX"]},{m:"Elevate",y:[2023,2026],f:["Petrol"],v:["SV", "V", "VX", "ZX"]},{m:"Civic",y:[2006,2023],f:["Petrol", "Diesel"],v:["V", "VX", "ZX"]},{m:"CR-V",y:[2007,2023],f:["Petrol", "Diesel", "Hybrid"],v:["2WD", "4WD"]}],
  "Toyota":[{m:"Etios",y:[2010,2020],f:["Petrol", "Diesel"],v:["J", "G", "V", "VX"]},{m:"Glanza",y:[2019,2026],f:["Petrol", "CNG"],v:["G", "V", "S"]},{m:"Urban Cruiser",y:[2020,2024],f:["Petrol"],v:["Mid", "High", "Premium"]},{m:"Urban Cruiser Hyryder",y:[2022,2026],f:["Petrol", "Hybrid"],v:["S", "G", "V"]},{m:"Rumion",y:[2023,2026],f:["Petrol", "CNG"],v:["S", "G", "V"]},{m:"Innova",y:[2005,2016],f:["Petrol", "Diesel"],v:["G", "VX", "ZX"]},{m:"Innova Crysta",y:[2016,2026],f:["Petrol", "Diesel"],v:["G", "VX", "ZX"]},{m:"Fortuner",y:[2009,2026],f:["Petrol", "Diesel"],v:["4x2", "4x4", "Legender"]},{m:"Corolla Altis",y:[2008,2021],f:["Petrol", "Diesel"],v:["G", "GL", "VL"]},{m:"Camry Hybrid",y:[2013,2026],f:["Hybrid"],v:["2.5 Hybrid"]}],
  "Kia":[{m:"Seltos",y:[2019,2026],f:["Petrol", "Diesel"],v:["HTE", "HTK", "HTX", "HTK+", "GTX+"]},{m:"Sonet",y:[2020,2026],f:["Petrol", "Diesel"],v:["HTE", "HTK", "HTX", "GTX+"]},{m:"Carens",y:[2022,2026],f:["Petrol", "Diesel"],v:["Premium", "Prestige", "Luxury"]},{m:"Carnival",y:[2020,2026],f:["Diesel"],v:["Premium", "Prestige", "Limousine"]},{m:"EV6",y:[2022,2026],f:["Electric"],v:["GT Line", "GT Line AWD"]}],
  "MG":[{m:"Hector",y:[2019,2026],f:["Petrol", "Diesel", "Hybrid"],v:["Style", "Super", "Sharp"]},{m:"Astor",y:[2021,2026],f:["Petrol"],v:["Style", "Super", "Sharp"]},{m:"ZS EV",y:[2020,2026],f:["Electric"],v:["Excite", "Exclusive"]},{m:"Gloster",y:[2020,2026],f:["Diesel"],v:["Super", "Sharp", "Savvy"]},{m:"Comet",y:[2023,2026],f:["Electric"],v:["Pace", "Play", "Plush"]}],
  "Volkswagen":[{m:"Polo",y:[2010,2022],f:["Petrol", "Diesel"],v:["Comfortline", "Highline", "GT TSI"]},{m:"Vento",y:[2010,2022],f:["Petrol", "Diesel"],v:["Comfortline", "Highline", "Topline"]},{m:"Virtus",y:[2022,2026],f:["Petrol"],v:["Comfortline", "Highline", "GT"]},{m:"Taigun",y:[2021,2026],f:["Petrol"],v:["Comfortline", "Highline", "Topline"]}],
  "Skoda":[{m:"Rapid",y:[2011,2021],f:["Petrol", "Diesel"],v:["Rider", "Ambition", "Style"]},{m:"Slavia",y:[2022,2026],f:["Petrol"],v:["Active", "Ambition", "Style"]},{m:"Kushaq",y:[2021,2026],f:["Petrol"],v:["Active", "Ambition", "Style"]},{m:"Kylaq",y:[2024,2026],f:["Petrol"],v:["Classic", "Signature", "Prestige"]},{m:"Octavia",y:[2010,2023],f:["Petrol", "Diesel"],v:["Ambition", "Style", "RS"]},{m:"Superb",y:[2010,2026],f:["Petrol", "Diesel"],v:["Ambition", "Style", "L&K"]}],
  "Renault":[{m:"Kwid",y:[2015,2026],f:["Petrol"],v:["STD", "RXT", "Climber"]},{m:"Triber",y:[2019,2026],f:["Petrol"],v:["RXE", "RXS", "RXT"]},{m:"Kiger",y:[2021,2026],f:["Petrol"],v:["RXE", "RXS", "RXT"]},{m:"Duster",y:[2012,2023],f:["Petrol", "Diesel"],v:["RXE", "RXS", "RXZ"]}],
  "Nissan":[{m:"Magnite",y:[2020,2026],f:["Petrol"],v:["XE", "XL", "XV", "XV Premium"]},{m:"Kicks",y:[2019,2025],f:["Petrol", "Diesel"],v:["XL", "XV", "XV Premium"]},{m:"Sunny",y:[2011,2019],f:["Petrol", "Diesel"],v:["XE", "XL", "XV"]}],
  "Datsun":[{m:"GO",y:[2014,2020],f:["Petrol"],v:["D", "A", "T"]},{m:"GO+",y:[2014,2020],f:["Petrol"],v:["D", "A", "T"]},{m:"redi-GO",y:[2016,2020],f:["Petrol"],v:["D", "A", "T"]}],
  "Ford":[{m:"Figo",y:[2010,2023],f:["Petrol", "Diesel"],v:["Ambiente", "Titanium", "Titanium+"]},{m:"EcoSport",y:[2013,2023],f:["Petrol", "Diesel"],v:["Ambiente", "Titanium", "Titanium+"]},{m:"Endeavour",y:[2009,2023],f:["Diesel"],v:["Trend", "Titanium", "Sport"]}],
  "Fiat":[{m:"Punto",y:[2009,2018],f:["Petrol", "Diesel"],v:["Active", "Dynamic", "Emotion"]},{m:"Linea",y:[2008,2017],f:["Petrol", "Diesel"],v:["Active", "Dynamic", "Emotion"]},{m:"Avventura",y:[2014,2018],f:["Petrol", "Diesel"],v:["Active", "Dynamic"]}],
  "Jeep":[{m:"Compass",y:[2017,2026],f:["Petrol", "Diesel"],v:["Sport", "Longitude", "Limited"]},{m:"Meridian",y:[2022,2026],f:["Diesel"],v:["Limited", "Limited (O)"]},{m:"Wrangler",y:[2009,2026],f:["Petrol"],v:["Unlimited", "Rubicon"]}],
  "Citroen":[{m:"C3",y:[2022,2026],f:["Petrol"],v:["Live", "Feel", "Shine"]},{m:"C3 Aircross",y:[2023,2026],f:["Petrol"],v:["You", "Plus", "Max"]},{m:"Basalt",y:[2024,2026],f:["Petrol"],v:["You", "Plus", "Max"]}]
},

/* Day-one launch categories (from discovery answers) */
categories: [
  {id:"filters", name:"Filters", sub:"Oil, air, cabin, fuel", icon:"filter", n:412},
  {id:"brakes", name:"Brake System", sub:"Pads, discs, drums, fluids", icon:"disc", n:356},
  {id:"clutch", name:"Clutch", sub:"Plates, bearings, cylinders", icon:"clutch", n:148},
  {id:"belts", name:"Belts & Hoses", sub:"Timing, serpentine, coolant", icon:"belt", n:203},
  {id:"sensors", name:"Sensors", sub:"O2, crank, ABS, MAF, MAP", icon:"sensor", n:187},
  {id:"electrical", name:"Electrical", sub:"Batteries, coils, plugs, horns", icon:"battery", n:164},
  {id:"lamps", name:"Lamps", sub:"Headlamps, tail lamps, fog, LED", icon:"lamp", n:142},
  {id:"mirrors", name:"Mirrors", sub:"ORVM, IRVM, glass", icon:"mirror", n:96},
  {id:"suspension", name:"Suspension", sub:"Shocks, arms, bearings, links", icon:"shock", n:224},
  {id:"body", name:"Body & Exterior", sub:"Bumpers, trims, covers, visors", icon:"body", n:118},
  {id:"engine", name:"Engine & Cooling", sub:"Radiators, pumps, mounts, chains", icon:"engine", n:176},
  {id:"ac", name:"AC & Climate", sub:"Compressors, blowers, condensers", icon:"snow", n:88},
  {id:"wipers", name:"Wipers & Washers", sub:"Blades, motors, washer pumps", icon:"wiper", n:64},
  {id:"steering", name:"Steering", sub:"Tie rods, boots, racks", icon:"wheel", n:52}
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
   ]},
  {id:"P28", name:"Fuel Filter — Petrol, In-line Cartridge", brand:"Maruti Genuine", oem:"15410-M8000", cat:"filters", price:520, mrp:640, rating:4.5, reviews:142,
   fm:["Maruti Suzuki|Swift","Maruti Suzuki|Dzire","Maruti Suzuki|Baleno","Toyota|Glanza","Maruti Suzuki|Fronx"],hsn:"8421", warranty:"6 months", weight:"90 g",
   desc:"Genuine in-line fuel filter cartridge for K-series petrol engines. 10-micron media protects the fuel injectors from rust and particulates; replace every 40,000 km or as per service schedule.",
   offers:[
     {seller:"s1", price:520, stock:26, eta:1, cond:"OEM"},
     {seller:"s4", price:495, stock:11, eta:2, cond:"OEM"},
     {seller:"s7", price:509, stock:18, eta:3, cond:"OEM", sponsored:true}
   ]},
  {id:"P29", name:"Engine Oil 5W-30 Fully Synthetic (3.3 L)", brand:"Motul", oem:"MOT-5W30-33", cat:"filters", price:1499, mrp:1899, rating:4.7, reviews:588,
   universal:true,hsn:"2710", warranty:"Sealed till 2029", weight:"2.9 kg",
   desc:"100% synthetic API SP / dexos1 Gen3 engine oil for petrol and diesel cars. High-temperature film strength for Indian summers and stop-go traffic; pour spout included. One pack services most 1.0–1.5 L engines.",
   offers:[
     {seller:"s1", price:1499, stock:60, eta:1, cond:"OES"},
     {seller:"s3", price:1449, stock:85, eta:2, cond:"OES"},
     {seller:"s6", price:1469, stock:40, eta:3, cond:"OES", sponsored:true}
   ]},
  {id:"P30", name:"Gear Oil 75W-90 GL-4 (1 L)", brand:"Shell Spirax", oem:"SHL-75W90", cat:"filters", price:649, mrp:780, rating:4.4, reviews:96,
   universal:true,hsn:"2710", warranty:"Sealed till 2028", weight:"940 g",
   desc:"Fully synthetic 75W-90 GL-4 manual gearbox and differential oil. Smooth cold-shift feel and stable shear strength over long drain intervals; suits most Indian manual gearboxes.",
   offers:[
     {seller:"s5", price:649, stock:22, eta:4, cond:"OES"},
     {seller:"s2", price:629, stock:14, eta:2, cond:"OES"}
   ]},
  {id:"P31", name:"Air Filter Element — Diesel Engines", brand:"Mann-Filter", oem:"C 25 114", cat:"filters", price:749, mrp:920, rating:4.5, reviews:88,
   fm:["Hyundai|i20","Hyundai|Verna","Hyundai|Creta","Hyundai|Venue"],fuel:"Diesel",hsn:"8421", warranty:"6 months", weight:"360 g",
   desc:"Deep-pleat cellulose air filter for 1.4–1.6 CRDi diesel engines. High soot-holding capacity for dusty Indian roads; always replace the casing seal with the filter.",
   offers:[
     {seller:"s3", price:749, stock:17, eta:2, cond:"OES"},
     {seller:"s6", price:715, stock:9, eta:3, cond:"OES"}
   ]},
  {id:"P32", name:"Rear Brake Drum — Pair, Machined", brand:"Uno Minda", oem:"55110-050", cat:"brakes", price:2890, mrp:3450, rating:4.4, reviews:74,
   fm:["Maruti Suzuki|Alto K10","Maruti Suzuki|WagonR","Maruti Suzuki|Celerio","Maruti Suzuki|S-Presso"],hsn:"8708", warranty:"1 year", weight:"8.6 kg",
   desc:"Precision-machined brake drum pair with anti-corrosive coating. Balanced within 10 g; replace in pairs and always with new shoes for even braking.",
   offers:[
     {seller:"s4", price:2890, stock:12, eta:2, cond:"OES"},
     {seller:"s2", price:2799, stock:6, eta:2, cond:"OES"}
   ]},
  {id:"P33", name:"Brake Master Cylinder", brand:"TRW", oem:"PMB360", cat:"brakes", price:4650, mrp:5499, rating:4.6, reviews:52,
   fm:["Honda|City","Honda|Amaze","Honda|Jazz"],hsn:"8708", warranty:"2 years", weight:"1.8 kg",
   desc:"OES master cylinder with new primary and secondary cup seals. Bench-bleed before fitting; use only DOT 3 / DOT 4 fluid from a sealed bottle.",
   offers:[
     {seller:"s3", price:4650, stock:8, eta:2, cond:"OES"},
     {seller:"s8", price:4399, stock:4, eta:4, cond:"REFURB", grade:"A"}
   ]},
  {id:"P34", name:"Rear Wheel Cylinder Kit (Both Sides)", brand:"Bosch", oem:"0 204 113 021", cat:"brakes", price:890, mrp:1120, rating:4.3, reviews:118,
   fm:["Maruti Suzuki|WagonR","Maruti Suzuki|Celerio","Maruti Suzuki|Alto K10","Tata|Tiago"],hsn:"8708", warranty:"1 year", weight:"620 g",
   desc:"Wheel cylinder pair with cups, springs and bleed screws. Double-lip seals resist brake fluid corrosion; hone the drum bore and check for leaks after 200 km.",
   offers:[
     {seller:"s1", price:890, stock:31, eta:1, cond:"OES"},
     {seller:"s5", price:849, stock:15, eta:4, cond:"OES"}
   ]},
  {id:"P35", name:"Clutch Release Bearing", brand:"SKF", oem:"VKC 3526", cat:"clutch", price:1150, mrp:1399, rating:4.6, reviews:67,
   fm:["Maruti Suzuki|Swift","Maruti Suzuki|Dzire","Maruti Suzuki|Baleno","Hyundai|i20"],hsn:"8482", warranty:"1 year", weight:"280 g",
   desc:"Self-aligning release bearing with graphite-impregnated sleeve for quiet operation. Grease-packed and sealed for life; replace whenever the clutch assembly is opened.",
   offers:[
     {seller:"s3", price:1150, stock:23, eta:2, cond:"OES"},
     {seller:"s2", price:1099, stock:10, eta:2, cond:"OES"}
   ]},
  {id:"P36", name:"Clutch Master Cylinder", brand:"Uno Minda", oem:"51010-1HA00", cat:"clutch", price:2340, mrp:2780, rating:4.4, reviews:41,
   fm:["Hyundai|i20","Hyundai|Aura","Hyundai|Verna"],hsn:"8708", warranty:"1 year", weight:"740 g",
   desc:"OES clutch master cylinder with push-rod and boot. Smooth pedal return; flush old fluid and bleed the system after fitting.",
   offers:[
     {seller:"s6", price:2340, stock:9, eta:3, cond:"OES"},
     {seller:"s3", price:2249, stock:5, eta:2, cond:"OES"}
   ]},
  {id:"P37", name:"Timing Chain Kit with Tensioner & Guides", brand:"Gates", oem:"K015567XS", cat:"belts", price:5890, mrp:6999, rating:4.7, reviews:63,
   fm:["Tata|Nexon","Tata|Punch","Tata|Altroz"],hsn:"8483", warranty:"2 years", weight:"2.2 kg",
   desc:"Complete timing chain kit for Revotron turbo engines — chain, hydraulic tensioner, guides and crank sprocket. Replace as a set at the recommended interval to avoid valve-train damage.",
   offers:[
     {seller:"s3", price:5890, stock:11, eta:2, cond:"OES"},
     {seller:"s6", price:5690, stock:6, eta:3, cond:"OES"}
   ]},
  {id:"P38", name:"Heater Hose — Lower, Pre-shaped", brand:"Mahle", oem:"CR 2441", cat:"belts", price:980, mrp:1190, rating:4.2, reviews:38,
   fm:["Hyundai|Creta","Kia|Seltos","Hyundai|Verna"],hsn:"4009", warranty:"6 months", weight:"520 g",
   desc:"EPDM heater hose pre-shaped for exact routing. Withstands -40°C to +125°C coolant temperatures and ozone exposure; do not substitute with generic fuel hose.",
   offers:[
     {seller:"s4", price:980, stock:13, eta:2, cond:"OES"},
     {seller:"s5", price:945, stock:7, eta:4, cond:"OES"}
   ]},
  {id:"P39", name:"Oxygen Sensor (O2) — Upstream, Diesel", brand:"Bosch", oem:"0 258 017 032", cat:"sensors", price:3890, mrp:4599, rating:4.5, reviews:71,
   fm:["Tata|Nexon","Tata|Harrier","Hyundai|Creta"],fuel:"Diesel",hsn:"9027", warranty:"1 year", weight:"130 g",
   desc:"Bosch wideband upstream O2 sensor for diesel engines with planar element and laser-welded housing. Restores fuel efficiency and DPF regeneration; use sensor-safe anti-seize on threads only.",
   offers:[
     {seller:"s3", price:3890, stock:14, eta:2, cond:"OES"},
     {seller:"s7", price:3779, stock:8, eta:3, cond:"OES", sponsored:true}
   ]},
  {id:"P40", name:"MAP Sensor — Manifold Absolute Pressure", brand:"Denso", oem:"295000-2380", cat:"sensors", price:1690, mrp:1999, rating:4.4, reviews:57,
   fm:["Maruti Suzuki|Swift","Maruti Suzuki|Dzire","Maruti Suzuki|Baleno","Toyota|Glanza"],hsn:"9027", warranty:"1 year", weight:"95 g",
   desc:"Denso MAP sensor with temperature-compensated piezo element. A failing MAP sensor causes rough idle and poor mileage; ECU relearn completes after a warm-up drive cycle.",
   offers:[
     {seller:"s1", price:1690, stock:16, eta:1, cond:"OES"},
     {seller:"s3", price:1629, stock:9, eta:2, cond:"OES"}
   ]},
  {id:"P41", name:"Coolant Temperature Sensor", brand:"Uno Minda", oem:"33420-87A00", cat:"sensors", price:749, mrp:920, rating:4.3, reviews:94,
   fm:["Honda|City","Honda|Amaze","Honda|WR-V","Honda|Jazz"],hsn:"9027", warranty:"1 year", weight:"70 g",
   desc:"Thermistor-type coolant temperature sensor with brass body and new O-ring. Feeds the fan and gauge circuits; drain a little coolant before removal.",
   offers:[
     {seller:"s1", price:749, stock:28, eta:1, cond:"OEM"},
     {seller:"s4", price:719, stock:12, eta:2, cond:"OEM"}
   ]},
  {id:"P42", name:"Parking Sensor Kit — 4 Sensors + Display", brand:"Autopal", oem:"PS-4D-BLK", cat:"sensors", price:1290, mrp:1690, rating:4.1, reviews:203,
   universal:true,hsn:"8512", warranty:"1 year", weight:"640 g",
   desc:"Aftermarket parking sensor kit with 4 colour-matched sensors, buzzer display module, 22 mm hole saw and wiring. Audible distance alert from 2.5 m; professional bumper drilling recommended.",
   offers:[
     {seller:"s5", price:1290, stock:26, eta:4, cond:"OES"},
     {seller:"s7", price:1190, stock:31, eta:3, cond:"OES", sponsored:true}
   ]},
  {id:"P43", name:"Iridium Spark Plug — Set of 4", brand:"NGK", oem:"ILKAR7L11 (×4)", cat:"electrical", price:1890, mrp:2350, rating:4.8, reviews:447,
   fm:["Maruti Suzuki|Swift","Maruti Suzuki|Baleno","Toyota|Glanza","Maruti Suzuki|Fronx","Hyundai|i20"],hsn:"8511", warranty:"1.5 years", weight:"240 g",
   desc:"Genuine NGK irridium plugs for K-series and Kappa petrol engines — 0.6 mm iridium tip for stronger spark and 60,000+ km life. Gap pre-set; torque to 18–22 Nm, never over-tighten.",
   offers:[
     {seller:"s1", price:1890, stock:55, eta:1, cond:"OES"},
     {seller:"s3", price:1819, stock:38, eta:2, cond:"OES"},
     {seller:"s4", price:1849, stock:20, eta:2, cond:"OES"}
   ]},
  {id:"P44", name:"Ignition Coil — Rail Type", brand:"Bosch", oem:"0 221 604 115", cat:"electrical", price:2450, mrp:2990, rating:4.6, reviews:89,
   fm:["Honda|City","Honda|Amaze","Honda|Elevate"],hsn:"8511", warranty:"2 years", weight:"410 g",
   desc:"Bosch rail-type ignition coil with high-voltage epoxy potting and new seal. Fixes misfire / check-engine on i-VTEC engines; replace plugs together with the coil.",
   offers:[
     {seller:"s3", price:2450, stock:12, eta:2, cond:"OES"},
     {seller:"s2", price:2359, stock:6, eta:2, cond:"OES"}
   ]},
  {id:"P45", name:"Battery 12V 45Ah — 5-Year Warranty", brand:"Amaron", oem:"AAM-AR-45", cat:"electrical", price:6850, mrp:8199, rating:4.5, reviews:312,
   fm:["Hyundai|Creta","Kia|Seltos","Hyundai|Verna","Hyundai|Tucson"],hsn:"8507", warranty:"5 years (pro-rata)", weight:"11.8 kg",
   desc:"Zero-maintenance 45Ah 12V battery with high cranking amps for diesel starts. Factory-charged, heat-resistant Ca-Ca alloy grids; free installation demo video and old-battery exchange note included.",
   offers:[
     {seller:"s1", price:6850, stock:19, eta:1, cond:"OEM"},
     {seller:"s3", price:6699, stock:11, eta:2, cond:"OEM"},
     {seller:"s6", price:6749, stock:8, eta:3, cond:"OEM"}
   ]},
  {id:"P46", name:"Windtone Horn Pair — High/Low Tone", brand:"Roots", oem:"WT-426", cat:"electrical", price:890, mrp:1150, rating:4.3, reviews:286,
   universal:true,hsn:"8512", warranty:"1 year", weight:"560 g",
   desc:"Classic windtone horn pair (high + low, 420/510 Hz) with relay and mounting hardware. Snail-shell design for a deep, road-presence tone; keep the relay to protect the stock circuit.",
   offers:[
     {seller:"s4", price:890, stock:34, eta:2, cond:"OES"},
     {seller:"s5", price:849, stock:18, eta:4, cond:"OES"},
     {seller:"s7", price:825, stock:22, eta:3, cond:"OES", sponsored:true}
   ]},
  {id:"P47", name:"LED Headlight Bulb H4 — Pair, 6000K", brand:"Philips", oem:"X2 H4L", cat:"lamps", price:2290, mrp:2899, rating:4.2, reviews:194,
   universal:true,hsn:"8512", warranty:"1 year", weight:"220 g",
   desc:"Philips Ultinon Essential H4 LED pair — 6000K white, 2,300 lm per bulb with can-bus resistors for most Indian cars. Adjust headlamp aim after fitting; check state rules for colour temperature.",
   offers:[
     {seller:"s3", price:2290, stock:17, eta:2, cond:"OES"},
     {seller:"s7", price:2149, stock:25, eta:3, cond:"OES", sponsored:true}
   ]},
  {id:"P48", name:"High-Mount Third Brake Lamp", brand:"Uno Minda", oem:"35700-1AC00", cat:"lamps", price:1150, mrp:1420, rating:4.4, reviews:58,
   fm:["Tata|Nexon","Tata|Punch","Tata|Altroz"],hsn:"8512", warranty:"6 months", weight:"190 g",
   desc:"Genuine-fit third brake lamp with fast-illuminating LED strip and weather-sealed connector. Direct swap into the boot-lid recess; test the brake pedal before closing the panel.",
   offers:[
     {seller:"s6", price:1150, stock:14, eta:3, cond:"OES"},
     {seller:"s2", price:1099, stock:7, eta:2, cond:"OES"}
   ]},
  {id:"P49", name:"Number Plate Lamp — LED Pair", brand:"Autopal", oem:"NPL-LED2", cat:"lamps", price:299, mrp:399, rating:4.0, reviews:342,
   universal:true,hsn:"8512", warranty:"6 months", weight:"40 g",
   desc:"Can-bus-safe LED number plate lamp pair with RTO-compliant white light. IP67 sealed lens; direct wedge/bayonet fitments included in the pack.",
   offers:[
     {seller:"s1", price:299, stock:88, eta:1, cond:"OES"},
     {seller:"s5", price:275, stock:36, eta:4, cond:"OES"}
   ]},
  {id:"P50", name:"Auto-Dimming IRVM", brand:"Bosch", oem:"GEN-IRVM-01", cat:"mirrors", price:3490, mrp:4299, rating:4.3, reviews:77,
   universal:true,hsn:"8512", warranty:"1 year", weight:"410 g",
   desc:"Gentex-based auto-dimming inside mirror that darkens automatically against headlight glare. Universal spring-clip mount fits most mirror bases; harness taps into ignition-switched supply.",
   offers:[
     {seller:"s3", price:3490, stock:10, eta:2, cond:"OES"},
     {seller:"s6", price:3349, stock:6, eta:3, cond:"OES"}
   ]},
  {id:"P51", name:"ORVM Replacement Glass — Left, Convex", brand:"Saint-Gobain Sekurit", oem:"MG-L-CONV", cat:"mirrors", price:449, mrp:599, rating:4.2, reviews:126,
   fm:["Hyundai|i20","Hyundai|Aura","Hyundai|Venue"],hsn:"7009", warranty:"—", weight:"120 g",
   desc:"Convex blue-tinted left ORVM glass with adhesive pads and alignment jig. Wider field of view; stick to a clean, dry mirror housing above 15°C.",
   offers:[
     {seller:"s4", price:449, stock:40, eta:2, cond:"OES"},
     {seller:"s5", price:429, stock:22, eta:4, cond:"OES"}
   ]},
  {id:"P52", name:"Rear Shock Absorber — Gas, Pair", brand:"Gabriel", oem:"G5681-2", cat:"suspension", price:2590, mrp:3150, rating:4.5, reviews:133,
   fm:["Maruti Suzuki|WagonR","Maruti Suzuki|Celerio","Tata|Tiago","Tata|Tigor"],hsn:"8708", warranty:"1 year", weight:"3.6 kg",
   desc:"Twin-tube gas rear shock pair tuned for fully-loaded Indian hatchbacks. Replace in pairs; inspect mounting bushes and torque to spec with the wheel on the ground.",
   offers:[
     {seller:"s1", price:2590, stock:18, eta:1, cond:"OES"},
     {seller:"s6", price:2479, stock:10, eta:3, cond:"OES"}
   ]},
  {id:"P53", name:"Ball Joint — Front Lower", brand:"Moog", oem:"K9020", cat:"suspension", price:890, mrp:1120, rating:4.6, reviews:62,
   fm:["Honda|City","Honda|Amaze","Honda|Jazz","Honda|WR-V"],hsn:"8708", warranty:"2 years", weight:"420 g",
   desc:"MOOG ball joint with powdered-metal gusher bearing and fluoropolymer liner for long life. Pre-drilled for split pin; check the control-arm bore before pressing in.",
   offers:[
     {seller:"s3", price:890, stock:21, eta:2, cond:"OES"},
     {seller:"s2", price:849, stock:9, eta:2, cond:"OES"}
   ]},
  {id:"P54", name:"Stabilizer Link — Front, Pair", brand:"FAG", oem:"713 6903 20", cat:"suspension", price:1240, mrp:1540, rating:4.4, reviews:85,
   fm:["Hyundai|Creta","Kia|Seltos","Hyundai|Verna","Hyundai|Venue"],hsn:"8708", warranty:"1 year", weight:"580 g",
   desc:"Front anti-roll bar link pair with ball joints and new nuts. Cures clunk over speed breakers; always torque with the suspension loaded.",
   offers:[
     {seller:"s3", price:1240, stock:16, eta:2, cond:"OES"},
     {seller:"s6", price:1189, stock:8, eta:3, cond:"OES"}
   ]},
  {id:"P55", name:"Waterproof Body Cover — With Mirror Pockets", brand:"AutoForge", oem:"BC-5L-MH", cat:"body", price:1190, mrp:1599, rating:4.0, reviews:421,
   universal:true,hsn:"6307", warranty:"6 months", weight:"1.8 kg",
   desc:"Five-layer waterproof body cover with mirror pockets, belt locks and reflective strips. UV-stabilised for terrace parking; breathable middle layer prevents condensation under the cover.",
   offers:[
     {seller:"s4", price:1190, stock:52, eta:2, cond:"OES"},
     {seller:"s5", price:1099, stock:24, eta:4, cond:"OES", sponsored:true}
   ]},
  {id:"P56", name:"Door Visor Set — 4 Pc, Smoke Finish", brand:"AutoForge", oem:"DV-4PC-SM", cat:"body", price:1350, mrp:1750, rating:3.9, reviews:188,
   fm:["Maruti Suzuki|Swift","Maruti Suzuki|Dzire","Maruti Suzuki|Baleno","Hyundai|i20"],hsn:"8708", warranty:"6 months", weight:"1.1 kg",
   desc:"Injection-moulded smoke door visors with 3M automotive tape and clip set. Allows window gap in monsoon rain; follow the fitting jig for exact alignment.",
   offers:[
     {seller:"s5", price:1350, stock:29, eta:4, cond:"OES"},
     {seller:"s7", price:1249, stock:33, eta:3, cond:"OES"}
   ]},
  {id:"P57", name:"Mud Flap Set — 4 Pc, Rigged PVC", brand:"AutoForge", oem:"MF-4PC-R", cat:"body", price:649, mrp:899, rating:4.1, reviews:256,
   fm:["Tata|Nexon","Tata|Punch","Maruti Suzuki|Brezza","Maruti Suzuki|Fronx"],hsn:"4016", warranty:"—", weight:"900 g",
   desc:"Rigid PVC mud flaps with anti-splash ribs and screw-fit brackets for wheel-arch liners. Keeps sills and lower doors clean on gravel; trim guides included.",
   offers:[
     {seller:"s4", price:649, stock:47, eta:2, cond:"OES"},
     {seller:"s2", price:619, stock:19, eta:2, cond:"OES"}
   ]},
  {id:"P58", name:"Radiator — Aluminium, OEM Spec", brand:"Denso", oem:"DRN-4512", cat:"engine", price:8990, mrp:10999, rating:4.5, reviews:39,
   fm:["Tata|Nexon","Mahindra|XUV300"],hsn:"8708", warranty:"1 year", weight:"6.4 kg",
   desc:"Denso aluminium radiator with plastic tanks pressure-tested to 1.6 bar. Corrugated fins and epoxy-sealed headers; replace the coolant and bleed air pockets properly after fitting.",
   offers:[
     {seller:"s6", price:8990, stock:6, eta:3, cond:"OES"},
     {seller:"s2", price:8799, stock:3, eta:2, cond:"OES"}
   ]},
  {id:"P59", name:"Water Pump with Gasket", brand:"Uno Minda", oem:"16100-84A60", cat:"engine", price:1890, mrp:2340, rating:4.6, reviews:88,
   fm:["Maruti Suzuki|Swift","Maruti Suzuki|Dzire","Maruti Suzuki|Baleno","Toyota|Glanza"],hsn:"8413", warranty:"1 year", weight:"1.4 kg",
   desc:"OES water pump with pressed steel impeller and pre-installed bearing seal. Gasket included; rotate by hand to check for play before closing the timing cover.",
   offers:[
     {seller:"s1", price:1890, stock:15, eta:1, cond:"OEM"},
     {seller:"s6", price:1819, stock:8, eta:3, cond:"OES"}
   ]},
  {id:"P60", name:"Thermostat with Housing", brand:"Mahle", oem:"TI 123 87", cat:"engine", price:1240, mrp:1520, rating:4.4, reviews:47,
   fm:["Hyundai|i20","Hyundai|Aura","Hyundai|Verna","Hyundai|Venue"],hsn:"8482", warranty:"1 year", weight:"330 g",
   desc:"Mahle thermostat with integral housing and new O-ring, 87°C opening. Restores proper warm-up and heater output; bleed the system to avoid air locks.",
   offers:[
     {seller:"s3", price:1240, stock:12, eta:2, cond:"OES"},
     {seller:"s2", price:1199, stock:7, eta:2, cond:"OES"}
   ]},
  {id:"P61", name:"Engine Mount — Front, Hydraulic", brand:"Bosch", oem:"F8LU-6038-AA", cat:"engine", price:1650, mrp:1999, rating:4.5, reviews:73,
   fm:["Honda|City","Honda|Amaze","Honda|Civic"],hsn:"8708", warranty:"2 years", weight:"1.9 kg",
   desc:"Hydraulic front engine mount that cuts idle vibration transmitted to the cabin. Check all mounts together — a failed mount strains the remaining ones.",
   offers:[
     {seller:"s3", price:1650, stock:11, eta:2, cond:"OES"},
     {seller:"s8", price:1549, stock:5, eta:4, cond:"OES"}
   ]},
  {id:"P62", name:"Intercooler — OEM Replacement", brand:"Denso", oem:"IC-2.0D-MA", cat:"engine", price:6450, mrp:7899, rating:4.3, reviews:28,
   fm:["Tata|Harrier","Tata|Safari","Mahindra|Scorpio-N"],fuel:"Diesel",hsn:"8419", warranty:"1 year", weight:"5.1 kg",
   desc:"Bar-and-plate intercooler for 2.0 L turbo-diesel SUVs with reinforced end tanks. Restores lost boost and EGT headroom; inspect hoses and clamps while off the vehicle.",
   offers:[
     {seller:"s6", price:6450, stock:5, eta:3, cond:"OES"},
     {seller:"s2", price:6299, stock:3, eta:2, cond:"OES"}
   ]},
  {id:"P63", name:"AC Compressor — Rotary, R134a", brand:"Subros", oem:"SUB-R134-11", cat:"ac", price:11890, mrp:14500, rating:4.5, reviews:58,
   fm:["Maruti Suzuki|Swift","Maruti Suzuki|Dzire","Maruti Suzuki|Baleno","Toyota|Glanza"],hsn:"8414", warranty:"1 year", weight:"6.8 kg",
   desc:"Subros rotary compressor for Maruti K-series AC loops — new unit, not reconditioned. Ships pre-filled with PAG oil; vacuum the circuit and replace the receiver drier with every compressor change.",
   offers:[
     {seller:"s6", price:11890, stock:4, eta:3, cond:"OES"},
     {seller:"s2", price:11499, stock:2, eta:2, cond:"OES"}
   ]},
  {id:"P64", name:"AC Blower Motor", brand:"Bosch", oem:"0 130 100 100", cat:"ac", price:2890, mrp:3450, rating:4.4, reviews:66,
   fm:["Hyundai|i20","Hyundai|Grand i10 Nios","Hyundai|Aura"],hsn:"8501", warranty:"1 year", weight:"1.5 kg",
   desc:"Bosch blower motor with balanced squirrel-cage fan and new resistor plug. Cures weak airflow and squeal; clean the cabin filter housing before refitting.",
   offers:[
     {seller:"s3", price:2890, stock:9, eta:2, cond:"OES"},
     {seller:"s5", price:2750, stock:6, eta:4, cond:"OES"}
   ]},
  {id:"P65", name:"AC Condenser — Parallel Flow", brand:"Subros", oem:"COND-3301", cat:"ac", price:5890, mrp:7200, rating:4.3, reviews:44,
   fm:["Tata|Nexon","Mahindra|XUV300","Tata|Punch"],hsn:"8419", warranty:"1 year", weight:"3.8 kg",
   desc:"Parallel-flow micro-channel condenser with integrated receiver drier. Flush the system and refill by weight after replacement; O-rings included.",
   offers:[
     {seller:"s6", price:5890, stock:7, eta:3, cond:"OES"},
     {seller:"s2", price:5699, stock:4, eta:2, cond:"OES"}
   ]},
  {id:"P66", name:"AC Refrigerant R134a — 500 g with Oil", brand:"SRF", oem:"KLEA-134A-500", cat:"ac", price:1190, mrp:1450, rating:4.2, reviews:91,
   universal:true,hsn:"3824", warranty:"—", weight:"560 g",
   desc:"Single-charge R134a can with premixed PAG 46 oil and self-sealing valve. Top-up only after a leak check; overcharging reduces cooling and can damage the compressor.",
   offers:[
     {seller:"s5", price:1190, stock:20, eta:4, cond:"OES"},
     {seller:"s4", price:1149, stock:13, eta:2, cond:"OES"}
   ]},
  {id:"P67", name:"Wiper Blade Pair — Silicone, Frameless", brand:"Bosch", oem:"A932S", cat:"wipers", price:899, mrp:1190, rating:4.6, reviews:512,
   universal:true,hsn:"8512", warranty:"1 year", weight:"340 g",
   desc:"Frameless silicone wiper pair with aerofoil for high-speed wipe stability. Coats the glass for water beading; fits U-hook arms — adaptor clip included.",
   offers:[
     {seller:"s1", price:899, stock:64, eta:1, cond:"OES"},
     {seller:"s3", price:849, stock:48, eta:2, cond:"OES"},
     {seller:"s4", price:879, stock:25, eta:2, cond:"OES"}
   ]},
  {id:"P68", name:"Wiper Motor — Front, with Linkage", brand:"Uno Minda", oem:"88300-84A10", cat:"wipers", price:2490, mrp:2999, rating:4.4, reviews:57,
   fm:["Maruti Suzuki|Swift","Maruti Suzuki|Dzire","Maruti Suzuki|Baleno"],hsn:"8501", warranty:"1 year", weight:"2.4 kg",
   desc:"OES front wiper motor with park-position switch and new linkage bushes. Fixes stuck or dead-slow wipers; grease the spindles and align blades to the windshield markers after fitting.",
   offers:[
     {seller:"s1", price:2490, stock:10, eta:1, cond:"OEM"},
     {seller:"s6", price:2399, stock:6, eta:3, cond:"OES"}
   ]},
  {id:"P69", name:"Washer Fluid Pump — Universal 12V", brand:"Bosch", oem:"0 392 020 034", cat:"wipers", price:649, mrp:799, rating:4.3, reviews:143,
   universal:true,hsn:"8413", warranty:"1 year", weight:"160 g",
   desc:"Universal 12V washer pump with inline filter and check valve. Push-fit nozzles for 4 mm hose; prime before first use to avoid dry running.",
   offers:[
     {seller:"s4", price:649, stock:36, eta:2, cond:"OES"},
     {seller:"s7", price:599, stock:28, eta:3, cond:"OES", sponsored:true}
   ]},
  {id:"P70", name:"Tie Rod End — Outer, Pair", brand:"Moog", oem:"ES3482", cat:"steering", price:780, mrp:960, rating:4.5, reviews:69,
   fm:["Maruti Suzuki|Swift","Maruti Suzuki|Baleno","Hyundai|i20","Toyota|Glanza"],hsn:"8708", warranty:"2 years", weight:"520 g",
   desc:"MOOG outer tie rod ends with greaseable ball sockets and new nuts. Always wheel-align after replacement; count turns when removing to approximate toe setting.",
   offers:[
     {seller:"s3", price:780, stock:26, eta:2, cond:"OES"},
     {seller:"s2", price:749, stock:14, eta:2, cond:"OES"}
   ]},
  {id:"P71", name:"Steering Rack Boot Kit — Pair", brand:"Corteco", oem:"800-02462", cat:"steering", price:490, mrp:650, rating:4.2, reviews:54,
   universal:true,hsn:"4016", warranty:"—", weight:"210 g",
   desc:"Neoprene steering rack boot pair with clamps and grease sachet. Split boots let grease out and water in — replace at the first crack to save the rack.",
   offers:[
     {seller:"s4", price:490, stock:31, eta:2, cond:"OES"},
     {seller:"s5", price:465, stock:17, eta:4, cond:"OES"}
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
    nav_garage:"मेरा गैराज", nav_orders:"ऑर्डर", nav_cart:"कार्ट",
    hero_kicker:"महाराष्ट्र पायलट — अब पुणे और पीसीएमसी में सक्रिय",
    hero_title_1:"सही पार्ट.", hero_title_2:"फिटमेंट की गारंटी.",
    hero_sub:"मारुति, हुंडई, टाटा, महिंद्रा, होंडा और टोयोटा के लिए जेनुइन, OES और प्रमाणित रिफर्बिश्ड स्पेयर पार्ट्स — सत्यापित विक्रेताओं से, सीधे आपके घर तक।",
    hero_search_ph:"“ब्रेक पैड स्विफ्ट” आज़माएँ…",
    browse:"कैटलॉग देखें", how_it_works:"यह कैसे काम करता है",
    shop_by:"श्रेणी से खरीदें", featured:"इस हफ्ते लोकप्रिय", view_all:"सभी देखें",
    stats_sellers:"सत्यापित विक्रेता", stats_skus:"लाइव SKU", stats_fit:"फिटमेंट-सत्यापित लिस्टिंग",
    add_to_cart:"कार्ट में डालें", best_offer:"सर्वोत्तम ऑफर", in_stock:"स्टॉक में",
    fits:"आपकी गाड़ी पर फिट", check_fit:"फिटमेंट जाँचें", wholesale:"थोक मूल्य",
    subtotal:"उप-योग", freight:"शिपिंग (अनुमानित)", total:"कुल", checkout:"चेकआउट करें",
    place_order:"ऑर्डर करें", empty_cart:"आपकी कार्ट खाली है", keep_shopping:"खरीदना जारी रखें"
  },
  mr: {
    nav_garage:"माझे गॅरेज", nav_orders:"ऑर्डर्स", nav_cart:"कार्ट",
    hero_kicker:"महाराष्ट्र पायलट — आता पुणे आणि पीसीएमसी मध्ये कार्यरत",
    hero_title_1:"योग्य भाग.", hero_title_2:"फिटमेंटची हमी.",
    hero_sub:"मारुती, हुंदई, टाटा, महिंद्रा, होंडा आणि टोयोटासाठी जेन्युइन, OES आणि प्रमाणित रिफर्बिश्ड स्पेअर्स — सत्यापित विक्रेत्यांकडून, थेट तुमच्या घरी.",
    hero_search_ph:"“ब्रेक पॅड स्विफ्ट” शोधा…",
    browse:"कॅटलॉग पहा", how_it_works:"हे कसे चालते",
    shop_by:"श्रेणीनुसार खरेदी करा", featured:"या आठवड्यात लोकप्रिय", view_all:"सर्व पहा",
    stats_sellers:"सत्यापित विक्रेता", stats_skus:"लाइव SKU", stats_fit:"फिटमेंट-सत्यापित याद्या",
    add_to_cart:"कार्टमध्ये टाका", best_offer:"सर्वोत्तम ऑफर", in_stock:"स्टॉकमध्ये",
    fits:"तुमच्या गाडीवर फिट", check_fit:"फिटमेंट तपासा", wholesale:"घाऊक किंमत",
    subtotal:"उपएकूण", freight:"वाहतूक (अंदाजे)", total:"एकूण", checkout:"चेकआउट करा",
    place_order:"ऑर्डर करा", empty_cart:"तुमचे कार्ट रिकामे आहे", keep_shopping:"खरेदी सुरू ठेवा"
  }
}
,

/* Demo coupons — applied in cart */
coupons: [
  {code:"WELCOME10", pct:10,  cap:300, min:999,  label:"10% off (max ₹300) on orders above ₹999"},
  {code:"SPARE200",  flat:200, min:1499,          label:"₹200 off on orders above ₹1,499"},
  {code:"FREESHIP",  ship:true, min:499,          label:"Free freight on orders above ₹499"}
],

/* Review bank — deterministic picks per part (see partReviews in core.js) */
reviewNames: ["Rahul Kulkarni","Priya Deshmukh","Amit Patil","Sneha Joshi","Vikram Shinde","Meera Nair","Sandeep Agarwal","Ankit Verma","Kavita Iyer","Rohan Bhosale","Neha Kulkarni","Farhan Sheikh","Ganesh Pawar","Deepa Menon","Arjun Reddy","Sana Qureshi"],
reviewTexts: {
  5: ["Perfect fit on my car, installed at my local garage in 20 minutes. Packing was sealed and the part matched the OEM number exactly.",
      "Genuine product, invoice with HSN came in the box. Delivery reached in 2 days — faster than my usual spare parts shop.",
      "Second time ordering this. Quality is consistent and the fitment guarantee means zero tension about wrong parts.",
      "Excellent finish and packaging. The seller even called to confirm my variant before dispatch — that is rare.",
      "Working flawlessly for 3 months now. Car feels like new. Will buy from this seller again."],
  4: ["Good quality part, fits well. Took one star off because delivery was a day late, otherwise no complaints.",
      "Value for money compared to the dealership quote. Instructions could be better but my mechanic handled it easily.",
      "Product is good and genuine. Box was slightly dented in transit but the part inside was perfect.",
      "Works as expected. Fitment checked out exactly as shown on the listing page."],
  3: ["Does the job, but check your variant carefully — I had to exchange once because my car is the 2021 facelift.",
      "Decent quality for the price. Packaging was average, would prefer bubble wrap for electricals.",
      "Average experience. Part is fine, courier handling could be better."]
},

/* Frequently asked questions */
faq: [
  {q:"How does the fitment guarantee work?", a:"Every listing is verified against OEM catalogue data for your exact year, fuel and variant. If a part we marked as fitting turns out wrong, we arrange free reverse pickup and a full refund — marketplace-coordinated, no seller runaround."},
  {q:"Are refurbished parts safe?", a:"Certified-refurbished parts pass a 27-point inspection, are graded A or B, and carry serialised tamper-evident seals. Safety-critical categories (airbag modules, brake hydraulics, seat-belt pretensioners) are excluded from the refurbished programme entirely."},
  {q:"Can I return a part I ordered by mistake?", a:"Uninstalled parts in original packaging can be returned within 7 days. Electrical items must be unopened and uncoded. Wrong-fit errors caused by our fitment data are always free to return."},
  {q:"How do wholesale slabs work for garages?", a:"Verified garage accounts see slab pricing directly in the listing — e.g. qty 2–4 at −8%, qty 5+ at −14%. Slabs are proposed by sellers and approved by the marketplace to keep the floor fair."},
  {q:"Who invoices my order?", a:"Each seller issues an HSN-wise GST invoice for their package. The marketplace issues its own service invoice. Garage accounts get input-credit-ready B2B billing with their GSTIN."}]
};








/* ---------- Full UI localization (DOM post-render pass) ----------
   Exact English string -> translation, plus regex rules for dynamic strings.
   Applied by localize() in core.js after every render. English = no-op. */
DEMO.loc = {
  hi: { exact: {"GST verified": "GST सत्यापित", "Demo prototype — sample data only, no real transactions": "डेमो प्रोटोटाइप — केवल नमूना डेटा, कोई वास्तविक लेनदेन नहीं", "Deliver here": "यहाँ डिलीवर करें", "Search": "खोजें", "Search parts": "पार्ट्स खोजें", "Search parts, brands or OEM numbers…": "पार्ट्स, ब्रांड या OEM नंबर खोजें…", "Buyer view": "बायर व्यू", "Garage view": "गैराज व्यू", "Seller portal": "सेलर पोर्टल", "Admin console": "एडमिन कंसोल", "Buyer": "बायर", "Garage / B2B": "गैराज / B2B", "Browse & buy as a car owner": "कार मालिक के तौर पर ब्राउज़ करें और खरीदें", "Wholesale slabs & GST invoicing": "थोक स्लैब और GST इनवॉइस", "Orders, listings & payouts": "ऑर्डर, लिस्टिंग और पेआउट", "Approvals, GMV & reports": "अप्रूवल, GMV और रिपोर्ट", "Skip to content": "सामग्री पर जाएँ", "SparesHub home": "SparesHub होम", "Language": "भाषा", "Primary": "प्राइमरी", "Maharashtra pilot — Pune & PCMC": "महाराष्ट्र पायलट — पुणे और PCMC", "Blueprint of a car showing part locations": "पार्ट्स की लोकेशन दिखाने वाला कार ब्लूप्रिंट", "Dismiss": "बंद करें", "Filters": "फ़िल्टर", "Sort": "सॉर्ट", "More information": "अधिक जानकारी", "Scroll left": "बाएँ स्क्रॉल करें", "Scroll right": "दाएँ स्क्रॉल करें", "My Garage": "मेरा गैराज", "Orders": "ऑर्डर", "Cart": "कार्ट", "Shop": "शॉप", "Partners": "पार्टनर्स", "Company": "कंपनी", "All categories": "सभी श्रेणियाँ", "Brakes": "ब्रेक", "Lamps": "लैंप", "Request a part": "पार्ट रिक्वेस्ट करें", "Garage accounts": "गैराज अकाउंट", "How SparesHub works": "SparesHub कैसे काम करता है", "Fitment guarantee": "फिटमेंट गारंटी", "Support": "सहायता", "The right part.": "सही पार्ट.", "Guaranteed to fit.": "फिटमेंट की गारंटी.", "Multi-vendor marketplace for car spare parts — Maharashtra pilot (Pune & PCMC). English, हिंदी and मराठी supported.": "कार स्पेयर पार्ट्स के लिए मल्टी-वेंडर मार्केटप्लेस — महाराष्ट्र पायलट (पुणे और PCMC)। अंग्रेज़ी, हिंदी और मराठी उपलब्ध।", "© 2026 SparesHub — prototype for the Automotive Marketplace discovery project. Sample data; not a live store.": "© 2026 SparesHub — Automotive Marketplace डिस्कवरी प्रोजेक्ट के लिए प्रोटोटाइप। नमूना डेटा; लाइव स्टोर नहीं।", "Day-one catalogue: fast-moving service parts. Engines, gearboxes and bulky parts join after freight and inspection processes are proven.": "पहले दिन की कैटलॉग: फास्ट-मूविंग सर्विस पार्ट्स। इंजन, गियरबॉक्स और भारी पार्ट्स फ्रेट और इंस्पेक्शन प्रक्रियाएँ सिद्ध होने के बाद जुड़ेंगे।", "Ranked by fitment verification, landed price, delivery and seller performance.": "फिटमेंट सत्यापन, लैंडेड कीमत, डिलीवरी और विक्रेता परफ़ॉर्मेंस के आधार पर रैंकिंग।", "Save your car in My Garage": "अपनी गाड़ी My Garage में सेव करें", "Year, fuel and variant matter — a Swift VXi petrol filter is not a Swift DDiS filter. Fitment is checked against your exact variant.": "साल, फ़्यूल और वेरिएंट मायने रखते हैं — Swift VXi पेट्रोल का फ़िल्टर Swift DDiS का फ़िल्टर नहीं होता। फिटमेंट आपके सटीक वेरिएंट से जाँचा जाता है।", "Compare verified seller offers": "सत्यापित विक्रेता ऑफ़र्स की तुलना करें", "Every listing shows total landed price, delivery estimate and seller rating. Sponsored offers are always labelled — money never changes fitment ranking.": "हर लिस्टिंग में कुल लैंडेड कीमत, डिलीवरी अनुमान और विक्रेता रेटिंग दिखती है। स्पॉन्सर्ड ऑफ़र हमेशा लेबल की जाती हैं — पैसा फिटमेंट रैंकिंग नहीं बदल सकता।", "Track doorstep delivery": "डोरस्टेप डिलीवरी ट्रैक करें", "Per-seller packages, live status timeline and SMS / WhatsApp updates. Wrong-fit part because of our data? Free pickup and full refund.": "प्रति-विक्रेता पैकेज, लाइव स्टेटस टाइमलाइन और SMS / WhatsApp अपडेट। हमारे डेटा से गलत पार्ट? फ्री पिकअप और पूरा रिफंड।", "Wrong part due to our fitment data — free return pickup, full refund, marketplace-coordinated.": "हमारे फिटमेंट डेटा से गलत पार्ट — फ्री रिटर्न पिकअप, पूरा रिफंड, मार्केटप्लेस-समन्वित।", "Verified sellers only": "केवल सत्यापित विक्रेता", "PAN, GST and address verified before the first listing. Bank details re-verified for payouts.": "पहली लिस्टिंग से पहले PAN, GST और पता सत्यापित। पेआउट के लिए बैंक विवरण दोबारा सत्यापित।", "GST invoice, always": "GST इनवॉइस, हमेशा", "HSN-wise GST invoice on every order. Garage accounts get input-credit-ready B2B billing.": "हर ऑर्डर पर HSN-वार GST इनवॉइस। गैराज अकाउंट को इनपुट-क्रेडिट-रेडी B2B बिलिंग।", "Run a garage or workshop?": "गैराज या वर्कशॉप चलाते हैं?", "Wholesale slabs, multi-buyer accounts, RFQ sourcing for hard-to-find parts — with GST invoicing.": "थोक स्लैब, मल्टी-बायर अकाउंट, मुश्किल पार्ट्स के लिए RFQ सोर्सिंग — GST इनवॉइस के साथ।", "Explore Garage account": "गैराज अकाउंट देखें", "Sell on SparesHub": "SparesHub पर बेचें", "Reach 100+ registered workshops in the Pune pilot. KYC onboarding, daily stock sync, T+3 settlements.": "पुणे पायलट में 100+ रजिस्टर्ड वर्कशॉप तक पहुँचें। KYC ऑनबोर्डिंग, रोज़ का स्टॉक सिंक, T+3 सेटलमेंट।", "Open seller portal": "सेलर पोर्टल खोलें", "Select your car:": "अपनी गाड़ी चुनें:", "+ Add vehicle": "+ गाड़ी जोड़ें", "Showing parts that fit your": "ये पार्ट्स आपकी", ". Universal-fit parts are included with clear labels.": "के लिए फिट हैं। यूनिवर्सल-फिट पार्ट्स साफ़ लेबल के साथ शामिल हैं।", "Clear fitment filter": "फिटमेंट फ़िल्टर हटाएँ", "Brake System": "ब्रेक सिस्टम", "Clutch": "क्लच", "Belts & Hoses": "बेल्ट और होज़", "Sensors": "सेंसर", "Electrical": "इलेक्ट्रिकल", "Mirrors": "मिरर", "Suspension": "सस्पेंशन", "Body & Exterior": "बॉडी और एक्सटीरियर", "Oil, air, cabin, fuel · 412 SKUs": "तेल, हवा, केबिन, ईंधन · 412 SKU", "Pads, discs, calipers · 356 SKUs": "पैड, डिस्क, कैलिपर · 356 SKU", "Plates, bearings, flywheels · 148 SKUs": "प्लेट, बेयरिंग, फ्लाईव्हील · 148 SKU", "Timing, serpentine, coolant · 203 SKUs": "टाइमिंग, सर्पेन्टाइन, कूलेंट · 203 SKU", "O2, crank, ABS, MAF · 187 SKUs": "O2, क्रैंक, ABS, MAF · 187 SKU", "Batteries, alternators, starters · 164 SKUs": "बैटरी, अल्टरनेटर, स्टार्टर · 164 SKU", "Headlamps, tail lamps, fog · 142 SKUs": "हेडलैंप, टेल लैंप, फ़ॉग · 142 SKU", "ORVM, IRVM, glass · 96 SKUs": "ORVM, IRVM, ग्लास · 96 SKU", "Shocks, arms, bearings · 224 SKUs": "शॉक, आर्म, बेयरिंग · 224 SKU", "Bumpers, trims, mats · 118 SKUs": "बम्पर, ट्रिम, मैट · 118 SKU", "All conditions": "सभी कंडीशन", "Brand": "ब्रांड", "Condition": "कंडीशन", "Condition options": "कंडीशन विकल्प", "Price: low to high": "कीमत: कम से ज़्यादा", "Price: high to low": "कीमत: ज़्यादा से कम", "Sort: Popularity": "क्रम: लोकप्रियता", "Sort: Relevance": "क्रम: प्रासंगिकता", "Universal fit": "यूनिवर्सल फिट", "Fitment-verified listing": "फिटमेंट-सत्यापित लिस्टिंग", "Certified refurbished": "सर्टिफ़ाइड रिफर्बिश्ड", "Genuine OEM": "जेन्युइन OEM", "OES aftermarket": "OES आफ्टरमार्केट", "In stock": "स्टॉक में", "Out of stock": "स्टॉक में नहीं", "Sponsored": "स्पॉन्सर्ड", "Landed:": "कुल (डिलीवरी सहित):", "(incl. est. freight)": "(अनुमानित फ्रेट सहित)", "Add to cart": "कार्ट में डालें", "Best offer": "सर्वोत्तम ऑफ़र", "Specifications": "विनिर्देश", "Compatible vehicles": "संगत वाहन", "Buy Box ranking:": "Buy Box रैंकिंग:", "Buy Box tips:": "Buy Box टिप्स:", "Refurbished pilot:": "रिफर्बिश्ड पायलट:", "Warranty": "वारंटी", "Weight": "वज़न", "HSN code": "HSN कोड", "OEM / part number": "OEM / पार्ट नंबर", "Returns, warranty & install notes": "रिटर्न, वारंटी और इंस्टॉल नोट्स", "• Warranty starts on confirmed delivery date (carrier proof of delivery).": "• वारंटी की शुरुआत पुष्ट डिलीवरी तिथि से होती है (कैरियर का डिलीवरी प्रूफ)।", "• Uninstalled parts in original packaging: 7-day return. Electrical items must be unopened / uncoded.": "• अनइंस्टॉल्ड पार्ट्स मूल पैकेजिंग में: 7 दिन का रिटर्न। इलेक्ट्रिकल आइटम अनऑपन्ड / अनकोडेड होने चाहिए।", "— verified for this variant": "— इस वेरिएंट के लिए सत्यापित", "Add your vehicle to check fitment": "फिटमेंट जाँचने के लिए अपनी गाड़ी जोड़ें", "Can't find your variant? Request it": "अपना वेरिएंट नहीं मिला? रिक्वेस्ट करें", "ships separately": "अलग से शिप होता है", "lowest of 3 offers": "3 ऑफ़रों में सबसे कम", "Cart is empty": "कार्ट खाली है", "Your cart is empty": "आपकी कार्ट खाली है", "Keep shopping": "खरीदारी जारी रखें", "Quantity": "मात्रा", "Remove": "हटाएँ", "Order summary": "ऑर्डर सारांश", "Subtotal": "उप-योग", "Freight (est.)": "फ्रेट (अनुमानित)", "Total": "कुल", "Proceed to checkout": "चेकआउट करें", "Keep shopping — save your car in My Garage for exact fitment.": "खरीदारी जारी रखें — सटीक फिटमेंट के लिए अपनी गाड़ी My Garage में सेव करें।", "Contact": "संपर्क", "Delivery": "डिलीवरी", "Payment": "पेमेंट", "Review": "समीक्षा", "Contact — guest checkout": "संपर्क — गेस्ट चेकआउट", "No account needed. We verify your mobile with an OTP — order updates arrive on SMS / WhatsApp.": "कोई अकाउंट ज़रूरी नहीं। हम OTP से आपका मोबाइल सत्यापित करते हैं — ऑर्डर अपडेट SMS / WhatsApp पर मिलते हैं।", "Mobile number *": "मोबाइल नंबर *", "Get OTP": "OTP पाएँ", "Verify": "सत्यापित करें", "Autofill demo OTP": "डेमो OTP ऑटो-फिल करें", "Demo tip: any number works — the demo OTP is 4 8 2 1.": "डेमो टिप: कोई भी नंबर चलेगा — डेमो OTP है 4 8 2 1।", "Mobile verified — continuing as guest.": "मोबाइल सत्यापित — गेस्ट के रूप में जारी।", "Delivery address": "डिलीवरी पता", "Full name *": "पूरा नाम *", "Address line *": "पता पंक्ति *", "PIN code *": "पिन कोड *", "City": "शहर", "10-digit mobile": "10 अंकों का मोबाइल", "Delivery to Pune & PCMC pincodes: 1–3 days from local sellers. Heavy parts (engines, gearboxes) ship via surface cargo with manual freight quote.": "पुणे और PCMC पिनकोड पर डिलीवरी: लोकल विक्रेताओं से 1–3 दिन। भारी पार्ट्स (इंजन, गियरबॉक्स) सरफेस कार्गो से — मैन्युअल फ्रेट कोट के साथ।", "Payment method": "पेमेंट मेथड", "GPay, PhonePe, Paytm — instant confirmation": "GPay, PhonePe, Paytm — तुरंत पुष्टि", "Credit / Debit card": "क्रेडिट / डेबिट कार्ड", "Net banking": "नेट बैंकिंग", "All major Indian banks": "सभी प्रमुख भारतीय बैंक", "Cash on delivery": "कैश ऑन डिलीवरी", "Post-pilot": "पायलट के बाद", "Review & place order": "समीक्षा करें और ऑर्डर करें", "Review order": "ऑर्डर की समीक्षा करें", "Continue": "जारी रखें", "Back": "पीछे", "Order with GST invoice, fitment double-checked before dispatch": "GST इनवॉइस के साथ ऑर्डर — डिस्पैच से पहले फिटमेंट की दोबारा जाँच", "What happens next": "आगे क्या होगा", "Track order": "ऑर्डर ट्रैक करें", "Order not found": "ऑर्डर नहीं मिला", "All orders": "सभी ऑर्डर", "Your orders": "आपके ऑर्डर", "Delivered": "डिलीवर हो गया", "Out for delivery": "डिलीवरी के लिए निकला", "On hold — open warranty claim": "होल्ड पर — वारंटी क्लेम खुला है", "Simulate next status": "अगला स्टेटस सिम्युलेट करें", "Add a vehicle": "गाड़ी जोड़ें", "Make & model": "मेक और मॉडल", "Make *": "मेक *", "Model *": "मॉडेल *", "Year *": "साल *", "Fuel": "फ़्यूल", "Variant": "वेरिएंट", "Plate": "नंबर प्लेट", "e.g. Maruti Suzuki": "जैसे Maruti Suzuki", "e.g. Swift": "जैसे Swift", "Save": "सेव करें", "Cancel": "रद्द करें", "Set active": "सक्रिय करें", "Active": "सक्रिय", "Request a hard-to-find part": "मुश्किल से मिलने वाला पार्ट माँगें", "Part name / number": "पार्ट नाम / नंबर", "e.g. AC compressor 8000-XXXX": "जैसे AC कंप्रेसर 8000-XXXX", "Other / not listed — I'll describe it": "दूसरा / लिस्टेड नहीं — मैं बताऊँगा", "Details *": "विवरण *", "Symptoms, photos you have, new or refurbished acceptable, urgency…": "लक्षण, जो फ़ोटो हैं, नया या रिफर्बिश्ड चलेगा, तात्कालिकता…", "Photos (optional)": "फ़ोटो (वैकल्पिक)", "Upload photos": "फ़ोटो अपलोड करें", "Send request to sourcing team": "सोर्सिंग टीम को रिक्वेस्ट भेजें", "Request routed": "रिक्वेस्ट भेज दी गई", "Sourcing team + approved sellers for your vehicle's brand": "सोर्सिंग टीम + आपकी गाड़ी के ब्रांड के अप्रूव्ड विक्रेता", "Quotes within 1 business day": "1 कार्यदिवस में कोट", "You accept a quote": "आप कोट स्वीकार करते हैं", "Old part photo + VIN plate helps us match exactly": "पुराने पार्ट का फ़ोटो + VIN प्लेट — सटीक मैच में मदद करता है", "Today's orders": "आज के ऑर्डर", "GMV this month": "इस महीने GMV", "Acceptance rate": "स्वीकृति दर", "SLA: 4 business hrs": "SLA: 4 कार्य घंटे", "Avg. dispatch time": "औसत डिस्पैच समय", "Target ≤ 2 days": "लक्ष्य ≤ 2 दिन", "Orders waiting acceptance": "स्वीकृति की प्रतीक्षा में ऑर्डर", "Accept": "स्वीकारें", "Reject": "अस्वीकारें", "Buy Box win rate": "Buy Box जीत दर", "Listings & stock": "लिस्टिंग और स्टॉक", "Listing": "लिस्टिंग", "Price": "कीमत", "Stock": "स्टॉक", "Last sync": "आख़िरी सिंक", "Stock synced from seller CSV / API": "सेलर CSV / API से स्टॉक सिंक", "Next payout": "अगला पेआउट", "Settlement cycle": "सेटलमेंट साइकल", "T+3 after delivery": "डिलीवरी के बाद T+3", "View settlement statement": "सेटलमेंट स्टेटमेंट देखें", "Top seller — pilot cohort": "टॉप सेलर — पायलट कोहोर्ट", "Performance": "परफ़ॉर्मेंस", "SLA compliance": "SLA अनुपालन", "On-time dispatch": "समय पर डिस्पैच", "Staff accounts:": "स्टाफ़ अकाउंट:", "add inventory and dispatch staff with role-based permissions (owner approval required).": "रोल-आधारित अनुमतियों के साथ इन्वेंटरी और डिस्पैच स्टाफ़ जोड़ें (ओनर अप्रूवल ज़रूरी)।", "GST TCS 0.5% shown anywhere in console is": "कंसोल में कहीं भी दिखाया गया GST TCS 0.5%", "indicative only": "केवल संकेतात्मक है", "— final rate pending tax adviser sign-off before go-live.": "— अंतिम दर गो-लाइव से पहले टैक्स सलाहकार की स्वीकृति के बाद तय होगी।", "Daily ops snapshot": "रोज़ का ऑप्स स्नैपशॉट", "Maharashtra pilot · Pune & PCMC · ops snapshot": "महाराष्ट्र पायलट · पुणे और PCMC · ऑप्स स्नैपशॉट", "Seller KYC approvals": "सेलर KYC अप्रूवल", "Fitment corrections": "फिटमेंट सुधार", "Zero-result searches": "ज़ीरो-रिज़ल्ट सर्च", "Approve": "अप्रूव करें", "Approve correction": "सुधार अप्रूव करें", "Review mapping": "मैपिंग रिव्यू करें", "Escalate": "एस्केलेट करें", "Catalogue gaps": "कैटलॉग गैप", "Gap flagged to catalogue team": "कैटलॉग टीम को गैप फ़्लैग किया गया", "Active sellers": "सक्रिय विक्रेता", "New seller": "नया सेलर", "Growth": "ग्रोथ", "Today": "आज", "Zero-result events (30d)": "ज़ीरो-रिज़ल्ट इवेंट (30 दिन)", "Metric": "मेट्रिक", "Metrics": "मेट्रिक्स", "Orders today": "आज के ऑर्डर", "Payment failures": "पेमेंट फेलियर", "Dispatch delays": "डिस्पैच में देरी", "Returns raised": "रिटर्न किए गए", "Support backlog": "सपोर्ट बैकलॉग", "Cancellations": "रद्दीकरण", "Safety-critical fitment changes block checkout until verified.": "सेफ्टी-क्रिटिकल फिटमेंट बदलाव सत्यापन होने तक चेकआउट ब्लॉक रहते हैं।", "Compliance notes:": "कंप्लायंस नोट्स:", "Engineering review": "इंजीनियरिंग रिव्यू", "Role: super admin": "रोल: सुपर एडमिन", "Won": "जीता", "Action": "एक्शन", "Category": "श्रेणी", "— reviewed against OEM catalogue data.": "— OEM कैटलॉग डेटा से जाँचा गया।", "Removed from cart": "कार्ट से हटाया गया", "Demo OTP sent: 4 8 2 1": "डेमो OTP भेजा गया: 4 8 2 1", "Mobile verified": "मोबाइल सत्यापित", "Enter a 10-digit mobile number": "10 अंकों का मोबाइल नंबर डालें", "Demo hint: the OTP is 4821": "डेमो संकेत: OTP 4821 है", "Order accepted — buyer notified, dispatch SLA started": "ऑर्डर स्वीकारा गया — बायर को सूचित किया, डिस्पैच SLA शुरू", "Order rejected — line auto-cancelled, refund initiated": "ऑर्डर अस्वीकारा गया — लाइन ऑटो-कैंसल, रिफंड शुरू", "Vehicle removed from garage": "गैराज से गाड़ी हटाई गई", "Demo action": "डेमो एक्शन", "Demo: settlement statement opens in production build": "डेमो: सेटलमेंट स्टेटमेंट प्रोडक्शन बिल्ड में खुलता है", "Please fill make, model and year": "कृपया मेक, मॉडल और साल भरें", "Please describe the part you need": "कृपया ज़रूरी पार्ट बताएँ", "Order not found!": "ऑर्डर नहीं मिला!", "Browse catalogue": "कैटलॉग देखें", "Check fitment": "फिटमेंट जाँचें", "Catalogue": "कैटलॉग", "Home": "होम", "Years": "साल", "Mobile *": "मोबाइल *", "Vehicle *": "वाहन *", "Petrol": "पेट्रोल", "Invoice": "इनवॉइस", "Live SKUs": "लाइव SKU", "Payouts": "पेआउट", "Search term": "सर्च टर्म", "Seller acceptance (SLA)": "सेलर स्वीकृति (SLA)", "Shop parts": "पार्ट्स खरीदें", "Spares": "स्पेयर्स", "Switch to Garage view": "गैराज व्यू पर स्विच करें", "Garage / workshop account": "गैराज / वर्कशॉप अकाउंट", "Part numbers, condition, price, delivery estimate": "पार्ट नंबर, कंडीशन, कीमत, डिलीवरी अनुमान", "Path to 5,000+": "5,000+ की ओर", "Target 25–40 by day 90": "दिन 90 तक लक्ष्य 25–40", "SLA at risk": "SLA जोखिम में", "Nexon petrol variant range needs split (2019–2020 vs 2021+)": "Nexon पेट्रोल वेरिएंट रेंज को स्प्लिट करना होगा (2019–2020 बनाम 2021+)", "LED headlamp": "LED हेडलैंप", "ORVM mirror": "ORVM मिरर", "Tail lamp": "टेल लैंप", "Brake disc · pads": "ब्रेक डिस्क · पैड", "Oil / air filters": "ऑयल / एयर फ़िल्टर", "Shock absorber": "शॉक अब्ज़ॉर्बर", "Estimated per seller package; free above ₹999 per seller. Final freight shown at checkout.": "प्रति सेलर पैकेज का अनुमान; प्रति सेलर ₹999 से ऊपर फ्री। अंतिम फ्रेट चेकआउट पर दिखता है।", "Fitment data is verified by an automotive engineer against OEM catalogues before listing. Unverified variants are never shown as confirmed.": "फिटमेंट डेटा लिस्टिंग से पहले ऑटोमोटिव इंजीनियर द्वारा OEM कैटलॉग से सत्यापित किया जाता है। असत्यापित वेरिएंट कभी कन्फर्म नहीं दिखाए जाते।", "Fitment is checked against your saved vehicle's year, fuel and variant.": "फिटमेंट आपकी सेव की गई गाड़ी के साल, फ़्यूल और वेरिएंट से जाँचा जाता है।", "GMV = value of confirmed merchandise orders before marketplace commission. Excludes taxes, shipping, discounts, cancellations and refunds. One consistent formula across all reports.": "GMV = कमीशन से पहले कन्फर्म मर्चेंडाइज़ ऑर्डर का मूल्य। टैक्स, शिपिंग, डिस्काउंट, रद्दीकरण और रिफंड शामिल नहीं। सभी रिपोर्ट में एक ही फ़ॉर्मूला।", "Landed price = item price + estimated freight, confirmed at checkout. Offers are ranked by verified fitment & stock first, then landed price, delivery estimate and seller performance.": "लैंडेड कीमत = आइटम कीमत + अनुमानित फ्रेट, चेकआउट पर कन्फर्म। रैंकिंग में पहले सत्यापित फिटमेंट और स्टॉक, फिर लैंडेड कीमत, डिलीवरी अनुमान और विक्रेता परफ़ॉर्मेंस।", "Phase-1 launch may restrict checkout to one seller per order; this prototype shows the target split-fulfilment flow.": "फेज़-1 लॉन्च में चेकआउट एक सेलर प्रति ऑर्डर तक सीमित हो सकता है; यह प्रोटोटाइप लक्ष्य स्प्लिट-फुलफिलमेंट फ़्लो दिखाता है।", "Ranking follows the marketplace policy: compatibility and serviceability cannot be bypassed by paid placement.": "रैंकिंग मार्केटप्लेस पॉलिसी का पालन करती है: कंपैटिबिलिटी और सर्विसेबिलिटी को पेड प्लेसमेंट से नहीं बदला जा सकता।", "Sellers propose wholesale slabs; the marketplace approves the displayed structure. Applied automatically in cart for verified garage accounts.": "सेलर थोक स्लैब प्रपोज़ करते हैं; दिखाया गया स्ट्रक्चर मार्केटप्लेस अप्रूव करता है। सत्यापित गैराज अकाउंट के लिए कार्ट में ऑटोमैटिक लागू।", "The draft 0.5% TCS figure from the blueprint is not confirmed. Written GST/tax advice is a go-live dependency.": "ब्लूप्रिंट का 0.5% TCS ड्राफ्ट आंकड़ा कन्फर्म नहीं है। लिखित GST/टैक्स राय गो-लाइव की अट है।", "Universal parts are permitted only where the manufacturer specifies universal fitment, with dimensions and limitations clearly stated.": "यूनिवर्सल पार्ट्स केवल वहीं अनुमत हैं जहाँ निर्माता यूनिवर्सल फिटमेंट बताता है और आयाम-सीमाएँ साफ़ लिखी हों।", "27-point inspection, Grade A/B, serialised tamper-evident seals. Safety-critical parts excluded.": "27-पॉइंट इंस्पेक्शन, ग्रेड A/B, सीरियलाइज़्ड टैम्पर-प्रूफ सील। सेफ्टी-क्रिटिकल पार्ट्स शामिल नहीं।", "Cancellations free until dispatch; after dispatch the published return-to-origin process applies, with freight liability per the order policy.": "डिस्पैच तक रद्दीकरण मुफ़्त; डिस्पैच के बाद प्रकाशित रिटर्न-टू-ऑरिजिन प्रक्रिया लागू, फ्रेट देयता ऑर्डर पॉलिसी अनुसार।", "Coming after the pilot — enabled for eligible sellers, categories and pin codes based on fraud / RTO analysis.": "पायलट के बाद — फ्रॉड / RTO विश्लेषण के आधार पर योग्य सेलर, श्रेणियों और पिनकोड के लिए सक्षम।", "Daily stock sync minimum for standard sellers; high-volume sellers use hourly API sync. Stock is re-checked at checkout to prevent oversells.": "स्टैंडर्ड सेलर के लिए रोज़ स्टॉक सिंक न्यूनतम; हाई-वॉल्यूम सेलर घंटावार API सिंक इस्तेमाल करते हैं। ओवरसेल रोकने के लिए स्टॉक चेकआउट पर दोबारा जाँचा जाता है।", "Fitment-checked shopping for your exact variant. Your active vehicle is used across the catalogue.": "आपके सटीक वेरिएंट के लिए फिटमेंट-जाँच शॉपिंग। पूरे कैटलॉग में आपकी सक्रिय गाड़ी इस्तेमाल होती है।", "For parts not in the catalogue — vintage models, slow-moving variants, bulk garage requirements. Routed to our sourcing team and approved sellers.": "कैटलॉग में न होने वाले पार्ट्स के लिए — विंटेज मॉडल, स्लो-मूविंग वेरिएंट, गैराज की थोक ज़रूरतें। हमारी सोर्सिंग टीम और अप्रूव्ड सेलर के पास रूट किए जाते हैं।", "GST included. Invoice with HSN codes is issued by each seller; the marketplace issues its own service invoice.": "GST शामिल। HSN कोड वाला इनवॉइस हर सेलर जारी करता है; मार्केटप्लेस अपना सर्विस इनवॉइस जारी करता है।", "Payment is captured only after sellers confirm stock. Sellers must accept within 4 business hours or the line auto-cancels with a full refund.": "पेमेंट सेलर के स्टॉक कन्फर्म करने के बाद ही कैप्चर होता है। सेलर को 4 कार्य घंटों में स्वीकार करना होगा, वरना लाइन ऑटो-कैंसल होकर पूरा रिफंड।", "Safety-critical parts (airbag modules, brake master cylinders and other prohibited categories) are not sourced as used / refurbished, per the prohibited-parts list.": "सेफ्टी-क्रिटिकल पार्ट्स (एयरबैग मॉड्यूल, ब्रेक मास्टर सिलेंडर और अन्य प्रतिबंधित श्रेणियाँ) प्रतिबंधित-पार्ट्स सूची अनुसार यूज़्ड / रिफर्बिशड रूप में सोर्स नहीं किए जाते।", "Salvage/recycler approvals escalate to compliance; gateway KYC is a separate payment-provider process.": "सैल्वेज/रीसायकलर अप्रूवल कंप्लायंस को एस्केलेट होते हैं; गेटवे KYC एक अलग पेमेंट-प्रोवाइडर प्रक्रिया है।", "Sellers have 4 business hours to accept. You'll get SMS / WhatsApp updates at every step.": "सेलर के पास स्वीकार के लिए 4 कार्य घंटे हैं। हर स्टेप पर SMS / WhatsApp अपडेट मिलेंगे।", "Wholesale slabs, GST invoicing, branch & buyer management, and RFQ sourcing — separate from your personal garage.": "थोक स्लैब, GST इनवॉइस, ब्रांच और बायर मैनेजमेंट, और RFQ सोर्सिंग — आपके पर्सनल गैराज से अलग।", "accept or reject within 4 business hours on working days, or by next business morning for after-hours orders. Auto-cancel + refund on expiry.": "कार्यदिवसों में 4 कार्य घंटों में स्वीकार या अस्वीकार, ऑफ-हाउर ऑर्डर के लिए अगली कार्य सुबह तक। समय समाप्ति पर ऑटो-कैंसल + रिफंड।", "apply for the certified-refurbished programme (27-point inspection, Grade A/B) — opens for alternators and starters.": "सर्टिफ़ाइड-रिफर्बिश्ड प्रोग्राम के लिए अप्लाई करें (27-पॉइंट इंस्पेक्शन, ग्रेड A/B) — अल्टरनेटर और स्टार्टर से शुरू।", "from local sellers. Heavy parts (engines, gearboxes) ship via surface cargo with manual freight quote.": "लोकल विक्रेताओं से। भारी पार्ट्स (इंजन, गियरबॉक्स) सरफेस कार्गो से — मैन्युअल फ्रेट कोट के साथ।", "Delivery to Pune & PCMC pincodes:": "पुणे और PCMC पिनकोड पर डिलीवरी:", "pending tax-adviser sign-off. Prohibited-parts list enforced on all refurbished listings: airbag modules, seat-belt pretensioners, used brake hydraulics. High-value refunds, bank changes and seller reinstatements require dual approval.": "टैक्स सलाहकार की स्वीकृति बाकी। सभी रिफर्बिश्ड लिस्टिंग पर प्रतिबंधित-पार्ट्स सूची लागू: एयरबैग मॉड्यूल, सीट-बेल्ट प्रीटेंशनर, यूज़्ड ब्रेक हाइड्रॉलिक्स। हाई-वैल्यू रिफंड, बैंक बदलाव और सेलर रीइंस्टेटमेंट पर डुअल अप्रूवल ज़रूरी।", "verified fitment & stock first, then landed price, delivery estimate, seller performance. Sponsored offers are labelled and never outrank organic eligibility.": "पहले सत्यापित फिटमेंट और स्टॉक, फिर लैंडेड कीमत, डिलीवरी अनुमान, विक्रेता परफ़ॉर्मेंस। स्पॉन्सर्ड ऑफ़र लेबल के साथ दिखती हैं और ऑर्गेनिक पात्रता से कभी ऊपर नहीं आतीं।", "verify fitment for 12 more SKUs to raise eligibility; keep stock > 5 units on fast movers.": "पात्रता बढ़ाने के लिए 12 और SKU का फिटमेंट वेरिफाई करें; फास्ट-मूवर पर स्टॉक > 5 यूनिट रखें।", "• Fitment error on our side — free reverse pickup and full refund. Wrong vehicle details shared by buyer — published policy applies.": "• हमारी ओर से फिटमेंट की गलती — फ्री रिवर्स पिकअप और पूरा रिफंड। बायर द्वारा गलत वाहन विवरण देने पर — प्रकाशित पॉलिसी लागू।"}, rx: [[/^Fits my (.+)$/g, "मेरी $1 पर फिट"], [/^Fits your (.+)$/g, "आपकी $1 पर फिट"], [/^Not listed for your (.+)$/g, "आपकी $1 के लिए लिस्टेड नहीं"], [/^Fits (.+)$/g, "$1 पर फिट"], [/^(\d+) parts$/g, "$1 पार्ट्स"], [/^(\d+) in stock$/g, "$1 स्टॉक में"], [/^(\d+) units$/g, "$1 यूनिट"], [/^(\d+) verified purchases$/g, "$1 सत्यापित खरीद"], [/^(\d+) verified sellers?$/g, "$1 सत्यापित विक्रेता"], [/^([\d.]+) rated$/g, "$1 रेटेड"], [/^(\d+)% off$/g, "$1% छूट"], [/^(\d+)% OFF$/g, "$1% छूट"], [/^(\d+) seller packages? · (.+)$/g, "$1 विक्रेता पैकेज · $2"], [/^\+ (\d+) more items?$/g, "+ $1 और आइटम"], [/^Accept within (.+)$/g, "$1 के भीतर स्वीकारें"], [/^Place order · (.+)$/g, "ऑर्डर करें · $1"], [/^Qty (\d+) · (.+)$/g, "मात्रा $1 · $2"], [/^(\d+) min ago$/g, "$1 मिनट पहले"], [/^(\d+) hr ago$/g, "$1 घंटे पहले"], [/^In (\d+) days? · (.+)$/g, "$2 · $1 दिन में"], [/^Tomorrow · (.+)$/g, "कल · $1"], [/^(.*) · Guest$/g, "$1 · अतिथी"], [/^(\d+) years \/ ([\d,]+) km$/g, "$1 साल / $2 किमी"], [/^(\d+) years \/ ([\d,]+) km warranty$/g, "$1 साल / $2 किमी वारंटी"], [/^(\d+) months$/g, "$1 महीने"], [/^(\d+) months warranty$/g, "$1 महीने वारंटी"], [/^(\d+) pending$/g, "$1 लंबित"], [/^Added: (.+)$/g, "कार्ट में जोड़ा गया: $1"], [/^Order placed — (.+)$/g, "ऑर्डर हो गया — $1"], [/^Active vehicle: (.+)$/g, "सक्रिय वाहन: $1"], [/^(.+?) (\d{4}) (added|set active)$/g, "$1 $2 जोड़ी गई"], [/^Results for “(.+)”$/g, "“$1” के लिए नतीजे"], [/^(.+?) · Anchor seller · GST verified · since (\d{4})$/g, "$1 · एंकर सेलर · GST सत्यापित · $2 से"], [/^Distributor · /g, "वितरक · "], [/^Refurbisher · /g, "रिफर्बिशर · "], [/^Recycler · /g, "रीसायकलर · "], [/^Guest · /g, "अतिथी · "], [/^(\d{4}) · Petrol · /g, "$1 · पेट्रोल · "], [/^(.+?) \(indicative\)$/g, "$1 (संकेतात्मक)"], [/^(.+?) \(1 line only\)$/g, "$1 (केवल 1 लाइन)"], [/^Compatibility for (.+) disputed by (\d+) garages$/g, "$1 के लिए कंपैटिबिलिटी पर $2 गैराजों का विवाद"]] },
  mr: { exact: {"GST verified": "GST सत्यापित", "Demo prototype — sample data only, no real transactions": "डेमो प्रोटोटाइप — फक्त नमुना डेटा, खरे व्यवहार नाहीत", "Deliver here": "येथे डिलिव्हर करा", "Search": "शोधा", "Search parts": "पार्ट्स शोधा", "Search parts, brands or OEM numbers…": "पार्ट्स, ब्रँड किंवा OEM क्रमांक शोधा…", "Buyer view": "खरेददार दृश्य", "Garage view": "गॅरेज दृश्य", "Seller portal": "विक्रेता पोर्टल", "Admin console": "अ‍ॅडमिन कन्सोल", "Buyer": "खरेददार", "Garage / B2B": "गॅरेज / B2B", "Browse & buy as a car owner": "कार मालक म्हणून पाहा आणि खरेदी करा", "Wholesale slabs & GST invoicing": "घाऊक स्लॅब आणि GST इनव्हॉइस", "Orders, listings & payouts": "ऑर्डर, लिस्टिंग आणि पेआउट", "Approvals, GMV & reports": "मान्यता, GMV आणि अहवाल", "Skip to content": "मजकुराकडे जा", "SparesHub home": "SparesHub मुख्यपृष्ठ", "Language": "भाषा", "Primary": "प्राथमिक", "Maharashtra pilot — Pune & PCMC": "महाराष्ट्र पायलट — पुणे आणि PCMC", "Blueprint of a car showing part locations": "भागांची स्थाने दाखवणारा कार ब्लूप्रिंट", "Dismiss": "बंद करा", "Filters": "फिल्टर", "Sort": "क्रम", "More information": "अधिक माहिती", "Scroll left": "डावीकडे स्क्रोल करा", "Scroll right": "उजवीकडे स्क्रोल करा", "My Garage": "माझे गॅरेज", "Orders": "ऑर्डर्स", "Cart": "कार्ट", "Shop": "खरेदी", "Partners": "भागीदार", "Company": "कंपनी", "All categories": "सर्व श्रेण्या", "Brakes": "ब्रेक", "Lamps": "दिवे", "Request a part": "भागाची विनंती करा", "Garage accounts": "गॅरेज खाती", "How SparesHub works": "SparesHub कसे चालते", "Fitment guarantee": "फिटमेंट हमी", "Support": "मदत", "The right part.": "योग्य भाग.", "Guaranteed to fit.": "फिटमेंटची हमी.", "Multi-vendor marketplace for car spare parts — Maharashtra pilot (Pune & PCMC). English, हिंदी and मराठी supported.": "कार स्पेअर्ससाठी बहु-विक्रेता बाजारपेठ — महाराष्ट्र पायलट (पुणे आणि PCMC). इंग्रजी, हिंदी आणि मराठी उपलब्ध.", "© 2026 SparesHub — prototype for the Automotive Marketplace discovery project. Sample data; not a live store.": "© 2026 SparesHub — Automotive Marketplace डिस्कव्हरी प्रोजेक्टसाठी प्रोटोटाइप. नमुना डेटा; लाइव्ह स्टोर नाही.", "Day-one catalogue: fast-moving service parts. Engines, gearboxes and bulky parts join after freight and inspection processes are proven.": "पहिल्या दिवसाची कॅटलॉग: वेगाने खपणारे सर्व्हिस भाग. इंजिन, गिअरबॉक्स आणि जड भाग वाहतूक व तपासणी प्रक्रिया पक्की झाल्यावर जोडले जातील.", "Ranked by fitment verification, landed price, delivery and seller performance.": "फिटमेंट सत्यापन, लँडेड किंमत, डिलिव्हरी आणि विक्रेता कामगिरीनुसार क्रमवार.", "Save your car in My Garage": "तुमचे वाहन My Garage मध्ये सेव्ह करा", "Year, fuel and variant matter — a Swift VXi petrol filter is not a Swift DDiS filter. Fitment is checked against your exact variant.": "वर्ष, इंधन आणि व्हेरियंट महत्त्वाचे आहेत — Swift VXi पेट्रोलचा फिल्टर Swift DDiS चा फिल्टर नसतो. फिटमेंट तुमच्या अचूक व्हेरियंटशी तपासले जाते.", "Compare verified seller offers": "सत्यापित विक्रेत्यांच्या ऑफर तुलना करा", "Every listing shows total landed price, delivery estimate and seller rating. Sponsored offers are always labelled — money never changes fitment ranking.": "प्रत्येक लिस्टिंगमध्ये एकूण लँडेड किंमत, डिलिव्हरी अंदाज आणि विक्रेता रेटिंग दिसते. प्रायोजित ऑफरना नेहमी लेबल असते — पैसा फिटमेंट क्रम बदलू शकत नाही.", "Track doorstep delivery": "दारात डिलिव्हरी ट्रॅक करा", "Per-seller packages, live status timeline and SMS / WhatsApp updates. Wrong-fit part because of our data? Free pickup and full refund.": "प्रति-विक्रेता पॅकेज, थेट स्थिती टाइमलाइन आणि SMS / WhatsApp अपडेट्स. आमच्या डेटामुळे चुकीचा भाग? मोफत पिकअप आणि पूर्ण परतावा.", "Wrong part due to our fitment data — free return pickup, full refund, marketplace-coordinated.": "आमच्या फिटमेंट डेटामुळे चुकीचा भाग — मोफत रिटर्न पिकअप, पूर्ण परतावा, बाजारपेठ-समन्वित.", "Verified sellers only": "फक्त सत्यापित विक्रेते", "PAN, GST and address verified before the first listing. Bank details re-verified for payouts.": "पहिल्या लिस्टिंगपूर्वी PAN, GST आणि पत्ता सत्यापित. पेआउटसाठी बँक तपशील पुन्हा तपासले जातात.", "GST invoice, always": "GST इनव्हॉइस, नेहमी", "HSN-wise GST invoice on every order. Garage accounts get input-credit-ready B2B billing.": "प्रत्येक ऑर्डरवर HSN-निहाय GST इनव्हॉइस. गॅरेज खात्यांना इनपुट-क्रेडिट-सज्ज B2B बिलिंग.", "Run a garage or workshop?": "गॅरेज किंवा वर्कशॉप चालवता का?", "Wholesale slabs, multi-buyer accounts, RFQ sourcing for hard-to-find parts — with GST invoicing.": "घाऊक स्लॅब, मल्टी-बायर खाती, मिळण्यास कठीण भागांसाठी RFQ सोर्सिंग — GST इनव्हॉइससह.", "Explore Garage account": "गॅरेज खाते पहा", "Sell on SparesHub": "SparesHub वर विका", "Reach 100+ registered workshops in the Pune pilot. KYC onboarding, daily stock sync, T+3 settlements.": "पुणे पायलटमधील 100+ नोंदणीकृत वर्कशॉपपर्यंत पोहोचा. KYC ऑनबोर्डिंग, रोजचा स्टॉक सिंक, T+3 सेटलमेंट.", "Open seller portal": "विक्रेता पोर्टल उघडा", "Select your car:": "तुमचे वाहन निवडा:", "+ Add vehicle": "+ वाहन जोडा", "Showing parts that fit your": "हे भाग तुमच्या", ". Universal-fit parts are included with clear labels.": "साठी जुळतात. युनिव्हर्सल-फिट भागांना स्पष्ट लेबलसह समावेश केला आहे.", "Clear fitment filter": "फिटमेंट फिल्टर काढा", "Brake System": "ब्रेक प्रणाली", "Clutch": "क्लच", "Belts & Hoses": "बेल्ट व होस", "Sensors": "सेन्सर", "Electrical": "इलेक्ट्रिकल", "Mirrors": "आरसे", "Suspension": "सस्पेन्शन", "Body & Exterior": "बॉडी व बाह्य भाग", "Oil, air, cabin, fuel · 412 SKUs": "तेल, हवा, केबिन, इंधन · 412 SKU", "Pads, discs, calipers · 356 SKUs": "पॅड, डिस्क, कॅलिपर · 356 SKU", "Plates, bearings, flywheels · 148 SKUs": "प्लेट, बेअरिंग, फ्लायव्हील · 148 SKU", "Timing, serpentine, coolant · 203 SKUs": "टाइमिंग, सर्पेन्टाइन, कूलंट · 203 SKU", "O2, crank, ABS, MAF · 187 SKUs": "O2, क्रँक, ABS, MAF · 187 SKU", "Batteries, alternators, starters · 164 SKUs": "बॅटरी, अल्टरनेटर, स्टार्टर · 164 SKU", "Headlamps, tail lamps, fog · 142 SKUs": "हेडलँम्प, टेललँम्प, फॉग · 142 SKU", "ORVM, IRVM, glass · 96 SKUs": "ORVM, IRVM, काच · 96 SKU", "Shocks, arms, bearings · 224 SKUs": "शॉक, आर्म्स, बेअरिंग · 224 SKU", "Bumpers, trims, mats · 118 SKUs": "बम्पर, ट्रिम, मॅट · 118 SKU", "All conditions": "सर्व अवस्था", "Brand": "ब्रँड", "Condition": "अवस्था", "Condition options": "अवस्था पर्याय", "Price: low to high": "किंमत: कमी ते जास्त", "Price: high to low": "किंमत: जास्त ते कमी", "Sort: Popularity": "क्रम: लोकप्रियता", "Sort: Relevance": "क्रम: संगतता", "Universal fit": "युनिव्हर्सल फिट", "Fitment-verified listing": "फिटमेंट-सत्यापित लिस्टिंग", "Certified refurbished": "प्रमाणित रिफर्बिश्ड", "Genuine OEM": "खरा OEM", "OES aftermarket": "OES आफ्टरमार्केट", "In stock": "स्टॉकमध्ये", "Out of stock": "स्टॉकमध्ये नाही", "Sponsored": "प्रायोजित", "Landed:": "एकूण (डिलिव्हरीसह):", "(incl. est. freight)": "(अंदाजे वाहतूकसह)", "Add to cart": "कार्टमध्ये टाका", "Best offer": "सर्वोत्तम ऑफर", "Specifications": "वैशिष्ट्ये", "Compatible vehicles": "जुळणारी वाहने", "Buy Box ranking:": "Buy Box क्रम:", "Buy Box tips:": "Buy Box टिप्स:", "Refurbished pilot:": "रिफर्बिश्ड पायलट:", "Warranty": "वॉरंटी", "Weight": "वजन", "HSN code": "HSN कोड", "OEM / part number": "OEM / भाग क्रमांक", "Returns, warranty & install notes": "रिटर्न, वॉरंटी आणि बसवण्याच्या सूचना", "• Warranty starts on confirmed delivery date (carrier proof of delivery).": "• वॉरंटी निश्चित डिलिव्हरी तारखेपासून सुरू होते (कॅरिअरचा डिलिव्हरी पुरावा).", "• Uninstalled parts in original packaging: 7-day return. Electrical items must be unopened / uncoded.": "• मूळ पॅकेजिंगमधील न बसवलेले भाग: 7 दिवसांचा रिटर्न. इलेक्ट्रिकल वस्तू न उघडलेल्या / न कोड केलेल्या असाव्यात.", "— verified for this variant": "— या व्हेरियंटसाठी सत्यापित", "Add your vehicle to check fitment": "फिटमेंट तपासण्यासाठी तुमचे वाहन जोडा", "Can't find your variant? Request it": "तुमचा व्हेरियंट सापडत नाही? विनंती करा", "ships separately": "स्वतंत्रपणे पाठवले जाते", "lowest of 3 offers": "3 ऑफरमध्ये सर्वात कमी", "Cart is empty": "कार्ट रिकामे आहे", "Your cart is empty": "तुमचे कार्ट रिकामे आहे", "Keep shopping": "खरेदी सुरू ठेवा", "Quantity": "संख्या", "Remove": "काढा", "Order summary": "ऑर्डर सारांश", "Subtotal": "उपएकूण", "Freight (est.)": "वाहतूक (अंदाजे)", "Total": "एकूण", "Proceed to checkout": "चेकआउटकडे जा", "Keep shopping — save your car in My Garage for exact fitment.": "खरेदी सुरू ठेवा — अचूक फिटमेंटसाठी तुमचे वाहन My Garage मध्ये सेव्ह करा.", "Contact": "संपर्क", "Delivery": "डिलिव्हरी", "Payment": "पेमेंट", "Review": "पुनरावलोकन", "Contact — guest checkout": "संपर्क — अतिथी चेकआउट", "No account needed. We verify your mobile with an OTP — order updates arrive on SMS / WhatsApp.": "खात्याची गरज नाही. आम्ही OTP द्वारे तुमचा मोबाईल पडताळतो — ऑर्डर अपडेट्स SMS / WhatsApp वर मिळतात.", "Mobile number *": "मोबाईल क्रमांक *", "Get OTP": "OTP मिळवा", "Verify": "पडताळा", "Autofill demo OTP": "डेमो OTP स्वयं-भरा", "Demo tip: any number works — the demo OTP is 4 8 2 1.": "डेमो टिप: कोणताही क्रमांक चालेल — डेमो OTP 4 8 2 1 आहे.", "Mobile verified — continuing as guest.": "मोबाईल पडताळला — अतिथी म्हणून पुढे.", "Delivery address": "डिलिव्हरी पत्ता", "Full name *": "संपूर्ण नाव *", "Address line *": "पत्त्याची ओळ *", "PIN code *": "पिन कोड *", "City": "शहर", "10-digit mobile": "10 अंकी मोबाईल", "Delivery to Pune & PCMC pincodes: 1–3 days from local sellers. Heavy parts (engines, gearboxes) ship via surface cargo with manual freight quote.": "पुणे आणि PCMC पिनकोडवर डिलिव्हरी: स्थानिक विक्रेत्यांकडून 1–3 दिवस. जड भाग (इंजिन, गिअरबॉक्स) सरफेस कार्गोद्वारे — मॅन्युअल वाहतूक अंदाजासह.", "Payment method": "पेमेंट पद्धत", "GPay, PhonePe, Paytm — instant confirmation": "GPay, PhonePe, Paytm — तत्काळ पुष्टी", "Credit / Debit card": "क्रेडिट / डेबिट कार्ड", "Net banking": "नेट बँकिंग", "All major Indian banks": "सर्व प्रमुख भारतीय बँका", "Cash on delivery": "कॅश ऑन डिलिव्हरी", "Post-pilot": "पायलटनंतर", "Review & place order": "पुनरावलोकन करा आणि ऑर्डर द्या", "Review order": "ऑर्डरचे पुनरावलोकन", "Continue": "पुढे", "Back": "मागे", "Order with GST invoice, fitment double-checked before dispatch": "GST इनव्हॉइससह ऑर्डर — पाठवण्यापूर्वी फिटमेंटची दुहेरी तपासणी", "What happens next": "पुढे काय होईल", "Track order": "ऑर्डर ट्रॅक करा", "Order not found": "ऑर्डर सापडले नाही", "All orders": "सर्व ऑर्डर", "Your orders": "तुमची ऑर्डर", "Delivered": "डिलिव्हर झाले", "Out for delivery": "डिलिव्हरीसाठी निघाले", "On hold — open warranty claim": "होल्डवर — वॉरंटी दावा प्रलंबित", "Simulate next status": "पुढील स्थिती सिम्युलेट करा", "Add a vehicle": "वाहन जोडा", "Make & model": "कंपनी आणि मॉडेल", "Make *": "कंपनी *", "Model *": "मॉडेल *", "Year *": "वर्ष *", "Fuel": "इंधन", "Variant": "व्हेरियंट", "Plate": "नंबर प्लेट", "e.g. Maruti Suzuki": "उदा. Maruti Suzuki", "e.g. Swift": "उदा. Swift", "Save": "सेव्ह करा", "Cancel": "रद्द करा", "Set active": "सक्रिय करा", "Active": "सक्रिय", "Request a hard-to-find part": "मिळण्यास कठीण भाग मागा", "Part name / number": "भागाचे नाव / क्रमांक", "e.g. AC compressor 8000-XXXX": "उदा. AC कंप्रेसर 8000-XXXX", "Other / not listed — I'll describe it": "इतर / नोंदवलेले नाही — मी तपशील देतो", "Details *": "तपशील *", "Symptoms, photos you have, new or refurbished acceptable, urgency…": "लक्षणे, उपलब्ध फोटो, नवीन किंवा रिफर्बिश्ड चालेल, तातडी…", "Photos (optional)": "फोटो (ऐच्छिक)", "Upload photos": "फोटो अपलोड करा", "Send request to sourcing team": "सोर्सिंग टीमकडे विनंती पाठवा", "Request routed": "विनंती पाठवली गेली", "Sourcing team + approved sellers for your vehicle's brand": "सोर्सिंग टीम + तुमच्या वाहनाच्या ब्रँडचे मान्य विक्रेते", "Quotes within 1 business day": "1 कार्यदिवसात कोटेशन", "You accept a quote": "तुम्ही कोट स्वीकारता", "Old part photo + VIN plate helps us match exactly": "जुन्या भागाचा फोटो + VIN प्लेट — अचूक जुळवणीस मदत करते", "Today's orders": "आजचे ऑर्डर", "GMV this month": "या महिन्यातील GMV", "Acceptance rate": "स्वीकृती दर", "SLA: 4 business hrs": "SLA: 4 कार्य तास", "Avg. dispatch time": "सरासरी पाठवण्याचा वेळ", "Target ≤ 2 days": "लक्ष्य ≤ 2 दिवस", "Orders waiting acceptance": "स्वीकृतीची वाट पाहणारे ऑर्डर", "Accept": "स्वीकार करा", "Reject": "नाकारा", "Buy Box win rate": "Buy Box जिंक दर", "Listings & stock": "लिस्टिंग आणि स्टॉक", "Listing": "लिस्टिंग", "Price": "किंमत", "Stock": "स्टॉक", "Last sync": "शेवटचा सिंक", "Stock synced from seller CSV / API": "विक्रेता CSV / API द्वारे स्टॉक सिंक", "Next payout": "पुढील पेआउट", "Settlement cycle": "सेटलमेंट कालावधी", "T+3 after delivery": "डिलिव्हरीनंतर T+3", "View settlement statement": "सेटलमेंट स्टेटमेंट पहा", "Top seller — pilot cohort": "अग्रेसर विक्रेता — पायलट गट", "Performance": "कामगिरी", "SLA compliance": "SLA पालन", "On-time dispatch": "वेळेवर पाठवणूक", "Staff accounts:": "कर्मचारी खाती:", "add inventory and dispatch staff with role-based permissions (owner approval required).": "भूमिकानिहाय परवानग्यांसह इन्व्हेंटरी आणि पाठवणी कर्मचारी जोडा (मालकाची मान्यता आवश्यक).", "GST TCS 0.5% shown anywhere in console is": "कन्सोलमध्ये कुठेही दाखवलेला GST TCS 0.5%", "indicative only": "फक्त संकेतात्मक आहे", "— final rate pending tax adviser sign-off before go-live.": "— अंतिम दर गो-लाइव्हपूर्वी कर सलाहकाराच्या मान्यतेनंतर निश्चित होईल.", "Daily ops snapshot": "रोजचा ऑपरेशन्स स्नॅपशॉट", "Maharashtra pilot · Pune & PCMC · ops snapshot": "महाराष्ट्र पायलट · पुणे आणि PCMC · ऑप्स स्नॅपशॉट", "Seller KYC approvals": "विक्रेता KYC मान्यता", "Fitment corrections": "फिटमेंट दुरुस्त्या", "Zero-result searches": "शून्य-निकाल शोध", "Approve": "मान्य करा", "Approve correction": "दुरुस्ती मान्य करा", "Review mapping": "मॅपिंग तपासा", "Escalate": "वर पाठवा", "Catalogue gaps": "कॅटलॉग तफावत", "Gap flagged to catalogue team": "कॅटलॉग टीमकडे तफावत कळवली", "Active sellers": "सक्रिय विक्रेते", "New seller": "नवीन विक्रेता", "Growth": "वाढ", "Today": "आज", "Zero-result events (30d)": "शून्य-निकाल घटना (30 दिवस)", "Metric": "मेट्रिक", "Metrics": "मेट्रिक्स", "Orders today": "आजचे ऑर्डर", "Payment failures": "पेमेंट अपयश", "Dispatch delays": "पाठवणीत उशीर", "Returns raised": "नोंदवलेले रिटर्न", "Support backlog": "सपोर्ट प्रलंबित", "Cancellations": "रद्दीकरण", "Safety-critical fitment changes block checkout until verified.": "सुरक्षा-गंभीर फिटमेंट बदल सत्यापनापर्यंत चेकआउट रोखतात.", "Compliance notes:": "अनुपालन सूचना:", "Engineering review": "अभियांत्रिकी तपासणी", "Role: super admin": "भूमिका: सुपर अ‍ॅडमिन", "Won": "जिंकले", "Action": "कृती", "Category": "श्रेणी", "— reviewed against OEM catalogue data.": "— OEM कॅटलॉग डेटाशी जुळवले आहे.", "Removed from cart": "कार्टमधून काढले", "Demo OTP sent: 4 8 2 1": "डेमो OTP पाठवला: 4 8 2 1", "Mobile verified": "मोबाईल पडताळला", "Enter a 10-digit mobile number": "10 अंकी मोबाईल क्रमांक टाका", "Demo hint: the OTP is 4821": "डेमो इशारा: OTP 4821 आहे", "Order accepted — buyer notified, dispatch SLA started": "ऑर्डर स्वीकारले — खरेददाराला कळवले, पाठवणी SLA सुरू", "Order rejected — line auto-cancelled, refund initiated": "ऑर्डर नकारले — ओळ आपोआप रद्द, परतावा सुरू", "Vehicle removed from garage": "गॅरेजमधून वाहन काढले", "Demo action": "डेमो कृती", "Demo: settlement statement opens in production build": "डेमो: सेटलमेंट स्टेटमेंट प्रोडक्शन आवृत्तीत उघडते", "Please fill make, model and year": "कृपया कंपनी, मॉडेल आणि वर्ष भरा", "Please describe the part you need": "कृपया आवश्यक भागाचे वर्णन करा", "Order not found!": "ऑर्डर सापडले नाही!", "Browse catalogue": "कॅटलॉग पहा", "Check fitment": "फिटमेंट तपासा", "Catalogue": "कॅटलॉग", "Home": "मुख्यपृष्ठ", "Years": "वर्षे", "Mobile *": "मोबाईल *", "Vehicle *": "वाहन *", "Petrol": "पेट्रोल", "Invoice": "इनव्हॉइस", "Live SKUs": "लाइव्ह SKU", "Payouts": "पेआउट्स", "Search term": "शोध शब्द", "Seller acceptance (SLA)": "विक्रेता स्वीकृती (SLA)", "Shop parts": "पार्ट्स खरेदी करा", "Spares": "स्पेअर्स", "Switch to Garage view": "गॅरेज दृश्याकडे जा", "Garage / workshop account": "गॅरेज / वर्कशॉप खाते", "Part numbers, condition, price, delivery estimate": "भाग क्रमांक, अवस्था, किंमत, डिलिव्हरी अंदाज", "Path to 5,000+": "5,000+ कडील", "Target 25–40 by day 90": "दिवस 90 पर्यंत लक्ष्य 25–40", "SLA at risk": "SLA धोक्यात", "Nexon petrol variant range needs split (2019–2020 vs 2021+)": "Nexon पेट्रोल व्हेरियंट श्रेणीची विभागणी करावी लागेल (2019–2020 विरुद्ध 2021+)", "LED headlamp": "LED हेडलँम्प", "ORVM mirror": "ORVM आरसा", "Tail lamp": "टेललँम्प", "Brake disc · pads": "ब्रेक डिस्क · पॅड", "Oil / air filters": "ऑइल / एअर फिल्टर", "Shock absorber": "शॉक अ‍ॅब्जॉर्बर", "Estimated per seller package; free above ₹999 per seller. Final freight shown at checkout.": "प्रति विक्रेता पॅकेजनुसार अंदाज; प्रति विक्रेता ₹999 वर मोफत. अंतिम वाहतूक चेकआउटवर दिसते.", "Fitment data is verified by an automotive engineer against OEM catalogues before listing. Unverified variants are never shown as confirmed.": "लिस्टिंगपूर्वी फिटमेंट डेटा ऑटोमोटिव्ह अभियंत्याद्वारे OEM कॅटलॉगशी तपासला जातो. असत्यापित व्हेरियंट कधीही निश्चित दाखवले जात नाहीत.", "Fitment is checked against your saved vehicle's year, fuel and variant.": "फिटमेंट तुमच्या सेव्ह केलेल्या वाहनाच्या वर्ष, इंधन आणि व्हेरियंटशी तपासले जाते.", "GMV = value of confirmed merchandise orders before marketplace commission. Excludes taxes, shipping, discounts, cancellations and refunds. One consistent formula across all reports.": "GMV = कमिशनपूर्वी निश्चित मालाच्या ऑर्डरचे मूल्य. कर, वाहतूक, सूट, रद्दीकरण आणि परतावा वगळता. सर्व अहवालांत एकच सूत्र.", "Landed price = item price + estimated freight, confirmed at checkout. Offers are ranked by verified fitment & stock first, then landed price, delivery estimate and seller performance.": "लँडेड किंमत = वस्तू किंमत + अंदाजे वाहतूक, चेकआउटवर निश्चित. ऑफर क्रमात प्रथम सत्यापित फिटमेंट व स्टॉक, नंतर लँडेड किंमत, डिलिव्हरी अंदाज आणि विक्रेता कामगिरी.", "Phase-1 launch may restrict checkout to one seller per order; this prototype shows the target split-fulfilment flow.": "पहिल्या टप्प्यात चेकआउट प्रति ऑर्डर एका विक्रेत्यापुरते मर्यादित असू शकते; हा प्रोटोटाइप लक्ष्य विभाजित-पूर्तता प्रवाह दाखवतो.", "Ranking follows the marketplace policy: compatibility and serviceability cannot be bypassed by paid placement.": "क्रमवारी बाजारपेठ धोरणाचे पालन करते: सुसंगती व सेवाक्षमता पैसे देऊन बदलता येत नाही.", "Sellers propose wholesale slabs; the marketplace approves the displayed structure. Applied automatically in cart for verified garage accounts.": "विक्रेते घाऊक स्लॅब सुचवतात; दाखवलेली रचना बाजारपेठ मान्य करते. सत्यापित गॅरेज खात्यांसाठी कार्टमध्ये आपोआप लागू.", "The draft 0.5% TCS figure from the blueprint is not confirmed. Written GST/tax advice is a go-live dependency.": "ब्लूप्रिंटमधील 0.5% TCS आकडा खरा नाही. लिखित GST/कर सल्ला गो-लाइव्हची अट आहे.", "Universal parts are permitted only where the manufacturer specifies universal fitment, with dimensions and limitations clearly stated.": "युनिव्हर्सल भाग फक्त तिथे परवानगी आहे जिथे उत्पादक युनिव्हर्सल फिटमेंट सांगतो आणि मापे-मर्यादा स्पष्ट नमूद असतील.", "27-point inspection, Grade A/B, serialised tamper-evident seals. Safety-critical parts excluded.": "27-पॉइंट तपासणी, ग्रेड A/B, सीरियलाइज़्ड टॅम्पर-प्रूफ सील. सुरक्षा-गंभीर भाग वगळता.", "Cancellations free until dispatch; after dispatch the published return-to-origin process applies, with freight liability per the order policy.": "पाठवणीपर्यंत रद्दीकरण मोफत; पाठवणीनंतर प्रसिद्ध रिटर्न-टू-ऑरिजिन प्रक्रिया लागू, वाहतूक जबाबदारी ऑर्डर धोरणानुसार.", "Coming after the pilot — enabled for eligible sellers, categories and pin codes based on fraud / RTO analysis.": "पायलटनंतर — फ्रॉड / RTO विश्लेषणानुसार पात्र विक्रेते, श्रेण्या आणि पिनकोडसाठी सक्षम.", "Daily stock sync minimum for standard sellers; high-volume sellers use hourly API sync. Stock is re-checked at checkout to prevent oversells.": "स्टँडर्ड विक्रेत्यांसाठी रोजचा स्टॉक सिंक किमान; मोठ्या खपाचे विक्रेते ताशी API सिंक वापरतात. जास्त विक्री टाळण्यासाठी स्टॉक चेकआउटवर पुन्हा तपासला जातो.", "Fitment-checked shopping for your exact variant. Your active vehicle is used across the catalogue.": "तुमच्या अचूक व्हेरियंटसाठी फिटमेंट-तपासलेली खरेदी. संपूर्ण कॅटलॉगमध्ये तुमचे सक्रिय वाहन वापरले जाते.", "For parts not in the catalogue — vintage models, slow-moving variants, bulk garage requirements. Routed to our sourcing team and approved sellers.": "कॅटलॉगमध्ये नसलेल्या भागांसाठी — जुने मॉडेल, हळू खपणारे व्हेरियंट, गॅरेजच्या घाऊक गरजा. आमच्या सोर्सिंग टीमकडे आणि मान्य विक्रेत्यांकडे पाठवले जातात.", "GST included. Invoice with HSN codes is issued by each seller; the marketplace issues its own service invoice.": "GST समाविष्ट. HSN कोडसह इनव्हॉइस प्रत्येक विक्रेता काढतो; बाजारपेठ स्वतःचा सर्व्हिस इनव्हॉइस काढते.", "Payment is captured only after sellers confirm stock. Sellers must accept within 4 business hours or the line auto-cancels with a full refund.": "विक्रेत्याने स्टॉक निश्चित केल्यावरच पेमेंट घेतले जाते. विक्रेत्याने 4 कार्य तासांत स्वीकार करावा, नाहीतर ओळ आपोआप रद्द होऊन पूर्ण परतावा.", "Safety-critical parts (airbag modules, brake master cylinders and other prohibited categories) are not sourced as used / refurbished, per the prohibited-parts list.": "सुरक्षा-गंभीर भाग (एअरबॅग मॉड्यूल, ब्रेक मास्टर सिलेंडर व इतर प्रतिबंधित श्रेण्या) प्रतिबंधित-भाग यादीनुसार वापरलेले / रिफर्बिशड म्हणून सोर्स केले जात नाहीत.", "Salvage/recycler approvals escalate to compliance; gateway KYC is a separate payment-provider process.": "सैल्व्हेज/रीसायकलर मान्यता अनुपालनाकडे पाठवली जाते; गेटवे KYC ही स्वतंत्र पेमेंट-प्रदाता प्रक्रिया आहे.", "Sellers have 4 business hours to accept. You'll get SMS / WhatsApp updates at every step.": "विक्रेत्याला स्वीकारण्यासाठी 4 कार्य तास आहेत. प्रत्येक टप्प्यावर SMS / WhatsApp अपडेट्स मिळतील.", "Wholesale slabs, GST invoicing, branch & buyer management, and RFQ sourcing — separate from your personal garage.": "घाऊक स्लॅब, GST इनव्हॉइस, शाखा व खरेददार व्यवस्थापन, आणि RFQ सोर्सिंग — तुमच्या वैयक्तिक गॅरेजपासून स्वतंत्र.", "accept or reject within 4 business hours on working days, or by next business morning for after-hours orders. Auto-cancel + refund on expiry.": "कार्यदिवसांमध्ये 4 कार्य तासांत स्वीकार किंवा नकार, कार्यवेळेबाहेरच्या ऑर्डरसाठी पुढील कार्य सकाळीपर्यंत. मुदत संपल्यास आपोआप रद्द + परतावा.", "apply for the certified-refurbished programme (27-point inspection, Grade A/B) — opens for alternators and starters.": "प्रमाणित-रिफर्बिश्ड कार्यक्रमासाठी अर्ज करा (27-पॉइंट तपासणी, ग्रेड A/B) — अल्टरनेटर आणि स्टार्टरपासून सुरू.", "from local sellers. Heavy parts (engines, gearboxes) ship via surface cargo with manual freight quote.": "स्थानिक विक्रेत्यांकडून. जड भाग (इंजिन, गिअरबॉक्स) सरफेस कार्गोद्वारे — मॅन्युअल वाहतूक अंदाजासह.", "Delivery to Pune & PCMC pincodes:": "पुणे आणि PCMC पिनकोडवर डिलिव्हरी:", "pending tax-adviser sign-off. Prohibited-parts list enforced on all refurbished listings: airbag modules, seat-belt pretensioners, used brake hydraulics. High-value refunds, bank changes and seller reinstatements require dual approval.": "कर सलाहकाराची मान्यता बाकी. सर्व रिफर्बिश्ड लिस्टिंगवर प्रतिबंधित-भाग यादी लागू: एअरबॅग मॉड्यूल, सीट-बेल्ट प्रीटेंशनर, वापरलेले ब्रेक हायड्रॉलिक्स. मोठ्या रकमेचे परतावे, बँक बदल आणि विक्रेता पुनर्स्थापनेसाठी दुहेरी मान्यता आवश्यक.", "verified fitment & stock first, then landed price, delivery estimate, seller performance. Sponsored offers are labelled and never outrank organic eligibility.": "प्रथम सत्यापित फिटमेंट व स्टॉक, नंतर लँडेड किंमत, डिलिव्हरी अंदाज, विक्रेता कामगिरी. प्रायोजित ऑफर लेबलसह दिसतात आणि सेंद्रीय पात्रतेवर कधीही वर येत नाहीत.", "verify fitment for 12 more SKUs to raise eligibility; keep stock > 5 units on fast movers.": "पात्रता वाढवण्यासाठी आणखी 12 SKU चे फिटमेंट सत्यापित करा; वेगवान भागांवर स्टॉक > 5 युनिट ठेवा.", "• Fitment error on our side — free reverse pickup and full refund. Wrong vehicle details shared by buyer — published policy applies.": "• आमच्याकडील फिटमेंट चूक — मोफत उलट पिकअप आणि पूर्ण परतावा. खरेददाराकडून चुकीचा वाहन तपशील दिल्यास — प्रसिद्ध धोरण लागू."}, rx: [[/^Fits my (.+)$/g, "माझ्या $1 ला जुळते"], [/^Fits your (.+)$/g, "तुमच्या $1 ला जुळते"], [/^Not listed for your (.+)$/g, "तुमच्या $1 साठी नोंदवलेले नाही"], [/^Fits (.+)$/g, "$1 ला जुळते"], [/^(\d+) parts$/g, "$1 भाग"], [/^(\d+) in stock$/g, "$1 स्टॉकमध्ये"], [/^(\d+) units$/g, "$1 युनिट"], [/^(\d+) verified purchases$/g, "$1 सत्यापित खरेदी"], [/^(\d+) verified sellers?$/g, "$1 सत्यापित विक्रेते"], [/^([\d.]+) rated$/g, "$1 रेटिंग"], [/^(\d+)% off$/g, "$1% सूट"], [/^(\d+)% OFF$/g, "$1% सूट"], [/^(\d+) seller packages? · (.+)$/g, "$1 विक्रेता पॅकेज · $2"], [/^\+ (\d+) more items?$/g, "+ $1 आणखी वस्तू"], [/^Accept within (.+)$/g, "$1 अंतर्गत स्वीकार करा"], [/^Place order · (.+)$/g, "ऑर्डर द्या · $1"], [/^Qty (\d+) · (.+)$/g, "संख्या $1 · $2"], [/^(\d+) min ago$/g, "$1 मिनिटांपूर्वी"], [/^(\d+) hr ago$/g, "$1 तासांपूर्वी"], [/^In (\d+) days? · (.+)$/g, "$2 · $1 दिवसांत"], [/^Tomorrow · (.+)$/g, "उद्या · $1"], [/^(.*) · Guest$/g, "$1 · अतिथी"], [/^(\d+) years \/ ([\d,]+) km$/g, "$1 वर्षे / $2 किमी"], [/^(\d+) years \/ ([\d,]+) km warranty$/g, "$1 वर्षे / $2 किमी वॉरंटी"], [/^(\d+) months$/g, "$1 महिने"], [/^(\d+) months warranty$/g, "$1 महिने वॉरंटी"], [/^(\d+) pending$/g, "$1 प्रलंबित"], [/^Added: (.+)$/g, "कार्टमध्ये जोडले: $1"], [/^Order placed — (.+)$/g, "ऑर्डर पक्की झाली — $1"], [/^Active vehicle: (.+)$/g, "सक्रिय वाहन: $1"], [/^(.+?) (\d{4}) (added|set active)$/g, "$1 $2 जोडले"], [/^Results for “(.+)”$/g, "“$1” साठी निकाल"], [/^(.+?) · Anchor seller · GST verified · since (\d{4})$/g, "$1 · अँकर विक्रेता · GST सत्यापित · $2 पासून"], [/^Distributor · /g, "वितरक · "], [/^Refurbisher · /g, "रिफर्बिशर · "], [/^Recycler · /g, "रीसायकलर · "], [/^Guest · /g, "अतिथी · "], [/^(\d{4}) · Petrol · /g, "$1 · पेट्रोल · "], [/^(.+?) \(indicative\)$/g, "$1 (संकेतात्मक)"], [/^(.+?) \(1 line only\)$/g, "$1 (फक्त 1 ओळ)"], [/^Compatibility for (.+) disputed by (\d+) garages$/g, "$1 सुसंगतीवर $2 गॅरेजेसचा वाद"]] }

};

/* Hero search typewriter phrases per language */
DEMO.typePhrases = {
  en: ["brake pad Swift", "oil filter 16510-M79J00", "clutch set Baleno", "headlamp Nexon", "AC compressor Swift", "battery 45Ah Creta", "wiper blade i20", "spark plug Baleno"],
  hi: ["ब्रेक पैड स्विफ्ट", "ऑयल फ़िल्टर स्विफ्ट", "क्लच सेट बलेनो", "हेडलैंप नेक्सन", "AC कंप्रेसर स्विफ्ट", "बैटरी 45Ah क्रेटा", "वाइपर ब्लेड i20", "स्पार्क प्लग बलेनो"],
  mr: ["ब्रेक पॅड स्विफ्ट", "ऑइल फिल्टर स्विफ्ट", "क्लच सेट बलेनो", "हेडलँम्प नेक्सन", "AC कॉम्प्रेसर स्विफ्ट", "बॅटरी 45Ah क्रेटा", "वायपर ब्लेड i20", "स्पार्क प्लग बलेनो"]
};




/* ============================================================
   V2 UI LOCALIZATION — wishlist, compare, deals, reviews,
   coupons, chat, charts, garage dropdowns (HI + MR)
   ============================================================ */
(function(){
  const add = (lang, exact, rx) => {
    const L = DEMO.loc[lang]; if(!L) return;
    let added = 0;
    for(const k in exact){ if(!(k in L.exact)){ L.exact[k] = exact[k]; added++; } }
    L.rx = (L.rx || []).concat(rx.map(([re, rep]) => [new RegExp(re), rep]));
    return added;
  };
  const hiAdded = add("hi", {
  "Wishlist": "विशलिस्ट",
  "Saved": "सेव किया",
  "Compare": "तुलना करें",
  "Recently viewed": "हाल में देखे गए",
  "Pick up where you left off": "जहाँ छोड़ा था वहाँ से जारी रखें",
  "Deal of the day": "आज की डील",
  "Ends in": "समाप्त होने में",
  "Frequently asked questions": "अक्सर पूछे जाने वाले सवाल",
  "Everything about fitment, returns, refurbished parts and GST invoicing": "फिटमेंट, रिटर्न, रिफर्बिश्ड पार्ट और GST इनवॉइस के बारे में सब कुछ",
  "Price": "कीमत",
  "Any price": "कोई भी कीमत",
  "Under ₹500": "₹500 से कम",
  "₹7,000 & above": "₹7,000 और अधिक",
  "Customer rating": "ग्राहक रेटिंग",
  "Any rating": "कोई भी रेटिंग",
  "4.5 & up": "4.5 और अधिक",
  "4.0 & up": "4.0 और अधिक",
  "3.0 & up": "3.0 और अधिक",
  "More": "अधिक",
  "In stock only": "केवल स्टॉक में",
  "15% off or more": "15% या अधिक छूट",
  "Clear all filters": "सभी फ़िल्टर हटाएँ",
  "In stock": "स्टॉक में",
  "15%+ off": "15%+ छूट",
  "Sort: Rating": "सॉर्ट: रेटिंग",
  "Customer reviews": "ग्राहक समीक्षाएँ",
  "Verified purchase": "सत्यापित खरीद",
  "Write a review": "समीक्षा लिखें",
  "Frequently bought together": "अक्सर साथ खरीदे जाते हैं",
  "Bundle total": "बंडल कुल",
  "Add all 3 to cart": "तीनों को कार्ट में डालें",
  "Select make…": "कंपनी चुनें…",
  "Select model…": "मॉडेल चुनें…",
  "Select year…": "वर्ष चुनें…",
  "Select fuel…": "ईंधन चुनें…",
  "Select variant (optional)…": "वैरिएंट चुनें (वैकल्पिक)…",
  "Select model first…": "पहले मॉडेल चुनें…",
  "Select year first…": "पहले वर्ष चुनें…",
  "Select fuel first…": "पहले ईंधन चुनें…",
  "Select make, model and year": "कंपनी, मॉडेल और वर्ष चुनें",
  "Pick from": "में से चुनें:",
  "fitment will be checked against this variant": "इस वैरिएंट के लिए फिटमेंट जाँचा जाएगा",
  "Coupon code — try WELCOME10": "कूपन कोड — WELCOME10 आज़माएँ",
  "Apply": "लागू करें",
  "Have a coupon?": "कूपन है?",
  "You save": "आपने बचाया",
  "Remove coupon": "कूपन हटाएँ",
  "Coupon removed": "कूपन हटा दिया",
  "Invalid coupon code": "अमान्य कूपन कोड",
  "Enter a coupon code": "कूपन कोड डालें",
  "Coupon freight waiver": "कूपन फ्रेट छूट",
  "Reorder": "दोबारा ऑर्डर करें",
  "Previous order added to cart": "पिछला ऑर्डर कार्ट में डाला गया",
  "Add all to cart": "सभी को कार्ट में डालें",
  "Your wishlist is empty": "आपकी विशलिस्ट खाली है",
  "Tap the heart on any part to save it here for later.": "बाद में सेव करने के लिए किसी भी पार्ट पर हार्ट दबाएँ।",
  "Compare parts": "पार्ट्स की तुलना करें",
  "Clear all": "सभी हटाएँ",
  "Part": "पार्ट",
  "Best price": "सबसे अच्छी कीमत",
  "Fits your car": "आपकी गाड़ी पर फिट",
  "Fits": "फिट",
  "Not listed": "सूचीबद्ध नहीं",
  "Offers": "ऑफ़र",
  "Fastest delivery": "सबसे तेज़ डिलीवरी",
  "Conditions": "कंडीशन",
  "Buy": "खरीदें",
  "View offers": "ऑफ़र देखें",
  "Nothing to compare yet": "अभी तुलना के लिए कुछ नहीं है",
  "Tap the balance icon on any part card to add it here (up to 3).": "यहाँ जोड़ने के लिए किसी कार्ड पर तुलना आइकन दबाएँ (अधिकतम 3)।",
  "Compare cleared": "तुलना साफ़ कर दी",
  "Added to compare": "तुलना में जोड़ा गया",
  "Removed from compare": "तुलना से हटाया गया",
  "Compare holds up to 3 parts — remove one first": "तुलना में अधिकतम 3 पार्ट — पहले एक हटाएँ",
  "Saved to wishlist": "विशलिस्ट में सेव किया",
  "Removed from wishlist": "विशलिस्ट से हटाया",
  "Wishlist items added to cart": "विशलिस्ट के पार्ट कार्ट में डाले गए",
  "Back to top": "ऊपर जाएँ",
  "SparesHub Support": "SparesHub सहायता",
  "Online — replies instantly": "ऑनलाइन — तुरंत जवाब",
  "Track my order": "मेरा ऑर्डर ट्रैक करें",
  "Fitment help": "फिटमेंट सहायता",
  "Coupons": "कूपन",
  "Talk to a human": "किसी इंसान से बात करें",
  "Type your message…": "अपना संदेश लिखें…",
  "Thanks for the feedback": "प्रतिक्रिया के लिए धन्यवाद",
  "Marked helpful": "सहायक चिह्नित",
  "Bundle added — all 3 items": "बंडल डाला गया — तीनों पार्ट",
  "Revenue — last 14 days": "राजस्व — पिछले 14 दिन",
  "Category mix — units sold (30d)": "श्रेणी मिश्रण — बेचे गए यूनिट (30 दिन)",
  "GMV trend — last 30 days": "GMV ट्रेंड — पिछले 30 दिन",
  "Top sellers — GMV leaderboard": "टॉप सेलर — GMV लीडरबोर्ड",
  "Last 30 days": "पिछले 30 दिन",
  "₹ thousands / day": "₹ हज़ार / दिन",
  "Petrol variant not listed": "पेट्रोल वैरिएंट सूचीबद्ध नहीं",
  "Diesel variant not listed": "डीज़ल वैरिएंट सूचीबद्ध नहीं",
  "Universal fit": "यूनिवर्सल फिट",
  "Hi! I'm the SparesHub assistant. Ask me about fitment, orders, coupons or returns.": "नमस्ते! मैं SparesHub असिस्टेंट हूँ। फिटमेंट, ऑर्डर, कूपन या रिटर्न के बारे में पूछें।",
  "You can track every package on the Orders page — each seller shipment has its own timeline and AWB. Demo tip: open an order and press 'Simulate next status'.": "हर पैकेज को Orders पेज पर ट्रैक किया जा सकता है — हर सेलर शिपमेंट का अपना टाइमलाइन और AWB है। डेमो टिप: ऑर्डर खोलकर 'Simulate next status' दबाएँ।",
  "Save your car in My Garage first — we match parts to your exact year, fuel and variant. If our fitment data is ever wrong, pickup is free and you get a full refund.": "पहले My Garage में अपनी गाड़ी सेव करें — पार्ट आपके सटीक वर्ष, ईंधन और वैरिएंट से मैच होते हैं। हमारा फिटमेंट डेटा गलत निकला तो पिकअप मुफ्त और पूर्ण रिफंड।",
  "Try WELCOME10 (10% off up to ₹300 above ₹999), SPARE200 (₹200 off above ₹1,499) or FREESHIP (free freight above ₹499). Apply them in the cart.": "WELCOME10 (₹999+ पर 10%, ₹300 तक), SPARE200 (₹1,499+ पर ₹200) या FREESHIP (₹499+ पर मुफ्त शिपिंग) आज़माएँ। कार्ट में लागू करें।",
  "Uninstalled parts in original packaging: 7-day returns. Wrong-fit caused by our fitment data: always free pickup + full refund, marketplace-coordinated.": "ओरिजिनल पैकेजिंग में न लगे पार्ट: 7 दिन के रिटर्न। हमारे फिटमेंट डेटा की गलती पर: हमेशा मुफ्त पिकअप + पूर्ण रिफंड, मार्केटप्लेस-समन्वित।",
  "Sellers get KYC onboarding, daily stock sync and T+3 settlements — open the Seller portal from the role switch in the header. Garage accounts get B2B GST invoicing with input credit.": "सेलर को KYC ऑनबोर्डिंग, रोज़ का स्टॉक सिंक और T+3 सेटलमेंट मिलता है — हेडर के रोल स्विच से सेलर पोर्टल खोलें। गैराज खातों को इनपुट क्रेडिट के साथ B2B GST बिलिंग मिलती है।",
  "Every listing shows the total landed price (item + freight). Sort the catalogue by 'Price: low to high' and compare up to 3 parts side by side.": "हर लिस्टिंग में कुल लैंडेड कीमत (आइटम + फ्रेट) दिखती है। कैटलॉग 'Price: low to high' से सॉर्ट करें और 3 पार्ट की बगल में तुलना करें।",
  "Hello! Ask me about fitment, tracking an order, coupons or returns — or type 'human' and I'll loop in the team.": "नमस्ते! फिटमेंट, ऑर्डर ट्रैकिंग, कूपन या रिटर्न के बारे में पूछें — या 'human' टाइप करें, टीम जोड़ देगी।",
  "Our Pune team is available 9am–7pm IST on support@spareshub.in. In this demo, the FAQ section at the bottom of the home page answers the common questions.": "हमारी पुणे टीम सुबह 9 से शाम 7 (IST) support@spareshub.in पर उपलब्ध है। इस डेमो में होम पेज के नीचे FAQ सेक्शन आम सवालों के जवाब देता है।",
  "I can help with fitment checks, order tracking, coupons, returns and seller onboarding. Try asking 'Will this fit my Swift?' or 'Track my order'.": "मैं फिटमेंट जाँच, ऑर्डर ट्रैकिंग, कूपन, रिटर्न और सेलर ऑनबोर्डिंग में मदद कर सकता हूँ। 'Will this fit my Swift?' या 'Track my order' पूछकर देखें।",
  "How does the fitment guarantee work?": "फिटमेंट गारंटी कैसे काम करती है?",
  "Every listing is verified against OEM catalogue data for your exact year, fuel and variant. If a part we marked as fitting turns out wrong, we arrange free reverse pickup and a full refund — marketplace-coordinated, no seller runaround.": "हर लिस्टिंग आपके सटीक वर्ष, ईंधन और वैरिएंट के लिए OEM कैटलॉग डेटा से सत्यापित होती है। अगर हमने जो पार्ट फिट बताया था वह गलत निकला, तो हम मुफ्त रिवर्स पिकअप और पूर्ण रिफंड की व्यवस्था करते हैं — मार्केटप्लेस-समन्वित, सेलर के चक्करों के बिना।",
  "Are refurbished parts safe?": "रिफर्बिश्ड पार्ट सुरक्षित हैं?",
  "Certified-refurbished parts pass a 27-point inspection, are graded A or B, and carry serialised tamper-evident seals. Safety-critical categories (airbag modules, brake hydraulics, seat-belt pretensioners) are excluded from the refurbished programme entirely.": "सर्टिफाइड-रिफर्बिश्ड पार्ट 27-पॉइंट निरीक्षण से गुजरते हैं, A या B ग्रेड पाते हैं और सीरियलाइज़्ड टैम्पर-प्रूफ सील लिए होते हैं। सुरक्षा-गंभीर श्रेणियाँ (एयरबैग मॉड्यूल, ब्रेक हाइड्रॉलिक्स, सीट-बेल्ट प्रीटेंशनर) रिफर्बिश्ड कार्यक्रम से पूरी तरह बाहर हैं।",
  "Can I return a part I ordered by mistake?": "गलती से ऑर्डर किया पार्ट लौटा सकते हैं?",
  "Uninstalled parts in original packaging can be returned within 7 days. Electrical items must be unopened and uncoded. Wrong-fit errors caused by our fitment data are always free to return.": "ओरिजिनल पैकेजिंग में न लगे पार्ट 7 दिन में लौटाए जा सकते हैं। इलेक्ट्रिकल आइटम बिना खुले और बिना कोड वाले होने चाहिए। हमारे फिटमेंट डेटा की गलती वाले रिटर्न हमेशा मुफ्त हैं।",
  "How do wholesale slabs work for garages?": "गैराज के लिए थोक स्लैब कैसे काम करते हैं?",
  "Verified garage accounts see slab pricing directly in the listing — e.g. qty 2–4 at −8%, qty 5+ at −14%. Slabs are proposed by sellers and approved by the marketplace to keep the floor fair.": "सत्यापित गैराज खातों को लिस्टिंग में ही स्लैब कीमत दिखती है — जैसे 2–4 पर −8%, 5+ पर −14%। स्लैब सेलर प्रस्तावित करते हैं और मार्केटप्लेस मंज़ूरी देता है ताकि फ़्लोर जस्ट रहे।",
  "Who invoices my order?": "मेरे ऑर्डर का इनवॉइस कौन जारी करता है?",
  "Each seller issues an HSN-wise GST invoice for their package. The marketplace issues its own service invoice. Garage accounts get input-credit-ready B2B billing with their GSTIN.": "हर सेलर अपने पैकेज का HSN-वार GST इनवॉइस जारी करता है। मार्केटप्लेस अपना सर्विस इनवॉइस जारी करता है। गैराज खातों को अपने GSTIN के साथ इनपुट-क्रेडिट-रेडी B2B बिलिंग मिलती है।",
  "Add a wishlist note": "विशलिस्ट नोट जोडें",
  "Select make first…": "पहले कंपनी चुनें…",
  "Make *": "कंपनी *",
  "Fuel *": "ईंधन *",
  "Year *": "वर्ष *",
  "Model *": "मॉडेल *",
  "Chat support": "चैट सहायता",
  "Send": "भेजें"
  }, [
  ["^(\\d+)d ago$", "$1 दिन पहले"],
  ["^Helpful \\((\\d+)\\)$", "सहायक ($1)"],
  ["^([\\d,.]+)% claimed$", "$1% बिक्री हुई"],
  ["^· (\\d+) left at this price$", "· इस कीमत पर $1 बचे"],
  ["^(\\d+) saved parts? — price drops and stock alerts would appear here in production\\.$", "$1 सेव किए पार्ट — प्रोडक्शन में यहाँ प्राइस-ड्रॉप और स्टॉक अलर्ट दिखेंगे।"],
  ["^Compare \\((\\d)/3\\)$", "तुलना ($1/3)"],
  ["^Coupon \\(([A-Z0-9]+)\\)$", "कूपन ($1)"],
  ["^(\\d+) sellers?$", "$1 सेलर"],
  ["^Add (.+) more to use ([A-Z0-9]+)$", "$2 इस्तेमाल करने के लिए $1 और जोड़ें"],
  ["^(\\d+) of (\\d+) catalogue parts fit this car$", "$2 में से $1 पार्ट इस गाड़ी पर फिट"],
  ["^Coupon ([A-Z0-9]+) applied — you saved (.+)$", "कूपन $1 लागू — आपने $2 बचाए"]
  ]);
  const mrAdded = add("mr", {
  "Wishlist": "इच्छापत्रिका",
  "Saved": "जतन केले",
  "Compare": "तुलना करा",
  "Recently viewed": "नुकतेच पाहिलेले",
  "Pick up where you left off": "जिथे सोडले होते तिथून सुरू ठेवा",
  "Deal of the day": "आजची सवलत",
  "Ends in": "संपण्यास",
  "Frequently asked questions": "वारंवार विचारले जाणारे प्रश्न",
  "Everything about fitment, returns, refurbished parts and GST invoicing": "फिटमेंट, परतावे, रिफर्बिश्ड भाग आणि GST बिलिंगबद्दल सर्व काही",
  "Price": "किंमत",
  "Any price": "कोणतीही किंमत",
  "Under ₹500": "₹500 पेक्षा कमी",
  "₹7,000 & above": "₹7,000 व अधिक",
  "Customer rating": "ग्राहक रेटिंग",
  "Any rating": "कोणतेही रेटिंग",
  "4.5 & up": "4.5 व अधिक",
  "4.0 & up": "4.0 व अधिक",
  "3.0 & up": "3.0 व अधिक",
  "More": "अधिक",
  "In stock only": "फक्त स्टॉकमध्ये",
  "15% off or more": "15% किंवा अधिक सूट",
  "Clear all filters": "सर्व फिल्टर काढा",
  "In stock": "स्टॉकमध्ये",
  "15%+ off": "15%+ सूट",
  "Sort: Rating": "क्रम: रेटिंग",
  "Customer reviews": "ग्राहकांची पुनरावलोकने",
  "Verified purchase": "सत्यापित खरेदी",
  "Write a review": "पुनरावलोकन लिहा",
  "Frequently bought together": "बहुतेक वेळा एकत्र खरेदी केले जातात",
  "Bundle total": "बंडल एकूण",
  "Add all 3 to cart": "तीनही कार्टमध्ये टाका",
  "Select make…": "कंपनी निवडा…",
  "Select model…": "मॉडेल निवडा…",
  "Select year…": "वर्ष निवडा…",
  "Select fuel…": "इंधन निवडा…",
  "Select variant (optional)…": "व्हेरियंट निवडा (ऐच्छिक)…",
  "Select model first…": "आधी मॉडेल निवडा…",
  "Select year first…": "आधी वर्ष निवडा…",
  "Select fuel first…": "आधी इंधन निवडा…",
  "Select make, model and year": "कंपनी, मॉडेल आणि वर्ष निवडा",
  "Pick from": "मधून निवडा:",
  "fitment will be checked against this variant": "या व्हेरियंटसाठी फिटमेंट तपासले जाईल",
  "Coupon code — try WELCOME10": "कूपन कोड — WELCOME10 वापरून पहा",
  "Apply": "लागू करा",
  "Have a coupon?": "कूपन आहे का?",
  "You save": "तुम्ही वाचवले",
  "Remove coupon": "कूपन काढा",
  "Coupon removed": "कूपन काढले",
  "Invalid coupon code": "अवैध कूपन कोड",
  "Enter a coupon code": "कूपन कोड टाका",
  "Coupon freight waiver": "कूपन वाहतूक सूट",
  "Reorder": "पुन्हा ऑर्डर करा",
  "Previous order added to cart": "जुना ऑर्डर कार्टमध्ये टाकला",
  "Add all to cart": "सर्व कार्टमध्ये टाका",
  "Your wishlist is empty": "तुमची इच्छापत्रिका रिकामी आहे",
  "Tap the heart on any part to save it here for later.": "नंतरसाठी जतन करण्यासाठी कोणत्याही भागावरील हार्ट दाबा.",
  "Compare parts": "भागांची तुलना करा",
  "Clear all": "सर्व काढा",
  "Part": "भाग",
  "Best price": "सर्वोत्तम किंमत",
  "Fits your car": "तुमच्या गाडीवर जुळते",
  "Fits": "जुळते",
  "Not listed": "यादीत नाही",
  "Offers": "ऑफर्स",
  "Fastest delivery": "सर्वात लवकर डिलिव्हरी",
  "Conditions": "कंडिशन",
  "Buy": "खरेदी करा",
  "View offers": "ऑफर्स पहा",
  "Nothing to compare yet": "अजून तुलनेसाठी काही नाही",
  "Tap the balance icon on any part card to add it here (up to 3).": "इथे जोडण्यासाठी कोणत्याही कार्डवरील तुलना चिन्ह दाबा (जास्तीत जास्त 3).",
  "Compare cleared": "तुलना काढली",
  "Added to compare": "तुलनेत जोडले",
  "Removed from compare": "तुलनेतून काढले",
  "Compare holds up to 3 parts — remove one first": "तुलनेत जास्तीत जास्त 3 भाग — आधी एक काढा",
  "Saved to wishlist": "इच्छापत्रिकेत जतन केले",
  "Removed from wishlist": "इच्छापत्रिकेतून काढले",
  "Wishlist items added to cart": "इच्छापत्रिकेतील भाग कार्टमध्ये टाकले",
  "Back to top": "वर जा",
  "SparesHub Support": "SparesHub मदत",
  "Online — replies instantly": "ऑनलाइन — लगेच उत्तर",
  "Track my order": "माझा ऑर्डर ट्रॅक करा",
  "Fitment help": "फिटमेंट मदत",
  "Coupons": "कूपन",
  "Talk to a human": "माणूसाशी बोला",
  "Type your message…": "तुमचा संदेश लिहा…",
  "Thanks for the feedback": "अभिप्रायाबद्दल धन्यवाद",
  "Marked helpful": "उपयुक्त म्हणून नोंदले",
  "Bundle added — all 3 items": "बंडल टाकले — तिन्ही भाग",
  "Revenue — last 14 days": "महसूल — गेल्या 14 दिवस",
  "Category mix — units sold (30d)": "श्रेणी प्रमाण — विकलेली युनिट्स (30 दि.)",
  "GMV trend — last 30 days": "GMV कल — गेल्या 30 दिवस",
  "Top sellers — GMV leaderboard": "अव्वल विक्रेते — GMV लीडरबोर्ड",
  "Last 30 days": "गेल्या 30 दिवस",
  "₹ thousands / day": "हजार ₹ / दिवस",
  "Petrol variant not listed": "पेट्रोल व्हेरियंट यादीत नाही",
  "Diesel variant not listed": "डिझेल व्हेरियंट यादीत नाही",
  "Universal fit": "युनिव्हर्सल फिट",
  "Hi! I'm the SparesHub assistant. Ask me about fitment, orders, coupons or returns.": "नमस्कार! मी SparesHub असिस्टंट आहे. फिटमेंट, ऑर्डर, कूपन किंवा परताव्याबद्दल विचारा.",
  "You can track every package on the Orders page — each seller shipment has its own timeline and AWB. Demo tip: open an order and press 'Simulate next status'.": "प्रत्येक पॅकेज ऑर्डर पानावर ट्रॅक करता येते — प्रत्येक विक्रेत्याच्या शिपमेंटचा स्वतंत्र टाइमलाइन आणि AWB असतो. डेमो टीप: ऑर्डर उघडून 'पुढील स्थिती सिम्युलेट करा' दाबा.",
  "Save your car in My Garage first — we match parts to your exact year, fuel and variant. If our fitment data is ever wrong, pickup is free and you get a full refund.": "आधी My Garage मध्ये तुमची गाडी जतन करा — भाग तुमच्या अचूक वर्ष, इंधन आणि व्हेरियंटशी जुळवले जातात. आमचा फिटमेंट डेटा कधी चुकीचा निघाला तर पिकअप मोफत आणि पूर्ण परतावा.",
  "Try WELCOME10 (10% off up to ₹300 above ₹999), SPARE200 (₹200 off above ₹1,499) or FREESHIP (free freight above ₹499). Apply them in the cart.": "WELCOME10 (₹999 वर 10% बचत, ₹300 पर्यंत), SPARE200 (₹1,499 वर ₹200 बचत) किंवा FREESHIP (₹499 वर मोफत वाहतूक) वापरून पहा. कार्टमध्ये लागू करा.",
  "Uninstalled parts in original packaging: 7-day returns. Wrong-fit caused by our fitment data: always free pickup + full refund, marketplace-coordinated.": "मूळ पॅकिंगमधील न बसवलेले भाग: 7 दिवसांत परतावा. आमच्या फिटमेंट डेटामुळे झालेली चुकीची जुळणी: नेहमी मोफत पिकअप + पूर्ण परतावा, बाजारपेठ-समन्वित.",
  "Sellers get KYC onboarding, daily stock sync and T+3 settlements — open the Seller portal from the role switch in the header. Garage accounts get B2B GST invoicing with input credit.": "विक्रेत्यांना KYC ऑनबोर्डिंग, रोजचा स्टॉक सिंक आणि T+3 सेटलमेंट मिळते — हेडरमधील रोल स्विचमधून विक्रेता पोर्टल उघडा. गॅरेज खात्यांना इनपुट क्रेडिटसह B2B GST बिलिंग मिळते.",
  "Every listing shows the total landed price (item + freight). Sort the catalogue by 'Price: low to high' and compare up to 3 parts side by side.": "प्रत्येक यादीत एकूण लँडेड किंमत (भाग + वाहतूक) दिसते. कॅटलॉग 'किंमत: कमी ते जास्त'ने लावा आणि 3 भागांची बाजूला तुलना करा.",
  "Hello! Ask me about fitment, tracking an order, coupons or returns — or type 'human' and I'll loop in the team.": "नमस्कार! फिटमेंट, ऑर्डर ट्रॅकिंग, कूपन किंवा परताव्याबद्दल विचारा — किंवा 'माणूस' टाइप करा, आमची टीम जोडेल.",
  "Our Pune team is available 9am–7pm IST on support@spareshub.in. In this demo, the FAQ section at the bottom of the home page answers the common questions.": "आमची पुणे टीम सकाळी 9 ते संध्याकाळी 7 (IST) support@spareshub.in वर उपलब्ध आहे. या डेमोमध्ये, मुख्यपृष्ठाच्या तळाशी असलेला FAQ विभाग सामान्य प्रश्नांची उत्तरे देतो.",
  "I can help with fitment checks, order tracking, coupons, returns and seller onboarding. Try asking 'Will this fit my Swift?' or 'Track my order'.": "मी फिटमेंट तपासणी, ऑर्डर ट्रॅकिंग, कूपन, परतावा आणि विक्रेता ऑनबोर्डिंगमध्ये मदत करू शकतो. 'हा माझ्या स्विफ्टला जुळेल का?' किंवा 'माझा ऑर्डर ट्रॅक करा' असे विचारून पहा.",
  "How does the fitment guarantee work?": "फिटमेंट हमी कशी काम करते?",
  "Every listing is verified against OEM catalogue data for your exact year, fuel and variant. If a part we marked as fitting turns out wrong, we arrange free reverse pickup and a full refund — marketplace-coordinated, no seller runaround.": "प्रत्येक यादी तुमच्या अचूक वर्ष, इंधन आणि व्हेरियंटसाठी OEM कॅटलॉग डेटाशी तपासली जाते. आम्ही जुळते म्हणून दर्शवलेला भाग चुकीचा निघाल्यास, आम्ही मोफत उलट पिकअप आणि पूर्ण परताव्याची व्यवस्था करतो — बाजारपेठ-समन्वित, विक्रेत्याच्या धावपळीशिवाय.",
  "Are refurbished parts safe?": "रिफर्बिश्ड भाग सुरक्षित असतात का?",
  "Certified-refurbished parts pass a 27-point inspection, are graded A or B, and carry serialised tamper-evident seals. Safety-critical categories (airbag modules, brake hydraulics, seat-belt pretensioners) are excluded from the refurbished programme entirely.": "प्रमाणित-रिफर्बिश्ड भाग 27-बिंदू तपासणीतून जातात, A किंवा B ग्रेड मिळवतात आणि क्रमांकित खोटे केल्यास दिसणाऱ्या सील असतात. सुरक्षा-गंभीर श्रेण्या (एअरबॅग मॉड्यूल, ब्रेक हायड्रॉलिक्स, सीट-बेल्ट प्रीटेन्शनर) रिफर्बिश्ड कार्यक्रमातून पूर्णपणे वगळल्या आहेत.",
  "Can I return a part I ordered by mistake?": "चुकून ऑर्डर केलेला भाग परत करता येतो का?",
  "Uninstalled parts in original packaging can be returned within 7 days. Electrical items must be unopened and uncoded. Wrong-fit errors caused by our fitment data are always free to return.": "मूळ पॅकिंगमधील न बसवलेले भाग 7 दिवसांत परत करता येतात. इलेक्ट्रिकल वस्तू न उघडलेल्या आणि न-कोड केलेल्या असाव्यात. आमच्या फिटमेंट डेटामुळे झालेल्या चुकीच्या जुळणीसाठी परत करणे नेहमी मोफत आहे.",
  "How do wholesale slabs work for garages?": "गॅरेजसाठी घाऊक स्लॅब कसे काम करतात?",
  "Verified garage accounts see slab pricing directly in the listing — e.g. qty 2–4 at −8%, qty 5+ at −14%. Slabs are proposed by sellers and approved by the marketplace to keep the floor fair.": "सत्यापित गॅरेज खात्यांना यादीतच स्लॅब किंमत दिसते — उदा. 2–4 साठी −8%, 5+ साठी −14%. स्लॅब विक्रेते सुचवतात आणि बाजारपेठ मंजूर करते जेणेकरून किमान किंमत न्याय्य राहील.",
  "Who invoices my order?": "माझ्या ऑर्डरचे बिल कोण काढते?",
  "Each seller issues an HSN-wise GST invoice for their package. The marketplace issues its own service invoice. Garage accounts get input-credit-ready B2B billing with their GSTIN.": "प्रत्येक विक्रेता आपल्या पॅकेजसाठी HSN-निहाय GST बिल काढतो. बाजारपेठ आपले सेवा बिल काढते. गॅरेज खात्यांना त्यांच्या GSTINसह इनपुट-क्रेडिट-सज्ज B2B बिलिंग मिळते.",
  "Add a wishlist note": "इच्छापत्रिका टीप जोडा",
  "Select make first…": "आधी कंपनी निवडा…",
  "Make *": "कंपनी *",
  "Fuel *": "इंधन *",
  "Year *": "वर्ष *",
  "Model *": "मॉडेल *",
  "Chat support": "चॅट मदत",
  "Send": "पाठवा"
  }, [
  ["^(\\d+)d ago$", "$1 दि. पूर्वी"],
  ["^Helpful \\((\\d+)\\)$", "उपयुक्त ($1)"],
  ["^([\\d,.]+)% claimed$", "$1% विकले"],
  ["^· (\\d+) left at this price$", "· या किंमतीला $1 शिल्लक"],
  ["^(\\d+) saved parts? — price drops and stock alerts would appear here in production\\.$", "$1 भाग जतन — प्रोडक्शनमध्ये येथे किंमत-घट आणि स्टॉक सूचना दिसतील."],
  ["^Compare \\((\\d)/3\\)$", "तुलना ($1/3)"],
  ["^Coupon \\(([A-Z0-9]+)\\)$", "कूपन ($1)"],
  ["^(\\d+) sellers?$", "$1 विक्रेते"],
  ["^Add (.+) more to use ([A-Z0-9]+)$", "$2 वापरण्यासाठी आणखी $1 जोडा"],
  ["^(\\d+) of (\\d+) catalogue parts fit this car$", "$2 पैकी $1 भाग या गाडीवर जुळतात"],
  ["^Coupon ([A-Z0-9]+) applied — you saved (.+)$", "कूपन $1 लागू — तुम्ही $2 वाचवले"]
  ]);
  DEMO.loc._v2 = { hi: hiAdded, mr: mrAdded };
})();
;
;
