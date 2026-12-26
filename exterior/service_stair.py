"""Return passage beside the transverse service stair, aft of uptake 3."""
def limits(q):
    _,_,_,s,l,r,w,_=q.stewards
    turn,space=q.serviceReturn
    return s-w/2-.14,s+w/2+turn,r+space

def service(q,routes,area,solid,box):
    _,_,_,s,l,r,w,_=q.stewards
    a,back,x=limits(q)
    z=q.levels
    u,v=s-w/2,s+w/2
    # A and B floor apertures are cut in the general deck meshes.
    for level,hi in zip('wdCB','dCBA'):
        b=118.05 if level=='C' else back
        routes['stairs'].append(['Service',level,hi,s,l,r,w,'x'])
        L=q.passage['centre']+q.passage['width']/2 if level=='w' else -x
        area(level,a,b,L,x)
        if level in 'wdC':
            def slab(lo,end,left,right):
                box('shell','deck',(left+right)/2,(lo+end)/2,z[level]-.125,right-left,end-lo,.125)
            if level=='w':slab(a,b,L,x)
            else:
                slab(a,u,L,x)
                slab(v,b,L,x)
                slab(u,v,L,l)
                slab(u,v,r,x)
        height=z[hi]-z[level]-(.065 if level=='w' else 0)
        if level!='B':
            for station in (a,b):
                solid(level,station-.04,station+.04,L,x,height)
            if level=='C':
                # C038. Carry the landing to the saloon door at x=2.8.
                # The accommodation generator supplies the jambs and leaf.
                area(level,a,b,x,2.8)
                slab(a,b,x,2.8)
                for station in (a,b):
                    solid(level,station-.04,station+.04,x,2.8,height)
                box('shell','chalk',(x+2.8)/2,(a+b)/2,z[level]+2.537,2.8-x,b-a,.05)
            else:solid(level,a,b,x-.04,x+.04,height)
            if level=='w':
                for start,end in [(a,s-w/2-.06),(s+w/2+.06,b)]:
                    solid(level,start,end,L-.04,L+.04,height)
            elif level=='C':
                # 391. The port return reaches the pantry door at x -2.80.
                # Follow the step in the lining beside C-136.
                for lo,hi,X in [(a,116.98,-3.3),(116.98,b,-2.8)]:
                    area(level,lo,hi,X,L)
                    slab(lo,hi,X,L)
                    box('shell','chalk',(X+L)/2,(lo+hi)/2,z[level]+2.537,L-X,hi-lo,.05)
                for station,X in [(a,-3.3),(b,-2.8)]:
                    solid(level,station-.04,station+.04,X,L,height)
            elif level!="d":solid(level,a,b,L-.04,L+.04,height)
    # Prevent a sideways fall onto the stacked flights on the return walks.
    for level in 'dCBA':
        for U in (u,v):
            routes['obstacles'].append([level,U-.035,U+.035,l,r])
            for h in [.46,.93]:
                box('shell','iron',0,U,z[level]+h,r-l,.04,.044)
            for X in [l,0,r]:box('shell','iron',X,U,z[level],.043,.043,.97)
