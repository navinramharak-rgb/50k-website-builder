# START HERE · Scroll-Stopping Site Template

This folder is a working, battle-tested skeleton of a scroll-stopping one-page site. The code currently carries an example brand (VANTA, a fictional luxury real estate company) so every animation runs and can be studied. You don't edit this code by hand · you re-brand it with Claude.

## What's inside

- `index.html` + `css/style.css` + `js/main.js` · the full motion system: preloader with scroll lock, mask zoom-through opener (video inside the wordmark letterforms), staged pinned hero scrub, velocity-reactive marquees, word-scrub manifesto, pinned horizontal gallery with mobile fallback, count-up stats, char-revealed CTA, custom cursor, film grain, fonts gate, reduced-motion support.
- `BRAND-TEMPLATE.md` · fill this in FIRST. Everything flows from it.
- `assets/` · empty. You generate your own (steps below).

## How to use it (the whole flow)

1. **Copy this folder** and rename it to your project (e.g. `apex-watches/`).
2. **Fill in BRAND-TEMPLATE.md** and rename it `BRAND.md`. Don't skip fields · the headline and voice matter more than any animation. Start at the top: the direction sentence and the 5-8 reference set come before everything else, and the design tokens get written into `:root` before you touch a single section.
3. **Generate assets** with whatever image or video generation tool you have (or use real footage · real always beats generated for the product itself):
   - Hero video: ultra-slow single camera move, no people, no text, 16:9, ~10s, moody consistent lighting.
   - 4 images: same prompt structure and grading, portrait 3:4.
   - Compress (see the deploy guide for the exact ffmpeg commands) and drop into `assets/` with these names: `hero.mp4`, `hero.webm`, `poster.jpg`, `p1.jpg` … `p4.jpg`.
4. **Open the folder in the Code tab of the Claude desktop app** (that's Claude Code, built into the app · no Terminal needed) and paste this prompt:

   > Read BRAND.md. This folder is a template carrying an example brand (VANTA). Re-brand the entire site to BRAND.md: all copy, the wordmark (nav, preloader, SVG stencil in the hero, footer marquee), the CSS custom properties in :root (palette + fonts), the property/portfolio cards (names, locations, prices or your equivalent items), the stats, and the meta tags. Keep every animation and all engineering exactly as is. The SVG stencil text and its zoom origin must be updated to the new wordmark · recalculate the svgOrigin so the zoom flies through a closed counter of the new name's letters. Then serve locally, scroll the full page down and up 5 times at 1440px and 390px, and fix anything that clips, pops, or overlaps the nav.

5. **Iterate.** Change one thing at a time. Describe physics and timing, not vibes.
6. **Consider swapping the signature move** (see `references/signature-moves.md` in the kit) so your sites don't all open the same way.
7. **Ship it** · follow `references/setup-and-deploy.md` to put it live in under 10 minutes.

## Rules baked into this code (don't undo them)

Fonts gate before any motion boots. Scroll locked during the preloader. `fromTo` (never `to`) inside scrubbed timelines. SplitText with `mask: "lines"`. SVG stencil scales as vector via `svgOrigin`. `will-change` only while pinned. Every scrub reverses cleanly. Mobile gets shorter pins and a stacked gallery. `prefers-reduced-motion` shows everything motionless.
