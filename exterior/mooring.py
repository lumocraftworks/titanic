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
                    cap=Parts(batches,'Detail.MooringPlate',d.section,d.origin,d.axis[:2])
                    # Fillets between the foot casting and bed. The roller
                    # spindle stays fixed while its sleeve turns above.
                    shoe=Parts(batches,'Detail.Fairlead79',d.section,d.origin,d.axis[:2])
                    if not bitt:
                        shoe.rod('iron',(t,0,.807),(t,0,.827),.165,True,16)
                        shoe.rod('port',(t,0,.829),(t,0,.844),.136,True,16)
                        shoe.rod('buff',(t-.134,0,.871),(t+.134,0,.871),.009,True,8)
                    else:
                        for h in (-1,1):
                            shoe.girder('iron',(t+h*.31,0,.26),(t+h*.392,0,.174),.07,.045,True)
                    if bitt:
                        cap.rod('port',(t,0,.977),(t,0,.994),.212,True,16)
                        for k in range(6):
                            X=t+.154*cos(k*tau/6);Y=.154*sin(k*tau/6)
                            cap.rod('iron',(X,Y,.993),(X,Y,1.007),.016,True,6)
                    if not bitt:
                        cap.rod('buff',(t,0,.919),(t,0,.947),.039,True,6)
                        d.rod('port',(t,0,.87),(t,0,.92),.079,True,8)
                    for side in [-1,1]:
                        for k in [-1,1]:
                            X,Y=t+side*r,k*(w-.068)
                            d.rod('port',(X,Y,.16),(X,Y,.183),.054,True,8)
                            d.rod('iron',(X,Y,.16),(X,Y,.215),.036,True,6)
                            d.rod('port',(X,Y,.214),(X,Y,.235),.019,True,6)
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
            # Flanged triangular knees on the dry side. Preserve the two
            # outboard passages while the end returns remain uncertain.
            web=Parts(batches,'Detail.BreakKnee','bow',(0,0,0))
            web.sweep('chalk',[[point(T,h,dy) for h,dy in
                [(0,-.071),(0,-.455),(.094,-.455),(height-.062,-.111),(height-.062,-.071)]]
                for T in (t-.0011,t+.0011)],True)
            wall.girder('chalk',point(t,.076,-.446),point(t,height-.053,-.103),.067,.021,True)
            web.girder('iron',point(t,.018,-.472),point(t,.018,-.052),.136,.031,True)
            for delta in [-.004,.004]:
                for dy in [-.39,-.156]:
                    web.rod('port',point(t+delta,.028,dy),point(t+delta,.054,dy),.018,True,6)
            if i<8:
                wall.girder('chalk',point(t,.031,.074),point(t+.125,.031,.074),.076,.055,True)
            if 0<i<8 and i%2==0:
                web.sweep('chalk',[[point(T,h,.068) for T in (t-.006,t+.006)] +
                    [point(T,h,.08) for T in (t+.006,t-.006)] for h in (.06,height-.03)],True)
                for j in range(6):
                    h=.104+j*.14
                    web.rod('chalk',point(t,h,.079),point(t,h,.102),.016,True,6)
            x,y,_=point(t,0,-.26)
            block(x,y,.056,.19)
