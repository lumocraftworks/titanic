"""Fan control transmission, fitted offsets. See docs/sprint84.md."""
from math import cos,sin,tau
from fittings import Parts
from skin import zone


def drives(ctx):
    q,nav,_,batches,_,_=ctx
    z=q.levels['ER']
    for (n,x,s,t),(room,u,v,top) in zip(nav['stoke76'],nav['drops80']):
        assert n==room and x*u>0
        # Match the rotated crank frames in stoke76, including reversed No. 6.
        side=-1 if t>s else 1
        a,b=x+side*.49,u+side*.49
        d=Parts(batches,'Drive84',zone(s),(0,v,z))
        bottom=.006*side
        d.rod('iron',(a,bottom,5.63),(b,0,6.48),.021,True)
        for X,Y,H in [(a,bottom,5.63),(b,0,6.48)]:
            d.rod('port',(X,Y,H-.045),(X,Y,H+.045),.048,True,12)
            d.rod('buff',(X,Y-.055,H),(X,Y+.055,H),.018,True)
        h=top-z
        d.rod('iron',(b,0,6.48),(b,0,h),.021,True)
        for H in ([6.68,7.38] if n!=3 else [6.68,7.38,h-.24]):
            bearing(d,b,H,side)
        # Fit the lower thrust housing immediately below the existing guide.
        bearing(d,a,1.545,side,bottom)
        if n==3:
            controller(nav,batches,b,v,top)


def bearing(d,x,h,side,y=0):
    d.box('port',x-side*.076,y,h-.028,.153,.091,.054,True)
    for k in [-1,1]:
        d.rod('iron',(x,y,h+k*.015),(x,y,h+k*.045),.061,True,12)
    d.rod('buff',(x,y,h-.015),(x,y,h+.015),.057,True,12)
    d.rod('buff',(x,y-.045,h+.025),(x,y-.081,h+.046),.012,True)


def controller(nav,batches,x,v,z):
    # Off-centre input shaft below the sealed cover. Face aft into the aisle.
    d=Parts(batches,'Controller84',zone(v),(x,v,z))
    d.rod('iron',(0,0,0),(0,0,.89),.021,True)
    for h in [0,.36,.72]:
        d.box('port',.076,0,h,.153,.084,.042,True)
        d.rod('buff',(0,0,h),(0,0,h+.065),.049,True,12)
    d.box('port',-.105,0,.84,.408,.265,.549,True)
    d.box('iron',-.105,-.142,.84,.408,.022,.549,True)
    d.box('port',-.105,-.163,.856,.378,.022,.517,True)
    for X in [-.27,.06]:
        for H in [.884,1.115,1.346]:
            d.rod('buff',(X,-.173,H),(X,-.189,H),.012,True,6)
    # Plug seats at the cover joint and flexible tails toward the motor.
    for H in [.974,1.218]:
        d.rod('buff',(-.305,-.141,H),(-.362,-.141,H),.035,True,6)
        d.rod('iron',(-.362,-.141,H),(-.389,-.141,H),.026,True,12)
        d.pipe('iron',[(-.389,-.141,H),(-.448,-.141,H),(-.503,-.077,H),
                       (-.503,.182,H),(-.435,.277,H),(-.10,.54,H)],.013,True)
    # Index arc on local control. No assertion about the selected speed.
    for i in range(-3,4):
        a=i*.36
        def tick(r):return (-.105+r*sin(a),-.176,1.10+r*cos(a))
        d.rod('chalk',tick(.119),tick(.142),.006,True,6)
    d.rod('iron',(-.105,-.173,1.10),(-.105,-.226,1.10),.048,True,16)
    d.rod('buff',(-.105,-.218,1.10),(-.105,-.218,1.24),.016,True)
    d.rod('deck',(-.105,-.218,1.24),(-.105,-.295,1.24),.021,True)
    nav['obstacles'].append(['m',v-.194,v+.295,x-.52,x+.106])
