"""Forward A Deck. Court exhibit 14b and the local trial in study 286.

Live passage and doorway positions come from these controls. Unresolved
service rooms remain reserves. No route is inferred through the forward face.
"""

# Each pair is a separate approach from the port or starboard alley.
HOUSE=9.53
INNER=3.05
ALLEY=4.45
LANE=(INNER+ALLEY)/2
DIVIDER=6.94
LOCKER=8.68
TRIPLE=5.65
THICK=.084
FRONT=22.10
AFT=55.92
BAIZE=49.86
# A-28 and A-32 flank an unlettered compartment. Keep the door fit
# derived in 284. It adds 45 and 55 mm to the gross frame interval.
STRIP=(47.6666,48.681)
# Study 286, local endpoint registration. Keep the two other alternatives
# in the survey. A jamb is not known to stand on every frame centre.
FRAMES=(77,74,70,69,66,62,61,58,54,53,49,48,44,43,40)
FACES=(1.13,2.68,3.56,5.99,7.58)
# Frame intervals at the centres of the symbols on Read sheet 6.
BAYS=(71.5,69.5,68.5,66.5,64.5,62.5,61.5,60.5,58.5,56.5,
      54.5,53.5,52.5,50.5,46.5,44.5,43.5,41.5)
# Branch and opening sides. A-13 is absent.
ROWS=(
    ((6,8),(10,12),(14,16),(18,20),(22,24),(26,28),(30,32)),
    ((5,7),(9,11),(15,17),(19,21),(23,25),(27,29),(31,33))
)
# Approximate service readings from the continuous plan, independent of
# the side-light fit. Keep the forward bath entry clear of the crosswalk.
CROSS=(26.22,27.20)
CORE=(29.72,31.68,41.72,44.12)
BATH_END=50.37

def layout(frame_zero,nav):
    """Build the same boundary list for a dry walk and a Blender export."""
    def frame(n):return round(frame_zero-(n-.5)*.9144,4)
    banks=list(map(frame,FRAMES))
    banks[0]=FRONT
    banks[-1]=AFT
    banks[10:12]=STRIP
    lights=list(map(frame,BAYS))
    inner=HOUSE-THICK/2
    marks=nav['house289']=dict(rooms=[],service=[],walks=[],lights=lights,banks=banks)
    leaves=[]
    panels=[]
    def plate(a,b,l,r,base=0,top=None):
        if min(b-a,r-l)<.00001:return
        if not base:nav['obstacles'].append(['A',a,b,l,r])
        panels.append((a,b,l,r,base,top))
    for j,hand in enumerate((-1,1)):
        side='port' if hand<0 else 'starboard'
        def bounds(l,r):return sorted((hand*l,hand*r))
        def room(name,a,b,l,r,bank='rooms'):
            marks[bank].append([name,a,b,*bounds(l,r)])
        def walk(name,*points):
            marks['walks'].append([name,[[hand*x,s] for x,s in points]])
        def gate(name,t,x,axis,direction,width=.86):
            # Return (centre, opening width) to the wall builder. The local
            # normal follows Fittings.Parts. Set the open position explicitly.
            if axis=='s':
                X,S=hand*x,t
                turn=-hand*direction
                vector=(hand,0)
            else:
                X,S=hand*t,x
                turn=hand*direction
                vector=(0,1)
            leaves.append((name,X,S,vector,turn,width-.084))
            return (x,width)
        def wall(axis,t,lo,hi,*doors,glass=None):
            def piece(a,b,h=0,top=None):
                u,v=t-THICK/2,t+THICK/2
                if axis=='s':plate(u,v,*bounds(a,b),h,top)
                else:plate(a,b,*bounds(u,v),h,top)
            for p,w in sorted(doors):
                assert lo<=p-w/2 and p+w/2<=hi,(axis,t,lo,hi,p,w)
                piece(lo,p-w/2)
                if glass:
                    low,rise=glass
                    piece(p-w/2,p+w/2,0,low)
                    piece(p-w/2,p+w/2,low+rise)
                else:piece(p-w/2,p+w/2,2.065)
                lo=p+w/2
            piece(lo,hi)
        def across(s,l,r,*doors,**kw):wall('s',s,l,r,*doors,**kw)
        def along(x,a,b,*doors,**kw):wall('x',x,a,b,*doors,**kw)
        def reserve(name,a,b,l=0,r=INNER):
            room(name+' · '+side,a,b,l,r,'service')
            plate(a,b,*bounds(l,r))
        across(FRONT+THICK/2,0,HOUSE,*[(x,.63) for x in FACES],glass=(1.21,1.036))
        along(inner,FRONT+THICK,AFT,*[(s,.64) for s in lights],glass=(1.005,.993))
        if j==0:
            plate(FRONT+THICK,23.94,-THICK/2,THICK/2)
            plate(CROSS[1],CORE[0],-THICK/2,THICK/2)
        # Fore end. Aligned lights at x 3.56 face the ends of the alleys.
        # Keep the front continuous. No entry from the lookout is proven.
        for n,l,r,end,x,t,turn in [(2-j,0,INNER,23.94,INNER,23.13,-1),
                                     (4-j,ALLEY,inner,banks[1],ALLEY,24.13,1)]:
            name='A-'+str(n)
            room(name,FRONT,end,l,r)
            along(x,FRONT+THICK,end,gate(name,x,t,'x',turn))
            walk(name,(LANE,t),(x+turn*1.08,t))
        # The forward plate of each reserve closes the preceding room.
        reserve('Forward baths' if j==0 else 'Bath and pantry',23.94,CROSS[0])
        walk('First crossing · '+side,(LANE,sum(CROSS)/2),(0,sum(CROSS)/2))
        if not j:
            name='Gentlemen’s lavatory'
            room(name,CROSS[1],CORE[0],0,INNER,'service')
            along(INNER,CROSS[1],CORE[0],gate(name,INNER,27.90,'x',-1))
            across(CROSS[1],0,INNER)
            walk(name,(LANE,27.90),(1.50,27.90))
        else:reserve('Service and WC reserve',CROSS[1],CORE[0])
        for name,a,b in zip(('Forward fan','No. 1 casing','After fan'),CORE,CORE[1:]):
            reserve(name,a,b)
        # Reserve the stewardess space and the labelled WCs. The ladies'
        # entrance faces the aft crossing, immediately forward of the baths.
        if j==0:
            reserve('Stewardess',CORE[-1],STRIP[0],1.00,INNER)
            plate(CORE[-1],STRIP[0],-1.00,-1.00+THICK)
            plate(CORE[-1],STRIP[0],INNER-THICK,INNER)
            name='Ladies’ lavatory'
            marks['service'].append([name,CORE[-1],STRIP[0],-1.00,INNER])
            across(STRIP[0],-INNER,1.00,gate(name,STRIP[0],0,'s',-1))
            walk(name,(LANE,sum(STRIP)/2),(0,sum(STRIP)/2),(0,45.85))
        reserve('Aft baths',STRIP[1],BATH_END)
        walk('Second crossing · '+side,(LANE,sum(STRIP)/2),(0,sum(STRIP)/2))
        baize='A Deck baize door · '+side
        across(BAIZE,INNER,ALLEY,gate(baize,BAIZE,LANE,'s',1,1.04))
        walk(baize,(LANE,56.90),(LANE,22.70))
        # Seven pairs in two rows on each side. Open the short branch
        # ends to the longitudinal alley. Preserve each L-marked recess.
        across(banks[1],ALLEY,HOUSE)
        for i,(n,m) in zip((1,3,4,6,7,9,11),ROWS[j]):
            a,b=banks[i:i+2]
            along(ALLEY,a,b)
            along(DIVIDER,a,b)
            enters_aft=i in (1,4,7,11)
            entry=b if enters_aft else a
            centre=(entry+(banks[i+2] if enters_aft else banks[i-1]))/2
            turn=-1 if enters_aft else 1
            gates=[]
            for num,l,r,x in [(n,ALLEY,DIVIDER,5.12),(m,DIVIDER,inner,7.69)]:
                name='A-'+str(num)
                room(name,a,b,l,r)
                gates.append(gate(name,entry,x,'s',turn))
                walk(name,(LANE,centre),(x,centre),(x,entry+turn*1.16))
            across(entry,ALLEY,HOUSE,*gates)
            if i in (3,6):across(b,ALLEY,HOUSE)
        for i in (2,5,8,12):
            a,b=banks[i:i+2]
            along(LOCKER,a,b)
            room('L mark '+str(i)+' · '+side,a,b,LOCKER,inner,'service')
            walk('Branch '+str(i)+' · '+side,(LANE,(a+b)/2),(8.20,(a+b)/2))
        # Keep the longitudinal door and sealed hull end distinct from the
        # two neighbouring branches. Study 284 supplies hardware clearance.
        name='A Deck strip · '+side
        a,b=STRIP
        centre=(a+b)/2+.02
        across(a,ALLEY,HOUSE)
        across(b,ALLEY,HOUSE)
        along(ALLEY,a,b,gate(name,ALLEY,centre,'x',1,.735))
        room(name,a,b,ALLEY,inner,'service')
        walk(name,(LANE,centre),(8.94,centre))
        # The final spur bends toward the lift hall. The triple bedrooms
        # set the shoulder of the house, independently of the lift front.
        a,b=banks[-2:]
        name='A-'+str(34+j)
        across(a,TRIPLE,HOUSE,gate(name,a,6.32,'s',1))
        along(TRIPLE,a,b)
        across(b-THICK/2,TRIPLE,HOUSE)
        room(name,a,b,TRIPLE,inner)
        centre=(a+banks[-3])/2
        walk(name,(LANE,centre),(6.32,centre),(6.32,a+1.21))
    return panels,leaves

def build(q,nav,box,batches,deck):
    from doors29 import record,leaves
    from fittings import Parts
    from joinery import frame
    panels,gates=layout(q.frameZero,nav)
    z=q.levels['A']
    height=q.levels['T']-z-.125
    for a,b,l,r,base,top in panels:
        # Split broad faces to follow the camber at the A and Boat slabs.
        from math import ceil
        count=ceil((r-l)/1.6)
        for i in range(count):
            w=(r-l)/count
            box('shell','chalk',l+(i+.5)*w,(a+b)/2,z+base-.002,w,b-a,(top or height)-base+.004)
    for name,x,s,axis,turn,width in gates:
        d=Parts(batches,'HouseLeaf','bridge',(x,s,deck(x,s,'A')),axis)
        record(d,width,1.99,name,'public')
        leaves[-1].update(level='A',turn=turn,secondary=True,study=289)
        # A centred leaf, with the fixed stops on the side opposite the
        # swing. Leave the full 42 mm beside each edge for the knuckle.
        r=width/2
        fixed=Parts(batches,'HouseJamb','bridge',d.origin,axis)
        fixed.box('iron',0,0,0,width+.12,.148,.026)
        fixed.box('chalk',0,0,1.99,width+.15,.128,.092)
        d.box('deck',0,0,.024,width,.048,1.966)
        for sign in (-1,1):
            fixed.box('chalk',sign*(r+.061),0,0,.048,.114,2.04)
            fixed.box('deck',sign*(r+.015),-turn*.051,.026,.064,.029,1.975)
            for z in [.12,.79,1.89]:
                d.box('deck',0,sign*.028,z,width-.04,.008,.052,True)
            for j in [-1,1]:
                d.box('deck',j*(r-.049),sign*.028,.169,.052,.008,1.72,True)
            u=r-.084
            d.box('buff',u,sign*.029,.86,.061,.009,.18,True)
            d.rod('buff',(u,sign*.03,.99),(u,sign*.081,.99),.014,True)
            d.rod('buff',(u,sign*.081,.99),(u-.103,sign*.081,.99),.014,True)
        for z in (.24,1.04,1.72):d.rod('iron',(-r,0,z),(-r,0,z+.105),.014,True)
    # A single fixed pane at each elevation mark. The crossbars are one
    # exterior sash. Deep jambs continue to a plain inner return.
    def light(name,x,s,axis,w,sill,h):
        d=Parts(batches,name,'bridge',(x,s,deck(x,s,'A')+sill),axis)
        frame(d,w,h,divisions=2,glazed=False)
        r=w/2
        d.add('pane',[(-r,.021,0),(-r,.021,h),(r,.021,h), (r,.021,0)],[(0,1,2,3)])
        for k in [-1,1]:d.box('deck',k*(r-.012),-.032,-.018,.041,.124,h+.036)
        d.box('deck',0,-.032,-.016,w,.124,.047)
        d.box('deck',0,-.032,h-.041,w,.124,.058)
        d.box('deck',0,-.104,-.017,w+.012 if abs(x)==2.68 else w+.038,.056,.031)
    for hand in [-1,1]:
        for x in FACES:light('A.Front',hand*x,FRONT,(1,0),.63,1.21,1.036)
        for s in nav['house289']['lights']:light('Cabin',hand*HOUSE,s,(0,hand),.64,1.005,.993)
