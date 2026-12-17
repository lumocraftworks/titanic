"""Gallery feeder protection. See study 140 for comparative details."""
from math import cos,sin,tau
from fittings import Parts

def protection(board):
    t=Parts(board.batches,'Protection140',board.section,board.origin)
    def boss(m,x,z,a,b,r,n=8):
        t.rod(m,(x,-a,z),(x,-b,z),r,True,n)
    for i in range(-12,13):
        x=i*.305
        board.box('iron',x,0,0,.298,.21,1.9,True)
        boss('port',x,1.51,.105,.139,.135,24)
        boss('buff',x,1.51,.139,.151,.129,24)
        board.rod('chalk',(x,-.151,1.51),(x,-.156,1.51),.118,True,24)
        # Divisions and spindle, without assigning scale or live current.
        for k in range(-4,5):
            a=k*tau/24
            def point(r):
                return x+r*sin(a),-.158,1.51+r*cos(a)
            t.rod('iron',point(.077 if k%2==0 else .086),point(.099),.0026,True,4)
        boss('port',x,1.47,.156,.167,.011)
        for j in [-1,1]:
            u=x+j*.071
            # Fuse tube and end ferrules in two projecting terminal clips.
            t.rod('chalk',(u,-.168,.994),(u,-.168,1.174),.028,True,10)
            for z in [1.,1.168]:
                t.box('port',u,-.134,z-.022,.085,.058,.044,True)
                t.rod('buff',(u,-.168,z-.026),(u,-.168,z+.026),.035,True,10)
                boss('iron',u,z,.199,.212,.012,6)
            # Insulated backplate, pivot, trip housing and contact jaw.
            t.box('port',u,-.12,.446,.119,.03,.443,True)
            boss('buff',u,.523,.135,.205,.043,10)
            t.box('buff',u,-.17,.785,.088,.07,.076,True)
            t.box('iron',u,-.16,.604,.086,.05,.121,True)
            t.rod('buff',(u,-.204,.523),(u,-.204,.834),.014,True,6)
            t.rod('deck',(u,-.204,.736),(u,-.237,.683),.023,True)
            boss('iron',u,.523,.205,.224,.016,6)
    # Continuous independent bars. No assumed tie position or live circuit.
    for z in [.22,.32]:
        for i in range(-6,7):
            boss('port',i*.61,z,.105,.162,.041,10)
            boss('iron',i*.61,z,.183,.201,.014,6)
        t.box('buff',0,-.173,z-.024,7.56,.022,.048,True)
