"""B Deck forward accommodation, court exhibit 14b. Station increases aft."""
from fittings import Parts
from joinery import door
from doors29 import leaves


def extend(hand,nav,box,batches,deck,part,along,across,room,item,route,shell_panel):
    # Keep the lift approach and both side passages free. The existing Grand
    # enclosure takes over the outboard walls at the aft face of B-48/49.
    # Study 285. The baths and wardrobes line up with the after
    # side of the strip. The B-50 boundary is to port of centre.
    trial49,trial48=47.6666,48.681
    service=44.45
    crossing=(trial49+trial48)/2
    wr=49.18
    if hand<0:
        nav['areas'].append(['B',48,55.70,-13.4,13.4])
        shell_panel(0,38.88,2.57,26.8,18.24,.05)
        # Continue the cabin deckhead across the new crossing and baths.
        shell_panel(0,49.34,2.57,11.3,2.68,.05)
        along(0,25.9,29.76)
        along(1.04,service,trial49)
        along(0,trial48,50.68)
    # The existing A Deck floor covers the hall and has a cutout for the stair.
    shell_panel(hand*9.525,51.85,2.57,7.75,7.70,.05)
    def approach(s):
        return [(3.71,16.35),(3.71,s)]
    route(approach(62.04)+[(0,62.04)])
    route(approach(crossing)+[(0,crossing)])
    # B-18..41 are in two banks of three pairs on each side. B-42..49
    # have two wider triple rooms per row alongside the forward lift lobby.
    across(29.76,4.36,13.4)
    # Study 284. Extend 38/39 and 42/43 into the outboard recesses
    # on either side of the narrow unlabelled strip beside 49F.
    lastFore,lastAft=52.2836,53.198
    for a,b,first in [(29.76,37.86,18),(37.86,trial49,30),(trial48,55.70,42)]:
        last=first==42
        mid=(lastFore+lastAft)/2 if last else 41.90 if first==30 else (a+b)/2
        half=(lastAft-lastFore)/2 if last else .53
        left=5.65 if last else 4.36
        bands=[left,9.53,13.36] if last else [left,6.85,9.53,13.36]
        # The last spur meets the stair hall rather than the narrower alley.
        if last:along(left,a,mid-half,(wr,.765))
        else:along(left,a,mid-half)
        along(left,mid+half,b)
        across(b,5.65 if last else 4.36,13.4)
        for direction,t,edge0 in [(-1,mid-half,a),(1,mid+half,b)]:
            lo,hi=sorted([edge0,t])
            openings=[]
            for i,(l,r) in enumerate(zip(bands,bands[1:])):
                n=first+2*i+(0 if direction<0 else 2*(len(bands)-1))
                edge=edge0
                notch=n in (38,42)
                corner=46.7972 if direction>0 else 49.5404
                if n in (40,44):edge=corner
                lo,hi=sorted([edge,t])
                if i:along(l,lo,hi)
                if n in (40,44):across(edge,l,r)
                if notch:
                    roomkey='B-'+str(n+(hand>0))
                    nav.setdefault('forwardReturns284',{})[roomkey]=[*sorted([edge,corner]),*sorted((hand*9.53,hand*13.36))]
                triple=last or i==2
                x=(l+r)/2 if last else l+(1.46 if triple else .73)
                openings.append((x,.86))
                path=approach(mid)+[(x,mid),(x,t+direction*1.16)]
                room(n,lo,hi,l,r,'s',t,x,-direction,path,.86)
                if n==38:
                    route(path+[(8.02,43.59),(8.02,45.21),(9.22,45.21),(9.22,47.23),(12.67,47.23)])
                if n==42:
                    route(path+[(x,49.10),(12.67,49.10)])
                # Bed against the far transverse partition. Extra sofa provision
                # in the single rooms follows the B Deck key.
                if not triple:
                    bay=46.7972 if n==38 else edge
                    item(n,'Bed',l+1.085 if n==38 else (l+r)/2,bay-direction*.53,1.97,.8)
                    if n in (18,24,30):item(n,'Sofa',r-.385,t+direction*1.56,.59,1.95,-hand)
                    else:item(n,'Sofa',r-.41,t+direction*1.24,.59,1.95,-hand)
                    item(n,'Basin',l+.36,bay-direction*1.39,.52,.66,hand)
                else:
                    # Twin lowers and a folded Pullman above the inboard bed, clear of the sash.
                    sc=50.79 if n==42 else edge-direction*1.17
                    item(n,'Bed',l+.57,sc,.81,1.97)
                    item(n,'Bed',8.31 if n==42 else r-.57,sc,.81,1.97)
                    if n==42:item(n,'Basin',9.07,50.29,.58,.75,-hand)
                    elif last:item(n,'Basin',(l+r)/2,edge-direction*.39,.75,.58,direction)
                    else:item(n,'Basin',r-.46,t+direction*.54,.58,.75,-hand)
                    xc=hand*(l+.15)
                    d=Parts(batches,'Pullman41','bridge',(xc,sc,deck(xc,sc,'B')),(0,hand))
                    d.box('deck',0,0,1.21,1.99,.108,.77,True)
                    d.box('chalk',0,.064,1.27,1.84,.03,.64,True)
                    d.rod('buff',(-1,.091,1.22),(1,.091,1.22),.016,True)
                    for j in (-1,1):
                        d.box('deck',j*.76,.095,1.26,.06,.026,.68,True)
                        d.box('buff',j*.76,.117,1.78,.081,.038,.11,True)
            across(t,left,13.4,*openings)
    # Preserve a strip and swing at the inboard end on both sides.
    centre=crossing+.02
    across(trial48,4.36,13.4)
    along(4.36,trial49,trial48,(centre,.735))
    room('Forward strip',trial49,trial48,4.36,13.36,'x',4.36,centre,1,
         approach(centre)+[(11.30,centre)],.735)
    # Two baize doors between the forward passages and the lift vestibule.
    across(50.68,3.06,5.65,(3.71,1.04))
    d=Parts(batches,'ForwardLeaf','bridge',(hand*3.71,50.68,deck(hand*3.71,50.68,'B')),(hand,0))
    door(d,1.005,1.99)
    leaves[-1].update(kind='public',level='B',turn=hand,label='Baize door · '+('port' if hand<0 else 'starboard'))
    for s in [31.4,33.28,35.22,37.15,39.08,41.01,42.94,44.87,46.99]:
        box('bridge','chalk',hand*3.71,s,2.415,1.3,.084,.155)
    # Sanitary and service rooms. Casing and ventilation trunks stay closed.
    part(29.76,service,0,3.06)
    # Inferred protective rail with returned ends. Keep out of the cross alleys.
    x=hand*3.06
    rail=Parts(batches,'CasingRail','bridge',(x,36.38,deck(x,36.38,'B')),(0,hand))
    rail.pipe('deck',[(-6.35,0,.93),(-6.35,.07,.93),(-6.3,.112,.93),
                      (6.3,.112,.93),(6.35,.07,.93),(6.35,0,.93)],.033,True)
    for j in range(-6,7):
        rail.rod('buff',(j,0,.82),(j,.112,.91),.018,True)
        rail.box('buff',j,.015,.82,.086,.028,.12,True)
    for end in [-5.74,5.74]:
        rail.box('deck',end,.018,1.67,.84,.043,.46,True)
        for k in range(8):
            rail.box('chalk',end,.054,1.705+k*.05,.765,.043,.021,True)
    along(3.06,25.9,29.76,(26.64,.86))
    name='Gentlemen’s lavatory' if hand<0 else 'Pantry'
    room(name,25.9,29.76,0,3.06,'x',3.06,26.64,-1,approach(26.64)+[(1.63,26.64)],.86)
    if hand<0:
        item(name,'Basin',2.62,28.44,.56,.76,-hand)
        for s in [27.15,28.15,29.15]:
            item(name,'WC',.58,s,.78,.55,hand)
            across(s-.49,0,1.16)
    else:
        item(name,'Desk',1.51,28.97,2.5,.72,1)
        item(name,'Basin',.38,26.92,.53,.72,hand)
        for z in [1.25,1.65]:box('bridge','deck',1.51,29.5,z,2.48,.31,.055)
    along(3.06,service,trial49)
    if hand<0:
        across(trial49,1.04,3.06,(1.93,.86))
        room('B-50',service,trial49,1.04,3.06,'s',trial49,1.93,1,
             approach(crossing)+[(1.93,crossing),(1.93,45.95)],.86)
        item('B-50','Bed',2.58,45.70,.81,1.97)
        item('B-50','Basin',1.48,44.96,.52,.69,hand)
    else:
        name='Ladies’ lavatory'
        across(trial49,-1.04,3.06,(-.43,.86))
        room(name,service,trial49,-1.04,3.06,'s',trial49,-.43,1,
             approach(crossing)+[(-.43,crossing),(-.43,46.29)],.86)
        for s in [44.99,45.99,46.99]:
            item(name,'WC',2.53,s,.78,.55,-hand)
            if s>45:across(s-.49,1.98,3.06)
        item(name,'Basin',-.61,44.96,.57,.74,hand)
    # Keep the inner bay by the centreline clear. Subdivision and
    # access to the extra port bath on exhibit 14b remain unresolved.
    across(trial48,0,3.06,(1.53,.86))
    across(50.68,0,3.06)
    along(3.06,trial48,50.68)
    room('Lift lobby bath',trial48,50.68,0,3.06,'s',trial48,1.53,-1,
         approach(crossing)+[(1.53,crossing),(1.53,49.73)],.86)
    item('Lift lobby bath','Bath',2.35,49.68,.7,1.62,-hand)
    # Both door symbols are on the cabin wall. Keep the alley side solid.
    along(4.36,trial48,50.68)
    room('Wardrobe room',trial48,50.68,4.36,5.65,'x',5.65,wr,-1,
         approach((lastFore+lastAft)/2)+[(7.59,(lastFore+lastAft)/2),(7.59,wr),(4.85,wr)],.765)
    item('Wardrobe room','Shelf',5.0,50.38,1.02,.39,1)
    # A provisional hat shelf and hanging bar over the low shelves.
    d=Parts(batches,'Wardrobe285','bridge',(hand*5,50.38,deck(hand*5,50.38,'B')))
    d.box('deck',0,0,1.91,1.02,.39,.032,True)
    d.rod('buff',(-.47,0,1.73),(.47,0,1.73),.014,True,10)
    for j in [-1,1]:
        d.box('deck',j*.49,0,.89,.04,.39,1.02,True)
        d.rod('buff',(j*.465,0,1.73),(j*.49,0,1.73),.031,True,10)
