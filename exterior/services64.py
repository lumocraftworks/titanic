"""Fitted service groups, controls and circulation. See Study 64 for evidence."""
from math import cos,sin,tau
from fittings import Parts
from skin import zone

def gallery(q,nav,batches):
    low=q.levels['ER']
    rise=q.levels['EP']-low
    def part(key,s,h=0):return Parts(batches,key,zone(s),(0,s,low+h))
    # Central casing within the No. 4 hold wings. Use the same working
    # elevation as the reciprocating-room platform pending orlop offsets.
    a,b,w=163.83,161.05,1.04
    x=2.91
    d=part('GalleryStair64',a)
    nav['stairs'].append(['Switchboard gallery','ER','EP',x,a,b,w])
    nav['areas'].append(['EP',159.16,b,-3.68,3.68])
    nav['plantWalks'].append([[1.25,164.26,'ER'],[x,164.26,'ER'],[x,160.1,'EP'],[-3.24,160.1,'EP']])
    for j in [-1,1]:
        u=x+j*w/2
        d.girder('iron',(u,0,-.06),(u,a-b,rise-.06),.095,.14,True)
        nav['obstacles'].append(['ER',b,a,u-.05,u+.05])
        for h in (.52,1.01):
            d.rod('buff',(u,0,h),(u,a-b,rise+h),.024,True)
    for i in range(18):
        v=(a-b)*(i+.5)/18
        d.box('port',x,v,(i+1)*rise/18-.053,w,(a-b)/18+.01,.053,True)
        if i%4==0:
            for j in [-1,1]:
                h=rise*(i+.5)/18
                u=x+j*w/2
                d.rod('iron',(u,v,h-.05),(u,v,h+1.02),.026,True)
    d=part('Gallery64',160,rise)
    d.box('port',0,.185,-.14,7.88,2.47,.14)
    for u in [-3.86,-2.26,2.26,3.86]:
        d.girder('iron',(u,1.41,-1.01),(u,-.93,-.15),.09,.12,True)
    for u,v in [(-3.93,x-w/2),(x+w/2,3.93)]:
        for h in (.49,1.01):
            d.rod('buff',(u,-1,h),(v,-1,h),.025,True)
        for X in (u,v,(u+v)/2):
            d.rod('iron',(X,-1,0),(X,-1,1.03),.022,True)
    # Feeder slate panels along M, readable from the operating aisle.
    d=part('Feeder64',158.79,rise)
    for i in range(-12,13):
        x=i*.305
        d.box('iron',x,0,0,.298,.21,1.9,True)
        d.rod('port',(x,-.102,1.51),(x,-.13,1.51),.131,True,18)
        d.rod('chalk',(x,-.13,1.51),(x,-.145,1.51),.122,True,18)
        d.rod('iron',(x,-.15,1.51),(x+.047,-.15,1.59),.008,True,6)
        for j in [-1,1]:
            u=x+j*.071
            d.box('buff',u,-.13,.94,.088,.071,.29,True)
            for z in [.53,.83]:d.rod('port',(u,-.109,z),(u,-.175,z),.047,True)
            d.rod('buff',(u,-.175,.53),(u,-.21,.83),.019,True)
    for z in (.22,.32):d.rod('buff',(-3.84,-.139,z),(3.84,-.139,z),.03,True)
    # Forty-eight insulated feeder tails. The pairing and penetration
    # heights are fitted. End within the switchboard base, before M.
    for i in range(48):
        u=(i-23.5)*.149
        d.pipe('iron',[(u,0,.18),(u,0,-.18),(u,.14,-.26)],.019,True,6)
        d.rod('port',(u,0,-.18),(u,0,-.13),.034,True)
    # One operator stand per dynamo with five levers per stand.
    d=part('DynamoControl64',160.86,rise)
    for j in (-1,1):
        for x,t in [(j*.56,167.34),(j*1.72,173.71)]:
            d.box('iron',x,0,0,1.05,.38,.85,True)
            for i in range(-2,3):
                u=x+i*.19
                d.rod('port',(u-.041,0,.846),(u+.041,0,.846),.117,True,14)
                d.rod('buff',(u,0,.86),(u,.11,1.32),.018,True)
                d.rod('deck',(u,.11,1.32),(u,.14,1.44),.031,True)
            # Cable tray above each set avoids both centre aisle and stair.
            v=160.86-t+1.46
            d.pipe('iron',[(j*3.33,v,-1.14),(j*3.33,v,-.54),(x,v,-.33),
                           (x,0,-.33),(x,0,0)],.031,True)
            d.pipe('port',[(x,.04,0),(x,.04,-.29),(x,2.04,-.29),(x,2.04,0)],.033,True)

    from instruments136 import meters
    meters(d)

def cold_rooms(w):
    # Both rows flank one alley. Work from the blind outer wall inwards
    # and keep the central door approaches clear.
    rooms=w.nav.setdefault('cooling64',[])
    for room in w.nav['lowerRooms']:
        k,a,b,l,r,name=room
        if k!='i' or not (159.5<=a<176) or (l< -4)!=(w.hand<0):continue
        if 'Ice machinery' in name:
            from services68 import ice
            ice(w,room)
            continue
        rooms.append(room)
        s=(a+b)/2
        x=(l+.23 if w.hand<0 else r-.23)
        d=Parts(w.batches,'Cooling64',zone(s),(x,s,w.deck(x,s,k)))
        w.nav['obstacles'].append([k,a+.13,b-.13,x-.19,x+.19])
        # Interlaced pairs of independent serpentine runs with separate
        # tails. Adjacent returns use different stand-offs to cross.
        extent=(b-a)/2-.44
        for circuit in (0,1):
            u=w.hand*(.055-.12*circuit)
            z=.33+.185*circuit
            for j in range(4):
                h=z+j*.37
                d.rod('port',(u,-extent,h),(u,extent,h),.032,True,10)
                if j<3:
                    hand=1 if j%2==0 else -1
                    d.pipe('port',[(u,hand*(extent+.185*sin(i*tau/16)),
                                    h+.185*(1-cos(i*tau/16))) for i in range(9)],.032,True)
            for h in (z,z+1.11):
                d.rod('iron',(u,-extent,h),(u,-extent-.29,h),.034,True)
                d.rod('buff',(u,-extent-.21,h),(u,-extent-.17,h),.059,True,12)
        for v in (-extent+.16,0,extent-.16):
            d.box('iron',w.hand*.134,v,.17,.052,.055,1.63,True)
            for h in [.25,.99,1.72]:
                d.box('iron',0,v,h,.29,.047,.04,True)
        d.box('iron',0,0,.126,.35,2*extent+.44,.044,True)
        # Shallow timber rack along the forward bulkhead, ending short
        # of the door and leaving access to both circuit ends.
        X=(l+r)/2
        length=r-l-2.4
        u=a+.38
        t=Parts(w.batches,'ColdRack64',zone(s),(X,u,w.deck(X,u,k)))
        w.nav['obstacles'].append([k,u-.25,u+.25,X-length/2,X+length/2])
        for j in [-1,1]:
            for hand in [-1,1]:
                t.box('iron',j*(length/2-.034),hand*.2,-.025,.05,.052,1.71,True)
        for h in [.24,.78,1.32]:
            for j in [-1,0,1]:t.box('deck',0,j*.153,h,length,.135,.045,True)
            t.box('iron',0,-.214,h+.047,length,.026,.039,True)

def machine_tools(d):
    # Bench-mounted electric drive and spindle. The vise occupies the
    # forward half. All working parts are inside the existing obstacle.
    d.box('iron',0,-.67,.884,.54,.86,.056,True)
    d.rod('port',(.12,-.45,.94),(.12,-.45,1.78),.064,True,14)
    d.box('iron',-.032,-.45,1.55,.442,.23,.19,True)
    d.rod('buff',(-.161,-.45,1.25),(-.161,-.45,1.78),.04,True)
    d.rod('iron',(-.161,-.45,1.21),(-.161,-.45,1.31),.061,True)
    d.box('port',-.089,-.45,1.055,.374,.31,.041,True)
    d.rod('iron',(.12,-.93,1.28),(.12,-.93,1.71),.123,True,16)
    d.box('port',.12,-.93,.94,.15,.15,.37,True)
    for x,y in [(.12,-.93),(-.161,-.45)]:
        d.rod('port',(x,y,1.71),(x,y,1.77),.089,True,16)
    for j in (-1,1):d.rod('iron',(.12+j*.076,-.93+j*.045,1.74),(-.161+j*.076,-.45+j*.045,1.74),.012,True)

def mains(q,nav,batches):
    # Local valve chests and suction/discharge stubs. The intervening runs
    # through the machinery bulkheads require a services plan.
    z=q.levels['ER']
    K=q.plant['limits'][0]
    def wheel(d,x,y,h,r):
        d.rod('iron',(x,y,h-.145),(x,y,h+.016),.017,True)
        d.pipe('buff',[(x+r*cos(i*tau/14),y+r*sin(i*tau/14),h) for i in range(15)],.012,True,6)
        for j in range(4):
            t=j*tau/4
            d.rod('iron',(x,y,h),(x+r*cos(t),y+r*sin(t),h),.01,True,6)
    d=Parts(batches,'FeedChest64','amidships',(0,0,z))
    for hand in [-1,1]:
        x=hand*1.84+.34
        for i in (-1,1):
            u=x+i*.24
            h=.43+i*.26
            d.rod('iron',(u,-126.57,h),(u,-132.38,h),.072,True,14)
            for s in [126.61,129.71,132.31]:
                d.rod('port',(u,-s-.04,h),(u,-s+.04,h),.099,True,14)
        for s in [127.27,128.25,131,131.98]:
            for i in (-1,1):
                h=.43+i*.26
                d.rod('iron',(x,-s,h),(x+i*.24,-s,h),.058,True)
            d.box('port',x+.16,-s,.67,.31,.21,.19,True)
            wheel(d,x+.16,-s,.96,.12)
    # Extend the evaporator suction line to all four sections. Blanked
    # discharge risers remain clear of the first engine crank.
    b=Parts(batches,'BrineHeader64',zone(K),(0,K,z))
    b.rod('iron',(-9.01,-2.31,5.61),(-7.32,-2.31,5.61),.067,True)
    for u in (-9.01,-7.95,-6.75,-5.69):
        b.rod('port',(u,-2.31,5.61),(u,-1.94,5.61),.039,True)
        b.rod('buff',(u,-2.25,5.61),(u,-2.19,5.61),.067,True)
    for u in [-7.32,-5.24]:
        b.rod('iron',(u,-2.99,6.36),(u,-2.99,7.38),.063,True)
        b.rod('port',(u,-2.99,7.36),(u,-2.99,7.42),.11,True,16)
        wheel(b,u,-2.99,7.51,.13)
    # Local boiler-bank feed stubs. Keep the branch stops against barrel
    # heads rather than projecting into the firing aisles and ladder wells.
    for n,a,end,mid,length,centres in nav['boilerBanks']:
        d=Parts(batches,'BoilerFeed64',zone(mid),(0,mid,z))
        # Clear the S96 order receiver at 3.406 and steam takeoff at
        # length/2+.38. Leave the delivery clear of the cleaning panels.
        v=length/2+.07
        d.rod('iron',(centres[0],v,3.846),(centres[-1],v,3.846),.071,True,14)
        for u in centres:
            d.rod('port',(u,v,3.846),(u,v-.31,3.846),.091,True)
            d.rod('iron',(u,v-.031,3.846),(u,v+.047,3.846),.122,True,14)
            wheel(d,u,v,4.046,.137)
            for sign in [-1,1]:
                X=u+sign*.74
                d.rod('port',(X-.03,v,3.846),(X+.03,v,3.846),.107,True,14)
                d.rod('iron',(X,v,3.816),(X,v-.28,3.816),.018,True)
