"""Regenerate every isometric illustration (dark and light) into docs/public/illustrations.
Run: npm run illustrations  (export.py, then deep2d.py)
New illustrations go in drawings/, one file each: python3 tools/illustrations/new.py --help
"""
import sys, re, os, math
HERE=os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, HERE)
from iso import *
from glyphs import base, g_8015, g_superapp, g_toolcraft, g_deep, g_mach, g_mission
OUT=os.path.join(HERE,'..','..','docs','public','illustrations')+'/'
DARK='15,20,32'
def wa(a,k=1.1,cap=0.85): return f'rgba({DARK},{min(round(float(a)*k,2),cap)})'
TAG=re.compile(r'<(polygon|line|polyline|circle|ellipse|path|rect)\b[^>]*>')
def fix_tag(m):
    t=m.group(0); name=m.group(1)
    fm=re.search(r'fill="([^"]*)"',t); fill=fm.group(1) if fm else 'none'
    solid = fill.startswith('#') or (fill.startswith('rgba(255,255,255') and float(re.findall(r'[0-9.]+',fill)[-1])>=0.14 and name=='polygon')
    if name in ('rect','circle','line','polyline'): solid = fill.startswith('#') and name!='line'
    if fill.startswith('rgba(255,255,255') and not solid:
        a=re.findall(r'[0-9.]+',fill)[-1]; t=t.replace(f'fill="{fill}"', f'fill="{wa(a,1.0)}"')
    if not solid:
        t=re.sub(r'stroke="rgba\(255,255,255,([0-9.]+)\)"', lambda s: f'stroke="{wa(s.group(1))}"', t)
    t=re.sub(r'rgba\(245,247,255,([0-9.]+)\)', lambda s: wa(float(s.group(1))*0.6,1.0), t)
    t=t.replace('fill="#FFFFFF"','fill="#4A5368"').replace('fill="#EEF1F8"','fill="#2A3142"').replace('fill="#C9D0DE"','fill="#1B2130"')
    t=t.replace('#F5F7FF','#1F2533').replace('fill="#0B0D12"','fill="#F7F8FB"').replace('#7C8799','#5F6B7D')
    t=t.replace('stroke="#C4B5FD"','stroke="#8B6FE8"')
    if name=='polygon' and 'fill="#C4B5FD"' in t and 'stroke=' not in t: t=t.replace('fill="#C4B5FD"','fill="#8B6FE8"')
    return t
manifest=[]
import json
ANIM=json.load(open(os.path.join(HERE,'animation.json')))
UNITS={'step':'ms','stagger':'ms','rise':'px','arc':'ms'}
def anim_total(name, I):
    """Length of the build-up in ms, from the step count and the timing in animation.json."""
    t=dict(ANIM['defaults'], **ANIM['illustrations'][name]); g,n=I.steps()
    return round(n*t['stagger'] + (t['step']*0.9 + t['arc'] if 'arc' in g else t['step']))
def export_animated(name, I, s, label, pad=12):
    """An inline-ready variant whose pieces are grouped by build step for CSS animation.
    Written as <name>-animated.svg, not listed in the manifest. Uses aria-label rather than
    <title id>, so two copies (dark and light) can sit in one page without duplicate ids.
    The root carries --n (the last step) and any timing overrides from animation.json."""
    w,h,mx,my=I.render(s,0,0)
    body,_=I.svg(s,-mx+pad,-my+pad,groups=True)
    W,H=int(w+2*pad+0.5),int(h+2*pad+0.5)
    over=ANIM['illustrations'][name]
    style=f'--n:{I.steps()[1]}'+''.join(f';--eo-anim-{k}:{v}{UNITS[k]}' for k,v in over.items())
    total=anim_total(name, I)
    assert total<5000, f'{name}: build-up is {total} ms; keep it under 5000 (WCAG 2.2.2)'
    def wrap(b): return f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {W} {H}" width="{W}" height="{H}" role="img" aria-label="{label}" class="eo-anim" style="{style}" data-total="{total}">{b}</svg>\n'
    open(OUT+'dark/'+name+'-animated.svg','w').write(wrap(body))
    open(OUT+'light/'+name+'-animated.svg','w').write(wrap(TAG.sub(fix_tag,body)))
    animated.append((name,total))
    tuner.append(dict(name=name, alt=label, width=W, height=H, overrides=over, lastStep=I.steps()[1],
                      dark=tuner_groups(body), light=tuner_groups(TAG.sub(fix_tag,body))))
animated=[]
tuner=[]
GROUP=re.compile(r'<g class="s( arc)?"(?: style="--i:(\d+)")?>(.*?)</g>', re.S)
def tuner_groups(body):
    """Split an animated body into its build steps for the animation tuner. Shapes outside any
    step group (possible when a drawing starts drawing before its first step() call) stay put."""
    out=[]; pos=0
    for m in GROUP.finditer(body):
        if body[pos:m.start()].strip(): out.append(dict(step=None, markup=body[pos:m.start()]))
        out.append(dict(step='arc' if m.group(1) else int(m.group(2)), markup=m.group(3))); pos=m.end()
    if body[pos:].strip(): out.append(dict(step=None, markup=body[pos:]))
    return out
def export(name, I, s, label, pad=12):
    w,h,mx,my=I.render(s,0,0)
    body,_=I.svg(s,-mx+pad,-my+pad)
    W,H=int(w+2*pad+0.5),int(h+2*pad+0.5)
    def wrap(b): return f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {W} {H}" width="{W}" height="{H}" role="img" aria-labelledby="t"><title id="t">{label}</title>{b}</svg>\n'
    open(OUT+'dark/'+name+'.svg','w').write(wrap(body))
    open(OUT+'light/'+name+'.svg','w').write(wrap(TAG.sub(fix_tag,body)))
    manifest.append((name,W,H,label))
    if name in ANIM['illustrations']: export_animated(name, I, s, label, pad)
# --- scenes from the cover world
export('hero-scene', world(3,promote=True), 34, 'Isometric blueprint of the whole model: shared foundation, SuperApps, Workbench tools with one promoted, and the edge tower')
export('stage-0-foundation', world(0,tiles=True), 34, 'The shared foundation with four modules and dashed outlines of what will be built')
export('stage-1-superapps', world(1), 34, 'SuperApps built on the shared foundation; Workbench and edge still outlined')
export('stage-2-workbench', world(2), 34, 'SuperApps and Workbench tools on the shared foundation; edge still outlined')
export('stage-3-edge', world(3), 34, 'The complete scene with the edge tower reaching past the frame')
export('shared-building-blocks', world(2,prims=True,promote=True), 34, 'SuperApps and Workbench tools on one layer of shared building blocks, with a tool promoted into the SuperApps')
# --- small glyph builders (rebuilt here so we keep Iso objects)
def G(): return Iso()
def logo():
    I=G(); I.box(0,1,0,1,0,1,SA_TOP,C80,"#3F6FE0",stroke="rgba(255,255,255,0.45)"); return I
export('logo-cube', logo(), 24, 'Engineering in the Open', pad=2)
def c_mission():
    I=G(); I.box(0,8,0,1.6,0,0.2,"rgba(91,140,255,0.10)","rgba(91,140,255,0.20)","rgba(91,140,255,0.14)",stroke=C80,sw=1.2)
    for i,x in enumerate([0.4,2.4,4.4]): I.box(x,x+1.0,0.3,1.3,0.2,0.9+0.3*i,SA_TOP,C80,"#3F6FE0",stroke="rgba(255,255,255,0.45)")
    I.box(6.5,7.4,0.35,1.25,0.2,3.0,"#FFFFFF","#EEF1F8","#C9D0DE",stroke="rgba(255,255,255,0.9)"); return I
def c_8015():
    I=G(); base(I)
    I.box(0.4,3.8,0.4,5.6,0.4,2.0,SA_TOP,C80,"#3F6FE0")
    I.box(4.2,5.2,2.6,3.6,0.4,1.3,"#E4DCFE",C15,"#A895F0",stroke="rgba(255,255,255,0.5)")
    I.box(4.2,5.2,4.2,5.2,0.4,1.0,"#E4DCFE",C15,"#A895F0",stroke="rgba(255,255,255,0.5)")
    I.box(4.5,5.3,0.6,1.4,0.4,3.4,"#FFFFFF","#EEF1F8","#C9D0DE",stroke="rgba(255,255,255,0.9)"); return I
def c_superapp():
    I=G(); base(I); I.box(0.6,5.4,0.6,5.4,0.4,2.2,SA_TOP,C80,"#3F6FE0")
    for (x0,y0) in [(1.0,1.0),(3.1,1.0),(1.0,3.1),(3.1,3.1)]:
        I.poly([(x0,y0,2.2),(x0+1.8,y0,2.2),(x0+1.8,y0+1.8,2.2),(x0,y0+1.8,2.2)],fill="rgba(255,255,255,0.14)",stroke="rgba(255,255,255,0.7)",sw=1.2)
    return I
def c_mach():
    I=G(); base(I)
    for (x0,y0,h) in [(0.5,0.5,1.4),(3.2,0.5,2.0),(0.5,3.2,1.0),(3.2,3.2,1.6)]: I.box(x0,x0+2.3,y0,y0+2.3,0.4,0.4+h,SA_TOP,C80,"#3F6FE0",stroke="rgba(255,255,255,0.45)")
    return I
def c_deep():
    I=G(); I.box(0.5,4.5,0.5,4.5,0,3.4,"#3F6FE0","#2F5CC8","#284FB0",stroke="rgba(255,255,255,0.35)")
    I.box(1.6,3.4,1.6,3.4,3.4,3.7,"#E4DCFE",C15,"#A895F0",stroke="rgba(255,255,255,0.6)"); return I
def c_toolcraft():
    I=G(); I.box(0,5,0,5,0,0.25,"rgba(255,255,255,0.05)","rgba(255,255,255,0.10)","rgba(255,255,255,0.07)",stroke="rgba(255,255,255,0.5)",sw=1.2)
    for (x0,y0) in [(0.6,0.6),(2.7,0.6),(0.6,2.7),(2.7,2.7)]: I.box(x0,x0+1.7,y0,y0+1.7,2.2,2.6,SA_TOP,C80,"#3F6FE0",stroke="rgba(255,255,255,0.45)")
    I.box(0,5,0,5,4.6,4.75,"rgba(196,181,253,0.14)","rgba(196,181,253,0.28)","rgba(196,181,253,0.2)",stroke=C15,sw=1.2,dash="5 4"); return I
for n,f,l in [('concept-mission-engineering',c_mission,'A mission thread of capabilities leading to an outcome'),('concept-80-15-5',c_8015,'SuperApps, Workbench tools and the edge on one foundation'),('concept-superapps',c_superapp,'A SuperApp holding four capability modules'),('concept-mach',c_mach,'Composable capability platforms on a shared foundation'),('concept-deep-modules',c_deep,'A small interface on top of a large implementation'),('concept-toolcraft',c_toolcraft,'Layers SI builds on: a working app, building blocks and skills')]:
    export(n,f(),16,l)
def t_wb():
    I=G(); base(I); I.box(0.6,5.4,1.6,4.4,0.4,1.6,"#E4DCFE",C15,"#A895F0",stroke="rgba(255,255,255,0.5)"); return I
def t_edge():
    I=G(); base(I,4); I.box(1.5,2.5,1.5,2.5,0.4,4.0,"#FFFFFF","#EEF1F8","#C9D0DE",stroke="rgba(255,255,255,0.9)"); return I
export('tier-80-superapps',c_superapp(),16,'The 80%: SuperApps')
export('tier-15-workbench',t_wb(),16,'The 15%: Workbench tools')
export('tier-5-edge',t_edge(),16,'The 5%: the edge')
def p_ux():
    I=G(); base(I); I.box(0.8,5.2,0.8,5.2,0.4,1.2,SA_TOP,C80,"#3F6FE0")
    I.box(0.8,5.2,0.8,5.2,2.4,2.6,"rgba(245,247,255,0.10)","rgba(245,247,255,0.16)","rgba(245,247,255,0.12)",stroke="rgba(245,247,255,0.8)",sw=1.2); return I
def p_mc():
    I=G()
    for i in range(4):
        x=i*1.6; I.box(x,x+1.1,0,1.1,0,0.6+0.45*i,SA_TOP if i<3 else "#E4DCFE",C80 if i<3 else C15,"#3F6FE0" if i<3 else "#A895F0",stroke="rgba(255,255,255,0.45)")
    return I
export('project-mach1',c_mach(),16,'Project MACH1: composable capability platforms')
export('project-stratos',p_ux(),16,'Project Stratos: the experience layer over the platforms')
export('project-mission-control',p_mc(),16,'Project Mission Control: a steady cadence of delivery')
# superapp before / after
B=G(); isl=[(0,0,1.6),(4.2,0.6,2.2),(1.0,4.4,1.2),(5.2,4.6,1.8),(8.4,1.6,1.4)]
for x,y,h in sorted(isl,key=lambda t:t[0]+t[1]):
    B.box(x,x+2.6,y,y+2.6,0,0.3,"rgba(255,255,255,0.04)","rgba(255,255,255,0.08)","rgba(255,255,255,0.06)",stroke="rgba(255,255,255,0.35)")
    B.box(x+0.5,x+2.1,y+0.5,y+2.1,0.3,0.3+h,"#3A4660","#2B3449","#222A3B",stroke="rgba(255,255,255,0.4)")
tops=[(x+1.3,y+1.3,0.3+h) for x,y,h in isl]
for a,b in [(0,1),(1,4),(0,2),(2,3),(3,1),(3,4)]: B.line(tops[a],tops[b],stroke="rgba(196,181,253,0.55)",sw=1.5,dash="6 6")
export('superapp-before',B,24,'Today: separate apps, each with its own base, and people jumping between them')
A=G(); A.box(0,10,0,10,0,0.5,"rgba(91,140,255,0.10)","rgba(91,140,255,0.20)","rgba(91,140,255,0.14)",stroke=C80,sw=1.5)
for i in range(1,10): A.line((i,0,0.5),(i,10,0.5),stroke="rgba(91,140,255,0.22)",sw=1); A.line((0,i,0.5),(10,i,0.5),stroke="rgba(91,140,255,0.22)",sw=1)
A.box(1,9,1,9,0.5,2.9,SA_TOP,C80,"#3F6FE0")
for (x0,y0) in [(1.6,1.6),(5.2,1.6),(1.6,5.2),(5.2,5.2)]: A.poly([(x0,y0,2.9),(x0+3.2,y0,2.9),(x0+3.2,y0+3.2,2.9),(x0,y0+3.2,2.9)],fill="rgba(255,255,255,0.14)",stroke="rgba(255,255,255,0.7)",sw=1.2)
export('superapp-after',A,24,'A SuperApp: one shell on a shared foundation with many capability modules')
# anatomy
X=G()
def slabg(z,t,top,l,r,st,grid=False):
    X.box(0,8,0,8,z,z+t,top,l,r,stroke=st,sw=1.5)
    if grid:
        for i in range(1,8): X.line((i,0,z+t),(i,8,z+t),stroke="rgba(91,140,255,0.22)",sw=1); X.line((0,i,z+t),(8,i,z+t),stroke="rgba(91,140,255,0.22)",sw=1)
slabg(0,0.5,"rgba(91,140,255,0.10)","rgba(91,140,255,0.20)","rgba(91,140,255,0.14)",C80,grid=True)
slabg(4.0,0.4,"rgba(63,111,224,0.30)","rgba(63,111,224,0.45)","rgba(63,111,224,0.38)",C80)
for (x0,y0) in sorted([(0.8,0.8),(4.6,0.8),(0.8,4.6),(4.6,4.6)],key=lambda t:t[0]+t[1]): X.box(x0,x0+2.6,y0,y0+2.6,4.4,5.0,"#3F6FE0","#2F5CC8","#284FB0",stroke="rgba(255,255,255,0.35)")
slabg(8.0,0.25,"rgba(255,255,255,0.04)","rgba(255,255,255,0.08)","rgba(255,255,255,0.06)","rgba(255,255,255,0.3)")
for (x0,y0) in sorted([(0.5,0.5),(4.2,0.5),(0.5,4.2),(4.2,4.2)],key=lambda t:t[0]+t[1]): X.box(x0,x0+3.3,y0,y0+3.3,8.25,8.55,SA_TOP,C80,"#3F6FE0",stroke="rgba(255,255,255,0.5)")
X.box(0,8,0,8,12.0,12.25,"rgba(245,247,255,0.10)","rgba(245,247,255,0.16)","rgba(245,247,255,0.12)",stroke="rgba(245,247,255,0.8)",sw=1.5)
X.poly([(0,0,12.25),(1.2,0,12.25),(1.2,8,12.25),(0,8,12.25)],fill="rgba(245,247,255,0.22)",stroke="rgba(245,247,255,0.6)",sw=1)
for (a,b) in [(0,8),(8,8),(8,0)]: X.line((a,b,0.5),(a,b,12.0),stroke="rgba(255,255,255,0.18)",sw=1,dash="3 6")
export('superapp-anatomy',X,26,'Exploded view of a SuperApp: shell, capability modules, capability platforms, shared data plane')
# toolcraft
T=G(); T.box(0,6,0,6,0,0.3,"rgba(255,255,255,0.05)","rgba(255,255,255,0.10)","rgba(255,255,255,0.07)",stroke="rgba(255,255,255,0.5)",sw=1.5)
T.poly([(0,0,0.3),(6,0,0.3),(6,1.0,0.3),(0,1.0,0.3)],fill="rgba(255,255,255,0.12)"); T.poly([(0,1.0,0.3),(1.4,1.0,0.3),(1.4,6,0.3),(0,6,0.3)],fill="rgba(255,255,255,0.08)")
for (x0,y0) in sorted([(1.8,1.4),(3.9,1.4),(1.8,3.7),(3.9,3.7)],key=lambda t:t[0]+t[1]): T.box(x0,x0+1.8,y0,y0+1.9,3.0,3.5,SA_TOP,C80,"#3F6FE0",stroke="rgba(255,255,255,0.45)")
T.box(0,6,0,6,6.0,6.2,"rgba(196,181,253,0.14)","rgba(196,181,253,0.28)","rgba(196,181,253,0.2)",stroke=C15,sw=1.5,dash="6 4")
for (a,b) in [(0,6),(6,6),(6,0)]: T.line((a,b,0.3),(a,b,6.0),stroke="rgba(255,255,255,0.18)",sw=1,dash="3 6")
export('toolcraft-layers',T,28,'What SI builds on: a working app, domain building blocks, and embedded skills and rules')
F=G(); F.box(0,5,0,5,0,0.4,"rgba(91,140,255,0.10)","rgba(91,140,255,0.20)","rgba(91,140,255,0.14)",stroke=C80,sw=1.5)
for i in range(1,5): F.line((i,0,0.4),(i,5,0.4),stroke="rgba(91,140,255,0.22)",sw=1); F.line((0,i,0.4),(5,i,0.4),stroke="rgba(91,140,255,0.22)",sw=1)
F.box(1,4,1,4,0.4,2.6,"#E4DCFE",C15,"#A895F0",stroke="rgba(255,255,255,0.5)")
F.poly([(1.4,1.4,2.6),(3.6,1.4,2.6),(3.6,3.6,2.6),(1.4,3.6,2.6)],fill="rgba(255,255,255,0.35)",stroke="rgba(255,255,255,0.8)",sw=1.2)
export('toolcraft-tool',F,30,'A finished Workbench tool standing on the shared foundation')
# edge on foundation
E=G(); E.box(0,5,0,5,0,0.5,"rgba(91,140,255,0.10)","rgba(91,140,255,0.20)","rgba(91,140,255,0.14)",stroke=C80,sw=1.5)
for i in range(1,5): E.line((i,0,0.5),(i,5,0.5),stroke="rgba(91,140,255,0.22)",sw=1); E.line((0,i,0.5),(5,i,0.5),stroke="rgba(91,140,255,0.22)",sw=1)
E.ell((2.5,2.5,0.5),70,36,fill="rgba(245,247,255,0.16)")
E.box(2.0,3.0,2.0,3.0,0.5,5.0,"#FFFFFF","#EEF1F8","#C9D0DE",stroke="rgba(255,255,255,0.9)")
for a,b in [((2,2),(3,2)),((3,2),(3,3)),((3,3),(2,3)),((2,3),(2,2))]: E.line((a[0],a[1],8.0),(b[0],b[1],8.0),stroke="rgba(245,247,255,0.6)",sw=1.2,dash="4 4")
for (a,b) in [(2,3),(3,3),(3,2)]: E.line((a,b,5.0),(a,b,8.0),stroke="rgba(245,247,255,0.6)",sw=1.2,dash="4 4")
export('edge-on-foundation',E,28,'The edge: a tower standing on the shared foundation, reaching beyond it')
# matrix
for tool in (True,False):
    for data in (True,False):
        M=G()
        if data:
            M.box(0,6,0,6,0,0.4,"rgba(91,140,255,0.10)","rgba(91,140,255,0.20)","rgba(91,140,255,0.14)",stroke=C80,sw=1.5)
            for i in range(1,6): M.line((i,0,0.4),(i,6,0.4),stroke="rgba(91,140,255,0.22)",sw=1); M.line((0,i,0.4),(6,i,0.4),stroke="rgba(91,140,255,0.22)",sw=1)
        else: M.ghost(0,6,0,6,0,0.4)
        z0=0.4 if data else 1.4
        if tool:
            M.box(1.5,4.5,1.5,4.5,z0,z0+2.2,SA_TOP,C80,"#3F6FE0")
            M.poly([(2.0,2.0,z0+2.2),(4.0,2.0,z0+2.2),(4.0,4.0,z0+2.2),(2.0,4.0,z0+2.2)],fill="rgba(255,255,255,0.14)",stroke="rgba(255,255,255,0.7)",sw=1.2)
        else: M.ghost(1.5,4.5,1.5,4.5,z0,z0+2.2)
        nm=f"matrix-{'tool' if tool else 'no-tool'}-{'data' if data else 'no-data'}"
        export(nm,M,20,{(True,True):'Capability delivered: a tool on its data',(True,False):'An empty shell: a tool with no data',(False,True):'Locked value: data with no tool',(False,False):'Nothing to work with'}[(tool,data)])
# promotion steps
Fl=G()
for i in range(8):
    x0=i*1.2; y0=-i*1.2; h=0.25+0.18*i
    if i<4: Fl.box(x0,x0+0.7,y0,y0+0.7,0,h,"#E4DCFE",C15,"#A895F0",stroke="rgba(255,255,255,0.45)")
    else: Fl.box(x0,x0+0.7,y0,y0+0.7,0,h,SA_TOP,C80,"#3F6FE0",stroke="rgba(255,255,255,0.4)")
Fl.line((-0.3,0.4,0),(9.0,-8.9,0),stroke="rgba(255,255,255,0.15)",sw=1)
export('promotion-steps',Fl,60,'Eight rising steps: four user-owned steps in the 15%, then four product-owned steps into the 80%')
# tenets gates
RED="#FF6B6B"; Gt=G(); W=2.6; L=22
Gt.box(0,L,0,W,-0.3,0,"rgba(91,140,255,0.10)","rgba(91,140,255,0.20)","rgba(91,140,255,0.14)",stroke=C80,sw=1.5)
Gt.line((0,W/2,0),(L,W/2,0),stroke="rgba(91,140,255,0.45)",sw=1.5,dash="8 8")
Gt.box(0.6,1.8,W/2-0.6,W/2+0.6,0,1.2,"#E4DCFE",C15,"#A895F0",stroke="rgba(255,255,255,0.5)")
for i in range(5):
    x=4+3.8*i
    Gt.box(x-0.15,x+0.15,0.1,0.4,0,2.8,"#FF9C9C",RED,"#D94848",stroke="rgba(255,255,255,0.35)",sw=1)
    Gt.box(x-0.15,x+0.15,0.1,W-0.1,2.5,2.8,"#FF9C9C",RED,"#D94848",stroke="rgba(255,255,255,0.35)",sw=1)
    Gt.box(x-0.15,x+0.15,W-0.4,W-0.1,0,2.8,"#FF9C9C",RED,"#D94848",stroke="rgba(255,255,255,0.35)",sw=1)
Gt.box(L-2.0,L-0.6,W/2-0.7,W/2+0.7,0,1.8,SA_TOP,C80,"#3F6FE0")
export('tenets-gates',Gt,42,'A path from an idea through five red gates, one per Stratos tenet, to a SuperApp in the user’s hands')
# edge outcomes
def oc(kind):
    I=G()
    if kind=='use': I.box(0,0.9,0,0.9,0,2.6,"#FFFFFF","#EEF1F8","#C9D0DE",stroke="rgba(255,255,255,0.9)")
    elif kind=='scale': I.box(0,2.2,0,2.2,0,1.0,SA_TOP,C80,"#3F6FE0",stroke="rgba(255,255,255,0.45)")
    elif kind=='harvest': I.box(0,1.3,0,1.3,0,1.3,"#E4DCFE",C15,"#A895F0",stroke="rgba(255,255,255,0.5)")
    else: I.ghost(0,1.3,0,1.3,0,1.3,col="rgba(255,255,255,0.45)")
    return I
for k,l in [('use','Use it'),('scale','Scale it'),('harvest','Harvest it'),('stop','Stop it')]: export(f'edge-outcome-{k}',oc(k),20,l,pad=4)

# --- designing in the open
def p_design():
    I=G(); base(I)
    I.box(0.8,5.2,0.8,5.2,0.4,0.7,"rgba(255,255,255,0.05)","rgba(255,255,255,0.10)","rgba(255,255,255,0.07)",stroke="rgba(255,255,255,0.5)")
    for (x0,y0,x1,y1) in [(1.1,1.1,2.9,2.4),(3.1,1.1,4.9,2.4),(1.1,2.7,4.9,4.9)]:
        I.poly([(x0,y0,0.7),(x1,y0,0.7),(x1,y1,0.7),(x0,y1,0.7)],fill="none",stroke="rgba(255,255,255,0.45)",sw=1,dash="4 4")
    I.box(0.8,5.2,0.8,5.2,2.2,2.5,"rgba(196,181,253,0.14)","rgba(196,181,253,0.28)","rgba(196,181,253,0.2)",stroke=C15,sw=1.2,dash="5 4")
    I.box(0.8,5.2,0.8,5.2,3.9,4.3,"#E4DCFE",C15,"#A895F0",stroke="rgba(255,255,255,0.5)")
    I.poly([(1.2,1.2,4.3),(2.9,1.2,4.3),(2.9,2.5,4.3),(1.2,2.5,4.3)],fill="rgba(255,255,255,0.45)",stroke="rgba(255,255,255,0.8)",sw=1)
    I.poly([(3.1,1.2,4.3),(4.8,1.2,4.3),(4.8,2.5,4.3),(3.1,2.5,4.3)],fill="rgba(255,255,255,0.3)",stroke="rgba(255,255,255,0.8)",sw=1)
    I.poly([(1.2,2.8,4.3),(4.8,2.8,4.3),(4.8,4.8,4.3),(1.2,4.8,4.3)],fill="rgba(255,255,255,0.2)",stroke="rgba(255,255,255,0.8)",sw=1)
    for (a,b) in [(0.8,5.2),(5.2,5.2),(5.2,0.8)]: I.line((a,b,0.7),(a,b,3.9),stroke="rgba(255,255,255,0.18)",sw=1,dash="3 6")
    return I
export('project-design',p_design(),16,'Designing in the open: wireframes, a prototype layer and a finished design, stacked on the shared foundation')
def d_component():
    I=G(); base(I)
    for (x0,y0,h,top) in sorted([(0.7,0.7,0.6,1),(2.4,0.7,0.6,1),(4.1,0.7,0.6,2),(0.7,2.4,1.2,1),(2.4,2.4,1.2,2),(4.1,2.4,0.6,1),(0.7,4.1,0.6,2),(2.4,4.1,0.6,1),(4.1,4.1,1.2,1)],key=lambda t:t[0]+t[1]):
        if top==1: I.box(x0,x0+1.2,y0,y0+1.2,0.4,0.4+h,SA_TOP,C80,"#3F6FE0",stroke="rgba(255,255,255,0.45)")
        else: I.box(x0,x0+1.2,y0,y0+1.2,0.4,0.4+h,"#E4DCFE",C15,"#A895F0",stroke="rgba(255,255,255,0.5)")
    return I
export('design-component',d_component(),16,'A library of web components: shared blocks that every SuperApp and Workbench tool uses')
# --- engineering principles, one glyph each
SA=(SA_TOP,C80,"#3F6FE0"); WB=("#E4DCFE",C15,"#A895F0"); TW=("#FFFFFF","#EEF1F8","#C9D0DE")
def blk(I,x0,x1,y0,y1,z0,z1,c,st="rgba(255,255,255,0.45)"): I.box(x0,x1,y0,y1,z0,z1,*c,stroke=st)
def pr_endure():
    # A SuperApp and its redundant twin behind a perimeter wall
    I=G(); base(I); z=0.4; t=0.3; h=1.0
    blk(I,0,t,0,6,z,z+h,TW,"rgba(255,255,255,0.9)"); blk(I,t,6,0,t,z,z+h,TW,"rgba(255,255,255,0.9)")
    blk(I,1.0,2.8,1.0,4.9,z,z+2.4,SA); blk(I,3.4,5.0,1.0,4.9,z,z+2.4,SA)
    for (x0,y0) in [(1.4,1.4),(3.7,1.4)]:
        I.poly([(x0,y0,z+2.4),(x0+1.0,y0,z+2.4),(x0+1.0,y0+3.1,z+2.4),(x0,y0+3.1,z+2.4)],fill="rgba(255,255,255,0.14)",stroke="rgba(255,255,255,0.7)",sw=1.2)
    blk(I,6-t,6,t,6,z,z+h,TW,"rgba(255,255,255,0.9)"); blk(I,t,6-t,6-t,6,z,z+h,TW,"rgba(255,255,255,0.9)")
    return I
def pr_accountability():
    # A capability tied to the outcome it owns, with telemetry rising from it
    I=G(); base(I); z=0.4
    blk(I,1.4,4.6,1.4,4.6,z,z+1.8,SA)
    for (a,b) in [(1.4,4.6),(4.6,4.6),(4.6,1.4),(1.4,1.4)]: I.line((a,b,z+1.8),(a,b,z+4.4),stroke="rgba(245,247,255,0.6)",sw=1.2,dash="4 4")
    I.box(1.4,4.6,1.4,4.6,z+4.4,z+4.65,"rgba(245,247,255,0.10)","rgba(245,247,255,0.16)","rgba(245,247,255,0.12)",stroke="rgba(245,247,255,0.8)",sw=1.2)
    for i,hh in enumerate([0.6,1.1,1.6]): blk(I,1.8+i*0.9,2.5+i*0.9,2.6,3.4,z+4.65,z+4.65+hh,TW,"rgba(255,255,255,0.9)")
    return I
def pr_human():
    # Capabilities arranged around the person at the center
    I=G(); base(I); z=0.4
    I.ell((3,3,z),46,24,fill="rgba(245,247,255,0.16)")
    for (x0,y0,c) in [(0.6,0.6,SA),(4.0,0.6,WB)]: blk(I,x0,x0+1.4,y0,y0+1.4,z,z+1.2,c)
    blk(I,0.6,2.0,4.0,5.4,z,z+1.2,WB)
    blk(I,2.6,3.4,2.6,3.4,z,z+2.0,TW,"rgba(255,255,255,0.9)")
    blk(I,4.0,5.4,4.0,5.4,z,z+1.2,SA)
    return I
def pr_tradecraft():
    # Skills built step by step: violet practice rising into blue mastery
    I=G()
    for i in range(6):
        x0=i*1.2; y0=-i*1.2; h=0.6+0.75*i
        blk(I,x0,x0+1.0,y0,y0+1.0,0,h,WB if i<3 else SA)
    I.line((-0.3,1.3,0),(7.3,-6.3,0),stroke="rgba(255,255,255,0.15)",sw=1)
    return I
def pr_autonomy():
    # An automated tool under human oversight
    I=G(); base(I); z=0.4; L=dict(stroke="rgba(245,247,255,0.85)",sw=1.5,dash="4 4")
    blk(I,2.8,5.2,0.8,3.2,z,z+1.6,WB,"rgba(255,255,255,0.5)")
    I.poly([(3.2,1.2,z+1.6),(4.8,1.2,z+1.6),(4.8,2.8,z+1.6),(3.2,2.8,z+1.6)],fill="rgba(255,255,255,0.35)",stroke="rgba(255,255,255,0.8)",sw=1.2)
    blk(I,0.8,1.6,4.0,4.8,z,z+3.8,TW,"rgba(255,255,255,0.9)")
    top=(1.6,4.0,z+3.8)
    for p in [(3.2,1.2,z+1.6),(3.2,2.8,z+1.6),(4.8,2.8,z+1.6)]: I.line(top,p,**L)
    return I
def pr_coupled():
    # Separate modules on one foundation, joined only by contracts
    I=G(); base(I); z=0.4; h=[1.4,1.0,1.0,1.8]; C=[SA,WB,SA,SA]
    pos=[(0.5,0.5),(3.7,0.5),(0.5,3.7),(3.7,3.7)]
    for (x0,y0),hh,c in zip(pos,h,C): blk(I,x0,x0+1.8,y0,y0+1.8,z,z+hh,c)
    tops=[(x0+0.9,y0+0.9,z+hh) for (x0,y0),hh in zip(pos,h)]
    for a,b in [(0,1),(0,2),(1,3),(2,3)]: I.line(tops[a],tops[b],stroke="rgba(196,181,253,0.75)",sw=1.5,dash="6 5")
    for p in tops: I.circ(p,3.5,fill="#FFFFFF")
    return I
for n,f,l in [('principle-endure',pr_endure,'Two redundant SuperApps behind a perimeter wall on the shared foundation'),
              ('principle-accountability',pr_accountability,'A capability linked to the outcome it owns, with telemetry bars rising above it'),
              ('principle-human-centered',pr_human,'Capabilities arranged around a person standing at the center of the foundation'),
              ('principle-tradecraft',pr_tradecraft,'Six rising steps, violet practice growing into blue mastery'),
              ('principle-autonomy',pr_autonomy,'A white tower overseeing an automated Workbench tool through dashed lines of sight'),
              ('principle-coupled',pr_coupled,'Four separate modules on one foundation, joined only by dashed contract lines')]:
    export(n,f(),16,l)
# --- drawings/: one file per illustration, written by new.py. Each defines NAME, ALT, SCALE and draw().
import importlib.util, glob
for f in sorted(glob.glob(os.path.join(HERE,'drawings','*.py'))):
    if os.path.basename(f).startswith('_'): continue
    spec=importlib.util.spec_from_file_location(os.path.basename(f)[:-3], f); m=importlib.util.module_from_spec(spec); spec.loader.exec_module(m)
    assert m.NAME==os.path.basename(f)[:-3], f'{f}: NAME must match the file name'
    assert m.NAME not in {n for n,*_ in manifest}, f'{m.NAME}: name already used by export.py'
    export(m.NAME, m.draw(), m.SCALE, m.ALT, getattr(m,'PAD',12))
missing=set(ANIM['illustrations'])-{n for n,_ in animated}
assert not missing, f'animation.json names illustrations the exporter never drew: {sorted(missing)}'
json.dump([{"name":n,"width":w,"height":h,"alt":a,"dark":f"/illustrations/dark/{n}.svg","light":f"/illustrations/light/{n}.svg"} for n,w,h,a in manifest],open(OUT+'manifest.json','w'),indent=2,ensure_ascii=False)
# --- the animation tuner (tools/animation-tuner) reads every animated illustration from one file
TUNER=os.path.join(HERE,'..','animation-tuner','src','app')
if os.path.isdir(TUNER):
    json.dump(dict(defaults=ANIM['defaults'], illustrations=tuner), open(os.path.join(TUNER,'illustrations.generated.json'),'w'), indent=1, ensure_ascii=False)
print(len(manifest), 'illustrations;', len(animated), 'animated:', ', '.join(f'{n} {t}ms' for n,t in animated))
