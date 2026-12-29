"""First-class circulation. Frame-relative stair wells in metres.
Centre flight rises forward to a half landing. Short flights rise outboard.
"""
from math import cos,sin,pi
from fittings import Parts
import craft34

def wells(q):
    for key,data in q.grand.items():
        a,run,width,landing,half=data
        yield key,a,a+landing,a+landing+run,width,half

def curve(q,key,low):
    # The upward run from E has square ends. D extends into reception.
    if key=='forward' and low in ('e','d'):
        key='lower' if low=='e' else 'reception'
    return q.grandCurves[key]

def risers(q,name,lo,hi,minimum):
    # At D the passenger plan gives distinct central and return counts.
    if (name,lo,hi) in [('Grand forward','d','2'),('Grand return','2','C')]:
        count=q.grandCurves['reception']['risers'][0 if lo=='d' else 1]
    elif (name,lo,hi) in [('Grand forward','C','3'),('Grand forward','B','4'),
                          ('Grand return','3','B'),('Grand return','4','A')]:
        count=q.grandCurves['intermediateRisers'][0 if lo in ('C','B') else 1]
    else:return minimum
    assert count>=minimum
    return count

def fan(curve,w,u,v,t,f):
    # t runs up the flight, f goes from port (-1) to starboard (+1).
    return (f*(w/2+curve['flare']*(1-t)**1.55),
            u+(v-u)*t+curve['bow']*(1-t)*(1-f*f))

def treads(q,face,key,lo,hi,u,v,w,n):
    z=q.levels[lo]
    rise=(q.levels[hi]-z)/n
    shape=curve(q,key,lo)
    # Only flared steps need twenty chords. On E keep the centre seam
    # so both panels follow the crown of the deck.
    half=10 if shape['flare'] or shape['bow'] else 1
    def point(i,j,h):
        return (*fan(shape,w,u,v,i/n,j/half),z+h)
    for i in range(n):
        h=(i+1)*rise
        for j in range(-half,half):
            a,b,c,d=[point(k,l,h) for k,l in [(i,j),(i,j+1),(i+1,j+1),(i+1,j)]]
            face('shell','deck',[a,b,c,d])
            face('shell','deck',[b,a,point(i,j,h-rise),point(i,j+1,h-rise)])
            face('shell','deck',[point(k,l,k*rise-.092) for k,l in
                  [(i,j),(i+1,j),(i+1,j+1),(i,j+1)]])
        for j in [-half,half]:
            face('shell','deck',[point(i,j,h),point(i+1,j,h),
                point(i+1,j,h-.092),point(i,j,h-rise-.092)])

def outline(q,key,m,b,w,r,top):
    curve=q.grandCurves[key]
    # Half of the guard in plan, running out from the mouth to the side.
    mouth=0 if top else r+curve['flare']
    end=b+curve['apron'] if top else b
    corner=b-(.48 if top else .44)
    p=curve['power'] if top else 1
    arc=[]
    for i in range(25):
        t=i*pi/48
        arc.append((mouth+(w-mouth)*sin(t)**p,corner+(end-corner)*cos(t)**p))
    return arc

def halls(q,routes,area,solid,box,face):
    Z=q.levels
    routes.setdefault('wells',[])
    for key,a,m,b,w,r in wells(q):
        fore=key=='forward'
        levels=['e','d','C','B','A','T'] if fore else ['C','B','A']
        turns='12345' if fore else '67'
        end=q.publicA['forward'][0] if fore else 136.2
        start=48 if fore else 129
        for low,high,turn in zip(levels,levels[1:],turns):
            # Use more risers on the longer centre stair.
            lower=curve(q,key,low)
            steps=(q.grandCurves['intermediateRisers'] if fore and low in ('C','B')
                   else lower.get('risers',(3,2)))
            mid=Z[low]+(Z[high]-Z[low])*steps[0]/sum(steps)
            assert abs(mid-Z[turn])<.0001
            half=lower.get('half',r)
            foot=lower.get('foot',b)
            area(turn,a+.21,m,-half,half)
            box('shell','deck',0,(a+m)/2,mid-.106,2*half,m-a,.106)
            if fore and low in ('A','B','C','d'):
                routes.setdefault('divided',[]).append(len(routes['stairs']))
                endpost=foot+lower['bow']
                envelope=.53 if low=='d' else .15
                routes['obstacles'].extend([[low,endpost-envelope,endpost+envelope,-envelope,envelope],
                                            [turn,m-.095,m+.095,-.095,.095]])
            routes['stairs'].append(['Grand '+key,low,turn,0,foot,m,2*half])
            for side in [-1,1]:
                routes['stairs'].append(['Grand return',turn,high,(a+m)/2,side*half,side*w,m-a,'x'])
        for level in levels:
            if fore:
                # The B baize doors, D reception wings and E baths are
                # independently registered. Do not translate the whole house.
                end={'e':62.80,'d':q.passenger['uptake'][0],'B':59.75}.get(level,q.publicA['forward'][0])
            z=Z[level]
            top=level==levels[-1]
            bottom=level==levels[0]
            h={'T':2.88,'A':Z['T']-z-.125,'B':Z['A']-z-.125,'d':Z['C']-z-.035}.get(level,2.705)
            width=({'T':7.65,'A':8.6,'B':8.06,'C':7.6,'d':7.6,'e':4.32} if fore else
                   {'A':9.05,'B':7.35,'C':6.7})[level]
            if level=='C':width=q.passenger['hallC'][0 if fore else 1]
            # D retains the supporting deck under the forward baths.
            # Only the landing aft of their end wall is public space.
            if level=='d':
                from tandem331 import RETURN
                area(level,RETURN,end,-width,width)
            else:
                area(level,start,end,-width,8.33 if level=='C' and not fore else width)
            # Stair openings on A and T use decks.deck, B uses the hull grid.
            if level not in ('T','A','B'):
                def slab(l,x,u,v):
                    if fore and level=='C' and u<59.75<v:
                        slab(l,x,u,59.75)
                        slab(l,x,59.75,v)
                        return
                    if fore and level=='C' and u>=59.75:
                        l,x=max(l,-7.03),min(x,7.03)
                    if level=='C' and not fore:x=min(x,8.33)
                    if x<=l or v<=u:return
                    box('shell','deck',(l+x)/2,(u+v)/2,z-.12,x-l,v-u,.12)
                if level=='e':
                    s,foot,head,span=q.bathStair
                    # The port flight drops forward through E, then turns
                    # under the landing. Cut both runs and the square turn.
                    tail=curve(q,key,'e')['foot']
                    left=head-span
                    slab(-width,width,start,s-span/2)
                    slab(-width,left,s-span/2,tail)
                    slab(foot,width,s-span/2,s+span/2)
                    slab(head,width,s+span/2,tail)
                    slab(-width,width,tail,end)
                elif bottom:slab(-width,width,start,end)
                else:
                    slab(-width,width,start,a)
                    slab(-width,width,b,end)
                    for sign in [-1,1]:slab(*sorted([sign*w,sign*width]),a,b)
            if not bottom:
                arc=outline(q,key,m,b,w,r,top)
                stop=arc[0][1]
                routes['wells'].append([level,a,stop,-w,w,arc])
                # Lay back the two corner spandrels inside the rectangular cut.
                for sign in [-1,1]:
                    for (x,u),(y,v) in zip(arc,arc[1:]):
                        def P(t,s,h=0):return (sign*t,s,z+h)
                        for dz in [0,-.12]:
                            pts=[P(x,u,dz),P(y,v,dz),P(y,stop,dz)]
                            if u<stop:pts.append(P(x,stop,dz))
                            face('shell','deck',pts)
                        face('shell','deck',[P(x,u),P(y,v),P(y,v,-.12),P(x,u,-.12)])
            if level in ('C','d','e'):
                if level=='d':
                    from forward299 import entrance
                    entrance(routes,box,RETURN,z,h)
                elif level=='e':box('shell','chalk',0,start,z,2*width,.105,h)
            for s in [start,end]:
                if level=='B':continue # B entrances in cabins41 and mid42
                if level=='A':continue  # A forward return now flanks the lift lobby in house289
                if level in ('C','d') or (s==end and level in ('d','B')):continue
                if level=='T' and s==start:continue # Officers’ house return in quarters32
                if level=='T' and s==end:
                    routes['obstacles'].append([level,s-.04,s+.04,-width,3.3])
                    continue
                if level!='e' or s==start:routes['obstacles'].append([level,s-.04,s+.04,-width,width])
            if level in ['T','B','A']:
                # Side entrance. Forward B connects to the existing boarding lobby.
                door=58.23 if fore else 132
                if level=='B' and not fore:
                    from after43 import JUNCTION
                    door=JUNCTION
                for sign in [-1,1]:
                    x=sign*width
                    limit=134.1 if not fore and level=='A' else end
                    if limit<end:
                        solid(level,limit,end,sign*q.smokeBase-.05,sign*q.smokeBase+.05,h)
                        solid(level,limit-.07,limit,*sorted([sign*q.smokeBase,x]),h)
                    if level=='T' and sign>0:limit=62
                    def side_panel(u,v):
                        if fore and level=='A':
                            from frontage274 import side_wall
                            side_wall(x,u,v,z,h,box,face,routes)
                        else:solid(level,u,v,x-.064,x+.064,h)
                    from house289 import AFT
                    side_start=({'A':AFT,'B':55.742}.get(level,start) if fore else start)
                    from entrances54 import FORWARD,AFTER,LOBBY
                    gaps=[(door,.60 if level=='B' else .84)]
                    if level=='A':gaps=[FORWARD if fore else AFTER]
                    if level=='B' and fore:gaps=LOBBY
                    for centre,half in gaps:
                        if level=='T' and fore:
                            from entrance241 import wall
                            wall(q,box,routes,x,side_start,centre-half,z,h)
                        else:side_panel(side_start,centre-half)
                        head=2.12 if level=='B' and fore else 2.17
                        box('shell','chalk',x,centre,z+head,.135,2*half,h-head)
                        # 514. The B forward jambs come from the fitted lobby frames.
                        if not (level=='B' and fore):
                            for k in [-1,1]:
                                box('shell','deck',x,centre+k*(half-.017),z,.203,.085,2.17)
                        side_start=centre+half
                    side_panel(side_start,limit)
                # Return the side walls across both blocked boundaries. At the
                # aft A landing the shell steps in before meeting the smoking room.
                for u,hand in [(start,1),(end,-1)]:
                    if level=='T' and u==start:continue
                    if level=='B':continue
                    if level=='A':continue  # The cabin walls stop either side of the approach.
                    if level=='T' and u==end:
                        box('shell','chalk',(3.3-width)/2,u-.044,z-.012,width+3.3,.096,h+.012)
                        continue
                    span=q.smokeBase if not fore and level=='A' and hand<0 else width
                    n=round(span)
                    for j in range(-n,n):
                        box('shell','chalk',(j+.5)*span/n,u+hand*.044,z-.012,span/n,.096,h+.012)
                if level=='T':
                    from roof274 import perimeter
                    perimeter(q,box,start,end,z+h,width+.11)
            # Panelled architraves on the three gated lifts, E through A.
            # Keep a clear strip between the lift fronts and forward partition.
            # Lift backs and clock partition on the forward face of the turn.
            back=q.liftFront if fore and level!='T' else start
            solid(level,back,a,-w,w,h,'deck')
            if back!=start:
                for j in [-1,0,1]:
                    x=j*1.84
                    box('shell','iron',x,back-.014,z,1.46,.025,2.24)
                    for sign in [-1,1]:
                        box('bridge','deck',x+sign*.765,back-.05,z,.092,.105,2.36)
                        box('bridge','buff',x+sign*.765,back-.06,z+2.17,.141,.12,.09)
                    for t in [.1,1.01,2.12,2.29]:
                        box('bridge','deck',x,back-.055,z+t,1.52,.072,.062)
                    for k in range(10):
                        box('bridge','buff',x+(k-4.5)*.134,back-.031,z,.021,.025,2.16)
            if level!='T' and level!='A' and bottom:
                stop=curve(q,key,level).get('foot',b)
                routes['obstacles'].append([level,a+.21,stop-.21,-w+.21,w-.21])
        # E side doors connect to the working passage and accommodation alley.
        if fore:
            end=62.80
            from passage import openings
            for x in [-4.32,4.32]:
                for u,v in openings(q,'e',x,start,end):solid('e',u,v,x-.046,x+.046,Z['d']-Z['e']-.035)
            solid('e',end,end+.092,-4.32,4.32,Z['d']-Z['e']-.035)

def balustrade(d,point,x,w,rise,n,grip,cap,against_wall=False):
    for i in range(n):
        h=rise*(i+1)/n
        d.pipe('deck',[point(x+w*j/20,i/n,h) for j in range(-10,11)],.023,True,6)
    for sign in [-1,1]:
        if against_wall and sign<0:
            # The forward edge of each return abuts raised panelling.
            c=x-w/2+.19
            d.pipe('deck',[point(c,k/n,rise*k/n+grip) for k in range(n+1)],.036,True,10)
            for t in [.16,.5,.84]:
                h=rise*t+grip-.02
                d.rod('buff',point(c-.12,t,h-.05),point(c,t,h),.018,True,8)
            continue
        c=x+sign*w/2
        def p(t,z):return point(c,t,t*rise+z)
        # The outward return starts precisely at the main flight's top
        # post. Retain one solid and one set of turned details per joint.
        ends=(1,) if against_wall else (0,1)
        craft34.flight(d,p,n,grip,ends)
        d.pipe('deck',[p(k/n,grip+.036) for k in range(n+1)],.055,True)
        d.pipe('iron',[p(k/n,.22) for k in range(n+1)],.018,True)
        for t in ends:
            for l,h,r in [(0,.25,.098),(.25,.84,.076),(.84,1.07,.092),(1.07,1.12,cap),(1.12,1.18,.065)]:
                d.rod('deck',p(t,l),p(t,h),r,True,8)
        for i in range(n):
            t=i/n
            d.rod('iron',p(t,.18),p(t,grip),.018,True,6)
            d.rod('buff',p(t,.5),p(t,.59),.032,True,6)
            for side in [-1,1]:
                arc=[]
                for k in range(12):
                    a=pi*k/8
                    arc.append(p(t+(.5-.48*cos(a))/n,.58+side*(.16+.152*sin(a))))
                d.pipe('iron',arc,.011,True,5)

def finish(q,batches,deck):
    from skin import zone
    from grand_trim import crown,dial,relief
    craft34.hall(q,batches,deck)
    for key,a,m,b,w,r in wells(q):
        fore=key=='forward'
        top='T' if fore else 'A'
        from reception242 import well_joinery
        well_joinery(batches,deck,a,b,w,fore)
        if fore:
            from roof274 import glazing
            glazing(q,batches,deck)
            stair_bounds=a,b,w
            a,b,w=q.entranceRoof
        centre=(a+b)/2
        roof=Parts(batches,'Grand.Cupola.'+key,zone(a),(0,centre,deck(0,centre,top)))
        def pt(i,j):
            t=i*pi/16
            v=j*pi/16
            return w*.96*cos(t)*cos(v),(b-a)*.49*sin(t)*cos(v),2.11+.54*sin(v)
        # Springing ring set into a continuous ceiling above the landings.
        def edge(i):
            x,y,_=pt(i,0)
            f=1/max(abs(x/w),abs(2*y/(b-a)))
            return x*f,y*f,2.11
        for i in range(32):
            roof.add('chalk',[pt(i,0),edge(i),edge(i+1),pt(i+1,0)],[(0,1,2,3)],True)
            for j in range(8):
                roof.add('glass',[pt(i,j),pt(i+1,j),pt(i+1,j+1),pt(i,j+1)],[(0,1,2,3)],True)
            roof.pipe('iron',[pt(i,j) for j in range(9)],.018,True)
        for j in [0,2,6]:
            roof.pipe('deck' if j==0 else 'iron',[pt(i,j) for i in range(33)],.089 if j==0 else .022,True)
        crown(roof,pt)
        if fore:
            ribs=craft34.fine(roof)
            for i in range(16):
                for sign in [-1,1]:
                    ribs.pipe('iron',[pt(2*i+1+sign*.84*sin(k*pi/20),3.5+2.5*k/20) for k in range(21)],.009,True,6)
                for j in [1,3.5]:
                    x,y,z=pt(2*i+1,j)
                    ribs.rod('buff',(x,y,z-.043),(x,y,z+.008),.039,True,10)
            # Recessed annular seats around the suspension rod.
            for radius,h in [(.14,2.641),(.204,2.628)]:
                ribs.pipe('buff',[(radius*cos(i*pi/16),radius*sin(i*pi/16),h) for i in range(33)],.012,True,6)
            for j in [.25,.45]:
                ribs.pipe('deck',[pt(i/2,j) for i in range(65)],.026,True,8)
        roof.rod('buff',(0,0,2.36),(0,0,2.65),.064,True)
        roof.rod('chalk',(0,0,2.29),(0,0,2.38),.22,True,20)
        width=7.65 if fore else 7.95
        start,end=(48,65.8) if fore else (129,136.2)
        if fore:
            from entrance241 import ceiling
            ceiling(roof,w,a,b,start,end,centre)
            # The approach rises toward the bow. Carry both soffits, ribs
            # and the springing together, like the weather cover in roof274.
            for (region,material,*names),(verts,faces) in batches.items():
                if names and names[0] in (roof.name,ribs.name):
                    verts[:]=[(x,y,z+deck(0,-y,top)-roof.origin.z) for x,y,z in verts]
            a,b,w=stair_bounds
        else:
            for side in [-1,1]:
                roof.box('chalk',side*(width+w)/2,0,2.11,width-w,b-a,.1,True)
            for u,v in [(start,a),(b,end)]:
                roof.box('chalk',0,centre-(u+v)/2,2.11,width*2,v-u,.1,True)
        for level in ('dCBAT' if fore else 'BA'):
            d=Parts(batches,'Grand.Guard.'+key+level,zone(a),(0,0,0))
            for side in [-1,1]:
                x=side*w
                # Moulded timber standards at the aft corners, clear of the returns.
                h=2.15 if level==top else 3.09 if level=='d' else 2.76 if level=='A' else 2.64
                X=side*(w+.19)
                z=deck(X,b,level)
                for l,u,width in [(0,.17,.36),(.17,.73,.29),(.73,.81,.33),(.81,h-.24,.238),
                                  (h-.24,h-.12,.288),(h-.12,h,.368)]:
                    d.box('deck',X,-b,z+l,width,width,u-l,True)
                arc=outline(q,key,m,b,w,r,level==top)
                path=arc+[(w,arc[-1][1]+(m-arc[-1][1])*i/12) for i in range(1,13)]
                def at(i,z):
                    X,S=path[i]
                    return side*X,-S,deck(X,S,level)+z
                for h,R in [(.139,.043),(.951,.054)]:
                    d.pipe('deck',[at(i,h) for i in range(len(path))],R)
                # Place the scroll panels by chord length to avoid bunching at corners.
                dist=[0]
                for (X,S),(U,V) in zip(path,path[1:]):
                    dist.append(dist[-1]+((U-X)**2+(V-S)**2)**.5)
                def point(t,z):
                    delta=t*dist[-1]
                    i=next((i for i in range(1,len(path)) if dist[i]>=delta),len(path)-1)
                    f=(delta-dist[i-1])/(dist[i]-dist[i-1])
                    return tuple(l+(u-l)*f for l,u in zip(at(i-1,z),at(i,z)))
                n=round(dist[-1]/.327)
                for k in range(n):
                    d.rod('iron',point(k/n,.125),point(k/n,.956),.018)
                    d.pipe('iron',[point((k+.5+.48*cos(j*pi/6))/n,.55+.33*sin(j*pi/6)) for j in range(13)],.013,True,5)
                    d.rod('buff',point(k/n,.48),point(k/n,.61),.036,True,6)
                if fore:
                    from entrance241 import collars
                    collars(craft34.fine(d),point,n)
                for t in ([1] if level==top else [0,1]):
                    d.rod('deck',point(t,0),point(t,1.04),.092,True)
                    d.rod('deck',point(t,1),point(t,1.08),q.newelRadius,True)
        for turn in ('12345' if fore else '67'):
            d=Parts(batches,'Grand.Panels.'+turn,zone(a),(0,a,deck(0,a,turn)),(-1,0))
            for j in range(-4,5):
                d.box('deck',j*w/4,.036,0,.105,.082,2.52,True)
            for z in [.1,.79,2.39]:
                d.box('deck',0,.045,z,w*2,.097,.108,True)
            for j in range(-4,4):
                x=(j+.5)*w/4
                if turn=='5' and abs(j+.5)<2:continue
                for h,H in [(.28,.71),(1.01,2.28)]:
                    for sign in [-1,1]:
                        d.box('deck',x+sign*(w/8-.098),.074,h,.036,.04,H-h,True)
                    for z in [h,H]:d.box('deck',x,.074,z,w/4-.16,.04,.037,True)
            if turn!='5':continue
            # Clock and relief study, with the decorative field clear of mouldings.
            for sign in [-1,1]:
                d.box('deck',sign*1.36,.107,.82,.118,.134,1.62,True)
                for h in [.88,2.28]:
                    d.box('deck',sign*1.36,.14,h,.19,.14,.067,True)
                d.pipe('deck',[(sign*1.36*k/12,.137,2.38-.21*(k/12)**2) for k in range(13)],.052,True)
            for k in range(32):
                t=pi*k/16
                d.rod('deck',(.54*sin(t),.087,1.56+.54*cos(t)),(.54*sin(t),.133,1.56+.54*cos(t)),.039,True,6)
            for mat,y,rad in [('deck',.08,.56),('buff',.16,.427),('chalk',.189,.37)]:
                d.rod(mat,(0,.04,1.56),(0,y,1.56),rad,True,40)
            dial(d)
            relief(d)
            craft34.surround(d)
            from grand222 import emblems
            emblems(craft34.fine(d))
            from entrance241 import hands
            hands(d)

def divider(batches,level,point,rise,n):
    """Central newel and lamp studies. All profiles are physical mesh."""
    d=Parts(batches,'Grand.Centre.'+level,'bridge',(0,0,0))
    def p(t,h):return point(0,t,rise*t+h)
    for h,r,m in [(.23,.023,'iron'),(.99,.052,'deck')]:
        d.pipe(m,[p(k/n,h) for k in range(n+1)],r)
    for k in range(n):
        t=k/n
        d.rod('iron',p(t,.17),p(t,.99),.022)
        d.rod('buff',p(t,.514),p(t,.62),.041,True)
        d.pipe('iron',[p(t+(.5+.471*cos(i*pi/8))/n,.59+.312*sin(i*pi/8)) for i in range(17)],.014,True,6)
    d.rod('deck',p(1,0),p(1,1.12),.09)
    if level in ('C','B'):
        # A division is visible on both plans. The lamp type is not.
        for lo,hi,radius in [(0,.24,.132),(.24,.84,.098),(.84,.92,.118),
                             (.92,1.07,.105),(1.07,1.13,.137),(1.13,1.18,.073)]:
            d.rod('deck',p(0,lo),p(0,hi),radius,True,8)
        d.rod('buff',p(0,1.03),p(0,1.06),.11,True,8)
        return
    x,y,z=p(0,0)
    f=Parts(batches,'Grand.Lamp.'+level,'bridge',(x,-y,z))
    def turn(m,X,Y,rows):
        f.sweep(m,[[(X+r*cos(i*pi/8),Y+r*sin(i*pi/8),h) for i in range(16)] for h,r in rows],True)
    turn('deck',0,0,[(0,.143),(.27,.143),(.315,.117),(.79,.117),(.833,.143),
                     (.88,.124),(.98,.124),(1.02,.158),(1.09,.158)])
    turn('buff',0,0,[(1.09,.13),(1.14,.118),(1.155,.098)])
    if level=='d':
        turn('buff',0,0,[(1.15,.096),(1.29,.061),(1.34,.09),(1.49,.048),(2.08,.027)])
        for n,r,H in [(12,.47,1.92),(8,.285,2.095),(1,0,2.27)]:
            for k in range(n):
                a=k*2*pi/n
                X,Y=r*cos(a),r*sin(a)
                if r:
                    f.pipe('buff',[(0,0,H-.32),(.48*X,.48*Y,H-.35),(.85*X,.85*Y,H-.29),
                                   (X,Y,H-.18),(X,Y,H-.14)],.014,True)
                turn('buff',X,Y,[(H-.19,.023),(H-.145,.052),(H-.13,.028)])
                turn('chalk',X,Y,[(H-.13,.015),(H,.015),(H+.046,.023),(H+.08,.004)])
        return
    # Small draped torchbearer massing. The casting is not a measured replica.
    turn('buff',0,0,[(1.15,.093),(1.174,.109),(1.202,.085)])
    for j in [-1,1]:
        f.pipe('buff',[(j*.047,0,1.18),(j*.062,-j*.048,1.305),(j*.041,0,1.416)],.032,True)
        f.rod('buff',(j*.047,0,1.195),(j*.052,-.069,1.195),.024,True)
        f.sweep('buff',[[(j*(u+.049*cos(i*pi/5)),v+.021*sin(i*pi/5),h) for i in range(10)]
              for u,v,h in [(.058,.02,1.47),(.119,.073,1.57),(.148,.114,1.649)]],True)
    turn('buff',0,0,[(1.314,.095),(1.417,.083),(1.471,.061),(1.555,.089),(1.595,.041),
                     (1.611,.037),(1.655,.079),(1.727,.076),(1.763,.027)])
    f.pipe('buff',[(-.072,0,1.553),(-.133,-.022,1.472),(-.157,-.086,1.397)],.024,True)
    f.pipe('buff',[(.072,0,1.553),(.145,-.04,1.655),(.151,-.082,1.799)],.026,True)
    turn('buff',.151,-.082,[(1.74,.016),(1.866,.018),(1.908,.057)])
    turn('chalk',.151,-.082,[(1.908,.051),(1.981,.067),(2.048,.015)])


def heads304(q,face,curve):
    """Close the C Grand under the six transverse chords of the B floor.
    Never bridge the stair opening. The B floor supplies the top itself.
    """
    rear,_,span,_,_=q.grand['forward']
    after=q.publicA['forward'][0]
    alley,width=q.passenger['alley']
    def band(a,b,half,mat):
        def row(s):
            step=curve(s)/6
            assert 3*step>half-.1 and 4*step>half
            # The deck generator adds the analytic sheer and camber to
            # each vertex. Interpolate the last partial chord explicitly.
            xs=sorted({-half,half}|{i*step for i in range(-3,4) if abs(i*step)<half})
            def top(x):
                delta=abs(x)%step
                correction=q.camber*(2/q.beam)**2*delta*(step-delta)
                return (x,s,q.levels['B']-correction)
            return [top(x) for x in xs]
        def base(pt):return (*pt[:2],q.levels['B']-.076)
        f,r=row(a),row(b)
        assert len(f)==len(r)
        for i in range(len(f)-1):
            a,b,c,d=f[i],f[i+1],r[i+1],r[i]
            face('shell',mat,[a,b,base(b),base(a)])
            face('shell',mat,[d,base(d),base(c),c])
            face('shell',mat,[base(a),base(b),base(c),base(d)])
        for x,y in [(r[0],f[0]),(f[-1],r[-1])]:
            face('shell',mat,[x,y,base(y),base(x)])
    band(47.936,48.064,5.17,'chalk')
    band(q.liftFront-.014,rear,span+.014,'deck')
    band(after-.064,after+.064,alley-width/2,'chalk')
