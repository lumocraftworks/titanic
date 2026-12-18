"""Port E to F service flights, measured extents and fit allowances in study 300."""
from passage import height

# Name, lower level, upper level, x, foot, head, clear nominal breadth.
flights=[
    ['Linen service','f','E',-5.36,41.86,39.14,.86],
    ['Galley staff','f','E',-5.58,70.36,72.92,.86],
]
names={a[0] for a in flights}

def strips(a,b,l,r):
    """Subdivide an E floor or F lining around the two shared stair wells."""
    for _,_,_,x,f,e,w in flights:
        u,v=sorted((e,f))
        L,R=x-w/2-.05,x+w/2+.05
        if a>=v or b<=u or l>=R or r<=L:continue
        if a<u:yield from strips(a,u,l,r)
        if b>v:yield from strips(v,b,l,r)
        if l<L:yield max(a,u),min(b,v),l,L
        if r>R:yield max(a,u),min(b,v),R,r
        return
    yield a,b,l,r

def guards(q,box,face):
    for _,_,_,x,f,e,w in flights:
        left,right=x-w/2-.05,x+w/2+.05
        # Return the well lining from the F ceiling to the E deck underside.
        u,v=sorted((e,f))
        for X in (left,right):
            low=q.levels['m']+2.29
            A=[(X,s,low) for s in (u,v)]
            B=[(X,s,height(q,s)-.12) for s in (u,v)]
            pts=A+B[::-1]
            face('shell','chalk',pts if X==right else pts[::-1])
            for i in range(4):
                s=f+(e-f)*i/3
                box('shell','iron',X,s,height(q,s),.035,.035,.99)
            for z in (.48,.97):
                u,v=sorted((e,f))
                rail=[[ (c,s,height(q,s)+h) for c,h in ((X-.02,z),(X+.02,z),(X+.02,z+.04),(X-.02,z+.04))] for s in (u,v)]
                A,B=rail
                for i in range(4):face('shell','iron',[A[i],B[i],B[i-1],A[i-1]])
        for s in (u,v):
            z=q.levels['m']+2.29
            box('shell','chalk',x,s,z,right-left,.025,height(q,s)-.12-z)
        for z in (.48,.97):
            box('shell','iron',x,f,height(q,f)+z,right-left,.04,.04)

def bypass(path):
    """Explicit turns around the two upper wells and the staff stair foot."""
    if len(path)<2:return path
    (x0,s0,k),(x,s,level)=path[:2]
    if k!=level or x0!=x:return path
    if k=='f' and x==-5.655 and s0==56.94 and s==70.98:
        return [path[0],[x,69.7,k],[-6.54,69.7,k],[-6.54,s,k],*path[2:]]
    if k!='E' or x!=-5.78 or s0!=14.32 or s<42.50:return path
    turns=[[x,38.3],[-6.40,38.3],[-6.40,42.50],[x,42.50]]
    if s>=70.36:
        lane=-4.81 if len(path)>2 and path[2][0]>x and s<72.92 else -6.54
        turns.extend([[x,69.7],[lane,69.7]])
        if s<72.92:return [path[0],*[[X,S,k] for X,S in turns],[lane,s,k],*path[2:]]
        turns.extend([[lane,73.55],[x,73.55]])
    return [path[0],*[[X,S,k] for X,S in turns],*path[1:]]
