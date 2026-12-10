# Accessibility

The site targets **WCAG 2.2 level AA**. This file records how it was reviewed, what was fixed and what to keep checking.

## Review, December 2026

**Automated:** axe-core with the WCAG 2.0, 2.1 and 2.2 A and AA rules plus best practices, run on all 27 pages, in dark and light themes, at 1440px and 320px wide (108 page runs). Result after fixes: **no violations**, and no page scrolls sideways at 320px.

**Manual:** keyboard order and visible focus, skip link, target size, non-text contrast, live regions, text spacing, reduced motion, alternative text, diagram descriptions and the name of every control.

## What was fixed

| WCAG criterion | Problem | Fix |
| --- | --- | --- |
| 1.3.1 Info and relationships | Index pages had no `main` landmark; heroes and page footers sat outside every landmark | The whole content area is one `<main>` (`theme/overrides/VPContent.vue`, `VPDoc.vue`); page heroes are no longer `<header>` (banner) elements |
| 1.3.1 | Two `contentinfo` landmarks on article pages | The page footer is a `<div>`; the site footer is the only `contentinfo` (`theme/overrides/VPDocFooter.vue`) |
| 1.3.1 | Learn vocabulary list put `<dt>`/`<dd>` inside extra wrappers | Plain `dl > div > dt + dd`; the numbers are drawn by CSS and hidden from assistive technology |
| 1.3.1 | Building in the open jumped from `h1` to `h3` | Project cards use `h2` |
| 1.3.1 | A table header cell was empty | Header text added |
| 1.4.3 Contrast (minimum) | Light theme code colors were below 4.5:1 | Code uses `github-light-high-contrast` in the light theme |
| 1.4.3 | Selected lens button in light theme was 3.2:1 | Darker blue background (over 5:1) |
| 1.4.10 Reflow | Header, subscribe form, design panel, lens toggle and wide tables scrolled the page sideways at 320px | Tighter header at 400px and below; flexible minimum widths; tables scroll inside their own region |
| 1.4.11 Non-text contrast | Form field borders were about 1.6:1 (light) and 2:1 (dark) | New token `--eo-color-line-input`, at least 3.5:1 in both themes |
| 2.1.1 Keyboard | Scrolling tables could not be reached by keyboard | Each table wrapper is a focusable, labelled region |
| 2.4.3 Focus order | The Learn sidebar heading was a focusable `<div>` that did nothing | The sidebar is a flat list of links |
| 2.4.11 Focus not obscured | Focused items could scroll under the sticky header | `scroll-padding-top` matches the header height |
| 2.5.3 Label in name | Search button's name did not match its visible text, and had no name on phones | Named "Search" from text; shortcut exposed with `aria-keyshortcuts` (`theme/overrides/VPNavBarSearchButton.vue`) |
| 4.1.2 Name, role, value | Content tabs had invalid `aria-controls` values | Tab labels are one word (see README) |
| 4.1.2 | The sequence diagram had no accessible name | `accTitle` and `accDescr` in the Mermaid source |
| 4.1.3 Status messages | Form confirmations were inserted with their live region, so they were often not announced | Live regions stay in the page; only their text changes |

## Already in place

Skip link, `lang="en-US"`, visible 2px focus outline, alt text on every illustration (decorative uses are empty), the lens toggle with `aria-pressed`, the component preview tabs with arrow-key support, labelled form fields, `prefers-reduced-motion` support, acronyms with `<abbr title>`, and no content that depends on color alone.

## Keep it accessible

- **Diagrams:** give every ` ```mermaid ` block an `accTitle` and an `accDescr`.
- **Tabs:** keep `:::tabs` labels to one word.
- **Images:** add alt text to `public/illustrations/manifest.json` for every new illustration, and pass `decorative` when the image repeats nearby text.
- **Animation:** hero illustrations build in once on load, in under 5 seconds (the generator enforces it), and not at all under `prefers-reduced-motion`. Don't loop them or make them longer; that would need a pause control (WCAG 2.2.2).
- **Colors:** use the tokens; text needs 4.5:1, borders that identify controls need 3:1.
- **Tables:** write Markdown tables with a header row; they are wrapped for scrolling automatically.
- **Re-test:** run axe on changed pages in both themes and at 320px wide before merging.

## Not covered by automated tests

Screen reader testing with NVDA, JAWS and VoiceOver, and testing with real users of assistive technology, are still worth doing before launch. Mermaid's text diagrams and third-party component internals (local search modal, code-group tabs) follow their libraries' own accessibility.
