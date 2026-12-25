"use strict";
const C=window.Core;
let lang=localStorage.getItem("chickpea-lang")||"en";
let tab="guide";
const T={
 en:{sub:"Chhola (Cicer arietinum) — Bangladesh's shrinking rabi pulse, offline bilingual guide",
  tabs:{guide:"Guide",varieties:"Varieties",planner:"Planner",log:"Harvest log",quiz:"Quiz"},
  warn:"Figures here come from different sources and years (national average, variety summaries, single trials, USDA). They are labelled and must never be averaged into one number. This app is an educational guide, not agronomic or medical advice.",
  nutri:"Nutrition scaler (USDA FoodData Central, reference only)",grams:"Grams",form:"Form",
  dry:"Dry raw seeds (FDC 173756)",cooked:"Cooked, boiled (FDC 173757)",
  nutriNote:"Dry and cooked are NOT comparable gram-for-gram: cooked seeds carry absorbed water.",
  calc:"Calculate",search:"Search varieties…",all:"All",early:"Early",barind:"Barind",wilt:"Wilt resistant",high:"High yield (sourced)",
  others:"Also listed by BAMIS (no detail in our sources)",
  plan:"Sowing planner",area:"Area",unit:"Unit",method:"Sowing method",rowM:"In rows (45–50 kg/ha)",bcM:"Broadcast (50–60 kg/ha)",
  sowDate:"Sowing date",variety:"Variety (for harvest window)",
  planNote:"Seed rate: rows 45–50, broadcast 50–60 kg/ha (Agro News Today). Rows 40 cm, seeds 5–6 cm apart, 2–3 cm deep (BAMIS). Yield scenarios are labelled by source and must not be averaged.",
  scen:{national:"National average 1.16 t/ha (BBS 2022–23 via BJAR)",
        chola2:"BARI Chola-2 range 1.3–1.6 t/ha (Agro News Today)",
        chola34:"BARI Chola-3 / -4 range 1.8–2.0 t/ha (Agro News Today)",
        chola11:"BARI Chola-11 range 1.2–1.5 t/ha (Aktar-Uz-Zaman et al. 2023)"},
  sowIn:"Inside the BAMIS window (20 Nov–10 Dec). The 2025 study found 20 Nov best; later sowing cut yield.",
  sowEarly:"Barind-early window (late Oct–early Nov). Outside Barind, BAMIS says 20 Nov–10 Dec.",
  sowLate:"After 10 Dec: late sowing reduced yield in the 2025 BARI/SAU study (Chola-11 coped best).",
  sowOff:"Outside the BAMIS window (20 Nov–10 Dec) and the Barind-early window.",
  harvest:"Harvest window by variety maturity",noMat:"No maturity range in our sources for this variety — no window invented.",
  log:"Harvest / kitchen log",place:"Place",date:"Date",kg:"Kg",use:"Use (home / sale / seed / dal)",add:"Add entry",
  empty:"Nothing here yet.",emptyLog:"No log entries yet. Add your first one above.",
  exp:"Export JSON",imp:"Import JSON",erase:"Erase all",
  quiz:"Quiz — 8 questions from the verified facts",score:"Score",best:"Best",
  foot:"Chickpea BD · Factory run #743 · Sources labelled on every fact · Works fully offline, zero network requests.",
  err:"Please check the highlighted values and try again."},
 bn:{sub:"ছোলা (Cicer arietinum) — বাংলাদেশের সঙ্কুচিত রবি ডাল, অফলাইন দ্বিভাষিক গাইড",
  tabs:{guide:"গাইড",varieties:"জাত",planner:"পরিকল্পনা",log:"ফসল খাতা",quiz:"কুইজ"},
  warn:"এখানকার সংখ্যা আলাদা উৎস ও বছরের (জাতীয় গড়, জাতের সারসংক্ষেপ, একক পরীক্ষা, USDA)। প্রতিটিতে উৎস দেওয়া — কখনো গড় করে এক সংখ্যা বানাবেন না। এই অ্যাপ শিক্ষামূলক গাইড, কৃষি বা চিকিৎসা পরামর্শ নয়।",
  nutri:"পুষ্টি হিসাব (USDA FoodData Central, শুধু রেফারেন্স)",grams:"গ্রাম",form:"ধরন",
  dry:"শুকনো কাঁচা বীজ (FDC 173756)",cooked:"সেদ্ধ রান্না (FDC 173757)",
  nutriNote:"শুকনো ও রান্না গ্রামে-গ্রামে তুলনীয় নয়: রান্না বীজে পানি ঢুকে থাকে।",
  calc:"হিসাব করুন",search:"জাত খুঁজুন…",all:"সব",early:"আগাম",barind:"বরেন্দ্র",wilt:"উইল্ট প্রতিরোধী",high:"বেশি ফলন (উৎসসহ)",
  others:"BAMIS-এর তালিকায় আরও আছে (আমাদের উৎসে বিস্তারিত নেই)",
  plan:"বোনার পরিকল্পনা",area:"জমি",unit:"একক",method:"বোনার পদ্ধতি",rowM:"সারিতে (৪৫–৫০ কেজি/হেক্টর)",bcM:"ছিটিয়ে (৫০–৬০ কেজি/হেক্টর)",
  sowDate:"বোনার তারিখ",variety:"জাত (তোলার সময়ের জন্য)",
  planNote:"বীজের হার: সারিতে ৪৫–৫০, ছিটিয়ে ৫০–৬০ কেজি/হেক্টর (Agro News Today)। সারি ৪০ সেমি, বীজ ৫–৬ সেমি দূরে, ২–৩ সেমি গভীরে (BAMIS)। ফলনের হিসাব উৎস অনুযায়ী আলাদা — গড় করবেন না।",
  scen:{national:"জাতীয় গড় ১.১৬ টন/হেক্টর (BBS ২০২২–২৩, BJAR সূত্রে)",
        chola2:"বারি ছোলা-২-এর হার ১.৩–১.৬ টন/হেক্টর (Agro News Today)",
        chola34:"বারি ছোলা-৩ / -৪-এর হার ১.৮–২.০ টন/হেক্টর (Agro News Today)",
        chola11:"বারি ছোলা-১১-এর হার ১.২–১.৫ টন/হেক্টর (Aktar-Uz-Zaman et al. 2023)"},
  sowIn:"BAMIS-এর সময়ের মধ্যে (২০ নভেম্বর–১০ ডিসেম্বর)। ২০২৫ সালের গবেষণায় ২০ নভেম্বর সেরা; দেরিতে ফলন কমেছে।",
  sowEarly:"বরেন্দ্রের আগাম সময় (অক্টোবরের শেষ–নভেম্বরের শুরু)। বরেন্দ্রের বাইরে BAMIS বলে ২০ নভেম্বর–১০ ডিসেম্বর।",
  sowLate:"১০ ডিসেম্বরের পরে: ২০২৫ সালের BARI/SAU গবেষণায় দেরিতে বুনলে ফলন কমেছে (ছোলা-১১ সবচেয়ে বেশি টিকেছে)।",
  sowOff:"BAMIS-এর সময় (২০ নভেম্বর–১০ ডিসেম্বর) ও বরেন্দ্রের আগাম সময় — দুটোরই বাইরে।",
  harvest:"জাতের পাকার সময় অনুযায়ী তোলার সময়",noMat:"আমাদের উৎসে এই জাতের পাকার সময় নেই — সময় বানানো হয়নি।",
  log:"ফসল / রান্নাঘরের খাতা",place:"জায়গা",date:"তারিখ",kg:"কেজি",use:"ব্যবহার (বাড়ি / বিক্রি / বীজ / ডাল)",add:"যোগ করুন",
  empty:"এখানে এখনো কিছু নেই।",emptyLog:"এখনো কোনো এন্ট্রি নেই। উপরে প্রথমটি যোগ করুন।",
  exp:"JSON রপ্তানি",imp:"JSON আমদানি",erase:"সব মুছুন",
  quiz:"কুইজ — যাচাই করা তথ্য থেকে ৮টি প্রশ্ন",score:"স্কোর",best:"সেরা",
  foot:"Chickpea BD · ফ্যাক্টরি রান #743 · প্রতিটি তথ্যে উৎস দেওয়া · সম্পূর্ণ অফলাইন, কোনো নেটওয়ার্ক অনুরোধ নয়।",
  err:"মানগুলো যাচাই করে আবার চেষ্টা করুন।"}};
const esc=s=>String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const $=id=>document.getElementById(id);
function render(){
  const t=T[lang];
  document.documentElement.lang=lang;
  $("subtitle").textContent=t.sub;
  $("langBtn").textContent=lang==="en"?"বাংলা":"English";
  $("foot").textContent=t.foot;
  $("tabs").innerHTML=Object.keys(t.tabs).map(k=>
    `<button type="button" role="tab" data-tab="${k}" aria-selected="${tab===k}">${t.tabs[k]}</button>`).join("");
  document.querySelectorAll("#tabs button").forEach(b=>b.onclick=()=>{tab=b.dataset.tab;render();});
  ({guide:renderGuide,varieties:renderVarieties,planner:renderPlanner,log:renderLog,quiz:renderQuiz})[tab]();
}
function renderGuide(){
  const t=T[lang];
  $("app").innerHTML=`<div class="card warn"><h2>⚠</h2><p>${esc(t.warn)}</p></div>
  <div class="grid">${C.FACTS.map(f=>`<article class="card"><h3>${esc(lang==="bn"?f.tBn:f.tEn)}</h3>
    <p>${esc(lang==="bn"?f.bBn:f.bEn)}</p><p class="src">${esc(f.src)}</p></article>`).join("")}</div>
  <div class="card"><h2>${esc(t.nutri)}</h2><p class="src">${esc(t.nutriNote)}</p>
    <label for="grams">${esc(t.grams)}</label><input id="grams" type="number" value="100" min="1" max="5000">
    <label for="nForm">${esc(t.form)}</label><select id="nForm">
      <option value="dry">${esc(t.dry)}</option><option value="cooked">${esc(t.cooked)}</option></select>
    <button class="act" id="nutriBtn" type="button">${esc(t.calc)}</button><div id="nutriOut"></div></div>`;
  $("nutriBtn").onclick=()=>{
    const r=C.nutrition(Number($("grams").value),$("nForm").value);
    if(r.error){$("nutriOut").innerHTML=`<div class="error">${esc(t.err)}</div>`;return;}
    const parts=[`${C.fmt(r.kcal,lang)} kcal`,`${C.fmt(r.protein,lang)} g protein`,`${C.fmt(r.fiber,lang)} g fibre`];
    if(r.form==="dry")parts.push(`${C.fmt(r.fat,lang)} g fat`,`${C.fmt(r.carb,lang)} g carbohydrate`,
      `${C.fmt(r.sugars,lang)} g sugars`,`${C.fmt(r.folate,lang)} mcg folate`);
    $("nutriOut").innerHTML=`<div class="result">${parts.join(" · ")}\n${esc(r.form==="dry"?t.dry:t.cooked)} — ${esc(t.nutriNote)}</div>`;
  };
}
let vFilter="all",vQuery="";
function renderVarieties(){
  const t=T[lang];
  const list=C.VARIETIES.filter(v=>(vFilter==="all"||v.tags.includes(vFilter))&&
    (v.name+" "+v.bn).toLowerCase().includes(vQuery.toLowerCase()));
  const others=C.OTHER_VARIETIES.filter(n=>n.toLowerCase().includes(vQuery.toLowerCase()));
  $("app").innerHTML=`<div class="card"><h2>${esc(t.tabs.varieties)}</h2>
   <label for="vQ">${esc(t.search)}</label><input id="vQ" type="search" value="${esc(vQuery)}">
   <div>${["all","early","barind","wilt","high"].map(k=>`<button class="act" type="button" data-f="${k}" ${vFilter===k?"":"style=\"opacity:.55\""}>${esc(t[k])}</button>`).join("")}</div></div>
   ${list.length?list.map(v=>`<article class="card"><h3>${esc(lang==="bn"?v.bn:v.name)}</h3><p>${esc(lang==="bn"?v.dBn:v.dEn)}</p><p class="src">${esc(v.src)}</p></article>`).join(""):`<p class="empty">${esc(t.empty)}</p>`}
   <div class="card"><h3>${esc(t.others)}</h3><p>${others.map(esc).join(" · ")||"—"}</p><p class="src">BAMIS</p></div>`;
  $("vQ").oninput=e=>{vQuery=e.target.value;const v=e.target.value;renderVarieties();const el=$("vQ");el.focus();el.setSelectionRange(v.length,v.length);};
  document.querySelectorAll("[data-f]").forEach(b=>b.onclick=()=>{vFilter=b.dataset.f;renderVarieties();});
}
function renderPlanner(){
  const t=T[lang];
  $("app").innerHTML=`<div class="card"><h2>${esc(t.plan)}</h2><p class="src">${esc(t.planNote)}</p>
   <label for="pArea">${esc(t.area)}</label><input id="pArea" type="number" value="1" min="0" step="any">
   <label for="pUnit">${esc(t.unit)}</label><select id="pUnit">
     <option value="decimal">decimal শতক</option><option value="bigha" selected>bigha বিঘা (33 decimal)</option>
     <option value="acre">acre একর</option><option value="hectare">hectare হেক্টর</option></select>
   <label for="pMethod">${esc(t.method)}</label><select id="pMethod">
     <option value="row">${esc(t.rowM)}</option><option value="broadcast">${esc(t.bcM)}</option></select>
   <label for="pDate">${esc(t.sowDate)}</label><input id="pDate" type="date" value="2026-11-20">
   <label for="pVar">${esc(t.variety)}</label><select id="pVar">
     ${C.VARIETIES.map(v=>`<option value="${esc(v.name)}">${esc(lang==="bn"?v.bn:v.name)}</option>`).join("")}</select>
   <button class="act" id="planBtn" type="button">${esc(t.calc)}</button><div id="planOut"></div></div>`;
  $("planBtn").onclick=()=>{
    const r=C.planner(Number($("pArea").value),$("pUnit").value,$("pMethod").value);
    const f=C.sowingFlag($("pDate").value);
    const w=C.harvestWindow($("pDate").value,$("pVar").value);
    if(r.error||f.error){$("planOut").innerHTML=`<div class="error">${esc(t.err)}</div>`;return;}
    const sowMsg={in:t.sowIn,"barind-early":t.sowEarly,late:t.sowLate,off:t.sowOff}[f.status];
    const lines=[`${C.fmt(r.ha,lang)} ha · seed ${C.fmt(r.seedLowKg,lang)}–${C.fmt(r.seedHighKg,lang)} kg`];
    r.yields.forEach(y=>lines.push(`${t.scen[y.key]}: ${y.lowKg===y.highKg?C.fmt(y.lowKg,lang):C.fmt(y.lowKg,lang)+"–"+C.fmt(y.highKg,lang)} kg`));
    lines.push(sowMsg);
    lines.push(w.error==="maturity"?t.noMat:`${t.harvest}: ${w.start} → ${w.end}`);
    $("planOut").innerHTML=`<div class="result">${lines.map(esc).join("\n")}</div>`;
  };
}
function getLog(){try{return JSON.parse(localStorage.getItem("chickpea-log"))||[];}catch(e){return[];}}
function renderLog(){
  const t=T[lang],list=getLog(),s=C.logSummary(list);
  $("app").innerHTML=`<div class="card"><h2>${esc(t.log)}</h2>
   <label for="lPlace">${esc(t.place)}</label><input id="lPlace" type="text" maxlength="80">
   <label for="lDate">${esc(t.date)}</label><input id="lDate" type="date">
   <label for="lKg">${esc(t.kg)}</label><input id="lKg" type="number" min="0" step="any">
   <label for="lUse">${esc(t.use)}</label><input id="lUse" type="text" maxlength="40">
   <button class="act" id="lAdd" type="button">${esc(t.add)}</button>
   <button class="act" id="lExp" type="button">${esc(t.exp)}</button>
   <button class="ghost" id="lErase" type="button">${esc(t.erase)}</button>
   <label for="lImp">${esc(t.imp)}</label><textarea id="lImp" rows="3"></textarea>
   <button class="act" id="lImpBtn" type="button">${esc(t.imp)}</button><div id="lOut"></div></div>
   ${list.length?`<div class="card"><p>${C.fmt(s.count,lang)} · ${C.fmt(s.totalKg,lang)} kg · ${C.fmt(s.places,lang)} place(s)</p>
     <table>${list.map((e,i)=>`<tr><td>${esc(e.place)}</td><td>${esc(e.date)}</td><td>${C.fmt(e.kg,lang)} kg</td><td>${esc(e.use||"")}</td>
     <td><button class="ghost" type="button" data-del="${i}">✕</button></td></tr>`).join("")}</table></div>`
     :`<p class="empty">${esc(t.emptyLog)}</p>`}`;
  $("lAdd").onclick=()=>{
    const today=new Date().toISOString().slice(0,10);
    const v=C.validateLog({place:$("lPlace").value,date:$("lDate").value,kg:Number($("lKg").value),use:$("lUse").value},today);
    if(v.error){$("lOut").innerHTML=`<div class="error">${esc(t.err)} (${esc(v.error)})</div>`;return;}
    const l=getLog();l.push(v.entry);localStorage.setItem("chickpea-log",JSON.stringify(l));renderLog();
  };
  document.querySelectorAll("[data-del]").forEach(b=>b.onclick=()=>{
    const l=getLog();l.splice(Number(b.dataset.del),1);localStorage.setItem("chickpea-log",JSON.stringify(l));renderLog();});
  $("lExp").onclick=()=>{$("lImp").value=JSON.stringify(getLog());};
  $("lImpBtn").onclick=()=>{
    try{const arr=JSON.parse($("lImp").value);if(!Array.isArray(arr))throw 0;
      const today=new Date().toISOString().slice(0,10);
      const clean=arr.map(e=>C.validateLog(e,today));
      if(clean.some(v=>v.error))throw 0;
      localStorage.setItem("chickpea-log",JSON.stringify(clean.map(v=>v.entry)));renderLog();
    }catch(e){$("lOut").innerHTML=`<div class="error">${esc(t.err)}</div>`;}
  };
  $("lErase").onclick=()=>{
    if(prompt("Type DELETE to erase all entries")==="DELETE"){localStorage.removeItem("chickpea-log");renderLog();}
  };
}
let answers=[];
function renderQuiz(){
  const t=T[lang];answers=[];
  const best=Number(localStorage.getItem("chickpea-best")||0);
  $("app").innerHTML=`<div class="card"><h2>${esc(t.quiz)}</h2><p class="src">${esc(t.best)}: ${C.fmt(best,lang)}/${C.fmt(C.QUIZ.length,lang)}</p></div>
  ${C.QUIZ.map((q,i)=>`<div class="card"><h3>${C.fmt(i+1,lang)}. ${esc(lang==="bn"?q.qBn:q.qEn)}</h3>
    ${(lang==="bn"?q.oBn:q.oEn).map((o,j)=>`<button class="opt" type="button" data-q="${i}" data-o="${j}">${esc(o)}</button>`).join("")}
    <p class="src" id="exp${i}"></p></div>`).join("")}<div id="quizOut"></div>`;
  document.querySelectorAll("[data-q]").forEach(b=>b.onclick=()=>{
    const i=Number(b.dataset.q),j=Number(b.dataset.o);
    if(answers[i]!==undefined)return;
    answers[i]=j;
    document.querySelectorAll(`[data-q="${i}"]`).forEach(x=>{
      x.classList.toggle("right",Number(x.dataset.o)===C.QUIZ[i].a);
      x.classList.toggle("wrong",Number(x.dataset.o)===j&&j!==C.QUIZ[i].a);});
    $("exp"+i).textContent=lang==="bn"?C.QUIZ[i].eBn:C.QUIZ[i].eEn;
    if(answers.filter(a=>a!==undefined).length===C.QUIZ.length){
      const r=C.scoreQuiz(answers);
      if(r.score>best)localStorage.setItem("chickpea-best",String(r.score));
      $("quizOut").innerHTML=`<div class="card result">${esc(t.score)}: ${C.fmt(r.score,lang)}/${C.fmt(r.total,lang)}</div>`;
    }
  });
}
$("langBtn").onclick=()=>{lang=lang==="en"?"bn":"en";localStorage.setItem("chickpea-lang",lang);render();};
render();
