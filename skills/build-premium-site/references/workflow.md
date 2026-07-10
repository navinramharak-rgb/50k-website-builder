# Workflow Reference

The repeatable end-to-end process for a $50k-tier build. Follow the order; the order is the method. Each step names what to produce before moving on. Tool categories are written with a `~~` prefix (for example `~~image and video generation`) so this stays tool-agnostic; use whatever the user has connected. See `CONNECTORS.md` for what those placeholders mean.

---

## 1. Brand discovery and the one feeling

Lock the brief before touching code. Confirm:

- Name and one-sentence description of what they do.
- Audience, and what the brand refuses to be. Sharp exclusion is strength.
- **The one feeling** the site must create in the first five seconds. Name it in a word or two (calm authority, raw energy, precision, warmth, awe). Every later decision serves this feeling.
- Aesthetic direction: offer a few concrete options (dark cinematic, light editorial, bold modern) with reference vibes, and recommend one.
- Scope: one page first, always. Nail the craft on a single scroll before any multi-page work.

Write a short brand file before coding, using the structure in `assets/starter-template/BRAND-TEMPLATE.md`: positioning in one sentence, voice rules with banned words, the core headline (a claim a competitor would be afraid to make), a three-line manifesto, the exact palette (one background, one type color, ONE accent), the type system (display + body + mono), the wordmark, four items, and four stats where one number tells the story. The headline and copy matter more than any animation; a weak claim with great motion is still a weak site.

Produce before moving on: a filled-in brand file and the named feeling.

## 2. Assets before code

Assets set the grading, which sets the palette, so gather them before scaffolding.

- **Use the client's real media first.** Real photos and real footage of the actual product always beat anything generated. Never fake the product itself.
- **Generate mood and atmosphere only when needed.** Use a `~~image and video generation` tool for cinematic b-roll, textures, and establishing shots that set tone, not for the product's actual function. Real footage for the product; generated for mood.
- **Prompt discipline for generated hero video:** ultra-slow, smooth, constant single-camera drift; no people; no text; moody consistent lighting; 16:9; about 10 seconds. Fast motion fights the type. One subject, one move. Generate images with the same prompt structure and grading so the set looks shot by one photographer.
- **Optimize for web (non-negotiable).** Compress video under about 5MB (H.264 mp4 plus a VP9 webm, no audio track, `movflags +faststart`), extract a poster frame, and size images to quality-80 jpg. If any asset is hotlinked to a generation CDN, download and localize it before shipping; those links expire and break the live site silently.

Produce before moving on: a local `assets/` folder with compressed hero video (mp4 + webm), a poster, and the images, all named and sized.

## 3. Pick the signature move

Choose exactly one opener move from `references/signature-moves.md` that fits this brand and feeling. Match the move to the story (scroll-scrubbed video for a transforming product, mask zoom-through for a strong wordmark, logo assembly for a builder, and so on). Never reuse the same opener across different sites.

Produce before moving on: the named move and a one-line reason it fits.

## 4. Build section by section on the motion system

Scaffold from `assets/starter-template/` (re-brand it) or build fresh on the patterns in `references/motion-system.md`. Wire the spine first, then each section:

- The fonts gate, Lenis smooth scroll, reduced-motion guard, and static fallback, before any section animation.
- A one-pager that earns the reaction, in order: preloader with scroll lock, the signature opener, a marquee strip, a pinned manifesto with word-by-word scrub, a pinned or horizontal gallery, count-up stats with one story number, a giant CTA with a char reveal, and a footer marquee. Adapt to the brand; the point is that every section enters on scroll and nothing sits static.
- Heavy easing (power3/power4 out for entrances, power2.inOut for scrubs), scrub 0.8 to 1, staggered reveals. `fromTo` inside scrubs with `invalidateOnRefresh`.
- Number every section in mono caps.

For a large build, the heavy craft can be delegated to a build sub-agent, then reviewed against the non-negotiables and the QA gate below. Change one thing at a time and describe physics and timing, not vibes.

Produce before moving on: a complete page where every section moves.

## 5. QA in the browser

A site is not done until it has been watched moving in a real browser (a `~~browser preview` tool, or any local server plus a browser; see `references/setup-and-deploy.md`). Preview and check, at 1440px and 390px, scrolling the full page down AND up several times:

- Every animation fires, lands, and reverses cleanly on up-scroll.
- Reduced-motion mode shows a complete, readable, motionless page.
- No scroll trap (every pin is scrollable past to the footer) and no horizontal overflow.
- No text clips at any scroll position; no pop or jump at any crossfade or unpin.
- Type passes contrast against every frame of any video behind it.
- 60fps through the signature move (transform, opacity, clip-path only).

When something feels average, the fix is one sharper signature move executed flawlessly plus ruthless cleanup, never "more animations."

Produce before moving on: a clean pass at both widths, up and down.

## 6. Mobile pass

Mobile is not desktop shrunk. Do a dedicated pass with `gsap.matchMedia()`: shorter pins, stacked fallbacks for horizontal galleries, no custom cursor on touch, no scroll-scrub video pin that could trap scroll. Re-run the QA checks at 390px on a real device if possible, not just DevTools. iOS needs `playsinline` on every video or the hero goes blank.

Produce before moving on: a mobile experience that is deliberately designed, not merely reflowed.

## 7. Deploy or hand off

Pre-flight: confirm every `src` points to local `assets/...` (not a generation CDN), video is under 5MB with a poster present, and the `<title>`, meta description, and Open Graph tags are set to the brand. Then deploy free (Netlify drag-and-drop or GitHub Pages) or hand the folder to the developer or platform. Full beginner steps are in `references/setup-and-deploy.md`. After launch, test the live URL on a real phone and add a favicon and OG image so the link preview looks as expensive as the site.

Produce at the end: a live URL (or a clean handoff folder) that holds up when a stranger scrubs it back and forth.
