"""April 1912 boat stowage study. See docs/outfit.md."""
from math import sqrt,sin,cos,pi
from fittings import Parts
IN=.0254

def bays(q):
    # Signed displacement from the nearest frame, positive aft (inches).
    for shifts in q.davitOffsets:
        points=[q.frameZero+(frame*36+delta)*IN for frame,delta in shifts]
        yield from zip(points,points[1:])

def shape(t):
    return max(.025,(1-abs(t)**2.22)**.76)

def hull(d,L,B,H,fold):
    # Open section with rising ends. The thin inner return forms the gunwale.
    def station(t):
        half=B/2*shape(t)
        rise=(.06 if fold else .185)*t**4
        pts=[(.035,.11),(.38,.16),(.76,.4),(.95,.7),(1,1)]
        if fold:pts=[(.04,.02),(.79,.06),(1,.7),(1,1)]
        return [(L*t/2,side*a*half,H*(b if fold else (b-.11)/.89)+rise)
                for side in [-1,1] for a,b in (pts[::-1] if side<0 else pts)]
    rows=[station(i/10) for i in range(-10,11)]
    n=len(rows[0])
    d.add('chalk',[v for row in rows for v in row],
          [(i,i+1,i+1+n,i+n) for i in range(20*n) if i%n<n-1]+
          [tuple(range(n)),tuple(range(20*n,21*n))])
    z=rows[10][0][2]
    for side in [-1,1]:
        edge=[row[0 if side<0 else -1] for row in rows]
        d.pipe('deck',edge,.042,False,6)
        # A continuous beading below the gunwale and formed end sockets.
        if not fold:
            lip=Parts(d.batches,'Detail.Gunwale.'+d.name,d.section,d.origin,d.axis[:2])
            lip.pipe('deck',[(x,y*.99,h-.081) for x,y,h in edge],.016,True,7)
            for x,y,h in edge[2:-2:4]:
                lip.rod('buff',(x,y,h-.03),(x,y,h+.018),.048,True,10)
                lip.rod('iron',(x,y,h+.018),(x,y,h+.034),.019,True,8)
        # Beckets along the outer face.
        if not fold:
            for j in range(6):
                line=[]
                for k in range(5):
                    t=(j+k/4)*.29-.87
                    line.append((L*t/2,side*(B/2*shape(t)+.025),z+.185*t**4-.29*sin(k*pi/4)))
                d.pipe('iron',line,.014,True,4)
    if fold:
        d.add('deck',[row[i] for row in rows for i in [0,-1]],
              [(j,j+1,j+3,j+2) for j in range(0,40,2)])
        for i in [-.59,-.19,.19,.59]:
            d.box('iron',i*L/2,0,z+.06*i**4,.08,B*shape(i),.028,True)
    else:
        d.girder('deck',(-L*.45,0,0),(L*.45,0,0),2.5*IN,5*IN)
        for k in [-.62,-.21,.21,.62]:
            d.box('deck',k*L/2,0,z-.205,.216,B*shape(k)*.97,.045)
        for i in (range(-8,9) if L<30*12*IN else []):
            row=rows[i+10]
            d.pipe('deck',[(x,y*.965,h+.028) for x,y,h in row],.017,True,4)
        for i in [-1,1]:
            d.box('deck',i*L*.41,0,z-.16,L*.105,B*.34,.055,True)
    return z

def cradle(batches,sec,deck,key,x,s,z,t,span,level,height):
    # Rigid boats sit on two transverse timbers. Scribe the underside of
    # each to the local sheer and crown. Keep them in the persistent shell.
    d=Parts(batches,'Cradle.'+key,sec,(x,s,z),(0,1))
    rows=[]
    for du in [-.087,.087]:
        ends=[-span,span]
        feet=[(t+du,y,deck(x+y,s+t+du,level)-z-.003) for y in ends]
        assert max(v[2] for v in feet)<height-.04
        rows.append(feet+[(t+du,y,height) for y in ends[::-1]])
    d.sweep('deck',rows)
    for j in [-1,1]:
        y=j*(span-.065)
        d.rod('iron',(t,y,height),(t,y,height+.014),.021,True,8)
    return d

def boats(q,nav,batches,deck):
    nav['boats']=[]
    for side in [-1,1]:
        for index,(a,b) in enumerate(bays(q)):
            number=index*2+(1 if side>0 else 2)
            u=(a+b)/2
            cut=index==0
            sec='bridge' if index<4 else 'after'
            L,B,H=[v*IN for v in ([302,86 if side>0 else 85,36] if cut else [360,109,48])]
            x=side*(14.53 if cut else q.boatX)
            z=deck(side*12,u,'T')+(.98 if cut else .47)
            d=Parts(batches,'Boat.%02d'%number,sec,(x,u,z),(0,1))
            rim=hull(d,L,B,H,False)
            loose_gear(d,L,B,H,cut)
            from outfit18 import cover
            cover(d,L,B,H,shape,cut)
            nav['boats'].append([number,x,u,L,B,H,a,b])
            if not cut:nav['obstacles'].append(['T',u-L/2,u+L/2,x-B/2,x+B/2])
            for sign,s in [(-1,a),(1,b)]:
                # Adjacent arms sit on either side of their shared frame.
                shared=(index%4>0 if sign<0 else index%4<3)
                at=s-sign*.135 if shared else s
                root=side*12.20
                h=deck(root,at,'T')
                p=Parts(batches,'Davit.%02d.%d'%(number,sign),sec,(root,at,h))
                reach=x-root
                if not shared or sign>0:
                    # One bed and crank for the two juxtaposed quadrants.
                    foot=Parts(batches,'Welin.Frame',sec,(root,s,deck(root,s,'T')))
                    width=.515 if shared else .26
                    foot.box('iron',0,0,-.026,1.65,width,.126)
                    foot.box('chalk',0,0,.1,1.48,width-.04,.185)
                    sole=Parts(batches,'Detail.WelinBed',sec,foot.origin)
                    for i in [-1,1]:
                        for j in [-1,1]:
                            a,b=i*.773,j*(width/2-.046)
                            sole.rod('port',(a,b,.093),(a,b,.114),.036,True,8)
                            sole.rod('iron',(a,b,.112),(a,b,.145),.024,True,6)
                        sole.box('port',i*.65,0,.281,.155,width-.065,.038,True)
                        foot.rod('iron',(i*.65,0,.27),(i*.65,0,.62),.073,True)
                    for j in [-1,1]:
                        for x0 in [-.65,.65]:
                            sole.rod('iron',(x0,j*.061,.55),(x0,j*.087,.55),.09,True,12)
                            sole.rod('port',(x0,j*.086,.55),(x0,j*.112,.55),.046,True,6)
                    foot.rod('iron',(-.78*side,0,.55),(-.96*side,0,.55),.087,True)
                    foot.rod('port',(-.96*side,0,.55),(-.96*side,0,.76),.026,True)
                    foot.rod('deck',(-.96*side,0,.76),(-1.12*side,0,.76),.036,True)
                p.rod('iron',(-.72,0,.55),(.72,0,.55),.041,True)
                for i in [-1,1]:
                    p.girder('chalk',(i*.67,0,.24),(0,0,.94),.078,.103)
                p.rod('iron',(0,-.112,.87),(0,.112,.87),.12,n=12)
                # Keepers on the arm-head bearing. The fall lies between them.
                cheek=Parts(batches,'Detail.ArmHead',sec,p.origin)
                for j in [-1,1]:
                    cheek.rod('buff',(reach,j*.127,3),(reach,j*.145,3),.074,True,12)
                    cheek.rod('port',(reach,j*.145,3),(reach,j*.161,3),.043,True,6)
                    cheek.girder('iron',(reach,j*.114,2.93),(reach,j*.114,3.11),.02,.049,True)
                # Retaining heads, washers and through bolts on both cheeks.
                boss=Parts(batches,'Detail.Quadrant.'+p.name,sec,p.origin)
                for j in [-1,1]:
                    boss.rod('port',(0,j*.109,.87),(0,j*.12,.87),.10,True,12)
                    boss.rod('iron',(0,j*.12,.87),(0,j*.133,.87),.064,True,6)
                # Annular sector, spokes and a toothed lower rack.
                def sector(angle,r,y=0):
                    return side*r*sin(angle),y,.87-r*cos(angle)
                angles=[-1.03+i*.114 for i in range(17)]
                p.sweep('iron',[[sector(a,r,y) for r,y in [(.48,-.055),(.56,-.055),(.56,.055),(.48,.055)]]
                                for a in angles],True)
                for a in angles[::4]:
                    boss.rod('port',sector(a,.516,-.066),sector(a,.516,.066),.019,True,6)
                    p.girder('chalk',(0,0,.87),sector(a,.51),.064,.052,True)
                for a in angles:
                    p.girder('iron',sector(a,.55),sector(a,.595),.085,.03,True)
                # Bent twin cheek plates and head block. The cutter arms lean out.
                arm=[(0,.8),(.12*side,1.48),(.31*reach+.25*side,2.31),(.6*reach+.2*side,2.76),(.85*reach,2.99),(reach,3.03)]
                for (X,Z),(Y,W) in zip(arm,arm[1:]):
                    p.girder('chalk',(X,0,Z),(Y,0,W),.17,.205)
                    for j in [-1,1]:
                        boss.girder('chalk',(X,j*.085,Z),(Y,j*.085,W),.023,.138,True)
                    boss.rod('port',(Y,-.107,W),(Y,.107,W),.026,True,6)
                p.rod('iron',(reach,-.13,3),(reach,.13,3),.136,n=10)
                y=at-(u+sign*L*.39)
                bottom=z+rim-h-.14
                for j in [-1,1]:
                    p.rod('iron',(reach+j*.048,0,2.97),(reach+j*.048,y,bottom),.018,n=5)
                p.rod('port',(reach-.10,y,bottom),(reach+.10,y,bottom),.102,True)
                tackle=Parts(batches,'Detail.Tackle.'+p.name,sec,(root,at,h))
                for j in [-1,1]:
                    for Y,H in [(0,3),(y,bottom)]:
                        # Retaining collars at the two block pins.
                        X=reach+j*.104
                        tackle.rod('buff',(X+j*.013,Y,H),(X+j*.026,Y,H),.064,True,10)
                        for k in [-1,1]:
                            tackle.rod('port',(X,Y,H+k*.094),(X+j*.025,Y,H+k*.094),.017,True,6)
                        tackle.box('iron',X,Y,H-.129,.032,.175,.258,True)
                        tackle.rod('port',(X,Y,H),(X+j*.047,Y,H),.041,True,8)
                    tackle.rod('deck',(reach+j*.042,.074,2.97),(reach+j*.042,y+.074,bottom),.013,True,5)
                # Pair of sheaves on each transverse pin with a raised rim.
                for Y,H in [(0,3),(y,bottom)]:
                    for j in (-1,1):
                        X=reach+j*.046
                        tackle.rod('port',(X-.031,Y,H),(X+.031,Y,H),.116,True,14)
                        for k in (-1,1):
                            a=X+k*.032
                            tackle.rod('iron',(a,Y,H),(a+k*.008,Y,H),.124,True,14)
                p.girder('iron',(reach,y,bottom),(reach,y,z-h+.1),.035,.035,True)
                if not cut:
                    t=sign*L*.27
                    bed=cradle(batches,sec,deck,'%02d'%number,x,u,z,t,B*.36,'T',-2.5*IN)
                    # Half-breadths and heights interpolate the two hull sections
                    # bracketing 0.54 of half length. Keep chocks outside the skin.
                    radius=B/2*(.6*shape(.5)+.4*shape(.6))
                    for j in [-1,1]:
                        bed.sweep('deck',[[(t+du,j*y,h) for y,h in
                            [(.17,-2.5*IN),(.38*radius,.05/.89*H+.013),
                             (.76*radius,.29/.89*H+.013),(.95,.41),(.95,-2.5*IN)]]
                            for du in [-.072,.072]])
            if cut:
                for roof,letter in [(False,'C' if side>0 else 'D'),(True,'A' if side>0 else 'B')]:
                    X=side*(5.48 if roof else 11.93)
                    length,beam=329*IN,96*IN
                    level='F' if roof else 'T'
                    clearance,offset,strap=q.foldedBed
                    Z=max(deck(X-side*beam/2,u+k*length/2,level) for k in [-1,1])+clearance
                    for j in [-1,1]:
                        t=j*offset*length
                        top=.43*.02+.06*(2*offset)**4
                        bed=cradle(batches,sec,deck,letter,X,u,Z,t,.92,level,top)
                        for hand in [-1,1]:
                            bed.box('deck',t,hand*.26,top,strap,.417,.009)
                    # Folded canvas perimeter and transverse keepers follow the
                    # sheer of the gunwale. No full-height deployed canvas sides.
                    craft=Parts(batches,'Boat.'+letter,sec,(X,u,Z),(0,1))
                    hull(craft,length,beam,.43,True)
                    for hand in [-1,1]:
                        for h in [.341,.386]:
                            craft.pipe('deck',[(t*length/2,hand*(beam/2*shape(t)+.008),h+.06*t**4)
                                        for t in [k/10 for k in range(-10,11)]],.018,True,6)
                    nav['boats'].append([letter,X,u,length,beam,.43])
                    if not roof:nav['obstacles'].append(['T',u-length/2,u+length/2,X-beam/2,X+beam/2])

def loose_gear(d,L,B,H,cut):
    gear=Parts(d.batches,'Detail.Oars.'+d.name,d.section,d.origin[:],(0,1))
    # Split the inspection set into two stacks. Handles alternate fore and aft.
    count=5 if cut else 7
    for side in [-1,1]:
        for j in range(count):
            x=L*.25*(-1 if j%2 else 1)
            y=side*(.126+j*.143)
            z=H-.126
            gear.rod('deck',(-x,y,z),(.64*x,y,z),.032,True,6)
            gear.rod('deck',(-1.045*x,y,z),(-.89*x,y,z),.024,True,6)
            gear.rod('port',(-.29*x,y,z),(-.18*x,y,z),.037,True,6)
            gear.sweep('deck',[[(x*t,y+w*a,z+h*b) for a,b in [(-1,-1),(-1,1),(1,1),(1,-1)]]
                               for t,w,h in [(.61,.027,.028),(.79,.062,.021),(.98,.064,.013),(1,.05,.011)]],True)
        for k in [-.62,-.21,.21,.62]:
            t=k*L/2
            y=side*B*.49*shape(k)
            gear.rod('iron',(t,y,H-.046),(t,y,H+.068),.026,True,6)
            gear.pipe('iron',[(t-.058,y,H+.14),(t-.044,y,H+.061),(t+.044,y,H+.061),(t+.058,y,H+.14)],.014,True,5)
        # Folded gripes at the cradle stations on the inboard boats.
        if not cut:
            t=side*L*.27
            w=B*.5*shape(.54)
            gear.pipe('port',[(t,-w-.04,-.23),(t,-w-.04,H+.068),(t,w+.04,H+.068),(t,w+.04,-.23)],.023,True,5)
            for j in [-1,1]:
                # Buckle and keeper where the gripe turns over the gunwale.
                Y=j*(w+.04)
                for a in [-1,1]:
                    gear.rod('iron',(t+a*.046,Y,H-.19),(t+a*.046,Y,H-.04),.011,True,5)
                    gear.rod('iron',(t-.046,Y,H-.115+a*.075),(t+.046,Y,H-.115+a*.075),.011,True,5)
                gear.girder('iron',(t,j*(w+.04),-.23),(t,j*.91,-.10),.05,.047,True)

def frame_sets(q,nav,deck,scene,sections,materials):
    """Board of Trade scantlings via Read, 30 ft article p. 2.
    One linked mesh, positioned independently in each 30 ft boat.
    """
    import bpy
    L,B,H=360*IN,109*IN,48*IN
    data={}
    d=Parts(data,'Ribs','bridge',(0,0,0),(0,1))
    pitch=9*IN
    # Leave the end station at each stem. The half-moulding follows the
    # normals of the original sectional polygon, including the turn of bilge.
    for i in range(-19,20):
        t=2*i*pitch/L
        # The rendered shell is made from 21 polygonal sections. The smooth
        # breadth evaluated between stations lies OUTSIDE their chord, most
        # visibly towards the ends. Fit both edges to the narrower station
        # and allow for the sloping skin under the inboard face of the timber.
        outer=abs(t)+.875*IN*2/L
        a=int(outer*10)/10
        f=(outer-a)*10
        half=B/2*((1-f)*shape(a)+f*shape(a+.1))-.021
        rise=.185*((1-f)*a**4+f*(a+.1)**4)+.019
        # At the last half-station the triangular shell cuts inside the
        # interpolated bilge chord. Taper the timber below the gunwale.
        if abs(i)>=17:half-=.039 if abs(i)==19 else .005
        section=[(sign*f*half,H*(h-.11)/.89+rise)
                 for sign in [-1,1] for f,h in
                 [(.035,.11),(.38,.16),(.76,.4),(.95,.7),(1,1)][::sign]]
        rings=[]
        for k,(y,z) in enumerate(section):
            a,b=section[max(0,k-1)]
            c,e=section[min(len(section)-1,k+1)]
            norm=((e-b)**2+(c-a)**2)**.5
            rings.append([(i*pitch+dx*IN,y-(e-b)*v*IN/norm,z+(c-a)*v*IN/norm)
                          for dx,v in [(-.875,0),(.875,0),(.875,.875),(-.875,.875)]])
        d.sweep('deck',rings,True)
        if abs(i)<18:
            d.box('deck',i*pitch,0,rise+.082,1.75*IN,.65*half,3*IN,True)
    d.box('deck',0,0,.093,L*.76,3.5*IN,5*IN,True)
    for sign in (-1,1):
        # Clamps and the rubbing strake follow the sheer of the gunwale.
        for inset,down,width,height in [(3.55,8.7,2,2.25),(-.5,3.75,1.5,1.5)]:
            d.sweep('deck',[[(t*L/2,sign*(B/2*shape(t)+IN*(j*width/2-inset)),
                  H+.185*t**4+IN*(k*height/2-down)) for j,k in [(-1,-1),(1,-1),(1,1),(-1,1)]]
                  for t in [i/10 for i in range(-9,10)]],True)
    vertices,faces=next(iter(data.values()))
    mesh=bpy.data.meshes.new('30 ft boat framing')
    mesh.from_pydata(vertices,[],faces)
    mesh.update()
    mesh.materials.append(materials['deck'])
    for number,x,s,*_ in nav['boats']:
        if not isinstance(number,int) or number<=2:continue
        region='fine-bridge' if number<=8 else 'fine-after'
        ob=bpy.data.objects.new('LifeboatFrames.%02d'%number,mesh)
        ob.location=(x,-s,deck(12,s,'T')+.47)
        scene.collection.objects.link(ob)
        sections[region].append(ob)
