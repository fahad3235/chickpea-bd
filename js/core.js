"use strict";
/* Chickpea BD core: data + pure functions. No DOM, no network.
   Facts verified 2026-12-25: BJAR 50(2) June 2025 (BBS / FAOStat figures as
   reported there), BAMIS crop page, Agro News Today variety summary,
   Aktar-Uz-Zaman et al. 2023 (BARI Chola-11), BARI/SAU sowing-window study
   2025, Rajshahi University trial 2024, USDA FoodData Central 173756/173757.
   Conflicting figures from different sources are kept separate, never averaged. */
const FACTS=[
{tEn:"A rabi pulse: ছোলা",tBn:"রবি ডাল: ছোলা",
 bEn:"Chickpea (ছোলা, chhola; Cicer arietinum) is a winter (rabi) pulse in Bangladesh. Worldwide the crop has two broad types, desi and kabuli — the trial literature treats them as separate gene pools (general knowledge; the Rajshahi trial paper mentions Kabuli and Desi gene pools). BAMIS puts chickpea protein at about 20–25%.",
 bBn:"ছোলা (Cicer arietinum) বাংলাদেশের শীতকালীন (রবি) ডাল ফসল। বিশ্বে এর দুটি বড় ধরন আছে — দেশি ও কাবুলি; গবেষণাপত্রে এদের আলাদা জিন-ভাণ্ডার ধরা হয় (সাধারণ জ্ঞান; রাজশাহী পরীক্ষার প্রবন্ধে Kabuli ও Desi জিন-ভাণ্ডারের উল্লেখ আছে)। BAMIS অনুযায়ী ছোলায় প্রোটিন প্রায় ২০–২৫%।",
 src:"BAMIS chickpea page; Rajshahi University trial paper 2024 (gene pools)"},
{tEn:"Area collapsed to a fraction",tBn:"জমি কমে ভগ্নাংশে",
 bEn:"BJAR (June 2025), using BBS data, indexes chickpea area/production/yield with the 1984–93 average = 100 (87,506 ha, 63,048.5 tonnes, 0.724 t/ha). By 2014–23, area was only 5.8% and production 8.6% of that base — the crop shrank even as yields rose.",
 bBn:"BJAR (জুন ২০২৫) BBS তথ্য দিয়ে ১৯৮৪–৯৩ গড়কে ১০০ ধরে সূচক করেছে (৮৭,৫০৬ হেক্টর, ৬৩,০৪৮.৫ টন, ০.৭২৪ টন/হেক্টর)। ২০১৪–২৩-এ জমি সেই ভিত্তির মাত্র ৫.৮% ও উৎপাদন ৮.৬% — ফলন বাড়লেও ফসলটি সঙ্কুচিত হয়েছে।",
 src:"Bangladesh J. Agril. Res. 50(2), June 2025, using BBS"},
{tEn:"Small harvest, big imports",tBn:"ছোট ফসল, বড় আমদানি",
 bEn:"In 2022–23 Bangladesh grew chickpea on about 4.04 thousand hectares and harvested about 4.67 thousand tonnes, an average yield of 1.16 t/ha (BBS 2023, via BJAR). Against that, dry chickpea imports were 354.14 thousand tonnes worth USD 210.94 million in 2021 (FAOStat 2021, via BJAR) — most chhola eaten here is imported. Different years, different sources: do not merge them into one figure.",
 bBn:"২০২২–২৩-এ বাংলাদেশে ছোলা হয়েছে প্রায় ৪.০৪ হাজার হেক্টরে, ফলন প্রায় ৪.৬৭ হাজার টন, গড় ১.১৬ টন/হেক্টর (BBS 2023, BJAR সূত্রে)। বিপরীতে ২০২১ সালে শুকনো ছোলা আমদানি ৩৫৪.১৪ হাজার টন, মূল্য ২১০.৯৪ মিলিয়ন মার্কিন ডলার (FAOStat 2021, BJAR সূত্রে) — এখানে খাওয়া ছোলার বেশিরভাগই আমদানি। আলাদা বছর, আলাদা উৎস: এক সংখ্যায় মেশাবেন না।",
 src:"BJAR 50(2) June 2025; BBS 2023; FAOStat 2021"},
{tEn:"Sow 20 Nov – 10 Dec",tBn:"বুনুন ২০ নভেম্বর – ১০ ডিসেম্বর",
 bEn:"BAMIS gives the sowing window as 20 November–10 December (5–25 Agrahayan). In the Barind, sowing is earlier — late October to early November. A 2025 BARI/SAU sowing-window study found 20 November sowing maximised yield against 30 November and 10 December; late sowing cut yield, BARI Chola-11 was more resilient to delay, and Chola-5 did better at the optimal date.",
 bBn:"BAMIS অনুযায়ী বোনার সময় ২০ নভেম্বর–১০ ডিসেম্বর (৫–২৫ অগ্রহায়ণ)। বরেন্দ্র অঞ্চলে বোনা হয় আগেভাগে — অক্টোবরের শেষ থেকে নভেম্বরের শুরু। ২০২৫ সালের BARI/SAU গবেষণায় ৩০ নভেম্বর ও ১০ ডিসেম্বরের তুলনায় ২০ নভেম্বরে বুনলে ফলন সর্বোচ্চ; দেরিতে বুনলে ফলন কমে, বারি ছোলা-১১ দেরি বেশি সহ্য করে, আর ছোলা-৫ সঠিক সময়ে ভালো করে।",
 src:"BAMIS; Agro News Today (Barind); BARI/SAU sowing-window study 2025"},
{tEn:"Rows, spacing, seed rate",tBn:"সারি, দূরত্ব, বীজের হার",
 bEn:"BAMIS: rows 40 cm apart, seeds 5–6 cm apart in the row, sown 2–3 cm deep. Seed rate (Agro News Today summary): 45–50 kg/ha in rows, 50–60 kg/ha broadcast. The planner below uses exactly those two ranges.",
 bBn:"BAMIS: সারি থেকে সারি ৪০ সেমি, সারিতে বীজ থেকে বীজ ৫–৬ সেমি, গভীরতা ২–৩ সেমি। বীজের হার (Agro News Today সারসংক্ষেপ): সারিতে বুনলে ৪৫–৫০ কেজি/হেক্টর, ছিটিয়ে বুনলে ৫০–৬০ কেজি/হেক্টর। নিচের পরিকল্পনায় ঠিক এই দুই হারই ব্যবহার করা হয়েছে।",
 src:"BAMIS; Agro News Today variety summary"},
{tEn:"Improved varieties spread, then faded",tBn:"উন্নত জাত ছড়াল, তারপর ম্লান",
 bEn:"Improved BARI Chola-2, -3, -4, -5 and -6 were adopted in the late 1980s–90s (BJAR). BAMIS lists BARI Chola-2 to -9, Binchola-1 to -3, Nishchola-4 to -8, Hyprochola and BSMRU-1. A list is not adoption — area still fell to 5.8% of the 1984–93 base by 2014–23.",
 bBn:"উন্নত বারি ছোলা-২, -৩, -৪, -৫ ও -৬ গৃহীত হয় ১৯৮০-র শেষ থেকে ৯০-এর দশকে (BJAR)। BAMIS-এর তালিকায় বারি ছোলা-২ থেকে -৯, বিনছোলা-১ থেকে -৩, নিশছোলা-৪ থেকে -৮, হাইপ্রছোলা ও BSMRU-১। তালিকা মানেই গ্রহণ নয় — জমি তবু ২০১৪–২৩-এ ১৯৮৪–৯৩ ভিত্তির ৫.৮%-এ নেমেছে।",
 src:"BJAR 50(2) June 2025; BAMIS"},
{tEn:"Early Chola-11; a trial-only 2.42",tBn:"আগাম ছোলা-১১; পরীক্ষার ২.৪২",
 bEn:"BARI Chola-11 is early: 100–106 days to maturity, 47–55 days to 50% flowering, 49–57 cm tall, 37–50 pods/plant, 100-seed weight 19.5–20.6 g, yield 1,200–1,500 kg/ha, and it fits a rice–rice pattern (Aktar-Uz-Zaman et al. 2023, trials 2014–15 to 2017–18). Separately, a 2024 Rajshahi University trial recorded BARI Chola-9 at 2.42 t/ha — that is one trial's result, NOT a national average (the national figure above is 1.16 t/ha).",
 bBn:"বারি ছোলা-১১ আগাম জাত: পাকতে ১০০–১০৬ দিন, ৫০% ফুল আসতে ৪৭–৫৫ দিন, উচ্চতা ৪৯–৫৭ সেমি, গাছে শুঁটি ৩৭–৫০টি, ১০০ বীজের ওজন ১৯.৫–২০.৬ গ্রাম, ফলন ১,২০০–১,৫০০ কেজি/হেক্টর, ধান–ধান ফসলচক্রে মানানসই (Aktar-Uz-Zaman et al. 2023, পরীক্ষা ২০১৪–১৫ থেকে ২০১৭–১৮)। আলাদাভাবে, ২০২৪ সালের রাজশাহী বিশ্ববিদ্যালয়ের পরীক্ষায় বারি ছোলা-৯ দিয়েছে ২.৪২ টন/হেক্টর — এটি একটি পরীক্ষার ফল, জাতীয় গড় নয় (জাতীয় গড় উপরে ১.১৬ টন/হেক্টর)।",
 src:"Aktar-Uz-Zaman et al. 2023; Rajshahi University trial 2024"},
{tEn:"Nutrition: dry ≠ cooked",tBn:"পুষ্টি: শুকনো ≠ রান্না",
 bEn:"USDA FoodData Central, raw mature seeds per 100 g (FDC 173756): 378 kcal, protein 20.5 g, fat 6.04 g, carbohydrate 63 g, fibre 12.2 g, sugars 10.7 g, folate 557 mcg. Boiled cooked chickpeas per 100 g (FDC 173757): 164 kcal, protein 8.86 g, fibre 7.6 g. Cooked seeds carry absorbed water, so dry and cooked figures are NOT comparable gram-for-gram — the scaler keeps them apart.",
 bBn:"USDA FoodData Central, কাঁচা পরিপক্ব বীজ প্রতি ১০০ গ্রামে (FDC 173756): ৩৭৮ কিলোক্যালরি, প্রোটিন ২০.৫ গ্রাম, চর্বি ৬.০৪ গ্রাম, শর্করা ৬৩ গ্রাম, আঁশ ১২.২ গ্রাম, চিনি ১০.৭ গ্রাম, ফোলেট ৫৫৭ মাইক্রোগ্রাম। সেদ্ধ রান্না ছোলা প্রতি ১০০ গ্রামে (FDC 173757): ১৬৪ কিলোক্যালরি, প্রোটিন ৮.৮৬ গ্রাম, আঁশ ৭.৬ গ্রাম। রান্না বীজে পানি ঢোকে, তাই শুকনো ও রান্নার সংখ্যা গ্রামে-গ্রামে তুলনীয় নয় — হিসাবকারী এদের আলাদা রাখে।",
 src:"USDA FoodData Central 173756 (raw) & 173757 (boiled)"}];
/* tags only where a source supports them: early / barind / wilt / high */
const VARIETIES=[
{name:"BARI Chola-2 (Baral)",bn:"বারি ছোলা-২ (বরাল)",tags:["wilt"],maturity:[120,130],
 dEn:"1,000-seed weight 140–150 g, dal cooks in 30–35 min, protein 23–27%, matures 120–130 days, yield 1.3–1.6 t/ha, wilt resistant.",
 dBn:"১০০০ বীজের ওজন ১৪০–১৫০ গ্রাম, ডাল রান্না ৩০–৩৫ মিনিটে, প্রোটিন ২৩–২৭%, পাকতে ১২০–১৩০ দিন, ফলন ১.৩–১.৬ টন/হেক্টর, ঢলে-পড়া (উইল্ট) রোগ প্রতিরোধী।",
 src:"Agro News Today variety summary"},
{name:"BARI Chola-3 (Barendra)",bn:"বারি ছোলা-৩ (বারেন্দ্র)",tags:["barind","high"],maturity:[115,125],
 dEn:"1,000-seed weight 185–195 g, dal cooks in 40–44 min, protein 23–26%, matures 115–125 days, suited to the Barind, yield 1.8–2.0 t/ha.",
 dBn:"১০০০ বীজের ওজন ১৮৫–১৯৫ গ্রাম, ডাল রান্না ৪০–৪৪ মিনিটে, প্রোটিন ২৩–২৬%, পাকতে ১১৫–১২৫ দিন, বরেন্দ্র অঞ্চলের উপযোগী, ফলন ১.৮–২.০ টন/হেক্টর।",
 src:"Agro News Today variety summary"},
{name:"BARI Chola-4 (Jorafool)",bn:"বারি ছোলা-৪ (জোড়াফুল)",tags:["wilt","high"],maturity:[120,125],
 dEn:"1,000-seed weight 132–138 g, plants 50–60 cm, dal cooks in 32–38 min, protein 18–21%, matures 120–125 days, yield 1.9–2.0 t/ha, fusarium wilt resistant.",
 dBn:"১০০০ বীজের ওজন ১৩২–১৩৮ গ্রাম, গাছ ৫০–৬০ সেমি, ডাল রান্না ৩২–৩৮ মিনিটে, প্রোটিন ১৮–২১%, পাকতে ১২০–১২৫ দিন, ফলন ১.৯–২.০ টন/হেক্টর, ফিউজারিয়াম উইল্ট প্রতিরোধী।",
 src:"Agro News Today variety summary"},
{name:"BARI Chola-5",bn:"বারি ছোলা-৫",tags:[],maturity:null,
 dEn:"One of the improved varieties adopted in the late 1980s–90s (BJAR). In the 2025 BARI/SAU sowing-window study it performed better at the optimal sowing date, while Chola-11 coped better with delay. No maturity range is given in our sources, so the planner will not invent a harvest window for it.",
 dBn:"১৯৮০-র শেষ–৯০-এর দশকে গৃহীত উন্নত জাতগুলোর একটি (BJAR)। ২০২৫ সালের BARI/SAU গবেষণায় সঠিক সময়ে বুনলে এটি ভালো করেছে, দেরিতে ছোলা-১১ বেশি টিকেছে। আমাদের উৎসে এর পাকার সময় দেওয়া নেই, তাই পরিকল্পনা এর জন্য তোলার সময় বানাবে না।",
 src:"BJAR 50(2) June 2025; BARI/SAU study 2025"},
{name:"BARI Chola-9",bn:"বারি ছোলা-৯",tags:["high"],maturity:null,
 dEn:"Listed by BAMIS among BARI Chola-2 to -9. A 2024 Rajshahi University trial measured its seed yield at 2.42 t/ha in that trial only — not a national or guaranteed figure. No maturity range in our sources.",
 dBn:"BAMIS-এর বারি ছোলা-২ থেকে -৯ তালিকায় আছে। ২০২৪ সালের রাজশাহী বিশ্ববিদ্যালয়ের পরীক্ষায় বীজের ফলন মাপা হয়েছে ২.৪২ টন/হেক্টর — শুধু ওই পরীক্ষায়, জাতীয় বা নিশ্চিত সংখ্যা নয়। আমাদের উৎসে পাকার সময় নেই।",
 src:"BAMIS; Rajshahi University trial 2024"},
{name:"BARI Chola-11",bn:"বারি ছোলা-১১",tags:["early"],maturity:[100,106],
 dEn:"Early variety: matures in 100–106 days, 47–55 days to 50% flowering, 49–57 cm tall, 37–50 pods/plant, 100-seed weight 19.5–20.6 g, yield 1,200–1,500 kg/ha, fits a rice–rice pattern. More resilient to late sowing in the 2025 study.",
 dBn:"আগাম জাত: পাকতে ১০০–১০৬ দিন, ৫০% ফুল ৪৭–৫৫ দিনে, উচ্চতা ৪৯–৫৭ সেমি, গাছে শুঁটি ৩৭–৫০টি, ১০০ বীজের ওজন ১৯.৫–২০.৬ গ্রাম, ফলন ১,২০০–১,৫০০ কেজি/হেক্টর, ধান–ধান চক্রে মানানসই। ২০২৫ সালের গবেষণায় দেরিতে বোনা বেশি সহ্য করেছে।",
 src:"Aktar-Uz-Zaman et al. 2023; BARI/SAU study 2025"}];
const OTHER_VARIETIES=["BARI Chola-6","BARI Chola-7","BARI Chola-8",
 "Binchola-1","Binchola-2","Binchola-3",
 "Nishchola-4","Nishchola-5","Nishchola-6","Nishchola-7","Nishchola-8",
 "Hyprochola","BSMRU-1"];
const NUTRI={
 dry:{kcal:378,protein:20.5,fat:6.04,carb:63,fiber:12.2,sugars:10.7,folate:557},
 cooked:{kcal:164,protein:8.86,fiber:7.6}};
/* 1 acre = 100 decimal, 1 ha = 247.105 decimal, 1 bigha = 33 decimal (BD standard used across the factory) */
const AREA_HA={decimal:0.00404686,bigha:0.133546,acre:0.404686,hectare:1};
const SEED_RATE={row:[45,50],broadcast:[50,60]}; /* kg/ha, Agro News Today */
const YIELD_SCENARIOS=[ /* kg/ha, each labelled, never averaged */
 {key:"national",low:1160,high:1160},
 {key:"chola2",low:1300,high:1600},
 {key:"chola34",low:1800,high:2000},
 {key:"chola11",low:1200,high:1500}];
function isNum(x){return typeof x==="number"&&isFinite(x);}
function nutrition(grams,form){
  if(!isNum(grams)||grams<1||grams>5000)return{error:"grams"};
  if(!(form in NUTRI))return{error:"form"};
  const f=grams/100,r={grams,form};
  for(const k in NUTRI[form])r[k]=Math.round(NUTRI[form][k]*f*10)/10;
  r.kcal=Math.round(NUTRI[form].kcal*f);
  return r;
}
function planner(area,unit,method){
  if(!isNum(area)||area<=0||area>100000)return{error:"area"};
  if(!(unit in AREA_HA))return{error:"unit"};
  if(!(method in SEED_RATE))return{error:"method"};
  const ha=area*AREA_HA[unit];
  const r1=x=>Math.round(x*10)/10;
  return{ha:Math.round(ha*10000)/10000,method,
    seedLowKg:r1(ha*SEED_RATE[method][0]),
    seedHighKg:r1(ha*SEED_RATE[method][1]),
    yields:YIELD_SCENARIOS.map(s=>({key:s.key,
      lowKg:Math.round(ha*s.low),highKg:Math.round(ha*s.high)}))};
}
function addDays(iso,days){
  const d=new Date(iso+"T00:00:00Z");
  if(isNaN(d))return null;
  d.setUTCDate(d.getUTCDate()+days);
  return d.toISOString().slice(0,10);
}
function validISO(s){
  if(typeof s!=="string"||!/^\d{4}-\d{2}-\d{2}$/.test(s))return false;
  const d=new Date(s+"T00:00:00Z");
  return !isNaN(d)&&d.toISOString().slice(0,10)===s;
}
/* BAMIS window 20 Nov–10 Dec; Barind earlier (late Oct–early Nov, taken as
   20 Oct–10 Nov); 2025 study: later than 10 Dec reduces yield. */
function sowingFlag(iso){
  if(!validISO(iso))return{error:"date"};
  const md=iso.slice(5);
  let status;
  if(md>="11-20"&&md<="12-10")status="in";
  else if(md>="10-20"&&md<="11-10")status="barind-early";
  else if(md>"12-10")status="late";
  else status="off";
  return{status,inWindow:status==="in"};
}
function harvestWindow(sowISO,varietyName){
  if(!validISO(sowISO))return{error:"date"};
  const v=VARIETIES.find(x=>x.name===varietyName);
  if(!v)return{error:"variety"};
  if(!v.maturity)return{error:"maturity",variety:v.name};
  return{variety:v.name,maturity:v.maturity,
    start:addDays(sowISO,v.maturity[0]),end:addDays(sowISO,v.maturity[1])};
}
function validateLog(e,todayISO){
  if(!e||typeof e.place!=="string"||!e.place.trim()||e.place.trim().length>80)return{error:"place"};
  if(!validISO(e.date))return{error:"date"};
  if(todayISO&&e.date>todayISO)return{error:"future"};
  if(!isNum(e.kg)||e.kg<=0||e.kg>100000)return{error:"kg"};
  if(e.use&&String(e.use).length>40)return{error:"use"};
  return{ok:true,entry:{place:e.place.trim(),date:e.date,kg:e.kg,use:(e.use||"").trim()}};
}
function logSummary(list){
  if(!Array.isArray(list)||!list.length)return{count:0,totalKg:0,places:0};
  const total=list.reduce((s,e)=>s+(isNum(e.kg)?e.kg:0),0);
  return{count:list.length,totalKg:Math.round(total*10)/10,
    places:new Set(list.map(e=>e.place)).size};
}
const QUIZ=[
{qEn:"Chickpea's scientific name?",qBn:"ছোলার বৈজ্ঞানিক নাম কী?",oEn:["Cicer arietinum","Lens culinaris","Vigna radiata"],oBn:["Cicer arietinum","Lens culinaris","Vigna radiata"],a:0,
 eEn:"Cicer arietinum, a rabi (winter) pulse.",eBn:"Cicer arietinum, রবি (শীতকালীন) ডাল।"},
{qEn:"BAMIS sowing window for chickpea?",qBn:"BAMIS অনুযায়ী ছোলা বোনার সময়?",oEn:["April–May","20 Nov – 10 Dec","July–August"],oBn:["এপ্রিল–মে","২০ নভেম্বর – ১০ ডিসেম্বর","জুলাই–আগস্ট"],a:1,
 eEn:"20 November–10 December (5–25 Agrahayan); Barind sows earlier.",eBn:"২০ নভেম্বর–১০ ডিসেম্বর (৫–২৫ অগ্রহায়ণ); বরেন্দ্রে আগেভাগে।"},
{qEn:"2022–23 national average yield (BBS via BJAR)?",qBn:"২০২২–২৩-এ জাতীয় গড় ফলন (BBS, BJAR সূত্রে)?",oEn:["2.42 t/ha","1.16 t/ha","0.724 t/ha"],oBn:["২.৪২ টন/হেক্টর","১.১৬ টন/হেক্টর","০.৭২৪ টন/হেক্টর"],a:1,
 eEn:"1.16 t/ha nationally; 2.42 was one Rajshahi trial, 0.724 the 1984–93 base.",eBn:"জাতীয়ভাবে ১.১৬ টন/হেক্টর; ২.৪২ একটি রাজশাহী পরীক্ষার, ০.৭২৪ ছিল ১৯৮৪–৯৩ ভিত্তি।"},
{qEn:"By 2014–23, chickpea area vs the 1984–93 base?",qBn:"২০১৪–২৩-এ ছোলার জমি ১৯৮৪–৯৩ ভিত্তির কত?",oEn:["58%","5.8%","86%"],oBn:["৫৮%","৫.৮%","৮৬%"],a:1,
 eEn:"Only 5.8% of the base area (production 8.6%).",eBn:"ভিত্তির মাত্র ৫.৮% (উৎপাদন ৮.৬%)।"},
{qEn:"Seed rate when sown in rows?",qBn:"সারিতে বুনলে বীজের হার?",oEn:["45–50 kg/ha","50–60 kg/ha","10–15 kg/ha"],oBn:["৪৫–৫০ কেজি/হেক্টর","৫০–৬০ কেজি/হেক্টর","১০–১৫ কেজি/হেক্টর"],a:0,
 eEn:"45–50 kg/ha in rows; 50–60 kg/ha broadcast.",eBn:"সারিতে ৪৫–৫০ কেজি/হেক্টর; ছিটিয়ে ৫০–৬০ কেজি/হেক্টর।"},
{qEn:"Which variety is the early one (100–106 days)?",qBn:"কোন জাতটি আগাম (১০০–১০৬ দিন)?",oEn:["BARI Chola-3","BARI Chola-11","BARI Chola-4"],oBn:["বারি ছোলা-৩","বারি ছোলা-১১","বারি ছোলা-৪"],a:1,
 eEn:"BARI Chola-11, fits a rice–rice pattern.",eBn:"বারি ছোলা-১১, ধান–ধান চক্রে মানানসই।"},
{qEn:"Which variety suits the Barind (Barendra)?",qBn:"বরেন্দ্র অঞ্চলের উপযোগী জাত কোনটি?",oEn:["BARI Chola-3","BARI Chola-2","BARI Chola-9"],oBn:["বারি ছোলা-৩","বারি ছোলা-২","বারি ছোলা-৯"],a:0,
 eEn:"BARI Chola-3 (Barendra), 1.8–2.0 t/ha in the summary.",eBn:"বারি ছোলা-৩ (বারেন্দ্র), সারসংক্ষেপে ১.৮–২.০ টন/হেক্টর।"},
{qEn:"USDA protein in 100 g raw dry chickpea?",qBn:"USDA অনুযায়ী ১০০ গ্রাম কাঁচা শুকনো ছোলায় প্রোটিন?",oEn:["8.86 g","20.5 g","63 g"],oBn:["৮.৮৬ গ্রাম","২০.৫ গ্রাম","৬৩ গ্রাম"],a:1,
 eEn:"20.5 g dry (FDC 173756); 8.86 g is the boiled figure — not comparable.",eBn:"শুকনোয় ২০.৫ গ্রাম (FDC 173756); ৮.৮৬ গ্রাম সেদ্ধের — তুলনীয় নয়।"}];
function scoreQuiz(answers){
  if(!Array.isArray(answers))return{error:"answers"};
  let score=0;
  QUIZ.forEach((q,i)=>{if(answers[i]===q.a)score++;});
  return{score,total:QUIZ.length};
}
function bnDigits(s){return String(s).replace(/[0-9]/g,d=>"০১২৩৪৫৬৭৮৯"[d]);}
function fmt(n,lang){
  const s=Number(n).toLocaleString("en-IN",{maximumFractionDigits:1});
  return lang==="bn"?bnDigits(s):s;
}
const Core={FACTS,VARIETIES,OTHER_VARIETIES,NUTRI,AREA_HA,SEED_RATE,
  YIELD_SCENARIOS,QUIZ,nutrition,planner,sowingFlag,harvestWindow,
  validateLog,logSummary,scoreQuiz,bnDigits,fmt};
if(typeof module!=="undefined"&&module.exports)module.exports=Core;
if(typeof window!=="undefined")window.Core=Core;
