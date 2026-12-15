/* ---------- Cal 2026-12-15: a small gold NEW tag instead of the "!" for new things (declutter #4, option B) ----------
   Cal (via APPROVALS, on shots/lead/newtag_now.png vs newtag_mock.png): option B, a small gold NEW tag wherever something new arrives; "!"
   stays only for things that need a tap (a reward to claim or finish).
   Every "something new" mark is one of three, all from 29o_alerts.js and the Shop: the tab/tile/avatar mark (.nbang: a new room, a tab
   that just opened, a new brand, new posts), the Shop door/floor mark (.qs-flnew), and the bouncing mark over a building on the street
   (alBang). All three now read NEW. What lights them and what clears them is unchanged (each clears when that tab, floor or building
   is first opened; one per button). The "needs a tap" marks (the header menu's count or "!" for a ready goal, red inbox counts, the
   "+" on a room's spot) are untouched. */
/* QA 09ce65ae MED: a crawl teammate waiting to be claimed (29zz_v217.js adds it to alTabs().away) needs a tap, so a mark that is on only
   because of it keeps the "!" (the Crawls tab, the Board tab standing in for hidden tabs, wherever it shows). alPaint first works out the
   marks with the claim left out, then paints for real; a button marked only in the second pass is a claim mark. */
var V412SUP=0,V412SET=null,V412BASE=null;
var v412Back=v217Back;v217Back=function(){return V412SUP?null:v412Back.apply(this,arguments)};
var v412Paint=alPaint;alPaint=function(){var cl=false;try{cl=!!(S&&S.created&&v412Back())}catch(e){}if(!cl)return v412Paint.apply(this,arguments);
  var base=new Set();V412SET=base;V412SUP=1;try{v412Paint.apply(this,arguments)}catch(e){}finally{V412SUP=0;V412SET=null}
  V412BASE=base;try{return v412Paint.apply(this,arguments)}finally{V412BASE=null}};
var v412Mark=alMark;alMark=function(b,on){v412Mark.apply(this,arguments);try{if(V412SET){if(on)V412SET.add(b);return}var el=b&&b.querySelector(".nbang");if(!el)return;
    if(V412BASE&&!V412BASE.has(b)){if(el.classList.contains("v412")){el.classList.remove("v412");el.textContent="!"}return}
    if(!el.classList.contains("v412")){el.classList.add("v412");el.textContent="NEW"}}catch(e){}};
alBang=function(x,y,k){return '<g class="albang" pointer-events="none" transform="translate('+x.toFixed(0)+','+y.toFixed(0)+') scale('+k+')"><g class="albob">'
  /* the pill's right edge sits where the old circle's did (x=40), so it reaches no further toward the screen edge */
  +'<rect x="-76" y="-26" width="116" height="52" rx="14" fill="#f1cf72" stroke="#14121c" stroke-width="6"/>'
  +'<text x="-18" y="11" text-anchor="middle" font-family="system-ui,-apple-system,sans-serif" font-size="31" font-weight="900" letter-spacing="2" fill="#14121c">NEW</text></g></g>'};
htabCss("qb-v412-css",
  ".nbang.v412,.qs-flnew{width:auto!important;min-width:0!important;height:auto!important;padding:3px 5px 2px!important;border-radius:6px!important;"
  +"background:linear-gradient(#f6dc8e,#d9a94a)!important;color:#1a1408!important;font:800 10px/1 system-ui,-apple-system,sans-serif!important;letter-spacing:.08em!important;"
  +"box-shadow:0 0 0 1.5px #14121c,0 1px 4px rgba(0,0,0,.45)!important;white-space:nowrap}"
  +".qs-flnew{font-size:0!important;letter-spacing:0!important}.qs-flnew::after{content:\"NEW\";font:800 10px/1 system-ui,-apple-system,sans-serif;letter-spacing:.08em}"
  +".nbang.v412{right:6%}");
if(!(window.QB_WEB&&QB_WEB.noTest))window.__qbV412={bang:function(){return alBang(0,0,1)}};
