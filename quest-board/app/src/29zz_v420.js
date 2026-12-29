/* ---------- Cal 2026-12-29: a calmer start for new players ----------
   Cal asked: "Find more areas that we can clean up this app and make it more cohesive and digestible for new players." A play-through as a
   new player gave eight items; Cal: "Build all of them". What is here (wording, "XP", "Back" and the Town icon are in their own files):
   1. The tutorial's own quest never crits and brings no milestone (they wait for the first real task). The level-up window says only the
      coins up to level 4. An Interface item that is not on sale yet is never named, and a stat's crawl line waits for crawls.
   2. First steps is the one guide. The Loft, Town, Shop and Players tours no longer start by themselves (Replay tutorial still brings
      them back), The Loft's welcome window does not open by itself, the Closet's window does not announce the Shop a second time, the
      first visit to the Shop shows no brand windows, and the other tours are one step each.
   3. The welcome tour's third step points at the emblem (level, XP), not at the player card.
   4. The "!" button keeps its "Priority" label until it has been used once, and the first tap says what it does. Rows show the coins a
      task pays under its XP.
   5. Coins are written one way: the same font, with commas, wherever a coin sits next to a number.
   6. The Interface door waits until there is something in it (level 5, when banners open, or the Lair's console). Players opens with Town
      (it is a tab in it), so level 3 no longer "unlocks" it. A new player who joins after the 10th starts with next month's chapter.
   7. "Edit tasks" sits on a line of its own words ("Your tasks") above the lists, not on the Home heading. The free Closet says so.
   8. Room bonuses under 1% are not shown as "+0.05% XP". Day 7 of the login calendar is one number. The Stylist shows your body's cuts
      first and each cut has its own line. */
var V420={calmLv:4,lateDay:10,ifaceLv:5};
function v420St(){if(!S.v420||typeof S.v420!=="object")S.v420={};return S.v420}
/* still on the First steps card: a character made on the calm-week version that has not finished it */
function v420New(){try{return !!(S&&S.created&&calmOn()&&!S.fsall)}catch(e){return false}}
function v420Iface(){try{return effLvl()>=V420.ifaceLv||sysHas()||Object.keys((S.pc&&S.pc.own)||{}).length>0}catch(e){return true}}

/* 1. the first tick */
function v420TutOnly(){return (+S.total||0)<=1&&(S.quests||[]).some(function(q){return q&&q.tut&&S.done&&S.done[q.id]})}
var v420Crit=isCrit;isCrit=function(q){return q&&q.tut?false:v420Crit.apply(this,arguments)};
var v420Badge=addBadge;addBadge=function(){try{if(v420TutOnly())return}catch(e){}return v420Badge.apply(this,arguments)};
var v420Un=v79Unlocks;v79Unlocks=function(from,lv){if(lv<=V420.calmLv)return [];var out=v420Un.call(this,Math.max(from,V420.calmLv),lv);
  try{var con=sysHas(),cr=!areaGate("away");out=out.filter(function(t){return con||!/^New in Interface: /.test(t)});
    if(!cr)out=out.map(function(t){return String(t).replace(/^(\+1 [A-Z]{3}): .*crawls.*$/,"$1")})}catch(e){}return out};

/* 2. one guide */
try{AREAS.forEach(function(a){if(a[0]==="players")a[2]=1})}catch(e){}
var v420AreaOn=areaOn;areaOn=function(){var o=v420AreaOn.apply(this,arguments);try{if(loaded&&S&&S.created&&o===S.areaOn&&o.hall&&!o.players)o.players=1}catch(e){}return o};
try{TOURS.forEach(function(t){
  if(/^(hideout|hall|shop|players)$/.test(t.id)){var r=t.ready;t.ready=function(){return !!v420St().replay&&r.apply(this,arguments)}}
  if(t.id==="welcome"){t.steps=t.steps.slice(0,2).concat([{sel:".v238sig",t:"Your emblem",x:"The bar under it fills with XP, and each new level pays coins. Tap the emblem any time to see your level and stats."}])}
  if(t.id==="train"){t.ready=function(){return view==="train"&&!!tourVis('[data-act="wkplan"]')};t.steps=[{sel:'[data-act="wkplan"]',t:"Pick a plan",x:"Choose what you're training today. It builds the session around it, and you can swap any exercise."}]}
  if(t.id==="dq")t.steps=t.steps.slice(0,1)})}catch(e){}
document.addEventListener("click",function(e){if(e.target.closest&&e.target.closest("[data-act=tourreplay]"))try{v420St().replay=1}catch(x){}},true);
var v420Splash=roomSplash;roomSplash=function(key,force){if(key==="loft"&&!force){S.seen=S.seen||{};if(!S.seen.loft){S.seen.loft=1;persist()}return}return v420Splash.apply(this,arguments)};
try{ROOMHELP.closet.pts=ROOMHELP.closet.pts.filter(function(p){return p[0]!=="The Shop is open"})}catch(e){}
/* the first visit to the Shop: what is on sale now counts as seen, so no brand window covers the Shop's front */
var v420Brand=brandCheck;brandCheck=function(){try{if(view==="shop"&&v420New()&&!v420St().shop){v420St().shop=1;if(!S.brandSeen)S.brandSeen={};
      dropState().live.forEach(function(b){S.brandSeen[brandStint(b)]=1});persist();return}}catch(e){}return v420Brand.apply(this,arguments)};

/* a step that comes up after a window closed (the level-up) was drawn without scrolling to it, so on a small phone the ring sat on
   nothing: the first time a step shows, its target is brought into view. And the bubble always keeps its buttons on the screen. */
var V420STEP="";
var v420Draw=tourDraw;tourDraw=function(scroll){var k=TOUR.id+"|"+TOUR.i,st=null;try{st=tourStep();var e=st&&tourVis(st.sel);
      if(e&&V420STEP!==k&&(st.modal||!document.querySelector("#layer .modal"))){V420STEP=k;var b=e.getBoundingClientRect();if(b.top<8||b.bottom>innerHeight-8)scroll=1}}catch(x){}
  var r=v420Draw.call(this,scroll);try{var u=document.querySelector("#qbtour .tour-bub");if(u){var h=u.offsetHeight,t=parseFloat(u.style.top)||0,m=innerHeight-8-h;if(t>m)u.style.top=Math.max(8,m)+"px"}}catch(x){}return r};

/* 4. the row: Priority's label until it is used, and the coins */
function v420Coins(q){if(!q||q.rep==="weekly4")return 0;if(S.done&&S.done[q.id])return (S.cdone&&S.cdone[q.id])||0;
  try{var c=coinsFor(Math.max(1,Math.round(q.xp)));if(S.cls==="swiftblade"&&q.stat==="productivity")c=Math.round(c*1.25);return Math.ceil(Math.round(c*(1+specialPct("coin")/100)))}catch(e){return 0}}
function v420Rows(){try{if(view!=="board")return;var by={},used=v420St().pri;(S.quests||[]).forEach(function(q){by[q.id]=q});
    document.querySelectorAll("#app .q").forEach(function(r){var m=r.querySelector(".qmain[data-id]"),q=m&&by[m.dataset.id];if(!q)return;
      var p=r.querySelector(".qpri");if(p&&!used&&!p.querySelector("small"))p.insertAdjacentHTML("beforeend",'<small class="v420pl">Priority</small>');
      var n=v420Coins(q);if(!n||r.querySelector(".v420c"))return;var h='<span class="v420c" aria-label="'+n+' coins">+'+n.toLocaleString("en-US")+'<i class="coin" aria-hidden="true"></i></span>';
      var x=r.querySelector(".tags .v411xp");if(x)x.insertAdjacentHTML("afterend",h);
      var s=r.querySelector(".sub .v411xp.v411xps");if(s)s.insertAdjacentHTML("afterend",h.replace('"v420c"','"v420c v411xps"'))})}catch(e){}}
document.addEventListener("click",function(e){var b=e.target.closest&&e.target.closest("[data-act=qpri]");if(!b)return;try{if(v420St().pri)return;v420St().pri=1;persist();
    pop("Priority on: it moves to the top. Tap again for !! or !!!")}catch(x){}},true);

/* 7. Edit tasks on its own line */
function v420Edit(){try{if(view!=="board")return;var b=document.querySelector("#app section.cluster > header .qedit.v94")||document.querySelector("#app .qhead .qedit");if(!b)return;var c=b.closest("section.cluster")||b.closest(".qhead");
    var n=(S.quests||[]).filter(function(q){return visQ(q)&&!S.done[q.id]}).length,d=document.createElement("div");d.className="v420ed";d.innerHTML='<span>Your tasks <b>'+n+'</b></span>';
    b.classList.remove("v94");var h=c.querySelector("header");if(h)h.classList.remove("v94h");d.appendChild(b);c.parentNode.insertBefore(d,c);if(c.classList.contains("qhead"))c.remove()}catch(e){}}

/* 5. one way to write coins, and 7 / 8 in the room windows */
function v420Fmt(root){try{root.querySelectorAll("i.coin").forEach(function(i){var n=i.nextSibling;if(n&&n.nodeType===3&&!n.nodeValue.trim())n=n.nextSibling;if(!n)return;
      if(n.nodeType===1&&n.tagName==="B"&&n.childNodes.length===1)n=n.firstChild;if(n.nodeType!==3)return;
      var t=n.nodeValue.replace(/^(\s*\+?)(\d{4,})(?![\d.,])/,function(m,a,d){return a+(+d).toLocaleString("en-US")});if(t!==n.nodeValue)n.nodeValue=t})}catch(e){}}
function v420Room(root){try{
    root.querySelectorAll(".rmodal .uptag").forEach(function(t){var m=/^\+<?(\d*\.?\d+)% XP$/.exec(t.textContent.trim());if(m&&+m[1]<1)t.remove()});
    root.querySelectorAll(".rmodal .chip.xp").forEach(function(c){var m=/^\+(\d*\.?\d+)% XP on every quest \(max \+(\d*\.?\d+)%\)$/.exec(c.textContent.trim());if(m&&+m[1]<1)c.textContent="Upgrades here add up to +"+m[2]+"% XP"});
    root.querySelectorAll(".rmodal .addon").forEach(function(a){if(a.dataset.v420||a.textContent.indexOf("Free once you've bought")<0)return;var b=a.querySelector('[data-act="raddon"]:not([disabled])');if(!b)return;a.dataset.v420=1;
      a.querySelectorAll("small,p,span").forEach(function(s){if(!s.children.length)s.textContent=s.textContent.replace(/Free once you've bought \d+ Bedroom upgrades\./,"Free. You earned it.")})})}catch(e){}}
function v420Layer(){var l=document.getElementById("layer");if(l){v420Room(l);v420Fmt(l)}}
var V420RAF=0;
function v420Watch(){var l=document.getElementById("layer");if(!l||l._v420)return;l._v420=1;try{new MutationObserver(function(){if(V420RAF)return;V420RAF=requestAnimationFrame(function(){V420RAF=0;v420Layer()})}).observe(l,{childList:true,subtree:true})}catch(e){}}
var v420Render=render;render=function(){var r=v420Render.apply(this,arguments);v420Watch();v420Edit();v420Rows();var a=document.getElementById("app");if(a){v420Fmt(a);v420Style(a)}return r};

/* 6. the story: a new player who joins late in a month starts with the next one */
/* QA 6bd8f499 MED: a player who joined on v2.73 already has this month's chapter and its letter, so the rule is only for characters made on
   this version or later (S.v416new holds the version they joined on; 100 is a local build) */
function v420Join(){var n=+(S&&S.v416new)||0;return n>=2740||(n>0&&APPV<2000&&n===APPV)}
var v420Ch=v74Ch;v74Ch=function(m){try{if(v420Join()&&loaded){var j=ibState().at.welcome||today();if(m===j.slice(0,7)&&+j.slice(8,10)>V420.lateDay)return null}}catch(e){}return v420Ch.apply(this,arguments)};

/* 8. the login calendar's day 7, and the Stylist */
var v420V92=v92Html;v92Html=function(){var h=v420V92.apply(this,arguments);try{var a=v92Coins(6),b=v92Coins(2);h=h.replace(a.toLocaleString()+"</b><em>+ "+b.toLocaleString("en-US")+" coins</em>",(a+b).toLocaleString("en-US")+"</b>")}catch(e){}return h};
var V420CUT={m_h4:"Clipped short all over.",m_h3:"Parted down the middle, loose at the sides.",m_h1:"Messy on purpose.",m_h6:"Swept back and to one side.",m_fr_victor_hair:"Straight, past the shoulders, with a fringe.",m_h5:"Tied up high, two strands left loose.",m_h2:"Short and choppy, falling forward.",m_h7:"Shaggy layers, longer at the neck.",
  f_h1:"Long and wavy at the ends, with a fringe.",f_h2:"Cut straight at the jaw, with a full fringe.",f_h3:"Tied up high, with a side fringe.",f_h4:"Loose waves, parted in the middle.",f_h5:"Shaggy layers, longer at the neck."};
try{SHOP.forEach(function(it){var m=/^bs_hair_(.+)$/.exec(it[0]);if(m&&V420CUT[m[1]])it[5]=V420CUT[m[1]]})}catch(e){}
function v420Style(root){try{if(view!=="shop"||SHUB!=="stylist")return;root.querySelectorAll(".qs-grid").forEach(function(g){var A=[],B=[];
      [].forEach.call(g.children,function(c){var it=c.dataset&&c.dataset.card?shopItem(c.dataset.card):null;(it&&!itemFits(it)?B:A).push(c)});if(!A.length||!B.length)return;
      if([].indexOf.call(g.children,B[0])<A.length)B.forEach(function(c){g.appendChild(c)})})}catch(e){}}

htabCss("qb-v420-css",".v420ed{display:flex;align-items:center;justify-content:space-between;gap:10px;margin:2px 2px 8px;min-height:36px;font-weight:700;font-size:15px}.v420ed b{opacity:.65;font-weight:600;margin-left:4px}"
  +".v420ed .qedit{min-height:36px;padding:6px 14px;white-space:nowrap}"
  +".v420c{display:inline-flex;align-items:center;gap:3px;font-size:11.5px;line-height:14px;font-weight:600;color:#cdbf98;white-space:nowrap}.v420c .coin{width:10px;height:10px;flex:none;margin:0 0 0 1px}.v420c.v411xps{display:none}.q.done .v420c{opacity:.6}"
  +".q.v411r .tags{flex-basis:58px;width:58px}"
  +"@media (max-width:370px){.v420c.v411xps{display:inline-flex;margin:0 5px;vertical-align:-1px}.v420c.v411xps .coin{margin:0 1px 0 4px}}"
  +".q.v411r .qpri small.v420pl{display:block!important;font-size:9px;letter-spacing:0;text-transform:none}"
  /* one coin number: the same face everywhere, the Shop's pages included */
  +".coinpill,.coinpill b,.qs-coin,.qs-coin b,.lfhud .coinlive,.lfhud .coinlive b,.qs-btn:has(>i.coin),.v411meta,.gbmain{font-family:\"DM Sans\",system-ui,sans-serif!important;font-variant-numeric:tabular-nums;letter-spacing:0}"
  /* QA 12-29 LOW: the inbox's "Claim all" coin touched the dot and the number */
  +"[data-v283=claim]>i.coin{margin:0 4px}"
  +".coinpill b,.qs-coin b,.lfhud .coinlive b{font-weight:700}.qs-btn:has(>i.coin){font-weight:700;font-size:15px}"
  +".qs-cd{font-size:12px!important;color:#fff!important;opacity:1!important;background:rgba(8,10,20,.72);padding:4px 9px;border-radius:10px;line-height:1.2;text-align:center;text-wrap:balance;text-shadow:none!important}");
if(!(window.QB_WEB&&QB_WEB.noTest))window.__qbV420={cfg:V420,isNew:v420New,iface:v420Iface,coins:v420Coins,st:v420St};
