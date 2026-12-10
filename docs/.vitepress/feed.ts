import { createContentLoader, type SiteConfig } from 'vitepress'
import fs from 'node:fs/promises'
import path from 'node:path'

const esc = (s: string) =>
  String(s ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;')

/** Writes /feed.xml (RSS 2.0) for the blog. No third-party service involved. */
export async function writeFeed(config: SiteConfig, opts: { siteUrl: string; title: string }) {
  const base = opts.siteUrl.replace(/\/$/, '')
  const posts = (await createContentLoader('blog/*.md').load())
    .filter((p) => p.frontmatter.layout === 'post' && !p.frontmatter.draft)
    .sort((a, b) => +new Date(b.frontmatter.date) - +new Date(a.frontmatter.date))

  const items = posts
    .map((p) => {
      const link = `${base}${p.url}`
      return `    <item>
      <title>${esc(p.frontmatter.title)}</title>
      <link>${esc(link)}</link>
      <guid isPermaLink="${base ? 'true' : 'false'}">${esc(link)}</guid>
      <pubDate>${new Date(p.frontmatter.date).toUTCString()}</pubDate>
      <author>${esc(p.frontmatter.author ?? '')}</author>
${(p.frontmatter.tags ?? []).map((t: string) => `      <category>${esc(t)}</category>`).join('\n')}
      <description>${esc(p.frontmatter.excerpt ?? '')}</description>
    </item>`
    })
    .join('\n')

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0">
  <channel>
    <title>${esc(opts.title)} blog</title>
    <link>${esc(base + '/blog/')}</link>
    <description>Notes from the engineering org.</description>
    <language>en-us</language>
    <lastBuildDate>${new Date().toUTCString()}</lastBuildDate>
${items}
  </channel>
</rss>
`
  await fs.writeFile(path.join(config.outDir, 'feed.xml'), xml)
}
