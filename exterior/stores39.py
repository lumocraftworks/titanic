"""Comparative G plate. Station fits from K, L and M. See study 39."""
from math import ceil
from fittings import Parts
from skin import zone

def support(w,d,x,y,rack=False):
    # Rigid shelves and machine beds stand on individual fitted feet.
    # Local y points forward. Keep the 1.5 mm seat inside the actual deck.
    X,S,Z=d.origin
    z=w.deck(X+x,S-y,w.k)-Z
    head,post,width,depth=(1.78,.035,.074,.08) if rack else (.81,.064,.108,.11)
    d.box('iron',x,y,z-.0015,width,depth,.026,True)
    d.box('iron',x,y,z+.019,post,post,head-z-.019,True)
    for sign in (-1,1):
        u=x+sign*(width+post)/4
        d.rod('iron',(u,y,z+.023),(u,y,z+.032),.007,True,6)

def shelf(w,a,b,u):
    w.nav.setdefault('stores166',[]).append([w.k,w.x(u),(a+b)/2,.46,b-a,'Stock rack'])
    # Provisional stock racks. Preserve the full aisle beside the uprights.
    w.nav['obstacles'].append(['i',a,b,*w.bounds(u-.23,u+.23)])
    d=Parts(w.batches,'StoresRack',zone((a+b)/2),(w.x(u),(a+b)/2,w.deck(w.x(u),(a+b)/2,w.k)))
    spans=ceil((b-a-.086)/1.4)
    for j in range(spans+1):
        y=(b-a-.086)*(j/spans-.5)
        for side in (-1,1):
            support(w,d,side*.189,y,True)
        for z in (.14,.65,1.16,1.67):
            d.box('iron',0,y,z-.03,.396,.033,.03,True)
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
        from provision516 import landing
        landing(w)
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
    class EngineWing(Wing):
        def piece(self,a,b,l,r,z,h,mat='chalk'):
            # The last 700 mm lie on a different sheer. Carry the break
            # through the room, alley slabs and their boundary walls.
            for s,_ in self.q.sheer:
                if a<s<b:
                    super().piece(a,s,l,r,z,h,mat)
                    a=s
            super().piece(a,b,l,r,z,h,mat)
    w=EngineWing(ctx,'i',hand,2.18)
    a,b=120.36,140.7
    # Study 192. Re-register the two transverse store divisions at
    # column 514 relative to K (688) and L (54) on the G comparison.
    seam=round(120.0172+(688-514)*21.0312/(688-54),2)
    # Study 200. Reallocate the port width between the casing and the
    # surveyed hull. Retain the starboard workshop offsets and stair axes.
    inner,outer,lane=(11.26,13.70,10.89) if hand<0 else (11.71,13.44,11.09)
    w.slab(a,b,10.51,inner)
    from engineering37 import shop_landing
    shop_landing(w,a,b)
    for s in [a,b]:w.end(s,10.51,inner)
    start=[(lane,121.05)]
    # One shared partition. Approach the stores from the working bays
    # instead of cutting another pair of openings off the inspection alley.
    from doors29 import leaves
    u=seam
    t=126.59
    centre=12.86
    w.slab(a,seam,inner,outer)
    for x in (inner,outer):w.side(x,a,seam)
    w.end(a,inner,outer)
    w.end(seam,inner,centre-.43)
    w.end(seam,centre+.43,outer)
    store=start+[(lane,t),(centre,t),(centre,seam-1.18),(12.37,seam-1.18),(12.37,123.11)]
    name=w.room(a,seam,inner,outer,'Engineer store',store)
    # Fit the leaf into the store to clear the adjacent moving door.
    w.opening(seam,centre,False,-1,name)
    # Seat the level sill on the cambered G slab at its outboard end.
    x=w.x(centre)
    seat=Parts(w.batches,'StoreSeat192',zone(seam),(x,seam,w.deck(x,seam,w.k)),(hand,0))
    seat.box('iron',0,.075,-.009,.985,.18,.010,True)
    bay='Oil and paint stores' if hand<0 else 'Workshop'
    leaves[-1]['via192']='G Deck · '+bay
    w.slab(u,b,inner,outer)
    w.side(outer,u,b)
    w.end(b,inner,outer)
    w.side(inner,u,t-.43)
    # Plate V shows no second alley alongside the brine room.
    # Stop the fitted divider at the after end of the last oil group.
    w.side(inner,t+.43,135.0 if hand<0 else b)
    oil_path=[(12.45,t),(12.45,135.31)]
    shop_path=[(12.13,t),(12.13,b-.49)]
    label=w.room(u,b,inner,outer,bay,
                 start+[(lane,t)]+(oil_path if hand<0 else shop_path))
    w.opening(t,inner,True,1,label)
    # Clear the landing inside the opening before returning to the rack.
    shelf(w,a+.28,seam-1.55,13.13)
    if hand<0:
        # The three paired symbols face the passage from the casing side.
        # Leave a dogleg behind them to reach the brine room end of the bay.
        from brine196 import fit as brine_room
        turn=(lane,oil_path[-1][1])
        w.path([oil_path[-1],turn])
        brine_room(w,b,outer,turn)
        from paint200 import fit as paint_room
        paint_room(w,outer)
        from oil166 import tanks
        tanks(w)
    else:
        for a in (127,131.6,136.2):
            w.nav['stores166'].append([w.k,12.94,a+1.6,.78,3.2,'Workshop bench'])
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
                for x in (-.3,.3):support(w,d,x,y)
                d.box('iron',0,y,.21,.66,.055,.072,True)
            d.box('iron',.31,0,.88,.05,3.2,.12,True)
            if a!=131.6:
                # Retain the earlier vise study beside the shorter tools.
                d.rod('iron',(-.16,.43,.884),(-.16,.43,.964),.119,True,16)
                for x in [-.3,-.12]:d.box('iron',x,.43,.956,.055,.16,.122,True)
                d.rod('buff',(-.35,.43,.984),(-.07,.43,.984),.022,True)
                # Hand screw and captive sliding bar, inside the vise envelope.
                d.rod('iron',(-.378,.43,.984),(-.335,.43,.984),.034,True,12)
                d.rod('buff',(-.357,.263,.954),(-.357,.597,1.014),.01,True,10)
                for y,z in [(.263,.954),(.597,1.014)]:
                    d.rod('iron',(-.357,y-.009,z),(-.357,y+.009,z),.018,True,12)
                for x in [-.3,-.12]:
                    d.box('iron',x,.43,1.078,.059,.17,.023,True)
            # Keep all joinery inside the bench footprint.
            d.box('deck',0,0,.28,.61,2.94,.048,True)
            for y in [-.73,.73]:
                # Runner pairs meet the legs and carry the drawer bottoms.
                for x in (-.272,.272):
                    d.box('iron',x,y,.515,.051,1.46,.035,True)
                d.box('deck',0,y,.55,.62,1.36,.26,True)
                d.box('deck',-.332,y,.565,.045,1.32,.212,True)
                d.pipe('iron',[(-.35,y-.1,.674),(-.383,y-.1,.674),
                               (-.383,y+.1,.674),(-.35,y+.1,.674)],.011,True)
                d.box('iron',0,y,.8,.68,1.38,.02,True)

    w.path(start+[(lane,140.14)])
