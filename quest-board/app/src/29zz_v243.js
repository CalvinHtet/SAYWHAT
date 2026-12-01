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
var V243VC={};
var v243VaultW=v201VaultW;v201VaultW=function(n){var nn=n==null?dropNow():n,R=v243Rot(nn),wk=v201Sun(nn),key=wk+"|"+v243Sig(R);if(V243VC[key])return V243VC[key];
  /* draw as 29zz_v201.js does, with the pieces in rotation left out */
  var prem=function(id){return brandFloor(id)!=="street"},on=BRANDS.map(function(b){return b.id}).filter(function(id){return !zxHeld(id,wk)});
  var P=v201Shuf(on.filter(prem).sort(),"v201v|"+wk+"|prem").slice(0,V201.premMax),okB={};on.forEach(function(id){if(!prem(id)||P.indexOf(id)>=0)okB[id]=1});
  var by={};SHOP.forEach(function(it){if(R[it[0]]||!v201Sellable(it,wk)||!okB[it[6].b]||(it[6].from&&wk<it[6].from))return;var c=v201Cat(it);if(c==="acc")return;(by[c]=by[c]||[]).push(it)});
  var keep={},list=[];["hat","head","neck","gloves","top","bottom","shoes"].forEach(function(c){var L=v201Shuf((by[c]||[]).sort(function(a,b){return a[0]<b[0]?-1:1}),"v201v|"+wk+"|"+c),got=[],pr=0,br={};
    [true,false].forEach(function(spread){L.forEach(function(it){if(got.length>=V201.perCat||got.indexOf(it)>=0)return;var b=it[6].b,p=prem(b);if(p&&pr>=1)return;if(spread&&br[b])return;got.push(it);br[b]=1;if(p)pr++})});
    got.forEach(function(it){keep[it[0]]=1;list.push([c,it[0],it[6].b])})});
  return V243VC[key]={wk:wk,until:ymdAdd(wk,7),keep:keep,list:list,prem:P}};
/* the sale: only pieces on a rack now (so never a Vault piece) */
salePick=function(ymd,yb){var b=saleBrandOn(ymd);if(b&&b===yb){var BL=saleBrands(ymd);b=BL.length>1?BL[(BL.indexOf(b)+1)%BL.length]:null}if(!b)return {d:ymd,b:null,ids:[]};var r=saleRand(ymd+"|"+b);
  var R=v243Rot(),V={};try{V=v201Vault().keep||{}}catch(e){}var anyR=Object.keys(R).length>0;
  var L=SHOP.filter(function(it){return it[6]&&it[6].b===b&&/^a_/.test(it[1])&&+it[3]>0&&itemFits(it)&&!V[it[0]]&&(!anyR||R[it[0]])}).map(function(it){return [it,r()]});
  L.sort(function(x,y){var ox=S.owned[x[0][0]]?1:0,oy=S.owned[y[0][0]]?1:0;return ox-oy||x[1]-y[1]});
  return {d:ymd,b:b,ids:L.slice(0,2).map(function(p){return [p[0][0],dropHash("salepct|"+ymd+"|"+p[0][0])%2?25:50]})}};
var v243Apply=saleApply;saleApply=function(){try{if(loaded&&S&&S.sale&&S.sale.d===dropYmd(dropNow())&&(S.sale.ids||[]).length){var V=v201Vault().keep||{};
      if(S.sale.ids.some(function(p){return V[p[0]]})){var yb=S.sale.yb||null;S.sale=salePick(S.sale.d,yb);persist()}}}catch(e){}return v243Apply.apply(this,arguments)};
if(!(window.QB_WEB&&QB_WEB.noTest))window.__qbV243={rot:function(n){return v243Rot(n)},vault:function(n){return v201Vault(n)},sale:function(){return saleApply()},pick:function(d){return salePick(d||dropYmd(dropNow()),null)}};
