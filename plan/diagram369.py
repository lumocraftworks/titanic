"""Draw the forward starboard recess and uptake from the exported controls."""
from pathlib import Path
import json

root=Path(__file__).resolve().parents[1]
nav=json.loads((root/'dist/form/routes.json').read_text())
scale=43
def X(s):return 80+(46-s)*scale
def Y(x):return 385+x*scale
ink='#19394c'
rust='#b85727'
paper='#fcfaf4'
route='#c9e6e2'
out=[f'<svg xmlns="http://www.w3.org/2000/svg" width="1160" height="895" viewBox="0 0 1160 895" role="img"><title>Starboard opening ahead of D-43 and sealed boiler uptake</title><rect width="1160" height="895" fill="{paper}"/>']
def box(a,b,l,r,fill,edge=ink):
    out.append(f'<rect x="{X(b):.1f}" y="{Y(l):.1f}" width="{scale*(b-a):.1f}" height="{scale*(r-l):.1f}" fill="{fill}" stroke="{edge}" stroke-width="2"/>')
def label(x,y,t,size=16,align='middle',color=ink):
    out.append(f'<text x="{x:.1f}" y="{y:.1f}" font-family="Arial, sans-serif" text-anchor="{align}" fill="{color}" font-size="{size}">{t}</text>')
def line(s,x,v,u,color=ink,width=2):
    out.append(f'<path d="M{X(s):.1f} {Y(x):.1f} L{X(v):.1f} {Y(u):.1f}" stroke="{color}" stroke-width="{width}"/>')

label(44,44,'D Deck   /   The starboard return beside D-43',27,'start')
label(1116,43,'PORT ABOVE     ·     BOW →',16,'end')
for a,b,l,r in [(23.83,45.25,-6.74,-5.51),(23.83,45.25,5.42,6.68),(25.88,26.88,-5.51,5.42)]:
    box(a,b,l,r,route,'none')
for x,t in [(-6.125,'Port alley'),(6.05,'Starboard alley')]:
    label(X(36.7),Y(x)+6,t)
for title,a,b,l,r,wall,s in nav['rooms326']:
    box(a,b,l,r,'#e7ecef')
    label(X((a+b)/2),Y((l+r)/2)+6,title)
    line(s-.35,wall,s+.35,wall,route,5)
u,v,g,w=nav['trunks363']
low,high,axis,datum,rx,rs,webs=nav['uptake369']
cuts=[-3.04,*webs,3.02]
for a,b in [(u,v),(g,w)]:
    for l,r in zip(cuts,cuts[1:]):box(a,b,l,r,'#ddd7c8')
    for x in [-.91,.91]:label(X((a+b)/2),Y(x)+5,'Trunk',14)
box(v,g,cuts[0],cuts[-1],'#f2e7cd')
out.append(f'<ellipse cx="{X(axis+(low-datum)/6):.1f}" cy="{Y(0):.1f}" rx="{rs*scale:.1f}" ry="{rx*scale:.1f}" fill="none" stroke="{rust}" stroke-width="2" stroke-dasharray="7 5"/>')
for h,t in [(-25,'D011'),(5,'Boiler uptake casing'),(35,'No walkable floor')]:
    label(X(36.65),Y(0)+h,t)
box(26.88,30.41,-3.04,3.02,'#e7ecef')
label(X(28.65),Y(0)-6,'Gentlemen’s')
label(X(28.65),Y(0)+16,'lavatory')
line(26.88,-1.485,26.88,-.695,route,5)
for l,r in zip([-5.51,-3.04,-1.01,1.055],[-3.04,-1.01,1.055,3.02]):
    box(23.83,25.88,l,r,'#e7ecef')
    label(X(24.85),Y((l+r)/2)+6,'Bath')
for gate in nav['leaves']:
    if gate.get('study')==316 and gate['s']<26:line(25.88,gate['x']-.395,25.88,gate['x']+.395,route,5)
_,a,b,l,r=nav['rooms369'][0]
gate=next(d for d in nav['leaves'] if d.get('study')==369)
box(a,b,l,r,'#f6d6b7')
label(X((a+b)/2),Y(4.1),'D104')
label(X((a+b)/2),Y(4.1)+21,'Use ?',14)
s=gate['s']
line(s-.35,r,s+.35,r,rust,6)
line(s-.35,r,s-.35,r-.7,rust,3)
box(23.067,25.88,4.22,5.42,'#e7ecef')
for n in range(1,11):
    t=25.88-.25*n
    line(t,4.22,t,5.42,ink,1)
label(X(24.43),Y(3.78),'Racquets ↓',14)
for t in (u,v,g,w):
    line(t,-6.9,t,-7.1)
    label(X(t),Y(-7.17),f'{t:.2f}',14)
line(s,6.8,s,7.2,rust)
label(X(s),Y(7.63),'27.40 m',15,'middle',rust)
label(48,748,'Orange mark   /   working door to starboard. The cross passage stays closed to D104.',17,'start')
label(48,780,'Dashed ellipse   /   provisional uptake profile inside the casing. The four cells at either end follow the comparison drawing.',16,'start')
label(48,812,'Stations increase aft from the forecastle break. The plan omits furniture and adjacent rooms.',16,'start')
line(41,11,46,11,ink,4)
label(X(43.5),Y(11)-10,'5 m')
(root/'docs/plan-369.svg').write_text('\n'.join(out+['</svg>','']))
