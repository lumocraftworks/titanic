"""Fitted edge profiles for the after well and the two reception areas."""
from math import cos, sin
from detail33 import turn
from fittings import Parts
from skin import zone


def detail(batches,name,x,s,z,axis=(1,0)):
    return Parts(batches,name+'242',f'room-{zone(s)}-{int(s//16)}',(x,s,z),axis)


def well_joinery(batches,deck,a,b,w,forward):
    # Shipbuilder figs 71, 73 describe both halls as sharing a style.
    study='278' if forward else '242'
    def part(name,x,s,k,axis=(1,0)):
        return Parts(batches,name+study,f'room-{zone(s)}-{int(s//16)}',(x,s,deck(x,s,k)),axis)

    # The existing eight bays on each turn have a flat applied rectangle.
    # Carry a raised, bevelled field just inside its four rails.
    for level in ('12345' if forward else '67'):
        d=part('LandingField',0,a,level,(-1,0))
        for j in range(-4,4):
            if level=='5' and abs(j+.5)<2:continue  # keep the entire clock panel clear
            x=(j+.5)*w/4
            for low,high in [(.28,.71),(1.01,2.28)]:
                rings=[]
                for inset,v in [(0,.033),(.026,.066),(.041,.066),(.051,.056)]:
                    rings.append([(x+sign*(w/8-.12-inset),v,z)
                                  for sign,z in [(-1,low+inset+.025),(1,low+inset+.025),
                                                 (1,high-inset-.025),(-1,high-inset-.025)]])
                d.sweep('deck',rings,True)
    # Follow the actual post base and capital heights. Stay inside the
    # existing 368 mm capital footprint at the corners of the walking route.
    posts=[('d',3.09),('C',2.64),('B',2.64),('A',2.76),('T',2.15)] if forward else [('A',2.15),('B',2.64)]
    for level,H in posts:
        for side in [-1,1]:
            x=side*(w+.19)
            d=part('ReturnPost',x,b,level)
            for profile in [[(.169,.178),(.184,.17),(.201,.17),(.235,.144)],
                            [(.809,.162),(.829,.144),(.852,.144),(.872,.118)],
                            [(H-.31,.118),(H-.268,.141),(H-.254,.141),(H-.239,.143)]]:
                d.sweep('deck',[[(u*r,v*r,z) for u,v in [(-1,-1),(1,-1),(1,1),(-1,1)]]
                                for z,r in profile],True)


def reception(batches,deck,tables,radius,angle):
    for level,x,s,n,style in tables():
        if style!='reception':continue
        d=detail(batches,'TeaTable',x,s,deck(x,s,level))
        r=radius(n)-.48
        # The post and table survive when the shaped under-edge is culled.
        turn(d,'deck',0,0,[(.672,r*.66),(.7,r*.855),(.711,r*.855),(.72,r*.94)],20)
        turn(d,'deck',0,0,[(.153,.064),(.175,.085),(.195,.085),(.216,.064)],10)
        for i in range(n):
            t=angle(n,i)
            X=x+(radius(n)-.265)*cos(t)
            S=s-(radius(n)-.265)*sin(t)
            chair=detail(batches,'CaneBinding',X,S,deck(X,S,level),(cos(t),-sin(t)))
            # Mirror the local back and side axes of passenger.seats.
            for hand in (-1,1):
                for u in (.145,.173):
                    def arm(p):
                        f=(.215-p)/.36
                        return p,hand*(.2+.02*f),.687-.049*f
                    chair.rod('deck',arm(u-.008),arm(u+.008),.027,True,8)
