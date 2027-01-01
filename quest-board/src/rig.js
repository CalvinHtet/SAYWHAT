/* QBRig: paper-doll character renderer.
 *
 * Every visual is data. A look is a list of registered layers (body, clothes,
 * hair...) painted in one shared rest pose, and a pose is a set of bone
 * rotations. This file never names an item, so adding a cosmetic or a pose
 * means adding data only.
 *
 *   const rig = await QBRig.create({ rig, bodies, poses, assetUrl });
 *   const canvas = await rig.render({ body, layers, skin }, poseName);
 */
(function (global) {
  "use strict";

  const CLIP_COLUMNS = 64; // must match COLUMNS in tools/items.py
  const NO_CLIP = new Float32Array(CLIP_COLUMNS);

  const VS = `#version 300 es
  in vec2 aPos; in vec2 aUV; uniform vec2 uView; out vec2 vUV;
  void main(){ vUV=aUV; gl_Position=vec4(aPos.x*uView.x*2.-1., 1.-aPos.y*uView.y*2., 0., 1.); }`;

  // Tint modes act on one isolated layer, so they can never bleed into a neighbour.
  // 1 = ramp: map brightness onto shadow/mid/light (hair and other neutral art).
  // 2 = skin: scale warm pixels towards a tone and leave neutral greys alone.
  const FS = `#version 300 es
  precision mediump float;
  in vec2 vUV; uniform sampler2D uTex; uniform int uMode; uniform vec3 uA,uB,uC; uniform float uClip[${CLIP_COLUMNS}];
  uniform sampler2D uPart; uniform float uOnly; out vec4 o;
  void main(){
    // Sample before any early exit: past one, the GPU can pick the wrong mipmap level.
    vec4 t=texture(uTex,vUV);
    vec2 part=texture(uPart,vUV).rg*255.;
    // Nothing to draw: discard (LEAD 11-28), not a clear pixel, so the stencil (armsUnder's "inside", below) is marked only where
    // a slot really draws; with premultiplied blending the picture is the same.
    // uOnly keeps just one limb's pixels, for cells of the mesh shared by two limbs.
    if(uOnly>=0.&&abs(part.r-uOnly)>.5&&abs(part.g-uOnly)>.5){discard;}
    // uClip hides art above a line that follows the hat, one height per column.
    float cx=clamp(vUV.x,0.,1.)*float(${CLIP_COLUMNS}-1); int ci=int(cx);
    // Cal 11-26 ("no weird gaps ... natural"): the hair fades out over a short band above the line instead of ending in a hard edge.
    float cl=mix(uClip[ci],uClip[min(ci+1,${CLIP_COLUMNS}-1)],fract(cx)),fe=cl>0.?smoothstep(cl-.018,cl,vUV.y):1.;
    if(fe<=0.){discard;}
    // LEAD 12-31: the mesh reaches a little past the picture, and there the picture's last row was repeated: a smear of grey lines under
    // shoes drawn down to the edge of their sheet (her starter sneakers, creepers, platforms). Outside the picture there is nothing to draw.
    if(vUV.x<0.||vUV.x>1.||vUV.y<0.||vUV.y>1.){discard;}
    if(t.a<.004){discard;}
    vec3 c=t.rgb/t.a;
    float l=dot(c,vec3(.299,.587,.114));
    if(uMode==1){
      vec3 r=l<.5?mix(uA,uB,smoothstep(.14,.5,l)):mix(uB,uC,smoothstep(.5,.9,l));
      c=mix(c,r,smoothstep(.05,.16,l));
    }else if(uMode==2){
      float k=smoothstep(.05,.14,max(c.r,max(c.g,c.b))-min(c.r,min(c.g,c.b)));
      c=mix(c,c*uA,k);
    }
    o=vec4(c*t.a,t.a)*fe;
  }`;

  const smooth = (x) => { x = Math.max(0, Math.min(1, x)); return x * x * (3 - 2 * x); };

  // 2x3 affine matrices as [a,b,c,d,e,f]: x'=a*x+c*y+e, y'=b*x+d*y+f
  const mul = (m, n) => [
    m[0] * n[0] + m[2] * n[1], m[1] * n[0] + m[3] * n[1],
    m[0] * n[2] + m[2] * n[3], m[1] * n[2] + m[3] * n[3],
    m[0] * n[4] + m[2] * n[5] + m[4], m[1] * n[4] + m[3] * n[5] + m[5],
  ];
  const translate = (x, y) => [1, 0, 0, 1, x, y];
  const rotate = (deg) => { const r = deg * Math.PI / 180, c = Math.cos(r), s = Math.sin(r); return [c, s, -s, c, 0, 0]; };
  const scale = (x, y) => [x, 0, 0, y, 0, 0];

  function segDist(px, py, a, b) {
    const vx = b[0] - a[0], vy = b[1] - a[1], len = vx * vx + vy * vy;
    const t = len ? Math.max(0, Math.min(1, ((px - a[0]) * vx + (py - a[1]) * vy) / len)) : 0;
    return Math.hypot(px - a[0] - vx * t, py - a[1] - vy * t);
  }

  /* Give the page a turn, so long work never holds up the animation. */
  const turn = new MessageChannel(), waiting = [];
  turn.port1.onmessage = () => { const go = waiting.shift(); if (go) go(); };
  const pause = () => new Promise((ok) => { waiting.push(ok); turn.port2.postMessage(0); });

  // Work that doesn't depend on a canvas is shared, so a second rig never repeats it.
  const sharedImages = new Map(), sharedBindings = new Map(), sharedBodyParts = new Map();
  // Tops found to have no sleeves (render, below): rig.sleeveSeam has nothing to split on them, and split anyway a strap rode up with the arm.
  const noSleeve = new Set();
  const sheerPaths = new Set();/* art paths of sheer pieces (items.json "sheer"): bound as solid cloth, see bindLayer */

  /* Walk outward from a bone through opaque cells only. */
  let heapD = new Float32Array(1 << 16), heapI = new Int32Array(1 << 16);
  function geodesicField(alpha, cols, rows, step, shape) {
    const field = new Float32Array(cols * rows).fill(Infinity);
    if (heapD.length < cols * rows * 9) { heapD = new Float32Array(cols * rows * 9); heapI = new Int32Array(cols * rows * 9); }
    let size = 0;
    const push = (d, i) => {
      if (d >= field[i]) return;
      field[i] = d;
      let n = size++;
      while (n > 0) {
        const up = (n - 1) >> 1;
        if (heapD[up] <= d) break;
        heapD[n] = heapD[up]; heapI[n] = heapI[up];
        n = up;
      }
      heapD[n] = d; heapI[n] = i;
    };
    const len = Math.hypot(shape.b[0] - shape.a[0], shape.b[1] - shape.a[1]);
    const samples = Math.max(1, Math.ceil(len / (step / 2)));
    for (let t = 0; t <= samples; t++) {
      const x = shape.a[0] + (shape.b[0] - shape.a[0]) * t / samples;
      const y = shape.a[1] + (shape.b[1] - shape.a[1]) * t / samples;
      const gx = Math.floor(x / step), gy = Math.floor(y / step);
      if (gx < 0 || gy < 0 || gx >= cols || gy >= rows) continue;
      const i = gy * cols + gx;
      if (alpha[i * 4 + 3] > 40) push(0, i);
    }
    const diagonal = step * 1.414;
    while (size) {
      const d = heapD[0], i = heapI[0];
      size--;
      if (size) {
        const lastD = heapD[size], lastI = heapI[size];
        for (let n = 0;;) {
          let c = 2 * n + 1;
          if (c >= size) { heapD[n] = lastD; heapI[n] = lastI; break; }
          if (c + 1 < size && heapD[c + 1] < heapD[c]) c++;
          if (heapD[c] >= lastD) { heapD[n] = lastD; heapI[n] = lastI; break; }
          heapD[n] = heapD[c]; heapI[n] = heapI[c];
          n = c;
        }
      }
      if (d > field[i]) continue;
      const gx = i % cols, gy = (i - gx) / cols;
      for (let oy = -1; oy <= 1; oy++) for (let ox = -1; ox <= 1; ox++) {
        if (!ox && !oy) continue;
        const nx = gx + ox, ny = gy + oy;
        if (nx < 0 || ny < 0 || nx >= cols || ny >= rows) continue;
        const n = ny * cols + nx;
        if (alpha[n * 4 + 3] > 40) push(d + (ox && oy ? diagonal : step), n);
      }
    }
    return field;
  }

  /* The field at each mesh corner, taken as the lowest nearby: a soft edge cell inherits
     from the solid art just inside it. */
  function nearField(field, cols, rows) {
    const across = new Float32Array(rows * (cols + 1));
    for (let y = 0; y < rows; y++) for (let x = 0; x <= cols; x++) {
      let m = Infinity;
      for (let g = Math.max(0, x - 3), e = Math.min(cols - 1, x + 2); g <= e; g++) if (field[y * cols + g] < m) m = field[y * cols + g];
      across[y * (cols + 1) + x] = m;
    }
    const near = new Float32Array((rows + 1) * (cols + 1));
    for (let y = 0; y <= rows; y++) for (let x = 0; x <= cols; x++) {
      let m = Infinity;
      for (let g = Math.max(0, y - 3), e = Math.min(rows - 1, y + 2); g <= e; g++) if (across[g * (cols + 1) + x] < m) m = across[g * (cols + 1) + x];
      near[y * (cols + 1) + x] = m;
    }
    return near;
  }

  class Rig {
    constructor(cfg, gl) {
      this.cfg = cfg;
      this.gl = gl;
      this.images = new Map();
      this.meshes = new Map();
      this.texs = new Map();
      this.frames = new Map();
      this.boneIds = Object.keys(cfg.rig.bones);
      // A limb is a chain of bones hanging off the trunk. limbBones lists what art on a limb
      // may follow: the limb itself and whatever it joins, but never another limb.
      const trunk = new Set(cfg.rig.trunk), bonesOf = cfg.rig.bones;
      this.limbOf = {};
      this.limbBones = {};
      for (const id of this.boneIds) {
        let top = id;
        while (!trunk.has(top) && !trunk.has(bonesOf[top].parent)) top = bonesOf[top].parent;
        this.limbOf[id] = trunk.has(top) ? 1 : 2 + this.boneIds.indexOf(top);
      }
      for (const id of this.boneIds) {
        const limb = this.limbOf[id], parent = bonesOf[id].parent;
        (this.limbBones[limb] = this.limbBones[limb] || new Set()).add(id);
        if (parent) {
          this.limbBones[limb].add(parent);
          (this.limbBones[this.limbOf[parent]] = this.limbBones[this.limbOf[parent]] || new Set()).add(id);
        }
      }
      this.prog = this.program();
      this.vbo = gl.createBuffer();
    }

    program() {
      const gl = this.gl, p = gl.createProgram();
      for (const [type, src] of [[gl.VERTEX_SHADER, VS], [gl.FRAGMENT_SHADER, FS]]) {
        const s = gl.createShader(type);
        gl.shaderSource(s, src);
        gl.compileShader(s);
        if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(s));
        gl.attachShader(p, s);
      }
      gl.linkProgram(p);
      gl.useProgram(p);
      this.u = {};
      for (const n of ["uView", "uTex", "uMode", "uA", "uB", "uC", "uClip", "uPart", "uOnly"]) this.u[n] = gl.getUniformLocation(p, n);
      this.a = { pos: gl.getAttribLocation(p, "aPos"), uv: gl.getAttribLocation(p, "aUV") };
      gl.enable(gl.BLEND);
      gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
      return p;
    }

    /* rig.sleeveSeam: is this top split along its own seam on this body? Every top on the listed bodies but the ones in skip. */
    seamTop(path, bodyId) {
      const c = this.cfg.rig.sleeveSeam, file = String(path).split("/").pop();
      return !!(c && (c.bodies || []).includes(bodyId) && !noSleeve.has(path) && !(c.skip || []).some((a) => file.startsWith(a + "_")));
    }

    /* The bare arm's cells (and the bare torso's shoulder caps, which ride the arms too) that lie under a top's sleeve at rest. Both follow the same arm, so the sleeve hides them in every
       pose; drawn, they only peeked out along its seam and folds. Kept per top on the arm mesh. */
    underSleeve(arms, top, topPath, jn, torso) {
      const kept = arms.under || (arms.under = new Map());
      if (kept.has(topPath)) return kept.get(topPath);
      const hid = new Set(), P = top.parts, [W, H] = this.cfg.rig.canvas;
      /* A sleeve that ends on the arm (a tee's hem, a cuff pushed up: look.js, art <b>_<top>_up_*): below its edge the arm is bare and is
         drawn. Cells hidden there, half under the cuff or lying against the trunk's cloth, left stair-step gaps (LEAD 12-31), on the far
         arm most of all, which the front view draws in front of the trunk. The edge is read from the sleeve's own cloth, in strips along
         the arm; beside the sleeve the nearest strip counts. Above the edge everything hides as before. */
      const hems = {}, hem = (z) => {
        if (z in hems) return hems[z];
        const e = jn["elbow" + z], w = jn["wrist" + z], id = this.limbOf["fa" + z];
        if (!e || !w) return (hems[z] = null);
        const L = Math.hypot(w[0] - e[0], w[1] - e[1]), ux = (w[0] - e[0]) / L, uy = (w[1] - e[1]) / L, edge = new Map();
        for (let y = 0; y < P.h; y++) for (let x = 0; x < P.w; x++) {
          const i = y * P.w + x;
          if (!P.solid[i] || P.label[i] !== id) continue;
          const dx = x * 6 - e[0], dy = y * 6 - e[1], d = dx * ux + dy * uy, k = Math.round((dy * ux - dx * uy) / 6);
          if (Math.abs(k) <= 24 && !(edge.get(k) >= d)) edge.set(k, d);
        }
        const ks = [...edge.keys()], lo = Math.min(...ks), hi = Math.max(...ks);
        const at = (k) => { let d = -Infinity; for (let r = 2; d === -Infinity; r++) for (let j = k - r; j <= k + r; j++) if (edge.has(j)) d = Math.max(d, edge.get(j)); return d; };
        return (hems[z] = ks.length ? { e, ux, uy, lo, hi, at } : null);
      };
      const belowHem = (t) => {
        const v0 = t.find((v) => /^(ua|fa)/.test(v.b0)), m = v0 && hem(v0.b0.slice(-1));
        if (!m) return false;
        const P0 = t.map((v) => [v.u * W - m.e[0], v.v * H - m.e[1]]), D = P0.map(([x, y]) => x * m.ux + y * m.uy), S0 = P0.map(([x, y]) => (y * m.ux - x * m.uy) / 6);
        const k = Math.round(S0.reduce((q, v) => q + v, 0) / t.length), c = Math.max(m.lo, Math.min(m.hi, k));
        return (k === c ? Math.max(...D) : D.reduce((q, v) => q + v, 0) / t.length) > m.at(c);
      };
      /* An open collar: see-through points with the trunk's own cloth on both sides in the row. A chest cell that shows there is drawn;
         hidden for being half under the lapel, it left a slit of background beside it (QA 12-31: v_robe, kp_blazer, o_vest, v_blazer). */
      let gapAt = null;
      const inCollar = (x0, x1, y0, y1) => {
        if (!gapAt) {
          gapAt = new Uint8Array(P.w * P.h);
          for (let y = 0; y < P.h; y++) for (const back of [0, 1]) for (let k = 0, l = 0; k < P.w; k++) {
            const i = y * P.w + (back ? P.w - 1 - k : k);
            if (P.solid[i]) l = P.label[i]; else if (l === 1) gapAt[i] |= 1 << back;
          }
        }
        for (let y = Math.max(0, y0); y <= Math.min(P.h - 1, y1); y++) for (let x = Math.max(0, x0); x <= Math.min(P.w - 1, x1); x++) if (gapAt[y * P.w + x] === 3) return true;
        return false;
      };
      const covered = (t) => {
        const upper = t.every((v) => !v.b0.startsWith("fa")), hand = t.some((v) => v.b0.startsWith("hn") || (v.b1.startsWith("hn") && v.w > 0.1));
        // The bare trunk's cells that bend with an arm even a little (its sides and armpits): pulled out by a raised arm, they showed as
        // shreds of tank or skin beside the top.
        const side = torso && t.some((v) => /^(ua|fa)/.test(v.b0) || (/^(ua|fa)/.test(v.b1) && v.w > 0));
        if (!side && (hand || !t.some((v) => /^(ua|fa)/.test(v.b0)))) return false;
        const xs = t.map((v) => v.u * W / 6), ys = t.map((v) => v.v * H / 6);
        const x0 = Math.floor(Math.min(...xs)), x1 = Math.ceil(Math.max(...xs)) - 1, y0 = Math.floor(Math.min(...ys)), y1 = Math.ceil(Math.max(...ys)) - 1;
        let all = 0, on = 0, sleeve = 0;
        for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) {
          if (x < 0 || y < 0 || x >= P.w || y >= P.h) continue;
          all++;
          if (!P.solid[y * P.w + x]) continue;
          on++;
          if (P.label[y * P.w + x] !== 1) sleeve++;
        }
        if (!side && belowHem(t)) return false;
        // The forearm hides only under its own sleeve, so a hand or wrist resting over a coat's hem keeps showing. The upper arm hides
        // under any cloth when the sleeve is long; under a short one only the shoulder does: the tee's trunk also covers the inner
        // side of the resting arm, and hiding that bit a piece out of the raised arm (QA 12-29).
        if (side) return all > 0 && on >= all * 0.5 && (on === all || !inCollar(x0, x1, y0, y1));
        if (!upper) {
          if (all > 0 && sleeve >= all * 0.75) return true;
          // inside a long sleeve the inner elbow also lies against the trunk's cloth: hidden down to where the sleeve ends
          const z = t[0].b0.slice(-1), e = jn["elbow" + z], w = jn["wrist" + z];
          if (!(reach[z] > 0) || !e || !w) return false;
          const L = (w[0] - e[0]) ** 2 + (w[1] - e[1]) ** 2, far = Math.max(...t.map((v) => ((v.u * W - e[0]) * (w[0] - e[0]) + (v.v * H - e[1]) * (w[1] - e[1])) / L));
          return all > 0 && on >= all * 0.5 && far <= reach[z];
        }
        const cap = t.every((v) => Math.min(...["shoulderN", "shoulderF"].filter((j) => jn[j]).map((j) => Math.hypot(v.u * W - jn[j][0], v.v * H - jn[j][1]))) < 110);
        return all > 0 && (long || cap) && on >= all * 0.5;
      };
      // How far down each forearm its own sleeve reaches (0 the elbow, 1 the wrist); a sleeve past the elbow is a long one.
      const reach = { N: 0, F: 0 };
      if (P) for (const z of ["N", "F"]) {
        const e = jn["elbow" + z], w = jn["wrist" + z];
        if (!e || !w) continue;
        for (let k = 0.05; k <= 1.001; k += 0.05) {
          const l = P.label[Math.round((e[1] + (w[1] - e[1]) * k) / 6) * P.w + Math.round((e[0] + (w[0] - e[0]) * k) / 6)];
          if (l && l !== 1) reach[z] = k;
        }
      }
      const long = Math.max(reach.N, reach.F) > 0.2;
      if (P) for (const tris of [...arms.groups, ...arms.seams.flat().map((z) => z[1])]) for (const t of tris) if (covered(t)) hid.add(t);
      kept.set(topPath, hid);
      return hid;
    }

    /* How much of the bare arms (look.js skinArms) a top covers at rest, 0..1, from both pictures' alpha at a small size; cached
       per pair. A sleeved top bends its sleeves with weights the rigid arms layer does not share, so under one the skin would peek
       out along the sleeve's edge and through its folds (LEAD's hoodie check); there the single full base is used instead. */
    async armsCover(topPath, armsPath) {
      const key = "cover|" + topPath + "|" + armsPath;
      if (sharedImages.has(key)) return sharedImages.get(key);
      const made = Promise.all([this.image(topPath), this.image(armsPath)]).then(([t, a]) => {
        const w = 96, h = Math.round((96 * a.height) / a.width), c = document.createElement("canvas");
        c.width = w; c.height = h;
        const g = c.getContext("2d", { willReadFrequently: true });
        const alpha = (im) => { g.clearRect(0, 0, w, h); g.drawImage(im, 0, 0, w, h); const d = g.getImageData(0, 0, w, h).data, o = new Uint8Array(w * h); for (let i = 0; i < w * h; i++) o[i] = d[i * 4 + 3]; return o; };
        const A = alpha(a), T = alpha(t);
        let arm = 0, hid = 0;
        for (let i = 0; i < w * h; i++) if (A[i] > 128) { arm++; if (T[i] > 128) hid++; }
        return arm ? hid / arm : 0;
      }, () => 0);
      sharedImages.set(key, made);
      return made;
    }

    image(path) {
      const url = this.cfg.assetUrl(path);
      if (sharedImages.has(url)) return sharedImages.get(url);
      const load = new Promise((ok, no) => {
        const im = new Image();
        im.crossOrigin = "anonymous";
        im.onload = () => im.decode().then(() => ok(im), () => ok(im));
        im.onerror = () => no(new Error("missing art: " + path));
        im.src = url;
      });
      sharedImages.set(url, load);
      return load;
    }

    /* Capsule for a bone: optional "core" joints mark where the mass sits. */
    boneShape(bodyView, id) {
      const b = this.cfg.rig.bones[id], j = bodyView.joints;
      const ab = b.core || b.seg;
      return { a: j[ab[0]], b: j[ab[1]], r: (bodyView.radius && bodyView.radius[id]) ?? b.radius };
    }

    /* A layer picture's texture, made once per picture (QA acb63d0a: every binding of a picture, front or back, arms up, skirt, coarse,
       used to upload its own copy: 164 uploads of 21 pictures on the Crawls Lounge's first open, ~3 s of main thread at CPU x4). The
       texture depends only on the picture, so they share one, kept by path (app 29zz_v319.js reloads pictures it let go, and deletes a
       texture only when no binding still uses it). */
    texture(path, im) {
      if (this.texs.has(path)) return this.texs.get(path);
      const gl = this.gl, tex = gl.createTexture();
      gl.activeTexture(gl.TEXTURE0);
      gl.bindTexture(gl.TEXTURE_2D, tex);
        gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, true);
        gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, im);
        gl.generateMipmap(gl.TEXTURE_2D);
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR);
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
      this.texs.set(path, tex);
      return tex;
    }

    /* One layer ready to draw: its binding plus this rig's textures. */
    mesh(path, bodyId, view, slot, armsUp, skirt, coarse) {
      // Poses with the arms overhead use their own binding of the clothes (see rig.armpit); every other pose the usual one.
      armsUp = !!(armsUp && this.cfg.rig.armpit && this.cfg.rig.armpit.slots[slot.id]);
      // A pose marked `coarse` (poses.json: standing and walking, arms straight) binds rig.fineSlots on the usual grid (see bindLayer).
      // Only where that changes the binding, so the other slots keep one copy.
      const R = this.cfg.rig;
      coarse = !!(coarse && R.meshStepFine && (R.fineSlots || []).includes(slot.id) && !(armsUp && (R.fineUp || []).includes(slot.id)));
      // A skirt (item flag `skirt`) is one piece of cloth, not two trouser legs: see bindLayer.
      skirt = !!(skirt && slot.bones !== "*" && slot.bones.includes("thN") && slot.bones.includes("thF"));
      const key = [path, bodyId, view, armsUp ? "up" : "", skirt ? "skirt" : "", coarse ? "coarse" : ""].join("|");
      if (this.meshes.has(key)) return this.meshes.get(key);
      const made = (async () => {
        const im = await this.image(path);
        const bound = await this.bind(im, path, bodyId, view, slot, armsUp, skirt, coarse);
        const gl = this.gl, tex = this.texture(path, im);
        let partTex = null;
        const parts = bound.parts;
        if (parts) {
          partTex = gl.createTexture();
          gl.activeTexture(gl.TEXTURE1);
          gl.bindTexture(gl.TEXTURE_2D, partTex);
          gl.pixelStorei(gl.UNPACK_ALIGNMENT, 1);
          gl.texImage2D(gl.TEXTURE_2D, 0, gl.RG8, parts.pw, parts.ph, 0, gl.RG, gl.UNSIGNED_BYTE, parts.pixels);
          for (const n of [gl.TEXTURE_MIN_FILTER, gl.TEXTURE_MAG_FILTER]) gl.texParameteri(gl.TEXTURE_2D, n, gl.NEAREST);
          gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
          gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
          gl.activeTexture(gl.TEXTURE0);
        }
        return { tex, partTex, groups: bound.groups, seams: bound.seams, parts };
      })();
      this.meshes.set(key, made);
      return made;
    }

    /* A painted pose (pose.painted, e.g. "yawn"): a layer can have a picture already drawn in that pose, frame-sized and
       lined up with the rig's own render of the pose (rigtest/template.html makes the template). It is drawn flat in place
       of the bent mesh. Optional: anything without one keeps the mesh, and a missing file is never an error. */
    hasArt(p) {
      if (this.cfg.hasArt) return this.cfg.hasArt(p);
      const D = global.QBLoft && global.QBLoft.data;
      return !(D && D.arthash) || !!(D.arthash[p] || (global.QBART && global.QBART[p]));
    }

    flat(path) {
      const key = "flat|" + path;
      if (this.meshes.has(key)) return this.meshes.get(key);
      const made = !this.hasArt(path) ? Promise.resolve(null) : this.image(path).then((im) => {
        const tex = this.texture(path, im);
        return { tex };
      }, () => null);
      this.meshes.set(key, made);
      return made;
    }

    /* Bind one layer to the skeleton once. Weights come from geometry, so a new
       item needs no authoring: it just has to be painted on the rest pose. */
    bind(im, path, bodyId, view, slot, armsUp, skirt, coarse) {
      // rig.json upperArmOnly: a short sleeve hanging past the elbow follows the upper arm alone, not the forearm.
      const up = this.cfg.rig.upperArmOnly, file = String(path).split("/").pop();
      if (slot.id === "top" && this.seamTop(path, bodyId)) slot = { ...slot, seam: true };
      else if (slot.id === "top" && slot.bones !== "*" && noSleeve.has(path)) slot = { ...slot, trunkOnly: true }; // an edge lying over the resting arm rode away with it, in specks
      else if (slot.bones !== "*" && up && (up.arts || []).some((a) => file.startsWith(bodyId + "_" + a + "_"))) slot = { ...slot, upperOnly: true, bones: slot.bones.filter((b) => !/^fa[NF]$/.test(b)) };
      const key = [path, bodyId, view, slot.id, slot.bones.length, armsUp ? "up" : "", skirt ? "skirt" : "", coarse ? "coarse" : "", slot.seam ? "seam" : slot.trunkOnly ? "trunk" : ""].join("|");
      if (sharedBindings.has(key)) return sharedBindings.get(key);
      // A sheer piece (items.json "sheer", look.js layer.sheer): its see-through cells bind as solid cloth (bindLayer).
      const made = this.bindLayer(im, bodyId, view, slot, armsUp, skirt, coarse, !!(sheerPaths && sheerPaths.has(path)));
      sharedBindings.set(key, made);
      return made;
    }

    async bindLayer(im, bodyId, view, slot, armsUp, skirt, coarse, sheer) {
      const { rig } = this.cfg, bv = this.cfg.bodies[bodyId][view];
      // rig.fineSlots / rig.meshStepFine: a finer grid for the layers that bend most (the body, tops, arm pieces), so a tight elbow
      // folds the cloth in smaller pieces instead of creasing it into a zigzag (LEAD, emotes, Cal 11-18: "the clothes are already
      // ripping when she stretches"). The stretch limits in render (maxStretch, armpit cap) stay distances in rig.meshStep units, so a
      // fine cell may stretch to twice its own size before it is dropped: with the limits per fine cell, the bent sleeve lost cells
      // and the arm's skin showed through the holes (measured on the varsity jacket, rigtest/lead/emoteprev.js).
      // rig.fineUp: slots on the fine grid only in arms-up poses. The bare body's arms (sleeveless tops, a bare chest) tore at the
      // armpit with the arms raised (QA, REGIMENT's waistcoat); on the fine grid the cut between arm and trunk is half the size. Not
      // in other poses: there the fine body peeked through the trousers as white specks in dance2 (QA 2d2c911).
      // `coarse` (a pose flag, poses.json): the standing and walking poses keep rig.fineSlots on the usual grid. With the arms straight
      // nothing folds, and the fine grid's cut between sleeve and trunk let the base's skin through the seams of sleeved tops (Cal 11-23:
      // "skin showing through the clothes"). In bent-elbow poses the fine grid still tears less (ROOMS's sweep of a888ed55, 17 tops,
      // both bodies, 40 poses), so they keep it.
      const fine = !!(rig.meshStepFine && ((!coarse && (rig.fineSlots || []).includes(slot.id)) || (armsUp && (rig.fineUp || []).includes(slot.id))));
      const W = rig.canvas[0], H = rig.canvas[1], step = fine ? rig.meshStepFine : rig.meshStep;
      const cols = Math.ceil(W / step), rows = Math.ceil(H / step);

      const probe = document.createElement("canvas");
      probe.width = cols; probe.height = rows;
      const pc = probe.getContext("2d", { willReadFrequently: true });
      pc.drawImage(im, 0, 0, cols, rows);
      const alpha = pc.getImageData(0, 0, cols, rows).data;

      const allowed = slot.bones === "*" ? this.boneIds : slot.bones;
      const shapes = allowed.map((id) => ({ id, ...this.boneShape(bv, id) }));
      const one = shapes.length === 1 ? shapes[0].id : null;
      // A skirt is one piece: every point follows both thighs evenly, so mid-stride the hem swings between the legs instead
      // of splitting down the middle like culottes (QA on v_tulle, b58bf48). It is drawn with the hips, over both legs.
      const parts = !skirt && new Set(shapes.map((sh) => this.limbOf[sh.id])).size > 1 ? await this.partMap(im, shapes, slot.id === "body" ? null : await this.bodyParts(bodyId, view), slot.seam ? slot.id + "+seam" : slot.trunkOnly ? slot.id + "+trunk" : slot.upperOnly ? slot.id + "+up" : slot.id, bodyId, view) : null;
      // Distance through the art itself, so a shirt corner beside the forearm
      // only follows that arm if the shirt really reaches it. Loose pieces that
      // touch no bone fall back to straight-line distance.
      if (!one && !skirt) {
        for (const s of shapes) {
          s.near = nearField(geodesicField(alpha, cols, rows, step, s), cols, rows);
          await pause();
        }
      }
      const ownOf = {};
      // rig.armpit (poses marked armsUp only): in the listed slots, art beside the arms stops being shared between an arm and the trunk. Below `above`
      // px over the shoulder joints a cell of trunk art follows the trunk only, below `armsAbove` a cell of sleeve follows
      // its arm only, and any piece below the first line stretched past `cap` cells is left out (it is the armpit). Otherwise, with an arm overhead, the side of a shirt
      // is dragged up with it and smears from the armpit to the hip.
      // rig.sleeveSeam (partMap): a top split along its own seam bends each piece, a sleeve or the trunk, by that piece's own bones only
      // (pieceVertex below), in every pose. Cells shared between the two tore the sleeves of a raised arm, and an open front's hanging
      // panel followed the arm (QA clothes batch 1, 12-29).
      const seamed = !!parts && !!(slot.seam || slot.trunkOnly);
      const ap = armsUp && rig.armpit && rig.armpit.slots[slot.id] ? { ...rig.armpit, ...rig.armpit.slots[slot.id] } : null;
      const armLimbs = new Set(ap ? ap.arms.map((id) => this.limbOf[id]) : []);
      const shoulderY = ap ? Math.max(...ap.joints.map((j) => bv.joints[j][1])) : Infinity;
      const armpitY = shoulderY - (ap ? ap.above : 0), sleeveY = shoulderY - (ap ? ap.armsAbove : 0);
      // The rigid seam copies (below) only cover the shoulder and armpit band, down to the elbows; lower down the hands rest by
      // the hips, and rigid copies there left skin-coloured dashes on the trousers (QA on 2be3eda).
      const elbowY = ap ? Math.max(...["elbowN", "elbowF"].filter((j) => bv.joints[j]).map((j) => bv.joints[j][1])) : -Infinity;
      const verts = new Array((cols + 1) * (rows + 1));
      const vertex = (cx, cy) => {
        const k = cy * (cols + 1) + cx;
        if (verts[k]) return verts[k];
        const x = cx * step, y = cy * step;
        if (one) return (verts[k] = { x, y, u: x / W, v: y / H, b0: one, b1: one, w: 0 });
        if (skirt) return (verts[k] = { x, y, u: x / W, v: y / H, b0: "thN", b1: "thF", w: 0.5 });
        let own = shapes;
        if (parts) {
          const limb = parts.at(x, y);
          own = ownOf[limb] || (ownOf[limb] = shapes.filter((s) => this.limbBones[limb].has(s.id)));
          if (!own.length) own = shapes;
        }
        let reached = false;
        for (const s of own) if (s.near[k] !== Infinity) { reached = true; break; }
        let best = null, bestD = 1e9;
        for (const s of own) {
          const d = reached ? s.near[k] - s.r : segDist(x, y, s.a, s.b) - s.r;
          s.d = d;
          if (d < bestD) { bestD = d; best = s.id; }
        }
        let other = best, w = 0, otherD = 1e9;
        const near = rig.bones[best].parent;
        for (const s of own) {
          if (s.id === best || !(s.d < 1e9)) continue;
          if (s.id !== near && rig.bones[s.id].parent !== best) continue;
          if (s.d < otherD) { otherD = s.d; other = s.id; }
        }
        if (other !== best) {
          // Shoulders move far, so they get a wide band: fabric stretches there instead of tearing.
          // Not the elbow: with the shoulder's band the whole forearm was still part upper arm when the wrist took over, and that jump
          // cut a notch out of the bent arm (every bare or short-sleeved arm in the dance, QA 12-29).
          const elbow = this.limbOf[best] !== 1 && this.limbOf[best] === this.limbOf[other];
          const band = elbow ? rig.blend : Math.max(rig.bones[best].blend || rig.blend, rig.bones[other].blend || rig.blend);
          w = 0.5 * smooth(1 - (otherD - bestD) / band);
        }
        return (verts[k] = { x, y, u: x / W, v: y / H, b0: best, b1: other, w });
      };

      // The same point as part of one limb (seamed tops): weighed between that limb's bones alone, by plain distance, so neighbouring
      // cells always agree and nothing tears or drags across the seam.
      const pieceVerts = new Map();
      const pieceVertex = (cx, cy, limb) => {
        const k = (cy * (cols + 1) + cx) * 16 + limb;
        if (pieceVerts.has(k)) return pieceVerts.get(k);
        const x = cx * step, y = cy * step;
        let best = null, bestD = Infinity, other = null, otherD = Infinity;
        for (const sh of shapes) {
          if (this.limbOf[sh.id] !== limb) continue;
          const d = segDist(x, y, sh.a, sh.b) - sh.r;
          if (d < bestD) { other = best; otherD = bestD; best = sh.id; bestD = d; } else if (d < otherD) { other = sh.id; otherD = d; }
        }
        const v = { x, y, u: x / W, v: y / H, b0: best, b1: other || best, w: other ? 0.5 * smooth(1 - (otherD - bestD) / rig.blend) : 0 };
        pieceVerts.set(k, v);
        return v;
      };

      // Bones that bend together: a joint, or a limb where it meets any part of the trunk.
      const trunkLimb = this.limbBones[1];
      const related = (a, b) => a === b || rig.bones[a].parent === b || rig.bones[b].parent === a
        || (this.limbOf[a] === 1 && trunkLimb.has(b)) || (this.limbOf[b] === 1 && trunkLimb.has(a));
      const groups = rig.drawOrder.map(() => []);
      const groupOf = {};
      rig.drawOrder.forEach((g, i) => g.forEach((b) => (groupOf[b] = i)));
      const solid = (cx, cy) => {
        for (let dy = -1; dy <= 1; dy++) for (let dx = -1; dx <= 1; dx++) {
          const x = cx + dx, y = cy + dy;
          if (x >= 0 && y >= 0 && x < cols && y < rows && alpha[(y * cols + x) * 4 + 3] > 2) return true;
        }
        return false;
      };
      const web = (rig.sleeveSeam && rig.sleeveSeam.web) || 0;
      const seams = rig.drawOrder.map(() => new Map());
      const follow = (v, bone) => ({ ...v, b0: bone, b1: bone, w: 0 });
      const closest = (limb, x, y) => {
        let best = null, bestD = Infinity;
        for (const sh of shapes) {
          if (this.limbOf[sh.id] !== limb) continue;
          const d = segDist(x, y, sh.a, sh.b) / sh.r;
          if (d < bestD) { bestD = d; best = sh.id; }
        }
        return best;
      };
      const tris = [[[0, 0], [1, 0], [0, 1]], [[1, 0], [1, 1], [0, 1]]];
      for (let cy = 0; cy < rows; cy++) {
        if (cy % 12 === 0) await pause();
        for (let cx = 0; cx < cols; cx++) {
          if (!solid(cx, cy)) continue;
          // A cell mostly see-through is loose (an edge): past rig.maxStretch it is dropped rather than smeared. A sheer piece (ROOMS,
          // v_laceshirt: lace the skin shows through) is see-through everywhere, so every cell would drop and the sleeves tear: its
          // cells count as solid cloth.
          const loose = !sheer && alpha[(cy * cols + cx) * 4 + 3] < 230 ? 1 : 0;
          const mx = (cx + 0.5) * step, my = (cy + 0.5) * step;
          if (seamed) {
            // One texel more than the cell, and no speck too small: every pixel belongs to a piece that is drawn (cut to its own pixels).
            for (const limb of parts.limbsIn(cx * step - 6, cy * step - 6, step + 12, 0)) {
              const seam = seams[slot.group != null ? slot.group : groupOf[closest(limb, mx, my)]];
              if (!seam.has(limb)) seam.set(limb, []);
              for (const tri of tris) { const t = tri.map(([dx, dy]) => pieceVertex(cx + dx, cy + dy, limb)); t.loose = 0; seam.get(limb).push(t); }
            }
            // The fold between a sleeve and the trunk: along their seam the same cells once more, each corner with the piece it lies on,
            // drawn behind both. With the hands on the hips the two part a little and the background showed there in ragged holes
            // (QA 12-29, both stretches). How far it may stretch is up to the pose (webReach, render).
            if (web && slot.seam && loose === 0) {
              const near = parts.limbsIn(cx * step - 6, cy * step - 6, step + 12, 0), arm = near.find((limb) => limb !== 1);
              if (arm && near.includes(1)) {
                const seq = rig.drawSequence[view], ga = groupOf[closest(arm, mx, my)], gt = groupOf[closest(1, mx, my)];
                const g = slot.group != null ? slot.group : seq.indexOf(ga) < seq.indexOf(gt) ? ga : gt;
                // It shows the body's cloth from just inside the seam (webInset px): the seam's own drawn line smeared into dark streaks.
                const mid = shapes.find((sh) => sh.id === "spine"), dir = mid && (mid.a[0] + mid.b[0]) / 2 < mx ? -1 : 1;
                let ux = mx;
                for (let i = 0; i < 24 && parts.at(ux, my) !== 1; i++) ux += dir * 2;
                ux += dir * rig.sleeveSeam.webInset;
                for (const tri of tris) {
                  const t = tri.map(([dx, dy]) => ({ ...pieceVertex(cx + dx, cy + dy, parts.at((cx + dx) * step, (cy + dy) * step) === 1 ? 1 : arm), u: ux / W }));
                  t.loose = 0; t.web = closest(arm, mx, my).slice(-1);
                  groups[g].push(t);
                }
              }
            }
            continue;
          }
          const here = parts ? parts.limbsIn(cx * step, cy * step, step).map((limb) => [limb, closest(limb, mx, my)]) : [];
          for (const tri of tris) {
            const corners = tri.map(([dx, dy]) => vertex(cx + dx, cy + dy));
            // Two limbs in one cell get a copy of it each, cut to that limb's own pixels, so
            // each draws in its own layer. Corners on a limb that does not bend with it follow
            // this one: stretching across the gap would smear the art, and dropping the cell
            // would leave a bite out of the edge.
            if (here.length > 1) {
              for (const [limb, bone] of here) {
                // Arms overhead (rig.armpit), below the armpit line: each limb's copy moves with that limb alone, so it is never
                // stretched between an arm and the trunk (that stretch tore sleeves into shreds at large sizes, QA).
                const rigid = ap && cy * step > armpitY && cy * step < elbowY;
                const t = corners.map((v) => (rigid ? follow(v, bone) : this.limbOf[v.b0] === limb || related(v.b0, bone) ? v : follow(v, bone)));
                // Cut to its own pixels, this copy has little to smear, so it may stretch further.
                t.loose = 2;
                if (cy * step > armpitY && ap.cap && !rigid) t.cap = ap.cap;
                const seam = seams[slot.group != null ? slot.group : groupOf[bone]];
                if (!seam.has(limb)) seam.set(limb, []);
                seam.get(limb).push(t);
              }
              continue;
            }
            // Corners claimed by an unrelated bone follow this cell's own art instead.
            const keep = here.length === 1 ? here[0][1]
              : corners.map((v) => v.b0).sort((a, b) => corners.filter((v) => related(v.b0, b)).length - corners.filter((v) => related(v.b0, a)).length)[0];
            let t = corners.map((v) => (related(v.b0, keep) ? v : follow(v, keep)));
            const L = here.length === 1 ? here[0][0] : null;
            if (cy * step > armpitY) {
              if (L === 1) t = t.map((v) => (armLimbs.has(this.limbOf[v.b0]) ? follow(v, keep) : armLimbs.has(this.limbOf[v.b1]) ? { ...v, b1: v.b0, w: 0 } : v));
              else if (ap.sleeves && armLimbs.has(L) && cy * step > sleeveY) t = t.map((v) => (this.limbOf[v.b0] !== L ? follow(v, keep) : this.limbOf[v.b1] !== L ? { ...v, b1: v.b0, w: 0 } : v));
              if (ap.cap) t.cap = ap.cap;
            }
            // Outline edges of a joint must not smear when pulled apart.
            t.loose = loose;
            const owner = t[0].b0 === t[1].b0 ? t[0].b0 : t[2].b0;
            groups[slot.group != null ? slot.group : skirt ? groupOf.pelvis : groupOf[owner]].push(t);
          }
        }
      }
      return { groups, seams: seams.map((seam) => [...seam]), parts };
    }

    /* Which limb each bit of a layer belongs to, in steps much finer than the mesh. It grows
       out from the bones through the art itself, so a gap between two limbs is respected
       however narrow it is. */
    /* The limbs of the bare body. Arms and legs stand clear of each other there, so clothes
       take their limbs from it: a sleeve is arm and the side of a shirt is torso, however
       the garment is cut. */
    bodyParts(bodyId, view) {
      const key = bodyId + "|" + view;
      if (sharedBodyParts.has(key)) return sharedBodyParts.get(key);
      const made = this.image(`${bodyId}_${this.cfg.rig.baseArt}_${view}.webp`).then((im) => {
        const bv = this.cfg.bodies[bodyId][view];
        return this.partMap(im, this.boneIds.map((id) => ({ id, ...this.boneShape(bv, id) })), null);
      });
      sharedBodyParts.set(key, made);
      return made;
    }

    // The bare trunk's alpha (basetorso art) at partMap's step, kept per body and view; null when there is no such picture.
    torsoAlpha(bodyId, view, w, h) {
      const file = `${bodyId}_basetorso_${view}.webp`, key = "torsoAlpha|" + file;
      if (sharedImages.has(key)) return sharedImages.get(key);
      const made = !this.hasArt(file) ? Promise.resolve(null) : this.image(file).then((im) => {
        const c = document.createElement("canvas");
        c.width = w; c.height = h;
        const g = c.getContext("2d", { willReadFrequently: true });
        g.drawImage(im, 0, 0, w, h);
        const d = g.getImageData(0, 0, w, h).data, o = new Uint8Array(w * h);
        for (let i = 0; i < w * h; i++) o[i] = d[i * 4 + 3];
        return o;
      }, () => null);
      sharedImages.set(key, made);
      return made;
    }

    async partMap(im, shapes, body, slotId, bodyId, view) {
      const [W, H] = this.cfg.rig.canvas, step = 6, w = Math.ceil(W / step), h = Math.ceil(H / step);
      const c = document.createElement("canvas");
      c.width = w; c.height = h;
      const g = c.getContext("2d", { willReadFrequently: true });
      g.drawImage(im, 0, 0, w, h);
      const px = g.getImageData(0, 0, w, h).data;
      const opaque = new Uint8Array(w * h);
      for (let i = 0; i < w * h; i++) opaque[i] = px[i * 4 + 3] > 40 ? 1 : 0;
      const label = new Uint8Array(w * h), best = new Float32Array(w * h).fill(Infinity);
      if (body) {
        // Limbs this layer can't follow (a hand against the trousers) go to whatever is nearest.
        const limbs = new Set(shapes.map((s) => this.limbOf[s.id]));
        for (let i = 0; i < w * h; i++) if (limbs.has(body.label[i])) label[i] = body.label[i];
      } else {
        for (const s of shapes) {
          // The trunk starts wide and a limb only right along its bone, so a sleeve's bone can't
          // claim the side of the shirt beside it.
          const limit = this.limbOf[s.id] === 1 ? 1.2 : 0.4, reach = s.r * limit;
          const x0 = Math.max(0, Math.floor((Math.min(s.a[0], s.b[0]) - reach) / step)), x1 = Math.min(w - 1, Math.ceil((Math.max(s.a[0], s.b[0]) + reach) / step));
          const y0 = Math.max(0, Math.floor((Math.min(s.a[1], s.b[1]) - reach) / step)), y1 = Math.min(h - 1, Math.ceil((Math.max(s.a[1], s.b[1]) + reach) / step));
          for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) {
            const i = y * w + x;
            if (!opaque[i]) continue;
            const d = segDist(x * step, y * step, s.a, s.b) / s.r;
            if (d < limit && d < best[i]) { best[i] = d; label[i] = this.limbOf[s.id]; }
          }
        }
      }
      // Art no bone touched goes to the nearest limb; empty space last, so edges have an owner.
      const spread = (through) => {
        const queue = new Int32Array(w * h);
        let head = 0, tail = 0;
        for (let i = 0; i < w * h; i++) if (label[i]) queue[tail++] = i;
        while (head < tail) {
          const i = queue[head++], x = i % w, y = (i - x) / w;
          for (let dy = -1; dy <= 1; dy++) for (let dx = -1; dx <= 1; dx++) {
            const nx = x + dx, ny = y + dy;
            if (nx < 0 || ny < 0 || nx >= w || ny >= h) continue;
            const n = ny * w + nx;
            if (label[n] || !through(n)) continue;
            label[n] = label[i];
            queue[tail++] = n;
          }
        }
        return tail;
      };
      await pause();
      if (!spread((n) => opaque[n])) label.fill(this.limbOf[shapes[0].id]);
      await pause();
      spread(() => true);
      await pause();
      // rig.sleeveSeam (QA clothes batch 1, 12-29): a long sleeve is much wider than the bare arm it takes its limb from, so half of it
      // stayed with the trunk and a raised arm tore it lengthwise. Here the split follows the garment's own drawn seam: labels grow
      // from the middle of each arm and of the trunk, and crossing a drawn line (a jump in brightness) costs far more than cloth.
      // Limbs grown through the art from certain pixels (seed), where crossing a drawn line costs `line` times more than plain colour:
      // the split between two pieces then settles on the outline drawn between them.
      const growFrom = async (line, seed) => {
        const n = w * h, lum = new Float32Array(n), cost = new Float32Array(n), dist = new Float32Array(n).fill(Infinity), own = new Uint8Array(n);
        for (let i = 0; i < n; i++) lum[i] = opaque[i] ? (px[i * 4] * 0.3 + px[i * 4 + 1] * 0.59 + px[i * 4 + 2] * 0.11) : -1;
        for (let i = 0; i < n; i++) {
          if (!opaque[i]) continue;
          const x = i % w;
          let lo = lum[i], hi = lum[i];
          for (const j of [x ? i - 1 : i, x < w - 1 ? i + 1 : i, i >= w ? i - w : i, i < n - w ? i + w : i]) if (lum[j] >= 0) { if (lum[j] < lo) lo = lum[j]; if (lum[j] > hi) hi = lum[j]; }
          // Contrast is measured against the cloth's own brightness, so a black hoodie's faint seam counts like a white shirt's.
          cost[i] = 1 + line * Math.min(1, (hi - lo) / (hi + 24) * 2);
        }
        // A bucket queue: distances rounded down to whole steps are close enough at this grain.
        const buckets = [];
        const add = (i, d, limb) => { if (d < dist[i]) { dist[i] = d; own[i] = limb; (buckets[d | 0] || (buckets[d | 0] = [])).push(i); } };
        await seed(add);
        for (let d = 0; d < buckets.length; d++) {
          const b = buckets[d];
          if (!b) continue;
          for (let q = 0; q < b.length; q++) {
            const i = b[q], x = i % w;
            if ((dist[i] | 0) !== d) continue;
            if (x) { const j = i - 1; if (opaque[j]) add(j, dist[i] + cost[j], own[i]); }
            if (x < w - 1) { const j = i + 1; if (opaque[j]) add(j, dist[i] + cost[j], own[i]); }
            if (i >= w) { const j = i - w; if (opaque[j]) add(j, dist[i] + cost[j], own[i]); }
            if (i < n - w) { const j = i + w; if (opaque[j]) add(j, dist[i] + cost[j], own[i]); }
          }
        }
        return own;
      };
      const seamCfg = this.cfg.rig.sleeveSeam;
      let backing = null, backTa = null, fine = false;
      const apart = new Uint8Array(w * h);
      if (seamCfg && slotId === "top+seam") {
        const n = w * h, own = await growFrom(seamCfg.line, async (add) => {
          backTa = await this.torsoAlpha(bodyId, view, w, h);
          const ta = backTa;
        // The hanging panel of an open front is cloth no trunk bone reaches: art over the bare trunk and clear of both arms, or far
        // from them anywhere, is trunk.
        const mid = shapes.map((s) => ({ s, limb: this.limbOf[s.id], reach: s.r * (this.limbOf[s.id] === 1 ? seamCfg.trunk : s.id === "faN" ? seamCfg.forearm : s.id === "faF" ? seamCfg.forearmFar : s.id === "uaF" ? seamCfg.armFar : seamCfg.arm) }));
        const trunk = mid.filter((m) => m.limb === 1), midX = trunk.reduce((q, m) => q + (m.s.a[0] + m.s.b[0]) / 2, 0) / (trunk.length || 1);
        // Below the hem of a cropped top (rows where nothing of it lies over the middle of the bare trunk) all of it is sleeve: a puffed
        // sleeve with no line drawn down its inside lost that half to the trunk, and it hung at the hip (hh_cloudknit, her).
        const below = new Uint8Array(h);
        if (ta) for (let y = 0; y < h; y++) {
          let x0 = -1, x1 = -1;
          for (let x = 0; x < w; x++) if (ta[y * w + x] > 128) { if (x0 < 0) x0 = x; x1 = x; }
          if (x1 - x0 < 8) continue;
          const pad = (x1 - x0) * 0.2;
          let cloth = 0;
          for (let x = Math.ceil(x0 + pad); x <= x1 - pad; x++) cloth += opaque[y * w + x];
          if (!cloth && y * step > trunk.reduce((q, m) => q + (m.s.a[1] + m.s.b[1]) / 2, 0) / (trunk.length || 1)) below[y] = 1;
        }
        // ... unless that piece of it, down there, holds no part of the arm: a sash's end or a hem cord is the trunk's. It flew along beside
        // the hand from behind (QA 12-29: smk_mesh, her al_anorak).
        const hang = new Uint8Array(n);
        for (let i0 = 0; i0 < n; i0++) {
          if (hang[i0] || !opaque[i0] || !below[(i0 / w) | 0]) continue;
          const bit = [i0];
          let held = false;
          hang[i0] = 2;
          for (let q = 0; q < bit.length; q++) {
            const i = bit[q], x = i % w;
            held = held || mid.some((m) => m.limb !== 1 && segDist(x * step, ((i / w) | 0) * step, m.s.a, m.s.b) < m.s.r);
            for (const j of [x ? i - 1 : -1, x < w - 1 ? i + 1 : -1, i - w, i + w]) if (j >= 0 && j < n && opaque[j] && !hang[j] && below[(j / w) | 0]) { hang[j] = 2; bit.push(j); }
          }
          if (!held) for (const i of bit) hang[i] = 1;
        }
        for (let i = 0; i < n; i++) {
          if (!opaque[i]) continue;
          const x = (i % w) * step, y = Math.floor(i / w) * step;
          let arm = Infinity, by = null;
          for (const m of mid) {
            const d = segDist(x, y, m.s.a, m.s.b);
            if (m.limb !== 1 && d / m.s.r < arm) { arm = d / m.s.r; by = m.s; }
            if (d < m.reach && !(m.limb === 1 && below[(y / step) | 0])) add(i, 0, m.limb);
          }
          if (hang[i] === 1) { add(i, 0, 1); continue; }
          if (by && below[(y / step) | 0]) { add(i, 0, this.limbOf[by.id]); continue; }
          // The far edge of a puffed sleeve, on the arm's outer side, is the sleeve's however far out it is: called trunk, it stayed
          // behind as a sliver when the arm moved (her puffer and doublet from behind).
          if (by && y < Math.max(by.a[1], by.b[1])) {
            const t = Math.max(0, Math.min(1, (y - by.a[1]) / (by.b[1] - by.a[1] || 1))), ax = by.a[0] + (by.b[0] - by.a[0]) * t;
            if ((x - ax) * (ax - midX) > 0) continue;
          }
          // Beside the arm, down to the cuff, distance says little: a wide sleeve's lower inner corner is far from the arm and can lie over
          // the bare trunk's edge. Called trunk, it stayed at the hip as a knob of cuff while the arm was up (QA on h_blouson, h_rugby,
          // nc_hoodie, nc_puffer; sm_jersey's orange cuff). There the drawn seam alone decides.
          // (The far arm: only outside the bare trunk or within `rim` px of its edge. Deeper in lie pockets and lapels, which went up with it.)
          const farBy = by && /F$/.test(by.id), out = farBy ? Math.sign((by.a[0] + by.b[0]) / 2 - midX) * Math.round(seamCfg.rim / step) : 0;
          const deep = farBy && ((ta && ta[i] > 128 && ta[i + out] > 128) || (by.id === "uaF" && y < (by.a[1] + by.b[1]) / 2));
          if (by && arm < ((!farBy ? seamCfg.beside : deep ? 0 : seamCfg.besideFar) || 0) && y < Math.max(by.a[1], by.b[1]) + by.r * seamCfg.under) continue;
          if (arm > (ta && ta[i] > 128 ? (farBy ? seamCfg.clearFar : seamCfg.clear) : seamCfg.far)) add(i, 0, 1);
        }
        await pause();
        });
        const ta = backTa;
        for (let i = 0; i < n; i++) if (own[i]) label[i] = own[i]; else if (!opaque[i]) label[i] = 0;
        // The grown split is a little rough: smooth each arm's edge (majority of the 5 x 5 texels around), twice.
        for (let pass = 0; pass < 2; pass++) {
          const prev = label.slice();
          for (let y = 2; y < h - 2; y++) for (let x = 2; x < w - 2; x++) {
            const i = y * w + x;
            if (!opaque[i]) continue;
            let same = 0, all = 0, other = 0;
            for (let dy = -2; dy <= 2; dy++) for (let dx = -2; dx <= 2; dx++) {
              const j = i + dy * w + dx;
              if (!opaque[j]) continue;
              all++;
              if (prev[j] === prev[i]) same++; else other = prev[j];
            }
            if (same * 2 < all) label[i] = other;
          }
        }
        // A thin hook of trunk beside a sleeve, off the bare trunk, is the inner edge of its cuff: it stuck out at the hip with the arm up
        // (o_wind, gd_velvethoodie, nc_robe). Thin: no block of 2 * R + 1 texels fits in it. Reached from the sleeve only, so a coat's own tips stay.
        if (ta) {
          const R = 3, core = new Uint8Array(n), keep = new Uint8Array(n), queue = [];
          for (let y = R; y < h - R; y++) for (let x = R; x < w - R; x++) {
            let all = 1;
            for (let dy = -R; dy <= R && all; dy++) for (let dx = -R; dx <= R; dx++) { const j = (y + dy) * w + x + dx; if (!opaque[j] || label[j] !== 1) { all = 0; break; } }
            core[y * w + x] = all;
          }
          for (let y = R; y < h - R; y++) for (let x = R; x < w - R; x++) if (core[y * w + x]) for (let dy = -R; dy <= R; dy++) for (let dx = -R; dx <= R; dx++) keep[(y + dy) * w + x + dx] = 1;
          for (let i = 0; i < n; i++) if (opaque[i] && label[i] > 1) queue.push(i);
          for (let q = 0; q < queue.length; q++) {
            const i = queue[q], x = i % w;
            for (const j of [x ? i - 1 : -1, x < w - 1 ? i + 1 : -1, i - w, i + w]) {
              if (j < 0 || j >= n || !opaque[j] || label[j] !== 1 || keep[j] || ta[j] > 8) continue;
              label[j] = label[i]; queue.push(j);
            }
          }
        }
        // A scrap of trunk cut off from the rest (a ragged cuff's outer point) goes to the sleeve it touches: left as trunk it hung in the
        // air by the hip while the arm was up (QA on sl_scraphood, him). A panel of an open front is far bigger than a twentieth of the trunk.
        {
          const seen = new Uint8Array(n), stack = [], bits = [];
          for (let i0 = 0; i0 < n; i0++) {
            if (seen[i0] || !opaque[i0] || label[i0] !== 1) continue;
            const bit = [], by = {};
            stack.push(i0); seen[i0] = 1;
            while (stack.length) {
              const i = stack.pop(), x = i % w;
              bit.push(i);
              for (const j of [x ? i - 1 : -1, x < w - 1 ? i + 1 : -1, i - w, i + w]) {
                if (j < 0 || j >= n || !opaque[j]) continue;
                if (label[j] !== 1) by[label[j]] = (by[label[j]] || 0) + 1;
                else if (!seen[j]) { seen[j] = 1; stack.push(j); }
              }
            }
            bits.push([bit, by]);
          }
          const most = Math.max(0, ...bits.map((b) => b[0].length));
          for (const [bit, by] of bits) {
            const to = Object.keys(by).sort((q, z) => by[z] - by[q])[0];
            if (to && bit.length < most / 20) for (const i of bit) label[i] = +to;
          }
        }
        fine = true;
        // Cloth behind the lifted sleeve: where sleeve art lies over the bare trunk, the trunk keeps a copy of it (also, below), or
        // the trunk's skin shows in the gap the sleeve leaves.
        {
          if (ta) {
            backing = new Uint8Array(n);
            const R = 2;
            for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
              if (ta[y * w + x] <= 8) continue;
              for (let dy = -R; dy <= R; dy++) for (let dx = -R; dx <= R; dx++) { const nx = x + dx, ny = y + dy; if (nx >= 0 && ny >= 0 && nx < w && ny < h) backing[ny * w + nx] = 1; }
            }
          }
        }
        spread(() => true);
        await pause();
      }
      // A boxy top lies over the bare hanging arm, so the body map gives a thin strip of its side to the arm, and on a raised
      // arm that strip hung off it in specks (QA e1995c71, gx_o_tee). Only for rig.json upperArmOnly tops (slotId "top+up"):
      // arm art narrower than about 5 cells that joins the trunk goes to the trunk; the sleeve itself is far wider.
      // A top without sleeves is all trunk (bind, above).
      if (slotId === "top+trunk") for (let i = 0; i < w * h; i++) if (opaque[i]) label[i] = 1;
      if (slotId === "top+up") {
        const R = 2, N8 = [[1, 0], [-1, 0], [0, 1], [0, -1], [1, 1], [1, -1], [-1, 1], [-1, -1]];
        const arms = new Set(shapes.map((sh) => this.limbOf[sh.id]).filter((l) => l !== 1));
        const inArm = (i) => opaque[i] && arms.has(label[i]);
        const core = new Uint8Array(w * h);
        for (let i = 0; i < w * h; i++) core[i] = inArm(i) ? 1 : 0;
        const grow = (keep) => {
          const prev = core.slice();
          for (let i = 0; i < w * h; i++) {
            if (keep ? !prev[i] : prev[i] || !inArm(i)) continue;
            const x = i % w, y = (i - x) / w;
            let hit = false;
            for (const [dx, dy] of N8) {
              const nx = x + dx, ny = y + dy, n = ny * w + nx;
              const same = nx >= 0 && ny >= 0 && nx < w && ny < h && prev[n] && label[n] === label[i];
              if (keep ? !same : same) { hit = true; break; }
            }
            if (hit) core[i] = keep ? 0 : 1;
          }
        };
        for (let k = 0; k < R; k++) grow(true);
        for (let k = 0; k < R; k++) grow(false);
        const queue = [];
        for (let i = 0; i < w * h; i++) if (opaque[i] && label[i] === 1) queue.push(i);
        for (let q = 0; q < queue.length; q++) {
          const i = queue[q], x = i % w, y = (i - x) / w;
          for (const [dx, dy] of N8) {
            const nx = x + dx, ny = y + dy, n = ny * w + nx;
            if (nx < 0 || ny < 0 || nx >= w || ny >= h) continue;
            if (inArm(n) && !core[n]) { label[n] = 1; queue.push(n); }
          }
        }
        await pause();
      }
      // A shoe is one solid piece on one foot. The body map gives the empty space past the bare near toe to the far foot, so
      // the tip of the near shoe was labelled far and flew off between the feet in dance (QA e1995c71, most shoes; ROOMS
      // traced it). Each separate blob of a shoe layer goes wholly to the limb most (85%+) of it already has.
      if (slotId === "shoes" || slotId === "shoesOver") {
        const seen = new Uint8Array(w * h), stack = new Int32Array(w * h), touching = [];
        for (let s0 = 0; s0 < w * h; s0++) {
          if (!opaque[s0] || seen[s0]) continue;
          const blob = [], count = {};
          let top = 0;
          stack[top++] = s0; seen[s0] = 1;
          while (top) {
            const i = stack[--top], x = i % w, y = (i - x) / w;
            blob.push(i); count[label[i]] = (count[label[i]] || 0) + 1;
            for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) {
              const nx = x + dx, ny = y + dy;
              if (nx < 0 || ny < 0 || nx >= w || ny >= h) continue;
              const n = ny * w + nx;
              if (opaque[n] && !seen[n]) { seen[n] = 1; stack[top++] = n; }
            }
          }
          const main = +Object.keys(count).sort((a, b) => count[b] - count[a])[0];
          if (count[main] >= blob.length * 0.85) for (const i of blob) label[i] = main; else touching.push(blob);
        }
        // Two shoes drawn touching make one blob, and the body map can cut it in the wrong place (the tip of gx_km_sandal's near shoe
        // on her went with the far foot, QA 12-29). Try a few splits and keep, for each blob, the one with the shortest cut, where
        // cutting along a drawn line counts a quarter of cutting through plain shoe.
        if (touching.length) {
          const lumAt = (i) => px[i * 4] * 0.3 + px[i * 4 + 1] * 0.59 + px[i * 4 + 2] * 0.11;
          const cut = (blob, lab) => {
            let sum = 0;
            for (const i of blob) for (const j of [i + 1, i + w]) {
              if (j >= w * h || (j === i + 1 && j % w === 0) || !opaque[j] || lab[j] === lab[i]) continue;
              let lo = 255, hi = 0;
              for (const k of [i, j, i - 1, i - w, j + 1, j + w]) if (k >= 0 && k < w * h && opaque[k]) { const l = lumAt(k); if (l < lo) lo = l; if (l > hi) hi = l; }
              sum += 1 - 0.75 * Math.min(1, (hi - lo) / (hi + 24) * 2);
            }
            return sum;
          };
          const tries = [];
          for (const line of [14, 4, 0]) tries.push(await growFrom(line, async (add) => {
            for (const blob of touching) for (const i of blob) {
              const x = (i % w) * step, y = Math.floor(i / w) * step;
              for (const sh of shapes) if (/^(sn|ft)/.test(sh.id) && segDist(x, y, sh.a, sh.b) < sh.r * 0.35) add(i, 0, this.limbOf[sh.id]);
            }
          }));
          for (const blob of touching) {
            let best = null, low = cut(blob, label);
            for (const t of tries) { if (blob.some((i) => !t[i])) continue; const c = cut(blob, t); if (c < low) { low = c; best = t; } }
            for (const i of blob) { if (best) label[i] = best[i]; apart[i] = 1; }
          }
        }
      }
      // Trousers and footwear are wider than the bare legs they take their limbs from, so a thin strip along the inside of one leg
      // was labelled as the other leg: it hung in the air between his legs in the dance, and left black chips in tall boot cuffs
      // (QA clothes batch 2, 12-29: gx_o_snap, gx_sv_puffer, gx_bb_cuffboot). Leg art narrower than about 5 cells goes to whichever
      // leg it touches most. Its own thick part keeps thin hems and toe tips, which touch only that.
      if (/^(pants|pantsOver|shoes|shoesOver)$/.test(slotId || "")) {
        const R = 2, N8 = [[1, 0], [-1, 0], [0, 1], [0, -1], [1, 1], [1, -1], [-1, 1], [-1, -1]];
        const legs = new Set(shapes.map((sh) => this.limbOf[sh.id]).filter((l) => l !== 1));
        const inLeg = (i) => opaque[i] && legs.has(label[i]);
        const core = new Uint8Array(w * h);
        for (let i = 0; i < w * h; i++) core[i] = inLeg(i) ? 1 : 0;
        const pass = (keep) => {
          const prev = core.slice();
          for (let i = 0; i < w * h; i++) {
            if (keep ? !prev[i] : prev[i] || !inLeg(i)) continue;
            const x = i % w, y = (i - x) / w;
            for (const [dx, dy] of N8) {
              const nx = x + dx, ny = y + dy, n = ny * w + nx;
              const same = nx >= 0 && ny >= 0 && nx < w && ny < h && prev[n] && label[n] === label[i];
              if (keep ? !same : same) { core[i] = keep ? 0 : 1; break; }
            }
          }
        };
        for (let k = 0; k < R; k++) pass(true);
        for (let k = 0; k < R; k++) pass(false);
        const seen = new Uint8Array(w * h), moves = [];
        for (let s0 = 0; s0 < w * h; s0++) {
          if (seen[s0] || core[s0] || !inLeg(s0)) continue;
          const own = label[s0], blob = [s0], touch = {};
          seen[s0] = 1;
          for (let q = 0; q < blob.length; q++) {
            const i = blob[q], x = i % w, y = (i - x) / w;
            for (const [dx, dy] of N8) {
              const nx = x + dx, ny = y + dy, n = ny * w + nx;
              if (nx < 0 || ny < 0 || nx >= w || ny >= h || !inLeg(n)) continue;
              if (core[n]) touch[label[n]] = (touch[label[n]] || 0) + 1;
              else if (label[n] === own && !seen[n]) { seen[n] = 1; blob.push(n); }
            }
          }
          const to = Object.keys(touch).map(Number).sort((p, q) => touch[q] - touch[p])[0];
          if (to && to !== own && touch[to] > (touch[own] || 0)) moves.push([blob, to]);
        }
        for (const [blob, to] of moves) for (const i of blob) label[i] = to;
        await pause();
      }
      // Where two limbs share solid art, like trouser legs joined at the seam, each also keeps
      // a thin strip of the other. Otherwise they part with a hole between them.
      const also = new Uint8Array(w * h);
      // (Not between two shoes split on their outline: the strip would be a crumb of the other shoe.)
      // Nor between trouser legs below the middle of the thigh: legs that part there show what is behind them, and the strip hung
      // between her legs as black dashes in the dance (QA clothes batch 2, 12-29: gx_smk_wrappants, gx_y_pcamo).
      const thighs = /^pants/.test(slotId || "") ? shapes.filter((sh) => /^th/.test(sh.id)) : [];
      const partY = thighs.length ? Math.max(...thighs.map((sh) => (sh.a[1] + sh.b[1]) / 2)) / step : Infinity;
      for (let pass = 0; pass < 3; pass++) {
        const prev = also.slice();
        for (let i = 0; i < w * h; i++) {
          if (!opaque[i] || label[i] === 1 || also[i] || apart[i] || i / w > partY) continue;
          const x = i % w, y = (i - x) / w;
          for (let dy = -1; dy <= 1 && !also[i]; dy++) for (let dx = -1; dx <= 1; dx++) {
            const nx = x + dx, ny = y + dy;
            if (nx < 0 || ny < 0 || nx >= w || ny >= h) continue;
            const n = ny * w + nx;
            if (!opaque[n] || label[n] === 1) continue;
            const other = label[n] !== label[i] ? label[n] : prev[n] !== label[i] ? prev[n] : 0;
            if (other) { also[i] = other; break; }
          }
        }
      }
      if (backing) for (let i = 0; i < w * h; i++) if (backing[i] && opaque[i] && label[i] !== 1) also[i] = 1;
      const pixels = new Uint8Array(w * h * 2);
      for (let i = 0; i < w * h; i++) { pixels[i * 2] = label[i]; pixels[i * 2 + 1] = also[i]; }
      // The part picture is read without smoothing, so a split drawn at this coarse step showed as stairs along a lifted sleeve. For
      // these tops it is drawn three times finer, each arm's edge interpolated between the coarse texels.
      let pw = w, ph = h, fpix = pixels;
      if (fine) {
        const K = 3;
        pw = w * K; ph = h * K; fpix = new Uint8Array(pw * ph * 2);
        await pause();
        for (let cy = 0; cy < h; cy++) for (let cx = 0; cx < w; cx++) {
          const i = cy * w + cx, l0 = label[i], a0 = also[i];
          let plain = true;
          for (let dy = -1; dy <= 1 && plain; dy++) for (let dx = -1; dx <= 1; dx++) {
            const x = cx + dx, y = cy + dy;
            if (x >= 0 && y >= 0 && x < w && y < h && label[y * w + x] !== l0) { plain = false; break; }
          }
          for (let ky = 0; ky < K; ky++) for (let kx = 0; kx < K; kx++) {
            const o = ((cy * K + ky) * pw + cx * K + kx) * 2;
            fpix[o] = l0; fpix[o + 1] = a0;
            if (plain) continue;
            const fx = cx + (kx + 0.5) / K - 0.5, fy = cy + (ky + 0.5) / K - 0.5, x0 = Math.max(0, Math.floor(fx)), y0 = Math.max(0, Math.floor(fy));
            const x1 = Math.min(w - 1, x0 + 1), y1 = Math.min(h - 1, y0 + 1), tx = Math.max(0, fx - x0), ty = Math.max(0, fy - y0);
            const near = [[label[y0 * w + x0], (1 - tx) * (1 - ty)], [label[y0 * w + x1], tx * (1 - ty)], [label[y1 * w + x0], (1 - tx) * ty], [label[y1 * w + x1], tx * ty]];
            let bw = -1;
            for (const [l] of near) { let v = 0; for (const [m, z] of near) if (m === l) v += z; if (v > bw) { bw = v; fpix[o] = l; } }
          }
        }
      }
      const at = (x, y) => label[Math.min(h - 1, Math.floor(y / step)) * w + Math.min(w - 1, Math.floor(x / step))];
      const limbsIn = (x, y, size, least = 1) => {
        const count = {};
        const x1 = Math.min(w, Math.ceil((x + size) / step)), y1 = Math.min(h, Math.ceil((y + size) / step));
        for (let ty = Math.max(0, Math.floor(y / step)); ty < y1; ty++) for (let tx = Math.max(0, Math.floor(x / step)); tx < x1; tx++) {
          if (!opaque[ty * w + tx]) continue;
          const here = [label[ty * w + tx], also[ty * w + tx]];
          for (const limb of here) if (limb) count[limb] = (count[limb] || 0) + 1;
        }
        // A speck of another limb is not worth a copy of the cell: it would only stretch.
        return Object.keys(count).filter((limb) => count[limb] > least).map(Number);
      };
      const solid = new Uint8Array(w * h);
      for (let i = 0; i < w * h; i++) solid[i] = px[i * 4 + 3] > 230 ? 1 : 0;
      return { w, h, label, pixels: fpix, pw, ph, at, limbsIn, solid };
    }

    /* Forward kinematics: world matrix per bone for a pose. */
    solve(bodyId, view, pose) {
      const { rig } = this.cfg, j = this.cfg.bodies[bodyId][view].joints;
      const out = {};
      const root = pose.root || {};
      const pv = j[rig.rootJoint];
      let world = mul(translate(pv[0] + (root.x || 0), pv[1] + (root.y || 0)), mul(rotate(root.r || 0), translate(-pv[0], -pv[1])));
      const solveBone = (id) => {
        if (out[id]) return out[id];
        const b = rig.bones[id];
        const parent = b.parent ? solveBone(b.parent) : world;
        const p = (pose.bones && pose.bones[id]) || {};
        const o = j[b.seg[0]], e = j[b.seg[1]];
        const axis = Math.atan2(e[1] - o[1], e[0] - o[0]) * 180 / Math.PI;
        let local = rotate(p.r || 0);
        if (p.l != null || p.w != null) {
          local = mul(local, mul(rotate(axis), mul(scale(p.l ?? 1, p.w ?? 1), rotate(-axis))));
        }
        return (out[id] = mul(parent, mul(translate(o[0], o[1]), mul(local, translate(-o[0], -o[1])))));
      };
      this.boneIds.forEach(solveBone);
      if (pose.ground) {
        // Keep the feet on the floor so bobbing never reads as floating. In a three-quarter
        // view each foot rests on its own line, so measure each ankle against where it
        // stands. Toes are left out: the feet are drawn at different angles, and counting
        // them made one stride ride higher than the other.
        const sink = (m, p) => m[1] * p[0] + m[3] * p[1] + m[5] - p[1];
        const drop = (o) => Math.max(sink(o.ftN, j.ankleN), sink(o.ftF, j.ankleF));
        // The legs are not drawn alike, so a walk shares its height with the matching moment
        // of the other stride. That keeps both strides level, which is what stops a limp.
        let y = drop(out);
        if (pose.mate) y = (y + drop(this.solve(bodyId, view, { ...pose.mate, ground: false }))) / 2;
        const shift = translate(0, -y);
        for (const id of this.boneIds) out[id] = mul(shift, out[id]);
      }
      return out;
    }

    /* A pose between two keys. Rotations and scales blend; anything unset is rest. */
    blend(a, b, t) {
      // A painted pose is a picture of exactly that pose: bending toward or away from it tears the flat art (Cal on v0.52,
      // "Still tearing"). So a span with a painted key on one end shows one key or the other, never a mix.
      if ((a.painted || b.painted) && a.painted !== b.painted) t = t < 0.5 ? 0 : 1;
      const num = (x, y, rest) => (x ?? rest) + ((y ?? rest) - (x ?? rest)) * t;
      const bones = {};
      for (const id of new Set([...Object.keys(a.bones || {}), ...Object.keys(b.bones || {})])) {
        const p = (a.bones || {})[id] || {}, q = (b.bones || {})[id] || {};
        bones[id] = { r: num(p.r, q.r, 0), l: num(p.l, q.l, 1), w: num(p.w, q.w, 1) };
      }
      const ra = a.root || {}, rb = b.root || {};
      return {
        view: a.view, flip: a.flip, ground: a.ground, swap: t < 0.5 ? a.swap : b.swap, painted: t < 0.5 ? a.painted : b.painted, seq: t < 0.5 ? a.seq : b.seq, underHead: t < 0.5 ? a.underHead : b.underHead, armsUp: !!(a.armsUp || b.armsUp), coarse: !!(a.coarse && b.coarse), bones,
        root: { x: num(ra.x, rb.x, 0), y: num(ra.y, rb.y, 0), r: num(ra.r, rb.r, 0) },
      };
    }

    /* A smooth curve through four keys, between the middle two. */
    curve(k0, k1, k2, k3, t) {
      const num = (a, b, c, d, rest) => {
        const [p0, p1, p2, p3] = [a ?? rest, b ?? rest, c ?? rest, d ?? rest];
        return 0.5 * (2 * p1 + (p2 - p0) * t + (2 * p0 - 5 * p1 + 4 * p2 - p3) * t * t + (3 * p1 - p0 - 3 * p2 + p3) * t * t * t);
      };
      if ((k1.painted || k2.painted) && k1.painted !== k2.painted) return this.blend(k1, k2, t);
      const keys = [k0, k1, k2, k3], field = (get, rest) => num(...keys.map(get), rest);
      const ids = new Set(keys.flatMap((k) => Object.keys(k.bones || {})));
      const bones = {};
      for (const id of ids) {
        const at = (name, rest) => field((k) => ((k.bones || {})[id] || {})[name], rest);
        bones[id] = { r: at("r", 0), l: at("l", 1), w: at("w", 1) };
      }
      const root = (name) => field((k) => (k.root || {})[name], 0);
      return { view: k1.view, flip: k1.flip, ground: k1.ground, swap: t < 0.5 ? k1.swap : k2.swap, painted: t < 0.5 ? k1.painted : k2.painted, seq: t < 0.5 ? k1.seq : k2.seq, underHead: t < 0.5 ? k1.underHead : k2.underHead, armsUp: !!(k1.armsUp || k2.armsUp), coarse: !!(k1.coarse && k2.coarse), bones, root: { x: root("x"), y: root("y"), r: root("r") } };
    }

    /* Frame f of a clip. Clips are data in poses.json. A loop of three or more keys follows
       one continuous curve, so a walk never pauses on a key; anything else eases key to key. */
    clipPose(name, f) {
      const c = this.cfg.clips[name];
      if (!c) throw new Error("unknown clip: " + name);
      const spans = c.loop ? c.keys.length : c.keys.length - 1;
      const u = (((f % c.frames) + c.frames) % c.frames) / (c.loop ? c.frames : Math.max(1, c.frames - 1)) * spans;
      const i = Math.min(Math.floor(u), spans - 1);
      const t = u - i;
      const poses = this.cfg.poses, n = c.keys.length, key = (d) => poses[c.keys[(i + d + n) % n]];
      if (c.loop && n > 2) {
        const pose = this.curve(key(-1), key(0), key(1), key(2), t);
        if (n % 2 === 0) pose.mate = this.curve(key(n / 2 - 1), key(n / 2), key(n / 2 + 1), key(n / 2 + 2), t);
        return pose;
      }
      return this.blend(key(0), key(1), t * t * (3 - 2 * t));
    }

    /* Build the rest of a look in the background, so turning around never stalls. */
    prepare(look) {
      for (const s of this.cfg.rig.slots) {
        const l = look.layers[s.id];
        if (!l) continue;
        for (const view of ["front", "back"]) if (l[view]) { if (l.sheer) sheerPaths.add(l[view]); this.mesh(l[view], look.body, view, s, false, l.skirt, true); }
      }
    }

    async render(look, poseRef) {
      const key = JSON.stringify([look, poseRef]);
      if (this.frames.has(key)) return this.frames.get(key);
      const { rig, poses } = this.cfg;
      const pose = typeof poseRef === "string" ? poses[poseRef] : poseRef;
      if (!pose) throw new Error("unknown pose: " + poseRef);
      // Bare arms as their own layer only under a top that leaves them bare (armsCover above; rig.armsCoverMax, share of the arms
      // a top may hide). Otherwise the full base, as before the split. Decided on the front view, so a look is the same both ways.
      const AL = look.layers;
      let sleeved = false, seamed = false;
      if (AL.skinArms && AL.body && AL.body.full) {
        const top = AL.top && AL.top.front, cover = top ? await this.armsCover(top, AL.skinArms.front) : 0;
        // Not where the sleeve is split along its own seam (rig.sleeveSeam): the whole sleeve lifts off the side there, and the full
        // base's arm skin, half of it bound to the trunk, showed as a bare strip beside the top.
        sleeved = cover > (rig.armsCoverMax != null ? rig.armsCoverMax : 0.25);
        if (top && !sleeved) for (const v of [top, AL.top.back]) if (v) noSleeve.add(v);
        seamed = !!top && this.seamTop(top, look.body);
        if (!seamed && cover > (rig.armsCoverMax != null ? rig.armsCoverMax : 0.25)) {
          const layers = { ...AL, body: AL.body.full };
          delete layers.skinArms;
          look = { ...look, layers };
        }
      }
      // A painted pose (the stretch's yawn) needs the top's own painted picture. A top without one (every brand from NICE COCK on,
      // so far) would fall back to bending its normal art overhead, which tears at the armpits; instead the arms stay down and
      // the yawn face plays on the standing pose. Missing art fails softly (CLAUDE.md); the list of
      // missing yawn pictures is in docs/TASKS.md for ROOMS.
      const topFront = pose.painted && pose.view === "front" && look.layers.top && look.layers.top.front;
      if (topFront && !this.hasArt(topFront.replace(/_front\.webp$/, "_" + pose.painted + ".webp")) && poses.idle) {
        const bones = { ...pose.bones };
        /* the spine, head and pelvis too: the yawn's head tilt swung long hair over the lowered arm, which draws after the hair and
        showed through it (QA) */
        ["uaN", "faN", "hnN", "uaF", "faF", "hnF", "spine", "head", "pelvis"].forEach((b) => { if (poses.idle.bones[b]) bones[b] = poses.idle.bones[b]; });
        return this.render(look, { ...pose, bones, painted: undefined, armsUp: false });
      }
      const view = pose.view;
      // A pose can swap a slot's art for an expression, or hide it with null.
      // ...except a piece that stays on asleep (data/rig.json keepAsleep, flagged by look.js), which keeps its own art.
      const keep = (s) => pose.swap && pose.swap[s.id] === null && look.layers[s.id] && look.layers[s.id].keepAsleep;
      const art = (s) => (keep(s) ? s.id : pose.swap && s.id in pose.swap ? pose.swap[s.id] : s.id);
      const slots = rig.slots.map((s) => ({ s, l: art(s) && look.layers[art(s)] }))
        .filter(({ l }) => l && l[view]);
      slots.forEach(({ l }) => { if (l.sheer) sheerPaths.add(l[view]); });
      const meshes = await Promise.all(slots.map(({ s, l }) => this.mesh(l[view], look.body, view, s, pose.armsUp, l.skirt, pose.coarse)));
      // l.paintBase: the layer's painted picture is named after another file (look.js: the bare torso uses the full base's yawn).
      const flats = await Promise.all(slots.map(({ l }) => (pose.painted && view === "front" && l.front ? this.flat((l.paintBase || l.front).replace(/_front\.webp$/, "_" + pose.painted + ".webp")) : null)));
      // l.painted "hide": drawn by the body's painted picture already (the bare arms), so left out when the body has one.
      const bodyFlat = slots.some(({ s }, i) => s.id === "body" && flats[i]);
      // A painted layer is drawn once, in the last group its mesh would use, so everything it should cover is already down.
      // The bare body goes in its first group instead, under the face, hair and clothes (ROOMS, yawn pilot).
      const lastGroup = slots.map((x, i) => { let g = -1; if (flats[i]) for (const gg of (pose.seq || rig.drawSequence[view])) if ((x.s.id !== "body" || g < 0) && [meshes[i].groups[gg], ...meshes[i].seams[gg].map((z) => z[1])].some((t) => t && t.length)) g = gg; return g; });
      this.prepare(look);

      const gl = this.gl, [W, H] = rig.frame, k = rig.frameScale;
      const c = gl.canvas;
      c.width = W; c.height = H;
      gl.viewport(0, 0, W, H);
      gl.clearColor(0, 0, 0, 0);
      gl.clearStencil(1);
      gl.clear(gl.COLOR_BUFFER_BIT | gl.STENCIL_BUFFER_BIT);
      /* The stencil holds 0 where the bare body or a skin layer (skinArms) was the last slot drawn, 1 everywhere else, empty space
         included (LEAD 11-28, armsUnder; QA 7375e3a2): an arm piece worn under the sleeves ("inside") draws only where the bare arm
         itself would show. It stays off the top's body at the armpit seam (its arm turn comes after the top's trunk turn), off long
         hair behind a raised arm (hairBack draws first), and out of any gap; on a bare forearm crossing a tee it shows (the arm,
         drawn after the tee, sets 0 again). */
      gl.enable(gl.STENCIL_TEST);
      const mark = (s) => { if (s.inside) { gl.stencilFunc(gl.EQUAL, 0, 0xff); gl.stencilOp(gl.KEEP, gl.KEEP, gl.KEEP); } else { gl.stencilFunc(gl.ALWAYS, s.id === "body" || s.skin ? 0 : 1, 0xff); gl.stencilOp(gl.KEEP, gl.KEEP, gl.REPLACE); } };
      gl.useProgram(this.prog);
      gl.uniform2f(this.u.uView, 1 / W, 1 / H);
      gl.bindBuffer(gl.ARRAY_BUFFER, this.vbo);
      gl.enableVertexAttribArray(this.a.pos);
      gl.enableVertexAttribArray(this.a.uv);
      gl.vertexAttribPointer(this.a.pos, 2, gl.FLOAT, false, 16, 0);
      gl.vertexAttribPointer(this.a.uv, 2, gl.FLOAT, false, 16, 8);

      const bones = this.solve(look.body, view, pose);
      // Heels (look.lift, canvas px, look.js): standing poses lift the whole figure, painted pictures too (below), so the heel tip
      // meets the floor; sitting and lying poses are not lifted.
      const heelUp = pose.ground && look.lift ? look.lift * k : 0;
      const place = [k, 0, 0, k, W / 2 - rig.anchor[0] * k, H - rig.anchorPad - rig.anchor[1] * k - heelUp];
      const skin = (v) => {
        const a = bones[v.b0], b = bones[v.b1], w = v.w, i = 1 - w;
        const x = i * (a[0] * v.x + a[2] * v.y + a[4]) + w * (b[0] * v.x + b[2] * v.y + b[4]);
        const y = i * (a[1] * v.x + a[3] * v.y + a[5]) + w * (b[1] * v.x + b[3] * v.y + b[5]);
        return [place[0] * x + place[4], place[3] * y + place[5]];
      };
      const skinCache = new Map();
      const skinned = (v) => {
        let r = skinCache.get(v);
        if (!r) skinCache.set(v, (r = skin(v)));
        return r;
      };

      // How many mesh steps the fold between a sleeve and the trunk may stretch (rig.sleeveSeam web, bindLayer): `web` with the hand in
      // front of the body or at the hip, down to `webOut` as the hand moves out or up, where a longer fold spread like a bat's wing.
      const seamCfg = rig.sleeveSeam, reachOf = {};
      const webReach = (z) => {
        if (z in reachOf) return reachOf[z];
        const J = this.cfg.bodies[look.body][view].joints, w = J["wrist" + z], sh = J["shoulder" + z], mid = J.pelvis || J.hip || [W / 2 / k, 0];
        if (!w || !sh) return (reachOf[z] = seamCfg.webOut);
        const at = (p, b) => skin({ x: p[0], y: p[1], b0: b, b1: b, w: 0 }), pw = at(w, "fa" + z), ps = at(sh, "spine"), pm = at([(J.shoulderN[0] + J.shoulderF[0]) / 2, mid[1] || sh[1]], "spine");
        const rest = Math.abs(w[0] - (J.shoulderN[0] + J.shoulderF[0]) / 2) * k, out = Math.abs(pw[0] - pm[0]) / rest;
        const t = pw[1] < ps[1] ? 1 : Math.max(0, Math.min(1, (out - 1.05) / 0.25));
        return (reachOf[z] = seamCfg.web + (seamCfg.webOut - seamCfg.web) * t);
      };

      gl.uniform1i(this.u.uTex, 0);
      gl.uniform1i(this.u.uPart, 1);
      // (Bracers in the "arms" slot move with it the same way, so a painted top never hides them.)
      // Draw order: each group in turn, each slot in rig order. A painted top lands in its last group, after the neck layer
      // was drawn in an earlier one, so a necklace's parts up to that group move to just after the painted top (QA, a8c2a1f).
      // A pose may set its own group order (pose.seq, data/poses.json): the back-view peace sign (peaceBack, Cal 11-30) raises the near
      // arm beside the head, and in the back order the arm comes before the head, so long hair covered the whole arm.
      const seq = pose.seq || rig.drawSequence[view], order = [];
      for (const g of seq) slots.forEach((x, i) => order.push([i, g]));
      const ti = slots.findIndex((x, i) => x.s.id === "top" && flats[i] && lastGroup[i] >= 0);
      if (ti >= 0) {
        const upTo = seq.indexOf(lastGroup[ti]), isNeck = ([i, g]) => (slots[i].s.id === "neck" || slots[i].s.id === "arms") && !flats[i] && seq.indexOf(g) <= upTo;
        const moved = order.filter(isNeck), rest = order.filter((e) => !isNeck(e));
        const at = rest.findIndex(([i, g]) => i === ti && g === lastGroup[ti]);
        rest.splice(at + 1, 0, ...moved);
        order.splice(0, order.length, ...rest);
      }
      // pose.underHead (data/poses.json): slots that stay under the head and hair even when the pose's own order puts their group
      // after it. peaceBack draws the near-arm group after the head so the raised hand shows over long hair, and neckOver shares that
      // group, so 22 neck pieces lay over her hair at the shoulder blades (QA 99c62534). Their entries move to just before the head.
      if (pose.underHead && pose.underHead.length) {
        const head = rig.drawOrder.findIndex((bs) => bs.indexOf("head") >= 0);
        const under = ([i]) => pose.underHead.indexOf(slots[i].s.id) >= 0;
        const moved = order.filter(under), rest = order.filter((e) => !under(e));
        const at = rest.findIndex(([, g]) => g === head);
        if (moved.length && at >= 0) { rest.splice(at, 0, ...moved); order.splice(0, order.length, ...rest); }
      }
      // An overTop bottom (look.js puts overalls and suspenders in pantsOver) would still draw its legs in the leg groups, before
      // the trunk group, so the top's hem would land on its thighs (QA, a199020). Its leg groups move to just after its own bib, and
      // tall footwear (shoesOver) moves with them so boots still cover the cuffs. Arms come later and stay on top.
      const po = slots.findIndex((x) => x.s.id === "pantsOver");
      if (po >= 0) {
        const trunk = rig.drawOrder.findIndex((bs) => bs.indexOf("pelvis") >= 0), tAt = seq.indexOf(trunk);
        const so = slots.findIndex((x) => x.s.id === "shoesOver");
        const early = ([i, g]) => (i === po || (so >= 0 && i === so)) && seq.indexOf(g) < tAt;
        const moved = order.filter(early).sort((a, b) => seq.indexOf(a[1]) - seq.indexOf(b[1]) || (a[0] === so) - (b[0] === so)), rest = order.filter((e) => !early(e));
        const at = rest.findIndex(([i, g]) => i === po && g === trunk);
        if (at >= 0) { rest.splice(at + 1, 0, ...moved); order.splice(0, order.length, ...rest); }
        // A painted top (the stretch pose's yawn art) is one flat picture drawn in its last group, arms and all, so the bib would
        // land under it again (QA, 0246a11). Then the whole piece follows the picture; in that pose the arms are up, clear of the bib.
        if (ti >= 0) {
          const mine = ([i, g]) => i === po || (so >= 0 && i === so && seq.indexOf(g) < tAt);
          const take = order.filter(mine), keep = order.filter((e) => !mine(e));
          const at2 = keep.findIndex(([i, g]) => i === ti && g === lastGroup[ti]);
          if (at2 >= 0) { keep.splice(at2 + 1, 0, ...take); order.splice(0, order.length, ...keep); }
        }
      }
      // Tall footwear over slim trousers: the trousers' hip cells draw in the trunk's turn, after both boots, and showed as square black
      // chips in the boot cuffs (QA clothes batch 2, 12-29: gx_bb_cuffboot, gx_sv_puffer). The boots move to just after them, far boot
      // first. Not with a skirt (it covers the boot top), overalls (handled above) or painted trousers.
      const pi = slots.findIndex((x) => x.s.id === "pants"), bo = slots.findIndex((x) => x.s.id === "shoesOver");
      if (pi >= 0 && bo >= 0 && !slots[pi].l.skirt && !flats[pi] && !flats[bo]) {
        const trunk = rig.drawOrder.findIndex((bs) => bs.indexOf("pelvis") >= 0), tAt = seq.indexOf(trunk);
        const boot = ([i, g]) => i === bo && seq.indexOf(g) < tAt;
        const moved = order.filter(boot), rest = order.filter((e) => !boot(e));
        const at = rest.findIndex(([i, g]) => i === pi && g === trunk);
        if (at >= 0) { rest.splice(at + 1, 0, ...moved); order.splice(0, order.length, ...rest); }
      }
      // LEAD 11-28 (QA 23dfa067): the bare body's trunk (his grey shorts, the belly) is drawn before the leg groups, so it never
      // lands on a trouser leg. In the trunk's own turn it came after every slot's thighs, and where the two meshes bend a little
      // apart at the hip crease the shorts showed on the trousers as a grey saw-tooth. Anything drawn before the legs stays first
      // (the far arm from behind); only the body moves, and not in a painted pose (the picture is drawn in its own group).
      const bi = slots.findIndex((x) => x.s.id === "body");
      if (bi >= 0 && !flats[bi]) {
        const trunk = rig.drawOrder.findIndex((bs) => bs.indexOf("pelvis") >= 0);
        const legs = rig.drawOrder.map((bs, g) => (bs.some((b) => b.indexOf("th") === 0) ? g : -1)).filter((g) => g >= 0);
        const first = Math.min(...legs.map((g) => seq.indexOf(g)).filter((x) => x >= 0));
        if (trunk >= 0 && isFinite(first) && first < seq.indexOf(trunk)) {
          const from = order.findIndex(([i, g]) => i === bi && g === trunk);
          const e = order.splice(from, 1)[0], to = order.findIndex(([, g]) => seq.indexOf(g) === first);
          order.splice(to, 0, e);
        }
      }
      for (const [i, g] of order) {
        (({ s, l }) => {
          if (bodyFlat && l.painted === "hide") return;
          mark(s);
          if (flats[i]) {
            if (g !== lastGroup[i]) return;
            const tint = l.tint || ((s.id === "body" || s.skin) && look.skin) || null;
            gl.activeTexture(gl.TEXTURE0);
            gl.bindTexture(gl.TEXTURE_2D, flats[i].tex);
            gl.uniform1i(this.u.uMode, tint ? tint.mode : 0);
            gl.uniform1fv(this.u.uClip, NO_CLIP);
            if (tint) { gl.uniform3fv(this.u.uA, tint.a); gl.uniform3fv(this.u.uB, tint.b || tint.a); gl.uniform3fv(this.u.uC, tint.c || tint.a); }
            const up = (l.lift || 0) * k + heelUp;
            gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([0, -up, 0, 0, W, -up, 1, 0, 0, H - up, 0, 1, W, -up, 1, 0, W, H - up, 1, 1, 0, H - up, 0, 1]), gl.DYNAMIC_DRAW);
            gl.uniform1f(this.u.uOnly, -1);
            gl.drawArrays(gl.TRIANGLES, 0, 6);
            return;
          }
          const topAt = (sleeved && seamed && (s.id === "skinArms" || s.id === "body")) || (!sleeved && s.id === "body" && l.paintBase) ? slots.findIndex((x) => x.s.id === "top") : -1;
          const hid = topAt >= 0 && !flats[topAt] ? this.underSleeve(meshes[i], meshes[topAt], slots[topAt].l[view], this.cfg.bodies[look.body][view].joints, s.id === "body") : null;
          const m = meshes[i], batches = [[-1, m.groups[g]], ...m.seams[g]];
          if (batches.every(([, tris]) => !tris.length)) return;
          // A hat can sit higher than it was painted, to keep its brim off the eyes.
          const up = (l.lift || 0) * k;
          gl.activeTexture(gl.TEXTURE1);
          gl.bindTexture(gl.TEXTURE_2D, m.partTex);
          gl.activeTexture(gl.TEXTURE0);
          gl.bindTexture(gl.TEXTURE_2D, m.tex);
          const tint = l.tint || ((s.id === "body" || s.skin) && look.skin) || null;
          gl.uniform1i(this.u.uMode, tint ? tint.mode : 0);
          // Hair is only trimmed while the hat that hides it is actually on.
          const hatOff = pose.swap && "hat" in pose.swap && !pose.swap.hat && !(look.layers.hat && look.layers.hat.keepAsleep);
          gl.uniform1fv(this.u.uClip, (!hatOff && l.clip && l.clip[view]) || NO_CLIP);
          if (tint) {
            gl.uniform3fv(this.u.uA, tint.a);
            gl.uniform3fv(this.u.uB, tint.b || tint.a);
            gl.uniform3fv(this.u.uC, tint.c || tint.a);
          }
          // A slot with "inside" (rig.json; armsUnder, LEAD 11-28) draws only where something is already drawn: its colour is weighed
          // by the alpha under it and the frame's alpha is kept. An arm piece worn under long sleeves (sm_opera, sm_sleeve) then never
          // shows where the sleeve and the body both leave a gap, an arms-up armpit tear or beside a sleeve from behind (QA 1f7898aa); on
          // a bare arm or under a tee the skin is under it, so it shows in full.
          if (s.inside) gl.blendFuncSeparate(gl.DST_ALPHA, gl.ONE_MINUS_SRC_ALPHA, gl.ZERO, gl.ONE);
          for (const [limb, tris] of batches) {
            const data = new Float32Array(tris.length * 12);
            let n = 0;
            for (const t of tris) {
              if (hid && hid.has(t)) continue;
              const p = t.map(skinned);
              // Solid fabric may stretch freely; loose triangles past the limit are skipped.
              // rig.slotStretch: a higher limit for one slot outside arms-up poses. The bare body's edge cells where an arm meets the trunk
              // (hands on hips, the dances) went past maxStretch and were dropped, leaving holes in the upper arm; skin stretched over
              // skin there does not smear (QA, the waistcoat).
              const ms = (!pose.armsUp && rig.slotStretch && rig.slotStretch[s.id]) || rig.maxStretch;
              const tooLong = (a, b, rest) => Math.hypot(a[0] - b[0], a[1] - b[1]) > rest * t.loose * ms * rig.meshStep * k;
              if (t.loose && (tooLong(p[0], p[1], 1) || tooLong(p[1], p[2], 1.42) || tooLong(p[2], p[0], 1))) continue;
              // rig.solidStretch: solid fabric too has a limit, much further out. With an arm raised (wave, cheer) a few solid cells
              // between the sleeve and the body were pulled into long thin streaks hanging from the arm (QA 824cd53, Cal on GILDED).
              // Only there: arms-up poses, sleeve layers (rig.solidSlots, default top and arms). Everywhere it cut holes through the
              // waist, the hair and the trousers in dance2 and dance1, which stretch those cells on purpose (QA 2d2c911).
              if (rig.solidStretch && !t.loose && pose.armsUp && (rig.solidSlots || ["top", "arms"]).includes(s.id)) {
                const far = (a, b, rest) => Math.hypot(a[0] - b[0], a[1] - b[1]) > rest * rig.solidStretch * rig.meshStep * k;
                if (far(p[0], p[1], 1) || far(p[1], p[2], 1.42) || far(p[2], p[0], 1)) continue;
              }
              if (t.cap || t.web) {
                const cap = t.web ? webReach(t.web) : t.cap, far = (a, b, rest) => Math.hypot(a[0] - b[0], a[1] - b[1]) > rest * cap * rig.meshStep * k;
                if (far(p[0], p[1], 1) || far(p[1], p[2], 1.42) || far(p[2], p[0], 1)) continue;
              }
              t.forEach((v, i) => { data[n++] = p[i][0]; data[n++] = p[i][1] - up; data[n++] = v.u; data[n++] = v.v; });
            }
            if (!n) continue;
            gl.bufferData(gl.ARRAY_BUFFER, data.subarray(0, n), gl.DYNAMIC_DRAW);
            gl.uniform1f(this.u.uOnly, limb);
            gl.drawArrays(gl.TRIANGLES, 0, n / 4);
          }
          if (s.inside) gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
        })(slots[i]);
      }

      const frame = document.createElement("canvas");
      frame.width = W; frame.height = H;
      const fc = frame.getContext("2d");
      if (pose.flip) { fc.translate(W, 0); fc.scale(-1, 1); }
      fc.drawImage(c, 0, 0);
      // Frames are cheap to redraw and costly to hold, so keep only recent ones.
      if (this.frames.size >= rig.frameCache) this.frames.delete(this.frames.keys().next().value);
      this.frames.set(key, frame);
      return frame;
    }
  }

  global.QBRig = {
    async create(cfg) {
      const canvas = document.createElement("canvas");
      const gl = canvas.getContext("webgl2", { alpha: true, premultipliedAlpha: true, preserveDrawingBuffer: true, antialias: true, stencil: true });
      if (!gl) throw new Error("WebGL2 unavailable");
      return new Rig(cfg, gl);
    },
  };
})(window);
