"""Check the actual fitted schedule separately from the broad plan envelopes."""
import csv
from itertools import combinations
from build import boundary,nav,out
from access import LEVELS
from chart448 import WATCH,WASH
import chart452,chart456,chart460,chart462,chart472,chart476,chart480,chart484,chart492

rooms=nav['lowerRooms']
doors=[d for d in nav['leaves'] if d['family']=='LowerLeaf' and not d.get('secondary') and not d.get('gate519') and not d.get('gate565') and not d['label'].endswith('Service division') and d['label']!='G Deck · Baggage service']
assert len(doors)==len(rooms)
def overlap(A,B):
    a,b,l,r=A
    c,d,L,R=B
    return min(b,d)-max(a,c)>.001 and min(r,R)-max(l,L)>.001
for A,B in combinations(rooms,2):
    if A[5][0]==B[5][0]:assert not overlap(A[1:5],B[1:5]),(A,B)
with (out/'clearances.csv').open() as f:hatches=list(csv.DictReader(f))
rows=[]
for i,((level,a,b,l,r,label),door) in enumerate(zip(rooms,doors),1):
    deck='Hold' if level=='ER' else LEVELS[level]
    assert deck==label.split(' · ')[0].split()[0] and level==door['level'] and label==door['label']
    s,x=door['s'],door['x']
    assert a-.001<=s<=b+.001 and l-.001<=x<=r+.001 and min(abs(a-s),abs(b-s),abs(l-x),abs(r-x))<.001
    for hatch in hatches:
        if hatch['deck']==deck:
            assert not overlap([a,b,l,r],[float(hatch[k]) for k in ('fore_m','aft_m','port_m','starboard_m')]),(label,hatch)
    clearance=min(boundary(deck,a+(b-a)*j/12)-max(-l,r) for j in range(13))
    assert clearance>=0,(label,a,b,l,r,clearance)
    basis='inferred'
    if 128<=i<=136 or 320<=i<=326:
        basis='White Star 004 · cabin number and branch · dimensions and hand inferred'
    elif 327<=i<=331:
        basis='White Star 004 · inboard '+('stewardess' if i==331 else 'cabin number')+' · geometry inferred'
    elif 137<=i<=140:
        basis='Inquiry · allocation unresolved · direct room inferred'
    if 258<=i<=281:
        basis=('Comparative F · unresolved compartment · boundary and entry inferred'
               if i in (258,269,270) else 'Comparative F · upper frame grid · room assignments and tiers inferred')
    if i==209:basis=chart460.ROOM
    if 210<=i<=214:basis=chart462.ROOM
    if 339<=i<=346:basis=chart472.ROOM
    if 347<=i<=352:basis=chart476.ROOM
    if i in (177,178,179,215,216,217,353,354):basis=chart480.ROOM
    if i==355:basis=chart484.ROOM
    if 356<=i<=365:basis=chart492.ROOM
    if 160<=i<=165 or 366<=i<=370:
        key,_,size=next(q for q in nav['bays558'] if q[1]==i)
        basis=f'Plate IV · {key} · {size} printed places · class unresolved · geometry and furnishings inferred'
    if i==375:basis='Plate V and Barrett · No. 5 pump room · steam valve and service access fitted'
    if i==374:basis='Plate V · No. 3 pump room · service access fitted · second pump under review'
    if i==373:basis='Wilding 20468 and Plate V · No. 6 pump room · service access fitted'
    if i==372:basis='Plate V and VI · auxiliary pump room beneath coal · access fitted'
    if i==371:basis='Plate IV · fan store · independent alley swing · fitted recess and limits · no onward access'
    if 292<=i<=294:basis=WATCH
    if i in (296,297):basis=chart456.watch(i==296)
    if i in (337,338):basis=chart456.WASH
    if 332<=i<=333:basis=WASH
    if i==295:basis=chart452.WATCH
    if i==334:basis=chart452.ANNEX
    if i in (335,336):basis=chart452.WC
    rows.append([f'R36-{i:03}',deck,level,label.split(' · ')[-1],*[round(v,4) for v in (a,b,l,r,s,x,door['w'],clearance)],basis])
with (out/'rooms36.csv').open('w',newline='') as f:
    writer=csv.writer(f,lineterminator='\n')
    writer.writerow(['id','deck','level','use','fore_m','aft_m','port_m','starboard_m','door_station_m','door_x_m','leaf_width_m','min_plan_hull_margin_m','basis'])
    writer.writerows(rows)
print(len(rows),'distinct fitted rooms with doors. Minimum plan margin',min(row[-2] for row in rows))
