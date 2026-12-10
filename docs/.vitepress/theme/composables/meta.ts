// Builds the aside panel (MetaCard rows and action) for each doc page type.
import { computed } from 'vue'
import { useData } from 'vitepress'
import type { MetaRow } from '../components/MetaCard.vue'
import { formatDay, realLink, statusTone } from './format'

const PROJECT_NAMES: Record<string, string> = { mach1: 'MACH1', stratos: 'Stratos', 'mission-control': 'Mission Control' }
export const projectName = (slug?: string) => (slug ? PROJECT_NAMES[slug] ?? slug : undefined)
export const projectLink = (slug?: string) => (slug ? `/open/${slug}` : undefined)

export function usePageMeta() {
  const { frontmatter: fmRef, page } = useData()

  return computed<{ rows: MetaRow[]; action?: { text: string; link?: string } } | null>(() => {
    const fm = fmRef.value
    switch (fm.pageType) {
      case 'project': {
        const related = (fm.related ?? []) as string[]
        return {
          rows: [
            { label: 'Status', value: fm.status, tone: 'accent' },
            { label: 'Executive sponsor', value: fm.sponsor },
            { label: 'Technical lead', value: fm.lead },
            related.length
              ? {
                  label: 'Part of',
                  sep: ' ',
                  links: [
                    { text: 'Digital transformation, with' },
                    ...related.flatMap((s, i) => [
                      ...(i > 0 ? [{ text: 'and' }] : []),
                      { text: projectName(s)!, link: projectLink(s) }
                    ])
                  ]
                }
              : { label: 'Part of', value: '' },
            { label: 'Channel', value: fm.channel }
          ],
          action: { text: 'Follow this project', link: `/blog/?topic=${encodeURIComponent(projectName(page.value.relativePath.split('/').pop()!.replace(/\.md$/, ''))!)}` }
        }
      }
      case 'decision': {
        const isOpenRfc = fm.kind === 'RFC' && fm.commentsClose && +new Date(fm.commentsClose) > Date.now()
        return {
          rows: [
            { label: 'Status', value: fm.status, tone: statusTone(fm.status) },
            fm.commentsClose ? { label: 'Comments close', value: formatDay(fm.commentsClose) } : { label: 'Date', value: formatDay(fm.date) },
            { label: 'Author', value: fm.author },
            { label: 'Deciders', value: fm.deciders },
            { label: 'Project', links: fm.project ? [{ text: projectName(fm.project)!, link: projectLink(fm.project) }] : [] },
            { label: 'Related', links: (fm.related ?? []).map((r: any) => (typeof r === 'string' ? { text: r } : { text: r.title, link: r.link })) }
          ],
          action: fm.kind === 'RFC' ? { text: isOpenRfc ? 'Add a comment' : 'Read the comments', link: '#comments' } : undefined
        }
      }
      case 'design-work':
        return {
          rows: [
            { label: 'Type', value: fm.type },
            { label: 'Status', value: fm.status, tone: statusTone(fm.status) },
            { label: 'Researchers', value: (fm.team ?? []).join(', ') },
            { label: 'Method', value: fm.method },
            { label: 'Participants', value: fm.participants },
            { label: 'Dates', value: fm.dates ?? formatDay(fm.date) },
            {
              label: 'Part of',
              links: [
                ...(fm.project ? [{ text: projectName(fm.project)!, link: projectLink(fm.project) }] : []),
                ...(fm.superapp ? [{ text: fm.superapp }] : [])
              ]
            },
            { label: 'Related', links: (fm.related ?? []).map((r: any) => ({ text: r.title, link: r.link })) }
          ],
          action: { text: 'Open the prototype', link: realLink(fm.prototype) }
        }
      case 'design-component':
        return {
          rows: [
            { label: 'Status', value: fm.status, tone: statusTone(fm.status) },
            { label: 'Version', value: fm.version },
            { label: 'Owner', value: fm.owner },
            { label: 'Package', value: fm.package, mono: true },
            { label: 'Used in', value: fm.usedIn },
            { label: 'Workbench', value: fm.workbench }
          ],
          action: { text: fm.kind === 'Component' ? 'Open in the component library' : 'Open in the pattern library', link: realLink(fm.libraryLink) }
        }
      default:
        return null
    }
  })
}
