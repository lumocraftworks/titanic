"""Draw the after pairs from the same metre coordinates used by the walking tests."""
import json
from pathlib import Path
root=Path(__file__).resolve().parents[1]
nav=json.loads((root/'dist/form/routes.json').read_text())
ink='#183e4d'
paper='#faf8f1'
items=['<svg xmlns="http://www.w3.org/2000/svg" width="1040" height="1030" viewBox="0 0 1040 1030"><title>Third-class pairs, D Deck</title>',
       f'<rect width="1040" height="1030" fill="{paper}"/>']
def text(x,y,label,n=16,pos='start'):
    items.append(f'<text x="{x}" y="{y}" font-family="Arial,sans-serif" font-size="{n}" fill="{ink}" text-anchor="{pos}">{label}</text>')
def X(s):return round(545-(s-214)*90,2)
def Y(x):return round(532+x*90,2)
def box(a,b,l,r,c):
    items.append(f'<rect x="{X(b)}" y="{Y(l)}" width="{90*(b-a):.2f}" height="{90*(r-l):.2f}" fill="{c}"/>')
text(42,47,'D Deck   /   Third-class inner pairs',30)
text(1000,43,'STUDY 374     ·     BOW RIGHT',15,'end')
text(42,82,'Estimated arrangement at full model scale. Port above. Starboard occupancy follows port provisionally.')
for n,a,b,l,r in nav['rooms374']:box(a,b,l,r,'#d6ece5')
for k,a,b,l,r,*_ in nav['obstacles']:
    if k=='V' and a<215.8 and b>212.02 and min(r-l,b-a)<.125 and max(abs(l),abs(r))<4.5:
        box(max(211.45,a),min(216.34,b),l,r,ink)
for n,kind,x,s,w,d in nav['fit374']:
    box(s-d/2,s+d/2,x-w/2,x+w/2,'#6999ac' if kind=='Berth' else '#c38b47')
for leaf in nav['leaves']:
    if leaf.get('study')==374:
        x,s=leaf['x'],leaf['s']
        box(s-.042,s+.042,x-.35,x+.35,'#c24529')
for route in nav['routes374']:
    points=' '.join(f'{X(s)},{Y(x)}' for x,s,k in route)
    items.append(f'<polyline fill="none" stroke="#127368" stroke-width="4" points="{points}"/>')
for k,name in [(-1,'Port'),(1,'Starboard')]:
    text(42,Y(k*3.2),name+' aft',18)
    text(991,Y(k*3.2),name+' forward',18,'end')
    text(545,Y(k*1.2)+5,'Side passage',16,'middle')
text(550,538,'Ladder screen',15,'middle')
text(55,474,'To stern cabins',16)
text(990,474,'To after stair',16,'end')
box(217.7,218.7,4.8,4.845,ink)
text(140,973,'1 m',15,'middle')
text(265,973,'Blue   /   two-tier berth     •     Ochre   /   washstand     •     Red   /   hinged door')
text(520,1008,'Green routes show tested approaches. The two central passageways remain separate.',15,'middle')
(root/'docs/plan-374.svg').write_text('\n'.join(items+['</svg>','']))
