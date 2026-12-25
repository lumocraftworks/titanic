"""D aft bath reservations. Opposed lateral entrances inferred from the accessible alleys."""
from baths378 import A,B,L,R,W,S,cells

def register(byid,spaces,links,add):
    for k,name in cells():
        add('D',A,B,*sorted((k*L,k*R)),'S',name)
        room=spaces[-1]
        room.pop('doors')
        room.update(grade='D comparison · BATH label · fitted tub and side entrance inferred')
        byid[room['id']]=room
        links.append(dict(id='X%03d'%(len(links)+1),kind='door',name=name,
                          spaces=['D058',room['id']],points=[['D',S,k*R,'V']],
                          face='s' if k>0 else 'p',width=W,grade='Access trial · lateral opening and hinge side inferred'))
