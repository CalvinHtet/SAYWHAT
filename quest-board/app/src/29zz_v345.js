/* ---------- Cal 2026-12-06: banners by style inside each tier ----------
   Cal: "I want you to make more banners. I haven't seen a new banner in a while. I want you to categorize it into tiers like you have it
   now, but when clicking inside a tier, I want them to be separated again by brands or styles like you had it before. Papercut, ink
   style, etc. Make enough banners to last until lvl 50."
   - The tiers stay as they are (29zz_v231.js: twenty to a tier in release order). Inside the tier shown, the banners stand under a
     heading per style (Ink, Neon, Papercut, Stained Glass ...), styles A to Z, banners by name inside (the free Studio first). A tier with
     one style shows no heading.
   - A banner's style is the 4th field of its data/banners.json row; the first paintings (no field) are "Painted Worlds".
   - ROOMS's 30 new banners come as six sets of five (data rows ["id","Name","r","Style","A".."F"]). Each player meets the sets in their
     own shuffled order, one set at each tier level from 25 (25, 30 ... 50), so the surprise stays (Cal 11-25, 29zz_v173.js) and each
     level brings a set's own mix of styles. A banner already placed keeps its level. */
var V345={def:"Painted Worlds"},V345MAP=null,V345K="";
function v345Rows(){return (window.QBDATA&&QBDATA.banners)||[]}
function v345Style(id){if(!V345MAP){V345MAP={};v345Rows().forEach(function(r){if(r&&r[3])V345MAP[r[0]]=String(r[3])})}return V345MAP[id]||V345.def}
/* the tier's cards under their style headings */
var v345Shop=pcShop;pcShop=function(){var h=v345Shop.apply(this,arguments);try{
    var m=h.match(/<div class="qs-grid">([\s\S]*)<\/div><\/section>$/);if(!m)return h;
    var re=/<article class="qs-card pc-bgc[^"]*" data-card="pcbg_([a-z0-9_]+)">[\s\S]*?<\/article>/g,x,cards=[];while((x=re.exec(m[1])))cards.push({id:x[1],h:x[0],st:v345Style(x[1]),nm:((typeof pcBy==="function"&&pcBy(x[1]))||[])[1]||x[1]});
    if(!cards.length)return h;var by={};cards.forEach(function(c){(by[c.st]=by[c.st]||[]).push(c)});
    var sts=Object.keys(by).sort(function(a,b){return a<b?-1:a>b?1:0});
    var body=sts.map(function(s){var L=by[s].sort(function(a,b){if(a.id==="studio")return -1;if(b.id==="studio")return 1;return a.nm<b.nm?-1:a.nm>b.nm?1:0});
      return (sts.length>1?'<h4 class="v345h">'+esc(s)+' <small>'+L.length+'</small></h4>':'')+'<div class="qs-grid">'+L.map(function(c){return c.h}).join("")+'</div>'}).join("");
    return h.slice(0,m.index)+body+'</section>'}catch(e){}return h};
/* the new banners: whole sets of five shuffled per player (replaces 29zz_v173.js's one-by-one shuffle).
   - The sets in data order are the level slots: slot i opens at 25 + 5i, moved like every other set of banners by 29zz_v274.js (Cal 12-01: never
     on a class gate or another set's level, so 30, 40 and 50 become 31, 41 and 51). PCBG holds those slot levels from load, so 29zz_v274.js
     and 29zz_v288.js plan the levels around them, and a row is never shown at level 0 before it is placed (29zz_v173.js parked them at 999).
   - Each player's sets take the slots in their own shuffled order. S.bblk keeps each set's slot, S.bfix each banner's level (as before). */
function v345Blocks(){var rows=v345Rows().filter(function(r){return r&&r[2]==="r"&&/^[a-z0-9_]+$/.test(r[0])}),L=[],at={},loose=0;
  rows.forEach(function(r){var b=r[4]?"b:"+r[4]:"n:"+Math.floor(loose++/5);if(at[b]==null){at[b]=L.length;L.push({k:b,ids:[]})}L[at[b]].ids.push(r[0])});return L}
function v345Nominal(){try{if(typeof PCBG==="undefined")return;var by={};PCBG.forEach(function(b){by[b[0]]=b});
  v345Blocks().forEach(function(B,i){B.ids.forEach(function(id){var b=by[id];if(b&&(!(b[3]>0)||b[3]===999))b[3]=V73FROM+5*i})})}catch(e){}}
v345Nominal();
/* slot i's level for this save: 29zz_v274.js's plan, or the old level where the save had already passed it */
function v345Slot(B){var id=B.ids[0];try{var O=v274Orig(),P=v274Plan(),b=v274Base(),o=O.bg[id],n=P.bg[id];if(o!=null&&o<=b)return o;if(n!=null)return n;if(o!=null)return o}catch(e){}return null}
function v345Put(){try{var fx=S&&S.bfix;if(!fx||typeof PCBG==="undefined")return;PCBG.forEach(function(b){if(fx[b[0]]!=null)b[3]=fx[b[0]]})}catch(e){}}
v73Assign=function(){try{if(typeof PCBG==="undefined"||!S||!S.created)return;var B=v345Blocks();if(!B.length)return;
    var seed=v73Seed(),slots=B.map(v345Slot),k=seed+"|"+B.map(function(x){return x.k+":"+x.ids.join("+")}).join(",")+"|"+slots.join(",");
    if(k!==V345K){V345K=k;
      if(!S.bfix||typeof S.bfix!=="object")S.bfix={};if(!S.bblk||typeof S.bblk!=="object")S.bblk={};var fx=S.bfix,bk=S.bblk,ch=false,used={};
      B.forEach(function(x){if(bk[x.k]!=null&&bk[x.k]<B.length)used[bk[x.k]]=1;else delete bk[x.k]});
      /* a set with a banner already placed (an older save) takes the free slot nearest that level */
      B.forEach(function(x){if(bk[x.k]!=null)return;var f=x.ids.map(function(id){return fx[id]}).filter(function(v){return v!=null});if(!f.length)return;
        var lv=Math.min.apply(null,f),best=-1;slots.forEach(function(l,i){if(used[i]||l==null)return;if(best<0||Math.abs(l-lv)<Math.abs(slots[best]-lv))best=i});
        if(best>=0){bk[x.k]=best;used[best]=1;ch=true}});
      var fresh=B.filter(function(x){return bk[x.k]==null}).map(function(x){return x.k});
      if(fresh.length){var free=[];slots.forEach(function(l,i){if(!used[i])free.push(i)});free.sort(function(a,b){return (slots[a]||0)-(slots[b]||0)||a-b});
        dropShuffle(fresh.slice().sort(),"v345|"+seed+"|"+Object.keys(bk).length).forEach(function(b,j){if(j<free.length){bk[b]=free[j];used[free[j]]=1}});ch=true}
      B.forEach(function(x){var i=bk[x.k],l=i!=null?slots[i]:null;if(l==null)return;x.ids.forEach(function(id){if(fx[id]!==l){fx[id]=l;ch=true}})});
      if(ch)try{persist()}catch(e){}}
    v345Put()}catch(e){}};
/* 29zz_v274.js puts every banner back to its planned level when the shop lists change: the player's own levels go straight back on */
var v345Apply=v274Apply;v274Apply=function(){var r=v345Apply.apply(this,arguments);v345Put();return r};
htabCss("qb-v345-css",".v345h{margin:16px 2px 8px;font-size:12px;letter-spacing:.1em;text-transform:uppercase;color:var(--muted,#a9a3bd);font-weight:700}.v345h small{opacity:.6;margin-left:4px;font-weight:500}"
  +".qs-sec .v231t+.v345h{margin-top:4px}");
if(!(window.QB_WEB&&QB_WEB.noTest))window.__qbV345={style:v345Style,assign:function(){V345K="";v73Assign()},rows:function(r){if(r){QBDATA.banners=r;V345MAP=null;V345K=""}return v345Rows()},blocks:v345Blocks,slot:v345Slot,nominal:v345Nominal,bblk:function(){return S.bblk}};
