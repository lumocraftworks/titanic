"""Upper plate and stern apertures. See study 247 for stepped reveals."""
import json
from pathlib import Path
from ports237 import subtract
from ports244 import make

def cut(q,skin,register,sheer):
    marks=json.loads(Path(__file__).with_suffix('.json').read_text())
    holes=make(q,skin,register,sheer,marks)
    assert len(holes)==71
    upper=[p for p,m in zip(holes,marks) if m[4]=='C']
    for material in ('chalk','hull'):
        v,f=skin.batches['shell',material,'UpperSide']
        f[:]=[p for p,_ in subtract(v,[(p,False) for p in f],upper,segments=8,upper=True)]
    # At the peaks a return spans two consecutive half-metre lining steps.
    # Include the short transverse connector, never an entire bulkhead.
    v,f=skin.batches['shell','chalk']
    for reach,group in [(.15,[p for p in upper if -19.5<p[1]<214]),
                        (.42,[p for p in upper if p[1]<=-19.5 or p[1]>=214])]:
        lined=[p for p in group if p[4] is not None]
        f[:]=[p for p,_ in subtract(v,[(p,False) for p in f],lined,segments=8,reach=reach)]
    return holes
