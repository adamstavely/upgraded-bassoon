// Animated illustrations and their saved timing, written by tools/illustrations/export.py.
// Run `npm run illustrations` at the repository root to refresh it after a drawing changes.
import generated from "./illustrations.generated.json" with { type: "json" };

export type TunerStep = number | "arc" | null;
export type TunerGroup = Readonly<{ markup: string; step: TunerStep }>;
export type TunerTiming = Readonly<{
  arc: number;
  rise: number;
  stagger: number;
  step: number;
}>;
export type TunerTimingKey = keyof TunerTiming;
export type TunerIllustration = Readonly<{
  alt: string;
  dark: readonly TunerGroup[];
  height: number;
  lastStep: number;
  light: readonly TunerGroup[];
  name: string;
  overrides: Partial<TunerTiming>;
  width: number;
}>;
export type TunerTheme = "dark" | "light";

type GeneratedData = Readonly<{
  defaults: TunerTiming;
  illustrations: readonly TunerIllustration[];
}>;

const data = generated as GeneratedData;

/** The site-wide timing from tools/illustrations/animation.json. */
export const siteTiming: TunerTiming = Object.freeze({ ...data.defaults });
export const tunerIllustrations: readonly TunerIllustration[] = data.illustrations;
export const timingKeys: readonly TunerTimingKey[] = ["step", "stagger", "rise", "arc"];
export const defaultIllustrationName = tunerIllustrations[0]?.name ?? "";

export function findIllustration(name: unknown): TunerIllustration {
  const found = tunerIllustrations.find((item) => item.name === name);
  const fallback = tunerIllustrations[0];
  if (!found && !fallback) throw new Error("No animated illustrations were exported.");
  return found ?? (fallback as TunerIllustration);
}

export function hasArc(illustration: TunerIllustration): boolean {
  return illustration.dark.some((group) => group.step === "arc");
}

export const arcIllustrationNames: readonly string[] = tunerIllustrations
  .filter(hasArc)
  .map((item) => item.name);

function titleCase(word: string): string {
  return word.length === 0 ? word : word[0].toUpperCase() + word.slice(1);
}

/** "concept-deep-modules" -> "Concept: Deep modules", plus any saved override. */
export function illustrationLabel(illustration: TunerIllustration): string {
  const [kind = "", ...rest] = illustration.name.split("-");
  const subject = rest.join(" ");
  const base = subject ? `${titleCase(kind)}: ${titleCase(subject)}` : titleCase(kind);
  const saved = Object.entries(illustration.overrides)
    .map(([key, value]) => `${key} ${value}`)
    .join(", ");
  return saved ? `${base} (${saved})` : base;
}
