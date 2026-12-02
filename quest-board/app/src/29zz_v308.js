/* ---------- Cal 2026-12-02: the level-up window shows what you unlocked as small icons ----------
   Cal: "when you level up and unlock new tattoos or whatever, display them in the level up splash screen as small icons so we know what
   to expect". The window's unlock lines (29zz_v179.js, with the Stylist and Parlor drops from 29zz_v296.js) each get a row of small
   pictures under the words: the pieces themselves, drawn like their Shop cards (qsThumb: the icon, a dye's or an eye colour's swatch,
   an expression on your own face), and a new banner set's banners. Only pieces your body can wear, as the line counts them.
   - When the Parlor opens, its line shows the Parlor's opening stock.
   - At most 8 pictures a line, then "+N".
   - A level crate's piece and a new Interface item (named in their line) show their picture when they have one.
   - Lines with nothing to picture (the Pet Store, an effect, a dungeon, coins) stay words only. */
var V308MAX=8;
function v308Sets(from,lv){var out=[];
  try{var P=v296Plan();for(var L=Math.max(1,from+1);L<=lv&&L<=V296END;L++){
      if(L===V296LV){var o=[];(P.drops[L]||[]).forEach(function(d){var c=V296CAT[d.k];if(!d.open||!c||c.t!=="pl")return;v296DropIds(d).forEach(function(id){if(v296Avail(id,1))o.push(id)})});
        out.push({t:"The Tattoo Parlor opens in the Shop",ids:o})}
      (P.drops[L]||[]).forEach(function(d){if(d.open)return;var c=V296CAT[d.k],ids=v296DropIds(d).filter(function(id){return v296Avail(id,1)});
        if(ids.length)out.push({t:(c.t==="st"?"Stylist: ":"Tattoo Parlor: ")+ids.length+" new "+(ids.length===1?c.one:c.many),ids:ids})})}}catch(e){}
  try{for(var L2=from+1;L2<=lv;L2++){var b=PCBG.filter(function(x){return x[3]===L2&&pcHas(x[0])});if(b.length)out.push({t:b.length+" new banner"+(b.length>1?"s":"")+" in the Shop",bn:b.map(function(x){return x[0]})})}}catch(e){}
  return out}
function v308Strip(s){var tiles=[];
  (s.ids||[]).forEach(function(id){var it=shopItem(id);if(!it)return;try{tiles.push('<span class="v308t">'+qsThumb(it)+'</span>')}catch(e){}});
  (s.bn||[]).forEach(function(id){var u=null;try{u=pcThumb(id)}catch(e){}if(u)tiles.push('<span class="v308t v308bn" style="background-image:url(&quot;'+esc(u)+'&quot;)"></span>')});
  if(!tiles.length)return "";var more=tiles.length-V308MAX;
  return '<div class="v308ic">'+tiles.slice(0,V308MAX).join("")+(more>0?'<span class="v308more">+'+more+'</span>':'')+'</div>'}
function v308Paint(from,lv){try{var ok=document.getElementById("lvok");if(!ok||!ok.parentNode)return;
    var rows=[].slice.call(ok.parentNode.querySelectorAll(".reward.v79u:not(.v308d)"));if(!rows.length)return;
    v308Sets(from,lv).forEach(function(s){var r=null;for(var i=0;i<rows.length;i++){var sp=rows[i].querySelector("span");if(!rows[i].classList.contains("v308d")&&sp&&(sp.textContent===s.t||(s.bn&&/banner/i.test(sp.textContent)))){r=rows[i];break}}
      if(!r)return;r.classList.add("v308d");var h=v308Strip(s);if(!h)return;r.insertAdjacentHTML("beforeend",h);
      try{[].forEach.call(r.querySelectorAll("img.calp"),function(im){calHyd(im)})}catch(x){}});
    /* a level crate's piece and a new Interface item are named in their line: the piece's own picture */
    rows.forEach(function(r){if(r.classList.contains("v308d"))return;var sp=r.querySelector("span");if(!sp)return;
      var m=sp.textContent.match(/^Level crate: (.+?) \(in your Closet\)$/)||sp.textContent.match(/^New in Interface: (.+)$/);if(!m)return;
      var it=null;try{it=SHOP.filter(function(x){return x[2]===m[1]&&x[6]&&(x[6].icon||x[6].gar||x[6].swatch)})[0]}catch(x){}if(!it)return;
      r.classList.add("v308d");var h=v308Strip({ids:[it[0]]});if(h)r.insertAdjacentHTML("beforeend",h)})}catch(e){}}
var v308Lv=levelUp;levelUp=function(lv,extra,from){var f=(from==null)?lv-1:from,r=v308Lv.apply(this,arguments);v308Paint(f,lv);return r};
htabCss("qb-v308-css",".reward.v79u .v308ic{display:flex;flex-wrap:wrap;gap:6px;margin-top:8px}"
  +".v308t{width:42px;height:42px;border-radius:9px;overflow:hidden;background:rgba(255,255,255,.07);border:1px solid rgba(255,213,107,.35);display:grid;place-items:center;flex:none}"
  +".v308t .qs-img{width:100%;height:100%;margin:0;padding:0;background:none;display:grid;place-items:center;aspect-ratio:auto;border-radius:0}"
  +".v308t .qs-img img{width:100%;height:100%;object-fit:contain}.v308t .qs-mark{display:none}"
  +".v308t .qs-swatch{width:26px;height:26px;border-radius:7px;display:block}.v308t .qs-swatch.round{border-radius:50%}"
  +".v308t .v279img{display:flex;align-items:flex-start;justify-content:center;overflow:hidden}.v308t .v279img img.calp{width:auto!important;height:84px!important;max-width:none;object-fit:initial;margin-top:-1px}"
  +".v308bn{width:64px;background-size:cover;background-position:center}"
  +".v308more{height:42px;padding:0 6px;display:grid;place-items:center;font-size:13px;font-weight:800;color:#ffe3a1}");
if(!(window.QB_WEB&&QB_WEB.noTest))window.__qbV308={sets:v308Sets,strip:v308Strip};
