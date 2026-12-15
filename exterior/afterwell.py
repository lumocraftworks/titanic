"""Return stair in the second-class entrance at the forward end of the aft well."""
def entrance(q,routes,area,solid,box,face):
    # The B deck ends at the outer stairs, but runs on over the C entrance.
    # Limit the working C promenade to the aft bay next to the library.
    def block(level,a,b,l,r):
        routes['obstacles'].append([level,a,b,l,r])
    def wall(level,a,b,l,r,h=2.75):
        solid(level,a,b,l,r,h)
    area('C',178.65,182.88,-13.15,13.15)
    for x in range(-6,6):
        box('shell','deck',(x+.5)*2.22,180.765,-2.8732,2.22,4.23,.13)
    # Forward boundary of the limited C model. Library and No. 4 hatch envelopes.
    wall('C',178.65,179.38,-7.25,7.25)
    area('B',182.88,183.18,-2.89,2.89)
    area('I',184.70,186.35,-2.85,2.85)
    box('shell','deck',0,185.775,q.levels['I']-.13,5.8,2.15,.13)
    block('C',184.7,187.45,-3,3)
    block('C',183.18,184.7,.8,3)
    block('C',183.18,184.7,-.85,.85)
    box('shell','deck',0,183.03,-.13,5.96,.30,.13)
    box('shell','deck',0,183.94,-.13,1.64,1.52,.13)
    box('shell','deck',0,186.91,-.13,5.96,.50,.13)
    # Upper entrance house on B and the access doors to the sheltered walk on C.
    wall('B',178.72,178.84,-3.05,3.05)
    box('shell','chalk',0,187.06,0,6.06,.12,2.75)
    box('shell','chalk',0,187.22,-2.80,7.8,.14,2.82)
    for side in (-1,1):
        def limits(l,r):return sorted([side*l,side*r])
        wall('C',178.65,179.98,*limits(7.25,9.86),.74)
        for level,x,a,b,lo,hi in [('C',7.25,178.65,183.36,181.12,182.32),
                                  ('B',3,178.72,187.12,180.48,181.83)]:
            l,r=limits(x-.065,x+.065)
            for start,end in [(a,lo),(hi,b)]:wall(level,start,end,l,r)
            box('shell','chalk',side*x,(lo+hi)/2,q.levels[level]+2.16,.13,hi-lo,.59)
        # Outer C store wall tapers aft. Keep its collision boundary with the wall.
        for (a,l),(b,r) in zip(q.wellReturn,q.wellReturn[1:]):
            face('shell','chalk',[(side*l,a,-2.8),(side*r,b,-2.8),(side*r,b,0),(side*l,a,0)])
            face('shell','deck',[(side*2.98,a,0),(side*2.98,b,0),(side*r,b,0),(side*l,a,0)][::side])
            routes.setdefault('returns',[]).append([side,a,b,l,r])
        wall('C',183.3,187.2,*limits(2.9,3.04))
        wall('C',183.30,183.43,*limits(2.9,7.25))
        box('shell','chalk',side*2.93,184.97,-.13,.14,3.58,.13)
        # Landing rails around the well, leaving the starboard descent free.
        for h in [.5,1]:
            box('shell','iron',side*.83,183.94,h,.054,1.52,.055)
            box('shell','iron',side*1.45,186.68,h,2.90,.06,.055)
            box('shell','iron',side*.415,184.70,h,.83,.055,.055)
            if side<0:box('shell','iron',-1.85,183.18,h,2.05,.055,.06)
        for x in (.02,1.45,2.87):
            if side>0 or x>1:box('shell','iron',side*x,186.68,0,.06,.06,1.03)
        for u in [183.18,184.7]:box('shell','iron',side*.83,u,0,.06,.06,1)
    # Block the mouths of the non-walkable well at the two approach decks.
    block('B',183.18,186.6,-2.92,.83)
    # Plan separates No. 5 and No. 6 by a central electric winch.
    for a,b,w in q.afterHatches:
        solid('C',a,b,-w,w,.86,'iron','stern')
        box('stern','deck',0,(a+b)/2,-1.91,2*w+.06,b-a+.06,.07)
    solid('C',191.35,193.34,-.74,.74,.92,'iron','stern')
