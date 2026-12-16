"""B Deck forward accommodation, court exhibit 14b. Station increases aft."""
from fittings import Parts
from joinery import door
from doors29 import leaves


def extend(hand,nav,box,batches,deck,part,along,across,room,item,route):
    # Keep the lift approach and both side passages free. The existing Grand
    # enclosure takes over the outboard walls at the aft face of B-48/49.
    if hand<0:
        nav['areas'].append(['B',48,53.46,-13.4,13.4])
        box('shell','chalk',0,38.88,2.57,26.8,18.24,.05)
        along(0,25.9,29.76)
        along(0,43,45.94)
        along(0,47,48)
    # The existing A Deck floor covers the hall and has a cutout for the stair.
    box('shell','chalk',hand*9.525,50.73,2.57,7.75,5.46,.05)
    def approach(s):
        return [(3.71,16.35),(3.71,s)]
    route(approach(57.1)+[(0,57.1)])
    route(approach(46.47)+[(0,46.47)])
    # B-18..41 are in two banks of three pairs on each side. B-42..49
    # have two wider triple rooms per row alongside the forward lift lobby.
    across(29.76,4.36,13.4)
    along(13.36,29.76,53.46)
    for a,b,first in [(29.76,37.86,18),(37.86,45.94,30),(45.94,53.46,42)]:
        last=first==42
        mid=(a+b)/2
        left=5.65 if last else 4.36
        bands=[left,9.53,13.36] if last else [left,6.85,9.53,13.36]
        # The last spur meets the stair hall rather than the narrower alley.
        along(left,a,mid-.53)
        along(left,mid+.53,b)
        across(b,5.65 if last else 4.36,13.4)
        for direction,t,edge in [(-1,mid-.53,a),(1,mid+.53,b)]:
            lo,hi=sorted([edge,t])
            openings=[]
            for i,(l,r) in enumerate(zip(bands,bands[1:])):
                n=first+2*i+(0 if direction<0 else 2*(len(bands)-1))
                if i:along(l,lo,hi)
                triple=last or i==2
                x=l+(1.46 if triple else .73)
                openings.append((x,.86))
                path=approach(mid)+[(x,mid),(x,t+direction*1.16)]
                room(n,lo,hi,l,r,'s',t,x,-direction,path,.86)
                # Bed against the far transverse partition. Extra sofa provision
                # in the single rooms follows the B Deck key.
                if not triple:
                    item(n,'Bed',(l+r)/2,edge-direction*.53,1.97,.8)
                    item(n,'Sofa',r-.41,t+direction*1.24,.59,1.95,-hand)
                    item(n,'Basin',l+.36,edge-direction*1.39,.52,.66,hand)
                else:
                    # Twin lowers and a folded Pullman above the inboard bed, clear of the sash.
                    item(n,'Bed',l+.57,edge-direction*1.17,.81,1.97)
                    item(n,'Bed',r-.57,edge-direction*1.17,.81,1.97)
                    item(n,'Basin',r-.46,t+direction*.54,.58,.75,-hand)
                    xc=hand*(l+.15)
                    sc=edge-direction*1.17
                    d=Parts(batches,'Pullman41','bridge',(xc,sc,deck(xc,sc,'B')),(0,hand))
                    d.box('deck',0,0,1.21,1.99,.108,.77,True)
                    d.box('chalk',0,.064,1.27,1.84,.03,.64,True)
                    d.rod('buff',(-1,.091,1.22),(1,.091,1.22),.016,True)
                    for j in (-1,1):
                        d.box('deck',j*.76,.095,1.26,.06,.026,.68,True)
                        d.box('buff',j*.76,.117,1.78,.081,.038,.11,True)
            across(t,left,13.4,*openings)
    # Two baize doors between the forward passages and the lift vestibule.
    across(48,3.06,5.65,(3.71,1.04))
    d=Parts(batches,'ForwardLeaf','bridge',(hand*3.71,48,deck(hand*3.71,48,'B')),(hand,0))
    door(d,1.005,1.99)
    leaves[-1].update(kind='public',level='B',turn=hand,label='Baize door · '+('port' if hand<0 else 'starboard'))
    for s in [31.4,33.28,35.22,37.15,39.08,41.01,42.94,44.87,46.99]:
        box('bridge','chalk',hand*3.71,s,2.415,1.3,.084,.155)
    # Sanitary and service rooms. Casing and ventilation trunks stay closed.
    part(29.76,43,0,3.06)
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
    along(3.06,43,45.94)
    across(45.94,0,3.06,(1.93,.86))
    name='B-50' if hand<0 else 'Ladies’ lavatory'
    room(name,43,45.94,0,3.06,'s',45.94,1.93,1,approach(46.47)+[(1.93,46.47),(1.93,44.78)],.86)
    if hand<0:
        item(name,'Bed',1.57,43.57,1.97,.81)
        item(name,'Basin',.41,45.25,.52,.69,hand)
    else:
        for s in [43.48,44.43,45.38]:
            item(name,'WC',.57,s,.78,.54,hand)
            across(s+.46,0,1.08)
        item(name,'Basin',2.63,43.62,.57,.74,-hand)
    across(47,0,3.06,(2.32,.86))
    across(48,0,3.06)
    along(3.06,47,48)
    room('Lift lobby bath',47,48,0,3.06,'s',47,2.32,-1,approach(46.47)+[(2.32,46.47),(2.32,47.51)],.86)
    item('Lift lobby bath','Bath',.96,47.5,1.62,.7)
    across(47,4.36,5.65)
    along(4.36,47,48,(47.5,.81))
    room('Wardrobe room',47,48,4.36,5.65,'x',4.36,47.5,1,approach(47.5)+[(4.97,47.5)],.81)
    item('Wardrobe room','Desk',5.46,47.52,.24,.68,-hand)
