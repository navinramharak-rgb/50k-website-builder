# Changelog

## 0.2.0
- Added `reference-gathering.md`: five to eight references with assigned roles, a direction sentence sharp enough to reject things, and the design evidence memo as the deliverable. Closes the biggest gap in the workflow, which previously began designing from a blank screen
- Added `premium-eye.md`: the five-tell pre-ship diagnostic (space, one accent, one type personality, one loud thing, one ask), an explicit anti-patterns list, and a plain-English glossary
- Design tokens are now a locked step before any section is built, and a token audit is an acceptance criterion at QA. No arbitrary colors, spacing, radii, shadows, or type sizes anywhere
- Added a solved-components rule: import forms, footers, pricing tables and marquees from a registry and restyle them to the tokens; never for the signature moment, never setting the visual language
- The skill now writes image and video generation prompts for the user instead of asking them to, and flags that aspect ratio and resolution are panel settings rather than prompt text
- Hardened the workflow into explicit gates: stop and confirm after the reference memo, and after the structure pass, before moving on
- Brand template now carries the direction sentence, the reference set, and a full token block
- Two new tool placeholders: `~~design reference research` and `~~component registry`

## 0.1.1
- Added MIT license, .gitignore, changelog, and a README banner
- Expanded the README with a quick start, a signature-move teaser, and a sharing and deploy guide

## 0.1.0
- Initial release: the build-premium-site skill, the GSAP motion system reference, a 19-move signature library, the starter template, and the beginner setup-and-deploy playbook
