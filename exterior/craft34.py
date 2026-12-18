"""Near-view joinery. All dimensions in metres. The period motifs are fitted studies."""
from math import cos,sin,pi,tau
from fittings import Parts
from detail33 import turn

def fine(d):
    return Parts(d.batches,'Detail.Craft.'+d.name,d.section,d.origin,d.axis[:2])

def panel(d,x,y,z,w,h):
    # Projecting rails and a stepped, bevelled perimeter around the sunken field.
    for inset,depth,bead in [(0,.012,.031),(.045,.024,.016)]:
        for j in (-1,1):
            d.box('deck',x+j*(w/2-inset),y+depth,z+inset,bead,.028,h-2*inset,True)
            d.box('deck',x,y+depth,z+h/2+j*(h/2-inset),w-2*inset,.028,bead,True)
    def frame(t,v):
        return [(x+i*(w/2-t),y+v,z+h/2+j*(h/2-t)) for i,j in [(-1,-1),(1,-1),(1,1),(-1,1)]]
    d.sweep('deck',[frame(.058,.006),frame(.085,.026),frame(.096,.026)],True)

def bloom(d,at,size):
    # Domed centre and six chased leaves in the local vertical plane.
    for i in range(6):
        a=i*pi/3
        d.sweep('buff',[[at(size*(r*cos(a)-b*sin(a)),size*(r*sin(a)+b*cos(a)),size*y)
             for b,y in [(-w,0),(0,h),(w,0),(0,-.08)]]
             for r,w,h in [(.14,.08,.12),(.58,.22,.31),(.87,.16,.18),(1,.02,.08)]],True)
    d.rod('buff',at(0,0,-.015),at(0,0,.018),size*.24,True,10)

def flight(d,p,n,grip,ends):
    d=fine(d)
    for h,r in [(grip-.034,.019),(grip-.067,.012)]:
        d.pipe('deck',[p(i/n,h) for i in range(n+1)],r,True,8)
    for i in range(1,n,2):
        # Lay out each flower in a tangent plane. The spacing of the
        # posts varies with the flare, while a casting keeps its size.
        t=i/n
        x,s,z=p(t,.56)
        X,S,_=p(t+.001,.56)
        length=((X-x)**2+(S-s)**2)**.5
        ux,us=(X-x)/length,(S-s)/length
        def at(u,v,y):
            return x+u*ux+y*us,s+u*us-y*ux,z+v
        bloom(d,at,.083)
        # A pair of folded leaves rising from alternate castings.
        if i%4==1:
            for side in (-1,1):
                d.sweep('buff',[[at(side*(r+b),h,relief)
                       for b,relief in [(-w,0),(0,depth),(w,0),(0,-depth)]]
                       for r,h,w,depth in [(.026,.044,.006,.005),(.050,.091,.019,.012),
                                           (.056,.124,.014,.008),(.046,.161,.002,.002)]],True)
    for t in ends:
        x,s,z=p(t,0)
        # Stepped octagonal plinth, collar and turned finial.
        for profile in [[(.145,.102),(.174,.116),(.204,.111),(.222,.099)],
                        [(.796,.079),(.819,.102),(.85,.108),(.873,.094)],
                        [(1.12,.09),(1.148,.082),(1.17,.068),(1.201,.079),(1.237,.063),(1.264,.021)]]:
            turn(d,'deck',x,s,[(z+h,r) for h,r in profile],12)

def surround(d):
    d=fine(d)
    # Paired reeded pilasters and a bead-and-reel surround.
    for j in (-1,1):
        for k in range(-2,3):
            x=j*1.36+k*.02
            d.rod('deck',(x,.181,.965),(x,.181,2.28),.009,True,6)
        for h in [.86,2.265]:
            d.box('deck',j*1.36,.181,h,.212,.093,.026,True)
        # Use the clock panel's local coordinates, with relief facing aft.
        for k in range(3):
            bloom(d,lambda u,v,y:(j*(1.184-.04*k)+u,.178+y,1.12+k*.129+v),.062)
        for k in range(3):
            d.pipe('deck',[(j*1.36*i/24,.181,2.33+.045*k-.21*(i/24)**2) for i in range(25)],.011,True,6)
    for i in range(48):
        a=i*tau/48
        d.rod('buff',(.401*cos(a),.155,1.56+.401*sin(a)),(.401*cos(a),.181,1.56+.401*sin(a)),.011,True,8)
    for x in [-.99,0,.99]:
        panel(d,x,.086,.21,.864,.492)

def hall(q,batches,deck):
    a,run,w,landing,r=q.grand['forward']
    b=a+landing+run
    for level in 'TdCBAe':
        if level!='T':
            # Three closed lift gates with diagonal lattice and moulded pediments.
            for j in [-1,0,1]:
                x=j*1.84
                d=Parts(batches,'Detail.Lift.'+level,'bridge',(x,q.liftFront-.058,deck(x,q.liftFront,level)))
                from grand215 import grille
                grille(d)
                for u in [-.69,.69]:
                    d.rod('deck',(u,.044,.12),(u,.044,2.13),.029,True)
                for z in [.58,1.43,1.99]:
                    d.box('deck',0,.012,z,1.45,.035,.036,True)
                gate_trim(d,j==0)
        if level not in 'TAB':continue
        width={'T':7.65,'A':8.6,'B':8.06}[level]
        # Divide only the stretches between jambs. A continuous dado
        # across a clear opening blocks the visitor when detail streams in.
        from entrances54 import FORWARD,LOBBY
        gaps={'A':[FORWARD],'B':LOBBY,'T':[(58.23,.84)]}[level]
        start={'A':55.96,'B':53.56}.get(level,48.04)
        panels=[]
        for centre,r in gaps+[(q.publicA['forward'][0] if level=='A' else 59.77,0)]:
            span=centre-r-.12-start
            if span>.33:
                count=max(1,round(span/1.02))
                pitch=span/count
                panels.extend((start+(i+.5)*pitch,pitch) for i in range(count))
            start=centre+r+.12
        for hand in [-1,1]:
            if level=='T':
                from entrance241 import inner
                inner(q,batches,deck,hand,hand*(width-.067),panel)
                first,last=59.19,65.68 if hand<0 else 61.88
                count=round((last-first)/1.02)
                pitch=(last-first)/count
                panels=[(first+(i+.5)*pitch,pitch) for i in range(count)]
            for s,pitch in panels:
                if level=='A' and s+pitch/2>56.75:continue
                x=hand*(width-.067)
                d=Parts(batches,'Detail.Hall.'+level,'bridge',(x,s,deck(x,s,level)),(0,-hand))
                for z,h in [(.166,.535),(.903,1.084)]:panel(d,0,0,z,pitch-.113,h)
                for z,h,t in [(.03,.089,.05),(.768,.064,.064),(.84,.022,.079),(2.01,.054,.068)]:
                    d.box('deck',0,t/2,z,pitch,t,h,True)

def cushion(d,m,x,y,z,w,b,h):
    """Rounded corners and a shallow crown in the original blocking envelope."""
    r=min(.101,w*.22,b*.23)
    def row(dz,inset):
        R=r*(1-inset)
        return [(x+i*(w/2-r)+R*cos(a),y+j*(b/2-r)+R*sin(a),z+h*dz)
                for k,(i,j) in enumerate([(1,1),(-1,1),(-1,-1),(1,-1)])
                for a in [k*pi/2+n*pi/4 for n in range(3)]]
    d.sweep(m,[row(dz,i) for dz,i in [(0,.38),(.21,.03),(.66,0),(.9,.19),(1,.86)]],True)

def open_end211(t,u,head):
    # Shipbuilder fig. 109. C-9 type. Openings are clear between the
    # balusters, under the crown and around the arched centre panel.
    def rail(profile,depth):
        t.sweep('deck',[[(u+dx,v,z) for dx,z in
            ((-depth,lo),(-depth,hi),(depth,hi),(depth,lo))]
            for v,lo,hi in profile],True)
    def spindle(v,base,top):
        turn(t,'deck',u,v,[(base+(top-base)*f,r) for f,r in
             ((0,.017),(.13,.011),(.48,.016),(.88,.010),(1,.016))],5)
    t.box('deck',u,0,.35,.054,.76,.057,True)
    if not head:
        rail([(.38*i/6,.602,.627+.033*(1-(i/6)**2)**3)
              for i in range(-6,7)],.028)
        for i in range(10):spindle((i-4.5)*.068,.403,.606)
        return
    # The top of the solid field meets the five short spindles.
    def arch(v):return .758-.158*(v/.222)**2
    rail([(v,.36,arch(v)) for v in (.037*i for i in range(-6,7))],.024)
    rail([(.282*i/6,.849,.885+.068*(1-(i/6)**2)**2)
          for i in range(-6,7)],.028)
    for i in range(-2,3):spindle(i*.074,arch(i*.074)-.011,.854)
    for side in (-1,1):
        # A hollow shoulder ties the crown back to the post. Reverse
        # the negative side so both sweeps advance along local +v.
        rows=[(.173,.646,.681),(.213,.652,.714),(.234,.672,.741),
              (.264,.685,.724),(.314,.658,.704),(.38,.653,.706)]
        rail([(side*v,a,b) for v,a,b in rows[::side]],.024)
        t.sweep('deck',[[(u+dx,side*v+dv,z) for dx,dv in
                ((-.022,-.017),(.022,-.017),(.022,.017),(-.022,.017))]
                for v,z in ((.244,.707),(.219,.743),(.211,.782),
                            (.222,.817),(.254,.857))],True)


def bed_trim(d,L,D,H,end,openwork=False):
    u=end*(L-.04)
    if openwork:open_end211(d,u,end>0)
    elif end>0:
        path=[(u,(D-.06)*i/8,H-.027+.065*(1-(i/8)**2)) for i in range(-8,9)]
        d.sweep('deck',[[(u+dx,v,h) for dx,h in [(-.021,H-.05),(.021,H-.05),(.021,z),(-.021,z)]] for _,v,z in path],True)
        d.pipe('deck',path,.021,True,7)
    for j in [-1,1]:
        v=j*(D-.04)
        turn(d,'buff',u,v,[(H+.026,.027),(H+.052,.033),(H+.073,.021),(H+.081,.009)],8)

def gate_trim(d,centre):
    # Adapt the fig. 71 elevations to the available 2.6 m clear height.
    for j in (-1,1):
        for u in [.752,.786]:
            d.rod('deck',(j*u,.067,.231),(j*u,.067,2.17),.014,True,7)
        for z,w in [(.071,.213),(.184,.18),(2.066,.186),(2.128,.211)]:
            d.box('deck',j*.769,.042,z,w,.137,.048,True)
        for z,r in [(1.59,.703),(1.59,.674)]:
            d.pipe('deck',[(j*r*cos(i*pi/32),.086,z+.645*sin(i*pi/32)) for i in range(17)],.024,True)
        for k in range(3):
            if centre:
                line=[(j*.88*i/16,.071,2.51-.2*(i/16)**2-.031*k) for i in range(17)]
            else:line=[(0,.071,2.52-.035*k),(j*.88,.071,2.31-.035*k)]
            d.pipe('deck',line,.021,True,7)
    if centre:bloom(d,lambda x,z,y:(x,.101+y,2.393+z),.101)
