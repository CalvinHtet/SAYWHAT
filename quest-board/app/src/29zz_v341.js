/* ---------- Cal 2026-12-06: splash pictures that vary ----------
   Cal: "generate different splash screen images for leveling up and the job advancement trials. Don't need to have something different
   for every single level, but a few that we can cycle through so that the leveling up screen can vary a bit."
   ROOMS paints the sets (720x360, like the level-up picture they join): ui_lvup_<n>.webp for a level-up, ui_trial_<n>.webp for the
   window that opens a job advancement trial, ui_advance_<n>.webp for "Advancement complete". Each window takes whichever of its set is
   in the build (missing ones are skipped, so the art can arrive a few at a time), and with none it looks as before: the level-up keeps
   its one picture, the trial windows stay plain.
   Level-ups go round the set by level (level 12 and 13 never show the same picture; the same level always shows the same one), the
   trial windows by tier (each gate its own picture while the set lasts). */
var V341={n:12,sets:{lvup:"ui_lvup_",trial:"ui_trial_",advance:"ui_advance_"}};
function v341Set(k){var p=V341.sets[k],o=[];if(!p||!window.QBART)return o;for(var i=1;i<=V341.n;i++){var u=QBART[p+i+".webp"];if(u)o.push(u)}return o}
function v341Pick(k,at){var s=v341Set(k);if(!s.length)return null;var i=Math.abs(Math.floor(+at||0))%s.length;return s[i]}
function v341Hero(card,art,keep){if(!card||!art)return;var lab=card.querySelector(":scope > .label"),h=card.querySelector(":scope > h2");if(!lab)return;
  var d=document.createElement("div");d.className="rhero lvhero"+(keep?"":" v341t");d.style.backgroundImage="url("+art+")";card.insertBefore(d,lab);d.appendChild(lab);if(h&&!keep)d.appendChild(h)}
var v341Lv=levelUp;levelUp=function(lv){var art=v341Pick("lvup",lv);if(!art)return v341Lv.apply(this,arguments);
  var was=ART.levelup;ART.levelup=art;try{return v341Lv.apply(this,arguments)}finally{ART.levelup=was}};
var v341Gate=gateOpened;gateOpened=function(){var r=v341Gate.apply(this,arguments);
  try{var art=v341Pick("trial",(S.gates||[]).length);if(art){var c=[].slice.call(document.querySelectorAll("#layer .modal .card")).pop();if(c&&/Gate opened/i.test((c.querySelector(".label")||{}).textContent||""))v341Hero(c,art)}}catch(e){}
  return r};
var v341Adv=advModal;advModal=function(t){var r=v341Adv.apply(this,arguments);
  /* the rank badge stays under the picture, with the tier's name below it */
  try{var art=v341Pick("advance",t);if(art){var c=[].slice.call(document.querySelectorAll("#layer .modal .card.adv")).pop();if(c)v341Hero(c,art,true)}}catch(e){}
  return r};
if(!(window.QB_WEB&&QB_WEB.noTest))window.__qbV341={cfg:V341,set:v341Set,pick:v341Pick,
  levelUp:function(){return levelUp.apply(this,arguments)},gateOpened:function(){return gateOpened.apply(this,arguments)},advModal:function(){return advModal.apply(this,arguments)},art:function(){return ART.levelup}};
