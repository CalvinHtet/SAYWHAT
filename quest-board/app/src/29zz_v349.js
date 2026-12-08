/* ---------- The 2.50 patch letter (ships in v2.50 itself) ----------
   The same rules as 2.30 and 2.40 (29zz_v301.js, 29zz_v318.js): at most 5 bullets, vague, related changes in one, no dates, brands or what
   is coming, nothing about pets' or other surprises, 700 coins (the Claim button shows the amount). Covers 2.41 to 2.50. Text sent to Cal
   via APPROVALS 12-06. Off until the app is 2.50 (APPV 2500); only for a player who was already playing before the day their game first
   ran 2.50. */
var V349LETTER={id:"patch250",from:"Cal",d:"",subj:"Update 2.50",coins:1000,/* Cal 12-07: patch letters pay 1,000 from now on, this one included (a letter already claimed keeps what it paid) */ body:'<ul class="wl">'
  +'<li>New banners have arrived, sorted by style inside each tier, and some of them now move.</li>'
  +'<li>Anything you unlock shows its picture, and wears a New mark until you have seen it.</li>'
  +'<li>Workouts take less room: weight and reps sit on one line, with your last numbers already in the boxes.</li>'
  +'<li>The game runs smoother and crashes less, and busy rooms open without the stutter.</li>'
  +'<li>New clothes, rooms that look better at night, small fixes and polish.</li>'
  +'</ul><p>Some coins on me. Thanks for playing.</p>'};
var V349FORCE=0;/* tests only */
function v349On(){try{return V349FORCE||(typeof APPV!=="undefined"&&APPV>=2500)}catch(e){return false}}
function v349Day(){try{if(!v349On())return "";if(!S.v349d){S.v349d=today();persist()}return S.v349d}catch(e){return ""}}
INBOXGEN.push(function(){var d=v349Day();if(!d)return [];var I=ibState(),join=I.at.welcome||today();return join<d?[Object.assign({},V349LETTER,{d:d})]:[]});
if(!(window.QB_WEB&&QB_WEB.noTest))window.__qbV349={letter:V349LETTER,on:v349On,force:function(v){V349FORCE=v?1:0}};
