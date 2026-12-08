/* ---------- Cal 2026-12-08: a dungeon with every treasure found folds away ----------
   Cal: "Once a crawl has all the treasures unlocked, lets collapse them into completed dungeons."
   A dungeon whose treasures are all found (crawlLeft 0; 29d_dungeon.js) leaves the list and goes into one "Cleared" fold at the bottom
   of Dungeon Crawls, closed until tapped. Inside, each card is the same as before: it can still be crawled for coins. The fold stays as
   the player left it (open or closed) across redraws. A dungeon being crawled is already out of the list (29zz_v350.js). */
var V381OPEN=false;
function v381Cleared(id){try{var d=DNG.filter(function(q){return q.id===id})[0];if(!d)return false;
    var tot=0;(DGLOOT[d.id]||[]).forEach(function(L){tot+=L[1].length});DNPC.forEach(function(n){if(n.d===d.id)tot++});if(DGWEAR.from.indexOf(d.id)>=0)tot++;
    return tot>0&&crawlLeft(d)===0}catch(e){return false}}
function v381Fold(h){try{if(h.indexOf('data-act="dgo"')<0)return h;var t=document.createElement("template");t.innerHTML=h;
    var done=[];[].forEach.call(t.content.querySelectorAll('.dng:not(.run)'),function(c){var b=c.querySelector('[data-act="dgo"][data-id]');if(b&&v381Cleared(b.dataset.id))done.push(c)});
    if(!done.length)return h;var host=done[0].parentNode,f=document.createElement("details");f.className="v381done";if(V381OPEN)f.setAttribute("open","");
    f.innerHTML='<summary><span>Cleared</span><small class="note">'+done.length+' dungeon'+(done.length>1?'s':'')+', every treasure found</small></summary><div class="lrows"></div>';
    var box=f.querySelector(".lrows");done.forEach(function(c){c.classList.add("v381c");box.appendChild(c)});host.appendChild(f);return t.innerHTML}catch(e){return h}}
var v381Html=dngHtml;dngHtml=function(){return v381Fold(v381Html.apply(this,arguments))};
document.addEventListener("toggle",function(e){var d=e.target;if(d&&d.classList&&d.classList.contains("v381done"))V381OPEN=d.open},true);
htabCss("qb-v381-css",".v381done{margin-top:10px;border:1px solid rgba(255,255,255,.12);border-radius:14px;background:rgba(0,0,0,.18)}"
  +".v381done>summary{list-style:none;cursor:pointer;display:grid;grid-template-columns:1fr auto;align-items:center;column-gap:8px;row-gap:2px;padding:12px 14px;font-weight:800;letter-spacing:.04em}"
  +".v381done>summary>span{grid-column:1;grid-row:1}.v381done>summary>small{grid-column:1/-1;grid-row:2;font-weight:600}"
  +".v381done>summary::-webkit-details-marker{display:none}.v381done>summary:after{content:'\\25BE';grid-column:2;grid-row:1;opacity:.7;transition:transform .2s}" /* the chevron stays on the title row (QA df566ae0 NIT) */
  +".v381done[open]>summary:after{transform:rotate(180deg)}.v381done>.lrows{padding:0 10px 10px}.v381c{opacity:.85}");
if(!(window.QB_WEB&&QB_WEB.noTest))window.__qbV381={cleared:v381Cleared,fold:v381Fold,open:function(v){V381OPEN=!!v}};
