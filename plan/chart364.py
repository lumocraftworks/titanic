"""Fit fourteen unnamed cabins in the first two D Deck reserves."""
from rooms364 import layout, WIDTH

def register(byid,spaces,links,add):
    for name,code,k,boxes,(x,s,side,hinge) in layout():
        def signed(rect):
            a,b,l,r=rect
            return [round(a,4),round(b,4),*sorted((k*l,k*r))]
        # Extend the envelope to its door axis, including the branch-side
        # half of the jamb. The printed branches retain their wall strips.
        a,b,l,r=signed(boxes[0])
        if side=='fore':a=s
        elif side=='aft':b=s
        elif k<0:r=x
        else:l=x
        add('D',a,b,l,r,'C',name)
        room=spaces[-1]
        room.pop('doors')
        room['grade']='Comparative D plate · shell fit, berths and swings inferred'
        if len(boxes)==2:
            # Route lookup uses the strip for the irregular extent. The
            # access registry uses the extra box for the outboard return.
            u,v,U,V=signed(boxes[1])
            room['returnBox']=[u,v,U,V]
            lo,hi=min(U,l),max(V,r)
            f,h=room['strip'][0][3],room['strip'][-1][3]
            def level(t):return round(f+(t-a)*(h-f)/(b-a),4)
            if side=='fore':
                room['strip']=[[a,l,r,f],[u-.0001,l,r,level(u)],[u,lo,hi,level(u)],[b,lo,hi,h]]
            else:
                room['strip']=[[a,lo,hi,f],[v,lo,hi,level(v)],[v+.0001,l,r,level(v)],[b,l,r,h]]
        if code.endswith('5'):
            spaces.pop()
            room['id']='D051' if k<0 else 'D052'
            old=byid[room['id']]
            old.clear()
            old.update(room)
        else:byid[room['id']]=room
        index={'fore':87,'aft':89,'alley':49}[side]+int(k>0)
        face={'fore':'f','aft':'a','alley':'s' if k<0 else 'p'}[side]
        links.append(dict(id='X%03d'%(len(links)+1),kind='door',name=name,spaces=[f'D0{index}',room['id']],
            points=[['D',round(s,4),x,'j']],face=face,width=WIDTH,
            grade='Comparative D plate doorway · centre, width and swing fitted'))
