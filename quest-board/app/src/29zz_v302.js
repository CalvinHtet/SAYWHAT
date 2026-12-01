/* ---------- Cal 2026-12-01: Heaven and Hell, a premium brand (wired, not launched) ----------
   Cal: "create a premium brand shop called Heaven and Hell. These are 2 times more expensive. And they should contain Angel wings, Devil
   wings, a combination of both, a halo, devil horns, red cape which would be an accessory, etc." He approved the concept list
   (shots/pending_art/cal_1125_brands/hh.md) and "paint six required first", 2x price; "Wings could take a Back slot".
   - The brand (hh) and its six required pieces as Shop rows. Prices are twice the nearest live piece (Neon Halo, Velvet Devil Horns, Little
     Angel Wings), before the economy's x1.15. The wings and the cape are accessories worn on the back (data/rig.json slotMap backAcc, as
     the Little Angel Wings). ROOMS: the horns are "Obsidian Devil Horns" (the ram spirals were cut).
   - Not launched: its start date is far off, so it never drops until Cal picks its floor and its day (LEAD's question with APPROVALS).
     Until then the pieces exist for wear-tests (own one through the test hook) and nothing sells them.
   - The cape (hh_cape) is listed too; QA has a FIX on its art, and the launch waits for its pass. */
var V302ROWS=[
  ["gx_hh_halo","a_hat","Gilded Halo",2400,1,"A thin brushed-gold ring floating above the head, a pearl-white inner ring of light, tiny gold beads round it.",{gar:"hh_halo",b:"hh"}],
  ["gx_hh_horns","a_hat","Obsidian Devil Horns",1700,1,"Glossy black horns with glowing ember-orange cracks along the ridges and crimson-lacquered tips.",{gar:"hh_horns",b:"hh"}],
  ["gx_hh_angelwing","a_acc","Seraph Wings",2400,1,"Big pearl-white feathered wings, three layered rows of feathers, gold-leaf edges on the long quills.",{gar:"hh_angelwing",b:"hh"}],
  ["gx_hh_devilwing","a_acc","Infernal Wings",2400,1,"Big black bat-membrane wings on bony struts, crimson veins, ember-glowing edges, a hooked claw at each joint.",{gar:"hh_devilwing",b:"hh"}],
  ["gx_hh_splitwing","a_acc","Fallen Pair",2800,1,"One pearl-white feathered wing with gold-leaf quills and one black membrane wing with crimson veins, worn together.",{gar:"hh_splitwing",b:"hh"}],
  ["gx_hh_cape","a_acc","Hellfire Cape",2400,1,"A crimson satin cape with a black lining, a scorched ember hem and an iron chain clasp.",{gar:"hh_cape",b:"hh"}]];
var V302START="2099-01-01";/* Cal picks the real day */
(function(){try{if(!BRANDS.some(function(b){return b.id==="hh"}))BRANDS.push({id:"hh",name:"HEAVEN AND HELL",fl:"boutique",tag:"Pick a side. Or don't.",c:["#0b0a0f","#2a0d12","#f3e6c4"],ac:"#e8c36a",start:V302START,sub:"angels and devils"});
    V302ROWS.forEach(function(r){if(!SHOP.some(function(x){return x[0]===r[0]}))SHOP.push(r.slice(0,6).concat([Object.assign({},r[6])]))})}catch(e){}})();
if(!(window.QB_WEB&&QB_WEB.noTest))window.__qbV302={rows:function(){return V302ROWS.map(function(r){return r[0]})},own:function(){V302ROWS.forEach(function(r){S.owned[r[0]]=true});persist();render()},start:V302START};
/* Held until it launches: the Vault draws from every brand that is not held (29zz_v243.js), and would have handed out these pieces from
   12-15 (LEAD's check). Before V302START the brand counts as held, like a seasonal brand out of season (29zz_v211.js). */
var v302Held=zxHeld;zxHeld=function(id,ymd){if(id==="hh"&&(!ymd||ymd<V302START))return true;return v302Held.apply(this,arguments)};
