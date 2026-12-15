"""Foredeck registration relative to capstans and No. 1 hatch."""
from math import sin,cos,tau,atan,hypot,ceil
from fittings import Parts

def mooring(batches,nav,deck,width,q):
    def block(x,y,w,l,level="W"):
        nav['obstacles'].append([level,-y-l,-y+l,x-w,x+w])
    for sign in [-1,1]:
        for kind,rows,level in [('Bitts',q.foreBitts,'W'),('Rollers',q.foreLeads,'W'),
                                ('Bitts',q.afterBitts,'P'),('Rollers',q.afterLeads,'P')]:
            for y,offset,n in rows:
                slope=(width(-y-.3)-width(-y+.3))/.6 if offset else 0
                a=atan(slope)
                x=sign*(width(-y)-offset if offset else 3.32)
                d=Parts(batches,kind,'bow' if level=='W' else 'stern',(x,-y,deck(x,-y,'B')),(sign*sin(a),-cos(a)))
                bitt=kind=='Bitts'
                pitch=1.38 if bitt else 1.01
                length=(n-1)*pitch+(.86 if bitt else .77)
                r=.295 if bitt else .268
                w=.41 if bitt else .335
                d.box('iron',0,0,-.087,length,w*2,.201)
                d.box('port',0,0,.114,length-.06,w*2-.05,.055,True)
                block(x,y,abs(sin(a))*length/2+w,cos(a)*length/2+w*abs(sin(a)),level)
                for i in range(n):
                    t=pitch*(i-(n-1)/2)
                    profile=[(.11,r*1.2),(.23,r*1.2),(.28,r),(.84,r),(.87,r*1.16),(.96,r*1.16),(.98,r)]
                    if not bitt:
                        profile=[(.11,.30),(.22,.30),(.24,r),(.71,r),(.74,.30),(.8,.3),(.81,.12),(.88,.12)]
                    d.sweep('iron', [[(t+R*cos(j*tau/16),R*sin(j*tau/16),z)
                                        for j in range(16)] for z,R in profile])
                    if not bitt:
                        d.rod('port',(t,0,.87),(t,0,.92),.079,True,8)
                    for side in [-1,1]:
                        for k in [-1,1]:
                            X,Y=t+side*r,k*(w-.068)
                            d.rod('iron',(X,Y,.16),(X,Y,.215),.036,True,6)
        # Aft-swept breakwater. Follow deck camber and reserve the outer passage.
        wall=Parts(batches,'Breakwater','bow',(0,0,0))
        x0,y0,x1,y1,height=q.breakwater
        def point(t,h,dy=0):
            x=sign*(x0+t*(x1-x0))
            y=y0+t*(y1-y0)+dy
            return x,y,deck(x,-y,'B')+h
        N=ceil(hypot(x1-x0,y1-y0)/.26)
        for i in range(N):
            a,b=i/N,(i+1)/N
            x,y,_=point((a+b)/2,0)
            block(x,y,.134,.14)
            wall.sweep('chalk',[[point(t,h,v) for h,v in [(-.025,-.065),(-.025,.065),(height,.01),(height,-.075)]] for t in (a,b)])
        wall.pipe('iron',[point(i/10,height) for i in range(11)],.042)
        for i in range(9):
            t=i/8
            wall.girder('chalk',point(t,.01,-.44),point(t,height-.08,-.06),.079,.084,True)
            x,y,_=point(t,0,-.26)
            block(x,y,.056,.19)
