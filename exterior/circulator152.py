"""Auxiliary pump and comparative two-crank engine. See study 152."""
from math import cos,sin,tau,sqrt
from fittings import Parts

def inlet(d,r):
    # Concentric inner and outer walls around a 190 mm bend. Stop at the bed.
    stations=[(.264,.6,0)]
    for i in range(1,11):
        a=i*tau/40
        stations.append((.264+.19*sin(a),.41+.19*cos(a),a))
    stations.append((.454,.11,tau/4))
    points=[]
    faces=[]
    n=24
    for k,(y,h,a) in enumerate(stations):
        for radius in [r+.014,r]:
            for j in range(n):
                u=j*tau/n
                points.append((radius*cos(u),y-radius*sin(a)*sin(u),h-radius*cos(a)*sin(u)))
        for j in range(n):
            b=k*2*n
            i=b+j
            t=b+(j+1)%n
            if k:
                faces.append((i-2*n,t-2*n,t,i))
                faces.append((i+n,t+n,t-n,i-n))
            if k==0:faces.append((i,i+n,t+n,t))
            if k==len(stations)-1:faces.append((i,t,t+n,i+n))
    d.add('iron',points,faces,True)

def drive(base,spec):
    d=Parts(base.batches,'AuxDrive152',base.section,base.origin,(base.axis.x,base.axis.y))
    def axle(a,b,r,m='iron',x=0,h=.6,n=20):
        d.rod(m,(x,a,h),(x,b,h),r,True,n)
    base.box('port',0,0,0,.83,1.23,.11,True)
    # Casing between front inlet and the engine. Reuse the condenser branch.
    axle(.12,.264,.367,'buff',n=32)
    for a in [.12,.24]:
        axle(a,a+.024,.396,'iron',n=32)
    for i in range(16):
        a=i*tau/16
        axle(.264,.282,.015,'port',.366*cos(a),.6+.366*sin(a),6)
    for x in [-.222,.222]:
        d.box('iron',x,.192,.11,.105,.142,.27,True)
    inlet(d,spec['inlet']*.0254/2)
    base.pipe('iron',[(0,.192,.88),(0,.192,1.36),(-.05,.192,1.46),
                      (-.15,.192,1.5),(-.75,.192,1.5)],.13,True,20)
    d.rod('port',(0,.192,1.008),(0,.192,1.064),.149,True,24)
    # Three fixed bearings. Interrupt the shaft at both pairs of webs.
    for y in [.061,-.265,-.574]:
        d.box('iron',0,y,.11,.117,.063,.49,True)
        axle(y-.04,y+.04,.068,'buff')
        d.box('port',0,y,.648,.111,.067,.028,True)
    for a,b in [(-.617,-.483),(-.353,-.176),(-.046,.124)]:
        axle(a,b,.036)
    throw=spec['stroke']*.0254/2
    radius=spec['steam']*.0254/2+.019
    bottom=1.165
    top=bottom+2*throw+.153
    for y,x,h in [(-.111,-throw,.6),(-.418,0,.6+throw)]:
        for sign in (-1,1):
            u=y+sign*.065
            d.girder('iron',(0,u,.6),(x,u,h),.025,.069,True)
            for X,H in [(0,.6),(x,h)]:
                axle(u-.0125,u+.0125,.042,'iron',X,H)
            # Sloping pillars clear the crank sweep. Slides guide the pin.
            d.girder('iron',(sign*.313,y,.11),(sign*.093,y,bottom),.043,.04,True)
            d.box('port',sign*.078,y,.765,.025,.092,.4,True)
        axle(y-.065,y+.065,.031,'buff',x,h)
        axle(y-.044,y+.044,.051,'iron',x,h)
        pin=h+sqrt(.327**2-x*x)
        d.rod('iron',(x,y,h),(0,y,pin),.023,True,12)
        axle(y-.06,y+.06,.04,'buff',0,pin)
        d.box('iron',0,y,pin-.037,.131,.067,.074,True)
        d.rod('buff',(0,y,pin),(0,y,bottom),.021,True,12)
        d.rod('port',(0,y,bottom-.045),(0,y,bottom),.049,True,16)
        d.rod('iron',(0,y,bottom),(0,y,top),radius,True,24)
        for z in [bottom,top-.031]:
            d.rod('port',(0,y,z),(0,y,z+.031),radius+.021,True,24)
        for i in range(10):
            a=i*tau/10
            X,Y=(radius+.005)*cos(a),y+(radius+.005)*sin(a)
            d.rod('buff',(X,Y,top),(X,Y,top+.018),.012,True,6)
