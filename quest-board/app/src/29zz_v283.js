/* ---------- Cal 2026-12-01 (via APPROVALS): Read all and Claim all in the inbox ----------
   Cal: "Add a read all button in the messages icon tab as well as a claim all button which claims all the coins so far that I have gifted
   in all the messages."
   - Under the Unread / Read tabs: "Read all" marks every letter read (shown while any letter is unopened), and "Claim all" pays every
     letter's waiting coins at once, the total on the button and in the line after (shown while any coins wait). Each letter still pays
     once (S.letters.paid), the same as its own Claim button. */
function v283Wait(){var I=ibState();return ibAll().filter(function(l){return l.coins>0&&!I.paid[l.id]})}
function v283Unopened(){var I=ibState();return ibAll().filter(function(l){return !I.read[l.id]})}
var v283List=ibListHtml;ibListHtml=function(){var h=v283List.apply(this,arguments);try{var w=v283Wait(),u=v283Unopened(),tot=w.reduce(function(a,l){return a+l.coins},0);
    if(!w.length&&!u.length)return h;
    var row='<div class="v283row">'+(u.length?'<button type="button" class="btn ghost" data-v283="read">Read all</button>':'')
      +(w.length?'<button type="button" class="btn" data-v283="claim">Claim all &middot; <i class="coin"></i>'+tot.toLocaleString()+'</button>':'')+'</div>';
    h=h.replace(/(<\/nav>)/,"$1"+row)}catch(e){}return h};
function v283Redraw(b){var c=b&&b.closest(".ibox");if(c){var d=document.createElement("div");d.innerHTML=ibListHtml();c.replaceWith(d.firstChild)}try{ibPaint()}catch(e){}}
document.addEventListener("click",function(e){var b=e.target.closest&&e.target.closest("[data-v283]");if(!b)return;e.preventDefault();e.stopPropagation();var I=ibState(),a=b.getAttribute("data-v283");
  if(a==="read"){ibAll().forEach(function(l){I.read[l.id]=1});persist();v283Redraw(b);return}
  if(a==="claim"){var w=v283Wait(),tot=0;w.forEach(function(l){I.paid[l.id]=l.coins;I.read[l.id]=1;tot+=l.coins});if(!tot)return;S.coins+=tot;S.earnedC=(S.earnedC||0)+tot;persist();
    try{qbSnd("big")}catch(x){}try{burst(innerWidth/2,innerHeight/3,40)}catch(x){}pop("+"+tot.toLocaleString()+" coins from "+w.length+" letter"+(w.length>1?"s":""));v283Redraw(b);try{render()}catch(x){}}},true);
htabCss("qb-v283-css",".ibox .v283row{display:flex;gap:8px;margin:0 0 12px}.ibox .v283row .btn{flex:1;min-height:40px;font-size:14px;padding:8px 10px;white-space:nowrap}");
if(!(window.QB_WEB&&QB_WEB.noTest))window.__qbV283={wait:v283Wait,unopened:v283Unopened};
