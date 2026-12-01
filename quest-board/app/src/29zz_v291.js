/* ---------- v2.27 QA fixes (batch three) and two pieces of ROOMS's art ----------
   - QA FIX 1: the Effects window (29zz_v205.js v205Fx: each interface effect On/Off, All on / All off) only opened from a button on the old
     profile, which is gone (29zz_v273.js). Settings (the cog) has an "Effects" row that opens it, next to Battery saver.
   - QA FIX 2 (Cal rule 20: nothing clips a piece unless on purpose): the Shop strip has no box any more (29zz_v290.js), so when it sticks to
     the top while the page scrolls, you and the coin pill floated over the cards. While it is stuck it gets a dark, blurred backdrop;
     at rest it stays see-through.
   - ROOMS's Closet logo (ui_closet_logo.webp, QA PASS e2db7b13) replaces the lettered "Closet" at the top of the Closet, and the Pet
     Store gets its painted background (ui_petstore_bg.webp) behind the page, as the Closet has its walk-in closet. */
var v291Set=v273Settings;v273Settings=function(){var r=v291Set.apply(this,arguments);try{var L=document.querySelector("#layer .v273set .v273list");
    if(L&&!L.querySelector(".v291fx")){var b=document.createElement("button");b.type="button";b.className="btn ghost v291fx";b.setAttribute("data-v291","fx");b.textContent="Effects";
      var bat=L.querySelector(".v278");if(bat)L.insertBefore(b,bat);else L.appendChild(b)}}catch(e){}return r};
document.addEventListener("click",function(e){var b=e.target.closest&&e.target.closest("[data-v291]");if(!b)return;e.preventDefault();e.stopPropagation();try{closeModals()}catch(x){}try{v205Fx()}catch(x){}},true);
/* the strip's backdrop while it is stuck */
function v291Stick(){try{[].forEach.call(document.querySelectorAll(".qshop .qs-mirror"),function(m){var cs=getComputedStyle(m),stuck=false;
      if(cs.position==="sticky"){var top=parseFloat(cs.top)||0;stuck=window.scrollY>8&&m.getBoundingClientRect().top<=top+1}
      m.classList.toggle("v291stuck",stuck)})}catch(e){}}
window.addEventListener("scroll",v291Stick,{passive:true});
/* the Closet's logo and the Pet Store's background */
function v291Art(){try{var shop=typeof view!=="undefined"&&view==="shop",pets=shop&&typeof SHUB!=="undefined"&&SHUB==="pets",pb=pets?v267Art("petstore_bg"):null;
    document.body.classList.toggle("v291pbg",!!pb);if(pb)document.body.style.setProperty("--v291pbg","url(\""+pb+"\")");
    var q=document.querySelector(".qshop.v280"),lg=q?v267Art("closet_logo"):null,t=q&&q.querySelector(".v265title");
    if(t&&lg&&!t.querySelector("img")){t.innerHTML='<img class="v291logo" src="'+lg+'" alt="Closet">';t.classList.add("v291lt","v291logobox")}}catch(e){}}
var v291Render=render;render=function(){var r=v291Render.apply(this,arguments);v291Art();v291Stick();return r};
htabCss("qb-v291-css",".qshop .qs-mirror{transition:background .2s,box-shadow .2s}.qshop .qs-mirror.v291stuck{background:rgba(12,14,26,.97)!important;-webkit-backdrop-filter:blur(10px);backdrop-filter:blur(10px);border-radius:18px;box-shadow:0 8px 0 0 rgba(12,14,26,.97),0 -40px 0 0 rgba(12,14,26,.97),0 10px 24px rgba(0,0,0,.45)!important}"
  +".qshop .v265title.v291lt{background:none!important;line-height:0}.qshop .v291logo{height:46px;width:auto;max-width:46vw;display:block;margin:0 auto;filter:drop-shadow(0 2px 6px rgba(0,0,0,.6))}"
  +"@media (max-width:640px){.qshop .qs-mirror{top:calc(env(safe-area-inset-top,0px) + 6px)!important}}.qshop .v81cats{z-index:31!important}.qshop .qs-mirror.v291stuck{z-index:30}"
  +"body.v280bgon #v267bg{position:fixed;inset:0;z-index:-1;pointer-events:none}body.v291pbg #v267bg{display:block!important;position:fixed;inset:0;z-index:-1;pointer-events:none;background:linear-gradient(180deg,rgba(8,8,14,.1) 0%,rgba(8,8,14,.4) 38%,var(--bg,#0d0b12) 82%),var(--v291pbg) center top/cover no-repeat}");
if(!(window.QB_WEB&&QB_WEB.noTest))window.__qbV291={stick:v291Stick,art:v291Art};
