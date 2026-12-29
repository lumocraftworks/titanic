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
visits['Orlop004'] = 'BAG529'
visits['Orlop005'] = 'PARCEL530'
visits['Orlop022'] = 'PROVISION516'
visits['Hold020'] = 'SHAFT122'
visits['Orlop020'] = 'ENGINEEXIT'
for n in range(1, 7):
    visits[f'Orlop{21-2*n:03}'] = f'LADDER{n}P'

data = []
for key in original:
    row = spaces[key]
    assert row['register'] == 'Atlas' and key.startswith(row['deck'])
    assert (key in queue) == (row['Accessible'] == 'Open' or row['route'] == 'Separate route sample')
    data.append(dict(id=key, name=row['name'], deck=row['deck'], survey=row['route'],
                     pending=key in queue, next=row['next_check'], visit=visits.get(key)))
body = json.dumps(data, ensure_ascii=False, indent=2) + '\n'
target = base / 'lower-access.json'
if '--write' in sys.argv:
    target.write_text(body)
assert target.read_text() == body, 'Refresh the lower deck reviews with plan/review230.py --write'
