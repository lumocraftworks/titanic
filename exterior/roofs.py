"""Boat Deck raised walks and standard compass. See docs/raised-decks.md."""
def raised(q,routes,area,solid,box,face,rings):
    Z=q.levels
    def platform(level,a,b,l,r):
        area(level,a,b,l,r)
        routes['obstacles'].append(['T',a,b,l,r])
        # Carry the raised roof on perimeter walls. Leave headroom
        # through the Boat Deck slab for the public rooms below it.
        for X in [l+.04,r-.04]:
            box('shell','chalk',X,(a+b)/2,Z['T']-.13,.08,b-a,Z[level]-Z['T']+.05)
        for s in [a+.04,b-.04]:
            if level=='S' and s>b-.1:
                bar_ports(q,box,face,s,l,r)
            else:
                box('shell','chalk',(l+r)/2,s,Z['T']-.13,r-l,.08,Z[level]-Z['T']+.05)
        box('shell','deck',(l+r)/2,(a+b)/2,Z[level]-.08,r-l,b-a,.08)
    # Break around no. 2 uptake and the gymnasium on starboard.
    for bounds in q.lounge:platform('R',*bounds)
    platform('S',*q.smoking)
    # Rounded port reading-room projection and paired faceted lounge bays.
    # The roof bridges the recess between the two bays. The house below does not.
    for sign in (-1,1):
        for outline in ([q.readingBay,q.loungeBays] if sign<0 else [q.loungeBays]):
            start,end=outline[0][0],outline[-1][0]
            area('R',start,end,*sorted([sign*8.65,sign*9.8]))
            for (a,l),(b,r) in zip(outline,outline[1:]):
                roofL,roofR=l,r
                if outline is q.loungeBays:
                    if start<a<end:roofL=9.8
                    if start<b<end:roofR=9.8
                def panel(mat,w,v,z,h):
                    face('shell',mat,[(sign*w,a,z),(sign*v,b,z),(sign*v,b,z+h),(sign*w,a,z+h)][::-sign])
                if max(l,r)<=8.65:panel('chalk',l,r,Z['A'],2.9)
                if max(l,r)>8.65:
                    panel('chalk',l,r,Z['A'],.87)
                    panel('glass',l+.025,r+.025,Z['A']+.87,1.41)
                    panel('chalk',l,r,Z['A']+2.28,.62)
                    # Glazing is set behind a continuous raised sill and hood.
                    for h in [.781,2.333]:
                        p=[(sign*(w+offset),s,Z['A']+h) for w,s,offset in
                           [(l,a,.015),(r,b,.015),(r,b,.147),(l,a,.147)]]
                        face('amidships','deck',p)
                        face('amidships','deck',[p[2],p[3],(p[3][0],a,p[3][2]-.041),(p[2][0],b,p[2][2]-.041)])
                    for h in [.835,1.892,2.28]:
                        panel('chalk',l+.056,r+.056,Z['A']+h,.051)
                    count=max(1,round(((b-a)**2+(r-l)**2)**.5/.86))
                    for k in range(count+1):
                        t=k/count
                        box('amidships','chalk',sign*(l+(r-l)*t+.053),a+(b-a)*t,Z['A']+.85,.083,.072,1.47)
                        if k<count:
                            m=(k+.5)/count
                            box('amidships','chalk',sign*(l+(r-l)*m+.039),a+(b-a)*m,Z['A']+.85,.048,.034,1.47)
                    routes['obstacles'].append(['A',a,b,*sorted([sign*8.65,sign*max(l,r)])])
                panel('chalk',roofL,roofR,Z['T'],Z['R']-Z['T'])
                panel('glass',roofL+.025,roofR+.025,Z['T']+.12,.33)
                pts=[(sign*8.65,a,Z['R']),(sign*8.65,b,Z['R']),(sign*roofR,b,Z['R']),(sign*roofL,a,Z['R'])]
                face('shell','deck',list(dict.fromkeys(pts))[::sign])
                routes['obstacles'].append(['T',a,b,*sorted([sign*8.65,sign*max(roofL,roofR)])])
                # Clip the walking area to the sloping outer edge.
                if roofL!=roofR:
                    routes.setdefault('edges',[]).append(['R',sign,a,b,roofL,roofR])
    # The flat lounge roof continues across the center of both projections.
    # Boiler casings and aft engine house rise through the walks.
    for level,a,b,l,r in [
        ('R',75.4,80.4,-3.3,0),('R',99.7,105.9,-3.15,3.15),
        ('S',136.2,150.85,-3.1,3.1)]:
        routes['obstacles'].append([level,a,b,l,r])
    # Curved glazing is unresolved. Keep the two overhead lights low.
    for level,a,b,r in [('R',94.35,99.05,1.88),('T',129.35,135.25,2.85)]:
        solid(level,a,b,-r,r,.23)
        box('shell','glass',0,(a+b)/2,Z[level]+.23,2*r-.12,b-a-.12,.15)
        for i in range(7):
            box('shell','chalk',0,a+(b-a)*i/6,Z[level]+.38,2*r,.065,.055)
    # Four splayed legs beneath a railed compass stage. The aft gap
    # admits its inclined approach from the dome end of the lounge roof.
    u=q.compass
    base,top=Z['R'],Z['Q']
    area('Q',u-.88,u+.88,-.9,.9)
    box('shell','deck',0,u,top-.12,1.8,1.76,.12)
    routes['obstacles'].append(['R',u-2.22,u+.85,-2.2,2.2])
    for side in (-1,1):
        for direction in (-1,1):
            x,s=side*2.07,u+direction*2.07
            X,S=side*.78,u+direction*.76
            routes['obstacles'].append(['R',min(s,S)-.08,max(s,S)+.08,min(x,X)-.08,max(x,X)+.08])
            for dx,ds in [(.095,0),(0,.095)]:
                face('shell','chalk',[(x-dx,s-ds,base),(x+dx,s+ds,base),(X+dx,S+ds,top),(X-dx,S-ds,top)])
            box('shell','iron',X,S,top,.055,.055,1)
        for h in [.5,1]:
            box('shell','iron',side*.78,u,top+h,.055,1.56,.05)
            box('shell','iron',0,u-.76,top+h,1.56,.055,.05)
            box('shell','iron',side*.62,u+.76,top+h,.32,.055,.05)
    rings('shell','buff',0,u-.38,[(top,.18,.18,0),(top+.85,.15,.15,0),(top+.93,.24,.24,0),(top+1.16,.23,.23,0)])
    routes['obstacles'].append(['Q',u-.88,u-.15,-.25,.25])
    routes['stairs'].append(['Compass','R','Q',0,u+2.7,u+.88,.9])
    # Short transverse flights at the two aft corners of the lounge roof.
    for sign in (-1,1):
        routes['stairs'].append(['Lounge side','T','R',104.8,sign*9.55,sign*8.65,.82,'x'])
        for name,a,b in [('Smoking room forward',135.3,136.2),('Smoking room aft',157.2,156.3)]:
            routes['stairs'].append([name,'T','S',sign*4.85,a,b,.83])
    routes['stairs'].extend([['Lounge port','T','R',-4.55,74.35,75.4,.84],
                             ['Lounge starboard','T','R',6.65,87.2,88.1,.84]])

def bar_ports(q,box,face,s,l,r):
    """Two round lights over the bar. Approximate diameter from Read fig. 8."""
    from math import cos,sin,pi
    lo=q.levels['T']-.13
    hi=q.levels['S']-.08
    mid=(lo+hi)/2
    radius=q.smokeBar['radius']
    def panel(a,b):
        box('shell','chalk',(a+b)/2,s,lo,b-a,.08,hi-lo)
    for x in q.smokeBar['lights']:
        panel(l,x-radius)
        l=x+radius
        def point(i,rad=radius,y=s):
            return (x+rad*cos(i*pi/16),y,mid+rad*sin(i*pi/16))
        for i in range(32):
            a,b=point(i),point(i+1)
            for y in [s-.04,s+.04]:
                h=hi if i<16 else lo
                face('shell','chalk',[point(i,y=y),point(i+1,y=y),(b[0],y,h),(a[0],y,h)])
            face('shell','glass',[(x,s,mid),a,b])
            face('shell','iron',[point(k,y=y) for k,y in [(i,s-.04),(i+1,s-.04),(i+1,s+.064),(i,s+.064)]])
            face('after','iron',[point(k,t,s+.064) for k,t in [(i,radius),(i+1,radius),(i+1,radius+.026),(i,radius+.026)]])
        for j in [-1,0,1]:
            box('after','iron',x+j*.069,s+.054,mid-.151,.012,.016,.302)
    panel(l,r)
