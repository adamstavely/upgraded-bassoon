import { createContentLoader } from 'vitepress'

export interface Decision {
  url: string
  kind: 'RFC' | 'ADR'
  number: number
  id: string
  title: string
  status: string
  date?: string
  commentsClose?: string
  project?: string
  lede: string
  /** An RFC whose comment window is still open at build time. */
  open: boolean
}

declare const data: Decision[]
export { data }

const iso = (d: unknown) => (d ? new Date(d as string).toISOString() : undefined)

export default createContentLoader('open/decisions/*.md', {
  transform(raw): Decision[] {
    const now = Date.now()
    return raw
      .filter((p) => p.frontmatter.layout === 'decision')
      .map(({ url, frontmatter: f }) => {
        const commentsClose = iso(f.commentsClose)
        return {
          url,
          kind: f.kind,
          number: f.number,
          id: `${f.kind}-${String(f.number).padStart(3, '0')}`,
          title: f.title,
          status: f.status,
          date: iso(f.date),
          commentsClose,
          project: f.project,
          lede: f.lede ?? '',
          open: f.kind === 'RFC' && !!commentsClose && +new Date(commentsClose) > now
        }
      })
      .sort((a, b) => +new Date(b.date ?? b.commentsClose ?? 0) - +new Date(a.date ?? a.commentsClose ?? 0))
  }
})
