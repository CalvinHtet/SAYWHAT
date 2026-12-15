/* ---------- Cal 12-15 declutter #10: names ----------
   Cal: "The Loft, then Kode Plaza, then SAYMORE Mall" and "the bottom left tab should still be crawls" (the Lounge is the place's name);
   Q2: "SAYMORE Mall is fine as a building name" (the SAYMORE clothing brand keeps its name too).
   - The third building is SAYMORE Mall (was Calibur Mall): the street, the name inside it (29zz_v272.js) and anything that reads BLD.
   - The tab under the bar says "Crawls" again (29zz_v262.js had made it "Lounge"); the place keeps its name, The Lounge (titles,
     "Return to The Lounge"). The order of the buildings is unchanged. */
try{BLD.forEach(function(b){if(b.id==="mall")b.name="SAYMORE Mall"})}catch(e){}
try{NAVSHORT.away="Crawls"}catch(e){}
if(!(window.QB_WEB&&QB_WEB.noTest))window.__qbV408={blds:function(){return BLD.map(function(b){return b.name})},tab:function(){return NAVSHORT.away},
  area:function(){var a=AREAS.filter(function(x){return x[0]==="away"})[0];return a&&a[1]}};
