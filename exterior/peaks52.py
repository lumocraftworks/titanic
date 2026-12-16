"""Study 52. Stagger the store ladders inside the peak bulkheads."""
from math import ceil
from lower36 import Wing

# Axis, upper landing, stations from C down to G, levels, half breadth.
ENDS={'L':(-1.22,-.21,[-27.58,-26,-24.42],'LEfg',1.86),
      'C':(.49,-.55,[216.6,215.04,213.48],'CNhi',1.09)}

def panels(a,b,l,r,x,s):
    for u,v in [(a,min(b,s-.47)),(max(a,s+.47),b)]:
        if v>u:yield u,v,l,r
    u,v=max(a,s-.47),min(b,s+.47)
    if v>u:
        yield u,v,l,x-.47
        yield u,v,x+.47,r

def build(q,nav,box,batches,deck,face):
    paths=nav['paths52']=[]
    lifts=nav['lifts52']=[]
    for key,(x,u,stations,levels,w) in ENDS.items():
        fore=key=='L'
        name='Forepeak' if fore else 'Afterpeak'
        paths.append([[1.28,-27.945,key],[u,-27.945,key],[u,stations[0],key]] if fore else
                     [[u,215.78,key],[u,stations[0],key]])
        for i,s in enumerate(stations):
            hi,k=levels[i:i+2]
            wing=Wing((q,nav,box,batches,deck,face),k,1,2.25)
            t=stations[i+1] if i<2 else s+(1 if fore else -1)
            a,b=min(s,t)-.69,max(s,t)+.69
            wing.area(a,b,-w,w)
            for m,n,l,r in panels(a,b,-w,w,x,t if i<2 else b+1):
                wing.piece(m,n,l,r,-.085,.085,'deck')
            for j in [-w,w]:wing.side(j,a,b)
            for j in [a,b]:wing.end(j,-w,w)
            lifts.append([name+' '+wing.d,k,hi,x,s,u])
            paths.append([[x,s,k],[u,s,k],[u,t,k]])
            nav['obstacles'].append([hi,s-.47,s+.47,x-.47,x+.47])
            z=q.levels[k]
            rise=q.levels[hi]-z
            back=x+(.36 if x>u else -.36)
            nav['obstacles'].append([k,s-.41,s+.41,back-.03,back+.03])
            for j in [-.365,.365]:
                box('shell','iron',back,s+j,z,.055,.052,rise+.89)
                box('shell','iron',x,s+j,z+rise+.83,.74,.046,.046)
            count=ceil(rise/.29)
            for j in range(1,count+1):
                box('shell','iron',back,s,z+j*rise/count-.04,.09,.73,.04)
