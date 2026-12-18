"""The two sides of the third casing, after Exhibit 14b. Stations in metres."""
from fittings import Parts

DOORS=[
    ('Officers’ mess',5.89,111.25,-1,1),
    ('Officers’ pantry',4.38,110.85,1,1),
    ('Deck chair store',-4.35,109.75,1,-1),
]

def walls(z,solid,box):
    # The port and starboard midships stairways remain on the weather deck.
    for a,b,l,r in [(105.90,109.75,-5.55,-3.15),(105.90,109.83,3.15,5.55),
                    (109.83,111.25,3.15,6.90),(111.25,113.48,3.15,5.10)]:
        box('shell','deck',(l+r)/2,(a+b)/2,z+2.88,r-l,b-a,.1)
    for x,a,b in [(-5.50,105.90,109.75),(5.50,105.90,109.83),
                  (6.85,109.83,111.25),(5.05,110.85,113.48)]:
        solid('T',a,b,x-.05,x+.05,2.88)
    for s,l,r in [(109.88,5.45,6.80),(113.43,3.15,5)]:
        solid('T',s-.05,s+.05,l,r,2.88)
    for (_,x,s,_,_),(l,r) in zip(DOORS,[(5.1,6.8),(3.15,5),(-5.45,-3.15)]):
        for lo,hi in [(l,x-.46),(x+.46,r)]:
            solid('T',s-.05,s+.05,lo,hi,2.88)
        box('shell','chalk',x,s,z+2.07,.92,.10,.81)
        for side in [-1,1]:
            box('shell','deck',x+side*.444,s,z,.068,.135,2.07)
        box('shell','deck',x,s,z+2.02,.97,.138,.08)

def fit(batches,deck):
    from doors29 import record,leaves
    from public55 import panel
    for name,x,s,u,turn in DOORS:
        d=Parts(batches,'MessLeaf','amidships',(x,s,deck(x,s,'T')),(u,0))
        record(d,.82,2,name,'public')
        leaves[-1].update(level='T',turn=turn,secondary=True)
        panel(d,.82,2,False,False)
