"""Rigid machinery below the orlop. Fitted dimensions and sources in Study 51."""
from math import cos,sin,tau
from fittings import Parts
from skin import zone

def refrigeration(q,nav,batches):
    K=q.plant['limits'][0]
    level=q.levels['ER']
    nav['hall51']=[]
    for x in [-6.22,-8.48]:
        d=Parts(batches,'HallDuplex',zone(K),(x,K+1.24,level))
        nav['hall51'].append([x,K+1.24,2,2])
        nav['obstacles'].append(['ER',K+.21,K+2.27,x-1,x+1])
        d.box('port',0,0,0,1.96,2,.24,True)
        d.box('iron',0,0,.24,1.84,1.94,.25,True)
        for h in [.28,.36,.44]:
            d.rod('buff',(-.86,-.976,h),(.86,-.976,h),.027,True)
        # Two independently driven horizontal units on each bed.
        for side in [-1,1]:
            u=side*.43
            def barrel(y,Y,r,m):
                d.rod(m,(u,y,.89),(u,Y,.89),r,True,24)
            for y,Y,r in [(-.91,-.39,.251),(.32,.86,.315)]:
                barrel(y,Y,r,'port')
                for v in [y,Y]:
                    barrel(v-.035,v+.035,r+.045,'iron')
                    for i in range(10):
                        a=i*tau/10
                        X=u+(r+.018)*cos(a)
                        h=.89+(r+.018)*sin(a)
                        d.rod('buff',(X,v-.056,h),(X,v+.056,h),.016,True,6)
                d.box('iron',u,(y+Y)/2,.49,.44,Y-y,.21,True)
            barrel(-.4,.33,.061,'buff')
            for j in [-1,1]:
                d.rod('port',(u+j*.15,-.39,.78),(u+j*.15,.34,.78),.025,True)
            d.pipe('buff',[(u,-.58,1.1),(u,-.58,1.39),(u,.75,1.39),(u,.75,1.16)],.043,True)
            for y in [-.66,.57]:
                d.rod('buff',(side*.836,y,.48),(side*.836,y,1.18),.101,True,12)
        d.rod('port',(-.9,.13,1.78),(.9,.13,1.78),.284,True,24)
        for u in [-.73,.73]:
            d.box('iron',u,.13,.49,.09,.13,1.12,True)
            d.rod('iron',(u-.044,.13,1.78),(u+.044,.13,1.78),.323,True,24)
        # Insulated evaporator recess above the surface feed heater.
        d.box('chalk',0,0,5.23,2.24,2.19,.15,True)
        d.box('chalk',0,1.04,5.38,2.24,.11,1.47,True)
        for u in [-.53,.53]:
            d.rod('port',(u,-.78,5.85),(u,.91,5.85),.418,True,24)
            for y in [-.78,0,.84]:
                d.rod('iron',(u,y-.035,5.85),(u,y+.035,5.85),.459,True,24)
            d.pipe('buff',[(u,-.79,5.85),(u,-.94,5.85),(u,-.94,6.74)],.05,True)
    for i in range(3):
        d=Parts(batches,'BrinePump',zone(K),(-5.63-i*.65,K+2.74,level+5.23))
        d.box('port',0,0,0,.64,.86,.15,True)
        for h,r,H in [(.15,.22,.45),(.6,.055,.32),(.92,.171,.42)]:
            d.rod('iron',(0,0,h),(0,0,h+H),r,True,16)
        d.pipe('buff',[(0,0,.38),(0,.34,.38),(0,.34,.76)],.067,True)
    nav['plantWalks'].append([[.45,121,'ER'],[-2.57,121,'ER'],[-2.57,122.57,'ER'],[-8,122.57,'ER']])

def shafts(q,nav,batches):
    M=q.plant['limits'][2]
    base=q.levels['ER']-q.keel
    nav['runs51']=[]
    for x,a,h,X,b,H in nav['plant']['shaftLines']:
        wing=bool(x)
        s,off,rise=q.screws['wing' if wing else 'centre'][:3]
        end=210 if wing else 217
        target=off if x>0 else -off
        def point(t):
            f=(t-M)/(s-M)
            return (X+(target-X)*f,-t,H+(rise-H)*f)
        radius=.305 if wing else .343
        nav['runs51'].append([point(M),point(end),radius])
        d=Parts(batches,'ShaftRun','after',(0,0,q.keel))
        d.rod('iron',point(M),point(end),radius,True,24)
        for t in [160,166.7,173.9,180,185.4,191.6,197.3,202.7,208.2,214.5]:
            if t>end or wing and t>185.5:continue
            u,y,z=point(t)
            d.rod('port',point(t-.21),point(t+.21),radius+.121,True,24)
            if t<201:
                d.box('port',u,y,base,.88,.54,z-base-.26,True)
                for j in [-1,1]:
                    d.box('iron',u+j*.38,y,z-.05,.19,.47,.1,True)
                    for k in [-1,1]:
                        d.rod('buff',(u+j*.38,y+k*.15,z),(u+j*.38,y+k*.15,z+.14),.036,True,8)
                d.rod('buff',(u,y,z+.4),(u,y,z+.54),.068,True,12)
            d.rod('port',point(t+.71),point(t+.84),radius+.095,True,24)
