# Engineering in the Open: design system

This is the design reference for the engineering site. It records every design token, type style, component pattern and illustration rule used in the page mock-ups. The values live in `tokens/build.py`, which writes `tokens/tokens.json` (W3C design tokens format, with dark and light modes under `$extensions.mode`) and `tokens/tokens.css`. To change a token, edit `build.py` and run `python3 tokens/build.py`. When this file and the tokens disagree, the tokens win.

"Engineering in the Open" is a working title. Anything in square brackets, such as `[Organization]` or `[Name]`, is a placeholder.

## 1. Principles

- **One story, told in blueprints.** Every illustration is an isometric blueprint of the same world: a shared foundation, blue SuperApps, violet Workbench tools and a white edge tower. Reuse the world; don't invent new visual metaphors.
- **Eyebrow colors by section.** Building in the open uses `tier-80-text`; Designing in the open uses `tier-15-text`.
- **Color means something.** Blue is the 80% (SuperApps, and the primary action). Violet is the 15% (the Workbench). White (dark slate in light mode) is the 5% (the edge). Red is reserved for the Stratos tenets and red lines. Don't use these colors decoratively.
- **Quiet chrome, loud content.** Thin 1px borders, generous space, no shadows, no gradients on components. The only gradient is the page background glow.
- **Everything has two readers.** Concept pages always offer a developer view and an end-user view.
- **Writing rules.** No em dashes anywhere. Write "SI", expanded on first use as "superintelligence (SI)". Sentence case for headings.

## 2. Color

Dark is the default theme. Light is the alternate. Both are defined for every semantic token.

### Semantic colors

| Token | Dark | Light | Use |
| --- | --- | --- | --- |
| `--eo-color-bg` | `#0B0D12` | `#F7F8FB` | Page background |
| `--eo-color-bg-elev` | `rgba(255,255,255,.02)` | `#FFFFFF` | Cards, tiles, panels |
| `--eo-color-bg-input` | `rgba(11,13,18,.6)` | `#FFFFFF` | Inputs, textareas |
| `--eo-color-text` | `#F2F4F8` | `#0F1420` | Headings, primary text |
| `--eo-color-text-soft` | `#A3ACBC` | `#4A5568` | Body copy, descriptions |
| `--eo-color-text-mute` | `#7C8799` | `#5F6B7D` | Mono labels, metadata |
| `--eo-color-line` | `rgba(255,255,255,.12)` | `rgba(15,20,32,.12)` | Card borders, list dividers |
| `--eo-color-line-soft` | `rgba(255,255,255,.08)` | `rgba(15,20,32,.08)` | Header and footer rules |
| `--eo-color-line-strong` | `rgba(255,255,255,.24)` | `rgba(15,20,32,.24)` | Secondary button border |
| `--eo-color-line-input` | `#6B7385` | `#7C8494` | Form field borders, at least 3:1 against the page (WCAG 1.4.11) |
| `--eo-color-track` | `rgba(255,255,255,.06)` | `rgba(15,20,32,.06)` | Empty part of bars |

### Tier and accent colors

| Token | Dark | Light | Use |
| --- | --- | --- | --- |
| `--eo-color-tier-80` | `#5B8CFF` | `#5B8CFF` | SuperApps fill, primary button, progress |
| `--eo-color-tier-80-text` | `#8FB0FF` | `#2F5FE0` | Links, blue eyebrows |
| `--eo-color-tier-80-deep` | `#3F6FE0` | `#3F6FE0` | Pressed states, avatar fill |
| `--eo-color-tier-15` | `#C4B5FD` | `#C4B5FD` | Workbench fill |
| `--eo-color-tier-15-text` | `#C4B5FD` | `#6D4FD8` | Violet eyebrows |
| `--eo-color-tier-5` | `#F5F7FF` | `#1F2533` | Edge fill |
| `--eo-color-tenet` | `#FF6B6B` | `#D93B3B` | Tenet gates and red lines |
| `--eo-color-tenet-text` | `#FF8A8A` | `#C22F2F` | Stratos tag and red-line text |
| `--eo-color-on-accent` | `#0B0D12` | `#FFFFFF` | Text on a blue button |
| `--eo-color-accent-wash` | `rgba(91,140,255,.14)` | `rgba(47,95,224,.10)` | Selected sidebar item |
| `--eo-color-accent-panel` | `rgba(91,140,255,.06)` | `rgba(47,95,224,.05)` | Subscribe panel fill |
| `--eo-color-accent-panel-line` | `rgba(91,140,255,.35)` | `rgba(47,95,224,.30)` | Subscribe panel border |

Contrast on `bg`: body text (`text-soft`) is 8.5:1 in dark and 7.1:1 in light. Mono labels (`text-mute`) are 5.4:1 in dark and 5.1:1 in light. Links (`tier-80-text`) are 9.1:1 in dark and 5.2:1 in light. Button text on `tier-80` is 6.2:1. Use `tier-80-text`, never `tier-80`, for text in light mode: `#5B8CFF` on white is only 3.2:1. Likewise use `tenet-text` for red text; `tenet` is for fills.

### Page background

The page is a blueprint sheet: a 64px grid of 1px lines plus a soft radial glow in the top right.

```css
background:
  linear-gradient(var(--eo-color-grid) 1px, transparent 1px) 0 0 / 64px 64px,
  linear-gradient(90deg, var(--eo-color-grid) 1px, transparent 1px) 0 0 / 64px 64px,
  radial-gradient(1200px 700px at 85% -10%, var(--eo-color-glow), transparent 60%),
  var(--eo-color-bg);
```

## 3. Typography

Three families, all open source and self-hostable (required for a restricted network):

| Role | Family | Weights | Token |
| --- | --- | --- | --- |
| Display | Inter Tight | 500, 600 | `--eo-font-display` |
| Body | Inter | 400, 600 | `--eo-font-body` |
| Labels | JetBrains Mono | 400, 500 | `--eo-font-mono` |

Self-host the fonts with `@fontsource/inter-tight`, `@fontsource/inter` and `@fontsource/jetbrains-mono`. Don't load Google Fonts in production; the mock-ups only do so for preview.

### Type scale

| Style | Family | Size | Weight | Line height | Tracking | Used for |
| --- | --- | --- | --- | --- | --- | --- |
| display-xl | Display | 64px | 600 | 1.02 | -0.02em | Home, Learn, Blog, Project and RFC h1 |
| display-l | Display | 56px | 600 | 1.04 | -0.02em | Concept, post and 404 h1 |
| display-m | Display | 40px | 600 | 1.1 | -0.02em | Featured post title, tier percentages |
| h2 | Display | 32px | 600 | 1.2 | -0.02em | Section headings |
| quote | Display | 30px | 500 | 1.3 | -0.02em | Pull quotes |
| h3-l | Display | 24px | 600 | 1.25 | -0.02em | Post list titles, concept tile titles |
| h3 | Display | 22px | 600 | 1.3 | -0.02em | Card and step titles |
| lede | Body | 20px (19px on concept pages) | 400 | 1.55 | 0 | Page intros |
| body-l | Body | 18px | 400 | 1.6 | 0 | Article body |
| body | Body | 16px | 400 | 1.5 | 0 | Cards, lists |
| small | Body | 15px | 400 or 600 | 1.5 | 0 | Nav, sidebar |
| mono | Mono | 13px | 400 | 1.4 | 0.06em, uppercase | Eyebrows, metadata, captions |

Below 768px: display-xl drops to 44px, display-l to 40px, display-m to 30px, h2 to 26px.

## 4. Space, radius and layout

- **Spacing scale (px):** 4, 8, 12, 16, 20, 24, 28, 32, 40, 48, 64, 72, 96, 120 as `--eo-space-1` through `--eo-space-30` (the suffix is the multiple of 4).
- **Common gaps:** 12 to 20 inside cards, 20 between cards, 28 to 40 between blocks inside a section, 64 between sections, 96 above the footer.
- **Radius:** `s` 10px (sidebar items), `m` 12px (inputs), `l` 16px (cards and tiles), `xl` 20px (panels and figures), `2xl` 24px (featured and subscribe panels), `pill` 999px (buttons, chips, toggles).
- **Container:** max width 1280px with 48px side padding (24px below 768px).
- **Doc layout:** concept pages use a 260px sidebar and a fluid article. Project and RFC pages use a fluid main column and a 340px aside. Both stack below 960px.
- **Grids:** cards use `repeat(auto-fit, minmax(220px, 1fr))`; concept tiles use `minmax(320px, 1fr)`.
- **Borders:** 1px `line` on cards; 1px `line-soft` on header and footer; 3px `tier-80` left border on pull quotes.
- **Shadows:** none.

## 5. Motion

- `--eo-motion-fast` 120ms for hover color and border changes.
- `--eo-motion-base` 200ms for the lens toggle and filter chips.
- Easing `cubic-bezier(.2,0,0,1)`.
- Respect `prefers-reduced-motion`: no transitions, no animated illustrations.
- Hero illustrations build in once on load: each build step rises 14px and fades in over 700ms, steps 140ms apart, and the promotion arc lands last. About 3.6s for the homepage hero, 1 to 1.5s for concept and project heroes, never 5s or more. Timing is in `tools/illustrations/animation.json`; see §7.
- Optional: on the home page the hero can step through `stage-0` to `stage-3` as the reader scrolls. Off for reduced motion.

## 6. Components

Every component below appears in at least one mock-up. Names match the Vue components listed in `HANDOFF.md`.

| Pattern | Spec |
| --- | --- |
| **Site header** | Logo cube (30px) plus wordmark in display 20/600. Nav links small 15px `text-soft`, current page `text` 600. Subscribe is a small primary pill (15px, padding 12px 20px). Bottom rule `line-soft`. |
| **Primary button** | Pill, `tier-80` fill, `on-accent` text, 16px/600, padding 14px 24px. Hover: `tier-80-text` fill. |
| **Secondary button** | Pill, transparent, 1px `line-strong`, `text` color. Hover: border `tier-80`. |
| **Eyebrow** | Mono 13px uppercase. Blue (`tier-80-text`) by default, violet for Workbench topics, `text-mute` for metadata. |
| **Tile / card** | `bg-elev`, 1px `line`, radius `l`, padding 24px, gap 12px. Linked tiles: border goes `tier-80` at 60% on hover and focus. |
| **Concept tile** | Tile with illustration (padding 8px 24px 0), eyebrow, h3-l title, body description, and two lens chips. |
| **Chip** | Mono 12px, padding 4px 10px, pill, 1px border. As a filter: selected chip is `text` fill with `bg` text. |
| **Capability bar** | Three segments 80/15/5 in tier colors, height 18 to 22px, radius half the height, on `track`. Caption in mono, centered, below. Always spans the full width; the 100% belongs to the whole bar. |
| **Lens toggle** | Pill group with 4px padding and 1px border. Two buttons: "I build things" and "I use what we build". Selected is primary fill. Uses `aria-pressed`. Remembers the choice in localStorage, wrapped in try/catch. |
| **Step list** | Rows with a 1px top rule, 20px vertical padding, a mono number column (32px) and an h3 plus body. |
| **Pull quote** | Display 30/500, 3px `tier-80` left border, 28px left padding, optional mono caption. |
| **Figure** | Panel (`bg-elev`, 1px `line`, radius `xl`, padding 32px) with centered illustration and a mono caption. |
| **Post row** | Date (mono, 120px), title (h3-l) plus excerpt, tag and read time on the right. 1px top rule. |
| **Item row** | Status chip, title (17px/600), mono meta on the right. For RFCs, ADRs and updates. |
| **Status chip colors** | Open for comment: `tier-80`. Accepted: `text-soft`. Proposed: `tier-15-text`. Superseded or rejected: `text-mute` with strikethrough title. |
| **Design status chips** | Feedback open and Readout ready: `tier-80-text`. Synthesis, Testing next week and Beta: `tier-15-text`. Proposed and Alpha: `text-soft`. Stable and Shipped: `text`. |
| **Severity chips** | Critical: `text` (bright outline). Major: `tier-15-text`. Minor: `text-mute`. Red stays reserved for tenets, so severity never uses it. |
| **Design work card** | Tile with a 150px thumbnail (radius 12px, 1px `line-soft`), type in mono, status chip, h3 title, mono meta line. |
| **Do and don’t** | Two panels. Do: border `tier-80` at 50%, mono label `tier-80-text`. Don’t: border `line-strong`, label `text-soft`. |
| **Tabs** | Underline tabs: 2px `tier-80` under the selected tab, `text` 600; others `text-soft`. Proper `tablist` roles and arrow-key navigation. |
| **Progress bar** | 8px, radius 4px, `track` behind `tier-80`. Use `role="progressbar"` with values. |
| **Roadmap** | Dot (12px), status, quarter, description. Done: `text-mute` dot. Now: `tier-80`. Next: `tier-15`. Later: outlined dot. |
| **Subscribe panel** | `accent-panel` fill, `accent-panel-line` border, radius `2xl`, padding 40px. Email input pill plus primary button. |
| **Footer** | Two mono lines in `text-mute`, top rule `line-soft`. |

Focus: every interactive element shows a 2px `tier-80-text` outline with 2px offset. Never remove outlines.

## 7. Illustrations

All illustrations are isometric blueprints, exported as standalone SVG in `public/illustrations/dark/` and `public/illustrations/light/`. `public/illustrations/manifest.json` lists each file with its size and alt text. 45 illustrations, 90 files.

### Projection

A point `(x, y, z)` in world units maps to screen `((x - y) * s * 0.866, (x + y) * s * 0.5 - z * s)`, where `s` is the scale in px per unit. Faces are drawn back to front. Strokes are 1 to 1.5px.

### Face palette

| Object | Top | Left | Right | Stroke |
| --- | --- | --- | --- | --- |
| SuperApp (80%) | `#86ABFF` | `#5B8CFF` | `#3F6FE0` | `rgba(255,255,255,.45)` |
| Workbench tool (15%) | `#E4DCFE` | `#C4B5FD` | `#A895F0` | `rgba(255,255,255,.5)` |
| Edge tower (5%), dark | `#FFFFFF` | `#EEF1F8` | `#C9D0DE` | `rgba(255,255,255,.9)` |
| Edge tower (5%), light | `#4A5368` | `#2A3142` | `#1B2130` | same |
| Tenet gate | `#FF9C9C` | `#FF6B6B` | `#D94848` | `rgba(255,255,255,.35)` |
| Foundation slab | `rgba(91,140,255,.10)` | `.20` | `.14` | `#5B8CFF`, grid lines `rgba(91,140,255,.22)` |
| Ghost (not yet built) | none | none | none | dashed `4 4`, white at 45% |

### Catalog

| Name | Shows | Used on |
| --- | --- | --- |
| `hero-scene` | The whole world, with a tool being promoted | Home hero, featured post |
| `stage-0-foundation` to `stage-3-edge` | The world filling up, one tier at a time | Home scroll story (optional) |
| `shared-building-blocks` | SuperApps and tools on one layer of blocks | Post, 80/15/5 |
| `logo-cube` | The logo | Header, favicon |
| `concept-mission-engineering`, `concept-80-15-5`, `concept-superapps`, `concept-mach`, `concept-deep-modules`, `concept-toolcraft` | One glyph per concept | Concept tiles, concept heroes |
| `tier-80-superapps`, `tier-15-workbench`, `tier-5-edge` | One glyph per tier | 80/15/5 tier cards |
| `project-mach1`, `project-stratos`, `project-mission-control` | One glyph per project | Building in the open, project pages |
| `project-mach1-architecture` | Five layers stacked above the foundation: screens, gates, the violet SI layer, blue platforms | MACH1 architecture hub, hero (animated) |
| `superapp-before`, `superapp-after` | Separate apps versus one shell | SuperApps |
| `superapp-anatomy` | Exploded SuperApp layers | SuperApps, post |
| `toolcraft-layers`, `toolcraft-tool` | What SI builds on, and the result | Toolcraft |
| `promotion-steps` | Eight steps from scratch to ship | Toolcraft, post |
| `edge-on-foundation` | The edge on the shared foundation | Post |
| `edge-outcome-use`, `-scale`, `-harvest`, `-stop` | Four edge outcomes | Post, 404 (stop) |
| `matrix-tool-data` and three siblings | The tool and data 2×2 | Post |
| `tenets-gates` | Five red gates on a path | Post, Stratos |
| `deep-vs-shallow` | Ousterhout rectangles (2D, not isometric) | Deep modules |
| `project-design` | Wireframe, prototype and finished layers stacked on the foundation | Designing in the open |
| `design-component` | A grid of blue and violet component blocks | Component pages, library panel |
| `principle-endure`, `principle-accountability`, `principle-human-centered`, `principle-tradecraft`, `principle-autonomy`, `principle-coupled` | One glyph per engineering principle | Engineering principles |

### Rules

- Swap dark and light files with the theme (see `IsoFigure` in `HANDOFF.md`). Don't recolor with CSS filters.
- Every illustration has alt text in the manifest. Decorative uses (the logo next to the wordmark) get `alt=""`.
- Scale with `width: 100%; height: auto`. Don't crop.
- To make a new illustration, extend the generator rather than drawing by hand, so the projection and palette stay exact: `python3 tools/illustrations/new.py NAME --alt "..." --template scene --animate` writes `tools/illustrations/drawings/NAME.py` from the blocks in `kit.py`, exports it and writes a preview page. The `new-illustration` skill in `.claude/skills/` walks through the whole process.

### Animation

Illustrations listed in `tools/illustrations/animation.json` also get a `<name>-animated.svg` copy whose shapes are grouped by build step. `PageHero` shows that copy whenever it exists (pass `still` to opt out). A drawing sets its steps with `I.step(n)`; without any, each block is its own step. The exporter writes the step count and any timing overrides onto the SVG and refuses a build-up of 5 seconds or more. To tune timing by eye, use the Toolcraft app in `tools/animation-tuner`: it plays any animated illustration with adjustable step, stagger, rise and arc, and copies the matching `animation.json` entry. Animated now: `hero-scene`, the six `concept-` glyphs, the three `project-` glyphs, `project-design` and `design-component`.
