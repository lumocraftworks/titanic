"""Classify plan gaps and measure route proximity for every registered access point."""
from collections import Counter,defaultdict
import csv,json,math,subprocess
from access import hold521,orlop573
from coverage34 import atlas,routes,hits,root,out,LEVELS
levels={**LEVELS,'C':'C','ER':'Hold','EP':'Hold'}
# Join traces only near the same named floor. Never join at intervening
# numeric flight levels or via overlapping rectangles on different decks.
parent=list(range(len(routes)))
def find(i):
    while i!=parent[i]:
        parent[i]=parent[parent[i]]
        i=parent[i]
    return i
cells={}
near=defaultdict(list)
by_room=defaultdict(set)
grid=defaultdict(list)
for room in atlas['spaces']:
    if room['kind']=='V':continue
    a,b,l,r=room['box']
    for k in range(math.floor(a),math.floor(b)+1):grid[room['deck'],k].append(room)
for i,line in enumerate(routes):
    for x,s,k in line:
        if not isinstance(k,str):continue
        # Grand half-landings use string IDs. Numeric flight indices are
        # interpolated heights and never count as standing on a deck.
        if k.isdigit():
            near[levels[k],math.floor(s),math.floor(x)].append((s,x,k))
            continue
        d='B' if k=='W' and s<0 else levels[k]
        if k=='Pipe' and hold521(x,s):d='Hold'
        if k=='EP' and orlop573(x,s):d='Orlop'
        cell=k,round(x*10),round(s*10)
        other=cells.setdefault(cell,i)
        if other!=i:parent[find(i)]=find(other)
        near[d,math.floor(s),math.floor(x)].append((s,x,k))
        for room in grid[d,math.floor(s)]:
            a,b,l,r=room['box']
            if a+.15<s<b-.15 and l+.15<x<r-.15:by_room[room['id']].add(i)
assert set(hits)==set(by_room)
# Include C walks joined by the four-neighbour collision test. This
# additional connection checks navigation, not triangle clearance.
subprocess.run(['node','viewer/reach-28.mjs','--doors','--survey'],cwd=root,check=True)
cabins=json.loads((root/'output/cdeck35.json').read_text())
for i in cabins:parent[find(i)]=find(cabins[0])
largest=Counter(find(i) for i in parent).most_common(1)[0][0]
records=[]
for room in atlas['spaces']:
    key=room['id']
    status='Void' if room['kind']=='V' else ''
    if key in hits:
        status='Main route group' if any(find(i)==largest for i in by_room[key]) else 'Separate route sample'
    # Require travel beyond the 202.38 m forward landing partition.
    if key in ('F069','F070','G063','G064') and key in hits:
        if not any(195<s<201 and k in ('h','i') and l<x<r
                   for i in by_room[key] for x,s,k in routes[i]
                   for l,r in [room['box'][2:]]):status='Landing overlap'
    if key=='F025' and not status:status='Pool basin'
    if key=='F032' and not status:
        flights=json.loads((root/'dist/form/routes.json').read_text())['stairs']
        stairs={i for i,row in enumerate(flights) if row[0] in ('Baths','Baths upper')}
        assert len(stairs)==2
        if any(stairs|{'Bath','8','e'}<={p[2] for p in line} for line in routes):
            status='Flight sampled'
    records.append(dict(id=key,deck=room['deck'],box=room['box'],status=status))
subprocess.run(['node','viewer/survey-35.mjs'],cwd=root,check=True,input=json.dumps(dict(levels=levels,rooms=records)),text=True)
records=json.loads((root/'output/room-probes35.json').read_text())
print(Counter(r['status'] for r in records))
with (out/'access35.csv').open('w',newline='') as f:
    write=csv.writer(f,lineterminator='\n').writerow
    write(['id','deck','status','viewer_level','starboard_m','station_m'])
    for r in records:write([r.get(k,'') for k in ['id','deck','status','level','x','s']])
counts=Counter()
with (out/'markers35.csv').open('w',newline='') as f:
    write=csv.writer(f,lineterminator='\n').writerow
    write(['id','point','deck','station_m','starboard_m','within_0.35_m','nearest_level','distance_m'])
    for link in atlas['links']:
        for j,(d,s,x,*level) in enumerate(link['points'],1):
            matches=[(math.hypot(u-s,v-x),k) for a in range(math.floor(s)-1,math.floor(s)+2)
                     for b in range(math.floor(x)-1,math.floor(x)+2)
                     for u,v,k in near[d,a,b] if (k==level[0] if level and level[0] else not k.isdigit())]
            dist,k=min(matches,default=(math.inf,''))
            ok=dist<=.35
            write([link['id'],j,d,s,x,'yes' if ok else 'no',k if ok else '',round(dist,4) if ok else ''])
            counts[ok]+=1
print('Markers within 35 cm',counts)

from offset81 import report
report(atlas,routes,levels,out,near)
