# Connectors

This plugin is tool-agnostic and public, so it never names a specific product. Where a step could use an outside tool, it names a category with a `~~` prefix instead. When you see something like `~~image and video generation`, read it as "whatever tool of that kind you have connected." If you have none connected, the workflow still works; these tools are conveniences, not requirements.

## The placeholders used in this plugin

| Category | Placeholder | Options |
| --- | --- | --- |
| Design reference research | `~~design reference research` | Any searchable library of real product, app, or marketing screens. Use it in the reference phase to find patterns in natural language and extract principles. Never to copy a screen wholesale. |
| Image and video generation | `~~image and video generation` | Any AI image or video generator you have connected. Use it for cinematic b-roll, textures, and mood or atmosphere shots. Never use it to fake the actual product; real footage for the product, generated only for mood. |
| Component registry | `~~component registry` | Any library of ready-made front-end components: contact forms, footers, pricing tables, marquees, logo walls. Use it for solved problems only, restyled to your tokens. Never for the signature moment. |
| Browser preview | `~~browser preview` | Any tool that can open and screenshot a local page. Use it to watch every animation and check mobile and reduced-motion before shipping. |

## None of them is strictly required

- **No reference research tool?** Collect manually: any image board for mood, any design-concept portfolio for brand systems, any motion-site gallery for hero hooks, any shot gallery for structure and micro-detail. What matters is the discipline in `skills/build-premium-site/references/reference-gathering.md`: five to eight references, each with an assigned role, and a written memo. The tool only makes the search faster.
- **No image or video generator?** Use your own photos and video, or free stock. Real footage of the real product is the best material anyway. The build does not depend on generated assets.
- **No component registry?** Build the form and the footer from the motion system. It costs an hour or two more; nothing about the methodology changes.
- **No browser-preview tool?** Preview the site yourself: start a simple local server (for example `python3 -m http.server 8000`) and open `localhost:8000` in any browser. Scroll it down and up, then narrow the window or use your browser's phone view. That is the same QA the plugin asks for. See `skills/build-premium-site/references/setup-and-deploy.md`.

The point of the `~~` placeholders is that anyone can use this plugin with whatever they already have. The methodology (the reference discipline, the token system, the motion system, the signature moves, the workflow, the QA bar) is what matters, and none of it is locked to a particular vendor.
