/* ---------- The 2.80 patch letter (ships in v2.80 itself) ----------
   The same rules as 2.70 (29zz_v410.js): 5 bullets, related changes in one, no dates, brands, prizes or what is coming, nothing that
   spoils a surprise (who the allies are, pets), 1,000 coins (Cal 12-07). Covers 2.71 to 2.80: first-tap tabs, the fast Loft and the
   Google sign-in fix; the clothes sweep and the sleeves that push up; two weeks a brand and the Shop's own doors; the repainted
   animations and seamless loops; gains, duel results and kudos from the top (every other message still shows above the bottom bar, QA 25932e4dc), the slimmer category banners. The Reward Box has had its own letter
   (29zz_v415b.js). Off until the app is 2.80 (APPV 2800); only for a player who was already playing before the day their game first ran
   2.80. A player without allies yet (v221Crawls) reads the same five lines without the Lounge. */
var V427LETTER={id:"patch280",from:"Cal",d:"",subj:"Update 2.80",coins:1000,body:'<ul class="wl">'
  +'<li>Faster: tabs answer the first tap, The Loft opens quickly, and signing in is more reliable.</li>'
  +'<li>Clothes fit better in every pose, and long sleeves push up to show bracelets, gloves and arm tattoos.</li>'
  +'<li>Clothing brands stay in the Shop for two weeks, and each kind of shop has its own door.</li>'
  +'<li>Repainted level-ups, critical hits, tap effects and backdrops, and moving scenes loop without a visible cut. Everyone in the Lounge has something to do.</li>'
  +'<li>Gains, duel results and kudos slide in from the top of the screen, the Board\'s category banners are slimmer, and small things are fixed throughout.</li>'
  +'</ul><p>Some coins on me. Thanks for playing.</p>'};
var V427SHORT=V427LETTER.body.replace(" Everyone in the Lounge has something to do.","");
var V427FORCE=0;/* tests only */
function v427On(){try{return V427FORCE||(typeof APPV!=="undefined"&&APPV>=2800)}catch(e){return false}}
function v427Day(){try{if(!v427On())return "";if(!S.v427d){S.v427d=today();persist()}return S.v427d}catch(e){return ""}}
INBOXGEN.push(function(){var d=v427Day();if(!d)return [];var I=ibState(),join=I.at.welcome||today();return join<d?[Object.assign({},V427LETTER,{d:d},(typeof v221Crawls==="function"&&v221Crawls())?{}:{body:V427SHORT})]:[]});
if(!(window.QB_WEB&&QB_WEB.noTest))window.__qbV427={letter:V427LETTER,short:function(){return V427SHORT},on:v427On,force:function(v){V427FORCE=v?1:0}};
