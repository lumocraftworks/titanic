"""Bunker hatch. Trim each solid bar against the inside of the coaming."""
from hatch546 import rim,TRIM,SEAT

def grate(d,a,b,side,H,crown,edge,field,length):
    # The bore is a convex polygon. Clip each outer bar to the actual
    # facets so there are no square projections or gaps in the corners.
    border=rim(a,b,TRIM)
    def bar(l,r,p,q,z,t):
        points=[(l,p),(r,p),(r,q),(l,q)]
        for (x,y),(u,v) in zip(border,border[1:]+border[:1]):
            if not points:return
            def dist(X,Y):return (u-x)*(Y-y)-(v-y)*(X-x)
            result=[]
            for L,R in zip(points,points[1:]+points[:1]):
                left,right=dist(*L),dist(*R)
                if left>=-1e-9:result.append(L)
                if min(left,right)<-1e-9 and max(left,right)>1e-9:
                    result.append(tuple(i+(j-i)*left/(left-right) for i,j in zip(L,R)))
            points=result
        if len(points)<3:return
        if side<0:points.reverse()
        d.sweep('deck',[[(side*x,y,H+h+crown(x)) for x,y in points] for h in (z,t)])
    pitch=(field-edge)/6
    step=length/18
    # Upper strips, then a lower lattice. Leave eleven rows forward
    # and twenty-three aft. The wide joint hides one line of holes.
    for i in range(7):
        x=edge+i*pitch
        bar(max(edge,x-.025),min(field,x+.025),-length,length,.022,SEAT)
    for j in range(-18,18):
        if j==6:continue
        y=(j+.5)*step
        lo=-length if j==-18 else y-.025
        hi=length if j==17 else y+.025+(step if j==5 else 0)
        bar(edge,field,lo,hi,0,.022)
    # The two outer columns stop one and two holes short at each end.
    for i in (4,5):
        l,r=edge+i*pitch+.025,edge+(i+1)*pitch-.025
        for j in range(21-i,18):
            for sign in (-1,1):
                y=sign*j*step
                bar(l,r,y-step/2+.025,y+step/2-.025,0,.022)
