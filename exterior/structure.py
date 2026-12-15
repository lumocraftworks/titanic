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
    # Underside of Boat Deck on the open promenades. Stay clear of landings.
    for side in [-1,1]:
        for i in range(34):
            s=87.9616+i*(165.4-87.9616)/34
            if s>157.7:continue
            x=side*13.12
            d=Parts(batches,'Beam',zone(s),(x,s,deck(x,s,'T')))
            length=3.3
            d.girder('chalk',(0,0,-.17),(-side*length,0,-.13),.042,.19,True)
            d.girder('chalk',(0,0,-.264),(-side*length,0,-.224),.143,.026,True)
            d.box('chalk',-side*.07,0,-.33,.215,.202,.095,True)
    for side in [-1,1]:
        # Seat and arm brackets on the existing aft bench groups are separate.
        for i in range(2):
            s=90.2+i*2.28
            x=side*13.02
            d=Parts(batches,'Detail.Buoy',zone(s),(x,s,deck(x,s,'A')+1.4),(0,side))
            ring=lambda r,y:[(r*cos(j*pi/16),y,r*sin(j*pi/16)) for j in range(33)]
            d.pipe('chalk',ring(.31,-.09),.078,True)
            d.pipe('deck',ring(.435,-.09),.012,True,5)
            for j in range(4):
                a=j*pi/2+pi/4
                d.rod('deck',(.24*cos(a),-.09,.24*sin(a)),(.44*cos(a),-.09,.44*sin(a)),.019,True)
            for j in [-1,1]:
                d.pipe('iron',[(0,.1,-.14),(j*.23,-.07,-.345),(j*.23,-.19,-.255)],.018,True)
