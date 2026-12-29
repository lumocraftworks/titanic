"""Eight C Deck lights in the after wall of the forward well. See study 627."""
from math import cos, sin, tau
from fittings import Parts
from lights27 import STATEROOM

FACE=15.24
HEIGHT=6*.3048
OFFSETS=(-35,-28,-14,-7,7,14,28,35)

def front627(q,batches,deck,width,box):
    # Keep this single skin continuous to the B fascia at the upper edge.
    # A lining used to pass through a second unbroken wall at this station.
    end=width(FACE)-.016
    edge=-end
    def panel(a,b,z=-2.86,top=0):
        box('shell','chalk',(a+b)/2,FACE,z,b-a,.10,top-z)
    for ft in OFFSETS:
        x=ft*.3048
        round_light=abs(ft)==35
        w,h=(.3048,.3048) if round_light else STATEROOM
        half=.231 if round_light else .354
        z=q.levels['C']+HEIGHT
        panel(edge,x-half)
        panel(x-half,x+half,top=z-half)
        panel(x-half,x+half,z+half)
        edge=x+half
        rim=Parts(batches,'CabinFront627','well',(x,FACE,deck(x,FACE,'C')+HEIGHT))
        # Retain the straight sides of the C cabin lights. The four corners
        # of the wall cut fall on sampled diagonals in both profiles.
        indices=range(24) if round_light else (*range(3,14),*range(19,30))
        count=24 if round_light else 32
        angles=[(cos(i*tau/count),sin(i*tau/count)) for i in indices]
        def ring(y,scale=1,square=False):
            if square:
                return [(u*r,y,v*r) for u,v in angles for r in [(half+.005)/max(abs(u),abs(v))]]
            return [(max(-w/2,min(w/2,u*h/2))*scale,y,v*h/2*scale) for u,v in angles]
        def join(m,*rows):
            for a,b in zip(rows,rows[1:]):
                n=len(a)
                rim.add(m,a+b,[(i,(i+1)%n,n+(i+1)%n,n+i) for i in range(n)])
        outside=ring(.052,1.19)
        inside=ring(-.052,1.15)
        join('chalk',outside,ring(.052,square=True))
        join('chalk',ring(-.052,square=True),inside)
        join('port',ring(-.052,1.07),ring(0),ring(.067),ring(.067,1.14),outside)
        join('buff',inside,ring(-.066,1.11),ring(-.066,1.04),ring(-.052,1.07))
        rim.add('pane',ring(0),[tuple(reversed(range(len(angles))))])
    panel(edge,end)
