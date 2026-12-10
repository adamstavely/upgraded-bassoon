// The generator writes each group as flat, self-closing SVG shapes
// (<polygon/>, <line/>, <ellipse/>, <path/>). Parse them once into plain
// shape records so the preview renders real React SVG elements.

export type TunerShapeTag = "ellipse" | "line" | "path" | "polygon";
export type TunerShapeAttributes = Partial<
  Record<
    "cx" | "cy" | "d" | "fill" | "points" | "rx" | "ry" | "stroke" | "strokeDasharray" | "strokeWidth" | "x1" | "x2" | "y1" | "y2",
    string
  >
>;
export type TunerShape = Readonly<{ attributes: Readonly<TunerShapeAttributes>; tag: TunerShapeTag }>;
type TunerShapeAttributeName = keyof TunerShapeAttributes;

const attributeNames: ReadonlySet<string> = new Set<TunerShapeAttributeName>([
  "cx", "cy", "d", "fill", "points", "rx", "ry", "stroke", "strokeDasharray", "strokeWidth", "x1", "x2", "y1", "y2",
]);

const shapeTags: ReadonlySet<string> = new Set(["ellipse", "line", "path", "polygon"]);
const elementPattern = /<([a-z]+)((?:\s+[a-z0-9-]+="[^"]*")*)\s*\/>/g;
const attributePattern = /([a-z0-9-]+)="([^"]*)"/g;
const cache = new Map<string, readonly TunerShape[]>();

function camelCase(name: string): string {
  return name.replace(/-([a-z])/g, (_match, letter: string) => letter.toUpperCase());
}

export function parseShapes(markup: string): readonly TunerShape[] {
  const cached = cache.get(markup);
  if (cached) return cached;
  const shapes: TunerShape[] = [];
  for (const [, tag, rawAttributes] of markup.matchAll(elementPattern)) {
    if (!shapeTags.has(tag)) throw new Error(`Unsupported illustration element <${tag}>.`);
    const attributes: TunerShapeAttributes = {};
    for (const [, name, value] of rawAttributes.matchAll(attributePattern)) {
      const key = camelCase(name);
      if (!attributeNames.has(key)) throw new Error(`Unsupported illustration attribute ${name}.`);
      attributes[key as TunerShapeAttributeName] = value;
    }
    shapes.push({ attributes, tag: tag as TunerShapeTag });
  }
  cache.set(markup, shapes);
  return shapes;
}
