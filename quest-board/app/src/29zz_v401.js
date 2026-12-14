/* ---------- Cal 2026-12-09 / 12-13: Shop prices that rise very slightly with income ----------
   Cal 12-09 (via APPROVALS): "Is it possible to have the prices for things slightly scale with the amount of coins we are receiving
   daily? Just slightly. very very slightly." Spec: docs/specs/2026-12-09_SPEC_price_scaling.md. Cal 12-13 answers: "Banners can stay at
   1000", "pet store can scale as well", lid "1.4x".
   - m(L) = (ECON.dayInc at your level / at level 10) ^ 0.3, never below 1, never above 1.4. It reads the curve for your level, not
     your own earnings, so idling can't lower a price. If side income is retuned later, dayInc moves and m follows.
   - Held for the game day: m is read once at the day reset (the sale's day, dropYmd) and kept, so a price never changes in front of you.
   - Phased in over 7 days from the first day a player sees this version: 1/7 of the rise a day.
   - Covered: every Shop row whose slot starts a_ (clothes and accessories on every floor and in the Vault, Stylist and Tattoo Parlor
     pieces), the Pet Store's companions (pet rows and PET_PRICE, which a second or third companion doubles) and pet clothes (PC_PRICE
     by kind; selling one back pays its share of the scaled price, like clothes). Not covered: banners (flat 1,000),
     room upgrades, permanent upgrades (buff) and Interface items (theme, frame, bg, title, burst, sound, hud ...).
   - How: the listed price is kept once per row (_b0, taken after every load-time price change, PRICEK included). A row on today's
     sale or in the Vault keeps its own discount or mark-up on top: their kept prices (_p0, _v0) are scaled and the shown price is
     worked out again the same way 29z_sale.js and 29zz_v287.js do. It only runs when today's m differs from the one already laid.
   - Nothing bought changes; try-on stays free. */
var V401POW=.3,V401LID=1.4,V401DAYS=7,V401M=null,V401PC=null,V401PET=null;
function v401Lvl(){try{return typeof effLvl==="function"?effLvl():1}catch(e){return 1}}
function v401Target(L){try{var a=econCurve(ECON.dayInc,L),b=econCurve(ECON.dayInc,10);if(!(a>0&&b>0))return 1;return Math.min(V401LID,Math.max(1,Math.pow(a/b,V401POW)))}catch(e){return 1}}
function v401Day(){try{return dropYmd(dropNow())}catch(e){return ""}}
/* today's multiplier, held in the save for the whole game day */
function v401M(){if(!loaded||!S||!S.created)return 1;var d=v401Day();if(!d)return 1;
  var o=S.v401&&typeof S.v401==="object"?S.v401:null;
  if(!o||o.d!==d){var s=o&&o.s!=null?o.s:ymdN(d),k=Math.min(1,(ymdN(d)-s+1)/V401DAYS),t=v401Target(v401Lvl());
    S.v401=o={d:d,s:s,m:Math.round((1+(t-1)*k)*10000)/10000};try{persist()}catch(e){}}
  return +o.m||1}
function v401Covered(it){return !!it&&/^(a_|pet$)/.test(String(it[1]||""))}
function v401Round(n){return n<1000?Math.round(n/10)*10:Math.round(n/50)*50}
function v401Apply(){try{var m=v401M();if(m===V401M)return;
    SHOP.forEach(function(it){if(!v401Covered(it))return;
      if(it._b0==null){var b=it._p0!=null?it._p0:it._v0!=null?it._v0:it[3];if(!(+b>0))return;it._b0=+b}
      var p=m===1?it._b0:v401Round(it._b0*m);
      if(it._p0!=null){it._p0=p;it[3]=Math.max(10,Math.round(p*(1-(+it._pc||0)/100)/10)*10)}
      else if(it._v0!=null){it._v0=p;var up=typeof v287Prem==="function"&&v287Prem(it)?V287PREM:V287UP;it[3]=Math.round(p*up/10)*10}
      else it[3]=p});
    if(typeof PC_PRICE!=="undefined"){if(!V401PC){V401PC={};Object.keys(PC_PRICE).forEach(function(k){V401PC[k]=PC_PRICE[k]})}
      Object.keys(V401PC).forEach(function(k){PC_PRICE[k]=m===1?V401PC[k]:v401Round(V401PC[k]*m)})}
    if(typeof PET_PRICE!=="undefined"){if(V401PET==null)V401PET=PET_PRICE;PET_PRICE=m===1?V401PET:v401Round(V401PET*m)}
    V401M=m}catch(e){}}
/* every render (cheap: it returns at once unless the day's multiplier changed), so a Shop row is right wherever it is bought */
var v401Render=render;render=function(){v401Apply();return v401Render.apply(this,arguments)};
var v401Shop=shopHtml;shopHtml=function(){v401Apply();return v401Shop.apply(this,arguments)};
if(!(window.QB_WEB&&QB_WEB.noTest))window.__qbV401={m:v401M,target:v401Target,apply:v401Apply,covered:v401Covered,reset:function(){V401M=null},pc:function(){return typeof PC_PRICE!=="undefined"?{now:PC_PRICE,base:V401PC}:null},pet:function(){return typeof PET_PRICE!=="undefined"?[PET_PRICE,V401PET,typeof p2Price==="function"?p2Price():null]:null}};
