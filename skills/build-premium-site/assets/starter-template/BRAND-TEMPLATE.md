# [BRAND NAME] · [one-line descriptor]

## Direction sentence
One specific sentence the whole reference set obeys, sharp enough to reject things with.
Example: "A calm coffee shop with a vintage feel." / "Cold Swiss precision with one warm accent."
"Premium" and "modern" are not directions.

## Reference set (5-8, each with a role)
- Mood: [2-3 · color tone, texture, light, energy]
- Brand system: [1-2 · full identity concepts with palette, type rules, logo construction]
- Hero hook: [2-3 · opening visuals whose first five seconds would land your audience]
- Structure: [1-2 · full layout skeletons for this kind of page]
- Micro-detail: [1-2 · one hover, one footer pattern, one transition]
- Memo written? [link or path to the one-page design evidence memo, including the 3 patterns to avoid]

## Positioning
One sentence. Who it's for, what it refuses to be. The sharper the exclusion, the stronger the brand.

## Voice
Short sentences. Bold claims. Every line teaches or asserts.
Banned words: luxury, stunning, exclusive, dream, elevate, premium (show these, never say them).
Add 3-5 banned words specific to your niche's clichés.

## Core line (the hero headline)
**[A CLAIM THAT CHALLENGES A BELIEF OR CREATES STAKES · 4 to 7 words, works split across 2 lines]**
Test: would a competitor be afraid to say it? If not, sharpen it.

## Manifesto (3 short lines, revealed word by word on scroll)
Line 1: the truth about how this world really works.
Line 2: what moves quietly underneath it.
Line 3: where the brand sits in that.

## Design tokens
Write these into `:root` as CSS custom properties before building any section. After this point, no arbitrary
color, spacing value, radius, shadow, or type size may appear anywhere in the stylesheet. This is audited at QA.

**Color**
- `--bg`: [near-black or near-white hex · never #000 or #FFF]
- `--ink`: [type color hex]
- `--accent`: [ONE hex · emphasis words, indices, hover states only]
- `--muted`: [secondary type hex]

**Type**
- `--font-display`: [name + weights · the type IS the layout · pick something with presence]
- `--font-body`: [name]
- `--font-mono`: [labels, uppercase, letterspaced]
- Sizes: `--fs-display` / `--fs-h2` / `--fs-body` / `--fs-label` (desktop and mobile values)

**Space and shape**
- Spacing scale: [one rhythm, e.g. 8 / 16 / 24 / 48 / 96 / 160]
- `--radius`: [one value, or two at most]
- `--shadow`: [one value · if the design uses shadows at all]

**Motion**
- `--ease-out`: power3/power4 out for entrances
- `--ease-scrub`: power2.inOut for scrubs
- Scrub value: 0.8 to 1, never instant

## Wordmark
[BRAND NAME in caps · 4-7 letters works best for the mask zoom opener.
Needs at least one letter with a closed counter (A, O, R, B, D…) for the camera to fly through.]

## Items / portfolio (4 entries)
1. [Name] · [location/detail] · [price/stat]
2. …

## Stats (4 numbers, one must tell a story)
- [big number + label]
- …
- The story stat: a number that IS the positioning (e.g. "0 public listings · ever")

## Signature move
[Which one, from `references/signature-moves.md`, and one line on why it fits this brand.]
Exactly one, in the opener. Never the same one twice across different sites.
