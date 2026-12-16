"""B Deck between the Grands. Dimensions in metres, aft stations positive."""
from doors29 import leaves
from fittings import Parts
from joinery import door
from parlour30 import ALLEY,CORE
from service_stair import limits
from skin import zone

LANE=(ALLEY+CORE)/2
HALL=129
CROSSES=(83.10,88.40,93.70)
BANKS=(79.84,87.55,95.26,102.97,110.68,118.39,129)


def build(q,nav,box,batches,deck):
    fore,aft,turn=limits(q)
    start=q.privateB[2]
    paths=nav['midWalks']=[]
    rooms=nav['midRooms']=[]
    fit=nav['midFit']=[]
    nav['areas'].append(['B',start,HALL,-13.4,13.4])
    for side in (-1,1):
        tag='port' if side<0 else 'starboard'
        def edges(l,r):return sorted((side*l,side*r))
        def block(a,b,l,r,z=0):
            if min(b-a,r-l)<.00001:return
            if not z:nav['obstacles'].append(['B',a,b,*edges(l,r)])
            box('shell','chalk',side*(l+r)/2,(a+b)/2,z,r-l,b-a,2.54-z)
        def wall(axis,t,lo,hi,*holes):
            def piece(a,b,z=0):
                if axis=='s':block(t-.05,t+.05,a,b,z)
                else:block(a,b,t-.05,t+.05,z)
            for x,w in sorted(holes):
                assert lo<=x-w/2 and x+w/2<=hi
                piece(lo,x-w/2)
                piece(x-w/2,x+w/2,2.12)
                lo=x+w/2
            piece(lo,hi)
        def leaf(label,x,s,axis,turn,w=.86):
            d=Parts(batches,'MidLeaf',zone(s),(side*x,s,deck(side*x,s,'B')),(side,0) if axis=='s' else (0,1))
            door(d,w-.036,2.02)
            leaves[-1].update(level='B',kind='public',label=label,turn=side*turn)
        def route(points):paths.append([[side*x,s,'B'] for x,s in points])
        def approach(s):return [(LANE,58.23),(LANE,s)]
        # Preserve the open stairwell in the overhead and the service stair return.
        for a,b,l in [(start,fore,0),(fore,aft,turn),(aft,HALL,0)]:
            box('shell','chalk',side*(13.4+l)/2,(a+b)/2,2.54,13.4-l,b-a,.08)
        wall('s',HALL,0,7.35,(LANE,1.14))
        for s,title,swing in [(64.6,'Forward',1),(HALL,'After',-1)]:
            leaf(title+' baize door · '+tag,LANE,s,'s',swing,1.14)
        # Centreline trunks leave three transverse passages around B-99–102.
        x1,x2,x3=CROSSES
        block(start,x1-.55,0,CORE)
        block(x3+.55,fore,0,CORE)
        block(aft,HALL,0,CORE)
        block(fore,aft-1.14,turn,CORE)
        for s in CROSSES:route(approach(s)+[(0,s)])
        route(approach(aft-.57)+[(0,aft-.57)])
        route([(0,57.31),(LANE,57.31),(LANE,135.41),(0,135.41)])
        # Cross bulkhead behind the B-55/56 bedrooms and private promenades.
        wall('s',start,ALLEY,13.4)
        wall('s',HALL,7.35,13.4)
        wall('x',13.36,start,HALL)
        for i,s in enumerate([81,85,89,93,97,101,105,109,113,117,121,125,128]):
            box('amidships','chalk',side*LANE,s,2.39,ALLEY-CORE,.09,.15)
        for lo,hi in [(95.1,fore-.2),(aft+.25,HALL-.3)]:
            length=hi-lo
            d=Parts(batches,'AlleyRail',zone(lo),(side*CORE,(lo+hi)/2,deck(side*CORE,(lo+hi)/2,'B')),(0,side))
            h=length/2
            d.pipe('deck',[(-h,0,.94),(-h,.07,.94),(-h+.05,.105,.94),(h-.05,.105,.94),(h,.07,.94),(h,0,.94)],.032,True)
            for i in range(int(length)):
                u=i-(int(length)-1)/2
                d.rod('buff',(u,0,.82),(u,.105,.92),.017,True)
                d.box('buff',u,.015,.82,.088,.03,.12,True)
        for a,b in [(x1+.55,x2-.55),(x2+.55,x3-.55)]:block(a,b,0,CORE)
        block(start,HALL,ALLEY,13.31)
