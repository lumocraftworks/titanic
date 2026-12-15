"""Upper deck envelopes, apertures and collision bounds. All runs increase aft."""
import math
from roofs import raised
from afterwell import entrance
def generate(q,box,face,rings,rail,sec,width):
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
    solid('B',18.12,25.9,-9.53,9.53,2.7432)
    solid('B',25.9,154.6,-13.45,13.45,2.7432)
    solid('B',154.6,157.8,-8.82,8.82,2.7432)
    solid('B',164.6,175.9,-8.86,8.86,2.7432)
    entrance(q,routes,area,solid,box,face)
    for u in [15.24,198.96]:
        box('shell','chalk',0,u,-2.86,2*width(u),.085,2.86)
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
    for s,l,r in [(217.78,-deck_span,deck_span),(219.45,-deck_span,3.92),(219.45,4.78,deck_span)]:
        for h in [2.90,3.43]:box('shell','iron',(l+r)/2,s,h,r-l,.06,.06)
        for i in range(math.ceil((r-l)/1.55)):box('shell','chalk',l+i*1.55,s,2.42,.05,.05,1.02)
    for sign in [-1,1]:
        rail('stern',sign*deck_span,217.78,219.45,2.42)
        solid('P',216,217.25,sign*3.02-.83,sign*3.02+.83,.68,'chalk','stern')
        for x in [1.6,5.45,8.62]:
            for s in [218.05,219.24]:solid('P',s-.07,s+.07,sign*x-.07,sign*x+.07,2.35,'iron','stern')
    # Remove matching openings from each slab. Do not leave hidden floors across stairs.
    def deck(level,a,b,l,r):
        area(level,a,b,l,r)
        holes=[]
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
    # Bridge wings and forward wheelhouse. The front face projects beyond the wings.
    deck('T',19.8,22.1,-4.2,4.2)
    for side in [-1,1]:
        l,r=sorted([side*4.2,side*14.7])
        deck('T',20.8,22.1,l,r)
        box('shell','chalk',side*13.5,21.46,5.64,2.4,1.3,2.53)
        box('shell','glass',side*13.5,20.79,6.8,2.28,.07,1.10)
        routes['obstacles'].append(['T',20.8,22.11,side*13.5-1.2,side*13.5+1.2])
        box('shell','chalk',side*8.26,20.8,5.64,8.12,.10,1.05)
        box('shell','chalk',side*8.26,20.8,7.9,8.12,.10,.34)
        # Open wings with solid windbreaks and projecting lookout cabs.
        box('shell','chalk',side*8.25,20.77,5.42,8.14,.22,.4)
        box('shell','glass',side*14.71,21.46,6.8,.06,1.12,1.10)
        for i in [-1,1]:
            box('shell','chalk',side*13.5+i*.39,20.735,6.8,.09,.09,1.10)
    solid('T',19.8,24,-4.2,4.2,2.89)
    box('shell','glass',0,19.76,6.75,8.36,.12,1.21)
    for i in range(-4,5):box('shell','chalk',i,19.68,6.75,.084,.09,1.22)
    box('shell','deck',0,21.8,8.46,29.6,2.25,.14)
    box('shell','chalk',0,20.2,8.46,8.63,1.25,.14)
    box('shell','chalk',0,19.69,5.38,8.48,.24,1.35)
    # Front coamings and transverse fascia beneath the bridge.
    for u,z,w in [(19,Z['A'],26.65),(15.24,0,26.2)]:
        for a,b in ([(-w/2,-4.68),(-3.42,w/2)] if z==0 else [(-w/2,w/2)]):
            box('shell','chalk',(a+b)/2,u,z-.18,b-a,.14,1.22)
    # Stepped plan of the promenade houses. Stern entrance occupies a separate shaft.
    for a,b,r in [(22.1,49,9.53),(49,57,8.6),(57,70,6.8),(70,75.4,5.05),(75.4,88.1,5.05),
                  (88.1,105.9,8.65),(105.9,110,5.35),(110,116.8,5),(118.1,120,5),(120,129,7.2),
                  (129,151,9.05),(151,157.8,9.75)]:
        solid('A',a,b,-r,r,2.765)
        for x in [-r,r]:
            for j in range(int((b-a)/2.3)):
                box(sec(a),'glass',x,a+1.15+2.3*j,3.72,.095,1.12,1.18)
    # Reading & Writing Room occupies the port side alone.
    solid('A',75.4,88.1,-8.65,-5.05,2.765)
    for i in range(5):box('amidships','glass',-8.65,76.6+i*2.52,3.72,.09,1.15,1.18)
    # A-side access from the port promenade. Leave the service door open.
    solid('A',116.8,118.1,1.61,5,2.765)
    for u in (116.8,118.1):
        box('shell','chalk',-4.98,u,2.7432,.18,.14,2.28)
    box('shell','chalk',-4.98,117.45,4.94,.18,1.3,.55)
    for a,b,r,h in [(24,49,6.95,2.87),(49,59,7.65,2.95),(62,80.4,3.3,2.9),
                    (99.7,116.8,3.15,2.9),(119,130,6.1,2.84),
                    (136.2,150.85,3.1,2.89)]:
        solid('T',a,b,-r,r,h)
        box('shell','deck',0,(a+b)/2,5.6388+h,2*r+.2,b-a,.12)
    # Gymnasium to starboard. Deck-chair store to port of the third casing.
    for a,b,l,r in [(62,80.4,3.3,8.46),(105.9,109.75,-5.55,-3.15),
                    (105.9,111.25,3.15,5.55)]:
        solid('T',a,b,l,r,2.88)
        box('shell','deck',(l+r)/2,(a+b)/2,Z['T']+2.88,r-l,b-a,.1)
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
    box('shell','iron',0,160.5,0,1.8,2,8.22)
    box('shell','deck',0,161.2,8.32,6.35,6.95,.12)
    routes['obstacles'].append(['A',157.8,164.6,-3.15,3.15])
    # Enclosures with an open side doorway at the A landing.
    for side in [-1,1]:
        for a,b in [(21.72,24),(25.1,27.35)]:
            solid('A',a,b,side*10.73-.055,side*10.73+.055,2.81)
        box('shell','chalk',side*11.365,27.41,Z['A']+2.16,3.73,.12,.6)
        # Screen crossing is restricted to the opening near the outer side.

        for l,r in [(9.5,11.3),(12.55,13.23)]:
            solid('A',27.35,27.47,*sorted([side*l,side*r]),2.16)
        for a,b in [(85.8716,170.4),(170.4,172.7),(172.7,176.3),(176.3,187.16)]:
            x=side*{85.8716:13.22,170.4:10.95,172.7:7.45,176.3:3.06}[a]
            rail(sec(a),x,a,b,Z['A'])
        for a,b,x in [(22.1,165.4,13.08),(165.4,169.6,9.74)]:
            rail('shell',side*x,a,b,Z['T'])
        # 192 ft screen on the forward A promenade, then open stanchions.
        for a,b,n in [(27.35,85.8716,39),(85.8716,165.4,34)]:
            for i in range(n):
                box('shell','chalk',side*13.12,a+i*(b-a)/n,Z['A'],.14,.52 if a==27.35 else .14,2.81)
            if a==27.35:
                for z,h in [(Z['A'],1.01),(4.92,.6)]:
                    box('shell','chalk',side*13.12,(a+b)/2,z,.12,b-a,h)
        # Curved forward returns at the two open decks, as seen from Pier 44.
        for x,start,end,z in [(13.12,19,27.35,Z['A']),(13.21,15.24,25.9,0)]:
            box('shell','chalk',side*x,(start+end)/2,z,.14,end-start,1.01)
            box('shell','chalk',side*x,(start+end)/2,z+2.4,.14,end-start,.34)
            for i in range(12):
                t=i*math.pi/24
                h=.88*(1-math.cos(t))
                d=1.55*(1-math.sin(t))
                box('shell','chalk',side*x,end-d/2,z+1+h,.14,d,.88*(math.cos(t)-math.cos(t+math.pi/24))+.01)
            for i in range(1,4):box('shell','chalk',side*x,start+(end-start)*i/4,z+1,.095,.105,1.45)
        for i in range(65):
            u=26.7+i*1.98
            box('shell','glass',side*13.46,u,.92,.10,.68,1.12)
            if i%5==1:box('shell','glass',side*13.46,u+.88,.92,.10,.62,1.12)
        for i,u in enumerate(q.boatCenters):
            length=7.62 if i==0 else 9.144
            x=side*(14.35 if i==0 else 11.57)
            rings('shell','chalk',x,u,[(6.01,.65,length*.36,0),(6.86,1.37,length/2,0),(7.15,1.37,length/2,0)])
            routes['obstacles'].append(['T',u-length/2,u+length/2,x-1.38,x+1.38])
            for j in [-1,1]:
                box(sec(u),'iron',side*12.74,u+j*length*.44,5.6388,.135,.135,2.27)
                box(sec(u),'chalk',(x+side*12.74)/2,u+j*length*.44,7.8,abs(x-side*12.74)+.18,.15,.15)
        # Inboard folding boat and the pair above the officers' house.
        rings('shell','chalk',side*12,29.7,[(5.65,1,4.05,0),(6.34,1.05,4.2,0)])
        routes['obstacles'].append(['T',25.5,33.9,side*12-1.05,side*12+1.05])
        rings('shell','chalk',side*5.48,30,[(8.63,1,4,0),(9.09,1.05,4.15,0)])
    # Vertical crew ladders and aft deck edge.
    for side in [-1,1]:
        x,s=q.ladder
        for i in [-1,1]:box('shell','iron',x*side+i*.265,s+.18,Z['A'],.052,.062,3.81)
        for j in range(10):box('shell','iron',x*side,s+.18,Z['A']+.25+j*.28,.53,.06,.04)
        for a,b in [(0,8.98),(9.71,9.84)]:
            for h in [.52,1]:box('shell','iron',side*(a+b)/2,s,Z['T']+h,b-a,.065,.065)
        for u in [14.25,169.24,184.97,202.45]:
            x=side*(11.36 if u==169.24 else 7.86 if u==184.97 else 8.25 if u<190 else 7.85)
            level='W' if u<20 else 'A' if u==169.24 else ('C' if u<190 else 'P')
            z=Z[level]
            radius=.92 if level=='A' else 1.52 if u==184.97 else 1.25
            rings('shell','chalk',x,u,[(z,radius,radius,0),(z+3.05,radius,radius,0)])
            rings('shell','iron',x,u,[(z+3.05,.95,.95,0),(z+4.7,.8,.8,0)])
            # Profiles give the direction. Jib angle and resting positions are provisional.
            direction=-1 if u in (14.25,202.45) else 1
            for j in [-1,1]:
                X=x+j*.19
                face('shell','iron',[(X,u,z+4.25),(X,u+direction*5.4,z+7.72),
                                     (X,u+direction*5.4,z+7.94),(X,u,z+4.7)])
            routes['obstacles'].append([level,u-radius,u+radius,x-radius,x+radius])
    for h in [.5,1.03]:
        box('shell','iron',0,187.16,Z['A']+h,6.3,.06,.06)
    # Step cuts at the three B/C faces. The fore well has a single port stair.
    for s,level in [(15.24,'B'),(182.88,'B'),(198.96,'P')]:
        gaps=sorted((x-w/2,x+w/2) for _,_,top,x,_,end,w,*axis in routes['stairs'] if end==s and top==level)
        if s==182.88:gaps.append((-7.25,7.25));gaps.sort()
        left=-width(s)
        for right,next_left in gaps+[(width(s),width(s))]:
            for z in [.48,1.03]:box('shell','iron',(left+right)/2,s,z,right-left,.06,.06)
            for i in range(math.ceil((right-left)/1.8)):box('shell','chalk',left+1.8*i,s,0,.06,.06,1.04)
            left=next_left
    for name,lo,hi,x,u,v,w,*axis in routes['stairs']:
        def point(c,s,z):return (s,c,z) if axis else (c,s,z)
        def tread(mat,c,s,z,width,depth,h):
            if axis:box('shell',mat,s,c,z,depth,width,h)
            else:box('shell',mat,c,s,z,width,depth,h)
        n=math.ceil((Z[hi]-Z[lo])/.207)
        for i in range(n):
            z=Z[lo]+(Z[hi]-Z[lo])*(i+1)/n
            tread('deck',x,u+(v-u)*(i+.5)/n,z-.115,w,abs(v-u)/n,.115)
        for j in [-1,1]:
            X=x+j*w/2
            for s,z in [(u,Z[lo]),(v,Z[hi])]:tread('iron',X,s,z,.054,.054,.97)
            for h in [-.12,.93]:
                # Give the stringers and handrails thickness from the stair axis.
                c=X-.025
                d=X+.025
                height=.12 if h<0 else .058
                def line(c,z):return [point(c,u,Z[lo]+z),point(c,v,Z[hi]+z)]
                for delta in [0,height]:face('shell','iron',line(c,h+delta)+line(d,h+delta)[::-1])
                for edge in [c,d]:face('shell','iron',line(edge,h)+line(edge,h+height)[::-1])
    return routes
