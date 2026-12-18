"""Subdivide a solid without filling its interior with paired faces."""
from math import ceil

def panels(section,material,x,s,w,length):
    nx=ceil(w/3) if w>4 and material=='deck' else 1
    # Straddle the galley centreline with a panel, keeping the aisle off seams.
    if section=='galley' and x==0 and nx%2==0:nx+=1
    ns=ceil(length/4.5) if length>4.5 else 1
    for i in range(nx):
        X=x-w/2+(i+.5)*w/nx if nx>1 else x
        for j in range(ns):
            S=s-length/2+(j+.5)*length/ns if ns>1 else s
            # Side order follows the existing winding, starting at low x.
            yield X,S,w/nx,length/ns,(i==0,j==ns-1,i==nx-1,j==0)
