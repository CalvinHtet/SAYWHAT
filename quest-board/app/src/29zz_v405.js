/* ---------- Cal 2026-12-15 (declutter #5): the Shop has three doors, all on one screen ----------
   Cal: "Yes. Lets simplify this. Keep all 3 doors fitted onto one screen though." (LEAD's idea: "Clothes (brands, with the Vault as a
   This week tab), Looks (Stylist and Tattoo Parlor as one salon), Extras (Pet Store and Interface). Same items, half the doors.")
   - The front: three wide doors, one under the other, each showing its two old doors' pictures side by side: Clothes (Outlet Mall,
     The Vault), Looks (Stylist, Tattoo Parlor), Extras (Pet Store, Interface). A door's "!" shows when either of its two had one. A door
     opens the first of its pair that is open; a pair with only one open opens that one; a pair with none open is left out.
   - Inside: a two-way switch under the page's top row flips between the pair (Outlet Mall | The Vault ...). The pages themselves, their
     items and prices do not change. Return goes to the Shop's front (29zz_v404.js). */
var V405DOORS=[{id:"clothes",name:"Clothes",ks:["street","vault"],sub:"This week&rsquo;s brands and mixed picks"},{id:"looks",name:"Looks",ks:["stylist","parlor"],sub:function(){return v405Open("parlor")?"Hair, eyes, makeup and tattoos":"Hair, eyes and makeup"}},/* Cal 12-29: "I want the pet shop and the interface upgrades to be different initial tabs just like how we have clothes, and then tattoo
   parlor, etc.": Extras splits into its own Pet Store and Interface doors (four doors, still one screen) */
 {id:"pets",name:"Pet Store",ks:["pets"],sub:"Companions and pet clothes"},{id:"iface",name:"Interface",ks:["iface"],sub:function(){return sysHas()?"Banners, themes, frames and effects":"Banners for your player card"}}];
var V405NAME={street:"Outlet Mall",vault:"The Vault",stylist:"Stylist",parlor:"Tattoo Parlor",pets:"Pet Store",iface:"Interface"};
var V405OPEN={};
/* QA 12-15 LOW: straight into a Shop page (a brand splash, a sale link) the front has not been drawn yet: work it out the same way */
function v405Open(k){if(Object.keys(V405OPEN).length)return !!V405OPEN[k];try{if(k==="vault")return !!shubVault();if(k==="pets")return !!shubPets();if(k==="parlor")return typeof v296On!=="function"||!!v296On()}catch(e){return false}return true}
function v405Pair(k){for(var i=0;i<V405DOORS.length;i++)if(V405DOORS[i].ks.indexOf(k)>=0)return V405DOORS[i];return null}
var v405Home0=v59Home;v59Home=function(h){var out=v405Home0.apply(this,arguments);
  try{var d=document.createElement("div");d.innerHTML=out;var grid=d.querySelector(".shub-grid");if(!grid)return out;var old={};
    [].forEach.call(grid.querySelectorAll(".shub-sq[data-shub]"),function(b){old[b.getAttribute("data-shub")]=b});
    var open={};Object.keys(old).forEach(function(k){open[k]=1});V405OPEN=open;
    var html=V405DOORS.map(function(D){var ks=D.ks.filter(function(k){return old[k]});if(!ks.length||(D.id==="iface"&&!v420Iface()))return "";
      var bang=ks.some(function(k){return !!old[k].querySelector(".qs-flnew")});
      var pics=ks.map(function(k){var st=old[k].getAttribute("style")||"";return '<span class="v405pic v405-'+k+'"'+(st?' style="'+st.replace(/"/g,"&quot;")+'"':'')+'></span>'}).join("");
      return '<button type="button" class="v405door v405-'+D.id+'" data-shub="'+ks[0]+'"><span class="v405pics n'+ks.length+'">'+pics+'</span>'
        +'<span class="v405lab"><b>'+D.name+(bang?'<i class="qs-flnew" aria-label="New">!</i>':'')+'</b><span class="v405sub">'+((typeof D.sub==="function"?D.sub():D.sub)||ks.map(function(k){return V405NAME[k]}).join(" &middot; "))+'</span></span></button>'}).join("");
    grid.classList.add("v405grid");grid.innerHTML=html;out=d.innerHTML}catch(e){}return out};
/* the switch inside a page */
function v405Seg(){try{if(typeof SHUB==="undefined"||SHUB==="home")return "";var cur=SHUB==="street"&&typeof shubOf==="function"?shubOf():SHUB,D=v405Pair(cur);if(!D)return "";
    var ks=D.ks.filter(function(k){return v405Open(k)||k===cur});if(ks.length<2)return "";
    return '<div class="v405seg" role="tablist">'+ks.map(function(k){return '<button type="button" role="tab" class="'+(k===cur?'on':'')+'" aria-selected="'+(k===cur)+'"'+(k===cur?'':' data-shub="'+k+'"')+'>'+V405NAME[k]+'</button>'}).join("")+'</div>'}catch(e){return ""}}
var v405Shop0=shopHtml;shopHtml=function(){var h=v405Shop0.apply(this,arguments);
  try{var s=v405Seg();if(s){var d=document.createElement("div");d.innerHTML=h;var top=d.querySelector(".p2top")||d.querySelector(".v265top,.v300top,.v296top,.v287top,.v268top,header.qs-top"),q=d.querySelector(".qshop")||d.firstElementChild;
      if(top)top.insertAdjacentHTML("afterend",s);else if(q)q.insertAdjacentHTML("afterbegin",s);h=d.innerHTML}}catch(e){}return h};
htabCss("qb-v405-css",".qshop.v264home .v405grid{display:flex!important;flex-direction:column;gap:12px;margin:0}"
  +".v405door{position:relative;display:block;width:100%;height:clamp(88px,calc((100svh - 330px)/4),190px);padding:0;border-radius:18px;overflow:hidden;border:1px solid rgba(255,255,255,.16);background:#141829;color:#fff;text-align:left;cursor:pointer}"
  +".v405door:active{transform:scale(.99)}.v405door:focus-visible{outline:2px solid #7cf0ff;outline-offset:2px}"
  +".v405pics{position:absolute;inset:0;display:flex}.v405pic{flex:1;background:#141829 center/cover no-repeat}.v405pics.n2 .v405pic+.v405pic{border-left:2px solid rgba(10,12,22,.9)}"
  +".v405lab{position:absolute;left:0;right:0;bottom:0;padding:34px 16px 12px;background:linear-gradient(180deg,rgba(8,10,20,0),rgba(8,10,20,.88) 55%)}"
  +".v405lab b{display:flex;align-items:center;gap:8px;font-size:24px;line-height:1.1;font-weight:800;text-shadow:0 2px 6px rgba(0,0,0,.6)}.v405lab .v405sub{display:block;margin-top:4px;font-size:15px;opacity:.92}.v405lab .qs-flnew{position:static!important;transform:none!important;margin:0!important;inset:auto!important}"
  +".v405seg{display:flex;gap:4px;margin:8px 0 12px;padding:4px;border-radius:14px;background:rgba(10,14,28,.75);border:1px solid rgba(255,255,255,.14)}"
  +".v265top+.v405seg{margin-top:26px}.p2top+.v405seg{width:100%;align-self:stretch;justify-self:stretch;box-sizing:border-box}.v405seg button{white-space:nowrap;flex:1;min-height:40px;border:0;border-radius:10px;background:none;color:rgba(255,255,255,.75);font-weight:700;font-size:15px;cursor:pointer}"
  +".v405seg button.on{background:linear-gradient(180deg,#f6dc8e,#d9a94a);color:#1a1408}");
if(!(window.QB_WEB&&QB_WEB.noTest))window.__qbV405={open:function(){return V405OPEN},seg:v405Seg,doors:V405DOORS};
