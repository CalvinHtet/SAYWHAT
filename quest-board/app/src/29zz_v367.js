/* ---------- Cal 2026-12-07: a plan builder, a bigger library, and plans you can make your own ----------
   Cal: "Use a built in generator that has lots of different workout plans. Also allow the training tab to be fully customizable for
   whatever you need. Always save the workout data and reps and sets from previous days even if we delete a full workout plan or edit it
   to make it our own" (the history part is 29zz_v359.js), and (12-07) yes to a player's "Edit workout to custom add and create based on
   AI". Built in, no paid AI.
   A. Build a plan (Gym plans header): goal (Strength, Muscle, Lean & conditioning, Mobility & recovery), days a week (2 to 6), time (30,
      45 or 60 min) and equipment (Full gym, Dumbbells only, Bodyweight). It makes a program with a day per training day: 2 days Full
      Body A/B; 3 Full Body A/B/C (Push/Pull/Legs for Muscle in a gym); 4 Upper/Lower A/B; 5 Push/Pull/Legs/Upper/Lower; 6 Push/Pull/Legs
      A and B. Each day fills movement slots (squat, hinge, horizontal and vertical push and pull, lunge, arms, core ...) from the library
      the equipment allows, never the same exercise twice in a day, with sets and reps for the goal, trimmed to fit the time; Lean days
      end on a conditioning finisher, Mobility days are stretch and mobility flows. It shows a preview; Shuffle re-rolls the picks
      (A and B days differ where the library allows); Save adds the days as plan cards under My plans, above Gym plans.
   B. The library grows by 73 exercises (x7_*: dumbbell, bodyweight, machine and cable, conditioning, mobility), each with its muscle,
      what is logged (lb, reps, sec or min) and an emoji, in the EX format. They have no demonstration art, so they show their emoji.
   C. Every plan card has ✎. On one of yours: rename, add an exercise (from the library by muscle, or your own with what it logs),
      remove, move up and down, sets and the rep target, delete the plan, or the whole program it came in. On a built-in plan it makes
      "My <plan>" (the built-in card steps aside while it exists) and "Restore <plan>" brings the original back. Hide/Show still hides
      the built-in plans. Plans are S.myPlans {mp_N: {n, art, ex:[{id, s, r, ro}], src, prog, pid, g}}; a plan's rep target shows only
      in that plan (S.wk.tgt). Logs are kept by exercise, so nothing here touches them; a deleted plan keeps its name for its past
      sessions (S.myPlanOld).
   D. Rewards: your own activities used to pay a full session (100 XP, 500 coins, a week's dot) when a plan of them was done in full,
      even a plan of one activity (30_app_b.js wkdone: Math.max(done, ECON.trainFull)). Now every session needs at least 3 exercises or
      activities logged for the full reward, your own plans included; fewer pay 10 XP each, as a gym session always has. A short
      session like that no longer uses up the day's one paid session (29zz_v140.js), so a full one later that day still pays. */
var V367MU={chest:"Chest",back:"Back",shoulders:"Shoulders",arms:"Arms",legs:"Legs",core:"Core",cardio:"Cardio",mobility:"Mobility"};
/* [name, muscle, sets, target, step, unit, equipment (d dumbbells, b bodyweight; neither = gym only), pattern, compound, area] */
var V367NEW={
 x7_dbbench:["Dumbbell Bench Press","chest",4,"8-10",5,"lb","d","hpush",1],x7_floor:["Dumbbell Floor Press","chest",3,"8-10",5,"lb","d","hpush",1],
 x7_dbfly:["Dumbbell Fly","chest",3,"10-12",2.5,"lb","d","fly",0],x7_mchest:["Machine Chest Press","chest",3,"8-12",5,"lb","","hpush",1],
 x7_pecdeck:["Pec Deck","chest",3,"12-15",5,"lb","","fly",0],x7_pushup:["Push-up","chest",3,"10-15",1,"reps","db","hpush",1],
 x7_feetup:["Feet-Elevated Push-up","chest",3,"8-12",1,"reps","db","hpush",1],x7_diamond:["Diamond Push-up","arms",3,"8-12",1,"reps","db","tri",0],
 x7_dbohp:["Seated Dumbbell Press","shoulders",3,"8-10",5,"lb","d","vpush",1],x7_arnold:["Arnold Press","shoulders",3,"10-12",5,"lb","d","vpush",1],
 x7_pike:["Pike Push-up","shoulders",3,"8-12",1,"reps","db","vpush",1],x7_cablelat:["Cable Lateral Raise","shoulders",3,"12-15",2.5,"lb","","delt",0],
 x7_upright:["Dumbbell Upright Row","shoulders",3,"10-12",5,"lb","d","delt",0],x7_ytw:["Prone Y-T-W Raise","shoulders",3,"8 each",1,"reps","db","rear",0],
 x7_bandpa:["Band Pull-Apart","shoulders",3,"15-20",1,"reps","d","rear",0],
 x7_dbrow:["One-Arm Dumbbell Row","back",4,"8-10",5,"lb","d","hpull",1],x7_tbar:["T-Bar Row","back",3,"8-10",5,"lb","","hpull",1],
 x7_pullup:["Pull-up","back",3,"5-10",1,"reps","","vpull",1],x7_assist:["Assisted Pull-up","back",3,"8-10",5,"lb","","vpull",1],
 x7_pullover:["Dumbbell Pullover","back",3,"10-12",5,"lb","d","vpull",0],x7_invrow:["Inverted Table Row","back",3,"8-12",1,"reps","db","hpull",1],
 x7_towel:["Towel Door Row","back",3,"10-15",1,"reps","db","hpull",0],x7_superman:["Superman Hold","back",3,"30 sec",5,"sec","db","hinge2",0],
 x7_renegade:["Renegade Row","back",3,"8 each",5,"lb","d","hpull",1],
 x7_goblet:["Goblet Squat","legs",4,"8-12",5,"lb","d","squat",1],x7_bss:["Bulgarian Split Squat","legs",3,"8 each",5,"lb","d","lunge",1],
 x7_stepup:["Dumbbell Step-Up","legs",3,"10 each",5,"lb","d","lunge",1],x7_dbrdl:["Dumbbell Romanian Deadlift","legs",3,"8-10",5,"lb","d","hinge",1],
 x7_dbthrust:["Dumbbell Hip Thrust","legs",3,"10-12",5,"lb","d","legacc",0],x7_hipthrust:["Barbell Hip Thrust","legs",3,"8-10",10,"lb","","legacc",0],
 x7_legext:["Leg Extension","legs",3,"12-15",5,"lb","","legacc",0],x7_hack:["Hack Squat","legs",3,"8-10",10,"lb","","squat",1],
 x7_front:["Front Squat","legs",3,"5-8",5,"lb","","squat",1],x7_seatcalf:["Seated Calf Raise","legs",3,"12-15",5,"lb","","calf",0],
 x7_dbcalf:["Single-Leg Dumbbell Calf Raise","legs",3,"12 each",5,"lb","d","calf",0],x7_bwsquat:["Bodyweight Squat","legs",3,"15-20",1,"reps","db","squat",1],
 x7_jsquat:["Jump Squat","legs",3,"10-12",1,"reps","db","squat",1],x7_rlunge:["Reverse Lunge","legs",3,"10 each",1,"reps","db","lunge",1],
 x7_glute:["Glute Bridge","legs",3,"15-20",1,"reps","db","legacc",0],x7_slrdl:["Single-Leg Romanian Deadlift","legs",3,"10 each",1,"reps","db","hinge",1],
 x7_wallsit:["Wall Sit","legs",3,"45 sec",5,"sec","db","legacc",0],x7_bwcalf:["Calf Raise","legs",3,"20-25",1,"reps","db","calf",0],
 x7_preacher:["Preacher Curl","arms",3,"10-12",2.5,"lb","","bi",0],x7_conc:["Concentration Curl","arms",3,"10-12",2.5,"lb","d","bi",0],
 x7_skull:["Dumbbell Skull Crusher","arms",3,"10-12",2.5,"lb","d","tri",0],x7_kick:["Triceps Kickback","arms",3,"12-15",2.5,"lb","d","tri",0],
 x7_benchdip:["Bench Dip","arms",3,"10-15",1,"reps","db","tri",0],x7_towelcurl:["Towel Curl Hold","arms",3,"30 sec",5,"sec","db","bi",0],
 x7_abwheel:["Ab Wheel Rollout","core",3,"8-12",1,"reps","","core",0],x7_sideplank:["Side Plank","core",3,"30 sec each",5,"sec","db","core",0],
 x7_deadbug:["Dead Bug","core",3,"10 each",1,"reps","db","core",0],x7_vup:["V-Up","core",3,"10-15",1,"reps","db","core",0],
 x7_woodchop:["Dumbbell Woodchop","core",3,"10 each",5,"lb","d","core",0],x7_hollow:["Hollow Hold","core",3,"30 sec",5,"sec","db","core",0],
 x7_rower:["Rowing Machine","cardio",1,"10 min",1,"min","","cond",0],x7_bike:["Bike Intervals","cardio",1,"12 min",1,"min","","cond",0],
 x7_stair:["Stair Climber","cardio",1,"10 min",1,"min","","cond",0],x7_rope:["Jump Rope","cardio",3,"2 min",1,"min","db","cond",0],
 x7_burpee:["Burpees","cardio",3,"10-12",1,"reps","db","cond",0],x7_mclimb:["Mountain Climbers","cardio",3,"40 sec",5,"sec","db","cond",0],
 x7_jjack:["Jumping Jacks","cardio",3,"60 sec",5,"sec","db","cond",0],x7_hknees:["High Knees","cardio",3,"40 sec",5,"sec","db","cond",0],
 x7_dbswing:["Dumbbell Swing","cardio",3,"15 reps",5,"lb","d","cond",0],x7_thruster:["Dumbbell Thruster","cardio",3,"12 reps",5,"lb","d","cond",0],
 x7_worlds:["World's Greatest Stretch","mobility",2,"5 each side",1,"reps","db","mob",0,"full"],x7_catcow:["Cat-Cow","mobility",2,"10",1,"reps","db","mob",0,"upper"],
 x7_hipflex:["Hip Flexor Stretch","mobility",2,"45 sec each",5,"sec","db","mob",0,"hip"],x7_pigeon:["Pigeon Stretch","mobility",2,"45 sec each",5,"sec","db","mob",0,"hip"],
 x7_thor:["Thoracic Rotation","mobility",2,"8 each side",1,"reps","db","mob",0,"upper"],x7_hams:["Hamstring Stretch","mobility",2,"45 sec each",5,"sec","db","mob",0,"hip"],
 x7_foam:["Foam Rolling","mobility",1,"5 min",1,"min","db","mob",0,"full"],x7_child:["Child's Pose","mobility",2,"45 sec",5,"sec","db","mob",0,"full"],
 x7_dsquat:["Deep Squat Hold","mobility",2,"45 sec",5,"sec","db","mob",0,"hip"],x7_ankle:["Ankle Rocks","mobility",2,"10 each side",1,"reps","db","mob",0,"hip"],
 x7_doorpec:["Doorway Chest Stretch","mobility",2,"45 sec each",5,"sec","db","mob",0,"upper"],x7_9090:["90/90 Hip Switch","mobility",2,"8 each side",1,"reps","db","mob",0,"hip"],
 x7_wallslide:["Wall Slides","mobility",2,"10",1,"reps","db","mob",0,"upper"],x7_inchworm:["Inchworm","mobility",2,"6",1,"reps","db","mob",0,"full"]};
/* the built-in exercises in the same terms (equipment, pattern, compound) */
var V367OLD={bench:["","hpush",1],incline:["d","hpush",1],fly:["","fly",0],dips:["","tri",1],ohp:["","vpush",1],lateral:["d","delt",0],rear:["d","rear",0],shrug:["d","delt",0],
 cgbench:["","tri",1],curl:["","bi",0],incurl:["d","bi",0],hammer:["d","bi",0],pushdown:["","tri",0],ohext:["d","tri",0],farmer:["d","core",0],chinup:["","vpull",1],
 pulldown:["","vpull",1],row:["","hpull",1],cablerow:["","hpull",1],facepull:["","rear",0],deadlift:["","hinge",1],squat:["","squat",1],rdl:["","hinge",1],legpress:["","squat",1],
 legcurl:["","legacc",0],calf:["","calf",0],lunge:["d","lunge",1],hang:["","core",0],plank:["db","core",0],crunch:["","core",0],twist:["db","core",0],backext:["","hinge2",0]};
var V367META={},V367IN=0;
/* EX and MUSC are set by 30_app_b.js, which runs after this file: the library joins them on first use (and before 29zz_v359.js looks
   for exercises that are gone, so a logged x7_ exercise is never taken for a deleted one) */
function v367Lib(){if(V367IN||typeof EX==="undefined"||!EX||typeof MUSC==="undefined")return;V367IN=1;
  try{Object.keys(V367NEW).forEach(function(id){var x=V367NEW[id];EX[id]=[x[0],x[1],x[2],x[3],x[4],x[5],typeof v36Ic==="function"?v36Ic(x[0]):"\u{1F3CB}\uFE0F"];
    if(x[7]==="mob")EX[id][6]="\u{1F9D8}";if(x[7]==="cond"&&x[5]!=="lb")EX[id][6]=/rope|jack|knee|burpee|climb/i.test(x[0])?"\u{1F938}":/row/i.test(x[0])?"\u{1F6A3}":/bike/i.test(x[0])?"\u{1F6B4}":"\u{1F3C3}";
    MUSC[id]=x[1];V367META[id]={eq:x[6],pat:x[7],c:x[8],area:x[9]||""}});
  Object.keys(V367OLD).forEach(function(id){var x=V367OLD[id];if(EX[id])V367META[id]={eq:x[0],pat:x[1],c:x[2],area:""}})}catch(e){V367IN=0}}
/* ---- your own exercises can log reps, seconds or minutes (S.exOwn[u_*].u, 29zx_simple.js) ---- */
var v367ExSync=zxExSync;zxExSync=function(){v367Lib();var r=v367ExSync.apply(this,arguments);try{Object.keys(S.exOwn||{}).forEach(function(id){var c=S.exOwn[id];if(c&&c.u&&EX[id]&&c.u!=="lb"){EX[id][5]=c.u;EX[id][6]=v36Ic(c.n)}})}catch(e){}return r};
/* ---- the generator ---- */
var V367GOALS=[["str","Strength"],["mus","Muscle"],["lean","Lean & conditioning"],["mob","Mobility & recovery"]],V367EQ=[["gym","Full gym"],["db","Dumbbells only"],["bw","Bodyweight"]];
var V367DAY={full:{n:"Full Body",art:"full",p:["squat","hpush","hpull","hinge","vpush","vpull","core","lunge","bi","tri"]},
 push:{n:"Push",art:"push",p:["hpush","vpush","hpush","fly","delt","tri","tri","core"]},pull:{n:"Pull",art:"pull",p:["vpull","hpull","hpull","rear","bi","bi","hinge2","core"]},
 legs:{n:"Legs",art:"legs",p:["squat","hinge","lunge","legacc","legacc","calf","core"]},upper:{n:"Upper",art:"chest",p:["hpush","hpull","vpush","vpull","bi","tri","delt","rear"]},
 lower:{n:"Lower",art:"legs",p:["squat","hinge","lunge","legacc","calf","core","core"]},
 mobhip:{n:"Mobility: Hips",art:"core",mob:["hip","full"]},mobup:{n:"Mobility: Upper",art:"core",mob:["upper","full"]},mobfull:{n:"Mobility: Full Body",art:"core",mob:["full","hip","upper"]}};
var V367FALL={vpull:["hpull","rear"],vpush:["hpush","delt"],fly:["hpush"],hinge2:["hinge","core"],legacc:["lunge","hinge"],calf:["legacc","core"],bi:["core"],tri:["hpush","core"],
 delt:["vpush","rear"],rear:["hpull","delt"],squat:["lunge"],hinge:["legacc","lunge"],lunge:["squat"],hpull:["rear","hinge2"],hpush:["tri"],core:["hinge2"],cond:["core"]};
function v367Split(goal,days,eq){var A="ABC";
  if(goal==="mob"){var m=["mobhip","mobup","mobfull"];return Array.from({length:days},function(_,i){return {t:m[i%3],v:Math.floor(i/3)}})}
  var t=days===2?["full","full"]:days===3?(goal==="mus"&&eq==="gym"?["push","pull","legs"]:["full","full","full"]):days===4?["upper","lower","upper","lower"]
    :days===5?["push","pull","legs","upper","lower"]:["push","pull","legs","push","pull","legs"],seen={};
  return t.map(function(k){var v=seen[k]||0;seen[k]=v+1;return {t:k,v:v}})}
function v367EqOk(id,eq){var m=V367META[id];if(!m||!EX[id])return false;return eq==="gym"||(eq==="db"?/[db]/.test(m.eq):/b/.test(m.eq))}
function v367Pool(pat,eq){return Object.keys(V367META).filter(function(id){return V367META[id].pat===pat&&v367EqOk(id,eq)})}
function v367Pick(pat,eq,used,avoid,rnd){var tries=[pat].concat(V367FALL[pat]||[]);
  for(var i=0;i<tries.length;i++){var P=v367Pool(tries[i],eq).filter(function(id){return !used[id]});if(!P.length)continue;
    var fresh=P.filter(function(id){return !avoid[id]}),L=fresh.length?fresh:P;return L[Math.floor(rnd()*L.length)]}return null}
function v367Dose(goal,id,i,isMain){var E=EX[id],m=V367META[id]||{},u=E[5]||"lb",comp=m.c;
  if(goal==="mob")return {s:u==="min"?1:2,r:E[3]};
  if(m.pat==="cond")return goal==="lean"?{s:u==="min"?1:3,r:u==="min"?(u==="min"?E[3]:"40 sec"):u==="sec"?"40 sec":"12-15"}:{s:E[2],r:E[3]};
  if(u==="sec")return {s:3,r:goal==="lean"?"40 sec":"30 sec"};
  if(u==="reps")return {s:3,r:goal==="str"?"8-12":goal==="lean"?"15-20":"10-15"};
  if(u==="min")return {s:1,r:E[3]};
  var each=/each/.test(E[3])?" each":"";
  if(goal==="str")return isMain?{s:5,r:"3-5"}:comp?{s:4,r:"5-6"+each}:{s:3,r:"8-10"+each};
  if(goal==="mus")return isMain?{s:4,r:"6-8"}:comp?{s:3,r:"8-10"+each}:{s:3,r:(m.pat==="delt"||m.pat==="rear"||m.pat==="calf"?"12-15":"10-12")+each};
  return comp?{s:3,r:"10-12"+each}:{s:3,r:"12-15"+each}}
function v367Roles(n,lastFin){var R=["Main lift","Strength","Superset A","Superset A","Superset B","Superset B","Support pair","Support pair","Superset C","Superset C"],out=[];
  for(var i=0;i<n;i++)out.push(R[i]||"Finisher");if(lastFin&&n)out[n-1]="Finisher";
  /* a pair split by the end: its last one is a finisher, never half a superset */
  for(var k=2;k<n;k++){var r=out[k];if(/Superset|Support/.test(r)&&out.filter(function(x){return x===r}).length<2)out[k]="Finisher"}return out}
function v367Min(ex){var list=[],roles={},setsN={};ex.forEach(function(x){list.push(x.id);roles[x.id]=x.ro||"";setsN[x.id]=x.s});return list.length?estMin(list,roles,setsN):0}
function v367Day(goal,type,eq,min,avoid,rnd,ver){var D=V367DAY[type],used={},ex=[];
  if(D.mob){var n0={30:7,45:9,60:11}[min]||9,P=Object.keys(V367META).filter(function(id){return V367META[id].pat==="mob"&&v367EqOk(id,eq)});
    P.sort(function(a,b){var ia=D.mob.indexOf(V367META[a].area),ib=D.mob.indexOf(V367META[b].area);return (ia<0?9:ia)-(ib<0?9:ib)||rnd()-.5});
    P.slice(0,n0).forEach(function(id){var d=v367Dose(goal,id);ex.push({id:id,s:d.s,r:d.r,ro:""})});
    /* a light finish on a longer day */
    if(min>=45){var c=v367Pick("cond",eq,used,avoid,rnd);if(c&&!ex.some(function(x){return x.id===c})){var dc=v367Dose("lean",c);ex.push({id:c,s:1,r:EX[c][5]==="min"?EX[c][3]:dc.r,ro:""})}}
    while(ex.length>3&&v367Min(ex)>min+2)ex.splice(ex.length-1,1);return ex}
  var want={30:4,45:6,60:8}[min]||6;if(goal==="lean")want=Math.max(3,want-1);
  for(var i=0;i<D.p.length&&ex.length<want;i++){var id=v367Pick(D.p[i],eq,used,avoid,rnd);if(!id)continue;used[id]=1;ex.push({id:id})}
  if(goal==="lean"){var cf=v367Pick("cond",eq,used,avoid,rnd);if(cf){used[cf]=1;ex.push({id:cf})}}
  var fit=function(){var ro=v367Roles(ex.length,goal==="lean");ex.forEach(function(x,k){var d=v367Dose(goal,x.id,k,k===0&&V367META[x.id].c);x.s=d.s;x.r=d.r;x.ro=ro[k]})};
  fit();var g=0;while(ex.length>3&&v367Min(ex)>min+2&&g++<10){var cut=goal==="lean"&&ex.length>1?ex.length-2:ex.length-1;ex.splice(cut,1);fit()}
  if(v367Min(ex)>min+2&&ex[0])ex[0].s=Math.max(3,ex[0].s-1);
  return ex}
function v367Gen(goal,days,min,eq,rnd){v367Lib();rnd=rnd||Math.random;var sp=v367Split(goal,days,eq),avoid={},out=[],A="ABC";
  var cnt={};sp.forEach(function(d){cnt[d.t]=(cnt[d.t]||0)+1});
  sp.forEach(function(d){var D=V367DAY[d.t],ex=v367Day(goal,d.t,eq,min,avoid[d.t]||{},rnd,d.v);avoid[d.t]=avoid[d.t]||{};ex.forEach(function(x){avoid[d.t][x.id]=1});
    out.push({n:D.n+(cnt[d.t]>1&&!D.mob?" "+A[d.v]:""),art:D.art,ex:ex})});
  var gn=V367GOALS.filter(function(x){return x[0]===goal})[0][1].split(" ")[0];
  return {name:gn+" · "+days+" days",goal:goal,days:days,min:min,eq:eq,list:out}}
/* ---- your plans ---- */
function v367St(){if(!S.myPlans||typeof S.myPlans!=="object")S.myPlans={};if(!S.myPlanOld||typeof S.myPlanOld!=="object")S.myPlanOld={};return S.myPlans}
function v367Ids(){var P=v367St();return Object.keys(P).sort(function(a,b){return (+a.slice(3)||0)-(+b.slice(3)||0)})}
function v367New(o){v367St();S.myPlanN=(S.myPlanN||0)+1;var id="mp_"+S.myPlanN;S.myPlans[id]=o;v367Stat(id);return id}
function v367Stat(id){try{var p=S.myPlans[id];if(!p)return;TRAINSTAT[id]=p.src?TRAINSTAT[p.src]:p.g==="lean"?"agi":p.g==="mob"?"vit":(TRAINSTAT[p.art]||"str")}catch(e){}}
function v367Copy(src){var bp=buildPlan(src),pl=planOf(src);var ex=bp.list.filter(function(id){return EX[id]}).map(function(id){return {id:id,s:(bp.setsN&&bp.setsN[id])||EX[id][2],r:String(EX[id][3]),ro:(bp.roles&&bp.roles[id])||""}});
  return v367New({n:"My "+(pl?pl[1]:src),art:src,ex:ex,src:src})}
var v367PlanOf=planOf;planOf=function(id){v367Lib();if(/^mp_/.test(String(id||""))){var p=v367St()[id];if(p)return [id,p.n];var o=S.myPlanOld&&S.myPlanOld[id];return [id,o||"Deleted plan"]}return v367PlanOf.apply(this,arguments)};
var v367Build=buildPlan;buildPlan=function(id){v367Lib();if(!/^mp_/.test(String(id||"")))return v367Build.apply(this,arguments);
  var p=v367St()[id],list=[],roles={},setsN={},notes={},tgt={};(p?p.ex:[]).forEach(function(x){if(!EX[x.id]||list.indexOf(x.id)>=0)return;list.push(x.id);roles[x.id]=x.ro||"";setsN[x.id]=Math.max(1,Math.min(10,+x.s||3));if(x.r)tgt[x.id]=String(x.r).slice(0,16)});
  return {list:list,roles:roles,notes:notes,setsN:setsN,tgt:tgt,note:p&&p.prog?p.prog+(p.src?"":". Your plan: edit it any time with ✎."):"Your plan: edit it any time with ✎.",min:list.length?estMin(list,roles,setsN):0}};
/* a plan's own rep target, shown only in that plan */
function v367Tg(fn){return function(){v367Lib();var wk=S.wk,T=wk&&/^mp_/.test(String(wk.plan||""))&&wk.tgt,keep={};
  if(T)Object.keys(T).forEach(function(id){if(EX[id]){keep[id]=EX[id][3];EX[id][3]=T[id]}});
  try{return fn.apply(this,arguments)}finally{Object.keys(keep).forEach(function(id){if(EX[id])EX[id][3]=keep[id]})}}}
exCard=v367Tg(exCard);coachExHtml=v367Tg(coachExHtml);coachDraw=v367Tg(coachDraw);coachFull=v367Tg(coachFull);
/* ---- rewards: at least 3 logged for the full session, your own plans too ---- */
var V367DONE=null,v367Xp=econTrainXp;econTrainXp=function(d,f){if(V367DONE!=null)d=Math.min(+d||0,V367DONE);return v367Xp.call(this,d,f)};
var v367Act=trainAct;trainAct=function(a,b){v367Lib();
  if(a==="wkdone"&&S.wk){var n=0;try{n=wkList().filter(function(id){return ((S.wk.sets||{})[id]||[]).filter(Boolean).length>0}).length}catch(e){}V367DONE=n;
    /* one paid session a day (29zz_v140.js): a short one (under 3) pays its little and leaves the day's full session still to earn */
    var TP=S.trainPaid&&typeof S.trainPaid==="object"?S.trainPaid.d:undefined,full=typeof ECON!=="undefined"&&ECON.trainFull||3;
    try{return v367Act.apply(this,arguments)}finally{V367DONE=null;try{if(n<full&&TP!==today()&&S.trainPaid&&S.trainPaid.d===today()){if(TP===undefined)delete S.trainPaid.d;else S.trainPaid.d=TP;persist()}}catch(x){}}}
  var r=v367Act.apply(this,arguments);
  try{if(a==="wkplan"&&S.wk&&/^mp_/.test(String(S.wk.plan||""))){var bp=buildPlan(S.wk.plan);S.wk.tgt=bp.tgt||{};persist();try{if(typeof CSCR!=="undefined"&&CSCR&&CSCR.isConnected)coachDraw(false)}catch(x){}}}catch(e){}return r};
/* ---- the Training tab: My plans, Build a plan, ✎ on every card ---- */
function v367Card(id){var p=v367St()[id],bp=buildPlan(id),art=EXPLAN[p.art]||EXPLAN.full;
  return '<div class="v367w"><button class="plan" data-act="wkplan" data-v="'+id+'">'+exStill(art)+'<b>'+esc(p.n)+'</b><small>'+(p.prog?esc(p.prog)+' &middot; ':'')+bp.list.length+' exercises &middot; ~'+bp.min+' min</small></button>'
    +'<button type="button" class="v367pen" data-v367="ed" data-v="'+id+'" aria-label="Edit '+esc(p.n)+'">&#9998;</button></div>'}
function v367Mine(){var ids=v367Ids();if(!ids.length)return "";
  return '<section class="card panel v367my"><h3 class="label">My plans</h3><div class="plans">'+ids.map(v367Card).join("")+'</div></section>'}
var v367Train=trainHtml;trainHtml=function(){v367Lib();var h=v367Train.apply(this,arguments);
  try{if(S.wk&&wkList().length)return h;v367St();v367Ids().forEach(v367Stat);
    var copies={};v367Ids().forEach(function(id){var p=S.myPlans[id];if(p.src)copies[p.src]=1});
    h=h.replace(/<button class="plan" data-act="wkplan" data-v="([a-z]+)">([\s\S]*?)<\/button>/g,function(m,id){if(copies[id])return "";
      return '<div class="v367w">'+m+'<button type="button" class="v367pen" data-v367="ed" data-v="'+id+'" aria-label="Make '+esc((planOf(id)||[id,id])[1])+' your own">&#9998;</button></div>'});
    h=h.replace(/<button class="btn ghost csm" data-act="wkfold"[^>]*>[^<]*<\/button>/,function(m){return '<span class="v367hb"><button type="button" class="btn csm" data-v367="gen">Build a plan</button>'+m+'</span>'});
    var gi=h.indexOf("Gym plans");if(gi>0){var si=h.lastIndexOf("<section",gi);if(si>=0)h=h.slice(0,si)+v367Mine()+h.slice(si)}}catch(e){}return h};
/* ---- the builder window ---- */
var V367G={goal:"mus",days:3,min:45,eq:"gym",prog:null};
function v367Chips(k,opts){return '<div class="v367chips" role="group">'+opts.map(function(o){return '<button type="button" class="v367chip'+(String(V367G[k])===String(o[0])?" on":"")+'" data-v367="opt" data-k="'+k+'" data-o="'+o[0]+'" aria-pressed="'+(String(V367G[k])===String(o[0]))+'">'+esc(o[1])+'</button>'}).join("")+'</div>'}
function v367GenHtml(){var P=V367G.prog;
  return '<div class="card box2 v367gen"><span class="label">Training</span><h2>Build a plan</h2>'
    +'<span class="label v367l">Goal</span>'+v367Chips("goal",V367GOALS)
    +'<span class="label v367l">Days a week</span>'+v367Chips("days",[[2,"2"],[3,"3"],[4,"4"],[5,"5"],[6,"6"]])
    +'<span class="label v367l">Time</span>'+v367Chips("min",[[30,"30 min"],[45,"45 min"],[60,"60 min"]])
    +'<span class="label v367l">Equipment</span>'+v367Chips("eq",V367EQ)
    +(P?'<div class="v367pv"><b class="v367pn">'+esc(P.name)+'</b>'+P.list.map(function(d){return '<div class="v367day"><div class="v367dh"><b>'+esc(d.n)+'</b><small>'+d.ex.length+' exercises &middot; ~'+v367Min(d.ex)+' min</small></div><ol>'
      +d.ex.map(function(x){return '<li><span>'+esc(EX[x.id][0])+'</span><small>'+x.s+' &times; '+esc(x.r)+'</small></li>'}).join("")+'</ol></div>'}).join("")+'</div>':'')
    +'<div class="row v367btns"><button type="button" class="btn ghost" data-v367="shuffle">Shuffle</button><button type="button" class="btn" data-v367="save">Save plan</button></div>'
    +'<button type="button" class="btn ghost v367x" data-act="mclose">Close</button></div>'}
function v367GenOpen(){V367G.prog=v367Gen(V367G.goal,V367G.days,V367G.min,V367G.eq);var m=modal(v367GenHtml());if(m)m.classList.add("v367m")}
function v367Swap(sel,html){var m=document.querySelector("#layer "+sel);if(!m)return;var t=document.createElement("div");t.innerHTML=html;var n=t.firstElementChild,x=m.querySelector(":scope>.mx");if(x)n.insertBefore(x,n.firstChild);m.replaceWith(n)}
function v367GenSave(){var P=V367G.prog;if(!P)return;var pid="g"+Date.now().toString(36),ids=[];
  P.list.forEach(function(d){ids.push(v367New({n:d.n,art:d.art,ex:d.ex.map(function(x){return {id:x.id,s:x.s,r:x.r,ro:x.ro||""}}),prog:P.name,pid:pid,g:P.goal}))});
  try{closeModals()}catch(e){}persist();render();pop(P.name+" saved in My plans");return ids}
/* ---- the plan editor ---- */
var V367E=null;
function v367Read(){if(!V367E)return;var n=document.getElementById("v367n");if(n)V367E.p.n=n.value.replace(/\s+/g," ").slice(0,28);
  [].forEach.call(document.querySelectorAll("#layer .v367rp"),function(i){var x=V367E.p.ex[+i.dataset.i];if(x)x.r=i.value.replace(/\s+/g," ").slice(0,16)});
  var c=document.getElementById("v367cn");if(c)V367E.cn=c.value;var u=document.getElementById("v367cu");if(u)V367E.cu=u.value}
function v367EdHtml(){var E=V367E,p=E.p,own=!p.src,prog=p.pid?v367Ids().filter(function(id){return S.myPlans[id].pid===p.pid}).length:0;
  var rows=p.ex.map(function(x,i){var X=EX[x.id];if(!X)return "";return '<div class="v367r"><div class="v367rt"><b>'+esc(X[0])+'</b><small>'+esc(V367MU[X[1]]||X[1])+(X[5]&&X[5]!=="lb"?' &middot; '+esc(X[5]):'')+'</small>'
    +'<button type="button" class="v367rm" data-v367="rm" data-i="'+i+'" aria-label="Remove '+esc(X[0])+'">&times;</button></div>'
    +'<div class="v367rc"><button type="button" class="v367mv" data-v367="up" data-i="'+i+'" aria-label="Move up"'+(i?'':' disabled')+'>&uarr;</button><button type="button" class="v367mv" data-v367="dn" data-i="'+i+'" aria-label="Move down"'+(i<p.ex.length-1?'':' disabled')+'>&darr;</button>'
    +'<span class="v367sn"><button type="button" data-v367="s" data-d="-1" data-i="'+i+'" aria-label="One set less">&minus;</button><b>'+x.s+'</b><button type="button" data-v367="s" data-d="1" data-i="'+i+'" aria-label="One set more">+</button></span><small>sets</small>'
    +'<input class="v367rp" data-i="'+i+'" type="text" maxlength="16" value="'+esc(x.r||X[3])+'" aria-label="Target for '+esc(X[0])+'"></div></div>'}).join("");
  var add="";if(E.add){var mu=E.mu||"all",inP={};p.ex.forEach(function(x){inP[x.id]=1});
    var L=Object.keys(EX).filter(function(id){var X=EX[id];return X&&!inP[id]&&V367META[id]&&(mu==="all"||X[1]===mu)}).sort(function(a,b){return EX[a][0].localeCompare(EX[b][0])});
    add='<div class="v367add"><div class="v367chips">'+[["all","All"]].concat(Object.keys(V367MU).map(function(k){return [k,V367MU[k]]})).map(function(o){return '<button type="button" class="v367chip'+(mu===o[0]?" on":"")+'" data-v367="mu" data-o="'+o[0]+'">'+o[1]+'</button>'}).join("")+'</div>'
      +'<div class="v367lib">'+L.map(function(id){return '<button type="button" class="v367pick" data-v367="pick" data-x="'+id+'"><b>'+esc(EX[id][0])+'</b><small>'+esc(V367MU[EX[id][1]]||EX[id][1])+'</small></button>'}).join("")+'</div>'
      +'<span class="label v367l">Or your own</span><div class="v367own"><input id="v367cn" type="text" maxlength="28" placeholder="Like Sled Push" value="'+esc(E.cn||"")+'" aria-label="Your own exercise"><select id="v367cu" aria-label="What you log">'
      +[["lb","Weight"],["reps","Reps"],["sec","Seconds"],["min","Minutes"]].map(function(o){return '<option value="'+o[0]+'"'+((E.cu||"lb")===o[0]?" selected":"")+'>'+o[1]+'</option>'}).join("")+'</select><button type="button" class="btn" data-v367="own">Add</button></div></div>'}
  return '<div class="card box2 v367ed"><span class="label">'+(own?"Your plan":"Your copy of "+esc((planOf(p.src)||[0,p.src])[1]))+'</span>'
    +'<label class="v367f"><small>Name</small><input id="v367n" type="text" maxlength="28" value="'+esc(p.n)+'"></label>'
    +'<div class="v367rows">'+(rows||'<p class="note">No exercises yet. Add some below.</p>')+'</div>'
    +'<button type="button" class="btn ghost v367tog" data-v367="addtog" aria-expanded="'+!!E.add+'">'+(E.add?"Done adding":"+ Add an exercise")+'</button>'+add
    +'<div class="row v367btns"><button type="button" class="btn" data-v367="esave">Save</button><button type="button" class="btn ghost" data-act="mclose">Cancel</button></div>'
    +'<div class="v367danger">'+(p.src?'<button type="button" class="btn ghost" data-v367="restore">Restore '+esc((planOf(p.src)||[0,p.src])[1])+'</button>'
      :'<button type="button" class="btn ghost" data-v367="del">Delete this plan</button>'+(prog>1?'<button type="button" class="btn ghost" data-v367="delprog">Delete the whole program ('+prog+' days)</button>':''))
    +'<p class="note">Your logged sets stay in your history whatever you change or delete here.</p></div></div>'}
function v367EdOpen(id){var src=null;if(!/^mp_/.test(id)){var have=v367Ids().filter(function(k){return S.myPlans[k].src===id})[0];id=have||v367Copy(id);src=1;persist()}
  var p=S.myPlans[id];if(!p)return;V367E={id:id,p:JSON.parse(JSON.stringify(p)),add:false,mu:"all",cn:"",cu:"lb"};var m=modal(v367EdHtml());if(m)m.classList.add("v367m");if(src)render()}
function v367EdRedraw(){v367Swap(".v367ed",v367EdHtml())}
function v367Del(ids,why){ids.forEach(function(id){var p=S.myPlans[id];if(!p)return;S.myPlanOld[id]=p.n;delete S.myPlans[id];delete TRAINSTAT[id]});try{closeModals()}catch(e){}V367E=null;persist();render();pop(why)}
document.addEventListener("click",function(e){var b=e.target.closest&&e.target.closest("[data-v367]");if(!b)return;var a=b.dataset.v367;e.preventDefault();
  try{
  if(a==="gen"){v367GenOpen();return}
  if(a==="opt"){var k=b.dataset.k,o=b.dataset.o;V367G[k]=/^(days|min)$/.test(k)?+o:o;V367G.prog=v367Gen(V367G.goal,V367G.days,V367G.min,V367G.eq);v367Swap(".v367gen",v367GenHtml());return}
  if(a==="shuffle"){V367G.prog=v367Gen(V367G.goal,V367G.days,V367G.min,V367G.eq);v367Swap(".v367gen",v367GenHtml());return}
  if(a==="save"){v367GenSave();return}
  if(a==="ed"){v367EdOpen(b.dataset.v);return}
  if(!V367E)return;v367Read();var P=V367E.p,i=+b.dataset.i;
  if(a==="rm"){P.ex.splice(i,1);v367EdRedraw();return}
  if(a==="up"&&i>0){var t=P.ex[i];P.ex[i]=P.ex[i-1];P.ex[i-1]=t;v367EdRedraw();return}
  if(a==="dn"&&i<P.ex.length-1){var t2=P.ex[i];P.ex[i]=P.ex[i+1];P.ex[i+1]=t2;v367EdRedraw();return}
  if(a==="s"){var x=P.ex[i];if(x)x.s=Math.max(1,Math.min(10,(+x.s||3)+(+b.dataset.d)));v367EdRedraw();return}
  if(a==="addtog"){V367E.add=!V367E.add;v367EdRedraw();return}
  if(a==="mu"){V367E.mu=b.dataset.o;v367EdRedraw();return}
  if(a==="pick"){var id=b.dataset.x;if(EX[id]&&!P.ex.some(function(z){return z.id===id})){var d=v367Dose(P.g||"mus",id,P.ex.length,false);P.ex.push({id:id,s:d.s,r:d.r,ro:""})}v367EdRedraw();return}
  if(a==="own"){var nm=String(V367E.cn||"").replace(/\s+/g," ").trim().slice(0,28),u=V367E.cu||"lb";if(!nm){pop("Name it first");return}
    var slug="u_"+nm.toLowerCase().replace(/[^a-z0-9]+/g,"_").replace(/^_+|_+$/g,"").slice(0,24);if(slug==="u_")return;
    if(!S.exOwn||typeof S.exOwn!=="object")S.exOwn={};if(!S.exOwn[slug])S.exOwn[slug]={n:nm,m:"legs",sets:3,r:u==="sec"?"30 sec":u==="min"?"10 min":u==="reps"?"10-15":"8-12",step:u==="lb"?5:u==="sec"?5:1,u:u};
    zxExSync();if(!P.ex.some(function(z){return z.id===slug}))P.ex.push({id:slug,s:u==="min"?1:3,r:S.exOwn[slug].r,ro:""});V367E.cn="";v367EdRedraw();return}
  if(a==="esave"){var nm2=(P.n||"").trim()||"My plan";P.n=nm2;P.ex=P.ex.filter(function(z){return EX[z.id]});
    /* new order, new roles: a pair only stays a pair while both sit side by side */
    P.ex.forEach(function(z,k){var r=z.ro||"";if(/Superset|Support/.test(r)){var nb=(P.ex[k-1]&&P.ex[k-1].ro===r)||(P.ex[k+1]&&P.ex[k+1].ro===r);if(!nb)z.ro=""}});
    S.myPlans[V367E.id]=P;v367Stat(V367E.id);V367E=null;try{closeModals()}catch(x){}persist();render();pop("Saved "+nm2);return}
  if(a==="restore"){var src=P.src;v367Del([V367E.id],(planOf(src)||[0,src])[1]+" is back to the original");return}
  if(a==="del"){v367Del([V367E.id],P.n+" deleted. Its history stays.");return}
  if(a==="delprog"){var pid=P.pid;v367Del(v367Ids().filter(function(id){return S.myPlans[id].pid===pid}),(P.prog||"The program")+" deleted. Its history stays.");return}
  }catch(err){try{console.error(err)}catch(x){}}},true);
htabCss("qb-v367-css",".v367w{position:relative;display:flex;min-width:0}.v367w>.plan{width:100%;min-width:0}"
  +".v367pen{position:absolute;top:6px;right:6px;width:34px;height:34px;border-radius:50%;border:1px solid var(--line);background:color-mix(in srgb,var(--surface2) 88%,transparent);color:var(--fg);font-size:16px;line-height:1;display:grid;place-items:center;cursor:pointer;-webkit-tap-highlight-color:transparent}"
  +".v367hb{display:flex;gap:6px;align-items:center;flex-wrap:wrap;justify-content:flex-end}.v367hb .btn{white-space:nowrap}"
  +".v367m .card{max-width:100%;box-sizing:border-box}.v367l{display:block;margin:12px 0 6px}.v367chips{display:flex;flex-wrap:wrap;gap:6px}"
  +".v367chip{padding:8px 11px;border-radius:999px;border:1px solid var(--line);background:var(--surface2);color:var(--fg);font:inherit;font-size:13px;cursor:pointer}.v367chip.on{border-color:var(--accent);background:color-mix(in srgb,var(--accent) 22%,var(--surface2));font-weight:700}"
  +".v367pv{margin-top:14px;display:flex;flex-direction:column;gap:10px}.v367pn{font-size:16px}.v367day{border:1px solid var(--line);border-radius:12px;padding:10px 12px;background:var(--surface2)}"
  +".v367dh{display:flex;justify-content:space-between;gap:8px;align-items:baseline;flex-wrap:wrap}.v367dh small{color:var(--muted)}"
  +".v367day ol{margin:6px 0 0;padding-left:20px;display:flex;flex-direction:column;gap:3px}.v367day li span{overflow-wrap:anywhere}.v367day li small{color:var(--muted);margin-left:6px;white-space:nowrap}"
  +".v367btns{gap:8px;margin-top:14px;flex-wrap:wrap}.v367btns .btn{flex:1 1 120px}.v367x{width:100%;margin-top:8px}"
  +".v367f{display:flex;flex-direction:column;gap:4px;margin:10px 0}.v367f input,.v367own input,.v367own select,.v367rp{font:inherit;padding:9px 10px;border-radius:10px;border:1px solid var(--line);background:var(--surface2);color:var(--fg);min-width:0;box-sizing:border-box}"
  +".v367rows{display:flex;flex-direction:column;gap:8px}.v367r{border:1px solid var(--line);border-radius:12px;padding:8px 10px;background:var(--surface2)}"
  +".v367rt{display:flex;align-items:center;gap:8px}.v367rt b{flex:1;min-width:0;overflow-wrap:anywhere;font-size:14px}.v367rt small{color:var(--muted);font-size:11px}"
  +".v367rm{width:30px;height:30px;border-radius:50%;border:1px solid var(--line);background:none;color:var(--fg);font-size:18px;line-height:1;flex:none;cursor:pointer}"
  +".v367rc{display:flex;align-items:center;gap:6px;margin-top:6px;flex-wrap:wrap}.v367rc>small{color:var(--muted);font-size:11px}.v367mv{width:32px;height:32px;border-radius:8px;border:1px solid var(--line);background:none;color:var(--fg);cursor:pointer}.v367mv:disabled{opacity:.3}"
  +".v367sn{display:inline-flex;align-items:center;gap:6px}.v367sn button{width:30px;height:30px;border-radius:8px;border:1px solid var(--line);background:none;color:var(--fg);font-size:16px;cursor:pointer}.v367sn b{min-width:18px;text-align:center}"
  +".v367rp{width:96px;flex:1 1 80px;max-width:140px;padding:6px 8px!important}.v367tog{width:100%;margin-top:10px}"
  +".v367add{margin-top:8px}.v367lib{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:6px;margin-top:8px;max-height:260px;overflow-y:auto;overscroll-behavior:contain}"
  +".v367pick{display:flex;flex-direction:column;align-items:flex-start;gap:2px;padding:8px;border-radius:10px;border:1px solid var(--line);background:var(--surface2);color:var(--fg);font:inherit;text-align:left;cursor:pointer;min-width:0}.v367pick b{font-size:13px;overflow-wrap:anywhere}.v367pick small{color:var(--muted);font-size:11px}"
  +".v367own{display:flex;gap:6px;flex-wrap:wrap}.v367own input{flex:1 1 140px}.v367own select{flex:0 0 auto}"
  +".v367danger{margin-top:14px;display:flex;flex-direction:column;gap:6px}.v367danger .btn{width:100%}");
/* LEAD 12-07 (the builder's open item): Swap skipped every exercise with its own unit (EX[id][5]), meant for players' own activities, so none of the 78 new library exercises (all carry a unit) showed, timed or not. They show now; players' own activities stay out as before.
   */
var v367Swap0=zxSwapModal;zxSwapModal=function(){var hid={};try{v367Lib();Object.keys(V367NEW).forEach(function(id){if(EX[id]&&EX[id][5]&&!(S.exOwn&&S.exOwn[id])){hid[id]=EX[id][5];EX[id][5]=""}})}catch(e){}
  try{return v367Swap0.apply(this,arguments)}finally{Object.keys(hid).forEach(function(id){if(EX[id])EX[id][5]=hid[id]})}};
if(!(window.QB_WEB&&QB_WEB.noTest))window.__qbV367={lib:function(){v367Lib();return V367IN},gen:v367Gen,meta:V367META,newIds:Object.keys(V367NEW),min:v367Min,ok:v367EqOk,genSave:function(goal,days,min,eq){V367G={goal:goal,days:days,min:min,eq:eq,prog:v367Gen(goal,days,min,eq)};return v367GenSave()},
  plans:function(){return S.myPlans},open:v367EdOpen,genOpen:v367GenOpen,u:function(id){return exU(id)},timed:function(){v367Lib();return Object.keys(V367NEW).filter(function(id){return EX[id]&&EX[id][5]})}};
