"""Study 370. Comparative plan, two doors flanking a closed centre enclosure."""
from math import pi

FRONT=217.0
REAR=220.0
STEP=219.30
SIDE=3.56
TAIL=3.02
CORE=1.08
DOOR=2.29
W=.70
def rooms():
    for k,side in [(-1,'port'),(1,'starboard')]:
        yield k,'Third-class stern cabin · '+side

def install(q,nav,box,batches,deck):
    from fittings import Parts
    from third104 import edge,hardware
    from berths59 import stack,wash
    import baths378
    from support349 import END
    z=q.levels['V']
    H=q.levels['C']-z-.11
    nav.update(routes370=[],rooms370=[],starts370=[],fit370=[])
    def block(l,r,a,b,h=0,t=H,mat='chalk'):
        box('shell',mat,(l+r)/2,(a+b)/2,z+h,r-l,b-a,t)
    # The old C to E ladder passes through D. Keep the opening and no D stop.
    block(-CORE,CORE,215.98,216.06)
    block(-.66,.66,END-.04,END+.04)
    for k,name in rooms():
        def edges(l,r):return sorted((k*l,k*r))
        def area(l,r,a,b):
            nav['areas'].append(['V',a,b,*edges(l,r)])
        def wall(l,r,a,b):
            nav['obstacles'].append(['V',a,b,*edges(l,r)])
            block(*edges(l,r),a,b)
        def floor(x,s):return deck(x,s,'V')
        # The forward end of the side return is part of the older D slab.
        for a,b,r in [(END,STEP,SIDE),(STEP,REAR,TAIL)]:
            block(*edges(CORE,r),a,b,-.115,.115,'deck')
        block(*edges(.66,CORE),END,216.02,-.115,.115,"deck")
        wall(.62,.70,END,216.02)
        wall(.66,CORE,215.98,216.06)
        wall(CORE-.04,CORE+.04,216.02,REAR)
        wall(SIDE-.04,SIDE+.04,END,STEP)
        wall(TAIL,SIDE,STEP-.04,STEP+.04)
        wall(TAIL-.04,TAIL+.04,STEP,REAR)
        wall(CORE,TAIL,REAR-.04,REAR+.04)
        # Allow the turn to start before the ladder screen.
        area(.66,1.78,END-.35,215.98)
        area(CORE,SIDE,END,STEP)
        area(CORE,TAIL,STEP,REAR)
        for l,r in [(CORE,DOOR-.39),(DOOR+.39,SIDE)]:
            wall(l,r,FRONT-.04,FRONT+.04)
        block(*edges(DOOR-.39,DOOR+.39),FRONT-.04,FRONT+.04,2.04,H-2.04)
        x=k*DOOR
        origin=(x,FRONT,floor(x,FRONT))
        entrance(batches,nav,k,name,origin,370,-k)
        # Two opposed pairs. Local positive v points to the aisle.
        def part(kind,u,s,w,d,axis):
            X=u*k
            centre=s-.15 if kind=='BasinMirror' else s
            nav['fit370'].append([name,kind,X,centre,w,d])
            nav['obstacles'].append(['V',centre-d/2,centre+d/2,X-w/2,X+w/2])
            return Parts(batches,kind+'370','stern',(X,s,floor(X,s)),axis)
        for sign,u in [(1,1.49),(-1,3.15)]:
            s=218.205
            dy=k*sign
            t=part('Berth',u,s,.64,1.95,(0,dy))
            stack(t,lambda a,b:floor(k*u+b*dy,s+a*dy)-t.origin.z,dy,baths378.web)
            edge(batches,t.origin,(0,dy),'BerthEdge374')
        basin=part('BasinMirror',2.26,219.85,.65,.48,(1,0))
        wash(basin)
        hardware(basin,.11)
        baths378.waste(basin)
        for a,b,r in [(FRONT,STEP,SIDE),(STEP,REAR,TAIL)]:
            nav['rooms370'].append([name,a,b,*edges(CORE,r)])
        nav['starts370'].append(['PEAK370'+('P' if k<0 else 'S'),name,x,217.92,pi,-.32])
        nav['routes370'].append([[k*u,s,'V'] for u,s in [(1.10,215.2),(1.10,215.52),(1.41,215.52),(1.41,216.43),(DOOR,216.43),(DOOR,217.92),(DOOR,219.08)]])

def entrance(batches,nav,k,name,origin,study,turn,axis=None):
    from fittings import Parts
    from doors29 import record,leaves
    leaf=Parts(batches,'TandemLeaf331','stern',origin,axis or (k,0))
    record(leaf,W,2.025,name,'public')
    leaves[-1].update(study=study,level='V',turn=turn)
    nav['leaves'].append(leaves[-1])
    frame=Parts(batches,'PeakFrame370','stern',origin,axis or (k,0))
    leaf.box('deck',0,0,.024,W,.042,2.001,True)
    for j in [-1,1]:
        frame.box('chalk',j*.375,0,0,.042,.116,2.04,True)
        for h in [.11,.82,1.91]:
            leaf.box('deck',0,j*.024,h,W-.04,.012,.058,True)
        for u in [-.29,.29]:
            leaf.box('deck',u,j*.024,.12,.048,.012,1.83,True)
        leaf.box('buff',.255,j*.032,.912,.062,.012,.169,True)
        leaf.rod('buff',(.255,j*.03,1),(.255,j*.081,1),.018,True,8)
        leaf.rod('buff',(.255,j*.081,1),(.15,j*.081,1),.014,True,8)
    frame.box('chalk',0,0,2.025,.826,.116,.084,True)
