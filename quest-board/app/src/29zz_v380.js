/* ---------- Cal 2026-12-07 (via APPROVALS): 25 banners a tier; the 15 loot banners only drop ----------
   Cal: "There should be 25 banners per tier. The other ones that are loot drops just get added to tier 1." Then, on LEAD's two layouts:
   release order, 25 a tier ("Sure"; some banners change tier chip, nobody loses one), and the drops: "Just add them to tier 1 as well as
   owned once obtained."
   - Tiers (29zz_v231.js): 25 to a tier in release order, the free Studio first in Tier 1, counting only the banners the Shop sells.
   - The 15 loot banners (the ones ROOMS painted outside the tier looks; docs/REFERENCES.md has their rows):
     ink_vermilion, ink_jade, ink_indigo, paper_reef, paper_pass, paper_storm, glass_koi, glass_heron (already live: anyone who bought one
     keeps it) and paper_owl, paper_whale, paper_dragon, paper_comet, paper_bottle, ink_violet, ink_gold (never sold).
     They leave the Shop and its New / level-up notices. One you own shows in Tier 1, on top of its 25, under its style heading.
   - They drop on their own roll: 1 in 15 for each quest you finish, at most one a day, never one you own (Cal 12-07); a reveal card
     with Equip and Later. With all 15 owned, nothing more drops. About one a day in two at 12 tasks a day, so all 15 in about a month. */
var V380DROP=["ink_vermilion","ink_jade","ink_indigo","paper_reef","paper_pass","paper_storm","glass_koi","glass_heron",
  "paper_owl","paper_whale","paper_dragon","paper_comet","paper_bottle","ink_violet","ink_gold"];
var V380SET={};V380DROP.forEach(function(id){V380SET[id]=1});
/* the two never in the data: Owl Wood and Sky Whale (ROOMS f4c68fff, Papercut) */
try{[["paper_owl","Owl Wood"],["paper_whale","Sky Whale"]].forEach(function(r){if(!PCBG.some(function(b){return b[0]===r[0]}))PCBG.push([r[0],r[1],PCPRICE,0])})}catch(e){}
var v380Style0=v345Style;v345Style=function(id){return id==="paper_owl"||id==="paper_whale"?"Papercut":v380Style0.apply(this,arguments)};
/* reads the save directly: pcSt() checks pcHas(bg), which comes back here (QA 5c24b7f6: a loop that reset every worn loot banner to Studio) */
function v380Own(id){var o=S&&S.pc;return !!(o&&o.own&&typeof o.own==="object"&&o.own[id])}
/* a loot banner exists for this player only once they own it: so it is never sold, announced or counted in a tier */
var V380HIDE=0,v380Has0=pcHas;pcHas=function(id){var h=v380Has0.apply(this,arguments);return h&&(!V380SET[id]||(!V380HIDE&&v380Own(id)))};
/* the level-up's "N new banners in the Shop" (29zz_v179.js) never counts a loot banner, owned or not (QA 5c24b7f6 LOW) */
var v380Unl=v79Unlocks;v79Unlocks=function(){V380HIDE=1;try{return v380Unl.apply(this,arguments)}finally{V380HIDE=0}};
try{if(window.__qbV179)window.__qbV179.unlocks=v79Unlocks}catch(e){}
V231N=25;
v231Order=function(){var all=PCBG.map(function(b,i){return [b,i]}).filter(function(x){return x[0][0]!=="studio"&&!V380SET[x[0][0]]&&pcHas(x[0][0])});
  all.sort(function(x,y){return ((x[0][3]||0)-(y[0][3]||0))||(x[1]-y[1])});var t={studio:1};all.forEach(function(x,i){t[x[0][0]]=1+Math.floor(i/V231N)});
  V380DROP.forEach(function(id){if(pcHas(id))t[id]=1});return t};
/* a loot banner owned is always listed, whatever level the data gave it */
var v380Shop=pcShop;pcShop=function(){var lv0=null;try{PCBG.forEach(function(b){if(V380SET[b[0]]&&v380Own(b[0])&&(+b[3]||0)>0){(lv0=lv0||[]).push([b,b[3]]);b[3]=0}})}catch(e){}
  try{return v380Shop.apply(this,arguments)}finally{if(lv0)lv0.forEach(function(x){x[0][3]=x[1]})}};
/* the drop (Cal 12-07: "Can make it 1/15 chance of a banner drop. But only for these ones that we were about to throw away"): its own roll,
   1 in 15 for each quest finished (once per quest a day, never a tutorial task), at most one banner a day, never one already owned. */
var V380P=1/15,V380RND=Math.random;
function v380Day(){var t=today();if(!S.v380||typeof S.v380!=="object"||S.v380.d!==t)S.v380={d:t,ids:{},got:0};return S.v380}
function v380Pick(){var L=V380DROP.filter(function(id){return !v380Own(id)&&!!pcArt(id)&&PCBG.some(function(b){return b[0]===id})});return L.length?L[Math.floor(V380RND()*L.length)]:null}
function v380Drop(){var id=v380Pick();if(!id)return null;var o=pcSt();o.own[id]=1;try{if(o.seen)o.seen[id]=1}catch(e){}v380Day().got=1;persist();try{render()}catch(e){}
  var B=PCBG.filter(function(b){return b[0]===id})[0];return {id:id,name:B?B[1]:"A banner"}}
function v380Show(g){if(!g)return;var u=pcArt(g.id);
  modal('<div class="card box2 adv lootm v380m"><span class="label">Rare banner</span><div class="lootimg v380img">'+(u?'<img src="'+esc(u)+'" alt="">':'')+'</div><h2>'+esc(g.name)+'</h2>'
    +'<div class="reward reveal">Yours to keep. It\'s in the Shop, Tier 1.</div><div class="row" style="justify-content:center"><button type="button" class="btn" data-v380eq="'+esc(g.id)+'">Equip</button><button type="button" class="btn ghost" data-act="mclose">Later</button></div></div>');
  try{qbSnd("big")}catch(e){}try{burst(innerWidth/2,innerHeight/3,26)}catch(e){}}
var v380Toggle=toggle;toggle=function(id){var was=!!(S.done&&S.done[id]),r=v380Toggle.apply(this,arguments);
  try{if(!was&&S.done&&S.done[id]){var q=(S.quests||[]).filter(function(x){return x&&x.id===id})[0],D=v380Day();
      if(q&&!q.tut&&!D.ids[id]&&!D.got){D.ids[id]=1;if(V380RND()<V380P){var g=v380Drop();if(g)setTimeout(function(){try{v380Show(g)}catch(e){}},2600)}}}}catch(e){}
  return r};
document.addEventListener("click",function(e){var b=e.target.closest&&e.target.closest("[data-v380eq]");if(!b)return;e.preventDefault();e.stopPropagation();var id=b.dataset.v380eq,o=pcSt();
  if(!o.own[id])return;o.bg=id;persist();try{var m=b.closest(".modal");if(m)m.remove()}catch(x){} /* only the reveal: a level-up or chest under it stays (QA 423ae1ce LOW) */try{render()}catch(x){}try{socPublish(true)}catch(x){}pop("On your card")},true);
htabCss("qb-v380-css",".lootimg.v380img img{max-width:min(260px,80%);max-height:150px;border-radius:12px;filter:drop-shadow(0 6px 16px rgba(0,0,0,.5))}");
if(!(window.QB_WEB&&QB_WEB.noTest))window.__qbV380={drops:V380DROP,order:function(){return v231Order()},drop:v380Drop,show:v380Show,day:v380Day,has:function(id){return pcHas(id)},unl:function(a,b){return v79Unlocks(a,b)},rnd:function(f){V380RND=f||Math.random},w:function(){return LOOTW}};
