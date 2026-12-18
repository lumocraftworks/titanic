"""F Deck dining partition. The hand-worked lateral pattern, study 287."""
from fittings import Parts

# Centre off the centreline, clear width, height. Published secondary
# estimates. Keep these fittings independent of the engine-room drops.
CENTRE=21.75*.3048
WIDTH=3*.3048
HEIGHT=6.5*.3048
TRAVEL=WIDTH+.132
OFFSET=.115

def opening(c,sign,start,end,z,routes,solid,box):
    half=WIDTH/2
    x=sign*CENTRE
    for a,b in [(start,CENTRE-half-.06),(CENTRE+half+.06,end)]:
        solid('m',c-.046,c+.046,*sorted([sign*a,sign*b]),2.59)
    box('shell','chalk',x,c,z+HEIGHT+.064,WIDTH+.12,.092,2.59-HEIGHT-.064)
    # Keep the frame, spindle and parked leaf outside the through lane.
    for hand in [-1,1]:
        u=x+hand*(half+.03)
        box('shell','iron',u,c,z,.06,.15,HEIGHT+.064)
        routes['obstacles'].append(['m',c-.075,c+.075,u-.03,u+.03])
    box('shell','iron',x,c,z+HEIGHT,WIDTH,.15,.064)
    routes['obstacles'].append(['m',c+.046,c+.275,*sorted([x+sign*half,x+sign*(half+TRAVEL+.08)])])

def slides(q,batches,deck):
    from doors29 import record,leaves
    c=q.passage['dining'][0]
    for sign,gate in [(-1,'X158'),(1,'X159')]:
        x=sign*CENTRE
        z=deck(x,c,'m')
        # The local x-axis points inboard. The viewer subtracts the
        # travel vector, parking the leaf outboard on the aft face.
        d=Parts(batches,'SaloonSlide','amidships',(x,c+OFFSET,z),(-sign,0))
        record(d,WIDTH,HEIGHT,'H bulkhead','public')
        leaves[-1].update(level='m',study=287,secondary=True,slide=TRAVEL,gate287=gate)
        half=WIDTH/2
        outer=WIDTH+.072
        d.box('iron',0,0,.019,outer,.044,HEIGHT-.006)
        # Plate ribs and the moving racks follow the door.
        for j in range(-2,3):d.box('iron',j*.209,sign*.037,.173,.027,.034,1.635,True)
        for h in [.115,1.865]:
            d.box('iron',0,sign*.046,h-.024,outer,.049,.048,True)
            for j in range(-13,14):d.box('iron',j*.036,sign*.077,h-.016,.017,.017,.032,True)
        for u in [-.35,.35]:
            d.rod('iron',(u,sign*.026,.069),(u,sign*.06,.069),.047,True,12)
            d.rod('buff',(u,sign*.06,.069),(u,sign*.07,.069),.016,True)
        f=Parts(batches,'SaloonGuide','amidships',(x,c,z),(-sign,0))
        for h in [.004,HEIGHT+.017]:
            f.box('iron',-TRAVEL/2,sign*OFFSET,h,outer+TRAVEL+.082,.12,.014)
        # Fixed frame bolts, pinions and spindle. The upper drive
        # disappears at the lining. The wrench remains in its clip.
        for u in [-half-.03,half+.03]:
            for j in range(9):f.rod('buff',(u,-sign*.074,.13+j*.216),(u,-sign*.085,.13+j*.216),.013,True,6)
        U=-half-.048;V=sign*.244
        f.rod('iron',(U,V,.058),(U,V,2.412),.017,True)
        for h in [.115,1.865]:
            f.rod('buff',(U,V,h-.032),(U,V,h+.032),.049,True,12)
        f.rod('buff',(U,V,.245),(U,V,.292),.033,True,6)
        for h in [2.10,2.31]:
            f.box('iron',U-.115,sign*.16,h,.04,.24,.043,True)
            f.box('iron',U-.055,V,h,.18,.055,.043,True)
        a=half+.094
        f.rod('iron',(a,-sign*.092,.68),(a,-sign*.092,1.11),.013,True)
        for j in [-1,1]:
            f.pipe('iron',[(a,-sign*.092,1.11),(a+j*.04,-sign*.092,1.14),(a+j*.04,-sign*.092,1.19)],.012,True)
        for h in [.75,1.02]:f.box('buff',a,-sign*.078,h,.056,.07,.022,True)
