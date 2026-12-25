"""Keep both cargo voids separate from the D passenger cells."""
from rooms367 import cells, doors, FRONT, INNER, OUTER, STOP

def register(byid,spaces,links,add):
    for k in (-1,1):
        j=int(k>0)
        side='starboard' if j else 'port'
        add('D',FRONT,STOP,*sorted((k*INNER,k*OUTER)),'V','No. 4 hatch trunk · '+side)
        fitted=spaces.pop()
        idx='D0'+str(93+j)
        fitted.pop('doors',None)
        fitted.update(id=idx,grade='Study 321 · closed cargo projection · alignment unresolved')
        byid[idx].clear()
        byid[idx].update(fitted)
        assert idx in links[123+j]['spaces']
        for name,rects in cells(k):
            _,_,x,s,_,_=next(d for d in doors() if d[0]==name)
            a,b,l,r=rects[0]
            add('D',a,s,*sorted((k*l,k*r)),'C',name)
            room=spaces[-1]
            room.pop('doors',None)
            room['grade']='Comparative D plate · candidate cabin · fit around No. 4 inferred'
            if len(rects)>1:
                u,v,L,R=rects[1]
                A,B=sorted((k*L,k*R))
                room['returnBox']=[u,round(v,4),A,B]
                # Extend the plan outline inboard alongside the casing.
                fore,aft=room['strip'][0],room['strip'][-1]
                z=fore[3]+(u-a)*(aft[3]-fore[3])/(s-a)
                room['strip']=[[u,A,B,round(z,4)],[round(v-.0001,4),A,B,fore[3]],fore,aft]
            byid[room['id']]=room
            links.append(dict(id='X%03d'%(len(links)+1),kind='door',name=name,
                              spaces=['D0'+str(87+j),room['id']],points=[['D',round(s,4),x,'j']],
                              face='a',width=.70,grade='Comparative D plate · branch-side axis and swing fitted'))
