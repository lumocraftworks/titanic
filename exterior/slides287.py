"""F Deck dining and bath passages. Hand-worked lateral pattern, studies 287, 305, 327, 333, 488, 500, 504 and 508."""
from fittings import Parts

# Centre off the centreline, clear width, height. Published secondary
# estimates. Keep these fittings independent of the engine-room drops.
CENTRE=21.75*.3048
WIDTH=3*.3048
HEIGHT=6.5*.3048
C_HEIGHT=5.5*.3048
RUNOUT=.132
OFFSET=.115
OUTER_WIDTH=30*.0254
OUTER_HEIGHT=6*.3048
# Measure the six-foot trial from the top of the level sill. Use the
# same 18 mm rise as the inner rail, including a 3/16 in cover plate.
SILL=.018
COVER=.0254*3/16

def opening(c,sign,start,end,z,routes,solid,box,level="m",centre=CENTRE,ceiling=2.59,face=1,outer=False):
    width,height=(OUTER_WIDTH,OUTER_HEIGHT) if outer else (WIDTH,HEIGHT)
    half=width/2
    x=sign*centre
    for a,b in [(start,centre-half-.06),(centre+half+.06,end)]:
        solid(level,c-.046,c+.046,*sorted([sign*a,sign*b]),ceiling)
    top=height+.064
    box('shell','chalk',x,c,z+top,width+.12,.092,ceiling-top)
    # Keep the frame, spindle and parked leaf outside the through lane.
    for hand in [-1,1]:
        u=x+hand*(half+.03)
        box('shell','iron',u,c,z,.06,.15,top)
        routes['obstacles'].append([level,c-.075,c+.075,u-.03,u+.03])
    # The narrower unit has a horizontal head in lateral(), tied to
    # the sill rather than following the camber at each jamb.
    if not outer:box('shell','iron',x,c,z+height,width,.15,.064)
    routes['obstacles'].append([level,*sorted([c+face*.046,c+face*.275]),*sorted([x+sign*half,x+sign*(half+width+RUNOUT+.08)])])

def slides(q,batches,deck):
    c=q.passage['dining'][0]
    for sign,gate in [(-1,'X158'),(1,'X159')]:
        lateral(batches,deck,c,sign*CENTRE,'m','amidships','H bulkhead',287,gate)
    inner=q.passage['bathPassage'][0]
    lateral(batches,deck,q.passage['bathUpperF'],inner,'Bath','bridge','F bulkhead',305,'X154',face=-1)

def outer_bath(q,batches,deck):
    # Preserve the retired port leaf's position in the published register.
    lateral(batches,deck,q.passage['bathUpperF'],q.passage['bathPassage'][1],
            'Bath','bridge','F bulkhead',327,'X153',face=-1)

# F Deck at D, 12 ft 5 in from centre to port (secondary table).
D_CENTRE=149*.0254
D_WALL=3.165

def port_d(w,c):
    # The crossing sits beside the closed return of the racquet court.
    # Keep guide and lintel level as one assembly over the graded deck.
    half=WIDTH/2
    left,right=D_CENTRE-half,D_CENTRE+half
    w.end(c,D_WALL,left-.06)
    w.end(c,right+.06,5.75)
    for u in (left-.03,right+.03):
        w.nav['obstacles'].append(['f',c-.075,c+.075,*w.bounds(u-.03,u+.03)])
        w.piece(c-.075,c+.075,u-.03,u+.03,0,HEIGHT+SILL+.064,'iron')
    w.piece(c-.037,c+.037,left-.06,right+.06,HEIGHT+SILL+.06,w.head-HEIGHT-SILL-.06)
    w.nav['obstacles'].append(['f',c+.046,c+.30,*w.bounds(right,right+WIDTH+RUNOUT+.08)])
    lateral(w.batches,w.deck,c,-D_CENTRE,'f','bridge','D bulkhead',333,'X149')

def lateral(batches,deck,c,x,level,region,label,study,gate,face=1,opening_width=None):
    from doors29 import record,leaves
    narrow=study==327
    low=study in (488,520)
    covered=study in (327,333,488,500,504,508,512,520,544,551,553)
    width,height=(OUTER_WIDTH,OUTER_HEIGHT) if narrow else (WIDTH,HEIGHT)
    if opening_width is not None:width=opening_width
    travel=width+RUNOUT
    if low:height=63*.0254 if study==520 else C_HEIGHT
    sign=1 if x>0 or low or study==500 else -1
    if study in (512,544,551,553):sign=-sign
    z=deck(x,c,level)
    # The viewer subtracts travel along the local x-axis. At C and N,
    # park inboard to clear both port cabin banks. Use the forward face
    # at C, F and N to clear the cross passage and cooling-room lining.
    side=sign*face
    d=Parts(batches,'SaloonSlide',region,(x,c+face*OFFSET,z),(-sign,0))
    record(d,width,height,label,'public')
    leaves[-1].update(level=level,study=study,slide=travel)
    if not covered:leaves[-1]['secondary']=True
    leaves[-1]['gate'+str(study)]=gate
    half=width/2
    outer=width+.072
    d.box('iron',0,0,.019,outer,.044,height+(.012 if covered else -.006))
    # Plate ribs and the moving racks follow the door.
    wide=width>WIDTH
    ribs=3 if wide else 2
    teeth=17 if study==551 else 19 if wide else 11 if narrow else 13
    for j in range(-ribs,ribs+1):d.box('iron',j*(.171 if narrow else .183 if study==551 else .209),side*.037,.173,.027,.034,height-.3462,True)
    for h in [.115,height-.1162]:
        d.box('iron',0,side*.046,h-.024,outer,.049,.048,True)
        for j in range(-teeth,teeth+1):d.box('iron',j*.036,side*.077,h-.016,.017,.017,.032,True)
    for u in [-(half-.1072),half-.1072]:
        d.rod('iron',(u,side*.026,.069),(u,side*.06,.069),.047,True,12)
        d.rod('buff',(u,side*.06,.069),(u,side*.07,.069),.016,True)
    f=Parts(batches,'SaloonGuide',region,(x,c,z),(-sign,0))
    # Shorter end caps at N on E to stay between the lining faces.
    guide=outer+travel+(.062 if study in (544,551,553) else .082)
    if covered:
        f.box('iron',0,0,height+SILL,width,.15,.064)
        depth=.032 if study in (333,488,500,504,508,512,520,544,551,553) else .014
        f.box('iron',-travel/2,side*OFFSET,-depth,guide,.12,SILL-COVER+depth)
        f.box('iron',-travel/2,side*OFFSET,SILL-COVER,guide,.12,COVER)
    else:f.box('iron',-travel/2,side*OFFSET,.004,guide,.12,.014)
    f.box('iron',-travel/2,side*OFFSET,height+.017+(SILL if covered else 0),guide,.12,.014)
    # Fixed frame bolts, pinions and spindle. The upper drive
    # disappears at the lining. The wrench remains in its clip.
    for u in [-half-.03,half+.03]:
        for j in range(9):
            bolt=.13+j*(.197 if narrow else .169 if low else .216)
            f.rod('buff',(u,-side*.074,bolt),(u,-side*.085,bolt),.013,True,6)
    U=-half-.048;V=side*.244
    f.rod('iron',(U,V,.058),(U,V,2.14 if low else 2.19 if study==333 else 2.32 if study in (500,504,512,544,551,553) else 2.412),.017,True)
    for h in [.115,height-.1162]:
        f.rod('buff',(U,V,h-.032),(U,V,h+.032),.049,True,12)
    f.rod('buff',(U,V,.245),(U,V,.292),.033,True,6)
    for h in ([2.05] if low else [2.10] if study in (333,500,504,508,512,544,551,553) else [2.10,2.31]):
        f.box('iron',U-.115,side*.16,h,.04,.24,.043,True)
        f.box('iron',U-.055,V,h,.18,.055,.043,True)
    # Keep the wrench fork inside the outboard lining at N on E.
    a=half+(.016 if study in (544,551,553) else .045 if study in (500,504,512,520,544,551,553) else .061 if study in (333,488) else .094)
    f.rod('iron',(a,-side*.092,.68),(a,-side*.092,1.11),.013,True)
    for j in [-1,1]:
        f.pipe('iron',[(a,-side*.092,1.11),(a+j*.04,-side*.092,1.14),(a+j*.04,-side*.092,1.19)],.012,True)
    for h in [.75,1.02]:f.box('buff',a,-side*.078,h,.056,.07,.022,True)
