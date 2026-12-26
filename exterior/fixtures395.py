"""Reusable B/C fittings. Record triangle offsets in each exported owner."""
from contextlib import contextmanager
from math import floor
import json

_ranges={}

@contextmanager
def capture(p,room,variant='basin'):
    if variant is None:
        yield
        return
    pack=p.section
    spatial=None
    if p.name in ('Accommodation.Basin.B','Accommodation.Bath.B','Accommodation.Bed.B'):
        if p.section=='after':
            pack='after-deck-upper'
        else:
            # stream375 appends each piece to its five-metre bay. Whole
            # region offsets do not correspond to the delivery indices.
            from stream375 import packs
            assert p.section in ('bridge','amidships'),p.section
            group='fit-b'+str(floor(p.origin.y/5))
            pack=p.section+'-deck-'+group
            spatial=packs[p.section][group]
    elif not pack.startswith('room-'):
        yield
        return
    def owner(material):
        return f'{p.section}.{p.name}.{material}'
    def size(material):
        if spatial is not None:
            faces=spatial.get(owner(material),([],[]))[1]
        else:
            faces=p.batches.get((p.section,material,p.name),([],[]))[1]
        return sum(len(f)-2 for f in faces)
    if variant.startswith('case-'):materials=('deck','buff')
    elif variant.startswith('glass-'):materials=('deck','buff','iron')
    elif variant.startswith('frame-'):materials=('deck',)
    else:materials=('chalk','buff')
    offsets={m:size(m) for m in materials}
    yield
    x,s,h=p.origin
    for material,first in offsets.items():
        count=size(material)-first
        assert count>0,(room,variant,material)
        _ranges.setdefault(pack,[]).append(dict(
            owner=owner(material),room=room,variant=variant,
            first=first,count=count,origin=[x,h,s],axis=list(p.axis[:2])))

def write(out):
    (out/'fixtures395.json').write_text(json.dumps(_ranges,indent=1))
