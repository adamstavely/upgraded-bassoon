// One page per MACH1 platform flow, generated from the shared data so the diagram, lists,
// tables and steps never drift apart. Everything but the diagram is written as Markdown, so it
// shows in local search, llms.txt and the page outline.
import { P, slug } from '../../../../.vitepress/theme/mach1/data'

const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;')
const cell = (s: string) => esc(s).replace(/\|/g, '\\|')
const table = (list: (typeof P)[number]['ins']) =>
  [
    '| Point | What crosses | Checked by |',
    '| --- | --- | --- |',
    ...list.map((d) => `| **${cell(d.name)}**${d.key ? ' <span class="eo-chip tone-accent m1-keychip">Key</span>' : ''} | ${cell(d.sub)} | ${cell(d.chk)} |`)
  ].join('\n')

export default {
  paths() {
    return P.map((p) => ({
      params: { flow: slug(p.tab), title: p.name, group: p.group, description: p.sum },
      content: [
        `## The boundary rule`,
        `> ${esc(p.rule)}`,
        `## How data moves`,
        `<ol class="m1-rows m1-steps">\n${p.steps.map((t, i) => `<li class="m1-row"><span class="n eo-mono" aria-hidden="true">${String(i + 1).padStart(2, '0')}</span><p class="b">${esc(t)}</p></li>`).join('\n')}\n</ol>`,
        `## Services`,
        `Left to right through the stages: ${p.cols.map(esc).join(', ')}.`,
        `<Mach1Services slug="${slug(p.tab)}" />`,
        `## Ingress points`,
        `Where data and requests come in. A key point carries most of the traffic.`,
        table(p.ins),
        `## Egress points`,
        `Where results leave, and what checks them on the way out.`,
        table(p.outs)
      ].join('\n\n')
    }))
  }
}
