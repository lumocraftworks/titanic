"""Join the reservation atlas to the scoped review notes. Run after plan/build.py."""
import csv
import json
from pathlib import Path

root = Path(__file__).resolve().parents[1]
folder = root / 'docs/spaces'
atlas = json.loads((folder / 'manifest.json').read_text())
spaces = {o['id']:o for o in atlas['spaces']}
links = {o['id']:o for o in atlas['links']}
assert len(spaces) == len(atlas['spaces']) and len(links) == len(atlas['links'])
reviews = {}
# Dates record a human review of the specified fit. Rebuilding this CSV cannot advance them.
def record(ids, scope, source, gap, historic='', model='', capacity='', walk=True):
    for key in ids.split():
        assert key in spaces and key not in reviews, key
        reviews[key] = [scope,source,historic,model,capacity,gap,'2026-12-15',
                        '2026-12-15' if walk else '']

record(' '.join('Boat%03d'%i for i in [*range(12,25),*range(26,34),*range(80,95)]),
       'officers’ house','14b S16 S32','partition offsets, swings and furnishings inferred')
record('D008 D066 E088 F078 F017 F018 G012','racquets route','WHEAT SB89 S33','offsets, landing turns and gallery overhang inferred')
record('G010','squash court','SB89 S33','court lines and rear doorway inferred','30 × 20 ft','9.144 × 6.096 m')
record('F024 F026 F027 F028 F032 F033 F034 F035 F036 F037 F038 F075 F076 F077','bathing suite','SB87–89 S33','door positions, furniture and stair run inferred')
record('F025','basin','SB87–89 S33','depth and ladder positions inferred','30 × 14 ft','9.144 × 4.2672 m',walk=False)
record('D057 D068 D070','third-class after landing','D plate S35 S608','return dimensions and partitions provisional',walk=False)
record('D067 D069','third-class waiting room and surgery','Plate IV S608','geometry and equipment fitted, basin and cupboard use uncertain',walk=False)
clinical613='C259 C379 D043 D080 D081'
record(clinical613,'hospital stair and landings','14b Plate IV S288 S613',
       'ward returns, alley entrance, step count, width, absolute positions and furniture provisional')
for key in clinical613.split():reviews[key][-2:]=['2026-12-29','2026-12-29']
returns618='C054 C055'
record(returns618,'open turns by the second-class entrance','INQ 14b Plate IV S618',
       'absolute position, radius, panel sizes and access permissions unresolved',
       historic='about 3.72 m on 14b',model='2.655 m between wall axes')
for key in returns618.split():reviews[key][-2:]=['2026-12-29','2026-12-29']
for key in ('C379','C259'):reviews[key][1]+=' S618'
record('C069 C070 C071 C072 C073 C074 C336 C337 C338','third-class public rooms and entrances','14b S34','stair return dimensions, furniture and swings inferred')
record('C006','lamp room','14b S11 S33','outboard lining and lamp inventory inferred')
record('Boat040','gym opening and apparatus study','SB90 S16 S18 S31',
       'seven openings vs eight comparative, machinery arrangement inferred',
       '44 × 18 ft comparative','14.18 × 5.16 m envelope')
record('Boat078','forward gym compartment','S16 S31','service use, partition and contents inferred')
record('D019 D020 D021 D061 D062','dining group','INQ SB76 S25',
       '1912 chair groups and screen spacing','112 ft combined length','34.1376 m combined',
       'group total 532 comparative / 554 secondary')
record('D012 D014','gangway hall','INQ S19 S25','shell doors closed, fittings inferred')
record('D015 D016 D017','reception','INQ SB77 PIANO S25','furniture offsets and orientation',
       '83 ft incl stair','25.2984 m incl stair')
record('D018 D063','uptake boundary','SB76 S25','fan partitions and aft continuation',
       model='6.10 m assumed breadth',walk=False)
record('Boat034 A033 B011 C017 D013 E054 E055','forward Grand','INQ SB74 S25',
       'well offset, shaft clearance, fixed gates E to A','8 ft minimum effective stair width',
       '2.46 m between caps before subdivision')
record('C044 B032 A058','after Grand','S14 S19 S25','return profile and openings')
record('Boat063 A053 B028 C038 D026 E059','service stair','INQ S24 S25',
       'landing offsets',model='0.9144 m flight')
record('B034','spiral only','S24 S25','C mouth and continuation above B unknown',
       model='1.88 m well')
record('D037','spiral access and emergency generating flat','S24 S25 S372',
       'turbine ladder and exact flat limits unresolved',historic='two 30 kW steam generating sets',
       model='1.88 m spiral well and two provisional machines')
record('D029 D033','galley passage','SB S24 S25','cold store hoist unlocated')
record('Orlop024','store reservation','SB S25','hoist and passage unknown',walk=False)
record('Hold017 Hold018','engine and turbine inspection','MACH SB51 SB53 S26',
       'foundation offsets, pipe routes, gallery and exits','K–L 69 ft / L–M 57 ft','21.0312 / 17.3736 m')
record('Orlop020 Orlop021','upper machinery envelope','MACH SB51 SB53 S26',
       'outboard services and upper access',walk=False)
for o in spaces.values():
    if o['grade']=='14b · arrangement inferred':
        record(o['id'],'C accommodation','NARA14B S28','fit and individual fittings',walk=o['kind']!='V')
record('C076 C077 C078 C079','cabin layout','NARA14B SB101 S26 S27','absolute frame and cross passages',model='paired beds',capacity='2 per room on plate')
record('C080 C081 C082 C083 C084','private service spaces','NARA14B S26 S27','small light sizes and door swings')
with (folder/'accuracy.csv').open('w',newline='') as f:
    out=csv.writer(f,lineterminator='\n')
    out.writerow('id deck name atlas_basis box_length_m box_breadth_m model_links closed_links lift_links other_links review_scope evidence historical_control modeled_control capacity unresolved geometry_review walk_review'.split())
    for key,o in spaces.items():
        a,b,l,r=o['box']
        groups=[[],[],[],[]]
        for lid in o['access']:
            edge=links[lid]
            assert key in edge['spaces']
            grade=edge['grade']
            i=2 if edge['kind']=='lift' else 1 if grade.startswith('model · closed') else 0 if grade.startswith('model') else 3
            groups[i].append(lid)
        default=['unreviewed','S18','','','','individual boundaries and access','','']
        out.writerow([key,o['deck'],o['name'],o['grade'],round(b-a,4),round(r-l,4),
                      *(' '.join(g) for g in groups),*reviews.get(key,default)])
with (folder/'components.csv').open() as f:
    items=list(csv.DictReader(f))
    assert len({i['id'] for i in items})==len(items)
    for i in items:
        assert i['source'] and i['unknown'] and i['status']
        assert all(k in spaces for k in i['reservations'].split())
print(len(spaces),'reservations,',len(reviews),'scoped reviews,',len(items),'component records')
