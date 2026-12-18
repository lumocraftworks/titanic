"""Port side of the forward A entrance on NARA 5722336, plate 14b.

Only the casing and topology are established. All dimensions fit the
existing Grand frame, deck levels and window register. See study 267.
"""
from fittings import Parts
from skin import zone

CASING=3.30
OUTER=-7.62
INNER=-6.54
ENTRY=64.80
FRONT=63.69
HINGE=64.38
WIDTH=.82

def recess(start,z,head,solid,box,wall,routes):
    # Trim the outer reveal behind the standard 780 mm moving panel.
    # The remaining transverse wall continues to the starboard gallery.
    half=.45
    wall(start,-8.60,OUTER-half)
    box('shell','chalk',OUTER,start,z+2.06,.90,.104,head-2.06)
    for side in (-1,1):
        box('shell','deck',OUTER+side*.44,start-.029,z,.066,.113,2.09)
    box('shell','deck',OUTER,start-.06,z+2.04,.962,.064,.097)

    # The inboard door opens into the vestibule, away from the exit.
    # Keep this threshold open. Do not add a second moving leaf to X245.
    wall(FRONT,-8.536,INNER+.052)
    for a,b in [(FRONT+.052,ENTRY-.47),(ENTRY+.47,start-.052)]:
        solid('A',a,b,INNER-.052,INNER+.052,head)
        for x in (INNER-.064,INNER+.064):
            box('shell','deck',x,(a+b)/2,z,.028,b-a,.133)
    box('shell','chalk',INNER,ENTRY,z+2.10,.104,.94,head-2.10)
    for s in (ENTRY-.47,ENTRY+.47):
        box('shell','deck',INNER,s,z,.182,.076,2.15)
        box('shell','deck',INNER,s,z,.201,.115,.204)
    box('shell','deck',INNER,ENTRY,z+2.07,.182,1.092,.102)
    box('shell','buff',INNER,ENTRY,z+2.173,.204,1.128,.027)
    box('shell','iron',INNER,ENTRY,z,.15,.862,.017)
    # A parked leaf at right angles to the inner opening.
    routes['obstacles'].append(['A',HINGE-.037,HINGE+.037,INNER-WIDTH,INNER])

def fit(batches,deck,s):
    from joinery import door
    from doors29 import leaves
    from public55 import panel
    t=Parts(batches,'A.Door',zone(s),(OUTER,s,deck(OUTER,s,'A')),(-1,0))
    door(t,.78,2.035,True)
    # Hinge at the inboard jamb. Positive turn carries this leaf aft.
    leaves[-1].update(turn=1,label='Port Grand vestibule')
    x=INNER-WIDTH/2
    p=Parts(batches,'Vestibule267',zone(s),(x,HINGE,deck(x,HINGE,'A')),(-1,0))
    panel(p,WIDTH,2.045,False,False)
