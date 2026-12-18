"""After C entrance. The enclosed returns lead aft to the public rooms."""
from fittings import Parts
from detail33 import seat,turn
from doors29 import leaves
from joinery import door,paired_door
from baths33 import bench
from craft34 import panel

def entrance(batches,deck,name,x,s,axis,width,mirror):
    d=Parts(batches,name,'stern',(x,s,deck(x,s,'C')),axis)
    paired_door(d,width,2.02,mirror)

def build(q,nav,box,width):
    z=q.levels['C']
    s,top,foot,end=q.wellStairs['aft']['stations']
    partition,back,sideDoor,gate=q.thirdPublic
    nav['thirdFit']=[]
    def wall(l,r,a,b):
        nav['obstacles'].append(['C',a,b,l,r])
        box('shell','chalk',(l+r)/2,(a+b)/2,z,r-l,b-a,-z)
    # Study 354. The exhibit and the comparative C plate agree on the
    # small central projection. Its use and height remain uncertain.
    nose=back-.94
    wall(-.045,.045,foot,nose)
    wall(-.70,.70,nose,nose+.08)
    for j in [-1,1]:
        wall(*sorted([j*.62,j*.70]),nose+.08,back)
    nav['obstacles'].append(['C',nose+.08,back,-.62,.62])
    # The machinery entrance and its bulkhead are in ends46.
    wall(-2.55,2.55,foot-.04,foot+.04)
    for j in [-1,1]:
        def span(l,r):return sorted([l*j,r*j])
        def bulk(l,r,a,b):wall(*span(l,r),a,b)
        def floor(a,b,l,r):
            nav['areas'].append(['C',a,b,*span(l,r)])
            box('shell','deck',j*(l+r)/2,(a+b)/2,z-.11,r-l,b-a,.11)
        floor(s,foot,4.4,10.35)
        floor(foot,back,0,10.35)
        nav['areas'].append(['C',s,foot,*span(2.55,4.4)])
        bulk(2.47,2.56,top,foot)
        bulk(4.355,4.445,s,sideDoor-.81)
        bulk(4.355,4.445,sideDoor+.81,foot)
        bulk(4.4,10.35,partition-.045,partition+.045)
        bulk(2.55,gate-.465,foot-.04,foot+.04)
        bulk(gate+.465,4.4,foot-.04,foot+.04)
        bulk(10.35,10.43,s,back)
        for x,t,w,d in [(gate,foot,.93,.08),(4.4,sideDoor,.09,1.62)]:
            box('shell','chalk',j*x,t,z+2.12,w,d,-z-2.12)
    # A bar occupies the outer port corner of the covered recess.
    wall(-10.35,-8.32,201.53,201.61)
    wall(-8.4,-8.32,202.71,partition)
    box('shell','chalk',-8.36,202.16,z+1.94,.08,1.1,-z-1.94)

def fit(q,nav,batches,deck):
    partition,back,sideDoor,gate=q.thirdPublic
    foot=q.wellStairs['aft']['stations'][2]
    def part(name,x,s,axis=(1,0)):
        return Parts(batches,name,'stern',(x,s,deck(x,s,'C')),axis)
    def furniture(name,x,s,w,h,axis=(1,0)):
        nav['thirdFit'].append(['C',name,x,s,w,h])
        nav['obstacles'].append(['C',s-h/2,s+h/2,x-w/2,x+w/2])
        return part('Third.'+name,x,s,axis)
    for hand in [-1,1]:
        for j in [-1,1]:
            d=part('ThirdSide',hand*4.4,sideDoor+j*.405,(0,hand))
            d.origin.z=deck(hand*4.4,sideDoor,'C')
            paired_door(d,.806,2.02,j==hand)
            leaves[-1].update(kind='public',label='Covered recess',turn=-hand*j,level='C')
        d=part('ThirdRear',hand*gate,foot,(-hand,0))
        door(d,.888,2.04)
        leaves[-1].update(kind='public',label='General room' if hand>0 else 'Smoking room',turn=hand,level='C')
        # The dotted well break is open. Frame the recess up to the solid
        # general/smoking room wall without closing the stair approach.
        for u in (199.26,200.95,202.64,partition-.1):
            d=part('Third.RecessBeam',hand*7.32,u)
            d.box('chalk',0,0,2.51,5.77,.115,.14,True)
            for j in (-1,1):
                d.girder('chalk',(j*2.79,0,2.12),(j*2.39,0,2.52),.09,.10,True)
        d=part('Third.RecessLining',hand*7.34,partition-.072)
        d.box('iron',0,0,0,5.74,.045,.14,True)
        for j in range(5):
            d.box('chalk',(j-2)*1.27,0,0,.105,.056,2.59,True)
        # Exposed frame knees and overhead beams, clear of the entries.
        for i in range(6):
            s=207.63 if i==2 else 204.26+i*1.8  # Study 247, clear both C lights at 207.90
            x=hand*10.255
            d=furniture('Frame',x,s,.153,.087)
            d.box('chalk',0,0,0,.15,.086,2.67,True)
            d.girder('chalk',(0,0,2.09),(-hand*.63,0,2.63),.085,.095,True)
            length=5.85 if s<foot else 10.2
            d.box('chalk',-hand*length/2,0,2.58,length,.105,.123,True)
        for i in range(4):
            s=205.27+2.36*i
            d=furniture('Wall bench',hand*9.71,s,.51,2.15,(0,-hand))
            settle(d,2.15)
    for x in [2.04,5.5,7.99]:
        for s in [209.3,211.64,213.62]:
            # A shorter, estimated last settle leaves both the stair
            # aisle and the approach to the displaced door clear.
            u,length=(2.52,1.36) if x==2.04 and s==213.62 else (x,1.88)
            d=furniture('Settle',u,s,length,.53)
            settle(d,length)
    for x in [-2,-5.42,-7.96]:
        for s in [209.73,212.63]:
            d=furniture('Table',x,s,1.56,.75)
            seat(d,'deck',0,0,.727,1.56,.75,.057,.105,.012)
            for hand in [-1,1]:
                turn(d,'iron',hand*.49,0,[(0,.166),(.032,.169),(.11,.061),(.18,.042),(.61,.036),(.726,.124)],12)
                bench(furniture('Form',x,s+hand*.816,1.59,.358),1.59,.358)
    piano(furniture('Upright',7.11,partition+.464,1.58,.77))
    bench(furniture('Piano stool',7.11,partition+1.22,.69,.377),.69,.377)
    d=furniture('Bar',-9.18,202.14,.43,2.13,(0,1))
    d.box('deck',0,0,0,2.13,.31,.982,True)
    seat(d,'deck',0,0,.982,2.13,.43,.064,.073,.016)
    for i in range(3):panel(d,(i-1)*.667,.16,.134,.57,.71)
    for i in range(3):
        seat(d,'deck',0,-.979,1.075+i*.39,2.08,.22,.042,.042,.009)

def settle(d,L):
    bench(d,L,.51)
    for j in [-1,1]:
        x=j*(L/2-.078)
        d.rod('deck',(x,-.186,.36),(x,-.247,1.047),.031,True)
        d.pipe('deck',[(x,-.204,.71),(x,.135,.71),(x,.173,.683),(x,.173,.446)],.027,True)
    for i in range(4):
        seat(d,'deck',0,-.189-.012*i,.579+.122*i,L,.052,.101,.021,.009)
    seat(d,'deck',0,-.233,1.035,L,.098,.057,.047,.012)

def piano(d):
    # Local negative v faces the room. The keys progress from port to starboard.
    d.box('deck',0,.171,.06,1.55,.345,1.262,True)
    for j in [-1,1]:
        for z in [.18,.895]:panel(d,j*.351,-.024,z,.63,.332)
        turn(d,'deck',j*.702,-.255,[(0,.048),(.084,.062),(.13,.043),(.48,.029),(.543,.057),(.65,.063)],16)
        seat(d,'deck',j*.701,-.151,.643,.118,.458,.212,.032,.011)
    for z,h,depth in [(0,.087,.45),(.637,.067,.707),(1.321,.048,.477)]:
        seat(d,'deck',0,0,z,1.572,depth,h,.043,.011)
    pitch=1.218/52
    for i in range(52):
        x=(i-25.5)*pitch
        d.box('chalk',x,-.229,.705,pitch-.0018,.222,.031,True)
        if i<51 and i%7 not in (1,4):
            d.box('iron',x+pitch/2,-.18,.736,.013,.139,.019,True)
    for x in [-.087,.087]:seat(d,'buff',x,-.225,.064,.047,.244,.034,.022,.008)
    d.box('deck',0,-.06,.828,.822,.13,.031,True)
