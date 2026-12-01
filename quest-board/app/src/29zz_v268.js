/* ---------- Cal 2026-12-01 (UI pass): the scratch card's screen ----------
   Cal: "In the scratch card menu, there shouldn't be any of ther player info strip stuff on there such as the player card, sigil, coins,
   buttons, etc. There should only be the scratch card, and a return button on the top left. Move the scratch card text with the info button
   to the top middle, and remove the top right coins from this menu."
   - (The strip is the Board's alone: 29zz_v266.js.) Every "Return to Board" button is a compact button at the top left, not a full bar.
   - The scratch card's screen: one top row, Return (short, so the title fits) at the left and "Scratch card" with its (i) in the middle, then the card. */
function v268Top(){try{if(typeof view==="undefined"||view!=="wheel")return;var app=document.getElementById("app"),back=app&&app.querySelector(":scope>.zx-back"),lab=app&&app.querySelector(".sc-wrap>h3.label");if(!back||!lab||app.querySelector(":scope>.v268top"))return;
    var top=document.createElement("div");top.className="v268top";back.parentNode.insertBefore(top,back);top.appendChild(back);var mid=document.createElement("div");mid.className="v268mid";mid.appendChild(lab);top.appendChild(mid);top.appendChild(document.createElement("span"));if(typeof v262Labels==="function")v262Labels(top)}catch(e){}}
var v268Render=render;render=function(){var r=v268Render.apply(this,arguments);v268Top();return r};
htabCss("qb-v268-css","#app>.zx-back,#app .v268top .zx-back{display:inline-flex!important;width:auto!important;align-self:flex-start;align-items:center;min-height:38px;padding:0 16px!important;margin:max(8px,env(safe-area-inset-top)) 0 10px!important;border-radius:999px!important;font-size:14px}"
  +"#app .zx-back{white-space:nowrap}#app>.v268top{position:relative;display:flex;align-items:center;min-height:48px;margin:0 0 8px}#app>.v268top .zx-back{margin:max(8px,env(safe-area-inset-top)) 0 0!important;justify-self:start}"
  +"#app>.v268top .v268mid{position:absolute;left:50%;transform:translateX(-50%);bottom:4px;white-space:nowrap}#app>.v268top .v268mid h3.label{margin:0;font-size:15px;letter-spacing:.18em;white-space:nowrap}#app>.v268top .v268mid h3.label::before{display:none}"
  +"@media (max-width:359px){#app>.v268top .v268mid h3.label{font-size:12.5px;letter-spacing:.07em}#app>.v268top .zx-back{padding:0 13px!important}#app>.v268top .v268mid{transform:translateX(-42%)}}");
if(!(window.QB_WEB&&QB_WEB.noTest))window.__qbV268={top:v268Top};
