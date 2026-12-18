"""Study 263. Splay only the inner lining, retain the common hull station."""
import json
from pathlib import Path

def cut(q,skin,register,sheer):
    from ports244 import splayed
    rows=json.loads(Path(__file__).with_suffix('.json').read_text())
    assert len(rows)==2
    return splayed(q,skin,register,sheer,rows)
