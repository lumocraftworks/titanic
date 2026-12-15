"""Details laid out against the same deck and flight coordinates used for walking."""
from math import ceil, sin, cos, pi
from fittings import Parts
from skin import zone

def structure(q,batches,deck,nav,fore):
    stock=q.stairStock
    X,s=q.ladder
    for side in (-1,1):
        x=X*side
        d=Parts(batches,'CrewLadder','after',(x,s,deck(x,s,'A')))
        height=q.levels['T']-q.levels['A']
        for i in (-1,1):
            a=i*.265
            d.box('iron',a,-.18,0,.041,.066,height)
            d.box('iron',a,-.18,0,.092,.15,.032,True)
            d.girder('iron',(a,-.18,height-.1),(a,0,height-.1),.055,.067,True)
            d.pipe('iron',[(a,-.18,height-.04),(a,-.18,height+.86),
                   (a,-.14,height+.96),(a,-.04,height+1),(a,.18,height+1),
                   (a,.26,height+.94),(a,.26,height)],.023)
            d.box('iron',a,.26,height,.085,.12,.036,True)
        for k in range(stock['rungs']):
            z=height*(k+1)/(stock['rungs']+1)
            d.rod('iron',(-.287,-.18,z),(.287,-.18,z),.019)
            for i in [-1,1]:
                d.rod('port',(i*.282,-.18,z),(i*.3,-.18,z),.028,True,6)
    for num,(name,lo,hi,x,u,v,w,*axis) in enumerate(nav['stairs']+fore):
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
                # Horizontal shelf and vertical leg under the tread, fastened to the web.
                h=z-stock['tread']
                b=(i+1)/n
                d.girder('iron',point(c,i/n,h-.008),point(c,b,h-.008),.052,.016,True)
                d.girder('iron',point(c+j*.023,i/n,h-.036),point(c+j*.023,b,h-.036),.009,.072,True)
                c=x+j*w/2
                d.rod('port',point(c+j*.023,b,h-.026),point(c+j*.04,b,h-.026),.016,True,6)
        for j in [-1,1]:
            c=x+j*w/2
            d.rod('iron',point(c,0,.49),point(c,1,rise+.49),.017,True)
            for k in range(1,ceil(n/5)):
                t=k/ceil(n/5)
                d.rod('iron',point(c,t,t*rise),point(c,t,t*rise+stock['railHeight']),.023,True)
            for t in [0,1]:
                d.rod('iron',point(c,t,t*rise-.018),point(c,t,t*rise+.082),.055,True)
                d.rod('deck',point(c,t,t*rise+stock['railHeight']-.009),point(c,t,t*rise+stock['railHeight']+.045),.043,True)
    from promenade import promenade
    promenade(q,batches,deck,nav)
