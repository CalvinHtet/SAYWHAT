/* ---------- QA 12-07 (prize check for Cal): the Keeper's Ring and Silent Storm hug the figure ----------
   QA (rigtest/qa/prizeshow.js, shots/qa/1201/prize1207/ring_zoom.png): on the big card the Ring's and the Storm's light showed as a
   ghost copy of the hair, up and to the left of the head, with hard stair-stepped edges. Cal: "Sure" (fix it).
   Cause (29zz_v176.js): the light was the figure's own silhouette, scaled up 2.5-11% around a point low on the body, so its outline
   sat above and beside the real one (most at the head), and a CSS mask cuts after the blur, so the edge stayed hard and blocky.
   Now the silhouette is spread evenly outwards in the picture itself (drawn again around a small circle, feathered), on a canvas padded
   on every side so the glow round the hair is never cut by the frame, and nothing is scaled: the light rises off every edge by the same
   amount. Three widths, one per layer (the Ring's three bands, the Storm's white and dark rims), each with a soft edge. The cut is
   made at up to 768 px and kept per picture. Placement divides by the card's on-screen scale, and cards in a window are placed again
   after the window has opened. */
var V356M={};
function v356Glow(im){try{var u0=im.currentSrc||im.src,key=u0&&u0.length>200?u0.length+":"+u0.slice(-64):u0;if(!key||!im.complete||im.naturalWidth<8)return null;if(V356M[key])return V356M[key];
    var w=im.naturalWidth,h=im.naturalHeight,k=Math.min(1,768/Math.max(w,h)),cw=Math.max(1,Math.round(w*k)),ch=Math.max(1,Math.round(h*k));
    /* the figure's silhouette, white, its own soft edge kept */
    var s=document.createElement("canvas");s.width=cw;s.height=ch;var sx=s.getContext("2d",{willReadFrequently:true});sx.drawImage(im,0,0,cw,ch);
    var d=sx.getImageData(0,0,cw,ch),a=d.data;for(var i=0;i<a.length;i+=4){var al=a[i+3];a[i]=a[i+1]=a[i+2]=255;a[i+3]=al<=40?0:Math.min(255,Math.round((al-40)*255/80))}sx.putImageData(d,0,0);
    var pad=Math.round(cw*.09),out={pad:pad/cw,padY:pad/ch,u:[]};
    /* spread: the silhouette drawn around circles up to r, the outer rings fainter, so the light fades out */
    [.018,.035,.06].forEach(function(f){var r=cw*f,c=document.createElement("canvas");c.width=cw+2*pad;c.height=ch+2*pad;var x=c.getContext("2d");
      for(var ring=1;ring<=4;ring++){var rr=r*ring/4,n=8+ring*4;x.globalAlpha=.55-ring*.1;for(var j=0;j<n;j++){var t=j/n*Math.PI*2;x.drawImage(s,pad+Math.cos(t)*rr,pad+Math.sin(t)*rr)}}
      x.globalAlpha=1;x.drawImage(s,pad,pad);out.u.push(c.toDataURL("image/png"))});
    var ks=Object.keys(V356M);if(ks.length>24)delete V356M[ks[0]];return V356M[key]=out}catch(e){return null}}
v76Place=function(im){try{var f=im.closest(".pc-fig.v76on");if(!f)return;var R=im.getBoundingClientRect(),F=f.getBoundingClientRect();if(R.height<10||!f.offsetWidth)return;
    var s=F.width/f.offsetWidth||1,L=(R.left-F.left)/s,T=(R.top-F.top)/s,W=R.width/s,H=R.height/s,g=v356Glow(im);
    /* the picture is not drawn yet (the first frame of the session): try again shortly */
    if(!g){im._v356n=(im._v356n||0)+1;if(im._v356n<12)setTimeout(function(){if(im.isConnected)v76Place(im)},700)}else im._v356n=0;
    [].forEach.call(f.querySelectorAll(".v76aura"),function(a){var px=g?g.pad*W:0,py=g?g.padY*H:0;
      a.style.left=(L-px).toFixed(1)+"px";a.style.top=(T-py).toFixed(1)+"px";a.style.width=(W+2*px).toFixed(1)+"px";a.style.height=(H+2*py).toFixed(1)+"px";
      if(g){var ls=a.querySelectorAll("i");[].forEach.call(ls,function(i,n){/* outermost layer first in the markup (a3/s2): the widest spread */
          var u=g.u[Math.max(0,Math.min(2,ls.length===3?2-n:(n?2:1)))];i.style.webkitMaskImage=i.style.maskImage='url("'+u+'")'})}});
    var sv=f.querySelector(".v76storm"),b=v64Box(im);if(sv&&b){sv.style.left=(L+b[0]*W).toFixed(1)+"px";sv.style.top=(T+b[1]*H).toFixed(1)+"px";sv.style.width=((b[2]-b[0])*W).toFixed(1)+"px";sv.style.height=((b[3]-b[1])*H).toFixed(1)+"px"}}catch(e){}};
var v356Modal=modal;modal=function(){var r=v356Modal.apply(this,arguments);[350,900].forEach(function(t){setTimeout(function(){[].forEach.call(document.querySelectorAll("#layer .pc-fig.v76on img.calp"),v76Place)},t)});return r};
/* no scaling: the spread is in the picture; the blur only softens the moving bands */
htabCss("qb-v356-css",".pc-fig.v76on .v76aura i{transform:none!important}.v76ring .a1{filter:blur(1px)}.v76ring .a2{filter:blur(2px)}.v76ring .a3{filter:blur(4px)}.v76st .s1{filter:blur(.5px)}.v76st .s2{filter:blur(1.5px)}");
if(!(window.QB_WEB&&QB_WEB.noTest))window.__qbV356={glow:v356Glow,place:function(){[].forEach.call(document.querySelectorAll(".pc-fig.v76on img.calp"),v76Place)}};
