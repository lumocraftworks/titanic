"""Small splayed reveals fitted between the study 245 lining returns."""
import json
from pathlib import Path

def cut(q,skin,register,sheer):
    from ports244 import make,splayed
    rows=json.loads(Path(__file__).with_suffix('.json').read_text())
    assert len(rows)==7
    # The two D cabin sleeves join the shell collar. branches320
    # continues them to the 13.45 lining with its own stepped rings.
    direct=[row[:6]+[None] for row in rows if row[4]=='D']
    assert [(r[0],r[1]) for r in direct]==[(-1,48.2),(1,48.25)]
    return (make(q,skin,register,sheer,direct)+
            splayed(q,skin,register,sheer,[r for r in rows if r[4]!='D']))
