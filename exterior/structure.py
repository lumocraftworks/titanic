"""Details laid out against the same deck and flight coordinates used for walking."""
from math import ceil, sin, cos, pi
from fittings import Parts
from skin import zone

def structure(q,batches,deck,nav):
    for num,(name,lo,hi,x,u,v,w,*axis) in enumerate(nav['stairs']):
        s=x if axis else (u+v)/2
        d=Parts(batches,'Detail.Stair.%02d'%num,zone(s),(0,0,0))
        rise=q.levels[hi]-q.levels[lo]
        n=ceil(rise/q.maxRiser)
        def point(c,t,z):
            a=u+(v-u)*t
            X,S=(a,c) if axis else (c,a)
            return X,-S,deck(X,S,lo)+z
        for i in range(n):
            # Nosing strip and a pair of tread-end cleats.
            z=rise*(i+1)/n
            a=(i+.08)/n
            d.girder('port',point(x-w/2,a,z+.004),point(x+w/2,a,z+.004),.026,.009,True)
            for j in [-1,1]:
                c=x+j*(w/2-.041)
                d.girder('iron',point(c,i/n,z-.124),point(c,(i+1)/n,z-.124),.052,.034,True)
        for j in [-1,1]:
            c=x+j*w/2
            d.rod('iron',point(c,0,.49),point(c,1,rise+.49),.017,True)
            for k in range(1,ceil(n/5)):
                t=k/ceil(n/5)
                d.rod('iron',point(c,t,t*rise),point(c,t,t*rise+.96),.023,True)
            for t in [0,1]:
                d.rod('iron',point(c,t,t*rise-.018),point(c,t,t*rise+.082),.055,True)
                d.rod('deck',point(c,t,t*rise+.951),point(c,t,t*rise+1.005),.043,True)
    from promenade import promenade
    promenade(q,batches,deck,nav)
