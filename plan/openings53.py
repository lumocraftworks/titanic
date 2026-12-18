"""Reconcile registered openings with moving assemblies. No symmetry edits."""
from collections import defaultdict, Counter
from pathlib import Path
from io import StringIO
import csv
import json
import sys

root = Path(__file__).resolve().parents[1] / 'docs/spaces'
links = json.loads((root / 'manifest.json').read_text())['links']
by_gate = defaultdict(list)
with (root / 'doors32.csv').open() as stream:
    for row in csv.DictReader(stream):
        if row['link']:
            by_gate[row['link']].append(row)

# Same physical closure, recorded once on the floor and again at the
# room boundary. Keep stable assembly numbers and check registration.
shared={'X249':'X803','X262':'X804','X263':'X148'}
by_id={g['id']:g for g in links}
for alias,target in shared.items():
    deck,s,x=by_id[target]['points'][0][:3]
    assert any(k==deck and abs(t-s)<.04 and abs(u-x)<.001
               for k,t,u,*_ in by_id[alias]['points'])
    assert not by_gate[alias] and by_gate[target]
    by_gate[alias]=by_gate[target]

# See Study 55 for the evidence boundary of each group. Do not give a
# guessed leaf to a floor seam, empty arch or conflicting pair of plans.
review55={
    'Open cab arch': (770,771),
    'Open landing in model': (247,260,860,861),
    'Open alley in model': tuple(range(338,344)),
    'Open gallery in model': (356,360,366),
    'Reading recess arch': (362,),
    'Floor transition': (389,),
    'Spiral stair approach': (395,),
    'Unconfirmed promenade connection': (346,347),
    'Entrance screen unresolved': (350,351,353,354),
    'Library rear layout disputed': (380,381),
    'Saloon lobby closure unverified': (383,384)
}
reviewed={'X%d'%i:label for label,ids in review55.items() for i in ids}
assert len(reviewed)==28 and all(k in by_id and not by_gate[k] for k in reviewed)

def style(gate):
    return tuple(sorted(row['family'] for row in by_gate[gate['id']]))

def compare(gate, other):
    if not style(gate) and not style(other):
        return 'Check both openings'
    if not style(gate) or not style(other):
        return 'One side unlinked'
    if style(gate) != style(other):
        return 'Check different assemblies'
    return 'Matching families'

def mirrored(gate):
    deck, s, x = gate['points'][0][:3]
    if abs(x) < .15:
        return []
    return [other for other in openings
            if other['id'] not in shared
            for k,t,u,*_ in other['points'][:1]
            if k == deck and abs(s-t) <= .15 and abs(x+u) <= .15]

openings = [g for g in links if g['kind'] in ('door','threshold')]
def disposition(gate):
    # Model status only. A passage in the viewer is not evidence of an
    # unobstructed opening in 1912.
    if gate['id'] in shared:
        return 'Shared assembly with '+shared[gate['id']]
    if gate['id'] in reviewed:
        return reviewed[gate['id']]
    if style(gate):
        return 'Moving assembly'
    if gate['name'] == 'Passage transfer':
        return 'Floor transition'
    if gate['grade'] == 'inferred':
        return 'Estimated access reservation'
    if gate['grade'] in ('model · 14b · inferred', 'model · B suite fit inferred'):
        return 'Open circulation in model'
    if gate['id']=='X1077':
        return 'Open circulation in model'
    if gate['id'] in ('X1599','X1600'):
        return 'Side passage closure unresolved'
    if gate['id']=='X369':
        return 'Revolving door held open for inspection'
    return 'Opening needs review'

output = [['id','disposition','deck','station_m','starboard_m','name','rooms','plan_grade','assemblies',
           'families','opposite_candidate','review']]
for gate in openings:
    deck,s,x = gate['points'][0][:3]
    others = mirrored(gate)
    status = compare(gate,others[0]) if len(others)==1 else (
        'Several candidates' if others else 'No reflected match' if abs(x)>=.15 else 'Centreline')
    output.append([gate['id'],disposition(gate),deck,s,x,gate['name'],' '.join(gate['spaces']),gate['grade'],
                   ' '.join(r['assembly'] for r in by_gate[gate['id']]),' '.join(style(gate)),
                   ' '.join(o['id'] for o in others),status])
stream = StringIO()
csv.writer(stream,lineterminator='\n').writerows(output)
dest = root / 'openings53.csv'
if '--write' in sys.argv:
    dest.write_text(stream.getvalue())
else:
    assert dest.read_text()==stream.getvalue(), 'Review changes with plan/openings53.py --write'
print(len(openings),'openings,',sum(not style(g) for g in openings),'without linked leaves')
print(Counter(row[1] for row in output[1:]))
print(Counter(row[-1] for row in output[1:]))
