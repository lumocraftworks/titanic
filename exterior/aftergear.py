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
