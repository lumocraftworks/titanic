"""Static machinery study. Rigid heights above keel, positive stations aft."""
from math import cos,sin,tau
from fittings import Parts

def install(q,nav,batches):
    cfg=q.plant
    K,L,M=cfg['limits']
    base=q.keel
    bottom=q.levels['ER']-base
    top=q.levels['EP']-base
    floor=cfg['tank']
    def part(name):
        return Parts(batches,'Plant'+name,'after',(0,0,base))
    def block(x,s,w,l,level='ER'):
        nav['obstacles'].append([level,s-l/2,s+l/2,x-w/2,x+w/2])
    def plate(t,x,a,b,z,w,h,m='port'):
        t.box(m,x,-(a+b)/2,z,w,b-a,h,True)
    def shaft(t,x,s,z,length,r,m='iron',n=20):
        t.rod(m,(x,-s+length/2,z),(x,-s-length/2,z),r,True,n)
    def rail(t,x,a,b,z):
        count=max(1,round(abs(b-a)/1.18))
        for i in range(count+1):
            y=-a-(b-a)*i/count
            t.rod('iron',(x,y,z),(x,y,z+1.04),.023,True)
        for h in [.51,1.025]:t.rod('buff',(x,-a,z+h),(x,-b,z+h),.025,True)
        plate(t,x,min(a,b),max(a,b),z,.043,.103)
    t=part('Frames')
    nav['plant']={'bores':[],'shaftLines':[]}
    nav['areas'].append(['ER',K,M,-9.6,9.6])
    # 504. Recess the casing beneath the locker passage ahead of M.
    step=156.40
    plate(t,0,step,M,11.21,21,.09,'chalk')
    plate(t,0,step-.09,step,11.21,12,2.46,'chalk')
    from machinery48 import build as machinery,OFFSETS
    machinery(q,nav,batches)
    from wings201 import ENDS,TOP,FORE573,CAP573,install as wing_install
    wing_install(q,nav,batches)
    for hand in (-1,1):
        for s,offset in zip([K,L,M],OFFSETS[-3:]):
            for k in range(1,8):
                if abs(hand*k*1.31-offset)<.72:continue
                # The K and L webs project 90 mm from the bulkhead faces.
                if s in (K,L) and k<=2:block(hand*k*1.31,s,.12,.32)
                plate(t,hand*k*1.31,s-.22 if s==M else s-.16,s if s==M else s+.16,floor,.12,9.29 if s==M else 11.65)
    for a,b,pitch in [(K,L,6*.3048),(L,M,9*.3048)]:
        plate(t,0,a,b,floor-.12,20.8,.12)
        # The turbine casing is narrower above the side flats. Keep the
        # lower machinery envelope and recess both shoulders below F.
        turbine=a==L
        width=12 if turbine else 21
        frame=8.98 if turbine else 11.73
        _,u0,u1,_=q.shop49
        fore,aft=u0-1.26,u1+1.26
        if turbine:
            import turbine565
            turbine565.lid(t,plate,a,min(b,step))
        else:
            for start,stop,hull in [(a,fore,width),(fore,aft,18.16),(aft,138.58,width),(140.84,b,width)]:
                plate(t,0,start,stop,13.55,hull,.11,'chalk')
        for hand in [-1,1]:
            if not turbine:
                plate(t,hand*6.8,138.58,140.84,13.55,7.4,.11,'chalk')
            if turbine:
                plate(t,hand*8.16,a,M-.14,10.93,4.32,.1,'chalk')
                plate(t,hand*5.97,a,step,10.93,.06,2.62,'chalk')
            # Step the casing inboard for the two F/G ladderways.
            spans=[(a,b,frame+.09)] if turbine else [(a,fore,frame+.09),(fore,aft,8.84-floor),(aft,b,frame+.09)]
            for start,stop,height in spans:
                # Plate VIII shows auxiliaries outboard of the main engines.
                line=0 if turbine else ENDS[hand]
                if start<line:
                    hi=min(stop,line)
                    low=min(hi,FORE573) if hand<0 else hi
                    if start<low:
                        plate(t,hand*10.25,start,low,TOP,.13,height+floor-TOP,'chalk')
                    if hi>low and height+floor>CAP573+.001:
                        plate(t,hand*10.25,max(start,low),hi,CAP573,.13,height+floor-CAP573,'chalk')
                if stop>line:
                    plate(t,hand*10.25,max(start,line),stop,floor,.13,height,'chalk')
            for i in range(1,int((b-a)/pitch)+1):
                u=a+i*pitch
                if not turbine and u<ENDS[hand]:
                    cap=8.84 if fore-.16<u<aft+.16 else floor+frame
                    sill=CAP573 if hand<0 and u>FORE573 else TOP
                    if cap>sill+.001:
                        plate(t,hand*9.94,u-.082,u+.082,sill,.63,cap-sill)
                        plate(t,hand*9.63,u-.16,u+.16,sill,.095,cap-sill)
                    if cap>13:plate(t,hand*width*.24,u-.09,u+.09,13.28,width*.48,.28)
                    continue
                if not turbine and fore-.16<u<aft+.16:
                    plate(t,hand*9.94,u-.082,u+.082,floor,.63,8.84-floor)
                    continue
                t.box('port',hand*9.94,-u,floor,.63,.164,frame,True)
                t.box('port',hand*9.63,-u,floor,.095,.32,frame,True)
                t.box('port',hand*width*.24,-u,10.93 if turbine and u>step else 13.28,width*.48,.18,.28,True)
    # Engine feet, columns and visible cylinder covers.
    e=part('Main')
    r=cfg['stroke']/2
    span=cfg['centres']
    first,last=span[0]-1.89,span[-1]+1.89
    plating=part('Platforms')
    plate(plating,0,K,K+1.55,bottom-.115,6.14,.115)
    plate(plating,0,K+1.55,M,bottom-.115,5.32,.115)
    # Study 193. Continue the raised plating below the feed filters,
    # auxiliary condenser and both pumps. Keep the frame at K + 6 ft clear.
    from condense193 import flat
    flat(q,batches)
    for hand in [-1,1]:
        end=first if hand<0 else 122.94
        for a,b,inner in [(K+.17,K+1.55,3.07),(K+1.55,end,2.66)]:
            plate(plating,hand*(inner+9.46)/2,a,b,bottom-.115,9.46-inner,.115)

    from engineering51 import refrigeration,shafts,LINE_RADIUS
    refrigeration(q,nav,batches)
    for hand in (-1,1):
        X=hand*cfg['wing']
        z=q.screws['wing'][2]
        block(X,(first+last)/2,5.72,last-first)
        start=first if hand<0 else 122.94
        line=ENDS[hand]
        # Allow for the wheel ahead of the first engine foot.
        block(X,first-.12,3.05,.24)
        block(hand*5.28,(start+line)/2,5.44,line-start)
        block(hand*6.11,(line+L)/2,7.1,L-line)

        # The port flat has individual bed collisions and a service lane.

        plate(e,X,first,last,floor,5.64,.24)
        plate(e,X,first,last,z-.42,5.55,.33)
        for j in [-1,1]:
            plate(e,X+j*2.37,first,last,floor+.24,.39,z-.66-floor)
            plate(e,X+j*2.07,first,last,9.68,.58,.29)
        # Straight line from last crank to current project screw centre.
        end,off,rise=q.screws['wing'][:3]
        X2=X+(hand*off-X)*(M-last)/(end-last)
        nav['plant']['shaftLines'].append([X,last,z,X2,M,rise])
        e.rod('iron',(X,-last,z),(X2,-M,z),LINE_RADIUS,True,32)
        for s in [last+.38,L,144,153,M-.45]:
            x=X+(X2-X)*(s-last)/(M-last)
            shaft(e,x,s,z,.29,.49,'port')
            t.box('port',x,-s,floor,.89,.58,z-floor-.28,True)
        for i,(s,inches) in enumerate(zip(span,[97,54,84,97])):
            bore=inches*.0254
            nav['plant']['bores'].append([X,s,inches])
            radius=bore/2+.231
            # Outer casting and separate flanged covers.
            for h,H,R,m in [(9.77,.25,radius+.11,'port'),(10.02,2.91,radius,'port'),
                            (12.93,.113,radius+.081,'iron'),(13.043,.105,radius,'port'),
                            (13.148,.094,radius*.78,'port'),(13.242,.092,.25,'buff')]:
                e.rod(m,(X,-s,h),(X,-s,h+H),R,True,24)
            for k in range(18):
                a=k*tau/18
                x=X+radius*cos(a);y=-s+radius*sin(a)
                e.rod('buff',(x,y,13.031),(x,y,13.13),.042,True,6)
            e.box('port',X,-s,9.618,4.51,1.58,.211,True)
            for j in [-1,1]:
                for k in range(5):
                    e.box('iron',X+j*1.86,-s+(k-2)*.31,9.732,.095,.087,.34,True)
            # Split support columns around the guide and crosshead.
            for j in [-1,1]:
                x=X+j*2.17
                for k in [-1,1]:
                    e.girder('port',(x,-s+k*1.31,z-.13),(X+j*1.54,-s+k*.21,9.807),.396,.447,True)
                    t.box('iron',x,-s+k*1.31,z-.26,.71,.75,.24,True)
                e.girder('chalk',(X+j*.61,-s,5.59),(X+j*.61,-s,9.7),.15,.32,True)
                e.box('port',X+j*.61,-s,5.54,.24,.71,.17,True)
            # Static crank phases are illustrative. The throw is half the stroke.
            a=(0,1,3,2)[i]*tau/4*hand
            pin=X+r*cos(a);height=z+r*sin(a)
            shaft(e,pin,s,height,1.06,.254,'buff')
            for j,stop in [(-1,first if i==0 else (span[i-1]+s)/2),
                           (1,last if i==3 else (span[i+1]+s)/2)]:
                y=-s-j*.53
                e.girder('iron',(X,y,z),(pin,y,height),.52,.23,True)
                shaft(e,X,(s+j*.53+stop)/2,z,abs(stop-s)-.53,.309)
                shaft(e,X,s+j*1.28,z,.54,.527,'port')
            h=height+(3.78**2-(pin-X)**2)**.5
            e.rod('chalk',(pin,-s,height),(X,-s,h),.133,True,12)
            e.box('iron',X,-s,h-.24,1.21,.53,.48,True)
            e.rod('buff',(X,-s,h),(X,-s,9.92),.106,True,12)
            shaft(e,pin,s,height,.42,.42,'port')
            x=X-hand*2.336
            shaft(e,x,s,11.46,2.65,.564,'iron')
            for j in [-1,1]:shaft(e,x,s+j*1.18,11.46,.115,.673,'buff')
            e.rod('port',(X,-s,11.75),(x,-s,11.75),.278,True)
        for u,v in zip(span,span[1:]):
            shaft(e,X-hand*2.336,(u+v)/2,11.46,v-u-2.41,.428,'port')
        for h in [3.91,4.89]:
            e.rod('buff',(X+hand*2.57,-first,h),(X+hand*2.57,-last,h),.136,True)
    # Plate VII (1911). Longitudinal projection only. Side and tread fittings reconstructed.
    flights=[cfg['stair'],cfg['stairAft']]
    start,end=125.78,last+.5
    nav['areas'].append(['EP',start,end-.26,-2.14,2.14])
    edge=start
    for i,(x,a,b,w) in enumerate(flights):
        if i==0:nav['stairs'].append(['Engine gallery','ER','EP',x,a,b,w])
        cut=a+.87
        plate(plating,0,edge,cut,top-.133,4.64,.133)
        left,right=x-w/2-.045,x+w/2+.045
        for lo,hi in [(-2.32,left),(right,2.32)]:
            plate(plating,(lo+hi)/2,cut,b,top-.133,hi-lo,.133)
        edge=b
        for j in [-1,1]:
            X=x+j*w/2
            rail(plating,X,a-.22,a,bottom)
            for h in [.5,1.027]:
                plating.rod('buff',(X,-a,bottom+h),(X,-b,top+h),.029,True)
            plating.girder('iron',(X,-a,bottom),(X,-b,top),.122,.169,True)
            block(X,(a+b-.22)/2,.081,b-a+.22)
            rail(plating,X+j*.063,cut,b,top)
            block(X+j*.063,(cut+b)/2,.06,b-cut,'EP')
        block(x,cut,w+.16,.06,'EP')
        for h in [.51,1.025]:
            plating.rod('buff',(left-.018,-cut,top+h),(right+.018,-cut,top+h),.025,True)
        count=16
        for j in range(count):
            h=bottom+(top-bottom)*(j+1)/count
            s=a+(b-a)*(j+.5)/count
            plating.box('port',x,-s,h-.045,w,(b-a)/count+.01,.045,True)
            if j%4==0:
                for k in [-1,1]:
                    plating.rod('iron',(x+k*w/2,-s,h-.148),(x+k*w/2,-s,h+.927),.019,True)
    plate(plating,0,edge,end,top-.133,4.64,.133)
    for sign in [-1,1]:
        plate(plating,sign*2.09,start,end,top-.367,.176,.266,'iron')
        for u in [start+.29,129.42,134.12,end-.29]:
            X=sign*2.09
            plating.box('port',X,-u,bottom,.155,.194,top-bottom-.216,True)
            plating.box('iron',X,-u,bottom,.34,.32,.14,True)
            block(X,u,.348,.324)
            for k in [-1,1]:
                if start<u+k*1.04<end:
                    plating.girder('port',(X,-u,top-1.34),(X,-u-k*1.04,top-.28),.116,.112,True)
            if sign==1:plating.box('port',0,-u,top-.31,4.36,.157,.213,True)
        rail(plating,sign*2.25,start,end,top)
    for u in [start,end]:
        for h in [.51,1.02]:plating.rod('buff',(-2.28,-u,top+h),(2.28,-u,top+h),.026,True)
        for X in [-2.28,0,2.28]:plating.rod('iron',(X,-u,top),(X,-u,top+1.05),.024,True)
    from return100 import exhaust,valves
    # Separate low pressure turbine, pear-shaped condensers and pump groups.
    t=part('Turbine')
    s=cfg['turbine']
    z=cfg['centreRise']
    end=q.screws['centre'][0]
    rear=z+(q.screws['centre'][2]-z)*(M-s)/(end-s)
    nav['plant']['shaftLines'].append([0,s,z,0,M,rear])
    shafts(q,nav,batches)
    from tunnel609 import CENTRE
    t.rod('iron',(0,-s,z),(0,-M,rear),CENTRE,True,32)
    plate(plating,0,L,M,bottom-.11,9.48,.11)
    block(0,(s-5.64+M-1.46)/2,7.12,M-s+5.64-1.46)
    block(0,M-.73,5.24,1.46)
    for hand in [-1,1]:
        block(hand*7.23,(L+M)/2,5.18,M-L)
        plate(t,hand*1.62,s-4.32,s+4.32,floor,.41,1.32)
        for k in range(-3,4):
            t.girder('port',(hand*2.81,-s+k*1.23,floor),(hand*1.62,-s+k*1.23,3.35),.227,.269,True)
        plate(t,hand*2.51,s-3.92,s+3.92,z,.168,.208,'iron')
        for k in range(-13,14):
            t.rod('buff',(hand*2.51,-s+k*.28,z+.18),(hand*2.51,-s+k*.28,z+.31),.046,True,6)
        x=hand*7.31
        # Sections follow fig. 51. Outline points in height bands.
        rows=[(4.114,.63),(4.83,1.147),(6.15,1.86),(8.25,2.08),(9.4,1.83),(10.27,.85),(10.38,.15)]
        contour=rows+[(h,-r) for h,r in reversed(rows)]
        t.sweep('port',[[(x+dx,-s+u,h) for h,dx in contour] for u in [-3.66,3.66]],True)
        for u in [-3.64,0,3.64]:
            t.pipe('iron',[(x+dx,-s+u,h) for h,dx in contour+contour[:1]],.08,True)
        # Reserve the middle row for the S100 cooling-water collar.
        for k in [-2,-1,1,2]:
            for j in range(-1,2):
                a=x+j*.57
                h=7.4+k*.766
                shaft(t,a,s-3.68,h,.145,.203,'iron',12)
                shaft(t,a,s-3.76,h,.087,.133,'buff',12)
        exhaust(q,batches,hand)
        for k in [-1,1]:
            t.box('port',x,-s+k*2.95,floor,1.7,.293,2.55,True)
    from aux49 import build as auxiliaries
    auxiliaries(q,nav,batches)
    valves(q,nav,batches)
    from plant50 import build as distilling
    distilling(q,nav,batches)
    from services64 import mains
    mains(q,nav,batches)
    from services68 import steam
    steam(q,batches)
    from starting72 import install as instruments
    instruments(q,nav,batches)
    for u,R,length in [(0,2.48,7.76),(-4.166,1.6,.85),(4.166,1.6,.85),(-4.82,.88,.78),(4.82,.88,.78)]:
        shaft(t,0,s+u,z,length,R,'port',32)
        for j in [-1,1]:shaft(t,0,s+u+j*(length/2-.06),z,.124,R+.098,'iron',32)
    # Workshop views 54 and 58. Casing ribs and the valve chest are external.
    for j in [-1,1]:
        for u in [1.04,2.02,2.86,3.58]:
            shaft(t,0,s+j*u,z,.091,2.542,'port',32)
        for u,radius in [(3.917,2.31),(4.636,1.435),(5.255,.75)]:
            for k in range(24):
                a=k*tau/24
                shaft(t,radius*cos(a),s+j*u,z+radius*sin(a),.132,.052,'buff',6)
        for k in range(12):
            a=k*tau/12
            t.girder('port',(.71*cos(a),-s-j*5.22,z+.71*sin(a)),
                     (1.445*cos(a),-s-j*4.51,z+1.445*sin(a)),.092,.135,True)
        shaft(t,0,s+j*5.236,z,.164,.5,'port')
    # Bearing housing and capped fore journal.
    shaft(t,0,s-5.397,z,.208,.329,'iron')
    shaft(t,0,s-5.521,z,.057,.244,'buff')
    t.box('port',0,-s+5.338,floor,1.072,.56,z-floor-.29,True)
    for hand in [-1,1]:
        x=hand*1.32
        t.box('port',x,-s+3.72,z+.75,.702,.61,1.6,True)
        t.pipe('port',[(x,-s+3.42,z+1.23),(x,-s+4.254,z+1.91),
                       (x,-s+4.254,z+2.59),(x,-s+4.254,9.46),
                       (x,-s+2.68,10.19),(hand*2.89,-s+2.68,10.19),(hand*2.89,-L,10.19)],.433,True,20)
        for h in [z+2.98,9.06]:
            t.rod('iron',(x,-s+4.254,h),(x,-s+4.254,h+.131),.565,True,20)
        for i in range(3):
            t.pipe('buff',[(hand*(.17+i*.12),-s+5.368,z+.29),
                        (hand*(.17+i*.12),-s+5.368,z+1.49+i*.114),
                        (x,-s+4.71,z+1.49+i*.114)],.029,True)
        # Split cylinder barrel seams, guide fastenings and forward turning wheels.
        X=hand*cfg['wing']
        for u,inches in zip(span,[97,54,84,97]):
            R=inches*.0127+.266
            e.rod('iron',(X,-u,11.3),(X,-u,11.377),R,True,24)
            for k in [-1,1]:
                for h in [5.84,7.12,8.45,9.49]:
                    shaft(e,X+k*.61,u-.178,h,.084,.062,'buff',6)
        h=q.screws['wing'][2]
        shaft(e,X,first,h,.37,.413,'iron')
        for k in range(8):
            a=k*tau/8
            e.rod('port',(X,-first+.14,h),(X+1.387*cos(a),-first+.14,h+1.387*sin(a)),.083,True)
        e.pipe('iron',[(X+1.371*cos(k*tau/48),-first+.14,h+1.371*sin(k*tau/48)) for k in range(49)],.099,True)
        for k in range(72):
            a=k*tau/72
            e.girder('port',(X+1.387*cos(a),-first+.14,h+1.387*sin(a)),
                     (X+1.521*cos(a),-first+.14,h+1.521*sin(a)),.065,.116,True)
    t.rod('port',(-1.32,-s+4.254,z+2.59),(1.32,-s+4.254,z+2.59),.418,True,20)
    for k in range(-2,3):
        x=k*.433
        t.rod('iron',(x-.046,-s+4.254,z+2.59),(x+.046,-s+4.254,z+2.59),.48,True,16)
    # Handwheel at the forward starboard pedestal. Fitting count is approximate.
    x=2.247
    u=s-4.713
    t.box('port',x,-u,bottom,.47,.65,1.24,True)
    shaft(t,x,u,4.25,.97,.079,'iron')
    t.pipe('buff',[(x+.43*cos(k*tau/32),-u+.48,4.25+.43*sin(k*tau/32)) for k in range(33)],.035,True)
    for k in range(6):
        t.rod('iron',(x,-u+.48,4.25),(x+.43*cos(k*tau/6),-u+.48,4.25+.43*sin(k*tau/6)),.021,True)
