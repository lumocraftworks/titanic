"""Aft A Deck exterior openings and adjacent verandah circulation."""
from math import pi,cos,sin
from fittings import Parts
from joinery import frame,door

def courts(q,routes,solid,box):
    start,end,x,w=q.court
    z=q.levels['A']
    solid('A',start,end,-3.15,3.15,2.86)
    for side in [-1,1]:
        def wall(a,b,l,r,h=2.86):
            solid('A',a,b,*sorted([side*l,side*r]),h)
        wall(start,start+.11,3.15,9.75)
        # The four side lights are open through the wall. Width tapers
        # under the arch. Keep a continuous sill and header.
        wall(start,end,9.63,9.75,.66)
        box('shell','chalk',side*9.69,(start+end)/2,z+2.34,.12,end-start,.52)
        a=start
        for u in q.courtLights:
            wall(a,u-.52,9.63,9.75)
            a=u+.52
            for j in [-1,1]:
                for i in range(10):
                    t=i*pi/20
                    h=.52*(1-cos(t))
                    length=.52*(sin(t+pi/20)-sin(t))
                    box('after','chalk',side*9.69,u+j*(.52*sin(t)+length/2),
                        z+2.34-h,.12,length,h+.01)
        wall(a,end,9.63,9.75)
        for l,r in [(3.15,x-w/2),(x+w/2,9.63)]:
            wall(end-.12,end,l,r)
        box('shell','chalk',side*x,end-.06,z+2.17,w,.12,.69)
        # Leading edge of the canopy and independent supports in the photograph.
        for X in [4.33,8.04]:
            routes['obstacles'].append(['A',end+1.45,end+1.54,side*X-.055,side*X+.055])
        for s in [152.53,155.83]:
            for X in [4.35,8.17]:
                routes['obstacles'].append(['A',s-1.063,s+1.063,side*X-.435,side*X+.435])

def furnishings(q,batches,deck):
    start,end,x,w=q.court
    for side in [-1,1]:
        def part(name,X,s,axis=(-1,0),h=0):
            return Parts(batches,name,'after',(side*X,s,deck(X,s,'A')+h),axis)
        d=part('CourtEntry',x,end)
        d.box('deck',0,0,0,w,.224,.03,True)
        d.box('chalk',0,0,2.149,w+.16,.19,.102,True)
        for j in [-1,1]:
            edge=j*w/2
            d.box('deck',edge,0,.013,.076,.154,2.16,True)
            d.box('chalk',edge+j*.386,.03,.04,.743,.063,2.064,True)
            frame(part('CourtArch',x+j*1.19,end+.083,h=.841),.61,1.23,True,2)
            for y in [.085,.121]:
                d.rod('iron',(edge+j*.086,y,.88),(edge+j*.086,y,1.22),.018,True,6)
        for j in [-1,1]:
            d.box('chalk',j*.37,.018,2.298,.696,.074,.444,True)
            d.box('glass',j*.37,.063,2.32,.618,.023,.37,True)
        # Forward smoking-room connection on port kept closed.
        if side<0:door(part('SmokingReturn',x,start+.116),.91,2.09,True)
        d=part('CourtCeiling',6.45,end)
        for i in range(5):
            d.box('chalk',0,-.4-i*1.42,2.61,6.49,.06,.118,True)
        for X in [4.33,8.04]:
            col=part('CanopyPost',X,end+1.495)
            for a,b,r in [(-.02,.11,.091),(.11,2.61,.054),(2.61,2.76,.088)]:
                col.rod('chalk',(0,0,a),(0,0,b),r,True,10)
        for s in [152.53,155.83]:
            for X in [4.35,8.17]:
                table=part('CourtTable',X,s)
                table.rod('deck',(0,0,.707),(0,0,.752),.407,True,24)
                table.rod('deck',(0,0,.17),(0,0,.21),.241,True,16)
                for j in [-1,1]:
                    for k in [-1,1]:
                        table.rod('deck',(j*.224,k*.224,-.013),(j*.133,k*.133,.72),.025,True,6)
                    chair=part('Detail.Cane',X,s+j*.762,(j,0))
                    chair.rod('deck',(0,0,.398),(0,0,.446),.248,True,16)
                    for k in [-1,1]:
                        for l in [-1,1]:
                            chair.rod('deck',(k*.185,l*.186,-.016),(k*.149,l*.152,.413),.022,True,6)
                    def arc(i,t):
                        a=i*pi/16
                        return (.24+.04*t)*cos(a),-(.22+.08*t)*sin(a),.431+t*(.181+.301*sin(a))
                    for t in [.14,.82,1]:
                        chair.pipe('deck',[arc(i,t) for i in range(17)],.017,True,6)
                    for i in range(17):chair.rod('deck',arc(i,0),arc(i,1),.009,True,5)
