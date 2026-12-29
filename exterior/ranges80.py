"""Study 80. Fitted sleeves through bunker divisions, no walkable cuts."""
from math import cos,sin,tau
from fittings import Parts
from skin import zone

def services(q,nav,batches):
    z=q.levels['ER']
    banks=nav['boilerBanks']
    nav['crossings80']=[]
    for hand in [-1,1]:
        x=1.38*hand
        for first,second in zip(banks,banks[1:]):
            n,_,b=first[:3]
            a=second[1]
            from bunker574 import depth
            span_forward=depth(n)
            b+=span_forward
            assert abs(a-b-2.7432)<.001
            d=Parts(batches,'Sleeve80',zone(b),(x,b,z))
            r=.135+.025*(6-n)
            # Straight spool between two sleeves. The short reducer is
            # fitted inside the bunker, leaving both ends concentric.
            span=a-b
            d.rod('iron',(0,.11,4.32),(0,-1.21,4.32),r,True,20)
            d.sweep('iron',[[(R*cos(tau*i/20),-s,4.32+R*sin(tau*i/20)) for i in range(20)]
                             for s,R in [(1.21,r),(1.61,r+.025)]],True)
            d.rod('iron',(0,-1.61,4.32),(0,-span-.11,4.32),r+.025,True,20)
            d.rod('iron',(0,.11,4.32),(0,span_forward+.11,4.32),r,True,20)
            for station,R in [(b-span_forward,r),(b,r),(a,r+.025)]:
                nav['crossings80'].append([station,x,R])
                collar(d,b-station,R)
        K=banks[-1][2]
        d=Parts(batches,'MainStop80',zone(K),(x,K,z))
        nav['crossings80'].append([K,x,.260])
        collar(d,0,.260)
        bore=.5*21.5*.0254
        d.rod('iron',(0,.11,4.32),(0,-1.39,4.32),bore,True,24)
        # Main stop body, bonnet, guide and screw.
        d.rod('port',(0,-.56,3.97),(0,-.56,4.75),.374,True,24)
        d.rod('iron',(0,-.56,4.73),(0,-.56,4.84),.434,True,24)
        for u in [-.206,.206]:
            d.rod('iron',(u,-.56,4.84),(u,-.56,5.20),.036,True)
        d.box('port',0,-.56,5.16,.53,.124,.09,True)
        d.rod('buff',(0,-.56,4.84),(0,-.56,5.36),.048,True)
        for i in range(12):
            u=.39*cos(i*tau/12)
            v=.39*sin(i*tau/12)-.56
            d.rod('buff',(u,v,4.84),(u,v,4.89),.019,True,6)
        # Separator and low drain over the forward cross aisle. End the
        # downstream pipes before the gallery stair at station 122.
        d.rod('iron',(0,-1.385,3.39),(0,-1.385,4.95),.424,True,24)
        for h in [3.39,4.87]:
            d.rod('port',(0,-1.385,h),(0,-1.385,h+.085),.463,True,24)
        d.rod('buff',(0,-1.385,3.15),(0,-1.385,3.39),.059,True)
        d.rod('iron',(0,-1.385,4.32),(0,-1.91,4.32),bore,True,20)
        d.rod('port',(0,-1.84,4.32),(0,-1.91,4.32),.32,True,20)
    cross=Parts(batches,'StopCross80',zone(K),(0,K+1.385,z))
    cross.rod('iron',(-1.035,0,4.32),(1.035,0,4.32),.183,True,16)
    for u in [-.48,.4]:
        cross.rod('port',(u,0,4.32),(u+.08,0,4.32),.228,True,16)

def collar(d,s,r):
    for h in [-1,1]:
        d.rod('iron',(0,s+h*.07,4.32),(0,s+h*.134,4.32),r+.063,True,20)
        for j in range(8):
            x=(r+.031)*cos(j*tau/8)
            z=4.32+(r+.031)*sin(j*tau/8)
            d.rod('buff',(x,s+h*.134,z),(x,s+h*.161,z),.015,True,6)

def air(ctx):
    q,nav,_,batches,deck,_=ctx
    z=q.levels['ER']
    nav['drops80']=[]
    for n,x,s,t in nav['stoke76']:
        # Ease the riser inboard above the overhead, staying inside
        # the 5 m casing limit at G and clear of the pool recess.
        sign=1 if x>0 else -1
        u=4.23*sign
        v=s+(.254 if t>s else -.254)
        d=Parts(batches,'Trunk80',zone(s),(0,v,z))
        def ring(a,h):
            return [(a+i*.375,j*.19,h) for i,j in [(-1,-1),(-1,1),(1,1),(1,-1)]]
        d.sweep('iron',[ring(x,5.63),ring(u,6.48)],True)
        h=deck(u,v,'m')-z if n==3 else 7.56
        d.box('iron',u,0,6.48,.75,.38,h-6.48,True)
        for y in [6.48,7.49]:
            d.box('port',u,0,y,.786,.444,.061,True)
        nav['drops80'].append([n,u,v,z+h])
        if n!=3:continue
        # Expose the continuation abaft the inboard fan. One riser per
        # side. The second fan in each gangway remains unassigned.
        d=Parts(batches,'Drop80',zone(v),(u,v,z+h))
        d.box('iron',0,0,0,.75,.38,.96,True)
        d.box('iron',0,.30,.76,.75,.28,.20,True)
        d.box('port',0,.36,.734,.804,.043,.268,True)
        d.box('port',0,0,0,.843,.476,.082,True)
        d.box('port',0,-.201,.215,.51,.037,.399,True)
        for i in [-1,1]:
            for j in [-1,1]:
                d.rod('buff',(i*.216,-.215,.416+j*.151),(i*.216,-.241,.416+j*.151),.019,True,6)
        # Fitted lift-out inspection plates in the service aisle. Follow
        # the local sheer and camber at each strip of the footway.
        for j in range(3):
            X=u+(j-1)*.401
            Y=v+.82
            tile=Parts(batches,'FanPlate80',zone(v),(X,Y,deck(X,Y,'m')))
            tile.box('iron',0,0,-.012,.396,.746,.024,True)
            for k in range(-4,5):
                tile.box('port',0,k*.077,.012,.348,.012,.006,True)
            for k in [-1,1]:
                tile.box('buff',0,k*.343,.012,.097,.016,.004,True)
        nav['obstacles'].append(['m',v-.23,v+.26,u-.43,u+.43])
        nav['plantWalks'].append([[sign*6.91,77.66,'m'],[u,77.66,'m'],[u,77.12,'m']])
