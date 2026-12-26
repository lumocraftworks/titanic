"""Auxiliary set terminations and turbine exhaust stiffening. See study 381."""
from math import cos,sin,tau

def heads(p,side,bores):
    # Local u runs aft. Bring the leads outboard, clear of the control aisle.
    p.box('iron',-.755,.492*side,.52,.335,.134,.28,True)
    p.box('port',-.755,.475*side,.8,.356,.185,.028,True)
    for u in (-.84,-.67):
        p.rod('buff',(u,side*.552,.668),(u,side*.625,.668),.047,True,8)
        p.pipe('port',[(u,side*.625,.668),(u,side*.684,.668),
               (u,side*.721,.656),(u,side*.748,.626),
               (u,side*.756,.587),(u,side*.756,.04)],.016,True,8)
        p.rod('iron',(u,side*.756,0),(u,side*.756,.066),.048,True,8)
    # One bolted cleat ties the drops back to the bed.
    p.box('iron',-.755,side*.622,.066,.26,.25,.041,True)
    p.box('port',-.755,side*.764,.056,.264,.036,.061,True)
    for u in (-.864,-.646):
        p.rod('buff',(u,side*.78,.086),(u,side*.8,.086),.015,True,6)
    for i,bore in enumerate(bores):
        u=.18+i*.57
        for k in range(8):
            a=(k+.5)*tau/8
            r=bore/2+.049
            x,y=u+r*cos(a),r*sin(a)
            p.rod('iron',(x,y,1.51),(x,y,1.537),.015,True,6)
        # Crankcase inspection covers, fixed starboard on both sets in 372.
        p.rod('iron',(u,.378,.66),(u,.386,.66),.107,True,10)
        for k in range(6):
            x,z=u+.132*cos(tau*k/6),.66+.132*sin(tau*k/6)
            p.rod('buff',(x,.378,z),(x,.398,z),.012,True,6)

def exhaust(q,batches):
    from fittings import Parts
    d=Parts(batches,'Eduction381','after',(0,q.plant['turbine'],q.keel))
    # Pick up the two inclined faces of each existing Eduction100 branch.
    # Workshop fig. 58 is a type reference, not a bolt or rib schedule.
    for sign in (-1,1):
        for y in (-1.67,1.67):
            # Two deep ribs follow the break from the inclined trunk to the elbow.
            for off in (-.27,.27):
                for a,b in [((3.11,7.90),(3.87,10.11)),((3.87,10.11),(4.44,10.27))]:
                    d.girder('iron',(sign*a[0],y+off,a[1]),(sign*b[0],y+off,b[1]),.071,.095,True)
            for edge in (-1,1):
                for dz in (-.24,.24):
                    d.girder('iron',(sign*3.11,y+edge*.704,7.18+dz),
                            (sign*3.87,y+edge*.739,9.38+dz),.071,.095,True)
            # Narrow paired flanges below the ribbed section.
            for x in (3.066,3.13):
                d.box('iron',sign*x,y,6.37,.061,1.61,1.665,True)
            for edge in (-1,1):
                for k in range(-2,3):
                    Y=y+edge*.761
                    h=7.18+.31*k
                    d.rod('buff',(sign*3.014,Y,h),(sign*3.18,Y,h),.024,True,6)
