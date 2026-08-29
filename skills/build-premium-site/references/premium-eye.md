# The Premium Eye Reference

Two things live here: the five-tell diagnostic to run before shipping, and the anti-patterns that quietly make a site read cheap no matter how well it moves. A plain-English glossary sits at the end for anyone new to the vocabulary.

Motion is the last 20% of why a site reads expensive. These are the other 80%, and they are decided before a single animation runs.

---

## The five tells

People judge whether a page is trustworthy in roughly 50 milliseconds, faster than they can read a word. That snap judgment is almost entirely about how it looks, not what it says. Five things drive it. Run this pass on the finished page before deploy, and on any site you are asked to diagnose.

**1. Space.** Empty room is not wasted room. It is what makes a page feel calm and deliberate. Cramped reads cheap before a single word is read. Ask: is there a section where something is touching something else because you ran out of nerve? Give it air.

**2. One accent.** Premium palettes stay tight: a couple of neutrals and one accent, used rarely. The accent has power *because* it is rare. Two accents cancel each other out. Ask: count every distinct hue on the page. If the answer is more than three, the palette is doing damage.

**3. Type.** A font reads cheap or expensive faster than almost anything else. One display face with real presence, one clean body face, one mono for labels, and a small number of weights. Ask: could someone name the type personality of this page in one word? If not, it has none.

**4. One loud thing.** A premium page decides what you see first, second, third. There is one clear focal point per viewport and everything else waits its turn. Ask: at any scroll position, is there exactly one thing competing for attention? If two elements are both shouting, kill one.

**5. One ask.** Five equally loud buttons get zero clicks. One obvious next move beats a wall of options. Ask: on the whole page, how many things are styled like a primary action? The answer should be one, repeated, not several competing.

When a page fails this pass, the fix is never more animation. It is space, restraint, and one sharper focal point.

---

## Anti-patterns

Any of these, on their own, will make an otherwise well-built page read like a template.

**Visual**
- Pure black `#000000` or pure white `#FFFFFF` backgrounds. Use near-black and warm off-white; pure values read digital and flat.
- More than three font families on a page. Two plus a mono is the ceiling.
- Display type under 40px on desktop. If the headline does not carry the viewport, it is not a headline.
- Two accent colors competing. Pick one.
- Stock-looking photography with no grading. If the images look shot by different photographers, the page looks assembled.
- Default component-library styling left untouched. If it could be any brand, it is not done.

**Structural**
- Two competing calls to action in the hero. One ask.
- Auto-playing carousels. They hurt conversion and accessibility, and nobody sees slide three.
- Popups before the visitor has scrolled. Earn the interruption first.
- A section that exists because the template had one, with nothing to say in it. Delete it.

**Technical and motion**
- Animation on every element. Motion should support hierarchy or narrative. Anything else is noise.
- Motion applied to layout properties (width, height, top, margin). Transform, opacity, and clip-path only, or it will not hold 60fps.
- Any loading state longer than about a second with nothing to look at.
- Hotlinked assets pointing at a generation service CDN. Those links expire and the live site breaks silently. Localize everything before shipping.
- A pin the visitor cannot scroll past. A scroll trap kills the page dead.
- Motion without a reduced-motion path, or a page that is blank if a script fails to load.

**Framework**
- Reaching for a heavy UI framework or a jQuery-era pattern for a one-pager. Plain HTML, CSS, and JS plus the motion system ships faster and deploys anywhere.

---

## Plain-English glossary

For anyone who hit a term in this plugin and wanted it in normal words.

| Term | What it means |
| --- | --- |
| Hero | The big visual area at the top of the page. The first thing a visitor sees. |
| Reference set | The small folder of sites and images collected before designing, so the site has a direction instead of looking AI-generic. |
| Design evidence memo | The one-page write-up of what the references have in common, and what to avoid. Turns taste into a checkable constraint. |
| Signature move | The one unexpected scroll moment in the opener. Every site gets exactly one. |
| Design tokens | The named set of colors, spacing values, radii, shadows, and type sizes the whole site is built from. Nothing outside the set is allowed. |
| Component | A pre-built piece of a page (a contact form, a footer, a pricing table) imported rather than built from scratch. |
| Registry | A library site where those components are browsed and copied. |
| Scrub | Tying an animation's progress directly to scroll position, so scrolling back rewinds it. |
| Easing | The speed curve of an animation, how it accelerates and slows. Heavy easing is what reads as expensive. |
| Pin | Holding a section fixed on screen while the scroll drives its internal animation. |
| Fonts gate | Holding content hidden until the real fonts have loaded, so text never flashes in the wrong face and split-text measurements are correct. |
| Reduced motion | A system setting some people turn on. The page must show everything settled and readable, with no animation. |
| Static fallback | What renders if the animation libraries fail to load. Nothing is ever left permanently hidden. |
| Localhost | The site running on your own computer, visible only to you, before it goes online. |
| Deploy | Putting the finished site online at a real address. |
