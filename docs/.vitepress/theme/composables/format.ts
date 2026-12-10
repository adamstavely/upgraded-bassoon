// Small formatting helpers shared by layouts and components.
const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']

const toDate = (d?: string | Date) => (d ? new Date(d) : undefined)

/** "Dec 9, 2026" (UTC, so build and browser agree) */
export function formatDay(d?: string | Date) {
  const x = toDate(d)
  if (!x || isNaN(+x)) return ''
  return `${MONTHS[x.getUTCMonth()]} ${x.getUTCDate()}, ${x.getUTCFullYear()}`
}

/** "Dec 2026" */
export function formatMonth(d?: string | Date) {
  const x = toDate(d)
  if (!x || isNaN(+x)) return ''
  return `${MONTHS[x.getUTCMonth()]} ${x.getUTCFullYear()}`
}

/** "Jan 13" */
export function formatShort(d?: string | Date) {
  const x = toDate(d)
  if (!x || isNaN(+x)) return ''
  return `${MONTHS[x.getUTCMonth()]} ${x.getUTCDate()}`
}

export const isoDate = (d?: string | Date) => {
  const x = toDate(d)
  return x && !isNaN(+x) ? x.toISOString().slice(0, 10) : undefined
}

/** Tone for a status or severity chip. See DESIGN.md §6. */
export function statusTone(status?: string): string {
  switch (status) {
    case 'Open for comment':
    case 'Feedback open':
    case 'Readout ready':
    case 'In progress':
      return 'accent'
    case 'Proposed':
    case 'Synthesis':
    case 'Testing next week':
    case 'In discovery':
    case 'Beta':
    case 'Major':
      return 'violet'
    case 'Alpha':
      return 'soft'
    case 'Accepted':
      return 'soft'
    case 'Stable':
    case 'Shipped':
    case 'Ready for dev':
    case 'Critical':
      return 'strong'
    case 'Superseded':
    case 'Rejected':
    case 'Deprecated':
    case 'Minor':
      return 'mute'
    default:
      return 'soft'
  }
}

/** Color for a blog topic tag. */
export function tagTone(tag?: string): string {
  switch (tag) {
    case 'Stratos':
      return 'tenet'
    case 'Engineering practice':
      return 'violet'
    case 'Mission Control':
      return 'strong'
    default:
      return 'accent'
  }
}

/** True when a frontmatter value is still a [bracketed] placeholder. */
export const isPlaceholder = (v?: string) => !v || /^\[.*\]$/.test(String(v).trim())

/** Use a link only when it is a real link, not a [placeholder]. */
export const realLink = (v?: string) => (isPlaceholder(v) ? undefined : v)
