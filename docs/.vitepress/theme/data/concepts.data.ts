import { createContentLoader } from 'vitepress'

export interface Concept {
  url: string
  title: string
  navTitle: string
  order: number
  readTime: number
  lede: string
  illustration: string
  tile: { title: string; lede: string }
}

declare const data: Concept[]
export { data }

export default createContentLoader('learn/*.md', {
  transform(raw): Concept[] {
    return raw
      .filter((p) => p.frontmatter.layout === 'concept')
      .map(({ url, frontmatter: f }) => ({
        url,
        title: f.title,
        navTitle: f.navTitle ?? f.title,
        order: f.order ?? 99,
        readTime: f.readTime ?? 5,
        lede: f.lede ?? '',
        illustration: f.illustration,
        tile: { title: f.tile?.title ?? f.title, lede: f.tile?.lede ?? f.lede ?? '' }
      }))
      .sort((a, b) => a.order - b.order)
  }
})
