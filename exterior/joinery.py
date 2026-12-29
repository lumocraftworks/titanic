"""A and B deck fenestration and the exterior faces of closed doors."""
from math import cos,sin,pi
from fittings import Parts
from skin import zone

def forward_b_light(s,w):
    # Study 284. The last forward cabin reaches the boarding lobby.
    return 26.08+w/2<s<55.70-w/2

def b_side_frame(d,w,span):
    # One fixed sash at the elevation mark. The frame and deep lining
    # stay in the shell when small trim or cabin fittings stream out.
    h=.895
    r=w/2
    frame(d,w,h,glazed=False)
    d.add('pane',[(-r,.021,0),(-r,.021,h),(r,.021,h),(r,.021,0)],[(0,1,2,3)])
    # The sill and head lap both the sloping wall and the level pane.
    depth=.188 if d.origin.y>79.84 else .18 if d.origin.y>29.76 else .142
    y=.029-depth/2
    for sign in (-1,1):
        d.box('deck',sign*(span/2-.009),y,-.017,.039,depth,h+.034)
        if span<w:
            # Cover the shoulder between the full outer sash and narrower
            # lining. Keep this lip outboard of the transverse divider.
            d.box('deck',sign*(r-.025),-.008,-.017,.064,.074,h+.034)
    d.box('deck',0,y,-.019,span,depth,.043)
    d.box('deck',0,y,h-.024,span,depth,.043)

def frame(d,w,h,arch=False,divisions=1,glazed=True,overhang=.06,interior=False):
    # Local y points outboard. The glazing sits behind the proud frame.
    r=w*.5
    shoulder=h-r if arch else h
    border=[(-r,0),(-r,shoulder)]
    if arch:border.extend([(-r*cos(i*pi/12),shoulder+r*sin(i*pi/12)) for i in range(1,12)])
    border.extend([(r,shoulder),(r,0)])
    finish='deck' if interior else 'chalk'
    if glazed:d.add('pane' if d.name in ('Gymnasium','GymAft','Officers','B.Front','StairLight') else 'glass',[(x,.021,z) for x,z in border],[tuple(range(len(border)))],interior)
    if d.name in ('B.Front','StairLight'):
        # Study 182. Bridge the gap from the outer glass to the lining,
        # allowing a rebate for the rigid sash over a cambered sill.
        for sign in (-1,1):
            d.box('deck',sign*(r-.011),-.031,-.018,.043,.116,h+.036)
        d.box('deck',0,-.031,-.017,w,.116,.050)
        d.box('deck',0,-.031,h-.033,w,.116,.050)
        d.box('deck',0,-.11,-.017,w+.036,.064,.031)
    for a,b in zip(border,border[1:]):
        d.girder(finish,(a[0],.046,a[1]),(b[0],.046,b[1]),.074,.048,True)
    d.box(finish,0,.055,-.049,w+2*overhang,.151,.066,True)
    for i in range(1,divisions):
        d.box(finish,w*(i/divisions-.5),.046,0,.032,.04,shoulder,True)
    if divisions>1:
        d.box(finish,0,.046,shoulder*(.55 if arch else .76),w,.042,.035,True)
    if arch:
        d.box(finish,0,.048,shoulder,w,.045,.037,True)
        for i in [1,2,3]:
            d.girder(finish,(0,.05,shoulder),(r*cos(i*pi/4),.05,shoulder+r*sin(i*pi/4)),.036,.028,True)

def paired_door(d,w,h,mirror,light=False):
    # Mirror the hardware and jamb across the panel centre without reversing
    # the finished face. Reflect winding too, including streamed detail.
    if not mirror:
        door(d,w,h,light)
        return
    local={}
    ux,us=d.axis[:2]
    x,s,z=d.origin
    door(Parts(local,d.name,d.section,d.origin,(ux,us)),w,h,light,reverse=True)
    for key,(pts,faces) in local.items():
        v,f=d.batches.setdefault(key,([],[]))
        base=len(v)
        for X,Y,Z in pts:
            a=2*((X-x)*ux+(-Y-s)*us)
            v.append((X-a*ux,Y+a*us,Z))
        for face in faces:f.append(tuple(base+i for i in face[::-1]))

def glazed_leaf(d,w,h):
    """One aperture, one pane. Local y is normal to the two door faces."""
    z=h-.43
    half=.20
    if d.name in ('LobbyLeaf','GrandLobby'):
        # 510 and 514. Bevel the meeting stile 1:24 on the inboard face.
        # paired_door reflects the entire assembly at the other jamb.
        def board(left,a,b):
            def end(x,cut):
                return [(x-cut,.0025,a),(x,.0675,a),(x,.0675,b),(x-cut,.0025,b)]
            d.sweep('deck',[end(left,0),end(w/2,.065/24)])
        board(-w/2,.032,z-half)
        board(-w/2,z+half,h+.015)
        board(half,z-half,z+half)
        d.box('deck',-(w/2+half)/2,.035,z-half,w/2-half,.065,2*half)
    else:
        for a,b in [(.015,z-half),(z+half,h+.015)]:
            d.box('deck',0,.035,a,w,.065,b-a)
        for sign in (-1,1):
            d.box('deck',sign*(w/2+half)/2,.035,z-half,w/2-half,.065,2*half)

    n=32
    angles=[(cos(i*2*pi/n),sin(i*2*pi/n)) for i in range(n)]
    def surround(material,profile):
        # Closed section swept round the light. The outer timber loop
        # follows the square cutout and meets the four straight rails.
        pts=[]
        faces=[]
        for j,(radius,y) in enumerate(profile):
            for i,(u,v) in enumerate(angles):
                r=radius or half/max(abs(u),abs(v))
                pts.append((r*u,y,z+r*v))
                a=j*n
                b=((j+1)%len(profile))*n
                k=(i+1)%n
                faces.append((a+i,b+i,b+k,a+k))
        d.add(material,pts,faces)
    surround('deck',[(.151,.0025),(None,.0025),(None,.0675),(.151,.0675)])
    surround('iron',[(.137,-.021),(.165,-.021),(.176,-.011),(.176,.0025),
                      (.151,.0025),(.151,.0675),(.176,.0675),(.176,.081),
                      (.165,.091),(.137,.091)])
    d.add('pane',[(.137*u,.035,z+.137*v) for u,v in angles],[tuple(range(n))])

def door(d,w,h,light=False,*,reverse=False,sill=.16):
    from doors29 import record
    two_sided = d.name in ('GrandSide','GrandLobby','GrandService','A.Door','SuiteLeaf','LobbyLeaf','GymEntry','GymService','QuarterLeaf','OfficersDoor','LampRoom','LeisureLeaf','ThirdSide','ThirdRear','ThirdFront','GrandEntry','AfterAccess','ForwardLeaf','MidLeaf','CrewLeaf','EndLeaf','WatchLeaf','PantryLeaf','ServiceLeaf','B.FrontDoor','LowerLeaf')
    if d.name!='ChartDoor' and (d.name!='BoardingDoor' or abs(d.origin.x)>13.4):
        record(d,w,h,reverse=reverse)
        from doors29 import leaves
        leaves[-1]["roundLight"]=light
        if d.name=='ChartLocker':
            # 506. The three barrels stand forward of the cabinet opening.
            leaves[-1]['hingeStation']=d.origin.y-.105
        if two_sided:
            leaf=leaves[-1]
            leaf.update(kind='suite',label='Boarding lobby' if d.name=='LobbyLeaf' else ('B-52' if d.origin.x<0 else 'B-51')+' promenade')
            if d.name=='A.Door':
                leaf.update(kind='public',level='A',label='Starboard gallery' if d.origin.x>0 else 'Port Grand vestibule')
            if d.name.startswith('Gym'):leaf.update(kind='gym',label='Gymnasium' if d.name=='GymEntry' else 'Forward gym compartment')
            if d.name in ('LobbyLeaf','GrandLobby'):
                # The forward and aft B lobby pairs open outboard on exhibit 14b.
                leaf['hingeX']=d.origin.x+d.left.x*.065
            else:leaf['turn']*=-1
            # The room side now needs a grip as well as the gallery face.
            d.box('iron',w*.35,0,.87,.068,.022,.213,True)
            d.rod('iron',(w*.35,0,1),(w*.35,-.085,1),.024,True)
            d.rod('iron',(w*.35,-.085,1),(w*.35-.13,-.085,1),.019,True)
    fixed=Parts(d.batches,'FixedJamb.'+d.name,d.section,d.origin,d.axis[:2])
    if light:glazed_leaf(d,w,h)
    elif d.name=='AfterAccess' or getattr(d,'medical613',False) or hasattr(d,'crew616'):
        # Allow for the rising D Deck under the open stair-hall leaves.
        d.box('deck',0,.035,.024,w,.065,h-.009)
    else:d.box('deck',0,.035,.015,w,.065,h)
    if d.name=='ChartLocker':
        # 506. Each frame covers half the 1.16 m case. The opposite
        # side is reflected by paired_door, including its single upright.
        fixed.box('iron',0,.038,0,.58,.073,.004,True)
        fixed.box('chalk',-(w/2+.0235),.038,0,.023,.073,h+.06,True)
        fixed.box('chalk',0,.038,h+.028,.58,.073,.079,True)
    elif hasattr(d,'crew616'):
        # At the well the inboard doors swing into the rooms, the two
        # weather leaves towards the hatch. Keep each pin on its jamb.
        medical_pivot=.105 if d.crew616>0 else -.038
        if leaf['us']:leaf['hingeX']=d.origin.x+medical_pivot*leaf['us']
        else:leaf['hingeStation']=d.origin.y-medical_pivot*leaf['ux']
        fixed.box('iron',0,0,0,w+.06,.14,.008,True)
        for j in (-1,1):fixed.box('chalk',j*(w/2+.041),0,0,.042,.12,h+.024,True)
        fixed.box('chalk',0,0,h+.024,w+.13,.12,.070,True)
    elif getattr(d,'medical613',False):
        # The forward hinge stands on the outboard face.
        medical_pivot=.105
        leaf['hingeX']=d.origin.x+medical_pivot
        fixed.box('iron',0,0,0,w+.06,.14,.008,True)
        for j in (-1,1):fixed.box('chalk',j*(w/2+.041),0,0,.042,.12,h+.024,True)
        fixed.box('chalk',0,0,h+.024,w+.13,.12,.070,True)
    elif d.name=='AfterAccess':
        from medical608 import jamb
        medical_pivot=jamb(fixed,leaf,w,h)
    elif d.name in ('LobbyLeaf','GrandLobby'):
        # Each half frame stops at the centre of the 4 mm meeting joint.
        span=.875 if d.name=='LobbyLeaf' else .84
        margin=span-w-.002
        centre=(.002-margin)/2
        fixed.box('iron',centre,0,0,span,.10,.010,True)
        fixed.box('chalk',centre,0,h+.026,span,.10,.012,True)
        fixed.box('chalk',-(w/2+(margin+.028)/2),0,.010,margin-.028,.10,h+.016,True)
        fixed.box('chalk',-(w/2+.011),-.032,.010,.034,.036,h+.016,True)
    else:
        fixed.box('iron',0,.075,0,w+sill,.18,.035,True)
    for j in [-1,1]:
        if not hasattr(d,'crew616') and not getattr(d,'medical613',False) and d.name not in ('ChartLocker','LobbyLeaf','GrandLobby','AfterAccess') and (d.name not in ('ThirdSide','GrandEntry') or j<0):
            fixed.box('chalk',j*(w/2+.025),.057,0,.066,.13,h+.06,True)
        d.box('deck',j*(w/2-.052),.079,.067,.066,.033,h-.13,True)
    if not hasattr(d,'crew616') and not getattr(d,'medical613',False) and d.name not in ('ChartLocker','LobbyLeaf','GrandLobby','AfterAccess'):fixed.box('chalk',0,.064,h,w+.14,.162,.079,True)
    for z in [.066,.75,h-.118]:
        d.box('deck',0,.079,z,w-.09,.04,.058,True)
    pivot=.065 if d.name in ('LobbyLeaf','GrandLobby') else .105
    if d.name=='AfterAccess' or hasattr(d,'crew616'):pivot=medical_pivot
    for z in [.28,1.04,h-.26]:
        d.rod('iron',(-w*.5,pivot,z),(-w*.5,pivot,z+.105),.017,True,6)
    reach=.101 if d.name in ('QuarterLeaf','OfficersDoor','LampRoom','LeisureLeaf','ThirdSide','ThirdRear','ThirdFront','GrandEntry','AfterAccess','ForwardLeaf','MidLeaf','CrewLeaf','EndLeaf','WatchLeaf','PantryLeaf','ServiceLeaf','B.FrontDoor','LowerLeaf') else .154
    d.rod('iron',(w*.35,.081,1),(w*.35,reach,1),.026,True)
    d.rod('iron',(w*.35,reach-.001,1),(w*.35-.13,reach-.001,1),.021,True)
    # Hardware on the existing closed leaf. Keep it in the local detail file.
    trim=Parts(d.batches,'Detail.DoorTrim.'+d.name,d.section,d.origin,d.axis[:2])
    for z in [.28,1.04,h-.26]:
        face=-.026 if pivot<0 else .095
        start,stop=(-.037,-.046) if pivot<0 else (.105,.114)
        trim.box('iron',-w/2+.061,face,z+.009,.129,.012,.087,True)
        for x in [.041,.102]:
            trim.rod('port',(x-w/2,start,z+.05),(x-w/2,stop,z+.05),.009,True,6)
    trim.box('port',0,.076,.165,w-.179,.014,.117,True)
    for sign in [-1,1]:
        trim.box('iron',sign*(w*.5-.011),.071,.065,.018,.028,h-.096,True)
        for z in [.13,.196]:
            trim.rod('iron',(sign*(w*.5-.117),.08,z),(sign*(w*.5-.117),.092,z),.008,True,6)
    trim.box('iron',w*.35,.081,.829,.079,.02,.251,True)
    trim.rod('port',(w*.35,.094,.912),(w*.35,.11,.912),.016,True)
    if light or two_sided:
        # Both sides are exposed to visitors. Give the reverse face its
        # own mouldings and escutcheon.
        for j in [-1,1]:
            d.box('deck',j*(w/2-.052),-.012,.067,.066,.033,h-.13,True)
        for z in [.066,.75,h-.118]:
            d.box('deck',0,-.012,z,w-.09,.04,.058,True)
        trim.box('port',0,-.006,.165,w-.179,.014,.117,True)
        trim.rod('port',(w*.35,-.011,.912),(w*.35,-.028,.912),.016,True)

def joinery(batches,deck,register,q):
    from mid42 import side_light,lining
    # Grouped elevation positions in metres aft of the foredeck break.
    for side,key in [(1,'starboard'),(-1,'port')]:
        def part(name,x,s,level,h=0):
            return Parts(batches,name,zone(s),(side*x,s,deck(x,s,level)+h),(0,side))
        # Sheet 6, registered to the forward expansion strip. Elevations
        # above and below the plan show different openings on the two sides.
        from quarters32 import elevation
        lights,entries=elevation(q,side)
        for s in lights:
            d=part('Officers',6.95,s,'T',.994)
            frame(d,.526,.936)
            d.box('deck',0,.079,.234,.571,.058,.058,True)
            d.box('chalk',0,.055,.946,.7,.186,.066,True)
        for s in entries:
            door(part('OfficersDoor',6.95,s,'T'),.788,2.049,True)
        if side>0:
            from outfit18 import row
            from gym31 import schedule
            gym=schedule(q)
            row(q,batches,deck,side,8.46,gym['lights'],'Gymnasium')
            door(part('GymEntry',8.46,gym['entry'],'T'),.831,2.13)
            door(part('GymService',8.46,gym['service'],'T'),.83,2.13,True)
            for h in [.14,2.53]:
                d=part('GymStringer',8.46,71.2,'T',h)
                spans=[(62.02,80.38)] if h>1 else [(62.02,gym['service']-.45),
                       (gym['service']+.45,gym['entry']-.45),(gym['entry']+.45,80.38)]
                for a,b in spans:d.box('chalk',(a+b)/2-71.2,.043,0,b-a,.09,.077,True)
        service=[134.8] if side==1 else []
        for s,w in register[key]['bays']:
            if q.privateB[0]<s<q.privateB[2]:continue
            if all(abs(s-u)>.95 for u in service):
                if forward_b_light(s,w) or side_light(s,w):
                    span,overhang=lining(s,w)
                    b_side_frame(part('B.Window',13.45,s,'B',.96),w,span)
                    x=13.310 if s>79.84 else 13.318 if s>29.76 else 13.356
                    d=Parts(batches,'InnerLight',zone(s),(side*x,s,deck(x,s,'B')+.96),(0,-side))
                    # At 33.60 only 28 mm separate the forward jamb from
                    # the cross-passage partition. Keep the stool inside.
                    frame(d,span,.895,glazed=False,overhang=.024 if s==33.6 else overhang)
                    continue
                frame(part('B.Window',13.45,s,'B',.96),w,.895)
                if 79.84+w/2<s<136.2-w/2:
                    # Place the pane just inside the 13.31 m lining, in its own streaming zone.
                    x=13.32 if s>79.84 else 13.356
                    d=Parts(batches,'InnerLight',zone(s),(side*x,s,deck(x,s,'B')+.96),(0,-side))
                    frame(d,w,.895)
        for s in service:
            door(part('B.Gangway',13.45,s,'B'),1.36,1.91)
        # The Grand halls use a centred .128 m wall, unlike the solid
        # houses whose half breadth already lies on the outside face.
        # Recessed cabin sashes and the arched public room lights.
        # The side and front sashes now share the cutouts in house289.
        from frontage274 import fit as frontage
        frontage(q,batches,deck,side)
        for x,start,end,stations in [(6.8,65.8,70,[66.65,68.94]),
                  (5.05,70,75.4,[71.7,74.42]),(8.65,88.1,105.9,[89.6,91.0,93.75,95.12,98,99.35,102.18,103.58]),
                  (9.114,129,134.1,[130.5,133.5])]:
            if x in (6.8,5.05) and side<0:continue
            for s in stations:
                if any(a<=s<=b for a,b in [(90.9,96),(97.4,102.65)]):continue
                assert start<s<end
                frame(part('Saloon',x,s,'A',.765),.80,1.56,True,3)
        if side<0:
            for s in [77.1,80.1]:frame(part('Reading',8.65,s,'A',.78),1.17,1.53,False,4)
        else:
            for s in [77.15,79.9,82.65,85.4]:frame(part('Saloon',5.05,s,'A',.765),.8,1.56,True,3)
        # Only the port wall has the Lounge cutouts in glazing219.
        # Mirroring them left floating frames across the pantry threshold.
        for s in ([111.5,113.6,115.6,121.2,123.35,125.45,127.5] if side<0 else []):
            if abs(s-q.stewards[3])<1.3:continue
            frame(part('Lounge',5 if s<117 else 7.2,s,'A',.76),1.19,1.59,False,2)
        for s in q.courtLights:
            frame(part('Verandah',9.75,s,'A',.66),1.04,1.68,True,2)
        if side>0:
            from doors29 import leaves
            s=q.publicA['forward'][0]
            door(Parts(batches,'A.Door',zone(s),(7.60,s,deck(7.60,s,'A')),(1,0)),.78,2.035,True)
            leaves[-1].update(turn=-1,label='Starboard Grand exit')
        else:
            from vestibule267 import fit
            fit(batches,deck,q.publicA['forward'][0])
        # Parked behind the jamb so the crew landing remains open.
        slide=part('Sliding',10.785,25.46,'A')
        slide.box('chalk',0,.046,.038,.86,.079,2.015)
        slide.box('iron',-.40*side,.107,.89,.035,.055,.25,True)
        slide.box('iron',-.45*side,.085,2.088,1.91,.088,.05,True)
        for t in [.31,-.31]:
            slide.rod('iron',(t,.071,2.067),(t,.169,2.067),.043,True)
            slide.box('iron',t,.088,1.963,.051,.036,.124,True)
        slide.box('port',-.45*side,.064,0,1.91,.095,.022,True)
        # Three-part guides on the lowered promenade sashes.
        for s in screen_stations():
            d=part('Sash',13.12,s,'A',1.01)
            d.add('pane',[(-.464,0,.04),(-.464,0,1.14),(.464,0,1.14),(.464,0,.04)],[(0,1,2,3)])
            for j in [-1,1]:
                d.box('chalk',.48*j,0,0,.052,.195,1.167,True)
                d.box('port',.446*j,0,0,.021,.09,1.167,True)
            d.box('deck',0,0,0,1.02,.202,.055,True)
            d.box('chalk',0,0,1.12,1.03,.207,.064,True)

        from forward40 import glazing
        glazing(side,batches,deck)
        def front(name,x,s,level,h):
            return Parts(batches,name,'bridge',(side*x,s,deck(x,s,level)+h))
        for x in [1.94,5.18,8.01]:
            frame(front('B.Front',x,18.12,'B',1.19),.5,.9)
        door(front('B.FrontDoor',3.71,18.12,'B',0),.93,2.006,True)

def grand_entrances(batches,deck):
    from doors29 import leaves
    for hand in (-1,1):
        x=hand*7.65
        # Clear the two projecting 59.5 mm stops within the 1.68 m opening.
        for j in (-1,1):
            s=58.23+j*.3905
            d=Parts(batches,'GrandEntry','bridge',(x,s,deck(x,58.23,'T')),(0,hand))
            paired_door(d,.777,2.09,j==hand,light=True)
            leaves[-1].update(kind='public',level='T',label='Forward Grand Staircase',turn=hand*j)

def screen_stations():
    # The first and second groups have a wider division at the crew passage.
    return [30.1+i*1.3716 for i in range(13)]+[48.87+i*1.3716 for i in range(29)]
