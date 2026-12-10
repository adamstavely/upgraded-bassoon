import { createContentLoader } from 'vitepress'

export interface Post {
  url: string
  title: string
  date: string
  author: string
  tags: string[]
  readTime: number
  illustration?: string
  excerpt: string
  featured: boolean
  project?: string
  sample: boolean
}

declare const data: Post[]
export { data }

export default createContentLoader('blog/*.md', {
  transform(raw): Post[] {
    return raw
      .filter((p) => p.frontmatter.layout === 'post' && !p.frontmatter.draft)
      .map(({ url, frontmatter: f }) => ({
        url,
        title: f.title,
        date: new Date(f.date).toISOString(),
        author: f.author ?? '',
        tags: f.tags ?? [],
        readTime: f.readTime ?? 5,
        illustration: f.illustration,
        excerpt: f.excerpt ?? '',
        featured: !!f.featured,
        project: f.project,
        sample: !!f.sample
      }))
      .sort((a, b) => +new Date(b.date) - +new Date(a.date))
  }
})
