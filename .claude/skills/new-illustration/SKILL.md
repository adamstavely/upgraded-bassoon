---
name: new-illustration
description: Make a new isometric illustration for the DOAE Engineering site, in the house style, with dark and light versions, alt text and an optional build-up animation. Use when a page needs a new illustration, a concept or project needs a glyph or hero image, or someone asks to change how an illustration animates.
---

# New illustration

Every picture on this site is an isometric blueprint of one world: a shared foundation, blue SuperApps, violet Workbench tools and a white edge tower. New illustrations reuse that world. Never draw SVG by hand and never invent a new visual metaphor; extend the generator in `tools/illustrations/`.

## 1. Decide what it shows

Write the alt text first, in one plain sentence: what is in the picture, not what it means. No "image of", no em dashes. If you can't write it, the idea isn't clear yet.

Pick colors by meaning, not looks (`kit.py` has a block for each):

| Block | Color | Stands for |
| --- | --- | --- |
| `superapp` | blue | the 80%: products a team supports |
| `tool` | violet | the 15%: tools people build for themselves |
| `edge` | white (dark ink in light mode) | the 5%: innovation at the edge |
| `gate` | red | a check or gate; use sparingly |
| `foundation` | blue slab with grid | the shared foundation most scenes stand on |
| `ghost` | dashed outline | planned, not built yet |
| `slab` | thin layer | a layer in a stack (`white`, `violet`, `blue`, `glass`) |
| `screen`, `contract`, `sightline`, `promote`, `dot`, `shadow` | details | screens, interfaces, oversight, the promotion arc |

Check `DESIGN.md` §7 (catalog) for an existing illustration that already says it.

## 2. Scaffold

```sh
python3 tools/illustrations/new.py NAME --alt "ALT TEXT" --template scene|stack|row|grid|blank [--animate] [--scale 16]
```

- `NAME` is kebab-case with a prefix for where it's used: `concept-`, `project-`, `principle-`, `design-`, or a plain name for post figures.
- `--animate` only for illustrations shown in a page hero (`illustration:` in a concept, project or design page's frontmatter, or `hero.illustration` on an index page). In-body figures stay still.
- It writes `tools/illustrations/drawings/NAME.py`, exports every illustration and writes a preview page.

## 3. Draw

Edit `drawings/NAME.py`. Rules that keep it in the house style:

- World units: x and y along the ground, z up. Glyphs fit on a 6 x 6 foundation (`foundation(I)`, top at z 0.4).
- Draw back to front: a shape with a larger x + y is nearer the viewer, so draw it later. Sort lists of blocks by `x + y`.
- Draw for dark mode only. `export.py` derives the light copy.
- Keep it sparse: four to ten blocks for a glyph.
- Strokes come from the blocks. Don't pass custom colors unless the palette in `DESIGN.md` §7 has them.

## 4. Animate (heroes only)

Each `I.step(n)` starts build step n. Shapes drawn after it rise into place together, n x 140 ms after the first. Without any `I.step()` calls, every block becomes its own step automatically. Put a promotion arc in `I.step('arc')` so it lands last.

- Tell a story with the order: foundation first, then what stands on it, then the detail that makes the point.
- Gaps in step numbers are pauses. Drawing order and step order can differ (the hero draws the tower early for depth but gives it step 14).
- Timing lives in `tools/illustrations/animation.json`: the site-wide defaults and per-illustration overrides (`step`, `stagger`, `rise`, `arc`). The exporter refuses any build-up of 5 seconds or longer (WCAG 2.2.2), and the site turns animation off under `prefers-reduced-motion`.
- To tune by eye, run the animation tuner (`cd tools/animation-tuner && npm install && npm run dev`). Pick the illustration, scrub the timeline, adjust step, stagger, rise and arc, then **Copy settings** and paste the entry into `animation.json`. `npm run illustrations` refreshes the tuner's data.
- The homepage hero runs about 3.6 s; concept and project heroes about 1 to 1.5 s. Stay in that range.

## 5. Check

```sh
python3 tools/illustrations/new.py --preview NAME
```

Open the preview page it prints (`tools/illustrations/.preview/index.html`) or screenshot it with Playwright. Look at dark and light, still and animated. Check:

- nothing overlaps wrongly (draw order) and nothing is clipped
- the light copy reads as well as the dark one
- the animation tells the story in order and settles on the same picture as the still

## 6. Use it

- In Markdown: `<IsoFigure name="NAME" />`, optionally with `caption="..."`.
- As a hero: set `illustration: NAME` in the page frontmatter. `PageHero` animates it automatically if it is in `animation.json`.
- Add a row to the catalog in `DESIGN.md` §7 and update the count there.
- Run `npm run build` and look at the page in both themes.

Commit the drawing file, `animation.json` if changed, and the regenerated files in `docs/public/illustrations/` (both `.svg` copies, any `-animated.svg` copies, and `manifest.json`).
