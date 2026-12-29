"""Derive the next physical access reviews from the existing six checks."""
import csv, io, sys
from pathlib import Path
from collections import Counter

root = Path(__file__).resolve().parents[1] / 'docs/spaces'
def read(name):
    with (root / (name + '.csv')).open() as f:
        return list(csv.DictReader(f))

spaces = read('progress69')
markers = Counter(row['deck'] for row in read('exceptions69'))
order = 'Roof Boat A B C D E F G Orlop Hold Lower Platform Tunnel'.split()
assert set(order) >= {r['deck'] for r in spaces} | set(markers)
stages = 'Located Enclosed Accessible Furnished Detailed Verified'.split()
def publish(name, rows):
    out = io.StringIO()
    csv.writer(out, lineterminator='\n').writerows(rows)
    file = root / (name + '.csv')
    if '--write' in sys.argv:
        file.write_text(out.getvalue())
    elif file.read_text() != out.getvalue():
        raise SystemExit(f'{name} is stale. Review the register and rerun with --write.')

counts = [['deck','register','records',*['pass_'+k for k in stages],
           'open_access','separate_route','unmatched_deck_points']]
work = [['deck','id','space','access','survey','next_check','study','review']]
for deck in order:
    for kind in ('Atlas','Room'):
        group = [r for r in spaces if r['deck']==deck and r['register']==kind]
        if not group:
            continue
        counts.append([deck,kind,len(group),*[sum(r[k]=='Pass' for r in group) for k in stages],
                       sum(r['Accessible']=='Open' for r in group),
                       sum(r['route']=='Separate route sample' for r in group),
                       markers[deck] if kind=='Atlas' else ''])
        for r in group:
            if r['Accessible']=='Open' or r['route']=='Separate route sample':
                work.append([deck,r['id'],r['name'],r['Accessible'],r['route'],r['next_check'],
                             r['evidence'],'https://rmstitanic.app/explore/?review='+r['id']])
publish('decks230', counts)
publish('queue230', work)
print(len(work)-1,'priority reviews,',sum(markers.values()),'unmatched access points')

# Retain a fixed cohort alongside the changing shipwide queue.
import lower_access
