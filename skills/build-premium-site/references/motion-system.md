# Motion System Reference

Copy-paste-ready patterns for the $50k motion spine. These are the exact working versions proven across real builds. The stack is plain HTML, CSS, and JS with GSAP from CDN. No framework, no build step. Reuse these verbatim, then layer the signature move and the section recipes on top.

The golden rules live at the bottom. Read them once; they are why the animations do not break.

---

## 1. The libraries (CDN)

Put these before your own script, at the end of `<body>`. Pin the versions.

```html
<script src="https://cdn.jsdelivr.net/npm/gsap@3.13.0/dist/gsap.min.js"></script>
<script src="https://cdn.jsdelivr.net/npm/gsap@3.13.0/dist/ScrollTrigger.min.js"></script>
<script src="https://cdn.jsdelivr.net/npm/gsap@3.13.0/dist/SplitText.min.js"></script>
<script src="https://cdn.jsdelivr.net/npm/lenis@1.1.14/dist/lenis.min.js"></script>
<script src="js/main.js"></script>
```

All GSAP plugins (ScrollTrigger, SplitText) are free. Lenis is the smooth-scroll engine. Fonts load separately from Fontshare or Google Fonts in the `<head>`, with `preconnect`.

---

## 2. The static / no-GSAP fallback (wrap everything in it)

If a CDN is down, `gsap` is undefined and any motion code throws, leaving the page hidden behind the fonts gate forever. Guard first. Everything else in `main.js` lives inside the `else`.

```js
if (!window.gsap || !window.ScrollTrigger) {
  // Libraries failed to load: show everything settled and readable, then stop.
  document.documentElement.classList.add("is-static", "is-ready");
} else {

  gsap.registerPlugin(ScrollTrigger, SplitText);

  const isTouch = window.matchMedia("(hover: none)").matches;
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ... all motion code goes here ... */

} // end of the GSAP-available branch
```

Pair it with CSS so `is-static` reveals the page and settles every animated element:

```css
/* Content is hidden until real fonts load (the fonts gate). */
main, footer, .nav { visibility: hidden; }
html.is-ready main, html.is-ready footer, html.is-ready .nav { visibility: visible; }

/* Static fallback: libraries failed, show everything motionless and readable. */
html.is-static main, html.is-static footer, html.is-static .nav { visibility: visible; }
html.is-static .preloader { display: none; }
html.is-static [data-reveal] { opacity: 1; transform: none; }
```

The site must always render. A dead CDN degrades to a clean static page, never a blank one.

---

## 3. The fonts gate

The display type IS the layout. Splitting or revealing it against fallback fonts mis-measures every SplitText char and shifts layout. Keep content `visibility: hidden` in CSS and boot all motion only after fonts are ready. Race a ~2500ms timeout so a broken font CDN cannot hold the site hostage.

```js
Promise.race([
  document.fonts ? document.fonts.ready : Promise.resolve(),
  new Promise((resolve) => setTimeout(resolve, 2500)),
]).then(() => {
  document.documentElement.classList.add("is-ready"); // CSS reveals content
  initMotion();                                        // all animation boots here
});
```

---

## 4. Lenis smooth scroll wired to ScrollTrigger

Lenis drives the smooth feel; ScrollTrigger must read from it. Skip it entirely for reduced motion (native scroll respects the user).

```js
let lenis = null;
if (!reduceMotion && typeof Lenis !== "undefined") {
  lenis = new Lenis({
    duration: 1.2,
    easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
  });
  lenis.on("scroll", ScrollTrigger.update);
  gsap.ticker.add((time) => lenis.raf(time * 1000));
  gsap.ticker.lagSmoothing(0);
}
```

Lock scroll while a preloader plays, so the opener scrub never races the intro:

```js
document.documentElement.classList.add("is-locked"); // CSS: overflow hidden
if (lenis) lenis.stop();
// ...when the preloader lifts:
document.documentElement.classList.remove("is-locked");
if (lenis) lenis.start();
```

```css
html.is-locked, html.is-locked body { overflow: hidden; }
```

---

## 5. The reduced-motion guard

Detect it once, and at the end of `initMotion` snap every animated element to its final, readable state with zero motion. Never leave a reduced-motion user staring at a hidden element.

```js
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

// ...at the end of initMotion():
if (reduceMotion) {
  gsap.set("[data-reveal], .stat, .cta", { autoAlpha: 1, y: 0, clearProps: "transform" });
  gsap.set(".hero__overlay", { opacity: 1 });
  gsap.set(".hero__video", { scale: 1, filter: "none" });
  gsap.set(splitChars, { yPercent: 0 });   // whatever SplitText produced
  gsap.set(manifestoWords, { opacity: 1 });
}
```

Also branch major behavior with `gsap.matchMedia()` so mobile and reduced-motion get their own path (see rule on mobile below).

---

## 6. Recipe: staggered SplitText line reveal with mask

The signature entrance. Split into lines and chars, mask at the line level (span-level overflow leaks chars when a headline wraps), start chars pushed down, stagger them up on heavy easing.

```js
const split = new SplitText(".hero__line", { type: "lines,chars", mask: "lines" });
gsap.set(split.chars, { yPercent: 110 });

gsap.to(split.chars, {
  yPercent: 0,
  duration: 1,
  stagger: 0.02,
  ease: "power4.out",
  scrollTrigger: { trigger: ".hero", start: "top 65%" },
});
```

Word-by-word manifesto scrub (each word fades up as it passes the middle of the viewport):

```js
const words = new SplitText("#manifestoText", { type: "words", wordsClass: "word" });
gsap.to(words.words, {
  opacity: 1,
  stagger: 0.06,
  ease: "none",
  scrollTrigger: { trigger: "#manifesto", start: "top 70%", end: "center 40%", scrub: 0.6 },
});
```

```css
.manifesto__text .word { opacity: 0.12; } /* dim until revealed */
```

---

## 7. Recipe: section reveal on scroll

The workhorse. Mark elements with `data-reveal` in HTML, start them offset in CSS, animate on entry.

```css
[data-reveal] { opacity: 0; transform: translateY(30px); }
```

```js
document.querySelectorAll("[data-reveal]").forEach((el) => {
  gsap.to(el, {
    opacity: 1,
    y: 0,
    duration: 1,
    ease: "power3.out",
    scrollTrigger: { trigger: el, start: "top 85%" },
  });
});
```

Staggered group version (rows that cascade in):

```js
gsap.from(".stat", {
  y: 60, opacity: 0, duration: 1, stagger: 0.12, ease: "power3.out",
  scrollTrigger: { trigger: ".stats__grid", start: "top 80%" },
});
```

---

## 8. Recipe: parallax

Cheap, powerful depth. Animate transform only, tie it to scrub.

```js
gsap.fromTo(".hero__media img",
  { yPercent: -12 },
  {
    yPercent: 12,
    ease: "none",
    scrollTrigger: { trigger: ".hero", start: "top bottom", end: "bottom top", scrub: true },
  }
);
```

Layered parallax: give background, midground, and foreground different `yPercent` ranges on the same scrub so they separate in depth.

---

## 9. Recipe: number count-ups

Animate a plain object and write its value to the DOM. Supports decimals and suffixes.

```js
document.querySelectorAll(".stat__num").forEach((el) => {
  const target = parseFloat(el.dataset.count);
  const decimals = parseInt(el.dataset.decimals || "0", 10);
  const obj = { val: 0 };
  gsap.to(obj, {
    val: target,
    duration: 1.8,
    ease: "power2.out",
    scrollTrigger: { trigger: el, start: "top 85%" },
    onUpdate: () => { el.textContent = obj.val.toFixed(decimals); },
  });
});
```

```html
<span class="stat__num" data-count="2.1" data-decimals="1">0</span>
```

Make one number tell the story (for example a hard "0" that IS the positioning). Use `font-variant-numeric: tabular-nums` so digits do not jitter as they roll.

---

## 10. Recipe: pinned scroll-scrubbed section

Pin a section and drive a timeline off scroll progress. This is the backbone of scrollytelling.

```js
const tl = gsap.timeline({
  scrollTrigger: {
    trigger: "#stage",
    start: "top top",
    end: "+=200%",            // how much scroll the beat takes
    pin: true,
    scrub: true,
    anticipatePin: 1,
    invalidateOnRefresh: true,
    onToggle: (self) => {
      // compositor hint only while pinned
      document.querySelector("#stage").style.willChange = self.isActive ? "transform" : "auto";
    },
  },
});

tl.fromTo(".layer-a", { autoAlpha: 0 }, { autoAlpha: 1, duration: 8 }, 0)
  .fromTo(".layer-b", { yPercent: 20 }, { yPercent: 0, duration: 10 }, 4);
```

Give a pinned section a vertical budget: header plus content plus meta must fit inside 100vh at 1440x840 and 1280x720, or it clips.

---

## 11. Recipe: scroll-scrubbed video ("watch it transform as you scroll")

Drive `video.currentTime` from scroll progress so the product assembles or transforms as the user scrolls. Guards matter: seek only when frame data exists, lerp toward the target so it glides, and never trap scroll on mobile.

```js
const video = document.getElementById("setupVideo"); // <video muted playsinline preload="auto">
let vDur = 0, target = 0, current = 0, active = false;

video.addEventListener("loadedmetadata", () => {
  if (isFinite(video.duration)) vDur = video.duration;
});

// Blob-load so seeking is instant and smooth on desktop.
fetch(video.currentSrc || video.src)
  .then((r) => (r.ok ? r.blob() : Promise.reject()))
  .then((b) => {
    const t = video.currentTime || 0;
    video.addEventListener("loadeddata", () => {
      if (isFinite(video.duration)) vDur = video.duration;
      try { video.currentTime = Math.max(t, 0.001); } catch (e) {}
    }, { once: true });
    video.src = URL.createObjectURL(b);
    video.load();
  })
  .catch(() => { /* stream from disk instead, scrub still works */ });

// Lerped seek: scroll sets a target, the ticker glides currentTime to it.
gsap.ticker.add(() => {
  if (!active || !vDur) return;
  current += (target - current) * 0.2;
  if (Math.abs(target - current) < 0.002) current = target;
  if (video.readyState >= 1 && !video.seeking &&
      Math.abs(video.currentTime - current) > 0.033) {
    video.currentTime = current;
  }
});

// Pin the stage ONLY on desktop with motion allowed; mobile plays once, never pins.
const mm = gsap.matchMedia();
mm.add("(min-width: 821px) and (prefers-reduced-motion: no-preference)", () => {
  ScrollTrigger.create({
    trigger: "#moveStage",
    start: "top top",
    end: "+=200%",
    pin: true,
    scrub: true,
    anticipatePin: 1,
    invalidateOnRefresh: true,
    onToggle: (self) => { active = self.isActive; },
    onUpdate: (self) => { if (vDur) target = self.progress * Math.max(0, vDur - 0.08); },
  });
});
```

For 60+ frame product spins where `currentTime` scrubbing still stutters, prefer the flipbook approach: preload a webp image sequence and draw the mapped frame to a `<canvas>` in `onUpdate`. See `references/signature-moves.md`.

---

## 12. Recipe: velocity-reactive marquee

A word band that drifts steadily and speeds up with scroll velocity, then settles heavy. Direction never flips; only urgency changes.

```js
if (!reduceMotion) {
  const loops = [...document.querySelectorAll(".marquee__track")].map((trk) =>
    trk.classList.contains("marquee__track--reverse")
      ? gsap.fromTo(trk, { xPercent: -50 }, { xPercent: 0, duration: 28, ease: "none", repeat: -1 })
      : gsap.to(trk, { xPercent: -50, duration: 28, ease: "none", repeat: -1 })
  );
  const drift = { v: 1 };
  ScrollTrigger.create({
    start: 0, end: "max",
    onUpdate: (self) => {
      const targetV = gsap.utils.clamp(1, 3.5, 1 + Math.abs(self.getVelocity()) / 900);
      if (targetV > drift.v) {
        drift.v = targetV;
        gsap.to(drift, { v: 1, duration: 1.4, ease: "power3", overwrite: true,
          onUpdate: () => loops.forEach((t) => t.timeScale(drift.v)) });
      }
    },
  });
}
```

The track must contain the text twice back to back so the `-50%` loop is seamless.

---

## 13. Mobile is not desktop shrunk

Branch behavior with `gsap.matchMedia()`. Give mobile a real plan: shorter pins, stacked fallbacks for horizontal galleries, no custom cursor on touch, no scroll-scrub video pin.

```js
const mm = gsap.matchMedia();
mm.add("(min-width: 769px)", () => { /* full pins, horizontal gallery, cursor */ });
mm.add("(max-width: 768px)",  () => { /* stacked reveals, no pins that could trap scroll */ });
```

---

## Golden rules (the reasons nothing breaks)

1. **`fromTo`, never `to`, inside scrubbed timelines**, with `invalidateOnRefresh: true`. On refresh, ScrollTrigger re-records `to()` start values from the live DOM, which bakes mid-scrub states in. `fromTo` states are explicit.
2. **Animate transform, opacity, and clip-path. Never animate layout** (width, height, top, left, margin). Layout properties thrash and drop frames; the three above stay on the compositor at 60fps.
3. **SplitText with `mask: "lines"`** (type `lines,chars`). Span-level `overflow: hidden` leaks chars whenever a headline wraps.
4. **SVG masks scale as vectors.** Animate the `<text>` inside the SVG via `svgOrigin`, never CSS-scale the rasterized layer. A 45x zoom on a raster aliases into jagged edges.
5. **`will-change` discipline.** Apply it from JS only while a section is pinned or actively animating, and remove it after (`onToggle`). Leaving it on everything eats memory and can hurt more than it helps.
6. **Never trap scroll.** Every pin must be scrollable past. Test that the user can always reach the footer. On mobile, drop pins that could trap.
7. **Reversibility.** Every scrub stage must play backward cleanly. Test up-scroll as much as down-scroll.
8. **Transform-origin gotchas.** Set `transform-origin` (or `svgOrigin`) explicitly before scaling or rotating, and re-set it on `ScrollTrigger.refresh` if it depends on measured geometry, or the pivot drifts after a resize.
9. **Legibility ahead of type.** Darken overlays BEFORE text lands, and check contrast against every frame of a video loop, not just the first.
10. **Pinned sections have a vertical budget.** Everything must fit 100vh at 1440x840 and 1280x720, or it clips on laptops.
