"""Inferred D–B stair passing C without a doorway. See study 24."""
from math import pi,cos,sin,ceil
from dining_profile import height

def build(q,nav,box,face):
    x,r,path=q.galley['spiral']
    u=q.galley['bands'][2]
    s=u+r
    v=s+r
    z=height(vars(q),s)
    n=2*ceil(-z/(2*q.maxRiser))
    nav['spiral']={'x':x,'s':s,'r':r,'path':path,'steps':n,'base':z}
    nav['obstacles'].append(['B',u,v,x-r,x+r])
    # Lower landing, upper quarter landing and three closed sides of the well.
    box('galley','deck',x,s,q.levels['d']-.12,2*r,2*r,.12)
    box('shell','deck',x-r/2,s+r/2,-.09,r,r,.09)
    for sign in [-1,1]:
        box('shell','chalk',x+sign*r,s,z-.04,.074,2*r,-z+.012)
    box('shell','chalk',x,v,z-.04,2*r,.07,-z+.012)
    # Over the D entrance lintel the forward partition continues past C.
    box('shell','chalk',x,u,z+2.62,2*r,.07,-z-2.648)
    # Rebate the shaft lining into the landing and cap the edges at B.
    for X,S,w,l in [(x,u,2*r,.108),(x,v,2*r,.108),(x-r,s,.108,2*r),(x+r,s,.108,2*r)]:
        box('shell','deck',X,S,-.052,w,l,.066)
    # Guard the open sides around the top except for the approach lane.
    for X,S,w,l in [(x,u,2*r,.052),(x+r/2,v,r,.052),(x,s+r/2,.052,r),
                    (x-r,s,.052,2*r),(x+r,s,.052,2*r)]:
        for h in [.48,.96]:box('shell','iron',X,S,h,w,l,.045)
        for j in [-1,1]:box('shell','iron',X+j*w/2,S+j*l/2,0,.054,.054,1)
    def pt(a,R,h):return (x-R*cos(a),s+R*sin(a),h)
    for i in range(n):
        a,b=[4*pi*k/n for k in (i,i+1)]
        h=z*(1-(i+1)/n)
        for mat,U,V,H in [('deck',a,b,h),('buff',a,a+.038,h+.005)]:
            p=[pt(U,.065,H),pt(U,r-.06,H),pt(V,r-.06,H),pt(V,.065,H)]
            face('shell',mat,p)
            if mat=='deck':
                low=[(X,S,Z-.052) for X,S,Z in p]
                face('shell',mat,low[::-1])
                for j in range(4):face('shell',mat,[p[j-1],low[j-1],low[j],p[j]])
        # Rail follows the outer edge. Leave the tangent landings unobstructed.
        for j in range(3):
            t1,t2=a+(b-a)*j/3,a+(b-a)*(j+1)/3
            def bar(t):
                H=z*(1-t/(4*pi))+.925
                return [pt(t,r+dr,H+dh) for dr,dh in [(-.09,0),(-.045,0),(-.045,.045),(-.09,.045)]]
            f,g=bar(t1),bar(t2)
            for k in range(4):face('shell','iron',[f[k-1],f[k],g[k],g[k-1]])
        X,S,_=pt(a,r-.074,h)
        box('shell','iron',X,S,h,.028,.028,.96+z/n)
    for j in range(16):
        a,b=j*pi/8,(j+1)*pi/8
        face('shell','iron',[pt(a,.09,z-.03),pt(b,.09,z-.03),pt(b,.09,1),pt(a,.09,1)])
    face('shell','iron',[pt(j*pi/8,.09,1) for j in range(16)])
