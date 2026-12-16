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
            for k,t,u,*_ in other['points'][:1]
            if k == deck and abs(s-t) <= .15 and abs(x+u) <= .15]

openings = [g for g in links if g['kind'] in ('door','threshold')]
def disposition(gate):
    # Model status only. A passage in the viewer is not evidence of an
    # unobstructed opening in 1912.
    if style(gate):
        return 'Moving assembly'
    if gate['name'] == 'Passage transfer':
        return 'Floor transition'
    if gate['grade'] == 'inferred':
        return 'Estimated access reservation'
    if gate['grade'] in ('model · 14b · inferred', 'model · B suite fit inferred'):
        return 'Open circulation in model'
    if gate['id'] in ('X367','X368','X369','X359'):
        return 'Fixed panels shown open'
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
