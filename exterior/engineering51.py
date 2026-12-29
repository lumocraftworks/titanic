"""Rigid machinery below the orlop. Fitted dimensions and sources in Studies 51 and 60."""
from math import cos,sin,tau
from fittings import Parts
from skin import zone

LINE_RADIUS=26.25*.0254/2  # Wing line shaft, study 128.

def refrigeration(q,nav,batches):
    K=q.plant['limits'][0]
    level=q.levels['ER']
    nav['hall51']=[]
    from hall209 import engine,upper
    for station in (132.84,137.78):
        x=-10.35
        # Both split wheels face forward on Plate VIII. Rotate the whole set.
        d=Parts(batches,'HallDuplex',zone(station),(x,station,level),(-1,0))
        nav['hall51'].append([x,station,2,2.16])
        nav['obstacles'].append(['ER',station-2.24,station+2.24,x-1.08,x+1.08])
        engine(d)
    upper(q,batches)
    # Duplex brass-ended standby pump. Only the type and count are known.
    pump=Parts(batches,'HallStandby','after',(-12.77,135.31,level),(0,1))
    nav['obstacles'].append(['ER',134.52,136.10,-13.20,-12.34])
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
    # The passage follows the outboard side of the two beds.
    nav['plantWalks'].append([[-11.32,128.87,'ER'],[-11.32,129.78,'ER'],
                              [-11.89,129.78,'ER'],[-11.89,140.06,'ER']])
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
    import tunnel609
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
        radius=LINE_RADIUS if wing else tunnel609.CENTRE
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
        else:tunnel609.centre_run(d,point,M,end,nav)
        for t in [160,166.7,173.9,180,185.4,191.6,197.3,202.7,208.2,214.5]:
            if t>end or wing and t>185.5:continue
            u,y,z=point(t)
            d.rod('port',point(t-.21),point(t+.21),.426 if wing else .464,True,24)
            if t<201:
                # Keep the stool corners below the raking centre line.
                top=z-(.26 if wing else .30)
                d.box('port',u,y,base,.88,.54,top-base,True)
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
            elif not wing and 178<t<194:
                tunnel609.coupling(d,point,t)
            else:
                # Keep the fitted housings and the buried envelope beyond P.
                r=.305 if wing else (tunnel609.SLEEVE if t>210 else radius)
                d.rod('port',point(t+.71),point(t+.84),r+.095,True,24)
    tunnel609.partitions(q,nav,batches)
    import control624
    control624.install(q,nav,batches)
