"""D medical stair. Exhibit 14b gives the C landing. See study 613."""
from fittings import Parts
from joinery import door
from doors29 import leaves
from dining_profile import height

FOOT,CUT,TOP=151.50,152.03,154.38
OUT=9.70
X=9.015
FLIGHT=['Hospital','d','C',X,FOOT,TOP,1.24]

def build(q,nav,batches,deck,box):
    # The front of the upper opening is aft of C-93. Keep both walls
    # to head height beside the stair, including the thickness of C.
    z=q.levels['C']
    def side(x,a,b,v,h):
        box('shell','chalk',x,(a+b)/2,v,.09,b-a,h)
    for x in (8.33,OUT):side(x,CUT,TOP,z-.27,.27)
    # Close the thin reveal between D ceiling and the underside of C.
    for s in (CUT-.023,TOP+.023):
        box('shell','chalk',X,s,z-.245,OUT-8.33,.046,.130)
    # Room partition with a surgery door opening outboard of the landing.
    gate=155.53
    for a,b in ((151.92,gate-.47),(gate+.47,157.80)):
        side(OUT,a,b,z,2.55)
        nav['obstacles'].append(['C',a,b,OUT-.045,OUT+.045])
    side(OUT,gate-.47,gate+.47,z+2.12,.43)
    t=Parts(batches,'ServiceLeaf','after',(OUT,gate,deck(OUT,gate,'C')),(0,1))
    t.medical613=True
    door(t,.86,2.04)
    leaves[-1].update(kind='public',turn=1,label='Landing to surgery',level='C',gate613='X1874')
    nav['leaves'].append(leaves[-1])

    # 618. Opposing arcs on 14b place this hinge outboard of the
    # hospital door. Use the same estimated joinery as the alley.
    from public55 import panel
    from doors29 import record
    _,s,x,w,label,_=nav['return618']
    d=Parts(batches,'Panel55','after',(x,s,deck(x,s,'C')),(-1,0))
    record(d,w-.12,2.09,label,'public')
    leaves[-1].update(level='C',turn=1,gate618='X1875')
    nav['leaves'].append(leaves[-1])
    panel(d,w-.12,2.09,False,False)

    # The D floor has tapered to the second-class height here.
    lower=height(vars(q),FOOT)
    def up(s,f):
        return deck(X,s,'C')-(1-f)*(z-lower)
    step=Parts(batches,'Hospital613','shell',(X,FOOT,0))
    n=15
    pitch=(TOP-FOOT)/n
    bottom=up(FOOT,0)
    for j in range(n):
        a,b=FOOT+j*pitch,FOOT+(j+1)*pitch
        h=up((a+b)/2,(j+1)/n)
        step.box('deck',0,-(j+.5)*pitch,h-.048,1.29,pitch,.048)
        step.box('chalk',0,-j*pitch-.014,bottom-.012,1.28,.028,h-.048-bottom+.012)
        bottom=h
    for hand in (-1,1):
        x=hand*.558
        for f in (.04,.48,.96):
            s=FOOT+f*(TOP-FOOT)
            step.rod('iron',(x,FOOT-s,up(s,f)+.92),(hand*.65,FOOT-s,up(s,f)+.92),.015,True)
        for offset,material,r in ((.92,'deck',.031),(-.082,'iron',.063)):
            d=x if offset>0 else hand*.592
            step.rod(material,(d,0,up(FOOT,0)+offset),(d,FOOT-TOP,up(TOP,1)+offset),r)
