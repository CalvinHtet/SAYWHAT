/* ---------- LEAD 2026-12-29 (QA on 45f97010): a brand that has not dropped yet is not a prize ----------
   The five new brands (29zz_v423.js) are held from the Shop and the Vault until their day, but the two places that draw a random piece
   never asked: freePool (crates, the wheel, streaks, level-up, the milestone offer, the Town meter) and scGoldPiece (the gold on the scratch card and
   the boxes). QA drew a held brand's piece in 57 of 1,000 one-gold cards. Now neither gives one before its day, nor a brand in V423OFF.
   Only the new brands are asked about (v423Held, not zxHeld): what the older brands can give stays as it was. */
function v424Held(it){var b=it&&it[6]&&it[6].b;if(!b||!V423DAY[b])return false;return v423Held(b,ptYmd(dropNow()).ymd)}
var v424Pool=freePool;freePool=function(){return v424Pool.apply(this,arguments).filter(function(it){return !v424Held(it)})};
/* scGoldPiece builds its own list and asks itemFits of every piece; only while it runs, a held piece does not fit. */
var V424DRAW=false,v424Fits=itemFits;itemFits=function(it){if(V424DRAW&&v424Held(it))return false;return v424Fits.apply(this,arguments)};
var v424Gold=scGoldPiece;scGoldPiece=function(){V424DRAW=true;try{return v424Gold.apply(this,arguments)}finally{V424DRAW=false}};
