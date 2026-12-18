"""D Deck fitted details. Period comparisons and assumptions in docs/sprint25.md."""
from math import pi, sin, cos
from fittings import Parts
from skin import zone

def piano(d,L):
    # Keyboard faces forward. Curved tail toward the dining saloon.
    rim=[(-.735,.30),(-.735,.5-L)]
    rim.extend((-.43+.305*cos(i*pi/12),.805-L+.305*sin(i*pi/12)) for i in range(13,19))
    rim.extend([(-.25,.5-L),(-.08,.555-L),(.08,.68-L),(.19,.94-L),
                (.24,1.12-L),(.35,1.27-L),(.55,1.37-L),(.735,1.48-L),(.735,.30)])
    # Start arc on the straight bass edge.
    rim[1]=(-.735,.805-L)
    for z,h,k in [(.71,.24,1),(.95,.042,1.017)]:
        d.sweep('deck',[[(x*k,y*k,t) for x,y in rim] for t in (z,z+h)],True)
    d.box('deck',0,.39,.66,1.47,.22,.055,True)
    for hand in (-1,1):d.box('deck',hand*.68,.39,.71,.11,.22,.098,True)
    for i in range(52):
        x=(i-25.5)*.0235
        d.box('chalk',x,.4,.715,.022,.16,.023,True)
        if i%7 not in (1,4) and i<51:d.box('iron',x+.01175,.359,.738,.013,.095,.014,True)
    for x,y in [(-.63,.21),(.63,.21),(-.39,.74-L)]:
        for z,h,r in [(0,.045,.05),(.045,.15,.043),(.195,.41,.052),(.605,.11,.081)]:
            d.rod('buff' if z==0 else 'deck',(x,y,z),(x,y,z+h),r,True)
        for sign in (-1,1):
            d.pipe('deck',[(x+sign*.045*cos(i*pi/6),y+sign*.045*sin(i*pi/6),.19+i*.0175) for i in range(25)],.018,True,5)
    for x in [-.08,.08]:
        d.box('deck',x,.23,.114,.036,.04,.6,True)
        d.box('buff',x*.6,.325,.085,.04,.18,.024,True)
    d.box('deck',0,.23,.088,.24,.072,.08,True)
    d.box('deck',0,.174,.99,.77,.045,.31,True)
    d.box('deck',0,.22,.997,.82,.12,.026,True)
    for z,r,h in [(0,.18,.05),(.05,.048,.38),(.43,.21,.08)]:
        d.rod('deck',(0,.86,z),(0,.86,z+h),r,True,16)

def fit(q,nav,batches,deck):
    from saloon258 import joinery
    def part(name,x,s,axis=(1,0),level='d'):
        return Parts(batches,name,zone(s),(x,s,deck(x,s,level)),axis)
    def block(x,s,w,l):
        nav['obstacles'].append(['d',s-l/2,s+l/2,x-w/2,x+w/2])
    x,s,L=q.passenger['grandPiano']
    piano(part('Steinway',x,s),L)
    block(x,s-.5+L/2,1.5,L+.05)
    block(x,s-.86,.42,.42)
    a,b,r=q.passenger['uptake']
    for hand in (-1,1):
        axis=(0,hand)
        for s in [67.1,70.55]:
            x=hand*(r+.48)
            d=part('Settee',x,s,axis)
            block(x,s,.87,2.1)
            d.box('deck',0,0,.15,2.04,.75,.19,True)
            d.box('deck',0,-.31,.34,2.02,.15,.58,True)
            for i in [-1,0,1]:d.box('deck',i*.585,.064,.34,.573,.625,.134,True)
            for j in [-1,1]:
                for y in [-.27,.27]:d.rod('deck',(j*.918,y,0),(j*.9,y,.19),.043,True)
                d.box('deck',j*.944,0,.34,.15,.75,.32,True)
                d.rod('deck',(j*.944,-.34,.66),(j*.944,.36,.66),.106,True,12)
            d.rod('deck',(-1,-.31,.92),(1,-.31,.92),.094,True,12)
        for s in [76.7,101.9]:
            x=hand*(r+.31)
            d=part('Sideboard',x,s,axis)
            joinery(batches,hand,x,s,deck(x,s,'d'))
            block(x,s,.6,1.96)
            d.box('deck',0,0,.09,1.84,.52,.78,True)
            for z in [.035,.86]:d.box('deck',0,0,z,1.94,.58,.075,True)
            for i in [-1,0,1]:
                d.box('deck',i*.6,.263,.14,.561,.036,.48,True)
                d.box('deck',i*.6,.263,.65,.561,.036,.174,True)
                d.rod('buff',(i*.6,.278,.745),(i*.6,.32,.745),.026,True)
            d.box('chalk',0,-.19,1.80,1.62,.091,.064,True)
            d.pipe('chalk',[(.79*cos(t*pi/24),-.19,1.84+.79*sin(t*pi/24)) for t in range(25)],.046,True)
            for i in range(1,16):
                t=i*pi/16
                d.rod('chalk',(0,-.198,1.84),(.75*cos(t),-.198,1.84+.75*sin(t)),.017,True)
            for j in [-1,1]:d.box('chalk',j*.79,-.19,.91,.09,.1,.94,True)
        for s in [51.5,55.1]:
            from doors29 import record
            d=part('GangwayDogs',hand*13.21,s,(0,-hand))
            record(d,1.42,2.17,'D entrance shell door')
            d.box('deck',0,-.068,0,1.42,.073,2.17,True)
            for y in [-.67,0,.67]:d.box('buff',y,-.02,0,.043,.042,2.17,True)
            jamb=part('GangwayFrame',hand*13.21,s,(0,-hand))
            for j in [-1,1]:
                jamb.box('deck',j*.75,0,0,.103,.145,2.23,True)
                for z in [.24,1.09,1.94]:
                    d.rod('buff',(j*.675,.06,z-.071),(j*.675,.06,z+.071),.029,True)
                    d.box('iron',j*.56,.04,z-.028,.22,.035,.056,True)
                d.rod('buff',(j*.11,.07,.92),(j*.11,.07,1.17),.017,True)
                for z in [.92,1.17]:d.rod('buff',(j*.11,-.01,z),(j*.11,.08,z),.02,True)
            for z in [0,2.17]:jamb.box('deck',0,0,z,1.6,.164,.067,True)
        for s in [63.4,68.65,75.7,81.2,86.7,92.2,97.7,103.2]:
            for x in ([6.04,10.71] if s<73 else [6.04]):
                d=part('Flutes',hand*x,s)
                for j in [-1,1]:
                    for k in [-.09,-.03,.03,.09]:
                        for u,v in [(j*.13,k),(k,j*.13)]:d.rod('chalk',(u,v,.306),(u,v,2.63),.017,True,6)
                    d.box('chalk',j*1.07,0,2.81,1.86,.105,.068,True)
    # Keep folded leaves at the entrance and reception only. X352 and
    # X355 already have working glazed pairs generated by public55.
    for level,s,x,w,name,axis in nav['passenger']:
        if level!='d' or name=='Dining saloon':continue
        for j in [-1,1]:
            X,S=(x+j*(w/2-.045),s+w/4) if axis=='s' else (x+w/4,s+j*(w/2-.045))
            d=part('FoldedLeaf',X,S,(0,1) if axis=='s' else (1,0))
            block(X,S,*( (.106,w/2) if axis=='s' else (w/2,.106) ))
            d.box('deck',0,0,.025,w/2,.061,2.09,True)
            for face in [-1,1]:
                for z,h in [(.135,.62),(.91,1.08)]:
                    d.box('deck',0,face*.033,z,w/2-.2,.026,h,True)
                d.rod('buff',(w/4-.09,0,.96),(w/4-.09,face*.092,.96),.031,True)
            for z in [.23,1,1.9]:d.rod('buff',(-w/4,0,z),(-w/4,0,z+.105),.022,True)
    for level in ['e','d','C','B','A']:
        for j in (-1,0,1):
            d=part('LiftArch',j*1.84,q.liftFront,level=level)
            d.pipe('deck',[(.71*cos(i*pi/24),.092,1.64+.63*sin(i*pi/24)) for i in range(25)],.043,True)
            d.pipe('buff',([(-.83,.09,2.324),(0,.09,2.537),(.83,.09,2.324)] if j else
                     [(i*.1,.09,2.534-.32*(i*.1)**2) for i in range(-8,9)]),.032,True)
            for side in (-1,1):
                for i in range(3):
                    x=side*(.738+i*.027)
                    d.rod('buff',(x,.102,.16),(x,.102,2.17),.009,True,5)
