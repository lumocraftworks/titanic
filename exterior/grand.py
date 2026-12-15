"""First-class circulation. Frame-relative stair wells in metres.
Centre flight rises forward to a half landing. Short flights rise outboard.
"""
from math import cos,sin,pi
from fittings import Parts

def wells(q):
    for key,data in q.grand.items():
        a,run,width,landing,half=data
        yield key,a,a+landing,a+landing+run,width,half

def halls(q,routes,area,solid,box):
    Z=q.levels
    routes.setdefault('wells',[])
    for key,a,m,b,w,r in wells(q):
        fore=key=='forward'
        levels=['e','d','C','B','A','T'] if fore else ['C','B','A']
        turns='12345' if fore else '67'
        end=59.75 if fore else 136.2
        start=48 if fore else 129
        for low,high,turn in zip(levels,levels[1:],turns):
            # Use more risers on the longer centre stair.
            mid=Z[low]+(Z[high]-Z[low])*.60
            assert abs(mid-Z[turn])<.0001
            area(turn,a+.21,m,-r,r)
            box('shell','deck',0,(a+m)/2,mid-.106,2*r,m-a,.106)
            routes['stairs'].append(['Grand '+key,low,turn,0,b,m,2*r])
            for side in [-1,1]:
                routes['stairs'].append(['Grand return',turn,high,(a+m)/2,side*r,side*w,m-a,'x'])
        for level in levels:
            z=Z[level]
            top=level==levels[-1]
            bottom=level==levels[0]
            h=2.88 if level=='T' else 3.2 if level=='d' else 2.745
            width=({'T':7.65,'A':8.6,'B':8.06,'C':7.6,'d':7.6,'e':4.32} if fore else
                   {'A':9.05,'B':7.35,'C':6.7})[level]
            area(level,start,end,-width,width)
            # Stair openings on A and T use decks.deck, B uses the hull grid.
            if level not in ('T','A','B'):
                def slab(l,x,u,v):
                    box('shell','deck',(l+x)/2,(u+v)/2,z-.12,x-l,v-u,.12)
                if bottom:slab(-width,width,start,end)
                else:
                    slab(-width,width,start,a)
                    slab(-width,width,b,end)
                    for sign in [-1,1]:slab(*sorted([sign*w,sign*width]),a,b)
            if not bottom:
                routes['wells'].append([level,a,b,-w,w])
                # U-shaped guard stops at the upper mouths. The approach to
                # the centre flight stays clear on every intermediate storey.
                for side in [-1,1]:
                    runs=[(side*w,m,b)]
                    for x,u,v in runs:
                        for H in [.12,.924]:box('shell','deck',x,(u+v)/2,z+H,.092,v-u,.075)
                        for i in range(9):
                            box('shell','iron',x,u+(v-u)*i/8,z,.032,.032,.944)
                    l,t=sorted([side*w,side*(0 if top else r)])
                    for H in [.12,.924]:box('shell','deck',(l+t)/2,b,z+H,t-l,.087,.076)
                    for i in range(8):
                        box('shell','iron',l+(t-l)*i/7,b,z,.034,.034,.942)
            if level in ('C','d','e'):
                box('shell','chalk',0,start,z,2*width,.105,h)
                if level!='e':box('shell','chalk',0,end,z,2*width,.105,h)
                for sign in [-1,1]:
                    if level!='e':solid(level,start,end,sign*width-.06,sign*width+.06,h)
            for s in [start,end]:
                if level!='e' or s==start:routes['obstacles'].append([level,s-.04,s+.04,-width,width])
            if level in ['T','B','A']:
                # Side entrance. Forward B connects to the existing boarding lobby.
                door=58.23 if fore else 132
                if level=='B' and not fore:door=None
                for sign in [-1,1]:
                    x=sign*width
                    limit=134.1 if not fore and level=='A' else end
                    if limit<end:
                        solid(level,limit,end,sign*q.smokeBase-.05,sign*q.smokeBase+.05,h)
                        solid(level,limit-.07,limit,*sorted([sign*q.smokeBase,x]),h)
                    for u,v in ([(start,door-.84),(door+.84,limit)] if door else [(start,limit)]):
                        solid(level,u,v,x-.064,x+.064,h)
                    if door:
                        box('shell','chalk',x,door,z+2.17,.135,1.68,h-2.17)
                        for k in [-1,1]:
                            box('shell','deck',x,door+k*.823,z,.203,.085,2.17)
                if level=='T':
                    for u in [start,end]:box('shell','chalk',0,u,z,width*2,.12,h)
                    box('shell','deck',0,(start+end)/2,z+h,width*2+.22,end-start,.123)
                elif level=='B' and fore:
                    box('shell','chalk',0,end,z,2*width,.115,h)
            # Lift backs and clock partition on the forward face of the turn.
            back=start+1.14 if fore and level!='T' else start
            solid(level,back,a,-w,w,h,'deck')
            if back!=start:
                for j in [-1,0,1]:
                    x=j*1.84
                    box('shell','iron',x,back-.014,z,1.46,.025,2.24)
                    for k in range(10):
                        box('bridge','buff',x+(k-4.5)*.134,back-.031,z,.021,.025,2.16)
            if level!='T' and level!='A' and bottom:
                routes['obstacles'].append([level,a+.21,b-.21,-w+.21,w-.21])
        # Lower E end is closed until its side passage is laid out.
        if fore:
            for side in [-1,1]:solid('e',start,end,side*4.32-.046,side*4.32+.046,2.745)
            solid('e',end,end+.092,-4.32,4.32,2.745)

def balustrade(d,point,x,w,rise,n,grip,cap):
    for i in range(n):
        h=rise*(i+1)/n
        d.rod('deck',point(x-w/2,i/n,h),point(x+w/2,i/n,h),.023,True)
    for sign in [-1,1]:
        c=x+sign*w/2
        def p(t,z):return point(c,t,t*rise+z)
        d.rod('deck',p(0,grip+.036),p(1,grip+.036),.055,True)
        d.rod('iron',p(0,.22),p(1,.22),.018,True)
        for t in [0,1]:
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
    for key,a,m,b,w,r in wells(q):
        fore=key=='forward'
        top='T' if fore else 'A'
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
        roof.rod('buff',(0,0,2.36),(0,0,2.65),.064,True)
        roof.rod('chalk',(0,0,2.29),(0,0,2.38),.22,True,20)
        width=7.65 if fore else 7.95
        start,end=(48,59.75) if fore else (129,136.2)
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
                for X,S,U,V,n in [(x,m,x,b,8),(side*(0 if level==top else r),b,x,b,7)]:
                    def point(t,z):
                        c,s=X+t*(U-X),S+t*(V-S)
                        return c,-s,deck(c,s,level)+z
                    for k in range(n):
                        d.pipe('iron',[point((k+.5+.48*cos(j*pi/6))/n,.55+.33*sin(j*pi/6)) for j in range(13)],.013,True,5)
                        d.rod('buff',point(k/n,.48),point(k/n,.61),.036,True,6)
                    for t in [0,1]:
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
            # Framed clock study. The figure carving remains unresolved.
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
            for i in range(12):
                t=i*pi/6
                d.rod('iron',(.305*sin(t),.20,1.56+.305*cos(t)),(.351*sin(t),.20,1.56+.351*cos(t)),.012,True)
            for x,z in [(.255,.144),(-.15,.104)]:
                d.rod('iron',(0,.216,1.56),(x,.216,1.56+z),.016,True)
