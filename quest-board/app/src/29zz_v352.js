/* ---------- Cal 2026-12-07: a room's window says one or two lines ----------
   Cal (screenshot of the Garden window): "Too much text here. Way too much. Simplify this to 1-2 lines. Cut out unnecessary info that is
   not useful or people won't care about."
   Under the picture a room's window (roomModal, 30_app_b.js) had: the room's description, a gold chip (coins a day, the % from upgrades,
   town efficiency, upgrades bought, "Half upgraded", the XP its upgrades add), "Your businesses can pay out N more coins today", the
   stage line (Garden Estate, produce an hour, stored, next big step; the Restaurant's stars, menu and kitchen speed; the Theater's lobby
   and snacks), "Sprinklers keep the beds watered", and the Game Room's own explainer. Now:
   - Line 1, the gold chip: what the room gives. A business: "Earns about N coins a day". A Loft room: "+X% XP on every quest (max +Y%)".
     A food room: "N produce an hour". Any other room keeps its own short line.
   - Line 2, only when there is something to do about it: the businesses have paid out all today's quests allow (payRoom, a share of
     today's quest coins: more quests raise it), the town is under full speed (do the Daily Quest), or the Theater has no Auditorium yet.
   - A room with nothing to say ("Yours to fill.") shows no line; rooms whose upgrades add XP (29zz_v223.js) say only that.
   Buttons stay (Water the plants, Sell, Collect, How it works); the details are behind How it works and the upgrade lists. */
var V352IN=0;
var v352Gd=gdNote;gdNote=function(){return V352IN?"":v352Gd.apply(this,arguments)};
var v352Rs=rsNote;rsNote=function(){return V352IN?"":v352Rs.apply(this,arguments)};
var v352Th=thNote;thNote=function(){return V352IN?"":v352Th.apply(this,arguments)};
var v352Wa=gdWaterHtml;gdWaterHtml=function(){try{if(V352IN){if(gdHasSpr())return "";
    /* watered: no sentence, the button says how long is left (Water again still works); dry or rain keep their one short line */
    var left=Math.max(0,(S.base.gwater||0)-Date.now()),hrs=Math.ceil(left/36e5),rain=typeof LFW!=="undefined"&&LFW.wx==="rain";
    if(gdWatered()&&!rain)return '<div class="gd-water"><button class="btn ghost" data-act="gdwater">Watered &middot; '+hrs+' h left</button></div>';
    /* dry: the button alone; the produce row below says it once (QA room352qa: "dry" was said twice) */
    if(!gdWatered()&&!rain)return '<div class="gd-water dry"><button class="btn" data-act="gdwater">Water the plants</button></div>'}}catch(e){}return v352Wa.apply(this,arguments)};
/* the produce row before the first sale: none (its Sell row appears with the first vegetable) */
var v352Sell=stySellHtml;stySellHtml=function(){var h=v352Sell.apply(this,arguments);try{if(V352IN&&/sty-first/.test(h)){
    /* nothing to sell yet: no row (QA room352qa: a third line; the Water button already says what to do) */
    return ""}}catch(e){}return h};
function v352Lines(i,r,T){var one=null,two="";
  try{if(ECON.roomBonusRooms&&ECON.roomBonusRooms[r.t])one="+"+rbPct(r)+"% XP on every quest (max +"+ECON.roomBonus+"%)";
    else if(T.coin&&ECON.bizDay&&ECON.bizDay[r.t])one="Earns about "+Math.round(bizDayOf(i)).toLocaleString()+" coins a day";
    else if(T.coin){var n=Math.round(coinRate(i));one="Earns about "+n.toLocaleString()+" coin"+(n===1?"":"s")+" an hour"}
    else if(T.food)one=(T.rate*roomMult(i)*openMult()).toFixed(1)+" "+FOODN[T.food].toLowerCase()+" an hour";
    else if(typeof V223ROOMS!=="undefined"&&V223ROOMS.indexOf(r.t)>=0)one="+"+v223Pct(r)+"% XP on every quest (max +"+(V223TOP[r.t]||ECON.roomUpXp)+"%)";
    else if(!T.buff)one=""}catch(e){one=null}
  try{if(T.coin||T.food){var e=Math.round((T.coin?dqEff():openMult())*100);
      if(T.coin&&payQuest()<=0)two="Do quests to earn today.";
      else if(T.coin&&payRoom()<=0)two="Maxed today. More quests raise it.";
      else if(e<100)two=e+"% speed today. Do the Daily Quest.";}
    if(r.t==="theater"&&!(r.a&&r.a.t_aud))two="Open the Auditorium first."}catch(e){}
  return [one,two]}
function v352Trim(i){try{var sc=document.querySelector("#layer .rmodal .rm-scroll");if(!sc||sc.dataset.v352===String(i)+":"+sc.childElementCount)return;
    var r=bslot(i);if(!r)return;var T=ROOMT[r.t],desc=String(T.desc||"").trim();
    [].forEach.call(sc.querySelectorAll(":scope > p.note"),function(p){var t=p.textContent.trim();if((desc&&t===desc)||/can pay out|^Menu: /.test(t))p.remove()});
    var gp=sc.querySelector(".v309p");if(gp)gp.remove();
    var c=sc.querySelector(":scope > .chip.xp"),L=v352Lines(i,r,T);
    if(c&&!c.classList.contains("v352")){if(L[0])c.textContent=L[0];else if(L[0]==="")c.style.display="none";c.classList.add("v352");
      if(L[0]==null){var m=/^(.+?) quests \+(\d+)% XP/.exec(c.textContent.trim());if(m)c.textContent="+"+m[2]+"% XP on "+m[1]+" quests";else c.textContent=c.textContent.replace(/\.\s*(Fully|Half) upgraded ✓\s*$/,"")}
      if(L[1]){var p=document.createElement("p");p.className="note v352two";p.textContent=L[1];c.insertAdjacentElement("afterend",p)}}
    sc.dataset.v352=String(i)+":"+sc.childElementCount}catch(e){}}
var v352Rm=roomModal;roomModal=function(i){var r;V352IN=1;try{r=v352Rm.apply(this,arguments)}finally{V352IN=0}v352Trim(i);return r};
if(window.__qb)window.__qb.roomModal=roomModal;
htabCss("qb-v352-css",".rmodal .chip.xp.v352{white-space:normal}.rmodal .v352two{margin-top:6px}");
if(!(window.QB_WEB&&QB_WEB.noTest))window.__qbV352={lines:function(i){var r=bslot(i);return r?v352Lines(i,r,ROOMT[r.t]):null},types:function(){return Object.keys(ROOMT)},desc:function(t){return ROOMT[t]&&ROOMT[t].desc}};
