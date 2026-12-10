import { defineConfig } from 'vitepress'
import fs from 'node:fs'
import path from 'node:path'
import { writeFeed } from './feed'
import { GLOSSARY_MD } from './glossary'
import { withMermaid } from 'vitepress-plugin-mermaid'
import abbr from 'markdown-it-abbr'
import footnote from 'markdown-it-footnote'
import { groupIconMdPlugin, groupIconVitePlugin } from 'vitepress-plugin-group-icons'
import { tabsMarkdownPlugin } from 'vitepress-plugin-tabs'
import llmstxt from 'vitepress-plugin-llms'

/**
 * Site-wide settings that change per deployment live here.
 * - SITE_URL: absolute origin, used for the RSS feed and sitemap.
 * - FORM_ENDPOINT: the internal endpoint for the subscribe and comment forms.
 *   Leave empty until one is chosen; the forms then stay UI only.
 */
const SITE_URL = process.env.DOAE_SITE_URL ?? ''
const FORM_ENDPOINT = process.env.DOAE_FORM_ENDPOINT ?? ''
const REPO_EDIT_URL = process.env.DOAE_EDIT_URL ?? 'https://github.com/adamstavely/upgraded-bassoon/edit/main/docs/:path'

const SITE_TITLE = 'DOAE Engineering'

// Layouts that render inside the default theme's doc layout, so they keep the
// "On this page" outline, last updated stamp, edit link and doc footer.
const DOC_LAYOUTS = ['concept', 'post', 'project', 'decision', 'design-work', 'design-component']

const INDEX_LAYOUTS = ['home-eo', 'learn-index', 'blog-index', 'open-index', 'design-index']

const WORDS_PER_MINUTE = 230

function countWords(src: string) {
  const body = src
    .replace(/^---[\s\S]*?---/, '') // frontmatter
    .replace(/<[^>]+>/g, ' ') // tags and components
    .replace(/[#>*_`|\-[\]()]/g, ' ')
  return body.split(/\s+/).filter(Boolean).length
}

export default withMermaid(defineConfig({
  title: SITE_TITLE,
  titleTemplate: `:title · ${SITE_TITLE}`,
  description: 'How we build, and why, out in the open.',
  lang: 'en-US',
  cleanUrls: true,
  lastUpdated: true,
  appearance: 'dark', // dark is the default look; light is the alternate
  head: [
    ['link', { rel: 'icon', type: 'image/svg+xml', href: '/illustrations/dark/logo-cube.svg' }],
    ['link', { rel: 'alternate', type: 'application/rss+xml', title: `${SITE_TITLE} blog`, href: '/feed.xml' }],
    ['meta', { name: 'theme-color', content: '#0B0D12' }]
  ],
  srcExclude: ['**/README.md'],
  markdown: {
    image: { lazyLoading: true },
    // Keep heading anchors readable; custom {#ids} in content still win.
    anchor: { level: [2, 3] },
    config(md) {
      md.use(footnote)
      md.use(abbr)
      md.use(groupIconMdPlugin)
      md.use(tabsMarkdownPlugin)
      // Append the shared glossary so every page gets the same abbreviations.
      // markdown-it-abbr strips the definitions from the output.
      const parse = md.parse.bind(md)
      md.parse = (src, env) => parse(`${src}\n\n${GLOSSARY_MD}\n`, env)
    }
  },
  vite: {
    plugins: [
      groupIconVitePlugin(),
      // Writes /llms.txt and /llms-full.txt so AI assistants can read the site.
      llmstxt({ title: SITE_TITLE, description: 'How we build, and why, out in the open.' })
    ]
  },
  // Diagrams from ```mermaid fences, rendered in the browser with no outside calls.
  mermaid: { fontFamily: 'Inter, system-ui, sans-serif', sequence: { useMaxWidth: true, mirrorActors: false } },
  mermaidPlugin: { class: 'eo-mermaid' },
  sitemap: SITE_URL ? { hostname: SITE_URL } : undefined,

  transformPageData(pageData, { siteConfig }) {
    const fm = pageData.frontmatter
    const pageType = fm.layout

    // Reading time: authored value wins, otherwise computed from the source.
    try {
      const src = fs.readFileSync(path.join(siteConfig.srcDir, pageData.relativePath), 'utf8')
      const words = countWords(src)
      fm.wordCount = words
      fm.readingTime = fm.readTime ?? Math.max(1, Math.round(words / WORDS_PER_MINUTE))
    } catch {
      /* virtual pages have no source */
    }

    if (DOC_LAYOUTS.includes(pageType)) {
      fm.pageType = pageType
      fm.layout = 'doc'
      fm.pageClass = [fm.pageClass, 'eo-doc', `eo-doc--${pageType}`].filter(Boolean).join(' ')
      // Concept pages draw their own previous and next cards that wrap to /learn/.
      fm.prev = false
      fm.next = false
      if (pageType !== 'concept') fm.sidebar = false
    }

    // Full-width index pages never show the Learn sidebar or an aside.
    if (INDEX_LAYOUTS.includes(pageType)) {
      fm.sidebar = false
      fm.aside = false
    }

    // Social and search descriptions from the page's own summary.
    const description = fm.description ?? fm.lede ?? fm.excerpt ?? fm.summary ?? fm.hero?.lede
    if (description) {
      fm.head ??= []
      fm.head.push(['meta', { name: 'description', content: description }])
      fm.head.push(['meta', { property: 'og:description', content: description }])
    }
    fm.head ??= []
    fm.head.push(['meta', { property: 'og:title', content: fm.title ?? SITE_TITLE }])
  },

  async buildEnd(siteConfig) {
    await writeFeed(siteConfig, { siteUrl: SITE_URL, title: SITE_TITLE })
  },

  themeConfig: {
    siteTitle: SITE_TITLE,
    logo: { dark: '/illustrations/dark/logo-cube.svg', light: '/illustrations/light/logo-cube.svg', alt: '' },
    nav: [
      { text: 'Learn', link: '/learn/', activeMatch: '^/learn/' },
      { text: 'Principles', link: '/principles', activeMatch: '^/principles' },
      { text: 'Blog', link: '/blog/', activeMatch: '^/blog/' },
      { text: 'Building in the open', link: '/open/', activeMatch: '^/open/' },
      { text: 'Designing in the open', link: '/design/', activeMatch: '^/design/' }
    ],
    sidebar: {
      '/learn/': [
        {
          text: 'Learn',
          link: '/learn/',
          items: [
            { text: 'Mission engineering', link: '/learn/mission-engineering' },
            { text: '80 / 15 / 5', link: '/learn/80-15-5' },
            { text: 'SuperApps', link: '/learn/superapps' },
            { text: 'MACH architecture', link: '/learn/mach' },
            { text: 'Deep modules', link: '/learn/deep-modules' },
            { text: 'Toolcraft', link: '/learn/toolcraft' }
          ]
        }
      ]
    },
    outline: { level: [2, 3], label: 'On this page' },
    lastUpdated: {
      text: 'Last updated',
      formatOptions: { dateStyle: 'medium', timeStyle: 'short' }
    },
    editLink: REPO_EDIT_URL ? { pattern: REPO_EDIT_URL, text: 'Suggest a change to this page' } : undefined,
    docFooter: { prev: 'Previous', next: 'Next' },
    returnToTopLabel: 'Back to top',
    externalLinkIcon: true,
    search: {
      provider: 'local', // runs offline; no external search service
      options: {
        detailedView: true,
        miniSearch: { searchOptions: { fuzzy: 0.2, prefix: true, boost: { title: 4, text: 2 } } }
      }
    },
    // Custom settings read by the theme.
    eo: {
      formEndpoint: FORM_ENDPOINT,
      footer: {
        left: `${SITE_TITLE} · [Organization] · internal`,
        right: '80 / 15 / 5 · for 100% of the people'
      }
    }
  } as any
}))
