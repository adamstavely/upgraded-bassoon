import { createContentLoader } from 'vitepress'
import fs from 'node:fs'
import path from 'node:path'

export interface DesignItem {
  url: string
  /** Filter group: Research, Usability testing, Mock-ups, Prototypes, Components, Interaction patterns */
  group: string
  type: string
  title: string
  status: string
  date?: string
  meta: string
  thumbnail?: string
  illustration?: string
}

export interface DesignData {
  items: DesignItem[]
  counts: { Stable: number; Beta: number; Alpha: number; Deprecated: number; patterns: number; components: number }
}

declare const data: DesignData
export { data }

const GROUP: Record<string, string> = {
  Research: 'Research',
  'Usability testing': 'Usability testing',
  'Mock-ups': 'Mock-ups',
  Prototype: 'Prototypes',
  Component: 'Components',
  'Interaction pattern': 'Interaction patterns'
}

const exists = (p?: string) => {
  const srcDir: string = (globalThis as any).VITEPRESS_CONFIG?.srcDir ?? process.cwd()
  return !!p && p.startsWith('/') && fs.existsSync(path.join(srcDir, 'public', p))
}

export default createContentLoader(['design/work/*.md', 'design/components/*.md', 'design/patterns/*.md'], {
  transform(raw): DesignData {
    const items: DesignItem[] = raw
      .filter((p) => ['design-work', 'design-component'].includes(p.frontmatter.layout))
      .map(({ url, frontmatter: f }) => {
        const isWork = f.layout === 'design-work'
        const type = isWork ? f.type : f.kind
        const meta = isWork
          ? [f.project ? f.project[0].toUpperCase() + f.project.slice(1) : f.superapp, f.participants?.match(/^\d+\s+\w+/)?.[0] ?? f.method]
          : [f.kind === 'Component' ? 'Design system' : f.owner, f.version ? `v${f.version}` : 'Draft guidance']
        return {
          url,
          group: GROUP[type] ?? type,
          type,
          title: f.cardTitle ?? f.title,
          status: f.status,
          date: f.date ? new Date(f.date).toISOString() : undefined,
          meta: meta.filter(Boolean).join(' · '),
          thumbnail: exists(f.thumbnail) ? f.thumbnail : undefined,
          illustration: f.illustration
        }
      })
      .sort((a, b) => +new Date(b.date ?? 0) - +new Date(a.date ?? 0))

    const comps = raw.filter((p) => p.frontmatter.layout === 'design-component')
    const by = (s: string) => comps.filter((p) => p.frontmatter.kind === 'Component' && p.frontmatter.status === s).length
    return {
      items,
      counts: {
        Stable: by('Stable'),
        Beta: by('Beta'),
        Alpha: by('Alpha'),
        Deprecated: by('Deprecated'),
        components: comps.filter((p) => p.frontmatter.kind === 'Component').length,
        patterns: comps.filter((p) => p.frontmatter.kind === 'Interaction pattern').length
      }
    }
  }
})
