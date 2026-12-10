import os, sys; sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from iso import *
def fit(I,s,W,H,pad=6):
    w,h,mx,my=I.render(s,0,0)
    body,_=I.svg(s,-mx+(W-w)/2,-my+(H-h)/2)
    return body
def svg(body,W,H,label):
    return f'<svg viewBox="0 0 {W} {H}" style="width:100%;height:auto;display:block" role="img" aria-label="{label}">{body}</svg>'
def base(I,n=6,z=0.4):
    I.box(0,n,0,n,0,z,"rgba(91,140,255,0.10)","rgba(91,140,255,0.20)","rgba(91,140,255,0.14)",stroke=C80,sw=1.5)
    for i in range(1,n):
        I.line((i,0,z),(i,n,z),stroke="rgba(91,140,255,0.22)",sw=1); I.line((0,i,z),(n,i,z),stroke="rgba(91,140,255,0.22)",sw=1)
def hero():
    I=world(3,promote=True); return svg(fit(I,34,620,520),620,520,"Isometric blueprint: a shared foundation, the SuperApps, Workbench tools and the edge tower")
def g_8015():
    I=Iso(); base(I)
    I.box(0.4,3.8,0.4,5.6,0.4,2.0,SA_TOP,C80,"#3F6FE0")
    I.box(4.2,5.2,2.6,3.6,0.4,1.3,"#E4DCFE",C15,"#A895F0",stroke="rgba(255,255,255,0.5)")
    I.box(4.2,5.2,4.2,5.2,0.4,1.0,"#E4DCFE",C15,"#A895F0",stroke="rgba(255,255,255,0.5)")
    I.box(4.5,5.3,0.6,1.4,0.4,3.4,"#FFFFFF","#EEF1F8","#C9D0DE",stroke="rgba(255,255,255,0.9)")
    return svg(fit(I,14,200,140),200,140,"80/15/5 scene")
def g_superapp():
    I=Iso(); base(I)
    I.box(0.6,5.4,0.6,5.4,0.4,2.2,SA_TOP,C80,"#3F6FE0")
    for (x0,y0) in [(1.0,1.0),(3.1,1.0),(1.0,3.1),(3.1,3.1)]:
        I.poly([(x0,y0,2.2),(x0+1.8,y0,2.2),(x0+1.8,y0+1.8,2.2),(x0,y0+1.8,2.2)],fill="rgba(255,255,255,0.14)",stroke="rgba(255,255,255,0.7)",sw=1.2)
    return svg(fit(I,14,200,140),200,140,"SuperApp with modules")
def g_toolcraft():
    I=Iso()
    I.box(0,5,0,5,0,0.25,"rgba(255,255,255,0.05)","rgba(255,255,255,0.10)","rgba(255,255,255,0.07)",stroke="rgba(255,255,255,0.5)",sw=1.2)
    for (x0,y0) in [(0.6,0.6),(2.7,0.6),(0.6,2.7),(2.7,2.7)]:
        I.box(x0,x0+1.7,y0,y0+1.7,2.2,2.6,SA_TOP,C80,"#3F6FE0",stroke="rgba(255,255,255,0.45)")
    I.box(0,5,0,5,4.6,4.75,"rgba(196,181,253,0.14)","rgba(196,181,253,0.28)","rgba(196,181,253,0.2)",stroke=C15,sw=1.2,dash="5 4")
    return svg(fit(I,13,200,140),200,140,"Toolcraft layers")
def g_deep():
    I=Iso()
    I.box(0.5,4.5,0.5,4.5,0,3.4,"#3F6FE0","#2F5CC8","#284FB0",stroke="rgba(255,255,255,0.35)")
    I.box(1.6,3.4,1.6,3.4,3.4,3.7,"#E4DCFE",C15,"#A895F0",stroke="rgba(255,255,255,0.6)")
    return svg(fit(I,14,200,140),200,140,"Deep module: small interface over a large implementation")
def g_mach():
    I=Iso(); base(I)
    for (x0,y0,h) in [(0.5,0.5,1.4),(3.2,0.5,2.0),(0.5,3.2,1.0),(3.2,3.2,1.6)]:
        I.box(x0,x0+2.3,y0,y0+2.3,0.4,0.4+h,SA_TOP,C80,"#3F6FE0",stroke="rgba(255,255,255,0.45)")
    return svg(fit(I,14,200,140),200,140,"Composable capability platforms")
def g_mission():
    I=Iso()
    I.box(0,8,0,1.6,0,0.2,"rgba(91,140,255,0.10)","rgba(91,140,255,0.20)","rgba(91,140,255,0.14)",stroke=C80,sw=1.2)
    for i,x in enumerate([0.4,2.4,4.4]):
        I.box(x,x+1.0,0.3,1.3,0.2,0.9+0.3*i,SA_TOP,C80,"#3F6FE0",stroke="rgba(255,255,255,0.45)")
    I.box(6.5,7.4,0.35,1.25,0.2,3.0,"#FFFFFF","#EEF1F8","#C9D0DE",stroke="rgba(255,255,255,0.9)")
    return svg(fit(I,15,200,140),200,140,"Mission thread leading to an outcome")
def g_cube(col="b"):
    I=Iso()
    if col=="v": I.box(0,1,0,1,0,1,"#E4DCFE",C15,"#A895F0",stroke="rgba(255,255,255,0.5)")
    else: I.box(0,1,0,1,0,1,SA_TOP,C80,"#3F6FE0",stroke="rgba(255,255,255,0.45)")
    return svg(fit(I,16,36,36),36,36,"")
