"""B Deck boarding lobbies and private promenades. See study 12."""
from fittings import Parts
from joinery import door,frame
from skin import zone

def suites(q,routes,area,solid,box):
    a,b,c,inner,lobby,opening=q.privateB
    solid('B',25.9,48,-13.45,13.45,2.62)
    for side in [-1,1]:
        solid('B',48,a,*sorted([side*lobby,side*13.45]),2.62)
        solid('B',129,136.2,*sorted([side*7.35,side*13.45]),2.62)
    solid('B',c,129,-13.45,13.45,2.62)
    solid('B',136.2,154.6,-13.45,13.45,2.62)
    solid('B',59.75,b,-lobby,lobby,2.62)
    solid('B',b,c,-inner,inner,2.62)
    for side in [-1,1]:
        def wall(u,v,l,r):
            solid('B',u,v,*sorted([l*side,r*side]),2.62)
        area('B',a,c,*sorted([lobby*side,13.45*side]))
        wall(b-.062,b+.062,inner,opening-.71)
        wall(b-.062,b+.062,opening+.71,13.45)
        box('shell','chalk',side*opening,b,2.11,1.42,.124,.51)
        box('shell','chalk',side*13.38,(a+c)/2,2.11,.14,c-a,.51)
        sill=a
        for station,w in apertures(q,side):
            if station in [58.5,61.2,77.7]:
                end=station-w/2
                box('shell','chalk',side*13.38,(sill+end)/2,0,.14,end-sill,.94)
                sill=station+w/2
        box('shell','chalk',side*13.38,(sill+c)/2,0,.14,c-sill,.94)
        # Build jambs around the elevation register.
        edge=a
        for station,w in apertures(q,side):
            gap=station-w/2-edge
            if gap>0:box('shell','chalk',side*13.38,edge+gap/2,.94,.14,gap,1.17)
            edge=station+w/2
        box('shell','chalk',side*13.38,(edge+c)/2,.94,.14,c-edge,1.17)
        # One continuous collision face. The external boarding doors stay shut.
        routes['obstacles'].append(['B',a,c,*sorted([side*13.29,side*13.45])])

def apertures(q,side):
    a,b,c,*_=q.privateB
    openings=[(s,w) for s,w in q.bSide[side] if a<s<c]
    return sorted(openings+[(58.5,1.36),(61.2,1.36)]+([(77.7,.78)] if side>0 else []))

def trim(q,batches,deck):
    a,b,c,inner,lobby,opening=q.privateB
    for sign in [-1,1]:
        def at(name,x,s,facing=-1):
            return Parts(batches,name,zone(s),(sign*x,s,deck(x,s,'B')),(0,sign*facing))
        for s,w in apertures(q,sign):
            if s in [58.5,61.2,77.7]:
                for j,x in [(-1,13.30),(1,13.45)]:door(at('BoardingDoor',x,s,j),w,2.094)
                continue
            d=at('Utley',13.38,s)
            d.box('glass',0,0,.97,w,.024,1.104)
            for side in [-1,1]:
                d.box('chalk',side*(w/2-.012),0,.94,.066,.193,1.175,True)
                d.box('iron',side*(w/2-.044),0,.951,.017,.068,1.147,True)
            for h in [.957,2.082]:d.box('deck',0,0,h-.024,w+.11,.223,.052,True)
            d.box('port',0,.066,1.014,.178,.032,.026,True)
            d.box('chalk',0,.071,.861,w+.14,.083,.068,True)
        # Inboard frontage stays closed. The paired partition leaves are
        # parked against the screen for an inspection walk in each direction.
        for u in [66.8,77.45]:
            door(at('SuiteLeaf',inner,u,1),.862,2.06,True)
        for s in [65.47,68.28,69.54,72.67,74.08,75.49,78.84]:
            light=at('SuiteLight',inner,s,1)
            light.origin.z+=.82
            frame(light,.72,1.36,False,2)
        for u in [62.74]:
            for k in [-1,1]:door(at('LobbyLeaf',lobby,u+k*.445,1),.86,2.081,True)
        d=Parts(batches,'BPartition','bridge',(sign*opening,b,deck(opening,b,'B')))
        for k in [-1,1]:
            d.box('deck',k*.716,0,0,.087,.237,2.135,True)
            d.box('deck',k*1.054,.094,.04,.655,.052,2.045,True)
            x=k*1.054
            for face in [-1,1]:
                y=.094+.033*face
                d.box('glass',x,y,1.017,.473,.013,.901,True)
                for u in [-.129,.129]:
                    d.box('port',x+u,y,.182,.208,.014,.676,True)
                for j in [-1,1]:
                    d.box('deck',x+j*.281,y,.08,.073,.055,1.943,True)
                    for h in [-1,1]:
                        d.girder('deck',(x+j*.171,y,1.473),(x,y,1.473+h*.346),.043,.061,True)
                    d.box('deck',x+j*.197,y,1.451,.121,.043,.05,True)
                for z in [.2,.91,1.768]:
                    d.rod('buff',(k*1.365,y,.013+z),(k*1.365,y,z+.113),.021,True,6)
                for z in [.135,.89,.967,1.953]:
                    d.box('deck',x,y,z,.531,.043,.032,True)
                d.box('buff',k*.813,y,.862,.062,.038,.162,True)
                d.rod('buff',(k*.813,y,.94),(k*.813,y+.069*face,.94),.032,True)
        d.box('deck',0,0,2.076,1.53,.236,.074,True)
        d.box('iron',0,0,0,1.4,.236,.026,True)

def gallery(q,batches,deck,routes):
    """Frame rhythm and furnishings are estimates. Cupboard and cabin doors stay shut."""
    _,start,end,wall,_,axis=q.privateB
    for sign in [-1,1]:
        def part(x,s,name='Gallery'):
            return Parts(batches,name,zone(s),(sign*x,s,deck(x,s,'B')))
        for i in range(13):
            s=start+(end-start)*i/12
            d=part(11.46,s)
            d.box('deck',0,0,2.444,3.72,.122,.179,True)
            if i<12:
                for j in [-1,1]:
                    x=j*1.741
                    d.box('deck',x,-.64,2.378,.133,1.29,.113,True)
                    d.box('deck',x,-.64,.014,.117,1.29,.128,True)
                # Socket geometry only, with no light sources.
                d.rod('buff',(.83*sign,0,2.46),(.83*sign,0,2.364),.048,True)
                d.rod('glass',(.83*sign,0,2.365),(.83*sign,0,2.283),.041,True)
        # High framed panels on the blind end, not additional hull openings.
        for x in [10.34,11.46,12.58]:
            d=part(x,end-.073)
            d.box('chalk',0,0,.842,.963,.058,1.364,True)
            for k in [-1,1]:
                d.box('deck',k*.501,0,.736,.089,.092,1.554,True)
                d.box('deck',0,0,1.49+k*.719,1.025,.087,.098,True)
        # The photographs establish types, not a dimensioned furniture plan.
        def furniture(x,s,w,l):
            routes['obstacles'].append(['B',s-l/2,s+l/2,sign*x-w/2,sign*x+w/2])
            return part(x,s,'GalleryFurniture')
        for s in [68.32,72.08,75.92]:
            table=furniture(10.58,s,.762,.762)
            table.box('deck',0,0,.705,.762,.762,.047,True)
            for k in [-1,1]:
                table.girder('deck',(-.31,k*.31,.165),(.31,k*.31,.165),.031,.034,True)
                for j in [-1,1]:
                    table.rod('deck',(k*.337,j*.337,0),(k*.298,j*.298,.709),.026,True)
        def seat(x,s,length,side,arms,tilt):
            d=furniture(x,s,.79,length)
            h=length/2-.043
            def at(u,v,z):return side*u,v,z
            for j in [-1,1]:
                d.pipe('deck',[at(-.302,j*h,.01),at(-.205,j*h,.411),
                               at(-tilt,j*h,.938)],.028,True)
                d.rod('deck',at(.324,j*h,.01),at(.247,j*h,.411),.029,True)
                if arms:
                    d.pipe('deck',[at(.247,j*h,.386),at(.249,j*h,.568),
                                   at(.208,j*h,.61),at(-.244,j*h,.616)],.024,True)
            d.box('deck',0,0,.375,.568,2*h,.062,True)
            for u,z in [(-tilt,.938),(-.205,.421),(.255,.384)]:
                d.rod('deck',at(u,-h,z),at(u,h,z),.031,True)
            n=round(2*h/.061)
            for j in range(n):
                y=h*((j+.5)*2/n-1)
                d.girder('deck',at(-.205,y,.432),at(-tilt,y,.928),.019,.039,True)
        for s in [69.91,74.11]:seat(12.59,s,1.9812,-sign,True,.247)
        for i,s in enumerate([65.52,66.08,67.65,69,70.6,71.32,72.88,73.64,74.44,75.19]):
            seat(10.13,s,.526,sign,i%2==0,.257)
        for s in [66.32,67.17,76.43 if sign>0 else 77.55]:
            seat(12.45,s,.657,-sign,True,.371)
