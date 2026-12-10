/* ---------- Cal 2026-12-09: windfalls, a boost on every relic, and a lid on the trophy crawl coins ----------
   Cal (via APPROVALS): "approve windfalls and relics. Make sure they are balanced so that by higher levels, we are not getting ridiculous
   amounts of exp boost or money. it should feel balanced and scaled properly. Yes remove the dungeon wearables." (docs/specs/
   2026-12-09_SPEC_dungeon_drops.md; the wearables were already off: 29zz_v390.js adds none.)
   - Windfalls (his "pouch of diamonds"): 1 crawl in 12 that works also brings a windfall, 4.5x that crawl's base pay (so a Deep crawl's is
     bigger, and every dungeon gains about the same: ~+37% of base pay on average). Each dungeon has two of its own lines. It is paid at
     once and shown as a gold card in the win window, or as a row in Claim All. Scaled to the base pay, not to the trophy and level
     multipliers, so it matters early and fades to a small extra late.
   - Relics: the 26 shelf relics each get one small boost (they gave 1% crawl coins or 1% sooner each). All 26 together: quests +4% XP,
     quests +4% coins, crawls +4% coins and 8% sooner, rare finds +3 points, hurt -9 points, +2 free bounty rerolls a day, Training +6% XP.
     Shop discounts were left out: the Shop is the coin sink the economy leans on.
   - The lid: everything trophies add to crawl coins (pieces and set bonuses) counts up to +150% (x2.5), whatever is owned past that. With
     all 13 sets and the relics the sum is about +177%, so the last sets add their other buffs but no more crawl coins. */
var V396WF=1/12,V396WFX=4.5,V396CAP=1.5,V396FORCE=null;
var V396LINES={cellar:["A jar of old coins behind the pickled onions.","A cellar rat's hoard, every coin polished."],
  foodcourt:["Every tip jar in the food court, still full.","A cash drawer someone forgot to lock."],
  metro:["A lost-and-found box, mostly wallets.","Fare coins swept into a drain for years."],
  library:["Pressed between pages: a stack of old banknotes.","A late-fee jar nobody ever emptied."],
  sewer:["A pouch of rings caught in a grate.","Coins glowing under the neon water."],
  rink:["A skate locker full of prize money.","Frozen in the ice: a roll of bills, still dry."],
  tower:["The vault's petty cash, wound up in a gear box.","A clockmaker's savings tin."],
  market:["A merchant's strongbox, hidden under a stall.","Lucky coins from a fountain under the stalls."],
  mines:["A pouch of diamonds, wedged behind a cart rail deep in the cave.","A seam of raw gold where the lantern light hit."],
  aquarium:["A pearl the size of a fist, rolling loose in the tunnel tank.","A diver's lost treasure chest."],
  arcade:["A coin pusher, finally tipped over.","The change machine's last load."],
  observatory:["A meteorite of solid gold.","A patron's donation box, never opened."],
  spire:["The warden's tithe, a whole floor of it.","A crown's worth of loose gems."]};
function v396Line(d){var L=V396LINES[d.id]||["A forgotten stash of coins."];return L[Math.floor(Math.random()*L.length)]}
var V396LAST=null;
/* crawlFind runs only on a crawl that works: the windfall rolls there too */
var v396Find0=crawlFind;crawlFind=function(d,r){var g=v396Find0.apply(this,arguments);
  try{if(d&&!(r&&r.npc)&&(V396FORCE!=null?V396FORCE:Math.random()<V396WF)){var deep=!!(r&&r.deep),base=typeof v284Pay==="function"?v284Pay(d,deep):v214Pay(d),n=Math.max(50,Math.round(base*V396WFX/10)*10);
      S.coins+=n;S.earnedC=(S.earnedC||0)+n;var w={kind:"windfall",n:n,line:v396Line(d),given:1};V396LAST=w;if(typeof V289F!=="undefined"&&V289F)V289F.push(w);persist()}}catch(e){}
  return g};
function v396Card(w){return '<div class="v396wf"><span class="v396ic" aria-hidden="true">&#x1F48E;</span><span><small class="label">Windfall</small><b>+'+(+w.n).toLocaleString()+' coins</b><small>'+esc(w.line)+'</small></span></div>'}
var v396Claim0=dngClaim;dngClaim=function(){V396LAST=null;var out=v396Claim0.apply(this,arguments);
  try{var w=V396LAST;V396LAST=null;if(w&&!(typeof V289F!=="undefined"&&V289F)){var m=[].slice.call(document.querySelectorAll("#layer .modal .adv")).pop();
      if(m&&!m.querySelector(".v396wf")){var at=m.querySelector(".reward");if(at)at.insertAdjacentHTML("afterend",v396Card(w));else{var h=m.querySelector("h2");if(h)h.insertAdjacentHTML("afterend",v396Card(w))}
        try{burst(innerWidth/2,innerHeight/2,28)}catch(e){}}}}catch(e){}return out};
/* QA 3e5f9ec4 LOW: a crawl's row in Claim All showed its windfall twice (the row's coins already held it, then the windfall row). The
   windfall now counts as the row's treasure (box), so the row shows the crawl's own pay; the headline total was already every coin paid. */
var v396Spl0=v289Splash;v289Splash=function(out){try{(out||[]).forEach(function(x){(x.finds||[]).forEach(function(g){if(g&&g.kind==="windfall")x.box=(x.box||0)+(+g.n||0)})})}catch(e){}return v396Spl0.apply(this,arguments)};
try{var v396Fd0=v289FindHtml;v289FindHtml=function(g){if(g&&g.kind==="windfall")return '<div class="v289fd v396row">'+v396Card(g).replace(/^<div class="v396wf">|<\/div>$/g,"")+'</div>';return v396Fd0.apply(this,arguments)}}catch(e){}

/* ---- relic boosts ---- */
var V396B={coin:[{coin:1},"Quests pay 1% more coins"],xp:[{xp:1},"Every quest earns 1% more XP"],mt:[{mt:.02},"Dungeon crawls come back 2% sooner"],
  mc:[{mc:.01},"Dungeon crawls bring home 1% more coins"],gift:[{gift:.01},"Rare finds come home 1% more often"],hurt:[{hurt:.03},"3% less chance of coming home hurt"],
  roll:[{roll:1},"One more free bounty reroll a day"],train:[{train:3},"Training earns 3% more XP"]};
var V396REL={fortune_cookie:"coin",soda_cup:"train",escalator_key:"mt",atlas:"xp",silent_bell:"hurt",bookmark:"roll",score_digit:"xp",mitten:"hurt",
  whistle:"mt",haggle_scale:"coin",moth_jar:"gift",stall_token:"roll",pearl:"mc",shark_key:"gift",glass_starfish:"xp",bottled_star:"gift",star_chart:"mt",
  meteorite:"mc",mushroom_jar:"train",cellar_key:"coin",pantry_ledger:"xp",ticket:"mt",pocket_watch:"hurt",valve_wheel:"mc",stopped_gear:"coin",gold_token:"mc"};
try{TSETS.relic.pieces.forEach(function(p){var k=V396REL[p.id],B=k&&V396B[k];if(B)p.buff=Object.assign({text:B[1]},B[0])})}catch(e){}
function v396B(k){try{return dgBuff(k)}catch(e){return 0}}
var v396Hurt0=v284HurtCh;v284HurtCh=function(){var c=v396Hurt0.apply(this,arguments),h=v396B("hurt");return h?Math.max(.05,c-h):c};
var v396Tr0=econTrainXp;econTrainXp=function(){var x=v396Tr0.apply(this,arguments),t=v396B("train");return t?Math.round(x*(1+t/100)):x};
/* QA ff4a2776 MED: the base is 3 plus the rerolls earned by level (29zz_v288.js), worked out each time, never the number at load */
var V396RR0=BQRR;function v396RR(){var b=V396RR0;try{if(typeof v288Rr==="function")b=3+v288Rr()}catch(e){}BQRR=b+Math.round(v396B("roll"))}
var v396Roll0=bqRoll;bqRoll=function(){v396RR();return v396Roll0.apply(this,arguments)};
var v396Drop0=bqDrop;bqDrop=function(){v396RR();return v396Drop0.apply(this,arguments)};
var v396Bty0=btyHtml;btyHtml=function(){v396RR();return v396Bty0.apply(this,arguments)};

/* ---- the lid on trophy crawl coins ---- */
function v396Tro(){return v396B("mc")+v396B("mission")}
var v396Mult0=crawlMult;crawlMult=function(){var m=v396Mult0.apply(this,arguments),t=v396Tro();return t>V396CAP?m*(1+V396CAP)/(1+t):m};

htabCss("qb-v396-css",".v396wf{display:flex;align-items:center;gap:10px;margin:8px 0;padding:10px 12px;border-radius:12px;text-align:left;background:linear-gradient(135deg,rgba(255,210,122,.22),rgba(255,170,60,.10));border:1px solid rgba(255,210,122,.55);box-shadow:0 0 18px rgba(255,200,90,.25)}"
  +".v396wf .v396ic{font-size:30px;line-height:1;flex:0 0 auto;width:36px;text-align:center}.v396wf span{display:flex;flex-direction:column;min-width:0}.v396wf .label{color:#ffd27a}.v396wf b{font-size:18px;color:#ffe3a3}.v396wf small{font-size:12px;opacity:.9}"
  +".v396row{display:flex;align-items:center;gap:10px}");
if(!(window.QB_WEB&&QB_WEB.noTest))window.__qbV396={force:function(v){V396FORCE=v},REL:V396REL,LINES:V396LINES,
  totals:function(){return {mc:v396B("mc"),mission:v396B("mission"),xp:v396B("xp"),coin:v396B("coin"),mt:v396B("mt"),gift:v396B("gift"),hurt:v396B("hurt"),roll:v396B("roll"),train:v396B("train"),mult:crawlMult(),rr:(v396RR(),BQRR),chance:crawlChance()}},
  allOwned:function(){var t=dgState();Object.keys(TSETS).forEach(function(s){t[s]=t[s]||{};TSETS[s].pieces.forEach(function(p){t[s][p.id]=1})})},
  trainXp:function(a,b){return econTrainXp(a,b)},lvRr:function(){try{return typeof v288Rr==="function"?v288Rr():0}catch(e){return 0}}};
