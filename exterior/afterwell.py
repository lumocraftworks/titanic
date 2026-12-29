"""Return stair in the second-class entrance at the forward end of the aft well."""
def corner618():
    # 14b, C strip. The curve joins the 110 and 120 mm wall bands.
    from math import cos,sin,pi
    for i in range(7):
        a=i*pi/12
        u,v=sin(a),-cos(a)
        yield 8.55+.30*u,160.805+.30*v,u,v,.055+.005*i/6

def entrance(q,routes,area,solid,box,face,width):
    # The B deck ends at the outer stairs, but runs on over the C entrance.
    # Carry the covered walks round the library to the lift stair.
    def block(level,a,b,l,r):
        routes['obstacles'].append([level,a,b,l,r])
    def wall(level,a,b,l,r,h=2.75):
        # Keep the tops of the houses below the walking surface on B.
        solid(level,a,b,l,r,min(h,-q.levels['C']-.016) if level=='C' else h)
    area('C',157.85,182.88,-13.02,13.02)
    for i in range(24):
        a,b=[157.8+k*(182.88-157.8)/24 for k in (i,i+1)]
        if a<161.5:
            for side in [-1,1]:
                face('shell','deck',[(side*x,s,q.levels['C']) for x,s in
                     [(3,a),(width(a),a),(width(b),b),(3,b)]][::side])
            if b>161.5:box('shell','deck',0,(161.5+b)/2,q.levels['C']-.12,6,b-161.5,.12)
            continue
        for j in range(-6,6):
            face('shell','deck',[(width(s)*x/6,s,q.levels['C'])
                 for s,x in [(a,j),(a,j+1),(b,j+1),(b,j)]])
    end=width(157.95)-.04
    # Passenger doors through the class division are built with the
    # matching first-class alley walls in passenger.rooms.
    from surgery613 import OUT
    wall('C',157.8,157.95,-end,-8.85)
    wall('C',157.8,157.95,OUT,end)
    library_end=q.secondClass['library'][1]
    area('M',157.9,159.5,-3,3)
    box('shell','deck',0,158.7,q.levels['M']-.12,6,1.6,.12)
    block('C',157.9,161.29,-3,3)
    for sign in (-1,1):
        wall('C',157.95,160.56,*sorted([sign*3,sign*3.12]))
        wall('C',160.45,160.56,*sorted([sign*3,sign*8.55]))
        z=q.levels['C']
        previous=None
        for x,s,u,v,w in corner618():
            pair=[(sign*(x+t*u),s+t*v) for t in (-w,w)]
            if previous:
                a,b=previous
                c,d=pair
                X,S=zip(a,b,c,d)
                block('C',min(S),max(S),min(X),max(X))
                for j,k in ((a,c),(d,b)):
                    face('shell','chalk',[(*j,z),(*k,z),(*k,-.016),(*j,-.016)][::sign])
                for height,order in ((z,-sign),(-.016,sign)):
                    face('shell','chalk',[(*p,height) for p in (b,a,c,d)][::order])
            previous=pair
        wall('C',160.56,161.58,*sorted([sign*3,sign*3.12]))
        left=160.805
        for s in q.libraryDoors:
            wall('C',left,s-.59,sign*8.85-.06,sign*8.85+.06)
            box('shell','chalk',sign*8.85,s,-.59,.12,1.18,.59)
            left=s+.59
        wall('C',left,165.9,sign*8.85-.06,sign*8.85+.06)
        for s in [166.7,169.4]:
            box('after','chalk',sign*(width(s)-.1),s,-2.61,.07,1.31,1.94)
            for j in [-1,1]:
                box('after','iron',sign*(width(s)-.15),s+j*.62,-2.61,.09,.06,1.94)
            box('after','iron',sign*(width(s)-.15),s,-.7,.09,1.31,.08)
    # Keep the approach to the after stair open through the library doors.
    area('B',182.88,183.18,-2.89,2.89)
    area('I',184.70,186.35,-2.85,2.85)
    box('shell','deck',0,185.775,q.levels['I']-.13,5.8,2.15,.13)
    block('C',184.7,187.45,-3,3)
    # Starboard descends, port rises.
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
        for a,b in [(7.25,11.42),(12.61,width(182.88)-.015)]:
            wall('C',182.82,182.88,*limits(a,b))
        box('shell','chalk',side*12.015,182.85,-.63,1.19,.06,.63)
        for x in [11.42,12.61]:
            box('after','chalk',side*x,182.85,-2.7432,.076,.18,2.15)
        for i in range(-6,7):
            s=170.62+i*1.84
            # Fit the channel to the changing house and hull breadths.
            inner=8.84 if s<library_end else 7.24
            outer=width(s)-.048
            for z,b,h in [(-.24,.019,.249),(-.254,.095,.018),(-.022,.095,.018)]:
                box('after','chalk',side*(inner+outer)/2,s,z,outer-inner,b,h)
            for u in [s-.027,s+.027]:
                face('after','chalk',[(side*x,u,z) for x,z in
                     [(outer,-.24),(outer-.36,-.24),(outer,-.49)]])
            box('after','chalk',side*(outer-.014),s,-.49,.029,.095,.47)
        for level,x,a,b,lo,hi in [('C',7.25,library_end,183.36,181.12,182.32),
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
