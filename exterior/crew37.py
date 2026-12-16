"""Paired forward spirals. Comparative position and inferred flight geometry, study 37."""
from math import sin,cos,pi,ceil,tau

def build(ctx):
    q,nav,box,batches,deck,face=ctx
    c=q.crew37
    x,s,r,path,gate,landing,end,w,H=(c[k] for k in ('x','s','radius','path','gate','landing','end','half','height'))
    edge=s-r
    levels=['Pipe','g','f','E','U']
    z=q.levels
    low=z['Pipe']
    def block(u,v,h,b,l,t,mat='chalk'):
        box('shell',mat,u,v,h,b,l,t)
    def panel(points,mat='iron'):
        face('shell',mat,points)
    def prism(points,depth,mat='deck'):
        lower=[(X,S,Z-depth) for X,S,Z in points]
        panel(points,mat);panel(lower[::-1],mat)
        for i in range(len(points)):panel([points[i-1],lower[i-1],lower[i],points[i]],mat)
    def area(k,a,b,l,h):
        nav['areas'].append([k,a,b,l,h])
    def trace(k,*points):
        nav['lowerPaths'].append([[u,v,k] for u,v in points])
    # The top is a crew landing on D. No opening to the third-class entrance.
    area('U',-11.72,edge,-2.11,2.11)
    block(0,landing,z['U']-.085,4.32,.86,.085,'deck')
    block(0,-11.72,z['U'],4.32,.04,2.48)
    block(0,s+r,z['g'],4.32,.04,z['U']+2.48-z['g'])
    block(0,-10.45,z['U']+2.48,4.32,2.56,.05)
    block(0,s,z['U']-.085,2*(x-r),2*r,.085,'deck')
    # Below G the trunk is closed through the cargo spaces.
    block(0,-10.45,low-.085,4.32,2.56,.085,'deck')
    block(0,-11.73,low,4.32,.06,z['g']-low)
    area('Pipe',-11.48,edge,-1.92,1.92)
    area('Pipe',landing,-9.14,-.21,.21)
    area('Pipe',-9.21,end-.29,-w+.23,w-.23)
    trace('Pipe',(0,landing),(0,-8),(0,19),(0,end-.38))
    block(0,(end-9.18)/2,low-.08,w*2,end+9.18,.08,'deck')
    block(0,(end-9.38)/2,low+H,w*2,end+8.98,.07,'iron')
    block(0,-9.18,low+H,w*2,.06,z['g']-low-H)
    stokehold(ctx)
    berths(ctx)
    for hand in [-1,1]:
        block(hand*2.16,s,low,.05,2*r,z['U']-low+2.48)
        block(hand*2.16,landing,low,.05,.86,z['g']-low)
        # The D cross landing opens to the mess stair on either side.
        block(hand*(2.16+w)/2,s+r,low,2.16-w,.06,z['g']-low)
        block(hand*w,(end-9.18)/2,low,.05,end+9.18,H)
        # Longitudinal runs, flanged joints, clips and transverse frame angles.
        for j in range(17):
            v=-9+j*1.8288
            block(hand*(w-.045),v,low,.064,.07,H,'iron')
            block(hand*w/2,v,low+H-.11,w,.07,.11,'iron')
            block(hand*.51,v,low+2.295,.34,.047,.05,'iron')
        for i,R in enumerate([.094,.058,.041]):
            X=hand*.54
            Z=low+2.46+i*.212
            def ring(v,R):return [(X+R*cos(j*pi/8),v,Z+R*sin(j*pi/8)) for j in range(16)]
            def tube(a,b,R):
                A,B=ring(a,R),ring(b,R)
                for j in range(16):panel([A[j-1],A[j],B[j],B[j-1]])
            tube(-9.18,end-.21,R)
            for j in range(8):
                v=-8+j*3.6576
                tube(v-.04,v+.04,R+.029)
                for t in [v-.04,v+.04]:panel(ring(t,R+.029))
        # Landings fan out from the newel to a flat cross passage.
        X=hand*x
        for k in levels:
            for sign in [-1,1]:
                if sign==1 and k=='Pipe' or sign==-1 and k=='U':continue
                u=hand*(x+sign*path*sin(gate))
                trace(k,(0,landing),(u,landing))
            if k!='Pipe':
                prism([(X,s,z[k]),(X+hand*r,edge,z[k]),(X-hand*r,edge,z[k])],.065)
            for t in [.025,.375]:block(X,edge+t,z[k],.032,.032,.945,'iron')
            for h in [.49,.925]:block(X,edge+.2,z[k]+h,.043,.4,.043,'iron')
        panel([(X+.063*cos(j*pi/8),s+.063*sin(j*pi/8),z['U']+1) for j in range(16)])
        for j in range(16):
            a,b=j*pi/8,(j+1)*pi/8
            panel([(X+.063*cos(t),s+.063*sin(t),h) for t,h in [(a,low),(b,low),(b,z['U']+1),(a,z['U']+1)]])
        for k,K,turns in zip(levels,levels[1:],[3,1,1,1]):
            span=tau*turns-2*gate
            rise=z[K]-z[k]
            count=ceil((rise+(.43 if k=='Pipe' else 0))/.18)
            def point(t,R,h=0):
                a=gate+t*span
                return (X-hand*R*sin(a),s-R*cos(a),z[k]+rise*t+h)
            for j in range(count):
                u,v=j/count,(j+1)/count
                def step(t,R,h=0):
                    a,b,_=point(t,R)
                    return a,b,z[k]+rise*v+h
                prism([step(u,.06),step(u,r),step(v,r),step(v,.06)],.052)
                prism([step(u,.07,.007),step(u,r,.007),step(u+.006,r,.007),step(u+.006,.07,.007)],.007,'buff')
                # Terminate the handrail short of the radial approach on each landing.
                if j==0 or j==count-1:continue
                a,b,h=step(u,r-.036)
                block(a,b,h,.026,.026,.948-rise/count,'iron')
                for i in range(3):
                    def rail(t):
                        return [point(t,r+dr,.943+dh) for dr,dh in [(-.056,0),(-.014,0),(-.014,.041),(-.056,.041)]]
                    A,B=[rail((j+t/3)/count) for t in (i,i+1)]
                    for m in range(4):panel([A[m-1],A[m],B[m],B[m-1]])

def stokehold(ctx):
    """Double closure through the transverse bunker and a partial firing platform."""
    from fittings import Parts
    from doors29 import record,leaves
    q,nav,box,batches,deck,face=ctx
    c=q.crew37
    a,b,z,w,H=c['end'],c['end']+c['bunker'],q.levels['Pipe'],c['half'],c['height']
    def piece(x,s,h,u,v,t,m='iron'):
        box('shell',m,x,s,z+h,u,v,t)
    for s,name in [(a,'Bulkhead D'),(b,'No. 6 stokehold')]:
        d=Parts(batches,'PipeGate','bridge',(0,s,z))
        record(d,.96,1.96,name,'public')
        leaves[-1].update(level='Pipe',lift=2.04)
        d.box('iron',0,0,0,.96,.08,1.96,True)
        for sign in [-1,1]:
            piece(sign*(w+.49)/2,s,0,w-.49,.096,2.02,'chalk')
            piece(sign*.534,s,0,.084,.18,4.09)
            for i in range(6):d.box('port',0,sign*.051,.12+i*.337,.914,.025,.048,True)
        piece(0,s-.14,2.02,2*w,.08,2.09,'chalk')
        # Recess the pocket outside the swept volume of the rising plate.
    piece(0,(a+b)/2,-.08,2*w,b-a,.08,'deck')
    piece(0,(a+b)/2,H,2*w,b-a-.30,.07)
    for hand in [-1,1]:
        piece(hand*w,(a+b)/2,0,.06,b-a,H,'chalk')
    # Partial landing behind the bunker. Retain closed ends where the firing
    # floor, adjacent boiler fronts and coal openings remain unresolved.
    piece(0,b+.97,-.08,5,1.94,.08,'deck')
    piece(0,b+1.045,H,5,1.79,.07)
    for hand in [-1,1]:
        piece(hand*1.63,b,0,1.74,.06,H,'chalk')
        piece(hand*2.5,b+.97,0,.08,1.94,H)
    piece(0,b+1.94,0,5,.08,H)
    nav['areas'] += [['Pipe',a-.4,b+.45,-w+.25,w-.25],['Pipe',b+.29,b+1.63,-2.22,2.22]]
    for hand in [-1,1]:
        nav['lowerPaths'].append([[0,a-.38,'Pipe'],[0,b+1,'Pipe'],[hand*1.98,b+1,'Pipe']])

def berths(ctx):
    """Trial iron-frame tiers in the wings. Counts are deliberately partial."""
    q,nav,box,batches,deck,face=ctx
    def rack(k,x,s):
        z=q.levels[k]
        nav['obstacles'].append([k,s-.97,s+.97,x-.37,x+.37])
        def part(u,v,h,w,l,t,m='iron'):
            box('shell',m,x+u,s+v,z+h,w,l,t)
        for hand in [-1,1]:
            for end in [-1,1]:
                part(hand*.339,end*.931,0,.037,.037,1.86)
                part(hand*.339,end*.931,0,.086,.086,.045)
            for h in [.36,1.31]:
                part(hand*.34,0,h,.034,1.91,.094)
                part(0,hand*.932,h,.707,.03,.27)
                part(hand*.34,-.38,h+.236,.026,1.11,.026)
        for h in [.36,1.31]:
            part(0,0,h+.026,.64,1.83,.105,'chalk')
            part(0,-.695,h+.131,.5,.36,.079,'chalk')
            part(0,.662,h+.131,.63,.48,.053,'deck')
            for j in range(7):part(0,-.79+j*.263,h,.66,.044,.031)
        for u in [.35,.72]:part(-.345 if x>0 else .345,u,.14,.028,.03,1.44)
        for j in range(5):part(-.345 if x>0 else .345,.535,.23+j*.255,.026,.38,.032)
    for hand in [-1,1]:
        for k,width in [('E',4.11),('f',3.88),('g',3.39)]:
            for x in [.59,1.52,width-.52]:
                rack(k,hand*x,-20.72)
            # Low locker banks with framed fronts, vents and pulls.
            for j in range(4):
                x=hand*(.39+j*.45)
                z=q.levels[k]
                box('shell','deck',x,-16.58,z,.432,.45,1.54)
                box('shell','port',x,-16.814,z+.05,.371,.024,1.43)
                box('shell','buff',x+hand*.116,-16.85,z+.72,.03,.051,.134)
                for i in range(4):box('shell','iron',x,-16.833,z+1.22+i*.047,.22,.016,.014)
            nav['obstacles'].append([k,-16.88,-16.27,*sorted((hand*.15,hand*1.98))])
        for s in [-14.97,-12.86,-10.53]:rack('E',hand*5.41,s)
