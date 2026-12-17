"""C-111/C-118 trial dressing table. Plate proportions, no material assignment."""
from detail33 import seat,turn
from fittings import Parts


def dresser(part,deck,x,s):
    # The forward wall is behind the mirror. Local v positive faces aft.
    t=Parts(part.batches,'Dresser195',part.section,part.origin,(-1,0))
    def box(u,v,z,w,d,h,m='deck'):
        t.box(m,u,v,z,w,d,h,True)
    def knob(u,v,z):
        t.rod('buff',(u,v,z),(u,v+.01,z),.015,True,12)
        t.rod('buff',(u,v+.01,z),(u,v+.023,z),.008,True,10)
        t.rod('buff',(u,v+.023,z),(u,v+.03,z),.017,True,12)
    # Turned legs terminate separately on the deck, not a common plane.
    for i in (-1,1):
        for j in (-1,1):
            u,v=.395*i,.177*j
            foot=deck(x-u,s+v,'C')-deck(x,s,'C')
            turn(t,'deck',u,v,[(foot-.003,.024),(foot+.018,.029),(.053,.018),
                 (.107,.022),(.149,.034),(.192,.025),(.441,.021),(.484,.033),
                 (.503,.033),(.52,.027),(.552,.041),(.623,.039)],12)
    box(0,0,.593,.851,.39,.191)
    seat(t,'deck',0,0,.78,.89,.47,.049,.026,.008)
    for i in (-1,0,1):
        u=i*.276
        box(u,.199,.614,.269,.009,.146)
        box(u,.205,.63,.236,.006,.114)
        knob(u,.205,.708)
    # The two small cabinets frame the foot of the glass in figure 107.
    for i in (-1,1):
        u=i*.328
        box(u,-.089,.828,.172,.25,.189)
        box(u,.038,.849,.15,.01,.134)
        knob(u,.043,.923)
        seat(t,'deck',u,-.089,1.016,.19,.268,.025,.013,.004)
        box(u,-.163,1.041,.080,.073,.136)
        # Shoulders step inward towards the main frame.
        t.girder('deck',(u,-.163,1.17),(i*.25,-.163,1.22),.053,.049,True)
    # Closed back and inset mirror plate. Clipped corners and a stepped lip.
    box(0,-.19,.828,.52,.031,1.114)
    def contour(w,h,c,v):
        return [(u,v,1.465+z) for u,z in [(-w+c,-h),(w-c,-h),(w,-h+c),
               (w,h-c),(w-c,h),(-w+c,h),(-w,h-c),(-w,-h+c)]]
    t.sweep('iron',[contour(.216,.373,.047,v) for v in (-.18,-.157)],True)
    from mirrors220 import plate
    plate(t,-.157,1.092,.432,.746,'Clipped dresser',corner=.047)
    for w,h,c,v,r in [(.223,.38,.05,-.166,.015),(.25,.407,.054,-.173,.022)]:
        pts=contour(w,h,c,v)
        t.pipe('deck',pts+pts[:1],r,True,10)
    box(0,-.17,.834,.45,.076,.252)
    box(0,-.17,1.875,.54,.075,.053)
    box(0,-.17,1.928,.566,.086,.019)
    knob(0,-.133,1.901)
