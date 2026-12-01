/* ---------- Cal 2026-12-01 (UI pass, Update A): the Pet Store ----------
   Cal: "The pet store does not allow me to try on any clothes. The pet store also lags a lot. i also don't want to see the other shop tabs
   for the other pets if I have not unlocked them. Only provide a tab if we have bought that pet. Once purchased, I want the option to switch
   pets by selecting them in the home tab of the pet store. Replace this home icon with a pet paw icon. Remove "The Shop" from the top left.
   Move the tabs for the home, and the other pet shop tabs underneath the pet card. Move the pet card all the way to the top. The Shop button
   to return should be replaced with "return" and be on the top left inside the pet card. The coins is top right inside the pet card."
   - Try-on: a pet that has changed (evolved) is drawn from its new form's frames, which have no fit points yet, so nothing it tried on
     showed. Clothes are made for the first form, so the try-on card shows the pet in its first form, wearing them, and says so.
   - Lag: Try on and Take off redrew the whole app. They now redraw only the pet card and the pressed button.
   - Tabs: the paw (the store's front) and one per pet you own. The front lists the companions; tap one you own to switch to it.
   - Layout: no "The Shop" heading or back bar; the pet card is first, with Return (top left) and your coins (top right) inside it, and
     the tabs under it. */
var V258BASE=0;
var v258Form=p2Form;p2Form=function(){return V258BASE?null:v258Form.apply(this,arguments)};
function v258Top(){return '<div class="p2top"><button type="button" class="shub-back p2ret" data-shub="home">Return</button>'+coinPillHtml("p2coin")+'</div>'}
var v258Head=p2TryHead;p2TryHead=function(k){var P=p2().own[k];if(!P)return "";var evo=!!(P&&P.form);V258BASE=evo?1:0;var h;try{h=v258Head.apply(this,arguments)}finally{V258BASE=0}
  if(evo)h=h.replace('<div class="qs-worn">','<div class="qs-worn"><small class="p2first">Shown in its first form</small>');
  h=h.replace(/data-act="p2tryoff"/g,'data-act="v258off"');
  return h.replace('<aside class="qs-mirror','<aside class="qs-mirror p2card').replace('<div class="qs-glass',v258Top()+'<div class="qs-glass')};
var v258Hero=p2Hero;p2Hero=function(){return v258Hero.apply(this,arguments).replace('<div class="p2hero','<div class="p2card p2hero').replace(/(<div class="p2card p2hero[^"]*">)/,"$1"+v258Top())};
function v258Paw(){return '<svg viewBox="0 0 24 24" width="26" height="26" fill="currentColor" aria-hidden="true"><ellipse cx="12" cy="16.2" rx="4.6" ry="3.8"/><ellipse cx="5.6" cy="10.6" rx="2" ry="2.6"/><ellipse cx="9.4" cy="6.6" rx="2" ry="2.7"/><ellipse cx="14.6" cy="6.6" rx="2" ry="2.7"/><ellipse cx="18.4" cy="10.6" rx="2" ry="2.6"/></svg>'}
p2Store=function(){var o=p2();if(!o.seen){o.seen=1;persist()}var own=["slime","wolf","wyvern"].filter(function(k){return PETS[k]&&o.own[k]});if(P2TAB!=="home"&&own.indexOf(P2TAB)<0)P2TAB="home";
  var nav='<nav class="p2nav" aria-label="Pet Store">'+["home"].concat(own).map(function(k){
      return '<button type="button" class="p2g'+(P2TAB===k?" on":"")+'" data-act="p2tab" data-id="'+k+'" aria-label="'+(k==="home"?"Pet Store":esc(o.own[k].n)+"'s clothes")+'">'+(k==="home"?v258Paw():p2Glyph(k))+'</button>'}).join("")+'</nav>';
  if(P2TAB!=="home"){var head=p2TryHead(P2TAB),body=p2Clothes(P2TAB);body=body.replace(/<aside class="qs-mirror[\s\S]*?<\/aside>/,"");return head+nav+body}
  var hero=p2Hero(),m=petMine(),first=hero.indexOf("p2top")<0?v258Top():"";
  return first+hero+nav+'<section class="qs-sec"><h3>Companions</h3><div class="qs-grid pz-grid">'+PET_ORDER.map(p2Card).join("")+'</div></section>'
    +'<section class="qs-sec"><h3>Care</h3><div class="qs-grid">'+["treat","milk","stone"].map(p2CareCard).join("")+'</div></section>'};
/* switching: an owned companion's card says Switch to */
var v258Card=p2Card;p2Card=function(k){return v258Card.apply(this,arguments).replace('data-act="p2out" data-id="'+k+'">Take out</button>','data-act="p2out" data-id="'+k+'">Switch to '+esc((p2().own[k]||{}).n||"")+'</button>')};
/* try-on without redrawing the app: the pet card and the pressed buttons only. The buttons get their own action names: the old handler
   (29zz_v150.js, capture) caught the same tap first, so a tap toggled the piece on and straight back off */
var v258Cards=p2TryCards;p2TryCards=function(){return v258Cards.apply(this,arguments).replace(/data-act="p2try"/g,'data-act="v258try"')};
function v258Paint(k){try{var a=document.querySelector(".qshop .qs-mirror.p2card");if(a){var t=document.createElement("div");t.innerHTML=p2TryHead(k);var nb=t.firstElementChild;if(nb)a.replaceWith(nb)}
    var T=P2TRY[k]||{};[].forEach.call(document.querySelectorAll('.qshop [data-act="v258try"]'),function(b){var c=pzCl()[b.dataset.id];if(!c)return;var on=T[pzSlot(c.kind)]===b.dataset.id;b.classList.toggle("alt",on);
      b.innerHTML=b.innerHTML.replace(/^(Trying on|Try on)/,on?"Trying on":"Try on")})}catch(e){try{render()}catch(x){}}}
document.addEventListener("click",function(e){var b=e.target.closest&&e.target.closest('.qshop [data-act="v258try"],.qshop [data-act="v258off"]');if(!b)return;e.preventDefault();e.stopPropagation();var id=b.dataset.id,o=p2();
  if(b.dataset.act==="v258off"){delete P2TRY[id];v258Paint(id);return}
  var c0=pzCl()[id];if(!c0||!o.own[c0.pet])return;var T=P2TRY[c0.pet]=P2TRY[c0.pet]||{},sl=pzSlot(c0.kind);if(T[sl]===id)delete T[sl];else T[sl]=id;v258Paint(c0.pet)},true);
htabCss("qb-v258-css",".qshop.shub-pets>header.qs-top,.qshop.shub-pets>.shub-bar{display:none!important}body:has(.qshop.shub-pets) .zx-coins{display:none!important}"
  +".qshop.shub-pets .p2card{position:relative}.qshop.shub-pets .p2top{position:absolute;left:8px;right:8px;top:8px;display:flex;justify-content:space-between;align-items:center;z-index:3;pointer-events:none}"
  +".qshop.shub-pets .p2top>*{pointer-events:auto}.qshop.shub-pets .p2ret{min-height:34px;padding:0 14px;font-size:13px;background:rgba(10,12,22,.55);color:#fff;border-color:rgba(255,255,255,.25)}"
  +".qshop.shub-pets .p2hero.p2card{padding-top:52px}.qshop.shub-pets .qs-mirror.p2card{padding-top:50px}.qshop.shub-pets .qs-mirror.p2card .qs-worn{padding-right:0!important}"
  +".qshop.shub-pets>.p2top{position:relative;left:auto;right:auto;top:auto;margin-bottom:10px}"
  +".qshop.shub-pets .p2first{display:block;opacity:.7;font-size:11px;margin-bottom:2px}.qshop.shub-pets .p2nav{margin:10px 0 12px}");
if(!(window.QB_WEB&&QB_WEB.noTest))window.__qbV258={store:function(){return p2Store()},paint:v258Paint};
