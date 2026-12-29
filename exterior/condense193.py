"""Auxiliary condenser and service flats at K. See study 193."""
from fittings import Parts

def inlet(base):
    # Compare the long neck on the main units. Stop at the local flange.
    d=Parts(base.batches,'Neck193',base.section,base.origin,(base.axis.x,base.axis.y))
    def rectangle(z,u,v):
        return [(u*i,v*j,z) for i,j in [(1,1),(-1,1),(-1,-1),(1,-1)]]
    d.sweep('port',[rectangle(z,u,v) for z,u,v in [
        (3.057,1.36,.415),(3.203,1.36,.333),(3.722,1.36,.333)]],True)
    for z in (3.195,3.704):
        d.box('iron',0,0,z,2.816,.764,.048,True)
    for j in range(-2,3):
        x=j*.68
        d.box('iron',x,0,3.243,.044,.728,.461,True)
        for k in [-1,1]:
            d.rod('buff',(x,k*.348,3.752),(x,k*.348,3.783),.018,True,6)
    # Strengthen the two saddles beneath the pear-shaped shell.
    for k in [-1,1]:
        x=k*1.04
        d.box('iron',x,0,.16,.237,1.385,.034,True)
        for j in [-1,1]:
            d.girder('port',(x,j*.623,.217),(x,j*.481,1.06),.089,.07,True)
            for i in [-1,1]:
                u=x+i*.086
                d.rod('buff',(u,j*.662,.194),(u,j*.662,.23),.019,True,6)

def flat(q,batches):
    # K is in the amidships streaming zone. Use the same datum as the
    # combined engine room floor in PlantPlatforms.
    K=q.plant['limits'][0]
    t=Parts(batches,'Girders193','amidships',(0,K,q.levels['ER']))
    lower=q.keel+q.plant['tank']-q.levels['ER']
    for hand in [-1,1]:
        for a in (.48,1.37,2.53):
            for z in [-.135,-.339]:
                t.box('iron',hand*6.22,-a,z,6.27,.172,.020,True)
            t.box('port',hand*6.22,-a,-.319,6.27,.021,.184,True)
            for u in (3.47,5.395,7.08,9.12):
                x=hand*u
                t.box('iron',x,-a,-.367,.21,.164,.028,True)
                t.rod('port',(x,-a,lower+.036),(x,-a,-.367),.072,True,12)
                t.box('iron',x,-a,lower,.246,.242,.036,True)
                for i in [-1,1]:
                    for j in [-1,1]:
                        p,y=x+i*.091,-a+j*.09
                        t.rod('buff',(p,y,lower+.036),(p,y,lower+.062),.016,True,6)
