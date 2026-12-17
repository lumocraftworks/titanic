"""Port F service rooms from the paired plans, study 170."""
from berths59 import stack,LENGTH,DEPTH
from third104 import edge
from doors29 import leaves
from skin import zone
from fittings import Parts

# Study 255. Within two pixels of column 491 in the Titanic comparison.
DIVISION=62.695

def fit(w):
    assert w.k=='f' and w.hand==-1
    w.slab(56.18,73.21,7,13.10)
    w.side(13.10,56.18,73.21)
    w.end(56.18,7,13.10)
    # The port electric baths on the Olympic plan have changed function.
    # Retain a short transverse access between the two facing banks.
    w.side(7,56.18,58.55)
    w.side(7,59.76,DIVISION)
    w.side(9.94,59.76,DIVISION)
    branch(w,59.76,DIVISION,7,9.94,8.30,'Clothes pressing room',1)
    w.end(DIVISION,7,13.10)
    for a,b,name,stations in [
        (DIVISION,70.02,'Third-class stewards’ quarters',[63.90,68.13]),
        (70.02,73.21,'Cooks’ quarters',[70.98])]:
        w.end(b,7,13.10)
        last=a
        for j,s in enumerate(stations):
            w.side(7,last,s-.43)
            last=s+.43
            path=[(5.655,56.94),(5.655,s),(8.14,s)]
            if not j:
                label=w.room(a,b,7,13.10,name,path)
                w.opening(s,7,True,1,label)
            else:
                w.path(path)
                w.opening(s,7,True,1,label+' · aft entrance')
                leaves[-1]['secondary']=True
        w.side(7,last,b)

    def level(x,s):
        return w.deck(x,s,w.k)+w.z(s)-w.q.levels[w.k]
    def unit(name,x,s,width,depth,dx):
        w.nav.setdefault('port170',[]).append([w.k,x,s,width,depth,name,dx])
        w.nav['obstacles'].append([w.k,s-depth/2,s+depth/2,x-width/2,x+width/2])
        z=level(x,s)
        t=Parts(w.batches,name+'170',zone(s),(x,s,z),(dx,0))
        return t,lambda u,v: level(x+u*dx,s-v*dx)-z

    # Two double islands, with transverse end rows. Keep an aisle
    # on each side. The printed total includes positions not fitted here.
    for s,dx in [(63.24,-1),(64.87,1),(65.54,-1),(66.83,1),(67.50,-1),(69.56,1)]:
        for x in (-9.35,-11.39):
            t,foot=unit('Steward',x,s,LENGTH,DEPTH,dx)
            stack(t,foot,-dx)
            edge(w.batches,t.origin,(dx,0),'CrewEdge170')
    for s,dx in [(70.47,-1),(72.74,1)]:
        for x in (-9.35,-11.39):
            t,foot=unit('Cook',x,s,LENGTH,DEPTH,dx)
            stack(t,foot,-dx)
            edge(w.batches,t.origin,(dx,0),'CrewEdge170')

    # Plain worktable in the pressing reservation. No speculative electric bath.
    t,foot=unit('Pressing',-8.39,62.18,1.72,.84,1)
    for i in (-1,1):
        for j in (-1,1):
            u,v=i*.776,j*.347
            z=foot(u,v)
            t.box('deck',u,v,z,.071,.071,.84-z,True)
            t.box('iron',u,v,z-.002,.08,.08,.055,True)
        t.box('deck',0,i*.347,.728,1.54,.051,.115,True)
        t.box('deck',i*.776,0,.14,.059,.68,.082,True)
    t.box('deck',0,0,.17,1.55,.054,.054,True)
    t.box('deck',0,0,.84,1.71,.83,.056,True)
    t.box('chalk',0,0,.896,1.68,.804,.023,True)


def branch(w,a,b,l,r,x,name,direction):
    s=a if direction>0 else b
    w.end(s,l,x-.43)
    w.end(s,x+.43,r)
    label=w.room(a,b,l,r,name,[(5.655,56.94),(5.655,59.15),(x,59.15),(x,s+direction*1.16)])
    w.opening(s,x,False,direction,label)
    if name!="Clothes pressing room":leaves[-1]["service170"]=True

def attendants(ctx):
    # Append to the schedule to retain published room and assembly IDs.
    from lower36 import Wing
    w=Wing(ctx,'f',-1,2.29)
    branch(w,59.76,DIVISION,9.94,13.10,10.62,'Turkish bath attendants',1)
    for l,r,x,label in [(7,9.01,8.08,'Female Turkish bath attendants'),
                        (9.01,11.10,10.08,'Baggage master and racquets instructor'),
                        (11.10,13.10,11.91,'Second steward')]:
        if l>7:w.side(l,56.18,58.55)
        branch(w,56.18,58.55,l,r,x,label,-1)
