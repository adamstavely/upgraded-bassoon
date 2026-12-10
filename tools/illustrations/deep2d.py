import os
OUT=os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','..','docs','public','illustrations')+'/'
# 2D deep vs shallow module diagram (Ousterhout rectangles), dark + light
def svg(theme):
    d=theme=='dark'
    txt='#F2F4F8' if d else '#0F1420'; mute='#7C8799' if d else '#5F6B7D'
    fillA='rgba(91,140,255,0.18)' if d else 'rgba(47,95,224,0.12)'; strokeA='#5B8CFF'
    fillB='rgba(255,255,255,0.05)' if d else 'rgba(15,20,32,0.04)'; strokeB='rgba(255,255,255,0.4)' if d else 'rgba(15,20,32,0.4)'
    iface='#C4B5FD' if d else '#6D4FD8'
    return f'''<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 300" width="640" height="300" role="img" aria-labelledby="t"><title id="t">A deep module has a narrow interface over a large implementation; a shallow module has a wide interface over a small one</title>
<rect x="60" y="40" width="160" height="200" rx="6" fill="{fillA}" stroke="{strokeA}" stroke-width="1.5"/>
<rect x="60" y="34" width="160" height="10" rx="3" fill="{iface}"/>
<text x="140" y="272" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="13" letter-spacing="1" fill="{txt}">DEEP MODULE</text>
<rect x="320" y="40" width="280" height="56" rx="6" fill="{fillB}" stroke="{strokeB}" stroke-width="1.5"/>
<rect x="320" y="34" width="280" height="10" rx="3" fill="{iface}"/>
<text x="460" y="128" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="13" letter-spacing="1" fill="{txt}">SHALLOW MODULE</text>
<text x="140" y="22" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="11" letter-spacing="1" fill="{mute}">SMALL INTERFACE</text>
<text x="460" y="22" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="11" letter-spacing="1" fill="{mute}">LARGE INTERFACE</text>
<text x="140" y="146" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="11" letter-spacing="1" fill="{mute}">LOTS OF FUNCTIONALITY</text>
<text x="460" y="74" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="11" letter-spacing="1" fill="{mute}">LITTLE FUNCTIONALITY</text>
</svg>
'''
for t in ('dark','light'):
    open(OUT+f'{t}/deep-vs-shallow.svg','w').write(svg(t))
import json
p=OUT+'manifest.json'; m=json.load(open(p))
if not any(x['name']=='deep-vs-shallow' for x in m):
    m.append({"name":"deep-vs-shallow","width":640,"height":300,"alt":"A deep module has a narrow interface over a large implementation; a shallow module has a wide interface over a small one","dark":"/illustrations/dark/deep-vs-shallow.svg","light":"/illustrations/light/deep-vs-shallow.svg"})
json.dump(m,open(p,'w'),indent=2,ensure_ascii=False)
