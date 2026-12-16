"""Audit reservations, references, and points. Connectivity is not walkability."""
import json, csv
from pathlib import Path
from collections import Counter
root=Path(__file__).resolve().parents[1]/'docs/spaces'
m=json.loads((root/'manifest.json').read_text())
def registry(name):
    items=m[name]
    result={o['id']:o for o in items}
    assert len(result)==len(items)
    return result
rooms,links=registry('spaces'),registry('links')
occupied={i for i,r in rooms.items() if r['kind']!='V'}
edges=[]
for i,o in rooms.items():
    assert o['access'] or i not in occupied,i
    assert all(i in links[j]['spaces'] for j in o['access'])
    assert all(l<r for _,l,r,_ in o['strip'])
    assert all(a[0]<b[0] for a,b in zip(o['strip'],o['strip'][1:]))
for i,v in links.items():
    assert v['spaces'] and v['grade'] and v['points'],i
    assert all(i in rooms[j]['access'] for j in v['spaces'])
    for d,s,x,*_ in v['points']:
        def contains(r):
            a,b,l,t=r['box']
            return r['deck']==d and a-.001<=s<=b+.001 and l-.001<=x<=t+.001
        assert any(contains(rooms[j]) for j in v['spaces']),(i,d,s,x)
    if v['kind'] not in ['shell','bulkhead']:
        edges.append(occupied.intersection(v['spaces']))
seen={next(iter(occupied))}
while True:
    previous=len(seen)
    for edge in edges:
        if seen&edge:seen.update(edge)
    if previous==len(seen):break
assert seen==occupied,occupied-seen
types=Counter(l['kind'] for l in links.values())
assert types['bulkhead']==34 and types['flight']==103+sum(o['name'] in ['Baths','Racquets D','Racquets E','Racquets F'] for o in links.values()) and types['ladder']==4
points=sum(len(v['points']) for v in links.values())
for filename,count in [('access',points),('spaces',len(rooms))]:
    with (root/(filename+'.csv')).open() as f:assert len(list(csv.DictReader(f)))==count
print(len(rooms),'reservations,',len(occupied),'non-void,',len(links),'access records,',points,'points')
print(Counter(l['grade'] for l in links.values()))
assert types['escape']==12
assert all(len(set(map(tuple,l['points'])))==len(l['points']) for l in links.values())
assert sum('via fidley' in v['name'] for v in links.values())==6
with (root/'clearances.csv').open() as f:
    cuts=list(csv.DictReader(f))
    assert len({row['hatch_id'] for row in cuts})==7
    assert all(rooms[row['space_id']]['deck']==row['deck'] for row in cuts)
    print(len(cuts),'hatch / reservation intersections')
# Cross-check the rendered scene's actual wall/threshold records, including
# inferred placements. Closed leaves are never counted as passable portals.
nav=json.loads((root.parents[1]/'dist/form/routes.json').read_text())
nav["passenger"]+=nav["publicA"]+nav["barService"]+nav["restaurantService"]+nav["secondRooms"]+nav["serviceD"]
for kind,source in [('threshold','passenger'),('door','cabinLeaves')]:
    rows=[l for l in links.values() if l['kind']==kind and l['grade'].startswith('model') and 'position inferred' in l['grade']]
    assert len(rows)==len(nav[source])
    for l,row in zip(rows,nav[source]):
        d,s,x=([('D' if row[0]=='j' else row[0].upper()),*row[1:3]] if kind=='threshold' else ['C',*row[:2]])
        assert l['points']==[[d,s,x]] and len(l['spaces'])==2,l
        if kind=='threshold':
            assert l['width']==row[3]
            assert not any(set(j['spaces'])==set(l['spaces']) and j['kind']=='open edge' for j in links.values())
