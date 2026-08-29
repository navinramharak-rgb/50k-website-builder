# Workflow Reference

The repeatable end-to-end process for a $50k-tier build. Follow the order; the order is the method. Each step names what to produce before moving on, and three of them are hard gates where the build stops and waits for the user. Tool categories are written with a `~~` prefix (for example `~~image and video generation`) so this stays tool-agnostic; use whatever the user has connected. See `CONNECTORS.md` for what those placeholders mean.

Plan long, execute short. The tool will happily build the wrong thing fast, so every hour spent on direction up front saves ten in corrections. Never try to research, design, code, and polish in one pass; that is how unexamined compromises get baked in.

---

## 1. Brand discovery and the one feeling

Lock the brief before touching code. Confirm:

- Name and one-sentence description of what they do.
- Audience, and what the brand refuses to be. Sharp exclusion is strength.
- **The one feeling** the site must create in the first five seconds. Name it in a word or two (calm authority, raw energy, precision, warmth, awe). Every later decision serves this feeling.
- Aesthetic direction: offer a few concrete options (dark cinematic, light editorial, bold modern) with reference vibes, and recommend one.
- Scope: one page first, always. Nail the craft on a single scroll before any multi-page work.

Write a short brand file before coding, using the structure in `assets/starter-template/BRAND-TEMPLATE.md`: positioning in one sentence, voice rules with banned words, the core headline (a claim a competitor would be afraid to make), a three-line manifesto, the design tokens, the type system, the wordmark, four items, and four stats where one number tells the story. The headline and copy matter more than any animation; a weak claim with great motion is still a weak site.

Produce before moving on: a filled-in brand file and the named feeling.

## 2. References and the design evidence memo

Do not design from a blank screen. Follow `references/reference-gathering.md`.

- Write the direction as one specific sentence, sharp enough to reject things with. "Premium" is not a direction.
- Collect five to eight references, no more, each with an assigned role: mood, brand system, hero hook, structure, micro-detail. Use a `~~design reference research` tool if one is connected; otherwise collect manually. Search by the vibe words from the direction sentence, not by "website design."
- Reject anything that fights the direction. References that contradict each other produce a build that commits to nothing.
- Write the **design evidence memo**: one page on hierarchy, section sequence, type scale, space and density, imagery treatment, motion behavior, CTA placement, and three patterns to avoid. A folder of screenshots is not a deliverable.

**Gate: stop and confirm the direction sentence and the memo with the user before designing.**

Produce before moving on: a labeled reference set and a one-page memo, both kept next to the project so they can be re-read at QA.

## 3. Design tokens before sections

Turn the memo and the brand file into a named token set written as CSS custom properties: colors (one background, one type color, ONE accent), the spacing scale, radii, shadows, type sizes, and easings. From here on nothing in the stylesheet may use an arbitrary value.

This is the rule that stops the assembled-from-different-prompts look, and it is audited at QA. Lock it before any section exists, not after.

Produce before moving on: a token block every later section builds from.

## 4. Assets before code

Assets set the grading, which sets the palette, so gather them before scaffolding.

- **Use the client's real media first.** Real photos and real footage of the actual product always beat anything generated. Never fake the product itself.
- **Generate mood and atmosphere only when needed.** Use a `~~image and video generation` tool for cinematic b-roll, textures, and establishing shots that set tone, not for the product's actual function. Real footage for the product; generated for mood.
- **Write the generation prompts for the user.** They give a casual one-line brief; the reply is a full prompt with subject, lighting direction and temperature, mood, composition and depth of field, aspect ratio, and style cues. Same structure and grading across the whole set, so it looks shot by one photographer. Remind them that in most tools the aspect ratio and output resolution are panel settings, not prompt text, and that resolution should be raised before generating.
- **Prompt discipline for generated hero video:** ultra-slow, smooth, constant single-camera drift; no people; no text; moody consistent lighting; 16:9; about 10 seconds. Fast motion fights the type. One subject, one move, one motion per prompt, and state that it should loop.
- **Optimize for web (non-negotiable).** Compress video under about 5MB (H.264 mp4 plus a VP9 webm, no audio track, `movflags +faststart`), extract a poster frame, and size images to quality-80 jpg. If any asset is hotlinked to a generation CDN, download and localize it before shipping; those links expire and break the live site silently.

Produce before moving on: a local `assets/` folder with compressed hero video (mp4 + webm), a poster, and the images, all named and sized.

## 5. Pick the signature move

Choose exactly one opener move from `references/signature-moves.md` that fits this brand and feeling. Match the move to the story (scroll-scrubbed video for a transforming product, mask zoom-through for a strong wordmark, logo assembly for a builder, and so on). The hero-hook references from step 2 should make one choice obvious. Never reuse the same opener across different sites.

Produce before moving on: the named move and a one-line reason it fits.

## 6. Build section by section on the motion system

Scaffold from `assets/starter-template/` (re-brand it) or build fresh on the patterns in `references/motion-system.md`. Wire the spine first, then each section. Build in three passes rather than one: structure, then motion, then polish. Getting the bones right before the fancy details is what keeps a late change from breaking something that worked.

- The tokens, the fonts gate, Lenis smooth scroll, reduced-motion guard, and static fallback, before any section animation.
- A one-pager that earns the reaction, in order: preloader with scroll lock, the signature opener, a marquee strip, a pinned manifesto with word-by-word scrub, a pinned or horizontal gallery, count-up stats with one story number, a giant CTA with a char reveal, and a footer marquee. Adapt to the brand; the point is that every section enters on scroll and nothing sits static.
- Heavy easing (power3/power4 out for entrances, power2.inOut for scrubs), scrub 0.8 to 1, staggered reveals. `fromTo` inside scrubs with `invalidateOnRefresh`.
- Number every section in mono caps.
- **Import solved problems.** Contact forms, footers, pricing tables, marquees, and logo walls come from a `~~component registry` and get restyled to the tokens. An imported component never sets the visual language, is never used for the signature moment, and is remixed rather than pasted whole (an effect you liked on one component can be applied to another). State why any new dependency earns its place before installing it.

**Gate: show the structure pass and confirm it before adding motion.**

For a large build, the heavy craft can be delegated to a build sub-agent, then reviewed against the non-negotiables and the QA gate below. Change one thing at a time and describe physics and timing, not vibes. When something breaks, describe what is wrong and what it should do instead rather than restarting; asking what changed in the last edit and reverting just that is faster than rebuilding.

Produce before moving on: a complete page where every section moves.

## 7. QA in the browser

A site is not done until it has been watched moving in a real browser (a `~~browser preview` tool, or any local server plus a browser; see `references/setup-and-deploy.md`). Preview and check, at 1440px and 390px, scrolling the full page down AND up several times:

- Every animation fires, lands, and reverses cleanly on up-scroll.
- Reduced-motion mode shows a complete, readable, motionless page.
- No scroll trap (every pin is scrollable past to the footer) and no horizontal overflow.
- No text clips at any scroll position; no pop or jump at any crossfade or unpin.
- Type passes contrast against every frame of any video behind it.
- 60fps through the signature move (transform, opacity, clip-path only).
- **Token audit:** no color, shadow, radius, spacing value, or type size outside the token set from step 3.
- **The five tells** from `references/premium-eye.md`: space, one accent, one type personality, one loud thing per viewport, one ask. And none of that file's anti-patterns are present.
- **Memo check:** re-read the design evidence memo. Anywhere the page contradicts a pattern the memo said to follow is a bug, not a style choice.

When something feels average, the fix is one sharper signature move executed flawlessly plus ruthless cleanup, never "more animations."

Produce before moving on: a clean pass at both widths, up and down.

## 8. Mobile pass

Mobile is not desktop shrunk. Do a dedicated pass with `gsap.matchMedia()`: shorter pins, stacked fallbacks for horizontal galleries, no custom cursor on touch, no scroll-scrub video pin that could trap scroll. Re-run the QA checks at 390px on a real device if possible, not just DevTools. iOS needs `playsinline` on every video or the hero goes blank.

Produce before moving on: a mobile experience that is deliberately designed, not merely reflowed.

## 9. Deploy or hand off

Pre-flight: confirm every `src` points to local `assets/...` (not a generation CDN), video is under 5MB with a poster present, and the `<title>`, meta description, and Open Graph tags are set to the brand. Then deploy free (Netlify drag-and-drop or GitHub Pages) or hand the folder to the developer or platform. Full beginner steps are in `references/setup-and-deploy.md`. After launch, test the live URL on a real phone and add a favicon and OG image so the link preview looks as expensive as the site.

Produce at the end: a live URL (or a clean handoff folder) that holds up when a stranger scrubs it back and forth.
