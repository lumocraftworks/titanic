"""Study 251. Splay only the inner lining, retain the common hull station."""
import json
from pathlib import Path

def cut(q,skin,register,sheer):
    from ports237 import subtract
    from ports244 import make
    rows=json.loads(Path(__file__).with_suffix('.json').read_text())
    assert len(rows)==6
    holes=make(q,skin,register,sheer,rows)
    lining=[(k,s+row[8],z,r,face) for (k,s,z,r,face),row in zip(holes,rows)]
    v,f=skin.batches['shell','chalk']
    f[:]=[p for p,_ in subtract(v,[(p,False) for p in f],lining,segments=8)]
    return holes
