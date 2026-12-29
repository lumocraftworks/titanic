"""Keep the original 34 reviews visible when the open queue changes."""
import csv
import json
from pathlib import Path
import sys

base = Path(__file__).resolve().parents[1] / 'docs/spaces'
def index(file):
    with (base / file).open() as stream:
        return {row['id']: row for row in csv.DictReader(stream)}

spaces = index('progress69.csv')
queue = index('queue230.csv')
# Freeze the IDs at 8b0b06a. Missing rows should fail, never count as a fix.
original = [f'Orlop{i:03}' for i in range(1, 28) if i != 23] + [
    'Hold001', 'Hold002', 'Hold003', 'Hold004', 'Hold020', 'Hold022', 'Lower001', 'Lower002']
visits = dict(zip(('Lower002','Hold003','Hold004','Orlop022','Orlop024','Orlop025','Orlop026'),
                  ('COVER1','COVER2','COVER3','COVER4P','COVER4S','COVER5','COVER6')))
visits['Hold004'] = 'COAL521'
visits['Orlop025'] = 'NSTORE520'
visits['Orlop024'] = 'CROSS519'
visits['Orlop007'] = 'MAIL518'
visits['Orlop001'] = 'FOREPEAKORLOP'
for key in ('Hold001','Lower001'):
    visits[key]='FOREPEAKORLOP'
for key in ('Orlop027','Hold022'):
    visits[key]='PEAK561'
visits['Orlop004'] = 'BAG529'
visits['Orlop005'] = 'PARCEL530'
visits['Orlop022'] = 'PROVISION516'
visits['Hold020'] = 'SHAFT122'
visits['Orlop002'] = 'TWEEN622'
visits['Orlop008'] = 'COAL'
visits['Orlop020'] = 'PUMP573'
visits['Orlop021'] = 'TURBINEEXIT'
for n in range(1, 7):
    visits[f'Orlop{21-2*n:03}'] = f'LADDER{n}P'

# A ladder, a pocket below and a horizontal walk are different claims.
# Never count a pass through an elevation as a new Orlop floor.
checks={}
for n in range(1,7):
    checks[f'Orlop{21-2*n:03}']=(531,'Ladder transit',
        f'Both ladders pass the Orlop height in boiler room {n}. No intermediate landing has been identified.')
    checks[f'Orlop{20-2*n:03}']=(535,'Coal storage',
        f'The model has two lower inspection pockets for bunker {n}. No walk at Orlop height is confirmed.')
checks['Orlop020']=(573,'Port refrigeration wing','The Orlop pump and evaporator rooms have separate inspection walks. Their entrances and the climb from the engine floor remain unlocated.')
checks['Orlop021']=(532,'Turbine escape','The climb to E is documented. The ladder is fitted and the exit from the electrical store remains conjectural.')
checks['Hold020']=(540,'Port shaft escape','The port tunnel is isolated. Near N the passage lining blocks the trial route. At O the revised brine bank clears the trial casing. The intervening decks still have no proved opening.')
checks['Lower002']=(541,'Cargo access','The grating over No. 1 allows a view down to the closed cover. No separate descent to this level has been established.')
checks['Hold003']=(541,'Cargo access','The No. 2 cover blocks the descent. The loading rules do not locate an independent crew door at sea.')
checks['Orlop006']=(612,'Specie room','The room can be inspected separately. A single swing points into No. 3 hatch, but no landing or steps to the raised cover are verified.')
visits['Orlop006']='SPECIE612'
checks['Orlop026']=(559,'Aft cargo','The raised cover is visible from G. A separate way into the hold remains unconfirmed.')
for key in ['Orlop027','Hold022']:
    checks[key]=(561,'Afterpeak tank','These elevations belong to one tank beneath the watertight G deck. Inspection access is unlocated.')
for key in ['Lower001','Hold001']:
    checks[key]=(562,'Forepeak tank','Both slices lie below the dry Orlop store. No second deck is shown inside the tank. The inspection cover remains unlocated.')
checks['Orlop002']=(622,'No. 1 tween deck','Both side bays are walkable in isolation. No independent ladder or landing from the crew stairs is verified.')
checks['Hold002']=(563,'No. 1 hold','The projected ladder passes outside the hull before it reaches the tank top. Find an independent access detail.')
checks['Orlop003']=(601,'No. 2 tween deck','The deck is walkable in isolation. No ladder to G or either side of the protected passage is verified.')
visits['Hold002']='HOLD1'
visits['Orlop003']='MOTOR601'
assert len(checks)==26

data = []
for key in original:
    row = spaces[key]
    assert row['register'] == 'Atlas' and key.startswith(row['deck'])
    assert (key in queue) == (row['Accessible'] == 'Open' or row['route'] == 'Separate route sample')
    data.append(dict(id=key, name=row['name'], deck=row['deck'], survey=row['route'],
                     pending=key in queue, next=row['next_check'], visit=visits.get(key)))
    if key in checks:
        study,kind,observation=checks[key]
        data[-1].update(study=study,kind=kind,observation=observation)
body = json.dumps(data, ensure_ascii=False, indent=2) + '\n'
target = base / 'lower-access.json'
if '--write' in sys.argv:
    target.write_text(body)
assert target.read_text() == body, 'Refresh the lower deck reviews with plan/review230.py --write'
