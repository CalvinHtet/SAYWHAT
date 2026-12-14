/* ---------- Cal 2026-12-07: the allies' story clips, in the game ----------
   Cal (via APPROVALS): "I WANT TO SEE WHAT IT LOOKS LIKE in the game so i CAN DETERMINE if a wide format is suitable for the game".
   ROOMS painted a 6 s loop for each of the five story allies (art/app/ui_team_<id>_loop.mp4, 720x400, the same wide frame as their
   still ui_team_<id>.webp, with a _loop.webp poster; commit 885a19e6). Where the still showed, the loop now plays:
   - the New ally window (teamJoin, 29c_team.js), full width;
   - the Your allies grid on the Crawls tab (teamHtml, 29zz_v220.js);
   - a story window spoken by one of the five (styCard: scenes, return visits): the loop runs full width above the dialogue, the small
     portrait stays beside the name. Other speakers are unchanged.
   Muted, inline, looping, paused off screen and while the page is hidden (29zz_v213.js's observer); the poster only for anyone who asked
   for reduced motion, like the banners. An ally without a loop file keeps the still. Cal decides from this between wide cards and
   full-screen 9:16 cutscenes. */
/* Cal 12-13 (via APPROVALS): Theo's card shows no real letters. His still is clean (ROOMS c7d85b7c); the 12-07 loop still shows
   "THEO" and ticket text, so it is left out and the still shows until a new loop exists. */
var V355IDS=["mara","nova","rafe","sable"];
function v355Url(n){try{var D=QBLoft.data;return D&&D.arthash&&D.arthash[n]?D.loft.artBase+n+"?h="+D.arthash[n]:null}catch(e){return null}}
function v355Vid(id,cls){var u=v355Url("ui_team_"+id+"_loop.mp4");if(!u)return "";
  var ps=(window.QBART&&QBART["ui_team_"+id+"_loop.webp"])||v355Url("ui_team_"+id+"_loop.webp")||(window.QBART&&QBART["ui_team_"+id+".webp"])||"";
  var rm=typeof V213RM!=="undefined"&&V213RM;
  return '<video class="v355 '+cls+'" data-ally="'+id+'" muted playsinline webkit-playsinline loop preload="auto" disablepictureinpicture aria-hidden="true"'
    +(ps?' poster="'+esc(ps)+'"':'')+(rm?'':' autoplay src="'+esc(u)+'"')+'></video>'}
/* the still's <img> becomes the loop */
function v355Swap(h){if(typeof h!=="string"||h.indexOf("<img")<0)return h;
  V355IDS.forEach(function(id){var art=window.QBART&&QBART["ui_team_"+id+".webp"];if(!art||h.indexOf(art)<0)return;var v;
    v=v355Vid(id,"tmj-art");if(v)h=h.split('<img class="tmj-art" src="'+art+'" alt="">').join(v);
    v=v355Vid(id,"v355tm");if(v)h=h.split('<img src="'+art+'" alt="">').join(v)});return h}
function v355Who(c){try{for(var i=0;i<V355IDS.length;i++){var t=TEAM[V355IDS[i]];if(t&&c&&(c.who===t.name||c.pic===V355IDS[i]))return V355IDS[i]}}catch(e){}return null}
var v355Card=styCard;styCard=function(c,pic,acts){var h=v355Card.apply(this,arguments);try{var id=v355Who(c),v=id&&v355Vid(id,"v355wide");
    if(v){var k=h.indexOf('<div class="sty-who">');if(k>0)h=h.slice(0,k)+'<div class="v355w">'+v+'</div>'+h.slice(k)}}catch(e){}return h};
var v355Team=teamHtml;teamHtml=function(){return v355Swap(v355Team.apply(this,arguments))};
var v355Modal=modal;modal=function(h){var a=[].slice.call(arguments);if(typeof h==="string"&&h.indexOf("tmj")>=0)a[0]=v355Swap(h);var r=v355Modal.apply(this,a);v355Watch();return r};
/* play only on screen (the banners' observer); a video added by a later redraw is picked up after it */
function v355Watch(){try{[].forEach.call(document.querySelectorAll("video.v355:not([data-io])"),function(v){v.setAttribute("data-io","1");v.muted=true;
    if(typeof V213IO!=="undefined"&&V213IO&&!(typeof V213RM!=="undefined"&&V213RM))V213IO.observe(v);else{try{var p=v.play();if(p&&p.catch)p.catch(function(){})}catch(e){}}})}catch(e){}}
var v355Ren=render;render=function(){var r=v355Ren.apply(this,arguments);v355Watch();return r};
document.addEventListener("visibilitychange",function(){if(document.hidden)[].forEach.call(document.querySelectorAll("video.v355"),function(v){try{v.pause()}catch(e){}})});
htabCss("qb-v355-css","video.v355{display:block;background:#14121c}"
  +".tmj video.tmj-art{width:100%;aspect-ratio:720/400;height:auto;max-height:260px;object-fit:cover;border-radius:14px}"
  +".tm-card video.v355tm{width:100%;height:90px;object-fit:cover;border-radius:10px}"
  +".sty .v355w{margin:6px 0 10px}.sty video.v355wide{width:100%;aspect-ratio:720/400;height:auto;object-fit:cover;border-radius:14px;border:1px solid var(--accent)}");
if(!(window.QB_WEB&&QB_WEB.noTest))window.__qbV355={ids:V355IDS,url:function(id){return v355Url("ui_team_"+id+"_loop.mp4")},swap:v355Swap,who:v355Who,
  beat:function(id){var b=BEATS.filter(function(x){return x.pic===id})[0];if(b)modal(styCard(b,styBeatPic(b),'<button class="btn" data-act="mclose">Continue</button>'));return !!b},
  scene:function(id){var s=STORY.filter(function(x){return x.scene&&v355Who(x.scene)===id})[0];if(s)modal(styCard(s.scene,styPortrait(s),'<button class="btn" data-act="mclose">Continue</button>'));return s?s.id:null}};
