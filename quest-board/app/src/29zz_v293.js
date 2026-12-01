/* ---------- QA LOW (v2.27 coordinator check): the Lounge's name tags overlap ("Raltheo") ----------
   Each ally's name sits under their feet (29zz_v210.js), placed every frame on its own, so two allies standing close read as one word.
   After every frame, the tags are laid out from the back of the room to the front: a tag that would touch one already placed moves down
   one line (up to five), so every name reads on its own. The figures do not move. */
var v293Tick=v210Tick;v210Tick=function(){var r=v293Tick.apply(this,arguments);
  try{var L=[].map.call(document.querySelectorAll(".v210tags .v210tag"),function(t){var m=/translate\(([-\d.]+)px,\s*([-\d.]+)px\)/.exec(t.style.transform||"");return m&&t.offsetParent?{t:t,x:+m[1],y:+m[2],w:t.offsetWidth,h:t.offsetHeight||12}:null}).filter(Boolean).sort(function(a,b){return a.y-b.y||a.x-b.x});
    var put=[];L.forEach(function(o){var y=o.y,n=0;var hit=function(){for(var i=0;i<put.length;i++){var p=put[i];if(Math.abs(p.x-o.x)<(p.w+o.w)/2+3&&y<p.y+p.h+1&&p.y<y+o.h+1)return p}return null},q;
      while(n<8&&(q=hit())){y=q.y+q.h+1;n++}
      if(n)o.t.style.transform="translate("+o.x.toFixed(1)+"px,"+y.toFixed(1)+"px) translateX(-50%)";put.push({x:o.x,y:y,w:o.w,h:o.h})})}catch(e){}return r};
