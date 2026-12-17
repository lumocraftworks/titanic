"""Small splayed reveals fitted between the study 245 lining returns."""
import json
from pathlib import Path
from ports237 import subtract
from ports244 import make

def cut(q,skin,register,sheer):
    marks=json.loads(Path(__file__).with_suffix('.json').read_text())
    holes=make(q,skin,register,sheer,marks)
    assert len(holes)==7
    # Keep the opening at the surveyed hull centre. Only the inboard
    # retaining lip and the bore through the backing follow the return.
    lined=[(k,s+row[8],z,r,f) for (k,s,z,r,f),row in zip(holes,marks)]
    v,f=skin.batches['shell','chalk']
    f[:]=[p for p,_ in subtract(v,[(p,False) for p in f],lined,segments=8)]
    return holes
