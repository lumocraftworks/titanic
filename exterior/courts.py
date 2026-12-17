"""Aft A Deck exterior openings and adjacent verandah circulation."""
from math import pi,cos,sin
from fittings import Parts
from joinery import frame,door

def courts(q,routes,solid,box):
    start,end,x,w=q.court
    z=q.levels['A']
    # The centre is the bar and pantry, modelled in public_a.py.
    for side in [-1,1]:
        def wall(a,b,l,r,h=2.86):
            solid('A',a,b,*sorted([side*l,side*r]),h)
        # Port door and its drum are built with the smoking room.
        wall(start,start+.11,7.95,9.75)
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
        for X in [2.92,6.94]:
            routes['obstacles'].append(['A',169.37,169.51,side*X-.07,side*X+.07])
        routes['obstacles'].append(['A',164.59,165.17,side*1.91-.962,side*1.91+.962])
        for s in q.courtTables:
            for X in [4.35,8.17]:
                routes['obstacles'].append(['A',s-1.063,s+1.063,side*X-.435,side*X+.435])

def furnishings(q,batches,deck):
    start,end,x,w=q.court
    # Sheet 6, frame 85A looking forward. The central door is shut.
    door(Parts(batches,'ParkDoor','after',(0,164.61,deck(0,164.61,'A')+.209),(-1,0)),.69,1.851)
    # Carry the exposed beams across the centre aisle. Follow the underside
    # of the Boat Deck with short chords to accommodate its transverse camber.
    beams=Parts(batches,'CourtCeiling','after',(0,0,0))
    for s in (end+1.495,end+3.315,169.44):
        for i in range(-5,5):
            for beam_w,h,depth in [(.051,.16,.07),(.127,.021,.151)]:
                def pt(j):
                    x=j*1.94
                    return x,-s,deck(x,s,'T')-.13-depth
                beams.girder('chalk',pt(i),pt(i+1),beam_w,h,True)
    for side in [-1,1]:
        def part(name,X,s,axis=(-1,0),h=0):
            return Parts(batches,name,'after',(side*X,s,deck(X,s,'A')+h),axis)
        frame(part('ParkLight',2.29,164.607,h=1.1),.51,.944,True)
        frame(part('ParkVent',1.193,164.607,h=2.071),1.467,.509,False,2)
        frame(part('ParkLight',9.21,end+.005,h=.305),.837,1.897,True,2)
        for X in [2.92,6.94]:
            post=part('DeckPost',X,169.44)
            for a,b,r in [(0,.091,.085),(.091,2.495,.047),(2.495,2.617,.079)]:
                post.rod('chalk',(0,0,a),(0,0,b),r,True,10)
        # Slatted seats and curled end irons from the after promenade views.
        bench=part('ParkBench',1.91,164.903)
        for i in range(5):
            bench.box('deck',0,.22-i*.104,.42,1.91,.084,.043,True)
        for i in range(4):bench.box('deck',0,-.211-i*.017,.55+.092*i,1.91,.031,.074,True)
        for hand in [-1,1]:
            X=hand*.872
            bench.pipe('iron',[(X,.217,0),(X,.167,.423),(X,-.209,.423),(X,-.27,.911)],.025,True)
            bench.pipe('iron',[(X,-.229,0),(X,-.181,.421),(X,.111,.641),
                               (X,.208,.641),(X,.246,.571),(X,.202,.51),(X,.148,.559)],.019,True)
        d=part('CourtEntry',x,end)
        d.box('deck',0,0,0,w,.224,.03,True)
        d.box('chalk',0,0,2.149,w+.16,.19,.102,True)
        for j in [-1,1]:
            edge=j*w/2
            d.box('deck',edge,0,.013,.076,.154,2.16,True)
            d.pipe('chalk',[(j*(w/2-.29+.29*cos(k*pi/24)),.035,1.877+.29*sin(k*pi/24))
                            for k in range(13)],.041,True,8)
        # Titanic aft A Deck photograph: no separate glazed transom
        # over this entrance. The high vent is on the adjacent partition.
        d=part('CourtCeiling',6.45,end)
        # Spedden photograph. Shallow overhead fittings in line along
        # the covered walk. The spacing and mirrored placement are estimates.
        s=end+.83
        light=part('CourtLamp',4.33,s,h=deck(4.33,s,'T')-deck(4.33,s,'A')-.13)
        for m,a,b,r in [('iron',-.023,.009,.108),('chalk',-.062,-.023,.083),
                        ('iron',-.079,-.062,.124),('chalk',-.10,-.079,.079)]:
            light.rod(m,(0,0,a),(0,0,b),r,True,24)
        light.sweep('chalk',[[(r*cos(i*pi/12),r*sin(i*pi/12),z) for i in range(24)]
                             for r,z in [(.01,-.153),(.051,-.139),(.078,-.10)]],True)
        for j in [-1,1]:
            light.pipe('iron',[(j*.088,0,-.076),(j*.066,0,-.144),(0,0,-.165)],.005,True)
        # Shallow lattice over the forward wall. Clear the smoking-room door.
        for X in (4.04,7.871):
            trellis=part('Detail.Trellis',X,start+.148)
            for k in range(9):
                trellis.box('chalk',(k-4)*.172,0,.222,.021,.034,2.179,True)
            for k in range(13):
                trellis.box('chalk',0,.014,.233+k*.179,1.4,.026,.023,True)
        for i in range(6):
            d.box('chalk',0,-.4-i*1.42,2.61,6.49,.06,.118,True)
        for X in [4.33,8.04]:
            col=part('CanopyPost',X,end+1.495)
            for a,b,r in [(-.02,.11,.091),(.11,2.49,.054),(2.49,2.617,.088)]:
                col.rod('chalk',(0,0,a),(0,0,b),r,True,10)
        for s in q.courtTables:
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
                    for t in [.14,.46,.63,.82,1]:
                        chair.pipe('deck',[arc(i,t) for i in range(17)],.017,True,6)
                    for i in range(17):chair.rod('deck',arc(i,0),arc(i,1),.009,True,5)
