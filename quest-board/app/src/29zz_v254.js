/* ---------- Cal 2026-12-01: messages long enough to read, one at a time ----------
   Cal: "When sending someone on a crawl, two messages display at the same time, and there's not enough time to read them. Fix the timing
   for this and make sure any messages in the game have enough time to read them".
   - Every short message (pop(), 30_app_b.js; about 290 of them) showed for 1.2 s, and two at once sat on top of each other. They now
     queue: one at a time, each on screen for its reading time (1.8 s plus 55 ms a letter, 2.4 s to 6.5 s), a short gap, then the next.
     The same message twice in a row shows once. A tap on a message moves on to the next, unless a button is under it (the button gets the tap). With three or more waiting, each one left
     goes a little faster (never under 2 s).
   - Sending an ally on a crawl said "Into <dungeon>. Go do your day." and "<ally> heads into the dungeon." together; it is now one
     line: "<ally> heads into <dungeon>. Go do your day."
   - The quest reward toast (3 s, numbers only) is unchanged. */
var V254Q=[],V254CUR=null,V254CAP=null;
function v254Dur(t,left){var d=Math.max(2400,Math.min(6500,1800+55*String(t).length));if(left>=3)d=Math.max(2000,Math.round(d*.7));return d}
function v254Next(){V254CUR=null;if(!V254Q.length)return;var txt=V254Q.shift(),lay=document.getElementById("layer");if(!lay){V254Q.length=0;return}
  var el=document.createElement("div");el.className="pop mono v254";el.setAttribute("role","status");el.setAttribute("aria-live","polite");el.textContent=txt;lay.appendChild(el);
  var me={el:el,txt:txt,done:0};V254CUR=me;
  var end=function(){if(me.done)return;me.done=1;clearTimeout(me.t);el.classList.add("out");setTimeout(function(){el.remove();if(V254CUR===me)setTimeout(v254Next,150)},400)};
  me.end=end;me.t=setTimeout(end,v254Dur(txt,V254Q.length))}
/* QA FIX on ea557e8c: a tappable message sat over the workout coach's Next and took its taps. Messages take no taps now; a tap that lands
   on one moves it on only when nothing that can be pressed is under it, and the press goes through as always */
document.addEventListener("pointerdown",function(e){try{var c=V254CUR;if(!c||c.done)return;var r=c.el.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)return;
  var u=document.elementFromPoint(e.clientX,e.clientY);if(u&&u.closest&&u.closest('button,a,input,textarea,select,label,[data-act],[role="button"],[tabindex]'))return;c.end()}catch(x){}},true);
pop=function(txt){txt=String(txt==null?"":txt);if(!txt)return;
  if(V254CAP){V254CAP.push(txt);return}
  if((V254CUR&&!V254CUR.done&&V254CUR.txt===txt&&!V254Q.length)||V254Q[V254Q.length-1]===txt)return;
  V254Q.push(txt);if(!V254CUR)v254Next()};
/* the crawl send: the two lines in one */
var v254Start=dngStart;dngStart=function(){var mine=!V254CAP,got=mine?(V254CAP=[]):null;
  try{return v254Start.apply(this,arguments)}finally{if(mine){V254CAP=null;
    try{var into=null,who=null,rest=[];got.forEach(function(t){var a=/^Into (.+)\. Go do your day\.$/.exec(t),b=/^(.+) heads into the dungeon\.$/.exec(t);if(a&&!into)into=a[1];else if(b&&!who)who=b[1];else rest.push(t)});
      if(into&&who)pop(who+" heads into "+into+". Go do your day.");else{if(into)pop("Into "+into+". Go do your day.");if(who)pop(who+" heads into the dungeon.")}
      rest.forEach(function(t){pop(t)})}catch(e){got.forEach(function(t){try{pop(t)}catch(x){}})}}}};
/* LEAD 12-31: a long message wrapped in half the screen and turned into a big oval; it now uses the width and has card corners (a short one is still a pill) */
htabCss("qb-v254-css",".pop.v254{pointer-events:none;line-height:1.35;white-space:normal;width:max-content;max-width:min(86vw,360px);border-radius:22px}");
if(!(window.QB_WEB&&QB_WEB.noTest))window.__qbV254={pop:function(t){pop(t)},q:function(){return V254Q.slice()},cur:function(){return V254CUR&&!V254CUR.done?V254CUR.txt:null},dur:v254Dur};
