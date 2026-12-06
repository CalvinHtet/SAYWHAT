/* ---------- 2026-12-05: test hook for QA's centring sweep (Cal 12-05: "Check all the menus and make sure they are all centered") ----------
   QA could not reach a few windows. window.__qbRooms.play(kind,value) (29m_tester.js) already opens: area, beat, brand, fx, scene,
   story, team, up, visit, welcome (window.__qbRooms.storySeq() lists every story step). This hook opens the rest. Test builds only. */
if(!(window.QB_WEB&&QB_WEB.noTest))window.__qbV326={
  kinds:["side","floor","surge","crawl","room","meal"],
  open:function(k,v){try{
    if(k==="side"){var o=sdqState();if(v){delete o.on[v];delete o.done[v];delete o.later[v]}return sdqOffer(true)}
    if(k==="floor"){var F=(ECON.floors||[]).filter(function(f){return !v||f.id===v})[0];return F?floorSplash(F):null}
    if(k==="surge"){S.surge={n:v||5,seen:0};return surgeSplash()}
    if(k==="crawl"){var ks=[];try{ks=Object.keys(S.allies||{}).slice(0,3)}catch(e){}if(!ks.length)ks=["sable"];
      return v289Splash([{id:(DNG[0]||{}).id,win:true,coins:900,box:0,finds:[],hurt:[{k:ks[0],days:2}],ups:["A stronger team next time."],party:ks,story:"They came back muddy and grinning."},
        {id:(DNG[1]||DNG[0]||{}).id,win:false,coins:0,box:0,finds:[],hurt:[],ups:[],party:ks.slice(0,1),story:""}],false)}
    if(k==="room")return roomSplash(v||Object.keys(ROOMHELP)[0],true);
    if(k==="meal"){S.v322meal="";var t=today();if(!(S.quests||[]).some(function(x){return x.v239rec===t}))S.quests.push({id:"v326meal",name:"Post your recovery meal or shake",xp:30,cl:"vit",v239rec:t});return v322Meal()}
  }catch(e){return "error: "+e.message}},
  rooms:function(){return Object.keys(ROOMHELP)},floors:function(){return (ECON.floors||[]).map(function(f){return f.id})},sides:function(){return SIDEQ.map(function(q){return q.id})}};
