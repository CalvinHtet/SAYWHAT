/* ---------- The 2.70 patch letter (ships in v2.70 itself) ----------
   The same rules as 2.60 (29zz_v387.js): at most 5 bullets, related changes in one, vague, no dates, brands or what is coming, nothing
   that spoils a surprise (who the allies are or where they are found, pets, prizes), 1,000 coins (Cal 12-07). Covers 2.61 to 2.70:
   Cal 12-15's declutter (the calmer Board, Return to the main screen, one header menu, the Shop's three doors, the day-one tabs and free Closet, the empty screens, the
   Accessories tab), the crawl finds, ally stats and failed-crawl window, windfalls, the side-income retune and crawl pay A, and Shop prices
   that follow income. Off until the app is 2.70 (APPV 2700); only for a player who was already playing before the day their game first
   ran 2.70. A player without allies yet (v221Crawls) gets it without the crawl line, nothing in its place (as 2.60).
   QA baf60906: Return wording matches v404 (main screen, not the previous menu); the ally line says what v393 did (level shows in the
   stats); the calmer Board (v391) and crawl pay after the fifth (v403) are named. */
var V410LETTER={id:"patch270",from:"Cal",d:"",subj:"Update 2.70",coins:1000,body:'<ul class="wl">'
  +'<li>A cleaner app: a calmer Board, one menu for your inbox, goals and settings, the Shop\'s doors on one screen, and Return takes you straight back to the main screen.</li>'
  +'<li>The Loft and Town are open from day one, and the Walk-in Closet is free once your Bedroom is coming along.</li>'
  +'<li>Dungeon Crawls have more to find and lucky crawls can bring something extra home. An ally\'s level now shows in their stats, and crawls after your fifth each day pay less.</li>'
  +'<li>Coins are rebalanced so your real tasks stay the main way to earn, and Shop prices rise a little as you earn more.</li>'
  +'<li>One tab for accessories, friendlier empty screens, small fixes and polish.</li>'
  +'</ul><p>Some coins on me. Thanks for playing.</p>'};
var V410SHORT=V410LETTER.body.replace(/<li>Dungeon Crawls[^<]*<\/li>/,'');
var V410FORCE=0;/* tests only */
function v410On(){try{return V410FORCE||(typeof APPV!=="undefined"&&APPV>=2700)}catch(e){return false}}
function v410Day(){try{if(!v410On())return "";if(!S.v410d){S.v410d=today();persist()}return S.v410d}catch(e){return ""}}
INBOXGEN.push(function(){var d=v410Day();if(!d)return [];var I=ibState(),join=I.at.welcome||today();return join<d?[Object.assign({},V410LETTER,{d:d},(typeof v221Crawls==="function"&&v221Crawls())?{}:{body:V410SHORT})]:[]});
if(!(window.QB_WEB&&QB_WEB.noTest))window.__qbV410={letter:V410LETTER,short:function(){return V410SHORT},on:v410On,force:function(v){V410FORCE=v?1:0}};
