"""C-80. Comparative ceiling, panel rails and window heads after figure 103."""
from math import cos,sin,tau
from fittings import Parts

def build(q,nav,batches,deck):
    _,a,b,l,r=next(row for row in nav['suiteRooms'] if row[0]=='C-80')
    l,r,a,b=l+.05,r-.05,a+.05,b-.05
    x,s=(l+r)/2,(a+b)/2
    lamp=Parts(batches,'Bowl107','amidships',(x,s,deck(x,s,'C')))
    # One opaque, non-emissive bowl. Follow the visible stepped ring and finial.
    for mat,profile in [('buff',[(2.422,.018),(2.45,.033),(2.51,.044),(2.535,.088)]),
                        ('chalk',[(2.269,.039),(2.293,.086),(2.33,.133),(2.386,.169)]),
                        ('buff',[(2.385,.178),(2.403,.182),(2.423,.159),(2.445,.033)]),
                        ('buff',[(2.232,.008),(2.254,.034),(2.273,.028)])]:
        lamp.sweep(mat,[[(w*cos(tau*i/24),w*sin(tau*i/24),z) for i in range(24)] for z,w in profile],True)
    t=Parts(batches,'Plaster107','amidships',(0,0,0))
    def loop(points,z,radius):
        path=[(u,-v,deck(u,v,'C')+z) for u,v in points]
        t.pipe('chalk',path+path[:1],radius,True)
    # The apparent ellipse in perspective is not a measured plan shape.
    for cx,rad in [(x,1.02),(x-1.37,.288),(x+1.37,.288)]:
        for offset,height,w in [(0,2.511,.029),(.055,2.522,.016)]:
            loop([(cx+(rad+offset)*cos(i*tau/64),s+(rad+offset)*sin(i*tau/64)) for i in range(64)],height,w)
    for gap in (.215,.269):
        loop([(u,v) for u,v in [(l+gap,a+gap),(l+gap,b-gap),(r-gap,b-gap),(r-gap,a+gap)]],2.521,.018)
    # Side walls use inward-facing local Y. Panel frames stop before door casings.
    for X,S,axis,length in [(l,a,(0,1),b-a),(r,b,(0,-1),b-a),(r,a,(-1,0),r-l),(l,b,(1,0),r-l)]:
        p=Parts(batches,'Field107','amidships',(X,S,deck(X,S,'C')),axis)
        def bar(u,v,h,H,d):
            m=(u+v)/2
            dz=deck(X+m*axis[0],S+m*axis[1],'C')-p.origin.z
            p.box('deck',m,d/2-.003,h+dz,v-u,d,H-h,True)
        for z,h,d in [(2.245,.033,.046),(2.278,.103,.031),(2.381,.026,.053),(2.407,.047,.073),(2.454,.07,.092)]:
            # Short lengths follow deck camber over the full width.
            for j in range(6):bar(j*length/6,(j+1)*length/6,z,z+h,d)
        cuts=[]
        for _,station,u,width,_,direction in nav['suiteDoors']+nav['roomDoors']:
            if (direction=='x')!=bool(axis[1]):continue
            if abs((station-S)*axis[0]-(u-X)*axis[1])>.061:continue
            mid=(u-X)*axis[0]+(station-S)*axis[1]
            if 0<mid<length:cuts.append((mid-width/2-.08,mid+width/2+.08))
        if X==l and axis==(0,1):
            for light in nav['cabinLights']:
                if light['room']!='C-80':continue
                u=light['s']-a
                cuts.append((u-.35,u+.35))
                bar(u-.337,u+.337,2.165,2.236,.078)
                bar(u-.322,u+.322,1.276,1.313,.065)
                for j in [-1,1]:
                    v=u+j*.308
                    bar(v-.019,v+.019,1.31,2.165,.043)
                # Curved lower hem of the scalloped window head above the reveal.
                p.pipe('buff',[(u+.31*i/12,.057,2.127+.032*cos(i*tau/24)) for i in range(-12,13)],.011,True)
        start=.055
        for end,nxt in sorted(cuts)+[(length-.055,length)]:
            span=end-start
            if span>.26:
                bar(start,end,.024,.157,.029)
                count=max(1,round(span/.83))
                for j in range(count):
                    u=start+span*j/count+.035
                    v=start+span*(j+1)/count-.035
                    for pad,w,d in [(0,.033,.026),(.057,.013,.018)]:
                        h,H=.205+pad,2.187-pad
                        bar(u+pad,v-pad,h,h+w,d)
                        bar(u+pad,v-pad,H-w,H,d)
                        for edge in (u+pad,v-pad-w):bar(edge,edge+w,h+w,H-w,d)
            start=nxt
