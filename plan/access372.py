"""Classify all unsampled D markers after diagram370. Fail on an unreviewed endpoint."""
from pathlib import Path
from collections import Counter
import csv
from math import hypot
base=Path(__file__).resolve().parents[1]/'docs'/'spaces'
with (base/'d370.csv').open() as f:
    marks={r['link']:r for r in csv.DictReader(f)}
with (base/'markers35.csv').open() as f:
    raw={r['id']:r for r in csv.DictReader(f) if r['deck']=='D'}
assert marks.keys()==raw.keys()
work={k:r for k,r in marks.items() if r['sampled_within_350mm']=='no'}
assert set(work)=={k for k,r in raw.items() if r['within_0.35_m']=='no'}
rows=[]
def review(num,kind,label,decision,study,targets=()):
    key='X%03d'%num
    item=work.pop(key)
    assert item['kind']==kind
    x,s=float(item['starboard_m']),float(item['station_m'])
    alternatives=[]
    for n in targets:
        other=marks['X%03d'%n]
        assert other['sampled_within_350mm']=='yes'
        if label=='Superseded':
            assert other['door_assemblies'] and set(item['spaces'].split())&set(other['spaces'].split())
        dist=hypot(x-float(other['starboard_m']),s-float(other['station_m']))
        alternatives.append(f"X{n} ({dist:.3f} m)")
    rows.append([key,item['point'],kind,s,x,item['spaces'],label,decision,' / '.join(alternatives),study])
for i in range(121,128):
    review(i,'hatch','Cargo','Keep vertical cargo projection separate from passenger floor',321)
for i in (130,131,134,135,138,139,143,144):
    review(i,'lift','Lift','Use call position %.2f m %s of gate'%((1.13,'aft') if i>=143 else (.71,'forward')),218)
for i in (950,951,984,985):
    review(i,'shell','Shell','Closed side door. No gangway to sea',372)
for i,j,study in [(813,1630,331),(814,1642,331),(820,1701,364),(821,1708,364),(1056,1647,326),(1086,1680,361)]:
    review(i,'review','Superseded','Use current passage door',study,[j])
for i in (202,203):
    review(i,'review','Peak','C to E ladder crosses D without a landing. Route inferred',370)
review(1066,'review','Peak','D059 closed. Centre door unresolved',370)
review(1654,'review','Uptake','No D passenger floor. Maintenance access unresolved',369)
for i in (183,184):
    review(i,'proposed','Proposal','Unconfirmed emergency crossing in galley. Distinct from D037',372)
review(190,'proposed','Proposal','Galley connection unproven. Nearby steward stair for comparison only',24,[390])
review(1235,'proposed door','Bypass','Use both side returns around partition',349,[1668,1669])
assert not work,work.keys()
with (base/'d372.csv').open('w',newline='') as f:
    writer=csv.writer(f,lineterminator='\n')
    writer.writerow('id point kind station_m starboard_m spaces disposition decision comparison_horizontal_offset study'.split())
    writer.writerows(sorted(rows,key=lambda r:int(r[0][1:])))
print(len(rows),'D points reviewed',Counter(r[6] for r in rows))

# Cross-check the split of the comparative rectangle, then plot the retained fit.
import json
aux=json.loads((base.parents[1]/'dist/form/routes.json').read_text())['aux372']
d37=next(o for o in json.loads((base/'manifest.json').read_text())['spaces'] if o['id']=='D037')
start,end,left,right=d37['box']
fore,aft,l,r=d37['auxFlat372']
assert [fore,aft,l,r]==aux['flat']
def station(px):
    return start+(470-px)*(end-start)/(470-70)
assert abs(station(206)-fore)<.06
print('Registered division',round(station(206),3),'m, fitted',fore)
svg=['<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="750" viewBox="0 0 1200 750" role="img">',
     '<title>D Deck emergency dynamo reservation and afterpeak access</title>',
     '<rect width="1200" height="750" fill="#faf8f2"/>']
ink='#183c4c'
teal='#107072'
orange='#a64710'
def txt(x,y,t,sz=17,c=ink,b=400,anchor='start'):
    svg.append(f'<text x="{x:.1f}" y="{y:.1f}" font-family="Arial,sans-serif" fill="{c}" font-weight="{b}" font-size="{sz}" text-anchor="{anchor}">{t}</text>')
def rect(x,y,w,h,c,edge=ink):
    svg.append(f'<rect x="{x:.2f}" y="{y:.2f}" width="{w:.2f}" height="{h:.2f}" fill="{c}" stroke="{edge}"/>')
def line(x,y,X,Y,c=ink,w=2):
    svg.append(f'<path d="M{x:.2f} {y:.2f} L{X:.2f} {Y:.2f}" fill="none" stroke="{c}" stroke-width="{w}"/>')
txt(44,51,'D Deck   /   Machinery access',32,b=700)
txt(1156,50,'STUDY 372     •     MODEL COORDINATES',16,anchor='end')
line(44,78,1156,78)
txt(44,120,'D037   ·   Emergency generating flat',23,b=700)
txt(44,150,'Plan   /   Bow right, port above. Stations in metres.',17)
x=lambda s:140+(end-s)*50
y=lambda u:402+u*50
for st in (end,fore,start):
    line(x(st),214,x(st),589,'#aeb8b7',1)
    txt(x(st),206,f'{st:.2f}',15,anchor='middle')
rect(44,y(-3.3),96,330,'#e7e4da')
rect(x(end),y(-3.3),x(start)-x(end),330,'#e6efef')
rect(x(aft),y(l),x(fore)-x(aft),50*(r-l),'#b1ded6')
for off,station_m in aux["sets"]:
    a,b=x(station_m),y(off)
    rect(a-25,b-58.5,50,117,teal)
    for u,bore in zip((.18,.75),aux['bores']):
        svg.append(f'<circle cx="{a}" cy="{b+u*50}" r="{(bore/2+.069)*50}" fill="#edf3ee" stroke="{ink}"/>')
    rect(a-24,b-50,48,27,'#40636a')
line(x(fore),y(-3.1),x(fore),y(-.5),ink,5)
line(x(fore),y(.5),x(fore),y(3.1),ink,5)
line(x(end),y(-3.3),x(end),y(3.3),ink,5)
txt(92,395,'Second',16,anchor='middle')
txt(92,416,'pantry',16,anchor='middle')
txt(419,292,'Turbine casing',20,b=700,anchor='middle')
txt(419,318,'No walking floor',16,anchor='middle')
rect(x(143.7),y(-.3),30,30,'#e4ae82',orange)
txt(350,398,'Ladder trial blocked',17,orange,700)
txt(350,420,'at the F Deck cap',17,orange)
txt(419,510,'Forward spiral entrance',17,anchor='middle')
txt(419,533,'serves the restaurant',17,anchor='middle')
txt(44,626,'2 × 30 kW   /   Steam-driven emergency sets',20,teal,700)
txt(44,656,'The two machines are documented. Their offsets, cases,')
txt(44,679,'room width and access gap are provisional.')
line(618,110,618,702,'#bac6c6',1)
txt(654,120,'D059   ·   Centre enclosure',23,b=700)
txt(654,150,'Section   /   Vertical spacing at the fitted ladder.',17)
for yy,name in [(236,'C'),(410,'D'),(575,'E')]:
    txt(660,yy+6,name,20,b=700)
    line(701,yy,865,yy)
    if name=='E':line(865,yy,944,yy)
    line(944,yy,1155,yy)
for tx in (880,930):line(tx,216,tx,574,teal,5)
for hy in range(232,574,17):line(880,hy,930,hy,teal,3)
txt(718,221,'Steering gear')
txt(718,394,'Cabins')
txt(718,561,'Store')
txt(960,278,'C to E ladder',17,teal,700)
txt(960,302,'Position inferred')
txt(960,388,'No verified stop',17,orange,700)
txt(960,437,'Centre remains')
txt(960,460,'closed on D')
txt(654,626,'25 clear rays   /   Existing ladder path',20,teal,700)
txt(654,656,'The court profile puts the store below D. The drawing')
txt(654,679,'leaves the centre enclosure above it unidentified.')
svg.append('</svg>')
(base.parent/'plan-372.svg').write_text('\n'.join(svg)+'\n')
