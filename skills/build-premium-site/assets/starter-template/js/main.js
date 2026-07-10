/* ============ VANTA · Motion System ============ */

/* ---------- Static / no-GSAP fallback ----------
   If a CDN is down and GSAP or ScrollTrigger never loaded, do not run any of
   the motion code (it would throw and leave the page hidden behind the fonts
   gate forever). Instead flag html.is-static so the CSS shows everything
   settled and readable, and stop here. The site always renders. */
if (!window.gsap || !window.ScrollTrigger) {
  document.documentElement.classList.add("is-static", "is-ready");
} else {

gsap.registerPlugin(ScrollTrigger, SplitText);

const isTouch = window.matchMedia("(hover: none)").matches;
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/* ---------- Smooth scroll (Lenis) ---------- */
let lenis = null;
if (!reduceMotion && typeof Lenis !== "undefined") {
  lenis = new Lenis({ duration: 1.2, easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)) });
  lenis.on("scroll", ScrollTrigger.update);
  gsap.ticker.add((time) => lenis.raf(time * 1000));
  gsap.ticker.lagSmoothing(0);
}

/* Scroll stays held until the preloader lifts · the hero scrub must never race the intro */
document.documentElement.classList.add("is-locked");
if (lenis) lenis.stop();

/* ---------- Custom cursor ---------- */
if (!isTouch) {
  const cursor = document.getElementById("cursor");
  const follower = document.getElementById("cursorFollower");
  const xTo = gsap.quickTo(cursor, "x", { duration: 0.12, ease: "power2.out" });
  const yTo = gsap.quickTo(cursor, "y", { duration: 0.12, ease: "power2.out" });
  const fxTo = gsap.quickTo(follower, "x", { duration: 0.45, ease: "power2.out" });
  const fyTo = gsap.quickTo(follower, "y", { duration: 0.45, ease: "power2.out" });
  window.addEventListener("mousemove", (e) => {
    xTo(e.clientX); yTo(e.clientY);
    fxTo(e.clientX); fyTo(e.clientY);
  });
  document.querySelectorAll("a, [data-hover], .property").forEach((el) => {
    el.addEventListener("mouseenter", () => follower.classList.add("is-hover"));
    el.addEventListener("mouseleave", () => follower.classList.remove("is-hover"));
  });
}

/* ---------- Fonts gate ----------
   The display type IS the layout: revealing or splitting it against fallback
   fonts causes layout shift and mis-measured SplitText chars. Content stays
   visibility:hidden (see CSS) and all motion boots once real glyphs exist.
   The 2.5s race keeps a broken font CDN from holding the site hostage. */
Promise.race([
  document.fonts.ready,
  new Promise((resolve) => setTimeout(resolve, 2500)),
]).then(() => {
  document.documentElement.classList.add("is-ready");
  initMotion();
});

function initMotion() {

  /* ---------- Preloader ---------- */
  const preloader = document.getElementById("preloader");
  const countEl = document.getElementById("preloaderCount");

  const unlock = () => {
    document.documentElement.classList.remove("is-locked");
    if (lenis) lenis.start();
  };

  const introTl = gsap.timeline({
    onComplete: () => {
      preloader.style.display = "none";
      ScrollTrigger.refresh();
    },
  });

  const counter = { val: 0 };
  introTl
    .to(counter, {
      val: 100,
      duration: 1.6,
      ease: "power2.inOut",
      onUpdate: () => { countEl.textContent = String(Math.round(counter.val)).padStart(2, "0"); },
    })
    .to(".preloader__letter", {
      y: 0,
      duration: 0.9,
      stagger: 0.06,
      ease: "power4.out",
    }, "-=1.0")
    .to(preloader, {
      yPercent: -100,
      duration: 1.0,
      ease: "power4.inOut",
      delay: 0.35,
      onComplete: unlock,
    });

  /* ---------- Hero entrance: the held breath ----------
     On land only the ink stencil exists · the video lives inside the letters.
     The cue finishes inside the preloader lift, so by the time scroll unlocks
     the scrub timeline owns it outright. */
  /* mask:"lines" clips per WRAPPED line · a span-level overflow:hidden leaks
     chars into view whenever the headline wraps (e.g. extreme zoom levels) */
  const heroSplit = new SplitText(".hero__line", { type: "lines,chars", mask: "lines" });
  gsap.set(heroSplit.chars, { yPercent: 110 });

  introTl
    .to("#heroScroll", {
      autoAlpha: 1,
      y: 0,
      duration: 0.9,
      ease: "power3.out",
    }, "-=0.9")
    .to(".hero__video", {
      scale: 1,
      duration: 2.2,
      ease: "power2.out",
    }, "-=0.85");

  /* ---------- Hero: pinned cinematic scrub ----------
     Stage 1 flies THROUGH the wordmark: the ink stencil (video inside the
     letterforms) scales up with transform-origin inside the counter of the
     first A. A crossfade near the top of the zoom guarantees no edge pop ·
     on portrait phones the A's counter can never cover the viewport, so the
     fade runs earlier and does the exit. Stages 2-4 are unchanged.
     Everything is fromTo: invalidateOnRefresh re-records to() starts from the
     live DOM, which would bake mid-scrub states in on any refresh. */
  const stencil = document.getElementById("heroStencil");
  const stencilText = document.getElementById("stencilText");
  const heroMedia = document.getElementById("heroMedia");

  function setStencilOrigin() {
    const b = stencilText.getBBox();
    /* first A of VANTA: its counter sits ~29% across the word, ~45% down.
       svgOrigin: the zoom scales the <text> inside the mask, so the letterforms
       re-render as vectors every frame instead of magnifying a cached raster. */
    gsap.set(stencilText, {
      svgOrigin: (b.x + b.width * 0.29) + " " + (b.y + b.height * 0.45),
    });
  }
  setStencilOrigin();
  ScrollTrigger.addEventListener("refresh", setStencilOrigin);

  const line1 = document.getElementById("heroLine1");
  const heroChars1 = heroSplit.chars.filter((c) => line1.contains(c));
  const heroChars2 = heroSplit.chars.filter((c) => !line1.contains(c));

  function buildHeroScrub(o) {
    const heroTl = gsap.timeline({
      scrollTrigger: {
        trigger: "#hero",
        start: "top top",
        end: () => "+=" + Math.round(window.innerHeight * o.endFactor),
        pin: true,
        scrub: 0.9,
        invalidateOnRefresh: true,
        anticipatePin: 1,
        onToggle: (self) => {
          /* compositor hints only while the hero owns the viewport
             (the stencil's own transform is static now · only its alpha animates) */
          stencil.style.willChange = self.isActive ? "opacity" : "auto";
          heroMedia.style.willChange = self.isActive ? "transform" : "auto";
        },
      },
    });

    heroTl
      /* Stage 1 (0-35%): through the wordmark · the <text> scales inside the
         mask (vector-sharp at any zoom); the stencil div itself only fades */
      .fromTo(stencilText,
        { scale: 1 },
        { scale: o.maxScale, duration: 35, ease: "power2.inOut" }, 0)
      .fromTo(stencil,
        { autoAlpha: 1 },
        { autoAlpha: 0, duration: o.fadeDur, ease: "power1.in", immediateRender: false }, o.fadeAt)
      /* letters glow at land (CSS holds 1.35/1.05), easing to none through the zoom */
      .fromTo(".hero__video",
        { filter: "brightness(1.35) contrast(1.05)" },
        { filter: "brightness(1) contrast(1)", duration: 30, ease: "power2.out", immediateRender: false }, 5)
      .fromTo("#heroScroll",
        { autoAlpha: 1 },
        { autoAlpha: 0, duration: 12, ease: "none", immediateRender: false }, 0)
      .fromTo(heroMedia,
        { scale: 1 },
        { scale: 1.08, duration: 30, ease: "power1.inOut" }, 0)
      /* frame fully committed to ink well before the headline lands */
      .fromTo(".hero__overlay",
        { opacity: 0.75 },
        { opacity: 1, duration: 24, ease: "none" }, 0)

      /* Stage 2 (30-65%): the claim · label, then the headline lands line by line */
      .fromTo(".hero__scrim",
        { autoAlpha: 0 },
        { autoAlpha: 1, duration: 8, ease: "power2.out", immediateRender: false }, 30)
      .fromTo(".hero__label",
        { autoAlpha: 0, y: 24 },
        { autoAlpha: 1, y: 0, duration: 8, ease: "power3.out", immediateRender: false }, 30)
      .fromTo(heroChars1, { yPercent: 110 }, {
        yPercent: 0,
        duration: 12,
        stagger: 0.9,
        ease: "power4.out",
      }, 31)
      .fromTo(heroChars2, { yPercent: 110 }, {
        yPercent: 0,
        duration: 12,
        stagger: 0.75,
        ease: "power4.out",
      }, 44)

      /* Stage 3 (65-85%): the terms */
      .fromTo(".hero__sub",
        { autoAlpha: 0, y: 30 },
        { autoAlpha: 1, y: 0, duration: 16, ease: "power3.out", immediateRender: false }, 66)

      /* Stage 4 (85-100%): the door · then a short hold before the unpin */
      .fromTo(".hero__cta",
        { autoAlpha: 0, yPercent: 45 },
        { autoAlpha: 1, yPercent: 0, duration: 13, ease: "power3.out", immediateRender: false }, 86)
      .to({}, { duration: 4 }, 99);
  }

  /* ---------- Nav hide/show ---------- */
  const nav = document.getElementById("nav");
  ScrollTrigger.create({
    start: "top -80",
    onUpdate: (self) => {
      nav.classList.toggle("is-hidden", self.direction === 1 && self.scroll() > 300);
    },
  });

  /* ---------- Generic reveals ---------- */
  document.querySelectorAll("[data-reveal]").forEach((el) => {
    if (el.closest("#hero")) return; // hero handled by the pinned scrub
    gsap.to(el, {
      opacity: 1,
      y: 0,
      duration: 1,
      ease: "power3.out",
      scrollTrigger: { trigger: el, start: "top 85%" },
    });
  });

  /* ---------- Marquees: velocity-reactive drift ----------
     Base speed 1×; scroll velocity spikes timeScale (clamped ×3.5), then it
     settles back heavy. Direction never flips · only urgency changes. */
  if (!reduceMotion) {
    const marqueeLoops = [...document.querySelectorAll(".marquee__track")].map((trk) =>
      trk.classList.contains("marquee__track--reverse")
        ? gsap.fromTo(trk, { xPercent: -50 }, { xPercent: 0, duration: 28, ease: "none", repeat: -1 })
        : gsap.to(trk, { xPercent: -50, duration: 28, ease: "none", repeat: -1 })
    );
    const drift = { v: 1 };
    ScrollTrigger.create({
      start: 0,
      end: "max",
      onUpdate: (self) => {
        const target = gsap.utils.clamp(1, 3.5, 1 + Math.abs(self.getVelocity()) / 900);
        if (target > drift.v) {
          drift.v = target;
          gsap.to(drift, {
            v: 1,
            duration: 1.4,
            ease: "power3",
            overwrite: true,
            onUpdate: () => marqueeLoops.forEach((t) => t.timeScale(drift.v)),
          });
        }
      },
    });
  }

  /* ---------- Manifesto: word-by-word scrub ---------- */
  const manifestoSplit = new SplitText("#manifestoText", { type: "words", wordsClass: "word" });
  gsap.to(manifestoSplit.words, {
    opacity: 1,
    stagger: 0.06,
    ease: "none",
    scrollTrigger: {
      trigger: "#manifesto",
      start: "top 70%",
      end: "center 40%",
      scrub: 0.6,
    },
  });

  /* ---------- Portfolio: pinned horizontal scroll (desktop) / stacked (mobile) ---------- */
  const track = document.getElementById("portfolioTrack");
  const pin = document.getElementById("portfolioPin");

  function horizontalDistance() {
    return Math.max(0, track.scrollWidth - window.innerWidth + 40);
  }

  const mm = gsap.matchMedia();

  mm.add("(min-width: 769px)", () => {
    if (!reduceMotion) buildHeroScrub({ endFactor: 2.5, maxScale: 45, fadeAt: 20.5, fadeDur: 5.5 });

    /* Cards lean with scrub velocity, then settle heavy */
    const clampSkew = gsap.utils.clamp(-6, 6);
    const skewSetter = gsap.quickSetter(".property", "skewX", "deg");
    const skewProxy = { skew: 0 };

    const trackTween = gsap.to(track, {
      x: () => -horizontalDistance(),
      ease: "none",
      scrollTrigger: {
        trigger: "#portfolio",
        start: "top top",
        end: () => "+=" + horizontalDistance(),
        pin: pin,
        scrub: 1,
        invalidateOnRefresh: true,
        anticipatePin: 1,
        onUpdate: (self) => {
          const skew = clampSkew(self.getVelocity() / -300);
          if (Math.abs(skew) > Math.abs(skewProxy.skew)) {
            skewProxy.skew = skew;
            gsap.to(skewProxy, {
              skew: 0,
              duration: 0.9,
              ease: "power3",
              overwrite: true,
              onUpdate: () => skewSetter(skewProxy.skew),
            });
          }
        },
      },
    });

    /* Subtle parallax inside each property image while track moves */
    document.querySelectorAll(".property__media img").forEach((img) => {
      gsap.fromTo(img, { xPercent: -6 }, {
        xPercent: 6,
        ease: "none",
        scrollTrigger: {
          trigger: "#portfolio",
          start: "top top",
          end: () => "+=" + horizontalDistance(),
          scrub: 1,
        },
      });
    });

    /* Each image un-crops as its card first enters the pinned view.
       Cards inside the first screenful reveal as a staggered wave when the
       section arrives (a containerAnimation trigger that is already past its
       start fires invisibly at page load); cards beyond it reveal on actual
       horizontal entry. Measured at scroll 0 · the boot lock guarantees it. */
    if (!reduceMotion) {
      const firstView = window.innerWidth * 0.95;
      let wave = 0;
      document.querySelectorAll(".property").forEach((card) => {
        const media = card.querySelector(".property__media");
        const inFirstView = card.getBoundingClientRect().left < firstView;
        gsap.fromTo(media, { clipPath: "inset(15%)" }, {
          clipPath: "inset(0%)",
          duration: 1.1,
          ease: "power3.out",
          delay: inFirstView ? (wave++ * 0.14) : 0,
          scrollTrigger: inFirstView
            ? { trigger: "#portfolio", start: "top 65%", once: true }
            : { trigger: card, containerAnimation: trackTween, start: "left 95%", once: true },
        });
      });
    }
  });

  mm.add("(max-width: 768px)", () => {
    if (!reduceMotion) buildHeroScrub({ endFactor: 1.8, maxScale: 30, fadeAt: 12, fadeDur: 6 });

    if (reduceMotion) return;
    document.querySelectorAll(".property, .portfolio__end").forEach((card) => {
      gsap.from(card, {
        y: 70,
        opacity: 0,
        duration: 1.1,
        ease: "power3.out",
        scrollTrigger: { trigger: card, start: "top 88%" },
      });
    });
  });

  /* ---------- Stats counters ---------- */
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

  /* Stats rows slide in */
  gsap.from(".stat", {
    y: 60,
    opacity: 0,
    duration: 1,
    stagger: 0.12,
    ease: "power3.out",
    scrollTrigger: { trigger: ".stats__grid", start: "top 80%" },
  });

  /* ---------- Access section: line reveal ---------- */
  const accessSplit = new SplitText(".access__line", { type: "lines,chars", mask: "lines" });
  gsap.set(accessSplit.chars, { yPercent: 110 });
  gsap.to(accessSplit.chars, {
    yPercent: 0,
    duration: 1,
    stagger: 0.02,
    ease: "power4.out",
    scrollTrigger: { trigger: "#access", start: "top 65%" },
  });
  gsap.from(".access .access__btn", {
    opacity: 0,
    y: 40,
    duration: 1,
    ease: "power3.out",
    scrollTrigger: { trigger: "#access", start: "top 50%" },
  });

  /* ---------- Magnetic CTAs ----------
     The scrub owns the hero pill's autoAlpha/yPercent; the magnet owns x/y.
     Separate channels, no fights. */
  if (!isTouch && !reduceMotion) {
    const RADIUS = 40; // attraction zone beyond the button's edge, px
    const STRENGTH = 0.35;
    document.querySelectorAll(".access__btn").forEach((btn) => {
      let inZone = false;
      window.addEventListener("mousemove", (e) => {
        const x = gsap.getProperty(btn, "x");
        const y = gsap.getProperty(btn, "y");
        const r = btn.getBoundingClientRect();
        const dx = e.clientX - (r.left + r.width / 2 - x);
        const dy = e.clientY - (r.top + r.height / 2 - y);
        const inside = Math.abs(dx) < r.width / 2 + RADIUS && Math.abs(dy) < r.height / 2 + RADIUS;
        if (inside) {
          inZone = true;
          gsap.to(btn, { x: dx * STRENGTH, y: dy * STRENGTH, duration: 0.5, ease: "power3.out", overwrite: "auto" });
        } else if (inZone) {
          inZone = false;
          gsap.to(btn, { x: 0, y: 0, duration: 1.1, ease: "elastic.out(1, 0.4)", overwrite: "auto" });
        }
      });
    });
  }

  /* ---------- Reduced motion: show the composed hero, skip the theatrics ---------- */
  if (reduceMotion) {
    gsap.set("[data-reveal], .stat, .access__btn, .hero__cta, #heroScroll", { autoAlpha: 1, y: 0, clearProps: "transform" });
    gsap.set("#heroStencil", { autoAlpha: 0 });
    gsap.set(".hero__scrim", { autoAlpha: 1 });
    gsap.set(".hero__overlay", { opacity: 1 });
    gsap.set(".hero__video", { scale: 1, filter: "none" });
    gsap.set(heroSplit.chars.concat(accessSplit.chars), { yPercent: 0 });
    gsap.set(manifestoSplit.words, { opacity: 1 });
  }
}

} /* end of the GSAP-available branch (static fallback closed above) */
