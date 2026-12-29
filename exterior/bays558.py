"""E starboard, Plate IV. Local trial labels denote groups on the print only."""
from lower36 import Wing
from doors29 import leaves
from fittings import Parts
from skin import zone
from berths59 import stack,wash
from third104 import hardware,edge

# One two-tier frame per two printed places. Direction, head, fittings,
# branch widths, service return and pocket details are model estimates.
# R36-160..165 keep the former group and door order. Add 366..370 last.
# Key, (fore,aft,inside,outside), door x,s, direction, transverse lane,
# end on the axis into the room, list of frame centres and orientations.
ROOMS=(
 ('A1',(165.80,167.57,4.41,7.37),4.41,166.54,1,0,5.62,((6.13,167.16,1,0),)),
 ('A4',(166.37,169.49,9.57,12.94),10.87,169.49,-1,170.02,168.62,((9.98,168.07,0,1),(11.76,167.54,0,-1))),
 ('B4',(170.55,173.70,9.57,12.77),10.87,170.55,1,170.02,171.23,((10.63,172.08,1,0),(10.63,172.81,-1,0))),
 ('B2',(172.54,174.60,4.41,7.37),5.23,174.60,-1,175.16,173.59,((5.87,172.95,-1,0),)),
 ('C3',(178.49,181.35,9.04,11.98),10.22,181.35,-1,181.825,180.24,((9.44,180.26,0,1),(11.08,180.26,0,-1))),
 ('C1',(178.01,181.35,4.41,6.67),5.54,181.35,-1,181.825,180.24,((4.82,179.42,0,1),(6.26,179.42,0,-1))),
 ('A2',(167.57,169.49,4.41,7.37),5.55,169.49,-1,170.02,168.56,((5.87,167.98,-1,0),)),
 ('A3',(165.80,169.49,7.37,9.57),8.47,169.49,-1,170.02,168.35,((7.78,167.53,0,1),(9.16,167.53,0,-1))),
 ('B1',(170.55,172.54,4.41,7.37),6.18,170.55,1,170.02,171.52,((5.87,172.13,1,0),)),
 ('B3',(170.55,174.60,7.37,9.57),8.47,170.55,1,170.02,171.69,((7.78,172.54,0,1),(9.16,172.54,0,-1))),
 ('C2',(178.01,181.35,6.67,9.04),7.855,181.35,-1,181.825,180.24,((7.08,179.42,0,1),(8.63,179.42,0,-1))),
)
STANDS=(('A1',6.55,165.95,1),('A2',6.74,169.34,-1),('B1',5.04,170.70,1),
        ('B2',6.72,174.45,-1),('C1',5.54,178.16,1),('C2',7.855,178.16,1))
MOUTHS=((166.11,166.97),(169.527,170.513),(174.637,175.683),(181.387,182.263))
# Straight leg, turn, angled shoulder, shell end. Room records describe
# rectangular cores. Preserve these polygons for the adjoining shoulders.
RETURNS=((169.49,166.99,166.37,9.57,12.94),(170.55,173.25,173.70,9.57,12.77),
         (181.35,178.76,178.49,9.04,11.98))

def shoulder(w,s,a,b,l,r):
    w.side(l,*sorted((s,a)))
    w.end(a,l,l+1.05)
    w.end(b,l+1.95,r)
    # Real sloping lining. Collision boxes follow its plan at 25 mm.
    pts=[(x,t,w.z(t)) for x,t in [(l+1.05,a+.037),(l+1.95,b+.037),
                                     (l+1.95,b-.037),(l+1.05,a-.037)]]
    hi=[(x,t,z+w.head) for x,t,z in pts]
    for side in [pts[::-1],hi]+[[pts[i-1],pts[i],hi[i],hi[i-1]] for i in range(4)]:
        w.navface('shell','chalk',side)
    for i in range(36):
        x=l+1.05+.025*i
        t=a+(b-a)*(i+.5)/36
        w.nav['obstacles'].append(['E',t-.052,t+.052,x,x+.025])

def divisions(w):
    w.slab(165.80,170.55,4.41,12.94)
    w.slab(170.55,174.60,4.41,12.77)
    # Candidate recess ends inboard of the existing No. 4 projection.
    w.slab(174.60,175.72,4.41,6.00)
    w.slab(178.01,181.35,4.41,11.98)
    w.slab(181.35,182.30,4.41,11.87)
    for s,l,r in [(165.80,4.41,12.94),(167.57,4.41,7.37),(172.54,4.41,7.37),
                  (174.60,4.41,4.8),(174.60,5.66,12.77),(175.72,4.41,6),
                  (178.01,4.41,11.98),(182.30,4.41,11.87)]:w.end(s,l,r)
    for x,a,b in [(6,174.60,175.72),(12.94,165.80,170.55),(12.77,170.55,174.60),
                  (11.98,178.01,181.35),(11.87,181.35,182.30),(7.37,165.80,169.49),
                  (7.37,170.55,174.60),(6.67,178.01,181.35)]:w.side(x,a,b)
    for row in RETURNS:shoulder(w,*row)
    for s,r,doors in [(169.49,12.94,(5.55,8.47,10.87)),(170.55,12.94,(6.18,8.47,10.87)),
                      (181.35,11.98,(5.54,7.855,10.22))]:
        x=4.41
        for u in doors:
            w.end(s,x,u-.43)
            x=u+.43
        w.end(s,x,r)

def furnish(w):
    def level(x,s):return w.deck(x,s,'E')+w.z(s)-w.q.levels['E']
    for key,_,_,_,direction,_,_,frames in ROOMS:
        for x,s,dx,ds in frames:
            width,length=(1.95,.64) if dx else (.64,1.95)
            z=level(x,s)
            def foot(u,v):return level(x+u*dx+v*ds,s+u*ds-v*dx)-z
            w.nav['frames558'].append((key,x,s,dx,ds,ds*direction if ds else dx))
            stack(Parts(w.batches,'ThirdBerth59',zone(s),(x,s,z),(dx,ds)),foot,
                  ds*direction if ds else dx)
            edge(w.batches,(x,s,z),(dx,ds),'BerthEdge135')
            w.nav['thirdBerths59'].append(['E',x,s,width,length])
            w.nav['obstacles'].append(['E',s-length/2,s+length/2,x-width/2,x+width/2])
    for key,x,s,sign in STANDS:
        origin=(x,s,level(x,s))
        wash(Parts(w.batches,'ThirdWash59',zone(s),origin,(-sign,0)))
        hardware(Parts(w.batches,'WashMount135',zone(s),origin,(-sign,0)),.113)
        w.nav.setdefault('transverse501',[]).append(['E',x,s])
        w.nav['thirdWash59'].append(['E',x,s])
        a,b=sorted((s-.10*sign,s+.40*sign))
        w.nav['obstacles'].append(['E',a,b,x-.327,x+.327])

def register(w,row):
    key,box,x,s,sign,lane,end,frames=row
    path=[(3.74,181.42)]
    if lane:path.extend([(3.74,lane),(x,lane),(x,end)])
    else:path.extend([(3.74,s),(end,s)])
    label=w.room(*box,'After starboard cabin bay',path)
    w.opening(s,x,not lane,sign,label,reverse=key in ('A4','C3'))
    leaves[-1]['bay558']=key
    w.nav['bays558'].append([key,len(w.nav['lowerRooms']),len(frames)*2])

def first(ctx):
    w=Wing(ctx,'E',1,2.39)
    assert len(w.nav['lowerRooms'])==159
    w.nav.update(bays558=[],frames558=[],shoulders558=RETURNS,stands558=STANDS)
    divisions(w)
    furnish(w)
    for row in ROOMS[:6]:register(w,row)

def append(ctx):
    w=Wing(ctx,'E',1,2.39)
    assert len(w.nav['lowerRooms'])==365
    for row in ROOMS[6:]:
        register(w,row)
        w.nav['leaves'].append(leaves[-1])
