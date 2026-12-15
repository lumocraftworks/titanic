"""D Deck service spaces. Stations and uncertainties in docs/sprint24.md."""
from service_stair import limits

def rooms(q,nav,area,box):
    g=q.galley
    front=q.passenger['dining'][1]
    a,b,c,d=g['bands']
    end,serve=q.secondClass['service']
    w=g['width']
    L,R=g['lobby']
    start,stop,r=limits(q)
    z=q.levels['d']
    def block(l,h,u,v,H=2.72,base=0,mat='chalk',collision=True):
        if collision:nav['obstacles'].append(['d',u,v,l,h])
        box('galley',mat,(l+h)/2,(u+v)/2,z+base,h-l,v-u,H)
    def slab(u,v,l,h):
        area('d',u,v,l,h)
        block(l,h,u,v,.12,-.12,'deck',False)
        block(l,h,u,v,.075,2.68,'chalk',False)
    def door(s,l,h,x,width,name,side=False):
        def piece(u,v,H=2.72,base=0,mat='chalk',hit=True,t=.05):
            if side:block(s-t,s+t,u,v,H,base,mat,hit)
            else:block(u,v,s-t,s+t,H,base,mat,hit)
        i,j=x-width/2,x+width/2
        assert l<=i<j<=h
        piece(l,i)
        piece(j,h)
        piece(i,j,.55,2.17,'chalk',False)
        for k in [i,j]:
            piece(k-.04,k+.04,2.17,0,'deck',False,.082)
            piece(k-.065,k+.065,.16,0,'iron',False,.09)
        piece(i-.115,j+.115,.093,2.15,'deck',False,.09)
        piece(i,j,.012,0,'iron',False,.075)
        nav['serviceD'].append(['d',x if side else s,s if side else x,width,name,'x' if side else 's'])
    # Keep the actual stair opening and both engine casings out of the slabs.
    slab(front,a,-w,w)
    for sign in [-1,1]:
        l,h=sorted([sign*r,sign*w])
        slab(a,b,l,h)
        X=sign*r
        for u,v in [(a,start),(stop,b)]:block(X-.05,X+.05,u,v)
    for s in [a,b]:block(-r,r,s-.05,s+.05)
    # Side exit in the port wall of the existing D return landing.
    door(-r,start,stop,q.stewards[3]+.99,1.01,'Stewards’ return to pantry',True)
    slab(b,c,-w,w)
    slab(c,d,-w,g['turbine'])
    slab(d,end,-w,R)
    block(-w-.05,-w+.05,front,end)
    t,H=g['washEnd'],g['washSide']
    block(w-.05,w+.05,front,130)
    block(w-.05,w+.05,t,c)
    slab(130,t,w,H)
    door(w,130,t,g['wash'],1.24,'Galley wash-up',True)
    for s in [130,t]:block(w,H,s-.05,s+.05)
    block(H-.05,H+.05,130,t)
    door(b,-w,-r,g['port'],1.32,'Port galley door')
    door(b,r,w,g['starboard'],1.32,'Starboard galley door')
    door(c,-w,g['turbine'],g['alley'],1.18,'Galley to pantry passage')
    block(g['turbine'],w,c-.05,c+.05)
    block(g['turbine']-.05,g['turbine']+.05,c,d)
    block(g['turbine'],R,d-.05,d+.05)
    door(d,-w,g['turbine'],g['alley'],1.18,'Pantry return')
    door(L,d,end,g['turn'],1.24,'Passage to second-class pantry',True)
    block(R-.05,R+.05,d,end)
    block(-w,L,end-.05,end+.05)
    for l,h in [(L,serve-.68),(serve+.68,R)]:
        nav['obstacles'].append(['d',end-.05,end+.05,l,h])
