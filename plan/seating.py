"""Write the comparative table count and the as-modeled seating plan."""
import csv,json,sys
from pathlib import Path
from math import degrees
root=Path(__file__).resolve().parents[1]
sys.path.insert(0,str(root/'exterior'))
from dining25 import schedule,dividers
p=json.loads((root/'exterior/controls.json').read_text())['passenger']
rows=list(schedule(p))
assert len(rows)==113 and sum(len(t.chairs) for t in rows)==532
with (root/'docs/spaces/seating25.csv').open('w') as f:
    out=csv.writer(f,lineterminator='\n')
    out.writerow(['model_id','row','fig76_u_px','x_m','station_m','shape','width_m','length_m','places'])
    for t in rows:out.writerow([t.key,t.row,t.u,t.x,round(t.s,4),t.kind,t.w,t.length,len(t.chairs)])
svg=['<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1220 1010"><title>First-class dining saloon · comparative 1911 seating</title><rect width="100%" height="100%" fill="#fbf8f1"/><g font-family="system-ui" fill="#143b4d"><text font-size="28" font-weight="bold" x="44" y="45">D Deck    /    First-class dining saloon</text><text font-size="18" x="44" y="81">113 tables   ·   532 places   ·   1911 comparative fit   ·   Forward →   ·   Port above</text>']
X=lambda s:round(610-(s-90.3672)*32,2)
Y=lambda x:round(536+x*32,2)
def box(x,s,w,l,color):
    svg.append(f'<rect x="{X(s+l/2)}" y="{Y(x-w/2)}" width="{l*32}" height="{w*32}" fill="{color}"/>')
a,b,w=p['dining']
box(0,(a+b)/2,w*2,b-a,'#e9e5d9')
for u,v in [(a,p['uptake'][1]),(p['aftUptake'],b)]:
    box(0,(u+v)/2,6.10,v-u,'#b8c4c3')
    svg.append(f'<text x="{X((u+v)/2)}" y="543" text-anchor="middle" font-size="17">Uptake {2 if u==a else 3}</text>')
for sign in [-1,1]:
    box(5*sign,(a+b)/2,1.34,b-a,'#cae3de')
    for s in dividers(p):
        box(11.37*sign,s,3.84,.13,'#244956')
        box(9.4*sign,s,.12,5.24,'#244956')
for t in rows:
    svg.append(f'<g><title>{t.key} · {len(t.chairs)} places</title>')
    for x,y,a in t.chairs:
        svg.append(f'<rect x="-6.9" y="-6.7" width="13.8" height="13.4" rx="2" fill="#365d68" transform="translate({X(t.s+y)} {Y(t.x+x)}) rotate({-degrees(a):.2f})"/>')
    if t.kind=='rectangle':box(t.x,t.s,t.w,t.length,'#fffdf7')
    else:svg.append(f'<ellipse cx="{X(t.s)}" cy="{Y(t.x)}" rx="{t.length*16}" ry="{t.w*16}" fill="#fffdf7"/>')
    svg.append(f'<text x="{X(t.s)}" y="{Y(t.x)+4}" text-anchor="middle" font-size="12" font-weight="600">{len(t.chairs)}</text></g>')
svg.append('<text x="50" y="993" font-size="16">Numbers give seats per table. Green bands mark the two tested approaches. Dimensions and individual placements are inferred.</text></g></svg>')
(root/'docs/plan-25.svg').write_text('\n'.join(svg)+'\n')
