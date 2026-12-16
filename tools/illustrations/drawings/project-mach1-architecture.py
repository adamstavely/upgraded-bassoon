"""MACH1 architecture, top to bottom: five layers stacked above the shared foundation."""
from kit import *

NAME = 'project-mach1-architecture'
ALT = 'Five layers stacked above a foundation grid: a layer of blue platform blocks, a violet layer, a row of red gates, and a row of screens on top.'
SCALE = 16  # px per world unit: 16 for glyphs and heroes, 24 to 34 for wide scenes

# Bottom to top, the order a request reaches them in reverse:
# knowledge (foundation), capability platforms (blue), SI orchestration and assurance (violet),
# gateway and identity (red gates), experience (screens).
GAP = 3.4


def draw():
    I = Iso()
    # Knowledge and content: the shared foundation everything reads and writes.
    I.step(0); foundation(I)

    # Capability platforms: headless blue blocks on their own layer.
    z = 0.4 + GAP
    I.step(1); slab(I, 0, 6, 0, 6, z, z + 0.15, 'blue')
    blocks = sorted([(0.6, 0.6), (3.4, 0.6), (0.6, 3.4), (3.4, 3.4)], key=lambda p: p[0] + p[1])
    I.step(2)
    for (x0, y0) in blocks:
        superapp(I, x0, x0 + 2.0, y0, y0 + 2.0, z + 0.15, z + 0.75)

    # SI orchestration and assurance: one violet layer that governs every call.
    z += GAP
    I.step(3); slab(I, 0, 6, 0, 6, z, z + 0.25, 'violet')
    I.step(4); tool(I, 2.2, 3.8, 2.2, 3.8, z + 0.25, z + 0.85)

    # Gateway and identity: one front door, a line of gates.
    z += GAP
    I.step(5); slab(I, 0, 6, 0, 6, z, z + 0.15, 'white')
    I.step(6)
    for x0 in (0.8, 2.6, 4.4):
        gate(I, x0, x0 + 0.8, 2.6, 3.4, z + 0.15, z + 0.55)

    # Experience: SuperApps and chat on top.
    z += GAP
    I.step(7); slab(I, 0, 6, 0, 6, z, z + 0.15, 'glass')
    I.step(8)
    screen(I, 0.6, 2.8, 0.6, 5.4, z + 0.15, 0.22)
    screen(I, 3.2, 5.4, 0.6, 5.4, z + 0.15, 0.22)
    return I
