/* ---------- Cal 2026-12-07 (high priority, again): card posts on the Town board show the card's expression ----------
   Cal: "Profile cards shared in the town hall do not reflect the expressions we add to our characters from our profile cards."
   29zz_v351.js saves the face in every new post's snapshot. Posts made before it have no face saved, so they still drew the default
   smile. Such a post now shows the poster's current card face: your own from your card, another player's from their card as the town
   knows it (fshFind). A post that saved its face keeps that face, so a later change of expression doesn't rewrite it. */
/* Cal 2026-12-08 (screenshot of an 11-day-old post): "It looks like it is applying the current expression to every post, rather than a
   snapshot of the outfits and expressions and poses from that day only." So no post follows today's card any more: a post shows the face it
   saved (29zz_v351.js), and one made before faces were saved shows the default face, the face it had on its day (card faces came on 11-30,
   29zz_v247.js; nothing kept which face a card had before 12-07). Outfit, pose and banner already come from the post's own snapshot. */
var v374Of=pcOfPost;pcOfPost=function(p){var q=v374Of.apply(this,arguments);try{if(q&&q.card&&q.card.face&&!(p&&p.snap&&p.snap.face)){q.card=Object.assign({},q.card);delete q.card.face}}catch(e){}return q};
if(!(window.QB_WEB&&QB_WEB.noTest))window.__qbV374={of:function(p){return pcOfPost(p)}};
