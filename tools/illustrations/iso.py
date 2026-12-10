import math
C80="#5B8CFF"; C15="#C4B5FD"; C5="#F5F7FF"; MUTE="#7C8799"
COS=0.866
class Scene:
    def __init__(self): self.items=[]; self.anch={}
    # each item: (kind, data) in unit coords; projection later
    def add(self, svgfn): self.items.append(svgfn)
def proj(x,y,z,s): return ((x-y)*s*COS, (x+y)*s*0.5 - z*s)
class Iso:
    def __init__(self): self.polys=[]; self.raw=[]; self.anchors={}; self.cur=None; self._call=0; self._inbox=False
    # Animation steps. A build step is a group of shapes that rises into place together; the page
    # staggers step n by n x --eo-anim-stagger (see styles/base.css and animation.json).
    # Explicit: call step(n) and everything drawn after it belongs to step n ('arc' is the
    # promotion arc, which lands last). Automatic: if a drawing never calls step(), each box() or
    # ghost() starts a new step and loose shapes (grid lines, screens, dashes) join the step before.
    # svg(groups=True) wraps each run of one step in <g class="s" style="--i:n">; without groups
    # the output is unchanged.
    def step(self, n): self.cur=n
    def _g(self, attr):
        if not self._inbox: self._call+=1
        return dict(attr, _g=self.cur, _c=self._call, _b=self._inbox)
    def poly(self, pts3, **attr): self.polys.append(('poly',pts3,self._g(attr)))
    def line(self, a3, b3, **attr): self.polys.append(('line',[a3,b3],self._g(attr)))
    def circ(self, c3, r, **attr): self.polys.append(('circ',[c3],self._g(dict(attr,r=r))))
    def ell(self, c3, rx, ry, **attr): self.polys.append(('ell',[c3],self._g(dict(attr,rx=rx,ry=ry))))
    def path_q(self, a3, b3, lift, **attr): self.polys.append(('q',[a3,b3],self._g(dict(attr,lift=lift))))
    def steps(self):
        """The build step of every shape, in draw order, and the last numeric step."""
        if any(a.get('_g') is not None for _,_,a in self.polys):
            out=[a.get('_g') for _,_,a in self.polys]
        else:
            out=[]; n=-1; last=None
            for _,_,a in self.polys:
                if a['_b'] and a['_c']!=last: n+=1; last=a['_c']
                out.append(max(n,0))
        nums=[g for g in out if isinstance(g,int)]
        return out, (max(nums) if nums else 0)
    def anchor(self, name, p3): self.anchors[name]=p3
    def box(self,x0,x1,y0,y1,z0,z1,top,left,right,stroke="rgba(255,255,255,0.35)",sw=1.2,dash=None):
        T=[(x0,y0,z1),(x1,y0,z1),(x1,y1,z1),(x0,y1,z1)]
        L=[(x0,y1,z0),(x1,y1,z0),(x1,y1,z1),(x0,y1,z1)]
        R=[(x1,y0,z0),(x1,y1,z0),(x1,y1,z1),(x1,y0,z1)]
        a=dict(stroke=stroke,sw=sw,dash=dash)
        self._call+=1; self._inbox=True
        self.poly(L,fill=left,**a); self.poly(R,fill=right,**a); self.poly(T,fill=top,**a)
        self._inbox=False
    def ghost(self,x0,x1,y0,y1,z0,z1,col="rgba(255,255,255,0.28)"):
        self.box(x0,x1,y0,y1,z0,z1,"none","none","none",stroke=col,sw=1.2,dash="5 5")
    def render(self, s, maxw, maxh, pad=8):
        pts=[]
        for k,p,a in self.polys:
            for q in p: pts.append(proj(*q,s))
            if k in('ell',): 
                c=proj(*p[0],s); pts+= [(c[0]-a['rx'],c[1]-a['ry']),(c[0]+a['rx'],c[1]+a['ry'])]
        xs=[p[0] for p in pts]; ys=[p[1] for p in pts]
        w=max(xs)-min(xs); h=max(ys)-min(ys)
        return w,h,min(xs),min(ys)
    def svg(self, s, dx, dy, groups=False):
        P=lambda q:(proj(*q,s)[0]+dx, proj(*q,s)[1]+dy)
        out=[]; open_g=None; steps=self.steps()[0] if groups else None
        for idx,(k,p,a) in enumerate(self.polys):
            if groups and steps[idx]!=open_g:
                if open_g is not None: out.append('</g>')
                open_g=steps[idx]
                if open_g is not None:
                    cls='s arc' if open_g=='arc' else 's'
                    out.append(f'<g class="{cls}"' + ('' if open_g=='arc' else f' style="--i:{open_g}"') + '>')
            st=f' stroke="{a.get("stroke","none")}" stroke-width="{a.get("sw",1.2)}"' if a.get("stroke") else ''
            if a.get("dash"): st+=f' stroke-dasharray="{a["dash"]}"'
            if k=='poly':
                out.append(f'<polygon points="{" ".join(f"{x:.1f},{y:.1f}" for x,y in map(P,p))}" fill="{a.get("fill","none")}"{st}/>')
            elif k=='line':
                (x1,y1),(x2,y2)=map(P,p); out.append(f'<line x1="{x1:.1f}" y1="{y1:.1f}" x2="{x2:.1f}" y2="{y2:.1f}"{st}/>')
            elif k=='circ':
                (x,y)=P(p[0]); out.append(f'<circle cx="{x:.1f}" cy="{y:.1f}" r="{a["r"]}" fill="{a.get("fill","none")}"{st}/>')
            elif k=='ell':
                (x,y)=P(p[0]); out.append(f'<ellipse cx="{x:.1f}" cy="{y:.1f}" rx="{a["rx"]}" ry="{a["ry"]}" fill="{a.get("fill","none")}"/>')
            elif k=='q':
                (x1,y1),(x2,y2)=map(P,p); mx=(x1+x2)/2; my=min(y1,y2)-a['lift']
                out.append(f'<path d="M{x1:.1f} {y1:.1f} Q{mx:.1f} {my:.1f} {x2:.1f} {y2-6:.1f}" fill="none" stroke="{a["stroke"]}" stroke-width="2.5" stroke-dasharray="6 5"/>')
                out.append(f'<polygon points="{x2-8:.1f},{y2-20:.1f} {x2:.1f},{y2-4:.1f} {x2+8:.1f},{y2-20:.1f}" fill="{a["stroke"]}"/>')
        if groups and open_g is not None: out.append('</g>')
        anch={k:P(v) for k,v in self.anchors.items()}
        return "".join(out), anch

# ---- the cover world, at a chosen stage ----
SA_TOP="#86ABFF"
def world(stage, tiles=False, promote=False, prims=False):
    """stage: 0 foundation, 1 SuperApps, 2 Workbench, 3 edge"""
    I=Iso(); zb=0.6
    I.step(0)  # foundation
    I.box(0,10,0,10,0,0.6,"rgba(91,140,255,0.10)","rgba(91,140,255,0.20)","rgba(91,140,255,0.14)",stroke=C80,sw=1.5)
    for i in range(1,10):
        I.line((i,0,0.6),(i,10,0.6),stroke="rgba(91,140,255,0.22)",sw=1)
        I.line((0,i,0.6),(10,i,0.6),stroke="rgba(91,140,255,0.22)",sw=1)
    if tiles:
        for (x0,y0,name) in [(0.4,0.4,'t1'),(5.2,0.4,'t2'),(0.4,5.2,'t3'),(5.2,5.2,'t4')]:
            I.box(x0,x0+4.4,y0,y0+4.4,0.6,0.8,"rgba(91,140,255,0.22)","rgba(91,140,255,0.35)","rgba(91,140,255,0.28)",stroke=C80,sw=1.2)
            I.anchor(name,(x0+2.2,y0+2.2,0.8))
    if prims:
        I.box(0.3,9.7,0.3,9.7,0.6,1.0,"rgba(196,181,253,0.12)","rgba(196,181,253,0.22)","rgba(196,181,253,0.16)",stroke=C15,sw=1.5)
        zb=1.0
        I.anchor('prims',(9.7,6.0,0.8))
    I.anchor('base',(10,6.0,0.3))
    # SuperApps
    I.step(3)  # SuperApps
    if stage>=1:
        I.box(0.6,5.8,0.6,9.4,zb,zb+2.6,SA_TOP,C80,"#3F6FE0")
        for (ya,yb) in [(1.2,3.6),(4.0,6.4),(6.8,9.0)]:
            I.poly([(1.2,ya,zb+2.6),(5.2,ya,zb+2.6),(5.2,yb,zb+2.6),(1.2,yb,zb+2.6)],fill="rgba(255,255,255,0.14)",stroke="rgba(255,255,255,0.7)",sw=1.2)
    else:
        I.ghost(0.6,5.8,0.6,9.4,zb,zb+2.6)
    I.anchor('sa',(5.8,0.6,zb+2.0))
    # tower: drawn here for depth, but it rises last
    I.step(14)
    if stage>=3:
        I.ell((8.6,1.2,zb),80,40,fill="rgba(245,247,255,0.16)")
        I.box(8.2,9.0,0.8,1.6,zb,zb+5.4,"#FFFFFF","#EEF1F8","#C9D0DE",stroke="rgba(255,255,255,0.9)")
        for a,b in [((8.2,0.8),(9.0,0.8)),((9.0,0.8),(9.0,1.6)),((9.0,1.6),(8.2,1.6)),((8.2,1.6),(8.2,0.8))]:
            I.line((a[0],a[1],zb+7.0),(b[0],b[1],zb+7.0),stroke="rgba(245,247,255,0.6)",sw=1.2,dash="4 4")
        for (a,b) in [(8.2,1.6),(9.0,1.6),(9.0,0.8)]:
            I.line((a,b,zb+5.4),(a,b,zb+7.0),stroke="rgba(245,247,255,0.6)",sw=1.2,dash="4 4")
    else:
        I.ghost(8.2,9.0,0.8,1.6,zb,zb+5.4)
    I.anchor('edge',(9.0,1.2,zb+4.6))
    # cubes
    hs=[1.0,1.5,0.8,1.2,1.4,0.9,1.1,1.6]; cubes=[]; k=0
    for x in (6.5,7.9):
        for y in (3.8,5.2,6.6,8.0):
            cubes.append((x,y,hs[k])); k+=1
    cubes.sort(key=lambda c:c[0]+c[1])
    for n,(x,y,h) in enumerate(cubes):
        I.step(5+n)  # Workbench tools, one after another
        if stage>=2: I.box(x,x+1,y,y+1,zb,zb+h,"#E4DCFE",C15,"#A895F0",stroke="rgba(255,255,255,0.45)")
        else: I.ghost(x,x+1,y,y+1,zb,zb+h)
    I.anchor('wb',(8.9,6.1,zb+1.1))
    if promote:
        I.step('arc')
        I.path_q((7.0,4.3,zb+1.0),(4.6,5.2,zb+2.6),70,stroke=C15)
    return I

def stage_html(I, s, scene_w, scene_h, stage_w, callouts, aria, leader_x=None, label_w=300, extra_svg="", top_pad=20):
    """callouts: list of (anchor, html, color_class). Scene drawn at left of stage, labels to the right."""
    w,h,mx,my=I.render(s,scene_w,scene_h)
    dx=-mx+(scene_w-w)/2; dy=-my+top_pad
    body,anch=I.svg(s,dx,dy)
    H=int(h+top_pad+20)
    lx= leader_x if leader_x is not None else scene_w+24
    # place labels, stacked to avoid overlap
    items=sorted([(anch[c[0]][1],c[0],c[1],'') for c in callouts])
    placed=[]; last=-999; lasth=0
    for y,a,html,cls in items:
        ty=max(y-20,last+lasth)
        placed.append((a,html,cls,ty)); last=ty
        import re, math
        m=re.search(r'class="d">(.*?)</p>',html)
        lasth = 60 if not m else 56+math.ceil(len(m.group(1))*12.5/label_w)*33
    leads=""; labs=""
    for a,html,cls,ty in placed:
        ax,ay=anch[a]
        leads+=f'<polyline points="{ax:.1f},{ay:.1f} {lx-40:.1f},{ty+16:.1f} {lx-8:.1f},{ty+16:.1f}" fill="none" stroke="rgba(255,255,255,0.35)" stroke-width="1"/><circle cx="{ax:.1f}" cy="{ay:.1f}" r="3.5" fill="rgba(255,255,255,0.8)"/>'
        labs+=f'<div class="lab" style="left:{lx}px;top:{ty:.0f}px;width:{label_w}px">{html}</div>\n'
    H=max(H, int(last+90))
    svg=f'<svg aria-label="{aria}" width="{stage_w}" height="{H}" viewBox="0 0 {stage_w} {H}" style="position:absolute;left:0;top:0">{body}{extra_svg}<g class="rise dB">{leads}</g></svg>'
    return svg, labs, H, anch
