"""Wing registration to the comparative plan in The Shipbuilder, plate VIII."""
from fittings import Parts

X=12.10
FEED=(120.85,122.48,124.30,125.93)
HOT=(127.22,128.87)
# Preserve paired control fit and port/starboard spacing, within scan resolution.
PAIRS=(FEED[:2],FEED[2:],HOT)
ENDS={-1:140.61,1:134.25}
TOP=7.29
# Plate V, Orlop. Wing machinery reserve on port, K to L.
FORE573=130.13
DIV573=132.75
INNER573=8.94
CAP573=8.84

def install(q,nav,batches):
    K=q.plant['limits'][0]
    z=q.levels['ER']
    lo=q.keel+q.plant['tank']-z
    t=Parts(batches,'PlantPlatforms','after',(0,0,z))
    d=Parts(batches,'Wing201','after',(0,0,z))
    for j in (-1,1):
        end=ENDS[j]
        start=123.15 if j<0 else 122.94
        def fill(p,u,v,a,b,h,H,m='port'):
            p.box(m,j*(u+v)/2,-(a+b)/2,h,v-u,b-a,H,True)
        fill(t,9.46,13.42,K+.17,start,-.115,.115)
        fill(t,8,13.42,start,end,-.115,.115)
        fill(d,10.4,13.42,K,end,lo-.12,.12)
        fill(d,10.185,13.42,K,FORE573 if j<0 else end,TOP+q.keel-z,.10,'chalk')
        if j<0:
            # Local plate and independent overhead. No hatch to G, no
            # inferred access to the machinery below or through L.
            floor=q.levels['EP']-z
            cap=CAP573+q.keel-z
            fill(d,INNER573,13.42,FORE573,end,floor-.10,.10,'chalk')
            fill(d,INNER573,13.42,FORE573,end,cap-.05,.05,'chalk')
            fill(d,INNER573,INNER573+.06,FORE573,end,floor,cap-.05-floor,'chalk')
            fill(d,13.42,13.50,FORE573,end,TOP+q.keel-z,cap+z-TOP-q.keel,'chalk')
            fill(d,INNER573+.06,13.42,FORE573,FORE573+.06,floor,cap-.05-floor,'chalk')
            fill(d,10.185,13.50,end,end+.08,TOP+q.keel-z,cap+z-TOP-q.keel,'chalk')
            fill(d,INNER573,10.185,end,end+.08,floor,cap-floor,'chalk')
            # Only the cold-room inspection areas. No new through path.
            nav['areas'] += [['EP',130.43,132.47,-13.17,-9.25],
                             ['EP',133.03,140.36,-13.17,-9.25]]
            nav['obstacles'] += [['EP',130.99,132.75,-13.07,-10.79],
                                 ['EP',132.75,135.475,-12.52,-11.34],
                                 ['EP',135.475,139.685,-13.12,-10.74]]

        fill(d,13.42,13.50,K,end,lo,TOP-q.plant['tank'],'chalk')
        fill(d,10.185,13.50,end,end+.08,lo,TOP-q.plant['tank'],'chalk')
        # Carry the outer plating on web frames and tank top stools.
        for k in range(1,1+int((end-K)/1.829)):
            s=K+k*1.8288
            support=floor-.10 if j<0 and s>FORE573 else TOP+q.keel-z
            fill(d,13.25,13.42,s-.065,s+.065,0,support)
            fill(d,13.23,13.25,s-.139,s+.139,0,support)
            fill(d,8.10 if s>start else 9.46,13.40,s-.019,s+.019,-.32,.205)
            for u in ([8.39] if s>start else [])+[10.23,12.70]:
                # Study 584 seats the two port posts on the same webs.
                if j<0 and k in (3,8) and u==8.39:continue
                for h in (lo,-.358):fill(d,u-.13,u+.13,s-.13,s+.13,h,.038)
                d.rod('port',(j*u,-s,lo+.038),(j*u,-s,-.358),.079,True,12)
        # Stop the trial walk before the unplated return and the frames.
        def region(u,v,a,b):
            nav['areas'].append(['ER',a,b,*sorted((j*u,j*v))])
        region(9.4,13.21,K+.17,start)
        region(8.01,13.21,start,end-.05)
        nav['obstacles'].append(['ER',end-.05,end+.01,*sorted((j*8,j*13.42))])
        # No transfer through K. Approach abaft the forward filters.
        lane=11.32*j
        cross=122.65
        nav['plantWalks'].append([[j*2.57,cross,'ER'],[lane,cross,'ER'],[lane,120.85,'ER'],[lane,128.87,'ER']])
        # Guard the edge of the trial flat, leaving the view aft clear.
        for u in (8.10,9.12,10.14):
            d.rod('iron',(j*u,-end,0),(j*u,-end,1.04),.024,True)
        for h in (.51,1.025):
            d.rod('buff',(j*8.10,-end,h),(j*10.185,-end,h),.025,True)
        fill(d,8,10.185,end-.026,end+.026,0,.102)
    port_supports(q,nav,batches)


def port_supports(q,nav,batches):
    # Study 584. The three rings on the port pillar line of Plate VIII
    # are about five frame spaces apart. The section and joints are fitted.
    d=Parts(batches,'Wing201','after',(0,0,q.levels['ER']))
    x=-8.46
    K=q.plant['limits'][0]
    centres=[K+n*.3048 for n in (18,33,48)]
    low=q.keel+q.plant['tank']-q.levels['ER']
    top=q.keel+13.28-q.levels['ER']
    mid=-centres[1]
    span=centres[-1]-centres[0]+.60
    # Carry the longitudinal girder up to the existing transverse frames.
    for h in [top-.27,top-.024]:
        d.box('port',x,mid,h,.408,span,.024,True)
    d.box('port',x,mid,top-.246,.024,span,.222,True)
    for s in centres:
        nav['obstacles'].append(['ER',s-.25,s+.25,x-.25,x+.25])
        # The end posts bear under the existing 6 ft web frames. The
        # middle one needs a short transverse seat under the raised flat.
        if s==centres[1]:
            d.box('port',x,-s,-.32,.44,.040,.205,True)
        for a,b,r in [(low,low+.038,.25),(low+.038,-.358,.155),(-.358,-.32,.22),
                      (0,.06,.25),(.06,.20,.194),(.20,top-.47,.155),
                      (top-.47,top-.33,.194),(top-.33,top-.27,.25)]:
            d.rod('port',(x,-s,a),(x,-s,b),r,True,16)
    # Stay outboard of the pillar shoes. Turn behind the after Hall bed
    # before its end rail. Both ends meet the surveyed ER plating.
    nav['plantWalks'].append([[-8.99,122.65,'ER'],[-8.99,129.78,'ER'],
                              [-8.99,140.29,'ER'],[-11.89,140.29,'ER'],[-11.89,140.06,'ER']])
    nav['plantWalks'].append([[-8.99,129.78,'ER'],[-11.32,129.78,'ER']])
