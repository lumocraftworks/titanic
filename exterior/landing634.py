"""C shelter promenade, two independent outboard landing ports on each hand."""
CENTRES=(166.70,169.40)
HEIGHT=1.94
WIDTH=1.31
DATUM=-1.53
# Retain a narrow overlap at the fixed rim. Dimensions remain estimated.
HALF=WIDTH/2-.05
RISE=HEIGHT/2-.05

def frame(skin,side,leaf):
    s,w,h=leaf['s'],leaf['w'],leaf['h']
    y=leaf['z']+h/2
    # Use the physical barrel axis on the curved side for the entire assembly.
    leaf.update(landing634=True,hingeX=side*(skin.x(s-w/2,y)+.079),hingeStation=s-w/2)
    def corners(a,b):
        return [(s+i*a,y+j*b) for i,j in ((-1,-1),(1,-1),(1,1),(-1,1),(-1,-1))]
    # Fixed throat. The landing plate laps the entire rectangular cut.
    mouth=corners(HALF,RISE)
    skin.strip(side,'LandingRim634','iron',
               [[(u,v,.001),(u,v,-.096)] for u,v in mouth],'shell')
    skin.strip(side,'LandingRim634','chalk',
               [[(u,v,-.096),(a,b,-.096),(a,b,-.001)]
                for (u,v),(a,b) in zip(mouth,corners(w/2,h/2))],'shell')
    # The existing outer plate belongs to the moving Landing family.
    # Carry a single inside face and its four edges on the same hinge.
    edge=corners(w/2,h/2)
    skin.strip(side,'Landing','iron', [[(u,v,.032),(u,v,.026)] for u,v in edge],'shell')
    skin.patch(side,'Landing','chalk',[(u,v,.026) for u,v in edge[:-1]],[(0,1,2,3) if side>0 else (3,2,1,0)],'shell')
