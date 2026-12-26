"""Rank candidate envelopes by plan distance from the exterior pane.

The nearest envelope may be a deck-wide reservation. Keep ties, require
overlap in station and never use the ranking alone to authorize a cut.
"""
import csv
import io
import json
import sys
from pathlib import Path

root = Path(__file__).resolve().parents[1] / 'docs/spaces'
spaces = json.loads((root / 'manifest.json').read_text())['spaces']
lights = list(csv.DictReader((root / 'windows28.csv').open()))
out = io.StringIO()
write = csv.writer(out, lineterminator='\n').writerow
write(['light', 'band', 'side', 'station_m', 'z_m', 'nearest_envelopes',
       'plan_gap_m', 'other_candidates_within_1m', 'screen', 'review'])
groups = list(csv.DictReader((root / 'windows233.csv').open()))
shared = {p: row['primary_light'] for row in groups for p in row['related_lights'].split()}
count = 0
for group in groups:
    if group['mesh'] != 'shell.Lights.glass':
        continue
    key = group['primary_light']
    row = lights[int(key)-1]
    s, x = float(row['station_m']), float(row['x_m'])
    candidates = []
    for room in spaces:
        a, b, l, r = room['box']
        # 481. The spurs extend to the hull between the outer rooms.
        if room['id'] in ('G075','G076') and 2.85 < s < 3.82:
            a, b, l, r = room['thirdBox' if room['id']=='G075' else 'aftBox']
        # Study 449. The first three lights in each side watch are in
        # its forward return alongside the narrow central passage.
        # 476. The outboard return by the G stair retains light 121.
        # 485. The forward end of G100 steps in beside the stair.
        if room['id'] in ('E003','E004','G078','G100') and s < a:
            a, b, l, r = room['returnBox']
        # 453, 457, 461. Forward crew quarters wrap around hatch casings.
        # E and G have a short step before the flank.
        if room['id'] in ('E005','F002','G002','G003') and s > b:
            a, b, l, r = room['returnBox']
            if s > b and 'aftBox' in room:
                a, b, l, r = room['aftBox']
        if room['deck'] != row['band'] or not a <= s <= b:
            continue
        if 'strip' in room:
            for p, q in zip(room['strip'], room['strip'][1:]):
                if p[0] <= s <= q[0] and p[0] < q[0]:
                    t = (s-p[0])/(q[0]-p[0])
                    l, r = (p[i]+t*(q[i]-p[i]) for i in (1, 2))
                    break
        if l*x > 0 or r*x > 0:
            candidates.append((round(max(l-x, x-r, 0), 3), room['id']))
    candidates.sort()
    gap = candidates[0][0] if candidates else None
    nearest = [i for d, i in candidates if d == gap]
    others = [i for d, i in candidates if d != gap and d <= 1]
    screen = shared.get(key) or ' '.join(i for i in group['member_lights'].split() if i != key)
    assert bool(screen) == (group['review'] == 'Screened through port')
    write([key, row['band'], row['side'], row['station_m'], row['z_m'],
           ' '.join(nearest), gap, ' '.join(others), screen, group['review']])
    count += 1
assert count == 1037
file = root / 'ports237.csv'
if '--write' in sys.argv:
    file.write_text(out.getvalue())
assert file.read_text() == out.getvalue(), 'Review the portlight envelopes'
