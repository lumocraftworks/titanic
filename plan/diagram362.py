"""Plans at one scale. Stations increase down the page."""
import json
from pathlib import Path

root=Path(__file__).resolve().parents[1]
nav=json.loads((root/'dist/form/routes.json').read_text())
start,end,face,port=nav['shelter362']
scale=38
def x(u):return 530+scale*u
def y(s):return 95+scale*(s-13.36)
svg=['''<svg xmlns="http://www.w3.org/2000/svg" width="1060" height="490" viewBox="0 0 1060 490" role="img" aria-labelledby="title">
<title id="title">Covered promenade and forward cabin boundary, bow up</title>
<style>text{font:16px Arial,sans-serif;fill:#193849} .head{font-size:25px;font-weight:bold} .lab{text-anchor:middle}</style>
<rect width="1060" height="490" fill="#fbf7ee"/>
<text x="44" y="42" class="head">D Deck  /  Aft end of the covered promenade</text>
<text x="1016" y="41" text-anchor="end">PORT   ·   BOW ↑   ·   STARBOARD</text>''']
def rect(l,r,a,b,fill,stroke='none'):
    svg.append(f'<rect x="{x(l):.2f}" y="{y(a):.2f}" width="{scale*(r-l):.2f}" height="{scale*(b-a):.2f}" fill="{fill}" stroke="{stroke}" stroke-width="2"/>')
def label(u,s,text):
    svg.append(f'<text x="{x(u):.1f}" y="{y(s):.1f}" class="lab">{text}</text>')
rect(-face,face,13.1,start,'#e5eff2')
rect(-face,face,start,end,'#bbded9')
label(0,14.2,'Third-class promenade')
label(0,15.40,'15.24 m   ·   former limit')
label(0,16.05,'1.44 m added')
for k in (-1,1):
    a=k*face
    b=k*12.844
    svg.append(f'<path d="M{x(a):.1f} {y(13.1):.1f}V{y(end):.1f}" stroke="#193849" stroke-width="3"/>')
    svg.append(f'<path d="M{x(a):.1f} {y(port):.1f}H{x(b):.1f}" stroke="#097575" stroke-width="7"/><circle cx="{x(b):.1f}" cy="{y(port):.1f}" r="7" fill="#097575"/>')
    label(k*9.45,14.88,'15.30 m')
rect(-12.16,12.16,end-.04,end+.04,'#193849')
for name,_,a,b,l,r,t,u,w,*_ in nav['rooms361']:
    rect(l,r,a,b,'#fff','#193849')
    rect(u-w/2,u+w/2,b-.04,b+.04,'white')
    label((l+r)/2,18.19,name)
label(0,20.23,'Forward first-class crossway')
svg.append('''<path d="M45 398v-10m0 5h190m0 5v-10" stroke="#193849" stroke-width="2"/>
<text x="247" y="399">5 m</text>
<text x="355" y="399">16.68 m   ·   fitted transverse partition   /   no opening modelled</text>
<text x="45" y="456">Study 362   /   Teal lines mark the two light axes. The assignment to the promenade is provisional.</text>
</svg>''')
(root/'docs/plan-362.svg').write_text('\n'.join(svg)+'\n')
