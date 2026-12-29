"""Stationary auxiliaries. Nominal dimensions and uncertainties in study 49."""
from math import sin,cos,tau
from fittings import Parts
from skin import zone
from drive113 import drive

IN=.0254

def build(q,nav,batches):
    K,L,M=q.plant['limits']
    centre=q.plant['turbine']
    inventory=nav['aux49']=[]
    def item(name,x,s,w,length,**dims):
        # Feed handwheels project beyond the nominal bed before the
        # two new pump approaches. Keep the 820 mm bed in the inventory.
        half=.45 if name=='MainFeed' else w/2
        nav['obstacles'].append(['ER',s-length/2,s+length/2,x-half,x+half])
        rise=1.36 if name in ('Circulator','DualAir') or (name=='Bilge' and s>M-1) else 0
        if name=="ControlTank":rise=.36
        inventory.append([name,x,s,w,length,dims,rise])
        return Parts(batches,name,zone(s),(x,s,q.levels['ER']+rise))
    def drum(d,x,y,z,h,r):
        d.rod('iron',(x,y,z),(x,y,z+h),r,True,18)
        for H in [z,z+h-.05]:
            d.rod('port',(x,y,H),(x,y,H+.05),r+.036,True,20)
            for j in range(8):
                a=j*tau/8
                u=x+(r+.011)*cos(a)
                v=y+(r+.011)*sin(a)
                d.rod('buff',(u,v,H+.05),(u,v,H+.078),.014,True,6)
    def direct(name,x,s,bore,stroke,steam):
        d=item(name,x,s,.82,.82,bore=bore,stroke=stroke,steam=steam)
        d.box('port',0,0,0,.8,.8,.13,True)
        if name in ('MainFeed','Hotwell'):
            from feed177 import engine
            inward=-1 if x>0 else 1
            engine(d,inward,inventory[-1][5],hotwell=name=='Hotwell')
            if name=='Hotwell':
                from hotwell185 import connections
                connections(d,-inward)
                return
        else:
            barrel=stroke*IN+.14
            drum(d,0,0,.13,barrel,bore*IN/2+.035)
            drum(d,0,0,barrel+.89,barrel,steam*IN/2+.04)
            for j in [-1,0,1]:
                u=j*.254
                d.rod('buff' if not j else 'iron',(u,0,.13+barrel),(u,0,.89+barrel),.054 if not j else .03,True,12)
            d.pipe('buff',[(0,.12,barrel+1.07),(0,.36,barrel+1.07),(0,.36,.38),(0,.16,.38)],.044,True)
        d.rod('iron',(.12,0,.42),(.34,0,.42),.082,True,12)
        for j in (-1,1):
            d.rod('iron',(.34,0,.42),(.34,0,.42+j*.29),.082,True,12)
        d.rod('port',(.34,0,-.06),(.34,0,.14),.098,True,14)
        d.rod('buff',(.34,0,.64),(.34,0,.74),.109,True,14)

    from wings201 import FEED,HOT,X as pump_x
    for hand in (-1,1):
        for s in FEED:
            direct('MainFeed',hand*pump_x,s,14,28,19)
        for s in HOT:
            direct('Hotwell',hand*pump_x,s,14,24,14)
        from filters160 import filter_set
        # Plate VIII places the two pairs against K by the wing pumps.
        for u in (8.88,9.84):
            filter_set(item('FeedFilter',hand*u,K+1.22,.94,1.90))
        # The square outlines on plate VIII sit beside the hotwell sets.
        # Allow for the trial inspection lane on the inboard face of each pump.
        for s,name in [(128.045,'ControlTank'),(L+.94,'FeedTank')]:
            control=name=='ControlTank'
            radius=.62 if control else 1.32
            d=item(name,hand*(10.36 if control else 7.28),s,2*radius,1.25)
            d.box('iron',0,0,0,2*radius-.04,1.21,1.86,True)
            for j in [-1,0,1]:
                if j:
                    d.box('port',j*(radius-.16),0,0,.055,1.25,1.9,True)
                else:
                    for k in [-1,1]:
                        d.box('port',0,k*.61,0,.055,.03,1.9,True)
                        d.box('port',0,k*.495,1.86,.055,.26,.04,True)
            drum(d,0,0,1.86,.09,.32)
            from tank189 import fit as seat
            seat(q,d,hand,radius,control)
        for sign in (-1,1):
            # Pump and compound drive share a transverse shaft.
            s=centre+sign*5.14
            d=item('Circulator',hand*7.13,s,4.42,2.13,impeller=63,bore=29,stroke=15)
            d.box('iron',0,0,0,4.4,2.07,.16,True)
            x=-hand*1.27
            def axle(u,v,r,mat):
                d.rod(mat,(u,0,1.1),(v,0,1.1),r,True,28)
            drive(d,hand,zone(s),inventory[-1][5])
            from bilge197 import takeoff
            inventory[-1][5]['bilge']=18
            takeoff(d,hand,sign,inventory[-1][5])
            R=63*IN/2+.092
            axle(x-.41,x+.41,R,'buff')
            for j in [-1,1]:
                axle(x+j*.38,x+j*.45,R+.044,'iron')
                for i in range(16):
                    a=i*tau/16
                    y,h=.867*cos(a),1.1+.867*sin(a)
                    d.rod('port',(x+j*.45,y,h),(x+j*.492,y,h),.036,True,6)
            for u,r in [(.58,.22),(1.55,.342)]:
                X=u*hand
                drum(d,X,0,1.92,.67,r)
                for j in [-1,1]:
                    d.girder('iron',(X,j*.55,.16),(X,j*.18,1.92),.1,.12,True)
            pipe=29*IN/2+.026
            # Return below the inspection floor inside the outboard obstacle.
            d.pipe('iron',[(x-hand*.44,0,1.1),(x-hand*.79,0,1.1),
                           (x-hand*.86,0,.78),(x-hand*.86,0,-.12)],pipe,True,20)
            axle(x-hand*.75,x-hand*.83,pipe+.05,'port')
            d.pipe('iron',[(x,0,1.5),(x,0,2.48),(x+hand*.57,0,2.94),
                           (x+hand*1.45,0,2.94),(x+hand*1.45,sign*1.67,2.94)],pipe,True,20)
            for h in [2.04,2.17]:d.rod('port',(x,0,h),(x,0,h+.068),pipe+.067,True,20)
            # Inboard pair of barrels under each condenser shoulder.
            d=item('DualAir',hand*4.9,centre+sign*1.62,1.12,2.32,bore=36,stroke=21)
            d.box('port',0,0,0,1.12,2.31,.15,True)
            for j in [-1,1]:
                y=j*.568
                drum(d,0,y,.15,.91,18*IN+.034)
            from dual168 import drive as beam_drive
            beam_drive(d,hand)
            for j in [-1,1]:
                d.pipe('iron',[(hand*.32,j*.57,.64),(hand*.86,j*.57,.64),
                               (hand*1.86,j*.57,1.52)],.095,True,12)
    # Four paired symbols in the wings of Plate VIII. Use one example
    # of each reported duty per side. The assignment and bores are trials.
    from auxiliary590 import duplex
    for x,s,name,bore,stroke,steam in [
            (-9.22,124.82,'BallastBilge',12,18,14),(-8.62,128.85,'Bilge',10,16,12),
            (9.22,130.21,'BallastBilge',12,18,14),(9.22,134.00,'Bilge',10,16,12)]:
        d=item(name,x,s,.98,1.34,bore=bore,stroke=stroke,steam=steam)
        duplex(d,-1 if x<0 else 1,bore,stroke,steam)
    direct('Bilge',-5.28,157.63,10,16,12)

    # The large boiler rooms each have a pair of See's ash ejectors in
    # the 1911 description. The inquiry distinguishes their driving pumps.
    for number,a,b,mid,length,xs in nav['boilerBanks']:
        if number==1:continue
        c=b
        from bunker574 import ASH
        pipe=.39 if number==4 else -.39
        for hand in (-1,1):
            x,inset=ASH[number][hand>0]
            s=a-inset if number==4 else c+inset
            d=item('AshEjector',hand*x,s,.94,1.02)
            d.box('iron',0,0,0,.84,.84,.12,True)
            drum(d,0,0,.12,.49,.225)
            d.sweep('port',[[(r*cos(j*tau/16),r*sin(j*tau/16),h) for j in range(16)]
                            for h,r in [(.55,.17),(.93,.42),(1.02,.42),(1.02,.37),(.57,.125)]],True)
            d.pipe('iron',[(0,0,.34),(0,pipe,.34),(0,pipe,2.63),
                           (0,pipe,3.28),(hand*1.15,pipe,4.32)],.102,True,12)
            for z in [1.27,2.5]:
                d.rod('buff',(0,pipe,z),(0,pipe,z+.067),.15,True,16)
        if number in [2,4,6]:
            direct('BallastBilge',-3.66,c-.47,12,18,14)
