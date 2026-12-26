"""Study 409. Unlabelled compartment outboard of the starboard E stair."""
from math import cos, sin, tau
from lower36 import Wing

FORE=10.24
DOOR=12.9114
AXIS=8.88
SIDE=11.08
HEAD=2.38

def install(q,nav,box,batches,deck,face,skin,register,sheer,absolute):
    w=Wing((q,nav,box,batches,deck,face),'E',1,HEAD)
    # Preserve the staircase wall and the gangway slab's forward edge.
    w.slab(FORE,DOOR+.037,7.83,SIDE)
    w.end(FORE,7.87,SIDE+.035)
    w.area(DOOR-.15,DOOR+.15,AXIS-.43,AXIS+.43)
    nav['obstacles'].append(['E',FORE,DOOR,SIDE,SIDE+.035])
    label=w.room(FORE,DOOR,7.83,SIDE,'Starboard gangway compartment',
                 [(AXIS,14.32),(AXIS,11.32),(10.56,11.32)])
    w.opening(DOOR,AXIS,False,-1,label)
    # Keep the existing hull cuts and the three panes. Terminate each
    # reveal at the outer rim of its 24-sided study 244 collar.
    ports=[p for p in register['starboard']['ports'] if FORE<p[0]<DOOR and -8<p[1]<-6]
    assert [p[0] for p in ports]==[10.70,10.75,12.55],ports
    split=11.64
    cells=[(FORE,split,0,1.10),(FORE,split,1.10,HEAD),(split,DOOR,0,HEAD)]
    reveals(ports,cells,SIDE,q,skin,sheer,deck,absolute)

def reveals(ports,cells,side,q,skin,sheer,deck,absolute,*,offsets=None):
    from passage import height
    for (s,h,D),(a,b,lo,hi) in zip(ports,cells):
        z=sheer(s)+h
        shift=(offsets or {}).get(s,0)
        r=1.14*.383*D
        rows=[]
        for i in range(24):
            u,v=cos(i*tau/24),sin(i*tau/24)
            size=max(abs(u),abs(v))
            station=(a+b)/2+(b-a)/2*u/size
            edge=(side,station,deck(side,station,'E')+height(q,station)-q.levels['E']+(lo+hi+(hi-lo)*v/size)/2)
            lip=(skin.x(s+r*u,z+r*v)-.036,s+r*u,z+r*v)
            assert lip[0]>side+.05
            def rim(R,depth):return side-depth,s+shift+R*u,z+R*v
            rows.append([lip,rim(r+.020,0),rim(r+.028,.014),rim(r+.047,0),edge])
        for left,right in zip(rows[-1:]+rows[:-1],rows):
            for j,material in enumerate(('chalk','iron','iron','chalk')):
                absolute(material,[left[j],left[j+1],right[j+1],right[j]])
