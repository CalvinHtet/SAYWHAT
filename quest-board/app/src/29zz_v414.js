/* ---------- Cal 2026-12-15 (via APPROVALS): the coin and EXP popup becomes a banner from the top ----------
   Cal: "the popup whenever we get coins or exp, make that a sliding banner that comes down from the top for a few seconds and then slides
   back up. Keep the text neat". He saw LEAD's mock (shots/lead/gain_banner_*.png, rigtest/lead/gainmock.js) and said "yes built like this".
   - qToast (29zu_ui92.js, every task tick, the small-task and quick-step gains) now draws a full-width dark bar that slides down from the
     top edge in 0.35 s, stays 2.5 s and slides back up: "+40 EXP · +270 (coin)" in the Today card's plain style (no ovals); a part that
     is 0 is left out. Under it at most one small line of bonuses ("Streak +12% · On a roll +25%"), the newest gain's.
   - Gains close together go into the same banner: the numbers add up and the 2.5 s start again (it slides back down if it was leaving).
   - Taps go through it the whole time (pointer-events none); it sits above windows, under nothing, and respects the notch. */
var V414=null,V414MS=2500;
function v414Draw(){var g=V414;if(!g)return;var parts=[];
  if(g.xp)parts.push('<span>+'+g.xp.toLocaleString("en-US")+'<small>EXP</small></span>');
  if(g.cn)parts.push('<span>+'+g.cn.toLocaleString("en-US")+'<i class="gbcoin" aria-label="coins"></i></span>');
  g.el.innerHTML='<div class="gbmain">'+(parts.join('<span class="gbsep">&middot;</span>')||'<span>+0<small>EXP</small></span>')+'</div>'+(g.b.length?'<div class="gbsub">'+g.b.map(esc).join(" &middot; ")+'</div>':'')}
qToast=function(xp,cn,roll,tags){
  try{var b=qtBonus(roll||1,tags||[]).slice(0,2);xp=Math.max(0,Math.round(+xp||0));cn=Math.max(0,Math.round(+cn||0));
    if(!xp&&!cn)return;/* QA e0698a77 NIT: nothing gained, no banner */
    if(V414&&V414.el.isConnected){clearTimeout(V414.t1);clearTimeout(V414.t2);V414.xp+=xp;V414.cn+=cn;if(b.length)V414.b=b;V414.el.classList.add("in")}
    else{var el=document.createElement("div");el.className="gbn";el.setAttribute("role","status");el.setAttribute("aria-live","polite");document.body.appendChild(el);
      V414={el:el,xp:xp,cn:cn,b:b};requestAnimationFrame(function(){requestAnimationFrame(function(){if(el.isConnected)el.classList.add("in")})})}
    var me=V414;v414Draw();
    /* QA e0698a77 LOW: on a short phone a window opened near the top hid under the banner (its close button too): while the banner is
       down, windows start below it (the class is on <html>: render rewrites the body's classes) */
    try{var H=document.documentElement;H.style.setProperty("--gbh",Math.ceil(me.el.getBoundingClientRect().height)+"px");H.classList.add("gbnon")}catch(e){}
    me.t1=setTimeout(function(){me.el.classList.remove("in");document.documentElement.classList.remove("gbnon")},V414MS+350);
    me.t2=setTimeout(function(){me.el.remove();if(V414===me)V414=null},V414MS+350+400);
  }catch(e){try{pop("+"+xp+" EXP  +"+cn+" coins")}catch(x){}}};
htabCss("qb-v414-css",".gbn{position:fixed;left:0;right:0;top:0;z-index:9000;pointer-events:none;padding:calc(env(safe-area-inset-top,0px) + 10px) 16px 12px;"
  +"background:linear-gradient(180deg,rgba(12,14,28,.97),rgba(16,20,40,.94));border-bottom:1px solid #6b5a30;box-shadow:0 6px 18px rgba(0,0,0,.45);text-align:center;"
  +"transform:translateY(-105%);transition:transform .35s cubic-bezier(.2,.8,.2,1)}.gbn.in{transform:none}"
  +".gbn .gbmain{display:flex;justify-content:center;align-items:baseline;flex-wrap:wrap;gap:4px 10px;font:700 20px/1.2 system-ui,-apple-system,sans-serif;color:#f6dc8e}"
  +".gbn .gbmain small{font-size:11px;letter-spacing:.08em;color:#cdbf98;font-weight:600;margin-left:3px}.gbn .gbsep{color:#8a7a52;font-weight:400}"
  +".gbn .gbcoin{display:inline-block;width:16px;height:16px;border-radius:50%;background:radial-gradient(circle at 35% 35%,#fff1b8,#e8b33e 60%,#b07a1c);vertical-align:-2px;margin-left:4px}"
  +".gbn .gbsub{margin-top:4px;font:500 12px/1.3 system-ui,-apple-system,sans-serif;color:#cdbf98;letter-spacing:.02em;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}"
  +"html.gbnon #layer .modal{padding-top:calc(var(--gbh,48px) + 8px)!important;align-items:safe center}"
  +"@media (prefers-reduced-motion:reduce){.gbn{transition:none}}");
if(!(window.QB_WEB&&QB_WEB.noTest))window.__qbV414={state:function(){return V414&&{xp:V414.xp,cn:V414.cn,b:V414.b.slice(),in:V414.el.classList.contains("in")}},ms:V414MS};
