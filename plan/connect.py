"""Supplement the door schedule with review candidates, never cut the model."""
from itertools import combinations
from access import LIMITS

def propose(spaces,links,gate,boundary):
    parent={o['id']:o['id'] for o in spaces if o['kind']!='V'}
    def root(k):
        while parent[k]!=k:k=parent[k]
        return k
    def merge(link):
        if link['kind'] in ('shell','bulkhead','closed boundary'):return
        ids=[k for k in link['spaces'] if k in parent]
        for k in ids[1:]:parent[root(k)]=root(ids[0])
    fitted=set()
    for l in links:
        merge(l)
        if l['kind'] in ('threshold','open edge'):fitted.add(frozenset(l['spaces']))
    edges=[]
    for u,v in combinations(spaces,2):
        d=u['deck']
        if v['deck']!=d or u['id'] not in parent or v['id'] not in parent:continue
        a,b,l,r=u['box'];c,e,m,n=v['box']
        for face,delta,L,R in [('f',a-e,max(l,m),min(r,n)),('a',b-c,max(l,m),min(r,n)),('s',r-m,max(a,c),min(b,e)),('p',l-n,max(a,c),min(b,e))]:
            if abs(delta)>.002 or R-L<.94:continue
            s=(L+R)/2 if face in 'ps' else a if face=='f' else b
            x=(L+R)/2 if face in 'fa' else l if face=='p' else r
            if abs(x)>boundary(d,s)-.2:continue
            if d in ('Hold','Orlop','Lower','Tunnel'):continue
            if d in ('F','G','E') and face in 'fa' and any(abs(s-t)<.15 for t in LIMITS.values()):continue
            kinds={u['kind'],v['kind']}
            if kinds & set('MH') or (d=='Roof'):continue
            if any('basin' in o['name'] for o in [u,v]):continue
            common=kinds<=set('RO') and u['kind']==v['kind']
            priority=0 if common else 1 if 'R' in kinds else 2 if 'O' in kinds else 3
            edges.append((priority,L-R,u['id'],v['id'],s,x,face,u,v))
    for cost,_,i,j,s,x,face,u,v in sorted(edges,key=lambda t:t[:4]):
        # Do not join the enclosed racquets stairs through the surrounding walls.
        if {i,j} & {'E088','D066','F078'} or {i,j}=={'F032','F033'}:continue
        if {i,j}=={'C068','C338'}:continue # Outer panel beside the bar.
        if {i,j}=={'C022','C282'}:continue # Study 391 appends the measured passage after X1742.
        if {i,j}=={'Boat034','Boat087'}:continue # Only the starboard through route is fitted.
        if frozenset([i,j]) in fitted or (root(i)==root(j) and cost>0):continue
        before=len(links)
        gate(u,s,x,face,'inferred · circulation study','open edge' if cost==0 else 'proposed door',name=u['name']+' ↔ '+v['name'])
        if len(links)>before:merge(links[-1])
    for o in spaces:
        if o['id'] in parent:o['group']=root(o['id'])
