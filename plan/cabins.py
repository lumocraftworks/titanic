"""Publish the working room readings separately from the fitted geometry."""
import csv,json,sys
from collections import Counter
from pathlib import Path
root=Path(__file__).resolve().parents[1]
sys.path.insert(0,str(root/'exterior'))
from fit28 import places,PULLMAN
nav=json.loads((root/'dist/form/routes.json').read_text())
folder=root/'docs/spaces'
atlas=json.loads((folder/'manifest.json').read_text())
rooms={int(o['name'][2:]):o for o in atlas['spaces'] if o['deck']=='C' and o['name'].startswith('C-') and o['name'][2:].isdigit()}
assert len(rooms)==137
assert set(nav['pullman'])=={'C-'+str(n) for n in PULLMAN}
with (folder/'cabins28.csv').open('w',newline='') as f:
    out=csv.writer(f,lineterminator='\n')
    out.writerow('number atlas_id side fore_m aft_m entrance_links light_stations_m reading_places optional_pullman furniture_study evidence qualification'.split())
    for n,o in sorted(rooms.items()):
        a,b,l,r=o['box']
        name=o['name']
        fixtures=Counter(t for key,t,*_ in nav['fit28'] if key==name)
        if n in [74,76,78,80]:fixtures.update(Bed=2,Sofa=1,Seat=1,Table=1,Vanity=1)
        if name in nav['upper29']:fixtures['HingedUpper']=1
        lights=[str(t['s']) for t in nav['cabinLights'] if t['room']==name]
        links=[v['id'] for v in atlas['links'] if o['id'] in v['spaces'] and v['kind'] in ('threshold','door')]
        assert links and fixtures and (not places(n) or fixtures['Bed']),name
        note='number uncertain' if n==19 else 'sitting room' if places(n)==0 else 'berth arrangement inferred'
        if places(n)==3 and name not in nav['upper29']:note+=' / upper unresolved'
        evidence='14b S111 / fittings S111' if n in (122,124) else '14b S31' if n in (35,37,39) else '14b S28 / fittings S30'
        if 1<=n<=10:
            evidence=f'14b S28 / fig 106 S{199 if n<=6 else 203 if n<=8 else 207}'
            note='berth layout comparative / basin marked / exact fittings inferred'
        if 9<=n<=19:evidence+=' / passage S238'
        if 20<=n<=31:evidence+=' / passage S253'
        if 28<=n<=33:evidence+=' / Grand approach S257'
        if 34<=n<=37:evidence='14b S261 / comparative fittings S261'
        if n in (38,39,40,42):evidence='14b / comparative fittings S265'
        if n in (87,89):
            evidence='14b / starboard outer row S404 / connection S410'
            note='two places marked / berth arrangement and fittings inferred'
        if n in (83,85):
            evidence='14b / starboard bath pair S411'
            note='two places marked / berth arrangement and fittings inferred'
        if n in (77,79):
            evidence='14b / starboard row and connection S419'
            note='two places marked / berth arrangement and fittings inferred'
        if n==81:
            evidence='14b / starboard row S415'
            note='two places marked / berth arrangement and fittings inferred'
        if n in (69,71,73):
            evidence='14b / starboard connecting doors S431'
            note='two places marked / berth arrangement and fittings inferred'
        if n in (75,77):evidence+=' / connection S423'
        if n in (79,81):evidence+=' / private bath S419'
        if n in (81,83):evidence+=' / connection S415'
        if n in (85,87):evidence+=' / connection S411'
        if n in (89,91):
            evidence+=' / private bath S407'
        if n in (117,119,121):
            evidence='14b / starboard service row S396'
            note='three places marked / berth arrangement and fittings inferred'
        if n in (123,125,127):
            evidence='14b / starboard aft row S400'
            note='three places marked / berth arrangement and fittings inferred'
        if n in range(126,141,2):
            evidence='14b / port pantry row S391'
            note='three places marked / berth arrangement and fittings inferred'
        out.writerow([name,o['id'],'port' if l<0 else 'starboard',a,b,' '.join(links),' '.join(lights),places(n),
            int(n in PULLMAN),' '.join(f'{k}({v})' for k,v in sorted(fixtures.items())),evidence,note])
print(Counter(places(n) for n in rooms),sum(map(places,rooms)),'places in the conditional reading')
