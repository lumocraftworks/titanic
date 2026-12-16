"""First-class spaces. See study 19 for the limits of the plan fits."""
import dining25, cabins26

def screen_bays(p):
    mid=p['cafeDoor']
    return [mid+off for off in (-4.97,-3.53,-2.09,1.57,3.01,4.45)]

def rooms(q,routes,area,solid,box):
    p=q.passenger
    Z=q.levels
    routes['passenger']=[]
    routes['restaurantService']=[]
    def wall(level,s,l,r,doors=(),axis=False,group='passenger'):
        # A door in a transverse wall is centred at x. Swap for a side wall.
        h={'d':3.075,'B':2.62,'C':2.72,'j':2.83}[level]
        half=.06 if group=="secondRooms" else .05
        def piece(a,b):
            if b-a<.001:return
            if axis and level=='B' and s==p['restaurant'][3]:
                # Collision follows the sill, with sight lines through the lights.
                solid(level,a,b,s-.05,s+.05,.72)
                last=a
                for u in screen_bays(p):
                    if not a<u<b:continue
                    assert last<=u-.6 and u+.6<=b
                    box('shell','chalk',s,(last+u-.6)/2,.72,.1,u-.6-last,h-.72)
                    last=u+.6
                box('shell','chalk',s,(last+b)/2,.72,.1,b-last,h-.72)
                box('shell','chalk',s,(a+b)/2,2.32,.1,b-a,h-2.32)
            elif axis:solid(level,a,b,s-half,s+half,h)
            else:solid(level,s-half,s+half,a,b,h)
        def trim(x,w,t,z,H,mat):
            X,S=(s,x) if axis else (x,s)
            box('shell',mat,X,S,Z[level]+z,t if axis else w,w if axis else t,H)
        for x,w,label in doors:
            a,b=x-w/2,x+w/2
            assert l<=a<b<=r,(label,a,b,l,r)
            piece(l,a)
            trim(x,w,2*half,2.17,h-2.17,'chalk')
            for u in [a,b]:
                trim(u,.095,.18,0,2.2,'deck')
                trim(u,.15,.2,0,.22,'deck')
                trim(u,.16,.2,2.05,.13,'buff')
            trim(x,w+.24,.18,2.18,.112,'deck')
            trim(x,w+.34,.205,2.29,.043,'deck')
            routes[group].append([level,x if axis else s,s if axis else x,w,label,'x' if axis else 's'])
            l=b
        piece(l,r)
    def floor(level,a,b,l,r):
        area(level,a,b,l,r)
        if level!='B':box('shell','deck',(l+r)/2,(a+b)/2,Z[level]-.12,r-l,b-a,.12)
    # C deck runs between both stairs. Preserve the service shaft as a
    # separate circulation system. No speculative shortcut through the casing.
    c,w=p['alley']
    front,rear=p['hallC']
    cross=p['crossings']
    gap=p['crossWidth']
    for station in cross:
        floor('C',station-gap/2,station+gap/2,-c+w/2,c-w/2)
        for side in [-1,1]:
            wall('C',station+side*gap/2,-c+w/2,c-w/2)
    # Beyond the after stair there is a third transverse passage.
    t=p['afterCross']
    floor('C',t-gap/2,t+gap/2,-c+w/2,c-w/2)
    for side in [-1,1]:wall('C',t+side*gap/2,-c+w/2,c-w/2)
    for s,width in [(59.75,front),(129,rear),(136.2,rear)]:
        wall('C',s,-width,width,[(sign*c,w,'Cabin alley') for sign in [-1,1]])
    wall('C',157.85,-rear,rear,[(sign*c,1.12,'Class division') for sign in [-1,1]])
    for sign in [-1,1]:
        l,r=sorted([sign*(c-w/2),sign*(c+w/2)])
        floor('C',59.75,129,l,r)
        floor('C',136.2,157.8,l,r)
        # The adjacent promenade floor begins at 157.8.
        area('C',157.8,157.96,l,r)
        wall('C',sign*(c+w/2),136.25,157.8,axis=True)
        wall('C',sign*(c-w/2),136.25,157.8,[(t,gap,'After cross passage')],True)
        wall('C',sign*rear,157.95,160.56,[(p['classDoor'],1.14,'Promenade return')],True)
        if sign<0:cabins26.rooms(q,routes,floor,wall,box)
        else:wall('C',sign*(c+w/2),59.8,128.95,axis=True)
        wall('C',sign*(c-w/2),59.8,128.95,[(t,gap,'Cross passage') for t in cross],True)
        # Purser and enquiry counters face inboard. Port has the cloakroom.
        floor('C',48,59.75,*sorted([sign*front,sign*13.34]))
        wall('C',sign*13.34,48,59.75,axis=True)
        for s in [48,59.75]:wall('C',s,*sorted([sign*front,sign*13.34]))
        if sign==1:
            wall('C',54.2,front,13.34)
            openings=[(52,.97,'Purser'),(57.1,1.1,'Enquiry')]
        else:
            wall('C',54.2,-13.34,-front)
            openings=[(52,.97,'Bath lobby'),(57.1,1.1,'Cloakroom')]
        wall('C',sign*front,48,59.75,openings,True)
    # D Deck. The centre is open around the foot of the stairs. Two
    # entrance halls flank the landing and lead aft to the reception room.
    mid,end,width=p['dining']
    a,b,r=p['uptake']
    floor('d',59.75,end,-width,width)
    for sign in [-1,1]:
        l,t=sorted([sign*7.6,sign*width])
        floor('d',48,59.75,l,t)
        wall('d',48,l,t)
        wall('d',sign*7.6,48,59.75,[(p['gangwayDoor'],2.25,'D entrance')],True)
        wall('d',59.75,l,t,[(sign*9.4,1.92,'Reception side')])
        wall('d',sign*width,48,end,axis=True)
        wall('d',mid,*sorted([sign*r,sign*width]),[(sign*p['saloonDoor'],2.38,'Dining saloon')])
    solid('d',a,b,-r,r,3.075)
    solid('d',p['aftUptake'],q.galley['bands'][0],-r,r,3.075)
    routes['serviceD']=[]
    wall('d',end,-width,width,[(sign*q.galley['saloonDoor'],1.38,'First-class pantry '+side)
         for sign,side in [(-1,'port'),(1,'starboard')]],group='serviceD')
    # C deck underside outside the two corridors and landing.
    for l,t in [(-width,-c-w/2),(-c+w/2,c-w/2),(c+w/2,width)]:
        runs=[(59.75,end)] if l*t>0 else [(59.75,cross[0]-gap/2),(cross[0]+gap/2,cross[1]-gap/2),(cross[1]+gap/2,end)]
        for u,v in runs:box('shell','chalk',(l+t)/2,(u+v)/2,Z['C']-.12,t-l,v-u,.06)
    # B after landing. Service rooms occupy the port side forward of
    # the restaurant. The café is to starboard, behind a glazed screen.
    a,b,end,c,width=p['restaurant']
    door=p['restaurantDoor']
    wall('B',a,-7.35,7.35,[(door,2.08,'Restaurant reception')])
    floor('B',a,b,4,width)
    floor('B',b,end,-width,width)
    floor('B',a,b,-width,4)
    split,limit,trunk,back,passage,ret,serve=p['serviceB']
    group='restaurantService'
    wall('B',a,-width,-7.35)
    wall('B',-width,a,b,axis=True)
    wall('B',limit,a,b,axis=True)
    wall('B',split,a,b,[(passage,1.34,'Kitchen to pantry')],True,group)
    solid('B',a,back,-trunk,trunk,2.62)
    wall('B',b,-width,limit,[(ret,1.22,'Kitchen return'),(serve,1.26,'Waiters’ pantry')],group=group)
    wall('B',a,7.35,width)
    wall('B',b,4,width,[(door,1.94,'Restaurant'),(11,1.68,'Café entrance')])
    wall('B',end,-width,width)
    wall('B',width,a,end,axis=True)
    wall('B',-width,b,end,axis=True)
    wall('B',c,b,end,[(p['cafeDoor'],1.7,'Café crossover')],True)
    for level,x,s,n,style in tables():
        r=radius(n)
        routes['obstacles'].append([level,s-r,s+r,x-r,x+r])
    for sign in [-1,1]:
        for s in dining25.dividers(p):
            routes['obstacles'].append(['d',s-.145,s+.145,*sorted([sign*9.38,sign*13.3])])
            routes['obstacles'].append(['d',s-2.62,s+2.62,sign*9.4-.08,sign*9.4+.08])
    routes['dining25']=[]
    for t in dining25.schedule(p):
        bounds=t.bounds()
        routes['obstacles'].append(['d',*bounds])
        routes['dining25'].append([t.key,t.x,t.s,t.kind,t.w,t.length,t.chairs])
    from second_class import rooms as second_rooms
    second_rooms(q,routes,wall,solid,area,box)
    # Raised panelled pilasters, free pillars and beams.
    for sign in (-1,1):
        for s in [63.4,68.65,75.7,81.2,86.7,92.2,97.7,103.2]:
            for x in [6.04,10.71]:
                if s>73 and x>10:continue
                x*=sign
                solid('d',s-.13,s+.13,x-.13,x+.13,3.07)
                for z,w,h in [(0,.36,.26),(.26,.32,.054),(2.61,.32,.16),(2.77,.51,.09)]:
                    box('amidships','chalk',x,s,Z['d']+z,w,w,h)
            box('amidships','chalk',sign*8.21,s,Z['d']+2.86,10.22,.21,.21)
        for s in [51.5,55.1]:
            box('bridge','deck',sign*13.278,s,Z['d'],.073,1.42,2.17)
            for y in [-.67,0,.67]:box('bridge','buff',sign*13.23,s+y,Z['d'],.042,.043,2.17)
    for sign,face,station,x in leaves(p):
        routes.setdefault('cabinLeaves',[]).append([station,x,face])
        routes['obstacles'].append(['C',station-.47,station+.47,x-.125,x+.125])

def leaves(p):
    # Approximate exposed leaves on the comparative C plate. The two
    # transverse corridors and the casing break the inner rhythm.
    c,w=p['alley']
    for sign in [-1,1]:
        for outer in [1,-1]:
            for s in [137.91,141.53,145.21,149.27,152.46,156.24]:
                if outer==1 or s<153:yield sign,-sign*outer,s,sign*(c+outer*w/2)
            for j in range(19):
                s=61.6+j*3.57+(-.23 if j%2 else .23)
                if outer>0 and sign<0:
                    a,*_,b=p['cabinBounds']
                    if abs(s-b)<.48:s=b+.69
                    elif a<s<b:continue
                if outer<0 and (any(abs(s-t)<1.22 for t in p['crossings']) or 110<s<118):continue
                yield sign,-sign*outer,s,sign*(c+outer*w/2)

def radius(n):
    return {2:.76,4:.94,6:1.12,8:1.18,12:1.45}[n]

def tables():
    for sign in [-1,1]:
        for x in [7.7,11.91]:
            for s in [63.35,66,68.65,71.15]:
                yield 'd',x*sign,s,4,'reception'
        for s in [65.95,71.15]:yield 'd',9.76*sign,s,2,'reception'
    for x in [-11.65,-8.85,-6.05,-3.25,-.45,2.35]:
        for i in range(3):yield 'B',x,144.68+2.97*i,4 if i!=1 else 6,'restaurant'
    for s in [145.25,151.52]:yield 'B',7.33,s,4,'restaurant'
    for i in range(4):yield 'B',12.24,144.34+i*2.46,2,'cafe'
    for s in [145.2,151.7]:yield 'B',9.85,s,2,'cafe'
    for x in [7.97,11.7]:yield 'B',x,138.4,4,'reception'


from math import pi,sin,cos
from fittings import Parts
from skin import zone

def furnish(q,batches,deck,register,sheer):
    from joinery import frame
    p=q.passenger
    for _,face,s,x in leaves(p):
        d=Parts(batches,'CabinLeaf',zone(s),(x+face*.05,s,deck(x,s,'C')),(0,face))
        d.box('deck',0,.015,.013,.78,.036,2.02,True)
        for j in [-1,1]:
            d.box('chalk',j*.415,.042,0,.062,.091,2.1,True)
            d.box('deck',j*.325,.051,.13,.04,.035,1.79,True)
        for z in [.119,.81,1.87,2.05]:
            d.box('deck',0,.054,z,.73 if z<2 else .91,.051,.066,True)
        d.box('buff',.26,.062,.86,.083,.035,.22,True)
        d.rod('buff',(.26,.069,.97),(.26,.135,.97),.023,True)
        d.rod('buff',(.26,.132,.97),(.14,.132,.97),.015,True)
        d.box('port',0,.05,1.56,.17,.026,.068,True)
    for hand,key in [(-1,'port'),(1,'starboard')]:
        # Interior window reveals track the existing exterior stations.
        for s,w in register[key]['bays']:
            if 136.65<s<154.2 and abs(s-143)>.42:
                x=hand*13.27
                frame(Parts(batches,'RestaurantWindow','after',(x,s,deck(x,s,'B')+.96),(0,-hand)),w,.895,False,2)
        # One diffusing inner panel over each stacked pair of outer lights.
        rows=register[key]['ports']
        pairs=[]
        for s,h,D in rows:
            if not (60<s<107 and -4.7<h<-4.05):continue
            [(t,g)]=[(t,g) for t,g,_ in rows if abs(t-s)<.06 and -3.95<g<-3.3]
            pairs.append(((s+t)/2,(sheer(s)+h+sheer(t)+g)/2))
        for s,height in pairs:
            pitch=min(abs(t-s) for t,_ in pairs if t!=s)
            w=min(.93,pitch-.14,2*abs(s-p['dining'][0])-.36)
            assert w>.42
            d=Parts(batches,'SaloonLights',zone(s),(hand*13.29,s,height-.77),(0,-hand))
            frame(d,w,1.54,False,3)
            for i in [-1,0,1]:
                for k in range(5):
                    u,z=i*w/3,.15+k*.3
                    d.pipe('iron',[(u+dx,.064,z+dz) for dx,dz in
                           [(0,-.14),(w*.141,0),(0,.14),(-w*.141,0),(0,-.14)]],.008,True,4)
            for j in range(1,5):d.box('chalk',0,.058,.3*j,w,.03,.022,True)
            d.box('chalk',0,.09,1.57,w+.12,.21,.085,True)
        for x in [p['alley'][0]-p['alley'][1]/2,p['alley'][0]+p['alley'][1]/2]:
            for i in range(23):
                s=61.25+i*3
                if hand<0 and x>7.68 and p['cabinBounds'][0]-1.5<s<p['cabinBounds'][-1]+1.5:continue
                if x<7.68 and any(abs(s-u)<2.1 for u in p['crossings']):continue
                d=Parts(batches,'AlleyRails',zone(s),(x*hand,s,deck(x,s,'C')))
                for z in [.05,.89,2.46]:d.box('deck',0,0,z,.147,3,.077,True)
    for s in screen_bays(p):
        for face in [-1,1]:
            x=p['restaurant'][3]+face*.05
            frame(Parts(batches,'CafeScreen','after',(x,s,deck(x,s,'B')+.72),(0,face)),1.2,1.6,True,3,glazed=False)
    for level,x,s,n,style in tables():
        d=Parts(batches,'PassengerTable',zone(s),(x,s,deck(x,s,level)))
        r=radius(n)-.48
        for z,t,R in [(0,.055,.254),(.054,.106,.117),(.14,.513,.065),(.64,.084,r*.67),(.718,.045,r)]:
            d.rod('deck',(0,0,z),(0,0,z+t),R,True,20 if R>.3 else 10)

    dining25.furnish(p,batches,deck)
    # Two pairs of transverse screens form recessed side bays on the plate.
    for side in [-1,1]:
        for s in dining25.dividers(p):
            # Leave a shallow continuous recess behind the partition ends.
            x=side*11.245
            d=Parts(batches,'SaloonBay',zone(s),(x,s,deck(x,s,'d')))
            d.box('chalk',0,0,-.02,3.59,.085,2.84,True)
            for z in [.082,.76,2.41,2.65]:d.box('chalk',0,0,z,3.61,.16,.103,True)
            for i in range(5):
                d.box('chalk',(i-2)*.854,0,0,.089,.149,2.77,True)
            d.box('deck',-side*1.765,0,0,.18,.29,2.78,True)

def chair_angle(n,i):
    return 2*pi*i/n+(pi/4 if n==4 else pi/2)

def seats(deck,scene,sections,materials,p):
    # One shared chair mesh per frame type. Local back is +X.
    import bpy
    meshes={}
    ordinary=((level,x,s,style,[(r*cos(a),-r*sin(a),a) for a in (chair_angle(n,i) for i in range(n))])
              for level,x,s,n,style in tables() for r in [radius(n)-.265])
    from itertools import chain
    for level,x,s,style,places in chain(ordinary,(('d',t.x,t.s,t.key,t.chairs) for t in dining25.schedule(p))):
        cane=style in ['reception','cafe']
        name='CaneChair' if cane else 'SaloonChair'
        if name not in meshes:
            data={}
            d=Parts(data,name,'shell',(0,0,0))
            for j in [-1,1]:
                for k in [-1,1]:
                    d.rod('deck',(j*.194,k*.194,-.005),(j*.16,k*.16,.435),.021,n=6)
                d.rod('deck',(-.17,j*.18,.21),(.17,j*.18,.21),.014,n=5)
                d.rod('deck',(.16,j*.16,.43),(.235,j*.205,.915),.023,n=6)
                if cane:
                    d.pipe('deck',[(.215,j*.2,.687),(-.145,j*.22,.638),(-.16,j*.17,.426)],.022,n=6)
            if cane:
                for j in range(7):
                    z=.51+j*.05
                    d.rod('deck',(.183+j*.009,-.18,z),(.183+j*.009,.18,z),.009,n=5)
            d.box('deck',0,0,.417,.427,.439,.049)
            for j in range(-2,3):
                y=j*.065
                d.rod('deck',(.178,y,.455),(.254,y,.866),.011 if cane else .019,n=5)
            d.pipe('deck',[(.235+.023*(1-u*u),.213*u,.894+.032*(1-u*u)) for u in [-1,-.5,0,.5,1]],.034,n=7)
            mesh=bpy.data.meshes.new(name)
            mesh.from_pydata(data[('shell','deck',name)][0],[],data[('shell','deck',name)][1])
            mesh.update()
            mesh.materials.append(materials['deck'])
            meshes[name]=mesh
        for i,(dx,ds,theta) in enumerate(places):
            X,S=x+dx,s+ds
            label=f'DiningSeat.{style}.{i+1}' if level=='d' and not cane else name
            ob=bpy.data.objects.new(label,meshes[name])
            ob.location=(X,-S,deck(X,S,level))
            ob.rotation_euler.z=theta
            scene.collection.objects.link(ob)
            sections[zone(s)].append(ob)

def lining(q,routes,box,batches,deck):
    p=q.passenger
    # Continuous ceilings mask the structural layer above the accommodation.
    def ceiling(level,a,b,l,r,h):
        box('shell','chalk',(l+r)/2,(a+b)/2,q.levels[level]+h,r-l,b-a,.045)
    c,w=p['alley']
    for hand in [-1,1]:
        for u,v in [(59.75,129),(136.2,157.8)]:
            ceiling('C',u,v,*sorted([hand*(c-w/2-.05),hand*(c+w/2+.05)]),2.537)
    for s in p['crossings']+[p['afterCross']]:
        ceiling('C',s-p['crossWidth']/2,s+p['crossWidth']/2,-c+w/2+.05,c-w/2-.05,2.537)
    ceiling('B',136.2,154.6,-13.34,13.34,2.547)
    ceiling('d',59.75,p['dining'][1],-13.34,13.34,2.986)
    # Tie the beams into ceiling girders on either side of the uptake.
    for s in [63.4,81.2,86.7,92.2,97.7,103.2]:
        box('amidships','chalk',0,s,q.levels['d']+2.86,6.2,.21,.21)
    for hand in [-1,1]:
        for x in [3.03,6.04,10.71]:
            box('amidships','chalk',hand*x,83.59,q.levels['d']+2.80,.194,47.68,.201)
            box('amidships','deck',hand*x,83.59,q.levels['d']+2.787,.213,47.68,.023)
    for hand in [-1,1]:
        ceiling('C',48,59.75,*sorted([hand*9.38,hand*13.34]),2.537)
        ceiling('d',48,59.75,*sorted([hand*7.6,hand*13.34]),2.986)
    # Panel rails and fluted pilasters. Each run is registered against
    # a visible wall face with its local +Y normal pointing into the room.
    def panels(level,x,s,dx,ds,length,height,pitch=1.16):
        count=max(1,round(length/pitch))
        w=length/count
        for i in range(count):
            X=x+dx*w*(i+.5)
            S=s+ds*w*(i+.5)
            d=Parts(batches,'PassengerPanels',zone(S),(X,S,deck(X,S,level)),(dx,ds))
            for z,h,t in [(0,.142,.063),(.728,.058,.073),(.801,.023,.08),(height-.24,.095,.083),(height-.128,.061,.123)]:
                d.box('chalk',0,.017,z,w+.003,t,h,True)
            d.box('chalk',-w*.5,.023,.141,.088,.094,height-.27,True)
            for a,b in [(.218,.65),(.94,height-.352)]:
                for j in [-1,1]:
                    d.box('deck',j*(w/2-.12),.029,a,.026,.032,b-a,True)
                for z in [a,b]:d.box('deck',0,.029,z,w-.215,.032,.023,True)
    mid,end,width=p['dining']
    a,b,r=p['uptake']
    panels('d',-r,a,1,0,2*r,2.97)
    panels('d',r,b,-1,0,2*r,2.97)
    panels('d',-r,p['aftUptake'],1,0,2*r,2.97)
    for hand in [-1,1]:
        panels('d',hand*r,p['aftUptake'] if hand>0 else end,0,hand,end-p['aftUptake'],2.97)
    t=q.galley['saloonDoor']
    for u,v in [(-width,-t-.86),(-t+.86,t-.86),(t+.86,width)]:
        panels('d',v,end,-1,0,v-u,2.97)
    for hand in [-1,1]:
        for u,v in [(a,mid-.06),(mid+.06,b)]:
            panels('d',r*hand,u if hand>0 else v,0,hand,v-u,2.97)
        for face in [-1,1]:
            panels('d',hand*(6.32 if face==hand else width),mid-.05*face,face,0,width-6.32,2.97)
    a,b,end,c,width=p['restaurant']
    panels('B',4,a,0,1,b-a,2.53)
    _,limit,_,_,_,ret,serve=p['serviceB']
    for left,right in [(-width,ret-.76),(ret+.76,serve-.78),(serve+.78,limit)]:
        panels('B',right,b+.05,-1,0,right-left,2.53)
    panels('B',-width,end-.05,1,0,width*2,2.53)
    for i in range(6):
        s=137.75+i*3.045
        l=4 if s<b else -width
        box('after','chalk',(l+width)/2,s,2.397,width-l,.176,.171)
        box('after','deck',(l+width)/2,s,2.39,width-l,.201,.026)
    for x in [-10,-6,-2,2,6,8.82,11.85]:
        start=a if x>4 else b
        box('after','chalk',x,(start+end)/2,2.422,.12,end-start,.14)
    # Inset service counters and pigeonholes. Allow the direct passage to
    # the side partition. Side doors in the hull stay closed.
    for s in [52,57.1]:
        x=12.79
        d=Parts(batches,'Office','bridge',(x,s,deck(x,s,'C')),(0,-1))
        d.box('deck',0,0,0,2.42,.52,.936,True)
        d.box('deck',0,0,.936,2.55,.61,.073,True)
        d.box('deck',0,-.37,1,2.3,.07,1.24,True)
        for i in range(8):d.box('deck',(i-3.5)*.32,-.221,1,.026,.27,1.24,True)
        for i in range(6):d.box('deck',0,-.22,1.02+i*.24,2.31,.3,.027,True)
        routes['obstacles'].append(['C',s-1.28,s+1.28,12.47,13.3])
    # Inset ceiling rails and casings, spaced off the cabin doors.
    for s in [60.23+i*2.947 for i in range(24)]+[137.2+i*2.94 for i in range(7)]:
        for hand in [-1,1]:
            box(zone(s),'chalk',hand*p['alley'][0],s,q.levels['C']+2.435,1.32,.135,.115)
