"""Upper deck envelopes, apertures and collision bounds. All runs increase aft."""
import math
from roofs import raised
from afterwell import entrance
def generate(q,box,face,rings,rail,sec,width,fore):
    Z=q.levels
    routes=dict(areas=[],obstacles=[],stairs=[])
    def area(level,a,b,left,right):
        routes['areas'].append([level,a,b,left,right])
    def solid(level,a,b,left,right,h,mat='chalk',section='shell',offset=0):
        routes['obstacles'].append([level,a,b,left,right])
        box(section,mat,(left+right)/2,(a+b)/2,Z[level]+offset,right-left,b-a,h)
    def symmetric(level,a,b,x,r,h,mat='chalk'):
        for sign in [-1,1]:solid(level,a,b,x*sign-r,x*sign+r,h,mat)
    # The B foredeck is a transverse assembling area with returns along the cabins.
    area('B',15.24,25.9,-13.08,13.08)
    area('B',154.6,182.88,-13.12,13.12)
    area('C',182.88,198.96,-13.4,13.4)
    area('P',198.96,q.widths[-1][0],-13,13)
    area('W',0,15.24,-13.1,13.1)
    # Forward B cabin partitions and entrances are laid out in cabins40.
    from suites import suites
    suites(q,routes,area,solid,box)
    solid('B',154.6,157.8,-8.82,8.82,2.7432)
    # Smoking room walls and shared doors are laid out in passenger.rooms.
    entrance(q,routes,area,solid,box,face,width)
    # The perforated C bulkhead is shared by well and cabins in front627.
    from wellstairs import entrances
    entrances(q,routes,box,width)
    for name,lo,hi,x,start,end,w in q.flights:
        for X in ([x,-x] if name in ('Officers · lower','Officers · upper','Midships','Aft promenade','Poop') else [x]):
            routes['stairs'].append([name,lo,hi,X,start,end,w])
    routes['stairs'].append(q.stewards)
    # Poop docking bridge, cut for its single starboard stair.
    deck_span=10.35
    area('D',217.78,219.45,-deck_span,deck_span)
    box('shell','deck',0,218.33,2.30,2*deck_span,1.1,.12)
    for l,r in [(-deck_span,3.92),(4.78,deck_span)]:
        box('shell','deck',(l+r)/2,219.165,2.30,r-l,.57,.12)
    area('D',216.42,217.78,-2.32,2.32)
    box('shell','deck',0,217.1,2.30,4.64,1.36,.12)
    for side in [-1,1]:
        rail('stern',side*2.32,216.42,217.78,2.42)
    for s,l,r in [(216.42,-2.32,2.32),(217.78,-deck_span,-2.32),(217.78,2.32,deck_span),(219.45,-deck_span,3.92),(219.45,4.78,deck_span)]:
        for h in [2.90,3.43]:box('shell','iron',(l+r)/2,s,h,r-l,.06,.06)
        for i in range(math.ceil((r-l)/1.55)):box('shell','chalk',l+i*1.55,s,2.42,.05,.05,1.02)
    for sign in [-1,1]:
        rail('stern',sign*deck_span,217.78,219.45,2.42)
        solid('P',216,217.25,sign*3.02-.83,sign*3.02+.83,.68,'chalk','stern')
        for x in [1.6,5.45,8.62]:
            for s in [218.05,219.24]:solid('P',s-.07,s+.07,sign*x-.07,sign*x+.07,2.35,'iron','stern')
    from grand import halls
    halls(q,routes,area,solid,box,face)
    from passenger import rooms
    rooms(q,routes,area,solid,box)
    from baths407 import diagonal
    diagonal(q,face)
    from lower import second
    from passage import passage
    second(q,routes,area,solid,box)
    passage(q,routes,area,solid,box,face)
    from service_stair import service,limits
    service(q,routes,area,solid,box)
    import galley
    galley.rooms(q,routes,area,box)
    from spiral import build as spiral
    spiral(q,routes,box,face)
    # Remove matching openings from each slab. Do not leave hidden floors across stairs.
    def deck(level,a,b,l,r):
        area(level,a,b,l,r)
        holes=[(u,v,x,y) for lev,u,v,x,y,*_ in routes['wells'] if lev==level]
        if level=='T':holes.extend(q.lounge+[q.smoking])
        for _,_,top,x,u,v,w,*axis in routes['stairs']:
            if top!=level:continue
            start,end=sorted([u,v])
            holes.append((x-w/2,x+w/2,start,end) if axis else (start,end,x-w/2,x+w/2))
        if level in ('A','T'):holes.append((157.8,164.6,-3.1,3.1))
        cuts=sorted({a,b}|{s for hole in holes for s in hole[:2] if a<s<b})
        for u,v in zip(cuts,cuts[1:]):
            edge=l
            for x,y in sorted((x,y) for i,j,x,y in holes if i<(u+v)/2<j and x<r and y>l)+[(r,r)]:
                if x>edge:box('shell','deck',(edge+x)/2,(u+v)/2,Z[level]-.13,x-edge,v-u,.13)
                edge=max(edge,y)
    deck('A',19,170.4,-13.32,13.32)
    deck('A',170.4,172.7,-11.05,11.05)
    deck('A',172.7,176.3,-7.55,7.55)
    deck('A',176.3,187.16,-3.16,3.16)
    deck('T',22.1,165.4,-13.18,13.18)
    deck('T',165.4,169.6,-9.84,9.84)
    from bridge import bridge
    bridge(box,face,deck,routes,Z['T'],q.wingCab)
    # Front coamings and transverse fascia beneath the bridge.
    # 630. Use the same port axis for the stair, B fascia and both landings.
    _,_,_,axis630,foot630,head630,span630=next(row for row in routes['stairs'] if row[0]=='Well to B')
    half630=span630/2+.12
    for u,z,w in [(19,Z['A'],26.65),(head630,0,26.2)]:
        for a,b in ([(-w/2,axis630-half630),(axis630+half630,w/2)] if z==0 else [(-w/2,w/2)]):
            if z==0:routes['obstacles'].append(['B',u-.07,u+.07,a,b])
            box('shell','chalk',(a+b)/2,u,z-.18,b-a,.14,1.22)
    centre=q.stewards[3]
    front,rear,turn=limits(q)
    # Stepped plan of the promenade houses. Stern entrance occupies a separate shaft.
    # The forward A accommodation is built with the operable leaves in house289.
    from public_a import rooms
    rooms(q,routes,solid,box,face)
    from courts import courts
    courts(q,routes,solid,box)
    from walkway import smoking
    smoking(q,routes,face,box)
    # A-side access from the port promenade. Leave the service door open.
    # 14b shows the opposite landing opening into the lounge deck pantry.
    solid('A',centre+.65,rear,-3.15,-turn,2.765)
    for u in (front,rear):
        box('shell','chalk',-4.98,u,2.7432,.18,.14,2.28)
    box('shell','chalk',-4.98,centre,4.94,.18,1.3,.55)
    for side in [-1,1]:
        box('shell','deck',side*4.98,27.68,8.5088,4.07,1.28,.12)
    from officers import rooms
    rooms(q,solid,box)
    import quarters32
    quarters32.layout(q,routes,solid,box)
    hand,depth=q.chart
    routes['obstacles'].append(['T',28.32+depth-.54,28.32+depth,*sorted([hand*1.82,hand*3.02])])
    box('shell','deck',0,38.16,Z['T']+2.87,14.1,19.68,.12)
    for a,b,r,h in [(65.8,80.4,3.3,2.9),
                    (99.7,front,3.15,2.9),(119,130,6.1,2.84),
                    (136.2,150.85,3.1,2.89)]:
        # The ventilator trunk above the smoking room sits on its raised
        # roof. Starting at Boat Deck leaves a box hanging over the hearth.
        offset=Z['S']-Z['T'] if a==q.smoking[0] else 0
        solid('T',a,b,-r,r,h-offset,offset=offset)
        box('shell','deck',0,(a+b)/2,5.6388+h,2*r+.2,b-a,.12)
    # Limit inspection to the fore roof, inboard of collapsibles A and B.
    # The centre passage begins on the wheelhouse roof behind its forward lip.
    x,s=q.roofLadder
    area('F',s+.37,34.5,-4,4)
    routes['obstacles'].append(['F',q.funnels[0]-5.15,q.funnels[0],-.85,.85])
    area('F',24.9,s+.4,-2.73,2.73)
    for sign in (-1,1):
        routes['obstacles'].append(['T',s-.22,s+.03,sign*x-.26,sign*x+.26])
    # Gymnasium to starboard. Deck-chair store to port of the third casing.
    import gym31
    gym31.walls(q,routes,solid,box)
    import mess282
    mess282.walls(Z['T'],solid,box)
    raised(q,routes,area,solid,box,face,rings)
    # Two pairs of inclined flights around the second-class lift. No A exit.
    for level,u,v in [('H',157.9,159.5),('J',161.5,164.45),('K',157.9,159.5),('T',161.5,164.45)]:
        area(level,u,v,-3,3)
        box('shell','deck',0,(u+v)/2,Z[level]-.12,6,v-u,.12)
    for x in [-3.05,3.05]:
        for u,v,z,h in [(157.8,161.65,0,8.32),(161.65,164.6,2.32,3.32),(163.54,164.6,5.64,2.68)]:
            box('shell','chalk',x,(u+v)/2,z,.12,v-u,h)
        for level in ['T','B']:routes['obstacles'].append([level,157.8,161.65,x-.06,x+.06])
        routes['obstacles'].append(['T',163.54,164.6,x-.06,x+.06])
    for u in [157.84,164.54]:box('shell','chalk',0,u,0,6.1,.12,8.32)
    for level in ['B','T']:
        for u in [157.84,164.54]:routes['obstacles'].append([level,u-.06,u+.06,-3.1,3.1])
        routes['obstacles'].append([level,157.84,161.29,-3,3])
    box('shell','iron',0,160.5,Z['C'],1.8,2,8.22-Z['C'])
    box('shell','deck',0,161.2,8.32,6.35,6.95,.12)
    routes['obstacles'].append(['A',157.8,164.6,-3.15,3.15])
    from forward40 import overhead
    overhead(box,face,Z['A'])
    # Enclosures with an open side doorway at the A landing.
    for side in [-1,1]:
        center=24.55
        front,rear=center-q.crewOpening/2,center+q.crewOpening/2
        for a,b in [(21.72,front),(rear,27.35)]:
            solid('A',a,b,side*10.73-.055,side*10.73+.055,2.81)
        box('shell','chalk',side*10.73,center,Z['A']+2.05,.11,q.crewOpening,.76)
        for u in [front-.036,rear+.036]:
            box('bridge','chalk',side*10.73,u,Z['A'],.19,.072,2.12)
        box('shell','chalk',side*11.365,27.41,Z['A']+2.16,3.73,.12,.6)
        # Screen crossing is restricted to the opening near the outer side.

        # Study 289. Return behind the stair light. Its 27.1376 m
        # centre and 380 mm sill half-span require clearance to 27.5176.
        # Leave the outer doorway and the stair landing in place.
        for a,b,l,r in [(27.35,27.47,9.73,11.3),(27.35,27.47,12.55,13.23),
                        (27.47,27.54,9.73,9.85),(27.54,27.66,9.53,9.85)]:
            solid('A',a,b,*sorted([side*l,side*r]),2.16)
        for a,b in [(170.4,172.7),(172.7,176.3),(176.3,187.16)]:
            x=side*{170.4:10.95,172.7:7.45,176.3:3.06}[a]
            rail(sec(a),x,a,b,Z['A'])
        for a,b,x in [(24.32,165.4,13.08),(165.4,169.6,9.74)]:
            rail('shell',side*x,a,b,Z['T'])
        from joinery import screen_stations
        a,b=27.35,87.9616
        end=a
        for u in screen_stations():
            gap=u-.49-end
            box('shell','chalk',side*13.12,end+gap/2,Z['A'],.14,gap,2.81)
            end=u+.49
        box('shell','chalk',side*13.12,(end+b)/2,Z['A'],.14,b-end,2.81)
        for z,h in [(Z['A'],1.01),(4.92,.6)]:
            box('shell','chalk',side*13.12,(a+b)/2,z,.12,b-a,h)
        box('shell','chalk',side*13.12,(b+170.4)/2,Z['A'],.128,170.4-b,1.051)
        # Open promenade fascia. Return the lower edge at the transverse
        # beam flanges and stop against the expansion joint cover.
        joint=q.expansion[1]
        for first,last in [(b,joint-.092),(joint+.092,165.4)]:
            cuts=[first]+[s for s,_ in q.sheer if first<s<last]+[last]
            for u,v in zip(cuts,cuts[1:]):
                box('shell','chalk',side*13.174,(u+v)/2,Z['T']-.256,.026,v-u,.256)
                box('shell','chalk',side*13.137,(u+v)/2,Z['T']-.268,.104,v-u,.014)
        for i in range(q.promenadeBays+1):
            station=b+i*(165.4-b)/q.promenadeBays
            if abs(station-q.expansion[1])<.4:continue
            # Two legs of the rolled angle, bearing on the bulwark cap.
            web,flange,g=q.postLegs
            box('shell','chalk',side*(13.06+web/2),station,Z['A']+1.05,web,g,1.76)
            box('shell','chalk',side*(13.06+web-g/2),station+(flange-g)/2,Z['A']+1.05,g,flange,1.76)
        # The forward elevation shows spandrels over the A and B side openings.
        for u,z,r in [(19,Z['A'],13.12),(15.24,0,13.21)]:
            box('shell','chalk',side*(r-.96),u,z+2.4,2,.135,.34)
        for s in [22.06,23.82]:
            box('shell','chalk',side*13.12,s,Z['A'],.145,.12,2.77)
        # Curved forward returns at the two open decks, as seen from Pier 44.
        for x,start,end,z in [(13.12,19,27.35,Z['A']),(13.21,15.24,25.9,0)]:
            box('shell','chalk',side*x,(start+end)/2,z-.08,.14,end-start,1.09)
            box('shell','chalk',side*x,(start+end)/2,z+2.4,.14,end-start,.34)
            box('shell','chalk',side*x,start+.055,z+1,.13,.11,1.44)
            # Two plate faces and a continuous reveal around the elliptical corner.
            def corner(i,offset,back=False):
                t=i*math.pi/64
                return (side*(x+offset),end if back else end-1.55*(1-math.sin(t)),z+1.01+.87*(1-math.cos(t)))
            for i in range(32):
                for r in [-.07,.07]:
                    quad=[corner(i,r),corner(i,r,True),corner(i+1,r,True),corner(i+1,r)]
                    face('shell','chalk',quad[:3] if i==31 else quad)
                face('shell','chalk',[corner(i,-.07),corner(i,.07),corner(i+1,.07),corner(i+1,-.07)])
            box('bridge','deck',side*x,(start+end-1.55)/2,z+1.01,.188,end-start-1.55,.035)
            if not z:
                for s in [19.02,21.68,23.55]:
                    box('shell','chalk',side*x,s,1,.118,.112,1.45)
                continue
            for h in [.12,.87]:
                box('bridge','chalk',side*(x-.08),(start+end)/2,z+h,.041,end-start,.054)

    # Vertical crew ladders and aft deck edge.
    for side in [-1,1]:
        x,s=q.ladder
        routes['obstacles'].append(['A',s+.14,s+.22,side*x-.3,side*x+.3])
        # Transverse runs are added with the same sockets and post spacing
        # as the longitudinal rails. Keep the two ladder mouths open.
    # Step cuts at the three B/C faces. The fore well has a single port stair.
    for s,level in [(15.24,'B'),(182.88,'B'),(198.96,'P')]:
        if s==15.24:continue  # steel fore bulwark already split at port stair
        gaps=sorted((x-w/2,x+w/2) for _,_,top,x,_,end,w,*axis in routes['stairs'] if end==s and top==level)
        if s==182.88:gaps.append((-7.25,7.25));gaps.sort()
        left=-width(s)
        for right,next_left in gaps+[(width(s),width(s))]:
            for z in [.48,1.03]:box('shell','iron',(left+right)/2,s,z,right-left,.06,.06)
            for i in range(math.ceil((right-left)/1.8)):box('shell','chalk',left+1.8*i,s,0,.06,.06,1.04)
            left=next_left
    import baths33
    baths33.build(q,routes,area,solid,box)
    import racquets33
    racquets33.build(q,routes,area,solid,box,face)
    routes['stairs'].append(['Mail stair','g','f',6,16.96,14.02,1.12])
    lane=next(row for row in routes['stairs'] if row[1:3]==['f','E'] and -6<row[3]<0)
    routes['stairs'].append(['Court return','g','f',*lane[3:]])
    a,b,low,high,provision_width=q.provisions37
    routes['stairs'].extend([['Provisions upper','l','E',-high,b,a,provision_width],
                             ['Provisions lower','i','l',-low,a,b,provision_width]])
    routes['stairs'].extend(q.engineering37)
    from crew45 import stairs
    stairs(routes)
    offset,a,b,w=q.shop49
    for hand,label in [(-1,'Oil stores'),(1,'Workshop')]:
        routes['stairs'].append([label+' descent','i','l',hand*offset,a,b,w])
    # Append the extra run so every other numbered flight keeps its index.
    s,_,head,span=q.bathStair
    routes['stairs'].append(['Baths upper','8','e',head-span/2,s+span/2,q.grandCurves['lower']['foot'],span])
    import staff300
    routes['stairs'].extend(staff300.flights)
    staff300.guards(q,box,face)
    for name,lo,hi,x,u,v,w,*axis in routes['stairs']+fore:
        Z={**q.levels,'E':q.levels['k']} if name=='Provisions upper' else q.levels
        if name.startswith('Engineers '):
            from passage import height
            Z={**Z,'E':height(q,x if axis else v)}
        if name in staff300.names:
            Z={**Z,'f':Z['m'],'E':staff300.height(q,v)}
        if name=='Racquets D':
            from forward299 import height as landing299
            Z={**Z,'d':landing299(q,v)}
        stock=q.stairStock
        grip=stock['railHeight']
        def point(c,s,z):return (s,c,z) if axis else (c,s,z)
        def tread(mat,c,s,z,width,depth,h):
            if axis:box('shell',mat,s,c,z,depth,width,h)
            else:box('shell',mat,c,s,z,width,depth,h)
        n=q.bathRisers.get(name,math.ceil((Z[hi]-Z[lo])/q.maxRiser))
        if name.startswith('Grand '):
            from grand import risers
            n=risers(q,name,lo,hi,n)
        if name in q.bathRisers:
            assert 0<(Z[hi]-Z[lo])/n<=q.maxRiser
        if name.startswith('Grand ') and not axis:
            from grand import treads
            treads(q,face,name.split()[1],lo,hi,u,v,w,n)
            continue
        for i in range(n):
            z=Z[lo]+(Z[hi]-Z[lo])*(i+1)/n
            if name.startswith('Grand'):
                rise=(Z[hi]-Z[lo])/n
                tread('deck',x,u+(v-u)*(i+.5)/n,z-rise-.025,w,abs(v-u)/n,rise+.025)
                continue
            if name in staff300.names or name.startswith(('Engineers ','Provisions','Court return','Mail stair','Racquets','Baths','Second class','Library ','Aft entrance ')):
                rise=(Z[hi]-Z[lo])/n
                tread('deck',x,u+(v-u)*i/n,z-rise-.025,w,.047,rise+.025)
                tread('buff',x,u+(v-u)*i/n,z-.026,w,.068,.023)
            tread('deck',x,u+(v-u)*(i+.5)/n,z-stock['tread'],w,abs(v-u)/n,stock['tread'])
        for j in [-1,1]:
            if name=='Grand return' and j<0:continue
            X=x+j*w/2
            for s,z in [(u,Z[lo]),(v,Z[hi])]:
                if name=='Baths upper' and j>0 and s==u:continue # shared corner post
                tread('iron',X,s,z,.054,.054,grip+.01)
            for h in [-.08,grip-.029]:
                # Give the stringers and handrails thickness from the stair axis.
                c=X-.025
                d=X+.025
                height=stock['stringer'] if h<0 else .058
                def line(c,z):return [point(c,u,Z[lo]+z),point(c,v,Z[hi]+z)]
                for delta in [0,height]:face('shell','iron',line(c,h+delta)+line(d,h+delta)[::-1])
                for a,z in [(u,Z[lo]+h),(v,Z[hi]+h)]:
                    face('shell','iron',[point(C,a,H) for C,H in [(c,z),(d,z),(d,z+height),(c,z+height)]])
                for edge in [c,d]:face('shell','iron',line(edge,h)+line(edge,h+height)[::-1])
    # A solid wall behind the stair. Keep the pane recesses out of the walk.
    routes['obstacles'].append(['W',head630-.05,head630+.05,-width(head630),width(head630)])
    for post in [axis630-span630/2,axis630+span630/2]:
        routes['obstacles'].append(['W',foot630-.055,head630+.055,post-.055,post+.055])
        routes['obstacles'].append(['B',head630-.055,head630+.055,post-.055,post+.055])
    return routes
