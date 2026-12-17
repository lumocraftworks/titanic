"""Comparative G plate. Station fits from K, L and M. See study 39."""
from fittings import Parts
from skin import zone

def shelf(w,a,b,u):
    # Provisional stock racks. Preserve the full aisle beside the uprights.
    w.nav['obstacles'].append(['i',a,b,*w.bounds(u-.23,u+.23)])
    d=Parts(w.batches,'StoresRack',zone((a+b)/2),(w.x(u),(a+b)/2,w.deck(w.x(u),(a+b)/2,w.k)))
    for end in [-1,1]:
        for side in [-1,1]:
            d.box('iron',side*.2,end*((b-a)/2-.03),0,.035,.04,1.78,True)
    for z in [.14,.65,1.16,1.67]:
        d.box('deck',0,0,z,.43,b-a,.038,True)
        d.box('iron',-w.hand*.21,0,z+.04,.018,b-a,.052,True)

def turbine(ctx,hand):
    from services64 import cold_rooms
    from lower36 import Wing
    w=Wing(ctx,'i',hand,2.18)
    cold_rooms(w)
    a,m=145.8,158.422
    lane=11.09
    mid=sum(w.q.provisions37[2:4])/2
    # Leave the discharge recess forward of each store out of the walk.
    w.slab(a,m,10.51,11.71)
    w.side(10.51,a,m)
    w.end(a,10.51,11.71)
    w.slab(m,158.71,10.51,11.71)
    for u in (10.51,11.71):w.side(u,m,158.71)
    w.end(m,10.51,lane-.46);w.end(m,lane+.46,11.71)
    w.opening(m,lane,False,-1,'G Deck · Service division',.92)
    if hand<0:
        w.slab(158.71,159.51,mid,11.71)
        w.end(158.71,mid,10.51)
        w.end(159.51,mid,11.71)
        w.side(11.71,158.71,159.51)
        start=[(3.95,159.1),(lane,159.1)]
        # Dry stock bays share the flour room's casing-side approach.
        groups=[(a,151.1,'Dry stores'),(151.18,m,'Flour store')]
    else:
        w.slab(158.71,159.89,-3.09,11.71)
        w.end(158.71,-3.09,2.1)
        w.end(158.71,2.1,10.51)
        w.end(159.89,2.1,11.71)
        w.side(11.71,158.71,159.89)
        start=[(-3.95,159.29),(lane,159.29)]
        groups=[(a,149.52,'Electrical store'),(149.6,m,'Stewards’ store')]
    w.path(start+[(lane,a+.65)])
    for u,v,label in groups:
        w.row(u,v,11.71,13.32,1,label,start,lane)
        if v<m:w.side(11.71,v,v+.08)
        shelf(w,u+.24,v-.24,13.01)

def engineers(ctx,hand):
    from lower36 import Wing
    w=Wing(ctx,'i',hand,2.18)
    a,b=120.36,140.7
    # Store boundary about 86 of 318 pixels aft of K.
    seam=a+(b-a)*86/318
    w.slab(a,b,10.51,11.71)
    from engineering37 import shop_landing
    shop_landing(w,a,b)
    for s in [a,b]:w.end(s,10.51,11.71)
    start=[(11.09,121.05)]
    w.row(a,seam,11.71,13.44,1,'Engineer store',start,11.09)
    # Swing against the forward partition so the open door does not bisect
    # the working aisle between tanks or benches and the inboard wall.
    u=seam+.08
    t=u+.65
    w.slab(u,b,11.71,13.44)
    w.side(13.44,u,b)
    for s in (u,b):w.end(s,11.71,13.44)
    w.side(11.71,u,t-.43)
    w.side(11.71,t+.43,b)
    label=w.room(u,b,11.71,13.44,'Oil and paint stores' if hand<0 else 'Workshop',
                 start+[(11.09,t),(12.13,t),(12.13,b-.49)])
    w.opening(t,11.71,True,1,label)
    w.side(11.71,seam,seam+.08)
    shelf(w,a+.28,seam-.28,13.13)
    if hand<0:
        shelf(w,130.0,134.5,13.13)
        # Paired oil vessels and rear connections, inferred from plan symbols.
        for s in [127.1,128.55,136.4,137.85]:
            d=Parts(w.batches,'OilVessel',zone(s),(-12.91,s,w.deck(-12.91,s,w.k)))
            w.nav['obstacles'].append(['i',s-.41,s+.41,-13.32,-12.5])
            # Load-bearing foot ring and a backing flange at the partition.
            d.rod('port',(0,0,-.025),(0,0,.105),.32,n=20)
            d.rod('iron',(-.45,0,1.75),(-.51,0,1.75),.088,True,12)
            d.rod('iron',(0,0,.09),(0,0,1.39),.37,n=20)
            for z in [.09,.39,1.12,1.38]:d.rod('port',(0,0,z),(0,0,z+.045),.39,True,20)
            d.pipe('iron',[(0,0,1.4),(0,0,1.67),(-.08,0,1.75),(-.47,0,1.75)],.038,True)
    else:
        for a in (127,131.6,136.2):
            d=Parts(w.batches,'WorkshopBench',zone(a),(12.94,a+1.6,w.deck(12.94,a+1.6,w.k)))
            w.nav['obstacles'].append(['i',a,a+3.2,12.55,13.33])
            from services64 import machine_tools
            if a==127:
                machine_tools(d)
            else:
                from shop144 import tools
                tools(d,a==131.6)
            d.box('deck',0,0,.81,.77,3.2,.074)
            for y in (-1.46,0,1.46):
                for x in (-.3,.3):d.box('iron',x,y,0,.064,.064,.81,True)
                d.box('iron',0,y,.21,.66,.055,.072,True)
            d.box('iron',.31,0,.88,.05,3.2,.12,True)
            if a!=131.6:
                # Retain the earlier vise study beside the shorter tools.
                d.rod('iron',(-.16,.43,.884),(-.16,.43,.964),.119,True,16)
                for x in [-.3,-.12]:d.box('iron',x,.43,.956,.055,.16,.122,True)
                d.rod('buff',(-.35,.43,.984),(-.07,.43,.984),.022,True)
            # Keep all joinery inside the bench footprint.
            d.box('deck',0,0,.28,.61,2.94,.048,True)
            for y in [-.73,.73]:
                d.box('deck',0,y,.55,.62,1.36,.26,True)
                d.box('deck',-.332,y,.565,.045,1.32,.212,True)
                d.pipe('iron',[(-.35,y-.1,.674),(-.383,y-.1,.674),
                               (-.383,y+.1,.674),(-.35,y+.1,.674)],.011,True)
                d.box('iron',0,y,.8,.68,1.38,.02,True)

    w.path(start+[(11.09,140.14)])
