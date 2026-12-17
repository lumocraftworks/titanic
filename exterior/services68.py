"""Study 68. Comparative ice equipment and fitted steam branches, in metres."""
from math import sin,cos,tau
from fittings import Parts
from skin import zone

def rim(d,x,y,z,r,axis=1):
    def at(a):
        u=r*cos(a)
        return x+(1-axis)*u,y+axis*u,z+r*sin(a)
    d.pipe('buff',[at(i*tau/24) for i in range(25)],.018,True)
    for i in range(6):
        d.rod('iron',(x,y,z),at(i*tau/6),.012,True)

def ice(w,room):
    # Keep the inward door and inspection aisle clear. Blind-side tank
    # envelope includes both upright supply lines and the dip bath.
    k,a,b,l,r,_=room
    s=(a+b)/2
    x=l+.78
    d=Parts(w.batches,'IceBath68',zone(s),(x,s,w.deck(x,s,k)))
    w.nav['obstacles'].append([k,s-.97,s+.97,x-.65,x+.65])
    w.nav['ice68']=[k,x,s]
    for y,span,h in [(.29,1.24,.78),(-.68,.46,.69)]:
        d.box('port',0,y,.035,1.22,span,.082,True)
        for sign in [-1,1]:
            d.box('iron',sign*.586,y,.113,.048,span,h,True)
            d.box('iron',0,y+sign*(span/2-.024),.113,1.17,.048,h,True)
            d.box('port',sign*.583,y,h+.11,.072,span,.038,True)
            d.box('port',0,y+sign*(span/2-.027),h+.11,1.19,.054,.038,True)
    # Three independently suspended rows of four open tapered cans.
    for j in [-1,0,1]:
        v=.29+j*.368
        for sign in [-1,1]:
            d.box('iron',0,v+sign*.157,.93,1.27,.031,.04,True)
            u=sign*.537
            d.pipe('iron',[(u,v-.157,.95),(u,v-.115,1.05),(u,v+.115,1.05),(u,v+.157,.95)],.014,True)
        for i in range(4):
            u=(i-1.5)*.251
            def loop(dx,dy,h):
                return [(u+dx*X,v+dy*Y,h) for X,Y in [(-1,-1),(1,-1),(1,1),(-1,1)]]
            d.sweep('chalk',[loop(.095,.13,.22),loop(.109,.153,.97),
                             loop(.103,.147,.97),loop(.089,.124,.23)],True)
            d.box('iron',u,v,.97,.228,.336,.022,True)
            d.pipe('buff',[(u-.066,v,.99),(u-.047,v,1.032),(u+.047,v,1.032),(u+.066,v,.99)],.008,True)
    # Isolate both brine stubs at the tank. No casing penetration assumed.
    for v in [-.14,.74]:
        d.pipe('port',[(-.45,v,.51),(-.67,v,.51),(-.67,v,1.69),(-.67,v,1.69+.14)],.032,True)
        for h in [1.23,1.42,1.79]:
            d.rod('iron',(-.67,v,h),(-.67,v,h+.036),.062,True,12)
        d.rod('buff',(-.67,v,1.33),(-.52,v,1.33),.026,True)
        rim(d,-.52,v,1.33,.095)

def steam(q,batches):
    # The Shipbuilder fig. 51. Show local branches downstream of L.
    _,L,_=q.plant['limits']
    s=q.plant['turbine']
    v=L+2.02
    z=9.1
    pipe=.0254*61/2
    valve=.0254*64/2
    d=Parts(batches,'Change68','after',(0,0,q.keel))
    for hand in [-1,1]:
        x=hand*2.78
        # Inlet terminates shy of the watertight boundary.
        d.rod('port',(x,-L-.15,z),(x,-v,z),pipe,True,24)
        d.rod('iron',(x,-v,z-1.02),(x,-v,z+1.04),valve+.08,True,24)
        for h in [z-1.02,z+.94]:
            d.rod('port',(x,-v,h),(x,-v,h+.11),valve+.18,True,24)
            for j in range(18):
                a=tau*j/18
                u=x+.94*cos(a)
                y=-v+.94*sin(a)
                d.rod('buff',(u,y,h-.02),(u,y,h+.146),.036,True,6)
        # Bypass to the forward end of each condenser.
        d.pipe('port',[(x,-v,z),(hand*5.25,-v,z),(hand*6.52,-v-.24,z),
                       (hand*7.31,-v-1,z),(hand*7.31,-s+3.46,z)],pipe,True,24)
        # Paired expansion discs, outer ring and circumferential fasteners.
        y=-v
        R=pipe+.381
        for offset,radius,length in [(-.076,R,.034),(.042,R,.034),(-.042,R-.036,.084)]:
            d.rod('iron',(hand*4.39+offset,y,z),(hand*4.39+offset+length,y,z),radius,True,32)
        for j in range(28):
            a=tau*j/28
            Y=y+(R-.058)*cos(a)
            Z=z+(R-.058)*sin(a)
            d.rod('buff',(hand*4.39-.094,Y,Z),(hand*4.39+.094,Y,Z),.026,True,6)
        # Reduced outlet at the existing turbine admission chest.
        d.rod('port',(x,-v,z-.98),(x,-v,6.88),.719,True,24)
        for h in [6.94,7.19,7.44,7.69]:
            d.rod('iron',(x,-v,h),(x,-v,h+.064),.765,True,20)
        d.pipe('port',[(x,-v,7.3),(hand*1.988,-v-.38,7.3),
                       (hand*1.21,-s+4.254,7.3)],.404,True,20)
        # Main stop hand screws at the centre platform. Rods finish inside
        # the column envelope, pending a drawing of the remote linkage.
        e=Parts(batches,'Stop68','after',(hand*2.25,130.87,q.levels['EP']))
        e.box('port',0,0,.02,.132,.24,1.21,True)
        e.box('iron',0,0,.025,.23,.32,.084,True)
        e.rod('iron',(-hand*.123,0,1.17),(hand*.72,0,1.17),.048,True,14)
        for j in range(10):
            u=hand*(.129+j*.041)
            e.rod('buff',(u,0,1.17),(u+.015,0,1.17),.058,True,12)
        rim(e,-hand*.119,0,1.17,.306)
