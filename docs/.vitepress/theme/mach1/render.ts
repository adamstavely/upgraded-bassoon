// SVG renderers for the MACH1 architecture views, ported from the "MACH1 Platform Flows" page.
// Each returns an SVG string so the same markup renders on the server and in the browser.
// Geometry is unchanged from the original; platforms that have a flow render as real <a> links.
import { P, IT, LAYERS, LFLOW, ENT, LANES, SC, ST, type Platform } from './data'

const NS = 'http://www.w3.org/2000/svg'
export const esc = (s: unknown) =>
  String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;')
function wrap(text: string, max: number) {
  const w = String(text).split(' ')
  const out: string[] = []
  let cur = ''
  for (const x of w) {
    if (!cur) cur = x
    else if ((cur + ' ' + x).length <= max) cur += ' ' + x
    else { out.push(cur); cur = x }
  }
  if (cur) out.push(cur)
  return out
}
const dot = (s: string, cx: number, cy: number, r: number) =>
  `<circle class="s-st-${s}" cx="${cx}" cy="${cy}" r="${r}"><title>${ST[s as keyof typeof ST]}</title></circle>`

/** Turns a platform flow id into a link target. Pages pass one that applies the site base. */
export type Href = (flowId: string) => string
// Links inside the SVG are groups with role="link" rather than SVG <a> elements: VitePress's
// link prefetcher reads .pathname, which SVG anchors lack. The page component follows them.
const link = (to: string, name: string, inner: string) =>
  `<g class="m1-link" role="link" tabindex="0" data-href="${esc(to)}" aria-label="${esc(name)}: open its platform flow">${inner}</g>`

/* ---------------- level 3: one platform's flow ---------------- */
export function drawFlow(src: Platform) {
  const p = structuredClone(src) as any
  const W = 1320, LW = 200, G = 52, PAD = 20, CG = 52, HDR = 44, TOP = 8
  const FX = LW + G, FW = W - 2 * (LW + G), EX = FX + FW + G
  const n = p.cols.length
  const colW = (FW - 2 * PAD - (n - 1) * CG) / n
  const nameMax = Math.floor((colW - 24) / 8.2), roleMax = Math.floor((colW - 24) / 6.5)
  const pnMax = Math.floor((LW - 34) / 7.6), psMax = Math.floor((LW - 34) / 6.3)
  p.nodes.forEach((d: any) => { d.nl = wrap(d.name, nameMax); d.rl = wrap(d.role, roleMax) })
  p.ins.forEach((d: any) => { d.nl = wrap(d.name, pnMax); d.rl = wrap(d.sub, psMax) })
  p.outs.forEach((d: any) => { d.nl = wrap(d.name, pnMax); d.rl = wrap(d.sub, psMax) })
  const all = [...p.nodes, ...p.ins, ...p.outs]
  const hNode = (d: any) => 18 + d.nl.length * 17 + d.rl.length * 15 + 8
  const NH = Math.max(...all.map(hNode))
  const RH = NH + 26
  const rows = Math.max(...all.map((d: any) => d.r)) + 1
  const hasLoop = p.edges.some((e: any) => e[3] === 'loop')
  const colX = (c: number) => FX + PAD + c * (colW + CG)
  const rowY = (r: number) => TOP + HDR + r * RH
  const gridBottom = rowY(rows - 1) + NH
  const loopY = gridBottom + 22
  const frameH = (hasLoop ? loopY + 16 : gridBottom + PAD) - TOP
  const H = TOP + frameH + 10
  const el: Record<string, any> = {}
  p.nodes.forEach((d: any) => { el[d.id] = { ...d, kind: 'node', x: colX(d.c), y: rowY(d.r), w: colW, h: NH } })
  p.ins.forEach((d: any) => { el[d.id] = { ...d, kind: 'in', c: -1, x: 0, y: rowY(d.r), w: LW, h: NH } })
  p.outs.forEach((d: any) => { el[d.id] = { ...d, kind: 'out', c: n, x: EX, y: rowY(d.r), w: LW, h: NH } })
  const gapX = (c: number) => { const left = c < 0 ? LW : colX(c) + colW; const right = (c + 1 >= n) ? EX : colX(c + 1); return (left + right) / 2 }

  // classify edges and assign ports
  const E = p.edges.map(([a, b, step, kind]: any) => {
    const s = el[a], t = el[b]
    const type = kind === 'loop' ? 'loop' : t.c > s.c ? 'h' : 'v'
    return { s, t, step, type } as any
  })
  const outs: Record<string, any[]> = {}, ins: Record<string, any[]> = {}
  E.filter((e: any) => e.type === 'h').forEach((e: any) => { (outs[e.s.id] ||= []).push(e); (ins[e.t.id] ||= []).push(e) })
  const cy = (d: any) => d.y + d.h / 2
  Object.values(outs).forEach((list) => { list.sort((a, b) => cy(a.t) - cy(b.t)); list.forEach((e, i) => { e.sy = e.s.y + e.s.h * (i + 1) / (list.length + 1) }) })
  Object.values(ins).forEach((list) => { list.sort((a, b) => cy(a.s) - cy(b.s)); list.forEach((e, i) => { e.ty = e.t.y + e.t.h * (i + 1) / (list.length + 1) }) })
  // gap offsets
  const gaps: Record<string, any[]> = {}
  E.filter((e: any) => e.type === 'h').forEach((e: any) => { e.gk = e.s.c; (gaps[e.gk] ||= []).push(e) })
  Object.values(gaps).forEach((list) => {
    const moving = list.filter((e) => Math.abs(e.sy - e.ty) > 1)
    moving.sort((a, b) => (a.sy + a.ty) - (b.sy + b.ty))
    const k = moving.length
    moving.forEach((e, i) => { e.off = k > 1 ? (-6 + 12 * i / (k - 1)) : 0 })
    list.forEach((e) => { if (e.off === undefined) e.off = 0 })
  })

  const mk = `m1-ah-${p.id}`
  let s = `<svg xmlns="${NS}" viewBox="0 0 ${W} ${H}" role="img" aria-label="${esc(p.name)}: services, data flow, ingress and egress points">`
  s += `<defs><marker id="${mk}" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" class="s-arrow"/></marker></defs>`
  // frame + column bands
  s += `<rect class="s-frame" x="${FX}" y="${TOP}" width="${FW}" height="${frameH}" rx="12"/>`
  p.cols.forEach((name: string, c: number) => {
    s += `<rect class="s-col" x="${colX(c) - 8}" y="${TOP + 10}" width="${colW + 16}" height="${frameH - 20}" rx="8"/>`
    s += `<text class="s-head" x="${colX(c) + colW / 2}" y="${TOP + 31}" text-anchor="middle">${esc(name)}</text>`
  })
  s += `<text class="s-lane s-lane-in" x="${LW / 2}" y="${TOP + 31}" text-anchor="middle">Ingress</text>`
  s += `<text class="s-lane s-lane-out" x="${EX + LW / 2}" y="${TOP + 31}" text-anchor="middle">Egress</text>`

  // nodes
  const textBlock = (d: any, x: number, nameCls: string, roleCls: string) => {
    let t = ''; let y = d.y + 22
    d.nl.forEach((l: string) => { t += `<text class="${nameCls}" x="${x}" y="${y}">${esc(l)}</text>`; y += 17 })
    y += 1
    d.rl.forEach((l: string) => { t += `<text class="${roleCls}" x="${x}" y="${y}">${esc(l)}</text>`; y += 15 })
    return t
  }
  Object.values(el).forEach((d: any) => {
    if (d.kind === 'node') {
      s += `<g><rect class="s-node${d.s === 'run' ? '' : ' ns'}" x="${d.x}" y="${d.y}" width="${d.w}" height="${d.h}" rx="9"/>`
      s += dot(d.s, d.x + d.w - 12, d.y + 12, 4.5)
      s += textBlock(d, d.x + 12, 's-name', 's-role') + `</g>`
    } else {
      const k = d.key ? ' k' : ''; const cls = d.kind === 'in' ? 's-in' : 's-out'
      const x = d.x, y = d.y, w = d.w, h = d.h, tip = 14
      s += `<g><path class="${cls}${k}" d="M${x + 6} ${y}H${x + w - tip}L${x + w} ${y + h / 2}L${x + w - tip} ${y + h}H${x + 6}Q${x} ${y + h} ${x} ${y + h - 6}V${y + 6}Q${x} ${y} ${x + 6} ${y}Z"/>`
      s += textBlock(d, x + 12, 's-pname', 's-psub') + `</g>`
    }
  })

  // edges
  const badges: [number, number, number][] = []; const seen = new Set<string>()
  const addBadge = (x: number, y: number, n: number, key: string | null) => { if (key && seen.has(key)) return; if (key) seen.add(key); badges.push([x, y, n]) }
  E.forEach((e: any) => {
    const { s: a, t: b } = e
    if (e.type === 'h') {
      const sx = a.x + a.w, tx = b.x; const gx = gapX(a.c) + e.off
      const d = Math.abs(e.sy - e.ty) < 1 ? `M${sx} ${e.sy}H${tx - 1}` : `M${sx} ${e.sy}H${gx}V${e.ty}H${tx - 1}`
      s += `<path class="s-edge" d="${d}" marker-end="url(#${mk})"/>`
      addBadge(sx + 12, e.sy, e.step, a.id + '>' + e.step)
    } else if (e.type === 'v') {
      const down = b.y > a.y; const x = a.x + a.w / 2 + (down ? -14 : 14)
      const y1 = down ? a.y + a.h : a.y, y2 = down ? b.y - 1 : b.y + b.h + 1
      s += `<path class="s-edge" d="M${x} ${y1}V${y2}" marker-end="url(#${mk})"/>`
      addBadge(x + (down ? -12 : 12), (y2 - y1) > 40 ? (down ? y2 - 12 : y2 + 12) : (y1 + y2) / 2, e.step, null)
    } else {
      const x1 = a.x + a.w / 2, x2 = b.x + b.w / 2
      s += `<path class="s-edge loop" d="M${x1} ${a.y + a.h}V${loopY}H${x2}V${b.y + b.h + 1}" marker-end="url(#${mk})"/>`
      addBadge((x1 + x2) / 2, loopY, e.step, null)
    }
  })
  badges.forEach(([x, y, n]) => { s += `<circle class="s-badge" cx="${x}" cy="${y}" r="8.5"/><text class="s-bnum" x="${x}" y="${y + 3.6}" text-anchor="middle">${n}</text>` })
  return s + '</svg>'
}

/* ---------------- level 1 and 2: architecture ---------------- */
export function drawArch(mode: 'overview' | 'services', href: Href) {
  const W = 1320, MW = 1060, EX = 1096, EW = W - EX, PAD = 16, TT = 50, RG = 14, LG = 58, IG = 14
  const svcMode = mode === 'services'
  let y = 0, s = '', items = ''
  const lay: Record<string, { y: number; h: number }> = {}, pos: Record<string, { x: number; y: number; w: number; h: number }> = {}
  LAYERS.forEach((L) => {
    const hasLab = L.rows.some((r) => r.label), LABW = hasLab ? 86 : 0
    const avail = MW - 2 * PAD - LABW; const y0 = y; let cy = y + TT; let rowsSvg = ''
    L.rows.forEach((R) => {
      const k = R.items.length, iw = (avail - (k - 1) * IG) / k
      const built = R.items.map((id) => {
        const d = IT[id]; const nameL = wrap(d.name, Math.floor((iw - 40) / 8.1))
        let h = 14 + nameL.length * 18, body = ''
        const head = nameL.map((l, i) => `<text class="a-name" x="12" y="${26 + i * 18}">${esc(l)}</text>`).join('')
        const by = 14 + nameL.length * 18 + 6
        if (svcMode && d.svc!.length) {
          const cols = iw >= 280 ? 2 : 1, cw = (iw - 24 - (cols - 1) * 8) / cols, maxc = Math.floor((cw - 26) / 6.3)
          let ry = by
          for (let i = 0; i < d.svc!.length; i += cols) {
            const row = d.svc!.slice(i, i + cols).map((c) => ({ c, l: wrap(c[0], maxc) }))
            const rh = Math.max(...row.map((o) => 8 + o.l.length * 14))
            row.forEach((o, j) => {
              const cx = 12 + j * (cw + 8)
              body += `<rect class="a-chip${o.c[1] === 'run' ? '' : ' ns'}" x="${cx}" y="${ry}" width="${cw}" height="${rh}" rx="5"/>` + dot(o.c[1], cx + 10, ry + 12, 3.5) +
                o.l.map((l, li) => `<text class="a-ctext" x="${cx + 20}" y="${ry + 16 + li * 14}">${esc(l)}</text>`).join('')
            })
            ry += rh + 6
          }
          h = ry + 8
        } else {
          const rl = wrap(svcMode && !d.svc!.length ? (d.role + (d.flow ? '' : ' · no services defined yet')) : d.role, Math.floor((iw - 24) / 6.5))
          body = rl.map((l, i) => `<text class="a-role" x="12" y="${by + 12 + i * 15}">${esc(l)}</text>`).join('')
          h = by + 12 + (rl.length - 1) * 15 + 14
          if (!svcMode && d.flow) { body += `<text class="a-open" x="12" y="${h + 4}" aria-hidden="true">VIEW FLOW →</text>`; h += 14 }
        }
        return { id, d, head, body, h }
      })
      const rh = Math.max(...built.map((b) => b.h), svcMode ? 60 : 72)
      if (R.label) rowsSvg += `<text class="a-rowlab" x="${PAD}" y="${cy + 22}">${esc(R.label)}</text>`
      built.forEach((b, i) => {
        const x = PAD + LABW + i * (iw + IG); pos[b.id] = { x, y: cy, w: iw, h: rh }
        const g = `<g class="a-item${b.d.s === 'run' ? '' : ' ns'}${b.d.flow ? ' link' : ''}" transform="translate(${x} ${cy})"><rect class="a-box" width="${iw}" height="${rh}" rx="9"/>${dot(b.d.s, iw - 13, 13, 4.5)}${b.head}${b.body}</g>`
        items += b.d.flow ? link(href(b.d.flow), b.d.name, g) : g
      })
      cy += rh + RG
    })
    const lh = cy - RG + PAD - y0; lay[L.id] = { y: y0, h: lh }
    s += `<rect class="a-layer" x="0" y="${y0}" width="${MW}" height="${lh}" rx="12"/><text class="a-ltitle" x="${PAD}" y="${y0 + 28}">${esc(L.name)}</text><text class="a-lsub" x="${PAD + L.name.length * 8.6 + 14}" y="${y0 + 28}">${esc(L.sub)}</text>` + rowsSvg
    y += lh + LG
  })
  const H = y - LG + 12
  // layer-to-layer flows
  let fl = ''
  LAYERS.slice(0, -1).forEach((L, i) => {
    const a = lay[L.id], b = lay[LAYERS[i + 1].id]; const y1 = a.y + a.h, y2 = b.y
    fl += `<path class="a-flow" d="M48 ${y1}V${y2 - 2}" marker-end="url(#m1-ah-arch-${mode})"/><text class="a-flowt" x="62" y="${(y1 + y2) / 2 + 4}">${esc(LFLOW[i])}</text>`
  })
  // enterprise column
  const ey0 = lay.api.y, ey1 = lay.know.y + lay.know.h
  let es = `<rect class="a-entc" x="${EX}" y="${ey0}" width="${EW}" height="${ey1 - ey0}" rx="12"/><text class="a-ltitle" x="${EX + 14}" y="${ey0 + 28}">Enterprise</text><text class="a-lsub" x="${EX + 14}" y="${ey0 + 46}">general support</text>`
  let last = ey0 + 58, conns = ''
  ENT.forEach((e) => {
    let ty: number, srcX: number
    if (e.at.startsWith('layer:')) { const L = lay[e.at.slice(6)]; ty = L.y + L.h / 2; srcX = MW } else { const p = pos[e.at]; ty = p.y + p.h / 2; srcX = p.x + p.w }
    const rl = wrap(e.role, Math.floor((EW - 40) / 6.5)); const nl = wrap(e.name, Math.floor((EW - 44) / 8.1)); const h = 22 + nl.length * 18 + rl.length * 15 + 4
    const top = Math.max(ty - h / 2, last + 10); last = top + h
    es += `<rect class="a-ent${e.tbc ? ' tbc' : ''}" x="${EX + 12}" y="${top}" width="${EW - 24}" height="${h}" rx="9"/>` +
      nl.map((l, i) => `<text class="a-name" x="${EX + 24}" y="${top + 24 + i * 18}">${esc(l)}</text>`).join('') +
      rl.map((l, i) => `<text class="a-role" x="${EX + 24}" y="${top + 24 + nl.length * 18 + i * 15}">${esc(l)}</text>`).join('')
    const cyy = top + h / 2
    conns += `<path class="a-conn" d="M${srcX} ${cyy < ty - 1 || cyy > ty + 1 ? ty : cyy}H${(srcX + EX + 12) / 2}V${cyy}H${EX + 12}"/>`
  })
  return `<svg xmlns="${NS}" viewBox="0 0 ${W} ${H}" role="group" aria-label="MACH1 architecture, ${svcMode ? 'every service by platform and layer' : 'layers and platforms'}"><defs><marker id="m1-ah-arch-${mode}" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" class="s-arrow"/></marker></defs>${s}${fl}${conns}${es}${items}</svg>`
}

/* ---------------- level 0: layers ---------------- */
export function drawLayers(href: Href) {
  const W = 1320, LX = 0, LW = 1060, LAB = 330, PX = LAB + 10, PW = LW - PX - 12, EX = 1096, EW = W - EX, PH = 34, PG = 10, RGAP = 10, BG = 26
  const pw = (t: string) => t.length * 7.25 + 30
  let y = 0, s = '', pills = ''
  const bands: { y: number; h: number }[] = []
  LAYERS.forEach((L) => {
    const y0 = y; let cy = y + 20
    L.rows.forEach((R) => {
      let x = PX; const lab = R.label
      if (lab) { pills += `<text class="z-rl" x="${PX}" y="${cy + PH / 2 + 4}">${esc(lab)}</text>`; x = PX + 86 }
      const startX = x
      R.items.forEach((id) => {
        const d = IT[id], w = pw(d.name); if (x + w > PX + PW) { x = startX; cy += PH + PG }
        const g = `<g class="z-pill${d.flow ? ' link' : ''}" transform="translate(${x} ${cy})"><rect width="${w}" height="${PH}" rx="17"/><text x="${w / 2}" y="${PH / 2 + 5}" text-anchor="middle">${esc(d.name)}</text></g>`
        pills += d.flow ? link(href(d.flow), d.name, g) : g
        x += w + PG
      })
      cy += PH + RGAP
    })
    const h = Math.max(cy - RGAP + 20 - y0, 84)
    bands.push({ y: y0, h })
    const sub = wrap(L.sub, 30)
    s += `<rect class="z-band" x="${LX}" y="${y0}" width="${LW}" height="${h}" rx="12"/><text class="z-name" x="22" y="${y0 + h / 2 - (sub.length - 1) * 8 - 2}">${esc(L.name)}</text>` +
      sub.map((l, i) => `<text class="z-sub" x="22" y="${y0 + h / 2 + 18 - (sub.length - 1) * 8 + i * 16}">${esc(l)}</text>`).join('')
    y += h + BG
  })
  const H = y - BG + 4
  let ar = ''
  bands.slice(0, -1).forEach((b) => { const y1 = b.y + b.h, yc = y1 + BG / 2; ar += `<path class="z-arrow" d="M${LW / 2 - 9} ${yc - 5}L${LW / 2 + 9} ${yc - 5}L${LW / 2} ${yc + 6}Z"/>` })
  const ey0 = bands[1].y, ey1 = bands[bands.length - 1].y + bands[bands.length - 1].h
  let es = `<rect class="z-ent" x="${EX}" y="${ey0}" width="${EW}" height="${ey1 - ey0}" rx="12"/><text class="z-name" x="${EX + 18}" y="${ey0 + 34}">Enterprise</text><text class="z-sub" x="${EX + 18}" y="${ey0 + 54}">general support we connect to</text>`
  const gap = (ey1 - ey0 - 80 - ENT.length * PH) / (ENT.length + 1)
  ENT.forEach((e, i) => {
    const yy = ey0 + 70 + gap * (i + 1) + i * PH, w = EW - 36
    const name = e.name.replace(/^Enterprise /, '')
    es += `<g class="z-pill" transform="translate(${EX + 18} ${yy})"><rect width="${w}" height="${PH}" rx="17"/><text x="${w / 2}" y="${PH / 2 + 5}" text-anchor="middle">${esc(name.charAt(0).toUpperCase() + name.slice(1))}</text></g>`
  })
  return `<svg xmlns="${NS}" viewBox="0 0 ${W} ${H}" role="group" aria-label="MACH1 at a glance: five layers and their platforms, with the enterprise alongside">${s}${ar}${es}${pills}</svg>`
}

/* ---------------- scenario ---------------- */
export function drawScenario(a: number) {
  const W = 1320, LBL = 214, TOPH = 34, LH = 46, n = SC.length
  const cw = (W - LBL - 24) / n, X = (i: number) => LBL + 12 + cw * (i + 0.5), Y = (l: number) => TOPH + l * LH + LH / 2, H = TOPH + LANES.length * LH + 8
  let s = `<svg xmlns="${NS}" viewBox="0 0 ${W} ${H}" role="group" aria-label="The scenario's path across the layers, step by step">`
  LANES.forEach((t, l) => { s += `<rect class="sc-lane${l % 2 ? ' alt' : ''}" x="0" y="${TOPH + l * LH}" width="${W}" height="${LH}"/><text class="sc-lanet" x="14" y="${TOPH + l * LH + LH / 2 + 4}">${esc(t)}</text>` })
  const phs: { ph: string; a: number; b: number }[] = []
  SC.forEach((d, i) => { if (!phs.length || phs[phs.length - 1].ph !== d.ph) phs.push({ ph: d.ph, a: i, b: i }); else phs[phs.length - 1].b = i })
  phs.forEach((p, k) => {
    const x0 = X(p.a) - cw / 2 + 2, x1 = X(p.b) + cw / 2 - 2
    s += `<rect class="sc-ph" x="${x0}" y="4" width="${x1 - x0}" height="22" rx="5"/><text class="sc-pht" x="${(x0 + x1) / 2}" y="19" text-anchor="middle">${esc(p.ph)}</text>`
    if (k) s += `<line class="sc-sep" x1="${X(p.a) - cw / 2}" x2="${X(p.a) - cw / 2}" y1="${TOPH}" y2="${H - 8}"/>`
  })
  let d = `M${X(0)} ${Y(SC[0].l)}`, done = d
  for (let i = 1; i < n; i++) { const seg = ` H${(X(i - 1) + X(i)) / 2} V${Y(SC[i].l)} H${X(i)}`; d += seg; if (i <= a) done += seg }
  s += `<path class="sc-path" d="${d}"/>`; if (a > 0) s += `<path class="sc-done" d="${done}"/>`
  SC.forEach((st, i) => {
    const cls = i === a ? ' on' : (i < a ? ' seen' : '')
    s += `<g class="sc-dot${cls}" data-step="${i}" tabindex="0" role="button" aria-pressed="${i === a}" aria-label="Step ${i + 1}: ${esc(st.where)}${st.human ? ', human decision' : ''}">` +
      (st.human ? `<circle class="h" cx="${X(i)}" cy="${Y(st.l)}" r="16"/>` : '') +
      `<circle class="u" cx="${X(i)}" cy="${Y(st.l)}" r="12"/><circle class="c" cx="${X(i)}" cy="${Y(st.l)}" r="12"/><text x="${X(i)}" y="${Y(st.l) + 3.8}" text-anchor="middle" aria-hidden="true">${i + 1}</text></g>`
  })
  return s + '</svg>'
}

export const countServices = () => Object.values(IT).reduce((a, d) => a + d.svc!.length, 0)
export { P }
