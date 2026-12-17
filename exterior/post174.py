"""Starboard letter room and post office using the paired drawing in study 174."""
from fittings import Parts
from skin import zone
from doors29 import leaves

def office(w):
    # R36-180 and 181 keep their original door assemblies.
    w.slab(15.24,22.04,6.59,10.16)
    w.end(15.24,6.59,8.52)
    w.end(15.24,9.38,10.16)
    w.end(22.04,6.59,10.16)
    w.side(10.16,15.24,22.04)
    # The existing stair cheek reaches 17.96.
    w.side(6.59,17.96,19.57)
    w.side(6.59,20.43,22.04)
    name=w.room(15.24,22.04,6.59,10.16,'Sea post office',[(6,18.65),(6,20),(7.74,20)])
    w.opening(20,6.59,True,1,name)
    w.path([(6,18.65),(4.11,18.65),(4.11,12.23)])
    w.slab(11.58,14.02,5.41,7.56)
    w.end(11.58,5.41,7.56)
    w.end(14.02,5.41,7.56)
    w.side(7.56,11.58,15.24)
    name=w.room(11.58,14.02,5.41,7.56,'Mail sorting room',[(4.11,18.65),(4.11,12.7),(6.68,12.7)])
    w.opening(12.7,5.41,True,1,name)
    from post162 import fit
    fit(w)
    case(w,6.50,11.91,1.55)
    # The small table lies along the registered-letter division.
    x,s=7.23,13.12
    w.nav['post174'].append(['g',x,s,.47,1.39,'Mail table'])
    w.nav['obstacles'].append(['g',s-.695,s+.695,x-.235,x+.235])
    d=Parts(w.batches,'Table174',zone(s),(x,s,w.deck(x,s,'g')))
    for u in (-.18,.18):
        for v in (-.63,.63):
            h=w.deck(x+u,s-v,'g')-d.origin.z
            d.box('deck',u,v,h-.002,.055,.055,.862-h,True)
        d.box('deck',u,0,.72,.04,1.29,.14,True)
    d.box('deck',0,0,.85,.47,1.39,.053,True)

def case(w,x,s,width):
    w.nav.setdefault('post174',[]).append(['g',x,s,width,.43,'Letter case'])
    w.nav['obstacles'].append(['g',s-.215,s+.215,x-width/2,x+width/2])
    d=Parts(w.batches,'Case174',zone(s),(x,s,w.deck(x,s,'g')))
    for sign in (-1,1):
        u=sign*(width/2-.05)
        for v in (-.16,.16):
            h=w.deck(x+u,s-v,'g')-d.origin.z
            d.box('deck',u,v,h-.003,.06,.06,.843-h,True)
    d.box('deck',0,.197,.824,width,.029,.956,True)
    for row in range(6):
        d.box('deck',0,0,.818+.186*row,width,.42,.025,True)
    for col in range(8):
        d.box('deck',(col-3.5)*(width-.022)/7,0,.82,.019,.416,.95,True)

def registered(ctx):
    from lower36 import Wing
    w=Wing(ctx,'g',1,2.21)
    w.slab(12.47,15.24,7.56,9.64)
    w.end(12.47,7.56,9.64)
    w.side(9.64,12.47,15.24)
    # Return via the narrow inboard end of the transverse sorting case.
    walk=[(6,18.65),(6,20),(7.74,20),(7.74,18.23),(6.90,18.23),
          (6.90,16.14),(8.95,16.14),(8.95,14.02)]
    name=w.room(12.47,15.24,7.56,9.64,'Registered letters',walk)
    w.opening(15.24,8.95,False,-1,name)
    leaves[-1]['registered174']=True
    case(w,8.6,12.79,1.68)
