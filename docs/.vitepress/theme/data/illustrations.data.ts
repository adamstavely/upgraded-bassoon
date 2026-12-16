// Illustration data for IsoFigure and AnimatedFigure, read from docs/public/illustrations at
// build time. Files in public/ can't be imported from JavaScript (Vite warns on every one), so
// this loader reads them from disk instead and reloads in dev when the generator rewrites them.
import fs from 'node:fs'
import path from 'node:path'

export interface IllustrationEntry { name: string; width: number; height: number; alt: string }
export interface IllustrationsData {
  manifest: IllustrationEntry[]
  /** Inline SVG markup of each animated variant, by illustration name. */
  animated: Record<string, { dark?: string; light?: string }>
}

declare const data: IllustrationsData
export { data }

export default {
  watch: ['../../../public/illustrations/manifest.json', '../../../public/illustrations/*/*-animated.svg'],
  load(files: string[]): IllustrationsData {
    const out: IllustrationsData = { manifest: [], animated: {} }
    for (const file of files) {
      if (path.basename(file) === 'manifest.json') {
        out.manifest = JSON.parse(fs.readFileSync(file, 'utf8')).map(({ name, width, height, alt }: IllustrationEntry) => ({ name, width, height, alt }))
        continue
      }
      const mode = path.basename(path.dirname(file)) as 'dark' | 'light'
      const name = path.basename(file, '-animated.svg')
      ;(out.animated[name] ??= {})[mode] = fs.readFileSync(file, 'utf8')
    }
    return out
  },
}
