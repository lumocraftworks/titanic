"""C Deck three-berth furniture. Fitted metalwork, see study 248."""
from fittings import Parts

def fittings(part,L,D):
    t=Parts(part.batches,'Basin248',part.section,part.origin,part.axis[:2])
    assert L>.30 and D>=.215
    for j in (-1,1):
        # Fixed cabinet hinge knuckles and paired leaves on the lower
        # washstand. Keep well outside the door pulls and under the slab.
        x=j*(L-.092)
        y=D-.033
        for h in (.253,.661):
            t.box('buff',x+j*.003,y,h-.026,.043,.009,.052,True)
            for dz in (-.018,.018):
                t.rod('buff',(x,y+.006,h+dz-.016),(x,y+.006,h+dz+.016),.008,True,8)
            t.rod('iron',(x,y+.006,h-.002),(x,y+.006,h+.002),.0085,True,8)
        # Retaining galleries at the exposed end of the soap racks.
        x=j*(L-.063)
        for u in (x-.035,x+.035):
            t.rod('buff',(u,.047,.846),(u,.047,.896),.004,True,6)
        t.rod('buff',(x-.039,.047,.895),(x+.039,.047,.895),.004,True,6)
        # Valve bonnet and cap on the existing T handles.
        x=j*.12
        t.rod('buff',(x,-.173,1.045),(x,-.173,1.065),.021,True,6)
        t.rod('chalk',(x,-.173,1.093),(x,-.173,1.103),.013,True,10)
