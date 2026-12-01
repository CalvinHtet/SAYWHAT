/* ---------- The 2.20 patch letter (ships in v2.20 itself) ----------
   Cal 11-27: "a max of 5-6 bullet points. Can be very vague ... so there is less to read". What changed since 2.10, in general terms:
   no brands, no dates or weekdays, nothing coming, no "Vault", nothing about the story or other surprises; 700 coins. Off until the app
   is 2.20 (APPV 2200); it goes to a player who was already playing before the day their game first ran 2.20. Nothing in it is about
   crawls but the dungeon-finds line, which a player without allies does not get (Cal 11-28: 5 bullets, related changes in one). */
/* Cal 11-28: "Change the update messages to be 5 bullet points only. Can consolidate many of the changes into one bullet point if it
   matches the category. This is to prevent information overload and keep it simple for the players" */
var V229LETTER={id:"patch220",from:"Cal",d:"",subj:"Update 2.20",coins:700,body:'<ul class="wl">'
  +'<li>New clothes across the brands, with more gloves and shoes.</li>'
  +'<li>Some clothes got a fresh look and fit better.</li>'
  +'<li>Preview room upgrades before you buy them.</li>'
  +'<li>Dungeon finds turn up more often.</li>'
  +'<li>Small fixes and polish.</li>'
  +'</ul><p>Some coins on me. Thanks for playing.</p>'};
var V229FORCE=0;/* tests only, through the hook below */
/* like the 2.00 letter: a player without allies gets it without the crawl line and nothing in its place (no spoilers) */
var V229SHORT=V229LETTER.body.replace(/<li>Dungeon finds[^<]*<\/li>/,'');
function v229On(){try{return V229FORCE||(typeof APPV!=="undefined"&&APPV>=2200)}catch(e){return false}}
function v229Day(){try{if(!v229On())return "";if(!S.v229d){S.v229d=today();persist()}return S.v229d}catch(e){return ""}}
INBOXGEN.push(function(){var d=v229Day();if(!d)return [];var I=ibState(),join=I.at.welcome||today();return join<d?[Object.assign({},V229LETTER,{d:d},(typeof v221Crawls==="function"&&v221Crawls())?{}:{body:V229SHORT})]:[]});
if(!(window.QB_WEB&&QB_WEB.noTest))window.__qbV229={letter:V229LETTER,short:function(){return V229SHORT},on:v229On,force:function(v){V229FORCE=v?1:0}};
