# DOAE Engineering

The internal engineering site, built with [VitePress](https://vitepress.dev). It follows the design handoff in `HANDOFF.md` and `DESIGN.md`, and the 17 page mock-ups.

## Run it

```bash
npm install
npm run dev       # http://localhost:5173
npm run build     # static site in docs/.vitepress/dist
npm run preview
```

Node 18 or later. Everything is self-hosted (fonts via `@fontsource`, offline local search), so the built site makes no requests outside itself.

## Settings per deployment

Set these as environment variables at build time:

| Variable | What it does |
| --- | --- |
| `DOAE_SITE_URL` | Absolute origin, e.g. `https://engineering.internal`. Turns on `sitemap.xml` and absolute links in `feed.xml`. |
| `DOAE_FORM_ENDPOINT` | Internal endpoint for the subscribe, RFC comment and design feedback forms. Empty means the forms are UI only. |
| `DOAE_EDIT_URL` | Pattern for the "Suggest a change" link (`:path` is the file). Defaults to this repository on GitHub. Set to an empty string to hide it. |

## VitePress features in use

- **On this page outline** on the right of every article page (concepts, posts, projects, decisions, design work and components), with headings from Markdown and from the layout (for example "What it means for you" and "Comments").
- **Last updated** date and time in the doc footer, and on posts next to the byline. It comes from git, so CI must check out full history (`fetch-depth: 0` in GitHub Actions).
- **Reading time** in concept and post eyebrows: `readTime` from frontmatter when set, otherwise computed from the word count at build time.
- **Local search** (Ctrl K / Cmd K), fuzzy and prefix matching, with a detailed view. Hidden lens content stays in the DOM so it is searchable.
- **Edit link** ("Suggest a change to this page").
- **RSS feed** for the blog at `/feed.xml`, written at build time.
- **Sitemap** when `DOAE_SITE_URL` is set.
- **Click to zoom** on article diagrams (`medium-zoom`, bundled).
- **Diagrams** from ` ```mermaid ` fences (`vitepress-plugin-mermaid`), drawn in the browser and themed for dark and light. Example: RFC-014.
- **Code groups with file icons** (`::: code-group`, `vitepress-plugin-group-icons`). Example: RFC-014's example policy.
- **Content tabs** (`:::tabs` with `== Label`, `vitepress-plugin-tabs`) for prose and code side by side. Keep each label to one word: the plugin builds element ids from it, and a space makes the tab's `aria-controls` invalid. Example: the evidence pane's "Add it to your app".
- **Acronym tooltips** (`markdown-it-abbr`). Acronyms are defined once in `docs/.vitepress/glossary.ts` and apply to every page.
- **Hero animations**: hero illustrations build themselves in once on load (about 3.6 seconds on the homepage, 1 to 1.5 seconds elsewhere), and stay still under reduced motion. Which ones animate, and their timing, is set in `tools/illustrations/animation.json`.
- **Footnotes** (`markdown-it-footnote`): `text[^id]` and `[^id]: note`. Example: the 80 / 15 / 5 post.
- **llms.txt**: `/llms.txt` and `/llms-full.txt` are written at build time (`vitepress-plugin-llms`) so AI assistants can read the site.
- Learn **sidebar**, dark default with a light **appearance toggle**, clean URLs, lazy images, page descriptions from each page's lede for search and link previews.

## Where things are

```
docs/                       content (srcDir)
  index.md, learn/, blog/, open/, design/
  public/illustrations/     dark and light SVGs plus manifest.json (alt text)
  .vitepress/config.ts      nav, sidebar, outline, search, reading time, feed
  .vitepress/theme/
    Layout.vue              wraps the default theme and fills its slots
    layouts/                index page layouts, doc hero, aside panel, before/after blocks, 404
    components/             Markdown and layout components
    data/*.data.ts          content loaders for listings
    styles/                 base utilities, header and sidebar chrome, article typography
tokens/                     design tokens (edit build.py, then npm run tokens)
tools/illustrations/        illustration generator (npm run illustrations); new.py starts a new one
tools/animation-tuner/      Toolcraft app to preview and tune hero animations (cd there, npm install, npm run dev)
.claude/skills/             Claude Code skill: new-illustration
```

### Layouts

`frontmatter.layout` picks the page type. `home-eo`, `learn-index`, `blog-index`, `open-index` and `design-index` are full-width pages. `concept`, `post`, `project`, `decision`, `design-work` and `design-component` render inside the default doc layout so they keep the outline, last updated stamp and edit link; their hero, aside panel and extras come from frontmatter.

### Markdown components

`IsoFigure`, `CapabilityBar`, `CardGrid`, `ConceptCard`, `StepList`, `StepItem`, plus these that read the page frontmatter so you can place them in the body:

- design work: `<DesignStats />`, `<DesignGallery />`, `<DesignFindings />`
- components and patterns: `<ComponentProps />`, `<ComponentUsage />`

### Sample content

Pages and values marked as samples in `HANDOFF.md` §5 are still placeholders: the five sample posts (`sample: true`, from the Blog index mock-up), MACH1 roadmap and progress, RFC-014 comments, design work, sessions, and every `[bracketed]` value. Screenshots for design cards and galleries go in `docs/public/design/`; until they exist a "Screenshot to come" placeholder is shown. The Evidence pane preview is a static stand-in until the `@[org]/evidence-pane` web component is bundled; once `customElements.get('eo-evidence-pane')` is defined, the real component renders instead.
