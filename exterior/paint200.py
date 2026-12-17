"""Port G Deck paint store, comparative plate. See study 200."""
from doors29 import leaves
from fittings import Parts
from skin import zone

def fit(w,outer):
    a,b,inner=129.84,134.61,12.80
    axis=(inner+outer)/2
    w.side(inner,a,b)
    w.end(b,inner,outer)
    w.end(a,inner,axis-.355)
    w.end(a,axis+.355,outer)
    label='G Deck · Paint store'
    w.opening(a,axis,False,1,label,.71)
    leaves[-1].update(secondary=True,paint200=True)
    x=w.x(axis)
    seat=Parts(w.batches,'PaintSeat200',zone(a),(x,a,w.deck(x,a,w.k)),(-1,0))
    seat.box('iron',0,.075,-.009,.835,.18,.010,True)
    # Reversible shelf trial. Keep the forward part clear of the swing.
    start,end=131.35,134.38
    foot=[start,end,-13.64,-13.44]
    w.nav['paint200']=dict(label=label,box=[a,b,-outer,-inner],gate=[x,a],rack=foot)
    w.nav['obstacles'].append([w.k,*foot])
    mid=(start+end)/2
    d=Parts(w.batches,'PaintRack200',zone(mid),(-13.54,mid,w.deck(-13.54,mid,w.k)))
    for y in [-1.46,0,1.46]:
        for u in [-.067,.067]:
            z=w.deck(-13.54+u,mid-y,w.k)-d.origin.z
            d.box('iron',u,y,z-.0015,.058,.066,.026,True)
            d.box('iron',u,y,z+.02,.028,.03,1.77-z,True)
        for z in [.18,.69,1.20,1.71]:
            d.box('iron',0,y,z-.03,.158,.036,.03,True)
    for z in [.18,.69,1.20,1.71]:
        d.box('deck',0,0,z,.18,end-start,.029,True)
        d.box('iron',.09,0,z+.021,.015,end-start,.049,True)
    w.path([(12.45,128.35),(axis,128.35),(axis,130.98),(13.13,130.98),(13.13,134.06)])
