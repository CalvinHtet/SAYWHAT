/* ---------- Cal 2026-12-07 (high priority, again): card posts on the Town board show the card's expression ----------
   Cal: "Profile cards shared in the town hall do not reflect the expressions we add to our characters from our profile cards."
   29zz_v351.js saves the face in every new post's snapshot. Posts made before it have no face saved, so they still drew the default
   smile. Such a post now shows the poster's current card face: your own from your card, another player's from their card as the town
   knows it (fshFind). A post that saved its face keeps that face, so a later change of expression doesn't rewrite it. */
var v374Of=pcOfPost;pcOfPost=function(p){var q=v374Of.apply(this,arguments);try{if(q&&q.card&&!q.card.face&&p&&p.snap&&!p.snap.face&&typeof v247Ok==="function"){
    var f=null;if(p.from===MYUID)f=(pcMine()||{}).face;else if(typeof fshFind==="function"){var o=fshFind(p.from);f=o&&o.card&&o.card.face}
    if(v247Ok(f))q.card.face=f}}catch(e){}return q};
if(!(window.QB_WEB&&QB_WEB.noTest))window.__qbV374={of:function(p){return pcOfPost(p)}};
