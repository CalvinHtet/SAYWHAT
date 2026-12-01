/* ---------- Cal 2026-11-30: banners in tiers of twenty, and the Shop keeps its place when you preview ----------
   Cal: "For the banners, I want them to be organized into tier 1, 2, 3, etc. instead of the art style. Because its hard to tell which
   new ones got added. I want 20 banners in each tier. When i preview a banner or any cosmetic item, do not have the page reset all the
   way at the top. Remember the scrolled position of the shop so we don't need to scroll all the way back up"
   - Tiers: every painted banner in the order it came out (its level, then the order it was added), twenty to a tier; so new banners
     always land in the newest tier. The Studio (free) sits first in Tier 1. Replaces the style chips (29zz_v218.js) and the sets I and
     II (29zz_v152.js); a tier is listed only once one of its banners is (a level not reached is still not shown, as before).
     It opens on the newest tier, or the tier of the banner being previewed.
   - Previewing (a banner, or trying on a piece) keeps the page where it is; the banner preview sticks to the top of the screen like the
     clothes mirror, so the preview and its Buy button stay in view. */
var V231N=20,V231SEL=0,V231KEEP=null;
/* painted banners in release order, studio first; their tier = 1 + floor(position / 20), the studio in tier 1 */
function v231Order(){var all=PCBG.map(function(b,i){return [b,i]}).filter(function(x){return x[0][0]!=="studio"&&pcHas(x[0][0])});
  all.sort(function(x,y){return ((x[0][3]||0)-(y[0][3]||0))||(x[1]-y[1])});var t={studio:1};all.forEach(function(x,i){t[x[0][0]]=1+Math.floor(i/V231N)});return t}
/* Cal 11-30 (later): "When a new banner comes up, i want a \"new\" text on the upper right of the banner ... until i click on it".
   S.pc.seen holds the banners already seen. The first time this runs, every banner already listed counts as seen (so a player is
   not met by a wall of New); from then on a banner that newly appears (a new painting, a tier reached) shows New on its top right
   until it is tapped (anywhere on its card). Its tier chip shows a dot while it holds one. */
function v231Seen(o,list){if(!o.seen||typeof o.seen!=="object"){o.seen={};list.forEach(function(b){o.seen[b[0]]=1});try{persist()}catch(e){}}return o.seen}
function v231New(o,id){return id!=="studio"&&!o.own[id]&&!(o.seen&&o.seen[id])}
pcShop=function(){var o=pcSt(),me=pcMe(),lvl=1;try{lvl=effLvl()}catch(e){}
  var tierOf=v231Order(),list=PCBG.filter(function(b){return pcHas(b[0])&&((b[3]||0)<=lvl||o.own[b[0]])});
  v231Seen(o,list);
  var tiers=[];list.forEach(function(b){var t=tierOf[b[0]]||1;if(tiers.indexOf(t)<0)tiers.push(t)});tiers.sort(function(x,y){return x-y});
  var sel=V231SEL&&tiers.indexOf(V231SEL)>=0?V231SEL:(PCTRY&&tierOf[PCTRY]&&tiers.indexOf(tierOf[PCTRY])>=0?tierOf[PCTRY]:tiers[tiers.length-1]||1);V231SEL=sel;
  var cnt={};list.forEach(function(b){var t=tierOf[b[0]]||1;cnt[t]=(cnt[t]||0)+(b[0]==="studio"?0:1)});
  var chips='<nav class="qs-tabs v231t" aria-label="Banner tiers">'+tiers.map(function(t){var nw=list.some(function(b){return (tierOf[b[0]]||1)===t&&v231New(o,b[0])});return '<button class="qs-tab'+(t===sel?" on":"")+'" data-v231="'+t+'">Tier '+t+' <small>'+cnt[t]+'</small>'+(nw?'<i class="v231dot" aria-label="new"></i>':'')+'</button>'}).join("")+'</nav>';
  var cards=list.filter(function(b){return (tierOf[b[0]]||1)===sel}).map(function(b){var id=b[0],own=id==="studio"||o.own[id],use=o.bg===id,btn;
    if(use)btn='<button class="qs-btn ghost" disabled>On your card</button>';else if(own)btn='<button class="qs-btn alt" data-act="pcuse" data-id="'+id+'">Use</button>';
    else btn='<button class="qs-btn'+(PCTRY===id?" alt":"")+'" data-act="pctry" data-id="'+id+'">'+(PCTRY===id?"Previewing":"Preview")+' &middot; <i class="coin"></i>'+b[2].toLocaleString()+'</button>';
    var u=id==="studio"?null:pcThumb(id);
    return '<article class="qs-card pc-bgc'+(use?" on":"")+'" data-card="pcbg_'+id+'">'+(v231New(o,id)?'<span class="v231new">New</span>':'')+'<div class="pcard pc-'+id+' mini"'+(u?' style="background-image:url(&quot;'+esc(u)+'&quot;)"':'')+'></div><h4>'+esc(b[1])+'</h4>'+btn+'</article>'}).join("");
  var T=PCTRY&&pcBy(PCTRY)&&pcHas(PCTRY)&&!o.own[PCTRY]&&pcOpenLv(PCTRY)?pcBy(PCTRY):null;if(!T)PCTRY="";
  var bask=T?'<div class="qs-bask pc-bask"><small>Previewing '+esc(T[1])+'</small>'+(S.coins>=T[2]?'<button class="qs-btn" data-act="pccheck" data-id="'+T[0]+'">Buy &middot; <i class="coin"></i>'+T[2].toLocaleString()+'</button>':'<button class="qs-btn ghost" disabled><i class="coin"></i>'+T[2].toLocaleString()+' &middot; need '+(T[2]-S.coins).toLocaleString()+' more</button>')+'<button class="qs-link" data-act="pctry" data-id="">Back to mine</button></div>':'';
  return '<div class="pc-prev'+(T?" v231on":"")+'">'+pcHtml(me,190,T?T[0]:"")+bask+'</div><section class="qs-sec"><h3>Banners</h3>'+chips+(list.length<2?'<p class="qs-note">More are on their way.</p>':'')+'<div class="qs-grid">'+cards+'</div></section>'};
/* a tap anywhere on a banner's card clears its New (the badge goes at once; the chip's dot on the next redraw) */
window.addEventListener("click",function(e){var c=e.target.closest&&e.target.closest('[data-card^="pcbg_"]');if(!c)return;try{var o=pcSt(),id=c.getAttribute("data-card").slice(5);if(!o.seen)o.seen={};if(!o.seen[id]){o.seen[id]=1;persist();var nb=c.querySelector(".v231new");if(nb)nb.remove()}}catch(x){}},true);
/* a tier chip: show that tier, keep the page where it is */
document.addEventListener("click",function(e){var b=e.target.closest&&e.target.closest("[data-v231]");if(!b)return;e.preventDefault();e.stopPropagation();V231SEL=+b.getAttribute("data-v231")||1;V231KEEP=window.scrollY;render()},true);
/* Preview a banner: as before (29zz_v152.js), without jumping to the top. On window, in the capture phase, so it runs before
   29zz_v152.js's own document handler (which would jump to the top) and stops it */
window.addEventListener("click",function(e){var b=e.target.closest&&e.target.closest("[data-act=pctry]");if(!b)return;e.preventDefault();e.stopPropagation();var id=b.dataset.id,o=pcSt();
  if(id&&pcBy(id)&&!o.own[id]&&!pcOpenLv(id)){pop("Opens at level "+pcLv(id));return}PCTRY=PCTRY===id?"":(id||"");V231KEEP=window.scrollY;render()},true);
/* Try on a piece or take it off: mark the place so the redraw keeps it (15_shop.js's handler still does the work) */
document.addEventListener("click",function(e){var b=e.target.closest&&e.target.closest('[data-act="qstry"],[data-act="qsclear"]');if(b&&view==="shop")V231KEEP=window.scrollY},true);
function v231Back(y){try{window.scrollTo(0,Math.min(y,Math.max(0,document.documentElement.scrollHeight-window.innerHeight)))}catch(e){}}
var v231Render=render;render=function(){var y=V231KEEP;V231KEEP=null;var r=v231Render.apply(this,arguments);
  if(y!=null&&view==="shop"){v231Back(y);/* pictures that load a moment later can change the height: hold the place for a few frames */
    var n=0,keep=function(){if(++n>8||Math.abs(window.scrollY-y)<2)return;v231Back(y);requestAnimationFrame(keep)};requestAnimationFrame(keep)}
  return r};
htabCss("qb-v231-css",".pc-bgc{position:relative}.pc-bgc .v231new{position:absolute;top:8px;right:8px;z-index:2;padding:2px 8px;border-radius:999px;background:var(--gold,#ffc857);color:#1a1205;font-size:11px;font-weight:800;letter-spacing:.06em;text-transform:uppercase;box-shadow:0 2px 6px rgba(0,0,0,.45);pointer-events:none}"
  +".v231t .v231dot{display:inline-block;width:7px;height:7px;border-radius:50%;background:var(--gold,#ffc857);margin-left:5px;vertical-align:middle}"
  +".v231t{display:flex;flex-wrap:nowrap;overflow-x:auto;gap:8px;scrollbar-width:none;margin:6px 0 10px}.v231t::-webkit-scrollbar{display:none}.v231t .qs-tab{white-space:nowrap;flex:0 0 auto}.v231t small{opacity:.6;margin-left:2px}"
  +".pc-prev.v231on{position:sticky;top:6px;z-index:30;padding:8px 0 10px;background:linear-gradient(180deg,rgba(11,14,26,.94),rgba(11,14,26,.84));border-radius:14px;backdrop-filter:blur(6px);-webkit-backdrop-filter:blur(6px)}"
  +"@media (max-width:640px){.pc-prev.v231on{top:42px}.pc-prev.v231on .pcard{max-height:34vh;width:auto;aspect-ratio:3/4;margin:0 auto}}");/* QA LOW: on a phone, below the fixed coin pill (8-37 px) */
if(!(window.QB_WEB&&QB_WEB.noTest))window.__qbV231={order:v231Order,sel:function(t){V231SEL=t},html:function(){return pcShop()},n:V231N,
  add:function(id,lv){PCBG.push([id,"Test "+id,PCPRICE,lv])},shop:function(){try{closeModals()}catch(e){}v59Banners();STYTAB="bg";render()},street:function(){try{closeModals()}catch(e){}view="shop";window._qsSeen=1;shubGo("street")},try:function(){return PCTRY},lvl:function(){return effLvl()},has:function(id){return pcHas(id)},seen:function(){return pcSt().seen},unsee:function(id){var o=pcSt();if(o.seen)delete o.seen[id]}};
