/* ---------- Cal 2026-11-30: "The female and male icon are not centered onto the black circle" (the Shop cards' corner badge) ----------
   The badge drew the ♀ ♂ ⚥ text characters; their font boxes are not centred on the drawn sign (♀ sits high, ♂ low and left), and it
   changes from font to font. Each sign is now a small drawing whose shape is centred on the circle. Same colours, same title. */
var V236SIG={
  f:'<circle cx="12" cy="8.6" r="5"/><path d="M12 13.6V21M8.6 17.6h6.8"/>',
  m:'<circle cx="10" cy="14" r="5"/><path d="M13.6 10.4L19 5M14.2 5H19v4.8"/>',
  u:'<circle cx="10.6" cy="11" r="4.6"/><path d="M13.9 7.7L18.6 3M14.3 3h4.3v4.3M10.6 15.6V21M7.8 18.4h5.6"/>'};
qsMark=function(it){var f=it[6].fo,m=it[6].mo,k=f?"f":m?"m":"u",t=f?"Women's":m?"Men's":"Unisex";
  return '<span class="qs-mark '+k+'" title="'+t+'" aria-label="'+t+'"><svg class="v236sig" viewBox="0 0 24 24" aria-hidden="true">'+V236SIG[k]+'</svg></span>'};
htabCss("qb-v236-css",".qs-mark .v236sig{width:16px;height:16px;display:block;fill:none;stroke:currentColor;stroke-width:2.3;stroke-linecap:round;stroke-linejoin:round}");
if(!(window.QB_WEB&&QB_WEB.noTest))window.__qbV236={mark:function(k){return qsMark([0,0,0,0,0,0,{fo:k==="f"?1:0,mo:k==="m"?1:0}])}};
