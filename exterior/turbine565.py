"""Fitted ER ascent to the documented E working passage. No Orlop stop."""
from fittings import Parts
from doors29 import leaves
from skin import zone
FOOT,HEAD,S=-1.08,-2.13,143.23
RIM=-1.46
A,B=142.76,143.64
STORE=146.84
WIDTH=.92

def lid(t,plate,a,b):
    # Leave the beam at L plus 9 ft intact aft of the ladder.
    for u,v,x,y in [(a,A,-6,6),(B,b,-6,6),(A,B,-6,RIM),(A,B,-.38,6)]:
        plate(t,(x+y)*.5,u,v,13.55,y-x,.11,'chalk')

def entrance(w):
    u=-HEAD
    w.end(STORE,-1.56,u-WIDTH/2)
    w.end(STORE,u+WIDTH/2,4.4846)

def landing(w):
    q,nav=w.q,w.nav
    nav['escape565']=[FOOT,HEAD,S]
    # Fitted clearance below the E casing crown and above the turbine.
    # Leave the lower void open on three sides. Only the slim walkway is walkable.
    w.area(A+.26,STORE,-RIM+.26,2.59)
    w.piece(A,STORE,-RIM,2.89,-.085,.085,'deck')
    # Existing E room linings form the sides. D flat overhead remains independent.
    w.piece(STORE-.037,STORE+.037,-3.31,-1.56,-.59,2.99)
    w.piece(STORE-.037,STORE+.037,-1.56,3.31,-.59,.505)
    z=w.deck(HEAD,S,'E')+w.z(S)-q.levels['E']
    rise=z-q.levels['ER']
    d=Parts(w.batches,'Rise565',zone(S),(0,S,z))
    def rail(x,a,y,b):
        n=max(1,round((abs(a-b)+abs(x-y))/.95))
        for j in range(n+1):
            u=x+(y-x)*j/n
            v=a+(b-a)*j/n
            h=w.deck(u,v,'E')+w.z(v)-q.levels['E']-z
            d.rod('iron',(u,S-v,h),(u,S-v,h+1.04),.023,True,8)
            d.box('iron',u,S-v,h,.068,.068,.061,True)
        for h in [.075,.51,1.04]:
            def point(p,t):return p,S-t,w.deck(p,t,'E')+w.z(t)-q.levels['E']-z+h
            d.rod('iron' if h<.1 else 'buff',point(x,a),point(y,b),.023,True,8)
    rail(-2.85,A,-2.85,STORE-.08)
    rail(-2.85,A,RIM,A)
    rail(RIM,B,RIM,STORE-.08)
    X=FOOT+.42
    for j in (-1,1):
        d.box('iron',X,j*.34,-rise,.063,.061,rise+1.04)
        d.rod('iron',(X,j*.34,1.04),(RIM,j*(.47 if j>0 else .41),1.04),.032,True)
        for i in range(1,5):d.box('port',X,j*.34,-i*rise/5,.09,.079,.15,True)
    for i in range(1,37):
        h=rise*(i/36-1)
        d.rod('iron',(X,-.34,h),(X,.34,h),.026,True)
    nav['obstacles'].append(['ER',S-.38,S+.38,X-.05,X+.05])
    nav['plantWalks'].append([[1.2192,142.6,'ER'],[FOOT,142.6,'ER'],[FOOT,S,'ER']])
    nav['lowerPaths'].append([[-3.2346,147.98,'E'],[HEAD,147.98,'E'],[HEAD,S,'E']])

def append(ctx):
    from lower36 import Wing
    w=Wing(ctx,'E',-1,2.4)
    w.opening(STORE,-HEAD,False,1,'E Deck · Turbine casing to electrical store',WIDTH)
    leaves[-1]['gate565']='X1862'
    w.nav['leaves'].append(leaves[-1])
