"""Hold section trial. See study 204 for pitches and registration limits."""
from math import hypot
from fittings import Parts

# Fitted A, B, C, M, N and O bulkheads from the inquiry compartment lengths.
# The exact change to the shorter end pitches remains undetermined.
DIVISIONS=[-22.6292,-8.9132,6.6316,158.422,177.6244,194.0836]

def limits(no,a,b):
    if no==6:
        from frame632 import grid
        return grid(DIVISIONS[5],a,b)
    if no==2:
        from frame626 import grid
        return grid(DIVISIONS[2],a,b)
    pitch=[24,36,36,36,36,27][no-1]*.0254
    start=DIVISIONS[no-1]
    return [round(start+j*pitch,4) for j in range(40) if a+.26<start+j*pitch<b-.26]

def frame(t,hand,s,heights,xs,inner,opening):
    d=Parts(t.batches,'HoldFrame204',t.section,(0,s,t.origin.z))
    H=heights[-1]
    # Project the section normal to the side. The flange returns face aft.
    # Match the same ring at both ends of each side panel.
    rows=[]
    for i,(h,x) in enumerate(zip(heights,xs)):
        l,r=max(0,i-1),min(len(xs)-1,i+1)
        scale=hypot(1,(xs[r]-xs[l])/(heights[r]-heights[l]))
        profile=[(0,.005),(.254,.005),(.254,-.071),(.239,-.071),
                 (.239,-.005),(.015,-.005),(.015,-.071),(0,-.071)]
        rows.append([(hand*(x-u*scale),v,h) for u,v in profile])
    d.sweep('iron',rows,True)
    def panel(a,b):
        if b<=a:return
        x=hand*(a+b)/2
        for z in [H-.254,H-.015]:
            d.box('iron',x,-.033,z,b-a,.076,.015,True)
        d.box('iron',x,0,H-.239,b-a,.010,.224,True)
    # Trim the transverse channels to the hatch coaming. At No. 4
    # there is an additional length inboard of each offset opening.
    outer=xs[-1]-.18
    if opening:
        centre,half=opening
        panel(inner,centre-half)
        panel(centre+half,outer)
    else:panel(inner,outer)
    # A triangular bracket ties the beam soffit into the side channel.
    # Fit its lower corner to the side at one of the shared ring heights.
    i=min(range(len(heights)),key=lambda k:abs(heights[k]-(H-.9)))
    foot=xs[i]-.18
    shoulder=outer-.79
    triangle=[(outer,H-.24),(shoulder,H-.24),(foot,heights[i])]
    d.sweep('iron',[[(hand*x,y,h) for x,h in triangle] for y in (-.008,.008)],True)
    d.girder('iron',(hand*shoulder,0,H-.247),(hand*foot,0,heights[i]),.084,.026,True)
