"""Inspection cuts through transverse bunkers and partial escape ladders, Study 51."""
from fittings import Parts
from doors29 import record,leaves
from skin import zone

def pockets(q,nav,batches,a,b,lane,offset,number):
    # Separate hinged coal doors inside the two watertight boundaries.
    s=(a+b)/2
    level='Pipe' if number==6 else 'ER'
    z=q.levels[level]
    h=q.crew37['height'] if number==6 else 5.63
    for sign in (-1,1):
        x=lane+sign*offset
        label='Bunker '+str(number)+(' port' if sign<0 else ' starboard')
        d=Parts(batches,'BunkerLeaf',zone(s),(x,s,z),(0,1))
        record(d,.94,1.96,label,'public')
        leaves[-1].update(level=level,turn=sign)
        d.box('port',0,0,0,.94,.052,1.96,True)
        for side in (-1,1):
            for u in [.18,1.73]:
                d.box('iron',0,side*.034,u,.91,.026,.082,True)
            d.rod('buff',(.33,0,.97),(.33,side*.1,.97),.026,True)
            d.rod('buff',(.33,side*.1,.97),(.18,side*.1,.97),.025,True)
        t=Parts(batches,'CoalPocket',zone(s),(x,s,z))
        def stop(u,v,l,r):
            nav['obstacles'].append([level,u,v,*sorted([x+sign*l,x+sign*r])])
        for u,v in [(a,s-.49),(s+.49,b)]:
            t.box('chalk',0,s-(u+v)/2,0,.08,v-u,h)
            stop(u,v,-.04,.04)
        t.box('chalk',0,0,2.03,.08,.98,h-2.03)
        length=3.58
        if number==6:
            nav['areas'].append([level,a+.31,b-.31,*sorted([lane,lane+sign*4.1])])
            for H in [-.09,h]:t.box('port',sign*length/2,0,H,length,b-a,.09)
            for u in [a,b]:t.box('chalk',sign*length/2,s-u,0,length,.08,h)
        # Limit the visitor to a cleared recess, leaving coal beyond it.
        stop(a,b,length-.62,length)
        t.box('iron',sign*(length-.05),0,0,.1,b-a,h)
        for j in range(6):
            v=(j-2.5)*.42
            t.box('port',sign*3.23,v,0,.57,.41,.48+.12*(j%3),True)
            t.girder('iron',(sign*2.97,v,.47),(sign*3.45,v,.89+.22*(j%3)),.39,.38,True)
        nav['plantWalks'].append([[lane,s,level],[x+sign*2.21,s,level]])

def ladders(q,nav,batches):
    # Keep the No. 5 starboard opening inboard of the pool shell.
    H=q.levels['Bunker']-q.levels['ER']
    for n,a,b,*_ in nav['boilerBanks']:
        direction=-1 if n==6 else 1
        s=b-1.12 if n==6 else a+1.06
        for sign in [-1,1]:
            x=sign*7.04
            landing=s+direction*1.07
            nav['ladders51'].append([n,x,s,landing])
            t=Parts(batches,'FiringLadder',zone(s),(x,s,q.levels['ER']))
            for j in (-1,1):
                u=j*.322
                t.box('iron',u,direction*.424,0,.057,.074,H+1.06)
                for k in range(3):
                    t.rod('port',(u,direction*.424,.33+2.44*k),
                          (u,direction*.59,.33+2.44*k),.034,True)
            for i in range(19):
                v=(i+1)*H/19
                t.rod('iron',(-.325,direction*.424,v),(.325,direction*.424,v),.023,True)
            nav['obstacles'].append(['ER',s-direction*.424-.04,s-direction*.424+.04,x-.36,x+.36])
            # Return rails at the hatch. Inspection stops before the full bunker.
            for j in (-1,1):
                for v in [-.58,.56]:
                    t.box('iron',j*.508,direction*v,H,.044,.044,1.047)
                for v in [.51,1.025]:
                    t.rod('iron',(j*.508,-.58,H+v),(j*.508,.58,H+v),.023)
            start,end=sorted([s+.62*direction,s+2.45*direction])
            nav['areas'].append(['Bunker',start+.04,end-.28,x-.52,x+.52])
            if direction<0:nav['areas'][-1][1:3]=[start+.28,end-.04]
            t.box('port',0,-direction*1.53,H-.116,1.72,1.84,.116)
            for side in [-1,1]:
                t.box('chalk',side*.84,-direction*.93,H,.06,3.04,2.11)
            t.box('iron',0,-direction*2.43,H,1.72,.055,2.11)
            t.box('chalk',0,direction*.58,H,1.72,.055,2.11)
            t.box('port',0,-direction*.93,H+2.11,1.72,3.04,.055)
            for v in [.45,.93,1.41,1.89]:
                t.box('port',0,-direction*2.38,H+v,1.65,.05,.067,True)
            nav['plantWalks'].append([[x,landing,'Bunker'],[x,s+direction*1.94,'Bunker']])
