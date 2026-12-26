"""Reusable C Deck fittings. Preserve face order for the inspection meshes."""
from contextlib import contextmanager
import json

_ranges={}

@contextmanager
def capture(p,room,variant='basin'):
    if not p.section.startswith('room-'):
        yield
        return
    def size(material):
        faces=p.batches.get((p.section,material,p.name),([],[]))[1]
        return sum(len(f)-2 for f in faces)
    offsets={m:size(m) for m in ('chalk','buff')}
    yield
    x,s,h=p.origin
    for material,first in offsets.items():
        count=size(material)-first
        assert count>0,(room,variant,material)
        _ranges.setdefault(p.section,[]).append(dict(
            owner=f'{p.section}.{p.name}.{material}',room=room,variant=variant,
            first=first,count=count,origin=[x,h,s],axis=list(p.axis[:2])))

def write(out):
    (out/'fixtures395.json').write_text(json.dumps(_ranges,indent=1))
