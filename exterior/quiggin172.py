"""Quiggin evaporator, closed working fit after Shipbuilder fig. 68."""
from math import sin,cos,tau
from fittings import Parts

def vessel(base):
    d=Parts(base.batches,'Grid172',base.section,base.origin)
    def turn(m,z,h,r,x=0,y=0,n=32):
        d.rod(m,(x,y,z),(x,y,h),r,True,n)
    def face(m,x,h,a,b,r,n=20):
        d.rod(m,(x,a,h),(x,b,h),r,True,n)
    # Preserve the soleplate, lower diameter and vapour header centres.
    base.box('port',0,0,0,1.38,1.46,.16,True)
    for u in [-1,1]:
        for v in [-1,1]:
            d.box('port',u*.415,v*.397,.16,.147,.139,.211,True)
            d.box('iron',u*.415,v*.397,.16,.177,.175,.032,True)
    turn('iron',.34,1.493,.649)
    d.sweep('iron',[[(r*cos(i*tau/32),r*sin(i*tau/32),z) for i in range(32)]
                    for z,r in [(1.493,.649),(1.80,.591)]],True)
    turn('port',1.475,1.50,.654)
    turn('port',1.799,1.857,.632)
    turn('iron',1.857,2.99,.586)
    turn('port',2.355,2.368,.593)
    turn('port',2.966,2.994,.597)
    turn('iron',2.994,3.32,.118)
    turn('buff',3.041,3.099,.169)
    # Figure 68 shows two vessels, one with the grid cover
    # swung aside. Model the closed view without exposed internal tubes.
    def plate(m,rows):
        def outline(y,w,h,r):
            pts=[]
            for i,(sx,sz) in enumerate([(1,1),(-1,1),(-1,-1),(1,-1)]):
                for k in range(5):
                    a=tau*(i+k/4)/4
                    pts.append((sx*(w/2-r)+r*cos(a),y,.877+sz*(h/2-r)+r*sin(a)))
            return pts[::-1]
        d.sweep(m,[outline(*row) for row in rows],True)
    plate('iron',[(.446,.874,.961,.05),(.665,.874,.961,.05)])
    plate('port',[(.665,.85,.945,.074),(.711,.85,.945,.074),(.738,.776,.871,.07)])
    plate('iron',[(.738,.76,.853,.062),(.749,.72,.813,.06)])
    for j in [-1,1]:
        for i in range(-2,3):
            face('buff',i*.145,.877+j*.424,.705,.755,.021,6)
        for i in range(-1,2):
            face('buff',j*.382,.877+i*.214,.705,.755,.021,6)
        face('port',.411,.877+j*.283,.672,.772,.037)
    face('port',0,.938,.749,.757,.067)
    face('iron',0,.274,.479,.697,.099)
    face('port',0,.274,.697,.729,.11)
    # Dial, circular fitting below and grouped upper rods. Place the
    # latter outboard, opposite the comparative feed regulator.
    face('port',0,2.237,.566,.664,.089,24)
    face('chalk',0,2.237,.664,.676,.068,24)
    face('iron',0,2.237,.676,.687,.011)
    d.rod('iron',(0,.682,2.237),(0,.682,2.291),.005,True)
    face('buff',0,2.043,.569,.625,.079)
    face('iron',0,2.043,.625,.632,.062)
    d.box('port',.363,.401,2.782,.611,.548,.103,True)
    d.box('iron',.363,.431,2.885,.611,.483,.116,True)
    for x in [.152,.363,.574]:
        d.box('port',x,.445,1.84,.056,.394,.07,True)
        turn('iron',1.848,1.997,.039,x,.597,12)
        turn('buff',1.99,2.81,.016,x,.597,10)
        turn('port',1.974,1.997,.069,x,.597,14)
        turn('iron',2.816,3.064,.089,x,.563,16)
        turn('port',3.028,3.064,.106,x,.563,16)
    turn('buff',3.064,3.161,.021,.574,.563,12)
    turn('port',3.15,3.172,.061,.574,.563,16)
