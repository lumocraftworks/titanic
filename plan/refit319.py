"""Emit C accommodation trial geometry for viewer/check-319.mjs."""
import json
from layout313 import ROOT, read, approach, inspect, proposal, furnish, borders
cells,links=proposal()
nav=json.loads((ROOT/'dist/form/routes.json').read_text())
records={r['id']:r for r in read('access') if r['id'] in links}
doors={}
for key,row in records.items():
    old=[v for v in nav['leaves'] if abs(v['s']-float(row['station_m']))<.02
         and abs(v['x']-float(row['x_m']))<.02 and -5<v['z']<-3]
    if old:
        assert len(old)==1 and old[0]['label']==row['name']
        faces=[n for n,g in borders(cells,links[key])]
        target={'X348':'Starboard Purser office','X349':'Starboard Enquiry office',
             'X495':'C-62','X496':'C-55'}.get(key,row['name'])
        assert target in faces,(key,faces,target)
        s,x,axis,w=links[key]
        a,b=approach(cells[target],links[key])
        doors[key]=[1 if (a-s)+(b-x)>0 else -1,old[0]['w'],old[0]['h']]
baseline=furnish(cells,links,nav)
# Retain the existing opening width between the offices.
s,x,axis,w=links['X349']
links['X349']=(s,x,axis,1.10)
protected=furnish(cells,links,nav,True)
sides,segments,failures=inspect(cells,links,protected)
assert not failures and segments==469
assert len(doors)==84
reserve={k:min(g for n,g in borders(cells,l)) for k,l in links.items()}
print(json.dumps(dict(doors=doors,cells=cells,links=links,layout=baseline,protected=protected,reserve=reserve)))
