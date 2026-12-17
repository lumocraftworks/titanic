"""Exhibit 14b, A and B entrances. All dimensions fitted, see Study 54."""
from fittings import Parts
from joinery import paired_door
from doors29 import leaves
from skin import zone

# Centre and half opening, metres. Aft B pair belongs to suites.py (study 101).
FORWARD=(54.35,.56)
AFTER=(132.,.56)
LOBBY=[(56.67,.84)]
PORT=(57.1,.61)

def fit(batches,deck):
    def leaf(k,x,s,centre,name,width,mirror,turn,label):
        hand=1 if x>0 else -1
        part=Parts(batches,name,zone(s),(x,s,deck(x,centre,'e' if k=='E' else k)),(0,hand))
        paired_door(part,width,2.081 if k=='B' else 2.06,mirror,light=k=='B')
        leaves[-1].update(kind='public',level=k,label=label,turn=turn,entrance54=centre)
    for hand in [-1,1]:
        for (s,r),x,end in [(FORWARD,8.6,'Forward'),(AFTER,9.05,'After')]:
            leaf('A',hand*x,s,s,'GrandSide',2*r-.13,hand<0,hand,end+' Grand · promenade')
        for s,r in LOBBY:
            w=r-.063
            for j in [-1,1]:
                leaf('B',hand*8.06,s+j*(w+.004)/2,s,'GrandLobby',w,j==hand,-hand*j,'Forward Grand · boarding lobby')
    s,r=PORT
    leaf('E',-4.4846,s,s,'GrandService',2*r-.15,True,-1,'Forward Grand · working passage')
