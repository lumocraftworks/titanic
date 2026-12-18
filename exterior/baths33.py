"""F Deck bathing suite. Keep circulation and the empty basin separate."""
from math import pi,sin,cos
from fittings import Parts
from detail33 import seat,turn
from joinery import door
from doors29 import leaves

def build(q,nav,area,solid,box):
    z=q.levels['Bath']
    s,foot,head,w=q.bathStair
    nav['stairs'].append(['Baths','Bath','8',s,foot,head,w,'x'])
    a,b,l,r=q.basin
    cuts=nav['leisureDoors']=[]
    nav['leisureFit']=[]
    def wall(t,left,right,openings=(),along=False):
        def fill(lo,hi):
            if hi<=lo:return
            if along:solid('Bath',lo,hi,t-.045,t+.045,2.47)
            else:solid('Bath',t-.045,t+.045,lo,hi,2.47)
        for x,width,label in openings:
            fill(left,x-width/2)
            left=x+width/2
            assert not along
            box('shell','chalk',x,t,z+2.075,width,.09,.395)
            cuts.append(['Bath',x,t,width,label])
        fill(left,right)
    def floor(u,v,x,y):
        area('Bath',u,v,x,y)
        box('shell','deck',(x+y)/2,(u+v)/2,z-.105,y-x,v-u,.105)
    # The upper starboard return is independent of the lower frame schedule.
    u,cubicleEnd=q.passage['bathCubicles']
    v=q.passage['bathUpperF']
    inner,poolDoor,front,edgeIn=q.passage['bathPassage']
    edge=13.065
    outer=13.52
    for start,end,L,R in [(u,a,5.48,edge),(b,v,5.48,edge),(a,b,5.48,l),(a,b,r,edge),
                          (front,v,edgeIn,5.48),(v,60.98,foot,outer),(60.98,73.3828,6,outer)]:
        floor(start,end,L,R)
    # No solid floor spans the basin. The walking exclusion includes coping.
    nav['obstacles'].append(['Bath',a-.079,b+.079,l-.079,r+.079])
    depth=q.poolDepth
    box('shell','chalk',(l+r)/2,(a+b)/2,z-depth-.09,r-l,b-a,.09)
    for x in [l-.045,r+.045]:
        box('shell','chalk',x,(a+b)/2,z-depth,.09,b-a,depth)
    for t in [a-.045,b+.045]:box('shell','chalk',(l+r)/2,t,z-depth,r-l+.18,.09,depth)
    # The E Grand slab now covers the whole inboard part of the lobby.
    # Stop the F ceiling at its edge until the cooling room.
    for start,end,L,R in [(front,v,4.32,5.48),(u,v,5.48,edge),(v,60.98,4.32,outer),
                          (60.98,73.3828,6,outer)]:
        box('shell','deck',(L+R)/2,(start+end)/2,z+2.445,R-L,end-start,.026)
    wall(u,5.48,edge)
    wall(edge,u,v,along=True)
    wall(front,edgeIn,edge,[(poolDoor,.88,'Swimming bath')])
    edge=outer
    wall(edge,v,73.3828,along=True)
    wall(5.48,u,front,along=True)
    wall(edgeIn,front,v,along=True)
    # F inner slide behind the stair. Keep the outer steelwork solid until
    # the inboard cooling room and outboard passage can be refitted together.
    from slides287 import opening
    opening(v,1,foot,edge,z,nav,solid,box,'Bath',inner,2.47,face=-1)
    wall(foot,v,s-w/2,along=True)
    wall(foot,s+w/2,60.98,along=True)
    wall(60.98,foot,edge,[(7.36,1.36,''),(10.1,.91,'Changing room')])
    wall(6,60.98,73.3828,along=True)
    wall(67.2,6,edge,[(9.3,1.28,'')])
    wall(70.52,6,edge,[(9.3,.89,'Hot room')])
    wall(73.3828,6,edge)
    # A central lobby with the shampoo room on the forward side of cooling.
    wall(8.45,v,60.98,along=True)
    wall(58.8,8.45,edge,[(10.98,.88,'Shampoo room')])
    # The changing vestibule and shampoo room share a door into cooling.
    # Split off the steam compartment, entered from the hot room.
    wall(11.16,70.52,71.41,along=True)
    wall(11.16,72.37,73.3828,along=True)
    box('shell','chalk',11.16,71.89,z+2.05,.09,.96,.42)
    # 13 pool cubicles and two shower stalls.
    # The forward wall and first shower already close the end bays.
    for j in range(1,13):
        t=u+j*(cubicleEnd-u)/13
        solid('Bath',t-.021,t+.021,5.52,6.85,1.99,'deck')
    # The new partition closes the after shower. Avoid a coplanar divider.
    for j in range(2):
        t=cubicleEnd+j*(front-cubicleEnd)/2
        solid('Bath',t-.038,t+.038,5.52,6.85,2.21)
    # Low service bench clear of stair and both passage lines.
    for x,t,X,S in [(3.6,60.52,2.7,.56),(12.38,51.76,.58,.90)]:
        nav['obstacles'].append(['Bath',t-S/2,t+S/2,x-X/2,x+X/2])
    # Study 298. Two runs turn at a single level landing below E. The
    # starboard end and F bulkhead are unchanged from the transverse study.
    left=head-w
    front,back=s-w/2,s+w/2
    tail=q.grandCurves['lower']['foot']
    deck,mid=q.levels['e'],q.levels['8']
    assert abs((deck-mid)/q.bathRisers['Baths upper']-(mid-z)/q.bathRisers['Baths'])<.00001
    area('8',front+.24,back,left+.24,head)
    # Guard the three newel positions around the landing and both mouths.
    for k,x,t in [('8',head,front),('8',head,back),('8',left,back),
                  ('e',left,tail),('e',head,tail),('Bath',foot,front),('Bath',foot,back)]:
        nav['obstacles'].append([k,t-.05,t+.05,x-.05,x+.05])
    box('shell','deck',head-w/2,s,mid-.105,w,w,.105)
    # Close off the unsurveyed void along the whole stepped recess.
    def lining(l,r,u,v):
        box('shell','chalk',(l+r)/2,(u+v)/2,z,r-l,v-u,deck-.12-z)
    lining(left-.09,left,front,tail)
    lining(left-.09,foot,front-.09,front)
    lining(head,foot,back,back+.09)
    lining(head,head+.09,back+.09,tail)
    lining(left-.09,head+.09,tail,tail+.09)
    # Keep a guard at E deck level above each exposed cheek. The two
    # sloping rails are generated along with the treads in decks.py.
    def guard(l,r,u,v):
        n=max(1,round(((r-l)+(v-u))/.32))
        box('shell','iron',(l+r)/2,(u+v)/2,deck+.914,r-l+.063,v-u+.063,.068)
        for j in range(n+1):
            box('shell','iron',l+(r-l)*j/n,u+(v-u)*j/n,deck,.032,.032,.914)
    guard(left-.045,foot+.045,front-.045,front-.045)
    guard(head+.045,foot+.045,back+.045,back+.045)
    guard(foot+.045,foot+.045,front,back)
    guard(left-.045,left-.045,front,tail)
    guard(head+.045,head+.045,back+.09,tail)

def fit(q,nav,batches,deck):
    def part(name,x,s,axis=(1,0)):
        return Parts(batches,'Baths.'+name,'bridge' if s<65 else 'amidships',(x,s,deck(x,s,'Bath')),axis)
    for level,x,s,w,label in nav['leisureDoors']:
        if not label:continue
        d=Parts(batches,'LeisureLeaf','bridge' if s<65 else 'amidships',(x,s,deck(x,s,level)))
        door(d,w-.032,1.975 if level=='Racquet' else 2.04)
        leaves[-1].update(label=label,kind='leisure',level=level,turn=1 if s<60 else -1)
    def piece(name,x,s,L,D,axis=False):
        w,h=(D,L) if axis else (L,D)
        nav['obstacles'].append(['Bath',s-h/2,s+h/2,x-w/2,x+w/2])
        nav['leisureFit'].append(['Bath',name,x,s,w,h])
        return part(name,x,s,(0,1) if axis else (1,0))
    a,b,l,r=q.basin
    for t in [a,b]:
        seat(part('Coping',(l+r)/2,t),'chalk',0,0,0,r-l+.19,.17,.064,.059,.017)
    for x in [l,r]:
        for i in range(6):
            d=part('Coping',x,a+(i+.5)*(b-a)/6,(0,1))
            seat(d,'chalk',0,0,0,(b-a)/6-.003,.164,.064,.036,.016)
    for t,j in [(a,1),(b,-1)]:
        # Steps at the outboard corners, curved returns above the coping.
        x=r-.61
        d=part('Ladder',x,t)
        for u in [-.265,.265]:
            curve=[(u,j*(.12-.22*cos(i*pi/16)),.55+.22*sin(i*pi/16)) for i in range(17)]
            d.pipe('buff',[(u,-j*.10,-q.poolDepth+.12),*curve,(u,j*.34,.025)],.026,True,12)
            turn(d,'iron',u,j*.34,[(0,.081),(.014,.081),(.04,.047),(.067,.031)])
        for i in range(7):seat(d,'deck',0,-j*.1,-.205-.267*i,.56,.146,.038,.029,.007)
        nav['obstacles'].append(['Bath',min(t,t-j*.4),max(t,t-j*.4),x-.32,x+.32])
    start,end=q.passage['bathCubicles']
    width=(end-start)/13
    stall=(q.passage['bathPassage'][2]-end)/2
    for i in range(13):
        s=start+(i+.5)*width
        d=piece('Cubicle seat',5.81,s,.73,.39,True)
        bench(d,.73,.39)
        d=part('Curtain',6.79,s,(0,1))
        d.rod('buff',(-width/2+.027,0,1.94),(width/2-.027,0,1.94),.014,True)
        for k in range(5):
            u=-.339+k*.042
            d.pipe('buff',[(u,.027*cos(j*pi/6),1.936+.044*sin(j*pi/6)) for j in range(13)],.005,True)
            for j in [-1,1]:d.rod('chalk',(u+.014*j,.021*j,.17),(u+.014*j,.015*j,1.91),.022,True)
        nav['obstacles'].append(['Bath',s-.379,s-.13,6.73,6.85])
        d=part('Hook',5.57,s,(0,1))
        d.pipe('buff',[(0,0,1.68),(0,.087,1.68),(0,.105,1.72)],.012,True)
    for s in [end+.5*stall,end+1.5*stall]:
        d=part('Shower',5.62,s,(0,1))
        d.pipe('buff',[(0,0,.02),(0,0,2.16),(0,.034,2.23),(0,.11,2.26),(0,.53,2.26),(0,.53,2.16)],.017,True)
        turn(d,'buff',0,.53,[(2.08,.126),(2.11,.126),(2.151,.06),(2.18,.022)])
        turn(d,'iron',0,.53,[(0,.102),(.009,.102)])
        d.rod('buff',(0,0,.98),(0,.103,.98),.028,True)
        d.rod('buff',(-.081,.11,.98),(.081,.11,.98),.013,True)
    for s in [end+.5*stall,end+1.5*stall]:
        nav['leisureFit'].append(['Bath','Shower',5.62,s,.53,.25])
    bench(part('Waiting',3.6,60.52),2.7,.56)
    bench(part('Pool bench',12.38,51.76,(0,1)),.90,.58)
    for i in range(3):
        d=piece('Column',8.85+i*1.7,63.07,.38,.38)
        turn(d,'deck',0,0,[(0,.186),(.12,.186),(.19,.136),(.22,.157),(.27,.129),
             (.34,.087),(1.86,.078),(1.9,.116),(1.94,.093),(2.04,.16),(2.11,.18),(2.44,.18)])
    for s in [62.92,65.67]:
        for x in [6.74,12.84]:
            d=piece('Couch',x,s,2.12,.83,True)
            bench(d,2.12,.83)
            seat(d,'chalk',0,0,.463,2.08,.79,.146,.12,.044)
            seat(d,'chalk',-.73,0,.61,.48,.66,.162,.17,.058)
    # Independent screen bays. Studies 246 and 264 keep the lattice
    # in front of the lights, including the angled mouth at 61.05.
    for i in range(4):
        d=part('Cairo screen',13.392,61.84+1.48*i,(0,-1))
        for sign in [-1,1]:
            d.box('deck',sign*.702,0,.68,.064,.091,1.63,True)
        for z in [.68,2.24]:
            d.box('deck',0,0,z,1.45,.09,.072,True)
            d.rod('buff',(-.69,.056,z+.036),(.69,.056,z+.036),.013,True)
        for j in range(6):
            for k in range(6):
                u,z=(j-2.5)*.224,.84+.254*k
                d.pipe('deck',[(u+du,.015,z+dz) for du,dz in [(0,.127),(.112,0),(0,-.127),(-.112,0),(0,.127)]],.012,True,6)
    # Dressing table, framed mirror and a small valuables locker.
    d=piece('Dressing table',11.6,66.8,1.38,.55)
    seat(d,'deck',0,0,.78,1.38,.55,.065,.054,.015)
    for j in [-1,1]:
        for k in [-1,1]:
            turn(d,'deck',j*.59,k*.206,[(0,.038),(.06,.046),(.12,.023),(.59,.039),(.64,.057),(.78,.052)],12)
        d.box('deck',j*.57,-.205,.845,.056,.079,1.23,True)
        d.box('deck',j*.31,.016,.633,.602,.42,.142,True)
        turn(d,'buff',j*.31,.256,[(.665,.022),(.696,.034),(.726,.022)])
    for z in [.94,2.018]:
        d.box('deck',0,-.204,z,1.14,.08,.056,True)
    d.box('iron',0,-.208,.98,1.1,.028,1.04,True)
    from mirrors220 import plate
    plate(d,-.194,.98,1.1,1.04,'Bath dressing table')
    d=piece('Locker',10.42,66.87,.65,.48)
    d.box('deck',0,0,.05,.65,.48,1.24,True)
    for i in range(3):
        d.box('deck',0,.249,.103+.38*i,.58,.026,.349,True)
        d.rod('buff',(.205,.254,.27+.38*i),(.205,.306,.27+.38*i),.021,True)
    for s in [64.05,65.95]:
        d=part('Pierced shade',9.99,s)
        turn(d,'buff',0,0,[(1.92,.036),(2,.111),(2.19,.145),(2.31,.067),(2.324,.12),(2.35,.102),(2.37,.02),(2.45,.02)])
        for j in range(12):
            a=j*pi/6
            d.rod('iron',(.114*cos(a),.114*sin(a),2),(.149*cos(a),.149*sin(a),2.202),.007,True)
    d=piece('Fountain',7.94,66.83,.96,.54)
    turn(d,'chalk',0,0,[(0,.231),(.11,.228),(.193,.137),(.62,.111),(.77,.237),(.832,.259),(.86,.243),(.81,.206),(.75,.035)])
    d.pipe('buff',[(0,-.201,.75),(0,-.201,1.16),(0,-.16,1.21),(0,.015,1.21),(0,.015,1.15)],.014,True)
    for s in [67.2,70.52]:
        d=part('Arch',9.3,s)
        for u in [-1,1]:
            d.box('deck',u*.69,.065,.02,.114,.179,1.93,True)
            d.pipe('deck',[(u*.69*cos(i*pi/24),.065,1.93+.432*sin(i*pi/24)) for i in range(13)],.054,True)
    for s in [68.85,71.93]:
        for x in [6.6,12.91]:
            bench(piece('Slatted bench',x,s,2.16,.68,True),2.16,.68)
            # Demountable back rails above the slatted seats.
            d=part('Backrest',x+(.323 if x>9 else -.323),s,(0,1))
            for u in [-.89,.89]:
                d.rod('deck',(u,0,.41),(u,0,1.14),.027,True,10)
            for z in [.64,.82,1]:
                seat(d,'deck',0,0,z,2.14,.061,.125,.024,.012)
    for x in [9.22,12.6]:
        bench(piece('Shampoo slab',x,57.44,2.06,.81,True),2.06,.81)
        seat(part('Marble',x,57.44),'chalk',0,0,.46,.88,2.11,.15,.096,.036)
        bench(piece('Changing',x,59.87,1.49,.53,True),1.49,.53)

def bench(t,length,depth):
    for j in [-1,1]:
        x=j*(length/2-.106)
        for k in [-1,1]:
            turn(t,'deck',x,k*(depth/2-.069),[(0,.047),(.044,.052),(.088,.035),(.277,.026),(.311,.043),(.33,.035),(.409,.047)],12)
        t.box('deck',x,0,.348,.099,depth-.045,.06,True)
    for j in range(5):seat(t,'deck',0,(j-2)*depth/5,.409,length,depth/5-.01,.051,.025,.006)
