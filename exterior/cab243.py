"""Forward three-berth rooms. See study 243 for limits of figure 109."""
from fittings import Parts
from skin import zone

def dress(part,kind,L,D,group='Joinery243'):
    s=part.origin.y
    section=f'room-{zone(s)}-{int(s//16)}'
    p=Parts(part.batches,group,section,part.origin,part.axis[:2])
    def box(m,x,y,z,w,d,h):
        p.box(m,x,y,z,w,d,h,True)
    if kind=='Bed':
        # Pleated aisle edge, behind the posts. The top tucks in under
        # the side rail. Stop above the deck even at the steepest sheer.
        assert min(abs(L-.985),abs(L-.95))<.001
        rows=[]
        for i in range(49):
            x=(i-24)*.036
            y=D-(.057 if i%2 else .034)
            rows.append([(x,y,.054),(x,y,.212),(x,D-.046,.232)])
        # Open textile surface. Do not cap the end profiles as solids.
        p.add('chalk',sum(rows,[]),[(3*i+j,3*i+j+1,3*i+j+4,3*i+j+3)
                                    for i in range(48) for j in (0,1)],True)
        box('deck',0,D-.038,.222,1.87,.032,.048)
        for j in (-1,1):
            box('deck',j*.894,D-.039,.22,.056,.036,.067)
    elif kind=='Press':
        # Mount between fixed sides, below top shelf. The rail must
        # stay behind both leaves even when the wardrobe is closed.
        assert L>.18 and D>.19
        y=-.055
        p.rod('buff',(.04-L,y,1.675),(L-.04,y,1.675),.014,True,10)
        for j in (-1,1):
            p.rod('buff',(j*(L-.046),y,1.675),(j*(L-.064),y,1.675),.032,True,10)
            box('deck',j*(L-.060),-.060,.354,.033,2*D-.190,.05)
        # Cornice above the leaves, plinth below them.
        box('deck',0,0,1.992,2*L,2*D-.035,.027)
        box('deck',0,0,2.019,2*L,2*D-.012,.022)
        box('deck',0,D-.065,.012,2*L-.020,.049,.11)
    elif kind=='Desk':
        # Fig. 109 foreground right. Turn the narrow beaded lip down
        # both sides. The compact glass is narrower than the full dresser.
        for j in (-1,1):
            x=j*(L-.039)
            box('deck',x,0,.827,.018,2*D-.075,.019)
            box('deck',x,-.14,.846,.076,.122,.122)
            box('deck',x,-.14,.968,.093,.136,.020)
            p.rod('buff',(x,-.082,.91),(x,-.057,.91),.009,True,8)
            p.rod('deck',(x,-.14,.988),(x,-.14,1.053),.014,True)
            p.rod('deck',(x,-.14,1.053),(x,-.14,1.067),.024,True)
        box('deck',0,D-.046,.827,2*L-.059,.018,.019)
    elif kind=='Basin':
        # Return panel surrounds to the existing inset faces, leaving the
        # central pulls exposed. No door animation is implied.
        for j in (-1,1):
            x=j*(L-.091)/2
            width=L-.159
            for k in (-1,1):
                box('deck',x+k*width/2,D-.023,.204,.009,.013,.50)
                box('deck',x,D-.023,.449+k*.25,width+.009,.013,.009)
