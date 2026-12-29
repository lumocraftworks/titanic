"""Shaft sleeves and the two sealed tunnel partitions. Study 609."""
from math import cos,sin,tau
from fittings import Parts
from return338 import PEAK

CENTRE=20.5*.0254/2
TAIL=22.5*.0254/2
SLEEVE=.343

def centre_run(d,point,start,end,nav):
    # Use the last model coupling forward of P for the change to the tail.
    # Preserve the study 340 sleeve at P and the proxy inside the stern.
    tail,tube=208.2+.775,PEAK-.26
    nav['centre609']=dict(tail=tail,tailRadius=TAIL,tube=tube,tubeRadius=SLEEVE)
    d.rod('iron',point(start),point(tail),CENTRE,True,32)
    d.rod('iron',point(tail),point(tube),TAIL,True,32)
    d.rod('iron',point(tube),point(end),SLEEVE,True,32)

def coupling(d,point,t):
    # Use the wing joint arrangement scaled to the smaller line.
    # Leave the two faces distinct and the reduced boss visible.
    d.rod('iron',point(t+.744),point(t+.806),.285,True,32)
    for lo,hi in [(.71,.771),(.779,.84)]:
        d.rod('port',point(t+lo),point(t+hi),.355,True,32)
    for j in range(12):
        a=tau*j/12
        def stud(offset):
            x,y,z=point(t+offset)
            return (x+.316*cos(a),y,z+.316*sin(a))
        for lo,hi in [(.688,.712),(.838,.862)]:
            d.rod('buff',stud(lo),stud(hi),.021,True,6)

def walls(letter,x,width):
    # Shared collision and visual limits. Both stop at the gate jamb.
    span={'N':6.82,'O':2.98}[letter]
    return [(-span,x-width/2),(x+width/2,span)]

def partitions(q,nav,batches):
    # Each shaft meets a continuous annular seat. The packing starts
    # 15 mm inside each face. Keep the full navigation wall at N and O.
    d=Parts(batches,'MachineryRoom','after',(0,0,q.keel))
    base=q.levels['ER']-q.keel
    def axis(run,s):
        (x,a,h),(X,b,H),_=run
        f=(s+a)/(a-b)
        return x+f*(X-x),h+f*(H-h)
    def seat(s,l,r,run,first,last):
        # The four outer corners align with the diagonal radii of
        # the bore. Hold the perimeter fixed while the shaft rakes.
        points=[]
        for sign in (-1,1):
            t=s+sign*.065
            x,z=axis(run,t)
            for outer in (True,False):
                for j in range(32):
                    u,v=cos(tau*j/32),sin(tau*j/32)
                    if outer:
                        scale=max(abs(u),abs(v))
                        a=u/scale*(r-x if u>0 else x-l)
                        b=v/scale*(base+2.72-z if v>0 else z-base)
                    else:
                        a,b=u*(run[2]+.006),v*(run[2]+.006)
                    points.append((x+a,-t,z+b))
        faces=[]
        for i in range(32):
            j=(i+1)%32
            faces.extend([(j,i,i+32,j+32),(i+64,j+64,j+96,i+96),
                          (j+32,i+32,i+96,j+96)])
        # Only four perimeter faces. Omit the common faces between
        # adjacent penetrations on the same side of the door.
        for i in (4,12,20,28):
            if (i==12 and not first) or (i==28 and not last):continue
            j=(i+8)%32
            faces.append((i,j,j+64,i+64))
        d.add('chalk',points,faces)
    for letter,x,s,w in nav['plantGates'][-2:]:
        for l,r in walls(letter,x,w):
            runs=sorted([run for run in nav['runs51'] if l<axis(run,s)[0]<r],
                        key=lambda run:axis(run,s)[0])
            if not runs:
                d.box('chalk',(l+r)/2,-s,base,r-l,.13,2.72)
                continue
            centres=[axis(run,s)[0] for run in runs]
            cuts=[l]+[(a+b)/2 for a,b in zip(centres,centres[1:])]+[r]
            for u,v,run in zip(cuts,cuts[1:],runs):
                seat(s,u,v,run,u==l,v==r)
