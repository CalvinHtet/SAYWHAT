/* ---------- Cal 2026-12-07: less lag on taps and tab switches ----------
   Cal (via APPROVALS): "If there is anywhere else where we can increase the responsiveness and reduce lag time, please do so."
   Measured with rigtest/lead/resp364.js (a full save, phone CPU 4x slower), then fixed:
   1. Banner loops woke up under windows (QA 6e3800fe MED on 29zz_v361.js). v252Try (29zz_v252.js) restarts every paused on-screen
      banner every 1.5 s and on every tap, so the Board header, Town posts and Players banners kept decoding behind every open window.
      A video held by v361 (data-v361="1") is left paused now; v361 restarts it when the window closes.
   2. The name in the header was measured after every redraw. v250Fit (29zz_v250.js, with v304's letter-spacing pass) shrinks the name
      and level until they fit, which forces the page to lay out early, twice a render (now and next frame). The fitted size is kept
      per name, header text and screen width, so a redraw reuses it without measuring. Sizes are stored only once the fonts have
      loaded, so a size measured with the fallback font is never reused.
   3. The Shop front was rebuilt three times a visit. Two wrappers of v59Home (29zz_v264.js door order, 29zz_v296.js Tattoo Parlor door)
      each parse the whole front into a scratch page and print it back. The last result is kept and reused while its inputs are the
      same: the Shop's own HTML, whether the Interface door says upgrades, whether the Parlor is open and whether it shows "New". */
/* 1 */
var V364OFF=0;/* test hook only: the old path, for before/after timing */
var v364Try=v252Try;v252Try=function(v){try{if(!V364OFF&&v&&v.getAttribute&&v.getAttribute("data-v361")==="1")return}catch(e){}return v364Try.apply(this,arguments)};
/* 2 */
var V364FIT={},V364FITN=0,v364Fit=v250Fit;
v250Fit=function(n){if(!n||!n.isConnected)return;if(V364OFF)return v364Fit.apply(this,arguments);var k;
  try{var w=n.closest(".v245wrap");k=n.className+"|"+window.innerWidth+"|"+(w?w.textContent:n.textContent);var c=V364FIT[k];
    if(c){if(n.style.fontSize!==c[0])n.style.fontSize=c[0];if(n.style.letterSpacing!==c[1])n.style.letterSpacing=c[1];return}}catch(e){k=null}
  /* the old path fitted twice (now and next frame), the second pass starting from the first one's letter spacing: a miss does both */
  v364Fit.apply(this,arguments);if(k)v364Fit.apply(this,arguments);
  try{if(k&&document.fonts&&document.fonts.status==="loaded"){if(++V364FITN>200){V364FIT={};V364FITN=1}V364FIT[k]=[n.style.fontSize,n.style.letterSpacing]}}catch(e){}};
/* 3 */
var V364HOME={k:null,v:null},v364Home=v59Home;
v59Home=function(h){if(V364OFF)return v364Home.apply(this,arguments);var k=null;
  try{var con=false;try{con=sysHas()}catch(e){}var on=typeof v296On==="function"&&v296On(),bang=on&&typeof v296Bang==="function"&&v296Bang();
    k=(con?1:0)+"|"+(on?1:0)+"|"+(bang?1:0)+"|"+h;if(V364HOME.k===k)return V364HOME.v}catch(e){k=null}
  var out=v364Home.apply(this,arguments);if(k!==null){V364HOME.k=k;V364HOME.v=out}return out};
if(!(window.QB_WEB&&QB_WEB.noTest))window.__qbV364={fit:function(){return Object.keys(V364FIT).length},home:function(){return V364HOME.k!==null},off:function(o){V364OFF=o?1:0;V364FIT={};V364FITN=0;V364HOME={k:null,v:null}},reset:function(){V364FIT={};V364FITN=0;V364HOME={k:null,v:null}}};
