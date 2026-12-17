"""Comparative first-class three-berth joinery, 1911 fig. 109."""
def lining(p,D):
    # Local v=-D-.050 is the wall behind the inboard bed. Return the
    # bead to it, independently of the upper and the wire rack.
    for j in range(-2,3):
        c=.38*j
        p.pipe('chalk',[(c+dx,-D-.046,z) for dx,z in [
            (-.157,.243),(-.157,2.268),(-.151,2.29),(-.13,2.30),
            (.13,2.30),(.151,2.29),(.157,2.268),(.157,.245),
            (.151,.223),(.13,.213),(-.13,.213),(-.151,.223),(-.157,.245)
        ]],.008,True,6)
    # Two steps below the ceiling, ending against the aft partition.
    p.box('chalk',0,-D-.043,2.366,2.069,.020,.047,True)
    p.box('chalk',0,-D-.036,2.411,2.069,.034,.028,True)

def chair(p):
    # Framed back. Preserve open space on either side of the inset.
    for j in (-1,1):
        p.rod('deck',(j*.185,-.19,.43),(j*.185,-.19,.914),.021,True,8)
        p.pipe('deck',[(j*x,-.19,z) for x,z in
            [(.161,.865),(.107,.815),(.086,.754),(.088,.690),(.115,.623),(.164,.572)]],.012,True,6)
        p.rod('buff',(j*.185,-.19,.878),(j*.185,-.19,.897),.024,True,8)
    p.box('deck',0,-.19,.542,.378,.042,.036,True)
    p.box('deck',0,-.19,.576,.142,.025,.295,True)
    p.box('deck',0,-.19,.867,.370,.042,.036,True)
    p.pipe('deck',[(x,-.19,z) for x,z in
        [(-.20,.907),(-.102,.922),(0,.926),(.102,.922),(.20,.907)]],.017,True,8)
    p.box('deck',0,-.19,.898,.258,.023,.023,True)
