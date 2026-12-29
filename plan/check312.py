"""Audit the two tunnel escape destinations against the current atlas."""
from pathlib import Path
import json
from math import isclose

data = json.loads((Path(__file__).resolve().parents[1] / 'docs/spaces/manifest.json').read_text())
spaces = {r['id']: r for r in data['spaces']}
links = {r['id']: r for r in data['links']}
n, o, p = (data['bulkheads'][k] for k in 'NOP')
assert isclose(o-n, 54*.3048) and isclose(p-o, 57*.3048)

# Hold020 and Hold021 divide the envelope across the ship. Wilding's
# distinction between a tunnel and an after tunnel runs along the ship.
for key in ('Hold020', 'Hold021'):
    assert spaces[key]['box'][:2] == [n, p]
for key in ('X317', 'X318'):
    r = links[key]
    (lower, s, x), (upper, station, side) = r['points']
    assert (lower, upper) == ('Hold', 'E') and n < s < o
    a, b, left, right = spaces['E070']['box']
    assert a < station < b and left < side < right
    assert 'inferred' in r['grade']
    print(key, 'in N–O, transverse offset to E', round(abs(x-side), 3), 'm')
assert links['X317']['points'][1] == links['X318']['points'][1]
print('E marker to aft limit of E080', round(spaces['E080']['box'][1]-station, 3), 'm')

# The existing peak access does not go below G. Its low point is aft of
# the tunnel. Do not count the inferred tank inspections as an escape.
for i, decks in enumerate((('E','C'), ('F','E'), ('G','F')), 1538):
    r = links[f'X{i}']
    assert tuple(pt[0] for pt in r['points']) == decks
    assert all(pt[1] > p for pt in r['points'])
    if i == 1540:
        print('G landing aft of P', round(r['points'][0][1]-p, 4), 'm')
assert all(links[k]['kind']=='review' for k in ('X288', 'X289'))
assert links['X325']['kind']=='proposed'
for r in links.values():
    if any(d=='Hold' and o < s < p for d,s,*_ in r['points']):
        assert r['kind'] not in ('escape','ladder'), r['id']
print('No O–P tunnel escape start recorded. Review study 312 before adding one.')
