/* ---------- Cal 2026-12-01 (UI pass): banners ----------
   Cal: "In the Banner purchase screen, Next to the tier tab, i want a tab for "owned" where you can see the ones you have bought. Also, when we
   are previewing the items in the banner, instead of having the preview card follow you while you scroll since it covers a huge chunk of the
   page, I want it to open up a splash screen where it applies the banner so you can preview it, and then two buttons for "Purchase" and
   "Exit". Purchase will buy the banner and equip it. Exit will close the splash screen and deselect the previewed banner."
   - An "Owned" tab after the tier tabs: the banners you have (and Studio), each with Use or On your card.
   - No card at the top of the page any more. Preview opens a window with your card on that banner, Purchase (buys it and puts it on;
     greyed with what is missing when short) and Exit (closes it, nothing previewed).
   - The Interface screen (banners, effects) gets the Shop's top row too (29zz_v265.js). */
try{V265PAGES.iface=1}catch(e){}
/* Cal 12-02: "The preview banner splash screen does not play the banner's looping animation": the loop player (29zz_v213.js) and the drawn
   layer (29zz_v177.js) only dress the cards in V77SEL; the preview window's card and the Closet's player card (29zz_v280.js) join the list. */
try{V77SEL+=",#layer .v270m .pcard,.qshop .v280pc .pcard"}catch(e){}
var V270OWN=0;
var v270Shop=pcShop;pcShop=function(){var h=v270Shop.apply(this,arguments);
  try{var o=pcSt(),own=PCBG.filter(function(b){return pcHas(b[0])&&(b[0]==="studio"||o.own[b[0]])});
    var chip='<button class="qs-tab v270own'+(V270OWN?" on":"")+'" data-v270="own">Owned <small>'+(own.length-1)+'</small></button>';
    h=h.replace(/(<nav class="qs-tabs v231t"[^>]*>[\s\S]*?)(<\/nav>)/,function(m,a,b){if(V270OWN)a=a.replace(/class="qs-tab on"/g,'class="qs-tab"');return a+chip+b});
    if(V270OWN){var cards=own.map(function(b){var id=b[0],use=o.bg===id,u=id==="studio"?null:pcThumb(id),btn=use?'<button class="qs-btn ghost" disabled>On your card</button>':'<button class="qs-btn alt" data-act="pcuse" data-id="'+id+'">Use</button>';
        return '<article class="qs-card pc-bgc'+(use?" on":"")+'" data-card="pcbg_'+id+'"><div class="pcard pc-'+id+' mini"'+(u?' style="background-image:url(&quot;'+esc(u)+'&quot;)"':'')+'></div><h4>'+esc(b[1])+'</h4>'+btn+'</article>'}).join("");
      h=h.replace(/(<section class="qs-sec"><h3>Banners<\/h3>[\s\S]*?<div class="qs-grid">)[\s\S]*?(<\/div><\/section>)$/,"$1"+cards+"$2")}
    h=h.replace(/^<div class="pc-prev[^"]*">[\s\S]*?<\/div>(?=<section class="qs-sec">)/,"")}catch(e){}return h};
window.addEventListener("click",function(e){var b=e.target.closest&&e.target.closest("[data-v270],[data-v231]");if(!b)return;if(b.hasAttribute("data-v231")){V270OWN=0;return}e.preventDefault();e.stopPropagation();V270OWN=1;try{V231KEEP=window.scrollY}catch(x){}render()},true);
function v270Splash(id){var B=pcBy(id),o=pcSt();if(!B||o.own[id]||id==="studio")return;
  var buy=S.coins>=B[2]?'<button type="button" class="btn" data-act="pcbuy" data-id="'+id+'">Purchase</button>':'<button type="button" class="btn" disabled>Need '+(B[2]-S.coins).toLocaleString()+' more</button>';
  var m=modal('<div class="card box2 v270m"><span class="label">Preview</span><h2 style="font-size:24px;margin-bottom:2px">'+esc(B[1])+'</h2><p class="note v270price"><i class="coin"></i> '+B[2].toLocaleString()+'</p><div class="v270card">'+pcHtml(pcMe(),V335H,id)+'</div><div class="row v270btns">'+buy+'<button type="button" class="btn ghost" data-v270x="1">Exit</button></div></div>');
  if(m)m.classList.add("v270mm");try{[].forEach.call(m.querySelectorAll("img.calp"),function(im){calHyd(im)});if(typeof v77Scan==="function")v77Scan()}catch(x){}}
window.addEventListener("click",function(e){var b=e.target.closest&&e.target.closest("[data-act=pctry]");if(!b)return;var id=b.dataset.id;setTimeout(function(){try{if(id&&PCTRY===id)v270Splash(id)}catch(x){}},0)},true);
document.addEventListener("click",function(e){var x=e.target.closest&&(e.target.closest("[data-v270x]")||e.target.closest(".v270mm .mx"));if(!x)return;e.preventDefault();e.stopPropagation();PCTRY="";try{closeModals()}catch(y){}render()},true);
htabCss("qb-v270-css",".v270m .v270card{display:flex;justify-content:center;margin:10px 0 14px}.v270m .v270card .pcard{width:min(260px,100%);max-width:none}.v270m .v270btns{display:grid;grid-template-columns:1fr 1fr;gap:10px}.v270m .v270btns .btn{width:100%}");
if(!(window.QB_WEB&&QB_WEB.noTest))window.__qbV270={splash:v270Splash};
