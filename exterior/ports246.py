"""F and G Deck lining survey. Station controls and limits in study 246."""
import json
from pathlib import Path

def face(hand,s,deck,upper_f):
    # Inboard planes measured against both faces of the exported panels.
    if deck=='G':
        # 485. The light at -6.25 remains in the landing return.
        # The next one belongs to the forward face of stair cabin G100.
        return 7.073 if hand>0 and s==-4.75 else 6.960
    # The study 314 step affects starboard only. The 54.65 m light now
    # belongs to the cooling-side lining, 455 mm farther outboard.
    if s<(upper_f if hand>0 else 55):
        return 12.783 if hand<0 else 13.020
    if s<80:
        return 13.063 if hand<0 else 13.475
    if s<120:return 13.283
    if s<140:return 13.403
    if s<160:return 13.323
    return 11.783

def cut(q,skin,register,sheer):
    from ports237 import subtract
    from ports244 import make
    marks=json.loads(Path(__file__).with_suffix('.json').read_text())
    holes=make(q,skin,register,sheer,[row+[face(row[0],row[1],row[4],q.passage['bathUpperF'])] for row in marks])
    assert len(holes)==76
    v,f=skin.batches['shell','chalk']
    f[:]=[p for p,_ in subtract(v,[(p,False) for p in f],holes,segments=8)]
    return holes
