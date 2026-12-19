/* ===== HYBRID PRODUCTION — two-part spatial field, heading, cursor, expand view =====
   Scope: #hy only. No libraries. Driven by the site's single master loop (main.js tick -> HYB.frame(t)).
   Reads existing globals from main.js: WORKS, HYBRID_IMAGES, M (pointer), cl, ph, RM, TOUCH.

   LAYOUT: the field is split into two panels (PHOTOGRAPHY | GRAPHICS DESIGN) separated by a vertical hairline.
   Each panel is its own spatial world (own camera, own perspective) with generous, even gaps between frames.
   Which panel a frame belongs to is decided by HC.groups[].files (file name without extension). A frame that is not
   listed goes to whichever panel currently holds fewer frames, so new uploads never break the layout.

   ADDING PROJECTS (no CSS needed):
   - WORKS[n].poster / .gallery[] / .mp4 / .webm are picked up automatically.
   - HYBRID_IMAGES accepts plain paths ("assets/images/a.webp", "assets/videos/b.mp4") or objects:
       {src:"assets/images/a.webp", w:1600, h:2000, t:"TITLE"}                       // w/h = optional intrinsic size
       {mp4:"assets/videos/b.mp4", webm:"assets/videos/b.webm", src:"poster.webp", t:"TITLE"}
   - Then add its file name to the matching list in HC.groups below.
   - Tune the experience in HC below. */
(() => {
"use strict";
const HC = {
  min: 48,          // minimum frames in the world (placeholders fill up to this when you have fewer real assets)
  maxView: 3,       // columns visible per panel on a wide screen (fewer on narrow panels, fractional is fine)
  edge: .06,        // the pointer reaches the far end of the whole layout this close to the section edge (0-.5)
  omega: 17,        // camera follow speed (rad/s, critically damped: ~0.25s to settle, no overshoot, no lag at the start)
  vmax: 90,         // max camera speed (px/frame @60fps)
  persp: 1100,
  groups: [
    {key: "photo", title: "PHOTOGRAPHY", files: [
      "bride-in-motion", "cheers-at-the-long-table", "crispy-chicken-sauce-drizzle", "emerald-drop-earrings", "let-there-be-noor-jewellery",
      "fireworks-first-embrace", "gateway-of-india-golden-hour", "golden-hour-expecting", "holi-riot-of-colours", "monochrome-red-pulse",
      "motherhood-in-bloom", "mumbai-sea-link", "oak-essentials-shadow-play", "pizza-face-cool-shades", "radha-krishna-divine-decor",
      "red-cap-bold-portrait", "rickshaw-street-style", "summer-glow-skincare", "royal-love-stories", "sangeet-dance-night",
      "sweet-scoop-newborn", "taj-heritage-facade", "the-grand-bridal-entry", "tiny-dreams-newborn-collage"]},
    {key: "graphics", title: "GRAPHICS DESIGN", files: [
      "dreamland-bold-type", "every-frame-tells-a-story", "coastal-watermelon-coco-water", "graffiti-fashion-script", "sunny-side-liquid-type",
      "lord-krishna-eternal-guide", "make-an-entrance-red-lipstick", "instagram-frame-fashion", "pink-attitude-pop-cover", "pink-streetwear-giant-type",
      "motion-blur-moodboard", "porsche-911-gt3-rs-pink-power", "wow-3d-green-blocks", "rebel-heart-street-cover", "paper-by-kala-bottles",
      "red-line-street-energy", "pizza-break-in-case-of-emergency", "sara-outline-letters", "sip-slow-look-expensive", "valoir-the-new-bold"]}
  ]
};
const $ = s => document.querySelector(s);
const hy = $("#hy"), hs = $("#hs"), hf = $("#hf"), hn = $("#hn");
if (!hy || !hs || !hf || !hn) return;
const reduce = matchMedia("(prefers-reduced-motion:reduce)").matches, coarse = matchMedia("(hover:none)").matches;
const hx = hn.getContext("2d"), cu = $("#cu"), P = HC.persp;
const pad = (n, l = 2) => String(n).padStart(l, "0"), smo = x => x * x * (3 - 2 * x), clamp = (v, a, b) => Math.min(b, Math.max(a, v));
/* frame-rate independent easing: k is the per-frame factor at 60fps, dt the elapsed time in 60fps frames -> identical feel at 60 / 120 / 144Hz */
const kx = (k, dt) => 1 - Math.pow(1 - k, dt);
const rng = s => () => { s |= 0; s = s + 0x6D2B79F5 | 0; let t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296 };
const AR = [.8, 1.78, 1, .67, 1.33, .8, 1.5, 1.2, .75, 1.78];
const isVid = s => /\.(mp4|webm|mov|m4v)(\?|#|$)/i.test(s || "");
const CH = "RT34%*#+AF3R0123/<>:", ch = () => CH[Math.random() * CH.length | 0];
const ZL = [-300, -90, 100], ZH = 230, LAG = [-3, 0, 4]; // depth layers: back / middle / front, hover lift, parallax lag per layer
const projL = L => P / (P - (ZL[L] + 20));                // perspective magnification of a layer at rest

/* ---------- 1. collect assets from the existing data ---------- */
const src = [];
{
  const norm = (a, base) => !a ? {...base} : typeof a === "string" ? {...base, ...(isVid(a) ? {mp4: a} : {src: a})} : {...base, ...a};
  const real = w => w.poster || w.mp4 || w.webm || (w.gallery && w.gallery.length), own = HYBRID_IMAGES.length > 0; // own = field is fed by HYBRID_IMAGES; empty WORKS placeholders are skipped
  WORKS.forEach((w, i) => {
    if (own && !real(w)) return;
    const base = {t: w.t, pid: w.id}, hasV = w.mp4 || w.webm, g0 = w.poster || hasV ? 0 : 1;
    src.push(hasV ? {...base, mp4: w.mp4, webm: w.webm, src: w.poster || ""} : {...base, src: w.poster || (w.gallery && w.gallery[0]) || HYBRID_IMAGES[i] && (HYBRID_IMAGES[i].src || HYBRID_IMAGES[i]) || ""});
    (w.gallery || []).slice(g0).forEach(g => src.push(norm(g, base)));
  });
  HYBRID_IMAGES.slice(own ? 0 : WORKS.length).forEach((g, i) => src.push(norm(g, {t: "REF " + pad(i + 1)})));
  while (src.length < HC.min) src.push({t: "FRAME " + pad(src.length + 1), filler: true});
}

/* ---------- 2. the two panels, then one element per asset ---------- */
const mk = (c, tag) => { const e = document.createElement(tag || "div"); e.className = c; return e };
const baseOf = q => ((q.src || q.mp4 || q.webm || "").split(/[?#]/)[0].split("/").pop() || "").replace(/\.[a-z0-9]+$/i, "").toLowerCase();
const G = HC.groups.map((g, gi) => {
  const el = mk("hxp"), hd = mk("hxph"), tt = mk("hxpt"), tx = document.createElement("span"), ln = mk("hxpl", "i"), cn = mk("hxpc"), vp = mk("hxpv");
  el.setAttribute("role", "group"); el.setAttribute("aria-label", g.title);
  tt.setAttribute("role", "heading"); tt.setAttribute("aria-level", "3"); tx.className = "hrv"; tx.textContent = g.title; tt.appendChild(tx);
  cn.setAttribute("aria-hidden", "true"); hd.append(tt, ln, cn); el.append(hd, vp);
  const p = {gi, key: g.key, title: g.title, set: new Set(g.files), items: [], el, vp, cn, CX: {p: 0, v: 0, t: 0, o: 0, m: null, r: 0}, CY: {p: 0, v: 0, t: 0, o: 0, m: null, r: 0},
    SW: 1, SH: 1, cw: 300, lk: 1, worldW: 1, worldH: 1, camInit: false, r: null, ox: 0, oy: 0, on: false, inP: false};
  el._p = p; return p;
});
{ const dv = mk("hxdv", "i"); dv.setAttribute("aria-hidden", "true"); dv.innerHTML = "<b></b>"; hf.append(G[0].el, dv, G[1].el) }
const items = src.map((q, i) => {
  const b = baseOf(q); let g = G.find(x => x.set.has(b)); if (!g) g = G[0].items.length <= G[1].items.length ? G[0] : G[1];
  const n = g.items.length, el = mk("hxi"), m = mk("hxm"), lb = mk("hxl", "i"), k = mk("hxk", "b"), r = rng(i * 7919 + 13);
  el.tabIndex = 0; el.setAttribute("role", "button"); el.setAttribute("aria-label", "Open " + q.t);
  lb.textContent = pad(n + 1) + " · " + q.t; k.textContent = "+"; k.setAttribute("aria-hidden", "true");
  el.append(m, lb, k); g.vp.appendChild(el);
  const o = {i, n, g, q, el, m, L: (n * 5 + (n >> 2)) % 3, u: r(), v: r(), ar: q.w && q.h ? q.w / q.h : AR[(i * 3 + (i >> 1)) % AR.length],
    s1: .25 + r() * .35, s2: .2 + r() * .35, s3: .15 + r() * .25, p1: r() * 6.28, p2: r() * 6.28, p3: r() * 6.28, a1: 6 + r() * 8, a2: 8 + r() * 10,
    hv: 0, pu: 0, pv: 0, bk: 0, w: 1, h: 1, aw: 1, ah: 1, bx: 0, by: 0, lx: 0, ly: 0, init: false, dl: 0, cx: -1e5, cy: 0, sc: 1, zi: 0, vis: true, near: false, loaded: false, media: null, a: 0, oa: ""};
  el._o = o; g.items.push(o); return o;
});
G.forEach(g => { g.cn.textContent = "[ 01 – " + pad(g.items.length) + " ]" });
let hov = null, ex = null, kbd = false, kbdP = null, hudP = G[0];

/* ---------- 3. layout (recomputed on resize only) ----------
   Each panel is a masonry-style world: equal-width columns, every frame keeps its real aspect ratio, the SAME gap between
   columns and between rows, and a gentle vertical stagger per column (as in the reference). Frames never overlap at rest.
   Frames ease to their new position if the layout ever changes (resize / late aspect-ratio discovery) - no sudden jumps. */
let HW = 1, HH = 1;
function layoutPanel(p) {
  const SW = p.vp.clientWidth, SH = p.vp.clientHeight; if (!SW || !SH) return;
  p.SW = SW; p.SH = SH;
  const gap = clamp(innerWidth * .027, 22, 56), V = clamp(SW / 260, 1.7, HC.maxView), cw = (SW - gap * (V + 1)) / V;
  p.cw = cw; p.lk = clamp(cw / 300, .5, 1);
  const cols = Math.max(4, Math.round(V * 2)), hgt = [], cnt = [], WF = [.88, .94, 1], maxH = SH * .74;
  for (let c = 0; c < cols; c++) { hgt.push(gap + [0, .32, .12, .44, .2, .38][c % 6] * cw); cnt.push(0) }
  p.items.forEach(o => {
    let aw = cw * WF[o.L], ah = aw / o.ar; if (ah > maxH) { ah = maxH; aw = ah * o.ar }
    const k = 1 / projL(o.L); o.aw = aw; o.ah = ah; o.w = aw * k; o.h = ah * k; // aw/ah = apparent size on screen, w/h = css size (perspective magnifies it back)
    o.el.style.width = o.w.toFixed(1) + "px"; o.el.style.height = o.h.toFixed(1) + "px";
    let c = 0; for (let j = 1; j < cols; j++) if (hgt[j] < hgt[c] - 1) c = j;
    o.bx = gap + c * (cw + gap) + cw / 2; o.by = hgt[c] + ah / 2; hgt[c] += ah + gap; o.dl = ((c + cnt[c]++) % 6) * .05;
    if (!o.init) { o.init = true; o.lx = o.bx; o.ly = o.by }
  });
  p.worldW = gap + cols * (cw + gap); p.worldH = Math.max.apply(null, hgt);
  p.CX.r = Math.max(0, p.worldW - SW); p.CY.r = Math.max(0, p.worldH - SH);
  if (!p.camInit) { p.camInit = true; p.CX.p = p.CX.t = p.CX.r / 2; p.CY.p = p.CY.t = p.CY.r / 2 }
  p.CX.p = clamp(p.CX.p, 0, p.CX.r); p.CY.p = clamp(p.CY.p, 0, p.CY.r);
}
function layout() {
  HW = hs.clientWidth; HH = hs.clientHeight; if (!HW) return;
  hn.width = HW; hn.height = HH;
  G.forEach(layoutPanel);
  hg.length = 0; for (let i = 0; i < (coarse ? 5 : 10); i++) hg.push(gNew(true));
  prime();
}

/* ---------- 4. lazy media ----------
   Frames load when the camera brings them near (own test per panel, since each panel clips its own frames), and the rest of the
   stills are warmed up quietly in idle time once the section is close to the viewport, so panning never reveals an empty frame.
   Every still fades in once decoded (no pop). */
let secOn = false;
function setAR(o, ar) { if (o.q.w && o.q.h) return; if (!isFinite(ar) || ar <= 0 || Math.abs(ar - o.ar) < .02) return; o.ar = ar; layoutPanel(o.g) }
const thumb = u => /assets\/images\/works\/[^\/]+\.webp$/i.test(u) ? u.replace("/works/", "/works/t/") : u;
function load(o) {
  if (o.loaded) return; o.loaded = true; const q = o.q;
  if (q.mp4 || q.webm) {
    const v = document.createElement("video"); v.muted = true; v.defaultMuted = true; v.loop = true; v.playsInline = true; v.preload = "metadata"; v.disablePictureInPicture = true;
    v.setAttribute("muted", ""); if (q.src) v.poster = q.src;
    [[q.webm, "video/webm"], [q.mp4, "video/mp4"]].forEach(([s, t]) => { if (s) { const e = document.createElement("source"); e.src = s; e.type = t; v.appendChild(e) } });
    v.addEventListener("loadedmetadata", () => setAR(o, v.videoWidth / v.videoHeight)); o.m.appendChild(v); o.media = v;
  } else if (q.src) {
    const im = new Image(); im.decoding = "async"; im.alt = q.t; im.draggable = false; const rd = () => im.classList.add("rd");
    im.src = thumb(q.src); im.dataset.full = q.src; o.m.appendChild(im); o.media = im;
    (im.decode ? im.decode() : Promise.resolve()).catch(() => {}).then(() => { setAR(o, im.naturalWidth / im.naturalHeight); rd() });
  } else { const c = ph(360, Math.round(360 / o.ar), null); o.m.appendChild(c); o.media = c }
}
function unload(o) { // free decoders for videos that are far away
  if (!o.loaded || !(o.media instanceof HTMLVideoElement)) return;
  o.media.pause(); o.media.removeAttribute("src"); o.media.querySelectorAll("source").forEach(s => s.remove()); o.media.load(); o.media.remove(); o.media = null; o.loaded = false;
}
function sync(o) {
  const v = o.media; if (!(v instanceof HTMLVideoElement)) return;
  const want = o.near && secOn && !ex && !reduce && !document.hidden;
  if (want && v.paused) v.play().catch(() => {}); else if (!want && !v.paused) v.pause();
}
function setNear(o, f) {
  if (o.near === f) return; o.near = f;
  if (f) { load(o); sync(o) } else if (o.media instanceof HTMLVideoElement) { o.media.pause(); setTimeout(() => { if (!o.near) unload(o) }, 4000) }
}
const outside = (o, p, sx, sy) => sx + o.w < -p.SW * .35 || sx - o.w > p.SW * 1.35 || sy + o.h < -p.SH * .35 || sy - o.h > p.SH * 1.35;
function prime() { G.forEach(p => p.items.forEach(o => setNear(o, !outside(o, p, o.lx - p.CX.p, o.ly - p.CY.p)))) }
let warmed = false;
function warm() {
  if (warmed) return; warmed = true; const rest = items.filter(o => !o.loaded && !(o.q.mp4 || o.q.webm)); let k = 0;
  const idle = window.requestIdleCallback ? f => requestIdleCallback(f, {timeout: 600}) : f => setTimeout(f, 90);
  const step = () => { if (k >= rest.length) return; load(rest[k++]); idle(step) }; idle(step);
}
const wio = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { warm(); wio.disconnect() } }), {rootMargin: "150% 0px 150% 0px"}); wio.observe(hy);
const onVis = () => items.forEach(sync); document.addEventListener("visibilitychange", onVis);

/* ---------- 5. camera: spring + momentum (mouse) / drag + inertia (touch) — one camera per panel ---------- */
let drag = null, moved = 0, lastT = 0, last = {x: 0, t: 0, v: 0};
const panelAt = (x, y) => { for (const p of G) { const r = p.vp.getBoundingClientRect(); if (x >= r.left && x <= r.right && y >= r.top && y <= r.bottom) return p } return null };
function down(e) {
  if (e.pointerType === "mouse" || ex || e.button > 0) return; const p = panelAt(e.clientX, e.clientY); if (!p) return;
  drag = {p, id: e.pointerId, x: e.clientX, y: e.clientY, cx: p.CX.p, cy: p.CY.p, pen: e.pointerType === "pen"}; moved = 0; p.CX.v = 0; p.CY.v = 0; last = {x: e.clientX, t: performance.now(), v: 0};
}
function move(e) {
  if (e.pointerType === "mouse") { kbd = false; return }
  if (!drag || e.pointerId !== drag.id) return; const p = drag.p;
  const dx = e.clientX - drag.x; moved = Math.max(moved, Math.abs(dx));
  if (moved > 6) { try { hs.setPointerCapture(e.pointerId) } catch (_) {} hs.classList.add("drag") }
  p.CX.p = clamp(drag.cx - dx * 1.15, 0, p.CX.r); if (drag.pen) { p.CY.p = clamp(drag.cy - (e.clientY - drag.y) * 1.15, 0, p.CY.r) } /* touch keeps native vertical page scroll */
  const n = performance.now(), dt = Math.max(1, n - last.t); last.v = last.v * .6 + ((last.x - e.clientX) * 1.15 / dt * 16.7) * .4; last.x = e.clientX; last.t = n;
}
function up(e) { if (drag && e.pointerId === drag.id) { drag.p.CX.v = performance.now() - last.t < 90 ? last.v : 0; drag = null; hs.classList.remove("drag") } }
hs.addEventListener("pointerdown", down); hs.addEventListener("pointermove", move); hs.addEventListener("pointerup", up); hs.addEventListener("pointercancel", up);

/* ---------- 6. hover / focus / click ----------
   Hover is decided once per frame from the projected frame rectangles (front-most wins, the hovered frame keeps a small
   margin of hysteresis) instead of relying on pointerover events - frames drifting under a still pointer no longer flicker. */
const trk = mk("hxt"); trk.setAttribute("aria-hidden", "true"); trk.innerHTML = "<span></span>"; hs.appendChild(trk);
const tk = {on: false, x: 0, y: 0, w: 0, h: 0, sw: 0, sh: 0};
function setHover(o) {
  if (hov === o) return; if (hov) hov.el.classList.remove("hv"); hov = o; if (o) o.el.classList.add("hv"); hs.classList.toggle("hov", !!o);
  if (o) trk.firstChild.textContent = "TRK " + pad(o.n + 1) + " · " + (o.media instanceof HTMLVideoElement ? "VID" : "IMG");
}
function pick(p, px, py) {
  let best = null, bz = -1e9;
  for (const o of p.items) {
    if (!o.vis || o.a < .3 || (ex && ex.o === o)) continue;
    const m = o === hov ? 14 : 0, hw = o.w * o.sc * .5 + m, hh = o.h * o.sc * .5 + m;
    if (Math.abs(px - o.cx) <= hw && Math.abs(py - o.cy) <= hh) { const z = o === hov ? 1e6 : o.zi; if (z > bz) { bz = z; best = o } }
  }
  return best;
}
hs.addEventListener("pointerleave", () => { if (!kbd) setHover(null) });
hf.addEventListener("focusin", e => { const el = e.target.closest(".hxi"); if (!el || ex) return; const o = el._o, p = o.g; if (!matchMedia("(pointer:fine)").matches || !e.target.matches(":focus-visible")) return; kbd = true; kbdP = p; p.CX.t = clamp(o.bx - p.SW / 2, 0, p.CX.r); p.CY.t = clamp(o.by - p.SH / 2, 0, p.CY.r); setHover(o) });
hf.addEventListener("focusout", () => { if (!ex) { setHover(null); kbd = false } });
hf.addEventListener("click", e => { const el = e.target.closest(".hxi"); if (el && moved < 7) openItem(el._o) });
hf.addEventListener("keydown", e => { if ((e.key === "Enter" || e.key === " ") && e.target.classList.contains("hxi")) { e.preventDefault(); openItem(e.target._o) } });

/* ---------- 7. native cursor ----------
   The custom cursor (ring / dot / web trail) is gone: the system cursor is used as is. Only the site's global follower (#cu) is hidden
   while the pointer is over this field, so no lagging element trails the real cursor. */
let inside = false;
const setNative = f => { if (inside === f) return; inside = f; if (cu) cu.style.opacity = f ? "0" : ""; const cdd = document.getElementById("cd"); if (cdd) cdd.style.visibility = f ? "hidden" : "" };

/* ---------- 8. expand / close (FLIP) ---------- */
let exEl = null;
function openItem(o) {
  if (ex) return; const r0 = o.el.getBoundingClientRect(); if (!r0.width) return;
  const ar = o.ar, maxW = innerWidth * (innerWidth < 700 ? .94 : .8), maxH = innerHeight * (innerWidth < 700 ? .66 : .78);
  let fw = Math.min(maxW, maxH * ar), fh = fw / ar; const fx = (innerWidth - fw) / 2, fy = (innerHeight - fh) / 2 - (innerWidth < 700 ? 10 : 6);
  const ov = document.createElement("div"); ov.className = "hxo"; ov.setAttribute("role", "dialog"); ov.setAttribute("aria-modal", "true"); ov.setAttribute("aria-label", o.q.t);
  const st = document.createElement("div"); st.className = "hxs"; Object.assign(st.style, {left: fx + "px", top: fy + "px", width: fw + "px", height: fh + "px"});
  if (!o.media) load(o); const med = o.media; let clone;
  if (med instanceof HTMLVideoElement) { clone = document.createElement("video"); clone.muted = true; clone.loop = true; clone.playsInline = true; clone.controls = true; clone.setAttribute("muted", ""); clone.poster = med.poster || ""; med.querySelectorAll("source").forEach(s => clone.appendChild(s.cloneNode())); clone.currentTime = med.currentTime || 0; clone.play().catch(() => {}) }
  else if (med instanceof HTMLImageElement) { clone = new Image(); clone.alt = o.q.t; clone.src = med.dataset.full || med.currentSrc || med.src }
  else { clone = document.createElement("canvas"); clone.width = med.width; clone.height = med.height; clone.getContext("2d").drawImage(med, 0, 0) }
  st.appendChild(clone);
  const cap = document.createElement("div"); cap.className = "hxcap";
  cap.innerHTML = `<span>${pad(o.n + 1)} / ${pad(o.g.items.length)}</span><span></span><span>${o.ar >= 1 ? "LANDSCAPE" : "PORTRAIT"} · ${o.q.filler ? "PLACEHOLDER" : (o.media instanceof HTMLVideoElement ? "VIDEO" : "STILL")}</span>`;
  cap.children[1].textContent = o.q.t;
  const cb = document.createElement("button"); cb.className = "hxcl"; cb.type = "button"; cb.textContent = "CLOSE ✕  ESC"; cb.setAttribute("aria-label", "Close project view");
  ov.append(st, cap, cb);
  if (o.q.pid) { const a = document.createElement("a"); a.className = "hxgo"; a.href = "#project-" + o.q.pid; a.textContent = "FULL PROJECT →"; a.addEventListener("click", () => close(true)); ov.appendChild(a) }
  document.body.appendChild(ov); exEl = ov; ex = {o, ov, st, cb, fx, fy, fw, fh, busy: true, key: null};
  hs.setAttribute("inert", ""); o.el.style.visibility = "hidden"; setHover(null); setNative(false); items.forEach(sync);
  const E = "cubic-bezier(.2,.75,.15,1)", a0 = st.animate([{transform: `translate(${r0.left - fx}px,${r0.top - fy}px) scale(${r0.width / fw},${r0.height / fh})`}, {transform: "none"}], {duration: reduce ? 1 : 850, easing: E, fill: "both"});
  ov.animate([{background: "rgba(0,0,0,0)"}, {background: "rgba(0,0,0,.92)"}], {duration: reduce ? 1 : 600, fill: "both"});
  [cap, cb, ov.querySelector(".hxgo")].forEach((e, i) => e && e.animate([{opacity: 0, transform: "translateY(10px)"}, {opacity: 1, transform: "none"}], {duration: reduce ? 1 : 500, delay: reduce ? 0 : 380 + i * 60, fill: "both", easing: "ease-out"}));
  a0.onfinish = () => { if (ex) ex.busy = false }; cb.focus({preventScroll: true});
  cb.onclick = () => close(); ov.addEventListener("click", e => { if (e.target === ov) close() });
  ov.addEventListener("wheel", e => e.preventDefault(), {passive: false}); ov.addEventListener("touchmove", e => { if (e.target === ov || e.target.closest(".hxcap")) e.preventDefault() }, {passive: false});
  ex.key = e => { if (e.key === "Escape") { e.stopPropagation(); close() } else if (e.key === "Tab") { const f = [...ov.querySelectorAll("button,a[href]")]; if (!f.length) return; const i = f.indexOf(document.activeElement); e.preventDefault(); f[(i + (e.shiftKey ? -1 : 1) + f.length) % f.length].focus() } };
  addEventListener("keydown", ex.key, true);
}
function close(instant) {
  if (!ex || ex.closing) return; const e = ex; e.closing = true; removeEventListener("keydown", e.key, true);
  const o = e.o, r1 = o.el.getBoundingClientRect(), done = () => { o.el.style.visibility = ""; e.ov.remove(); hs.removeAttribute("inert"); ex = null; exEl = null; items.forEach(sync); if (!instant) o.el.focus({preventScroll: true}) };
  if (instant || reduce) return done();
  e.ov.querySelectorAll(".hxcap,.hxcl,.hxgo").forEach(n => n.animate([{opacity: 1}, {opacity: 0}], {duration: 200, fill: "both"}));
  e.ov.animate([{background: "rgba(0,0,0,.92)"}, {background: "rgba(0,0,0,0)"}], {duration: 650, fill: "both"});
  const a = e.st.animate([{transform: "none"}, {transform: `translate(${r1.left - e.fx}px,${r1.top - e.fy}px) scale(${r1.width / e.fw},${r1.height / e.fh})`}], {duration: 720, easing: "cubic-bezier(.65,0,.2,1)", fill: "both"});
  a.onfinish = done;
}
addEventListener("hashchange", () => close(true));

/* ---------- 9. heading: entrance, timecode, scramble, fit ---------- */
const hh = $(".hxH"), tc = $(".hxtc"), scr = [];
function fit() { if (!hh) return; const big = hh.querySelector(".hxP"); hh.style.removeProperty("--hp"); big.style.width = "max-content"; const w = big.getBoundingClientRect().width, av = hh.clientWidth - parseFloat(getComputedStyle(hh).paddingLeft) * 2; big.style.width = ""; if (w > av) hh.style.setProperty("--hp", (parseFloat(getComputedStyle(big).fontSize) * av / w * .985).toFixed(1) + "px") }
if (hh) {
  document.fonts.ready.then(fit); addEventListener("resize", fit); fit();
  hy.querySelectorAll("[data-scr]").forEach(e => scr.push({e, txt: e.textContent, t0: -1}));
  if (reduce) hy.classList.add("in"); else new IntersectionObserver((es, ob) => es.forEach(q => { if (q.isIntersecting) { hy.classList.add("in"); scr.forEach((s, i) => s.t0 = performance.now() + 500 + i * 160); ob.disconnect() } }), {threshold: .2}).observe(hy);
}
const hud = {xy: $(".hxxy"), pg: $(".hxpg i"), cnt: $(".hxcnt")};
if (hud.cnt) hud.cnt.textContent = pad(items.length, 3) + " FRAMES";

/* ---------- 10. ASCII glitch clusters on #hn (existing effect, same canvas) ---------- */
const hg = [];
function gNew(init) { const cs = 10, w = 2 + (Math.random() * 5 | 0), h = 1 + (Math.random() * 3 | 0); return {cs, w, h, x: Math.round(Math.random() * HW / cs) * cs, y: Math.round(Math.random() * HH / cs) * cs, life: 900 + Math.random() * 2600, t: init ? Math.random() * 1500 : 0, c: Array.from({length: w * h}, () => Math.random() < .65 ? ch() : "")} }

/* ---------- 11. the one frame function (called from the master loop) ---------- */
let tcT = 0, hudT = 0, wasOn = true, gT = 0;
function frame(t) {
  const hr = hs.getBoundingClientRect(), IH = innerHeight, on = hr.bottom > -60 && hr.top < IH + 60;
  if (!on) { if (wasOn) { secOn = false; wasOn = false; items.forEach(sync); setNative(false); setHover(null) } return }
  if (!wasOn || !secOn) { secOn = true; wasOn = true; items.forEach(sync) }
  const T = t * .001, dt = clamp((t - (lastT || t)) / 16.667, .25, 3); lastT = t;
  const inHs = !coarse && !drag && !ex && M.x > hr.left && M.x < hr.right && M.y > hr.top && M.y < hr.bottom;
  let act = null;
  for (const p of G) {
    const r = p.vp.getBoundingClientRect(); p.r = r; p.ox = r.left - hr.left; p.oy = r.top - hr.top; p.on = r.bottom > -80 && r.top < IH + 80;
    p.inP = inHs && M.x >= r.left && M.x <= r.right && M.y >= r.top && M.y <= r.bottom; if (p.inP) act = p;
  }
  if (!coarse && !kbd && !ex && !drag) setHover(act ? pick(act, M.x - act.r.left, M.y - act.r.top) : null);
  if (act) hudP = act; else if (kbd && kbdP) hudP = kbdP;
  for (const p of G) {
    if (!p.on) continue;
    const {CX, CY, SW, SH, r} = p, spx = M.x - r.left, spy = M.y - r.top, hp = hov && hov.g === p;
    /* camera: the pointer position over the field maps LINEARLY onto the whole layout of EVERY panel (no dead zone, no hold, no panel gating),
       so moving the cursor sweeps the complete collection into view in both parts at once. The panel then follows with a critically damped
       spring: immediate response, smooth acceleration / deceleration, no overshoot. */
    const aim = (S, u) => { S.t = clamp((u - HC.edge) / (1 - 2 * HC.edge), 0, 1) * S.r };
    const follow = S => { /* exact-ish critically damped integration, sub-stepped so it stays stable at any frame rate */
      const w = HC.omega / 60, n = Math.ceil(dt / .75), h = dt / n;
      for (let i = 0; i < n; i++) { S.v += (w * w * (S.t - S.p) - 2 * w * S.v) * h; S.v = clamp(S.v, -HC.vmax, HC.vmax); S.p += S.v * h }
    };
    const coast = S => { S.v *= Math.pow(.94, dt); if (Math.abs(S.v) < .02) S.v = 0; S.p += S.v * dt };
    if (!ex) {
      if (drag && drag.p === p) { CX.v = 0; CY.v = 0 }
      else if (coarse) {
        coast(CX); CY.v = 0; CY.t = CY.r * clamp((IH - r.top) / (IH + r.height), 0, 1); CY.p += (CY.t - CY.p) * kx(.08, dt); /* touch: drag + inertia; vertical travel follows the page scroll through the field */
      } else {
        if (!kbd && inHs) { aim(CX, (M.x - hr.left) / hr.width); aim(CY, clamp((spy) / SH, 0, 1)) }
        follow(CX); follow(CY);
      }
      for (const S of [CX, CY]) { if (S.p < 0) { S.p = 0; S.v = 0 } else if (S.p > S.r) { S.p = S.r; S.v = 0 } }
    }
    const pr = clamp((IH - r.top) / (IH * .85), 0, 1), cxs = SW / 2, cys = SH / 2, lk = p.lk, ke = kx(.12, dt), kh = kx(.1, dt), kp = kx(.08, dt);
    /* items */
    for (const o of p.items) {
      if (o.lx !== o.bx || o.ly !== o.by) { o.lx += (o.bx - o.lx) * ke; o.ly += (o.by - o.ly) * ke; if (Math.abs(o.bx - o.lx) < .05 && Math.abs(o.by - o.ly) < .05) { o.lx = o.bx; o.ly = o.by } }
      const sx = o.lx - CX.p - CX.v * LAG[o.L] * lk, sy0 = o.ly - CY.p - CY.v * LAG[o.L] * .8 * lk;
      if (outside(o, p, sx, sy0)) { if (o.vis) { o.vis = false; o.el.style.visibility = "hidden"; setNear(o, false) } continue }
      if (!o.vis) { o.vis = true; if (o !== (ex && ex.o)) o.el.style.visibility = ""; setNear(o, true) }
      if (ex && ex.o === o) continue;
      o.a = reduce ? 1 : smo(clamp((pr * 1.6 - o.dl) / .6, 0, 1));
      const fx = reduce ? 0 : Math.sin(T * o.s1 + o.p1) * o.a1, fy = reduce ? 0 : Math.cos(T * o.s2 + o.p2) * o.a2, fz = reduce ? 0 : Math.sin(T * o.s3 + o.p3) * 30;
      o.hv += ((o === hov ? 1 : 0) - o.hv) * kh;
      /* neighbours of the hovered frame slide away a little and drop behind it */
      let pushX = 0, pushY = 0, back = 0;
      if (hp && o !== hov) {
        const dx = o.cx - hov.cx, dy = o.cy - hov.cy, lx = (o.aw + hov.aw) * .55, ly = (o.ah + hov.ah) * .55, q = Math.max(Math.abs(dx) / lx, Math.abs(dy) / ly);
        if (q < 1) { const e = 1 - q, d = Math.hypot(dx, dy) || 1; pushX = dx / d * e * 26; pushY = dy / d * e * 26; back = e }
      }
      o.pu += (pushX - o.pu) * kp; o.pv += (pushY - o.pv) * kp; o.bk += (back - o.bk) * kp;
      let mx = 0, my = 0; if (o.hv > .01 && p.inP) { mx = clamp((spx - o.cx) * .06, -14, 14) * o.hv; my = clamp((spy - o.cy) * .06, -14, 14) * o.hv }
      const zb = ZL[o.L] + o.u * 40 + fz - o.bk * 150, z = zb + (ZH - zb) * smo(o.hv) - (1 - o.a) * 320, f = (P - z) / P, scx = sx + fx + o.pu + mx, scy = sy0 + fy + o.pv + my;
      o.cx = scx; o.cy = scy; o.sc = P / (P - z) * (1 + o.hv * .05);
      const tx = cxs + (scx - cxs) * f - o.w / 2, ty = cys + (scy - cys) * f - o.h / 2 + (1 - o.a) * 70;
      const op = o.a.toFixed(3); if (op !== o.oa) { o.oa = op; o.el.style.opacity = op } const zi = Math.round(1000 + z); if (zi !== o.zi) { o.zi = zi; o.el.style.zIndex = zi }
      o.el.style.transform = `translate3d(${tx.toFixed(2)}px,${ty.toFixed(2)}px,${z.toFixed(1)}px) rotateZ(${(Math.sin(T * o.s1 * .7 + o.p3) * 2.4).toFixed(2)}deg) rotateY(${(Math.sin(T * o.s2 * .8 + o.p1) * 6 + clamp(CX.v * .35, -12, 12) * (o.L + 1) / 2).toFixed(2)}deg) rotateX(${(Math.cos(T * o.s3 + o.p2) * 2.5 - clamp(CY.v * .3, -10, 10) * (o.L + 1) / 2).toFixed(2)}deg) scale(${(1 + o.hv * .05).toFixed(3)})`;
    }
  }
  /* hover tracking rectangle */
  if (hov && !ex) { /* the tracking rectangle glides from frame to frame instead of teleporting */
    const W = hov.w * 1.06, H = hov.h * 1.06, X = hov.g.ox + hov.cx - W / 2, Y = hov.g.oy + hov.cy - H / 2;
    if (!tk.on) { tk.on = true; tk.x = X; tk.y = Y; tk.w = W; tk.h = H } else { const k = kx(.2, dt); tk.x += (X - tk.x) * k; tk.y += (Y - tk.y) * k; tk.w += (W - tk.w) * k; tk.h += (H - tk.h) * k }
    if (Math.abs(tk.w - tk.sw) > .25 || Math.abs(tk.h - tk.sh) > .25) { tk.sw = tk.w; tk.sh = tk.h; trk.style.width = tk.w.toFixed(1) + "px"; trk.style.height = tk.h.toFixed(1) + "px" }
    trk.style.transform = `translate3d(${tk.x.toFixed(2)}px,${tk.y.toFixed(2)}px,0)`; trk.classList.add("on")
  } else { trk.classList.remove("on"); tk.on = false }
  /* HUD + heading micro-animation (throttled) */
  if (t - hudT > 50) { hudT = t; const C = hudP.CX, CYh = hudP.CY; if (hud.xy) hud.xy.textContent = `X +${pad(Math.round(C.p), 4)}  Y +${pad(Math.round(CYh.p), 4)}  V ${C.v < 0 ? "-" : "+"}${Math.abs(C.v).toFixed(1).padStart(4, "0")}`; if (hud.pg) hud.pg.style.cssText = `width:${Math.max(4, hudP.SW / hudP.worldW * 100).toFixed(1)}%;transform:translateX(${C.r ? (C.p / C.r * (hudP.worldW / hudP.SW - 1) * 100).toFixed(1) : 0}%)` }
  if (tc && t - tcT > 40) { tcT = t; const s = t / 1000; tc.textContent = `TC ${pad(s / 3600 | 0)}:${pad(s / 60 % 60 | 0)}:${pad(s % 60 | 0)}:${pad((s % 1) * 24 | 0)}` }
  const now = performance.now();
  for (const s of scr) { if (s.t0 < 0) continue; const p = (now - s.t0) / 700; if (p >= 1) { if (s.e.textContent !== s.txt) s.e.textContent = s.txt; continue } if (p < 0) { s.e.textContent = ""; continue } s.e.textContent = [...s.txt].map((c, i) => c === " " || i < p * s.txt.length ? c : ch()).join("") }
  setNative(inHs);
  /* ASCII clusters */
  if (reduce) { hx.clearRect(0, 0, HW, HH); return } if (t - gT < 48) return; gT = t; hx.clearRect(0, 0, HW, HH);
  hx.font = '10px "TabloID Pxl Mono Fat","Space Mono",monospace'; hx.textBaseline = "top"; hx.fillStyle = "#fff";
  for (let i = 0; i < hg.length; i++) { const g = hg[i]; g.t += 48; if (g.t > g.life) { hg[i] = gNew(); continue } const p = g.t / g.life, al = Math.min(1, p * 6, (1 - p) * 4) * .5;
    for (let k = 0; k < g.c.length; k++) { if (Math.random() < .04) g.c[k] = Math.random() < .65 ? ch() : ""; if (!g.c[k]) continue; hx.globalAlpha = al; hx.fillText(g.c[k], g.x + (k % g.w) * g.cs * .85, g.y + ((k / g.w) | 0) * g.cs * 1.05) } }
  hx.globalAlpha = 1;
}
let rq = 0; const ro = new ResizeObserver(() => { cancelAnimationFrame(rq); rq = requestAnimationFrame(layout) }); ro.observe(hs); G.forEach(p => ro.observe(p.vp));
layout();
window.HYB = {frame, config: HC, destroy() { ro.disconnect(); wio.disconnect(); document.removeEventListener("visibilitychange", onVis); close(true); window.HYB = null }};
})();
