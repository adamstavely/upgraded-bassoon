# Handoff: build the Engineering in the Open site in VitePress

This folder has what you need to build the internal engineering site: page mock-ups, design tokens, every illustration as SVG, the content as Markdown, and a starter VitePress theme. Read this file first, then `DESIGN.md`.

## 0. What's here

```
HANDOFF.md                  this file: build plan, sitemap, components, content model
DESIGN.md                   design system: color, type, space, components, illustration rules
package.json                vitepress + self-hosted fonts; scripts for dev, build, tokens, illustrations
tokens/
  build.py                  token values (edit here) → writes the two files below
  tokens.json               W3C design tokens, dark and light modes
  tokens.css                CSS custom properties (--eo-*) plus the VitePress --vp-c-* mapping
tools/illustrations/        Python generator for every isometric SVG (stdlib only)
docs/                       VitePress source (srcDir)
  .vitepress/config.ts      nav, sidebar, local search, footer
  .vitepress/theme/         extends the default theme; IsoFigure and CapabilityBar are done
  public/illustrations/     dark/ and light/ SVGs plus manifest.json (38 illustrations)
  index.md, learn/, agile/, blog/, open/, design/   all page content, with frontmatter
```

**Mock-ups:** the design canvas "Engineering site: every page, ready for VitePress" (Claude artifact). It has 17 artboards, each 1440px wide. Treat the artboards as the visual spec and this folder as the content and token spec. Where they differ on content, this folder wins.

## 1. Constraints

- **Restricted network.** Nothing may load from a CDN or third-party service at runtime. Fonts are self-hosted through `@fontsource`. Search is VitePress local search. No analytics, comments service or embeds. The comment form on RFC pages and the subscribe form are UI only until an internal endpoint is chosen; put the endpoint behind a single config value.
- **Accessibility.** WCAG 2.2 AA. Keyboard reachable everything, visible focus, `aria-pressed` on toggles and filter chips, `role="progressbar"` on progress bars, alt text from the illustration manifest, `prefers-reduced-motion` honored.
- **Writing rules for any copy you add.** No em dashes. Write "SI", expanded on first use as "superintelligence (SI)". Sentence case headings.
- **Themes.** Dark is the default (`appearance: 'dark'`). Light must work everywhere; the tokens already define both.

## 2. Sitemap and mock-ups

| Route | Content file | Layout | Artboard |
| --- | --- | --- | --- |
| `/` | `docs/index.md` | `home-eo` | Home |
| `/learn/` | `docs/learn/index.md` | `learn-index` | Learn (index) |
| `/learn/mission-engineering` | `docs/learn/mission-engineering.md` | `concept` | Learn: Mission engineering |
| `/learn/80-15-5` | `docs/learn/80-15-5.md` | `concept` | Learn: 80 / 15 / 5 |
| `/learn/superapps` | `docs/learn/superapps.md` | `concept` | Learn: SuperApps |
| `/learn/mach` | `docs/learn/mach.md` | `concept` | Learn: MACH architecture |
| `/learn/deep-modules` | `docs/learn/deep-modules.md` | `concept` | Learn: Deep modules |
| `/learn/toolcraft` | `docs/learn/toolcraft.md` | `concept` | Learn: Toolcraft |
| `/agile/` | `docs/agile/index.md` | `agile-index` | Agile (index, content to come) |
| `/blog/` | `docs/blog/index.md` | `agile-index` | Agile (index) | Hero, "What’s coming" topic tiles from `coming`, "In the meantime" panel from `meanwhile`, subscribe panel. Replace the topics with real pages as they're written. |
| `blog-index` | Blog (index) |
| `/blog/<yyyy-mm-slug>` | `docs/blog/*.md` | `post` | Blog post |
| `/open/` | `docs/open/index.md` | `open-index` | Projects |
| `/open/mach1`, `/open/stratos`, `/open/mission-control` | `docs/open/*.md` | `project` | Project detail (MACH1) |
| `/open/decisions/<kind>-<nnn>-<slug>` | `docs/open/decisions/*.md` | `decision` | Decision / RFC detail |
| `/design/` | `docs/design/index.md` | `design-index` | Design Studio |
| `/design/work/<yyyy-mm-slug>` | `docs/design/work/*.md` | `design-work` | Design work detail (usability test) |
| `/design/components/<slug>`, `/design/patterns/<slug>` | `docs/design/components/*.md`, `docs/design/patterns/*.md` | `design-component` | Component detail (Evidence pane) |
| any missing route | theme `not-found` slot | `NotFound` | 404 |

The home, Blog index, Open and Design pages list content collected from other files (see §5); they have little body content of their own.

## 3. Layouts

Register each in `theme/Layout.vue` and pick it by `frontmatter.layout`. Wrap the default theme's `Layout` so the nav, local search and appearance toggle keep working. Restyle the default nav to match the mock-up header (logo cube, wordmark, three links, Subscribe pill); don't rebuild it.

| Layout | Build from the artboard | Notes |
| --- | --- | --- |
| `home-eo` | Home | Hero (text left, `hero-scene` right), north star panel with `CapabilityBar` and the three tier stats, six concept tiles, latest three posts, three project tiles, subscribe panel. |
| `learn-index` | Learn (index) | Hero, concept tile grid from `createContentLoader('learn/*.md')` sorted by `order`, "Start in this order" list and vocabulary from frontmatter, subscribe panel. |
| `concept` | Any Learn: artboard | Two columns: sidebar (from config) and article. Hero row: eyebrow (`Concept · {readTime} min read`), h1, lede, `illustration`. Then the Markdown body. Then the lens section from `frontmatter.lenses`. Then previous and next by `order`, wrapping to `/learn/`. |
| `blog-index` | Blog (index) | Hero, featured post (newest, or `featured: true`), topic filter chips from `topics`, post rows, pagination by `pageSize`. |
| `post` | Blog post | Article with a sticky table of contents built from h2 anchors, author and date header, related concept tiles at the end. |
| `open-index` | Projects | Three project panels (glyph, kicker, title, summary, pillars, latest update, follow link), "Open for comment" list, "Recent decisions" list, sessions panel. |
| `project` | Project detail (MACH1) | Hero with the project glyph, pillars (with progress bars when `progress` is set), roadmap, decisions filtered by `project`, latest posts tagged with the project, aside with status and people. Stratos also renders `tenets` with the `tenets-gates` illustration. |
| `decision` | Decision / RFC detail | Hero (`{kind}-{number:03}` eyebrow), Markdown body, aside with status, dates, author, deciders, project, related, and a comments section for RFCs. |
| `design-index` | Design Studio | Hero, type filter chips (from `types`), a grid of work cards from `design/work/*.md` plus components and patterns, newest first; "Join a session" from `sessions`; components and patterns panel with counts by status from the data loader; "How we share" from `principles`; subscribe panel. |
| `design-work` | Design work detail | One layout for research, usability tests, mock-ups and prototypes. Hero, `stats`, `gallery` (real screenshots or exported frames), Markdown body, `findings` with severity, a feedback form when `feedbackOpen`, and an aside with type, status, team, method, participants, project, related and the prototype link. Hide any block whose frontmatter is missing, so a mock-up post can be just a gallery and a paragraph. |
| `design-component` | Component detail | For components and interaction patterns. Preview, Code and Accessibility tabs (real tablist), live preview of the web component, then the Markdown body, `props` table, `do` and `dont` panels, `related` and `changelog`; aside with status, version, owner, package, used in. |
| `NotFound` | 404 | Ghost cube (`edge-outcome-stop`), three buttons. |

## 4. Components

`IsoFigure` and `CapabilityBar` are written. Build the rest; specs are in `DESIGN.md` §6.

| Component | Props | Used in Markdown? |
| --- | --- | --- |
| `IsoFigure` ✅ | `name`, `caption?`, `decorative?`, `framed?` | Yes |
| `CapabilityBar` ✅ | `caption?`, `height?` | Yes |
| `CardGrid` | default slot of `ConceptCard`s | Yes |
| `ConceptCard` | `eyebrow`, `title`, `figure?`, default slot | Yes |
| `StepList` / `StepItem` | `StepItem`: `n`, `title`, default slot | Yes |
| `LensToggle` | `dev: {title, body}[]`, `user: {title, body}[]` | No, rendered by `concept` |
| `ConceptTile` | `link`, `navTitle`, `title`, `lede`, `illustration` | No |
| `PostList` / `PostRow` | `posts`, `filter?` | No |
| `ProjectCard` | project frontmatter | No |
| `ItemRow` | `tag`, `status`, `title`, `meta`, `link` | No |
| `RoadmapList` | `items: {status, when, text}[]` | No |
| `SubscribeForm` | `endpoint?` | No |
| `DesignCard` | design frontmatter | No |
| `SessionList` | `sessions[]` | No |
| `FindingList` | `findings[]` | No |
| `PropsTable` | `props[]` | No |
| `ComponentPreview` | `tag`, `props?` | Yes, on component pages |

Notes:

- **LensToggle** defaults to "I build things". It remembers the reader's choice in `localStorage` under `eo-lens`, inside try/catch, and applies it on every concept page. Both lists stay in the DOM; hide the inactive one with `hidden` so it's still searchable.
- **Markdown components** must be registered globally in `theme/index.ts`. The concept bodies already use `CardGrid`, `ConceptCard`, `StepList`, `StepItem`, `IsoFigure` and `CapabilityBar`, and `toolcraft.md` uses a `::: info` container (style it as a bordered panel, not the default blue box).
- **Status chip colors** and **post tag colors** are in `DESIGN.md` §6.

## 5. Content model

Use `createContentLoader` data loaders (`*.data.ts`) for listings.

**Concept** (`docs/learn/*.md`): `layout: concept`, `title`, `navTitle`, `order`, `readTime`, `lede`, `illustration`, `lenses.dev[]`, `lenses.user[]`.

**Post** (`docs/blog/*.md`): `layout: post`, `title`, `date`, `author`, `tags[]`, `readTime`, `illustration?`, `excerpt`, `featured?`, `project?`. Name files `yyyy-mm-slug.md`.

**Project** (`docs/open/*.md`, except `index.md`): `layout: project`, `title`, `eyebrow`, `kicker`, `summary` (for cards), `lede` (for the page), `illustration`, `status`, `sponsor`, `lead`, `channel`, `related[]`, `pillars[] {title, note?, progress?}`, `roadmap[] {status: Done|Now|Next|Later, when, text}`, `tenets[]?`, `latestUpdate? {date, text, link}`.

**Decision** (`docs/open/decisions/*.md`): `layout: decision`, `kind: RFC|ADR`, `number`, `title`, `status: Open for comment|Proposed|Accepted|Superseded|Rejected`, `date?`, `commentsClose?`, `author`, `deciders`, `project?`, `related[]`, `lede`. An RFC with `commentsClose` in the future appears under "Open for comment"; everything else is listed under "Recent decisions", newest first.

**Design work** (`docs/design/work/*.md`): `layout: design-work`, `type: Research|Usability testing|Mock-ups|Prototype`, `title`, `cardTitle?`, `eyebrow`, `lede`, `status: In discovery|Synthesis|Feedback open|Testing next week|Readout ready|Ready for dev|Shipped`, `date`, `team[]`, `method?`, `participants?`, `project?`, `superapp?`, `thumbnail`, `prototype?`, `feedbackOpen?`, `related[]`, `stats[]?`, `gallery[]?`, `findings[] {severity: Critical|Major|Minor, title, body, evidence}?`.

**Component or pattern** (`docs/design/components/*.md`, `docs/design/patterns/*.md`): `layout: design-component`, `kind: Component|Interaction pattern`, `title`, `lede`, `status: Alpha|Beta|Stable|Deprecated`, `version?`, `owner`, `package?`, `tag?` (custom element name), `usedIn`, `workbench?`, `libraryLink?`, `illustration`, `props[]?`, `do[]?`, `dont[]?`, `related[] {kind, title, link}`, `changelog[] {version, text}`.

**Thumbnails and galleries.** The mock-ups use gray wireframe stand-ins where real screenshots will go. In the site, `thumbnail` and `gallery` are real images exported from the design tool or captured from prototypes, kept in `docs/public/design/`. Don't draw the wireframe stand-ins.

**Live component previews.** Component pages should render the real web component from the internal component package, not a picture of it. Load the package locally (bundled or from the internal registry), never from a CDN.

**Sample content.** The 80 / 15 / 5 post, the six concept pages, the vocabulary, the project pillars and the Stratos tenets are real. These are samples to replace: the other blog posts shown in the Blog index mock-up, the MACH1 roadmap and progress figures, RFC-014’s details and comments, the design work items, sessions and library counts, the round 2 findings, and every `[bracketed]` placeholder.

## 6. Tokens and theming

- Import `tokens/tokens.css` once (done in `theme/index.ts`). It defines every `--eo-*` variable for light in `:root` and for dark in `.dark`, and maps the VitePress `--vp-c-*` variables onto them so default theme pieces (search, code blocks, tables) match.
- Use `--eo-*` variables in components. Don't hard-code hex values.
- Illustrations are not recolored by CSS. `IsoFigure` swaps between `dark/` and `light/` files.

## 7. Build order

1. `npm install`, `npm run dev`, confirm the starter theme loads with tokens and fonts.
2. Header, footer and page background to match the mock-ups in both themes.
3. Markdown components, then the `concept` layout. Check all six concept pages.
4. Data loaders, then `learn-index`, `blog-index`, `post`.
5. `open-index`, `project`, `decision`.
6. `design-index`, `design-work`, `design-component`.
7. `home-eo`, then `NotFound`.
8. Responsive pass at 375, 768, 1024 and 1440. Accessibility pass (axe, keyboard only, both themes).

## 8. Done when

- Every route in §2 matches its artboard at 1440px in dark, and reads well in light.
- No network request leaves the site at runtime (check the browser network panel).
- `npm run build` succeeds with no dead links.
- Every illustration has alt text, every page has one h1, and Lighthouse accessibility is 100.
- `npm run tokens` and `npm run illustrations` regenerate their files with no diff.
