"""First-class C Deck bath and WC compartments. All fixture dimensions estimated."""
from math import cos, sin, tau
from fittings import Parts

def closet(part,L,D):
    assert abs(L-.285)<.001 and abs(D-.38)<.001
    # Studies 221 and 265. The same stand can face a transverse wall.
    p=Parts(part.batches,'Closet221',part.section,part.origin,part.axis[:2])
    # Replace the solid cylinder with an outer shell, rolled edge, inner
    # bowl and a small dark outlet. Keep the existing floor footprint.
    def ring(u,v,h):
        return [(u*cos(tau*i/20),.075+v*sin(tau*i/20),h) for i in range(20)]
    p.sweep('chalk',[ring(*r) for r in [
        (.138,.152,-.005),(.14,.154,.038),(.109,.124,.077),
        (.095,.113,.152),(.169,.197,.292),(.191,.225,.33),
        (.198,.229,.395),(.182,.214,.409),(.155,.177,.395),
        (.136,.159,.325),(.067,.082,.214),(.048,.057,.196)]],True)
    p.rod('iron',(0,.075,.194),(0,.075,.198),.038,True,12)
    # A closed loop without end caps keeps the seat aperture clear.
    rows=[ring(*r) for r in [(.199,.233,.42),(.203,.237,.448),
                             (.19,.225,.456),(.135,.157,.456),
                             (.125,.146,.441),(.129,.149,.42)]]
    faces=[]
    for i in range(len(rows)):
        j=(i+1)%len(rows)
        for u in range(20):
            v=(u+1)%20
            faces.append((20*i+u,20*i+v,20*j+v,20*j+u))
    p.add('deck',[point for row in rows for point in row],faces,True)
    # The backing walls are 430 mm behind the fixture centre. Seat the
    # shelf brackets in the partition and bridge the former 97 mm gap.
    p.box('chalk',0,-.253,.434,.45,.16,.39,True)
    p.box('chalk',0,-.253,.824,.468,.176,.023,True)
    p.pipe('iron',[(0,-.26,.44),(0,-.26,.279),(0,-.204,.222),(0,-.059,.222)],.029,True)
    p.rod('buff',(-.123,-.14,.418),(.123,-.14,.418),.014,True)
    for j in (-1,1):
        x=j*.143
        p.box('iron',x,-.417,.247,.044,.032,.238,True)
        p.box('iron',x,-.302,.405,.036,.235,.029,True)
        p.girder('iron',(x,-.41,.26),(x,-.204,.418),.028,.028,True)
        p.rod('buff',(j*.104,-.19,.434),(j*.104,-.115,.416),.014,True)
        p.rod('deck',(j*.173,.075,.397),(j*.173,.075,.423),.013,True)
