/* ---------- Cal 2026-12-08: the allies live inside the Lounge picture, painted in place first, then animated in place ----------
   Cal: "the looping ally actions like rafe rustling through the cards and stuff should be in the actual lounge picture above where the
   current little sprites are running around." Then, after the first try (separately painted cutouts placed on the room, 1a23eec1 to
   8398d428): "place all the characters on the picture first as stills and then animate those sections over them, rather then animating
   first and trying to place them on the picture because it just doesnt line up." Cutouts painted one by one each had their own size,
   their own furniture and their own camera, so no placement could make them sit in the room.
   How it works now (art by ROOMS, spec in docs/specs/2026-12-08_SPEC_lounge_composed.md):
   - ui_lounge_v3_room.webp: the empty room, 1600 x 1600.
   - ROOMS paints all 8 into that room as ONE picture (each where the room makes sense: Juno behind the left bar, Pip in the right kitchen,
     Rafe and Nova across the room's card table, ...). From it, one patch per ally: the ally's rectangle of the composed picture with a
     soft-edged alpha (what differs from the empty room), ui_lounge_v3_<id>.webp, and the same rectangle animated in place,
     ui_lounge_v3_<id>_loop.webp, same size, frame 0 = the still.
   - V389R holds each patch's rectangle in the 1600 px room. A patch goes back exactly where it was cut, so everything lines up by
     construction; an ally who is not on the team, or is out on a crawl, is simply not laid and the empty room shows there.
   - Until the room, the rectangles and at least one patch exist, the old room with the walking figures (29zz_v210.js) stays.
   - No names on the art (Cal 12-07); a tap on an ally opens them. */
/* id: [x, y, w, h] in px of the 1600 x 1600 room; ROOMS fills these with the patches */
var V389R={juno:[250,468,220,238],pip:[1100,440,240,222],rafe:[1110,640,246,436],nova:[1336,610,228,458],
  sable:[50,700,228,460],theo:[106,780,474,488],kit:[600,500,262,418],bram:[830,470,270,478]};/* ROOMS 823ab5d0 */
var V389N=1600;
function v389Url(n){try{return typeof v366Url==="function"?v366Url(n):(window.QBART&&QBART[n])||""}catch(e){return ""}}
function v389Id(k){return String(k||"").split(":")[1]||""}
function v389Art(id){return v389Url("ui_lounge_v3_"+id+"_loop.webp")||v389Url("ui_lounge_v3_"+id+".webp")||""}
function v389On(){try{return !!v389Url("ui_lounge_v3_room.webp")&&Object.keys(V389R).some(function(id){return !!v389Art(id)})}catch(e){return false}}
function v389Who(){var out=[];try{var O=v210Out();v210Team().forEach(function(k){var id=v389Id(k);if(!O[k]&&V389R[id]&&v389Art(id))out.push({k:k,id:id})})}catch(e){}return out}
function v389Pc(v){return (v*100/V389N).toFixed(3)+"%"}
function v389Room(){var W=v389Who().sort(function(a,b){var A=V389R[a.id],B=V389R[b.id];return (A[1]+A[3])-(B[1]+B[3])});
  var ppl=W.map(function(w){var r=V389R[w.id];
    return '<button type="button" class="v389a" data-v389="'+(w.k.charAt(0)==="t"?"team":"npc")+'" data-id="'+esc(w.id)+'" aria-label="'+esc(v210Name(w.k))+'" style="left:'+v389Pc(r[0])+';top:'+v389Pc(r[1])+';width:'+v389Pc(r[2])+';height:'+v389Pc(r[3])+'">'
      +'<img src="'+esc(v389Art(w.id))+'" alt="" decoding="async"></button>'}).join("");
  return '<div class="v389room" style="background-image:url(&quot;'+esc(v389Url("ui_lounge_v3_room.webp"))+'&quot;)">'+ppl
    +(W.length?'':'<p class="v210empty">'+(v210Team().length?"Everyone is out on a crawl.":"Your allies will hang out here.")+'</p>')+'</div>'}
var v389Lng=v210LoungeHtml;v210LoungeHtml=function(){var h=v389Lng.apply(this,arguments);
  try{if(!v389On())return h;var a=h.indexOf('<div class="v210room'),b=h.indexOf('<div class="v210cap">');if(a<0||b<0)return h;
    /* the old room goes, so 29zz_v210.js's walkers find no room and stop */
    return h.slice(0,a)+v389Room()+h.slice(b)}catch(e){return h}};
document.addEventListener("click",function(e){var b=e.target.closest&&e.target.closest("[data-v389]");if(!b)return;e.preventDefault();try{v362Open(b.dataset.v389,b.dataset.id)}catch(x){}});
htabCss("qb-v389-css",".v389room{position:relative;width:100%;aspect-ratio:1/1;background-size:100% 100%;border-radius:14px 14px 0 0;overflow:hidden}"
  +".v389a{position:absolute;display:block;padding:0;margin:0;border:0;background:none;cursor:pointer;-webkit-tap-highlight-color:transparent}"
  +".v389a img{display:block;width:100%;height:100%}"
  +".v389a:active img{filter:brightness(1.08)}");
if(!(window.QB_WEB&&QB_WEB.noTest))window.__qbV389={rect:V389R,on:v389On,who:v389Who};
