/* ---------- The 2.60 patch letter (ships in v2.60 itself) ----------
   The same rules as 2.50 (29zz_v349.js): at most 5 bullets, related changes in one, vague, no dates, brands or what is coming, nothing
   that spoils a surprise (who the allies are or where they are found, pets, prizes), 1,000 coins (Cal 12-07). Covers 2.51 to 2.60.
   Off until the app is 2.60 (APPV 2600); only for a player who was already playing before the day their game first ran 2.60.
   A player without allies yet (v221Crawls, as in 2.20/2.30) gets it without the crawl and ally lines, nothing in their place (QA 76101d24). */
var V387LETTER={id:"patch260",from:"Cal",d:"",subj:"Update 2.60",coins:1000,body:'<ul class="wl">'
  +'<li>Dungeon Crawls go deeper: more places to explore, more to find in each, and a proper welcome home when a crawl goes well.</li>'
  +'<li>Allies grow with you now, and each one opens on their own card.</li>'
  +'<li>Build your own workout plans from a much bigger library, and your workout history is always kept.</li>'
  +'<li>Challenges open in their own room, and Town board posts keep the look of the day you posted them.</li>'
  +'<li>Snappier taps, shorter info sheets, a soft shadow under everyone, small fixes and polish.</li>'
  +'</ul><p>Some coins on me. Thanks for playing.</p>'};
var V387SHORT=V387LETTER.body.replace(/<li>Dungeon Crawls[^<]*<\/li>/,'').replace(/<li>Allies[^<]*<\/li>/,'');
var V387FORCE=0;/* tests only */
function v387On(){try{return V387FORCE||(typeof APPV!=="undefined"&&APPV>=2600)}catch(e){return false}}
function v387Day(){try{if(!v387On())return "";if(!S.v387d){S.v387d=today();persist()}return S.v387d}catch(e){return ""}}
INBOXGEN.push(function(){var d=v387Day();if(!d)return [];var I=ibState(),join=I.at.welcome||today();return join<d?[Object.assign({},V387LETTER,{d:d},(typeof v221Crawls==="function"&&v221Crawls())?{}:{body:V387SHORT})]:[]});
if(!(window.QB_WEB&&QB_WEB.noTest))window.__qbV387={letter:V387LETTER,short:function(){return V387SHORT},on:v387On,force:function(v){V387FORCE=v?1:0}};
