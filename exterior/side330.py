"""Two narrow L compartments beside the B Deck stair. See study 330."""
from service_stair import limits

def fit(q,nav,box,core):
    from skin import zone
    a,back,inner=limits(q)
    b=back-1.14
    nav['side330']=[]
    for hand,name in [(-1,'port'),(1,'starboard')]:
        l,r=sorted((hand*inner,hand*core))
        x=(l+r)/2
        w=.50
        # Same collision as the former closed block. These are reach-in
        # lockers. Do not route a visitor through the opening or the side.
        nav['obstacles'].append(['B',a,b,l,r])
        nav['side330'].append(['Stair locker · '+name,a,b,l,r,x,w])
        def lining(l,r,u,v,z=0,h=2.54):
            box('shell','chalk',(l+r)/2,(u+v)/2,z,r-l,v-u,h)
        for u in [l,r-.054]:
            lining(u,u+.054,a,b-.07)
        lining(l+.054,r-.054,a,a+.04)
        lining(l,x-w/2,b-.07,b)
        lining(x+w/2,r,b-.07,b)
        lining(x-w/2,x+w/2,b-.07,b,0,.16)
        lining(x-w/2,x+w/2,b-.07,b,2.04,.50)
        # Visible shelves are a provisional fit to the accessible front.
        # Keep these details in their local file.
        for z in (.16,.74,1.32,1.90):
            box(zone(b),'deck',x,(a+b)/2,z,r-l-.11,b-a-.16,.033)
            box(zone(b),'deck',x,b-.10,z+.033,r-l-.11,.035,.036)
