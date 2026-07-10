# Connectors

This plugin is tool-agnostic and public, so it never names a specific product. Where a step could use an outside tool, it names a category with a `~~` prefix instead. When you see something like `~~image and video generation`, read it as "whatever tool of that kind you have connected." If you have none connected, the workflow still works; these tools are conveniences, not requirements.

## The placeholders used in this plugin

| Category | Placeholder | Options |
| --- | --- | --- |
| Image and video generation | `~~image and video generation` | Any AI image or video generator you have connected. Use it for cinematic b-roll, textures, and mood or atmosphere shots. Never use it to fake the actual product; real footage for the product, generated only for mood. |
| Browser preview | `~~browser preview` | Any tool that can open and screenshot a local page. Use it to watch every animation and check mobile and reduced-motion before shipping. |

## Neither is strictly required

- **No image or video generator?** Use your own photos and video, or free stock. Real footage of the real product is the best material anyway. The build does not depend on generated assets.
- **No browser-preview tool?** Preview the site yourself: start a simple local server (for example `python3 -m http.server 8000`) and open `localhost:8000` in any browser. Scroll it down and up, then narrow the window or use your browser's phone view. That is the same QA the plugin asks for. See `skills/build-premium-site/references/setup-and-deploy.md`.

The point of the `~~` placeholders is that anyone can use this plugin with whatever they already have. The methodology (the motion system, the signature moves, the workflow, the QA bar) is what matters, and none of it is locked to a particular vendor.
