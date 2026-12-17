"""Stern deck fittings and ventilators. See docs/foredeck.md."""
from math import tau,cos,sin
from fittings import Parts

def cowl(batches,nav,deck,level,section,x,s,r,h,screen=True):
    d=Parts(batches,'Cowl',section,(x,s,deck(x,s,level)))
    d.rod('chalk',(0,0,-.057),(0,0,.13),r*1.23,n=20)
    d.rod('chalk',(0,0,.11),(0,0,h-r),r,n=20)
    d.rod('port',(0,0,.4),(0,0,.44),r*1.06,True,20)
    rows=[]
    for i in range(9):
        a=tau*i/32
        R=r*(1+.28*i/8)
        rows.append([(R*cos(t),-r*1.29*(1-cos(a))+R*sin(t)*cos(a),
                      h-r+r*1.29*sin(a)+R*sin(t)*sin(a)) for t in [tau*j/20 for j in range(20)]])
    d.sweep('chalk',rows)
    d.pipe('chalk',rows[-1]+[rows[-1][0]],.032,True,6)
    d.rod('port',(0,-1.29*r,h+.29*r),(0,-1.32*r,h+.29*r),1.20*r,n=20)
    if screen:
        for k in range(-5,6):
            X=k*r*.21
            H=((r*1.2)**2-X**2)**.5
            for j in [-1,1]:
                d.rod('chalk',((X-H)*.707,-1.34*r,h+.29*r+j*(X+H)*.707),
                      ((X+H)*.707,-1.34*r,h+.29*r+j*(X-H)*.707),.009,True,4)
    nav['obstacles'].append([level,s-r,s+1.34*r,x-r*1.24,x+r*1.24])

def aftergear(batches,nav,deck):
    def item(name,x,s):
        return Parts(batches,name,'stern',(x,s,deck(x,s,'P')))
    def block(x,s,w,l):
        nav['obstacles'].append(['P',s-l/2,s+l/2,x-w/2,x+w/2])
    def bench(x,s,n):
        d=item('Seats',x,s)
        length=n*2.29
        block(x,s,1.37,length)
        for side in [-1,1]:
            for i in range(5):
                d.box('deck',side*(.142+i*.115),0,.433,.1,length,.048)
            for i in range(4):
                d.box('deck',side*(.107-i*.019),0,.54+i*.102,.032,length,.084,True)
            for k in range(n+1):
                y=(k-n/2)*2.29
                d.box('port',side*.56,y,-.032,.116,.146,.051,True)
                for i in range(5):
                    X=side*(.142+i*.115)
                    Y=y+(.045 if k==0 else -.045)
                    d.rod('buff',(X,Y,.478),(X,Y,.486),.013,True,6)
                d.pipe('iron',[(side*.56,y,-.055),(side*.52,y,.412),(side*.136,y,.412),
                               (side*.025,y,.94)],.038,n=6)
                d.rod('iron',(side*.52,y,.032),(side*.14,y,.412),.029,True,6)
    for side in [-1,1]:
        # Two low skylights forward of the docking bridge.
        x=side*3.02
        d=item('PoopLight',x,216.625)
        for i in range(5):
            X=-.66+i*.33
            for j in [-1,1]:
                d.girder('glass',(X,0,.848),(X,j*.59,.683),.295,.048)
        for i in range(6):
            X=-.825+i*.33
            for j in [-1,1]:
                d.rod('chalk',(X,0,.87),(X,j*.61,.695),.036,n=6)
        d.rod('chalk',(-.85,0,.86),(.85,0,.86),.047)
        for j in [-1,1]:
            X=j*.83
            d.add('chalk',[(X,0,.85),(X,-.62,.67),(X,.62,.67)],[(0,1,2)])
        # Intakes below the bridge face aft, outside the stair.
        X=side*8.19
        d=item('DockIntake',X,218.66)
        d.box('chalk',0,0,-.045,.74,.75,2.38)
        d.box('port',0,-.39,1.08,.59,.04,.88)
        for i in range(11):
            d.box('chalk',0,-.42,1.09+i*.085,.61,.03,.015,True)
        for i in range(8):
            d.box('chalk',-.28+.08*i,-.42,1.08,.013,.03,.88,True)
        block(X,218.66,.74,.84)
        cowl(batches,nav,deck,'P','stern',side*5.12,213.04,.264,1.51)
        cowl(batches,nav,deck,'P','stern',side*3.14,200.32,.303,1.52)
        bench(side*3.49,208.69,2)
    cowl(batches,nav,deck,'P','stern',0,214.43,.414,1.78)
    cowl(batches,nav,deck,'P','stern',.34,208.82,.326,1.44)
    cowl(batches,nav,deck,'W','bow',-6.13,-8.13,.32,1.55,False)
    bench(0,205.68,2)
    bench(0,211.76,1)
    bench(0,221.78,1)
    pole=item('EnsignStaff',0,227.95)
    pole.rod('iron',(0,0,-.08),(0,0,.44),.18)
    pole.rod('deck',(0,0,.38),(0,-2.73,6.28),.083,n=12)
    pole.rod('iron',(0,-2.72,6.26),(0,-2.79,6.4),.116,True)
    block(0,228.29,.38,1.16)

def docking(batches,nav,deck):
    z=deck(0,217.6,'D')
    d=Parts(batches,'Docking','stern',(0,217.6,z))
    fine=Parts(batches,'Detail.DockGear','stern',(0,217.6,z))
    for side in [-1,1]:
        x=side*1.81
        for i in range(8):
            a=tau*i/8
            X,Y=x+.178*cos(a),.59+.178*sin(a)
            fine.rod('iron',(X,Y,.084),(X,Y,.129),.021,True,6)
        for X in [1.6,5.45,8.62]:
            for S in [-.45,-1.64]:
                # Curved knee returns terminate under the docking platform.
                for j in [-1,1]:
                    fine.pipe('iron',[(side*X+j*.48*(1-cos(k*tau/40)),S,
                              -.64+.49*sin(k*tau/40)) for k in range(11)],.032,True,6)
                fine.box('iron',side*X,S,-.214,.74,.127,.074,True)
        d.rod('iron',(x,.59,-.035),(x,.59,.095),.218)
        d.rod('chalk',(x,.59,.095),(x,.59,1.09),.114)
        d.rod('deck',(x-.124,.59,1.173),(x+.124,.59,1.173),.264,n=24)
        for k in [-1,1]:
            X=x+k*.13
            d.rod('chalk',(X,.59,1.173),(X+k*.02,.59,1.173),.213,True,24)
            for i in range(-6,7):
                a=i*tau/16
                def tick(r):return X+k*.022,.59+r*sin(a),1.173+r*cos(a)
                fine.rod('iron',tick(.126),tick(.192),.006,True,5)
            fine.rod('iron',tick(0),(X+k*.022,.674,1.279),.011,True,6)
            fine.rod('buff',(X+k*.02,.59,1.173),(X+k*.055,.59,1.173),.039,True,10)
            d.rod('iron',(X+k*.038,.59,1.173),(X+k*.038,.73,1.53),.019,True)
            d.rod('deck',(X+k*.038,.73,1.53),(X+k*.116,.73,1.53),.033,True)
        nav['obstacles'].append(['D',216.73,217.29,x-.215,x+.215])
        # Bracing under the wings and the forward platform.
        d.rod('iron',(side*10.03,-1.02,-.11),(side*8.62,-1.02,-2.41),.057)
        d.rod('iron',(side*1.92,.72,-.12),(side*1.92,.72,-2.48),.06)
    d.box('iron',0,0,-.03,.46,.41,.85)
    d.rod('deck',(0,.34,.92),(0,-.33,.92),.108,n=16)
    d.pipe('deck',[(.532*cos(i*tau/40),-.24,.92+.532*sin(i*tau/40)) for i in range(41)],.036,n=8)
    for i in range(8):
        a=i*tau/8
        d.rod('deck',(0,-.24,.92),(.68*cos(a),-.24,.92+.68*sin(a)),.024)
        d.rod('deck',(.575*cos(a),-.24,.92+.575*sin(a)),(.702*cos(a),-.24,.92+.702*sin(a)),.042,True)
    # Mechanical steering position. Carry the shaft into a bearing pedestal.
    wheel=Parts(batches,'Detail.DockWheel','stern',d.origin)
    wheel.box('iron',0,0,.81,.32,.29,.115,True)
    wheel.rod('iron',(0,-.149,.92),(0,.149,.92),.153,True,18)
    wheel.rod('buff',(0,-.351,.92),(0,-.327,.92),.093,True,16)
    wheel.rod('iron',(0,-.376,.92),(0,-.35,.92),.049,True,6)
    for j in [-1,1]:
        wheel.box('port',j*.223,0,.006,.113,.48,.054,True)
        for y in [-.183,.183]:
            wheel.rod('iron',(j*.231,y,.058),(j*.231,y,.091),.024,True,6)
    for i in range(8):
        a=i*tau/8
        for r in [.132,.533,.57]:
            wheel.rod('buff',((r-.014)*cos(a),-.24,.92+(r-.014)*sin(a)),
                       ((r+.014)*cos(a),-.24,.92+(r+.014)*sin(a)),.043,True,10)
    # Kelvin compass and compensation spheres.
    d.rod('deck',(0,.815,-.04),(0,.815,.94),.169,n=16)
    d.rod('iron',(0,.815,.94),(0,.815,1.16),.224,n=20)
    d.rod('chalk',(0,.815,1.16),(0,.815,1.18),.191,True,18)
    fine.pipe('buff',[(.201*cos(i*tau/32),.815+.201*sin(i*tau/32),1.181) for i in range(33)],.016,True)
    for i in range(32):
        a=tau*i/32
        fine.rod('iron',(.17*cos(a),.815+.17*sin(a),1.184),
                 (.122*cos(a),.815+.122*sin(a),1.184),.004 if i%4 else .008,True,5)
    d.rod('iron',(-.37,.815,1),(.37,.815,1),.033,True)
    for sign in [-1,1]:
        d.sweep('iron',[[(sign*.355+r*cos(k*tau/12),.815+r*sin(k*tau/12),1+h)
                for k in range(12)] for h,r in [(-.101,.025),(-.071,.077),(0,.104),(.071,.077),(.101,.025)]],True)
    nav['obstacles'].append(['D',216.53,217.97,-.7,.7])
