"""Olympic comparative workshop, around the retained G deck benches."""
from fittings import Parts
from math import sin, cos, tau

def tools(base,lathe):
    t=Parts(base.batches,'Lathe144' if lathe else 'Wheel144',base.section,base.origin)
    z=1.332
    def shaft(a,b,r,m='iron',x=0,h=z,n=20):
        t.rod(m,(x,a,h),(x,b,h),r,True,n)
    # Two equal pulleys and the straight runs of the overhead drive.
    for h in [z,1.94]:
        shaft(-1.34,-1.244,.113,'port',0,h)
        shaft(-1.35,-1.234,.055,'buff',0,h)
    for x in [-.113,.113]:
        t.box('deck',x,-1.292,z,.009,.073,1.94-z,True)
    # Common horizontal drive. Second station is 4.6 m aft and slightly higher.
    def bracket(y):
        t.box('iron',.31,y,.995,.05,.058,.95,True)
        t.box('iron',.166,y,1.907,.338,.054,.066,True)
        t.girder('port',(.31,y,1.616),(.068,y,1.907),.041,.037,True)
    if lathe:
        t.rod('iron',(0,-1.1,1.94),(0,-6.18,1.951),.032,True,12)
        shaft(-1.13,-.63,.164,'iron',0,1.94)
        for y in [-1.12,-.68]:
            shaft(y,y+.034,.179,'port',0,1.94)
            bracket(y)
    shaft(-1.56,-1.47,.066,'port',0,1.94)
    bracket(-1.515)
    shaft(-1.38,-.59 if lathe else -.29,.042)
    if not lathe:
        t.box('iron',0,-.692,.884,.364,.87,.081,True)
        for y in [-.96,-.425]:
            t.box('port',0,y,.965,.143,.092,.368,True)
            shaft(y-.066,y+.066,.083,'buff')
        for y,r in [(-1.132,.194),(-.29,.155)]:
            shaft(y-.055,y+.055,r,'chalk',n=32)
            shaft(y-.069,y+.069,.079,'port')
            shaft(y-.09,y+.09,.041,'buff',n=6)
            t.box('iron',-.273,y,1.26,.118,.172,.027,True)
            t.girder('iron',(-.075,-.96 if y<-.8 else -.425,1.073),(-.273,y,1.26),.034,.035,True)
        return
    # Lathe bed, twin ways, headstock and sliding tailstock.
    for y in [-.94,.96]:
        t.box('port',0,y,.884,.449,.29,.155,True)
    for x in [-.135,.135]:
        t.box('iron',x,.067,1.039,.086,2.45,.102,True)
    t.box('port',0,-.91,1.141,.383,.458,.234,True)
    shaft(-1.15,-.655,.103)
    shaft(-.667,-.559,.158,'buff',n=32)
    for i in range(3):
        a=tau*i/3
        t.girder('iron',(.047*cos(a),-.542,z+.047*sin(a)),(.149*cos(a),-.542,z+.149*sin(a)),.049,.05,True)
    t.box('port',0,.963,1.141,.36,.305,.191,True)
    shaft(.736,1.227,.086)
    shaft(.586,.76,.039,'buff')
    shaft(1.227,1.255,.124,'port')
    shaft(1.25,1.357,.018,'buff',.084)
    shaft(-.91,1.074,.021,'buff',-.203,1.076)
    for y in [-.91,1.074]:
        t.box('iron',-.192,y,1.033,.107,.059,.084,True)
    t.box('iron',-.042,.11,1.141,.517,.29,.077,True)
    t.box('port',-.04,.11,1.218,.27,.19,.084,True)
    t.box('buff',-.061,.11,1.302,.093,.112,.079,True)
    t.rod('port',(-.304,.11,1.17),(-.352,.11,1.17),.087,True,16)
