/* ---------- The 2.40 patch letter (ships in v2.40 itself) ----------
   The same rules as 2.30 (29zz_v301.js): at most 5 bullets, vague, related changes in one, no dates, brands or what is coming, nothing
   about pets' or other surprises, 700 coins. Covers 2.31 to 2.40. Cal approved the text as drafted (12-05). Off until the
   app is 2.40 (APPV 2400); only for a player who was already playing before the day their game first ran 2.40. */
var V318LETTER={id:"patch240",from:"Cal",d:"",subj:"Update 2.40",coins:700,body:'<ul class="wl">'
  +'<li>The Tattoo Parlor has a lot more to choose from, with new pieces opening as you level up.</li>'
  +'<li>All your allies can head out on crawls at the same time, each to their own dungeon.</li>'
  +'<li>The Game Room earns coins for you, and the level-up window shows what you just unlocked.</li>'
  +'<li>Your card on the Board matches your player card, and photos are only asked for where a photo makes sense.</li>'
  +'<li>New art, small fixes and polish.</li>'
  +'</ul><p>Some coins on me. Thanks for playing.</p>'};
var V318FORCE=0;/* tests only */
function v318On(){try{return V318FORCE||(typeof APPV!=="undefined"&&APPV>=2400)}catch(e){return false}}
function v318Day(){try{if(!v318On())return "";if(!S.v318d){S.v318d=today();persist()}return S.v318d}catch(e){return ""}}
INBOXGEN.push(function(){var d=v318Day();if(!d)return [];var I=ibState(),join=I.at.welcome||today();return join<d?[Object.assign({},V318LETTER,{d:d})]:[]});
if(!(window.QB_WEB&&QB_WEB.noTest))window.__qbV318={letter:V318LETTER,on:v318On,force:function(v){V318FORCE=v?1:0}};
