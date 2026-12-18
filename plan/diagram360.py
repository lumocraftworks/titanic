"""Draw the tested P4 and S4 rooms from the exported navigation rectangles."""
import json
from pathlib import Path
root=Path(__file__).resolve().parents[1]
nav=json.loads((root/'dist/form/routes.json').read_text())
out=['''<svg xmlns="http://www.w3.org/2000/svg" width="1100" height="610" viewBox="0 0 1100 610" role="img" aria-labelledby="title desc">
<title id="title">D Deck · Four three-berth cabins</title>
<desc id="desc">Two details of the forward crossway, with berth numbers and opening arcs. The central rooms are omitted.</desc>
<style>text{font-family:Arial,sans-serif;fill:#193849} .title{font-size:28px;font-weight:bold} .key{font-size:16px} .label{font-size:14px;text-anchor:middle;dominant-baseline:middle}</style>
<rect width="1100" height="610" fill="#fbf7ee"/>
<text x="40" y="46" class="title">D Deck  /  Forward crossway</text>
<text x="1060" y="45" class="key" text-anchor="end">BOW ↑   ·   central section omitted</text>''']
scale=83
keys={'Wardrobe':'W','Washstand':'WB','Drawers':'D','Dressing table':'DT','Berths 1 and 2':'1 + 2','Berth 3':'3','Return':''}
def y(t):return 104+(t-19.44)*scale
def rect(x,t,w,h,color,edge='none',stroke=1):
    out.append(f'<rect x="{x:.1f}" y="{t:.1f}" width="{w:.1f}" height="{h:.1f}" fill="{color}" stroke="{edge}" stroke-width="{stroke}"/>')
def label(x,t,text):
    out.append(f'<text x="{x:.1f}" y="{t:.1f}" class="label">{text}</text>')
for k,x0,key in [(-1,40,'P4  /  PORT'),(1,585,'S4  /  STARBOARD')]:
    def x(u):return x0+(u+(12.35 if k<0 else -6.68))*scale
    length=(12.35-(6.74 if k<0 else 6.68))*scale
    rect(x0,104,length,y(20.365)-104,'#d6e9e9')
    label(x0+length/2,81,key)
    for name,_,a,b,l,r,s,u,w,outer,hand in nav['rooms360']:
        if k!=hand:continue
        rect(x(l),y(a),(r-l)*scale,(b-a)*scale,'#ffffff','#1d4357',4)
        label(x(u),y(s)-33,name)
        hinge=x(u-k*w/2)
        span=w*scale
        rect(x(u-w/2),y(a)-3,span,7,'#fff')
        out.append(f'<path d="M{hinge:.1f} {y(a):.1f}v{span:.1f} A {span:.1f} {span:.1f} 0 0 {int(k<0)} {x(u+k*w/2):.1f} {y(a):.1f}" fill="none" stroke="#b36732" stroke-width="2"/>')
        if outer:
            for p in (21.7,23.55):rect(x(k*12.35)-4,y(p)-16,8,32,'#078793')
        for owner,kind,X,S,W,D,_ in nav['fit360']:
            if owner!=name:continue
            fill='#c4d7e2' if kind.startswith('Berth') else '#eed6ac' if kind!='Return' else '#193849'
            rect(x(X-W/2),y(S-D/2),W*scale,D*scale,fill,'#415665')
            label(x(X),y(S),keys[kind])
out.append('''<path d="M40 524v-10m0 5h83m0 5v-10" fill="none" stroke="#193849" stroke-width="2"/>
<text x="140" y="525" class="key">1 m</text>
<text x="225" y="525" class="key">1 + 2   Lower and folded upper     ·     3   Lower berth     ·     Teal marks   Portholes</text>
<text x="40" y="558" class="key">W   Wardrobe     ·     WB   Washstand     ·     DT   Dressing table     ·     D   Drawers</text>
<text x="40" y="589" class="key">Study 360   /   White Star print, Love Collection L2021.003.002   ·   Dimensions and swings fitted to the model</text>
</svg>''')
(root/'docs/plan-360.svg').write_text('\n'.join(out)+'\n')
