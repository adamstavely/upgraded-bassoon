// Builds the aside panel (MetaCard rows and action) for each doc page type.
import { computed } from 'vue'
import { useData } from 'vitepress'
import type { MetaRow } from '../components/MetaCard.vue'
import { formatDay, realLink, statusTone } from './format'
import { BASE, IT, LAYERS, ENT, P, SC, STATUS_SHORT, countServicesAll, layerOf, platformBySlug, type Status } from '../mach1/data'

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
      case 'architecture': {
        const part = { label: 'Part of', links: [{ text: 'Project MACH1', link: '/open/mach1' }] }
        const p = fm.flow ? platformBySlug(fm.flow) : undefined
        if (p) {
          const mix = Object.entries(
            p.nodes.reduce<Record<string, number>>((a, n) => ((a[STATUS_SHORT[n.s as Status]] = (a[STATUS_SHORT[n.s as Status]] ?? 0) + 1), a), {})
          ).map(([k, v]) => `${v} ${k.toLowerCase()}`).join(', ')
          const L = layerOf(p.id)
          return {
            rows: [
              { label: 'Layer', links: [{ text: L?.name ?? p.group, link: L ? `${BASE}#layer-${L.id}` : undefined }] },
              { label: 'Services', value: `${p.nodes.length}: ${mix}` },
              { label: 'Boundaries', value: `${p.ins.length} ingress · ${p.outs.length} egress` },
              { label: 'Architecture', links: [{ text: 'MACH1 architecture', link: BASE }] },
              part
            ],
            action: { text: 'All platform flows', link: `${BASE}flows/` }
          }
        }
        if (fm.figure === 'scenario') {
          return {
            rows: [
              { label: 'Steps', value: `${SC.length} in ${new Set(SC.map((s) => s.ph)).size} phases` },
              { label: 'Layers crossed', value: String(new Set(SC.map((s) => s.l)).size) },
              { label: 'Human decisions', value: String(SC.filter((s) => s.human).length) },
              { label: 'Products out', value: 'A brief, a record and a collection requirement' },
              { label: 'Setting', value: 'Port Halvard is fictional and the figures are illustrative' },
              part
            ],
            action: { text: 'Start at step 1', link: '#step-1' }
          }
        }
        return {
          rows: [
            { label: 'Status', value: 'In design', tone: 'violet' },
            { label: 'Size', value: `${LAYERS.length} layers · ${Object.keys(IT).length} platforms · ${countServicesAll()} services` },
            { label: 'Platform flows', value: String(P.length) },
            { label: 'Enterprise alongside', value: String(ENT.length) },
            { label: 'Sources', value: 'Service PRDs, ADR-004, platform overviews and the MACH1 board' },
            part
          ],
          action: { text: 'Walk the scenario', link: `${BASE}scenario` }
        }
      }
      default:
        return null
    }
  })
}
