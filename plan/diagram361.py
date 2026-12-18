"""Draw the forward row at the exported scale, looking towards the bow."""
import json
from pathlib import Path

root=Path(__file__).resolve().parents[1]
nav=json.loads((root/'dist/form/routes.json').read_text())
svg=['''<svg xmlns="http://www.w3.org/2000/svg" width="1320" height="436" viewBox="0 0 1320 436" role="img" aria-labelledby="title">
<title id="title">D Deck forward crossway, eight fitted cabins, bow up</title>
<style>text{font:16px Arial,sans-serif;fill:#193849} .title{font-size:27px;font-weight:bold} .symbol{font-size:13px;text-anchor:middle;dominant-baseline:middle}</style>
<rect width="1320" height="436" fill="#fbf7ee"/>
<text x="52" y="43" class="title">D Deck  /  Forward crossway</text>
<text x="1268" y="42" text-anchor="end">PORT   ·   BOW ↑   ·   STARBOARD</text>
<rect x="52" y="208" width="1216" height="52" fill="#d6e9e9"/>''']
keys={'Wardrobe':'W','Washstand':'WB','Drawers':'D','Berths 1 and 2':'1+2','Berth 1':'1','Berth 3':'3'}
def x(u):return 660+u*50
def y(t):return 210+(t-19.4)*50
def rect(u,t,w,h,color,edge='none',stroke=1):
    svg.append(f'<rect x="{x(u):.1f}" y="{y(t):.1f}" width="{w*50:.1f}" height="{h*50:.1f}" fill="{color}" stroke="{edge}" stroke-width="{stroke}"/>')
def label(u,t,text):
    svg.append(f'<text x="{x(u):.1f}" y="{y(t):.1f}" class="symbol">{text}</text>')
for name,_,a,b,l,r,s,u,w,outer,k in nav['rooms361']:
    rect(l,a,r-l,b-a,'#fff','#193849',3)
    rect(u-w/2,b-.04,w,.08,'#fff')
    label(u,s+.42,name)
    svg.append(f'<path d="M{x(u-k*w/2):.1f} 210v-35 A35 35 0 0 {int(k>0)} {x(u+k*w/2):.1f} 210" fill="none" stroke="#b36732" stroke-width="1.5"/>')
    if outer:rect(k*12.16-.055,17.74,.11,.62,'#078793')
    for owner,kind,X,S,W,D,_ in nav['fit361']:
        if owner!=name:continue
        rect(X-W/2,S-D/2,W,D,'#c4d7e2' if kind.startswith('Berth') else '#eed6ac','#415665')
        label(X,S,keys[kind])
svg.append('''<path d="M52 302v-10m0 5h50m0 5v-10" stroke="#193849" stroke-width="2"/>
<text x="119" y="302">1 m</text>
<text x="237" y="302">1, 3   Lower berths     ·     1+2   Lower with folded upper     ·     Teal marks   Existing hull openings</text>
<text x="52" y="344">W   Wardrobe     ·     WB   Washstand     ·     D   Chest of drawers     ·     Arcs show estimated inward swings</text>
<text x="52" y="397">Study 361   /   White Star, Love Collection L2021.003.002   ·   Fitted dimensions, outer rooms narrowed to clear the hull</text>
</svg>''')
(root/'docs/plan-361.svg').write_text('\n'.join(svg)+'\n')
