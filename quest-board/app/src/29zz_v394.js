/* ---------- Cal 2026-12-09: Bram leaves the game; Vesper takes the Clocktower Vault ----------
   Cal (via APPROVALS): "Instead of Bram, I want to replace him with someone that looks cooler ... a mysterious girl that is fierce but
   stoic and has telekenetic powers and her eyes glow neon light blue"; then "Remove Bram altogether from the game. i dont think anybody has
   him yet. For Vesper, redo her style."
   - Bram is gone from the allies (DNPC), his perk, stats, rescue lines, Town look and Lounge spot. The roster stays 8: Sable, Rafe, Nova,
     Theo, Pip, Kit, Vesper, Juno.
   - Vesper ("the Quiet Hand") is found in the Clocktower Vault, a crawl's rare find, as Bram was. Crawl stats Might 2, Luck 4, Haul 3,
     Grit 1; perk +10% chance of a rare find; team buff all quests +4% XP (both Bram's).
   - Her art (card, hurt, win, rescue, Lounge loop) is ROOMS's, still to come: until it lands she shows as her Town figure, as other allies
     did before their art.
   - A save that somehow holds Bram (Cal thinks none does) gets Vesper instead, with his level, crawl count and stat growth, so nobody
     loses an ally. */
var V394={id:"vesper",d:"tower",name:"Vesper the Quiet Hand",line:"Moves things without touching them. Says even less.",buff:{special:"all",pct:4,text:"All quests +4% XP"}};
try{var v394i=-1;DNPC.forEach(function(n,i){if(n.id==="bram")v394i=i});if(v394i>=0)DNPC.splice(v394i,1,V394);else if(!DNPC.some(function(n){return n.id==="vesper"}))DNPC.push(V394)}catch(e){}
try{if(typeof V214PERK!=="undefined"){V214PERK["a:vesper"]=V214PERK["a:bram"]||{t:"+10% chance of a rare find",rare:.10};delete V214PERK["a:bram"]}}catch(e){}
try{if(typeof V284ST!=="undefined"){V284ST["a:vesper"]=[2,4,3,1];delete V284ST["a:bram"]}}catch(e){}
try{if(typeof V379LINES!=="undefined"){V379LINES.vesper=["Every gear in the vault had stopped mid-turn, floating in the air.","Vesper sat cross-legged in the middle of it, eyes glowing blue, holding the whole clock together with her mind."];delete V379LINES.bram}}catch(e){}
try{var AL=window.ALLOOK||(typeof ALLOOK!=="undefined"?ALLOOK:null);if(AL){/* Cal's final look (ROOMS 12-09 via APPROVALS): long straight black hair with grey-silver highlights, a black square-neck crop top under a cropped camel suede jacket worn off the shoulders, a high-waisted charcoal mini, sheer black tights, black heeled ankle boots, small gold hoops, a thin gold chain, glowing light-blue eyes. The Town figure uses the closest base parts */AL.vesper={n:"Vesper",c:"#7cd8ff",spec:{body:"f",skin:"s2",hairStyle:"h1",hairColor:"black",top:"tee",topColor:"black",bottom:"shorts",bottomColor:"grey",shoe:"boots",shoeColor:"black",eq:[]}};delete AL.bram}}catch(e){}
/* the Lounge: Bram's spot is hers until ROOMS sends her own rectangle with the new still */
try{if(typeof V389R!=="undefined"){if(V389R.bram&&!V389R.vesper)V389R.vesper=V389R.bram;delete V389R.bram}}catch(e){}
/* a save holding Bram: Vesper instead */
function v394Move(){try{if(!S||!S.created||!S.dng)return;var D=S.dng,ch=0,mv=function(o,a,b){if(o&&typeof o==="object"&&o[a]!=null){if(o[b]==null)o[b]=o[a];delete o[a];ch=1}};
    mv(D.npcs,"bram","vesper");mv(D.lvl,"a:bram","a:vesper");mv(D.v284,"a:bram","a:vesper");mv(D.hurt,"a:bram","a:vesper");
    if(D.cd&&D.cd.who)mv(D.cd.who,"a:bram","a:vesper");
    /* QA 7dbc21a8 LOW: the Claim All join order and its coordinator (29zz_v289.js) */
    if(D.v289&&typeof D.v289==="object"){if(Array.isArray(D.v289.ord)){var oi=D.v289.ord.indexOf("a:bram");if(oi>=0){if(D.v289.ord.indexOf("a:vesper")<0)D.v289.ord[oi]="a:vesper";else D.v289.ord.splice(oi,1);ch=1}}
      if(D.v289.co==="a:bram"){D.v289.co="a:vesper";ch=1}}
    (D.runs||[]).forEach(function(r){if(r.who==="a:bram"){r.who="a:vesper";ch=1}if(Array.isArray(r.party))r.party=r.party.map(function(k){if(k==="a:bram"){ch=1;return "a:vesper"}return k})});
    if(D.v379&&Array.isArray(D.v379.beat)){var i=D.v379.beat.indexOf("bram");if(i>=0){D.v379.beat[i]="vesper";ch=1}}
    if(ch)persist()}catch(e){}}
setTimeout(function v394T(){try{if(typeof loaded!=="undefined"&&loaded){v394Move();return}}catch(e){}setTimeout(v394T,500)},300);
if(!(window.QB_WEB&&QB_WEB.noTest))window.__qbV394={move:v394Move,V:V394};
