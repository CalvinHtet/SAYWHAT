/* ---------- Cal 2026-11-30: the Vault holds only what is not in rotation, and is never on sale ----------
   "make sure no existing item currently in rotation shows up in the vault. It should be different items. The vault items should never
   be on sale either since they are 'in the warehouse' so to speak."
   - In rotation: every piece a live brand is showing right now (its drop's half, 29zz_v201.js v201Half), on every open floor. The
     Vault's weekly draw (four a category, one pricier piece each) now skips those pieces. When a drop puts a Vault piece back on a rack
     mid-week, the Vault swaps it for the next piece in its draw that is not in rotation; everyone sees the same, as the drops are the
     same for everyone.
   - The daily sale picks only pieces on a rack right now, so a Vault piece is never on sale; a sale already picked today that holds a
     Vault piece is picked again. */
function v243Rot(n){var R={};n=n==null?dropNow():n;
  try{var add=function(b){if(!b||!b.id)return;var h=v201Half(b);Object.keys(h||{}).forEach(function(id){R[id]=1})};
    var d=dropState();((d&&d.live)||[]).forEach(add);
    if(typeof shopFloors==="function")shopFloors().forEach(function(F){try{dropFloor(n,F).live.forEach(add)}catch(e){}})}catch(e){}
  return R}
function v243Sig(R){var k=Object.keys(R).sort().join(","),h=0;for(var i=0;i<k.length;i++)h=(h*31+k.charCodeAt(i))|0;return h.toString(36)}
var V243VC={},V243WK={};
/* the week's draw: made once, from what was on the racks at the Sunday restock, every category's pieces in their seeded order */
/* QA e7108673 MED: the Sunday racks from the drop schedule alone (every floor with brands, whatever the player's level; not dropState(),
   which is the racks at load time), so every phone, loaded any day, draws the same week */
function v243Rot0(n){var R={};try{(ECON.floors||[]).filter(function(F){return flBrands(F).length}).forEach(function(F){try{dropFloor(n,F).live.forEach(function(b){if(!b||!b.id)return;Object.keys(v201Half(b)||{}).forEach(function(id){R[id]=1})})}catch(e){}})}catch(e){}return R}
function v243Week(wk){if(V243WK[wk])return V243WK[wk];var R0={};try{R0=v243Rot0(dropStart(wk))}catch(e){}
  var prem=function(id){return brandFloor(id)!=="street"},on=BRANDS.map(function(b){return b.id}).filter(function(id){return !zxHeld(id,wk)});
  var P=v201Shuf(on.filter(prem).sort(),"v201v|"+wk+"|prem").slice(0,V201.premMax),okB={};on.forEach(function(id){if(!prem(id)||P.indexOf(id)>=0)okB[id]=1});
  var by={};SHOP.forEach(function(it){if(!v201Sellable(it,wk)||!okB[it[6].b]||(it[6].from&&wk<it[6].from))return;var c=v201Cat(it);if(c==="acc")return;(by[c]=by[c]||[]).push(it)});
  var cats={};["hat","head","neck","gloves","top","bottom","shoes"].forEach(function(c){var L=v201Shuf((by[c]||[]).sort(function(a,b){return a[0]<b[0]?-1:1}),"v201v|"+wk+"|"+c);cats[c]={L:L,got:v243Pick(L,R0,[])}});
  return V243WK[wk]={P:P,cats:cats,prem:prem}}
/* four of a category from L, none on a rack (R), the ones in keep first (in their places), then L's order; one pricier piece, brands spread */
function v243Pick(L,R,keep){var prem=function(id){return brandFloor(id)!=="street"},got=[],pr=0,br={};
  keep.forEach(function(it){if(got.length<V201.perCat&&!R[it[0]]){got.push(it);br[it[6].b]=1;if(prem(it[6].b))pr++}});
  [true,false].forEach(function(spread){L.forEach(function(it){if(got.length>=V201.perCat||got.indexOf(it)>=0||R[it[0]])return;var b=it[6].b,p=prem(b);if(p&&pr>=1)return;if(spread&&br[b])return;got.push(it);br[b]=1;if(p)pr++})});
  return got}
/* QA eee6147c MED: the Vault lasts the week (Cal 11-26). It is the Sunday draw all week; a mid-week drop that puts one of its pieces back
   on a rack swaps only that piece for the next one in its category's order (until then the whole list was drawn again around every
   new rack, so most of it changed at each brand drop) */
var v243VaultW=v201VaultW;v201VaultW=function(n){var nn=n==null?dropNow():n,R=v243Rot(nn),wk=v201Sun(nn),key=wk+"|"+v243Sig(R);if(V243VC[key])return V243VC[key];
  var W=v243Week(wk),keep={},list=[];
  ["hat","head","neck","gloves","top","bottom","shoes"].forEach(function(c){var C=W.cats[c],got=v243Pick(C.L,R,C.got);
    /* the week's pieces stay in their places; a swapped one takes the place of the piece it replaces */
    var out=C.got.map(function(it){return R[it[0]]?null:it}),fresh=got.filter(function(it){return C.got.indexOf(it)<0});out=out.map(function(it){return it||fresh.shift()||null}).filter(Boolean).concat(fresh);
    out.forEach(function(it){keep[it[0]]=1;list.push([c,it[0],it[6].b])})});
  return V243VC[key]={wk:wk,until:ymdAdd(wk,7),keep:keep,list:list,prem:W.P}};
/* the sale: only pieces on a rack now (so never a Vault piece) */
salePick=function(ymd,yb){var b=saleBrandOn(ymd);if(b&&b===yb){var BL=saleBrands(ymd);b=BL.length>1?BL[(BL.indexOf(b)+1)%BL.length]:null}if(!b)return {d:ymd,b:null,ids:[]};var r=saleRand(ymd+"|"+b);
  var R=v243Rot(),V={};try{V=v201Vault().keep||{}}catch(e){}var anyR=Object.keys(R).length>0;
  var L=SHOP.filter(function(it){return it[6]&&it[6].b===b&&/^a_/.test(it[1])&&+it[3]>0&&itemFits(it)&&!V[it[0]]&&(!anyR||R[it[0]])}).map(function(it){return [it,r()]});
  L.sort(function(x,y){var ox=S.owned[x[0][0]]?1:0,oy=S.owned[y[0][0]]?1:0;return ox-oy||x[1]-y[1]});
  return {d:ymd,b:b,ids:L.slice(0,2).map(function(p){return [p[0][0],dropHash("salepct|"+ymd+"|"+p[0][0])%2?25:50]})}};
var v243Apply=saleApply;saleApply=function(){try{if(loaded&&S&&S.sale&&S.sale.d===dropYmd(dropNow())&&(S.sale.ids||[]).length){var V=v201Vault().keep||{};
      if(S.sale.ids.some(function(p){return V[p[0]]})){var yb=S.sale.yb||null;S.sale=salePick(S.sale.d,yb);persist()}}}catch(e){}return v243Apply.apply(this,arguments)};
if(!(window.QB_WEB&&QB_WEB.noTest))window.__qbV243={rot:function(n){return v243Rot(n)},vault:function(n){return v201Vault(n)},sale:function(){return saleApply()},pick:function(d){return salePick(d||dropYmd(dropNow()),null)}};
