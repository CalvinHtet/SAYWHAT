/* ---------- Cal 2026-12-05 (via APPROVALS): two slime pieces cut; level-up crate lines kept apart by category ----------
   1. "I want to remove the necklace and the skirt. its too girly. Remove anything that is overly girl or cute and geared towards little
      girls." The Heart Pearl Belt (ps_pearls) and the Lace Ruffle Collar (ps_ruffle) leave the Pet Store, its brand pages and the Closet.
      A save that owned one gets what it cost back once, in a quiet letter from Cal, and the piece comes off the slime. V329CUT is the
      list: more pieces Cal cuts later go in a new batch (its own save key and letter), so nobody is paid twice.
   2. "If they are from different categories, keep them on different lines." 29zz_v321.js folded every level crate's piece into one
      line. Now pieces from the same place share a line (Clothes, Stylist, Tattoo Parlor, as the Shop sorts them), and each place keeps
      its own line, with its pieces' pictures under it. A crate that paid coins or a stat point keeps its own line, as before. */
/* Cal 12-05, later: "Remove all necklaces. Only have shirts. Or something that snugly fits on the character. The beads and necklaces
   look bad." The wolf's and wyvern's necklaces left in 29zz_v320.js; the slime's base pieces (belts, bands, its scarf) had become shirt
   pieces there, and they are the beads and chains round its middle. They go too, as batch 1205b. */
var V329CUT=[{b:"1205",ids:["ps_pearls","ps_ruffle"]},/* Cal 12-05, on the Chunky Striped Scarf (ps_scarf): "I like this one". It stays (not in 1205b; nothing had shipped). */
  {b:"1205b",ids:["ps_beads","ps_bells","ps_chainbelt","ps_daisybelt","ps_pompom","ps_tassels"]},
  /* Cal 12-05, on the slime's shirts: "Even these items look weird." The slime has no torso, so each one sat as a band round its middle
     (the cardigan, the swim ring, the balloon's ribbon), a scrap at its side (the cape) or a thing floating behind it (the shell, the
     backpack, the umbrella). They go until ROOMS paints slime tops that cover the whole lower body like a sweater. */
  {b:"1205c",ids:["ps_cardigan","ps_float","ps_cape","ps_shell","ps_pack","ps_umbrella","ps_balloon"]}];
function v329Cut(id){return V329CUT.some(function(B){return B.ids.indexOf(id)>=0})}
/* out of every list: the brand's pieces, the store's categories (as necklaces left, 29zz_v320.js) */
(function(){try{V329CUT.forEach(function(B){B.ids.forEach(function(id){var b=V300BY[V300OF[id]];if(b){var i=b.ids.indexOf(id);if(i>=0)b.ids.splice(i,1)}delete V300OF[id]})})}catch(e){}})();
var v329Cat=v300Cat;v300Cat=function(id){if(v329Cut(id))return "";return v329Cat.apply(this,arguments)};
var v329Set=pzSetWear;pzSetWear=function(who,slot,id){if(id&&v329Cut(id))return;return v329Set.apply(this,arguments)};
var v329Safe=pzSafePet;pzSafePet=function(p){try{if(p&&typeof p==="object"&&p.w&&typeof p.w==="object"){var w={},ch=0;Object.keys(p.w).forEach(function(s){if(v329Cut(p.w[s]))ch=1;else w[s]=p.w[s]});if(ch)p=Object.assign({},p,{w:w})}}catch(e){}return v329Safe.call(this,p)};
/* the save, once per batch: the piece off every pet that wore it, the coins back (S.v329[batch] records it) */
function v329Mark(){try{if(!S||!S.created)return;var C=pzCl();if(!Object.keys(C).length)return;/* the clothes data isn't in yet */
  if(!S.v329||typeof S.v329!=="object")S.v329={};var ch=0;
  V329CUT.forEach(function(B){if(S.v329[B.b])return;
    [S.petw,S.dogw].forEach(function(o){if(!o||typeof o!=="object")return;Object.keys(o).forEach(function(who){var w=o[who];if(!w||typeof w!=="object")return;Object.keys(w).forEach(function(s){if(B.ids.indexOf(w[s])>=0)delete w[s]})})});
    var had=B.ids.filter(function(id){return S.owned&&S.owned["pc_"+id]}),c=0;
    had.forEach(function(id){delete S.owned["pc_"+id];c+=(C[id]&&PC_PRICE[C[id].kind])||400});
    S.v329[B.b]={had:had,c:c,d:today()};if(c){S.coins=(S.coins||0)+c;S.spent=Math.max(0,(S.spent||0)-c)}ch=1});
  if(ch)persist()}catch(e){}}
/* the letter says what was paid back; the coins went in with the fix above (a letter read twice never pays twice) */
INBOXGEN.push(function(){v329Mark();var out=[];try{V329CUT.forEach(function(B){var R=S.v329&&S.v329[B.b];if(!R||!R.c)return;var n=R.had.length,C=pzCl();
    var names=R.had.map(function(id){return (PCNAME[id]||[id])[0]}),list=n>2?names.slice(0,-1).join(", the ")+" and the "+names[n-1]:names.join(" and the ");
    out.push({id:"v329cut"+B.b,from:"Cal",d:R.d,subj:n>2?"Pieces left the Pet Store":n>1?"Two pieces left the Pet Store":"A piece left the Pet Store",coins:0,
      body:"<p>The "+esc(list)+(n>1?" are":" is")+" no longer in the Pet Store, so I took "+(n>1?"them":"it")+" off and put <b>"+R.c.toLocaleString()+" coins</b> back in your purse, what "+(n>1?"they":"it")+" cost.</p>"})})}catch(e){}return out});
setTimeout(function v329Go(){try{if(typeof loaded==="undefined"||!loaded||!S||!S.created)return setTimeout(v329Go,2000);v329Mark();if(!S.v329||V329CUT.some(function(B){return !S.v329[B.b]}))setTimeout(v329Go,3000)}catch(e){}},2000);
/* 2 */
function v329Place(name){try{var x=v321Item(name);if(!x)return "Clothes";var k=V296BYSLOT[x[1]],c=k&&V296CAT[k];return c?(c.t==="st"?"Stylist":"Tattoo Parlor"):"Clothes"}catch(e){return "Clothes"}}
v321Paint=function(){try{var ok=document.getElementById("lvok");if(!ok||!ok.parentNode)return;var box=ok.parentNode;
    var rows=[].slice.call(box.querySelectorAll(".reward")).filter(function(r){var sp=r.querySelector("span");return sp&&!r.classList.contains("v321m")&&V321CRATE.test(sp.textContent.trim())});
    if(!rows.length)return;
    rows.forEach(function(r){var name=r.querySelector("span").textContent.trim().match(V321CRATE)[1],pl=v329Place(name),head=null;
      [].forEach.call(box.querySelectorAll(".reward.v321m"),function(h){if(h.getAttribute("data-v329")===pl)head=h});
      if(!head){r.classList.add("v321m");r.setAttribute("data-v329",pl);r.setAttribute("data-v321","[]");head=r}else r.remove();
      var names=JSON.parse(head.getAttribute("data-v321")||"[]");names.push(name);head.setAttribute("data-v321",JSON.stringify(names))});
    var heads=[].slice.call(box.querySelectorAll(".reward.v321m")),many=heads.length>1;
    heads.forEach(function(head){var names=JSON.parse(head.getAttribute("data-v321")||"[]"),pl=head.getAttribute("data-v329")||"Clothes";
      var ic=head.querySelector(".v308ic");if(ic)ic.remove();
      head.querySelector("span").textContent=(names.length>1?"Level crates":"Level crate")+(many?", "+pl:"")+": "+names.join(", ")+" (in your Closet)";head.classList.add("v308d");
      var ids=names.map(v321Item).filter(Boolean).map(function(x){return x[0]});if(ids.length&&typeof v308Strip==="function"){var h=v308Strip({ids:ids});if(h)head.insertAdjacentHTML("beforeend",h)}});
    /* the face pictures fill in, as 29zz_v325.js does after the old fold */
    [].forEach.call(box.querySelectorAll(".reward.v321m img.calp"),function(im){try{calHyd(im)}catch(e){}})}catch(e){}};
if(!(window.QB_WEB&&QB_WEB.noTest))window.__qbV329={cut:V329CUT,isCut:v329Cut,mark:v329Mark,paint:function(){return v321Paint()},place:v329Place,
  mail:function(){var o=[];INBOXGEN.forEach(function(g){try{o=o.concat(g()||[])}catch(e){}});return o.filter(function(m){return /^v329/.test(m.id)})}};
