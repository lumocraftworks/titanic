"""Index the route survey by atlas rectangle. A sample proves neither access from outside nor completeness."""
from collections import Counter,defaultdict
from pathlib import Path
from access import hold521,orlop573
import csv,json
from access import LEVELS
root=Path(__file__).resolve().parents[1]
out=root/'docs/spaces'
atlas=json.loads((out/'manifest.json').read_text())
routes=json.loads((root/'output/paths34.json').read_text())
grid=defaultdict(list)
for o in atlas['spaces']:
    if o['kind']=='V':continue
    a,b,l,r=o['box']
    for i in range(int(a),int(b)+1):grid[o['deck'],i].append(o)
hits={}
for line in routes:
    for x,s,level in line:
        if not isinstance(level,str) or level.isdigit():continue
        deck={'ER':'Hold','EP':'Hold'}.get(level,LEVELS.get(level,level))
        if level=='EP' and orlop573(x,s):deck='Orlop'
        if level=='W' and s<0:deck='B'
        if level=='Pipe' and hold521(x,s):deck='Hold'
        for o in grid[deck,int(s)]:
            a,b,l,r=o['box']
            if a+.15<s<b-.15 and l+.15<x<r-.15:
                hits.setdefault(o['id'],(level,round(x,3),round(s,3)))
counts=Counter()
with (out/'coverage34.csv').open('w',newline='') as f:
    write=csv.writer(f,lineterminator='\n').writerow
    write(['id','deck','name','route_sample','viewer_level','x','station'])
    for o in atlas['spaces']:
        key=o['id']
        state='void' if o['kind']=='V' else 'sampled' if key in hits else 'unconfirmed'
        counts[state]+=1
        write([key,o['deck'],o['name'],state,*hits.get(key,('','',''))])
print(counts)
assert all(k in hits for k in ['C069','C070','C071','C072','C073','C074','C336','C337','C338','A033','D013'])
