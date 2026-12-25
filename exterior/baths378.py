"""D aft third class. Two BATH labels, provisional outboard doors and service details."""
from math import pi

A=209.32
B=211.40
S=210.45
L=.50
R=2.30
W=.70
TUB=.94
LENGTH=5.5*.3048
WIDTH=.68

def cells():
    for k,side in [(-1,'port'),(1,'starboard')]:
        yield k,'Third-class aft bath · '+side

def install(q,nav,box,batches,deck):
    from fittings import Parts
    from sanitary67 import bath
    from peak370 import entrance
    z=q.levels['V']
    H=q.levels['C']-z-.11
    nav.update(routes378=[],starts378=[],fit378=[],rooms378=[])
    for k,name in cells():
        def span(l,r):return sorted((k*l,k*r))
        nav['rooms378'].append([name,A,B,*span(L,R)])
        nav['areas'].append(['V',A,B,*span(L,R)])
        for a,b in [(A,S-.39),(S+.39,B)]:
            nav['obstacles'].append(['V',a,b,*span(R-.04,R+.04)])
            box('shell','chalk',k*R,(a+b)/2,z,.08,b-a,H)
            box('shell','deck',k*R,(a+b)/2,z+.012,.098,b-a,.094)
        box('shell','chalk',k*R,S,z+2.04,.08,.78,H-2.04)
        origin=(k*R,S,deck(k*R,S,'V'))
        entrance(batches,nav,k,name,origin,378,-k,axis=(0,1))
        # Narrow threshold clear of the open leaf. Flanges and divisions stop
        # at the existing alley wall. No penetration of the centre or P below.
        frame=Parts(batches,'Bath378','stern',origin,(0,1))
        frame.box('iron',0,0,.003,.714,.099,.014,True)
        t=(A+B)/2
        p=Parts(batches,'Bath378','stern',(k*TUB,t,deck(k*TUB,t,'V')),(0,1))
        bath(p,LENGTH/2,WIDTH/2)
        nav['fit378'].append([name,k*TUB,t,WIDTH,LENGTH])
        nav['obstacles'].append(['V',t-LENGTH/2,t+LENGTH/2,*span(TUB-WIDTH/2,TUB+WIDTH/2)])
        # Exposed waste ends at the deck, ahead of P. Water pipes return
        # to the transverse partition. Below-deck continuations unknown.
        u=LENGTH/2
        p.rod('iron',(u-.20,0,.002),(u-.20,0,.176),.023,True)
        p.rod('buff',(u-.20,0,.186),(u-.20,0,.194),.033,True,12)
        for sign in (-1,1):
            v=sign*.105
            p.rod('buff',(u-.035,v,.576),(B-t-.04,v,.576),.012,True)
            p.rod('buff',(B-t-.052,v,.576),(B-t-.04,v,.576),.032,True)
            # Two bracket feet for the rail above the long edge.
            p.rod('iron',(sign*.32,-k*.36,1.02),(sign*.32,-k*.4,1.02),.024,True)
            p.rod('iron',(sign*.32,-k*.36,1.02),(sign*.32,-k*.30,1.02),.013,True)
        p.rod('iron',(-.36,-k*.30,1.02),(.36,-k*.30,1.02),.015,True)
        # Follow the previously tested crossing in the passage. The door
        # swings toward the forward part of the clear strip beside the tub.
        nav['routes378'].append([[k*x,S,'V'] for x in (3.10,1.75)])
        nav['starts378'].append(['BATH378'+('P' if k<0 else 'S'),name,k*1.75,S,-k*pi/2,-.87])

def web(p,z):
    # Study 378. Open bearing angles and a reduced-density Orex mesh proxy.
    for side in (-1,1):
        p.box('iron',0,side*.285,z,1.95,.036,.058,True)
        p.box('iron',side*.922,0,z,.044,.544,.058,True)
    for i in range(-3,4):
        p.box('iron',0,i*.075,z+.042,1.83,.007,.007,True)
    for i in range(-10,11):
        p.box('iron',i*.085,0,z+.049,.007,.55,.009,True)

def waste(t):
    # The washstand bowl currently ends below its inner well. Continue
    # the discharge to the panel and keep it inside the washstand envelope.
    t.rod('buff',(0,.218,.559),(0,.218,.566),.026,True)
    t.rod('iron',(0,.218,.355),(0,.218,.54),.018,True)
    t.rod('iron',(0,.218,.355),(0,.023,.355),.018,True)
    t.rod('iron',(0,.023,.355),(0,.044,.355),.036,True)
