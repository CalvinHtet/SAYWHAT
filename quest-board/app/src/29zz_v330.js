/* ---------- Cal 2026-12-05: one crawl in a dungeon at a time ----------
   Cal: "Dungeon crawl is incorrect right now. I was able to send all my allies into the mossy cellar. If there is already someone going
   in there, another ally cannot crawl that dungeon until it is cleared."
   Every ally can still be out at once (29zz_v317.js), each in a different dungeon. A dungeon with a crawl in it (on the way, or back
   and not yet claimed) takes nobody else until that crawl is claimed: its Crawl button gives way to who is down there, a send to it
   (by hand, a party, or Send All) does nothing, and Send All only plans dungeons nobody is in. A party (29zz_v284.js) is one crawl. */
function v330Busy(id){try{return dngInit().runs.some(function(r){return r&&r.id===id})}catch(e){return false}}
function v330Who(id){try{var r=dngInit().runs.filter(function(q){return q&&q.id===id})[0];if(!r)return "";var w=r.party&&r.party.length?r.party:r.who?[r.who]:[];
    return w.map(function(k){try{return v210Name(k)}catch(e){return ""}}).filter(Boolean).join(" and ")}catch(e){return ""}}
var v330Start=dngStart;dngStart=function(id){if(v330Busy(id)){var d=DNG.filter(function(q){return q.id===id})[0],w=v330Who(id);
    try{pop((w||"Someone")+(w&&/ and /.test(w)?" are":" is")+" already in "+(d?d.name:"that dungeon")+". It opens again once that crawl is claimed.")}catch(e){}return}
  return v330Start.apply(this,arguments)};
var v330Html=dngHtml;dngHtml=function(){var h=v330Html.apply(this,arguments);
  /* QA FIX (805c06f9): the Deep button (29zz_v284.js wraps Crawl and Deep in a .v284go row) goes too, so at 320 the note has the row */
  try{dngInit().runs.forEach(function(r){if(!r||!r.id)return;var w=v330Who(r.id),go='<button class="btn alt" data-act="dgo" data-id="'+r.id+'"[^>]*>[^<]*</button>',
      note='<small class="note v330busy">'+esc(w||"Someone")+(w&&/ and /.test(w)?" are":" is")+' down here. Open again once that crawl is claimed.</small>';
      h=h.replace(new RegExp('<div class="v284go">'+go+'<button class="btn ghost v284deep"[^>]*>[^<]*</button></div>','g'),note).replace(new RegExp(go,'g'),note)})}catch(e){}return h};
/* Send All: only dungeons nobody is in, one ally each */
if(typeof v289Plan==="function"){var v330Plan=v289Plan;v289Plan=function(){var P=v330Plan.apply(this,arguments);
  try{var seen={},had=P.plan.length;P.plan=P.plan.filter(function(x){if(seen[x.id]||v330Busy(x.id))return false;seen[x.id]=1;return true});
    if(had&&!P.plan.length&&!P.why)P.why="Every open dungeon already has someone in it."}catch(e){}return P}}
if(!(window.QB_WEB&&QB_WEB.noTest))window.__qbV330={busy:v330Busy,who:v330Who};
