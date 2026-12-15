"""First-class spaces. See study 19 for the limits of the plan fits."""
def rooms(q,routes,area,solid,box):
    p=q.passenger
    Z=q.levels
    routes['passenger']=[]
    def wall(level,s,l,r,doors=(),axis=False):
        # A door in a transverse wall is centred at x. Swap for a side wall.
        h={'d':3.075,'B':2.62,'C':2.74}[level]
        def piece(a,b):
            if b-a<.001:return
            if axis:solid(level,a,b,s-.05,s+.05,h)
            else:solid(level,s-.05,s+.05,a,b,h)
        def trim(x,w,t,z,H,mat):
            X,S=(s,x) if axis else (x,s)
            box('shell',mat,X,S,Z[level]+z,t if axis else w,w if axis else t,H)
        for x,w,label in doors:
            a,b=x-w/2,x+w/2
            assert l<=a<b<=r,(label,a,b,l,r)
            piece(l,a)
            trim(x,w,.1,2.17,h-2.17,'chalk')
            for u in [a,b]:
                trim(u,.095,.18,0,2.2,'deck')
                trim(u,.15,.2,0,.22,'deck')
                trim(u,.16,.2,2.05,.13,'buff')
            trim(x,w+.24,.18,2.18,.112,'deck')
            trim(x,w+.34,.205,2.29,.043,'deck')
            routes['passenger'].append([level,x if axis else s,s if axis else x,w,label,'x' if axis else 's'])
            l=b
        piece(l,r)
    def floor(level,a,b,l,r):
        area(level,a,b,l,r)
        if level!='B':box('shell','deck',(l+r)/2,(a+b)/2,Z[level]-.12,r-l,b-a,.12)
    # C deck runs between both stairs. Preserve the service shaft as a
    # separate circulation system. No speculative shortcut through the casing.
    c,w=p['alley']
    front,rear=p['hallC']
    cross=p['crossings']
    gap=p['crossWidth']
    for station in cross:
        floor('C',station-gap/2,station+gap/2,-c+w/2,c-w/2)
        for side in [-1,1]:
            wall('C',station+side*gap/2,-c+w/2,c-w/2)
    for s,width in [(59.75,front),(129,rear)]:
        wall('C',s,-width,width,[(sign*c,w,'Cabin alley') for sign in [-1,1]])
    for sign in [-1,1]:
        l,r=sorted([sign*(c-w/2),sign*(c+w/2)])
        floor('C',59.75,129,l,r)
        wall('C',sign*(c+w/2),59.8,128.95,axis=True)
        wall('C',sign*(c-w/2),59.8,128.95,[(t,gap,'Cross passage') for t in cross],True)
        # The cross-deck landing runs to the shell, with the enquiry and
        # purser counters facing inboard. Port has the cloakroom.
        floor('C',48,59.75,*sorted([sign*front,sign*13.34]))
        wall('C',sign*13.34,48,59.75,axis=True)
        for s in [48,59.75]:wall('C',s,*sorted([sign*front,sign*13.34]))
        if sign==1:
            wall('C',54.2,front,13.34)
            openings=[(52,.97,'Purser'),(57.1,1.1,'Enquiry')]
        else:
            wall('C',54.2,-13.34,-front)
            openings=[(52,.97,'Bath lobby'),(57.1,1.1,'Cloakroom')]
        wall('C',sign*front,48,59.75,openings,True)
    # D Deck. The centre is open around the foot of the stairs. Two
    # entrance halls flank the landing and lead aft to the reception room.
    mid,end,width=p['dining']
    a,b,r=p['uptake']
    floor('d',59.75,end,-width,width)
    for sign in [-1,1]:
        l,t=sorted([sign*7.6,sign*width])
        floor('d',48,59.75,l,t)
        wall('d',48,l,t)
        wall('d',sign*7.6,48,59.75,[(p['gangwayDoor'],2.25,'D entrance')],True)
        wall('d',59.75,l,t,[(sign*9.4,1.92,'Reception side')])
        wall('d',sign*width,48,end,axis=True)
        wall('d',mid,*sorted([sign*r,sign*width]),[(sign*p['saloonDoor'],2.38,'Dining saloon')])
    solid('d',a,b,-r,r,3.075)
    wall('d',end,-width,width)
    # C ceiling outside the two corridors and landing. Keep seams clear.
    for l,t in [(-width,-c-w/2),(-c+w/2,c-w/2),(c+w/2,width)]:
        runs=[(59.75,end)] if l*t>0 else [(59.75,cross[0]-gap/2),(cross[0]+gap/2,cross[1]-gap/2),(cross[1]+gap/2,end)]
        for u,v in runs:box('shell','chalk',(l+t)/2,(u+v)/2,Z['C']-.12,t-l,v-u,.06)
    # B after landing. Service rooms occupy the port side forward of
    # the restaurant. The café is to starboard, behind a glazed screen.
    a,b,end,c,width=p['restaurant']
    door=p['restaurantDoor']
    wall('B',a,-7.35,7.35,[(door,2.08,'Restaurant reception')])
    floor('B',a,b,4,width)
    floor('B',b,end,-width,width)
    solid('B',a,b,-width,4,2.62)
    wall('B',a,7.35,width)
    wall('B',b,4,width,[(door,1.94,'Restaurant'),(11,1.68,'Café entrance')])
    wall('B',end,-width,width)
    wall('B',width,a,end,axis=True)
    wall('B',-width,b,end,axis=True)
    wall('B',c,b,end,[(p['cafeDoor'],1.7,'Café crossover')],True)
    fittings(q,routes,solid,box)

def fittings(q,routes,solid,box):
    pass
