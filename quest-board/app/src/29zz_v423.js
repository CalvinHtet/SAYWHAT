/* ---------- Cal 2026-12-29: five new brands join the rotation ----------
   Cal: "create 5 more brand shops that can rotate in the shop. Right now, the same shops are being rotated in and there is not much variety."
   REDLINE, SALVAGE and BLACKTOP are Street brands, ABYSSAL and OMEN are Boutique ones; ten pieces each (ROOMS and LEAD's helper, HeyGen art).
   - Each brand is held until its own day (V423DAY, a drop day) and then goes first in the line, as every brand that has never dropped does
     (29zz_v334.js). The days are Mondays and Thursdays (the drop days); after the first two a familiar brand drops between two new ones, and no drop before 01-04 moves.
   - The page is washed in c[1] and its headings are white, so c[1] is a dark ground and the bright colour is the accent.
   - Prices are the live Street and Boutique ones before the economy's x1.15 (29zzz_econ.js).
   - V423OFF holds a brand whose art has not passed QA: put its id in, and it stays out of the line and the Vault. */
var V423DAY={rl:"2027-01-04",ab:"2027-01-07",sl:"2027-01-14",om:"2027-01-21",bt:"2027-01-28"},V423OFF={};
var V423BR=[
  {id:"rl",name:"REDLINE",fl:"street",tag:"Fast in the parking lot",c:["#141416","#2c2b26","#f4f1e8"],ac:"#f2d21b",sub:"moto paddock"},
  {id:"ab",name:"ABYSSAL",fl:"boutique",tag:"Glows where the light quits",c:["#0d0f14","#14235c","#2fd8ff"],ac:"#f2a63a",sub:"deep-sea tech"},
  {id:"sl",name:"SALVAGE",fl:"street",tag:"Pre-owned by the apocalypse",c:["#17130f","#4a2618","#dcc08a"],ac:"#e07a3a",sub:"wasteland salvage"},
  {id:"om",name:"OMEN",fl:"boutique",tag:"Read your fortune, ignore it",c:["#15131a","#4a1a4f","#b9b7bd"],ac:"#f0a92e",sub:"occult streetwear"},
  {id:"bt",name:"BLACKTOP",fl:"street",tag:"Ball is life, the jumper is not",c:["#17181b","#3a3b40","#f5efdc"],ac:"#f2761b",sub:"streetball"}];
/* id, category, name, price, line, 1 = drawn for her only */
var V423ROWS={
  rl:[
    ["gx_rl_paddockcap","a_hat","Checker-Strip Paddock Cap",290,"Black six-panel cap, a signal-yellow checker strip down the crown, chalk-white piping round the curved brim."],
    ["gx_rl_shield","a_acc","Smoked Shield Shades",290,"One-piece wraparound shield in smoked amber, a black frame with yellow vent slots at the temples."],
    ["gx_rl_jersey","a_top","Vented Race Jersey",370,"Boxy black moto jersey, yellow shoulder yokes, a white race stripe across the chest, black mesh vents down both sides."],
    ["gx_rl_racejacket","a_top","Armored Race Jacket",450,"Cropped black leather race jacket, quilted yellow shoulder armor, white speed stripes down the sleeves, a snap-tab collar."],
    ["gx_rl_armourcargo","a_pants","Knee-Armor Moto Cargos",340,"Black moto cargo pants, yellow-stitched knee armor pads, a white side stripe with brake-red pull tabs, zipped ankles."],
    ["gx_rl_paddockhi","a_shoes","Paddock High-Tops",350,"Chunky black high-tops, a yellow ankle-armor cup with a buckle strap, a thick chalk-white sole."],
    ["gx_rl_pittee","a_top","Checker-Yoke Pit Tee",370,"Oversized chalk-white tee, a black-and-yellow checker yoke across the shoulders, black ringer collar and cuffs, a brake-red tab at the hem."],
    ["gx_rl_trackpant","a_pants","Twin-Stripe Track Pants",340,"Matte black track pants, twin signal-yellow stripes with white piping down the side, a yellow drawcord and yellow-piped pockets."],
    ["gx_rl_racegloves","a_acc","Knuckle-Guard Race Gloves",290,"Black leather race gloves, yellow hard knuckle guards, white perforated fingers, a wrist strap with a brake-red tab."],
    ["gx_rl_racebustier","a_top","Zip-Front Race Bustier",370,"Cropped black leather bustier, a silver zip down the front, yellow quilted side panels, white race stripes over the cups, bare midriff.",1]],
  ab:[
    ["gx_ab_lurebucket","a_hat","Lure Bucket Hat",650,"Black neoprene bucket hat, a bent stem tipped with a glowing cyan orb, cyan piping round the brim, a navy band buckled at the back."],
    ["gx_ab_divegoggles","a_acc","Wide-Lens Dive Goggles",650,"One wide blue lens in a glowing cyan rim, a navy rubber frame with chrome rivets at the side."],
    ["gx_ab_lurependant","a_acc","Angler Lure Pendant",650,"Black twisted cord, silver beads, a hooked silver mount holding a glowing cyan orb with a little fish tail."],
    ["gx_ab_glowshell","a_top","Glow-Seam Shell Jacket",950,"Black hooded shell jacket, bubble-quilted navy panels, cyan glow piping tracing the ribs, chrome toggles."],
    ["gx_ab_tentaclehood","a_top","Tentacle-Seam Hoodie",750,"Navy hoodie, a glowing cyan jellyfish trailing its tentacles down the chest and back, a black zip kangaroo pocket."],
    ["gx_ab_plungezip","a_top","Plunge-Zip Neoprene Top",950,"Cropped navy neoprene long-sleeve, a chunky silver zip pulled open to the sternum, glowing cyan seams.",1],
    ["gx_ab_divejoggers","a_pants","Wetsuit-Panel Joggers",720,"Black joggers with ribbed navy knee panels, a glowing cyan line down the outer leg, zipped ankles."],
    ["gx_ab_boardshort","a_pants","Neoprene Board Shorts",720,"Knee-length black neoprene shorts, ribbed navy side panels with zip pockets, glowing cyan seams, a laced fly with a chrome D-ring."],
    ["gx_ab_finsock","a_shoes","Fin-Heel Sock Sneakers",720,"Black sock sneakers with chrome toggles, a ribbed navy fin off each heel, a glowing cyan sole edge."],
    ["gx_ab_webgloves","a_acc","Webbed Dive Gloves",650,"Black neoprene gloves, navy fingers, a buckled wrist strap, glowing cyan lines at the wrist and over the hand."]],
  sl:[
    ["gx_sl_goggcap","a_hat","Goggle-Strap Cap",290,"Dune-sand canvas cap, brass-rimmed welding goggles strapped above the brim, a frayed rust patch on the side."],
    ["gx_sl_chainscarf","a_acc","Chain-Wrapped Scarf",290,"Frayed rust-orange scarf wound loosely at the neck, a gunmetal chain wrapped round it, a hanging steel nut."],
    ["gx_sl_patchtee","a_top","Patchwork Salvage Tee",370,"Heavyweight sand tee patched with rust and gunmetal squares, white stitches, a rust collar and hem band, a frayed edge."],
    ["gx_sl_platebomber","a_top","Riveted Plate Bomber",450,"Rust canvas bomber, riveted gunmetal shoulder plates, patchwork sleeves, cord lacing up both sides of the zip."],
    ["gx_sl_scraphood","a_top","Scrap-Patch Hoodie",370,"Gunmetal zip hoodie, riveted rust patches on the sleeves and back, rope drawcords, shredded cuffs and hem."],
    ["gx_sl_harnesstube","a_top","Buckle-Harness Tube Top",370,"Cropped frayed rust tube top under a buckled leather strap harness, a steel ring at the front, cord lacing at the back.",1],
    ["gx_sl_wrapcargo","a_pants","Strap-Wrapped Cargos",340,"Gunmetal cargo pants, sand cloth wraps bound with leather straps below the knee, a rust patch on one thigh."],
    ["gx_sl_patchshort","a_pants","Buckle-Hem Patch Shorts",340,"Sand cargo shorts patched in rust and gunmetal, a rope belt with a steel ring, strap buckles at the frayed hems."],
    ["gx_sl_treadboot","a_shoes","Tire-Tread Boots",350,"Chunky sand boots on tire-tread soles, rust laces, riveted gunmetal toe caps, a buckled strap and fleece collar."],
    ["gx_sl_forearm","a_acc","Strap-Wrapped Forearm Guards",290,"Rust leather straps wound round each forearm, riveted gunmetal plates on top, sand cloth wraps at the wrists."]],
  om:[
    ["gx_om_moonbeanie","a_hat","Crescent-Pin Beanie",650,"Black rib beanie, a tarnished-silver crescent pin on the cuff, a scatter of plum-stitched stars round the crown."],
    ["gx_om_crescentcat","a_acc","Crescent Cat-Eye Shades",650,"Black cat-eye sunglasses, plum-tinted lenses, a small silver crescent at each outer corner."],
    ["gx_om_moonchoker","a_acc","Moonstone Choker",650,"Black velvet choker, a silver crescent charm cradling a round amber stone, two star studs at the sides."],
    ["gx_om_cardhoodie","a_top","Moonstone Card Hoodie",750,"Oversized black hoodie, a silver-framed plum card on the chest with a crescent cradling a round amber stone, amber drawcords, a silver constellation on the back."],
    ["gx_om_cloakjacket","a_top","Constellation Cloak Jacket",950,"Deep-plum velvet zip jacket with a deep hood, silver star snaps at the pockets and cuffs, a silver constellation across the back."],
    ["gx_om_moonphase","a_top","Moon-Phase Long-Sleeve",750,"Black ribbed long-sleeve, silver moon phases across the chest and down the spine, stars down both sleeves, plum collar, cuffs and hem."],
    ["gx_om_lacecorset","a_top","Starlace Corset Top",950,"Off-shoulder black corset top, plum lacing up the front through silver star eyelets, a silver crescent at the neckline.",1],
    ["gx_om_starlegs","a_pants","Constellation Wide-Legs",720,"Black wide-leg trousers, a silver constellation down each leg front and back, a plum side panel from hip to hem."],
    ["gx_om_starcargo","a_pants","Star-Stud Plum Cargos",720,"Deep-plum cargo pants, silver star studs down each side seam, a silver chain looped from the belt."],
    ["gx_om_moonplatform","a_shoes","Three-Moon Platform Boots",720,"Black platform ankle boots, three silver crescent buckles up the front straps, plum lining at the collar."]],
  bt:[
    ["gx_bt_seamcap","a_hat","Ball-Seam Snapback",290,"Charcoal snapback, orange ball seams curving across the crown, a cream mesh back, a cobalt underbrim and strap."],
    ["gx_bt_ballchain","a_acc","Hoop-Charm Chain",290,"A chunky silver chain with cobalt beads, an orange ball dropping through a silver hoop and net at the chest."],
    ["gx_bt_shootersleeve","a_acc","One-Arm Shooter Sleeve",290,"A single charcoal sleeve, an orange net print, a cream honeycomb elbow pad, a cobalt wristband."],
    ["gx_bt_meshjersey","a_top","Chain-Link Mesh Jersey",370,"Sleeveless cream mesh jersey, orange side panels, charcoal and orange trim, a chain-link print fading up from the hem."],
    ["gx_bt_warmup","a_top","Snap Warm-Up Jacket",450,"Charcoal satin warm-up jacket, orange and cream stripes down the sleeves, a snap front, cobalt cuffs, ball seams across the back."],
    ["gx_bt_shoothood","a_top","Net-Sleeve Shooting Hoodie",370,"Cream heavyweight hoodie, orange net-print sleeves, a charcoal kangaroo pocket, cobalt drawcords."],
    ["gx_bt_tiejersey","a_top","Tie-Front Crop Jersey",370,"Cropped cream mesh jersey knotted at the front over a bare midriff, deep armholes, orange and charcoal trim.",1],
    ["gx_bt_courtshorts","a_pants","Baggy Court Shorts",340,"Baggy court-orange mesh shorts, twin cream stripes, net-print side panels, a charcoal waistband, split hems."],
    ["gx_bt_snapsweat","a_pants","Snap-Hem Court Sweats",340,"Charcoal sweatpants, an orange snap-button side stripe with cream piping, split hems, a cobalt drawcord."],
    ["gx_bt_courthi","a_shoes","Strap Court High-Tops",350,"Chunky charcoal high-tops, an orange ankle strap, orange ball seams on the side, a cream midsole, cobalt eyelets."]]};
(function(){try{V423BR.forEach(function(b){if(!BRANDS.some(function(x){return x.id===b.id}))BRANDS.push(Object.assign({start:V423DAY[b.id]},b));
    V423ROWS[b.id].forEach(function(r){if(SHOP.some(function(x){return x[0]===r[0]}))return;var o={gar:r[0].slice(3),b:b.id};if(r[5])o.fo=1;SHOP.push([r[0],r[1],r[2],r[3],1,r[4],o])})})}catch(e){}})();
function v423Held(id,ymd){var d=V423DAY[id];if(!d)return false;return !!V423OFF[id]||!ymd||String(ymd).slice(0,10)<d}
var v423Held0=zxHeld;zxHeld=function(id,ymd){return v423Held(id,ymd)||v423Held0.apply(this,arguments)};
try{V72C=null;V334FROM=null}catch(e){}
if(!(window.QB_WEB&&QB_WEB.noTest))window.__qbV423={day:V423DAY,off:V423OFF,rows:V423ROWS,brands:V423BR};
