"""N and O local controls, forward side. Dimensions are adjustable fits."""
from math import cos,sin,tau
from fittings import Parts
from skin import zone
from doors29 import leaves

OFFSET=.79
DEPTH=.23
ARM=.17

def install(q,nav,batches):
    for letter,x,s,w in nav['plantGates']:
        if letter not in ('N','O'):continue
        u=x-OFFSET
        gate=next(d for d in leaves if d['family']=='PlantGate' and d['label']=='Bulkhead '+letter)
        gate['control624']=[u,s-.18]
        d=Parts(batches,'ShaftControl624',zone(s),(u,s,q.levels['ER']))
        nav['obstacles'].append(['ER',s-DEPTH,s-.065,u-.23,u+.23])
        # Casting sits on the forward face of the fitted 130 mm partition.
        d.box('iron',0,.08,.79,.46,.03,1.22,True)
        for side in [-1,1]:
            for h in (.84,1.43,1.96):
                d.rod('port',(side*.193,.095,h),(side*.193,.114,h),.019,True,6)
        # Reopening crank and free grip. Keep a full circle below the release.
        d.rod('port',(0,.095,1.10),(0,.125,1.10),.104,True,12)
        d.rod('iron',(0,.125,1.10),(0,.16,1.10),.043,True)
        d.girder('iron',(0,.144,1.10),(-ARM,.144,1.10),.03,.046,True)
        d.rod('port',(-ARM,.123,1.10),(-ARM,DEPTH,1.10),.023,True)
        d.rod('buff',(-ARM,.16,1.10),(-ARM,DEPTH-.004,1.10),.029,True)
        # Separate clutch lever. No linkage routed through the blind pocket.
        d.rod('port',(-.09,.095,1.47),(-.09,.166,1.47),.049,True)
        d.girder('iron',(-.09,.139,1.47),(.16,.139,1.39),.028,.032,True)
        d.rod('buff',(.16,.121,1.39),(.16,.23,1.39),.022,True)
        # Local warning gong and striker, static.
        d.rod('iron',(0,.095,1.81),(0,.129,1.81),.04,True)
        d.sweep('buff',[[(r*cos(j*tau/12),y,1.81-r*sin(j*tau/12))
                         for j in range(12)] for y,r in
                         ((.129,.133),(.153,.133),(.193,.103),(.21,.046))],True)
        d.rod('iron',(0,.21,1.81),(0,.23,1.81),.02,True,6)
        d.rod('port',(.16,.095,1.69),(.16,.144,1.69),.02,True)
        d.rod('iron',(.16,.144,1.69),(.16,.144,1.81),.009,True,6)
        d.rod('port',(.16,.144,1.79),(.16,.144,1.83),.018,True)
