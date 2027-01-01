/* QBLook: turns what the player picked into the layers the rig draws.
 * Shop items plug in through `choice.equipped`, keyed by rig slot, so they need
 * no code here: { hat: { art: "h_snap" } } draws <body>_h_snap_<view>.webp.
 */
(function (global) {
  "use strict";

  const views = (body, art) => ({ front: `${body}_${art}_front.webp`, back: `${body}_${art}_back.webp` });
  const frontOnly = (body, art) => ({ front: `${body}_${art}_front.webp` });
  // the Tattoo Parlor's piercings at the mouth: side lip ring, septum ring, and p6, p7, p8, p11, p12 (nose chain) (QA 14808670)
  const PRC_MOUTH = new Set(["p2", "p3", "p6", "p7", "p8", "p11", "p12"]);
  const ramp = ({ a, b, c }) => ({ mode: 1, a, b, c });
  const find = (list, id) => list.find((o) => o.id === id) || list[0];

  function build(data, choice) {
    const c = { ...data.defaults, ...choice }, b = c.body;
    const cloth = (id) => ramp(find(data.clothColors, id));
    const skin = { mode: 2, a: find(data.skin, c.skin).a };
    const layers = {
      body: views(b, "base"),
      // Tall footwear sits over the trouser cuff instead of under it.
      [find(data.shoes, c.shoe).over ? "shoesOver" : "shoes"]: { ...views(b, c.shoe), tint: cloth(c.shoeColor) },
      pants: { ...views(b, c.bottom), tint: cloth(c.bottomColor) },
      top: { ...views(b, c.top), tint: cloth(c.topColor) },
      // Blush shifts less than skin does, so it stays rosy on deep tones instead of muddy.
      blush: { ...frontOnly(b, "blush"), tint: { mode: 2, a: skin.a.map(Math.sqrt) } },
      face: frontOnly(b, "face"),
      faceClosed: frontOnly(b, "faceclosed"),
      iris: { ...frontOnly(b, "iris"), tint: ramp(find(data.eyeColors, c.eyeColor)) },
      hair: { ...views(b, c.hairStyle), tint: ramp(find(data.hairColors, c.hairColor)) },
    };
    // The lock of long hair that drapes over the near shoulder, drawn again after the arms (rig slot hairFront, group of the near
    // arm) so a sleeve never shows through it (QA's idle notch). Only styles that have the cut file get it; the same pixels are
    // still in the main hair, so without the file nothing is missing.
    const lockArt = `${b}_${c.hairStyle}front_front.webp`, G = global.QBDATA, QA = global.QBART;
    // Highlights (Cal 11-23: "allow for highlights in the hair as well"): choice.hairHi, a hair colour id, tints <b>_<style>hi_*, a layer of
    // streaks painted for each style (ROOMS), drawn over the hair (rig slot hairHi). A style without that layer shows no highlights.
    const hiArt = `${b}_${c.hairStyle}hi_front.webp`;
    if (c.hairHi && ((QA && QA[hiArt]) || (G && G.arthash && G.arthash[hiArt]))) layers.hairHi = { ...views(b, c.hairStyle + "hi"), tint: ramp(find(data.hairColors, c.hairHi)) };
    // Face marks (Cal 11-24: "face tattoos and scars" in the Stylist; ROOMS's layer): choice.markT (t1..t6) and choice.markS (s1..s4), one of
    // each at most, <b>_mark_<id>_front.webp on the face's own canvas, front view only, no tint. Rig slots markS and markT sit over the
    // skin and the blush and under the mouth, the brows and eyes and the hair. Without the file nothing is drawn.
    for (const [slot, id] of [["markS", c.markS], ["markT", c.markT]]) { const art = `${b}_mark_${id}_front.webp`; if (id && ((QA && QA[art]) || (G && G.arthash && G.arthash[art]))) layers[slot] = { front: art }; }
    // The Tattoo Parlor (Cal 12-01/02; slots LEAD 12-02, docs/specs/2026-12-02_SPEC_parlor_closet.md): choice.pierce (<b>_prc_<id>_front),
    // choice.ear (<b>_ear_<id>_front, _back when painted), choice.tatArm / choice.tatLeg (<b>_tat_<id>_front/_back on the mannequin, under
    // clothes). No file, nothing drawn.
    const hasArt = (n) => !!((QA && QA[n]) || (G && G.arthash && G.arthash[n]));
    const fb = (stem) => { const f = `${stem}_front.webp`, k = `${stem}_back.webp`; return hasArt(f) ? (hasArt(k) ? { front: f, back: k } : { front: f }) : null; };
    if (c.pierce && hasArt(`${b}_prc_${c.pierce}_front.webp`)) layers.pierce = { front: `${b}_prc_${c.pierce}_front.webp` };
    // QA 14808670 (cosmetics sweep, MED): lip, septum and mouth-corner piercings are painted for the closed default mouth, so on a face
    // whose mouth opens or moves (the card's smile, cry, angry, shock, love, wink; the stretch's yawn) they floated over the teeth. Those
    // faces draw pierce_open (app/src/29zz_v400.js): the same piece for a brow or nose stud, nothing for one of these.
    if (layers.pierce && !PRC_MOUTH.has(c.pierce)) layers.pierce_open = layers.pierce;
    // Cal 12-15 (option B, "I want it to follow the face"): each face that moves the mouth draws pierce_<face> (app/src/29zz_v400.js):
    // <b>_prc_<id>_<face>_front.webp, the piece moved to the same place on that face's lip (baked by rigtest/lead/prc416, p7's two rings
    // each with its own corner); a brow or nose piece, the septum ring (p3) and the nose chain (p12) stay where they are; without the
    // file (p6 on cry, where the open mouth leaves no lip above it; p6, p8 and p11 on the yawn, QA b325a819: under the nose / on the jaw and collar) nothing is drawn.
    if (layers.pierce) for (const f of ["smile", "cry", "angry", "shock", "love", "wink", "yawn"]) {
      const art = `${b}_prc_${c.pierce}_${f}_front.webp`;
      if (hasArt(art)) layers["pierce_" + f] = { front: art };
      // QA b325a819 (MED, rule 20): the septum ring and the nose chain hang into or across the open mouths (smile, cry, angry; QA 071da98b: shock, love, wink too): hidden there, kept on idle, troubled and yawn
      else if (!PRC_MOUTH.has(c.pierce) || ((c.pierce === "p3" || c.pierce === "p12") && !["smile", "cry", "angry", "shock", "love", "wink"].includes(f))) layers["pierce_" + f] = layers.pierce;
    }
    // Earrings sit over the hair; a style whose hair covers the ear (creator hairStyles earHidden) hides them (QA 12-02).
    if (c.ear && !((data.hairStyles && data.hairStyles[b] || []).find((h) => h.id === c.hairStyle) || {}).earHidden) { const L1 = fb(`${b}_ear_${c.ear}`); if (L1) layers.ear = L1; }
    for (const [slot, id] of [["tatArm", c.tatArm], ["tatLeg", c.tatLeg]]) { if (!id) continue; const L2 = fb(`${b}_tat_${id}`); if (L2) layers[slot] = L2; }
    if ((QA && QA[lockArt]) || (G && G.arthash && G.arthash[lockArt])) layers.hairFront = { front: lockArt, tint: layers.hair.tint };
    // Cal 11-25 (QA's accessory sweep): data/rig.json slotMap draws a few pieces in another slot than their items.json one
    // (headphones over the arms, wings behind the body, wide sunglasses under the hair).
    const SMAP = (global.QBDATA && global.QBDATA.rig && global.QBDATA.rig.slotMap) || {};
    const MOH = global.QBDATA && global.QBDATA.rig && global.QBDATA.rig.maskOverHair;
    const MOJ = global.QBDATA && global.QBDATA.rig && global.QBDATA.rig.maskOverJaw, jaw = MOJ && MOJ[b + "_" + c.hairStyle];
    for (let [slot, item] of Object.entries(c.equipped || {})) {
      if (item && SMAP[item.art] && typeof SMAP[item.art] === "string") slot = SMAP[item.art];
      const set = item.frontOnly ? frontOnly(b, item.art) : views(b, item.art);
      if (slot === "shoes") {
        delete layers.shoes;
        delete layers.shoesOver;
        layers[item.over ? "shoesOver" : "shoes"] = set;
      } else if (slot === "backAcc" && set.back) {
        // QA e17f9be2: from behind, wings belong on top of the back and the hair; their back view draws in the last slot
        layers.backAcc = { front: set.front };
        // ROOMS / QA 99c62534: a cape lies under long hair from behind, so it draws in backAccMid, just before the hair (rig.backUnderHair)
        const under = global.QBDATA && global.QBDATA.rig && global.QBDATA.rig.backUnderHair;
        layers[under && (under.arts || []).includes(item.art) ? "backAccMid" : "backAccTop"] = { back: set.back };
      } else if (slot === "mask" && set.back && MOH && MOH.arts.includes(item.art) && !(MOH.notHair || []).includes(b + "_" + c.hairStyle)) {
        // QA clothes batch 3 / ROOMS 12-29: a tied band goes round the outside of the hair, so from behind it draws over it (slot maskBack); the front stays under the fringe
        layers.mask = { front: set.front };
        layers.maskBack = { back: set.back };
      } else {
        layers[slot] = set;
      }
      // ROOMS 12-29 (QA, LEAD): a hair style can have its own line on a hat (items.json clip.f_h3, so her ponytail leaves the hat whole); the rest use the body's
      if (slot === "hat" && item.clip && item.clip[b]) { const cl = item.clip[b + "_" + c.hairStyle] || item.clip[b]; layers.hair.clip = cl; if (layers.hairFront) layers.hairFront.clip = cl; if (layers.hairHi) layers.hairHi.clip = cl; }
      if (item.lift && item.lift[b]) layers[slot].lift = item.lift[b];
      // ROOMS 12-31 (QA 34, LEAD): his h7's nape hair hangs behind the neck, so below the jaw a face mask draws over it (slot maskOver,
      // data/rig.json maskOverJaw, the mask's front hidden above that height); the fringe and the cheek locks stay over the mask. Other styles: no change.
      if (slot === "mask" && jaw && layers.mask && layers.mask.front) layers.maskOver = { front: layers.mask.front, lift: layers.mask.lift, clip: { front: new Array(64).fill(jaw) } };
      // A long skirt moves as one piece (rig.js bindLayer). The flag lives in data/items.json; read it there too, so every
      // place that equips an item gets it without copying one more field.
      const meta = (typeof window !== "undefined" && window.QBDATA && window.QBDATA.items && window.QBDATA.items[item.art]) || {};
      if ((item.skirt || meta.skirt) && layers[slot]) layers[slot].skirt = true;
      // A sheer piece (lace the skin shows through, ROOMS v_laceshirt): rig.js binds its see-through cells as solid cloth.
      if ((item.sheer || meta.sheer) && layers[slot]) layers[slot].sheer = true;
      // Overalls and suspenders are worn over the shirt (QA, a199020): an "overTop" bottom draws in the pantsOver slot, which
      // data/rig.json puts after the top, so its bib and straps show. The top's near sleeve still draws over it (a later group).
      if (slot === "pants" && (item.overTop || meta.overTop) && layers.pants) {
        layers.pantsOver = layers.pants;
        delete layers.pants;
      }
    }
    // A helmet that covers the whole face (SAYMØRE's Halo Mask, data/rig.json faceCover) hides glasses and face pieces, which
    // would otherwise draw on top of it; pieces in keepAsleep stay on in the sleeping pose (Cal: the SAYMØRE figure stays masked).
    const R = (global.QBDATA && global.QBDATA.rig) || {}, hatArt = c.equipped && c.equipped.hat && c.equipped.hat.art;
    if (hatArt && (R.faceCover || []).indexOf(hatArt) >= 0) { delete layers.glasses; delete layers.glassesUnder; delete layers.mask; delete layers.maskBack; delete layers.maskOver; }
    if (hatArt && layers.hat && (R.keepAsleep || []).indexOf(hatArt) >= 0) layers.hat.keepAsleep = true;
    // A revealing top (items.json "bare", ROOMS dff4465; Cal 11-18: "lingerie, a sexy crop top ... seductive and revealing") is worn
    // over the bare base: her base has a painted grey tank that would show under it; <b>_base_bare_* paints that tank as skin (shorts
    // kept; the top always covers the chest, QA's coverage gate). The yawn picture follows by name (<b>_base_bare_yawn). His base is
    // already bare and has no such file, so nothing changes for him; a missing file keeps today's base.
    // Heels (items.json "heel", ROOMS 1d16b66; Cal 11-18: "the character needs to look like they are wearing heels with a tippy toe
    // stance"): her base with the feet pointed down from the ankle (<b>_base_heel_*). ROOMS painted those feet reaching today's floor
    // line, so no lift is needed (measured: the heel tip ends where flat soles do; rigtest/lead/heels.js). A shoe whose tiptoe feet end
    // higher can set "heelLift" (canvas px): standing poses then lift the whole figure by it (rig.js render, look.lift). With a bare top
    // too, the base that has both; when a file is missing: bare first (the tank must never show), then heel, then today's base.
    const meta = (slot) => { const a = c.equipped && c.equipped[slot] && c.equipped[slot].art; return (a && G && G.items && G.items[a]) || {}; };
    const has = (art) => { const f = `${b}_${art}_front.webp`; return !!((QA && QA[f]) || (G && G.arthash && G.arthash[f])); };
    const bare = !!meta("top").bare, heel = !!meta("shoes").heel, heelLift = +meta("shoes").heelLift || 0;
    const pick = [bare && heel && "base_bare_heel", bare && "base_bare", heel && "base_heel"].filter((a) => a && has(a))[0];
    if (pick) layers.body = views(b, pick);
    // Bare arms as their own layer (ROOMS d8444f5; Cal "Yes, repaint", QA's bare-arm tear): <b>_basearms_* holds only the arms, from a
    // rounded shoulder cap to the fingertips, and <b>_basetorso[_bare|_heel|_bare_heel]_* the same base without them. The arms then
    // ride the arm bones alone (rig slot skinArms, drawn over the torso), so with the arms raised no torso skin is pulled up with
    // them. The full base still teaches the rig where each limb is (rig.js bodyParts) and keeps its painted pictures (the yawn): in a
    // painted pose the body draws its full picture and the arms layer steps aside (paintBase, painted: "hide"). Under a sleeved top
    // the rig swaps back to the full base (body.full; rig.js armsCover). Missing files keep today's single base.
    const baseName = pick || "base", torsoName = baseName.replace(/^base/, "basetorso");
    if (has("basearms") && has(torsoName)) {
      layers.body = { ...views(b, torsoName), paintBase: `${b}_${baseName}_front.webp`, full: views(b, baseName) };
      layers.skinArms = { ...views(b, "basearms"), painted: "hide" };
    }
    // The Stylist's eye shapes and mouths (Cal 11-18: "new hairstyles, eye shapes, mouth"; the layer format agreed with ROOMS):
    // choice.eyeShape (default e0) and choice.mouth (default m0) draw <b>_eyes_<id> (brows and eyes), <b>_eyes_<id>c (eyes closed, for
    // blinks, sleep and laughs), <b>_iris_<id> (the tinted eye colour mask) and <b>_mouth_<id> (mouth and the nose dot; rig slot
    // "mouth", under the face). Only when all of them exist; otherwise today's single painted face (which has the mouth in it).
    const eid = c.eyeShape || "e0", mid = c.mouth || "m0";
    if (has(`eyes_${eid}`) && has(`eyes_${eid}c`) && has(`mouth_${mid}`)) {
      layers.face = frontOnly(b, `eyes_${eid}`);
      layers.faceClosed = frontOnly(b, `eyes_${eid}c`);
      layers.iris = { ...frontOnly(b, has(`iris_${eid}`) ? `iris_${eid}` : "iris"), tint: layers.iris.tint };
      layers.mouth = frontOnly(b, `mouth_${mid}`);
    }
    // The stretch's yawn (Cal 11-25: "I want them to open their mouth and reach high up to stretch and yawn"): <b>_faceyawn, eyes
    // shut and the mouth open, painted like faceclosed (ROOMS). Until it exists, and with the Stylist's own eyes and mouth, the yawn
    // keeps the closed-eyes face (data/poses.json stretch swaps face for faceYawn).
    layers.faceYawn = has("faceyawn") && !layers.mouth ? frontOnly(b, "faceyawn") : layers.faceClosed;
    // The card's faces (Cal 11-30, docs/specs/2026-11-30_SPEC_faces_poses.md): <b>_fx_<id> is a whole face (brows, eyes, mouth), and
    // <b>_fx_<id>_iris, where the face's eye opening differs from the default, its own tintable eye colour (QA's review). A card face
    // swaps them in for face and iris (app/src/29zz_v247.js); a face without its own iris keeps the default one or none.
    // Makeup (Cal 11-30, f body; ROOMS's cells): choice.makeup draws <b>_mk_<id>_<cell> in rig slot makeup, over the iris so lashes
    // and liner sit on the eye line. "open" by default; a pose or a card face picks shut, arc, narrow or wink (app/src/29zz_v249.js).
    if (c.makeup) for (const cell of ["open", "shut", "arc", "narrow", "wink"]) {
      if (!has(`mk_${c.makeup}_${cell}`)) continue;
      layers[cell === "open" ? "makeup" : `makeup_${cell}`] = frontOnly(b, `mk_${c.makeup}_${cell}`);
    }
    for (const id of ["smile", "troubled", "cry", "angry", "shock", "blank", "love", "wink", "fierce"]) {
      if (!has(`fx_${id}`)) continue;
      layers[`fx_${id}`] = frontOnly(b, `fx_${id}`);
      if (has(`fx_${id}_iris`)) layers[`fx_${id}_iris`] = { ...frontOnly(b, `fx_${id}_iris`), tint: layers.iris.tint };
    }
    // Sleeves up (Cal 12-31: "a long sleeve with a bracelet or glove looks weird", and the tattoos "we can't really see"): with a piece on
    // the forearm or an arm tattoo, a long-sleeved top is drawn from <b>_<top>_up_*, the same top with its sleeves pushed up to the elbow
    // (baked by rigtest/lead/sleevesup.js). data/rig.json sleevesUp.keep: bands above the elbow, which are worn on the sleeve. A top
    // without that picture (short sleeves, a friend's own clothes) is drawn as before.
    const eq = c.equipped || {}, topArt = (eq.top && eq.top.art) || c.top, armArt = eq.arms && eq.arms.art;
    if (layers.top && (layers.tatArm || (armArt && !((R.sleevesUp || {}).keep || []).includes(armArt))) && has(`${topArt}_up`)) layers.top = { ...layers.top, ...views(b, `${topArt}_up`) };
    const lift = pick && /_heel$/.test(pick) ? heelLift : 0;
    // Slim legs tuck into tall footwear; wide legs stack over it, or they stick out around it.
    if (c.equipped && c.equipped.pants && c.equipped.pants.wide && layers.shoesOver) {
      layers.shoes = layers.shoesOver;
      delete layers.shoesOver;
    }
    // Tights, fishnets and stirrup leggings reach the foot, so the shoe goes over them (rig.json legwear; QA clothes batch 2, 12-29).
    const pantsArt = c.equipped && c.equipped.pants && c.equipped.pants.art;
    if (pantsArt && layers.shoes && ((R.legwear || {}).arts || []).includes(pantsArt)) {
      layers.shoesOver = layers.shoes;
      delete layers.shoes;
    }
    return lift ? { body: b, skin, layers, lift } : { body: b, skin, layers };
  }

  global.QBLook = { build };
})(window);
