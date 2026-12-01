/* ---------- The 2.30 patch letter (ships in v2.30 itself) ----------
   Cal 11-27/11-28: at most 5 bullets, vague, related changes in one, no dates, brands or what is coming, 700 coins. Cal 12-01, the
   Tattoo Parlor refund: "Scars and tattoos removed and refunded if they have not unlocked the tattoo parlor ... Send this as its own
   separate bullet point for the patch update message"; 12-02: "Don't reveal the level 25 tattoo parlor reveal ... keep it vague" (text as
   revised through APPROVALS). Off until the app is 2.30 (APPV 2300); it goes to a player who was already
   playing before the day their game first ran 2.30. A player without allies gets it without the crawl line (no spoilers), as 2.20. */
var V301LETTER={id:"patch230",from:"Cal",d:"",subj:"Update 2.30",coins:700,body:'<ul class="wl">'
  +'<li>A cleaner look across the app, with a simpler Shop and Closet.</li>'
  +'<li>Level unlocks have been reorganized and rebalanced.</li>'
  +'<li>Your allies have stats now, and some crawls take a team.</li>'
  +'<li>Any tattoos or scars you bought early were taken off and your coins refunded in full.</li>'
  +'<li>Small fixes and polish.</li>'
  +'</ul><p>Some coins on me. Thanks for playing.</p>'};
var V301FORCE=0;/* tests only, through the hook below */
var V301SHORT=V301LETTER.body.replace(/<li>Your allies[^<]*<\/li>/,'');
function v301On(){try{return V301FORCE||(typeof APPV!=="undefined"&&APPV>=2300)}catch(e){return false}}
function v301Day(){try{if(!v301On())return "";if(!S.v301d){S.v301d=today();persist()}return S.v301d}catch(e){return ""}}
INBOXGEN.push(function(){var d=v301Day();if(!d)return [];var I=ibState(),join=I.at.welcome||today();return join<d?[Object.assign({},V301LETTER,{d:d},(typeof v221Crawls==="function"&&v221Crawls())?{}:{body:V301SHORT})]:[]});
if(!(window.QB_WEB&&QB_WEB.noTest))window.__qbV301={letter:V301LETTER,short:function(){return V301SHORT},on:v301On,force:function(v){V301FORCE=v?1:0}};
