/* ---- v399: the Six-Stone Gauntlet's stand in the Armory (ROOMS e23d2db7 + 67772ec2, QA PASS) ----
   One mannequin, its right hand raised. The glove goes on first; the six stones sit in its sockets. Stones need the glove:
   a stone found before the Gauntlet waits in the treasure list and goes up the day the Gauntlet comes home (LEAD 12-13,
   so no stone ever floats at a bare wooden wrist). The stand waits for the Gauntlet, like the newer stands wait for their
   first piece. The 8x7 hall has no room left on the back wall (drowned 1.75, clock 4.15, warden 6.55), so the stand stands
   on the floor, front right of the rug (6.4, 4.6): ROOMS's (6.0, 3.2) put the raised glove on the clock stand's pedestal and
   (5.4, 5.2) on the goblin's (rule 20; LEAD's spot renders 12-13). The 8 layers are in data/rsart.json (126x280). */
var V399P=[6.4,4.6,106],V399ST=["crimson","cobalt","verdant","amber","violet","pearl"];
function v399Glove(){try{return trHas("gauntlet","gauntlet")}catch(e){return false}}
try{var v399Draw=ROOMDEF.trophy.draw;ROOMDEF.trophy.draw=function(C){var r=v399Draw?v399Draw.apply(this,arguments):undefined;
  try{if(v399Glove()){var P=V399P;
      if(lfSpr(C,"trx_gauntlet_mq",P[0],P[1],1.3,1.3,{H:P[2],ctr:1,h:60})){lfSpr(C,"trx_gauntlet_gauntlet",P[0],P[1],1.3,1.3,{H:P[2],ctr:1,nosh:1,nob:1,dk:-.001});
        V399ST.forEach(function(s,i){if(trHas("gauntlet",s))lfSpr(C,"trx_gauntlet_"+s,P[0],P[1],1.3,1.3,{H:P[2],ctr:1,nosh:1,nob:1,dk:-.001*(i+2)})})}}}catch(e){}
  return r}}catch(e){}
/* the find window's stand picture follows the same rule: no glove yet, so it shows the set's row of icons instead */
try{var v399St0=v395Stand;v395Stand=function(set){if(set==="gauntlet"&&!v399Glove())return null;return v399St0.apply(this,arguments)}}catch(e){}
if(!(window.QB_WEB&&QB_WEB.noTest))window.__qbV399={pos:V399P,sets:function(){return TSETS},glove:v399Glove,stand:function(set){return v395Stand(set)}};
