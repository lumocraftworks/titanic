"""B Deck stewards’ return. Read 14b with Love 2/5. See study 328."""
from service_stair import limits

# Three separate forward-facing mouths. No door swings shown.
DIVISIONS=(-3.30,-1.05,1.25,3.30)
CENTRES=(-2.20,.12,2.27)
CLEAR=.84
BACK=118.64
LIGHT=127.71
TRUNK=(100.88,113.38)

def fit(q,nav,box):
    from skin import zone
    _,start,_=limits(q)
    nav['lockers328']=[]
    def wall(a,b,l,r):
        nav['obstacles'].append(['B',a,b,l,r])
        box('shell','chalk',(l+r)/2,(a+b)/2,0,r-l,b-a,2.54)
    for i,x in enumerate(DIVISIONS):
        wall(start+.08,BACK,max(x-.04,DIVISIONS[0]),min(x+.04,DIVISIONS[-1]))
    for name,x,l,r in zip(('port','middle','starboard'),CENTRES,DIVISIONS,DIVISIONS[1:]):
        nav['lockers328'].append(['Return locker · '+name,start,BACK,l,r,x,CLEAR])
        wall(start,start+.08,l,x-CLEAR/2)
        wall(start,start+.08,x+CLEAR/2,r)
        box('shell','chalk',x,start+.04,2.04,CLEAR,.08,.5)
        # Shallow ledges kept behind the standing envelope. Their depth,
        # elevation and number are estimates. No claim about contents.
        front=BACK-.25
        nav['obstacles'].append(['B',front,BACK,l,r])
        for z in (.34,.92,1.50):
            box(zone(start),'deck',(l+r)/2,front+.125,z,r-l-.10,.25,.032)
            box(zone(start),'deck',(l+r)/2,front+.015,z+.032,r-l-.10,.03,.038)
