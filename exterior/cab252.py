"""Removable fittings in the short C Deck pairs. See study 252."""
from math import sin, cos, tau
from fittings import Parts

def rack(part,D):
    # Over the lower without an upper. Omit at outer beds with sidelights.
    p=Parts(part.batches,'Rack252',part.section,part.origin,part.axis[:2])
    y=-D-.05
    for x in (-.65,0,.65):
        p.box('deck',x,y+.011,1.564,.043,.032,.326,True)
        p.box('deck',x,y+.144,1.635,.040,.276,.034,True)
        p.girder('deck',(x,y+.021,1.577),(x,y+.207,1.645),.022,.021,True)
        p.box('deck',x,y+.271,1.662,.036,.027,.128,True)
    for j in range(5):
        p.box('deck',0,y+.051+j*.043,1.665,1.334,.028,.021,True)
    for z in (1.665,1.789):
        p.box('deck',0,y+.271,z,1.337,.030,.027,True)
        for j in (-1,1):
            p.box('deck',j*.650,y+.148,z,.033,.248,.027,True)
    for j in range(-11,12):
        if j:p.rod('buff',(j*.054,y+.271,1.686),(j*.054,y+.271,1.794),.003,True,6)

def guard(part,L,D):
    # Gallery on a circular shelf, with mounting boss and arm on the stile.
    p=Parts(part.batches,'Guard252',part.section,part.origin,part.axis[:2])
    x,y=L-.073,.035
    p.rod('buff',(x,.148-D,1.439),(x,.174-D,1.439),.018,True,10)
    p.rod('buff',(x,.170-D,1.439),(x,y,1.439),.008,True,8)
    p.rod('buff',(x,y,1.444),(x,y,1.451),.048,True,16)
    rim=[(x+.045*cos(i*tau/16),y+.045*sin(i*tau/16),1.486) for i in range(16)]
    p.pipe('buff',rim+[rim[0]],.003,True,6)
    for u,v,z in rim[::2]:
        p.rod('buff',(u,v,1.449),(u,v,z),.0025,True,6)
