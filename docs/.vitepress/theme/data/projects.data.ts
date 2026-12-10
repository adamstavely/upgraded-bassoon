import { createContentLoader } from 'vitepress'

export interface Project {
  url: string
  slug: string
  title: string
  eyebrow: string
  kicker: string
  summary: string
  illustration: string
  status: string
  pillars: { title: string; note?: string; progress?: number }[]
  latestUpdate?: { date?: string; text: string; link?: string }
}

declare const data: Project[]
export { data }

const ORDER = ['mach1', 'stratos', 'mission-control']

export default createContentLoader('open/*.md', {
  transform(raw): Project[] {
    return raw
      .filter((p) => p.frontmatter.layout === 'project')
      .map(({ url, frontmatter: f }) => ({
        url,
        slug: url.split('/').filter(Boolean).pop()!,
        title: f.title,
        eyebrow: f.eyebrow ?? '',
        kicker: f.kicker ?? '',
        summary: f.summary ?? f.lede ?? '',
        illustration: f.illustration,
        status: f.status ?? '',
        pillars: f.pillars ?? [],
        latestUpdate: f.latestUpdate
      }))
      .sort((a, b) => ORDER.indexOf(a.slug) - ORDER.indexOf(b.slug))
  }
})
