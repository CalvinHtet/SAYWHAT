/* ---------- Cal 2026-12-08: the party picker opens on the dungeon's scene (docs/specs/2026-12-08_SPEC_dungeons_expansion.md, item 3) ----------
   Cal: "Make this dungeon crawl section more immersive." The "Who goes?" screen (29zz_v284.js v284Open) began with a plain label and name.
   It now opens on a strip of the dungeon's own scene (ROOMS's ui_crawl_<id>_win.webp, cropped to a wide band) with the name and the
   dungeon's line ("Damp stairs and glowing mushrooms.") over it. Without the art it shows the dungeon's colour and icon, as the result card
   does. Deep crawls get a darker strip. The label, the name's h2 and everything below stay as they were. */
function v384Head(d,deep){var art=v284Art("crawl_"+d.id+"_win");
  return '<div class="v384hd'+(deep?' deep':'')+(art?'':' v384hd0')+'" style="'+(art?'background-image:url(&quot;'+esc(art)+'&quot;)':'background:'+(V284GRAD[d.id]||V284GRAD.cellar))+'">'
    +(art?'':'<span class="v384ic" aria-hidden="true">'+d.ic+'</span>')+'<div class="v384tx"></div></div>'}
var v384Open=v284Open;v284Open=function(id,deep){var r=v384Open.apply(this,arguments);
  try{var d=v284Dng(id),m=document.querySelector("#layer .v284pk");if(d&&m&&!m.querySelector(".v384hd")){var lab=m.querySelector(".label"),h=m.querySelector("h2");
      if(lab&&h){lab.insertAdjacentHTML("beforebegin",v384Head(d,deep));var tx=m.querySelector(".v384tx");tx.appendChild(lab);tx.appendChild(h);
        if(d.tag)tx.insertAdjacentHTML("beforeend",'<p class="v384tag">'+esc(d.tag)+'</p>')}}}catch(e){}
  return r};
htabCss("qb-v384-css",".v384hd{position:relative;margin:-4px -4px 12px;min-height:108px;border-radius:14px;overflow:hidden;background-size:cover;background-position:center 60%;display:flex;align-items:flex-end}"
  +".v384hd::after{content:'';position:absolute;inset:0;background:linear-gradient(180deg,rgba(0,0,0,.05) 0%,rgba(0,0,0,.35) 45%,rgba(0,0,0,.82) 100%);pointer-events:none}"
  +".v384hd.deep::after{background:linear-gradient(180deg,rgba(20,0,30,.35) 0%,rgba(10,0,20,.55) 45%,rgba(0,0,0,.88) 100%)}"
  +".v384tx{position:relative;z-index:1;padding:12px 14px 10px;width:100%}.v384tx .label{display:inline-block;margin:0 0 2px;text-shadow:0 1px 3px #000}"
  +".v384tx h2{margin:0;font-size:21px!important;line-height:1.15!important;padding-right:6px;filter:drop-shadow(0 2px 4px rgba(0,0,0,.95))}"
  +".v384tx .label{padding-right:40px}.v384tag{margin:3px 0 0;font-size:13px;font-style:italic;opacity:.92;text-shadow:0 1px 4px #000}"
  +".v384ic{position:absolute;right:14px;top:8px;font-size:44px;opacity:.55;z-index:1}");
if(!(window.QB_WEB&&QB_WEB.noTest))window.__qbV384={head:v384Head};
