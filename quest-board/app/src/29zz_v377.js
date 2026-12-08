/* ---------- Cal 2026-12-07: Relics and Photos fold open inside the sigil screen ----------
   Cal: "In the profile card menu, Relics should not be another button for relics that goes into a different menu. Nest the relics inside the
   collapsible menu. Make the photos collapsible as well".
   - The Relics section (29zz_v273.js) held one button that left for the Relics screen. It now holds the relic grid itself (29zz_v281.js's
     "Your relics"), with the count on its title: three across, picture, name and buff (the flavour line stays off, Cal: fewer words). It shows once Relics are open for the save (zxOpen("trophy")), even with none found yet.
   - Your photos becomes a section that opens and closes like the others, closed at first. */
function v377Rel(){try{if(typeof zxOpen==="function"&&!zxOpen("trophy"))return null;var d=document.createElement("div");d.innerHTML=trophyHtml();var s=d.querySelector(".v281rel");if(!s)return null;
    var lab=s.querySelector("h3.label"),n=lab?(/(\d+)\s*$/.exec(lab.textContent)||[])[1]:"";if(lab)lab.remove();return {n:n,h:s.innerHTML}}catch(e){return null}}
var v377Open=v238Open;v238Open=function(){var r=v377Open.apply(this,arguments);
  try{var m=document.querySelector(".v273sig .prof-body");if(!m)return r;var R=v377Rel();
    var det=[].filter.call(m.querySelectorAll("details.v273d"),function(x){return /^\s*Relics/.test((x.querySelector("summary span")||{}).textContent||"")})[0];
    if(R){var html='<details class="card panel v273d v377rel"><summary><span>Relics'+(R.n?' &middot; '+esc(R.n):'')+'</span><i aria-hidden="true"></i></summary><div class="v273b">'+R.h+'</div></details>';
      var t=document.createElement("div");t.innerHTML=html;var nd=t.firstChild;if(det)det.replaceWith(nd);else{var ph=m.querySelector("section.v91");if(ph)m.insertBefore(nd,ph);else m.appendChild(nd)}}
    var sec=m.querySelector(":scope>section.v91");if(sec){var lab=sec.querySelector(":scope>.label"),D=document.createElement("details");D.className="card panel v273d v377ph";
      D.innerHTML='<summary><span>'+esc(lab?lab.textContent.trim():"Your photos")+'</span><i aria-hidden="true"></i></summary><div class="v273b"></div>';if(lab)lab.remove();
      sec.parentNode.insertBefore(D,sec);D.querySelector(".v273b").appendChild(sec);sec.classList.add("v377in")}}catch(e){}
  return r};
htabCss("qb-v377-css",".v273sig .v377in{margin:0;padding:0;border:0;background:none;box-shadow:none}.v273sig .v377rel .dg-grid{margin-top:4px;display:grid!important;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px}"
  +".v273sig .v377rel .dg-pc{min-width:0;padding:8px 5px!important;gap:3px;text-align:center}.v273sig .v377rel .dg-pc b{font-size:12px;line-height:1.2;overflow-wrap:anywhere}"
  +".v273sig .v377rel .dg-pc>small,.v273sig .v377rel .v281r2 small.r2-t{display:none}.v273sig .v377rel .v281r2 small.r2-b{display:block;font-size:10.5px;opacity:.85}"
  +".v273sig .v377rel .r2-wing{display:none}");
if(!(window.QB_WEB&&QB_WEB.noTest))window.__qbV377={rel:v377Rel};
