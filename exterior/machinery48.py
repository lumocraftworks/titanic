"""Station fits and clearance allowances in Sprint 48. Rigid tank-top coordinates."""
from math import sin,cos,tau
from fittings import Parts
from doors29 import record,leaves
from skin import zone
from loft import ROWS,Curve
from generator123 import engine
from field132 import field
from furnace92 import front

FT=.3048
D=15.75*FT
# Aft face of each coal passage, then the three machinery divisions.
GATES=[('E',41.3788),('F',58.7524),('G',76.126),('H',93.4996),('J',111.7876),
       ('K',120.0172),('L',141.0484),('M',158.422)]
OFFSETS=[110*FT/12]*5+[8.5*FT,4*FT,11*FT]
END=177.6244

def build(q,nav,batches):
    z=q.levels['ER']
    start=q.crew37['end']+q.crew37['bunker']
    assert z==q.levels['Pipe'] and list(q.plant['limits'])==[s for _,s in GATES[-3:]]
    from bunker51 import pockets,ladders
    from bunker574 import DEPTH,depth,forward
    nav['ladders51']=[]
    nav['boilerBanks']=[]
    nav['plantGates']=[]
    paths=nav['plantWalks']=[]
    def part(name,x,s,h=0):
        return Parts(batches,name,zone(s),(x,s,z+h))
    def block(a,b,l,r):
        nav['obstacles'].append(['ER',a,b,l,r])
    def panel(a,b,l,r,h,H,m='chalk'):
        part('MachineryRoom',(l+r)/2,(a+b)/2).box(m,0,0,h,r-l,b-a,H)
        if h==0:block(a,b,l,r)
    def breadth(s):
        return min(13.46,Curve([(h,f(s)) for h,_,_,f in ROWS])(z-q.keel-.13)-.13)
    def cross(s,x,w,span,tall):
        span=min(span,breadth(s)-.04)
        panel(s-.07,s+.07,-span,x-w/2,0,tall)
        panel(s-.07,s+.07,x+w/2,span,0,tall)
        panel(s-.07,s+.07,x-w/2,x+w/2,2.09,tall-2.09)
    import ash620
    seats=tuple(ash620.centres(GATES))
    def firing_floor(a,b):
        # Follow the forebody on its lower lines. Avoid rectangular slab
        # corners projecting outside the hull near Nos. 5 and 6.
        prev=None
        while a<b:
            end=min(b,a+1.0)
            w=min(breadth(a),breadth(end))
            flat(a,end,w,5.63,min(10.2,w-.36))
            if prev is not None and abs(w-prev)>.001:
                for j in (-1,1):panel(a-.025,a+.025,*sorted((j*(min(prev,w)-.09),j*max(prev,w))),0,5.63)
            prev=w
            a=end
    def flat(a,b,half,H,walk):
        nav['areas'].append(['ER',a,b,-walk,walk])
        ash620.floor(panel,a,b,half,seats)
        # Split each overhead at the ladder openings.
        holes=[(GATES[0][1]-9*FT-DEPTH-1.12),*[u+1.06 for _,u in GATES[:5]]] if H==5.63 else []
        cuts=sorted({a,b}|{s+v for s in holes for v in [-.62,.62] if a<s+v<b})
        if a<O<b:
            from flat570 import pocket
            pocket(panel,O,a,b,half,H)
        for u,v in (() if a<O<b else zip(cuts,cuts[1:])):
            spans=[(-half,half)]
            if any(abs((u+v)/2-s)<.62 for s in holes):
                spans=[(-half,-7.55),(-6.53,6.53),(7.55,half)]
            for l,r in spans:panel(u,v,l,r,H,.1)
        for j in (-1,1):
            panel(a,b,*sorted([j*(half-.09),j*half]),0,H)
    # Sliding inspection leaves use raised lintels to suit standing visitors.
    O=END+54*FT
    for i,((letter,s),x) in enumerate(zip(GATES+[('N',END),('O',O)],OFFSETS+[82.5*FT/12,90.5*FT/12])):
        w=(4 if i<5 else 2.75)*FT
        nav['plantGates'].append([letter,x,s,w])
        if i>=8:
            # Keep both sides closed. Draw the steel in tunnel609
            # once the three shaft axes and their packing are available.
            from tunnel609 import walls
            for l,r in walls(letter,x,w):block(s-.065,s+.065,l,r)
            # At O keep the straps fully clear of the header on the rise.
            gap=.070 if i==9 else .064
            panel(s-gap-.012,s-gap,x-w/2,x+w/2,2.09,.63)
        elif letter=='F':
            # Opposite the firing face in No. 5, retain the through
            # passage, rolling guides and original header at the gate.
            from bunker574 import cheeks
            span=breadth(s)-.04
            for sign in (-1,1):
                def wall(a,e,l,r):
                    panel(s-e,s-a,*sorted([sign*l,sign*r]),0,5.63)
                wall(-.07,.07,sign*x+w/2,6.53)
                cheeks(wall,.07)
                wall(-.07,.07,8.96,span)
            panel(s-.07,s+.07,x-w/2,x+w/2,2.09,3.54)
        else:cross(s,x,w,13.5 if i<6 else 10.5,5.63 if i<6 else 10.52 if i==6 else 5.7)
        d=part('PlantGate',x,s)
        record(d,w-.025,2.04,'Bulkhead '+letter,'public')
        leaves[-1].update(level='ER',lift=2.17)
        d.box('iron',0,0,0,w-.025,.074,2.04,True)
        for side in (-1,1):
            for k in range(7):d.box('port',0,side*.052,.11+k*.30,w-.06,.028,.047,True)
            part('GateGuide',x+side*(w/2+.042),s).box('iron',0,0,0,.082,.13,4.28,True)
    # No. 6 has four shells and a central passage. Five-shell banks have
    # a starboard lane between the centre and first wing boiler.
    firing_floor(start+1.94,GATES[5][1])
    nav['areas'].append(['ER',start+1.18,start+1.94,-2.22,2.22])
    nav['plantSeam']=start+1.4
    cross(start+1.94,0,4.82,13.46,5.63)
    path=[[0,start+1,'Pipe'],[0,start+2.65,'ER']]
    lane=OFFSETS[0]
    for i,(letter,s) in enumerate(GATES[:6]):
        a=GATES[i-1][1] if i else start
        b=s-9*FT if i<5 else s
        if i<5:
            station=start+1.94+int(b-depth(6-i)-start-1.94)
            forward(nav,part,b,lane,breadth(station)-.045,6-i)
            cross(b,lane,1.5,13.46,5.63)
            pockets(q,nav,batches,b,s,lane,.79,5-i)
        length=(20 if i<5 else 11.75)*FT
        # Refit the double-ended boilers between their firing aisles.
        if i<5:b-=depth(6-i)
        mid={0:31.01,1:47.369,2:65.17}.get(i,(a+b)/2)
        centres=[-7.78,-2.78,2.78,7.78] if not i else [-10.82,-lane*2,0,lane*2,10.82]
        if i==1:centres=[-10.36,-5.49,0,5.49,10.36]
        nav['boilerBanks'].append([6-i,a,b,mid,length,centres])
        for x in centres:
            d=part('Boiler',x,mid)
            R=D/2
            h=1.53
            block(mid-length/2-.24,mid+length/2+.24,x-R-.038,x+R+.038)
            d.rod('iron',(0,-length/2,h),(0,length/2,h),R,True,40)
            for u in ([-.49,-1/6,1/6,.49] if i<5 else [-.49,.49]):
                d.rod('port',(0,u*length-.045,h),(0,u*length+.045,h),R+.031,True,40)
            for hand in (-1,1):
                v=hand*length/2
                d.box('port',0,v*.65,3.54,2.84,1.33,1.26,True)
                d.girder('iron',(0,v*.65,4.76),(-x*.43,0,5.43),1.19,1.16,True)
                if i==5 and hand<0:continue
                front(q,batches,x,mid,v,x==centres[len(centres)//2])
        if not i:path.extend([[0,b-1.12,'ER'],[lane,b-1.12,'ER']])
        if i==5:path.extend([[lane,b-1.1,'ER'],[OFFSETS[5],b-1.1,'ER']])
        # Trace a cross-aisle on the firing floor in each room.
        line=b-1.12 if not i else a+1.06
        paths.append([[-7.9,line,'ER'],[lane,line,'ER'],[7.9,line,'ER']])
        if i in (3,4):
            # Join both rear hopper faces at H and J to the protected lane.
            paths.append([[-7.9,b-1.17,'ER'],[lane,b-1.17,'ER'],[7.9,b-1.17,'ER']])
    from stoke76 import supplies
    supplies(q,nav,batches)
    from ranges80 import services
    services(q,nav,batches)
    ladders(q,nav,batches)
    from bunker51 import pool_access
    pool_access(q,nav,batches)
    K,L,M=q.plant['limits']
    path.extend([[OFFSETS[5],121,'ER'],[.45,121,'ER'],[.45,139.6,'ER'],
                 [OFFSETS[6],139.6,'ER'],[OFFSETS[6],142.6,'ER'],[4.08,142.6,'ER'],
                 [4.08,157.5,'ER'],[OFFSETS[7],157.5,'ER'],[OFFSETS[7],159.75,'ER'],
                 [1.25,159.75,'ER'],[1.25,176.9,'ER']])
    paths.append(path)
    # Electrical generating room. The four steam drives and generator
    # count are documented. Beds, relative positions and panel fit are inferred.
    flat(M,END,8.8,5.7,8.35)
    # Clearance between the three shaft lines. Taper below the cargo flats.
    Nlane,Olane=[row[1] for row in nav['plantGates'][-2:]]
    paths.append([[1.25,176.9,'ER'],[Nlane,176.9,'ER'],[Nlane,181,'ER'],
                  [Olane,181,'ER'],[Olane,194.65,'ER'],[1.18,194.65,'ER'],[1.18,197.3,'ER'],[1.18,199.6,'ER']])
    # Study 122. The port aisle stops at the solid faces of N and O.
    # Sample both estimated escape sites, without adding a transfer.
    paths.append([[-4.5,178.3,'ER'],[-3,178.3,'ER'],[-3,184,'ER'],
                  [-1.4,184,'ER'],[-1.4,193.5,'ER']])
    # Study 161. Return along the port side of the centre shaft to
    # inspect the sealed N penetration. No connection through N.
    paths.append([[-3,178.3,'ER'],[-1.4,178.3,'ER'],[-1.4,184,'ER']])
    paths.append([[Olane,184,'ER'],[3,184,'ER']])
    # Paired inspections at the last N–O bearing. The centre stays closed.
    for lane,near in [(-1.4,-.94),(Olane,.94)]:
        paths.append([[lane,193.5,'ER'],[near,193.5,'ER'],
                      [near,190.65,'ER'],[lane,190.65,'ER']])
    block(M,201,-.52,.52)
    for hand in (-1,1):
        block(M,185,*sorted([hand*4.93,hand*6.3]))
        panel(END-.07,END,*sorted([hand*6.82,hand*8.8]),0,2.72)
    from refrigerator520 import upper_panel
    upper_panel(q,panel,END)
    previous=6.82
    # Keep the port and starboard tunnel faces inside the wing bossings.
    # Their forward closures start at 181 and the inboard toes taper
    # to 4.495 m at station 184 and 4.270 m at 187.
    for a,b,r in [(END,180.94,6.82),(180.94,184,4.44),(184,187,4.20),(187,190,3.94),
                  (190,192,3.47),(192,194.75,2.98),(194.75,196,2.78),
                  (196,198,2.11),(198,200.32,1.61)]:
        if r<previous:
            for hand in [-1,1]:
                panel(a-.06,a,*sorted([hand*(r-.09),hand*previous]),0,2.72)
        previous=r
        # Allow for the return rail at the footway entrance.
        flat(a,b,r,2.72,r-(.38 if b==200.32 else .32))
        for side in [-1,1]:
            d=part('TunnelFrame',side*(r-.12),(a+b)/2)
            d.box('iron',0,0,0,.074,.093,2.72,True)
            d.rod('buff',(0,(b-a)/2,1.04),(0,(a-b)/2,1.04),.026,True)
    from approach340 import approach
    approach(nav,batches,z)
    # Longitudinal generating sets clear the wing and centre shafts.
    for hand in (-1,1):
        for s in (167.34,173.71):
            x=hand*3.33
            block(s-2.65,s+2.65,*sorted((hand*1.91,hand*4.75)))
            d=Parts(batches,'Dynamo',zone(s),(x,s,z),(0,hand))
            d.box('iron',0,0,-.05,5.2,2.84,.25,True)
            engine(d)
            field(d)
            for u,r,w in [(-2.06,.84,.19),(-.46,.51,.57)]:
                d.rod('port',((u-w/2)*hand,0,1.36),((u+w/2)*hand,0,1.36),r,True,32)
            for j in range(16):
                u=j*tau/16
                d.rod('buff',(-2.23*hand,.71*cos(u),1.36+.71*sin(u)),
                      (-2.12*hand,.71*cos(u),1.36+.71*sin(u)),.046,True,8)
    from services64 import gallery
    gallery(q,nav,batches)
