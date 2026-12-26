"""B Deck between the Grands. Dimensions in metres, aft stations positive."""
from doors29 import leaves
from fittings import Parts
from after43 import START,END,PITCH,branches
from parlour30 import ALLEY,CORE
from service_stair import limits
from skin import zone

LANE=(ALLEY+CORE)/2
HALL=START
CROSSES=(83.10,88.40,93.70)
# Studies 276 and 280. Advance the B cabin banks four frames at a
# time. Preserve the fitted strip width forward of 29A. The final
# vestibule is still tied to the existing after Grand hall.
def frame_aft(n):
    return round(92.06+(n-.5)*.9144,4)

BANKS=(79.84,87.55,95.26,frame_aft(12),frame_aft(20),round(frame_aft(29)-1.05,4),129)
VESTIBULES={2:frame_aft(8),3:frame_aft(16),4:frame_aft(24),5:123.695}
DIVIDERS=tuple(VESTIBULES.get(i,(a+b)/2)
               for i,(a,b) in enumerate(zip(BANKS,BANKS[1:])))
# Study 202. The last pair starts after a narrow compartment. Keep
# the existing vestibule centre independent of this fitted partition.
RETURN=BANKS[-2]+1.05


def lining(s,w):
    # 280. Full-width lining and a short stool at 24A, as at 33.60.
    if s==113.9:return (w,.024)
    # Study 198. Stepped inner reveals at the two tight after returns.
    return (w-.064,.024) if s in (124,135.9) else (w,.06)

def side_light(s,w):
    # Beyond x 8.85 the rooms meet on the vestibule centreline.
    # Their shorter entrance bounds end at the recess.
    if not BANKS[0]+w/2<s<END-w/2:return False
    walls=[*BANKS,*DIVIDERS,RETURN,START+PITCH,START+2*PITCH,END]
    # Never allow the outside pane to straddle a transverse wall.
    clear=min(abs(s-t) for t in walls)-.05
    span,overhang=lining(s,w)
    return clear>=w/2-.00001 and clear>span/2+overhang

def build(q,nav,box,batches,deck):
    from joinery import door
    fore,aft,turn=limits(q)
    start=q.privateB[2]
    # Leave room for the open baize leaves behind the stair.
    cross_grand=q.privateB[1]-2.55
    paths=nav['midWalks']=[]
    openings=nav['midOpenings']=[]
    rooms=nav['midRooms']=[]
    fit=nav['midFit']=[]
    nav['areas'].append(['B',start,HALL,-13.4,13.4])
    import lockers328
    lockers328.fit(q,nav,box)
    import side330
    side330.fit(q,nav,box,CORE)
    for side in (-1,1):
        tag='port' if side<0 else 'starboard'
        def edges(l,r):return sorted((side*l,side*r))
        def block(a,b,l,r,z=0):
            if min(b-a,r-l)<.00001:return
            if not z:nav['obstacles'].append(['B',a,b,*edges(l,r)])
            # Tag only full-height partitions. Door gaps and sill panels
            # must never hide a glass on the other side of an opening.
            if not z:
                nav.setdefault('mirrorWalls422',[]).append([a,b,*edges(l,r)])
            box('shell','chalk',side*(l+r)/2,(a+b)/2,z,r-l,b-a,2.54-z)
        def wall(axis,t,lo,hi,*holes):
            def piece(a,b,z=0):
                if axis=='s':block(t-.05,t+.05,a,b,z)
                else:block(a,b,t-.05,t+.05,z)
            for x,w in sorted(holes):
                assert lo<=x-w/2 and x+w/2<=hi
                piece(lo,x-w/2)
                # Study 194. The .86 m MidLeaf frames end at 2.099.
                # Lap the fixed head without lowering the open passages.
                piece(x-w/2,x+w/2,2.08 if w in (.86,.736) else 2.12)
                lo=x+w/2
            piece(lo,hi)
        def leaf(label,x,s,axis,turn,w=.86,*,hinge_aft=False):
            d=Parts(batches,'MidLeaf',zone(s),(side*x,s,deck(side*x,s,'B')),(side,0) if axis=='s' else (0,-1 if hinge_aft else 1))
            door(d,w-.036,2.02)
            leaves[-1].update(level='B',kind='public',label=label,turn=side*turn)
        def route(points):paths.append([[side*x,s,'B'] for x,s in points])
        def approach(s):return [(LANE,cross_grand),(LANE,s)]
        # Preserve the open stairwell in the overhead and the service stair return.
        for a,b,l in [(start,fore,0),(fore,aft,turn),(aft,HALL,0)]:
            box('shell','chalk',side*(13.4+l)/2,(a+b)/2,2.54,13.4-l,b-a,.08)
        wall('s',HALL,0,7.35,(LANE,1.14))
        for s,title,swing in [(64.6,'Forward',1),(HALL,'After',-1)]:
            leaf(title+' baize door · '+tag,LANE,s,'s',swing,1.14)
        # Centreline trunks leave three transverse passages around B-99–102.
        x1,x2,x3=CROSSES
        block(98.15,fore,0,CORE)
        block(lockers328.BACK,HALL,0,CORE)
        for s in CROSSES:
            route(approach(s)+[(0,s)])
            openings.append(['Inner cross passage',s,side*CORE,1.10])
        openings.append(['Stewards’ stair return',aft-.57,side*CORE,1.14])
        route(approach(aft-.57)+[(0,aft-.57)])
        route([(0,cross_grand),(LANE,cross_grand),(LANE,135.41),(0,135.41)])
        # Cross bulkhead behind the B-55/56 bedrooms and private promenades.
        wall('s',start,ALLEY,13.4)
        wall('s',HALL,7.35,13.4)
        # Study 194. Retain the unbroken low collision strips. Seat
        # the lining into the floor and cap it inside the deckhead,
        # including the changes of sheer at 90 and 112 m.
        def panel(a,b,low=-.002,top=2.55):
            cuts=[a]+[u for u,_ in q.sheer if a<u<b]+[b]
            for u,v in zip(cuts,cuts[1:]):
                box('shell','chalk',side*13.36,(u+v)/2,low,.10,v-u,top-low)
        for lo,hi in [(start,HALL),(START,END)]:
            nav['obstacles'].append(['B',lo,hi,*edges(13.36-.05,13.36+.05)])
            for s,w in sorted(q.bSide[side]):
                if not lo<s<hi or not side_light(s,w):continue
                w,_=lining(s,w)
                assert lo<s-w/2<s+w/2<hi
                panel(lo,s-w/2)
                panel(s-w/2,s+w/2,top=.96)
                panel(s-w/2,s+w/2,low=1.855)
                lo=s+w/2
            panel(lo,hi)
        for s in [81,85,89,93,97,101,105,109,113,117,121,125,128]:
            box('amidships','chalk',side*LANE,s,2.39,ALLEY-CORE,.09,.15)
        for lo,hi in [(98.4,fore-.2),(aft+.25,HALL-.3)]:
            length=hi-lo
            d=Parts(batches,'AlleyRail',zone(lo),(side*CORE,(lo+hi)/2,deck(side*CORE,(lo+hi)/2,'B')),(0,side))
            h=length/2
            d.pipe('deck',[(-h,0,.94),(-h,.07,.94),(-h+.05,.105,.94),(h-.05,.105,.94),(h,.07,.94),(h,0,.94)],.032,True)
            for i in range(int(length)):
                u=i-(int(length)-1)/2
                d.rod('buff',(u,0,.82),(u,.105,.92),.017,True)
                d.box('buff',u,.015,.82,.088,.03,.12,True)
        def room(label,a,b,l,r,x,s,axis,swing,path,*,hinge_aft=False):
            rooms.append([label,a,b,*edges(l,r)])
            leaf(label,x,s,axis,swing,hinge_aft=hinge_aft)
            route(path)
        def item(label,style,x,s,w,h,sign=1):
            name,a,b,l,r=rooms[-1]
            assert name==label and a<s-h/2<s+h/2<b and l<side*x-w/2<side*x+w/2<r,(name,style)
            nav['obstacles'].append(['B',s-h/2,s+h/2,*edges(x-w/2,x+w/2)])
            fit.append([label,style,side*x,s,w,h,sign,w>=h])
        from service43 import central,wardrobe
        central(side,CORE,approach,wall,room,item,box)
        # Four three-berth cabins inboard. Doors face one another across
        # the middle cross passage. Fold the upper against the centre wall.
        for direction,n,edge in [(-1,100,x1+.55),(1,102,x3-.55)]:
            name='B-'+str(n-(side>0))
            t=x2+direction*.55
            lo,hi=sorted((edge,t))
            if side<0:wall('x',0,lo,hi)
            wall('x',CORE,lo,hi)
            # End baths open into the cross passages, independently of the cabins.
            bath='Bath '+name[2:]
            entrance=edge+direction*.55
            wall('s',edge,0,CORE,(2.48,.86))
            stop=edge-direction*1.22
            room(bath,*sorted((edge,stop)),0,CORE,2.48,edge,'s',direction,
                 approach(entrance)+[(2.48,entrance),(2.48,edge-direction*.64)])
            leaves[-1]['study']=43
            item(bath,'Bath',1.02,edge-direction*.59,1.68,.73)
            edge=stop
            lo,hi=sorted((edge,t))
            wall('s',edge,0,CORE)
            wall('s',t,0,CORE,(1.63,.86))
            room(name,lo,hi,0,CORE,1.63,t,'s',-direction,
                 approach(x2)+[(1.63,x2),(1.63,t+direction*1.46)])
            station=edge-direction*1.19
            for x in (.58,2.72):item(name,'Bed',x,station,.82,1.97)
            item(name,'Basin',2.88,t+direction*.41,.55,.55,-direction)
            d=Parts(batches,'FoldedMid',zone(station),(side*.154,station,deck(side*.154,station,'B')),(0,side))
            d.box('deck',0,0,1.22,1.98,.1,.77,True)
            d.box('chalk',0,.056,1.28,1.86,.03,.63,True)
            d.rod('buff',(-1,.082,1.23),(1,.082,1.23),.019,True)
            for j in [-1,1]:
                d.box('buff',j*.82,.081,1.28,.047,.024,.67,True)
        # Each numbered group has two outboard bedrooms, one inner room,
        # a shared vestibule and a bath. The plan marks W.R. by the outer
        # bedrooms. Retain the entrance lane between the wardrobe and vestibule.
        for i,(a,b) in enumerate(zip(BANKS,BANKS[1:])):
            base=57+6*i+(side<0)
            m=DIVIDERS[i]
            p=approach(m)+[(8.07,m)]
            openings.append(['Cabin vestibule',m,side*ALLEY,1.12])
            if i:wall('s',a,ALLEY,13.36)
            if a==BANKS[-2]:
                # Exhibit 14b shows narrow spaces on both sides. No
                # supported assignment or through route at the shell.
                centre=(a+RETURN)/2
                entry=5.50
                wall('s',RETURN,ALLEY,13.36)
                # Retain room for the grip and hinge barrel when open.
                wall('x',entry,a,RETURN,(centre,.736))
                label='Narrow compartment · '+tag
                rooms.append([label,a,RETURN,*edges(entry,13.36)])
                d=Parts(batches,'MidLeaf',zone(centre),
                        (side*entry,centre,deck(side*entry,centre,'B')),(0,-1))
                door(d,.700,2.02)
                leaves[-1].update(level='B',kind='public',label=label,turn=-side,study=202)
                route(approach(centre)+[(8.35,centre),(12.70,centre)])
                a=RETURN
            wall('x',ALLEY,a,b,(m,1.12),((m+.56+b)/2,.86))
            for direction,edge,n in [(-1,a,base),(1,b,base+2)]:
                t=m+direction*.56
                lo,hi=sorted([edge,t])
                name='B-'+str(n)
                wall('x',7.43,lo,hi)
                wall('s',t,7.43,8.85,(8.07,.86))
                room(name,lo,hi,7.43,13.36,8.07,t,'s',-direction,
                     p+[(8.07,t+direction*1.18),(10.18,t+direction*1.18)])
                # Twin beds perpendicular to the glazing. Leave the entrance
                # lane and a full-height strip beside the outer wall clear.
                for s in [lo+.58,hi-.58]:item(name,'Bed',11.99,s,1.97,.85)
                item(name,'Basin',10.43,edge-direction*.39,.66,.53,direction)
                item(name,'Desk',9.54,edge-direction*.43,.91,.58,direction)
                wardrobe(name,edge,direction,side,p,wall,room,item,batches,deck)
            wall('s',m,8.85,13.36)
            # Close the end of the shared recess without closing the doors.
            wall('x',8.85,m-.56,m+.56)
            wall('s',m-.56,ALLEY,7.43,(6.45,.86))
            wall('s',m+.56,ALLEY,7.43)
            name='Bath '+str(base)+' / '+str(base+2)
            room(name,a,m-.56,ALLEY,7.43,6.45,m-.56,'s',1,
                 approach(m)+[(6.45,m),(6.45,m-1.78)])
            item(name,'Bath',5.19,a+1.08,.75,1.7,side)
            item(name,'Basin',6.67,a+.46,.74,.56,-1)
            item(name,'WC',5.23,m-1.26,.78,.55,side)
            name='B-'+str(base+4)
            sc=(m+.56+b)/2
            room(name,m+.56,b,ALLEY,7.43,ALLEY,sc,'x',1,
                 approach(sc)+[(5.92,sc)])
            item(name,'Bed',6.07,b-.55,1.97,.81)
            if i>=3:item(name,'Bed',6.07,m+1.11,1.97,.81)
            else:item(name,'Basin',6.91,m+1.08,.57,.72,-side)
        first=len(leaves)
        branches(side,nav,box,batches,deck,wall,room,item)
        from service43 import restaurant,smoking,vestibule
        restaurant(side,wall,room,item,box,nav)
        smoking(side,wall,room,item,box,q)
        vestibule(side,wall,room,item,box,route)
        for d in leaves[first:]:d['study']=43
    from fit28 import loose
    loose(nav,batches,deck,fit,'B')
