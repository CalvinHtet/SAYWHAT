/* ---------- Cal 2026-11-30: more pet clothes, three of each kind, every Tuesday and Thursday ----------
   Cal: "I want more clothing pieces for the pets. I only see two right now. I want 3 different pieces per category for the pets that drop
   every Tuesday and Thursday" (and, asked how many: "3 per category": each drop shows 3 head, 3 neck, 3 body and 3 aura pieces per pet).
   - The drop days: Tuesdays and Thursdays at 6 am from Tue 12-01 (Saturdays drop no more). Every drop before then stays where it was
     (Mondays and Thursdays to 11-27, then Tuesdays, Thursdays and Saturdays: 29zz_v201.js), so pzSlotNow only counts differently from 12-01.
   - Each drop: for every kind (head; neck, or the slime's base; body; aura) the next three pieces of that kind in a fixed seeded order,
     so a piece comes back only after the rest of its kind has had a turn. Today each kind has three pieces, so every drop shows all
     twelve; as ROOMS's new pieces land (PCNAME_ADD, appended, never shuffled in), the drops start to differ. A piece without art yet is
     skipped (that drop shows fewer of its kind).
   - The drop is shown kind by kind. */
var V232FROM="2026-12-01",V232DAYS=[2,4],V232N=3,V232KINDS=["head","neck","base","body","aura"];
pzSlotNow=function(){var n=dropNow(),k=0,c1=ymdN("2026-11-28"),c2=ymdN(V232FROM);
  for(var i=0;i<4000;i++){var ymd=ymdAdd(PZ_DAY0,i),x=ymdN(ymd),wd=new Date(x*864e5).getUTCDay();
    var on=x<c1?(wd===1||wd===4):x<c2?((typeof V201!=="undefined"?V201.petDays:[2,4,6]).indexOf(wd)>=0):V232DAYS.indexOf(wd)>=0;
    if(!on)continue;if(dropStart(ymd)>n)break;k++}return Math.max(0,k-1)};
/* a line's pieces of one kind, in the line's fixed order (pzOrder: the seeded first names, then PCNAME_ADD as added) */
function v232Kind(line,kind){var C=pzCl();return pzOrder(line).filter(function(id){var it=C[id];return it?it.kind===kind:(PCNAME_KIND[id]||"")===kind})}
/* the kind of a listed piece whose art is not in yet (so it keeps its place in the order): ROOMS's name list gives it */
var PCNAME_KIND={};
pzDrop=function(line){var C=pzCl(),s=pzSlotNow(),out=[];
  V232KINDS.forEach(function(kind){var P=v232Kind(line,kind),n=P.length;if(!n)return;
    for(var j=0;j<Math.min(V232N,n);j++){var id=P[(V232N*s+j)%n];if(C[id]&&out.indexOf(id)<0)out.push(id)}});
  return out};
var v232Base=p2ClothesBase;p2ClothesBase=function(k){var h=v232Base.apply(this,arguments);
  return h.replace(/New pieces Tuesdays, Thursdays and Saturdays at 6 am\.|New pieces Tuesdays and Fridays at 8 am\./,"Three new pieces of each kind every Tuesday and Thursday at 6 am.")};
if(!(window.QB_WEB&&QB_WEB.noTest))window.__qbV232={slot:function(){return pzSlotNow()},drop:function(l){return pzDrop(l)},kind:v232Kind,
  add:function(line,id,kind){PCNAME_ADD[line].push(id);PCNAME_KIND[id]=kind},html:function(k){return p2ClothesBase(k)}};
