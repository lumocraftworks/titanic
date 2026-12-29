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
            def inside(box):
                a,b,l,t=box
                return a-.001<=s<=b+.001 and l-.001<=x<=t+.001
            return r['deck']==d and any(inside(r[k]) for k in ('box','returnBox','aftBox','thirdBox') if k in r)
        assert any(contains(rooms[j]) for j in v['spaces']),(i,d,s,x)
    if v['kind'] not in ['shell','bulkhead','closed boundary','review']:
        edges.append(occupied.intersection(v['spaces']))
# Reservation adjacency, excluding bulkhead doors even if operable.
# Report each isolated component separately. Never invent an edge to pass.
def component(seed):
    seen={seed}
    while True:
        previous=len(seen)
        for edge in edges:
            if seen&edge:seen.update(edge)
        if previous==len(seen):return seen
bath={'F023','F024','F025','F026','F027','F028','F075','F076','G025'}
unlinked=[{'A077'},bath]
# These reservations have only review marks or their boundary is shut.
assert all(rooms[key]['kind']=='V' for key in 'D011 D054 D086 D093 D094'.split())
assert rooms['D104']['kind']=='S' and 'D104' in component('D008')
# Study 468. Use the actual starboard landing and keep the local ladder unconfirmed.
assert 'G004' in component('G078') and links['X286']['kind']=='review'
unlinked.extend({key} for key in 'D059 E062'.split())
# 508. Both galley side doors lead to the service passage behind J.
unlinked.append({'F051','F052'})
# X211 and X212 are survey marks in one tank. Neither connects a dry room.
unlinked.extend([{'Hold001'},{'Lower001'},{'Hold022'},{'Orlop027'}])
for group in unlinked:
    assert component(min(group))==group,(group,component(min(group))-group)
outside=occupied-component('C017')
assert outside==set.union(*unlinked),sorted(outside)
for key,other in [('X153','F080'),('X154','F033')]:
    assert links[key]['kind']=='bulkhead' and set(links[key]['spaces'])=={'F023',other}
    assert other not in outside
print('Separate without bulkhead doors',sorted(outside))
types=Counter(l['kind'] for l in links.values())
assert types['bulkhead']==32 and types['flight']==124 and types['ladder']==26,types
assert links['X1863']['kind']=='ladder' and links['X1863']['spaces']==['Hold018','E064']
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
    # cabinLeaves contains only C Deck leaves. E Deck room entrances also
    # use the position qualifier and are audited in the lower room checks.
    rows=[l for l in links.values() if l['kind']==kind and l['grade'].startswith('model')
          and 'position inferred' in l['grade'] and (kind!='door' or l['points'][0][0]=='C')]
    assert len(rows)==len(nav[source])
    for l,row in zip(rows,nav[source]):
        d,s,x=([('D' if row[0]=='j' else row[0].upper()),*row[1:3]] if kind=='threshold' else ['C',*row[:2]])
        assert l['points']==[[d,s,x]] and len(l['spaces'])==2,l
        if kind=='threshold':
            assert l['width']==row[3]
            for j in links.values():
                if set(j['spaces'])==set(l['spaces']) and j['kind']=='open edge':
                    # Study 337: an arch and an entrance on different walls.
                    assert (l['id'],j['id']) in [('X350','X1665'),('X353','X1666')],(l,j)
                    assert abs(l['points'][0][1]-j['points'][0][1])>6
