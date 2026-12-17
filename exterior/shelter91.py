"""Twin bitts on the shelter deck, Read Fig. 3. See docs/sprint91.md."""
from math import cos,sin,tau
from fittings import Parts

def bitts(batches,deck,nav):
    for station,offset,slope in [(-22.90,4.43,.29),(-32.10,1.08,.36)]:
        pitch=.40 if station<-30 else .54
        for hand in [-1,1]:
            x=offset*hand
            d=Parts(batches,'ShelterBitts91','bow',(x,station,deck(x,station,'L')),
                    (hand*slope,-1))
            d.box('iron',0,0,-.059,2*pitch+.69,.68,.163,True)
            d.box('port',0,0,.104,2*pitch+.64,.64,.048,True)
            for u in [-pitch,pitch]:
                profile=[(.146,.271),(.21,.271),(.26,.208),(.71,.208),
                         (.748,.253),(.806,.253),(.831,.208)]
                d.sweep('iron',[[(u+r*cos(tau*i/20),r*sin(tau*i/20),z)
                                for i in range(20)] for z,r in profile],True)
                d.rod('port',(u,0,.829),(u,0,.851),.146,True,16)
                for i in range(6):
                    t=tau*i/6
                    v,w=u+.107*cos(t),.107*sin(t)
                    d.rod('iron',(v,w,.85),(v,w,.865),.013,True,6)
                for side in [-1,1]:
                    d.girder('iron',(u+side*.206,0,.288),(u+side*.304,0,.147),.054,.042,True)
                    for k in [-1,1]:
                        v,w=u+.247*side,k*.245
                        d.rod('iron',(v,w,.15),(v,w,.185),.038,True)
                        d.rod('port',(v,w,.183),(v,w,.209),.024,True,6)
                # Split the sloping footprint into two reservations.
                cx=x+d.axis.x*u
                s=station-d.axis.y*u
                nav['obstacles'].append(['L',s-.50,s+.50,cx-.445,cx+.445])
