"""Rigid machinery below the orlop. Fitted dimensions and sources in Studies 51 and 60."""
from math import cos,sin,tau
from fittings import Parts
from skin import zone

LINE_RADIUS=26.25*.0254/2  # Wing line shaft, study 128.

def refrigeration(q,nav,batches):
    K=q.plant['limits'][0]
    level=q.levels['ER']
    nav['hall51']=[]
    beds=(-6.04,-8.57)
    for x in beds:
        d=Parts(batches,'HallDuplex',zone(K),(x,K+1.24,level))
        nav['hall51'].append([x,K+1.24,2,1.78])
        nav['obstacles'].append(['ER',K+.21,K+2.27,x-.89,x+.89])
        d.box('port',0,0,0,1.76,2,.24,True)
        d.box('iron',0,0,.24,1.73,1.94,.25,True)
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
                d.rod('buff',(side*.76,y,.48),(side*.76,y,1.18),.101,True,12)
        d.rod('port',(-.86,.13,1.78),(.86,.13,1.78),.284,True,24)
        for u in [-.73,.73]:
            d.box('iron',u,.13,.49,.09,.13,1.12,True)
            d.rod('iron',(u-.044,.13,1.78),(u+.044,.13,1.78),.323,True,24)
        # Insulated evaporator recess above the surface feed heater.
        # Each evaporator pair retains its former centre above the heater.
        d=Parts(batches,'HallRecess',zone(K),(-6.22 if x==beds[0] else -8.48,K+1.24,level))
        d.box('chalk',0,0,5.23,2.26,2.19,.15,True)
        d.box('chalk',0,1.04,5.38,2.24,.11,1.47,True)
        for u in [-.53,.53]:
            d.rod('port',(u,-.78,5.85),(u,.91,5.85),.418,True,24)
            for y in [-.78,0,.84]:
                d.rod('iron',(u,y-.035,5.85),(u,y+.035,5.85),.459,True,24)
            d.pipe('buff',[(u,-.79,5.85),(u,-.94,5.85),(u,-.94,6.74)],.05,True)
        # Lower-deck return tank above each evaporator pair. Estimate the
        # number and size separately from the documented vertical ordering.
        t=Parts(batches,'BrineReturn',zone(K),d.origin)
        for u in [-1.045,1.045]:
            t.box('port',u,0,5.38,.08,1.94,2.63,True)
        t.box('port',0,0,8.01,2.22,2.05,.12,True)
        t.box('iron',0,0,8.13,1.97,1.7,.08,True)
        for j in [-1,1]:
            t.box('iron',j*.965,0,8.21,.04,1.7,.96,True)
            t.box('iron',0,j*.83,8.21,1.89,.04,.96,True)
            t.box('port',0,j*.83,9.17,2.01,.09,.055,True)
            t.box('port',j*.965,0,9.17,.09,1.6,.055,True)
            u=j*.53
            t.pipe('iron',[(u,-.94,6.74),(u,-.94,7.01),(u,-.69,7.26),(u,-.69,8.21)],.05,True)
            t.rod('port',(u,-.69,7.86),(u,-.69,7.98),.088,True,12)
    # Pump plinth and two common headers. Coordinates local to the rack,
    # positive y forward. Terminate the circuit stubs at the rack.
    rack=Parts(batches,'BrineRack',zone(K),(-6.28,K+2.65,level+5.23))
    rack.box('port',0,0,-.14,2.11,.91,.14,True)
    for u in [-.86,.86]:
        rack.girder('iron',(u,-.39,-.12),(u,.53,-.87),.09,.1,True)
        rack.girder('iron',(u,.53,-.87),(u,.53,0),.09,.11,True)
        rack.girder('iron',(u,.39,-.07),(u,1.55,-.07),.09,.14,True)
    for j,h in [(-1,1.13),(1,.38)]:
        rack.rod('iron',(-1.04,j*.34,h),(1.04,j*.34,h),.067,True,16)
        for u in [-1.04,-.65,0,.65,1.04]:
            rack.rod('port',(u-.03,j*.34,h),(u+.03,j*.34,h),.095,True,12)
    for i in range(3):
        d=Parts(batches,'BrinePump',zone(K),(-5.63-i*.65,K+2.65,level+5.23))
        d.box('port',0,0,0,.64,.86,.15,True)
        for h,r,H in [(.15,.22,.45),(.6,.055,.32),(.92,.171,.42)]:
            d.rod('iron',(0,0,h),(0,0,h+H),r,True,16)
        for j,h in [(-1,1.13),(1,.38)]:
            d.rod('iron',(0,0,h),(0,j*.34,h),.049,True)
            d.rod('port',(0,j*.23,h),(0,j*.275,h),.078,True,12)
    # Duplex brass-ended standby pump. Only the type and count are known.
    pump=Parts(batches,'HallStandby',zone(K),(-4.13,K+1.74,level))
    nav['obstacles'].append(['ER',K+1.28,K+2.20,-4.92,-3.34])
    pump.box('port',0,0,0,1.54,.84,.14,True)
    for y in [-.207,.207]:
        for a,b,r,m in [(-.68,-.16,.182,'iron'),(.24,.64,.157,'buff')]:
            pump.box('iron',(a+b)/2,y,.14,b-a,.19,.21,True)
            pump.rod(m,(a,y,.44),(b,y,.44),r,True,18)
            for u in [a,b]:
                pump.rod(m,(u-.026,y,.44),(u+.026,y,.44),r+.019,True,18)
                for i in range(8):
                    angle=i*tau/8
                    v=y+r*cos(angle)
                    z=.44+r*sin(angle)
                    pump.rod('port',(u-.04,v,z),(u+.04,v,z),.012,True,6)
        pump.rod('buff',(-.16,y,.44),(.24,y,.44),.032,True,12)
        for u in [.32,.56]:
            pump.rod('buff',(u,y,.55),(u,y,.76),.066,True,12)
    for u in [.32,.56]:
        pump.rod('buff',(u,-.36,.74),(u,.36,.74),.051,True,12)
    lane=sum(beds)/2
    nav['plantWalks'].append([[-7.33,122.57,'ER'],[lane,122.57,'ER'],[lane,K+.59,'ER']])
    nav['plantWalks'].append([[.45,121,'ER'],[-2.57,121,'ER'],[-2.57,122.57,'ER'],[-8,122.57,'ER']])

def tunnel_seal(batches,point,t,radius,keel):
    # Study 161. Inferred packing covers on the two faces of the
    # watertight partition. Follow the actual run, including its slope.
    d=Parts(batches,'Seal161',zone(t),(0,0,keel))
    for side in (-1,1):
        def at(offset,x=0,z=0):
            u,y,h=point(t+side*offset)
            return u+x,y,h+z
        for start,end,outer,mat in [(.05,.098,.503,'iron'),(.098,.177,.421,'port'),
                                    (.177,.208,.445,'iron'),(.208,.226,.373,'buff')]:
            n=32
            rows=[[at(depth,r*cos(tau*i/n),r*sin(tau*i/n)) for i in range(n)]
                  for depth,r in [(start,outer),(end,outer),(end,radius-.003),(start,radius-.003)]]
            faces=[]
            for j in range(4):
                for i in range(n):
                    a,b=j*n,((j+1)%4)*n
                    k=(i+1)%n
                    face=(a+i,a+k,b+k,b+i)
                    faces.append(face if side==1 else face[::-1])
            d.add(mat,sum(rows,[]),faces,True)
        for i in range(12):
            a=tau*(i+.5)/12
            x,z=.464*cos(a),.464*sin(a)
            d.rod('port',at(.098,x,z),at(.110,x,z),.031,True,12)
            d.rod('iron',at(.110,x,z),at(.142,x,z),.026,True,6)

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
        radius=LINE_RADIUS if wing else .343
        nav['runs51'].append([point(M),point(end),radius])
        for letter,_,t,_ in nav['plantGates'][-2:]:
            if letter=='N' or not wing:
                tunnel_seal(batches,point,t,radius,q.keel)
        d=Parts(batches,'ShaftRun','after',(0,0,q.keel))
        if wing:
            # End the line study inside the existing last exposed coupling.
            # Preserve the provisional buried core through to the sleeve.
            joint=180+.775
            d.rod('iron',point(M),point(joint),radius,True,32)
            d.rod('iron',point(joint),point(end),.305,True,24)
        else:d.rod('iron',point(M),point(end),radius,True,24)
        for t in [160,166.7,173.9,180,185.4,191.6,197.3,202.7,208.2,214.5]:
            if t>end or wing and t>185.5:continue
            u,y,z=point(t)
            d.rod('port',point(t-.21),point(t+.21),.426 if wing else radius+.121,True,24)
            if t<201:
                d.box('port',u,y,base,.88,.54,z-base-.26,True)
                for j in [-1,1]:
                    d.box('iron',u+j*.38,y,z-.05,.19,.47,.1,True)
                    for k in [-1,1]:
                        d.rod('buff',(u+j*.38,y+k*.15,z),(u+j*.38,y+k*.15,z+.14),.036,True,8)
                d.rod('buff',(u,y,z+.4),(u,y,z+.54),.068,True,12)
            if not wing and 178<t<201:
                # Plummer-block cap fixings, split flanges and local feed stubs.
                cap=Parts(batches,'Bearing122',zone(t),(u,t,q.keel+z))
                for j in (-1,1):
                    cap.box('iron',j*.413,0,.05,.154,.47,.028,True)
                    cap.box('port',j*.413,0,-.078,.154,.47,.028,True)
                    for k in (-1,1):
                        for lo,hi,r,n in [(.078,.089,.061,16),(.089,.128,.052,6)]:
                            cap.rod('buff',(j*.38,k*.15,lo),(j*.38,k*.15,hi),r,True,n)
                    # Paired water connections end at unions on the casing.
                    cap.rod('iron',(j*.32,0,.26),(j*.452,0,.26),.036,True,12)
                    cap.rod('buff',(j*.438,0,.26),(j*.487,0,.26),.05,True,6)
                for lo,hi,r,n in [(.473,.496,.09,16),(.54,.584,.061,6),(.584,.633,.032,12)]:
                    cap.rod('buff',(0,0,lo),(0,0,hi),r,True,n)
            if wing and t<=180:
                # Leave the joint seam visible around a reduced central boss.
                d.rod('iron',point(t+.744),point(t+.806),.369,True,32)
                for lo,hi in [(.71,.771),(.779,.84)]:
                    d.rod('port',point(t+lo),point(t+hi),.445,True,32)
                for j in range(12):
                    a0=tau*j/12
                    def stud(offset):
                        xx,yy,zz=point(t+offset)
                        return (xx+.402*cos(a0),yy,zz+.402*sin(a0))
                    for lo,hi in [(.682,.712),(.838,.868)]:
                        d.rod('buff',stud(lo),stud(hi),.025,True,6)
            else:
                r=.305 if wing else radius
                d.rod('port',point(t+.71),point(t+.84),r+.095,True,24)
