"""Attach the next evidence check to every outstanding E–G route reservation."""
import csv
from pathlib import Path

root = Path(__file__).resolve().parents[1] / 'docs/spaces'
def index(name):
    with (root / name).open() as file:
        return {row['id']: row for row in csv.DictReader(file)}

spaces = index('spaces.csv')
audit = index('access35.csv')
checks = {
    'E001 E086 F001 F074 G001 G068': 'Locate peak access hatch or ladder on the adjoining deck and verify deckhead clearance.',
    'E002 E003 E004 E006 F002 G002 G003': 'Paired crew spirals now reach the stokehold. Check the D landing, upper crew access and trunk extent independently.',
    'E039 E048 E051 E079 F012 F014 F053 F055': 'Compare the fitted doors with the envelope limits and trace the alley to its stair.',
    'E053 E056 E058 E076 E087 F015 F023 F039 F040 F041 G008': 'Separate service floors from vertical trunks and locate the landing or service threshold.',
    'E060 E061 E062 E063 E064 E065 E066 G038 G039 G041': 'Match machinery sections to platform elevations and identify restricted ladder landings.',
    'G007 G009 G011': 'Trace the baggage and court approach independently of the mail stair.',
    'G025': 'Verify the tank section and whether an inspection platform exists.',
    'G016 G018 G019 G022 G023 G024 G026 G028 G029 G031 G032 G034 G035 G037': 'Check bunker sections for a coal door or inspection hatch. Do not assume a walking floor.',
    'G042 G043 G045 G046 G047 G048 G049 G050 G051 G052 G053 G054 G055 G056 G057': 'Locate stores stair or lift and verify which cold-room thresholds connect to the port alley.'
}
followup = {key: task for ids, task in checks.items() for key in ids.split()}
rows = []
for key, row in sorted(audit.items()):
    deck = row['deck']
    if deck not in ('E', 'F', 'G') or row['status'] in ('Main route group', 'Void', 'Pool basin', 'Flight sampled'):
        continue
    space = spaces[key]
    plate = f'https://titanicverein.ch/wp-content/uploads/2012/12/plan{deck.lower()}deck.pdf'
    rows.append([key, space['name'], row['status'], space['linked_access'], followup[key], plate])
with (root / 'gaps36.csv').open('w', newline='') as file:
    writer = csv.writer(file, lineterminator='\n')
    writer.writerow(['id', 'name', 'status', 'proposed_links', 'next_check', 'comparative_plate'])
    writer.writerows(rows)
print(len(rows), 'lower-deck reservations needing route review')
