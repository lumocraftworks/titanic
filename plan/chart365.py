"""Use the fitted cabin axes in the two after bands of the D Deck plate."""
from rooms365 import doors, rooms, title

def register(byid,spaces,links,add):
    bounds={}
    for k,key,a,b,l,r in rooms():
        bounds.setdefault(title(k,key),[]).append([round(a,4),round(b,4),*sorted((k*l,k*r))])
    for name,k,x,s,face,hinge in doors():
        key=name.split()[-1]
        n=int(k>0)
        a,b,l,r=bounds[name][0]
        if face=='fore':a=round(s,4)
        elif face=='aft':b=round(s,4)
        elif k<0:r=x
        else:l=x
        bath=key in ('3D','3E')
        add('D',a,b,l,r,'S' if bath else 'C',name)
        room=spaces[-1]
        room.pop('doors')
        room['grade']='Comparative D plate · fitted bath and after limit inferred' if bath else 'Comparative D plate · fit and berth layout inferred'
        if len(bounds[name])>1:room['returnBox']=bounds[name][1]
        # Replace the two marks per side while retaining IDs. Move the
        # provisional bath position off the divider into the inboard bath.
        existing=key in ('M','3D')
        if existing:
            spaces.pop()
            room['id']='D0'+str((95 if key=='M' else 97)+n)
            old=byid[room['id']]
            old.clear()
            old.update(room)
        else:byid[room['id']]=room
        adjacent=49 if key=='M' else 89 if key.startswith('2') else 91
        entry=dict(kind='door',name=name,spaces=['D0'+str(adjacent+n),room['id']],
            points=[['D',round(s,4),x,'j']],width=.70,
            face={'fore':'f','aft':'a','alley':'s' if k<0 else 'p'}[face],
            grade='Comparative D plate · working position and swing inferred')
        if existing:links[(1604 if key=='M' else 1606)+n].update(entry)
        else:links.append(dict(entry,id='X%03d'%(len(links)+1)))
