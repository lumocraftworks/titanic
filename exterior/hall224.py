"""Fig. 72 showing the outside long face of a Hall machine. Study 224."""
from math import hypot, pi, cos, sin

# Lines in a 4 by 6 grid. No installed typeface, texture or lettering image.
LETTERS = {
    'J': '0646 363120100102',
    '&': '4014152635340201102043',
    'E': '46060040 0333',
    'H': '0006 0343 4640',
    'A': '002640 1333',
    'L': '060040',
    'D': '00062645412000',
    'R': '00063645443303 2340',
    'T': '0646 2620',
    'F': '000646 0333',
    'O': '103041453616050110',
    'N': '00064046',
    'G': '45361605011030414323',
}

def plate(d):
    # The existing long face lies 1.01 m outboard of the set centreline.
    d.box('iron',-1.021,0,.19,.026,.918,.402,True)
    for side in [-1,1]:
        d.box('buff',-1.037,0,.384+side*.191,.009,.908,.011,True)
        d.box('buff',-1.037,side*.449,.198,.009,.011,.382,True)
        for z in (.225,.544):
            d.rod('buff',(-1.031,side*.414,z),(-1.046,side*.414,z),.014,True,6)
    d.box('buff',-1.037,0,.368,.009,.122,.008,True)

    def word(text,bottom,height,pitch):
        for i,letter in enumerate(text):
            if letter==' ':continue
            for path in LETTERS[letter].split():
                pts=[((i-(len(text)-1)/2)*pitch+(int(u)-2)*height/6,
                      bottom+int(v)*height/6) for u,v in zip(path[::2],path[1::2])]
                for (a,b),(c,e) in zip(pts,pts[1:]):
                    dx,dy=c-a,e-b
                    length=hypot(dx,dy)
                    vx,vy=dx*.005/length,dy*.005/length
                    # Local -Y is the visitor's right when looking inboard.
                    d.add('buff',[(-1.035,-u,h) for u,h in [
                        (a-vx-vy,b-vy+vx),(a-vx+vy,b-vy-vx),
                        (c+vx+vy,e+vy-vx),(c+vx-vy,e+vy+vx)]],[(0,1,2,3)],True)
    word('J&E HALL LD',.474,.066,.062)
    word('DARTFORD',.392,.061,.060)
    word('ENGLAND',.281,.060,.061)

def fittings(d):
    # Keep the inferred plate on the outer service face and its lettering
    # readable after the machinery is turned to match Plate VIII.
    from fittings import Parts
    plate(Parts(d.batches,d.name,d.section,d.origin))
    for hand in [-1,1]:
        # Retain both inspection covers and seat the added lips on their faces.
        for v in [-1.58,1.58]:
            x=hand*1.048
            d.rod('iron',(x,v,.375),(x+hand*.008,v,.375),.137,True,16)
            d.rod('port',(x,v,.375),(x+hand*.012,v,.375),.101,True,16)
            for n in range(6):
                angle=n*pi/3
                y=v+.12*cos(angle)
                z=.375+.12*sin(angle)
                d.rod('buff',(x,y,z),(x+hand*.019,y,z),.012,True,6)
        # Two capped projections on each compressor block. Retain the
        # cylinder axes and avoid the existing outer end pipe and spindle.
        x=hand*.56
        for y in [1.01,1.74]:
            d.box('port',x,y,1.296,.272,.194,.122,True)
            d.box('iron',x,y,1.418,.284,.204,.026,True)
            d.rod('port',(x,y,1.444),(x,y,1.487),.064,True,12)
            d.rod('buff',(x,y,1.487),(x,y,1.525),.036,True,6)
            for k in [-1,1]:
                u=x+k*.108
                d.rod('buff',(u,y,1.444),(u,y,1.474),.017,True,6)
