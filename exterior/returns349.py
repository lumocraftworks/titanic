"""D after stair returns. Fit to the comparative plate, not yard offsets."""
from doors29 import leaves
from fittings import Parts
from joinery import door
from support349 import END

STATION=208.58
GAP=.86
START=207.94
OUT=5.78
CORNER=211.75

def landing_side(box,x,s,limit,base,height):
    # Preserve the original end wall. The print shows lateral swings.
    for a,b in [(s,STATION-GAP/2),(STATION+GAP/2,limit)]:
        box('shell','chalk',x,(a+b)/2,base,.09,b-a,height)
    box('shell','chalk',x,STATION,base+2.013,.09,GAP,height-2.013)

def install(q,nav,box,batches,deck):
    aft=q.wellStairs['aft']
    a,w=aft['stations'][-1],aft['room']/2
    z=q.levels['V']
    H=q.levels['C']-z-.11
    def area(s,t,l,r):
        nav['areas'].append(['V',s,t,l,r])
    def wall(s,t,l,r):
        nav['obstacles'].append(['V',s,t,l,r])
        box('shell','chalk',(l+r)/2,(s+t)/2,z,r-l,t-s,H)
        if t-s>.5:
            box('shell','deck',(l+r)/2,(s+t)/2,z+.012,r-l+.018,t-s,.094)
    # The hall's transverse wall remains intact. No new threshold on
    # the centreline and no intersection with the C to E ladder.
    nav['obstacles'].append(['V',a-.048,a+.048,-w,w])
    # The two outboard ends and the ladder screen continue in peak370.
    # Closed, hollow reservations. Do not infer a trunk through the deck.
    wall(211.36,211.44,-.5,.5)
    wall(212.58,212.66,-.66,.66)
    for hand,name in [(-1,'Port'),(1,'Starboard')]:
        def span(l,r):return sorted([hand*l,hand*r])
        def side(x,s,t):wall(s,t,*span(x-.04,x+.04))
        def end(s,l,r):wall(s-.04,s+.04,*span(l,r))
        box('shell','deck',hand*(w+OUT)/2,(START+CORNER)/2,z-.115,OUT-w,CORNER-START,.115)
        area(START,CORNER,*span(w,OUT))
        area(STATION-GAP/2,STATION+GAP/2,*span(w-.40,w+.08))
        for u,v in [(START,STATION-GAP/2),(STATION+GAP/2,a)]:
            nav['obstacles'].append(['V',u,v,*span(w-.045,w+.045)])
        end(START,w,OUT)
        side(OUT,START,CORNER)
        end(CORNER,w,OUT)
        # Preserve the side approach to the baths and inner cabin crossings.
        area(a,212.10,*span(2.30,w))
        area(211.40,212.10,*span(0,2.30))
        area(212.10,END,*span(.66,1.78))
        area(212.10,212.62,*span(0,.66))
        side(.50,a,211.40)
        side(.66,212.62,END)
        # baths378 supplies the outboard wall and the side entrance.
        end(211.40,.50,2.30)
        side(w,CORNER,END)
        # after374 supplies the two end walls and the inner cabin division.
        side(1.78,212.10,END)
        label='D Deck · '+name+' after stair return'
        nav['lowerRooms'].append(['V',START,CORNER,*span(w,OUT),label])
        d=Parts(batches,'LowerLeaf','stern',(hand*w,STATION,deck(hand*w,STATION,'V')),(0,1))
        door(d,GAP-.035,1.96)
        leaves[-1].update(kind='public',level='V',label=label,turn=-hand,study=349)
        # Join the tested stair landing first. Retain both approaches
        # and an independent transverse route behind the reserved baths.
        route=[(1.9113,207.70),(3.08,207.70),(3.08,STATION),
               (5.10,STATION),(5.10,210.45),(3.10,210.45),
               (3.10,211.75),(1.10,211.75),(1.10,215.20)]
        for segment in [route[:5],route[4:]]:
            nav['lowerPaths'].append([[hand*x,s,'V'] for x,s in segment])
    nav['lowerPaths'].append([[-1.10,211.75,'V'],[1.10,211.75,'V']])
