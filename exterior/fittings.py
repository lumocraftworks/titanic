"""Mechanical assemblies. Coordinates are rigid local metres, independent of deck slope."""
from math import sin, cos, pi, tau, sqrt, radians
from mathutils import Vector as V

class Parts:
    def __init__(self,batches,name,section,origin,direction=(1,0)):
        self.batches,self.name,self.section=batches,name,section
        self.origin=V(origin)
        self.axis=V((*direction,0)).normalized()
        self.left=V((self.axis.y,-self.axis.x,0))
        self.vertices={}
    def add(self,m,points,faces,near=False):
        key=(self.section if near else 'shell',m,self.name)
        v,f=self.batches.setdefault(key,([],[]))
        base=len(v)
        first_face=len(f)
        for x,y,z in points:
            a,b,c=self.origin+self.axis*x+self.left*y+V((0,0,z))
            v.append((a,-b,c))
        f.extend(tuple(base+i for i in poly) for poly in faces)
        if near and self.section in ('after','bridge','amidships'):
            from stream375 import spatial,remember
            if self.name in spatial[self.section]:
                remember(key,self.origin,v,f,base,first_face)
    def sweep(self,m,rows,near=False):
        n=len(rows[0])
        faces=[tuple(reversed(range(n)))]
        for k in range(len(rows)-1):
            for j in range(n):
                a=k*n+j;b=k*n+(j+1)%n
                faces.append((a,b,b+n,a+n))
        faces.append(tuple(range((len(rows)-1)*n,len(rows)*n)))
        self.add(m,[v for row in rows for v in row],faces,near)
    def pipe(self,m,points,r,near=False,n=8):
        pts=list(map(V,points))
        rows=[];u=None
        for i,p in enumerate(pts):
            t=(pts[min(i+1,len(pts)-1)]-pts[max(i-1,0)]).normalized()
            if u is None:u=t.orthogonal()
            u=(u-t*u.dot(t)).normalized()
            v=t.cross(u)
            rows.append([p+r*(cos(j*tau/n)*u+sin(j*tau/n)*v) for j in range(n)])
        self.sweep(m,rows,near)
    def rod(self,m,a,b,r,near=False,n=8):
        self.pipe(m,[a,b],r,near,n)
    def girder(self,m,a,b,w,h,near=False):
        t=(V(b)-V(a)).normalized()
        u=V((0,1,0)) if abs(t.y)<.95 else V((1,0,0))
        v=t.cross(u).normalized();u=v.cross(t)
        self.sweep(m,[[V(p)+i*w*.5*u+j*h*.5*v for i,j in [(-1,-1),(1,-1),(1,1),(-1,1)]] for p in (a,b)],near)
    def box(self,m,x,y,z,l,w,h,near=False):
        self.girder(m,(x-l/2,y,z+h/2),(x+l/2,y,z+h/2),w,h,near)

def crane(d,reach,height,r,small):
    # The local X axis is the slew heading, positive Y the driver's left.
    rod,box,beam=d.rod,d.box,d.girder
    f=.78 if small else 1
    foot=height*.23
    pivot=foot+.32*f
    head=height*.55
    rod('chalk',(0,0,-.10),(0,0,foot),r,n=32)
    for z in [.03,foot-.09]:
        rod('iron',(0,0,z),(0,0,z+.085),r+.045,n=32)
    rod('iron',(0,0,foot),(0,0,pivot-.06),.67*f,n=20)
    # Mast plates, sloping stays, jib web and flanges.
    for side in (-1,1):
        y=side*.29*f
        beam('iron',(-.25*f,y,pivot),(.02,y,head),.10*f,.44*f)
        beam('iron',(.46*f,y,pivot),(.12,y,head),.085*f,.14*f)
        rod('iron',(.1,y,head),(reach-.22,y*.5,height-.19),.029*f)
        for i in range(4):
            a=i/4;b=(i+1)/4
            beam('port',(-.18+.64*(i%2)-.26*a,y,pivot+a*(head-pivot)),
                 (-.18+.64*((i+1)%2)-.26*b,y,pivot+b*(head-pivot)),.054,.06,True)
    box('iron',-.03,0,pivot-.14,.89*f,.72*f,1.06*f)
    start=V((.38*f,0,pivot));end=V((reach,0,height))
    normal=(end-start).normalized().cross(V((0,1,0)))
    beam('port',start,end,.12*f,.31*f)
    for side in (-1,1):
        offset=normal*side*.154*f
        beam('iron',start+offset,end+offset,.30*f,.045*f)
        for j in range(1,23):
            a=start.lerp(end,j/23)+normal*.095*f
            rod('iron',a+V((0,side*.055*f,0)),a+V((0,side*.082*f,0)),.023*f,True,6)
    # Sheaves and hoist. Both rim centres are controlled by the crane spec.
    for x,z,rad in [(start.x,pivot,.20*f),(.1,head,.215*f),(reach,height,.27*f)]:
        rod('iron',(x,-.155*f,z),(x,.155*f,z),rad,n=20)
        rod('port',(x,-.19*f,z),(x,.19*f,z),rad*.75,True,18)
        rod('iron',(x,-.225*f,z),(x,.225*f,z),rad*.29,True,12)
    line=reach+.27*f
    # Follow the pitch circles of the two sheaves between tangent points.
    from math import atan2,asin
    dx,dz=reach-.1,height-head
    theta=atan2(dz,dx)+asin(.055*f/sqrt(dx*dx+dz*dz))
    tangent=pi/2+theta
    def arc(x,z,r,a,b):
        return [(x+r*f*cos(t),0,z+r*f*sin(t)) for t in [a+(b-a)*i/8 for i in range(9)]]
    d.pipe('iron',[(.1-.215*f,0,pivot)]+arc(.1,head,.215,pi,tangent)+
           arc(reach,height,.27,tangent,0)+[(line,0,height-1.18*f)],.021*f)
    bottom=height-1.18*f
    rod('iron',(line,0,bottom),(line,0,bottom+.48*f),.09*f,n=12)
    d.pipe('iron',[(line,0,bottom+.04)]+[(line+f*.14*cos(t*pi/8),0,bottom-.21*f+f*.14*sin(t*pi/8)) for t in range(4,17)],.035*f)
    # Machinery access, hinges and dogs facing away from the jib.
    box('port',-r-.02,0,.14,.08,.86*f,foot-.33,True)
    box('chalk',-r-.07,0,.19,.06,.75*f,foot-.44,True)
    for z in [.32,foot*.51,foot-.38]:
        for y in [-.35*f,.35*f]:rod('iron',(-r-.115,y-.09,z),(-r-.115,y+.09,z),.032,True)
    for i in range(20):
        x,y=(r-.08)*cos(i*pi/10),(r-.08)*sin(i*pi/10)
        rod('port',(x,y,foot),(x,y,foot+.06),.042,True,6)
    # One-sided footplate with railing and controller box.
    top=pivot-.02
    box('iron',-.10*f,.77*f,top-.115,1.35*f,1.08*f,.115)
    posts=[(-.73,.35),(-.73,1.26),(.08,1.26),(.54,1.26),(.54,.38)]
    for x,y in posts:
        rod('iron',(x*f,y*f,top),(x*f,y*f,top+.98*f),.027,True)
    for h in [.51,.98]:d.pipe('iron',[(x*f,y*f,top+h*f) for x,y in posts],.024,True)
    # Read fig. 2 viewed from the operator’s left. Hoist and slew motors
    # and the winding drum remain enclosed in the cylindrical pedestal.
    fine=Parts(d.batches,'Detail.Controls.'+d.name,d.section,d.origin,d.axis[:2])
    # Bolted lower ring and pedestal inspection jambs. Local mounting
    # dimensions are provisional. Keep these off the silhouette mesh.
    for j in range(20):
        a=(j+.5)*tau/20
        x,y=(r+.021)*cos(a),(r+.021)*sin(a)
        fine.rod('port',(x,y,.11),(x,y,.149),.021,True,6)
    for side in [-1,1]:
        for k in range(3):
            y=side*.385*f
            h=.29+k*(foot-.59)/2
            fine.box('iron',-r-.109,y,h,.054,.13,.086,True)
            fine.rod('port',(-r-.169,y,h+.043),(-r-.081,y,h+.043),.017,True,6)
    fine.pipe('iron',[(.34*f,1.12*f,top+.23*f),(.34*f,.986*f,top+.17*f),
                      (.34*f,.91*f,top+.058),(.34*f,.91*f,top-.097)],.018,True,6)
    def P(x,y,z):return x*f,y*f,top+z*f
    def bar(m,a,b,r):fine.rod(m,P(*a),P(*b),r*f,True,6)
    def plate(m,x,y,z,w,l,h):fine.box(m,*P(x,y,z),w*f,l*f,h*f,True)
    for X,Z,R in [(start.x,pivot,.20*f),(.1,head,.215*f),(reach,height,.27*f)]:
        for sign in [-1,1]:
            fine.pipe('port',[(X+R*.91*cos(i*tau/24),sign*.155*f,Z+R*.91*sin(i*tau/24))
                              for i in range(25)],.012*f,True,6)
    # Keepers, axle covers and lock nuts at both ends of the jib.
    for centre,radius in [(start,.20*f),(end,.27*f)]:
        for side in [-1,1]:
            def pin(dx,dy,dz):return centre+V((dx,side*f*dy,dz))
            fine.rod('buff',pin(0,.221,0),pin(0,.242,0),radius*.36,True,10)
            fine.rod('port',pin(0,.242,0),pin(0,.273,0),radius*.247,True,6)
            for k in range(6):
                X=radius*.58*cos(k*pi/3);Z=radius*.58*sin(k*pi/3)
                fine.rod('iron',pin(X,.19,Z),pin(X,.201,Z),.016*f,True,6)
    # Rolled toe board around the operator platform, clear of the entrance.
    for a,b in zip(posts,posts[1:]):
        fine.girder('iron',P(*a,.055),P(*b,.055),.021,.113,True)
    # Direction controller on the outboard pedestal, two adjacent hand levers.
    bar('iron',(.34,1.12,0),(.34,1.12,.91),.054)
    bar('port',(.34,1.12,.90),(.34,1.12,.99),.108)
    bar('iron',(.34,1.12,.99),(.18,1.12,.99),.018)
    bar('deck',(.18,1.12,.99),(.18,1.12,1.081),.029)
    for y in [.933,.739]:
        plate('port',.364,y,.006,.21,.098,.059)
        bar('iron',(.39,y,.056),(.245,y,.986),.019)
        bar('deck',(.245,y,.986),(.23,y,1.103),.029)
    bar('iron',(.357,.568,.03),(.125,.568,.13),.025)
    plate('port',.131,.568,.12,.152,.112,.022)
    for i in range(4):
        plate('iron',.077+i*.035,.568,.142,.009,.104,.009)
    # Inspection cover, switch and linkage on the near face of the casing.
    plate('iron',-.028,.407,.041,.43,.115,.424)
    plate('port',-.028,.469,.066,.39,.025,.368)
    for j in [-1,1]:
        bar('iron',(-.21,.489,.24+j*.17),(.151,.489,.24-j*.17),.013)
        bar('port',(-.31,.398,.85+j*.093),(-.31,.529,.85+j*.093),.022)
    bar('iron',(-.31,.529,.73),(-.31,.529,1.01),.019)
    bar('iron',(-.31,.529,.69),(.012,.529,.69),.019)
    plate('port',-.09,.398,1.055,.25,.126,.32)
    bar('deck',(-.24,.458,1.176),(-.24,.458,1.316),.023)
    for j in range(12):
        for i in [-1,1]:
            bar('port',(.37*i,.355,.1+j*.077),(.37*i,.39,.1+j*.077),.019)
    # Casing panels continue above the lower jib housing.
    box('iron',-.09*f,.298*f,top+.98*f,.61*f,.146*f,.55*f,True)
    for i in [-1,1]:
        beam('iron',(-.6*f,.23*f,top-.59*f),(i*.52*f,1.22*f,top-.106*f),.061*f,.064*f,True)

def install_cranes(q,nav,batches,deck):
    for hold,level,s,x,r,reach,high,angle,section in q.cranes:
        for sign in [-1,1]:
            X=sign*x
            # Bearings measured from aft towards outboard, mirrored across CL.
            direction=(sign*sin(radians(angle)),cos(radians(angle)))
            name='Cargo.%s.%s'%(hold,'P' if sign<0 else 'S')
            parts=Parts(batches,name,section,(X,s,deck(X,s,level)),direction)
            crane(parts,reach*.3048,high*.3048,r,hold==4)
            nav['obstacles'].append([level,s-r,s+r,X-r,X+r])

def covered_stair(q,nav,batches,deck):
    """Aft of no. 3 uptake. Roof inferred from the Olympic refit view."""
    _,_,_,s,l,r,w,_=q.stewards
    d=Parts(batches,'Stewards.Cover','amidships',(0,s,deck(0,s,'T')))
    half=w/2+.055
    # First jamb meets the foot of the arch, open end faces starboard.
    for y in [-half,half]:
        nav['obstacles'].append(['T',s-y-.036,s-y+.036,l,r])
    def arch(t):
        return l+(r-l)*(1-cos(t*pi/2)),.025+2.10*sin(t*pi/2)
    for i in range(18):
        x,h=arch(i/18);X,H=arch((i+1)/18)
        d.girder('chalk',(x,0,h),(X,0,H),2*half+.044,.07)
        for y in [-half,half]:
            d.add('chalk',[(x,y,-.045),(X,y,-.045),(X,y,H),(x,y,h)],[(0,1,2,3)])
            d.rod('iron',(x,y,h+.018),(X,y,H+.018),.026,True)
    for side in [-1,1]:
        d.rod('chalk',(r,side*half,0),(r,side*half,2.12),.045)
    # Recessed ventilation area and raised access panel for hoist machinery.
    y=.65-.022
    for a,b,h in [(-1.62,-.37,1.45),(-.37,.40,1.96),(.4,1.60,2.23)]:
        d.box('port',(a+b)/2,y,h,b-a,.04,2.60-h)
        for i in range(1,7):
            x=a+(b-a)*i/7
            d.rod('iron',(x,y-.03,h),(x,y-.03,2.60),.013,True)
    d.box('deck',2.39,y,.58,.65,.07,1.38)
    for h in [.68,1.31]:d.box('chalk',2.39,y-.045,h,.52,.05,.54,True)
    d.rod('iron',(2.14,y-.09,1.13),(2.14,y-.09,1.42),.023,True)

def services(q,batches,deck):
    """No. 3 aft face. Schematic bores and photographic grouping, trial bends."""
    s=q.funnels[2]
    base=deck(0,s,'T')+3
    d=Parts(batches,'No3.Services','amidships',(0,s,base))
    def aft(x,z,gap=.19):
        # Elliptic cone section in a horizontal plane including 1:6 rake.
        return (x,-(3.785*sqrt(max(0,1-(x/2.896)**2))+.065+z/6+gap),z)
    # Local x to starboard and local y forward. Twin loops each side.
    # Nominal lagged outside diameters in inches, retained as editable inputs.
    for index,(c,bend,h,diameter,gap) in enumerate(q.waterLoops):
        radius=diameter*.0127
        pts=[aft(c-bend,.32,gap)]
        for j in range(17):
            angle=j*pi/16
            pts.append(aft(c-bend*cos(angle),h-bend+bend*sin(angle),gap))
        pts.append(aft(c+bend,.32,gap))
        d.pipe('buff',pts,radius,True,12)
        side=-1 if c<0 else 1
        for i,x in enumerate([c-bend,c+bend]):
            for z in [1.2,4.5,h-1.1]:
                d.rod('iron',aft(x,z-.035,gap),aft(x,z+.035,gap),radius+.022,True,12)
                d.rod('port',aft(x,z,-.035),aft(x,z,gap),.029,True)
            for z in [1.4,h*.68]:
                d.rod('buff',aft(x,z-.058,gap),aft(x,z+.058,gap),radius+.043,True,12)
            # Return to the casing or run aft to the tank room over the covered stair.
            start=pts[0 if not i else -1]
            if i==int(side>0):
                # Turn inside the casing edge before penetrating the roof.
                limit=s-q.stewards[3]+.65+radius+.035
                y=max(start[1],limit)
                d.pipe('buff',[start,(x,start[1],.224),(x,y,.072),(x,y,-.14)],radius,True,12)
                continue
            X=side*(abs(x)+2.87)
            Y=-(124.1+(.75*(index%3))-s)
            z=.29+.18*(index%2)
            d.pipe('chalk',[start,(x,start[1]-.3,z),(X*.85,-8.7,z),
                            (X,-10.4,z),(X,Y+.24,z),(X,Y+.065,z-.06),(X,Y,z-.23),(X,Y,-.24)],radius,True,10)
            # Expansion coupling on the sloping run above the cover (Read, fig. 27).
            # Align both flanges and gland with the actual centreline of this pipe.
            a=V((x,start[1]-.3,z))
            b=V((X*.85,-8.7,z))
            axis=(b-a).normalized()
            center=a+axis*((s-q.expansion[1]-a.y)/axis.y)
            coupler=Parts(batches,'Detail.PipeJoints','amidships',d.origin)
            for t in [-.17,-.09,.09,.17]:
                coupler.rod('iron',center+axis*(t-.016),center+axis*(t+.016),radius+.037,True,12)
            coupler.rod('chalk',center-axis*.14,center+axis*.14,radius+.016,True,12)
            # Studs parallel to the inclined expansion sleeve.
            normal=V((-axis.y,axis.x,0))
            for k in range(6):
                a=tau*k/6
                C=center+(normal*cos(a)+V((0,0,sin(a))))*(radius+.026)
                for t in [-1,1]:
                    coupler.rod('port',C+axis*(t*.064),C+axis*(t*.205),.009,True,6)
            for y in [-10.6,Y+.45]:
                d.rod('iron',(X,y+.036,z),(X,y-.036,z),radius+.03,True,10)
            # Reinforce the lower bolted flanges where each loop rises.
            for j in range(6):
                angle=tau*j/6
                def stud(z):
                    X,Y,Z=aft(x,z,gap)
                    return X+(radius+.023)*cos(angle),Y+(radius+.023)*sin(angle),Z
                d.rod('iron',stud(1.326),stud(1.478),.012,True,6)
    # Roof guard rails, seven posts down each side of the tank room.
    for side in [-1,1]:
        x=side*6.04
        for i in range(7):
            y=s-(119.08+10.84*i/6)
            d.rod('chalk',(x,y,-.135),(x,y,.98),.027,True)
        for h in [.48,.96]:d.rod('iron',(x,s-119.08,h),(x,s-129.92,h),.024,True)
    # A short protective rail on the casing above the vent.
    for j in range(5):
        x=(j-2)*1.54
        d.rod('chalk',(x,s-q.stewards[3]+.72,-.06),(x,s-q.stewards[3]+.72,.97),.026,True)
    for h in [.47,.95]:d.rod('iron',(-3.08,s-q.stewards[3]+.72,h),(3.08,s-q.stewards[3]+.72,h),.022,True)

def cargo_winches(nav,batches,deck):
    """Sunderland Forge three-ton units. Shipbuilder 1911, fig. 130."""
    for number,(level,x,s,part) in enumerate([
        ('W',-1.11,12.87,'well'),('W',1.11,12.87,'well'),
        ('C',0,192.345,'stern'),('P',0,200.55,'stern')],1):
        origin=(x,s,deck(x,s,level))
        w=Parts(batches,f'Winch.{number}',part,origin,(0,-1))
        f=Parts(batches,f'Detail.Brake.{number}',part,origin,(0,-1))
        nav['obstacles'].append([level,s-1.08,s+1.08,x-.76,x+.76])
        w.box('iron',0,0,-.074,2.15,.97,.208)
        w.box('chalk',0,0,.125,2.11,.94,.087)
        w.box('chalk',.59,0,.21,.89,.94,.199)
        w.box('chalk',.59,0,.387,.93,.96,.047,True)
        # Gear case and feet flaring into the bedplate.
        w.rod('chalk',(.574,-.31,.965),(.574,.31,.965),.494,n=32)
        for sign in [-1,1]:
            w.girder('chalk',(.574+sign*.302,0,.414),(.574+sign*.205,0,.939),.56,.082)
            for i in range(12):
                a=tau*i/12
                X,Z=.574+.451*cos(a),.965+.451*sin(a)
                f.rod('iron',(X,.309*sign,Z),(X,.323*sign,Z),.024,True,8)
                f.rod('port',(X,.323*sign,Z),(X,.343*sign,Z),.016,True,6)
            y=.295*sign
            w.rod('chalk',(.574,y,.965),(.574,sign*.349,.965),.419,True,24)
            w.rod('iron',(.574,sign*.346,.965),(.574,sign*.376,.965),.29,True,24)
            # Hollow flared drum with a returned lip. Keep both ends open.
            ring=[(.337,.326),(.44,.299),(.574,.286),(.68,.323),(.691,.302),
                  (.58,.257),(.44,.263),(.337,.287),(.337,.326)]
            rows=[[(.574+r*cos(i*tau/24),sign*v,.965+r*sin(i*tau/24))
                   for i in range(24)] for v,r in ring]
            pts=[p for row in rows for p in row]
            faces=[]
            for i in range(len(rows)-1):
                for j in range(24):
                    a=i*24+j
                    b=i*24+(j+1)%24
                    faces.append((a,a+24,b+24,b)[::sign])
            w.add('chalk',pts,faces,True)
            w.rod('chalk',(.574,.37*sign,.965),(.574,.565*sign,.965),.089,True,16)
            for j in range(4):
                angle=pi/4+j*pi/2
                w.girder('chalk',(.574,.48*sign,.965),
                         (.574+.286*cos(angle),.48*sign,.965+.286*sin(angle)),.055,.031,True)
            f.rod('port',(.574,.564*sign,.965),(.574,.589*sign,.965),.049,True,6)
            for j in range(12):
                a=j*tau/12
                u,h=.574+.46*cos(a),.965+.46*sin(a)
                f.rod('iron',(u,y,h),(u,.329*sign,h),.019,True,6)
            for i in range(7):
                u=-.96+i*.32
                f.rod('port',(u,.451*sign,.104),(u,.451*sign,.151),.022,True,6)
        # Enclosed motor, controller and coupling.
        w.rod('chalk',(-.93,0,.548),(-.292,0,.548),.338,n=24)
        w.box('chalk',-.612,0,.546,.718,.622,.646)
        w.box('iron',-.612,0,1.154,.762,.664,.034,True)
        w.box('chalk',-.612,0,1.187,.766,.669,.129)
        w.rod('iron',(-.32,0,.55),(.38,0,.55),.086,True)
        for u,r in [(-.285,.242),(-.17,.168),(-.09,.224),(.002,.223),(.169,.159)]:
            w.rod('port',(u,0,.55),(u+.064,0,.55),r,True,18)
        # Foot brake, linkage and paired return springs visible beside the case.
        f.rod('iron',(-.692,.408,.3),(.163,.408,.3),.031,True)
        for u in [-.676,.152]:
            f.rod('chalk',(u,.25,.3),(u,.457,.3),.069,True)
        f.girder('chalk',(-.682,.411,.307),(-.932,.464,.432),.047,.057,True)
        f.box('iron',-.948,.44,.415,.197,.248,.036,True)
        f.rod('chalk',(-.183,.396,.3),(-.183,.396,.918),.036,True)
        f.rod('iron',(-.183,.396,.918),(.121,.396,.918),.027,True)
        for h in [.385,.652]:
            f.rod('chalk',(.07,.395,h-.048),(.07,.395,h+.24),.029,True)
            for t in [h,h+.2]:
                f.rod('port',(.07,.395,t-.009),(.07,.395,t+.009),.068,True,12)
            f.pipe('iron',[(.07+.055*cos(j*pi/4),.395+.055*sin(j*pi/4),h+j*.005)
                           for j in range(41)],.009,True,5)
        f.rod('iron',(.07,.395,.3),(.07,.395,.35),.035,True)
        f.girder('chalk',(.07,.395,.885),(.07,0,.74),.044,.054,True)
        f.pipe('iron',[(-.782,-.288,1.02),(-.782,-.394,.978),(-.782,-.414,.42),
                       (-.92,-.42,.235),(-.99,-.42,.18)],.023,True)
