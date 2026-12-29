"""C fresh-water envelope and No. 3 bunker hatch underside, study 585."""

def fit(t,stations,sections,heights,breadth,q,C,a,b,u,v,r,w):
    crew=q.crew37
    assert C<a<u<v<b and crew['half']==w
    H=heights[-1]
    crown=crew['height']+.070
    rise,stock,inset=q.cover594
    top=q.levels['Mail']-q.levels['Cargo']+rise
    underside=top-stock
    assert 0<inset<.015 and underside>H+.18
    def panel(p,m='chalk',reverse=False):
        t.add(m,[(x,-s,h) for x,s,h in p],
              [(3,2,1,0) if reverse else (0,1,2,3)])
    # The tank backs on the forward end lining of No. 3. Its inboard
    # faces beneath the crown are provided by the existing crew casing.
    # Keep the two sides joined over the protected passage.
    for hand in (-1,1):
        def edge(s,i):
            return (hand*(sections[a][i] if s==a else breadth(s,heights[i])),s,heights[i])
        for i in range(1,len(heights)):
            panel([edge(C,i-1),edge(a,i-1),edge(a,i),edge(C,i)],reverse=hand<0)
            panel([(hand*w,C,heights[i-1]),edge(C,i-1),edge(C,i),(hand*w,C,heights[i])],
                  reverse=hand<0)
        panel([(hand*w,C,0),edge(C,0),edge(a,0),(hand*w,a,0)],'deck',hand>0)
        panel([(0,C,H),edge(C,-1),edge(a,-1),(0,a,H)],reverse=hand<0)
        # Restore the centre span of the hold lining above the tunnel,
        # leaving the actual hatch rectangle clear for its own cover.
        for U,V in zip(stations,stations[1:]):
            x=hand*r if u<=U and V<=v else 0.
            panel([(x,U,H),(hand*sections[U][-1],U,H),
                   (hand*sections[V][-1],V,H),(x,V,H)],reverse=hand<0)
    for S in (C,a,b):
        panel([(-w,S,crown),(w,S,crown),(w,S,H),(-w,S,H)],reverse=S==b)

    # 594. One closed raised cover at the Orlop line in exhibit 14b.
    # The narrow return inside the opening keeps the rim clear of the
    # existing baggage and mail linings. No platform or steps to a door.
    U,V,R=u+inset,v-inset,r-inset
    for z in (underside,top):
        panel([(-R,U,z),(R,U,z),(R,V,z),(-R,V,z)],'deck',z==top)
    for s,S in ((u,U),(v,V)):
        panel([(-R,S,top),(R,S,top),(R,S,H+.01),(-R,S,H+.01)],'deck',s==u)
        panel([(-R,S,H+.01),(R,S,H+.01),(r,s,H),(-r,s,H)],'deck',s==u)
    for x,X in ((-r,-R),(r,R)):
        panel([(X,U,top),(X,V,top),(X,V,H+.01),(X,U,H+.01)],'deck',x>0)
        panel([(X,U,H+.01),(X,V,H+.01),(x,v,H),(x,u,H)],'deck',x>0)
    u,v,r=U,V,R
    # Seat the provisional ironwork against the lower face of the cover.
    for hand in (-1,1):
        t.box('iron',hand*(r-.0405),-(u+v)/2,underside-.18,.081,v-u,.18,True)
    for s in (u+.045,v-.045):
        t.box('iron',0,-s,underside-.18,2*(r-.081),.09,.18,True)
    for j in range(1,7):
        t.box('iron',0,-u-(v-u)*j/7,underside-.025,2*(r-.081),.029,.025,True)
