"""D Deck coverage and stern detail. Run after access35 and the door audit."""
from pathlib import Path
from collections import Counter,defaultdict
import json,csv
root=Path(__file__).resolve().parents[1]
folder=root/'docs/spaces'
data=json.loads((folder/'manifest.json').read_text())
nav=json.loads((root/'dist/form/routes.json').read_text())
def rows(name):
    with (folder/(name+'.csv')).open() as f:return list(csv.DictReader(f))
spaces={r['id']:r for r in data['spaces'] if r['deck']=='D'}
access={r['id']:r['status'] for r in rows('access35') if r['deck']=='D'}
markers={(r['id'],int(r['point'])):r for r in rows('markers35') if r['deck']=='D'}
doors=defaultdict(list)
for d in rows('doors32'):
    if d['link']:doors[d['link']].append(d['assembly'])
assert spaces.keys()==access.keys()
links=[]
for link in data['links']:
    for i,(deck,s,x,*_) in enumerate(link['points'],1):
        if deck!='D':continue
        key=link['id']
        row=markers.pop((key,i))
        assert float(row['station_m'])==s and float(row['starboard_m'])==x
        links.append([key,i,link['kind'],link['name'],s,x,' '.join(link['spaces']),' '.join(doors[key]),row['within_0.35_m'],link['grade']])
assert not markers
with (folder/'d370.csv').open('w',newline='') as f:
    w=csv.writer(f,lineterminator='\n')
    w.writerow('link point kind name station_m starboard_m spaces door_assemblies sampled_within_350mm evidence'.split())
    w.writerows(links)
print(Counter(access.values()),len(links),'points',Counter(r[2] for r in links if r[8]=='no'))
print('Door marks',sum(r[2]=='door' for r in links),'no moving assembly', [r[0] for r in links if r[2]=='door' and not r[7]])
ink='#17394a'
paper='#faf8f2'
closed='#c2c9ca'
green='#c6e3df'
orange='#b3521d'
sand='#f1d2a6'
out=['<svg xmlns="http://www.w3.org/2000/svg" width="1400" height="960" viewBox="0 0 1400 960" role="img"><title>D Deck access survey and the stern return</title>',
     f'<rect width="1400" height="960" fill="{paper}"/>']
def txt(a,b,text,size=17,pos='start',bold=False):
    out.append(f'<text x="{a:.1f}" y="{b:.1f}" text-anchor="{pos}" fill="{ink}" font-family="Arial,sans-serif" font-weight="{700 if bold else 400}" font-size="{size}">{text}</text>')
def rect(x,y,w,h,fill,stroke=ink,pen=.75):
    out.append(f'<rect x="{x:.2f}" y="{y:.2f}" width="{w:.2f}" height="{h:.2f}" fill="{fill}" stroke="{stroke}" stroke-width="{pen}"/>')
def dot(x,y,r,colour):
    out.append(f'<circle cx="{x:.2f}" cy="{y:.2f}" r="{r}" fill="{colour}"/>')
txt(52,48,'D Deck   /   Access survey',30,bold=True)
txt(1348,46,'BOW RIGHT     ·     PORT ABOVE     ·     STUDY 370',16,'end')
txt(52,84,'Model metres aft of the forecastle break. The atlas shows reserved footprints. Small spaces overlay larger groups.')
x=lambda s:1180-5.00*s
y=lambda u:210+5.00*u
for t in range(-20,221,20):
    txt(x(t),120,t,14,'middle')
    rect(x(t),126,.6,168,'#c3d1cd','none')
def size(room):
    a,b,l,r=room['box']
    return (b-a)*(r-l)
for room in sorted(spaces.values(),key=size,reverse=True):
    status=access[room['id']]
    fill=closed if status=='Void' else green if status=='Main route group' else sand
    for key in ['box','returnBox','aftBox']:
        if key in room:
            a,b,l,r=room[key]
            rect(x(b),y(l),5.00*(b-a),5.00*(r-l),fill,ink,.56)
for row in links:
    if row[8]=='no':dot(x(row[4]),y(row[5]),3.2,orange)
for i,(colour,label) in enumerate([(green,'Main route sampled'),(closed,'Hatch or casing'),(sand,'Access under review'),(orange,'No route sample within 35 cm of point')]):
    u=62+285*i
    rect(u,315,15,15,colour,'none')
    txt(u+24,328,label)
rect(52,353,1296,1,closed,'none')
txt(52,397,'Aft of the third-class stair',23,bold=True)
txt(52,426,'Two routes lead forward to the stair. Doors are marked in orange.',16)
def bay(l,r,a,b,fill,stroke='none',pen=1):
    rect(X(b),Y(l),(b-a)*scale,(r-l)*scale,fill,stroke,pen)
scale=38
X=lambda s:625-(s-207.8)*scale
Y=lambda u:668+u*scale
for k,a,b,l,r,*rest in nav['areas']:
    if k=='V' and b>208 and a<220 and max(abs(l),abs(r))<6:
        bay(l,r,max(207.8,a),b,green)
bay(-1.08,1.08,216.02,220,sand)
for k,a,b,l,r,*rest in nav['obstacles']:
    if k=='V' and b>208 and a<220 and max(abs(l),abs(r))<6 and min(r-l,b-a)<.15:
        bay(l,r,max(207.8,a),b,ink)
for _,kind,u,s,w,d in nav['fit370']+nav.get('fit374',[]):
    bay(u-w/2,u+w/2,s-d/2,s+d/2,'#799ba4' if kind=='Berth' else paper,ink)
for d in nav['leaves']:
    if d.get('study') in (370,374):bay(d['x']-.35,d['x']+.35,d['s']-.06,d['s']+.06,orange)
for k in [-1,1]:
    bay(*sorted([k*4.34,k*4.46]),208.15,209.01,orange)
    line=[(k*u,s) for u,s in [(3.15,208.58),(5.1,208.58),(5.1,210.45),(3.1,210.45),(3.1,211.75),(1.1,211.75)]]
    line+=[(u,s) for u,s,_ in nav['routes370'][int(k>0)]]
    points=' '.join(f'{X(s):.2f},{Y(u):.2f}' for u,s in line)
    out.append(f'<polyline points="{points}" stroke="#206c6e" stroke-width="3" fill="none"/>')
    dot(X(217.92),Y(k*2.29),5,ink)
    txt(X(210.34),Y(k*1.39)+4,'Bath',14,'middle')
    txt(X(218.48),Y(k*4.02)+4,'D205  /  Port' if k<0 else 'D206  /  Starboard',15,'middle',True)
txt(X(218.38),Y(0)-4,'D059',16,'middle',True)
txt(X(218.38),Y(0)+16,'Use unknown',13,'middle')
bay(.02,.96,216.13,217.07,paper,ink)
txt(730,397,'Seven access reviews',23,bold=True)
for i,(ids,desc) in enumerate([
    ('D093  /  D094     ·     No. 4','Two cargo trunks. Four cabin entrances beside them.'),
    ('D054  /  D086     ·     Nos. 5 and 6','Four doors off a crossing at station 193.43 m.'),
    ('D104     ·     Forward of D-43','Starboard alley door fitted. Room function unknown.'),
    ('D011     ·     Forward uptake','Closed ducts. Maintenance approach unresolved.'),
    ('D059     ·     Stern centre enclosure','Store below D. No confirmed D stop on the C–E ladder.')]):
    txt(730,454+86*i,ids,18,bold=True)
    txt(730,483+86*i,desc)
rect(730,884,76,4,ink,'none')
txt(848,892,'2 m   /   stern detail only')
txt(52,929,'A route sample checks the model. It does not establish historic permission to enter or the dimensions of a doorway.',16)
(root/'docs/plan-370.svg').write_text('\n'.join(out+['</svg>','']))
