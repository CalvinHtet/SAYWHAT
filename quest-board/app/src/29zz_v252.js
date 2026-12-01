/* ---------- Cal 2026-12-01: Town posts ten to a page, and banners that keep moving ----------
   Cal (a screenshot of two card posts, Neon Alley and Lantern Sky, standing still): "These two posted banners are not animated. Can we
   have 10 posts total per page ... I want a similar left and right arrow to navigate older comments. And I want all the banners to be
   animated and moving, otherwise it's not much worth showing it off".
   - Banners: both have painted loops (29zz_v213.js) and play on a desktop build. A phone can refuse to start a video by itself (an
     iPhone in Low Power Mode does: play() is refused unless the player just tapped), and the card then showed only the still poster.
     Now every banner video on screen that is not playing is asked again every 1.5 s; while it is refused, the card shows its drawn
     moving layer (29zz_v177.js) over the poster, and the next tap anywhere starts every banner video on the page (a video started by a
     tap may play from then on). Reduced motion still gets the still painting, as before.
   - Posts: the Town board shows ten posts a page, newest first (text and card posts alike), with the photo feed's arrows under them
     (29zz_v196.js: "1 / 3" between, the left one greyed on the first page, the right one on the last, no wrapping). A new page slides in
     from the side it came from and the list scrolls to its top. The page stays put when the board refreshes; posting something goes
     back to page one. */
/* ---- banners ---- */
var V252VIS=new Set(),V252NEED=0;
var V252IO=null;try{V252IO=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting)V252VIS.add(e.target);else V252VIS.delete(e.target)})},{threshold:.05})}catch(e){}
function v252Card(v){return v&&v.parentElement}
function v252Still(v,on){var c=v252Card(v);if(c)c.classList.toggle("v252still",!!on)}
function v252Watch(){try{[].forEach.call(document.querySelectorAll("video.v213"),function(v){if(v.getAttribute("data-v252"))return;v.setAttribute("data-v252","1");
    v.addEventListener("playing",function(){v252Still(v,0)});if(V252IO)V252IO.observe(v);if(v.closest(".v252off"))v.preload="metadata"});
    V252VIS.forEach(function(v){if(!v.isConnected)V252VIS.delete(v)})}catch(e){}}
function v252Try(v,gesture){try{if(!v.getAttribute("src")||!v.paused)return;var p=v.play();if(p&&p.then)p.then(function(){v252Still(v,0);if(gesture&&!V252VIS.has(v)){try{v.pause()}catch(x){}}},function(){if(V252VIS.has(v)){v252Still(v,1);V252NEED=1}})}catch(e){}}
setInterval(function(){try{if(document.hidden||(typeof V213RM!=="undefined"&&V213RM))return;v252Watch();V252VIS.forEach(function(v){v252Try(v,0)})}catch(e){}},1500);
/* a tap starts them all (an off-screen one is started and stopped again, so it may play by itself once it scrolls in) */
["pointerup","touchend","click","keydown"].forEach(function(t){document.addEventListener(t,function(){try{if(typeof V213RM!=="undefined"&&V213RM)return;v252Watch();
  [].forEach.call(document.querySelectorAll("video.v213"),function(v){if(v.paused&&(V252NEED||V252VIS.has(v)))v252Try(v,1)});V252NEED=0}catch(e){}},{capture:true,passive:true})});
/* ---- posts, ten a page ---- */
var V252N=10,V252P=0,V252TOP="";
function v252End(h,i){var re=/<\/?div\b/g,d=0,m;re.lastIndex=i;while((m=re.exec(h))){if(m[0]==="<div")d++;else{d--;if(!d)return h.indexOf(">",m.index)+1}}return -1}
function v252Nav(n){if(V252P>n-1)V252P=n-1;if(V252P<0)V252P=0;
  return '<div class="v96nav v252nav"><button type="button" class="v96a" data-v252="-1" aria-label="Newer posts"'+(V252P<=0?' disabled':'')+'>&#8249;</button><span class="v96n" aria-live="polite">'+(V252P+1)+' / '+n+'</span><button type="button" class="v96a" data-v252="1" aria-label="Older posts"'+(V252P>=n-1?' disabled':'')+'>&#8250;</button></div>'}
var v252Inner=socInner;socInner=function(){var h=v252Inner.apply(this,arguments);
  try{var P=SOC.posts||[],top=P[0]?P[0].id:"";if(top&&top!==V252TOP){if(V252TOP&&P[0].from===MYUID)V252P=0;V252TOP=top}
    var i=h.indexOf('<div class="snposts">');if(i<0)return h;var j=v252End(h,i);if(j<0)return h;
    var body=h.slice(i,j),k=-1,n=0,re=/<div class="snp(?=[ "])/g,out="",last=0,m;
    while((m=re.exec(body))){k++;var pg=Math.floor(k/V252N);out+=body.slice(last,m.index)+'<div data-v252p="'+pg+'"'+(pg!==V252P?' hidden':'')+' class="snp'+(pg!==V252P?' v252off':'');last=m.index+m[0].length}
    out+=body.slice(last);n=Math.max(1,Math.ceil((k+1)/V252N));if(V252P>n-1){V252P=n-1;return socInner()}
    return h.slice(0,i)+out.replace('<div class="snposts">','<div class="snposts v252list">')+(n>1?v252Nav(n):'')+h.slice(j)}catch(e){return h}};
function v252Go(d){var L=document.querySelector(".snposts.v252list");if(!L)return;var it=L.querySelectorAll(":scope>[data-v252p]"),n=Math.max(1,Math.ceil(it.length/V252N)),p=Math.max(0,Math.min(n-1,V252P+d));if(p===V252P)return;V252P=p;
  [].forEach.call(it,function(x){var on=+x.getAttribute("data-v252p")===p;x.hidden=!on;x.classList.toggle("v252off",!on)});
  L.classList.remove("v252l","v252r");void L.offsetWidth;L.classList.add(d>0?"v252r":"v252l");
  var nav=L.parentElement&&L.parentElement.querySelector(".v252nav");if(nav)nav.outerHTML=v252Nav(n);
  try{L.scrollIntoView({block:"start",behavior:(typeof V213RM!=="undefined"&&V213RM)?"auto":"smooth"})}catch(e){L.scrollIntoView()}v252Watch()}
document.addEventListener("click",function(e){var b=e.target.closest&&e.target.closest("[data-v252]");if(!b)return;e.preventDefault();e.stopPropagation();if(b.disabled)return;v252Go(+b.getAttribute("data-v252"))},true);
htabCss("qb-v252-css",".v252still>.v77fx{display:block!important}.snposts.v252list{scroll-margin-top:64px}.snposts>.v252off{display:none!important}"
  +".v252nav{display:flex;align-items:center;justify-content:center;gap:16px;margin:12px 0 4px}.v252nav .v96n{font:600 13px/1 var(--font-mono,ui-monospace,monospace);color:var(--muted,#9aa0b6);min-width:48px;text-align:center}"
  +".v252nav .v96a{width:44px;height:44px;border-radius:50%;border:1px solid var(--line,#2a2f45);background:var(--surface,#151826);color:var(--fg,#fff);font:700 26px/1 system-ui,sans-serif;cursor:pointer;display:flex;align-items:center;justify-content:center;padding:0 0 3px}"
  +".v252nav .v96a:disabled{opacity:.28;cursor:default}"
  +".snposts.v252r{animation:v252r .35s cubic-bezier(.22,.8,.3,1)}.snposts.v252l{animation:v252l .35s cubic-bezier(.22,.8,.3,1)}"
  +"@keyframes v252r{from{transform:translateX(40px);opacity:0}to{transform:none;opacity:1}}@keyframes v252l{from{transform:translateX(-40px);opacity:0}to{transform:none;opacity:1}}"
  +"@media (prefers-reduced-motion:reduce){.snposts.v252r,.snposts.v252l{animation:none}}");
if(!(window.QB_WEB&&QB_WEB.noTest))window.__qbV252={page:function(){return V252P},go:v252Go,set:function(p){V252P=p},watch:v252Watch,vis:function(){return V252VIS.size}};
