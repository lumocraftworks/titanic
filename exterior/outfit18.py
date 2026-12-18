"""Fitted detail linked to structural station controls. See study 18."""
from math import pi,cos,sin
from fittings import Parts
from joinery import frame
from skin import zone

def pattern(d,hand):
    # 30 by 64 inches. Hinge side is local. A fixed lower sash has
    # a separate upper centre ventilator. Show the leaves closed.
    w,h=.762,1.6256
    frame(d,w,h,True,3)
    if d.name in ('Gymnasium','GymAft'):
        from gym31 import lining
        lining(d)
    elif d.name=='GrandEntrance':
        from entrance241 import reveal
        reveal(d)
    x=.355*hand if hand else -.112
    bottom=.046 if hand else .713
    for z in [bottom,1.21]:
        d.rod('iron',(x,.091,z-.037),(x,.091,z+.037),.016,True)
        d.box('buff',x,.076,z-.021,.074,.012,.042,True)
    d.rod('buff',(-x,.079,bottom+.16),(-x,.134,bottom+.16),.013,True)
    d.rod('buff',(-x,.134,bottom+.16),(-x,.134,bottom+.249),.012,True)
    if hand:
        for j in [-1,1]:d.box('deck',.353*j,.087,.034,.027,.019,1.188,True)
        d.box('deck',0,.087,.026,.715,.019,.027,True)
    else:
        d.box('chalk',0,.08,.695,.245,.024,.03,True)

def lamp(d):
    # Unlit metal and glass only.
    d.rod('iron',(0,0,0),(0,.073,0),.109,True,12)
    d.rod('glass',(0,.071,0),(0,.14,0),.081,True,12)
    for x in [-.043,0,.043]:
        d.rod('buff',(x,.145,-.079),(x,.145,.079),.005,True,5)
    d.pipe('buff',[(.087*cos(k*pi/10),.145,.087*sin(k*pi/10)) for k in range(21)],.009,True,6)

def row(q,batches,deck,side,x,stations,name):
    def part(s,h):
        return Parts(batches,name,zone(s),(x*side,s,deck(x,s,'T')+h),(0,side))
    for i,s in enumerate(stations,1):
        # Positive station is aft. Mirror the local frame on the port side.
        pattern(part(s,.66),side*{2:-1,4:1,6:-1}.get(i,0))
        if i in (2,3):
            t=(s+stations[i])/2
            d=part(t,.815)
            d.rod('deck',(-.411,.106,0),(.411,.106,0),.026,True,8)
            for j in [-1,1]:
                d.rod('buff',(j*.36,0,0),(j*.36,.115,0),.017,True)
                d.rod('buff',(j*.36,0,0),(j*.36,.026,0),.038,True)
    lamp(part((stations[2]+stations[3])/2,2.001))

def outfit(q,batches,deck):
    for side in [-1,1]:
        positions=q.entranceLights['port' if side<0 else 'starboard']
        row(q,batches,deck,side,7.714,positions,'GrandEntrance')
        # Raised gutter, downpipes and shoes. Follow the falling roof edge.
        for x,a,b,h in [(6.95,28.32,47.78,2.87),(7.714,48.14,65.8 if side<0 else 62,2.88),
                        (6.1,119,129.97,2.84),(3.1,136.2,150.85,2.89)]:
            d=Parts(batches,'Eaves',zone((a+b)/2),(0,0,0))
            def at(s,z,dx):return side*(x+dx),-s,deck(x,s,'T')+z
            d.girder('chalk',at(a,h,.087),at(b,h,.087),.084,.103,True)
            d.rod('port',at(a,h-.052,.104),at(b,h-.052,.104),.015,True,6)
            # The fourth funnel discharges onto the raised roof, not
            # through the smoking-room ceiling to Boat Deck height.
            sill=q.levels['S']-q.levels['T'] if a==q.smoking[0] else 0
            for s in (a+.14,b-.16):
                shoe=Parts(batches,'Detail.EaveShoe',d.section,d.origin)
                for z in (sill+.24,h-.18):
                    shoe.rod('chalk',at(s,z-.028,.084),at(s,z+.028,.084),.051,True,10)
                shoe.rod('chalk',at(s,sill+.115,.17),at(s,sill+.106,.202),.048,True,10)
                shoe.rod('port',at(s,sill+.106,.201),at(s,sill+.105,.205),.032,True,10)
                d.pipe('chalk',[at(s,h,.084),at(s,sill+.22,.084),at(s,sill+.13,.124),at(s,sill+.11,.19)],.036,True)
                for z in (sill+.35,1.55,2.63):
                    d.rod('iron',at(s,z,.002),at(s,z,.087),.023,True)
                    d.rod('port',at(s,z-.014,.084),at(s,z+.014,.084),.045,True)
        # Projecting instrument bracket and ring rack on the rail, inboard.
        for s in q.buoyStations:
            d=Parts(batches,'RailBuoy',zone(s),(side*13.08,s,deck(13.08,s,'T')),(0,side))
            for r,t,m in [(.308,.077,'chalk'),(.414,.012,'deck')]:
                d.pipe(m,[(r*cos(i*pi/16),-.147,.59+r*sin(i*pi/16)) for i in range(33)],t,True,8)
            for i in range(4):
                a=pi/4+i*pi/2
                d.rod('deck',(.225*cos(a),-.147,.59+.225*sin(a)),(.421*cos(a),-.147,.59+.421*sin(a)),.023,True,6)
            for j in [-1,1]:
                d.pipe('iron',[(j*.192,0,1.04),(j*.192,-.031,.29),(j*.192,-.169,.24),(j*.192,-.235,.335)],.018,True)
        # Recessed boxes on the service walls. No obstruction of the doors.
        for s,x in [(109,5.55),(126,6.1)]:
            d=Parts(batches,'ServiceBox',zone(s),(side*x,s,deck(x,s,'T')+.57),(0,side))
            d.box('chalk',0,.07,0,.59,.16,.79,True)
            d.box('deck',0,.165,.038,.532,.044,.712,True)
            for z in [.116,.64]:d.rod('iron',(-.265,.19,z),(-.08,.19,z),.016,True)
            d.rod('buff',(.195,.19,.32),(.195,.19,.47),.016,True)
    lamp(Parts(batches,'EntranceLamp','bridge',(-7.714,48.57,deck(7.714,48.57,'T')+2.001),(0,-1)))
    # Gymnasium aft face, opening toward starboard (Read figure 4).
    pattern(Parts(batches,'GymAft','amidships',(6.79,80.4,deck(6.79,80.4,'T')+.66),(-1,0)),-1)
    lamp(Parts(batches,'GymLamp','amidships',(8.46,79.23,deck(8.46,79.23,'T')+2.001),(0,1)))

def cover(d,L,B,H,shape,cut):
    # Raised transverse bows under a fitted cover. The fastenings follow
    # the gunwale rather than a flat plane through the sheer at the ends.
    c=Parts(d.batches,'Canvas.'+d.name,d.section,d.origin,(0,1))
    def at(t,v,down=0):
        rise=.185*t**4
        return L*t/2,(B/2*shape(t)+.048)*v,H+rise+.079+.162*(1-v*v)*(1-t*t)-down
    rows=[[at(t,-1,.184)]+[at(t,k/5) for k in range(-5,6)]+[at(t,1,.184)] for t in [i/20 for i in range(-20,21)]]
    c.add('chalk',sum(rows,[]),[(i,i+1,i+14,i+13) for i in range(40*13) if i%13<12]+[tuple(range(13)),tuple(range(520,533))])
    for side in [-1,1]:
        c.pipe('deck',[at(k/20,side,.178) for k in range(-20,21)],.011,True,5)
        for j in range(-8,9):
            t=j/10
            c.rod('deck',at(t,side,.16),at(t,side*.93,.263),.008,True,5)
    for t in [-.76,-.54,-.26,0,.26,.54,.76]:
        c.pipe('deck',[at(t,k/5,-.005) for k in range(-5,6)],.009,True,5)
