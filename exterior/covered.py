"""Shelter deck promenade ports. The outer skin is split in build.py."""
from fittings import Parts

def reveals(q,batches,deck,curve):
    for side in [-1,1]:
        edge=Parts(batches,'CoveredLights','after',(0,0,0))
        trim=Parts(batches,'Detail.LightRims','after',(0,0,0))
        for s in q.coveredLights:
            def point(t,h,d=0):
                x=curve(s+t)
                return (side*(x+d),-s-t,deck(x,s+t)+h)
            corners=[(-.39,1.33),(.39,1.33),(.39,2.19),(-.39,2.19)]
            for (a,b),(c,e) in zip(corners,corners[1:]+corners[:1]):
                edge.girder('port',point(a,b,-.046),point(c,e,-.046),.093,.033,True)
                edge.rod('iron',point(a,b),point(c,e),.029,True,6)
                edge.rod('chalk',point(a,b,-.092),point(c,e,-.092),.032,True,6)
                if b==e==1.33:continue
                for i in range(6):
                    t=(i+.5)/6
                    u,h=a+t*(c-a),b+t*(e-b)
                    trim.rod('port',point(u,h,.021),point(u,h,.042),.017,True,6)
