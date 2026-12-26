"""Comparative F ranges abaft D. Preserve the numbered room and door slots."""
from berths59 import wash
from casing492 import D,E,LANE,WIDTH,station as B
from court131 import berth
from fittings import Parts
from third104 import hardware

INNER=6.07
DIV=8.17
FORE=11.47
AFT=12.34


def build(w):
    j=w.hand
    assert len(w.nav['lowerRooms'])==(257 if j<0 else 269)
    w.slab(D,B(6),5.75,FORE)
    w.slab(B(6),E,5.75,AFT)
    w.side(FORE,D,B(6))
    w.end(B(6),FORE,AFT)
    w.side(AFT,B(6),E)
    w.end(E,6 if j<0 else 5.75,AFT)
    w.end(D,5.75,FORE)
    # The outer wedge at D has no established entrance on this side.
    w.side(DIV,D,B(1))
    w.end(B(1),DIV if j>0 else INNER,FORE)
    w.end(B(2),DIV,FORE)
    w.end(B(4),INNER,DIV)
    w.end(B(9),INNER,AFT)
    w.end(B(14),INNER,AFT)
    for a,b in [(2,6),(7,11),(12,17)]:
        w.side(INNER,B(a),B(b))
        w.side(DIV,B(a),B(b))

    def part(name,u,s,dx,ds):
        x=w.x(u)
        z=w.deck(x,s,w.k)+w.z(s)-w.q.levels[w.k]
        return Parts(w.batches,name,'bridge',(x,s,z),(dx,ds))

    def obstacle(key,u,s,width,length):
        x=w.x(u)
        w.nav.setdefault(key,[]).append([w.k,x,s,width,length])
        w.nav['obstacles'].append([w.k,s-length/2,s+length/2,x-width/2,x+width/2])

    def stack(u,s,guard,along=False):
        dx,ds=(0,j) if along else (-guard,0)
        p=part('PermanentBerth496',u,s,dx,ds)
        def floor(x,t):return w.deck(x,t,w.k)+w.z(t)-w.q.levels[w.k]
        berth(w,p,dx,ds,-j if along else -j*dx,1.95,.59,floor,edge='PermanentEdge496')
        obstacle('fit496',u,s,.59 if along else 1.95,1.95 if along else .59)

    start=[(4.43,23.10),(LANE,23.10),(LANE,B(1.5))]
    room='Third-class permanent room'
    def door(a,b,l,r,u,s,direction,stop,label=room):
        w.end(s,l,u-WIDTH/2)
        w.end(s,u+WIDTH/2,r)
        branch=s-direction*.4572
        path=start+([(LANE,branch)] if abs(branch-B(1.5))>.001 else [])+[(u,branch),(u,stop)]
        if a==D:path.append((7.73,stop))
        name=w.room(a,b,l,r,label,path)
        w.opening(s,u,False,direction,name,WIDTH)

    # Keep the narrow unassigned pair on this side of D provisional.
    neck='Forward compartment beside D'
    if j<0:
        s=B(.5)
        w.side(INNER,D,s-WIDTH/2)
        w.side(INNER,s+WIDTH/2,B(1))
        name=w.room(D,B(1),INNER,DIV,neck,start+[(5.65,B(1.5)),(5.65,s),(7.12,s)])
        w.opening(s,INNER,True,1,name,WIDTH)
    else:
        w.side(INNER,D,B(1))
        door(D,B(1),INNER,DIV,7.12,B(1),-1,B(.5),neck)

    # Keep the historic schedule order while distinguishing the long
    # forward room from the two shorter rooms on its inboard wall.
    for i,(n,d) in enumerate([(2,1),(6,-1),(7,1),(11,-1),(12,1),(17,-1)],1):
        a,b=sorted([B(n),B(n+d*(3 if i==6 else 2))])
        s=B(n)
        door(a,b,INNER,DIV,7.12,s,d,36.68 if i==6 else s+d*.92)
        stack(7.12,35.33 if i==6 else s+d*1.485,-d)
        t=s+d*.62
        wash(part('PermanentWash496',8.01,t,0,-j))
        hardware(part('PermanentMount496',8.01,t,0,-j),.123)
        obstacle('wash496',7.86,t,.50,.66)
        if i==1:continue
        if i==2:
            door(B(2),B(6),DIV,FORE,8.88,B(6),-1,26.30)
            stack(8.52,25.045,0,along=True)
            for t,g in [(24.36,1),(25.59,-1),(26.21,1),(27.31,-1)]:stack(10.40,t,g)
        elif i<6:
            door(a,b,DIV,AFT,8.94,s,d,s+d*.91)
            for u in (9.22,11.27):stack(u,s+d*1.48,-d)
            if i!=4 or j<0:stack(11.27,s+d*.35,d)
        else:
            door(a,b,DIV,AFT,8.94,s,d,36.5,room if j>0 else 'Hatched compartment beside E')
            if j>0:
                for u in (9.22,11.27):stack(u,35.33,1)
                stack(11.27,37.37,-1)
