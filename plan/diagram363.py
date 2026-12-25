"""Draw the D Deck bath fit from exported clearances and door axes."""
from pathlib import Path
import json
root=Path(__file__).resolve().parents[1]
nav=json.loads((root/'dist/form/routes.json').read_text())
svg=['''<svg xmlns="http://www.w3.org/2000/svg" width="1120" height="655" viewBox="0 0 1120 655" role="img" aria-labelledby="title">
<title id="title">D Deck, after end of first-class cabins around the forward casing</title>
<style>text{font:16px Arial,sans-serif;fill:#193849} .title{font-size:24px;font-weight:bold} .lab{font-size:15px;text-anchor:middle;dominant-baseline:middle} .note{font-size:14px;fill:#476270}</style>
<rect width="1120" height="655" fill="#fbf7ee"/>
<text x="35" y="44" class="title">D Deck  /  Baths forward of the Grand Staircase</text>
<text x="1085" y="42" text-anchor="end">PORT   ·   BOW ↑   ·   STARBOARD</text>''']
scale=67
def x(v):return 560+scale*v
def y(t):return 95+(t-41.44)*scale
def box(l,r,a,b,fill,stroke='#193849',w=2,rad=0):
    svg.append(f'<rect x="{x(l):.1f}" y="{y(a):.1f}" width="{(r-l)*scale:.1f}" height="{(b-a)*scale:.1f}" rx="{rad}" fill="{fill}" stroke="{stroke}" stroke-width="{w}"/>')
def label(v,t,name):
    svg.append(f'<text x="{x(v):.1f}" y="{y(t):.1f}" class="lab">{name}</text>')
def pt(v,t):return f'{x(v):.1f} {y(t):.1f}'
for k,l,r in [(-1,-6.74,-5.51),(1,5.42,6.68)]:
    box(l,r,41.44,48.69,'#cfe7e9','none')
    label((l+r)/2,46.24,'Alley')
box(-5.51,-3.04,41.44,42.845,'#e4e7df')
label(-4.275,42.14,'D-50')
box(-3.04,3.02,41.44,45.25,'#e4e7df')
label(0,42.25,'Forward funnel casing')
label(0,42.70,'Ventilation divisions estimated')
label(0,43.95,'No confirmed door')
for i,(name,a,b,l,r) in enumerate(nav['rooms363']):
    box(l,r,a,b,'#cfe7e9' if i in [1,5] else '#ffffff')
    if i in [1,5]:
        v=l if i==1 else r
        box(v-.03,v+.03,a+.025,b-.025,'#cfe7e9','none')
    elif i==0:label(0,47.37,'Ladies’ lavatory')
    elif i in [4,8]:label((l+r)/2+(.26 if i==4 else 0),(a+b)/2,'Use unknown' if i==4 else 'Stewardess')
    else:label((-1 if i<5 else 1)*3.70,(a+b)/2,'Bath')
for kind,u,s,w,d in nav['fit363']:
    box(u-w/2,u+w/2,s-d/2,s+d/2,'#c6d5e3' if kind!='Partition' else '#193849','#405967',1,0 if kind=='Partition' else 10)
    if kind=='WC':label(u,s,kind)
for gate in nav['leaves']:
    if gate.get('study')!=363:continue
    u,v,w,t=[gate[k] for k in ('ux','us','w','turn')]
    h=gate['x']-u*w/2
    s=gate['s']-v*w/2
    end=pt(h+u*w,s+v*w)
    svg.append(f'<path d="M{pt(h,s)} L{end}" stroke="#fff" stroke-width="5"/>')
    arc=w*scale
    svg.append(f'<path d="M{pt(h,s)} L{pt(h+v*t*w,s-u*t*w)} A{arc} {arc} 0 0 {int(t>0)} {end}" fill="none" stroke="#a4552b" stroke-width="1.7"/>')
svg.append('''<path d="M37 619v-10m0 5h67m0 5v-10" stroke="#193849" stroke-width="2"/>
<text x="116" y="618">1 m</text>
<text x="211" y="618" class="note">Study 363   /   Love 006   ·   Door swings fitted   ·   Blue shapes are fixture footprints   ·   Both alleys continue aft ↓</text>
</svg>''')
(root/'docs/plan-363.svg').write_text('\n'.join(svg)+'\n')
