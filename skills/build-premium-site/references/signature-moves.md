# Signature Moves Reference

The doctrine: every site gets exactly ONE move nobody expects, in the opener, executed flawlessly. Pick a different one for each site so no two builds repeat. One unexpected move plus the standard kit (preloader, marquee, manifesto scrub, gallery, counters) is a complete site. Two signature moves compete for attention; advanced builds can layer them only if each owns its own section. Zero signature moves is a brochure.

Each entry: what it is, when to use it, how to build it, and the trap that ruins it.

---

## 1. Mask Zoom-Through (proven)
**What:** Land on a solid-color field with the wordmark cut out of it, so the hero video plays inside the letterforms. Scrolling scales the mask about 45x with the transform origin inside a letter's closed counter, so the camera flies through the letter into the fullscreen video.
**Use when:** the brand name is 4 to 7 letters and has a closed counter (A, O, R, B, D). Any niche.
**Build:** SVG `<mask>` with white `<text>` on a black rect, applied to an ink-colored rect over the video. GSAP-scale the `<text>` inside the SVG via `svgOrigin`, never the rasterized container. Crossfade the whole stencil out at ~60 to 80% of the zoom so mask edges never pop. On portrait phones the counter cannot cover the viewport, so run the fade earlier and let it do the exit.
**The trap:** CSS-transforming the stencil div instead of the SVG text. Vector or nothing.

## 2. Video Scrub Flipbook (Apple-style)
**What:** Scroll position scrubs playback through an image sequence, so the product rotates, assembles, or explodes as you scroll.
**Use when:** you have, or can generate, a hero object: product, car, building, sneaker.
**Build:** export 60 to 120 webp frames (~1600px wide, quality 70). Preload into an array, draw to a fullscreen `<canvas>` in a ScrollTrigger `onUpdate` mapping progress to frame index. Never use `<video>` currentTime scrubbing for fast spins; it stutters. (For slower transforms, currentTime scrubbing is fine; see move 12.)
**The trap:** loading frames lazily. Preload all frames behind a real preloader counter that tracks actual frame loading.

## 3. Clip-Path World Reveal
**What:** The next section is visible through a small shape (circle, arch, letterform) that expands on scroll until it IS the viewport.
**Use when:** you want a big transition between two moods or chapters mid-page, or a cheap-but-elegant opener.
**Build:** pin the section; animate `clip-path: circle(4% at 50% 60%)` to `circle(140% at 50% 50%)` with scrub. Pure CSS property, mobile-safe, 60fps everywhere. Works inverted too (the world shrinks into a shape).
**The trap:** animating width/height instead of clip-path (layout thrash), or easing "none" (mechanical; use power2.inOut).

## 4. WebGL Image Displacement
**What:** Portfolio images ripple and distort under the cursor or bend with scroll velocity. Liquid, expensive-feeling.
**Use when:** image-heavy sites (galleries, fashion, architecture) on top of an otherwise calm layout.
**Build:** Three.js or OGL plane per image, displacement shader driven by a mouse-velocity uniform. Or use `curtains.js`, which exists for exactly this.
**The trap:** shipping it to mobile. Feature-gate to pointer devices with `navigator.hardwareConcurrency > 4`, plain images otherwise. Always a graceful fallback.

## 5. 3D Object Scrub
**What:** A Three.js model (helmet, watch, bottle, chair) rotates, lights up, and disassembles tied to scroll through multiple sections.
**Use when:** the brand IS a product and you have a GLB model (generation tools can produce one from a single image now).
**Build:** R3F or vanilla Three.js; one camera timeline scrubbed by ScrollTrigger across section boundaries; bake lighting; DRACO-compress the GLB under 2MB.
**The trap:** treating it as decoration. If the 3D object does not carry the story, it is a gimmick that costs 1MB+ and 20fps. Heaviest move; only when justified.

## 6. Typographic Weight/Stretch Scrub
**What:** A variable font's weight or width axis scrubs with scroll, so headlines physically inflate or compress as they pass through the viewport.
**Use when:** type-only brands, editorial sites, or as a secondary move paired with a calm opener.
**Build:** a variable font (Fraunces, Anybody), animate `font-variation-settings` with a GSAP scrub. Cheap, distinctive, works on mobile.
**The trap:** animating letter-spacing at the same time (reflow city). Variation settings only.

## 7. Horizontal World (non-linear scroll)
**What:** The whole site is one pinned horizontal journey; vertical scroll drives sideways travel through "rooms."
**Use when:** storytelling sites, portfolios with chapters, anything wanting a non-linear feel.
**Build:** one master ScrollTrigger pinning a flex track; each room's internal animations use `containerAnimation` triggers. Mobile: unwrap to vertical entirely.
**The trap:** nav and anchors breaking. Map menu links to scroll positions and test deep-linking. Never trap the scroll.

## 8. Logo Assembly Opener (proven)
**What:** The brand mark erects itself piece by piece on load, in build order (base raised, then structure, heaviest piece craned down last), with one heavy compression-settle when it locks. Then the tagline lands. Survey hairlines can flash during assembly for an engineering feel.
**Use when:** the logo is geometric with separable pieces, and the brand builds things (construction, engineering, manufacturing, hardware).
**Build:** extract the mark's actual polygons or paths from the logo SVG, group each piece, animate x/y offsets with power4.out and a tiny scale-dip settle (buildings do not bounce). Lock scroll until the structure stands.
**The trap:** redrawing the logo instead of extracting the real art. Use the client's actual vector pieces or the mark reads subtly wrong.

## 9. HUD / Data-Scrub Overlay (proven)
**What:** A pinned fullscreen video becomes an instrument: scrolling draws a mapping grid over the footage, sweeps a scanline, ticks live readouts (area, passes, tolerance), and lands feature points as scan results.
**Use when:** the brand's story involves data over the physical world: surveying, logistics, agriculture, security, med-tech.
**Build:** SVG grid lines built in JS (scaleX/scaleY draws), a glowing 2px scanline div animated top to bottom, counters driven from the ScrollTrigger `onUpdate` progress. All `fromTo`; everything reverses.
**The trap:** letting the HUD decorate instead of narrate. Stage it in order: lock grid, sweep, results.

## 10. Section Background Crossfade (hover, support move)
**What:** Hovering a list row crossfades the entire section's background to that item's imagery, washed by a gradient so the rows stay crisp.
**Use when:** any index or list section: companies, projects, properties, menu items.
**Build:** an absolutely-positioned image behind the list, a gradient overlay via `::after`, GSAP fade-out then swap-src then fade-in on row `mouseenter`, fade to zero on list `mouseleave`. Disable on touch.
**The trap:** skipping the gradient wash. Raw imagery behind text kills legibility and looks cheap.

## 11. Ink Page Wipe (transitions, support move)
**What:** Clicking an internal link sweeps a solid panel up the screen; the destination page arrives covered and releases the panel upward, so a multi-page site feels like one continuous piece.
**Build:** a fixed full-screen div, a sessionStorage flag set on click before navigating, the destination checks the flag and animates the panel away after its fonts gate. Wire every internal link.
**The trap:** forgetting the no-flag case; a direct load or refresh must never show the panel.

---

## New moves proven this year

## 12. Scroll-Scrubbed Product/Setup Video ("watch it transform as you scroll")
**What:** A single real clip of the product doing its thing (folding out, assembling, transforming) is scrubbed by scroll, pinned, with captions landing on each beat. The user scrolls and the product transforms in their hands.
**Use when:** the product physically changes state and you have real footage of it. This is the strongest move for a physical product, because it is the actual product, not a render.
**Build:** the scroll-scrubbed video recipe in `references/motion-system.md`. Blob-load the file, lerp `currentTime` toward a scroll-driven target on the ticker, pin the stage `+=200%`, map caption windows to pin progress. Pin on desktop only; mobile plays the clip once and never traps scroll.
**The trap:** seeking before frame data exists (a dark stage), or pinning on mobile so the user cannot scroll past. Guard `readyState`, and gate the pin behind `min-width: 821px`.

## 13. Impact-to-Calm Pinned Scrub
**What:** A pinned hero runs a single emotional arc driven by scroll: chaos or impact at the top resolving into calm and control at the bottom (or the reverse). One continuous motion study rather than separate reveals.
**Use when:** the brand is about transformation, recovery, before-and-after, or tension resolving (clinics, coaching, safety, performance).
**Build:** one pinned timeline; layer a scrubbed video or image sequence with overlay grades, a scanline or motion-study marks, and type that lands at the resolution. Everything `fromTo` so it reverses. Darken overlays before type lands.
**The trap:** making it a slideshow of unrelated effects. It has to read as one arc with a clear before and after, or it is just noise.

## 14. iMessage / Text-Conversation Opener
**What:** The page opens as a familiar text-message thread: bubbles type in one at a time with realistic timing, building a tiny story or objection-and-answer, then the last bubble hands off into the real hero (the thread scrolls or dissolves into the fullscreen brand statement).
**Use when:** a conversational, direct-to-consumer, or founder-led brand where the pitch is a conversation. Disarming and native-feeling on mobile.
**Build:** stagger bubble reveals with a per-bubble delay and a brief typing-indicator between them; use a timeline, not real timers, so it can pause and reverse. On the final bubble, transition (scale, fade, or clip-path) into the hero. Respect reduced motion by showing the full thread settled.
**The trap:** timing that drags. Keep it tight, three to five bubbles, and make the handoff to the hero deliberate, not an abrupt cut. Never trap the user in the animation; it must complete or be skippable.

## 15. Name/Logo Ignite (video-through-the-letterforms)
**What:** A cousin of the mask zoom-through: the wordmark sits center-screen and hero video shows through the letterforms, then the letters "ignite" (glow, fill, or the video brightens through them) and settle into the composed hero without necessarily flying through a counter.
**Use when:** the wordmark is the hero but the name lacks a clean closed counter for a full fly-through, or you want a subtler reveal than a 45x zoom.
**Build:** SVG text mask over the video (as in move 1), but instead of a giant scale, animate brightness/contrast on the video and a fill or glow on the letters, then crossfade the stencil to the composed hero. Vector text, `svgOrigin` if you do scale.
**The trap:** the letterforms reading muddy against a busy frame. Keep the video behind them calm and high-contrast, and grade it before the letters reveal.

## 16. Animated Comparison Table (the showdown)
**What:** A comparison table where rows cascade in on scroll and the winner column highlights, turning a boring spec grid into a moment. On mobile it becomes a horizontal scroll with the category and winner columns kept sticky.
**Use when:** the product wins on a head-to-head (price, weight, setup time, portability) and you want to make the case visually.
**Build:** reveal rows with a stagger on scroll; animate a highlight bar or background growing down the winner column (`scaleY` from a top origin); on mobile, `position: sticky` the first and winner columns and let the rest scroll horizontally.
**The trap:** cramming every spec. Pick the handful of rows you win and make each land. And keep the winner column legible; do not let the highlight wash out the text.

## 17. Rotating Dot-Globe
**What:** A globe rendered as a field of dots (or a wireframe) rotates slowly on a canvas, often anchoring an "international" or "global reach" section, with points lighting up for locations.
**Use when:** the story is global, distribution, network, or reach. A calm, premium anchor for an otherwise text-heavy band.
**Build:** a `<canvas>` with points distributed on a sphere (Fibonacci sphere), projected to 2D each frame with a slow rotation; skip or simplify for reduced motion. Keep the point count sane for mobile.
**The trap:** spinning too fast (dizzying) or shipping a heavy WebGL globe when a 2D canvas of dots reads just as expensive at a fraction of the cost.

## 18. Big Number Count-Up Moment
**What:** A single enormous number counts up over a full-bleed b-roll background, framed as the proof point (for example a "6x" or a hard "0"), with supporting ledger rows cascading beneath it. Not a stat grid; one number owning the screen.
**Use when:** you have one proof point that IS the pitch. Make it a section, not a footnote.
**Build:** the count-up recipe in `references/motion-system.md`, scaled huge with tabular-nums, over a darkened video or image, with `data-reveal` ledger rows staggering in. Trigger the count on entry.
**The trap:** more than one giant number per site (they cancel each other), or a number that does not actually mean anything. It has to be the number that sells.

## 19. Marquee Word-Band
**What:** A band of large words scrolls horizontally between sections, velocity-reactive so it speeds up as the user scrolls, sometimes with an outlined-stroke variant in the footer.
**Use when:** as connective tissue between sections and to set rhythm. A support move that pairs with anything.
**Build:** the velocity-reactive marquee recipe in `references/motion-system.md`. Outlined variant via `-webkit-text-stroke` with transparent fill.
**The trap:** letting it run at one dead speed (feels like a default ticker). The velocity reaction is what makes it feel alive and expensive.

---

## Pairing and light-first notes

- Moves 10, 11, 16, 17, 18, and 19 are support or section moves; they pair with any opener. Moves 1 through 9 and 12 through 15 are openers; pick exactly one.
- A light site with dark full-bleed media bands often hits harder than all-dark: the dark sections become title cards. If the brand leads with white, keep videos and photo-backed sections dark with white type, and run the nav on `mix-blend-mode: difference` so one nav works across both.
