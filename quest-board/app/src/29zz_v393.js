/* ---------- Cal 2026-12-09: levels raise an ally's stats; a simpler "Who goes?" ----------
   Cal: "in the ally level up screen, the ally's stats do not increase when i click level up and pay the gold. It should start lower and
   each time I level them up, their stats should increase."
   - The card showed fixed numbers (TEAM stats, unused by crawls). It now shows the four crawl stats (Might, Luck, Haul, Grit), and a level
     scales them: half strength at level 1, +10% of the ally's own numbers each level, today's numbers at level 6, 1.4x at level 10. Beside
     each stat, what the next level adds. Every crawl number reads these, so a level shows on the stats and in the odds.
   - This takes over 29zz_v372.js's hidden level terms for success (-20 at level 1, +4 a level), finds (+1% a level) and hurt (-2% a level),
     which are set to 0 here. The coin bonus for levels (+10% a level, +30% at 10, Cal 12-07) stays as it was.
   Cal: "There are also too many details when selecting someone to go on a crawl. i just need success rate as the biggest bar on the top,
   then in smaller text at the bottom, coin and rare item drop rate ... with icons ... arrows" (his example: Rafe 68% success, coin one
   green arrow up, jewel two green arrows up).
   - Each ally's row: name, level, their chance of success as a big number and bar (with the best others filling a Deep party), and under
     it a coin and a jewel with arrows. The foot keeps the chosen party's chance, its exact coins and treasure chance, and the Send button.
   - The arrows (Cal asked for help with the ranges; spec docs/specs/2026-12-09_SPEC_crawl_picker_arrows.md):
       coins, the size of the purse on a success against the dungeon's normal pay: 2 down under 1.2x, 1 down 1.2x to 1.5x, 1 up 1.5x to 2x,
       2 up 2x and over. A success always pays; 2 down is a small purse, never none. A failed crawl pays nothing, as now.
       treasure, the chance of a rare find on a success: 2 down under 15%, 1 down 15-24%, 1 up 25-39%, 2 up 40% and over, capped at 60%
       (never sure). Success itself stays capped at 95%. */
V372CH=0;V372CHLV=0;V372FIND=0;V372HURT=0;
/* QA 7dbc21a8 MED: with Grit scaled and the level term gone, hurt rose at every level (Lv1 16 -> 24%, Lv10 5.5 -> 12.5%). Hurt keeps the
   old curve: the ally's full Grit and 2% less a level (29zz_v372.js), so a level never makes a crawl more dangerous. */
V372HURT=.02;
/* and treasure keeps its +1% a level on top of the scaled Luck, so level 10 finds more than before (Lv10 21 -> 26%), level 1 less */
V372FIND=.01;var V393RAW=0;
var v393Hurt0=v284HurtCh;v284HurtCh=function(){V393RAW=1;try{return v393Hurt0.apply(this,arguments)}finally{V393RAW=0}};
/* QA b85a11ee LOW: the rest days read Grit too (4+ rests 1 day): the full Grit, as v2.61 */
var v393Days0=v284Days;v284Days=function(){V393RAW=1;try{return v393Days0.apply(this,arguments)}finally{V393RAW=0}};
function v393F(k){if(V393RAW)return 1;try{return typeof v372Can==="function"&&v372Can(k)?.5+.1*(v372Lv(k)-1):1}catch(e){return 1}}
var v393Eff=v284Eff;v284Eff=function(k){return v393Eff.apply(this,arguments)*v393F(k)};
function v393Stats(k){var s=v284Stats(k),f=v393F(k),o={};V284K.forEach(function(x){o[x]=Math.round(s[x]*f*10)/10});return o}
function v393Next(k){try{if(!v372Can(k)||v372Lv(k)>=V372MAX)return null;var s=v284Stats(k),o={};V284K.forEach(function(x){o[x]=Math.round(s[x]*.1*10)/10});return o}catch(e){return null}}
var V393MAXST=7;
function v393Block(k){var s=v393Stats(k),nx=v393Next(k);
  return '<div class="v393st" data-v393k="'+esc(k)+'"><span class="label v362h">Crawl stats</span>'+V284K.map(function(x){var v=s[x];
    return '<div class="tm-st v393r"><span>'+V284NM[x]+'</span><i><b style="width:'+Math.min(100,v/V393MAXST*100).toFixed(1)+'%"></b></i><em>'+v.toFixed(1)+'</em>'+(nx&&nx[x]?'<u class="v393nx" aria-label="next level adds '+nx[x]+'">+'+nx[x].toFixed(1)+'</u>':'')+'</div>'}).join("")
    +'<small class="v393sub">Every level makes these stronger. Crawls also grow one stat every 10 trips.</small></div>'}
var v393Open=v362Open;v362Open=function(kind,id){var r=v393Open.apply(this,arguments);try{var k=(kind==="team"?"t:":"a:")+id;if(typeof V284ST==="undefined"||!V284ST[k])return r;
    var all=document.querySelectorAll("#layer .modal .v362w"),w=all[all.length-1];if(!w||w.querySelector(".v393st"))return r;
    [].forEach.call(w.querySelectorAll(".v362h"),function(h){if(/Crawl stats/i.test(h.textContent))h.remove()});[].forEach.call(w.querySelectorAll(".tm-st"),function(e){e.remove()});
    var lv=w.querySelector(".v372lv");if(lv)lv.insertAdjacentHTML("afterend",v393Block(k));else w.insertAdjacentHTML("beforeend",v393Block(k))}catch(e){}return r};
/* a level bought: the stats redraw (29zz_v372.js's own listener has already redrawn the level row) */
document.addEventListener("click",function(e){var b=e.target.closest&&e.target.closest("[data-v372up]");if(!b)return;var k=b.dataset.v372up;
  setTimeout(function(){try{var w=document.querySelector('#layer .v393st[data-v393k="'+k+'"]');if(w)w.outerHTML=v393Block(k)}catch(x){}},0)});
/* ---- the arrows ---- */
var V393GEMCAP=.6;
function v393Coin(m){return m<1.2?-2:m<1.5?-1:m<2?1:2}
function v393Gem(g){return g<.15?-2:g<.25?-1:g<.4?1:2}
function v393Ar(n,what){var up=n>0,c=Math.abs(n);return '<u class="v393ar '+(up?'up':'dn')+'" aria-label="'+what+': '+(up?(c>1?'very good':'good'):(c>1?'very low':'low'))+'">'+(up?'&#9650;':'&#9660;').repeat(c)+'</u>'}
function v393Party(k,P,need){if(need<=1)return [k];return [k].concat(P.free.filter(function(x){return x!==k})).slice(0,need)}
/* QA 7dbc21a8: the shown treasure % counts the ally's own rare-find perk (V214CUR is only set while claiming), and the real roll has the
   same 60% cap as the display */
function v393Find(d,party,deep){var c0=V214CUR,set=!c0&&party&&party.length;if(set)V214CUR={who:party[0]};
  try{return Math.min(V393GEMCAP,crawlChance()+v284Luck(d,party,deep))}finally{if(set)V214CUR=c0}}
var v393Ch0=crawlChance;crawlChance=function(){return Math.min(V393GEMCAP,v393Ch0.apply(this,arguments))};
function v393Purse(d,party,deep){return 1+v284Haul(d,party,deep)}
function v393Row(k,d,P,need){var p=v284Chance(d,v393Party(k,P,need),P.deep),m=v393Purse(d,[k],P.deep),g=v393Find(d,[k],P.deep),cl=p>=75?'hi':p>=50?'mid':'lo';
  return '<span class="v393top"><b class="v393nm">'+esc(v210Name(k))+'</b><em class="v372tag">Lv '+v372Lv(k)+'</em><b class="v393p '+cl+'">'+p+'%<small> success</small></b></span>'
    +'<i class="v393bar '+cl+'"><s style="width:'+p+'%"></s></i>'
    +'<span class="v393fx"><span>&#x1FA99; '+v393Ar(v393Coin(m),'coins')+'</span><span class="v393sep">|</span><span>&#x1F48E; '+v393Ar(v393Gem(g),'treasure')+'</span></span>'}
function v393Rows(){var P=V284PK,m=document.querySelector("#layer .v284pk");if(!P||!m)return;var d=v284Dng(P.id),need=v284Need(d,P.deep);
  [].forEach.call(m.querySelectorAll("[data-v284who]"),function(b){var k=b.getAttribute("data-v284who"),body=b.querySelector(".v284b");if(body&&!body.classList.contains("v393b")){body.classList.add("v393b");body.innerHTML=v393Row(k,d,P,need)}});
  if(!m.querySelector(".v393key")){var l=m.querySelector(".v284list");if(l)l.insertAdjacentHTML("beforebegin",'<p class="v393key">&#x1FA99; how big the purse is &nbsp;&middot;&nbsp; &#x1F48E; chance of a treasure</p>')}}
var v393Pk=v284Open;v284Open=function(){var r=v393Pk.apply(this,arguments);try{v393Rows();v393Sum()}catch(e){}return r};
var v393Paint=v284Paint;v284Paint=function(){var r=v393Paint.apply(this,arguments);try{v393Rows();v393Sum()}catch(e){}return r};
function v393Sum(){var P=V284PK,m=document.querySelector("#layer .v284pk");if(!P||!m)return;var d=v284Dng(P.id),need=v284Need(d,P.deep),sel=P.sel,sum=m.querySelector(".v284sum");if(!sum||!sel.length||sel.length>need)return;
  var p=v284Chance(d,sel,P.deep),coins=Math.round(v284Pay(d,P.deep)*v393Purse(d,sel,P.deep)),g=v393Find(d,sel,P.deep),short="";
  if(sel.length<need)short='<p class="v393short">Short-handed: '+sel.length+' of '+need+'. Less chance, more risk of coming home hurt.</p>';
  sum.innerHTML='<div class="v284pct'+(p>=75?' hi':p>=50?' mid':' lo')+'"><b>'+p+'%</b><span>chance it works</span><i><s style="width:'+p+'%"></s></i></div>'
    +'<p class="v393line">If it works: &#x1FA99; <b>'+coins.toLocaleString()+'</b> coins &middot; &#x1F48E; <b>'+Math.round(g*100)+'%</b> treasure</p>'+short}
htabCss("qb-v393-css",".v393st{margin-top:8px}.v393r{position:relative}.v393st .tm-st.v393r{grid-template-columns:62px 1fr 28px 34px;gap:6px}.v393st .tm-st.v393r em{text-align:right}.v393st .v393nx{margin-left:0;text-align:left}.v393r .v393nx{text-decoration:none;font-size:11px;font-weight:800;color:#5ee08a;margin-left:6px;white-space:nowrap}"
  +".v393sub{display:block;margin-top:6px;font-size:11.5px;color:var(--muted)}"
  +".v284pk .v284keys,.v284pk .v284g{display:none}.v393key{margin:0;font-size:11.5px;color:var(--muted);text-align:center}"
  +".v393b{gap:3px!important}.v393top{display:flex;align-items:baseline;gap:6px;min-width:0}.v393nm{font-size:15px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.v393top .v372tag{font-style:normal;font-size:11px;color:var(--muted)}"
  +".v393p{margin-left:auto;font-size:22px;line-height:1;white-space:nowrap}.v393p small{font-size:11px;font-weight:600;color:var(--muted)}.v393p.hi{color:#5ee08a}.v393p.mid{color:#ffd166}.v393p.lo{color:#ff6b6b}"
  +".v393bar{display:block;height:7px;border-radius:4px;background:rgba(255,255,255,.1);overflow:hidden}.v393bar s{display:block;height:100%;text-decoration:none}.v393bar.hi s{background:#5ee08a}.v393bar.mid s{background:#ffd166}.v393bar.lo s{background:#ff6b6b}"
  +".v393fx{display:flex;align-items:center;gap:8px;font-size:12px}.v393sep{opacity:.35}.v393ar{text-decoration:none;font-size:11px;letter-spacing:-1px;font-weight:900}.v393ar.up{color:#5ee08a}.v393ar.dn{color:#ff6b6b}"
  +".v393line{margin:0;font-size:13px}.v393short{margin:0;font-size:12px;color:var(--warn,#ffb35c)}");
if(!(window.QB_WEB&&QB_WEB.noTest))window.__qbV393={stats:v393Stats,f:v393F,coin:v393Coin,gem:v393Gem,find:function(id,party,deep){return v393Find(v284Dng(id),party,deep)},purse:function(id,party,deep){return v393Purse(v284Dng(id),party,deep)}};
