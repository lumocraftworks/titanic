"""Aft public room joinery. Keep attachments inside the existing circulation envelope."""
from math import pi, sin, cos
from fittings import Parts

def fittings236(q,batches,deck):
    start,end,door,_=q.court
    def piece(name,x,s,axis=(1,0)):
        return Parts(batches,'Detail.'+name+'236','after',(x,s,deck(x,s,'A')),axis)

    # Port only. Bowed architrave over the revolving drum. The inner
    # moulding and its projected cap stay above the existing door head.
    d=piece('Pediment',-door,start)
    for y,r,base,rise,radius in [(.112,.97,2.264,.294,.034),(.157,.97,2.264,.294,.018),
                                 (.125,.92,2.26,.218,.021)]:
        d.pipe('deck',[(r*cos(i*pi/24),y,base+rise*sin(i*pi/24)) for i in range(25)],radius,True)
    for k in [-1,1]:
        d.box('deck',k*.936,.106,2.221,.211,.198,.065,True)
        d.box('buff',k*.936,.114,2.282,.229,.203,.016,True)
    d.box('deck',0,.131,2.452,.105,.116,.147,True)

    hearth=q.publicA['hearth']
    d=piece('Fire',0,hearth)
    # Fire basket under the existing front bars, ash lip and side returns.
    for i in range(-7,8):
        d.rod('iron',(i*.066,.238,.149),(i*.066,.401,.149),.011,True,6)
    for k in [-1,1]:
        d.box('iron',k*.505,.316,.09,.043,.172,.314,True)
        d.rod('iron',(k*.505,.404,.086),(k*.505,.404,.443),.023,True)
        d.rod('buff',(k*.505,.404,.431),(k*.505,.404,.463),.032,True)
    d.box('iron',0,.339,.086,1.024,.197,.032,True)
    for i in range(13):
        x=(i-6)*.073
        z=.239+.031*cos(i*2.1)
        d.sweep('iron',[[(x+.064*f*cos(a*pi/3+.42*i),.313+.069*f*sin(a*pi/3+.42*i),h)
                         for a in range(6)] for h,f in [(.154,.72),(z,1),(z+.064,.45)]],True)
    for hand in [-1,1]:
        # Frame the pair of high arched panels without inventing their pictures.
        x=hand*1.65
        for j in [-1,1]:
            d.box('buff',x+j*.241,.157,1.068,.017,.03,.962,True)
        d.pipe('buff',[(x+.241*cos(i*pi/16),.157,2.03+.296*sin(i*pi/16)) for i in range(17)],.009,True)
        d.box('deck',x,.136,1.045,.599,.133,.056,True)
        for u in [hand*1.30,hand*2.0]:
            for j in [-1,0,1]:
                d.box('deck',u+j*.042,.192,1.041,.017,.019,1.58,True)
            for h,w in [(2.625,.18),(2.76,.238),(2.80,.263)]:
                d.box('deck',u,.144,h,w,.194,.036,True)

        for x in [4.04,7.871]:
            t=piece('Lattice',hand*x,start+.148,(-1,0))
            for j in [-1,1]:
                t.box('chalk',j*.699,.015,.195,.046,.065,2.247,True)
            for h in [.186,2.399]:
                t.box('chalk',0,.014,h,1.478,.078,.049,True)
        for s in q.courtTables:
            for X in [4.35,8.17]:
                x=hand*X
                t=piece('Band',x,s)
                for z,r in [(.694,.383),(.725,.406)]:
                    t.pipe('deck',[(r*cos(i*pi/12),r*sin(i*pi/12),z) for i in range(25)],.014,True,6)
                for j in [-1,1]:
                    # Join the legs below the seat. Rolled rails sweep from
                    # the front posts into the existing arched cane back.
                    c=piece('Cane',x,s+j*.762,(j,0))
                    for k in [-1,1]:
                        c.rod('deck',(k*.169,-.17,.17),(k*.169,.17,.17),.013,True,6)
                        c.rod('deck',(-.17,k*.169,.18),(.17,k*.169,.18),.013,True,6)
                        c.pipe('deck',[(k*u,v,h) for u,v,h in [
                            (.16,.154,.407),(.181,.169,.532),(.19,.16,.591),
                            (.197,.135,.613),(.212,.087,.625),(.28,0,.612)]],.017,True,6)
