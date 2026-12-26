"""D and E side-light stations with a consistent pair of lining faces."""
import json
from pathlib import Path
from ports237 import subtract
from ports244 import make

# Measured inboard faces from the study 244 export. Restrict each run
# to accepted stations. No interpolation across changes of room width.
RUNS={
    ('D',0): [(59.2,123.1,13.290),(124.9,150.55,13.255)],
    ('E',-1): [(16.2,19.85,11.413),(28.1,32.65,12.263),(37.25,44.55,12.763),
               (47.3,55.55,13.163),(58.3,62.85,13.363),(76.55,122.2,13.463),
               (162.4,162.4,12.810)],
    ('E',1): [(23.55,23.55,12.020),(24.45,34.5,12.313),(48.25,48.25,12.313),(49.15,54.65,13.183),
              (56.45,78.4,13.313),(91.2,144.15,13.463),(148.7,161.5,13.283),
              (162.4,162.4,12.810)]
}

def cut(q,skin,register,sheer):
    marks=json.loads(Path(__file__).with_suffix('.json').read_text())
    for row in marks:
        sign,s,z,d,deck,status=row
        assert status=='lined245'
        runs=RUNS[deck,0 if deck=='D' else sign]
        [face]=[x for a,b,x in runs if a<=s<=b]
        row.append(face)
        # Stop the retaining ring short of the nearest transverse partition.
        if sign<0 and deck=='E' and s==122.2:row.append(.128)
        if sign<0 and deck=='D' and s==144.1:row.append(.174)
    holes=make(q,skin,register,sheer,marks)
    assert len(holes)==139
    v,f=skin.batches['shell','chalk']
    f[:]=[p for p,_ in subtract(v,[(p,False) for p in f],holes,segments=8)]
    return holes
