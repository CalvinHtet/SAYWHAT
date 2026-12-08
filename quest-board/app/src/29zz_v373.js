/* ---------- Cal 2026-12-07 (via APPROVALS): a soft shadow under every character and pet ----------
   Cal: "Make sure all the characters and pet has a bit of a shadow underneath their models so it portrays depth correctly. They are
   currently floating in the picture with not indication of them touching floor".
   - Every drawn figure (img.calp: the big card, the header, crawl scenes, ally rows, posts, closet, stylist) and every pet picture
     (img[data-pzk]) gets a soft dark ellipse under its feet, painted as the image's own background, so it sits behind the feet, moves
     with the image and costs nothing per frame.
   - Where the feet are comes from the picture itself: when it loads, its bottom rows are read once (a 96 px copy, cached per picture)
     for the lowest opaque row and the feet's left and right; any pose gets its own spot. A picture whose feet are not near its bottom
     (a crop, a head; the lowest opaque row above 85% of its height) gets none.
   - The Loft draws its own contact shadows (20_loft.js); the Monarch floor has its own shadow pool (29zz_v370.js): those keep theirs. */
var V373C={},V373ON=1;
function v373Key(im){var u=im.currentSrc||im.src||"";return u.length>200?u.length+":"+u.slice(-64):u}
function v373Feet(im){var k=v373Key(im);if(!k||k.indexOf("data:image/gif")===0)return null;if(V373C[k]!==undefined)return V373C[k];var r=null;
  try{var nw=im.naturalWidth,nh=im.naturalHeight;if(nw>8&&nh>8){var H=96,W=Math.max(8,Math.round(nw*H/nh)),cv=document.createElement("canvas");cv.width=W;cv.height=H;
    var c=cv.getContext("2d",{willReadFrequently:true});c.drawImage(im,0,0,W,H);var d=c.getImageData(0,0,W,H).data,y1=-1,y0=-1;
    for(var y=H-1;y>=0&&y1<0;y--)for(var x=0;x<W;x++)if(d[(y*W+x)*4+3]>70){y1=y;break}
    for(y=0;y<H&&y0<0;y++)for(x=0;x<W;x++)if(d[(y*W+x)*4+3]>70){y0=y;break}
    if(y1>=0&&y1>=H*.85&&y1-y0>H*.25){var band=Math.max(2,Math.round((y1-y0)*.07)),a=W,b=-1;
      for(y=y1;y>=y1-band;y--)for(x=0;x<W;x++)if(d[(y*W+x)*4+3]>70){if(x<a)a=x;if(x>b)b=x}
      if(b>a){var fw=(b-a+1)/W,bw=0,bb=W,be=-1;for(y=y0;y<=y1;y++)for(x=0;x<W;x++)if(d[(y*W+x)*4+3]>70){if(x<bb)bb=x;if(x>be)be=x}bw=(be-bb+1)/W;
        r={x:(a+b+1)/2/W,y:(y1+1)/H,w:Math.max(fw*1.35,Math.min(bw*.7,fw*2.4)),h:H}}}}}catch(e){r=null}
  V373C[k]=r;return r}
function v373Skip(im){return !!(im.closest&&im.closest(".v370on,.v370show,#loft,.lf-wrap"))}
function v373Mark(im){try{if(im&&v373Pp(im))return;if(!V373ON||!im||!im.complete||v373Skip(im))return;var f=v373Feet(im);if(!f){im.classList.remove("v373");return}
  var ar=im.naturalWidth/im.naturalHeight,rx=f.w/2,ry=Math.max(.022,rx*ar*.34),cy=Math.min(f.y-ry*.3,1-ry*.55);
  im.style.setProperty("--v373x",(f.x*100).toFixed(1)+"%");im.style.setProperty("--v373y",(cy*100).toFixed(1)+"%");
  im.style.setProperty("--v373rx",(rx*100).toFixed(1)+"%");im.style.setProperty("--v373ry",(ry*100).toFixed(2)+"%");im.classList.add("v373")}catch(e){}}
/* QA 847a5a71 LOW: in the crawl dungeon scene (.v284pp, lit stone floor) a shadow inside the picture shows only as a thin rim round the
   shoes, so there the shadow is its own layer on the figure's wrapper, under the image, free to spread below and beside the feet */
function v373Pp(im){try{var p=im.parentElement;if(!p||!p.classList.contains("v284pp"))return false;var f=V373ON&&im.complete?v373Feet(im):null;
    if(!f){p.classList.remove("v373pp");return true}im.classList.remove("v373");var R=im.getBoundingClientRect(),P=p.getBoundingClientRect();if(R.width<4)return true;
    var fx=R.left-P.left+f.x*R.width,fy=R.top-P.top+f.y*R.height,w=Math.max(22,f.w*R.width*1.7),h=Math.max(9,w*.34);
    p.style.setProperty("--v373pl",(fx-w/2).toFixed(1)+"px");p.style.setProperty("--v373pt",(fy-h*.62).toFixed(1)+"px");
    p.style.setProperty("--v373pw",w.toFixed(1)+"px");p.style.setProperty("--v373ph",h.toFixed(1)+"px");p.classList.add("v373pp")}catch(e){}return true}
var V373SEL="img.calp,img[data-pzk]";
document.addEventListener("load",function(e){var t=e.target;if(t&&t.tagName==="IMG"&&t.matches&&t.matches(V373SEL))v373Mark(t)},true);
/* figures painted before this file loaded, or drawn from cache without a fresh load event */
function v373Sweep(){try{[].forEach.call(document.querySelectorAll(".v284pp>img"),v373Pp)}catch(e){}try{[].forEach.call(document.querySelectorAll(V373SEL),function(im){if(im.complete&&im.naturalWidth>8&&im.dataset.v373!==v373Key(im)){im.dataset.v373=v373Key(im);v373Mark(im)}})}catch(e){}}
var v373Render=render;render=function(){var r=v373Render.apply(this,arguments);setTimeout(v373Sweep,60);return r};
setInterval(function(){if(!document.hidden)v373Sweep()},2000);
htabCss("qb-v373-css",".v284pp.v373pp{position:relative}.v284pp.v373pp::before{content:\"\";position:absolute;left:var(--v373pl);top:var(--v373pt);width:var(--v373pw);height:var(--v373ph);border-radius:50%;background:radial-gradient(closest-side,rgba(0,0,0,.66),rgba(0,0,0,.38) 45%,rgba(0,0,0,0));pointer-events:none;z-index:0}.v284pp.v373pp>img{position:relative;z-index:1}img.v373{background-image:radial-gradient(var(--v373rx) var(--v373ry) at var(--v373x) var(--v373y),rgba(0,0,0,.62),rgba(0,0,0,.34) 45%,rgba(0,0,0,0) 100%);background-repeat:no-repeat;background-size:100% 100%}");
if(!(window.QB_WEB&&QB_WEB.noTest))window.__qbV373={feet:v373Feet,mark:v373Mark,sweep:v373Sweep,pp:v373Pp,off:function(o){V373ON=o?0:1}};
