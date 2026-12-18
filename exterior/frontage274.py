"""A Deck side and end lights, registered independently of the public gallery."""
from math import sin, cos, pi
from fittings import Parts
from skin import zone

SIDE=(57.28,59.10,62.75,64.60)
END=(-5.61,-4.10)
R=.40
SILL=.765
HEIGHT=1.56

def wall(at,u,v,z,h,thick,stations,side,box,face,routes):
    def point(x,y,t):
        return (at+y,x,z+t) if side else (x,at+y,z+t)
    def block(a,b,lo,hi):
        if b<=a:return
        x,s,t=point((a+b)/2,0,lo)
        width,depth=(thick,b-a) if side else (b-a,thick)
        box('shell','chalk',x,s,t,width,depth,hi-lo)
    l,r=at-thick/2,at+thick/2
    routes['obstacles'].append(['A',u,v,l,r] if side else ['A',l,r,u,v])
    for c in stations:
        if not u<c<v:continue
        assert u<c-R and c+R<v
        block(u,c-R,0,h)
        block(c-R,c+R,0,SILL)
        block(c-R,c+R,SILL+HEIGHT,h)
        top=SILL+HEIGHT
        edge=[(c-R*cos(i*pi/12),top-R+R*sin(i*pi/12)) for i in range(13)]
        for (a,m),(b,n) in zip(edge,edge[1:]):
            for y in [-thick/2,thick/2]:
                line=[point(a,y,m),point(b,y,n)]
                if top-n>.0001:line.append(point(b,y,top))
                if top-m>.0001:line.append(point(a,y,top))
                face('shell','chalk',line if (y>0)==side else line[::-1])
            face('shell','chalk',[point(a,-thick/2,m),point(b,-thick/2,n),point(b,thick/2,n),point(a,thick/2,m)])
        u=c+R
    block(u,v,0,h)

def side_wall(x,u,v,z,h,box,face,routes):
    wall(x,u,v,z,h,.128,SIDE,True,box,face,routes)

def fit(q,batches,deck,hand):
    from joinery import frame
    for s in SIDE:
        x=hand*8.664
        frame(Parts(batches,'GrandBay',zone(s),(x,s,deck(x,s,'A')+SILL),(0,hand)),2*R,HEIGHT,True,3)
    if hand<0:
        s=q.publicA['forward'][0]+.052
        for x in END:
            frame(Parts(batches,'GrandEnd',zone(s),(x,s,deck(x,s,'A')+SILL),(-1,0)),2*R,HEIGHT,True,3)
