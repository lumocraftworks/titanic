"""A Deck aperture schedule shared by the wall cuts and sash inspection.
All units are metres. Keep the wall collision footprint continuous.
"""
from math import cos,sin,pi

def lights(at):
    hand=1 if at>0 else -1
    x=round(abs(at),3)
    # Only where the public room actually reaches the registered sash.
    if x==6.748 and hand>0:return [66.65,68.94],.8,.765,1.56,True
    if x==4.998 and hand>0:return [71.7,74.42]+([77.15,79.9,82.65,85.4] if hand>0 else []),.8,.765,1.56,True
    if x==8.598:
        return ([77.1,80.1],1.17,.78,1.53,False) if hand<0 else ([89.6,103.58],.8,.765,1.56,True)
    if at in (-4.948,-7.148):return [111.5,113.6,115.6,121.2,123.35,125.45,127.5],1.19,.76,1.59,False
    return [],0,0,0,False

def cut(at,a,b,H,z,mat,box,face):
    stations,w,h,t,arch=lights(at)
    # Lounge and reading room share a wall offset but have different lights.
    if round(at,3)==-8.598 and a>=88:stations,w,h,t,arch=lights(-at)
    def fill(u,v,base,top):
        if v-u>.0001:box('shell',mat,at,(u+v)*.5,z+base,.104,v-u,top-base)
    r=w*.5
    for s in stations:
        if s-r<a or s+r>b:continue
        fill(a,s-r,0,H)
        fill(s-r,s+r,0,h)
        fill(s-r,s+r,h+t,H)
        if arch:
            # Same 12 chords as joinery.frame. Return the full wall thickness.
            edge=[(s-r*cos(i*pi/12),z+h+t-r+r*sin(i*pi/12)) for i in range(13)]
            for (u,l),(v,m) in zip(edge,edge[1:]):
                for x in [at-.052,at+.052]:
                    pts=[(x,u,l),(x,v,m)]
                    if z+h+t-m>.0001:pts.append((x,v,z+h+t))
                    if z+h+t-l>.0001:pts.append((x,u,z+h+t))
                    face('shell',mat,pts if x>at else pts[::-1])
                face('shell',mat,[(at-.052,u,l),(at+.052,u,l),(at+.052,v,m),(at-.052,v,m)])
        a=s+r
    fill(a,b,0,H)
