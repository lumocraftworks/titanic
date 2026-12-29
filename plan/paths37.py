"""Compact tested walks for the atlas. Only join matching level and decimetre cells."""
from pathlib import Path
from access import hold521,orlop573
from collections import defaultdict
import json
from access import LEVELS,LIMITS

root=Path(__file__).resolve().parents[1]
graph=defaultdict(set)
levels={**LEVELS,'C':'C','EP':'Hold','ER':'Hold'}
def deck(k,s,x):
    if isinstance(k,int):return ''
    if k=='EP' and orlop573(x/10,s/10):return 'Orlop'
    if k=='Pipe' and hold521(x/10,s/10):return 'Hold'
    return 'B' if k=='W' and s<0 else levels[k]
for line in json.loads((root/'output/paths34.json').read_text()):
    prev=None
    for x,s,k in line:
        key=(round(x*10),round(s*10),k)
        if prev is not None and key!=prev:
            graph[prev].add(key)
            graph[key].add(prev)
        prev=key
# Preserve junctions, deck changes and bends. Keep points at most a metre
# apart along straight stretches to locate rooms and viewer positions.
# Keep the common starting point for the two watch routes even though
# the landing is a straight line between the port and starboard spirals.
landing=json.loads((root/'exterior/controls.json').read_text())['crew37']['landing']
# Keep the surveyed No. 6 firing-floor viewpoint at 27.9196 m. The
# uninterrupted centre aisle otherwise loses this point during compression.
boiler6=(0,279,'ER')
assert boiler6 in graph
# The longer or shorter approach to the well stair changes which collinear
# samples survive compression. Keep the surveyed Boat Deck journey origin.
boat_origin=(89,584,'T')
assert boat_origin in graph
for p in list(graph):
    if p in (boiler6,boat_origin):continue
    if p==(0,round(landing*10),'U'):continue
    if len(graph[p])!=2:continue
    a,b=graph[p]
    if p[2]!=a[2] or p[2]!=b[2]:continue
    if (a[0]-p[0])*(b[1]-p[1])!=(b[0]-p[0])*(a[1]-p[1]):continue
    if (a[0]-b[0])**2+(a[1]-b[1])**2>100:continue
    graph[a].remove(p)
    graph[b].remove(p)
    graph[a].add(b)
    graph[b].add(a)
    del graph[p]
ids={key:i for i,key in enumerate(graph)}
rows=[[x,s,k,deck(k,s,x),*sorted(ids[v] for v in neighbours)] for (x,s,k),neighbours in graph.items()]
assert all(i in rows[j][4:] for i,row in enumerate(rows) for j in row[4:])
(root/'docs/spaces/paths37.json').write_text(json.dumps(rows,separators=(',',':'))+'\n')
print(len(rows),'walking nodes')
