"""Check every subpanel edge against the unchanged outer footprint and its neighbours."""
from itertools import product
from collections import Counter
from math import isclose,ceil
from pathlib import Path
import sys
sys.path.insert(0,str(Path(__file__).resolve().parents[1]/'exterior'))
from panels341 import panels

cases=0
for sec,m,x,w,l in product(('galley','shell'),('deck','chalk'),(0,-1.75),(1.1,4,4.01,10.6,21.4),(3.5,4.5,4.6,8,15,26.4)):
    s=9.1
    cuts=list(panels(sec,m,x,s,w,l))
    nx=ceil(w/3) if w>4 and m=='deck' else 1
    if sec=='galley' and x==0 and nx%2==0:nx+=1
    ns=ceil(l/4.5)
    assert len(cuts)==nx*ns
    assert isclose(sum(u*v for _,_,u,v,_ in cuts),w*l)
    shared=Counter()
    perimeter=0
    for i,(X,S,W,L,sides) in enumerate(cuts):
        assert isclose(X,x-w/2+(i//ns+.5)*w/nx,abs_tol=1e-10)
        assert isclose(S,s-l/2+(i%ns+.5)*l/ns,abs_tol=1e-10)
        corners=[(round(X+a*W/2,8),round(S+b*L/2,8)) for a,b in [(-1,1),(1,1),(1,-1),(-1,-1)]]
        for j,keep in enumerate(sides):
            start,end=corners[j-1],corners[j]
            if keep:
                assert (isclose(abs(start[0]-x),w/2,abs_tol=1e-8) if j%2==0 else
                        isclose(abs(start[1]-s),l/2,abs_tol=1e-8))
                perimeter+=L if j%2==0 else W
            else:shared[start,end]+=1
    assert isclose(perimeter,2*(w+l))
    assert all(shared[b,a]==n==1 for (a,b),n in shared.items())
    cases+=1
print(cases,'galley and shell subdivision cases with perimeter and paired end checks')
