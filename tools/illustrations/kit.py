"""Building blocks for new illustrations, so every drawing speaks the same visual language.

Each block is an isometric box in world units: x and y run along the ground, z is height.
Colors carry meaning, so pick the block for what it stands for, not for how it looks:

  superapp   blue    the 80%: SuperApps, products a team supports
  tool       violet  the 15%: Workbench tools people build for themselves
  edge       white   the 5%: innovation at the edge (dark ink in light mode)
  gate       red     a check or gate, used sparingly
  foundation         the shared foundation slab with its grid; most scenes stand on it

Use it from a file in drawings/ (see new.py, which writes one for you):

    from kit import *
    def draw():
        I = Iso()
        I.step(0); foundation(I)
        I.step(1); superapp(I, 0.6, 3.8, 0.6, 5.4, 0.4, 2.4); screen(I, 1.0, 3.4, 1.0, 5.0, 2.4)
        return I

The light theme copy is derived automatically by export.py, so draw for dark only.
"""
from iso import Iso, C80, C15, C5, SA_TOP, MUTE  # noqa: F401  (re-exported for drawings)

SUPERAPP = (SA_TOP, C80, "#3F6FE0")
TOOL = ("#E4DCFE", C15, "#A895F0")
EDGE = ("#FFFFFF", "#EEF1F8", "#C9D0DE")
GATE = ("#FF9C9C", "#FF6B6B", "#D94848")
SLAB = {
    'blue': ("rgba(91,140,255,0.10)", "rgba(91,140,255,0.20)", "rgba(91,140,255,0.14)", C80),
    'violet': ("rgba(196,181,253,0.14)", "rgba(196,181,253,0.28)", "rgba(196,181,253,0.2)", C15),
    'white': ("rgba(255,255,255,0.05)", "rgba(255,255,255,0.10)", "rgba(255,255,255,0.07)", "rgba(255,255,255,0.5)"),
    'glass': ("rgba(245,247,255,0.10)", "rgba(245,247,255,0.16)", "rgba(245,247,255,0.12)", "rgba(245,247,255,0.8)"),
}


def foundation(I, n=6, z=0.4):
    """The shared foundation: an n x n slab, z high, with a one-unit grid on top."""
    I.box(0, n, 0, n, 0, z, *SLAB['blue'][:3], stroke=C80, sw=1.5)
    for i in range(1, n):
        I.line((i, 0, z), (i, n, z), stroke="rgba(91,140,255,0.22)", sw=1)
        I.line((0, i, z), (n, i, z), stroke="rgba(91,140,255,0.22)", sw=1)


def superapp(I, x0, x1, y0, y1, z0, z1):
    I.box(x0, x1, y0, y1, z0, z1, *SUPERAPP, stroke="rgba(255,255,255,0.45)")


def tool(I, x0, x1, y0, y1, z0, z1):
    I.box(x0, x1, y0, y1, z0, z1, *TOOL, stroke="rgba(255,255,255,0.5)")


def edge(I, x0, x1, y0, y1, z0, z1):
    I.box(x0, x1, y0, y1, z0, z1, *EDGE, stroke="rgba(255,255,255,0.9)")


def gate(I, x0, x1, y0, y1, z0, z1):
    I.box(x0, x1, y0, y1, z0, z1, *GATE, stroke="rgba(255,255,255,0.35)", sw=1)


def ghost(I, x0, x1, y0, y1, z0, z1):
    """A dashed outline: something planned but not built yet."""
    I.ghost(x0, x1, y0, y1, z0, z1)


def slab(I, x0, x1, y0, y1, z0, z1, kind='white', dashed=False):
    """A thin layer, for stacks such as app over building blocks over skills."""
    top, left, right, stroke = SLAB[kind]
    I.box(x0, x1, y0, y1, z0, z1, top, left, right, stroke=stroke, sw=1.2, dash="5 4" if dashed else None)


def screen(I, x0, x1, y0, y1, z, strength=0.14):
    """A flat panel on top of a block, at height z: a screen, a module, a card."""
    I.poly([(x0, y0, z), (x1, y0, z), (x1, y1, z), (x0, y1, z)],
           fill=f"rgba(255,255,255,{strength})", stroke="rgba(255,255,255,0.7)", sw=1.2)


def contract(I, a, b):
    """A dashed violet line between two points: an interface or contract."""
    I.line(a, b, stroke="rgba(196,181,253,0.75)", sw=1.5, dash="6 5")


def sightline(I, a, b):
    """A dashed white line: oversight, telemetry, a line of sight."""
    I.line(a, b, stroke="rgba(245,247,255,0.85)", sw=1.5, dash="4 4")


def promote(I, a, b, lift=60):
    """The promotion arc from a tool to a SuperApp. Put it in I.step('arc') so it lands last."""
    I.path_q(a, b, lift, stroke=C15)


def dot(I, p, r=3.5):
    I.circ(p, r, fill="#FFFFFF")


def shadow(I, p, rx=46, ry=24):
    """A soft glow on the ground, for something important standing there."""
    I.ell(p, rx, ry, fill="rgba(245,247,255,0.16)")
