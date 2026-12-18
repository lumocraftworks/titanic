"""Shelter deck machinery. Local +v points forward. See docs/sprint46.md."""
from math import sin, cos, tau
from fittings import Parts
from detail33 import turn
from joinery import door
from doors29 import leaves
from crew45 import END

PEAK=-26.8
# Study 354. Keep the working side provisional. Both C plans put
# a central projection across the old opening. See third34.build.
GATE=1.35

def drive(d,count):
    # Vertical engine study. Crank, crossheads, paired standards and cylinder covers.
    length=count*.55+.18
    d.box('iron',0,0,0,length,.82,.14)
    d.rod('port',(-length/2,0,.38),(length/2,0,.38),.074)
    for i in range(count):
        x=(i-(count-1)/2)*.55
        for hand in (-1,1):
            d.girder('iron',(x,hand*.31,.14),(x,hand*.19,1.42),.09,.11)
            d.rod('iron',(x+hand*.09,0,.38),(x+hand*.09,.1,.53),.065,True)
        d.rod('port',(x,.1,.53),(x,0,1.02),.045,True)
        d.box('iron',x,0,.98,.26,.28,.13,True)
        d.rod('port',(x,0,1.1),(x,0,1.46),.047)
        turn(d,'iron',x,0,[(1.4,.24),(1.46,.24),(1.48,.21),(2,.21),(2.01,.24),(2.09,.24),(2.12,.16)])
        for j in range(8):
            a=j*tau/8
            d.rod('port',(x+.2*cos(a),.2*sin(a),2.09),(x+.2*cos(a),.2*sin(a),2.13),.018,True,6)
        d.pipe('port',[(x,0,1.76),(x,.32,1.76),(x,.32,1.56)],.047,True)
    d.rod('port',(-length/2,.32,1.56),(length/2,.32,1.56),.061,True)

def spindle(d,r):
    d.rod('iron',(0,0,0),(0,0,2.72),.14)
    turn(d,'port',0,0,[(0,.38),(.12,.38),(.18,.25),(.58,.25),(.64,.33),(.77,.33)])
    turn(d,'iron',0,0,[(.78,r-.09),(.89,r),(.98,r),(.98,.29),(1.06,.29)])
    for j in range(32):
        a=j*tau/32
        d.girder('port',((r-.09)*cos(a),(r-.09)*sin(a),.8),(r*cos(a),r*sin(a),.93),.04,.048,True)
    turn(d,'port',0,0,[(2.35,.18),(2.55,.25),(2.58,.34),(2.65,.34)])

def quadrant(d):
    d.rod('iron',(0,0,0),(0,0,2.4),.32,n=32)
    turn(d,'port',0,0,[(.5,.48),(.6,.48),(1.12,.41),(1.19,.5),(1.28,.5)])
    from steering71 import tiller
    tiller(d)
    def point(i,r):return (r*sin(i*.019),r*cos(i*.019),1.36)
    for i in range(-36,36):
        d.girder('iron',point(i,3.65),point(i+1,3.65),.25,.39)
        d.girder('port',point(i,3.76),point(i,3.89),.04,.29,True)
    for i in (-36,-18,0,18,36):
        d.girder('iron',point(i,.32),point(i,3.57),.2,.31)

def build(q,p,nav,batches,deck,box,width,lower_width):
    from warp79 import warp,receiver_lines
    from cable83 import cable,hawser
    from napier87 import engine
    walks=nav['endWalks']=[]
    gates=nav['endDoors']=[]
    def part(name,x,s,w=0,l=0):
        k='L' if s<0 else 'C'
        if w:nav['obstacles'].append([k,s-l/2,s+l/2,x-w/2,x+w/2])
        return Parts(batches,name,'bow' if s<0 else 'stern',(x,s,deck(x,s,k)))
    def wall(s,l,r,x,label,src,dst):
        k='L' if s<0 else 'C'
        for a,b,h in [(l,x-.45,0),(x+.45,r,0),(x-.45,x+.45,2.1)]:
            box('shell','chalk',(a+b)/2,s,q.levels[k]+h,b-a,.08,2.72-h)
            if not h:nav['obstacles'].append([k,s-.04,s+.04,a,b])
        door(part('EndLeaf',x,s),.86,2.02)
        # Both C swing marks lie on the public-room face of the screen.
        # Use the inner jamb. The exact hinge is an estimate.
        leaves[-1].update(label=label,kind='public',level=k,turn=1)
        gates.append([k,x,s,label,src,dst])
    def floor(k,a,b):
        last=None
        while a<b:
            if k=='C' and a>=220:
                t=min(b,a+.125)
                w=min(width(t)-.63,lower_width(t)-.18)
            else:
                t=min(b,a+.5)
                w=min(width(a),width(t))-.63
                # Leave room for the forward plating flare at the underside
                # of the C slab and the projecting corner of each return.
                if k=='L':w-=.10*min(1,max(0,(-a-21)/5))
            nav['areas'].append([k,a,t,-w+.29,w-.29])
            # An odd count keeps the centreline off longitudinal mesh seams.
            n=2*int(w/3)+1
            from peaks52 import ENDS,panels
            x,_,stations,*_=ENDS[k]
            for u,v,l,r in panels(a,t,-w,w,x,stations[0]):
                for i in range(n):
                    box('shell','deck',l+(i+.5)*(r-l)/n,(u+v)/2,q.levels[k]-.11,(r-l)/n,v-u,.11)
            for hand in (-1,1):
                box('shell','chalk',hand*w,(a+t)/2,q.levels[k],.06,t-a,2.7)
                if last is not None:
                    box('shell','chalk',hand*(w+last)/2,a,q.levels[k],abs(w-last)+.06,.06,2.7)
            last=w
            a=t
        return last
    floor('L',-33,END)
    wall(END,-8.33,8.33,0,'Windlass engines',372,2)
    wall(PEAK,-5.55,5.55,1.28,'Forepeak stores',2,1)
    last_station=227.85
    stern_width=floor('C',q.thirdPublic[1],last_station)
    wall(q.thirdPublic[1]+.04,-10.35,10.35,GATE,'Steering engines',74,75)
    for s,w in [(-33,2.5),(last_station,stern_width)]:
        box('shell','chalk',0,s,q.levels['C'],2*w,.075,2.7)
        nav['obstacles'].append(['L' if s<0 else 'C',s-.04,s+.04,-w,w])
    for hand in (-1,1):
        spindle(part('Windlass',hand*1.4,-21.4,1.44,1.44),.71)
        engine(part('CableEngine',hand*1.94,-23.4,1.32,.86),hand)
        for y,x in p['capstans_y_offset']:
            if -y<END:spindle(part('ForwardWarp',hand*x,-y,1.24,1.24),.61)
        warp(part,deck,nav,hand,2.45,-25.6)
        cable(part,deck,nav,hand)
        rack=part('Stores',hand*2.44,-28.86,.63,2.48)
        for u in (-.27,.27):
            for v in (-1.18,1.18):rack.box('iron',u,v,0,.056,.056,2.16)
        for j in range(4):rack.box('deck',0,0,.19+.57*j,.62,2.46,.062)
        from steering71 import train
        crank=train(part,nav,hand)
        from slide95 import steering_engine
        steering_engine(part('SteeringEngine',hand*2.69,crank,1.86,.88),hand)
        for s,x in [(215.65,6.48),(223.9,4.12)]:
            spindle(part('AfterWarp',hand*x,s,1.18,1.18),.58)
            drive(part('WarpEngine',hand*x,s+1.46,1.32,.86),2)
            warp(part,deck,nav,hand,x,s)
    receiver_lines(part)
    from shelter91 import bitts
    bitts(batches,deck,nav)
    # C Deck centre hawser reel. The fitted width keeps the aisle to the
    # forepeak door open between the drum and starboard warping spindle.
    pos,r,h=q.hawser62
    hawser(part,deck,nav,pos,h)
    drum=part('HawserReel',0,pos,2.04,2*r)
    drum.rod('iron',(-1,0,h),(1,0,h),.078,n=16)
    drum.rod('port',(-.62,0,h),(.62,0,h),r-.077,n=32)
    for i in range(16):
        a=-.581+i*.077
        drum.pipe('iron',[(a+.076*j/32,r*.945*cos(tau*j/32),h+r*.945*sin(tau*j/32))
                          for j in range(33)],.0381,True,7)
    for hand in (-1,1):
        x=hand*.87
        drum.rod('iron',(.63*hand,0,h),(.68*hand,0,h),r,n=32)
        drum.box('iron',x,0,-.04,.22,1.2,.14)
        for j in (-1,1):
            drum.girder('iron',(x,j*.49,.06),(x,0,h),.11,.13)
        drum.rod('port',(x-.115,0,h),(x+.115,0,h),.158,n=12)
        for i in range(8):
            t=tau*i/8
            drum.girder('port',(.69*hand,0,h),(.69*hand,.76*cos(t),h+.76*sin(t)),.036,.06,True)
    part('PeakCover',0,-29.1,1.52,1.84).box('iron',0,0,0,1.52,1.84,.21)
    # Reserve the forward sweep, then narrow the collision area at the stock.
    quadrant(part('SteeringSector',0,222.2))
    from control75 import controls
    controls(part,nav,deck)
    nav['obstacles'].extend([['C',218.29,220.28,-2.55,2.55],
                             ['C',220.28,221.36,-1.87,1.87],
                             ['C',221.36,222.7,-.89,.89]])
    d=part('WarpRack',0,227,3.62,1.14)
    for x in (-1.74,0,1.74):
        for y in (-.5,.5):d.box('iron',x,y,0,.09,.09,1.78)
    for z in (.14,.94):
        d.box('deck',0,0,z,3.6,1.12,.08)
        for x in (-.87,.87):
            for i in range(7):
                d.pipe('buff',[(x+.44*cos(j*tau/24),.44*sin(j*tau/24),z+.13+i*.087) for j in range(25)],.043,True)
    walks.append([[x,s,'L'] for x,s in [(0,-16.38),(0,-24.4),(1.42,-24.4),(1.42,-26.45),(1.28,-26.45),(1.28,-30.8),(0,-30.8)]])
    walks.append([[x,s,'C'] for x,s in [(q.thirdPublic[3],208.1),(.66,208.1),(.66,212.66),(GATE,212.66),(GATE,215.78),(4.8,215.78),(4.8,220)]])
    for h in (-1,1):
        walks.append([[x,s,'C'] for x,s in [(4.8,215.78),(h*5.32,215.78),(h*5.32,226.66),(h*3.1,226.66)]])
