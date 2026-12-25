"""Measured plan and alternative hatch projection for the D Deck forward pair."""
import json
from pathlib import Path

root=Path(__file__).resolve().parents[1]
nav=json.loads((root/'dist/form/routes.json').read_text())
scale=44
ink='#17394a'
teal='#bfdfda'
metal='#587d8d'
copper='#b25526'
hatch='#f2ddbd'
paper='#fcfaf4'
out=[f'''<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="784" viewBox="0 0 1200 784" role="img">
<title>Study 367 · D Deck forward second-class cabins and the No. 4 hatch conflict</title>
<rect width="1200" height="784" fill="{paper}"/>
<style>text{{font-family:Arial,sans-serif;fill:{ink}}}</style>''']
def label(x,y,t,size=16,align='start',bold=False):
    weight='bold' if bold else 'normal'
    out.append(f'<text x="{x:.1f}" y="{y:.1f}" font-size="{size}" text-anchor="{align}" font-weight="{weight}">{t}</text>')
def box(l,r,a,b,c,edge='none'):
    out.append(f'<rect x="{l:.1f}" y="{a:.1f}" width="{r-l:.1f}" height="{b-a:.1f}" fill="{c}" stroke="{edge}"/>')
def line(l,a,r,b,c=ink,w=2,dash='none'):
    out.append(f'<path d="M{l:.1f} {a:.1f} L{r:.1f} {b:.1f}" stroke="{c}" stroke-width="{w}" stroke-dasharray="{dash}"/>')
def x(u):return 600+u*scale
def y(s):return 108+(s-176.03)*scale
label(40,44,'D Deck   /   Four proposed cabins beside No. 4',25,bold=True)
label(1160,44,'PORT       ·       BOW ↑       ·       STARBOARD',16,'end')
label(40,88,'176.03 m     /     Existing saloon wall',15)
for k in (-1,1):
    def span(l,r):return sorted((x(l*k),x(r*k)))
    box(*span(2.95,4.25),y(176.03),y(180.29),teal)
    box(*span(4.25,12.75),y(179.395),y(180.205),teal)
    box(*span(6.12,8.8632),y(176.03),y(177.8812),hatch,ink)
    label(x(k*7.49),y(177.06),'No. 4',17,'middle',True)
    label(x(k*8.5),y(179.94),'Side passage 1',15,'middle')
    line(x(k*12.75),y(177.72),x(k*12.75),y(178.18),metal,6)
    line(x(k*3),y(176.03),x(k*12.75),y(176.03))
label(600,y(177.37),'AFTER LOBBY',16,'middle')
label(600,y(178.10),'To second-class stair ↓',15,'middle')
for name,a,b,l,r in nav['rooms367']:
    box(x(l),x(r),y(a),y(b),'#e5ebed')
for name,kind,u,s,w,d in nav['fit367']:
    color={'Wardrobe':'#d2bba2','Basin':'#82bdb4'}.get(kind,metal)
    box(x(u-w/2),x(u+w/2),y(s-d/2),y(s+d/2),color,ink)
for k in (-1,1):
    label(x(k*5.18),y(177.70),'1A',17,'middle',True)
    label(x(k*10.8),y(178.15),'1B',17,'middle',True)
for d in nav['leaves']:
    if d.get('study')!=367:continue
    u,s,w=d['x'],d['s'],d['w']
    line(x(u-w/2),y(s),x(u+w/2),y(s),copper,5)
for i,(c,t) in enumerate([(metal,'Paired berths'),('#d2bba2','Wardrobe'),('#82bdb4','Washstand'),(copper,'Door axis')]):
    u=44+190*i
    box(u,u+21,333,346,c)
    label(u+31,345,t)
line(1072,339,1160,339,ink,4)
label(1055,345,'2 m',16,'end')
label(40,389,'The port print suggests two berths in 1A and four in 1B. The opposite fit is inferred. Labels are local to this study.')
line(40,417,1160,417,metal,1)
label(40,459,'Why the inboard return is provisional',21,bold=True)
# Same scale for the two outlines. Local station values come from study 321.
X=lambda u:88+(u-4.25)*56
Y=lambda s:480+(s-174.60)*56
box(X(4.3),X(6.04),Y(176.09),Y(179.295),'#e5ebed')
box(X(6.04),X(8.8632),Y(177.9612),Y(179.295),'#e5ebed')
box(X(6.12),X(8.8632),Y(175.90),Y(177.8812),hatch,ink)
line(X(4.25),Y(176.03),X(10.5),Y(176.03))
label(X(4.25),Y(176.03)-10,'Saloon end',15)
label(X(6.90),Y(177.21),'Current',15,'middle')
label(X(5.55),Y(178.75),'Proposed 1A',15,'middle')
a,b=174.7528,177.496
l,r=7.6594,9.6406
for L,A,R,B in [(l,a,r,a),(l,b,r,b),(l,a,l,b),(r,a,r,b)]:
    line(X(L),Y(A),X(R),Y(B),copper,3,'7 5')
label(550,517,'No. 4    /    Starboard comparison',18,bold=True)
for i,t in enumerate(['The sand rectangle projects the current B Deck mouth.','The dashed outline tests the exchanged dimensions and','offsets from study 321. It reaches 1.28 m into the saloon.','Both layouts conflict with other decks.','', 'The current trunk leaves 1.334 m to the passage wall.','The transverse berth stack leaves 0.654 m alongside it.','The inboard washstand and wardrobe fill a trial return.']):
    label(550,555+26*i,t,16)
line(X(9),757,X(10),757,ink,4)
label(X(8.80),762,'1 m',15,'end')
out.append('</svg>')
(root/'docs/plan-367.svg').write_text('\n'.join(out)+'\n')
