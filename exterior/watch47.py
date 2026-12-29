"""D Deck before the passenger promenade. Fitted watch arrangement, study 47."""
from fittings import Parts
from doors29 import leaves
from joinery import door
from detail33 import turn

BACK=-11.72
FORE=-26.8
ENTRY=3.36
WASH=6.63
# Inside the measured D shell, stepping down toward the bow.
BANDS=[(BACK,7.99),(-12.55,7.48),(-14.4,6.98),(-16.6,6.32),
       (-19.1,5.77),(-21.1,5.12),(-23.1,4.65),(-24.65,4.22),
       (-25.84,4.04),(-26.32,3.87)]
def build(q,nav,batches,deck,box):
    z=q.levels['U']
    walks=nav['watchWalks']=[]
    gates=nav['watchDoors']=[]
    racks=nav['watchRacks']=[]
    def solid(x,s,w,l,h=0):
        if not h:nav['obstacles'].append(['U',s-l/2,s+l/2,x-w/2,x+w/2])
        box('shell','chalk',x,s,z+h,w,l,2.63-h)
    def part(name,x,s,axis=(1,0)):
        return Parts(batches,name,'bow',(x,s,deck(x,s,'U')),axis)
    def rack(x,s,along=False):
        # End uprights, berth pans, rolled edges, bedding and a short ladder.
        w,l=(.74,1.94) if along else (1.94,.74)
        nav['obstacles'].append(['U',s-l/2,s+l/2,x-w/2,x+w/2])
        racks.append([x,s,w,l])
        d=part('WatchRack',x,s,(0,-hand) if along else (hand,0))
        for i in (-1,1):
            for j in (-1,1):
                u,v=i*.935,j*.338
                d.rod('iron',(u,v,-.05),(u,v,1.89),.022,True)
                d.rod('iron',(u,v,-.05),(u,v,.045),.05,True)
            for h in (.34,1.39):
                d.box('iron',i*.93,0,h,.035,.69,.31,True)
                d.box('iron',0,i*.34,h,1.88,.034,.115,True)
                d.rod('iron',(-.14,i*.34,h+.27),(.93,i*.34,h+.27),.016,True)
                d.rod('iron',(-.14,i*.34,h+.12),(-.14,i*.34,h+.27),.016,True)
        for h in (.34,1.39):
            d.box('iron',0,0,h,1.84,.65,.035,True)
            d.box('chalk',0,0,h+.035,1.83,.644,.109,True)
            d.box('chalk',.67,0,h+.144,.38,.49,.086,True)
            d.box('deck',-.59,0,h+.144,.61,.63,.045,True)
        for j in range(5):d.rod('iron',(-.945,-.33,.23+j*.26),(-.945,.33,.23+j*.26),.018,True)
    solid(0,FORE,2*BANDS[-1][1],.07)
    solid(0,(FORE-15.65)/2,.09,-15.65-FORE)
    from grating528 import install
    install(q,nav,box)
    for side,hand in enumerate((-1,1)):
        name=('Port','Starboard')[side]
        def span(l,r):return sorted((l*hand,r*hand))
        def walk(*points):walks.append([[hand*x,s,'U'] for x,s in points])
        def wall(a,b,s):solid(hand*(a+b)/2,s,b-a,.06)
        def threshold(a,b,x,label,sign,src,dst,old=0):
            wall(a,x-.45,BACK)
            wall(x+.45,b,BACK)
            solid(hand*x,BACK,.9,.06,2.09)
            door(part('WatchLeaf',hand*x,BACK,(hand,0)),.86,2.02)
            leaves[-1].update(label=label,kind='public',level='U',turn=sign*hand)
            gates.append([old,src,dst,label,hand*x,BACK])
        threshold(2.16,5.94,ENTRY,name+' watch quarters',1,71,2+side)
        threshold(5.94,7.99,WASH,name+' crew washroom',-1,2+side,4+side,1054+side)
        for i,(b,w) in enumerate(BANDS):
            a=BANDS[i+1][0] if i+1<len(BANDS) else FORE
            nav['areas'].append(['U',a,b,*span(0,w)])
            # Keep the entire collision reservation. The continuous hatch
            # lining ends at ±2.32 and supplies the inner edge of the D slab.
            for f,t,l in [(a,min(b,-15.65),0),(max(a,-15.65),b,2.32)]:
                if f<t:box('shell','deck',hand*(w+l)/2,(f+t)/2,z-.085,w-l,t-f,.085)
            solid(hand*w,(a+b)/2,.06,b-a)
            if i:wall(w,BANDS[i-1][1],b)
        # Paired transverse bays and four longitudinal racks under the outboard frames.
        for j in range(10):rack(hand*1.06,-16.18-2.04*(j//2)-.77*(j%2))
        for j in range(12):
            s=-13.47-1.98*(j//2)-.77*(j%2)
            rack(hand*(4.14 if s> -17 else 3.85 if s> -23 else 3.64),s)
        # Follow the narrowing bow without shortening the last pair of beds.
        rack(hand*3.38,-25.63,True)
        for x,s in [(6.61,-14.12),(6.17,-16.10),(5.88,-18.08),(5.27,-20.06)]:
            rack(hand*x,s,True)
        nav['areas'].append(['U',BACK,-6.46,*span(5.94,7.99)])
        box('shell','deck',hand*6.965,(BACK-6.46)/2,z-.085,2.05,-6.46-BACK,.085)
        solid(hand*7.99,(BACK-6.46)/2,.06,-6.46-BACK)
        solid(hand*5.94,-7.35,.06,1.78)
        # Common waste pipe, basin lips and taps. The count is provisional.
        d=part('WatchWash',hand*7.62,-9.15,(hand,0))
        nav['obstacles'].append(['U',-10.91,-7.39,*span(7.29,7.99)])
        d.rod('iron',(0,-1.7,.26),(0,1.7,.26),.053,True)
        for i in range(4):
            v=(i-1.5)*.86
            d.rod('iron',(0,v,.26),(0,v,.69),.035,True)
            turn(d,'chalk',0,v,[(.59,.08),(.68,.19),(.82,.29),(.86,.29),(.86,.26),(.7,.15),(.68,.04)])
            d.pipe('port',[(.23,v,.68),(.23,v,1.03),(.1,v,1.03),(.1,v,.97)],.018,True)
            d.box('chalk',.319,v,.1,.046,.68,1.47,True)
        walk((0,q.crew37['landing']),(ENTRY,q.crew37['landing']),(ENTRY,-12.84),
             (2.74,-12.84),(2.74,-16.64),(2.36,-16.64),(2.36,-26.22))
        walk((ENTRY,-12.84),(WASH,-12.84),(WASH,-7.04))
