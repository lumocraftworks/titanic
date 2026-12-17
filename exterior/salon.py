"""A Deck public interiors. Local +y faces the room. See docs/sprint20.md."""
from math import sin,cos,pi,hypot
from skin import zone
from fittings import Parts

def furnish(q,batches,deck,routes):
    p=q.publicA
    start,step,alcove,bend,fore=p['forward']
    aft=p['loungeEnd']
    hall,smoke=p['afterHall']
    end,_,cafe,_=q.court
    high=q.levels['R']-q.levels['A']-.10
    def part(name,x,s,dx=1,ds=0,h=0):
        return Parts(batches,'Salon.'+name,zone(s),(x,s,deck(x,s,'A')+h),(dx,ds))
    def block(x,s,w,l):
        routes['obstacles'].append(['A',s-l/2,s+l/2,x-w/2,x+w/2])
    def window(x,s,dx,ds,w,n):
        d=part('Sash',x,s,dx,ds)
        d.box('glass',0,.041,.855,w,.025,1.42,True)
        for h,b in [(.79,.085),(1.91,.046),(2.27,.073)]:
            d.box('deck',0,.077,h,w,.09,b,True)
        for k in range(2*n+1):
            d.box('chalk' if k%2 else 'deck',w*(k/(2*n)-.5),.077,.86,.028 if k%2 else .069,.073,1.42,True)
        d.box('deck',0,.10,.757,w,.20,.048,True)
    # One sash on each bevel, a pair on the flat. The same parts make
    # both faces so the narrow projected end lights stay in register.
    for hand in [-1,1]:
        for (a,l),(b,r) in zip(q.smokeBays,q.smokeBays[1:]):
            if max(l,r)<=q.smokeBase:continue
            dx,ds=l-r,-hand*(b-a)
            w=hypot(dx,ds)
            for shift in ([0] if l!=r else [-.9144,.9144]):
                X,S=hand*(l+r)/2+dx*shift/w,(a+b)/2+ds*shift/w
                for sign in [-1,1]:
                    d=part('PictureWindow',X,S,sign*dx,sign*ds)
                    d.box('glass',0,.032,.87,1.326,.032,1.395,True)
                    for h in [.82,1.91,2.265]:
                        d.box('deck',0,.066,h,1.45,.075,.062,True)
                    for k in [-1,1]:
                        d.box('chalk',k*.681,.058,.81,.077,.086,1.54,True)
                        d.box('deck',k*.218,.063,1.95,.033,.05,.32,True)
                    d.box('deck',0,.081,.771,1.52,.162,.052,True)
                    if sign<0:
                        d.pipe('chalk',[(.68*cos(i*pi/20),.065,2.34+.105*sin(i*pi/20)) for i in range(21)],.029,True)
        for outline,base in [(q.loungeBays,8.65)]+([(q.readingBay,8.65)] if hand<0 else []):
            for (a,l),(b,r) in zip(outline,outline[1:]):
                if max(l,r)<=base:continue
                w=hypot(b-a,r-l)
                n=max(1,round(w/.86))
                window(hand*(l+r)/2,(a+b)/2,l-r,-hand*(b-a),w,n)
        # Use the same local elevation as the outboard sash. Reverse
        # the normal into the room. Interior woodwork remains streamed.
        from joinery import frame
        from glazing219 import lights
        for outer in [8.65]+([6.8,5.05] if hand>0 else [5,7.2]):
            at=hand*(outer-.052)
            stations,w,sill,height,arch=lights(abs(at) if outer==8.65 else round(at,3))
            for s in stations:
                if outer==5 and s>117 or outer==7.2 and s<117:continue
                if abs(s-q.stewards[3])<1.3 and outer in (5,7.2):continue
                d=Parts(batches,'Salon.Sash',zone(s),
                        (hand*(outer-.11),s,deck(outer,s,'A')+sill),(0,-hand))
                frame(d,w,height,arch,3 if arch else 2,interior=True)
        if hand<0:
            stations,w,sill,height,arch=lights(-8.598)
            for s in stations:
                d=Parts(batches,'Salon.Sash',zone(s),(-8.54,s,deck(8.65,s,'A')+sill),(0,1))
                frame(d,w,height,arch,4,interior=True)
    def panels(x,s,dx,ds,w,H=high,light=False):
        d=part('Panelling',x,s,dx,ds)
        m='chalk' if light else 'deck'
        d.box(m,0,.017,0,w,.034,H,True)
        for h,t,b in [(.01,.09,.14),(.82,.07,.055),(H-.29,.08,.105),(H-.18,.14,.07),(H-.115,.21,.115)]:
            d.box(m,0,t/2,h,w,t,b,True)
        n=max(1,round(w/1.24))
        for i in range(n):
            X=w*((i+.5)/n-.5)
            W=w/n-.16
            for a,b in [(.21,.74),(.995,H-.425)]:
                for k in [-1,1]:
                    d.box(m,X+k*W/2,.053,a,.036,.044,b-a,True)
                for h in [a,b]:d.box(m,X,.053,h,W+.036,.044,.036,True)
            if i:
                d.box(m,X-w/n/2,.06,.86,.084,.07,H-1.14,True)
            # Louis XV boiserie. Fit paired scrolls within the upper field.
            # Keep the reading room and the inlaid smoking room distinct.
            if not light and fore<s<aft and W>.54:
                for k in (-1,1):
                    d.pipe(m,[(X+k*u*W,.046,H-.425-z) for u,z in [
                        (.5,.31),(.44,.22),(.31,.19),(.21,.12),(.14,.09),
                        (.08,.115),(.07,.17),(.114,.195),(.153,.157)]],.016,True,6)
                d.rod(m,(X,.026,H-.544),(X,.072,H-.544),.056,True,10)
    # Gallery linings stop short of the service opening and the two halls.
    for x,a,b,hand in [(3.15,start,bend,1),(-3.15,aft,110,-1),(-3.15,120,hall,-1)]:
        panels(x,(a+b)/2,0,hand,b-a,2.73,True)
    for hand in [-1,1]:
        panels(hand*3.15,(p['bookcase']+aft)/2,0,hand,aft-p['bookcase'])
        panels(hand*2.89,(smoke+p['ventEnd'])/2,0,hand,p['ventEnd']-smoke)
        panels(hand*7.84,146.41,0,-hand,1.10)
        panels(hand*6.95,aft-.056,1,0,3.14)
        panels(hand*6.43,smoke+.056,-1,0,2.75)
    panels(-.15,bend+.056,-1,0,6.33,light=True)
    panels(-5.975,alcove+.056,-1,0,5.17,light=True)
    panels(-2.7,fore-.056,1,0,11.56,light=True)
    panels(-2.65,fore+.056,-1,0,11.65)
    panels(6.78,fore+.056,-1,0,3.44)
    panels(0,p['ventEnd'],1,0,5.78)
    panels(5.35,end-.056,1,0,4.81)
    # Elliptical head to the raised alcove and jambs below it.
    d=part('Arch',-6,bend)
    for side in [-1,1]:
        d.box('chalk',1.59*side,0,.108,.164,.29,2.10,True)
        d.box('chalk',1.59*side,0,2.045,.28,.34,.129,True)
    for y in [-.13,.13]:
        d.pipe('chalk',[(1.57*cos(i*pi/28),y,2.125+.69*sin(i*pi/28)) for i in range(29)],.077,True)
        # A narrow return moulding dies into each impost.
        d.pipe('chalk',[(1.49*cos(i*pi/28),y,2.125+.604*sin(i*pi/28)) for i in range(29)],.023,True)
        for k in (-1,1):
            d.box('chalk',k*1.59,y,.108,.24,.079,.243,True)
            for u in (-.05,0,.05):
                d.box('chalk',k*1.59+u,y*1.134,.35,.019,.023,1.698,True)
    # Infill between curved soffit and ceiling above the arch.
    d.sweep('chalk',[[(x,y,h) for y,h in [(-.095,z),(.095,z),(.095,high),(-.095,high)]]
              for i in range(29) for x,z in [(1.57*cos(i*pi/28),2.125+.69*sin(i*pi/28))]],True)
    for x,s,w,hand in [(-2.48,fore-.14,2.03,1),(1.08,fore+.14,2.46,-1),(0,p['hearth'],2.38,1)]:
        d=part('Mantel',x,s,hand)
        block(x,s-hand*.20,w,.43)
        d.box('chalk',0,.09,0,w,.21,1.37,True)
        d.box('iron',0,.21,.065,w*.62,.055,1.015,True)
        d.box('deck',0,.31,.012,w+.12,.64,.074,True)
        for side in [-1,1]:
            for h,t,b in [(.06,.31,.19),(.25,.205,.88),(1.13,.31,.13)]:
                d.box('chalk',side*w*.399,.24,h,t,.26,b,True)
            d.box('deck',side*w*.41,.084,1.43,.084,.11,1.27,True)
        for h,t,b in [(1.22,.36,.13),(1.35,.43,.078),(2.7,.18,.079)]:
            d.box('chalk',0,t/2,h,w+.10,t,b,True)
        # Graduated fillets under the shelf and at the jamb reveals.
        for k in (-1,1):
            for u in (-.064,0,.064):
                d.box('chalk',k*w*.399+u,.375,.26,.024,.023,.86,True)
            for z in (.25,1.097):
                d.box('chalk',k*w*.399,.24,z,.251,.296,.033,True)
        for z,t in [(1.26,.381),(1.315,.413)]:
            d.box('chalk',0,t/2,z,w+.086,t,.026,True)
        for j in range(8):
            u=(j-3.5)*.128
            d.rod('iron',(u,.404,.10),(u,.404,.41),.017,True)
        for h in [.16,.34]:d.box('deck',0,.405,h,1.06,.04,.038,True)
    # Polygonal library front, with each panel normal to its local tangent.
    curve=[(3.15*sin(i*pi/24),p['bookcase']-1.08*cos(i*pi/24)) for i in range(-12,13)]
    for i,((a,u),(b,v)) in enumerate(zip(curve,curve[1:])):
        w=hypot(b-a,v-u)
        d=part('Library',(a+b)/2,(u+v)/2,b-a,v-u)
        routes['obstacles'].append(['A',min(u,v)-.21,p['bookcase'],a-.07,b+.07])
        d.box('deck',0,0,0,w+.01,.09,3.13,True)
        for h in [.08,.76,1.12,1.48,1.84,2.20,2.56,2.92,3.07]:
            d.box('deck',0,.072,h,w+.029,.22,.055,True)
        if i%3==0:d.box('deck',-w/2,.084,0,.07,.22,3.12,True)
        if 2<=i<22:
            for j in range(6):
                for k in range(4):
                    d.box(('deck','iron','port','deck','chalk')[(i*13+j*3+k)%5],w*((k+.5)/4-.5),.082,.815+j*.36,w*.237,.111,.22+.017*((i+j+k)%5),True)
    # A folded leaf at the port cheek and a curved head above the drum.
    d=part('Drum',-cafe,end)
    for h,r in [(2.22,.066),(2.33,.048)]:
        d.pipe('deck',[(p['drumRadius']*cos(i*pi/24),p['drumRadius']*sin(i*pi/24),h) for i in range(49)],r,True)
    for h,b,m in [(0,.44,'deck'),(.44,1.56,'glass'),(2,.2,'deck')]:
        d.box(m,-.73,0,h,.085,.85,b,True)
    d.rod('deck',(-.73,0,0),(-.73,0,2.23),.061,True)
    # Ceiling panels follow the principal axes, in particular the lateral
    # span across the aft end of the ventilating trunk. Relief only.
    for x,s,w,l in [(-5.975,77.9,4.92,4.51),(-2.55,84.25,11.11,6.97),
                    (0,93.23,16.61,9.62),(0,150.14,15.14,8.47)]+[
                    (hand*x,s,w,l) for hand in [-1,1]
                    for x,s,w,l in [(5.91,101.98,4.87,6.91),(5.41,140.96,4.43,8.85)]]:
        d=part('Plaster',x,s)
        for off in [0,.122]:
            for j in [-1,1]:
                d.box('chalk',j*(w/2-off),0,3.266,.064,l-2*off,.101,True)
                d.box('chalk',0,j*(l/2-off),3.266,w-2*off,.064,.101,True)
        for r in [.27,.315,.92]:
            d.pipe('chalk',[(w*.4*r*cos(i*pi/32),l*.4*r*sin(i*pi/32),3.312) for i in range(65)],.041,True)
        for r in [.25,.42]:
            d.rod('chalk',(0,0,3.24+r*.13),(0,0,3.40),r,True,24)
    for s,w in [(84.3,11.61),(91.60,17.1),(96.69,17.1),(147.21,15.74),(153.18,15.74)]:
        d=part('Beam',-2.7 if s<fore else 0,s)
        for z,b,h in [(3.087,.28,.061),(3.148,.21,.15),(3.298,.36,.085)]:
            d.box('chalk',0,0,z,w,b,h,True)
    # Smoking room entrances move with public55.
    for x,s,hand in [(0,p['hearth'],1),(1.08,fore+.14,-1),(-2.48,fore-.14,1)]:
        d=part('Overmantel',x,s,hand)
        d.box('chalk',0,.084,1.49,1.60,.08,1.11,True)
        for k in [-1,1]:
            d.box('buff',k*.818,.138,1.455,.066,.08,1.186,True)
            d.box('buff',0,.138,2.03+k*.563,1.66,.08,.066,True)
        if s<fore:
            d.pipe('deck',[(.41*cos(k*pi/24),.17,2.03+.475*sin(k*pi/24)) for k in range(49)],.032,True)
    # Shallow bar counter and back fittings at the starboard dead end.
    d=part('Bar',4.25,109.77)
    for z in [1.12,1.51,1.90,2.29]:d.box('deck',0,.08,z,1.98,.213,.062,True)
    d.box('deck',0,.44,0,1.98,.29,1.018,True)
    d.box('deck',0,.44,1.018,2.08,.54,.074,True)
    block(4.25,109.33,2.08,.54)
    # The two horns of the settee turn toward the fire. Build the curved
    # rails, back and seat together and follow the curve with short blockers.
    H=p['hearth']
    d=part('HearthReturn',0,H)
    for hand in [-1,1]:
        def pt(i,r,z):
            t=i*pi/24
            return hand*(1.60+r*cos(t)),.25+r*sin(t),z
        for m,l,r,a,b in [('deck',.83,1.49,.16,.38),('deck',1.38,1.53,.38,1.03),('chalk',.86,1.38,.38,.51)]:
            d.sweep(m,[[pt(i,x,y) for x,y in [(l,a),(r,a),(r,b),(l,b)]] for i in range(10)],True)
        for i in range(10):
            x,y,_=pt(i,1.18,0)
            block(x,H-y,.73,.74)
            if i%3==0:
                for r in [.95,1.39]:d.rod('deck',pt(i,r,0),pt(i,r,.19),.05,True)
        for r,z in [(1.47,1.04),(.84,.375)]:
            d.pipe('buff',[pt(i,r,z) for i in range(10)],.035,True)
        for i in range(9):
            d.rod('deck',pt(i+.5,1.38,.53),pt(i+.5,1.38,.98),.022,True)
            d.rod('buff',pt(i+.5,1.33,.75),pt(i+.5,1.39,.75),.023,True)
        for x in [1.30,2.00]:
            d.box('deck',hand*x,.122,0,.154,.14,2.86,True)
            for z in [.09,.92,2.68]:d.box('buff',hand*x,.144,z,.202,.18,.089,True)
        d.pipe('deck',[(hand*(1.65+.29*cos(i*pi/16)),.124,2.03+.35*sin(i*pi/16)) for i in range(17)],.039,True)
        for j in [-1,1]:d.box('deck',hand*(1.65+.29*j),.119,1.07,.078,.084,1.0,True)
    for X,S,W,L in [(-.81,H+.18,2.84,.238),(2.90,156.17,.24,2.91)]:
        d=part('ServiceRack',X,S)
        for z in [1.28,1.65,2.02]:
            d.box('deck',0,0,z,W,L,.042,True)
        for k in [-1,1]:
            if W>L:d.box('deck',k*(W/2-.02),0,.996,.04,L,1.08,True)
            else:d.box('deck',0,k*(L/2-.02),.996,W,.04,1.08,True)
    service_fittings(part,H)
    seating(part,block,p,routes)

def service_fittings(part,hearth):
    # Indicative inventory. Keep the two geometries on their own racks.
    def turn(d,material,x,y,profile):
        d.sweep(material,[[(x+r*cos(i*pi/6),y+r*sin(i*pi/6),z)
                           for i in range(12)] for z,r in profile],True)
    def rack(x,s,length,axis,front):
        d=part('RackHardware',x,s,*axis)
        for z in [1.28,1.65,2.02]:
            d.rod('buff',(-length/2,.113,z+.10),(length/2,.113,z+.10),.009,True)
            for i in range(-2,3):
                u=i*(length-.04)/4
                d.rod('buff',(u,.113,z+.04),(u,.113,z+.109),.012,True)
        for i in range(-2,3):
            u=i*(length-.14)/5
            d.box('deck',u,front,.115,(length-.14)/5-.026,.033,.701,True)
            d.box('deck',u,front,.835,(length-.14)/5-.026,.034,.092,True)
            d.rod('buff',(u,front+.02,.88),(u,front+.055,.88),.017,True)
        return d
    # Local positive y points toward the staff aisle on both counters.
    d=rack(-.81,hearth+.18,2.84,(-1,0),.41)
    for row in range(2):
        z=[1.322,1.692][row]
        for i in range(16):
            if (i+row*3)%7==0:continue
            x=(i-7.5)*.157
            h=.25+.016*((i+row)%4)
            turn(d,'glass',x,0,[(z,.044),(z+.016,.051),(z+h-.101,.051),
               (z+h-.066,.016),(z+h,.016)])
            turn(d,'buff',x,0,[(z+h-.012,.018),(z+h+.005,.018)])
            if i%3:turn(d,'chalk',x,0,[(z+.047,.052),(z+.112,.052)])
    # Footed glasses on a shallow service tray.
    d.box('iron',.31,.225,.992,.73,.302,.016,True)
    for i in range(5):
        x=.06+i*.125
        turn(d,'glass',x,.217,[(1.008,.038),(1.015,.038),(1.023,.009),
             (1.072,.007),(1.102,.04),(1.164,.044)])
    d=rack(2.90,156.17,2.91,(0,-1),.44)
    for i in range(-4,5):
        x=i*.283
        for j in range(2+(i%4)):
            z=1.322+.029*j
            turn(d,'chalk',x,0,[(z,.068),(z+.018,.104),(z+.025,.105)])
        turn(d,'chalk',x,0,[(1.692,.041),(1.785,.058),(1.79,.058)])
        d.pipe('chalk',[(x+.056+.036*sin(k*pi/8),0,1.74+.034*cos(k*pi/8)) for k in range(9)],.008,True,6)

def seating(part,block,p,routes):
    # Figs 80 and 83 give the arrangement, not as-fitted chair centres.
    routes['salon']=[]
    def item(kind,x,s,w,l,angle=0,h=0):
        u,v=cos(angle),sin(angle)
        block(x,s,abs(u)*w+abs(v)*l,abs(v)*w+abs(u)*l)
        routes['salon'].append([kind,x,s,angle])
        return part(kind,x,s,u,v,h)
    def chair(x,s,angle,width=.66,h=0):
        sofa=width>1
        d=item('Settee' if sofa else 'Armchair',x,s,width,.665,angle,h)
        r=width/2-.046
        for i in [-1,1]:
            for j in [-1,1]:
                d.rod('deck',(i*r,j*.27,-.012),(i*(r-.041),j*.215,.39),.034,True,6)
            d.rod('deck',(i*r,.17,.36),(i*r,.206,.642),.033,True)
            d.rod('deck',(i*r,-.14,.645),(i*r,.24,.645),.047,True)
        d.box('deck',0,0,.307,width-.055,.565,.09,True)
        d.box('chalk',0,0,.384,width-.065,.565,.092,True)
        # Rolled arms rising into a bowed back with a continuous crest.
        path=[(r*cos(pi*i/12),-.27*sin(pi*i/12),.65+.295*sin(pi*i/12)) for i in range(13)]
        d.sweep('deck',[[((a+t)*x,(a+t)*y,z) for a,t,z in [(1,-.108,.36),(1,.108,.36),(1.12,.108,b),(1.12,-.108,b)]] for x,y,b in path],True)
        d.pipe('buff',[(1.12*x,1.12*y,b) for x,y,b in path],.024,True,6)
    def table(x,s,angles=(),oval=False,h=0):
        r=.56 if oval else .398
        d=item('Occasional',x,s,2*r,.796,h=h)
        for z,H,R in [(.03,.112,.16),(.112,.647,.071),(.54,.626,.125)]:
            d.rod('deck',(0,0,z),(0,0,H),R,True)
        for i in range(4):
            t=i*pi/2
            d.girder('deck',(0,0,.17),(.31*cos(t),.31*sin(t),0),.06,.061,True)
        d.sweep('deck',[[(a*r*cos(i*pi/12),a*.398*sin(i*pi/12),z) for i in range(24)] for z,a in [(.61,.88),(.656,1),(.691,1)]],True)
        if s>=p['afterHall'][1] and not oval:
            # Card tables. Keep ring brackets within the original top radius.
            d=part('Card240',x,s)
            for radius,z in [(.385,.698),(.137,.014)]:
                d.pipe('deck',[(radius*cos(i*pi/12),radius*sin(i*pi/12),z) for i in range(25)],.014,True,6)
            d.rod('deck',(0,0,0),(0,0,.035),.136,True,12)
            for t in angles:
                a,b=-.319*sin(t),.319*cos(t)
                d.pipe('buff',[(a+.049*cos(i*pi/6),-b+.049*sin(i*pi/6),.723) for i in range(13)],.007,True,6)
                d.rod('buff',(a*1.15,-b*1.15,.685),(a*1.15,-b*1.15,.723),.011,True,6)
        for t in angles:
            chair(x-.84*sin(t),s+.84*cos(t),t,h=h)
    def desk(x,s,t,h=0):
        d=item('WritingDesk',x,s,1.32,.63,t,h)
        for i in (-1,1):
            for j in (-1,1):
                d.rod('deck',(.57*i,.23*j,-.012),(.57*i,.23*j,.703),.038,True)
            d.box('deck',i*.47,0,.553,.352,.59,.17,True)
            d.rod('buff',(i*.47,.29,.626),(i*.47,.34,.626),.028,True)
        d.box('deck',0,0,.7,1.32,.63,.056,True)
        for i in range(7):d.box('deck',(i-3)*.21,-.20,.756,.021,.21,.182,True)
        d.box('deck',0,-.2,.938,1.3,.21,.037,True)
        chair(x+.71*sin(t),s-.71*cos(t),t+pi,h=h)
    four=[0,pi/2,pi,-pi/2]
    diag=[a+pi/4 for a in four]
    rise=p['alcoveStep']
    for sign in [-1,1]:
        desk(-6+sign*1.97,77.39,-sign*pi/2,rise)
    table(-6,76.17,[-pi/2,pi/2],h=rise)
    table(-7,85.58,diag)
    table(.51,85.33,four)
    chair(-5.10,87.52,0,1.71)
    chair(1.28,81.06,pi,1.83)
    chair(-2.02,81.06,pi,1.78)
    desk(-8.05,83.71,pi/2)
    # Paired window groups with transverse settees and the after alcoves.
    for hand in [-1,1]:
        for s in [93.46,100.04]:
            table(hand*6.12,s,[0,pi])
            desk(hand*8.08,s,-hand*pi/2)
            for j in [-1,1]:chair(hand*7.04,s+j*2.24,pi if j<0 else 0,1.81)
        table(hand*6.7,89.64,diag)
        table(hand*6.67,104.42,diag)
        table(hand*2.65,96.78,diag)
        chair(hand*2.30,90.51,pi+hand*.49,1.79)
        chair(hand*1.33,92.54,hand*.55)
        chair(hand*2.38,92.48,-hand*.64)
        # Smoking saloon side groups and after cross space.
        for s in [139.11,143.18,148.47,152.98]:
            if s==152.98 and hand<0:
                table(-6.59,s,[0,pi])
            else:
                table(hand*6.01,s,diag)
        for s in [139.11,143.18,148.47,152.98]:chair(hand*7.45,s,-hand*pi/2,1.72)
        chair(hand*1.08,146.81,pi+hand*.41,1.71)

    table(0,95.67,four)
    table(0,148.54,oval=True)
    # Slender flanged posts on either side of the principal ceiling panels.
    for s,x in [(84.3,-2.38),(91.60,2.93),(96.69,5.15),(147.21,3.23),(153.18,-3.55)]:
        for X in ([x] if s==84.3 else [-abs(x),abs(x)]):
            d=item('Column',X,s,.297,.297)
            for z,r in [(.264,.101),(.31,.089),(2.952,.087),(2.99,.096),(3.026,.119)]:
                d.rod('chalk' if s==84.3 else 'deck',(0,0,z),(0,0,z+.026),r,True,12)
            for z,H,r in [(0,.20,.148),(.20,.264,.119),(.264,3.05,.078),(3.05,3.13,.111),(3.13,3.225,.141),(3.225,3.39,.179)]:
                d.rod('chalk' if s==84.3 else 'deck',(0,0,z),(0,0,H),r,True,12)
