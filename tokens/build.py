import os
HERE=os.path.dirname(os.path.abspath(__file__))
import json
T={
"color":{
 "bg":{"$type":"color","dark":"#0B0D12","light":"#F7F8FB","$description":"Page background"},
 "bg-elev":{"$type":"color","dark":"rgba(255,255,255,0.02)","light":"#FFFFFF","$description":"Cards, tiles, panels"},
 "bg-input":{"$type":"color","dark":"rgba(11,13,18,0.6)","light":"#FFFFFF"},
 "text":{"$type":"color","dark":"#F2F4F8","light":"#0F1420"},
 "text-soft":{"$type":"color","dark":"#A3ACBC","light":"#4A5568","$description":"Body copy, descriptions"},
 "text-mute":{"$type":"color","dark":"#7C8799","light":"#5F6B7D","$description":"Mono labels, metadata"},
 "line":{"$type":"color","dark":"rgba(255,255,255,0.12)","light":"rgba(15,20,32,0.12)","$description":"Card borders, list dividers"},
 "line-soft":{"$type":"color","dark":"rgba(255,255,255,0.08)","light":"rgba(15,20,32,0.08)","$description":"Header and footer rules"},
 "line-input":{"$type":"color","dark":"#6B7385","light":"#7C8494","$description":"Form field borders; at least 3:1 against the page (WCAG 1.4.11)"},
 "line-strong":{"$type":"color","dark":"rgba(255,255,255,0.24)","light":"rgba(15,20,32,0.24)","$description":"Secondary button border"},
 "tier-80":{"$type":"color","dark":"#5B8CFF","light":"#5B8CFF","$description":"SuperApps, the 80%; also the primary action color"},
 "tier-80-text":{"$type":"color","dark":"#8FB0FF","light":"#2F5FE0","$description":"80% color for text and links"},
 "tier-80-deep":{"$type":"color","dark":"#3F6FE0","light":"#3F6FE0"},
 "tier-15":{"$type":"color","dark":"#C4B5FD","light":"#C4B5FD","$description":"Workbench, the 15%"},
 "tier-15-text":{"$type":"color","dark":"#C4B5FD","light":"#6D4FD8"},
 "tier-5":{"$type":"color","dark":"#F5F7FF","light":"#1F2533","$description":"The edge, the 5%"},
 "tenet":{"$type":"color","dark":"#FF6B6B","light":"#D93B3B","$description":"Stratos tenets and red lines only"},
 "tenet-text":{"$type":"color","dark":"#FF8A8A","light":"#C22F2F"},
 "on-accent":{"$type":"color","dark":"#0B0D12","light":"#FFFFFF","$description":"Text on a tier-80 button"},
 "accent-wash":{"$type":"color","dark":"rgba(91,140,255,0.14)","light":"rgba(47,95,224,0.10)","$description":"Selected nav item"},
 "accent-panel":{"$type":"color","dark":"rgba(91,140,255,0.06)","light":"rgba(47,95,224,0.05)","$description":"Subscribe panel fill"},
 "accent-panel-line":{"$type":"color","dark":"rgba(91,140,255,0.35)","light":"rgba(47,95,224,0.30)"},
 "track":{"$type":"color","dark":"rgba(255,255,255,0.06)","light":"rgba(15,20,32,0.06)","$description":"Empty part of bars"},
 "grid":{"$type":"color","dark":"rgba(255,255,255,0.03)","light":"rgba(15,20,32,0.04)","$description":"64px blueprint grid lines"},
 "glow":{"$type":"color","dark":"rgba(91,140,255,0.16)","light":"rgba(91,140,255,0.10)","$description":"Radial glow, top right"}
},
"iso":{
 "sa-top":{"$type":"color","value":"#86ABFF"},"sa-left":{"$type":"color","value":"#5B8CFF"},"sa-right":{"$type":"color","value":"#3F6FE0"},
 "wb-top":{"$type":"color","value":"#E4DCFE"},"wb-left":{"$type":"color","value":"#C4B5FD"},"wb-right":{"$type":"color","value":"#A895F0"},
 "edge-top":{"$type":"color","dark":"#FFFFFF","light":"#4A5368"},"edge-left":{"$type":"color","dark":"#EEF1F8","light":"#2A3142"},"edge-right":{"$type":"color","dark":"#C9D0DE","light":"#1B2130"},
 "tenet-top":{"$type":"color","value":"#FF9C9C"},"tenet-left":{"$type":"color","value":"#FF6B6B"},"tenet-right":{"$type":"color","value":"#D94848"},
 "foundation-fill":{"$type":"color","value":"rgba(91,140,255,0.10)"},"foundation-grid":{"$type":"color","value":"rgba(91,140,255,0.22)"}
},
"font":{
 "display":{"$type":"fontFamily","value":["Inter Tight","Arial","sans-serif"]},
 "body":{"$type":"fontFamily","value":["Inter","Arial","sans-serif"]},
 "mono":{"$type":"fontFamily","value":["JetBrains Mono","Courier New","monospace"]}
},
"size":{
 "display-xl":{"$type":"dimension","value":"64px","$description":"Home, index and project h1; line-height 1.02"},
 "display-l":{"$type":"dimension","value":"56px","$description":"Concept, post and 404 h1; line-height 1.04"},
 "display-m":{"$type":"dimension","value":"40px","$description":"Featured post title, tier stats"},
 "h2":{"$type":"dimension","value":"32px"},
 "quote":{"$type":"dimension","value":"30px"},
 "h3-l":{"$type":"dimension","value":"24px"},
 "h3":{"$type":"dimension","value":"22px"},
 "nav-brand":{"$type":"dimension","value":"20px"},
 "lede":{"$type":"dimension","value":"20px","$description":"19px on concept pages"},
 "body-l":{"$type":"dimension","value":"18px","$description":"Article body"},
 "body":{"$type":"dimension","value":"16px"},
 "small":{"$type":"dimension","value":"15px","$description":"Nav, sidebar"},
 "mono":{"$type":"dimension","value":"13px","$description":"Uppercase, letter-spacing 0.06em"}
},
"weight":{"regular":{"$type":"fontWeight","value":400},"medium":{"$type":"fontWeight","value":500},"semibold":{"$type":"fontWeight","value":600}},
"tracking":{"display":{"$type":"dimension","value":"-0.02em"},"mono":{"$type":"dimension","value":"0.06em"}},
"leading":{"display":{"$type":"number","value":1.04},"tight":{"$type":"number","value":1.1},"body":{"$type":"number","value":1.55},"article":{"$type":"number","value":1.6}},
"space":{k:{"$type":"dimension","value":f"{v}px"} for k,v in {"1":4,"2":8,"3":12,"4":16,"5":20,"6":24,"7":28,"8":32,"10":40,"12":48,"16":64,"18":72,"24":96,"30":120}.items()},
"radius":{"s":{"$type":"dimension","value":"10px","$description":"Sidebar items"},"m":{"$type":"dimension","value":"12px","$description":"Inputs"},"l":{"$type":"dimension","value":"16px","$description":"Cards, tiles"},"xl":{"$type":"dimension","value":"20px","$description":"Panels, figures"},"2xl":{"$type":"dimension","value":"24px","$description":"Featured and subscribe panels"},"pill":{"$type":"dimension","value":"999px"}},
"layout":{"max-width":{"$type":"dimension","value":"1280px"},"gutter":{"$type":"dimension","value":"48px","$description":"24px below 768px"},"grid-cell":{"$type":"dimension","value":"64px"},"sidebar":{"$type":"dimension","value":"260px"},"aside":{"$type":"dimension","value":"340px"}},
"motion":{"fast":{"$type":"duration","value":"120ms"},"base":{"$type":"duration","value":"200ms"},"ease":{"$type":"cubicBezier","value":[0.2,0,0,1]}}
}
# W3C-style tokens: modes stored under $extensions
def w3c(o):
    if isinstance(o,dict) and "$type" in o:
        r={"$type":o["$type"]}
        if "value" in o: r["$value"]=o["value"]
        else:
            r["$value"]=o["dark"]; r["$extensions"]={"mode":{"dark":o["dark"],"light":o["light"]}}
        if "$description" in o: r["$description"]=o["$description"]
        return r
    return {k:w3c(v) for k,v in o.items()}
json.dump(w3c(T),open(HERE+'/tokens.json','w'),indent=2)
def css_val(v):
    if isinstance(v,list):
        return ", ".join((f"'{x}'" if " " in x else x) for x in v) if isinstance(v[0],str) else f"cubic-bezier({','.join(map(str,v))})"
    return str(v)
dark=[];light=[];static=[]
def walk(o,pre):
    for k,v in o.items():
        n=f"{pre}-{k}"
        if "$type" in v:
            if "value" in v: static.append(f"  --eo{n}: {css_val(v['value'])};")
            else: dark.append(f"  --eo{n}: {v['dark']};"); light.append(f"  --eo{n}: {v['light']};")
        else: walk(v,n)
for g in T: walk(T[g],"-"+g)
VP_DARK='''  /* VitePress mapping */
  --vp-c-bg: var(--eo-color-bg);
  --vp-c-bg-alt: var(--eo-color-bg);
  --vp-c-bg-elv: var(--eo-color-bg-elev);
  --vp-c-bg-soft: var(--eo-color-bg-elev);
  --vp-c-text-1: var(--eo-color-text);
  --vp-c-text-2: var(--eo-color-text-soft);
  --vp-c-text-3: var(--eo-color-text-mute);
  --vp-c-divider: var(--eo-color-line-soft);
  --vp-c-border: var(--eo-color-line);
  --vp-c-gutter: var(--eo-color-line-soft);
  --vp-c-brand-1: var(--eo-color-tier-80-text);
  --vp-c-brand-2: var(--eo-color-tier-80);
  --vp-c-brand-3: var(--eo-color-tier-80);
  --vp-c-brand-soft: var(--eo-color-accent-wash);
  --vp-button-brand-bg: var(--eo-color-tier-80);
  --vp-button-brand-text: var(--eo-color-on-accent);
  --vp-button-brand-hover-bg: var(--eo-color-tier-80-text);
  --vp-button-brand-hover-text: var(--eo-color-on-accent);
  --vp-c-danger-1: var(--eo-color-tenet-text);'''
STATIC_VP='''  --vp-font-family-base: var(--eo-font-body);
  --vp-font-family-mono: var(--eo-font-mono);
  --vp-layout-max-width: var(--eo-layout-max-width);'''
css=f'''/* Engineering in the Open design tokens. Generated from tokens.json. Do not edit by hand. */
/* VitePress puts .dark on <html>. Dark is the default look; light is the alternate. */
:root {{
{chr(10).join(static)}
{STATIC_VP}
{chr(10).join(light)}
}}
.dark {{
{chr(10).join(dark)}
{VP_DARK}
}}
:root:not(.dark) {{
{VP_DARK}
}}
'''
open(HERE+'/tokens.css','w').write(css)
print(len(static),len(dark))
