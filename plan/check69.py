"""Check the published review register against independent schedules."""
import csv,json
from collections import Counter
from pathlib import Path

folder=Path(__file__).resolve().parents[1]/'docs/spaces'
def read(name):
    with (folder/(name+'.csv')).open() as f:return list(csv.DictReader(f))
rows=read('progress69')
atlas=json.loads((folder/'manifest.json').read_text())
keys={(r['register'],r['id']) for r in rows}
assert len(keys)==len(rows)
assert {i for k,i in keys if k=='Atlas'}=={r['id'] for r in atlas['spaces']}
assert all(('Room',r['id']) in keys for r in read('rooms36'))
markers={(r['id'],r['point']) for r in read('markers35') if r['within_0.35_m']=='no'}
issues=read('exceptions69')
assert len(markers)==len(issues)
assert markers=={(r['link'],r['point']) for r in issues}
assert all(r['next_check'] for r in issues)
stages='Located Enclosed Accessible Furnished Detailed Verified'.split()
reviews={r['register/id/stage'] for r in read('reviews69')}
for r in rows:
    key=r['register']+'/'+r['id']
    assert r['evidence'] and r['next_check'] and r['remaining'],key
    for stage in stages:
        assert r[stage] in ('Pass','N/A','Partial','Open')
        if r[stage]=='Pass':
            assert key+'/'+stage in reviews or (stage=='Located' and r['source'].startswith('https://catalog.archives.gov/') and r['name']!='C-19')
    if r['Verified']=='Pass':assert all(r[k] in ('Pass','N/A') for k in stages)
    if key=='Room/R36-126':assert r['route']=='Inspection sample'
    if r['route']=='Void':assert r['Accessible']=='N/A'
    for link in r['unmatched_points'].split():assert tuple(link.split('/')) in markers
print(Counter(r['register'] for r in rows),len(markers),'access points to review')
for k in stages:print(k,Counter(r[k] for r in rows))
