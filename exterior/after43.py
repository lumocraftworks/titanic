"""B Deck branches at the after Grand. Court exhibit 14b, right is forward."""
from fittings import Parts

START=129
END=136.2
JUNCTION=129.84
INNER=7.35
PARTITION=8.66
# Study 206. The middle bay sets back on both strips of exhibit 14b.
# Preserve the entrance lane and existing transverse station datums.
MIDDLE=PARTITION+.30
# Four side doors hinge aft. A forward offset preserves the route
# past the provisional desks in these shortened bays.
ENTRY=.94
LANE=(INNER+PARTITION)/2
PITCH=(END-START)/3


def branches(side,nav,box,batches,deck,wall,room,item):
    nav['areas'].append(['B',START,END,*sorted((side*INNER,side*13.38))])
    box('shell','chalk',side*(INNER+13.38)/2,(START+END)/2,2.54,13.38-INNER,END-START,.08)
    # The windowed lining and sill collision continue from mid42.
    last=START+2*PITCH
    wall('x',PARTITION,START,START+PITCH,(START+ENTRY,.86))
    wall('x',MIDDLE,START+PITCH,last,(START+PITCH+ENTRY,.86))
    wall('s',START+PITCH,PARTITION-.05,13.36)
    wall('s',last,INNER,13.36,(LANE,.86))
    # The end door faces forward, unlike the two leaves off the side of the spur.
    for i in range(3):
        name='B-'+str(93+2*i+(side<0))
        a=START+i*PITCH
        b=a+PITCH
        s=a+ENTRY if i<2 else (a+b)/2
        path=[(3.96,135.41),(3.96,JUNCTION),(LANE,JUNCTION),(LANE,s)]
        if i<2:
            inside=PARTITION if i==0 else MIDDLE
            room(name,a,b,inside,13.36,inside,s,'x',-1,path+[(10.04,s)],hinge_aft=True)
        else:
            room(name,a,b,INNER,13.36,LANE,a,'s',-1,path+[(9.73,s)])
        for station in (a+.50,b-.50):
            item(name,'Bed',11.83,station,1.97,.76)
        item(name,'Basin',9.97,b-.39,.67,.52,1)
        item(name,'Desk',9.95,a+.38,.93,.5,-1)
        if i==2:
            # A folded upper against the transverse wall, clear of hull lights.
            x=side*11.83
            d=Parts(batches,'AfterPullman','after',(x,b-.16,deck(x,b-.16,'B')))
            d.box('deck',0,0,1.20,1.99,.10,.76,True)
            d.box('chalk',0,.061,1.27,1.85,.032,.62,True)
            d.rod('buff',(-1,.091,1.22),(1,.091,1.22),.017,True)
            for j in (-1,1):
                d.box('deck',j*.81,.09,1.24,.056,.028,.69,True)
                d.box('buff',j*.81,.11,1.79,.078,.035,.104,True)
            upper_detail(d)


def upper_detail(d):
    # Study 210. Wall at local y=-.11. Two standards bridge the
    # space behind the stowed berth. The pivot runs at y=.091.
    for sign in (-1,1):
        u=sign*.81
        d.box('deck',u,-.081,1.16,.082,.066,.86,True)
        d.box('buff',u,.019,1.192,.062,.158,.055,True)
        d.rod('buff',(u-.046,.091,1.22),(u+.046,.091,1.22),.032,True,10)
        d.rod('buff',(sign*.99,.091,1.22),(sign*1.013,.091,1.22),.024,True)
        d.box('buff',u,.009,1.98,.038,.202,.019,True)
        d.box('buff',u,.11,1.86,.038,.018,.137,True)
        d.rod('buff',(u,.12,1.833),(u,.138,1.833),.014,True)
    # Return the framed underside around the inset field.
    for z in (1.25,1.873):
        d.box('deck',0,.081,z,1.89,.026,.036,True)
    for u in (-.93,0,.93):
        d.box('deck',u,.081,1.281,.034,.026,.595,True)

    # Figure 109 comparison. Both existing lowers place their
    # pillow toward +x. Fit a tapered wire holder below the rail.
    c=.36
    for j in (-1,1):
        d.box('deck',c+j*.15,-.097,.924,.055,.031,.184,True)
    for i in range(3):
        w=.13+i*.02
        y=-.043+i*.032
        z=.94+i*.075
        d.pipe('buff',[(c-w,-.09,z),(c-w,y-.015,z),(c-w+.015,y,z),
                       (c+w-.015,y,z),(c+w,y-.015,z),(c+w,-.09,z)],.004,True,6)
    for z in (.94,1.09):
        d.rod('buff',(c-.15,-.09,z),(c+.15,-.09,z),.004,True,6)
    for j in range(-6,7):
        u=c+j*.019
        d.pipe('buff',[(u,-.09,1.09),(u,-.09,.94),(u,-.043,.94),
                       (c+j*.025,.021,1.09)],.0026,True,5)
