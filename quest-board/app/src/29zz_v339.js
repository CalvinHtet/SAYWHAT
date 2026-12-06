/* ---------- Cal's girly sweep, the pets (approved 12-05 via APPROVALS: all 44 replacements) ----------
   ROOMS painted the 12 pet replacements (6bd7ce90, 473f90f5; names and lines in shots/pending_art/girly_sweep/replacements.md): six hats
   (slime, wolf, wyvern) and six slime tops made as full garments, worn from under the eyes to the base at the Chunky Striped Scarf's
   weight (Cal 12-05 on the scarf: "I like this one"), not bands round the bottom. Each takes the old piece's place in its brand.
   - Six old pieces were still on sale (the bow, bunny ears, teacup, party hat, snow crown and propeller): they leave the Pet Store, and a
     player who owns one has the new piece instead (worn if the old one was worn), with one letter saying so. Same kind, same price.
   - The other six were already cut and paid back today (29zz_v329.js, batches 1205b and 1205c); their replacements just fill the gaps. */
var V339SWAP={ps_bow:"ps_snapback",ps_bunnyears:"ps_beanie",ps_teacup:"ps_bucket",ps_partyhat:"ps_shades",pw_snowcrown:"pw_snapback",pv_propeller:"pv_bucket",
  ps_daisybelt:"ps_windbreaker",ps_pompom:"ps_tracktop",ps_float:"ps_puffer",ps_umbrella:"ps_hoodie",ps_cape:"ps_bomber",ps_balloon:"ps_jersey"};
/* the six that were still on sale: owners get the new piece */
var V339OWN=["ps_bow","ps_bunnyears","ps_teacup","ps_partyhat","pw_snowcrown","pv_propeller"];
Object.assign(PCNAME,{
  ps_snapback:["Backwards Snapback","A tiny navy snapback worn backwards between the ears, a gold snap strap, a cream under-brim."],
  ps_beanie:["Gold-Tab Beanie","A short cream rib beanie with a folded navy cuff and a small gold tab."],
  ps_bucket:["Quilted Bucket Hat","A small navy quilted bucket hat, gold eyelets, a cream drawcord with gold tips."],
  ps_shades:["Gold Wrap Shades","Wraparound shades pushed up on top of its head, a smoky amber lens, gold arms."],
  ps_windbreaker:["Half-Zip Windbreaker","A navy nylon half-zip windbreaker fitted snug to each pose, cream side panels, a gold zip pull, a cream elastic hem."],
  ps_tracktop:["Striped Track Top","A cream track top fitted snug to each pose, two navy stripes down each side, a gold zip, a navy rib collar."],
  ps_puffer:["Puffer Vest","A cream quilted puffer vest fitted to each pose, a navy zip, a gold puller."],
  ps_hoodie:["Cropped Hoodie","A navy cropped hoodie fitted snug to each pose, the hood down on its back, cream drawcords with gold tips."],
  ps_bomber:["Satin Bomber","A cropped champagne satin bomber, navy rib cuffs and hem, a gold zip."],
  ps_jersey:["Mesh Jersey","A cream mesh jersey fitted snug to each pose, navy collar and sleeve bands, one gold stripe across the chest, no numbers."],
  pw_snapback:["Ear-Slot Snapback","A slate snapback with two ear slots, an icy cyan under-brim, a silver snap strap."],
  pv_bucket:["Horn-Slot Bucket Hat","A burgundy canvas bucket hat with two horn holes, brass eyelets, an amber stitch line."]});
/* each brand lists the new piece where the old one was */
V300B.forEach(function(b){b.ids=b.ids.map(function(id){return V339SWAP[id]||id})});
/* the six cut earlier today were already out of their brands' lists (29zz_v329.js): their replacements join the brand the old piece was in */
var V339BRAND={ps_windbreaker:"mischief",ps_tracktop:"mischief",ps_jersey:"mischief",ps_puffer:"frostbound",ps_hoodie:"wayfarer",ps_bomber:"nightfall"};
Object.keys(V339BRAND).forEach(function(n){if(V300B.some(function(b){return b.ids.indexOf(n)>=0}))return;var B=V300B.filter(function(b){return b.id===V339BRAND[n]})[0];if(B)B.ids.push(n)});
Object.keys(V300OF).forEach(function(k){delete V300OF[k]});V300B.forEach(function(b){V300BY[b.id]=b;b.ids.forEach(function(id){V300OF[id]=b.id})});
/* owners: once per save */
function v339Mark(){try{if(!S||!S.created||S.v339)return;var C=pzCl();if(!Object.keys(C).length)return;/* the clothes data isn't in yet */
  var had=V339OWN.filter(function(id){return S.owned&&S.owned["pc_"+id]&&C[V339SWAP[id]]});
  had.forEach(function(id){delete S.owned["pc_"+id];S.owned["pc_"+V339SWAP[id]]=true});
  [S.petw,S.dogw].forEach(function(o){if(!o||typeof o!=="object")return;Object.keys(o).forEach(function(who){var w=o[who];if(!w||typeof w!=="object")return;
    Object.keys(w).forEach(function(s){var n=V339OWN.indexOf(w[s])>=0&&V339SWAP[w[s]];if(n&&C[n])w[s]=n})})});
  S.v339={had:had,d:today()};persist()}catch(e){}}
function v339Mail(){v339Mark();var out=[];try{var R=S.v339;if(!R||!R.had||!R.had.length)return out;
  var lines=R.had.map(function(id){return "the "+esc((PCNAME[id]||[id])[0])+" is now the <b>"+esc((PCNAME[V339SWAP[id]]||[V339SWAP[id]])[0])+"</b>"}),n=lines.length,
    list=n>2?lines.slice(0,-1).join(", ")+" and "+lines[n-1]:lines.join(" and ");
  out.push({id:"v339swap",from:"Cal",d:R.d,subj:n>1?"New pieces for your companion":"A new piece for your companion",coins:0,
    body:"<p>The Pet Store changed some of its pieces, and yours came with them: "+list+". "+(n>1?"They're":"It's")+" already in your companion's things, on if the old one was on.</p>"})}catch(e){}return out}
INBOXGEN.push(v339Mail);
if(!(window.QB_WEB&&QB_WEB.noTest))window.__qbV339={swap:V339SWAP,own:V339OWN,mark:function(){return v339Mark()},mail:function(){return v339Mail()},of:function(id){return V300OF[id]||null}};
/* QA 12-05 (7e7a2d51): the hats pass; the six slime tops wait for Cal (at APPROVALS beside the scarf) and ps_bomber's hem is at ROOMS.
   Until Cal says yes they are not sold (V332HOLD, 29zz_v332.js); nobody owns them yet. Delete this line when he approves. */
Object.assign(V332HOLD,{ps_windbreaker:1,ps_tracktop:1,ps_puffer:1,ps_hoodie:1,ps_bomber:1,ps_jersey:1});
