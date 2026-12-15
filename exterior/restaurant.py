"""Sprint 22. Study joinery and estimated service equipment in metres."""
from fittings import Parts
from math import sin, cos, pi

def fit(q,nav,batches,deck,register):
    p=q.passenger
    a,b,end,c,width=p['restaurant']
    def unit(name,x,s,w=0,l=0):
        if w:nav['obstacles'].append(['B',s-l/2,s+l/2,x-w/2,x+w/2])
        return Parts(batches,name,'after',(x,s,deck(x,s,'B')))
    # Work island, cooking bank, overhead pot rail, scullery and dressers.
    for x,s,w,l,kind in [(-9.52,137.03,5.8,1.04,'Range'),(-10.4,139.91,3.48,1.14,'Prep'),
                          (-10.53,142.39,3.9,.85,'Sink'),(-5.32,137.08,2,.85,'Dresser'),
                          (2.61,142.4,2.4,.83,'Dresser'),(2.62,137.05,2.15,.98,'Prep'),
                          (-2.63,136.93,2.05,.81,'Dresser')]:
        d=unit('Kitchen'+kind,x,s,w,l)
        d.box('iron',0,0,.842,w,l,.055,True)
        for j in [-1,1]:
            for k in [-1,1]:
                d.box('iron',j*(w/2-.08),k*(l/2-.08),0,.062,.062,.86,True)
        d.box('deck',0,0,.17,w-.08,l-.08,.052,True)
        if kind=='Range':
            d.box('iron',0,0,.08,w-.08,l-.05,.75,True)
            d.box('iron',0,0,2.02,w+.23,l+.22,.19,True)
            d.box('iron',0,0,2.2,w*.84,l*.76,.37,True)
            for z in [.77,1.86]:
                d.rod('buff',(-w/2,-.6,z),(w/2,-.6,z),.023,True)
                for u in [-2.7,0,2.7]:d.rod('iron',(u,-.6,z),(u,-.44,z+.16),.023,True)
            for j in range(8):
                u=(j-3.5)*.7
                d.box('deck',u,-.513,.21,.61,.036,.425,True)
                d.rod('buff',(u-.17,-.565,.55),(u+.17,-.565,.55),.021,True)
                d.rod('iron',(u,0,.896),(u,0,.926),.251,True,16)
                if j%3:
                    d.rod('buff',(u,0,.925),(u,0,1.16),.185,True,16)
                    d.rod('iron',(u,0,1.16),(u,0,1.18),.198,True,16)
                    d.rod('iron',(u,-.13,1.1),(u,-.42,1.14),.023,True)
                d.pipe('iron',[(u,-.57,1.89),(u,-.64,1.85),(u,-.64,1.7),(u,-.58,1.68),(u,-.55,1.73)],.011,True)
        elif kind=='Sink':
            for u in [-.96,.96]:
                d.box('iron',u,0,.897,1.8,.73,.127,True)
                d.box('glass',u,0,1.024,1.7,.63,.009,True)
                d.pipe('buff',[(u,-.39,.9),(u,-.39,1.34),(u,-.32,1.41),(u,0,1.41),(u,0,1.31)],.022,True)
        else:
            if kind=='Dresser':
                for sign in [-1,1]:d.box('deck',sign*(w/2-.06),0,.895,.075,.47,1.1,True)
                for z in [1.37,1.94]:d.box('deck',0,0,z,w,.49,.054,True)
            for u in [-.54,0,.54]:
                for j in range(5):
                    z=(1.425 if kind=='Dresser' else .898)+j*.023
                    d.rod('chalk',(u,0,z),(u,0,z+.022),.135,True,14)
    # Fluted piers aligned with the transverse ceiling members between covers.
    for x in [-10.25,-4.65,3.92]:
        for s in [146.885,149.93]:
            d=unit('DiningPier',x,s,.32,.32)
            for z,h,r in [(0,.21,.198),(.21,.08,.168),(.29,1.86,.115),(2.15,.115,.17),(2.265,.13,.218)]:
                d.rod('deck',(0,0,z),(0,0,z+h),r,True,16)
            for j in range(12):
                u,v=.114*cos(j*pi/6),.114*sin(j*pi/6)
                d.rod('buff',(u,v,.31),(u,v,2.14),.009,True,5)
    # Sliding leaves parked alongside the screen. The clear gap is retained.
    s=p['cafeDoor']
    d=unit('CafeSlider',c,s)
    d.box('deck',0,0,2.16,.29,3.68,.125,True)
    for j in [-1,1]:
        for y in [.94,1.72]:d.box('deck',.132,j*y,0,.061,.06,2.16,True)
        for z in [.06,.7,1.98,2.09]:d.box('deck',.132,j*1.33,z,.063,.81,.067,True)
        d.box('deck',.13,j*1.33,.115,.045,.78,.59,True)
        d.rod('buff',(.177,j*.94,.86),(.177,j*.94,1.18),.022,True)
    # Interior reveals, trellis and climbing stems on the starboard window piers.
    bays=[s for s,w in register['starboard']['bays'] if b<s<end]
    for s in bays:
        d=unit('CafeReveal',width-.115,s)
        for z in [.77,.91,1.94,2.29]:d.box('chalk',0,0,z,.16,1.21,.063,True)
    for i,(u,v) in enumerate(zip(bays,bays[1:])):
        d=unit('CafeTrellis',width-.154,(u+v)/2)
        for j in range(8):
            z=.84+j*.185
            for k in [-1,1]:
                d.rod('chalk',(0,-.18*k,z),(0,.18*k,z+.185),.017,True,5)
        for k in [-1,1]:d.box('chalk',0,k*.186,.78,.074,.052,1.57,True)
        pts=[(-.05,.1*sin(j*.84+i),.78+j*.086) for j in range(19)]
        d.pipe('deck',pts,.011,True,5)
        for j,(_,y,z) in enumerate(pts):
            r=.072*(-1)**j
            d.add('buff',[(-.05,y,z),(-.09,y+r,z+.064),(-.073,y+1.45*r,z-.018),(-.079,y+r,z-.046)],[(0,1,2),(0,2,3)],True)
    # Service pipes follow the ceiling with clipped drops on the closed side.
    split,limit,t,back,*_=p['serviceB']
    for x1,x2 in [(-width,split),(split,limit)]:
        for s in [137.75,140.795]:
            d=unit('ServiceBeam',(x1+x2)/2,s)
            d.box('chalk',0,0,2.39,x2-x1,.12,.18,True)
            d.box('chalk',0,0,2.38,x2-x1,.21,.025,True)
    d=unit('PantryPipes',limit-.17,(a+b)/2)
    for j in range(3):
        z=2.06+j*.117
        y=-.64+j*.17
        d.pipe('buff',[(0,-3.31,z),(0,y-.17,z),(0,y,z-.14),(0,y,.19),(0,y+.1,.08),(0,3.32,.08)],.031,True)
        for h in [.37,1.43,1.77]:d.rod('iron',(0,y,h),(0,y,h+.058),.054,True)
        d.rod('iron',(0,y,1.43),(-.101,y,1.43),.014,True)
        d.pipe('iron',[(-.105,y+.069*cos(k*pi/6),1.43+.069*sin(k*pi/6)) for k in range(13)],.012,True)
    for hand in [-1,1]:
        d=unit('TrunkRibs',t*hand,back)
        for y in [.14,1.09,2.04,2.99]:
            d.box('chalk',0,y,0,.11,.11,2.49,True)
        for h in [.09,1.02,2.28]:
            d.box('iron',0,(back-a)/2,h,.072,back-a,.044,True)
            d.box('iron',-hand*t/2,0,h,t,.075,.044,True)
    # Place settings and turned centrepieces follow the actual chair angles.
    from passenger import tables,radius
    for level,x,s,n,style in tables():
        if level!='B' or style=='reception':continue
        d=unit('RestaurantService',x,s)
        if n>2:
            for z,r,h in [(.763,.072,.021),(.784,.028,.126),(.91,.062,.057)]:
                d.rod('buff',(0,0,z),(0,0,z+h),r,True,10)
        for i in range(n):
            theta=2*pi*i/n+(pi/4 if n==4 else pi/2)
            r=radius(n)-.614
            u,v=r*cos(theta),r*sin(theta)
            for z,r,h in [(.763,.093,.008),(.771,.112,.008),(.779,.086,.003)]:
                d.rod('chalk',(u,v,z),(u,v,z+h),r,True,16)
            u,v=u-.15*sin(theta),v+.15*cos(theta)
            for z,r,h in [(.763,.029,.008),(.771,.008,.055),(.826,.032,.057)]:
                d.rod('glass',(u,v,z),(u,v,z+h),r,True,8)
    for x,s in [(-5.1,end-.45),(2.15,end-.45),(8.18,a+.46)]:
        d=unit('RestaurantSideboard',x,s,2.48,.71)
        d.box('deck',0,0,.09,2.36,.59,.82,True)
        d.box('deck',0,0,.91,2.48,.71,.063,True)
        for j in range(4):
            u=(j-1.5)*.58
            for sign in [-1,1]:
                d.box('buff',u,sign*.303,.145,.505,.017,.69,True)
                d.box('deck',u,sign*.32,.185,.437,.023,.61,True)
                d.rod('buff',(u,sign*.33,.67),(u,sign*.38,.67),.024,True)
            for k in range(6):
                h=.973+k*.023
                d.rod('chalk',(u,0,h),(u,0,h+.021),.14,True,14)
