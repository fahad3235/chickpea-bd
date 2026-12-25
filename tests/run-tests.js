"use strict";
const C=require("../js/core.js");
let pass=0,fail=0;
const eq=(n,a,b)=>{const ok=JSON.stringify(a)===JSON.stringify(b);ok?pass++:fail++;console.log(ok?"ok":"FAIL",n,ok?"":`got ${JSON.stringify(a)} want ${JSON.stringify(b)}`);};
const ok=(n,v)=>eq(n,!!v,true);
// data integrity
eq("8 facts",C.FACTS.length,8);
ok("facts bilingual+sourced",C.FACTS.every(f=>f.tEn&&f.tBn&&f.bEn&&f.bBn&&f.src));
eq("6 detailed varieties",C.VARIETIES.length,6);
ok("variety fields",C.VARIETIES.every(v=>v.name&&v.bn&&v.dEn&&v.dBn&&v.src&&Array.isArray(v.tags)));
eq("13 other varieties",C.OTHER_VARIETIES.length,13);
ok("tags sourced set only",C.VARIETIES.every(v=>v.tags.every(t=>["early","barind","wilt","high"].includes(t))));
eq("early is Chola-11 only",C.VARIETIES.filter(v=>v.tags.includes("early")).map(v=>v.name),["BARI Chola-11"]);
eq("barind is Chola-3 only",C.VARIETIES.filter(v=>v.tags.includes("barind")).map(v=>v.name),["BARI Chola-3 (Barendra)"]);
eq("8 quiz",C.QUIZ.length,8);
ok("quiz answers in range",C.QUIZ.every(q=>q.a>=0&&q.a<3&&q.oEn.length===3&&q.oBn.length===3&&q.qBn&&q.eBn));
// nutrition hand-verified from USDA per-100g
const d=C.nutrition(100,"dry");
eq("dry 100g kcal",d.kcal,378);eq("dry protein",d.protein,20.5);
eq("dry fibre",d.fiber,12.2);eq("dry folate",d.folate,557);eq("dry carb",d.carb,63);
const c2=C.nutrition(200,"cooked");
eq("cooked 200g kcal",c2.kcal,328);eq("cooked 200g protein",c2.protein,17.7);
eq("cooked 200g fibre",c2.fiber,15.2);
ok("cooked has no dry-only fields",!("folate" in c2)&&!("carb" in c2));
eq("0g error",C.nutrition(0,"dry").error,"grams");
eq("huge error",C.nutrition(99999,"dry").error,"grams");
eq("NaN error",C.nutrition(NaN,"dry").error,"grams");
eq("bad form",C.nutrition(100,"fried").error,"form");
// planner hand-verified: 1 bigha = 33 decimal = 0.133546 ha
const p=C.planner(1,"bigha","row");
eq("1 bigha ha",p.ha,0.1335);
eq("row seed 45-50kg/ha",[p.seedLowKg,p.seedHighKg],[6,6.7]);
eq("national yield kg",[p.yields[0].lowKg,p.yields[0].highKg],[155,155]);
eq("chola34 yield kg",[p.yields[2].lowKg,p.yields[2].highKg],[240,267]);
const ph=C.planner(1,"hectare","broadcast");
eq("broadcast seed 1ha",[ph.seedLowKg,ph.seedHighKg],[50,60]);
eq("scenario keys separate",ph.yields.map(y=>y.key),["national","chola2","chola34","chola11"]);
eq("1ha yields",ph.yields.map(y=>[y.lowKg,y.highKg]),[[1160,1160],[1300,1600],[1800,2000],[1200,1500]]);
eq("acre ha",C.planner(1,"acre","row").ha,0.4047);
eq("100 decimal = 1 acre ha",C.planner(100,"decimal","row").ha,C.planner(1,"acre","row").ha);
eq("bad area",C.planner(0,"acre","row").error,"area");
eq("bad unit",C.planner(1,"kantha","row").error,"unit");
eq("bad method",C.planner(1,"acre","drill").error,"method");
// sowing flags
eq("20 Nov in",C.sowingFlag("2026-11-20").status,"in");
eq("10 Dec in",C.sowingFlag("2026-12-10").status,"in");
eq("1 Nov barind-early",C.sowingFlag("2026-11-01").status,"barind-early");
eq("15 Dec late",C.sowingFlag("2026-12-15").status,"late");
eq("15 Apr off",C.sowingFlag("2026-04-15").status,"off");
eq("bad sowing date",C.sowingFlag("20/11/2026").error,"date");
eq("impossible date",C.sowingFlag("2026-02-30").error,"date");
// harvest window: 2026-11-20 +100d = 2027-02-28, +106d = 2027-03-06
const w=C.harvestWindow("2026-11-20","BARI Chola-11");
eq("chola11 window",[w.start,w.end],["2027-02-28","2027-03-06"]);
eq("chola2 maturity",C.harvestWindow("2026-11-20","BARI Chola-2 (Baral)").maturity,[120,130]);
eq("no invented maturity",C.harvestWindow("2026-11-20","BARI Chola-5").error,"maturity");
eq("unknown variety",C.harvestWindow("2026-11-20","BARI Chola-99").error,"variety");
// log validation
eq("log ok",C.validateLog({place:" Rajshahi ",date:"2026-03-01",kg:120,use:"sale"},"2026-12-25").entry.place,"Rajshahi");
eq("log no place",C.validateLog({place:"",date:"2026-03-01",kg:5},"2026-12-25").error,"place");
eq("log future",C.validateLog({place:"X",date:"2999-01-01",kg:5},"2026-12-25").error,"future");
eq("log bad kg",C.validateLog({place:"X",date:"2026-03-01",kg:-1},"2026-12-25").error,"kg");
eq("log kg cap",C.validateLog({place:"X",date:"2026-03-01",kg:100001},"2026-12-25").error,"kg");
eq("summary",C.logSummary([{place:"A",kg:10},{place:"B",kg:5.5},{place:"A",kg:2}]),{count:3,totalKg:17.5,places:2});
eq("summary empty",C.logSummary([]),{count:0,totalKg:0,places:0});
// quiz + digits
eq("quiz perfect",C.scoreQuiz(C.QUIZ.map(q=>q.a)).score,8);
eq("quiz zero",C.scoreQuiz(C.QUIZ.map(q=>(q.a+1)%3)).score,0);
eq("bn digits",C.bnDigits("743"),"৭৪৩");
eq("fmt bn",C.fmt(1160,"bn"),"১,১৬০");
eq("fmt en",C.fmt(1160,"en"),"1,160");
console.log(`UNIT ${pass}/${pass+fail}`);
process.exit(fail?1:0);
