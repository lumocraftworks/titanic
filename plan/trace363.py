"""Replace the D011 returns by the traced bath and staff doors."""
import core363 as c

def register(byid,spaces,links,add):
    def new(name,a,b,l,r,kind):
        add('D',a,b,l,r,kind,name)
        room=spaces[-1]
        room.pop('doors')
        byid[room['id']]=room
        room['grade']='Love 006 · entry and room fitted · purpose unknown' if 'recess' in name else 'Love 006 · position fitted'
        return room['id']
    # Rebuild this row with the normal atlas floor samples.
    core=byid['D011']
    ident=new('Forward uptake and ventilation trunks',30.41,c.LADIES,c.L,c.R,'S')
    row=spaces.pop()
    del byid[ident]
    core.clear()
    core.update(row,id='D011',grade='Comparative D plate · fan divisions provisional')
    links[1653].update(name='Forward uptake · service access unresolved',spaces=['D011'],
                       points=[['D',41.78,0,'d']],grade='Comparative plate only · no passenger way',face='p')
    ids=[new(*room,kind) for room,kind in zip(c.rooms(),'PRPPSRPPS')]
    assert ids[0]=='D160' and ids[-1]=='D168',ids
    def key(i):return i if isinstance(i,str) else ids[i]
    for name,u,v,x,s,_,_,turn,face in c.gates():
        links.append(dict(id='X%03d'%(len(links)+1),kind='door' if turn else 'open edge',name=name,
                          spaces=[key(u),key(v)],points=[['D',s,x,'d']],face=face,
                          grade='Love 006 · transverse fit and swing estimated' if turn else 'Love 006 · passage width fitted',
                          width=c.WIDTH if turn else round(c.V-c.U-.08,3)))
