"""Starboard behind the lounge. Fitted dimensions, see study 325."""
BAR_END=111.5
OUTER=6.25
TANK_END=125.75
PANTRY=115.45
CLOAK=127.35
WIDTH=.98

def leaves(nav,batches,deck):
    from doors29 import leaves,record
    from public55 import panel
    from fittings import Parts
    from skin import zone
    for level,s,x,w,name,axis in nav['pantry325']:
        # Outward swings on the promenade. Hinge hand remains provisional.
        hand=-1 if s==PANTRY else 1
        d=Parts(batches,'Panel55',zone(s),(x,s,deck(x,s,level)),(0,hand))
        record(d,w-.12,2.09,name,'public')
        leaves[-1].update(level=level,gate325=name,study=325,turn=hand)
        panel(d,w-.12,2.09,False,False)
        nav['leaves'].append(leaves[-1])
