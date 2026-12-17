"""Comparative B/C fittings. See Study 67 for evidence and exclusions."""
from math import cos, sin, pi

def washstand(p,L,D,back,compact=False):
    # Keep the existing taps, bowl, legs and stone slab. Enclose the lower
    # shelf between the legs. Paired framed doors replace the single drawer.
    def box(x,y,z,w,d,h,m='deck'):
        p.box(m,x,y,z,w,d,h,True)
    for side in (-1,1):
        box(side*(L-.06),0,.13,.035,2*D-.11,.65)
        u=side*(L-.091)/2
        box(u,D-.053,.14,L-.094,.036,.628)
        box(u,D-.032,.19,L-.15,.009,.528)
        p.rod('buff',(side*.037,D-.027,.625),(side*.037,D-.009,.625),.014,True)
        # Slatted soap trays, beyond both the bowl and the valve handles.
        x=side*(L-.063)
        for y in [-.079,.047]:
            box(x,y,.829,.082,.009,.024,'buff')
        for j in (-1,0,1):
            box(x+j*.029,-.016,.847,.009,.136,.007,'buff')
    box(0,0,.114,2*L-.11,2*D-.09,.026)
    box(0,-D+.054,.14,2*L-.11,.026,.64)
    if not back:return
    # Slim upstand behind taps. Set cabinet over the control handles.
    # Study 252. Leave the 32 mm tap feet clear on the shallower slab.
    thickness=.009 if compact else .032
    box(0,-D+.001+thickness/2 if compact else -D+.018,.829,2*L-.086,thickness,.311,'chalk')
    box(0,-D+.076,1.14,2*L-.106,.142,.72)
    box(0,-D+.082,1.86,2*L-.072,.162,.03)
    box(0,-D+.151,1.156,2*L-.13,.014,.685)
    # Opaque inset study plate, deliberately distinct from through lights.
    box(0,-D+.161,1.199,2*L-.204,.008,.6,'iron')
    from mirrors220 import plate
    plate(p,-D+.165,1.199,2*L-.204,.6,'Washstand')
    for z in (1.25,1.76):
        p.rod('buff',(L-.062,-D+.153,z),(L-.062,-D+.153,z+.048),.008,True)
    p.rod('buff',(.083-L,-D+.158,1.31),(.083-L,-D+.186,1.31),.013,True)

def bath(p,L,D):
    # Rounded plan, sloping ends, rolled lip and continuous inner return.
    rows=[]
    for inset,z in [(.113,.128),(.082,.17),(.039,.456),(.034,.518),
                    (.009,.526),(.002,.539),(.007,.552),(.026,.557),
                    (.056,.551),(.067,.536),(.089,.29),(.136,.204),(.17,.186)]:
        r=(D-inset)*.82
        rows.append([(u*(L-inset-r)+r*cos(t),v*(D-inset-r)+r*sin(t),z)
                     for j,(u,v) in enumerate(((1,1),(-1,1),(-1,-1),(1,-1)))
                     for t in [(j+i/5)*pi/2 for i in range(6)]])
    p.sweep('chalk',rows,True)
    for j in (-1,1):
        for k in (-1,1):
            x,y=j*(L-.252),k*(D-.191)
            p.rod('buff',(x,y,0),(x,y,.13),.033,True)
            p.rod('buff',(x,y,.005),(x,y,.028),.045,True)
    p.rod('buff',(L-.23,0,.185),(L-.23,0,.192),.036,True,12)
    # Paired controls, low inlet and overflow. Pipework below the floor
    # remains unknown. No exposed spout above the bath.
    for j in (-1,1):
        y=j*.105
        p.rod('buff',(L-.035,y,.54),(L-.035,y,.626),.017,True)
        p.rod('buff',(L-.035,y-.045,.626),(L-.035,y+.045,.626),.009,True)
    for z,u in [(.235,.12),(.455,.075)]:
        p.rod('buff',(L-u+.02,0,z),(L-u-.016,0,z),.025,True,12)
